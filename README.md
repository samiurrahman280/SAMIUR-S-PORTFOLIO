# Samiur Rahman — Portfolio v2

A static, dependency-free portfolio (HTML, CSS, vanilla JavaScript) for data science and explainable AI work.

## 1. Redesign strategy

**Goal:** keep the existing brand (SR circuit logo, diagonal silver/photo hero, neon cyan on black, flat "2D" cards on silver) and present the work like an engineer's dashboard. Every number shown is either verified or pulled live from an API.

| Area | Decision |
|---|---|
| Brand | The original logo, palette (`#28F0EC`, `#050507`, `#0E1014`, `#C9CED6`, `#F5F7FA`) and fonts (Unbounded, Manrope, Instrument Serif) are unchanged. Neon is used for accents only. |
| Rhythm | Bands alternate (dark → silver → dark …) with slanted edges, as in v1. Dark bands carry product UI (cards, GitHub, terminal). Silver bands carry editorial content (research, about) in the flat ink-bordered style. |
| Atmosphere | Dark bands use cinematic cyan light gradients with a faint grid instead of flat black. Cards are translucent glass. The navigation is one floating frosted-glass pill holding the SR logo, which inverts to dark ink in the light theme. |
| Depth | A particle network on canvas in the hero and contact sections (it pauses off-screen and in background tabs), 3D tilt with a cursor-following glare on cards, and a subtle hero photo parallax. With reduced motion, a touch screen, or no canvas support, these fall back to static visuals. |
| Hero | The diagonal split is kept, now with an availability badge, a short introduction, Explore Projects / Download CV buttons, a slowly drifting light and a pulse travelling down the neon line. |
| Honesty | Research items carry Completed / In progress / Planned badges. Thesis results show "Pending" until real numbers are added. GitHub figures come from the API, never hard-coded. Lab projects are labelled as unfinished. Skills have no percentages. |
| Themes | Dark (default) and light, from one set of CSS custom properties. The choice is saved in `localStorage`, applied before first paint (no flash), and can be forced with `?theme=light` / `?theme=dark`. |
| Accessibility | Semantic landmarks, skip link, visible focus, ARIA tabs with arrow keys, native `<dialog>`, live regions for terminal, assistant and form, AA contrast in both themes, full `prefers-reduced-motion` support. |
| Performance | No frameworks or libraries. Lazy images, the hero image preloaded, GitHub fetched only when its section nears the viewport and cached for 30 minutes, animations limited to `transform`/`opacity`. |

## 2. File structure

```
samiur-portfolio/
├── index.html          page structure, SEO metadata, JSON-LD
├── style.css           tokens (dark/light), components, responsive rules
├── script.js           content data + all behaviour (12 numbered sections)
├── README.md           this file
├── images/
│   ├── logo.png        SR logo (nav, footer, assistant)
│   ├── favicon.png
│   ├── profile.jpg     hero photo
│   ├── cover-tutor.jpg
│   ├── cover-speedway.jpg
│   └── cover-restaurant.jpg
└── assets/
    ├── README.md
    └── Samiur-Rahman-CV.pdf   ← add this (see assets/README.md)
```

## 3. Editing content

All content is in **section 1 of `script.js`**:

| Constant | What it controls |
|---|---|
| `PROFILE` | Email, phone, GitHub user, LinkedIn, CV path |
| `PROJECTS` | Featured cards and their "View details" dialog. Set `demo` to a URL when a live demo exists, and `cat` to a filter category. |
| `CATEGORIES` | The project filter buttons (All, Web, Games, Desktop, AI / ML) |
| `LAB` | AI/ML work in progress. Set `status` to `"done"`, `"progress"` or `"planned"`. |
| `THESIS` | Research dashboard: milestones, problem, gap, objectives, dataset, methods, models, explainability, recommendations |
| `THESIS.results` | **Leave empty until the final numbers exist.** Then add `{ model, metrics: { Accuracy, Precision, Recall, F1, "ROC-AUC" } }` as percentages. A comparison table and bar chart appear automatically. |
| `STUDIES` | Completed research (the fake-news study with its verified 92.12%) |
| `SKILLS`, `WAYS` | Skill cards; `core` items are highlighted |
| `FORMSPREE_ID` | Contact form endpoint (currently `xqpbyjbn`) |
| `ASSISTANT` | Assistant settings (see section 5) |

Static text such as the hero introduction, About, Education and contact details is in `index.html`.

## 4. Installation and local preview

No build step and nothing to install.

1. Open the folder in VS Code.
2. Install the **Live Server** extension, right-click `index.html` and choose **Open with Live Server**.
   - Alternatives: `npx serve .` (Node.js) or `python -m http.server` (Python).
3. Open the printed `http://localhost:…` address.

Opening `index.html` directly as a `file://` page mostly works, but use a local server for an accurate test: the CV check and some browser features need `http://`.

## 5. Connecting a real AI model to the assistant (later)

The assistant currently answers from curated content in `script.js` (`KB`). To use a live model:

1. Deploy a small serverless function (Cloudflare Workers, Netlify Functions, Vercel Functions or similar) that:
   - accepts `POST { "message": string, "history": [{ "role": "user" | "assistant", "content": string }] }`
   - calls your AI provider with the API key stored as a **server-side environment variable**
   - includes the portfolio facts in the system prompt, so answers stay factual
   - returns `{ "reply": "plain text" }`
   - rate-limits by IP and only allows your site's origin (CORS)
2. Set `ASSISTANT.endpoint` in `script.js` to the function URL, for example `"/api/assistant"`.

The front end escapes replies before showing them, falls back to curated answers if the backend fails or times out, and updates the disclaimer under the input. **Never put an API key in `script.js`:** everything in it is public.

## 6. Testing checklist

**Functional**
- [ ] Nav links scroll to each section, and the active indicator follows the scroll
- [ ] The nav turns into glass after scrolling, and the top progress bar fills
- [ ] Hamburger menu opens and closes (button, link click, outside click, `Esc`)
- [ ] Theme toggle switches smoothly and the choice survives a reload
- [ ] Project filters show only the matching cards; "AI / ML" shows the lab; "All" restores everything
- [ ] With a mouse, cards tilt and the hero photo shifts slightly; particles drift in the hero and contact sections
- [ ] "View details" opens the dialog; `Esc`, the × button and a backdrop click close it; focus returns to the button
- [ ] GitHub: skeleton → profile, stats, language bar, repos; language filter; "Show all"; Refresh
- [ ] GitHub error state: go offline (DevTools → Network → Offline), clear `localStorage`, reload → friendly error + Retry
- [ ] Research tabs work with mouse and with arrow keys / Home / End; Results says "Pending"
- [ ] Terminal: every command (`help about skills projects research education github contact theme clear`), Tab completion, ↑/↓ history, Ctrl+L, unknown-command message
- [ ] Assistant: opens, answers suggested questions, handles unknown questions, closes with `Esc`
- [ ] Contact form: empty submit shows field errors; invalid email is rejected; a real submit shows "Sending…" then success; offline shows the error with an email-app fallback
- [ ] CV button: reads "Request CV" while the PDF is missing and "Download CV" once it is added
- [ ] Every external link opens in a new tab; no 404s (DevTools → Network)

**Devices and browsers:** Chrome, Edge, Firefox and Safari on desktop; Android Chrome; iPhone Safari; widths 360, 390, 768, 1024, 1440 and 1920 px; portrait and landscape.

**Quality**
- [ ] Lighthouse (Chrome DevTools): Performance, Accessibility, Best Practices and SEO all 90+
- [ ] Keyboard only: every control can be reached and has a visible focus ring
- [ ] OS "reduce motion" turned on: no animations, all content still visible
- [ ] Both themes: text stays readable everywhere

## 7. Deployment

**GitHub Pages (free, fits your existing account)**
1. Push these files to a repository, for example your `SAMIUR-S-PORTFOLIO` repo.
2. Go to **Settings → Pages → Build and deployment**, choose **Deploy from a branch**, then `main` / `root`.
3. The site goes live at `https://samiurrahman280.github.io/<repo-name>/` after about a minute.

**Netlify / Vercel / Cloudflare Pages:** import the repository (or drag the folder into Netlify). Leave the build command empty and set the publish directory to `/`.

**After deploying**
- In `index.html`, change `og:image` to an absolute URL (`https://…/images/profile.jpg`) so link previews show the photo, and add `<link rel="canonical" href="https://your-domain/">`.
- In the Formspree dashboard, add the live domain to the form's allowed domains.
- Submit the URL in Google Search Console (optional).
