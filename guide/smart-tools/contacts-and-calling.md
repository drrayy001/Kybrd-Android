# Contacts & Calling

> **Where:** Home → **Smart Tools & AI** → **Contacts & Calling** ("Search contacts with @name, paste phone numbers, and call directly")
>
> **Free or Pro:** Pro (settings, typing triggers, and the Contacts panel's Insert and Call buttons)
>
> **Needs:** the Contacts permission. **Auto Dial instantly** also needs the Phone (calls) permission; without it the dialer opens instead.

Share a contact's name or number while you type, call someone by name, and get quick actions for phone numbers.

**Off by default.** Turn it on first.

---

## How to use it while typing

**Share a contact**

1. Type `@` and a name (for example `@Ahmed`), or `contact Ahmed`, `cont Ahmed`, or `/contact Ahmed`.
2. Matching contacts appear in the suggestion strip.
3. Tap one to insert its details (see **Output Content**).

**Call someone**

1. Type `call Ahmed`, `dial Ahmed`, `phone Ahmed`, or `/call Ahmed`.
2. Tap the call chip.
3. The phone dialer opens with the number. With **Auto Dial instantly** on, the call starts at once.

**Phone number quick actions**

When you type a full phone number with the country code (for example `+201001234567` or `+1 555-234-5678`), chips appear to **Call**, open **WhatsApp**, or **Add Contact**.

---

## The Contacts panel on the keyboard

Open the **Contacts** tool from the tools menu.

- Your contacts are listed. Tap the search button to search ("Search contacts…").
- **Insert contact** puts the contact into your text. **Call** calls the number.
- Both buttons need **Pro**.
- Without permission the panel shows "Contacts Access Required: Allow contacts permission to search, insert details, and make calls directly from the keyboard." with **Grant Permission**.

---

## Settings (Pro)

### Contact Output

| Setting | What it does | Default | Choices |
|---|---|---|---|
| **Output Content** | Data inserted when a contact is chosen. | Name & Number | **Name & Number (Both)**, **Name Only**, **Number Only** |
| **Phone Number Format** | Phone number display format. | Standard | **Standard** (+1 234 567 8900), **Spaced** (+1 234 567 8900), **Hyphenated** (+1-234-567-8900), **Raw Digits** (+12345678900), **Local** (Without Country Code) |

### Direct Call

| Setting | What it does | Default |
|---|---|---|
| **Auto Dial instantly** | Instantly dial contact without showing dialer preview. | Off |

### Contact & Call Triggers

| Setting | What it does | Default |
|---|---|---|
| **Smart Contact Triggers** | Turns contact and call shortcuts on or off. On: "Active · Matches contact and calling shortcuts". Free: "Pro Feature · Unlock automatic inline typing triggers". | Off |
| **Contact Trigger Keywords** | "Keywords and symbol prefixes that trigger contact lookup while typing." | contact, cont, @ |
| **Contact Execution Mode** | "How contact is inserted when matched." Choices: Manual (Tap chip), On Enter Key, Dynamic Action Key (Enter morphs to Contact button), On Double Space. | Tap Chip Only |
| **Suggestion Strip Contact Chip** | "Show matching contacts in the suggestion strip for quick sharing." | On |
| **Direct Call Trigger Keywords** | "Words that trigger phone calls while typing." | call, dial, phone |
| **Direct Call Execution Mode** | "How direct call is dialed when matched." Choices: Manual, On Enter Key (Dial call when Enter is pressed), Dynamic Action Key (Enter morphs to Call button), On Double Space (Auto-dial on double space). | Tap Chip Only |
| **Suggestion Strip Direct Call Chip** | "Show one-tap phone call action in the suggestion strip." | On |
| **Phone Number Quick Actions** | "Show Call, WhatsApp, and Add Contact chips when typing phone numbers." | On (Pro) |

See [Execution modes](date-and-time.md#execution-modes).

### Voice Commands · Experimental (Pro)

Double-tap the mic and say "call 01001234567" or "call Ahmed". See [Voice commands](../typing-input/voice-typing.md#voice-commands).
