# Writing articles

Articles are ordinary Markdown files in this folder. No CMS account or MDX/JSX is required.

1. Copy `_template.md` to a descriptive lowercase, hyphenated filename, such as `your-article-title.md`.
2. Fill in `title`, `description`, and a **quoted** date in `"YYYY-MM-DD"` format. The filename becomes the URL: `/articles/your-article-title`.
3. Write the article below the frontmatter. Keep `draft: true` while working.
4. When the article is ready to include in the site, explicitly change it to `draft: false` and run the checks below.

Only files with `draft: false` appear on the index or resolve as detail pages. Missing draft fields and quoted values like `draft: "false"` stay hidden. Filenames beginning with `_`, including the template, are always ignored. Drafts cannot be previewed by guessing their URL. To review a finished article locally, set `draft: false` on your local checkout; this does not deploy it. Set it back to `true` before any build you do not want to include it in.

Published articles need a title, description, real calendar date, nonempty body, and valid filename. Invalid published metadata fails the build with the filename and field to fix. Dates describe the article, not a publishing schedule: a future date does not hide a post. Newest dates appear first.

## Supported formatting

Headings, paragraphs, lists, blockquotes, links, local images, fenced code blocks, tables, and task lists are supported. Start body headings at `##`; the page already renders the article title as its `h1`. Raw HTML and JSX are intentionally not rendered. Code blocks have simple readable styling without syntax highlighting.

Put images in `public/uploads/articles/` and reference them from the site root:

```md
![A useful description of the screenshot](/uploads/articles/example.png)
```

Use absolute site paths for links to other pages (`/articles/another-article` or `/#apps`). Do not include private material in any published article or image.

## Local checks and preview

```sh
npm run test:articles
npm run lint
npm run typecheck
npm run build
npx next dev --hostname 127.0.0.1 --port 3100
```

Open `http://127.0.0.1:3100/articles`. The index intentionally starts empty; no example posts are published. Article routes and content are generated from these files during the production build, so rebuild after editing content. Publishing/deployment remains a separate step.
