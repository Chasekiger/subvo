# SubVo Build Setup

**Created:** 2026-08-13  
**Status:** Project scaffolded, ready to run

---

## Stack

- **Framework:** React 18
- **Build tool:** Vite
- **Styling:** Tailwind CSS
- **PDF parsing:** pdf.js
- **Hosting:** Netlify (when ready)

---

## Project Structure

```
01 Build/
├── package.json
├── vite.config.js
├── index.html
├── src/
│   ├── main.jsx          # Entry point
│   ├── App.jsx           # Main app shell
│   ├── index.css         # Global styles + theme
│   ├── components/
│   │   ├── InputScreen.jsx    # Paste/upload text
│   │   ├── ReadingScreen.jsx  # Display + controls
│   │   └── Settings.jsx       # Speed, chunk size, etc.
│   └── utils/
│       ├── textProcessor.js   # Split text into chunks
│       └── pdfParser.js       # Extract text from PDF
└── .gitignore
```

---

## Quick Start

```bash
cd 01\ Build
npm install
npm run dev
```

Opens at `http://localhost:5173`

---

## Theme: Light Grey + Light Blue

- **Background:** `#f8f9fa` (off-white)
- **Accent:** `#4a90e2` (light blue)
- **Text:** `#2c3e50` (dark grey)
- **Borders:** `#d4d9e0` (light grey)

---

## Next: Build InputScreen

User pastes text or uploads PDF → Click "Start Reading" → Go to ReadingScreen.
