# Typing & Gestures

> **Where:** Home → **Typing & Input** → **Typing & Gestures**
>
> **Free or Pro:** Free. (Only the visual style of the glide trail and word bubble is Pro; see [Typography & Key Hints](../look-and-feel/typography-and-key-hints.md).)

This screen controls how keys respond to your finger: key popups, the spacebar trackpad, the delete key's gestures, glide (swipe) typing, timing, and touch accuracy.

---

## Key Feedback & Bubbles

| Setting | What it does | Default |
|---|---|---|
| **Key Popup Bubble** | Show magnified bubble preview above pressed key. | On |
| **Spacebar Cursor Trackpad** | Drag across spacebar to move cursor precisely. | On |

**How to use the spacebar trackpad:** put your finger on the spacebar and slide left or right. The cursor moves one character at a time with your finger. Lift to stop. (A quick vertical swipe on the spacebar switches language instead; see [Languages & Layouts](languages-and-layouts.md#switching-languages-on-the-keyboard).)

---

## Delete Keys

| Setting | What it does | Default | Choices |
|---|---|---|---|
| **Quick Delete Smart Results** | Press Backspace once to remove an inserted result, such as a calculation or conversion. | On | On / Off |
| **Swipe to delete** | Swipe sideways on backspace to delete more than one press. | On | On / Off |
| **Swipe Deletes** | What one step of the swipe takes off. Shown when Swipe to delete is on. | Words | Words, Characters |
| **Show what you will delete** | Select the text as you swipe, and delete it when you lift your finger. | On | On / Off |
| **Word delete distance** / **Character delete distance** | How far you swipe backspace to delete the first word (or each character). | 48 dp | 20–120 dp |
| **Swipe on forward delete** | Swipe right on the forward delete key to clear the text ahead. | On | On / Off |
| **Swipe Delete Haptics** | Vibrate on each step and when deleting. | On | On / Off |
| **Hold Delete to clear all** | Keep holding Backspace to clear the entire text field. | Off | On / Off |
| **Clear all hold duration** | How long to hold Backspace before clearing the entire field. Shown when Hold Delete to clear all is on. | 2.0 s | 0.8–5.0 s |

**How to swipe to delete**

1. Put your finger on **Backspace**.
2. Slide it to the left. Each step past the distance you set removes one more word (or character).
3. With **Show what you will delete** on, the text is highlighted while you slide. Slide back to the right to take some back.
4. Lift your finger to delete what is highlighted.

**Tip:** Holding Backspace (without sliding) repeats the delete. How fast that starts is set by **Key Repeat Initial Delay** below.

---

## Glide Typing

Glide typing lets you type a word by sliding one finger across its letters without lifting.

| Setting | What it does | Default | Choices |
|---|---|---|---|
| **Enable Glide Typing** | Type words by gliding finger through letters continuously. | On | On / Off |
| **Show Gesture Trail** | Draw smooth ribbon effect following finger movements. | On | On / Off |
| **Smart Auto-Space** | Automatically insert space after completing a glided word. | On | On / Off |
| **Live Candidate Preview** | Display active prediction candidate during glide gesture. | On | On / Off |
| **Preview Display Location** | Where that live word appears. Shown when Live Candidate Preview is on. | Floating Popup | Floating Popup, Suggestion Strip, Both Popup & Strip |
| **Hold for Word Alternatives** | Hold finger still mid-glide to show and choose from alternative matches. | On | On / Off |
| **Alternatives Hold Delay** | How long to pause finger while gliding before showing alternative words. Shown when Hold for Word Alternatives is on. | 550 ms | 250–1000 ms |
| **Delete Word on Undo** | Backspace immediately deletes the whole glided word. | On | On / Off |

The other settings in this section only appear while **Enable Glide Typing** is on.

**How to glide type**

1. Put your finger on the first letter of the word.
2. Slide through each letter in order without lifting.
3. Lift your finger. Kybrd types the best match, and a space after it if **Smart Auto-Space** is on.
4. If the word is wrong, tap another word in the suggestion strip, or press Backspace once to remove the whole word (with **Delete Word on Undo** on).

**Hold for Word Alternatives:** if you are not sure the right word will come out, stop moving your finger for a moment in the middle of the glide. A list of other possible words appears. Slide onto the one you want.

**Look of the trail and bubble:** the trail style (Ribbon, Neon Glow, Rainbow…) and the bubble style (Classic, Accent, Glass…) are set in [Typography & Key Hints](../look-and-feel/typography-and-key-hints.md).

---

## Timings & Delays

| Setting | What it does | Default | Range |
|---|---|---|---|
| **Long-Press Delay** | Duration to hold a key to open accent / alternate characters popup. The value shows **Fast** (under 250 ms), **Standard**, or **Relaxed** (over 450 ms). | 300 ms (Standard) | 150–700 ms |
| **Key Repeat Initial Delay** | Time before backspace or delete begins rapidly repeating. | 400 ms | 200–600 ms |

---

## Typing Shortcuts

| Setting | What it does | Default |
|---|---|---|
| **Double-Space Period** | Double-tap the spacebar to type a period and a space. | On |


---

## Touch Optimizations

These settings help catch taps that land between two keys. As you type, Kybrd guesses the likely next letters and quietly makes their touch areas a little bigger.

| Setting | What it does | Default | Range |
|---|---|---|---|
| **Smart Key-Hit Detection** | Dynamically biases borderline taps toward the most probable next letters. | On | On / Off |
| **Optimization Strength** | How strongly probable next letters expand their touch hitboxes to catch near-miss taps. | 5 / 20 | 1–20 |
| **Show Visual Effect** | Visually grows favored next keys on screen while typing. | Off | On / Off |
| **Visual Effect Size** | Exaggerates the visible key growth without modifying the actual touch reach. Shown when Show Visual Effect is on. | 1.0x | 1.0x–3.0x |
| **Outline Hitbox Boundaries** | Draws accent-colored boundary boxes for active touch optimization hitboxes. | Off | On / Off |
| **Animate Transitions** | Smooth spring easing and fade transitions for next-letter hitboxes. | Off | On / Off |

The options under **Smart Key-Hit Detection** only appear while it is on.

**Tip:** **Outline Hitbox Boundaries** is a way to see the feature at work. Turn it on for a minute, type, and watch the outlined keys grow. Then turn it off again.

---

## Other key gestures (no setting needed)

| Gesture | Result |
|---|---|
| Tap **Shift** | Capital for the next letter. |
| Tap **Shift** twice quickly, or long-press it | Caps Lock. Tap again to turn it off. |
| Long-press a letter | Accents and alternate characters for that key. |
| Swipe down on a key | Types the key's corner character (when **Swipe Down for Alternate** is on in [Typography & Key Hints](../look-and-feel/typography-and-key-hints.md)). |
| Hold **A, V, C, X, U, R** | Select All, Paste, Copy, Cut, Undo, Redo (when **Key Hold Shortcuts** is on in [Key Rows & Functions](../look-and-feel/key-rows-and-functions.md)). |
| Long-press the **spacebar** | Opens the Quick Action Radial Wheel (Pro); see [Keyboard Tools Panel](../look-and-feel/keyboard-tools-panel.md#quick-action-radial-wheel-page). |
| Swipe up / down on the **spacebar** | Next / previous language. |
| Long-press the **globe** key | Change Keyboard Language list. |
