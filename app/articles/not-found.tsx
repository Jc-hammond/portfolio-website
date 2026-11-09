import Link from "next/link";

export default function ArticleNotFound() {
  return (
    <div className="max-w-3xl mx-auto">
      <h1 className="font-display text-4xl text-white">Article not found.</h1>
      <p className="mt-5 text-text-secondary leading-relaxed">This article isn’t available. You can find published writing on the articles page.</p>
      <Link href="/articles" className="article-link mt-8 inline-block text-accent hover:text-white transition-colors">Browse articles</Link>
    </div>
  );
}
