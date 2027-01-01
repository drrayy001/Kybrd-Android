# Text Expansion

> **Where:** Home → **Text Expansion**
>
> **Free or Pro:** Free for up to **5** text expansions and **5** folders. Pro: unlimited.

Text Expansion turns a short keyword into longer text. Type `/addr` and Kybrd writes your full address; type `brb` and it writes "be right back". Expansions can also hold live values: today's date, what you copied, your location, a field you fill in, a choice list, a counter and more.

---

## The Text Expansion screen

- **Folder tabs** across the top. **All** shows everything; each folder you create gets its own tab.
- **⋮ menu**: **Folders** (manage folders) and **Sort Text**.
- **The list**: each card shows the keyword, the text it expands to, and an **Aa** badge if it is case sensitive.
- **+ (Create Shortcut)**: add a new expansion.

When there are none yet you see **It's quiet in here.** "Tap the + button to add a shortcut." An empty folder says **No text expansions in this folder**: "Add text expansions to organize them in this folder."

### Actions on an expansion

- **Tap** a card to edit it.
- **Long-press** a card to preview it.
- Tap **Options** (⋮) on a card for **Text Expansion Options**: **Info & Guide**, **Disable** / **Enable**, **Edit**, **Move to Folder**, **Delete**.

**Delete** asks **Delete Shortcut?**: "Are you sure you want to delete the shortcut '*keyword*'? This action cannot be undone."

**Disable** keeps the expansion but stops it from expanding until you enable it again.

### Sort Text

| Choice | Order |
|---|---|
| **Newest First** | The most recently created first (default). |
| **Recently Used** | The ones you used last first. |
| **Trigger (A to Z)** | By keyword. |
| **Text (A to Z)** | By the expanded text. |

---

## Create a text expansion

1. Open **Text Expansion** and tap **+** (**Create Shortcut**).
2. In **Expanded Text**, type the full text (**Type the full text here...**). Use **INSERT VARIABLE** to add live values (see below).
3. Tap **Keyword Trigger** ("Keyword that expands this text") and enter the keyword: "Enter the keyword that expands into your text (e.g. /addr, @email, brb)."
4. Set the options below if you want.
5. Tap **Create Shortcut**. When editing an existing one the button is **Save Changes**.

Errors you may see: **Please enter a keyword trigger**, **This keyword is already used!**, **Please enter expanded text**.

**Tip:** start keywords with a symbol (`/addr`, `;sig`, `@mail`) so they never match a normal word you type.

### Options

| Option | What it does | Default | Choices |
|---|---|---|---|
| **Keyword Trigger** | Keyword that expands this text. | – | Any text |
| **Execution Mode** | How the expansion is applied when matched. | Instant (Exact Match) | See below |
| **Case Sensitive** | Match exact uppercase and lowercase. | Off | On / Off |
| **Suggestion Strip Expansion Chip** | Show matching text expansions in the suggestion strip when typing. | On | On / Off |
| **Folder** | Assign to a folder for organization. | All | All, or any folder |

### Execution Mode

| Choice | Full name in the picker | What happens |
|---|---|---|
| **Tap Chip Only** | Manual (Tap chip in suggestion strip) | A chip appears in the suggestion strip. Nothing expands until you tap it. |
| **On Enter Key** | On Enter Key (Expand when Enter is pressed) | Type the keyword, then press Enter to expand. |
| **Dynamic Action Key** | Dynamic Action Key (Enter morphs to text expansion button) | The Enter key changes into an expand button while the keyword is typed. Tap it to expand. |
| **On Double Space** | On Double Space (Auto-expand on double space) | Type the keyword and press space twice. |
| **Instant (Exact Match)** | Instant (Auto-expand on exact match) | Expands as soon as you finish typing the exact keyword. |

---

## Variables

Tap **INSERT VARIABLE** in the editor and pick one. Some ask a question first (a format, a field name).

| Variable | Name | What it does | Example |
|---|---|---|---|
| `{cursor}` | Cursor Position | Positions the text cursor at this exact spot after the phrase expands. | `Hello {cursor}, hope you are doing well!` → the cursor lands after "Hello ". |
| `{clipboard}` or `{clip}` | Clipboard Content | Pastes the text or link currently copied to your device's clipboard. | `Tracking reference: {clipboard}` → "Tracking reference: TRK-984210" |
| `{date}` | Dynamic Date | Inserts current or calculated date with custom formatting and date math. | `Payment due by: {date+7d}` |
| `{time}` | Dynamic Time | Inserts current system time with 12-hour, 24-hour, or timestamp formats. | `Call scheduled for {time:hh:mm a}` → "02:30 PM" |
| `{location}` | Current Location | Inserts your street address, city, state, postal code, GPS, or map link. | `I'm currently at {location:city}.` |
| `{input}` | Fill-in Field | Prompts an interactive popup dialog when triggered to enter dynamic text. | `Hello {input:Client Name}, welcome to our team!` |
| `{select}` | Choice List | Asks you to pick one of your choices before inserting. | `Payment by {select:Cash\|Card\|Transfer}.` |
| `{random}` | Random Pick | Inserts one of your choices at random, or a random number. | `{random:Thanks!\|Thank you!\|Much appreciated!}` |
| `{counter}` | Counter | A number that goes up by one each time the shortcut is used. | `Invoice #{counter:invoice:1000}` → "Invoice #1000", then "#1001" |
| `{countdown}` | Days Until | Inserts the number of days left until a date. | `Only {countdown:2027-01-01} days until the new year!` |

### Variable details

**`{date}`**: "You can customize the date format pattern (e.g. yyyy-MM-dd, dd/MM/yyyy) and calculate future or past dates with date math (+1d, -7d, +1m, +1y)."

| Form | Meaning |
|---|---|
| `{date}` | Current date in default format |
| `{date+1d}` | Date offset by days (+1d, +7d, -1d) |
| `{date+1w}` | Date offset by weeks (+1w, +2w) |
| `{date+1m}` | Date offset by months (+1m, +3m) |
| `{date+1y}` | Date offset by years (+1y) |
| `{date:yyyy-MM-dd}` | Custom date format pattern |

When you insert `{date}` from the menu, **Date Format Pattern** asks you to "Select a preset or enter custom date symbols (e.g. yyyy-MM-dd)."

**`{time}`**

| Form | Meaning |
|---|---|
| `{time}` | Current time in 24-hour format (HH:mm) |
| `{time:hh:mm a}` | 12-hour format with AM/PM (hh:mm a) |
| `{time:HH:mm:ss}` | Time with seconds (HH:mm:ss) |

**`{location}`**: "Fetches your device's current location and formats it according to the specified modifier tag." Needs location permission.

| Form | Picker label | Meaning |
|---|---|---|
| `{location:street}` | Street Name | Street name |
| `{location:address}` | Full Address | Full postal street address |
| `{location:city}` | City | City name |
| `{location:state}` | State | State or province |
| `{location:zip}` | ZIP / Postal Code | ZIP or postal code |
| `{location:coords}` | GPS Coordinates | Latitude and longitude coordinates |
| `{location:maps}` | Google Maps Link | Google Maps URL link |

**`{input}`**: "When the shortcut is triggered, a dialog pops up asking you to enter values for one or multiple dynamic fields before inserting the finalized text." In the editor, **Fill-in Field Variable** asks for a **Field Label (e.g. Client Name, Price, Order ID)**.

| Form | Meaning |
|---|---|
| `{input:Field Name}` | Dynamic field with custom label |
| `{input:Field Name:Default Value}` | Dynamic field with label and default value |

Example: `Hi {input:Customer}, your order #{input:Order ID:1001} has shipped.`

**`{select}`**: "When the shortcut is triggered, your choices appear as buttons above the keyboard. Tap one, or type something else, then insert." Separate choices with `|`.

**`{random}`**: "Each time the shortcut is used it picks a different choice, so repeated replies don't look the same. Give a range like 1-100 for a random whole number." `{random:A|B|C}` picks one of the choices; `{random:1-100}` gives a whole number in the range, for example `Your code is {random:1000-9999}`.

**`{counter}`**: "Starts at 1 and goes up by one with every expansion. Give it a name to keep separate counters, and a start number to begin from it."

| Form | Meaning |
|---|---|
| `{counter}` | Shared counter, starting at 1 |
| `{counter:invoice}` | Its own counter, by name |
| `{counter:invoice:1000}` | Named counter starting at 1000 |

**`{countdown}`**: "Counts the days from today to the date. A date without a year, like 12-25, counts to its next time each year. Past dates show 0."

| Form | Meaning |
|---|---|
| `{countdown:2027-01-01}` | Days until a date (year-month-day) |
| `{countdown:12-25}` | Days until the next 25 December |

---

## Folders

> **Where:** Text Expansion → **⋮** → **Folders**

- **Create Folder**: add a new folder.
- **Folder Options** on each folder: **Rename Folder**, **Delete**, and **Hide from Tabs** / **Show in Tabs**.
- Drag folders to reorder the tabs.
- **Delete Folder?**: "Are you sure you want to delete '*name*'? Items inside will be moved to All."
- **Move an expansion:** card **Options** → **Move to Folder** → **Move Text Expansion**: "Select a destination folder for this shortcut:".

---

## Use text expansions on the keyboard

**By keyword:** type the keyword in any app. Depending on its Execution Mode it expands at once, on Enter, on a double space, or when you tap its chip in the suggestion strip.

**From the panel:** tap the **Text Expansion** tool in the keyboard toolbar (pinned by default).

- Scroll or use **Search expansions…** to find one. Each shows its keyword and "→ *text*".
- Tap one to insert it.
- Folder tabs (**All** and your folders) filter the list.
- **Add expansion** (+) opens the app to create a new one.
- Empty: "No text expansions saved yet. Create expansions in the Kybrd app."

---

## Free limit

Free users can have **5** active custom text expansions and **5** folders. When you reach the limit you see **Text Expansions Limit**: "Free users are limited to 5 active custom text expansions." It shows "*N* of 5 shortcuts used" with **Upgrade to Pro** and **Dismiss**.

The limit holds everywhere you can add one. At the limit, the **+** button in the keyboard's Text Expansion panel shows **Limit reached**: "Free includes 5 text expansions. Get Kybrd Pro for unlimited." **Purchase** opens the upgrade screen. A sixth folder shows **Folder Limit Reached**: "Free users can create up to 5 custom folders. Upgrade to Pro for unlimited folders."

## Permissions

Some variables need a permission. If one is missing you see **Permission Required**: "Kybrd needs *permission* permission to use the *action* action. Please grant the permission to enable it." Tap **Grant Permission**. For example, `{location}` needs Location.
