# ⚖️ LawDesk

A private legal document toolkit built for lawyers. Four powerful tools, zero technical knowledge required from the end user.

---

## Tools Included

| Tool | What it does |
|------|-------------|
| 📄 PDF Editor | Reorder, delete, or merge PDF pages via drag-and-drop |
| 🔄 File Converter | Convert between PDF, JPEG, PNG, WebP |
| ✂️ Background Remover | Remove photo backgrounds for legal documents |
| ⚖️ Legal Phrase Lookup | Plain-English explanations for legal terms and clauses |

---

## Setup

### 1. Install dependencies

```bash
npm install
```

### 2. Add your API keys

Create a `.env.local` file in the root of the project:

```env
ANTHROPIC_API_KEY=your_anthropic_api_key_here
REMOVE_BG_API_KEY=your_remove_bg_api_key_here
```

**Where to get the keys:**
- **Anthropic API key** (Legal Phrase Lookup): https://console.anthropic.com
- **Remove.bg API key** (Background Remover): https://www.remove.bg/api — free tier = 50 removals/month

> PDF Editor and File Converter work entirely in the browser. No API keys needed for those two.

### 3. Run the app

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

---

## Deployment (Vercel)

Push to GitHub, connect to https://vercel.com, and add your two environment variables under Settings → Environment Variables. That's it.

---

## Privacy

- PDF editing and file conversion are 100% in-browser — no files touch any server.
- Background removal uses the remove.bg API.
- Legal phrase lookups use the Anthropic API.

---

## Tech Stack

- Next.js 15 (App Router) + TypeScript
- Tailwind CSS v4
- pdf-lib — PDF manipulation
- pdfjs-dist — PDF rendering/preview
- react-dropzone — drag-and-drop uploads
- Anthropic API — AI phrase explanations
- remove.bg API — background removal
