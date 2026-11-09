import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { formatArticleDate, getArticleBySlug, getPublishedArticles } from "@/lib/articles";
import settings from "@/content/settings.json";

export const dynamicParams = false;

export function generateStaticParams() {
  return getPublishedArticles().map(({ slug }) => ({ slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const article = getArticleBySlug(params.slug);
  if (!article) notFound();
  const url = `https://connorhammond.dev/articles/${article.slug}`;
  return {
    title: `${article.title} | ${settings.brand.name}`,
    description: article.description,
    alternates: { canonical: url },
    openGraph: {
      title: article.title,
      description: article.description,
      type: "article",
      url,
      publishedTime: `${article.date}T00:00:00Z`,
      authors: [settings.brand.name],
    },
  };
}

export default function ArticlePage({ params }: { params: { slug: string } }) {
  const article = getArticleBySlug(params.slug);
  if (!article) notFound();

  return (
    <article className="max-w-3xl mx-auto">
      <Link href="/articles" className="article-link inline-flex items-center gap-2 text-sm text-text-secondary hover:text-white transition-colors">
        <svg aria-hidden="true" className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 12H5m0 0 5 5m-5-5 5-5" />
        </svg>
        All articles
      </Link>
      <header className="mt-10 mb-12 border-b border-white/15 pb-10">
        <p className="text-sm text-text-tertiary">
          {settings.brand.name}<span aria-hidden="true"> · </span><time dateTime={article.date}>{formatArticleDate(article.date)}</time>
        </p>
        <h1 className="mt-5 font-display text-4xl sm:text-5xl leading-tight tracking-tight text-white break-words">{article.title}</h1>
        <p className="mt-6 text-lg sm:text-xl text-text-secondary leading-relaxed">{article.description}</p>
      </header>
      <div className="article-body">
        <Markdown remarkPlugins={[remarkGfm]} skipHtml components={{
          h1: ({ children }) => <h2>{children}</h2>,
          table: ({ children }) => <div className="article-table-scroll"><table>{children}</table></div>,
        }}>
          {article.content}
        </Markdown>
      </div>
      <div className="mt-16 border-t border-white/15 pt-8">
        <Link href="/articles" className="article-link text-accent hover:text-white transition-colors">Back to all articles</Link>
      </div>
    </article>
  );
}
