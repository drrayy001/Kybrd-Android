# Writing Tools (AI)

> **Where:** Home → **Smart Tools & AI** → **Writing Tools**
>
> **On the keyboard:** the **Writing Tools** button (the right-hand quick action on the toolbar, by default)
>
> **Free or Pro:** The Writing Tools panel, the built-in tools and the AI setup are free. Typed AI commands (like `/fix`), the AI chip, editing tools and adding custom tools need **Pro**.

Fix grammar, rewrite, summarize, or change the tone of what you typed, or ask AI a question, without leaving the app you are in.

"Ask questions, generate content, and transform text with writing tools anywhere you type."

---

## Before you start: set up an AI model

Writing Tools needs an AI model. You have two kinds:

- **Offline AI (On-Device)** (default): a model that runs on your phone. Nothing leaves the phone, and it works without internet. You must download a model first.
- **Online providers**: Google AI Studio, OpenAI, Groq, DeepSeek, OpenRouter, xAI (Grok), Cerebras, Ollama Cloud (or your own Ollama server), Vercel AI Gateway, Google Agent Platform (Vertex), or **Custom (OpenAI-compatible)**. These need an API key from the provider.

If nothing is set up, the panel tells you: "No AI provider is set up. Add an API key or download an offline model in Writing Tools settings."

### Download an offline model

1. Open **Smart Tools & AI** → **Writing Tools** → **AI Model**. With the offline provider, this opens **Offline AI Models**.
2. Under **Available Models**, pick a model and tap download. **Gemma 4 E2B** is the default and is marked **Recommended**. It is about 2.6 GB.
3. Wait for the download. The row shows how much is done, and **X** cancels it. It goes on in the background.
4. The model moves to **Downloaded Models**. Touch and hold it, then tap **Test**: "Works. Answered in 3.2 s" means it is ready.

Other choices include Gemma 4 E4B, Gemma 3 1B and 4B, Gemma 3n E2B and E4B, SmolLM2, Phi-3 Mini, LFM 2.5 350M, and GGUF models (Qwen 2.5, SmolLM2 1.7B, Llama 3.2 1B, DeepSeek R1 Distill 1.5B). Models are labelled **Recommended**, **Untested** or **Experimental**. A model marked "Heavy for RAM" may be slow on phones with little memory. Some models need you to accept a licence and a Hugging Face token.

On the same screen you can also:

- **Use a model**: tap it. The one in use has a check mark.
- **Test, save or delete a model**: touch and hold it. **Save to device** keeps a copy in a folder you choose. A deleted model can be downloaded again any time.
- **Restore saved models** from that folder later, for example after reinstalling: **⋮** menu.
- **Import Model File** (`.litertlm`, `.task` or `.gguf`): **⋮** menu.

### Use an online provider

1. Tap **AI Provider** and pick a provider.
2. Tap **AI Model** and pick a model from the list, or type a model name.
3. Tap **API Key** and paste your key. "Enter one or more API keys, separated by commas (e.g. key1,key2). Multiple keys are used in rotation." Tap **How to obtain?** to open the provider's key page.
4. For **Custom** or **Ollama**, set the **Custom Endpoint URL** / **Ollama Endpoint URL** ("Enter your Ollama URL (e.g. http://192.168.1.50:11434/v1) or clear to use Ollama Cloud.").
5. Tap **Test**. You should see "Connection successful".

### Fallbacks

In **AI Provider** ("AI Model Provider"): "Hold & drag to reorder fallback priority (#1 runs first). Toggle switches to enable or disable providers." Each provider shows **Ready**, **Missing Key**, **No Local Model**, **Needs URL** or **Disabled**. If the first one fails, the next one runs, and the panel says "*Provider* unavailable, using *other provider*". **Reset** goes back to the default order.

---

## Use the Writing Tools panel

1. Type something in any app (or select part of it).
2. Tap **Writing Tools** on the toolbar.
3. If the field has text (up to 1,500 characters), **Fix grammar** runs right away.
4. The result appears in a card. Changed words are highlighted.
5. Choose:
   - **Use this**: replaces your text with the result.
   - **Another**: makes a new version.
   - **Stop**: stops while the AI is still writing.
6. Tap a tool chip under the card to run another tool: **Fix grammar**, **Rewrite**, **Summarize**, **Improve**, **Formal**, **Friendly**, and any tools you added.
7. Or tap **Tell AI what to change** and type your own instruction, like "make it shorter". Tap the send arrow.

After you tap **Use this**, an **Undo** chip appears in the suggestion strip for about 15 seconds. Tap it to get your original text back.

- With text in the field, a typed instruction edits that text, and **Use this** replaces it. A question about it, like "is this polite?", gets an answer that goes in at the cursor. With an empty field, it is a question to AI (**Ask AI**).
- The AI answers in the language you wrote in. If it answers in another language you see "The AI model answered in another language… Try again, or pick a larger model."
- With no text: "Start typing to use writing tools. Type or select text in any app, then open Writing Tools to fix grammar, rewrite, or change tone with AI."
- If no AI is set up, Fix grammar can still check **English** offline ("Checked offline (English only)").

### Built-in tools

| Tool | What it does | Typed shortcuts |
|---|---|---|
| **Ask AI** | Ask any question or prompt directly. Example: `/ai what is the speed of light?` → 299,792 km/s | `/ai`, `/askai` |
| **Rewrite** | Rewrites the text, keeping its meaning but improving flow and clarity. | `/re`, `/rewrite` |
| **Summarize** | Summarizes the text concisely, keeping the key points and the original language. | `/sum`, `/summarize` |
| **Improve** | Improves the writing: stronger word choice, better structure, polished tone. | `/polish`, `/improve` |
| **Formal** | Rewrites in a formal, professional register with business-appropriate vocabulary. | `/pro`, `/formal` |
| **Friendly** | Rewrites in a warm, friendly, conversational tone. | `/friendly` |
| **Fix grammar** | Fixes spelling and grammar. | `/proof`, `/fix` |

---

## Typed AI commands (Pro)

Run a tool without opening the panel:

1. Type the shortcut before your text, for example `/fix i has went their yesterday`, or after it: `i has went their yesterday /fix`.
2. A Writing Tools chip appears in the suggestion strip. Tap it (or use the **Execution Mode** you chose).
3. Your text is replaced with the result. The **Undo** chip lets you go back.

Your text stays as it is until the result is ready. If you moved to another field meanwhile, the result is copied to the clipboard instead.

---

## Settings

### AI Configuration (free)

| Setting | What it does | Default |
|---|---|---|
| **AI Provider** | Which AI runs the tools, and the fallback order. Subtitle: "Tap to reorder or enable fallbacks" or "Fallbacks: …". | Offline AI (On-Device) |
| **AI Model** | The model to use. For offline AI, pick or download a model. | Gemma 4 E2B |
| **API Key** | The provider's key. Not shown for offline AI. Shows "API Key is not configured." or "API Key configured." | – |
| **Custom Endpoint URL** / **Ollama Endpoint URL** | Only for Custom and Ollama. "OpenAI-compatible API endpoint URL." | Ollama Cloud |

### Keyboard Panel Actions

**Tools on the panel**: "Show, hide, delete, or add custom writing tools with custom prompts." Opens the **Writing Tools** list (see below).

### AI Triggers & Shortcuts (Pro)

| Setting | What it does | Default |
|---|---|---|
| **Inline AI Prompt Trigger** | "Active · Triggers AI queries and prompt rephrasing". Free: "Pro Feature · Unlock automatic inline typing triggers". | On (Pro) |
| **Execution Mode** | "How writing tools are executed when matched." Choices: Manual (Tap chip), On Enter Key (Run writing tool and insert when Enter is pressed), Dynamic Action Key (Enter morphs to AI button), On Double Space (Auto-run writing tool on double space). See [Execution modes](date-and-time.md#execution-modes). | Tap Chip Only |
| **Suggestion Strip AI Chip** | "Show writing tool preview chip in the suggestion strip." If this is off while the mode is Tap Chip Only, it warns: "Typed AI commands won't run: Execution Mode is Tap Chip Only. Turn this on or pick another mode". | On |

---

## The Writing Tools list (Tools on the panel)

> **Where:** Writing Tools → **Tools on the panel**

**Actions on the Panel** lists every tool with its shortcut and description.

- **Tap** a tool to show or hide it on the keyboard panel (checkbox).
- **Hold** a tool to edit it (**Pro**). Free users see a lock.
- **+** (top right) adds a custom tool (**Pro**).

**Edit Writing Tool / Add Custom Writing Tool**

| Field | What it is |
|---|---|
| **Action Name** | The chip name, e.g. Ask AI, Rewrite, Formal. |
| **System Prompt Persona** | Only for Ask AI ("Ask AI Persona & Action"). Presets: **Concise** (clear, direct and concise), **Friendly** (warm and encouraging), **Professional** (authoritative, business-ready). |
| **Prompt / Instruction** | What the tool should do, e.g. "rewrite the input text, keeping its meaning but improving flow and clarity." |
| **Shortcut Triggers** | Typed shortcuts, e.g. `/ai, /rewrite` (separate multiple with commas). |

Buttons: **Save**, **Cancel**, **Delete** ("Are you sure you want to delete '…'? This action cannot be undone.").

**Management → Reset to Default Tools**: "This will restore all default writing tools (Ask AI, Rewrite, Summarize, Improve, Formal, Friendly, Fix grammar) and remove any custom changes."

---

**Tips and limits**

- Small offline models are fast but can make mistakes. For better quality pick a larger model (like Gemma 4 E4B) or an online provider.
- Online providers send your text to that provider. Offline AI keeps it on the phone.
- Very long texts are not proofread automatically when the panel opens; tap a tool instead.
