# Instant Translate

> **Where:** Home → **Smart Tools & AI** → **Instant Translate** ("Translate messages into 100+ languages as you type")
>
> **On the keyboard:** the **Translate** tool (also on the radial wheel by default)
>
> **Free or Pro:** The Translate panel and the engine settings are free. Translating while typing (inline triggers and the translate chip) needs **Pro**.

Write in your language and send in another. Kybrd translates your text as you type, right inside the app.

"Translates your typed text into another language."

---

## Use the Translate panel

1. Open a chat or any text field. You can type your message first, or start with an empty field.
2. Tap the **Translate** tool.
3. The first time, Kybrd tells you where your text goes: "Text you translate here is sent to Google Translate." Tap **OK**.
4. At the top, pick the languages: **source** (left, **Automatic** detects it) and **target** (right). Tap **Swap languages** (⇄) to swap them.
5. Type in the panel's field ("Type here to translate"). The translation appears in the app's text field as you type.
6. When you are done, tap **Back** and send your message.

- If the field already had text when you opened the panel, that text is translated.
- Clearing the panel's field puts back the text the field had before.
- After a translation replaces your text, an **Undo** chip in the suggestion strip brings back the original.
- **Switch focus to chat / Switch focus to translate** moves typing between the app's field and the panel's field.
- The panel's field has its own cursor, selection handles and a Cut / Copy / **Paste** / Select All bar.
- If something fails: "Couldn't translate. Check your connection and try again." If the app's text was changed outside the panel: "The text in the app changed, so the translation was copied instead."

### Choosing a language

The language list has **Recent** (languages you used), **Popular**, and **All languages** with an A–Z jump bar. Titles: "Select source language" / "Select target language". Kybrd remembers the pair you use.

---

## Translate while typing (Pro)

Type your text and say which language you want. A translate chip appears in the suggestion strip; tap it to replace your text with the translation.

| You type | Result |
|---|---|
| `How are you in french` | The sentence in French. |
| `hello write in Spanish` | The text in Spanish. |
| `write in english Como estas` | The text in English. |
| `translate to french good morning` | The text in French. |

Language names can be full names (`french`), names in their own script (`français`, `العربية`), or clear 2-letter codes. Short words that are also normal English words (like "it" or "no") are not treated as languages, so "listen to it" does not trigger a translation.

Your text stays as it is until the translation is ready.

---

## Settings

### Translation Configuration (free)

**Translation Engine**: the service that translates.

| Engine | Note | Needs a key? |
|---|---|---|
| **Google Translate** (default) | Fast & reliable (Free) | No |
| **DeepL (Web / API)** | High accuracy (API) | Optional **DeepL API Key**: "Enter your DeepL Auth Key (supports both Free and Pro API tiers at deepl.com)." |
| **Microsoft / Bing** | Azure Translator | Optional **Microsoft Azure Key**: "Enter your Microsoft Azure Translator subscription key (2M free chars/month at azure.com)." |
| **LingoCloud (Caiyun)** | Caiyun Translator | Optional **LingoCloud API Token** (at caiyunapp.com). |
| **Yandex Translate** | Yandex Cloud (API) | Optional **Yandex API Key** (at cloud.yandex.net). |
| **AI Translator (LLM)** | LLM Contextual | Uses an AI model. |

- Without a key, DeepL, Microsoft, LingoCloud and Yandex fall back to Google Translate.
- Each engine has a **Test** button in its dialog ("Connection successful" or "Connection failed").
- With **AI Translator (LLM)**, you also see **AI Provider**, **AI Model**, **API Key** and the endpoint URL, the same as in [Writing Tools](writing-tools.md#settings). If the translation provider has no key, it uses your Writing Tools AI ("Using the Writing Tools API key"). If the AI answer is not in the target language, Kybrd tries once more and then uses Google Translate.

### Translation Triggers & Shortcuts (Pro)

| Setting | What it does | Default |
|---|---|---|
| **Inline Translation Trigger** | "Active · Triggers inline translation while typing". Free: "Pro Feature · Unlock automatic inline typing triggers". | On (Pro) |
| **Translation Trigger Keywords** | "Words that trigger translation while typing." | in, write in, translate to, /tr, /translate |
| **Execution Mode** | "How translation is executed when matched." Choices: Manual (Tap chip), On Enter Key (Translate and insert when Enter is pressed), Dynamic Action Key (Enter morphs to Translate button), On Double Space (Auto-translate on double space). See [Execution modes](date-and-time.md#execution-modes). | Tap Chip Only |
| **Suggestion Strip Translate Chip** | "Show translation preview chip in the suggestion strip." | On |

### Voice Commands · Experimental (Pro)

Double-tap the mic and say "translate good morning to French". See [Voice commands](../typing-input/voice-typing.md#voice-commands).

---

**Privacy:** online engines receive the text you translate. Use **AI Translator (LLM)** with **Offline AI (On-Device)** to keep it on your phone.
