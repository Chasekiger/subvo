# SubVo — Quick Start Guide

## Setup

```bash
cd 01\ Build
npm install
npm run dev
```

Opens at `http://localhost:5173`. Hot-reload is enabled—changes save instantly.

---

## What's Built

✅ **Input Screen**
- Paste text directly
- Upload PDF or TXT files
- Adjust speed (WPM), chunk size, dark mode before reading
- Feedback on errors

✅ **Reading Screen**
- Large, centered text chunks
- Play/pause controls
- Back/forward navigation
- Adjustable speed & chunk size on the fly
- Progress bar (clickable)
- Back to input button

✅ **Utilities**
- PDF parser (extracts text from PDFs)
- Text chunker (splits into words per RSVP algorithm)

---

## Next Steps

1. **Test it:** Paste a paragraph of text and hit "Start Reading"
2. **Adjust speed:** Try different WPM values and chunk sizes
3. **Dark mode:** Toggle it to see the effect
4. **PDF test:** Upload a real PDF (if available)

---

## File Structure

```
src/
├── App.jsx                    # Main router (input ↔ reading)
├── index.css                  # Theme colors & Tailwind setup
├── main.jsx                   # React entry
├── components/
│   ├── InputScreen.jsx        # Text/file input + settings
│   ├── ReadingScreen.jsx      # Speed reading display + controls
│   └── Settings.jsx           # (Optional: modal for advanced settings)
└── utils/
    ├── textProcessor.js       # splitTextIntoChunks()
    └── pdfParser.js           # extractTextFromPDF()
```

---

## Theme Colors

```css
--bg-light: #f8f9fa (off-white)
--text-dark: #2c3e50 (dark grey)
--accent-blue: #4a90e2 (light blue)
--border-grey: #d4d9e0 (light grey)
```

Change these in `src/index.css` if you want to tweak the look.

---

## Debugging Tips

- **Files not uploading?** Check browser console (F12) for errors
- **Text not splitting correctly?** The chunker should handle most cases, but crazy punctuation might break it
- **Speed feels weird?** WPM is calculated as milliseconds between chunks. Adjust chunk size if it feels jumpy.

---

## What's Missing / TODO

- [ ] Ability to save/bookmark reading position
- [ ] Highlighter tool (mark words while reading)
- [ ] Theme color picker
- [ ] Stats (words read, time spent, etc.)
- [ ] Mobile optimizations
- [ ] Keyboard shortcuts (spacebar to play, arrow keys to nav)
- [ ] Export/share feature

—Chase & Claude, Aug 13 2026
