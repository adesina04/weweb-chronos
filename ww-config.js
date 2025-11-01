export default {
  editor: {
    label: {
      en: "Text Timer",
    },
    icon: "fontawesome/solid/clock",
  },
  properties: {
    // Control properties
    controlStart: {
      label: { en: "Run Timer" },
      type: "OnOff",
      section: "settings",
      defaultValue: false,
      bindable: true,
      /* wwEditor:start */
      bindingValidation: {
        type: "boolean",
        tooltip: "True = timer runs, False = timer stops and resets",
      },
      propertyHelp: "When ON, timer runs. When OFF, timer stops and resets",
      /* wwEditor:end */
    },

    controlPause: {
      label: { en: "Pause Timer" },
      type: "OnOff",
      section: "settings",
      defaultValue: false,
      bindable: true,
      /* wwEditor:start */
      bindingValidation: {
        type: "boolean",
        tooltip: "True = timer paused, False = timer resumes",
      },
      propertyHelp: "When ON, timer pauses. When OFF, timer resumes",
      /* wwEditor:end */
    },
    // Display text template
    displayText: {
      label: { en: "Display Text Template" },
      type: "Text",
      section: "settings",
      bindable: true,
      defaultValue: "{{minutes}}:{{seconds}}",
      /* wwEditor:start */
      bindingValidation: {
        type: "string",
        tooltip: "Use {{hours}}, {{minutes}}, {{seconds}} as placeholders",
      },
      propertyHelp:
        "Template for displaying time. Use {{hours}}, {{minutes}}, {{seconds}} as placeholders. Example: {{minutes}}:{{seconds}}",
      /* wwEditor:end */
    },

    // Duration setting (in milliseconds)
    durationMs: {
      label: { en: "Duration (milliseconds)" },
      type: "Number",
      section: "settings",
      min: 0,
      step: 100,
      defaultValue: 300000, // 5 minutes default
      bindable: true,
      /* wwEditor:start */
      bindingValidation: {
        type: "number",
        tooltip: "Timer duration in milliseconds (e.g., 60000 = 1 minute)",
      },
      propertyHelp: "Enter duration in milliseconds. Examples: 60000 = 1 minute, 300000 = 5 minutes",
      /* wwEditor:end */
    },

    // Auto-start option
    autoStart: {
      label: { en: "Auto Start" },
      type: "OnOff",
      section: "settings",
      defaultValue: false,
      bindable: true,
      /* wwEditor:start */
      bindingValidation: {
        type: "boolean",
        tooltip: "Start timer automatically when page loads",
      },
      propertyHelp: "Timer will start automatically when the component mounts",
      /* wwEditor:end */
    },

    // Auto-reset option
    autoReset: {
      label: { en: "Auto Reset on Complete" },
      type: "OnOff",
      section: "settings",
      defaultValue: false,
      bindable: true,
      /* wwEditor:start */
      bindingValidation: {
        type: "boolean",
        tooltip: "Automatically reset timer when it reaches zero",
      },
      propertyHelp: "Timer will reset to initial values when countdown completes",
      /* wwEditor:end */
    },

    // Show milliseconds
    showMilliseconds: {
      label: { en: "Show Milliseconds" },
      type: "OnOff",
      section: "settings",
      defaultValue: false,
      bindable: true,
      /* wwEditor:start */
      bindingValidation: {
        type: "boolean",
        tooltip: "Display milliseconds in the timer",
      },
      /* wwEditor:end */
    },

    // Pad zeros
    padZeros: {
      label: { en: "Pad with Zeros" },
      type: "OnOff",
      section: "settings",
      defaultValue: true,
      bindable: true,
      /* wwEditor:start */
      bindingValidation: {
        type: "boolean",
        tooltip: "Pad numbers with leading zeros (e.g., 05 instead of 5)",
      },
      /* wwEditor:end */
    },

    // Styling properties
    textColor: {
      label: { en: "Text Color" },
      type: "Color",
      section: "style",
      defaultValue: "#000000",
      bindable: true,
      /* wwEditor:start */
      bindingValidation: {
        type: "string",
        tooltip: "Color for timer text",
      },
      /* wwEditor:end */
    },

    fontSize: {
      label: { en: "Font Size" },
      type: "Length",
      section: "style",
      defaultValue: "32px",
      bindable: true,
      /* wwEditor:start */
      bindingValidation: {
        type: "string",
        tooltip: "Font size for timer display",
      },
      /* wwEditor:end */
    },

    fontWeight: {
      label: { en: "Font Weight" },
      type: "TextSelect",
      section: "style",
      options: {
        options: [
          { value: "300", label: "Light" },
          { value: "400", label: "Normal" },
          { value: "500", label: "Medium" },
          { value: "600", label: "Semi Bold" },
          { value: "700", label: "Bold" },
          { value: "800", label: "Extra Bold" },
        ],
      },
      defaultValue: "700",
      bindable: true,
      /* wwEditor:start */
      bindingValidation: {
        type: "string",
        tooltip: "Valid values: 300 | 400 | 500 | 600 | 700 | 800",
      },
      /* wwEditor:end */
    },

    textAlign: {
      label: { en: "Text Alignment" },
      type: "TextSelect",
      section: "style",
      options: {
        options: [
          { value: "left", label: "Left" },
          { value: "center", label: "Center" },
          { value: "right", label: "Right" },
        ],
      },
      defaultValue: "center",
      bindable: true,
      /* wwEditor:start */
      bindingValidation: {
        type: "string",
        tooltip: "Valid values: left | center | right",
      },
      /* wwEditor:end */
    },
  },
  variables: [
    // Timer data
    { name: "Remaining Time (seconds)", value: "remainingTime", type: "number" },
    { name: "Elapsed Time (seconds)", value: "elapsedTime", type: "number" },
    { name: "Progress Percentage", value: "progressPercentage", type: "number" },
    { name: "Is Running", value: "isRunning", type: "boolean" },
    { name: "Is Paused", value: "isPaused", type: "boolean" },
    { name: "Hours", value: "hours", type: "number" },
    { name: "Minutes", value: "minutes", type: "number" },
    { name: "Seconds", value: "seconds", type: "number" },
    { name: "Centiseconds", value: "milliseconds", type: "number" },

    // Event tracking
    { name: "Last Started At", value: "lastStartedAt", type: "number" },
    { name: "Last Paused At", value: "lastPausedAt", type: "number" },
    { name: "Last Resumed At", value: "lastResumedAt", type: "number" },
    { name: "Last Stopped At", value: "lastStoppedAt", type: "number" },
  ],
  triggerEvents: [
    {
      name: "timer-start",
      label: { en: "On Timer Start" },
      event: {
        startTime: 0,
        totalDuration: 0,
      },
    },
    {
      name: "timer-pause",
      label: { en: "On Timer Pause" },
      event: {
        remainingTime: 0,
        elapsedTime: 0,
      },
    },
    {
      name: "timer-resume",
      label: { en: "On Timer Resume" },
      event: {
        remainingTime: 0,
        elapsedTime: 0,
      },
    },
    {
      name: "timer-stop",
      label: { en: "On Timer Stop" },
      event: {
        stopTime: 0,
        wasCompleted: false,
      },
    },
    {
      name: "timer-midpoint",
      label: { en: "On Timer Midpoint (50%)" },
      event: {
        remainingTime: 0,
        elapsedTime: 0,
        progressPercentage: 50,
      },
    },
    {
      name: "timer-end",
      label: { en: "On Timer End" },
      event: {
        endTime: 0,
        totalDuration: 0,
      },
    },
  ],
};
