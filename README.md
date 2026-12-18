# Interface web and mobile developers

A statically generated Astro website for Interface web and mobile developers. The site uses Tailwind CSS, Astro Content Collections for the blog, and contains no server-side forms, APIs, accounts, or database.

## Development

```sh
npm install
npm run dev
npm run build
npm run preview
```

The production build is written to `dist/` and can be deployed to any static hosting provider.

## Project structure

```text
src/
├── components/       # Shared header, footer, and WhatsApp action
├── content/
│   ├── blog/         # Markdown articles
│   └── config.ts     # Blog collection schema
├── data/site.ts      # Business details and reusable service/app data
├── layouts/          # Shared page layout and metadata
├── pages/            # Static routes and generated blog detail pages
└── styles/           # Tailwind base styles and reusable components
```

Add blog posts as Markdown files in `src/content/blog/` with `title`, `description`, `pubDate`, and `category` frontmatter.

## Before launch

Replace the placeholder destinations in the fundraising app pages with the production web app and Google Play URLs. Update the YouTube and X profile URLs in `src/data/site.ts` when those profiles are ready.
