import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

export type Article = {
  slug: string;
  title: string;
  description: string;
  date: string;
  content: string;
};

const articlesDirectory = path.join(process.cwd(), "content", "articles");
const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export function getPublishedArticles(directory = articlesDirectory): Article[] {
  return fs.readdirSync(directory, { withFileTypes: true })
    .filter((entry) => entry.isFile() && entry.name.endsWith(".md") && !entry.name.startsWith("_"))
    .flatMap((entry): Article[] => {
      const { data, content } = matter(fs.readFileSync(path.join(directory, entry.name), "utf8"));
      // Publishing requires an explicit opt-in; incomplete drafts remain private.
      if (data.draft !== false) return [];

      const slug = entry.name.slice(0, -3);
      const invalid = (field: string): never => {
        throw new Error(`Invalid published article ${entry.name}: ${field}`);
      };
      if (!slugPattern.test(slug)) invalid("use a lowercase, hyphenated filename");
      if (typeof data.title !== "string" || !data.title.trim()) invalid("title is required");
      if (typeof data.description !== "string" || !data.description.trim()) invalid("description is required");
      if (typeof data.date !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(data.date)) {
        invalid('date must be a quoted "YYYY-MM-DD" string');
      }
      const timestamp = Date.parse(`${data.date}T00:00:00Z`);
      if (!Number.isFinite(timestamp) || new Date(timestamp).toISOString().slice(0, 10) !== data.date) {
        invalid("date must be a real calendar date");
      }
      if (!content.trim()) invalid("article body is required");

      return [{ slug, title: data.title.trim(), description: data.description.trim(), date: data.date, content }];
    })
    .sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug));
}

export function getArticleBySlug(slug: string, directory = articlesDirectory): Article | undefined {
  if (!slugPattern.test(slug)) return undefined;
  return getPublishedArticles(directory).find((article) => article.slug === slug);
}

export function formatArticleDate(date: string): string {
  return new Intl.DateTimeFormat("en-US", {
    month: "long", day: "numeric", year: "numeric", timeZone: "UTC",
  }).format(new Date(`${date}T00:00:00Z`));
}
