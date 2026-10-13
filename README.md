# colegarvey.github.io

Personal site for Cole Garvey, served by GitHub Pages at
<https://colegarvey.github.io>.

## Structure

```
index.html            Home — hero, focus areas, toolkit
projects/index.html   Projects
contact/index.html    Contact form + direct links
404.html              Not-found page (served by GitHub Pages)
files/css/            global.css (tokens, nav, footer, buttons) + per-page styles
files/img/            Portrait, project images, favicon
files/                ColeGarveyResume.pdf
scripts/global.js     Mobile nav toggle, footer year
scripts/contact.js    Contact form behaviour
viz/info4602/         Standalone Vega-Lite visualizations
```

## Conventions

- **Styling** is token-driven. Colors, spacing, radii, and shadows are CSS
  custom properties defined in `files/css/global.css`, with a dark palette
  under `@media (prefers-color-scheme: dark)`. Use the tokens rather than
  hard-coded values so both themes stay in sync.
- **Paths** are root-absolute (`/files/css/global.css`), which matches how
  GitHub Pages serves this repo from the domain root.
- **Nav and footer** markup is duplicated per page — keep the four nav links
  in sync and set `aria-current="page"` on the current one.

## Local preview

Root-absolute paths need a server, not `file://`:

```sh
python -m http.server 8000
# then open http://localhost:8000
```

## Adding a project

Copy a `<article class="project-card">` block in `projects/index.html`. Use
`project-card--no-media` when there is no image.

## Contact form

`scripts/contact.js` POSTs `{ "message": "..." }` to a Cloudflare Worker at
`contact-message.colemiester19.workers.dev`, which forwards it to Discord. The
worker lives outside this repo.

## Links

- LinkedIn: <https://www.linkedin.com/in/cole-garvey>
- GitHub: <https://github.com/colegarvey>
