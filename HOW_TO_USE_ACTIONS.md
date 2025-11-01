# How to Use Timer Actions in WeWeb

## Overview
The timer component exposes action functions as component variables that you can call from anywhere in WeWeb.

## Accessing Timer Actions

All timer actions are available as component variables with type `action`. This means you can trigger them from:
- Button clicks
- Workflow actions
- Change variable actions
- Formula execution
- Any other WeWeb workflow

## Available Actions

### 1. Start Timer Action
**Variable Name**: `[Your Timer].startTimer`

**What it does**:
- Starts the countdown from the configured duration
- Resets timer to full duration
- Begins ticking

**How to use**:
1. Add a button to your page
2. Add a workflow on button click
3. Choose "Execute JavaScript" or "Execute a workflow"
4. Call the action: `[Your Timer Element].startTimer()`

**Alternative - Change Variable**:
1. Add workflow action: "Change Variable"
2. Select variable: `[Your Timer].startTimer`
3. Set value to: Execute (this triggers the function)

### 2. Pause Timer Action
**Variable Name**: `[Your Timer].pauseTimer`

**What it does**:
- Pauses the countdown
- Preserves remaining time
- Stops ticking

**How to use**:
```
Workflow Action: Change Variable
Variable: [Timer].pauseTimer
Action: Execute
```

Or in JavaScript:
```javascript
[Timer].pauseTimer()
```

### 3. Resume Timer Action
**Variable Name**: `[Your Timer].resumeTimer`

**What it does**:
- Resumes a paused timer
- Continues from where it paused
- Starts ticking again

**How to use**:
```
Workflow Action: Change Variable
Variable: [Timer].resumeTimer
Action: Execute
```

### 4. Stop Timer Action
**Variable Name**: `[Your Timer].stopTimer`

**What it does**:
- Stops the timer completely
- Keeps current remaining time
- Does NOT reset

**How to use**:
```
Workflow Action: Change Variable
Variable: [Timer].stopTimer
Action: Execute
```

### 5. Reset Timer Action
**Variable Name**: `[Your Timer].resetTimer`

**What it does**:
- Resets to initial duration
- Does NOT start the timer
- Clears all progress

**How to use**:
```
Workflow Action: Change Variable
Variable: [Timer].resetTimer
Action: Execute
```

## Complete Examples

### Example 1: Start/Pause Toggle Button

**Setup**:
1. Add a button element
2. Bind button text:
   ```
   [Timer].isRunning && ![Timer].isPaused ? "Pause" : "Start"
   ```
3. Add workflow on button click with conditions:

**Condition 1** - If running and not paused (Pause it):
```
Condition: [Timer].isRunning === true AND [Timer].isPaused === false
Action: Execute variable [Timer].pauseTimer
```

**Condition 2** - If paused (Resume it):
```
Condition: [Timer].isPaused === true
Action: Execute variable [Timer].resumeTimer
```

**Else** - If not running (Start it):
```
Action: Execute variable [Timer].startTimer
```

### Example 2: Reset Button

**Setup**:
1. Add a button with text "Reset"
2. Add workflow on click:
   ```
   Action: Execute variable [Timer].resetTimer
   ```

### Example 3: Start Timer on Page Load

**Setup**:
1. Add a workflow on "Page is loaded" trigger
2. Add action:
   ```
   Action: Execute variable [Timer].startTimer
   ```

### Example 4: Stop Timer When User Completes Task

**Setup**:
1. On your "Submit" button workflow
2. Add actions:
   ```
   Action 1: Execute variable [Timer].stopTimer
   Action 2: Show notification with remaining time
   ```

### Example 5: Smart Timer Control Panel

**Setup**: Create multiple buttons
- **Start Button**
  - Visible when: `![Timer].isRunning`
  - Action: Execute `[Timer].startTimer`

- **Pause Button**
  - Visible when: `[Timer].isRunning && ![Timer].isPaused`
  - Action: Execute `[Timer].pauseTimer`

- **Resume Button**
  - Visible when: `[Timer].isPaused`
  - Action: Execute `[Timer].resumeTimer`

- **Stop Button**
  - Visible when: `[Timer].isRunning`
  - Action: Execute `[Timer].stopTimer`

- **Reset Button**
  - Always visible
  - Action: Execute `[Timer].resetTimer`

## Using Actions in JavaScript

If you're using custom JavaScript in WeWeb, you can call the actions directly:

```javascript
// Get the timer component
const timer = ww.getComponent('your-timer-element-id');

// Call actions
timer.startTimer();
timer.pauseTimer();
timer.resumeTimer();
timer.stopTimer();
timer.resetTimer();
```

## Combining with Variables

You can create smart workflows that combine actions with timer variables:

### Warning at 10 Seconds
```
Workflow: On Timer Tick event
Condition: [Timer].remainingTime === 10
Actions:
  1. Show notification "10 seconds remaining!"
  2. Play warning sound
```

### Auto-stop at 50%
```
Workflow: On Timer Midpoint event
Actions:
  1. Execute [Timer].stopTimer
  2. Show message "Halfway done!"
```

### Conditional Start
```
Workflow: On button click
Condition: [SomeVariable] > 0
Action: Execute [Timer].startTimer
Else: Show error "Cannot start timer"
```

## Troubleshooting

### Action doesn't work
1. **Check component name**: Make sure you're referencing the correct timer element
2. **Verify action syntax**: `[TimerElementName].actionName` (no parentheses in WeWeb)
3. **Check conditions**: Ensure workflow conditions allow the action to execute
4. **Console errors**: Open browser console to see JavaScript errors

### Action executes but nothing happens
1. **Timer already in that state**: e.g., trying to start an already running timer
2. **Duration is zero**: Check that hours, minutes, or seconds are set
3. **Editor mode**: Actions don't run in editor preview mode, only in published/preview

### Multiple executions
1. **Check for duplicate workflows**: Make sure you don't have multiple workflows calling the same action
2. **Event bubbling**: If using button in container, make sure click events don't bubble

## Best Practices

1. **Use meaningful conditions**: Always check timer state before executing actions
   ```
   Good: IF [Timer].isRunning THEN pause ELSE start
   Bad: Just calling start repeatedly
   ```

2. **Provide user feedback**: Show notifications or UI changes when actions execute
   ```
   After: Execute [Timer].startTimer
   Then: Show notification "Timer started!"
   ```

3. **Handle edge cases**: Consider what happens when:
   - User clicks multiple times quickly
   - Timer reaches zero
   - Duration is 0:00:00

4. **Test thoroughly**: Test all action combinations:
   - Start → Pause → Resume → Stop
   - Start → Stop → Reset → Start
   - Reset while running
   - etc.

5. **Use timer events**: Combine actions with timer events for powerful workflows
   ```
   On Timer End:
     - Stop any related processes
     - Execute [Timer].resetTimer
     - Show completion screen
   ```

## Quick Reference

| Action | Variable Path | When to Use |
|--------|--------------|-------------|
| Start | `[Timer].startTimer` | Begin countdown |
| Pause | `[Timer].pauseTimer` | Temporarily stop |
| Resume | `[Timer].resumeTimer` | Continue after pause |
| Stop | `[Timer].stopTimer` | End timer early |
| Reset | `[Timer].resetTimer` | Go back to start |

## Need Help?

Make sure:
1. ✅ Timer component is on the page
2. ✅ Timer has a unique name/ID
3. ✅ Duration is configured (not 0:00:00)
4. ✅ You're using the correct variable path
5. ✅ Workflow conditions are properly set
6. ✅ You're testing in preview/published mode (not editor)
