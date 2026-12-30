# Date & Time

> **Where:** Home → **Smart Tools & AI** → **Date & Time** ("Insert current date, time, or custom timestamps as you type")
>
> **Free or Pro:** Free

Type a word like **today**, **tomorrow** or **now**, and Kybrd offers the date or time in the suggestion strip. Tap it to put it in your text.

---

## How to use it

1. In any text field, type a date word: `today`, `tomorrow`, `yesterday`, `date`, `/d`, or `/date`.
2. A date chip appears in the suggestion strip, for example `29/12/2026`. Other formats appear next to it, such as `Tue, Dec 29, 2026` and `29 December 2026`.
3. Tap a chip. The word you typed is replaced by the date.

For the time, type `now`, `time`, `clock`, `current time`, `/t` or `/time`.

**Dates and times from now (offsets):**

- Dates: "after 3 days", "in 1 week", "2 months ago", "one month ago".
- Times: "in 15 min", "in 1 hour", "in half an hour", "in 90 minutes".
- Numbers can be digits or English words ("three", "twenty").
- If you convert between units (for example "in 80 hour"), Kybrd can also show the length in days and hours.

---

## Settings

### Status

| Setting | What it does | Default |
|---|---|---|
| **Inline Date & Time Triggers** | Turns the whole tool on or off. On: "Active · Expands date and time shortcuts". Off: "Disabled · Typing trigger will not evaluate". | On |

### Date Format

| Setting | What it does | Default |
|---|---|---|
| **Date Format Pattern** | How the main date chip is written. The subtitle shows a preview. "Select a preset or enter custom date symbols (e.g. yyyy-MM-dd)." | `dd/MM/yyyy` |

Presets include: `M/d/yy`, `M/d/yyyy`, `MMM d, yyyy`, `MMMM d, yyyy`, `EEE, MMM d, yyyy`, `EEEE, MMMM d, yyyy`, `d MMM yyyy`, `d MMMM yyyy`, `EEEE, d MMMM yyyy`, `MMM d`, `d MMM`, `EEEE, d MMMM`, `EEE, d MMM`, `dd/MM/yy`, `dd.MM.yy`, `dd-MM-yy`, `dd/MM/yyyy`, `dd.MM.yyyy`, `dd-MM-yyyy`, `yyyy-MM-dd`, `yyyy/MM/dd`, `yyyy.MM.dd`, `yyyyMMdd`, `MM/dd/yy`, `MM/dd/yyyy`, `MM-dd-yyyy`, `MM.dd.yyyy`, `yyyy-'W'ww` (week number), `yyyy-DDD` (day of the year).

**Pattern letters:** `d` day, `M` month (`MMM` = Dec, `MMMM` = December), `y` year, `E` weekday (`EEE` = Tue, `EEEE` = Tuesday).

### Date Triggers & Behavior

| Setting | What it does | Default |
|---|---|---|
| **Date Trigger Keywords** | "Words that trigger date insertion while typing." Add or remove words, separated by commas. | today, tomorrow, yesterday, /d, date |
| **Execution Mode** | "How date is inserted when matched." See [Execution modes](#execution-modes). | Tap Chip Only |
| **Suggestion Strip Date Chip** | "Show formatted current date chip in the suggestion strip." | On |
| **Natural Date Offsets** | "Recognize phrases like 'after 3 days', 'in 1 week', '2 months ago'." | On |

### Time Format

| Setting | What it does | Default |
|---|---|---|
| **Time Format Pattern** | How the time chip is written. "Select a preset or enter custom time symbols (e.g. HH:mm, hh:mm a)." | `HH:mm` |

Presets: `h:mm a`, `hh:mm a`, `h:mm:ss a`, `hh:mm:ss a`, `h:mm a, z`, `hh:mm a, z` (12-hour), and `HH:mm`, `HH:mm:ss`, `H:mm`, `H:mm:ss`, `HH:mm:ss.SSS`, `HH'h' mm'm'`, `HH'h' mm'm' ss's'`, `HH:mm z`, `HH:mm:ss z`, `HH:mm:ss Z` (24-hour).

**Pattern letters:** `H` hour 0–23, `h` hour 1–12, `m` minutes, `s` seconds, `a` AM/PM, `z` time zone.

### Time Triggers & Behavior

| Setting | What it does | Default |
|---|---|---|
| **Time Trigger Keywords** | "Words that trigger time insertion while typing." | now, /t, current time, time, clock |
| **Execution Mode** | "How time is inserted when matched." | Tap Chip Only |
| **Suggestion Strip Time Chip** | "Show formatted current time chip in the suggestion strip." | On |
| **Natural Time Offsets** | "Recognize phrases like 'in 15 min', 'in 1 hour', 'in half an hour'." | On |

---

## Execution modes

The same choices appear in every Smart Tool.

| Mode | What happens |
|---|---|
| **Tap Chip Only** (Manual) | The result waits in the suggestion strip. Nothing happens until you tap it. |
| **On Enter Key** | Pressing Enter inserts the result (or runs the action). |
| **Dynamic Action Key** | The Enter key changes into a button for this tool (for example a Date button). Tap it to insert. |
| **On Double Space** | Pressing space twice inserts the result. |

Some tools, such as Contacts, also offer **Instant (Exact Match)**: the action runs as soon as an exact match is typed.

**Tip:** keep **Tap Chip Only** if you often type words like "now" or "today" in normal sentences. The chip only appears; your text stays as it is unless you tap it.
