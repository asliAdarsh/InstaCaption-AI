# 🖼️ InstaCaption AI

> **Turn any image into a rich, detailed AI-generated caption — instantly.**

InstaCaption AI is a modern React web application that uses AI vision models to analyze images and produce multi-sentence, context-aware captions with tags, mood analysis, and scene details.

---

## ✨ Features

- 🖱️ **Drag & Drop** image upload with preview
- 🤖 **Google Gemini 1.5 Flash** vision AI for captioning
- 🔌 **Local model support** via LM Studio + Gemma 3 4B (offline, no API key needed)
- 🏷️ Auto-generated **tags, mood**, and scene **details**
- 📋 **Copy to clipboard** with one click
- ⚡ **Animated** loading, text reveal, and transitions
- 📱 Fully **responsive** — works on mobile, tablet, and desktop
- 🌑 **Dark mode** glassmorphism design

---

## 📁 Project Structure

```
InstaCaption AI/
├── public/                 # Static assets
├── src/
│   ├── components/
│   │   ├── Header.jsx          # App header + provider badge
│   │   ├── Footer.jsx          # Footer
│   │   ├── ImageUpload.jsx     # Drag-and-drop upload zone
│   │   ├── CaptionDisplay.jsx  # Caption result panel
│   │   ├── LoadingSpinner.jsx  # Animated loading state
│   │   └── ErrorMessage.jsx    # Error display with hints
│   ├── services/
│   │   ├── aiService.js        # ← AI abstraction layer (swap here)
│   │   ├── geminiService.js    # Google Gemini integration
│   │   └── localModelService.js# LM Studio / Gemma 3 integration
│   ├── hooks/
│   │   └── useCaptionGenerator.js  # Async state hook
│   ├── App.jsx             # Root component
│   ├── main.jsx            # Entry point
│   └── index.css           # Global styles + Tailwind
├── .env.example            # Environment variable template
├── .env                    # Your local config (NOT committed)
├── tailwind.config.js
├── vite.config.js          # Vite config with LM Studio dev proxy
├── package.json
└── README.md
```

---

## 🚀 Quick Start

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment

Copy `.env.example` to `.env` and set your provider:

```env
# Use Gemini (cloud) or local (LM Studio)
VITE_AI_PROVIDER=local
```

### 3. Start the development server

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

---

##  Switching Between AI Providers

Controlled by a **single env variable** — no code changes needed.

| `VITE_AI_PROVIDER` | Description |
|---|---|
| `gemini` | Google Gemini API (cloud, requires API key) |
| `local` | LM Studio + Gemma 3 4B (runs locally, no key needed) |

---

## 🤖 Local Model Setup (LM Studio + Gemma 3 4B)

Run captions entirely on your machine — no internet or API key required.

### Step 1 — Install LM Studio

Download from [https://lmstudio.ai](https://lmstudio.ai) and install it.

### Step 2 — Load Gemma 3 4B

1. Open LM Studio and go to the **Search** tab
2. Search for **`Gemma 3 4B Instruct`**
3. Download the model (≈ 2.5 GB)

### Step 3 — Start the Local Server

1. Go to the **Local Server** tab (left sidebar)
2. Select **Gemma 3 4B** in the model dropdown
3. Click **Start Server** — default port is `1234`
4. Note the exact **model identifier** shown (e.g. `google/gemma-3-4b:2`)

### Step 4 — Configure `.env`

```env
VITE_AI_PROVIDER=local
VITE_LOCAL_MODEL_URL=http://localhost:1234
VITE_LOCAL_MODEL_NAME=google/gemma-3-4b:2
```

> **Tip:** The model name must match exactly what LM Studio shows in the server dropdown. Copy it directly from there.

### Step 5 — Run the app

```bash
npm run dev
```

> **How CORS is handled:** The Vite dev server proxies `/api/lmstudio/*` → `http://localhost:1234/*`, so the browser never sends a CORS preflight to LM Studio directly. No CORS configuration in LM Studio is required.

---

## 🔑 Gemini API Key Setup

For cloud-based captioning with Google Gemini:

1. Visit [https://aistudio.google.com/app/apikey](https://aistudio.google.com/app/apikey)
2. Sign in and click **"Create API key"**
3. Copy the key into `.env`:

```env
VITE_AI_PROVIDER=gemini
VITE_GEMINI_API_KEY=AIza...your_key_here
VITE_GEMINI_MODEL=gemini-1.5-flash
```

> ⚠️ **Security**: Never commit `.env` to version control. The `.gitignore` already excludes it.

---

## 🏗️ Build & Deploy

```bash
# Production build (output in dist/)
npm run build

# Preview production build locally
npm run preview
```

Deploy `dist/` to Vercel, Netlify, or GitHub Pages.

> ⚠️ For Gemini: set `VITE_GEMINI_API_KEY` as an environment variable in your host's dashboard, not in a committed file.
>
> ⚠️ For local model in production: you'll need a backend proxy, since the Vite dev proxy only works during development.

---

## 💡 Sample Outputs

### Street Photography

**Input**: Busy Tokyo street at night
```json
{
  "title": "Neon-Lit Streets of Tokyo at Night",
  "caption": "A vibrant nighttime street scene in Tokyo…",
  "tags": ["Tokyo", "night photography", "neon lights", "urban", "Japan"],
  "mood": "Vibrant"
}
```

### Nature

**Input**: Misty mountain landscape at sunrise
```json
{
  "title": "Golden Sunrise Breaking Over Misty Mountain Peaks",
  "caption": "A breathtaking mountain landscape at the first light of dawn…",
  "tags": ["mountains", "sunrise", "mist", "nature", "landscape"],
  "mood": "Serene"
}
```

---

## ⚡ Performance Tips

- **Gemini 1.5 Flash** is the fastest and most cost-effective cloud model
- **Gemma 3 4B** is fast for a local model — runs well on most modern GPUs/CPUs
- Resize very large images before upload (> 4 MB takes longer to encode)

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| React 18 + Vite | UI framework & build tool |
| Tailwind CSS 3 | Styling |
| @google/generative-ai | Gemini SDK |
| LM Studio | Local model server (OpenAI-compatible API) |
| lucide-react | Icons |

---

## 📄 License

MIT — free to use, modify, and distribute.
