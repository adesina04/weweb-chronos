# Text Timer Component - Usage Guide

## Overview
A countdown timer component for WeWeb with full workflow integration.

## Setup

### 1. Install and Serve Locally
```bash
npm install
npm run serve --port=3000
```

### 2. Add to WeWeb Editor
- Open your WeWeb project
- Click the developer tools icon
- Add custom element with your local URL (e.g., `http://localhost:3000`)

## Configuration

### Timer Duration
Set the countdown duration using:
- **Hours**: 0-99
- **Minutes**: 0-59
- **Seconds**: 0-59

### Display Template
Customize how the timer displays using placeholders:
- `{{hours}}` - Hours remaining
- `{{minutes}}` - Minutes remaining
- `{{seconds}}` - Seconds remaining
- `{{milliseconds}}` - Centiseconds (0-99)

Example: `"Time left: {{minutes}}:{{seconds}}"`

### Options
- **Auto Start**: Timer starts automatically when page loads
- **Auto Reset**: Timer resets automatically when it reaches zero
- **Show Milliseconds**: Display centiseconds (updates every 10ms)
- **Pad with Zeros**: Format numbers with leading zeros (05 vs 5)

### Styling
- **Text Color**: Color of the timer display
- **Font Size**: Size of the timer text
- **Font Weight**: Weight of the font (Light to Extra Bold)
- **Text Alignment**: Left, Center, or Right

## Using Actions in Workflows

### How to Execute Timer Actions

1. **Add a Button** to your page
2. **Add a Workflow** to the button's click event
3. **Choose Action**: "Execute element action"
4. **Select Element**: Choose your Timer element
5. **Select Function**: Pick from available actions

### Available Actions

#### Start Timer
**Function Code**: `start`
- Starts the countdown from the configured duration
- Resets the timer to full duration
- Does nothing if timer is already running

**Example Use Cases**:
- Button click to start countdown
- Page load trigger (or use Auto Start setting)
- User interaction event

#### Pause Timer
**Function Code**: `pause`
- Pauses the countdown
- Preserves remaining time
- Does nothing if timer is not running or already paused

**Example Use Cases**:
- Pause button
- User navigates away
- Conditional pause based on user action

#### Resume Timer
**Function Code**: `resume`
- Resumes a paused timer
- Continues from remaining time
- Does nothing if timer is not paused

**Example Use Cases**:
- Resume button
- User returns to page
- Conditional resume

#### Stop Timer
**Function Code**: `stop`
- Stops the timer completely
- Preserves current remaining time
- Does NOT reset to initial duration
- Does NOT trigger "timer-end" event

**Example Use Cases**:
- Cancel button
- User completes task early
- Error condition

#### Reset Timer
**Function Code**: `reset`
- Resets timer to initial duration
- Does not start the timer
- Updates all variables to initial state

**Example Use Cases**:
- Reset button
- Restart functionality
- Clear and prepare for new countdown

## Accessing Timer Variables

All timer data is exposed as component variables that you can use in:
- Bindings
- Formulas
- Conditional visibility
- Workflow conditions

### Available Variables

Access via: `[Your Timer Element].[Variable Name]`

| Variable Name | Type | Description |
|--------------|------|-------------|
| `remainingTime` | Number | Seconds remaining |
| `elapsedTime` | Number | Seconds elapsed |
| `progressPercentage` | Number | Progress (0-100) |
| `isRunning` | Boolean | Timer is active |
| `isPaused` | Boolean | Timer is paused |
| `hours` | Number | Hours remaining |
| `minutes` | Number | Minutes remaining |
| `seconds` | Number | Seconds remaining |
| `milliseconds` | Number | Centiseconds (0-99) |

### Example: Using Variables

**Show message when timer is running:**
- Add text element
- Bind visibility to `[Timer].isRunning`

**Create progress bar:**
- Add div element
- Bind width to `[Timer].progressPercentage + '%'`

**Display remaining time:**
- Add text element
- Bind content to `[Timer].minutes + ':' + [Timer].seconds`

**Conditional actions:**
- In workflow conditions
- Use `[Timer].remainingTime < 10` to trigger warning
- Use `[Timer].progressPercentage >= 50` for halfway point

## Event Triggers

### On Timer Start
**Event Name**: `timer-start`

Triggered when timer starts (via action or auto-start).

**Event Data**:
- `startTime` - Timestamp when started (milliseconds)
- `totalDuration` - Total duration in seconds

**Use Cases**:
- Start background music
- Show "timer started" notification
- Log start time
- Begin parallel process

### On Timer Pause
**Event Name**: `timer-pause`

Triggered when timer is paused.

**Event Data**:
- `remainingTime` - Seconds remaining
- `elapsedTime` - Seconds elapsed

**Use Cases**:
- Pause related animations
- Save state
- Show pause indicator

### On Timer Resume
**Event Name**: `timer-resume`

Triggered when paused timer resumes.

**Event Data**:
- `remainingTime` - Seconds remaining
- `elapsedTime` - Seconds elapsed

**Use Cases**:
- Resume animations
- Hide pause indicator
- Log resume action

### On Timer Stop
**Event Name**: `timer-stop`

Triggered when timer is stopped (not when it completes naturally).

**Event Data**:
- `stopTime` - Timestamp when stopped
- `wasCompleted` - Boolean (false when manually stopped)

**Use Cases**:
- Clean up resources
- Save progress
- Show cancellation message

### On Timer End
**Event Name**: `timer-end`

Triggered when timer reaches zero naturally.

**Event Data**:
- `endTime` - Timestamp when completed
- `totalDuration` - Total duration in seconds

**Use Cases**:
- Show completion message
- Play sound effect
- Navigate to next page
- Trigger next workflow

### On Timer Midpoint (50%)
**Event Name**: `timer-midpoint`

Triggered once when timer reaches 50% progress.

**Event Data**:
- `remainingTime` - Seconds remaining
- `elapsedTime` - Seconds elapsed
- `progressPercentage` - Will be ~50

**Use Cases**:
- Show halfway notification
- Change UI color/style
- Trigger reminder

### On Timer Tick
**Event Name**: `timer-tick`

Triggered continuously while timer runs (every 10-100ms).

**Event Data**:
- `remainingTime` - Seconds remaining
- `elapsedTime` - Seconds elapsed
- `progressPercentage` - Progress (0-100)
- `hours`, `minutes`, `seconds`, `milliseconds`
- `isRunning`, `isPaused`

**Use Cases**:
- Update custom displays
- Sync with other components
- Real-time calculations
- **Warning**: Fires frequently, use carefully to avoid performance issues

## Common Patterns

### Pattern 1: Start/Pause Toggle Button

**Setup**:
1. Add button
2. Bind button text to: `[Timer].isRunning && ![Timer].isPaused ? 'Pause' : 'Start'`
3. Add workflow on click:
   - Condition: `[Timer].isRunning && ![Timer].isPaused`
   - Action: Execute `pause` on Timer
4. Add else condition:
   - Condition: `[Timer].isPaused`
   - Action: Execute `resume` on Timer
5. Add final else:
   - Action: Execute `start` on Timer

### Pattern 2: Countdown with Auto-Reset Loop

**Setup**:
1. Enable "Auto Start" and "Auto Reset" in timer settings
2. Timer will continuously count down and restart
3. Use "On Timer End" event to track number of cycles

### Pattern 3: Warning at 10 Seconds

**Setup**:
1. Add workflow on "On Timer Tick" event
2. Condition: `event.remainingTime === 10`
3. Action: Show notification "10 seconds remaining!"

### Pattern 4: Progress Bar

**Setup**:
1. Add container div (background bar)
2. Add inner div (progress fill)
3. Bind inner div width to: `[Timer].progressPercentage + '%'`
4. Bind background color based on progress:
   - Green if `> 50%`
   - Yellow if `> 25%`
   - Red if `<= 25%`

### Pattern 5: Timed Quiz Question

**Setup**:
1. Set timer to 30 seconds
2. Enable Auto Start
3. Add workflow on "On Timer End":
   - Mark question as timed out
   - Disable answer buttons
   - Show correct answer
4. Add submit button with action to execute `stop` on timer
   - Prevents timer-end event from firing

## Best Practices

1. **Don't abuse timer-tick**: It fires very frequently. Use it only when necessary.

2. **Use appropriate interval**: Enable milliseconds only if you need that precision. It uses more CPU.

3. **Clean up on timer-end**: Always handle the timer-end event to prevent orphaned workflows.

4. **Consider mobile performance**: High-frequency updates can drain battery.

5. **Test edge cases**:
   - What happens if user pauses at 0 seconds?
   - What if duration is 0?
   - What if user starts timer multiple times?

6. **Use variables wisely**: Variables update in real-time, perfect for reactive UI.

7. **Don't mix auto-start with manual start**: Choose one pattern to avoid confusion.

## Troubleshooting

### Timer doesn't start
- Check that Auto Start is enabled OR you're calling the `start` action
- Verify timer duration is set (not 0:00:00)
- Check for JavaScript errors in console

### Actions not appearing
- Rebuild the component: `npm run build`
- Reload WeWeb editor
- Re-add the custom element

### Variables not updating
- Check variable binding syntax: `[ElementName].variableName`
- Verify timer is actually running
- Check browser console for errors

### Timer drifts/inaccurate
- This is expected with JavaScript timers
- For critical timing, use server-side validation
- Drift is typically < 100ms over several minutes

### Events firing multiple times
- Check if you have multiple workflows on same event
- Verify you're not starting timer multiple times
- Use workflow conditions to prevent duplicates

## Advanced Tips

### Sync with External Data
```
On timer tick:
- Update variable: externalData.timeRemaining = event.remainingTime
- Call API with remaining time
```

### Dynamic Duration
```
1. Bind duration properties to variables
2. Change variables before starting timer
3. Call start action - it will use new duration
```

### Multiple Timers
```
- Add multiple timer elements
- Name them uniquely (Timer1, Timer2, etc.)
- Control independently
- Use events to chain timers
```

### Save/Resume Progress
```
On timer pause:
- Save remainingTime to variable/localStorage
- On page load: Set duration to saved value
- Call start action
```
