<div align="center">

# 💬 Threadly AI

### Read between the texts.

Explore WhatsApp and Instagram conversations through **chat statistics** and **AI insights** you can check against the original messages.

[![Open live demo](https://img.shields.io/badge/OPEN_LIVE_DEMO-6941C6?style=for-the-badge&logo=vercel&logoColor=white)](https://threadly-ai-bay.vercel.app/)

![Next.js](https://img.shields.io/badge/Next.js_16-171717?logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React_19-123047?logo=react)
![JavaScript](https://img.shields.io/badge/JavaScript-252525?logo=javascript)
![OpenAI API](https://img.shields.io/badge/OpenAI_API-087F72)

[How it works](#how-it-works) · [Run locally](#run-locally) · [Project structure](#project-structure)

</div>

---

## What can a chat tell you?

A message count can tell you who writes more. But who usually suggests a plan? Who follows up when the conversation goes quiet?

Threadly combines two ways of exploring a conversation. The browser calculates activity patterns, while an optional AI report helps you interpret specific exchanges. You can review the messages behind each observation and decide whether the interpretation fits.

> **Try it in a minute**  
> Open the [live demo](https://threadly-ai-bay.vercel.app/) and select **Try sample** to explore a report without uploading a personal chat. The hosted AI feature requires a private access code.

## Inside a report

| Feature | What you can explore |
| --- | --- |
| **Conversation rhythm** | Find the hours when the conversation is most active. |
| **Language patterns** | See recurring expressions and read examples in context. |
| **Ask AI** | Submit a question about the conversation after reviewing the message preview. |
| **Check evidence** | Compare an AI observation with the messages it refers to. |
| **Print / PDF** | Save the report for later review. |

### A question worth asking

*“How do we make decisions together?”*

> **A · 18:02**  Want to study together this weekend?  
> **B · 18:04**  Saturday at 10? I can book the library room.  
> **A · 18:05**  Works for me. I’ll bring the practice papers.

**One possible reading** — A starts the discussion, B suggests a time and place, and both take responsibility for part of the plan. This fictional exchange illustrates a single decision. A broader claim about their habits would need more examples.

## How it works

1. **Import** a WhatsApp text export or Instagram JSON files from one conversation.
2. **Parse the chat** in the browser. JavaScript separates each message into its sender, timestamp and text so different export formats can be analyzed in the same way.
3. **Calculate local statistics** from the parsed messages. This part works without an OpenAI key.
4. **Request an AI report** if you want more context. After you review and approve the preview, a Next.js API route checks access and sends your question and selected messages to OpenAI.
5. **Review the results** alongside the original examples or save a PDF.

> [!NOTE]
> Threadly masks sender labels, but message text may still contain personal details. Get permission before sharing a chat. For longer conversations, the AI receives up to 120 shortened messages sampled from five sections, so it can miss context.

## Run locally

Use **Node.js 22.14+ or 24 LTS** with npm.

```bash
git clone https://github.com/Anamikaasinghraj/Threadly-AI.git
cd Threadly-AI
npm ci
npm run dev
```

Open [127.0.0.1:3000](http://127.0.0.1:3000) and select **Try sample**.

<details>
<summary><strong>Enable OpenAI analysis</strong></summary>

Create a file named `.env.local` beside `package.json`.

```dotenv
OPENAI_API_KEY=
OPENAI_MODEL=gpt-4.1-mini
CHAT_ACCESS_CODE=
```

Add your API key and restart the development server. The access code can stay blank during local development. Never commit `.env.local`. API usage may incur charges.

For Vercel, configure the same variables in the project settings and set a strong private access code before deploying. Add user authentication and rate limits before opening paid AI access to the public.

</details>

<details>
<summary><strong>Import your own chat</strong></summary>

- **WhatsApp** — Export without media. Select the TXT file or a ZIP containing one TXT file.
- **Instagram** — Export Messages as JSON, unzip the download and select the `message_*.json` files from one conversation.

</details>

## Project structure

| File | Responsibility |
| --- | --- |
| [app/page.js](app/page.js) | React interface, file import and report display |
| [app/chat.mjs](app/chat.mjs) | Chat parsing and local statistics |
| [app/api/read/route.js](app/api/read/route.js) | Server-side requests to OpenAI |
| [app/access.mjs](app/access.mjs) | Access checks for AI requests |
| [app/sample.mjs](app/sample.mjs) | Sample conversation for the demo |
| [app/style.css](app/style.css) | Layout and visual styling |

Run `npm test` to check chat parsing, access control and simulated API responses. Run `npm run build` to create a production build.

---

<div align="center">

Built by [@Anamikaasinghraj](https://github.com/Anamikaasinghraj) · [Explore Threadly AI ↗](https://threadly-ai-bay.vercel.app/)

</div>
