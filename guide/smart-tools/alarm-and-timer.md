# Alarm & Timer

> **Where:** Home → **Smart Tools & AI** → **Alarm & Timer** ("Set clock alarms and countdown timers directly while typing")
>
> **Free or Pro:** Free

Set an alarm or start a countdown timer from any text field, without opening the Clock app.

---

## How to use it

**Alarm**

1. Type `alarm` (or `/alarm`, `wake me`, `set alarm`, `wake`) followed by a time, for example `alarm 7:30`, `alarm 8am Wake up`, or `/alarm in 30m`.
2. An alarm chip appears in the suggestion strip. Tap it.
3. Kybrd sets the alarm in your phone's Clock app. Words after the time (like "Wake up") become the alarm's label.

Times can be written as `7:30`, `7:30 pm`, `7pm`, `19:30`, `730`, `1930`, or relative: `in 30m`, `in 1h`, `1h 30m`. If you type only `alarm`, Kybrd suggests an alarm for the next hour.

**Timer**

1. Type `timer` (or `/timer`, `countdown`) followed by a duration, for example `timer 10 min Pizza`, `/timer 1h 30m` or `/timer 45s`.
2. Tap the timer chip. The timer starts in your Clock app.

If you type only `timer`, Kybrd uses the **Default Duration** (5 minutes).

---

## Settings

### Status

| Setting | What it does | Default |
|---|---|---|
| **Inline Alarm & Timer Triggers** | Turns alarms and timers from typing on or off. On: "Active · Sets alarms and timers from typing". | On |

### Alarm Format

| Setting | What it does | Default | Choices |
|---|---|---|---|
| **Default Time Format** | How alarm times are read and shown. | 24-hour | **12-hour** (e.g. 7:30 AM / 7:30 PM), **24-hour** (e.g. 19:30) |

### Alarm Triggers & Behavior

| Setting | What it does | Default |
|---|---|---|
| **Alarm Trigger Keywords** | "Words that trigger alarm while typing." | alarm, wake me, set alarm, wake |
| **Execution Mode** | "How alarm is set when matched." Choices: Tap Chip Only, On Enter Key, Dynamic Action Key (Enter morphs to Alarm button), On Double Space. See [Execution modes](date-and-time.md#execution-modes). | Tap Chip Only |
| **Suggestion Strip Alarm Chip** | "Show quick clock alarm chip in the suggestion strip." | On |

### Timer Settings

| Setting | What it does | Default | Choices |
|---|---|---|---|
| **Default Duration** | "Default countdown duration when no time is specified." | 5 Minutes | 1 Minute, 3 Minutes, 5 Minutes, 10 Minutes, 15 Minutes, 30 Minutes, 1 Hour |

### Timer Triggers & Behavior

| Setting | What it does | Default |
|---|---|---|
| **Timer Trigger Keywords** | "Words that trigger countdown timer while typing." | timer, countdown |
| **Execution Mode** | "How timer is started when matched." Dynamic Action Key turns Enter into a Timer button. | Tap Chip Only |
| **Suggestion Strip Timer Chip** | "Show countdown timer chip in the suggestion strip." | On |

### Voice Commands · Alarm · Experimental, and Voice Commands · Timer · Experimental

Double-tap the mic and say "set an alarm for 9 pm" or "timer 10 minutes". Free. See [Voice commands](../typing-input/voice-typing.md#voice-commands).

---

**Limits**

- Alarms and timers are set in your phone's Clock app, so a Clock app that supports alarms must be installed.
- For a reminder with a task ("remind me to call Ali at 5"), use [Reminders](reminders.md) instead.
