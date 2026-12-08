# VoteVis

Swiss popular votes explained in plain language (German, French, Italian): what would change, who is affected, and what happened before. Not a results service and not an official site.

Live: https://stefannyffenegger.github.io/votevis/ (after the first deployment)

## Development

Requires Node 22.

```sh
npm install
npm run dev      # http://localhost:4321/votevis/
npm run build    # static site in dist/
npm run preview  # serve the build
npm run check    # type check
```

To add a vote, see [docs/ADDING_A_VOTE.md](docs/ADDING_A_VOTE.md).

## Deployment

Every push to `main` builds and deploys via `.github/workflows/deploy.yml`.
One-time setup: in the repository go to **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**.

If the repository is renamed or gets a custom domain, change `site` and `base` in `astro.config.mjs`.

## Structure

| Path | Content |
|---|---|
| `src/content/votes/<date>-<slug>/` | one folder per vote: `data.json`, `de.md`, `fr.md`, `it.md` |
| `src/content.config.ts` | data schema; invalid content fails the build |
| `src/components/` | page sections and charts (SVG rendered at build time) |
| `src/i18n/` | interface texts and link helpers |

## Dependencies

The project is on Astro 5. `npm audit` reports advisories that are only fixed in Astro 7.4.7 or later, which needs Node 22.23.4 or newer. They mostly concern server rendering, image optimisation and untrusted input, none of which this static site uses. Upgrading Node and then Astro is still recommended.
