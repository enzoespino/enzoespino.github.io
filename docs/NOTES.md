# Notes

Technical notes for the portfolio. The [README](../README.md) has the overview.

## How it is built

Static site (`output: 'export'`) for GitHub Pages, built with Next.js, React and Tailwind CSS.

- `lib/pond.js`: the ASCII koi pond (canvas). Waves with echoes when the mouse moves, articulated koi, shadows and lily pads. Colors come from the CSS variables in `app/globals.css`.
- `components/Portfolio.js`: home, vertical menu and a single section that mounts below (animated scroll, `lib/smoothScroll.js`).
- `components/Footer.js`: © with the current year and the date of the last commit (`next.config.js` sets it at build time).
- `lib/storage.js`: safe access to `localStorage` (language, theme and animated background).
- `lib/i18n.js`: all the text, in Spanish and English.

Defaults: English and dark mode. If the visitor picks something else, it is remembered.

## Analytics

Visits are counted with GoatCounter (no cookies, no personal data). The script only loads in production, and the endpoint lives in `lib/analytics.js`. The CSP in `app/layout.js` allows `gc.zgo.at` and the GoatCounter endpoint. Nothing is added to the URLs.

## Fonts

All under the SIL Open Font License 1.1, installed as npm packages (no Google Fonts requests at build time):

- Zen Dots (headlines)
- Chakra Petch (interface)
- Share Tech Mono (ASCII and details)

## Assets (`public/media/`)

Next only serves what is in `public/`, so assets live in `public/media/`:

- `public/media/experience/`: company logos (`headissue.png`, `pangostudio.png`, `indra.png`). Replace them with the same file name.
- `public/media/cv/`: downloadable CVs (`esp.pdf`, `eng.pdf`). The CV button in the footer downloads the one for the active language.

## GitHub data in Projects

At build time `lib/github.js` queries the GitHub API and fills in each project's version (latest release or tag), license, topics (shown as tags) and last push date. Descriptions are written by hand in `lib/i18n.js` (ES and EN), because GitHub only has one.

- To add a project, add its `repo` (`user/name`) to `sections.projects.items` in `lib/i18n.js`.
- If the API fails, the manual values (`version`, `license`, `tags`) in that same file are used.
- The Pages workflow runs every day at 00:00 (Madrid) to refresh this data without needing commits.

## Tech icons

Icons in `lib/icons.js` come from [Simple Icons](https://simpleicons.org) (CC0) and, for Java and Windows, [Devicon](https://devicon.dev) (MIT). Brand names and logos belong to their respective owners. They are rendered as flat single-color SVGs (`currentColor`), and take their brand color on hover in About me. Colors live in `lib/brand.js`. Tags without an icon simply show no logo.

## README images

`docs/` holds the README banners (`banner-dark.svg`, `banner-light.svg`) and the two screenshots. The home screenshot is generic on purpose (empty info card, no footer date) so it stays valid over time.
