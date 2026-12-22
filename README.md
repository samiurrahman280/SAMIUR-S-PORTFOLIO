# assets/

Downloadable files for the site.

| File | Used by | Notes |
|---|---|---|
| `Samiur-Rahman-CV.pdf` | Hero "Download CV" button, terminal `cv`, assistant | Add your CV here with exactly this name. Until it exists, the button reads "Request CV" and opens an email instead, so the site never shows a broken link. |

To use a different file name, change `PROFILE.cv` at the top of `script.js` and the `href` of `#cvBtn` in `index.html`.
