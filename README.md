# metcoder.dev

Personal site of Carlos Fuentes — presentation card, resume, talks and blog. Built with [Astro](https://astro.build) and Tailwind CSS, deployed to GitHub Pages.

## Development

Requires Node 26 (`nvm use`) and pnpm.

```sh
pnpm install
pnpm dev       # http://localhost:4321
pnpm check     # type-check .astro/.ts and content schemas
pnpm build     # static output in dist/ + Pagefind search index
pnpm preview
```

## Content

| What                                    | Where                           | Notes                                                                                           |
| --------------------------------------- | ------------------------------- | ----------------------------------------------------------------------------------------------- |
| Name, bio, socials, open source, skills | `src/data/site.ts`              | Single source for header, footer, CTA and resume                                                |
| Blog posts                              | `src/content/blog/*.mdx`        | Published when merged to `main`                                                                 |
| Talks                                   | `src/content/talks/*.md`        | One file per talk; `slidesUrl` per talk, `videoUrl` per delivery (else "Recording coming soon") |
| Experience                              | `src/content/experience/*.yaml` | `start`/`end` as `YYYY-MM`; omit `end` for the current role                                     |

Schemas live in `src/content.config.ts`; a bad frontmatter field fails the build.

### Search

Search (header button, `⌘K` or `/`) is powered by [Pagefind](https://pagefind.app). Its index is built after `astro build`, so it works in `pnpm build && pnpm preview` and in production, but not in `pnpm dev`. Only blog posts and the talks list are indexed (`data-pagefind-body`).

### Newsletter

Set `newsletter.buttondownUsername` in `src/data/site.ts` to enable the [Buttondown](https://buttondown.com) signup form. Until then the CTA links to the RSS feed.

## Deployment

Pushing to `main` runs `.github/workflows/deploy.yml`, which builds and publishes to GitHub Pages.

One-time setup:

1. Repo **Settings → Pages → Source**: _GitHub Actions_.
2. **Settings → Pages → Custom domain**: `metcoder.dev` (also committed as `public/CNAME`).
3. DNS for the apex domain: `A` records to `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153` and `AAAA` records to `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153`.
4. Enable **Enforce HTTPS** (`.dev` requires HTTPS).

The site is fully static, so moving to Cloudflare Pages later only needs build command `pnpm build`, output `dist/`, and a DNS switch.
