# KASE – Kerala Academy for Skills Excellence (website)

Static website for the State Skill Development Mission, Government of Kerala.
Plain HTML, CSS and JavaScript – no build step, no dependencies.

## Structure

```
index.html            The whole site (all pages use #hash routes, e.g. /#pmkvy)
assets/               Logos and images
assets/leaders/       Leadership portraits
vercel.json           Vercel settings (caching and security headers)
```

## Updating content

Open `index.html` and find the block marked **CONTENT** near the bottom
(search for `const CONTENT`). Everything editable lives there: ticker items,
leaders, highlights, logins, board, team, activities, partners, notifications,
newsletters, reports, RTI officers and social links.

- Leave a `url`, `photo` or `logo` as `''` until it is ready – the site shows a
  neat placeholder or a "coming soon" note.
- Put new images in `assets/` and reference them as `'assets/your-file.jpg'`.
- Put PDFs in a `docs/` folder and reference them as `'docs/your-file.pdf'`.

## Partner Us form

Set `formEndpoint` in the CONTENT block to a URL that accepts a JSON POST
(for example a Formspree form endpoint, or your own server). Until then the form
validates input but does not send anything.

## Deploy on Vercel

1. Push this folder to a GitHub repository (files at the repository root).
2. In Vercel: **Add New → Project → Import** the repository.
3. Framework preset: **Other**. Build command: *none*. Output directory: *leave empty* (root).
4. Deploy. Every push to the main branch redeploys automatically.

## Run locally

Any static server works, for example:

```
npx serve .
```
