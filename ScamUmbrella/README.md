# ☂️ ScamUmbrella

**Your shield against phone & online scams — powered by Gemma 4, runs fully offline.**

Built for the [Gemma 4 Good Hackathon](https://kaggle.com) under the **Safety & Trust** and **Digital Equity & Inclusivity** categories.

---

## The Story

A retired man was cheated by a fake IOCL petrol pump dealership website — one character different from the real one (`ioc1.com` instead of `iocl.com`). He lost his savings in installments to fraudsters. Older and less tech-savvy people are the #1 target of scammers.

**ScamUmbrella gives them AI-powered protection that works even without the internet.**

---

## Features

| Feature | What it does |
|---|---|
| 📞 **Call Shield** | Listens to a suspicious phone call in real time and detects scam phrases instantly |
| 🔗 **Link Shield** | Checks any URL for typosquatting, brand impersonation, and phishing patterns |
| 🤖 **Gemma 4 AI** | When Ollama is running locally, Gemma 4 provides deeper analysis and plain-language explanations |
| 📴 **Offline first** | Rule-based detection works 100% without internet |
| 🚨 **Instant alerts** | Color-coded warnings + vibration on scam detection |
| 🏳️ **Report** | One-tap link to cybercrime.gov.in |

---

## Requirements

| Tool | Version |
|---|---|
| Node.js | v18 or higher (tested on v25.2.1) |
| npm | v9 or higher |
| Expo CLI | Installed via npx (no global install needed) |
| Expo Go app | On Android or iOS device |
| Git | Any recent version |

**Optional (for Gemma 4 AI layer):**
| Tool | Purpose |
|---|---|
| [Ollama](https://ollama.com) | Runs Gemma 4 locally |
| `gemma3:4b` model | Pulled via `ollama pull gemma3:4b` |

---

## Installation

### 1. Clone the repository

```bash
git clone <your-repo-url>
cd "The Gemma 4 Good Hackathon/ScamUmbrella"
```

### 2. Install dependencies

```bash
npm install
```

### 3. Install Expo web support (for browser preview)

```bash
npx expo install react-dom react-native-web
```

---

## Running the App

### On Android / iOS (recommended)

1. Install **Expo Go** on your phone:
   - [Android — Google Play](https://play.google.com/store/apps/details?id=host.exp.exponent)
   - [iOS — App Store](https://apps.apple.com/app/expo-go/id982107779)

2. Start the dev server:

```bash
npm start
# or
npx expo start
```

3. Scan the QR code shown in the terminal with:
   - **Android:** Expo Go app
   - **iOS:** Camera app

### In the browser (web preview)

```bash
npm run web
# or
npx expo start --web
```

Then open [http://localhost:8081](http://localhost:8081)

### On Android emulator

```bash
npm run android
```

> Requires Android Studio with an AVD configured.

---

## Enabling Gemma 4 (AI layer)

The app works offline with rule-based detection out of the box. To enable the Gemma 4 AI layer for richer analysis:

### 1. Install Ollama

Download from [https://ollama.com](https://ollama.com) and install.

### 2. Pull the Gemma 4 model

```bash
ollama pull gemma3:4b
```

### 3. Start Ollama

```bash
ollama serve
```

Ollama runs on `http://localhost:11434` by default. The app will automatically detect it and show a **"Gemma 4 ✓"** badge in the UI.

> For production/mobile deployment, run Gemma on-device using llama.cpp or ONNX Runtime.

---

## Project Structure

```
ScamUmbrella/
├── App.js                          # Root navigation (bottom tabs)
├── src/
│   ├── screens/
│   │   ├── HomeScreen.js           # Landing page + feature cards
│   │   ├── CallShieldScreen.js     # Live call scam detector
│   │   └── LinkShieldScreen.js     # URL / link checker
│   ├── components/
│   │   └── AlertBanner.js          # Reusable alert UI component
│   ├── services/
│   │   ├── scamDetector.js         # Rule-based call analysis (60+ phrases)
│   │   ├── linkChecker.js          # URL analysis engine
│   │   └── gemmaService.js         # Gemma 4 via Ollama API
│   ├── hooks/
│   │   └── useAudioRecorder.js     # Microphone recording hook
│   └── constants/
│       └── scamPatterns.js         # Scam phrases, legitimate domains, TLDs
└── assets/
```

---

## Dependencies

| Package | Version | Purpose |
|---|---|---|
| `expo` | ~54.0.33 | Core Expo SDK |
| `expo-av` | ^16.0.8 | Microphone / audio recording |
| `expo-clipboard` | ~8.0.8 | Paste URLs from clipboard |
| `expo-constants` | ~18.0.13 | App constants |
| `expo-linking` | ~8.0.12 | Open external URLs (cybercrime.gov.in) |
| `expo-status-bar` | ~3.0.9 | Status bar styling |
| `@expo/vector-icons` | ^15.1.1 | Ionicons icon set |
| `@react-navigation/native` | ^7.2.4 | Navigation container |
| `@react-navigation/bottom-tabs` | ^7.15.13 | Bottom tab navigator |
| `react` | 19.1.0 | React core |
| `react-native` | 0.81.5 | React Native framework |
| `react-native-screens` | ~4.16.0 | Native screen optimization |
| `react-native-safe-area-context` | ~5.6.0 | Safe area handling |
| `react-dom` | 19.1.0 | Web support |
| `react-native-web` | ^0.21.0 | Web renderer |

---

## How Scam Detection Works

### Call Shield

1. App records audio from the microphone (near the phone speaker)
2. Audio is transcribed to text (Whisper STT — integration in progress)
3. Transcript is scanned against **60+ known scam phrases** in real time
4. High-risk phrases (gift cards, remote access, Microsoft impersonation) trigger immediate **SCAM** alert with vibration
5. If Gemma 4 is available, it provides a deeper plain-language explanation

### Link Shield

Checks URLs for:
- **Brand impersonation** — fake Microsoft, Google, IOCL, SBI, IRCTC, etc.
- **Typosquatting** — one character different from real domain
- **Suspicious TLDs** — `.xyz`, `.top`, `.click`, `.tk` etc.
- **Subdomain tricks** — `login.sbi.co.in.secure-verify.top`
- **IP addresses** — direct IP links instead of domain names
- **Homograph characters** — `0` instead of `o`, `1` instead of `l`
- **HTTP** — no encryption on sensitive pages

---

## Hackathon Submission

- **Category:** Safety & Trust / Digital Equity & Inclusivity
- **Model:** Gemma 4 E4B (edge-optimized, runs offline)
- **Real-world impact:** Protects elderly and low-digital-literacy users from tech support and online scams

---

## License

MIT
