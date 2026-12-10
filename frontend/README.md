# Portfolio frontend

The live site is a static Next.js export hosted on Vercel Hobby. It does not use
AWS, Spring Boot, PostgreSQL, or API_BASE_URL at build time or at runtime.

## Update content

Edit `data/projects.json`. Each entry has a unique `slug`, `title`, Markdown
`description`, `tags`, and an ISO `createdAt` timestamp. The initial content was
exported from the local development PostgreSQL database. The array order controls
the order shown on the homepage and project list.

Put images in `public/images` and reference them as `/images/filename.png` in
Markdown. Commit content and image changes together. Publishing a new deployment
regenerates the pages; editing the old database no longer updates this site.

## Develop and verify

```sh
npm ci
npm run dev
npm run lint
npm run build
```

`npm run build` writes the static site to `out/`, including both project pages
and a 404 page. No environment variables or running database are required.
Google fonts are downloaded during the build and served with the exported site.

## Vercel

Use the existing `portfolio-site` project and its existing domains. Configure the
root directory as `frontend`, framework as Next.js, and build command as
`npm run build`. Keep the default framework output settings; Next.js is configured
with `output: "export"`. No paid Vercel features are needed.

The `backend/` directory is retained as the original implementation. Its GitHub
Actions workflow deploys to the retired AWS server and is unrelated to the static
frontend deployment.
