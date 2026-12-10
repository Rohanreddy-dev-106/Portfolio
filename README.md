# Rohan XP Portfolio

An interactive portfolio for **Sai Rohan Reddy**, built as a working Windows XP–inspired desktop. Visitors boot the computer, log on, and explore the portfolio through windows, folders, a Start menu, a taskbar and a set of small desktop applications.

**Live content:** data science, machine learning, computer vision, NLP, LLM and AI-security work, plus the resume, education records, bilingual (EN/FR) descriptions and a working contact form.

---

## The experience

- **Boot sequence** — a Three.js / React Three Fiber CRT power-on intro, an XP-style loading screen and a welcome/log-on screen. WebGL failures, reduced-motion preferences and mobile devices fall back to the 2D boot path.
- **Desktop** — selectable and draggable icons, rubber-free single selection, right-click context menus, refresh and wallpaper changes.
- **Window manager** — multiple windows with focus/z-order, drag, resize from all edges, minimize / maximize / restore / close, edge snapping (top, left, right), Alt+Tab cycling and Alt+F4.
- **Taskbar / Start menu** — Start button, quick launch, task buttons, system tray with live clock, calendar, volume/mute, network status and an EN/FR language switch.
- **Apps** — About Me (System Properties), My Projects (file explorer with real projects grouped by domain), Internet Explorer (case studies, learning notes and project pages), Control Panel (skills), My Resume (PDF preview/download/print), Experience timeline, Contact (Outlook Express style), Recycle Bin, My Computer, My Documents, My Pictures, Display Properties and Help and Support.
- **Settings** — four original SVG wallpapers, three Luna-era theme variants (Blue, Olive, Silver), sound mute/volume with sound tests, and language.
- **Sounds** — original chimes synthesized with the Web Audio API. Nothing autoplays; audio starts only after a user gesture and can be muted.
- **Responsive** — desktop windows on large screens; full-screen, touch-friendly windows on phones.
- **Accessible** — keyboard-operable menus, icons, dialogs and windows, ARIA roles, focus management, reduced-motion support and a skip-free keyboard workflow.

---

## Tech stack

| Layer | Choice |
| --- | --- |
| App | React 18 + Vite 5 |
| 3D boot | Three.js + React Three Fiber (lazy-loaded) |
| Styling | Hand-written XP design system in CSS (no UI framework) |
| Icons & wallpapers | Original inline SVG drawn for this project |
| Content | Existing portfolio data and EN/FR translation catalogue |
| Contact form | EmailJS (`@emailjs/browser`) |
| Deployment | Vercel |

No Microsoft wallpaper, icon or sound assets are used.

---

## Getting started

```bash
npm install
npm run dev       # start Vite on http://localhost:5173
npm run build     # production build in dist/
npm run preview   # preview the production build
```

### Optional environment variables

The contact form uses EmailJS. Values can be provided in a `.env` file:

```bash
VITE_EMAILJS_SERVICE_ID=
VITE_EMAILJS_TEMPLATE_ID=
VITE_EMAILJS_PUBLIC_KEY=
VITE_CONTACT_INBOX=
```

Sensible defaults are used when they are absent; set your own before deploying publicly.

---

## Project structure

```
src/
  apps/                 Desktop applications (About, Projects, IE, Control Panel,
                        Resume, Contact, Recycle Bin, Experience, Folder Hub,
                        Pictures, Display Properties, Notepad, Help, Search)
  data/                 Existing portfolio content + skill write-ups
  hooks/                Contact form hook
  i18n/                 Language context, translations, XP translations, date/score format
  os/                   Desktop shell: window manager, taskbar, Start menu, tray,
                        dialogs, context menus, boot sequence, audio
    icons/              Original SVG icon set
    three/              Lazy-loaded CRT boot scene
  App.jsx               Providers + session shell
  main.jsx              Entry point
public/                 Resume PDF, favicon, OG image, robots/sitemap
```

---

## Content and accuracy

All portfolio content (projects, skills, education, contact details, metrics and case studies) comes from the existing portfolio. No projects, employers, achievements or skill levels were invented:

- Project categories with no published project are shown as empty folders.
- Skill notes carry no fabricated proficiency percentages.
- The Experience timeline lists academic and project milestones only.

The interface is bilingual (English / French). UI strings live in `src/i18n/xpTranslations.js`; portfolio content remains in `src/i18n/translations.js` and `src/data/`.

---

## Deployment

The project is ready for Vercel (`vercel.json` included). Build with `npm run build` and serve the static `dist/` output; no server-side routing is required.
