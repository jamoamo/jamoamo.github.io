# jamoamo.dev

Source for [jamoamo.dev](https://jamoamo.dev): a static [Astro](https://astro.build) site deployed to GitHub Pages.

## Develop

Requires Node 24 (see `.nvmrc`).

```sh
npm install
npm run dev       # http://localhost:4321
npm run check     # type-check .astro and .ts files
npm run build     # static output in dist/
npm run preview   # serve dist/
```

## Editing content

All content lives in `src/data/`:

| File | What it holds |
|---|---|
| `profile.ts` | Display name, tagline, meta description, GitHub and LinkedIn links |
| `libraries.ts` | Open-source library cards (Maven coordinates, repo, fallback version) |
| `sideProjects.ts` | Side project cards (image lives in `src/assets/projects/`) |
| `experience.ts` | Experience entries. The section is hidden while the list is empty. |

## Build-time stats

`src/lib/stats.ts` fetches each library's latest release from Maven Central (`maven-metadata.xml`) and its GitHub star count during the build. If either is unreachable, the build uses `fallbackVersion` and hides the star count, so an API outage never fails a deploy. The workflow rebuilds weekly to keep these current.

## Images

`public/favicon.svg` is the source monogram. After changing it, or the name or tagline shown on the social preview, run:

```sh
npm run images
```

This regenerates `favicon.ico`, `apple-touch-icon.png` and `og-image.png` in `public/`. The outputs are committed, so CI doesn't need to run it.

## Deploy

`.github/workflows/deploy.yml`:
- builds on pull requests
- builds and deploys on pushes to `main`, on a weekly schedule, and on manual dispatch

The repository's Pages source must be set to **GitHub Actions**.
