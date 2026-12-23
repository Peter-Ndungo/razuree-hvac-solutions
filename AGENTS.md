# RAZUREE HVAC Solutions — one-page site

Static marketing site for an HVAC contractor in Nairobi. No build step, no dependencies:
open `index.html` or serve the folder (`python3 -m http.server 12000`).

## Files

- `index.html` — whole page, semantic sections, JSON-LD `HVACBusiness`
- `assets/css/styles.css` — design system (tokens at `:root`) + components per section
- `assets/js/main.js` — mobile nav, header scroll state, active nav link, quote form → WhatsApp
- `assets/img/` — graded stock photography (`hero`, `duct`, `coldroom`, `plant`, `og`) and `favicon.svg`

## Design system

Editorial/engineering identity, deliberately not a blue-gradient SaaS template.

- Type: Newsreader (display, mostly weight 300) + Public Sans (UI/body)
- Palette: navy `#173B58`, cream `#F5F2EA`, sage `#DCE5DF`, cool grey `#E7E8E5`,
  forest `#34483E`, charcoal `#252F35`; brass `#A97F4B` and azure `#5FA8D3` used sparingly
- Rules: no gradients, no rounded cards, no drop shadows on content, no icon grids or badge rows
- Section rhythm alternates light/dark backgrounds; photography is full-bleed or column-height,
  never a small rounded thumbnail
- Headings are sentence case; numerals only in the process steps

## Conventions

- CSS custom properties for colour/spacing; fluid `clamp()` type, no extra breakpoints beyond 1100/900/620
- `.wrap` is the single content container (`--wrap` = 1320px content + 2 × `--pad`)
- Section mobile behaviour is set in the two media queries at the bottom of the stylesheet
- Keep copy factual — no certifications, client counts, warranties or project claims unless the owner confirms
- Placeholder contact details are flagged in an HTML comment near the top of `index.html`

## Verification

```bash
node --check assets/js/main.js
python3 -m http.server 12000 --bind 0.0.0.0   # then screenshot at 1440 / 1024 / 768 / 390
```
