import type { Metadata } from "next";
import Link from "next/link";
import { formatArticleDate, getPublishedArticles } from "@/lib/articles";

export const metadata: Metadata = {
  title: "Articles | Connor Hammond",
  description: "Notes on native iOS, mobile engineering, and building software from Connor Hammond.",
  alternates: { canonical: "https://connorhammond.dev/articles" },
  openGraph: {
    title: "Articles | Connor Hammond",
    description: "Notes on native iOS, mobile engineering, and building software.",
    url: "https://connorhammond.dev/articles",
    type: "website",
  },
};

export default function ArticlesPage() {
  const articles = getPublishedArticles();

  return (
    <div className="max-w-4xl mx-auto">
      <header className="max-w-2xl mb-14 sm:mb-16">
        <h1 className="font-display text-4xl sm:text-6xl tracking-tight text-white">Articles</h1>
        <p className="mt-6 text-lg sm:text-xl leading-relaxed text-text-secondary">
          Notes on mobile apps, native iOS, and the way I build software.
        </p>
      </header>

      {articles.length > 0 ? (
        <ul className="border-t border-white/15">
          {articles.map((article) => (
            <li key={article.slug} className="border-b border-white/15">
              <Link href={`/articles/${article.slug}`} className="article-link group block py-8 sm:py-10 rounded-lg">
                <time dateTime={article.date} className="text-sm text-text-tertiary">{formatArticleDate(article.date)}</time>
                <h2 className="mt-3 break-words font-display text-2xl sm:text-3xl text-white group-hover:text-accent transition-colors">{article.title}</h2>
                <p className="mt-4 max-w-2xl break-words text-text-secondary leading-relaxed">{article.description}</p>
                <span className="mt-5 inline-flex items-center gap-2 text-sm text-accent font-medium">
                  Read article
                  <svg aria-hidden="true" className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m0 0-5-5m5 5-5 5" />
                  </svg>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <div className="glass-strong border border-white/10 rounded-[28px] p-8 sm:p-12">
          <h2 className="font-display text-2xl text-white">Nothing here yet.</h2>
          <p className="mt-4 max-w-xl text-text-secondary leading-relaxed">
            I’ll share articles here as they’re ready. In the meantime, take a look at the apps I’ve worked on.
          </p>
          <Link href="/#apps" className="article-link mt-7 inline-flex rounded-full border border-white/20 px-5 py-3 text-sm font-medium text-white hover:border-accent transition-colors">
            Explore my work
          </Link>
        </div>
      )}
    </div>
  );
}
