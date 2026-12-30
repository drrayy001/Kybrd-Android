# Automatic Corrections

> **Where:** Home → **Typing & Input** → **Automatic Corrections**
>
> **Free or Pro:** Free

This screen controls how Kybrd fixes typos, learns your own fixes, handles mixed languages, and formats punctuation and capitals.

---

## Core Correction Engine

| Setting | What it does | Default | Range / choices |
|---|---|---|---|
| **Autocorrect** | Correct typos automatically when pressing space or punctuation. | On | On / Off |
| **Correction Confidence** | Lower fixes typos aggressively; higher is cautious and only fixes obvious mistakes. | 4.0× | 1.5×–10.0× |
| **Adaptive Confidence** | Automatically becomes more cautious if you frequently undo corrections. | On | On / Off |
| **Typing Rhythm Signal** | Fast sloppy bursts correct eagerly; slow deliberate typing demands certainty. | 0% (off) | 0–100% |
| **Skip ALL-CAPS Words** | Preserve acronyms and intentional capitalization shouts without changing them. | On | On / Off |
| **Block Offensive Words** | Never offer or auto-correct into profanities and offensive vocabulary. | On | On / Off |
| **Context Re-ranking** | Rank candidate words based on preceding context and language bigrams. | On | On / Off |
| **Show Auto Correct in Tools Panel** | Show Auto Correct quick toggle icon in the keyboard tools panel and toolbar. | On | On / Off |

The settings from **Correction Confidence** to **Context Re-ranking** only appear while **Autocorrect** is on.

**How autocorrect works:** type a word and press space or a punctuation mark. If Kybrd is confident enough that you made a typo, it replaces the word. The suggestion strip shows the other candidates so you can pick a different one.

**Tip:** With **Show Auto Correct in Tools Panel** on, you get an **Auto Correct** tool in the keyboard's tools so you can switch autocorrect off and on without opening the app (handy for names, code or passwords).

---

## Undo & Reversion Discipline

| Setting | What it does | Default | Choices |
|---|---|---|---|
| **Undo on Backspace** | Pressing backspace immediately after an auto-correction restores original typed word. | On | On / Off |
| **Undo Penalty Memory** | Penalizes repeated erroneous corrections. | Normal | See below |

**Undo Penalty Memory** choices:

| Choice | Meaning |
|---|---|
| **Off** | No penalty for undone corrections. |
| **Light** | Slight penalty for undone corrections in the active session. |
| **Normal (Default)** | Remembers spellings you restore across fields and restarts. |
| **Strict** | Permanently blocks reverted corrections from firing again. |

**Example:** you type "Kybrd" and it becomes "Kubrd". Press Backspace once: your original "Kybrd" comes back. With **Normal**, Kybrd remembers this and stops changing that word.

---

## Personal Learning & Slips

| Setting | What it does | Default |
|---|---|---|
| **Learn from Hand Corrections** | Remember typo fixes made by hand and automatically apply them next time. | On |
| **View Learned Corrections** | Inspect, edit, or remove word pairs learned from manual typing fixes. Opens the Learned Corrections screen. | – |
| **Adapt to Tap Positions** | Gradually calibrate key target models to your personal finger tap centers. | On |
| **Reset Touch Calibration** | Clear learned tap offset calibration back to factory keyboard layout. | – |

**Reset Touch Calibration** asks first: "This will clear the touch center adaptation model and reset key touch weights back to factory defaults." Tap **Reset** or **Cancel**.

### Learned Corrections screen

> **Where:** Automatic Corrections → **View Learned Corrections**

This is the list of typo → fix pairs that Kybrd applies automatically.

- **Add Correction:** type the typo in **Typo (e.g. teh)** and the right word in **Fix (e.g. the)**, then tap the add button. The pair is used from now on.
- **The list:** "Learned Corrections (*N*)". Each pair shows how it was learned, for example "Taught 3 times • Hand Repair".
- **Delete a pair:** tap **Delete** on it. Kybrd asks **Delete Correction Rule?**: "Remove the rule "teh → the"? The keyboard will no longer automatically replace this typo." Tap **Delete** to confirm.
- When the list is empty you see **No learned corrections yet**: "When you fix typos by hand (backspacing and retyping) or add rules above, they will appear here."

**How hand learning works:** if you delete a word Kybrd left wrong and retype it correctly, Kybrd learns the pair. After you do it again, it fixes that typo for you.

---

## Multi-word Splits & Language Mix

| Setting | What it does | Default | Choices |
|---|---|---|---|
| **Missing Space Auto-Correction** | Split merged words into two valid words (e.g. 'ofthe' → 'of the'). | On | On / Off |
| **Dynamic Language Detection** | Detect language from input flow and dynamically adjust dictionary scoring. | On | On / Off |
| **Detection Sensitivity** | Speed and confidence of language switching. Shown when Dynamic Language Detection is on. | Balanced | Gentle, Balanced, Aggressive |
| **Per-App Language Memory** | Remember preferred language individually for each messaging and writing app. | On | On / Off |
| **Number Row Slip Corrections** | Fix accidental slips onto the number row above keys (e.g. 'as3' → 'ase', 'r4om' → 'room'). | On | On / Off |
| **Register Priors (Casual / Formal)** | Adapt slang vs formal vocabulary weight based on field types and context. | On | On / Off |

**Detection Sensitivity** choices:

| Choice | Meaning |
|---|---|
| **Gentle** | Cautious switching, prefers primary language. |
| **Balanced (Default)** | Smooth and responsive multilingual transition. |
| **Aggressive** | Quick immediate adaptation to typed words. |

**Tip:** With **Per-App Language Memory** on, if you always write Arabic in one chat app and English in your email app, Kybrd opens in the right language in each one.

---

## Formatting & Punctuation

| Setting | What it does | Default |
|---|---|---|
| **Automatic Apostrophes** | Restore missing apostrophes in contractions (e.g. 'dont' → 'don't', 'im' → 'I'm'). | On |
| **Auto-Capitalization** | Capitalize the first word of every new sentence and proper noun. | On |
| **Auto-Space After Punctuation** | Automatically append a space after typing periods, commas, colons, etc. | Off |
| **Hug Punctuation** | Remove accidental leading space before punctuation marks so mark hugs preceding word. | On |
| **Hugged Punctuation Marks** | Which marks hug the word before them. Shown when Hug Punctuation is on. The subtitle lists them ("Marks: .,?!;:…"). | `. , ? ! ; :` plus `।` `،` `؛` `؟` `۔` |
| **Auto-Space After Suggestion** | Automatically add a trailing space when picking a word from suggestion bar. | On |
| **Wrap Selection with Pair** | Surround selected text with brackets (), [], {}, "", '' when typed. | On |
| **Auto-Close Brackets & Quotes** | Typing open bracket/quote automatically inserts pair and puts cursor inside. | Off |
| **Recapitalize Selection with Shift** | Pressing Shift with selected text cycles lowercase → Title Case → UPPERCASE. | On |

**Edit the hugged marks:** tap **Hugged Punctuation Marks**. The dialog says "Characters that will automatically remove a preceding space:". Type the marks you want and tap **Save**.

**Examples**

- **Hug Punctuation:** you type "Hello ," and Kybrd turns it into "Hello,".
- **Wrap Selection with Pair:** select a word and type `(`. The word becomes `(word)`.
- **Recapitalize Selection with Shift:** select "hello world" and tap Shift: "Hello World", tap again: "HELLO WORLD", again: "hello world".
