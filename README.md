# WeWeb Chronos - Countdown Timer Component

This is an optimized countdown timer component for [WeWeb.io](https://www.weweb.io/). Clean display, millisecond input, and workflow triggers for start, pause, and stop. Saves time and eliminates the need for custom JavaScript in WeWeb.

## Features

- **Single Milliseconds Input**: Simplified duration configuration with one field (e.g., 60000 = 1 minute)
- **Clean Display Format**: Default mm:ss format without milliseconds for cleaner presentation
- **Optimized Performance**: Variables update only on key events (no continuous logging)
- **Control Toggles**: Bindable start/pause properties for workflow integration
- **13 Internal Variables**: Exposed for use in WeWeb workflows and formulas
- **6 Trigger Events**: start, pause, resume, stop, midpoint (50%), and end

## Installation

To run locally, first install all dependencies:

```bash
npm i
```

## Development

To serve locally, run:

```bash
npm run serve --port=[PORT]
```

Then go to WeWeb editor, open the developer popup, and add your custom element.

## Build

Before release, you can check for build errors by running:

```bash
npm run build --name=text-timer
```

Or use:

```bash
npx weweb build name="text-timer" type="wwobject"
```

## Usage

1. **Set Duration**: Enter duration in milliseconds (e.g., 300000 for 5 minutes)
2. **Control Timer**: Toggle "Run Timer" ON to start, OFF to stop and reset
3. **Pause/Resume**: Toggle "Pause Timer" ON to pause, OFF to resume
4. **Customize Display**: Use template placeholders: `{{hours}}`, `{{minutes}}`, `{{seconds}}`

## Internal Variables

Access these in WeWeb workflows:
- `remainingTime` - Remaining time in seconds
- `elapsedTime` - Elapsed time in seconds
- `progressPercentage` - Progress from 0-100
- `isRunning` - Boolean: timer is running
- `isPaused` - Boolean: timer is paused
- `hours`, `minutes`, `seconds`, `milliseconds` - Individual time units
- `lastStartedAt`, `lastPausedAt`, `lastResumedAt`, `lastStoppedAt` - Event timestamps

## Trigger Events

- **On Timer Start**: Fires when timer begins
- **On Timer Pause**: Fires when timer pauses
- **On Timer Resume**: Fires when timer resumes after pause
- **On Timer Stop**: Fires when timer stops (manual or completed)
- **On Timer Midpoint**: Fires once at 50% progress
- **On Timer End**: Fires when countdown completes

## Performance

This component is optimized to avoid continuous variable updates. Variables only change during key timer events, preventing log spam and reducing system load.

## License

This is a WeWeb custom element component.
