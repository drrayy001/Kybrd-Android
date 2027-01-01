# Clipboard Manager

> **Where:** Home → **Clipboard Manager** (the **Clipboard** history screen). Its settings: Clipboard screen → **⋮ Menu** → **Clipboard Settings**.
>
> **Free or Pro:** Free, with limits. Pro adds larger history, longer retention, more pins, entity and OTP detection, and screenshot suggestions (see [Free and Pro](#free-and-pro)).

Kybrd remembers what you copy (text, links and images) so you can paste it again later, pin the clips you use often, and paste the latest copy from the suggestion strip with one tap.

---

## Clipboard history screen (in the app)

- Three tabs: **Text**, **Image**, **URL**.
- **Search** (🔍): type in **Search clipboard…**. Tap **Close Search** to stop.
- **⋮ Menu**: **Clipboard Settings**, **Clear unpinned clips**, **Clear all clips**.

Each clip card has:

- **Pin / Unpin**: pinned clips are kept and never expire.
- **Options**: **Copy**, **Edit**, **Share**, **Delete**.
- **Open Link** on URL clips.
- A **Sensitive** label on clips that look like passwords or codes.

**Edit Clip** opens the text so you can change it. **Delete Clip** asks "Are you sure you want to delete this clip?". **Clear unpinned clips** asks "Are you sure you want to delete all unpinned clips?" (**Clear**). **Clear all clips** asks "Are you sure you want to delete all clips, including pinned ones?" (**Clear All**).

Empty tabs say **No text clips saved** ("Copied text will appear here automatically"), **No image clips saved** ("Copied images and screenshots will appear here"), or **No URL clips saved** ("Copied web links and URLs will appear here").

---

## Clipboard panel (on the keyboard)

> **Where on the keyboard:** the **Clipboard** tool (pinned in the toolbar by default)

1. Tap **Clipboard**. Your recent clips appear.
2. Filter with **All**, **Text** or **Images**, or tap **Search clips** and type in **Search clipboard…**.
3. Tap a clip to paste it.
4. **Pin** / **Unpin** and **Delete** are on each clip. After deleting you see **Clip deleted** with **Undo**.
5. **Clear history** asks whether to **Clear unpinned clips** or **Clear all clips**.

Sensitive clips are hidden: "Sensitive — tap to paste". When the list is empty: **No clipboard history**: "Copy something to see it here".

## The clipboard chip in the suggestion strip

When you copy something, it appears as a chip in the suggestion strip. Tap it to paste. With **Detect Entities in Clips** on (Pro), a copied phone number, link or address also gets action chips. The look of the chip (two lines or compact) is set in [Toolbar & Suggestion Strip](../look-and-feel/toolbar-and-suggestion-strip.md).

---

## Clipboard Settings

### Clipboard History

| Setting | What it does | Default |
|---|---|---|
| **Enable Clipboard History** | Automatically save copied text and images to history. | On |
| **Pinned Clips at Bottom** | List pinned entries at the end instead of the top. | Off |

### History Capacity & Limits

| Setting | What it does | Default | Choices |
|---|---|---|---|
| **Max Saved Items** | How many clips are kept. "Older unpinned items are automatically removed". | 100 Items (Pro), 25 Items (free) | 25 Items (Minimal storage), 50 Items (Light storage) **Pro**, 100 Items (Default, Standard history capacity) **Pro**, 200 Items (Large history) **Pro**, 500 Items (Maximum history) **Pro** |
| **History Expiry** | "Remove unpinned items after duration". | 24 Hours | Never (Keep clips indefinitely until manual deletion) **Pro**, 12 Hours, 24 Hours, 3 Days **Pro**, 7 Days **Pro** |
| **Max Characters per Clip** | Truncate long copies to save memory. | Unlimited | Unlimited, 1,000 Characters, 5,000 Characters, 20,000 Characters, 50,000 Characters |

For free users the subtitles read "Pro Feature · Upgrade to store up to 500 clips" and "Pro Feature · Unlock indefinite retention and custom durations".

### Suggestion Strip Chips

| Setting | What it does | Default | Choices / Pro |
|---|---|---|---|
| **Suggestion Strip Clipboard Chip** | Show copied text in the suggestion strip for 1-tap pasting. | On | Free |
| **Chip Display Timeout** | How long copied text stays visible in suggestion strip. | 5 Minutes | 30 Seconds (Dismiss quickly), 1 Minute (Standard suggestion duration), 2 Minutes (Extended display), 5 Minutes (Long display), Persistent (Keep until next copy or dismissal) |
| **Detect Entities in Clips** | Extract OTPs, links, and phone numbers from copied text. | On (Pro), off (free) | **Pro** |
| **Suggest Recent Screenshots** | Show copied screenshots in the suggestion strip for 1-tap pasting. | On (Pro) once photo access is allowed, off (free) | **Pro**. Turning it on asks for photo access. |

### Verification Codes & OTPs

| Setting | What it does | Default | Choices / Pro |
|---|---|---|---|
| **Instant OTP Detection** | Automatically detect verification codes from incoming notifications (SMS, WhatsApp, Telegram, etc.). | On (Pro) once notification access is allowed, off (free) | **Pro**. Turning it on opens Android's Notification Access page. |
| **Suggest Verification Codes (OTPs)** | Where verification codes appear as suggestion chips. | Any Field | **Off** (Do not show OTP suggestion chips), **Code Fields Only** (Show only when focusing OTP / PIN input fields), **Any Field** (Show chip in any input field when OTP is detected) |

**How to use Instant OTP Detection**

1. Turn on **Instant OTP Detection**, tap **Open Settings**, turn on access for Kybrd, then come back.
2. When a code arrives by SMS or a chat app, it shows up as a chip in the suggestion strip.
3. Tap the chip to fill the code.

If Android settings cannot be opened you see **Could not open notification settings**.

### Panel Display & Appearance

| Setting | What it does | Default | Choices |
|---|---|---|---|
| **Default View Mode** | Choose between compact multi-column grid or single-column list. | Grid View | Grid View (Multi-column compact layout), List View (Full-width single-column layout) |
| **Grid Columns** | Number of columns in grid layout (1 to 4). | 2 Columns | 1 Column, 2 Columns, 3 Columns, 4 Columns |
| **Preview Text Lines** | Maximum text lines shown on each clip preview. | Auto | Auto, 2 Lines, 4 Lines, 6 Lines, 8 Lines |
| **Time Label** | Timestamp format displayed under clip text. | When Copied | Hidden, When Copied, Time Left |
| **Show Clip Numbers** | Number every clip by its position in history (#1, #2...). | Off | On / Off |
| **Undo Clip Deletion** | Show floating undo bar after deleting a clip. | On | On / Off |
| **Search in Panel** | Show quick search button in clipboard panel header. | On | On / Off |
| **Show Clipboard in Tools Panel** | Show Clipboard icon in the keyboard tools panel and toolbar. | On | On / Off |

### Security & Privacy

| Setting | What it does | Default | Choices / Pro |
|---|---|---|---|
| **Sensitive Clips Handling** | How passwords, OTPs, and secret tokens are managed. | Mask & Purge | **Mask & Purge** (Auto-hide preview and auto-erase after timeout), **Keep Normally** (Treat sensitive text like normal clips), **Never Save** (Block sensitive text from being saved to history) |
| **Detect Sensitive Data** | Automatically detect passwords and secret tokens. | On | Free |
| **Mask Sensitive Chips** | Hide passwords and sensitive text as dots in the suggestion strip. | On | Free |
| **Sensitive Clip Auto-Purge** | Erase sensitive passwords and OTPs after timeout. | 5 Minutes | 1 Minute, 5 Minutes (Standard safety timeout), 15 Minutes, 1 Hour |
| **Clear After Password Paste** | Wipe clip from history and clipboard immediately after paste into password fields. | Off | Free |

---

## Free and Pro

| | Free | Pro |
|---|---|---|
| History size | Up to 25 clips (50, 100, 200 and 500 are locked) | Up to 500 (100 by default) |
| Expiry | 12 or 24 hours (24 by default) | Also 3 days, 7 days, or Never |
| Pinned clips | Up to 3 | Unlimited |
| Detect Entities in Clips | – | ✓ |
| Suggest Recent Screenshots | – | ✓ |
| Instant OTP Detection | – | ✓ |
| Detect Sensitive Data | ✓ | ✓ |
| Clear After Password Paste | ✓ | ✓ |

On the free plan the keyboard keeps at most 25 clips for at most 24 hours, and Detect Entities in Clips, Suggest Recent Screenshots and Instant OTP Detection stay off.

Trying to pin a fourth clip, or picking a locked choice, opens the Pro upgrade screen.

**If Pro ends:** the clipboard falls back to the free values above. Your Pro choices are kept, and they come back when you get Pro again.
