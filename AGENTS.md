## Project Rules

- Default communication and content updates use Chinese; keep code, commands, file names, and identifiers in English.
- Homepage copy, navigation, selected works, social links, skills, and signal-log source data belong in `src/data/home.ts`.
- Homepage-only presentation components belong in `src/components/home/`; keep data out of those components.
- Blog entries belong in `src/data/blog/` as Markdown files with frontmatter: `title`, `description`, `pubDate`, `category`, and `draft`.
- Blog images belong in `public/images/blog/`. Use descriptive, article-scoped file names.
- Portfolio data belongs in `src/data/portfolio/`.
- Static assets belong in `public/`; shared source code belongs in `src/`.
- Before adding a new top-level feature directory, document what belongs there and how files should be named.
- Do not delete backup pages such as `src/pages/home-classic.astro` unless the user explicitly asks.
- Run `pnpm run build` after content or code changes that affect site output.
