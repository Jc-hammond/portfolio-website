import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

export default function ArticlesLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col bg-hero-gradient">
      <Navigation />
      <main id="article-content" className="flex-1 w-full px-6 pt-44 pb-24 sm:pt-48 lg:px-8">
        {children}
      </main>
      <Footer />
    </div>
  );
}
