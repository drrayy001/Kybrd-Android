# Voice Typing

> **Where:** Home → **Typing & Input** → **Voice Typing**
>
> **Screen title:** Voice typing
>
> **Free or Pro:** Free. Voice *commands* for some tools need Pro (see [Voice commands](#voice-commands)). The look of the voice animation is in [Voice Typing Style](../look-and-feel/voice-typing-style.md).

Speak instead of typing. Kybrd turns your speech into text, adds punctuation and capitals, can clean it up with AI, and can run commands such as "remind me at 9" or "open YouTube".

---

## Start voice typing on the keyboard

1. Tap the **Voice** (microphone) button in the keyboard toolbar. It is pinned there by default.
2. The first time, Kybrd asks for **Microphone Access**: "Kybrd needs microphone access to convert your spoken words into text. Audio is processed for transcription and is never stored, collected, or shared." Tap **Grant Permission** and allow it.
3. Speak. The status shows **Listening** / **Speak now**, and your words appear as you talk.
4. Pause or tap the mic again to finish. The text goes into the field.

| Action | Result |
|---|---|
| **Tap** the mic | Dictation: type by voice. |
| **Double-tap** the mic | Command: say a command instead, like "remind me at 9" or "open YouTube". See [Voice commands](#voice-commands). |
| **Hold** the mic | Hold to talk: Kybrd listens while you hold and types the text when you lift your finger. |
| **Undo** in the strip after dictating | Removes the last dictation. |

If the microphone is blocked you may see **Microphone is muted in system settings**, or **Speech recognition is not available on this device** if the phone has no speech service.

---

## Main Voice typing screen

### General

| Setting | What it does | Default |
|---|---|---|
| **Enable voice typing** | Use the keyboard microphone for speech-to-text. Turning it on asks for microphone permission if needed. | On |
| **Voice typing language** | The language you speak. Opens a list with **Search languages…**. | Auto (Match active keyboard language) |
| **Online Voice** | Which speech engine hears you. See below. | Off: the phone's own recognizer |
| **Online Voice Key** | The API key for the online provider (shown when Online Voice is on). | – |

#### Online Voice

| Choice | Description |
|---|---|
| **Off** | The phone's own recognizer. |
| **Groq (Whisper)** | Whisper large-v3. Fast, with a free daily allowance. |
| **Gemini** | Gemini Flash. Good with Egyptian Arabic; a smaller free allowance. |

"An online model hears Arabic, English and both mixed in one sentence, whatever the keyboard language. Each phrase appears after you pause. It needs the internet; when the provider refuses or the connection drops, dictation goes back to the phone's recognizer."

**Set up the key**

1. Pick **Groq (Whisper)** or **Gemini**.
2. Open **Online Voice Key**. Tap **Get a key** to open the provider's site and create a free key.
3. Paste it in **API key** and tap **Save**. The entry then shows **Voice key saved**.

You can leave it empty: Kybrd then uses the same provider's key from your AI providers (**Using the key from AI providers**). "The key stays on this phone and is left out of backups." With no key at all the entry shows **No key yet**.

### Dictation

(Shown while voice typing is on.) "Dictation adds punctuation and capitals as you speak, with optional AI cleanup from Smart Tools. Voice settings are saved with the app backup."

| Setting | What it does | Default | Choices |
|---|---|---|---|
| **Hold Enter to dictate** | A tap still works as Enter. The space bar keeps the radial wheel, cursor sliding and language switching. | Off | On / Off |
| **Enter key mode** | How holding Enter works once dictation starts. Shown when Hold Enter to dictate is on. | Hold | Both, Hold, Toggle |
| **Sound and vibration** | Feedback when dictation starts and stops. | Off | Off, Sounds, Vibration, Sound and vibration |

**Enter key mode:** "After dictation starts: Both locks hands-free on a quick release and finishes on a longer hold. Hold finishes on release. Toggle keeps listening until you activate it again."

### Appearance and personal preferences

"Tap the mic once to type by voice. Double-tap it to give a command instead, like "remind me at 9" or "open YouTube". Which commands work, and the words that start them, are in each tool's settings."

This group opens four pages:

- **Personal dictionary and contacts**: Personal words and contact-name import.
- **Voice actions and replacements**: Send or search by voice, snippets and word fixes.
- **Advanced voice options**: Timing, formatting details and compatibility.
- **History and stats** (from Advanced voice options).

---

## Personal dictionary and contacts

| Item | What it does |
|---|---|
| **Personal dictionary** | A text box: "One name or phrase per line. AI cleanup uses them to spell names right; some speech services also use them to recognize your words." Tap **Save** after editing. |
| **Import dictionary** | Load a `.txt` file of words, one per line. |
| **Export dictionary** | Save your words as `shortkey-voice-dictionary.txt`. |
| **Import contact names** | Add up to 1,000 names to your dictionary. Requires Contacts permission. |

"Vocabulary suggestions and automatic language switching depend on your speech service."

---

## Voice actions and replacements

| Setting | What it does | Default |
|---|---|---|
| **Voice snippets** | Say a short phrase and the keyboard writes longer text in its place. Shows "*N* saved rules". | – |
| **Fix misheard words** | When dictation keeps writing a word wrong, enter what it writes and what you meant. Shows "*N* saved rules". | – |
| **Send by voice** | End with "send it" to send. In WhatsApp and Telegram, also turn on "Enter is send" in the app's chat settings. | Off |
| **Search by voice** | End with "search it" in a supported search field to search. | Off |
| **Learn from corrections** | After you correct the same dictated word twice, it is added to Fix misheard words. | Off |

### Voice snippets

1. Open **Voice snippets** and tap **New snippet**.
2. **When I say**: the phrase you will say, for example "my email". "Pick a phrase you would not say by accident."
3. **Insert**: the text to write, for example "name@example.com".
4. Tap **Save**.

When the list is empty you see **No snippets yet**.

### Fix misheard words

1. Open **Fix misheard words** and tap **New fix**.
2. **When it writes**: the wrong word, for example "cloud". "Type it exactly as it appears in the dictated text."
3. **Write instead**: what you meant, for example "Claude". "Leave empty to remove matching text."
4. Tap **Save**.

### Options on each snippet or fix

| Option | What it does | Default |
|---|---|---|
| **Enabled** | Turn this rule on or off. | On |
| **Match capitals** | Only when the capital letters match too. | Off |
| **Use in** | **All apps**, or only the apps you pick (with **Search apps**). Tap **Done**. A rule limited to apps shows "Only in *app*". | All apps |
| **Delete** | Remove the rule. | – |

---

## Advanced voice options

### Dictation

| Setting | What it does | Default | Choices |
|---|---|---|---|
| **Keep listening (Continuous loop)** | Automatically keep dictating across natural speech pauses without stopping the microphone. | On | On / Off |
| **Maximum length** | Finish and keep your words at this limit. Paused time does not count. The speech service may stop earlier. | Default (no limit) | Default, 30 sec, 1 min, 2 min, 5 min, 10 min, 30 min, 60 min |
| **Hold-to-talk delay** | How long you hold before dictation starts. | 300 ms | 150–800 ms |
| **Swipe to cancel or lock** | While holding, slide left to cancel, up for hands-free or right to pause. Shown when Hold Enter to dictate is on. | On | On / Off |
| **Toolbar button** | Show the voice button in the ShortKey toolbar and tools menu. | On | On / Off |
| **Voice bar controls** | Which buttons the voice bar shows. | Pause and minimize | Pause and minimize, Pause only, Minimize only, Finish and cancel only |
| **Insert while speaking** | Keep the recognized draft in the text field while you speak, then replace it with the final result. | Off | On / Off |
| **Remove final period** | Drop the last period. Keep ellipses and abbreviated initials. | Off | On / Off |
| **Review before inserting** | Review the dictated draft using your existing AI Writing Tools, or restore Original. | Off | On / Off |

### Formatting details

"Automatic dictation uses these preferences. Punctuation support varies by speech service and language."

| Setting | What it does | Default |
|---|---|---|
| **Auto-punctuation** | Add commas, question marks and sentence endings without saying punctuation names. | On |
| **Smart capitalization** | Automatically adjust capitalization based on sentence context. | On |
| **Smart spacing** | Automatically manage leading and trailing spaces around words. | On |
| **Filter filler words** | Automatically remove "ums", "uhs", stutter repetitions, and hesitation phrases in real time. | On |
| **Interactive voice edits** | Edit the draft with spoken commands such as delete word or clear all, then finish to insert it. | On |
| **AI cleanup and voice instructions** | Clean up dictation with your configured AI service and apply saved writing or translation preferences. Turn off to use speech recognition and basic formatting. | On |

**AI cleanup** uses the AI you set up in [Writing Tools](../smart-tools/writing-tools.md). With no AI set up, dictation still works with basic formatting.

### Automatic voice editing preferences

(Shown while **AI cleanup and voice instructions** is on.)

| Setting | What it does | Default |
|---|---|---|
| **Writing style by app and language** | Instructions used only when automatically editing dictation. Opens the style page (below). | – |
| **Translate after dictation (optional)** | "Enter a language, for example Spanish or Arabic. Leave empty to keep the spoken language. Requires a configured AI service." | Empty: Keep the spoken language |
| **Let AI see which app you're in** | Include the current app package and text-field type in AI dictation requests. | Off |

**Writing style by app and language page**

- **Default writing style**: "Tell the AI how you prefer your text to be written." For example: "Short sentences, no emojis."
- **App and language rules**: rules for one app or one language. Tap add, **Choose an app or language**, write the **Writing instruction**, and **Save**. The entry shows "*N* saved rules".

### Recognition and compatibility

"Vocabulary suggestions and automatic language switching depend on your speech service."

| Setting | What it does | Default |
|---|---|---|
| **English words in English letters** | English words said in Arabic are written in English, so "ابعتلي الريبورت" becomes "ابعتلي الـ report". | On |
| **Your words** | "Add words the list misses, like "ميتينج = meeting"." Write each word as it is said, then = and how it should be written. Shows "*N* of your own words". | – |
| **Use text expansions as vocabulary** | Include saved text expansions among the words suggested to the speech service. | On |
| **Cursor-aware editing** | Use selected text as the target of voice editing instructions. When off, add new speech after the selection. | On |
| **Retry on a weak connection** | Retry once after a speech connection error, keeping the words already heard. | On |

---

## History and stats

> **Where:** Advanced voice options → **History and stats**
>
> "Kept on this phone. Private fields and incognito sessions are excluded."

**Your dictation stats** shows **Words dictated**, **Sessions**, **Average WPM** and **Minutes saved**.

| Setting | What it does | Default |
|---|---|---|
| **Save dictation history** | Keep the last 100 dictations on this phone, including the original transcript. Off by default. | Off |
| **Collect dictation stats** | Count words, sessions and speed. Kept on this phone. | On |
| **Clear history** | Delete all saved dictations. | – |
| **Reset stats** | Set the counters back to zero. | – |

Each saved dictation has **Copy** and **Delete**.

---

## Voice commands

Double-tap the mic and say a command. "It runs as soon as you stop talking." Each Smart Tool has its own **Voice Commands** card in its settings (for example Smart Tools & AI → Alarm & Timer → **Voice Commands · Alarm · Experimental**). Voice commands are labelled **Experimental**.

On each card:

| Setting | What it does | Default |
|---|---|---|
| **Use by voice** | "Double-tap the mic and say it. It runs as soon as you stop talking." When off: "Off · Saying these words does nothing". | On |
| **Command words** | "Start with one of these words, then say the rest. Add your own words or phrases in any language." | See table |
| **Try saying** | Example phrases. | – |

| Tool | Default command words | Example | Free or Pro |
|---|---|---|---|
| Reminders | remind me, set a reminder, reminder | "remind me to pay rent on Friday" | Free |
| Alarm | alarm, wake me up | "set an alarm for 9 pm" | Free |
| Timer | timer, countdown | "timer 10 minutes" | Free |
| Direct call | call, phone, dial | "call 01001234567" | **Pro** |
| App launcher | open, launch, go to | "open Spotify" | **Pro** |
| Calculator | calculate, what is, what's, how much is | "what is 15% of 340" | **Pro** |
| Currency converter | convert, change | "convert 50 euros to dollars" | **Pro** |
| Unit converter | convert | "5 kilometers to miles" | **Pro** |
| Translate | translate | "translate good morning to French" | **Pro** |
| Messages | send, send a message, text, message | "text mom I'm on my way" | Free |
| Web search | search for, search, look up, nearest | "search YouTube for lofi music" | Free |
| Location | share my location, my location, where am i | "share my location" | Free |

If you use Arabic (as a keyboard language, voice language or phone language), Arabic command words are added too, such as فكرني, صحيني, تايمر, اتصل, افتح, احسب, حول, ترجم, ابعت, دور على, ابعت مكاني.

**Messages you may see:** "Not a command I know. Say it again…", "*Tool* is turned off in Smart Tools", "Voice commands for *Tool* are off", "*Tool* by voice needs Pro", "Say a time for the alarm", "Say who to call". After a command you can tap **Undo**, **Insert**, **Copy**, **Type it** or **Try again**, depending on the tool.
