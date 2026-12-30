# Quick Messages

> **Where:** Home → **Smart Tools & AI** → **Quick Messages** ("Send quick texts and start chats across your messaging apps")
>
> **Free or Pro:** Free
>
> **Needs:** the Contacts permission

Start a chat in WhatsApp, Telegram or Messages from any text field. Type a shortcut, a name or number, and your message.

**Off by default.** Turn it on first.

---

## Turn it on

1. Open **Smart Tools & AI** → **Quick Messages**.
2. Turn on **Inline Quick Message Triggers**.
3. Allow contacts access when asked. While it is missing, the subtitle says "Permission required · Contacts access is not granted".

When it is on: "Active · Starts chats and dispatches quick messages upon typing trigger".

---

## How to use it

1. Type an app shortcut, then the contact name or number, then the message:
   - `.wa John on my way` (WhatsApp)
   - `.tel +1234567 Hey` (Telegram)
   - `.msg Sarah running late` (Messages / SMS)
2. A message chip appears in the suggestion strip. Tap it.
3. The app opens a chat with that person, with your message ready to send.

The first word after the shortcut is the contact (name or number). Everything after it is the message.

---

## Settings

### Status

| Setting | What it does | Default |
|---|---|---|
| **Inline Quick Message Triggers** | Turns quick messages on or off. | Off |

### Quick Message Trigger Keywords

Each app has its own shortcut. The row shows how to use it (`.wa <contact/number> <msg>`). Tap an app to change its shortcut ("Enter shortcut keyword to message using …", e.g. `.msg`, `.tel`, `.wa`). Shortcuts must be unique ("This keyword is already used!").

| App | Default shortcut |
|---|---|
| **Messages** | `.msg` |
| **Telegram** | `.tel` |
| **WhatsApp** | `.wa` |

### Messaging Triggers & Behavior

| Setting | What it does | Default |
|---|---|---|
| **Message Execution Mode** | "How message is dispatched when matched." Choices: Tap Chip Only, On Enter Key (Dispatch message when Enter is pressed), Dynamic Action Key (Enter morphs to Message button), On Double Space (Auto-dispatch on double space). See [Execution modes](date-and-time.md#execution-modes). | Tap Chip Only |
| **Suggestion Strip Message Chip** | "Show quick chat and messaging action chips in the suggestion strip." | On |

### Voice Commands · Experimental

Double-tap the mic and say "text mom I'm on my way". Free. See [Voice commands](../typing-input/voice-typing.md#voice-commands).

---

**Tip:** the message is not sent by itself. The chat opens and you press Send in the app.
