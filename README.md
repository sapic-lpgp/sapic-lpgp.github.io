# SAPIC landing page

The website at https://sapic-lpgp.github.io, built with [Astro](https://astro.build),
[Starlight](https://starlight.astro.build) and the shared theme
[maxpages](https://github.com/max-models/maxpages).

## Run locally

Requires Node.js 22.12 or newer.

```bash
cd docs
npm install
npm run dev      # http://localhost:4321, without the link check
npm run build    # static site in docs/dist/, with the link check
```

## Customize the website

1. Edit the landing page at `docs/src/content/docs/index.mdx`.
2. Add pages as Markdown/MDX files in `docs/src/content/docs/`; the path of a file is its URL.
   Each needs a `title` in its frontmatter.
3. Link new pages in `nav` (header) and `sidebar` in `docs/astro.config.mjs`.

## Deployment

`.github/workflows/docs.yml` builds and deploys the site on every push to `main`. In the repository
settings, Pages → Source must be set to **GitHub Actions**.
