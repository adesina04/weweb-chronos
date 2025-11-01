<template>
  <div class="text-timer" :style="timerStyle">
    <p class="timer-display">{{ displayedText }}</p>
  </div>
</template>

<script setup>
import { ref, computed, watch, onMounted, onBeforeUnmount } from 'vue'

const props = defineProps({
  content: { type: Object, required: true },
  uid: { type: String, required: true },
  /* wwEditor:start */
  wwEditorState: { type: Object, required: true },
  /* wwEditor:end */
})

const emit = defineEmits(['trigger-event', 'update:content'])

// Internal state (not exposed)
const intervalId = ref(null)
const totalDurationMs = ref(0)
const remainingMs = ref(0)
const startTimeMs = ref(0)
const pausedTimeMs = ref(0)
const midpointTriggered = ref(false)

// Internal variables exposed to WeWeb
const { value: remainingTime, setValue: setRemainingTime } = wwLib.wwVariable.useComponentVariable({
  uid: props.uid,
  name: 'remainingTime',
  type: 'number',
  defaultValue: 0,
})

const { value: elapsedTime, setValue: setElapsedTime } = wwLib.wwVariable.useComponentVariable({
  uid: props.uid,
  name: 'elapsedTime',
  type: 'number',
  defaultValue: 0,
})

const { value: progressPercentage, setValue: setProgressPercentage } = wwLib.wwVariable.useComponentVariable({
  uid: props.uid,
  name: 'progressPercentage',
  type: 'number',
  defaultValue: 0,
})

const { value: isRunning, setValue: setIsRunning } = wwLib.wwVariable.useComponentVariable({
  uid: props.uid,
  name: 'isRunning',
  type: 'boolean',
  defaultValue: false,
})

const { value: isPaused, setValue: setIsPaused } = wwLib.wwVariable.useComponentVariable({
  uid: props.uid,
  name: 'isPaused',
  type: 'boolean',
  defaultValue: false,
})

const { value: hours, setValue: setHours } = wwLib.wwVariable.useComponentVariable({
  uid: props.uid,
  name: 'hours',
  type: 'number',
  defaultValue: 0,
})

const { value: minutes, setValue: setMinutes } = wwLib.wwVariable.useComponentVariable({
  uid: props.uid,
  name: 'minutes',
  type: 'number',
  defaultValue: 0,
})

const { value: seconds, setValue: setSeconds } = wwLib.wwVariable.useComponentVariable({
  uid: props.uid,
  name: 'seconds',
  type: 'number',
  defaultValue: 0,
})

const { value: milliseconds, setValue: setMilliseconds } = wwLib.wwVariable.useComponentVariable({
  uid: props.uid,
  name: 'milliseconds',
  type: 'number',
  defaultValue: 0,
})

const { value: lastStartedAt, setValue: setLastStartedAt } = wwLib.wwVariable.useComponentVariable({
  uid: props.uid,
  name: 'lastStartedAt',
  type: 'number',
  defaultValue: 0,
})

const { value: lastPausedAt, setValue: setLastPausedAt } = wwLib.wwVariable.useComponentVariable({
  uid: props.uid,
  name: 'lastPausedAt',
  type: 'number',
  defaultValue: 0,
})

const { value: lastResumedAt, setValue: setLastResumedAt } = wwLib.wwVariable.useComponentVariable({
  uid: props.uid,
  name: 'lastResumedAt',
  type: 'number',
  defaultValue: 0,
})

const { value: lastStoppedAt, setValue: setLastStoppedAt } = wwLib.wwVariable.useComponentVariable({
  uid: props.uid,
  name: 'lastStoppedAt',
  type: 'number',
  defaultValue: 0,
})

/* wwEditor:start */
const isEditing = computed(() => props.wwEditorState?.isEditing)
/* wwEditor:end */

// Helper functions
const formatNumber = (num) => {
  if (!props.content?.padZeros) return num.toString()
  return num.toString().padStart(2, '0')
}

const parseTime = (ms) => {
  const totalSeconds = Math.floor(ms / 1000)
  const h = Math.floor(totalSeconds / 3600)
  const m = Math.floor((totalSeconds % 3600) / 60)
  const s = totalSeconds % 60
  const ml = Math.floor((ms % 1000) / 10)

  return {
    hours: h,
    minutes: m,
    seconds: s,
    milliseconds: ml,
  }
}

const calculateTotalDuration = () => {
  return props.content?.durationMs || 0
}

// Computed properties
const displayedText = computed(() => {
  const template = props.content?.displayText || '{{minutes}}:{{seconds}}'
  const time = parseTime(remainingMs.value)

  return template
    .replace(/\{\{hours\}\}/g, formatNumber(time.hours))
    .replace(/\{\{minutes\}\}/g, formatNumber(time.minutes))
    .replace(/\{\{seconds\}\}/g, formatNumber(time.seconds))
    .replace(/\{\{milliseconds\}\}/g, formatNumber(time.milliseconds))
})

const timerStyle = computed(() => ({
  color: props.content?.textColor || '#000000',
  fontSize: props.content?.fontSize || '32px',
  fontWeight: props.content?.fontWeight || '700',
  textAlign: props.content?.textAlign || 'center',
}))

// Core timer functions - only update variables on key events
const updateVariables = () => {
  const time = parseTime(remainingMs.value)
  const elapsed = totalDurationMs.value - remainingMs.value
  const progress = totalDurationMs.value > 0 ? (elapsed / totalDurationMs.value) * 100 : 0

  // Update WeWeb internal variables using setter functions
  setRemainingTime(Math.floor(remainingMs.value / 1000))
  setElapsedTime(Math.floor(elapsed / 1000))
  setProgressPercentage(Math.min(100, Math.max(0, progress)))
  setHours(time.hours)
  setMinutes(time.minutes)
  setSeconds(time.seconds)
  setMilliseconds(time.milliseconds)
}

const tick = () => {
  if (!isRunning.value || isPaused.value) return

  const now = Date.now()
  const elapsed = now - startTimeMs.value
  remainingMs.value = Math.max(0, totalDurationMs.value - elapsed)

  // Check for completion
  if (remainingMs.value <= 0) {
    stopTimer(true)
    return
  }

  // Check for midpoint trigger (but don't update all variables)
  const progress = totalDurationMs.value > 0 ? ((totalDurationMs.value - remainingMs.value) / totalDurationMs.value) * 100 : 0
  if (!midpointTriggered.value && progress >= 50 && progress < 100) {
    midpointTriggered.value = true

    // Update variables only for midpoint event
    const time = parseTime(remainingMs.value)
    const elapsed = totalDurationMs.value - remainingMs.value
    const progressCalc = totalDurationMs.value > 0 ? (elapsed / totalDurationMs.value) * 100 : 0

    setRemainingTime(Math.floor(remainingMs.value / 1000))
    setElapsedTime(Math.floor(elapsed / 1000))
    setProgressPercentage(Math.min(100, Math.max(0, progressCalc)))

    emit('trigger-event', {
      name: 'timer-midpoint',
      event: {
        remainingTime: remainingTime.value,
        elapsedTime: elapsedTime.value,
        progressPercentage: progressPercentage.value,
      },
    })
  }
}

const start = () => {
  if (isRunning.value && !isPaused.value) return

  totalDurationMs.value = calculateTotalDuration()
  remainingMs.value = totalDurationMs.value
  startTimeMs.value = Date.now()
  midpointTriggered.value = false
  setIsRunning(true)
  setIsPaused(false)

  // Track start event
  setLastStartedAt(startTimeMs.value)

  if (intervalId.value) {
    clearInterval(intervalId.value)
  }

  const interval = props.content?.showMilliseconds ? 10 : 100
  intervalId.value = setInterval(() => tick(), interval)

  updateVariables()

  emit('trigger-event', {
    name: 'timer-start',
    event: {
      startTime: startTimeMs.value,
      totalDuration: Math.floor(totalDurationMs.value / 1000),
    },
  })
}

const pause = () => {
  if (!isRunning.value || isPaused.value) return

  pausedTimeMs.value = Date.now()
  setIsPaused(true)

  // Track pause event
  setLastPausedAt(pausedTimeMs.value)

  if (intervalId.value) {
    clearInterval(intervalId.value)
    intervalId.value = null
  }

  // Update variables on pause
  updateVariables()

  emit('trigger-event', {
    name: 'timer-pause',
    event: {
      remainingTime: remainingTime.value,
      elapsedTime: elapsedTime.value,
    },
  })
}

const resume = () => {
  if (!isRunning.value || !isPaused.value) return

  const now = Date.now()
  const pauseDuration = now - pausedTimeMs.value
  startTimeMs.value += pauseDuration
  setIsPaused(false)

  // Track resume event
  setLastResumedAt(now)

  const interval = props.content?.showMilliseconds ? 10 : 100
  intervalId.value = setInterval(() => tick(), interval)

  // Update variables on resume
  updateVariables()

  emit('trigger-event', {
    name: 'timer-resume',
    event: {
      remainingTime: remainingTime.value,
      elapsedTime: elapsedTime.value,
    },
  })
}

const stop = () => {
  stopTimer(false)
}

const stopTimer = (completed = false) => {
  setIsRunning(false)
  setIsPaused(false)
  const now = Date.now()

  // Track stop event
  setLastStoppedAt(now)

  if (intervalId.value) {
    clearInterval(intervalId.value)
    intervalId.value = null
  }

  if (completed) {
    remainingMs.value = 0
    updateVariables()

    emit('trigger-event', {
      name: 'timer-end',
      event: {
        endTime: now,
        totalDuration: Math.floor(totalDurationMs.value / 1000),
      },
    })

    if (props.content?.autoReset) {
      setTimeout(() => {
        reset()
        if (props.content?.autoStart) {
          start()
        }
      }, 100)
    }
  } else {
    // Update variables on manual stop
    updateVariables()
  }

  emit('trigger-event', {
    name: 'timer-stop',
    event: {
      stopTime: now,
      wasCompleted: completed,
    },
  })
}

const reset = () => {
  totalDurationMs.value = calculateTotalDuration()
  remainingMs.value = totalDurationMs.value
  midpointTriggered.value = false
  updateVariables()
}

// Watchers
watch(() => props.content?.durationMs, () => {
  if (!isRunning.value) {
    reset()
  }
})

// Control property watchers
watch(() => props.content?.controlStart, (newValue) => {
  if (newValue === true) {
    // ON = start or resume timer
    if (!isRunning.value) {
      start()
    } else if (isPaused.value) {
      resume()
    }
  } else {
    // OFF = stop and reset timer
    if (isRunning.value) {
      stop()
      reset()
    }
  }
})

watch(() => props.content?.controlPause, (newValue) => {
  if (newValue === true) {
    // ON = pause timer
    if (isRunning.value && !isPaused.value) {
      pause()
    }
  } else {
    // OFF = resume timer
    if (isPaused.value) {
      resume()
    }
  }
})

// Lifecycle hooks
onMounted(() => {
  reset()

  /* wwEditor:start */
  if (isEditing.value) return
  /* wwEditor:end */

  if (props.content?.autoStart) {
    setTimeout(() => start(), 100)
  }
})

onBeforeUnmount(() => {
  if (intervalId.value) {
    clearInterval(intervalId.value)
  }
})
</script>

<style lang="scss" scoped>
.text-timer {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
  box-sizing: border-box;

  .timer-display {
    margin: 0;
    padding: 0;
    line-height: 1.2;
    font-family: inherit;
    white-space: pre-wrap;
    word-break: break-word;
  }
}
</style>
