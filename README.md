# Crypto, AI & Digital Empowerment Summit 2026

> **Kwara State, Nigeria · May 2026**  
> A 3-Day Strategic Youth, Technology & Public Engagement Initiative

---

## 🚀 Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start dev server  (http://localhost:5173)
npm run dev

# 3. Build for production
npm run build

# 4. Preview production build locally
npm run preview
```

---

## 📁 Project Structure

```
summit2026/
├── index.html                  # Vite HTML entry
├── vite.config.js              # Vite + React plugin
├── vercel.json                 # Vercel SPA routing
├── package.json
├── .gitignore
└── src/
    ├── main.jsx                # React root mount
    ├── App.jsx                 # Router + layout
    ├── styles/
    │   └── global.css          # Design tokens, shared styles, responsive rules
    ├── components/
    │   ├── Navbar.jsx          # Sticky nav with mobile hamburger
    │   ├── Navbar.module.css
    │   ├── Modal.jsx           # Success modal for forms
    │   ├── Modal.module.css
    │   ├── useReveal.js        # Scroll-triggered reveal hook
    │   └── useCountdown.js     # Live countdown timer hook
    └── pages/
        ├── Home.jsx / .module.css        # Landing page + countdown + highlights
        ├── About.jsx / .module.css       # Vision, mission, challenges, impact
        ├── Program.jsx / .module.css     # 3-day agenda with day tabs + tracks
        ├── Register.jsx / .module.css    # Registration form
        ├── Partnership.jsx / .module.css # Sponsor tiers + value props
        ├── Media.jsx / .module.css       # Animated stats + media strategy
        └── Contact.jsx / .module.css     # Contact form + social links
```

---

## ☁️ Deploy to Vercel

### Option A — Vercel CLI
```bash
npm install -g vercel
vercel            # follow prompts; framework = Vite
```

### Option B — GitHub + Vercel Dashboard
1. Push this repo to GitHub
2. Go to [vercel.com/new](https://vercel.com/new) → **Import** your repo
3. Framework preset: **Vite** (auto-detected)
4. Build command: `npm run build`
5. Output directory: `dist`
6. Click **Deploy** ✅

The `vercel.json` handles SPA client-side routing automatically.

---

## 🌐 Deploy to GitHub Pages (alternative)

```bash
npm install -g gh-pages
```

Add to `package.json` scripts:
```json
"deploy": "npm run build && gh-pages -d dist"
```

Then:
```bash
npm run deploy
```

---

## 🎨 Design System

| Token | Value |
|-------|-------|
| `--gold-light` | `#F0C040` |
| `--gold`       | `#C9A227` |
| `--cyan`       | `#00D4FF` |
| `--green`      | `#00FF88` |
| `--deep-blue`  | `#030B1A` |
| `--muted`      | `#7a8aaa` |

Fonts: **Orbitron** (headings) · **Syne** (labels/buttons) · **DM Sans** (body)

---

## 📞 Contact

- **Email:** Likemindsdigitals2026@gmail.com  
- **Phone:** 08143399914  
- **Location:** Kwara State, Nigeria
