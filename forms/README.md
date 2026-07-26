# COC 1 Demo Hub — How to run

Projector-ready website for your TESDA TM1 **COC 1** demonstration. Update forms live and show them to the Regional Expert Panel.

## Start

From the project root:

```bash
npm run demo
```

Then open **http://localhost:4173/forms/**

Or open `forms/index.html` through any static server. Prefer a server over `file://` so autosave (localStorage) is reliable.

## What you get

| Page | Use during demo |
|------|-----------------|
| **Hub** (`/`) | Control center — all forms, seed data, export/import |
| **Slides** | CBT orientation deck (`demo-kit.html`) |
| **Achievement** | Live C / NYC / IP chart (primary projected tool) |
| **Progress** | Per-trainee activity tracker |
| **Matrix** | Training Activity Matrix by LO |
| **Attendance / Self-Assess / DGI** | Show digitally; print for ink signatures |
| **Materials / Evaluation** | Pre-check and post-session feedback |
| **Cheat Sheet** | 35-min facilitation cues |

## Present mode

On any form page:

- Click **Present** (or `Ctrl+Shift+P`) to hide the top bar for the projector
- Press **Esc** to exit
- Click **Print** for PDF / paper copies

## Data

Edits autosave in this browser. From the Hub you can:

- **Seed Demo Trainees** — Santos & Reyes sample data
- **Export / Import** — JSON backup between machines
- **Clear Saved Data** — reset everything

## Tip for REPM day

Keep three tabs open: **Slides**, **Achievement**, **Matrix**. Switch while facilitating. Use the top nav to jump to any form without returning to the Hub.
