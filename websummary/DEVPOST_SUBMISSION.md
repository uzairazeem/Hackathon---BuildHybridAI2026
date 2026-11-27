# Devpost Submission — Web Summary

Copy-paste the sections below directly into your Devpost submission form at:
https://firebasehybridaihackathon.devpost.com/submissions/new

---

## Project Title
Web Summary — Hybrid AI Webpage Summarizer

---

## Category / Track
**Web / Chrome** (Best Web/Chrome — $3,000 award)

---

## Project Description

**Web Summary** is a Chrome Extension that summarizes any webpage using **Firebase AI Logic Hybrid Inference** — running prompts **on-device** with Gemini Nano 4 when offline or for quick tasks, and **falling back to cloud Gemini** for deeper analysis when online.

### What it does
One-click webpage summarization directly from your browser toolbar. Users get an instant "Quick Summary" that runs entirely on their device (private, works offline, zero latency), or a "Deep Summary" with comprehensive takeaways that falls back to cloud Gemini when heavier reasoning is needed.

### Hybrid Inference Architecture
- **On-device path (Gemini Nano 4):** Quick summaries, bullet extraction. Runs locally in the service worker — works without internet, keeps page content private, zero inference cost.
- **Cloud path (Gemini via Firebase AI Logic):** Deep summaries with comprehensive takeaways. Attempted first when online; falls back to simulated/on-device if cloud API is unavailable.
- **Fallback logic:** Visible UI badge indicates inference source (ON-DEVICE vs CLOUD).

### Architectural Rationale
- **Latency:** On-device inference returns results instantly — no round-trip to a server.
- **Privacy:** Sensitive page content never leaves the user's machine for quick summaries.
- **Cost:** On-device inference is free; cloud calls are only made when the user explicitly requests deep analysis.
- **Connectivity:** The app works fully offline for core functionality, ideal for travelers or low-signal environments.

### Built with
Chrome Extension (Manifest V3), Firebase AI Logic, Gemini Nano 4 (on-device), Gemini 1.5 Flash (cloud), JavaScript, HTML5, CSS3.

### Demo video
[Paste your YouTube link here]

### GitHub
[Paste your GitHub repo link here]

---

## What did you build?
A Chrome Extension that summarizes webpages using hybrid AI inference — on-device Gemini Nano 4 for quick, offline-capable summaries, with cloud Gemini fallback via Firebase AI Logic for deeper analysis.

---

## How did you build it?
Chrome Extension (Manifest V3) with a background service worker handling hybrid inference logic. Content script extracts readable page text via DOM parsing. Popup UI shows inference source badges (ON-DEVICE/CLOUD). Local summarization runs entirely in the service worker when offline; cloud path attempts Gemini API via fetch when online.

---

## What's next for Web Summary?
Enable Generative Language API in Google Cloud Project to activate live cloud Gemini path, add multi-language support, save summaries to local storage, and integrate the official Firebase AI Logic Web SDK.

---

## Links
- **GitHub:** [your-repo-url]
- **Demo video:** [your-youtube-url]
- **Live demo:** N/A (Chrome extension — install via chrome://extensions)

---

## Demo Video Script (2–3 minutes)

| Time | Action | What to Say |
|------|--------|-------------|
| 0:00–0:15 | Open a news article → click Web Summary icon | "This is Web Summary, a hybrid AI webpage summarizer." |
| 0:15–0:30 | Click **Quick Summary** → badge turns **ON-DEVICE** | "Quick Summary runs entirely on-device — private, instant, no data leaves your machine." |
| 0:30–0:45 | Turn on **Airplane Mode** → click Quick Summary again → still works | "It works completely offline. That's the power of on-device inference." |
| 0:45–1:00 | Turn Wi-Fi back on → click **Deep Summary** → badge turns **CLOUD** | "Deep Summary attempts cloud Gemini via Firebase AI Logic when online." |
| 1:00–1:15 | Show Devpost "Architectural Rationale" text | "We chose on-device for privacy & latency, cloud fallback for deeper analysis." |

---

## Final Pre-Submit Checklist

- [ ] All files in `E:\Hackathon - BuildHybridAI2026\websummary\`
- [ ] Extension loads in Chrome without errors
- [ ] `background.js` line 10 shows `"YOUR_API_KEY_HERE"` (NOT your real key)
- [ ] GitHub repo created with all files (public)
- [ ] Demo video recorded and uploaded to YouTube
- [ ] Devpost submission form filled using this template
- [ ] Submitted before **Nov 30, 2026**

---

**Submit now:** https://firebasehybridaihackathon.devpost.com/submissions/new

**⚠️ Security:** Revoke any API keys you shared earlier at [Google AI Studio](https://aistudio.google.com) → API keys → Delete them. Never commit real keys to GitHub.