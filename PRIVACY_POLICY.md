# ThinQr AI Privacy Policy

*Last updated: 2026-08-19 — Version 2.0.0*

ThinQr AI is a backend-free Chrome extension. Your privacy is the foundation of how it is designed.

---

## What ThinQr AI Does NOT Do

- Does **not** operate a server, database, or cloud backend.
- Does **not** collect your name, email address, or any personal information.
- Does **not** transmit your API keys or conversations to ThinQr AI or any third party other than the AI provider you have chosen.
- Does **not** use analytics, advertising trackers, or any third-party data collection scripts.
- Does **not** sync your data across devices or Chrome profiles.

---

## What Is Stored (Locally on Your Device Only)

All data is stored in `chrome.storage.local` and `chrome.storage.sync` on your computer. It never leaves your device except as described below.

| Data | Where stored | Purpose |
|---|---|---|
| Gemini API key | `chrome.storage.local` | Sent directly to Google's Gemini API to power AI responses |
| OpenAI API key | `chrome.storage.local` | Sent directly to OpenAI's API when the OpenAI provider is active |
| Settings (help level, age group, AI model, etc.) | `chrome.storage.sync` | Remembers your preferences |
| License key (JWT) | `chrome.storage.local` | Verifies your paid/donor license locally, without contacting a server |
| Daily usage statistics | `chrome.storage.local` | Tracks free-tier limits entirely on your device |
| Chat session history | `chrome.storage.local` | Used for Weekly Review and Study Export; up to 20 sessions retained |
| Concept memory (mastered / struggling topics) | `chrome.storage.local` | Personalises future tutoring sessions; never leaves your device |
| Response feedback (thumbs up/down) | `chrome.storage.local` | Stored locally only; not transmitted anywhere |
| Trial state | `chrome.storage.local` | Tracks your free trial period locally |

---

## What Is Transmitted and Where

| What | Sent to | When |
|---|---|---|
| Your question + page screenshot (or typed text) | Google Gemini API (`generativelanguage.googleapis.com`) | When you send a message and Gemini is the active provider |
| Your question + page screenshot (or typed text) | OpenAI API (`api.openai.com`) | When you send a message and OpenAI is the active provider |
| SSML text for read-aloud | Microsoft Edge TTS (`speech.platform.bing.com`) via WebSocket | Only when you click the speaker button on an AI response |
| Nothing | ThinQr AI | Never — we have no server to receive anything |

Your API keys are **never** included in TTS requests. The Edge TTS service receives only the text to be spoken.

**No third-party CDNs.** Fonts, styles, and all other assets are bundled inside the extension package. Opening the side panel makes no network request of any kind until you actively send a message.

---

## Page Access (Optional)

ThinQr AI does **not** request access to your websites when you install it. Chrome shows no "read and change all your data on all websites" warning, because page access is declared as an optional permission.

The first time you click the help button, Chrome asks you to grant access. If you allow it:

- The extension captures a **screenshot of the visible tab** at that moment, and only at that moment.
- No content scripts are injected into any page, and the page's text, forms, cookies, and browsing history are never read.
- Nothing is captured in the background, on page load, or while the side panel simply sits open.
- You can revoke access at any time from the extension's entry in `chrome://extensions`.

If you decline, everything except screen-reading still works — you can type or paste your question instead.

---

## Microphone (Optional)

If you grant microphone access (optional, requested only when you click the mic button):

- Audio is processed **locally by Chrome's Web Speech API** on your device.
- The resulting text transcript is passed to the chat input.
- No raw audio is ever stored or transmitted by ThinQr AI.
- You can revoke this permission at any time in `chrome://settings/content/microphone`.

---

## Study Export

The Export button generates a Markdown file containing your concept memory and session history. It uses a standard browser download (a `<a download>` element) — no `chrome.downloads` API or special permission is required. The file is created entirely on your device and is not uploaded anywhere.

---

## Children and COPPA

ThinQr AI does not collect personal data from anyone, including children under 13. The age group setting is used only to adjust the AI's vocabulary and tone — it is stored locally and is never transmitted to us.

Kids and teens who fall under COPPA are shown non-tracking house ads only, not behavioural or third-party ad networks.

---

## Data Retention and Deletion

- Chat history is automatically capped at 20 sessions and rolls over (oldest deleted first).
- You can clear all stored data at any time by uninstalling the extension — Chrome removes all associated `chrome.storage` data on uninstall.
- There is no account to delete because no account is ever created.

---

## Contact

Questions or concerns about privacy: **diastereomer@gmail.com**
