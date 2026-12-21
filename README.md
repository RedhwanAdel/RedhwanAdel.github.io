# Redhwan Adel — Bilingual Engineering Portfolio

Static personal portfolio for **Redhwan Adel**, built with semantic HTML, CSS, and vanilla JavaScript. English is the default language; Arabic is available from the navigation with RTL layout. The selected language is stored locally in the browser.

## Pages

- `index.html` — Home, selected projects, engineering toolkit, about, and contact.
- `projects/yemen-schools/index.html` — Source-based YemenSchools engineering case study.
- `projects/python-text-to-sql/index.html` — Python Text-to-SQL pipeline case study.
- `yemenschools.html` — Compatibility redirect to the YemenSchools case study.
- `slidedr.html` — Legacy presentation redirect to the YemenSchools case study.

## Local preview

There is no build step or runtime service. From this directory, run any static file server, for example:

```sh
python -m http.server 8000
```

Then open `http://localhost:8000/` or directly visit `/projects/yemen-schools/` and `/projects/python-text-to-sql/`. Each project directory contains an `index.html`, so direct navigation and refresh work on static hosting.

## Deployment

The site remains on GitHub Pages at [redhwanadel.github.io](https://redhwanadel.github.io/), served from the repository root. The project pages use ordinary folder paths rather than client-side routes, so GitHub Pages can serve them directly.

## Internationalization

English copy is the static HTML fallback. `i18n.js` contains Arabic strings keyed by `data-i18n` attributes; `script.js` applies the selected language, updates `lang` and `dir`, and persists the choice. Layout rules use CSS logical properties and RTL-specific adjustments. No framework or external runtime dependency is required.

## Project sources

- [YemenSchoolsV2](https://github.com/RedhwanAdel/YemenSchoolsV2) — the public repository name is V2; its .NET project namespaces still use YemenSchoolsV1.
- [text2sql-agent](https://github.com/RedhwanAdel/text2sql-agent) — the Text-to-SQL case study links to the reviewed `security/m8ven-remediation` branch for the current SQL validation implementation.

Screenshots already present in the portfolio are used for YemenSchools. The Text-to-SQL preview is a diagram of source-verified components rather than a fabricated application screenshot.
