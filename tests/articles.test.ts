import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import { formatArticleDate, getArticleBySlug, getPublishedArticles } from "../lib/articles";

function fixture(t: { after: (fn: () => void) => void }) {
  const directory = fs.mkdtempSync(path.join(os.tmpdir(), "portfolio-articles-"));
  t.after(() => fs.rmSync(directory, { recursive: true, force: true }));
  const write = (name: string, fields: string, body = "Article body.") => {
    fs.writeFileSync(path.join(directory, `${name}.md`), `---\ntitle: "Test title"\ndescription: "Test summary"\n${fields}\n---\n${body}\n`);
  };
  return { directory, write };
}

test("empty directory and unpublished writing produce no public articles", (t) => {
  const { directory, write } = fixture(t);
  assert.deepEqual(getPublishedArticles(directory), []);
  write("draft", "draft: true");
  write("no-status", 'date: "2026-10-01"');
  write("string-status", 'draft: "false"');
  write("_template", 'draft: false\ndate: "2026-10-01"');
  fs.mkdirSync(path.join(directory, "nested.md"));
  assert.deepEqual(getPublishedArticles(directory), []);
  assert.equal(getArticleBySlug("draft", directory), undefined);
  assert.equal(getArticleBySlug("_template", directory), undefined);
});

test("published entries sort newest first with stable same-day order", (t) => {
  const { directory, write } = fixture(t);
  write("older", 'draft: false\ndate: "2026-09-30"');
  write("z-latest", 'draft: false\ndate: "2026-10-01"');
  write("a-latest", 'draft: false\ndate: "2026-10-01"');
  assert.deepEqual(getPublishedArticles(directory).map(a => a.slug), ["a-latest", "z-latest", "older"]);
  assert.equal(getArticleBySlug("older", directory)?.content.trim(), "Article body.");
});

test("invalid and missing slugs never access paths outside the article directory", (t) => {
  const { directory, write } = fixture(t);
  write("valid", 'draft: false\ndate: "2026-10-01"');
  for (const slug of ["../settings", "../../README", "%2e%2e", "Bad Name", "unknown"]) {
    assert.equal(getArticleBySlug(slug, directory), undefined);
  }
});

test("published metadata and empty content fail with actionable errors", (t) => {
  const { directory, write } = fixture(t);
  write("invalid", 'draft: false\ndate: "2026-02-30"');
  assert.throws(() => getPublishedArticles(directory), /invalid.md: date must be a real calendar date/);
  write("invalid", 'draft: false\ndate: 2026-10-01');
  assert.throws(() => getPublishedArticles(directory), /date must be a quoted/);
  write("invalid", 'draft: false\ndate: "2026-10-01"', " ");
  assert.throws(() => getPublishedArticles(directory), /article body is required/);
  fs.writeFileSync(path.join(directory, "invalid.md"), '---\ndraft: false\ndate: "2026-10-01"\n---\nBody');
  assert.throws(() => getPublishedArticles(directory), /title is required/);
});

test("dates are formatted in UTC without shifting to the previous day", () => {
  assert.equal(formatArticleDate("2026-10-01"), "October 1, 2026");
});
