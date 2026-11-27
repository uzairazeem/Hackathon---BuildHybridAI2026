# Web Summary — Chrome Extension

Hybrid AI webpage summarizer built for **#BuildHybridAI 2026** (Google Firebase).
Demonstrates **Firebase AI Logic Hybrid Inference**:
- **On-device** (Gemini Nano 4): quick summaries, works offline, private.
- **Cloud** (Gemini via Firebase AI Logic): deep summaries when on-device isn't available.

## Folder Structure
```
websummary/
├── manifest.json      # Chrome Extension manifest (V3)
├── background.js      # Service worker — hybrid inference core
├── content.js         # Extracts readable page text
├── popup.html         # Extension popup UI
├── popup.js           # Popup logic
├── styles.css         # Popup styling
├── icon.svg           # Extension icon
├── README.md          # This file
├── config.example.js  # API key template
├── .gitignore         # Git ignore rules
└── DEVPOST_SUBMISSION.md  # Devpost submission template
```

## Setup

### 1. Load the Extension
1. Open Chrome → `chrome://extensions/`
2. Turn on **Developer mode**
3. Click **Load unpacked** → select this `websummary/` folder

### 2. Add Your API Key (for cloud summaries)
1. Get a free key at [Google AI Studio](https://aistudio.google.com)
2. Open `background.js` and replace `"YOUR_API_KEY_HERE"` on line 10
3. **Never commit your real key to GitHub**

### 3. Test
1. Open any article (Wikipedia, news, blog)
2. Click the Web Summary icon
3. Click **Quick Summary** → badge turns **ON-DEVICE** (works offline!)
4. Click **Deep Summary** → badge turns **CLOUD** (requires API key + Wi-Fi)
5. Turn on Airplane Mode → Quick Summary still works

## Devpost Submission
- **Category:** Web / Chrome
- **Track:** Best Web/Chrome ($3,000 award)
- **Deadline:** Nov 30, 2026

## Notes
- On-device summaries work without any API key.
- Cloud summaries require a valid Google AI Studio API key and Generative Language API enabled in Google Cloud Console.
- Replace all `YOUR_*` placeholders before testing.