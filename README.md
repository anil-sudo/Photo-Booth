# ◈ FrameSnap — Photo Booth Web App

A professional, fully functional photo booth web app with frame overlays, webcam capture, and one-click download.

---

## 🚀 Quick Start

### Option A — Open Directly in Browser (No Server Needed)
Just double-click `index.html` — all core features work with `file://` protocol.

> ⚠️ Camera (getUserMedia) requires HTTPS or localhost. Use Option B for full camera support.

### Option B — Local Server (Recommended)
```bash
# Python 3
cd photo-booth-app
python3 -m http.server 8080
# Open: http://localhost:8080

# OR Node.js (npx)
npx serve .
```

### Option C — PHP Server (with save.php backend)
```bash
cd photo-booth-app
php -S localhost:8080
# Open: http://localhost:8080
```

---

## 📁 Folder Structure

```
photo-booth-app/
├── index.html          ← Landing page (platform + type selection)
├── editor.html         ← Main editor
├── assets/
│   ├── css/
│   │   ├── style.css   ← Global styles (dark theme, landing)
│   │   └── editor.css  ← Editor-specific styles
│   └── js/
│       ├── main.js     ← Landing page selection logic
│       ├── ui.js       ← Frame gallery, toasts, step indicators
│       ├── camera.js   ← Webcam capture (getUserMedia)
│       ├── upload.js   ← File upload + drag & drop
│       ├── canvas.js   ← Canvas merging, drag, zoom, download
│       └── editor.js   ← Editor orchestrator + keyboard shortcuts
├── backend/
│   └── save.php        ← Optional: save images server-side
└── README.md
```

---

## 🎯 Features

| Feature | Details |
|---|---|
| Platform Selection | Instagram, Facebook, TikTok |
| Content Types | Post, Story, Reel, Cover, Video, etc. |
| Frame Styles | 17 unique frames: Classic, Neon, Gold, Film, Gradient, Polaroid, Retro, Glitch, Electric... |
| Upload | Click to upload or drag & drop any image |
| Camera | Live webcam preview with selfie capture |
| Canvas Editor | Drag to reposition image inside frame |
| Zoom | Viewport zoom + mouse wheel |
| Sliders | X/Y offset, scale, frame opacity |
| Download | PNG or JPG export with platform-named file |
| Keyboard Shortcuts | See below |

### ⌨️ Keyboard Shortcuts
| Key | Action |
|---|---|
| `U` | Open file upload |
| `C` | Open camera |
| `R` | Re-render canvas |
| `+` / `-` | Zoom in / out |
| `0` | Reset view |
| `Ctrl/Cmd + S` | Download image |
| `Esc` | Close camera modal |

---

## 🖼️ Frame Catalog

### Instagram
- **Post (1080×1080):** Classic, Neon Glow, Gold Foil, Film Strip
- **Story (1080×1920):** Gradient, Minimal, Neon Border, Polaroid

### Facebook
- **Post (1200×630):** Ocean Blue, Corporate, Warm Tone
- **Story (1080×1920):** Bold Type, Night Mode

### TikTok
- **Video (1080×1920):** Electric, Retro VHS, Glitch
- **Photo (1080×1920):** Clean White, Dark Mode

---

## 🛠️ Tech Stack

- **HTML5** — Semantic markup
- **CSS3** — Custom properties, Flexbox/Grid, animations
- **Vanilla JavaScript** — Modular ES5/ES6
- **HTML5 Canvas API** — Image + frame compositing
- **getUserMedia API** — Webcam capture
- **PHP** (optional) — Server-side image saving

---

## 🎨 Design

- Dark theme with purple/pink accent gradient
- Syne (display) + DM Sans (body) typefaces
- Subtle grain texture + radial mesh background
- Card-based frame gallery with hover effects
- Toast notification system
- Loading overlay for async operations

---

## 📋 Browser Support

| Browser | Support |
|---|---|
| Chrome 80+ | ✅ Full |
| Firefox 75+ | ✅ Full |
| Safari 14+ | ✅ Full |
| Edge 80+ | ✅ Full |
| Mobile Chrome | ✅ Full |
| Mobile Safari | ⚠️ Camera may require user gesture |
