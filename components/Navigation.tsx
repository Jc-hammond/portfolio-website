"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import settingsData from "@/content/settings.json";
import pageContentData from "@/content/page-content.json";

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrolledAmount = docHeight > 0 ? (window.scrollY / docHeight) * 100 : 0;
      setProgress(Math.min(100, Math.max(0, scrolledAmount)));
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const pathname = usePathname();
  const navItems = pageContentData.navigation.navItems.map((item) => ({
    ...item,
    href: item.href.startsWith("#") && pathname !== "/" ? `/${item.href}` : item.href,
  }));
  const isActive = (href: string) => href === "/articles" && pathname.startsWith("/articles");

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? "glass-strong py-4 border-b border-white/10 backdrop-blur" : "bg-transparent py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative">
          <div className="flex justify-between items-center gap-6">
            <Link
              href="/"
              className="flex items-center gap-2 text-sm uppercase tracking-[0.2em] text-text-tertiary hover:text-white transition-colors"
            >
              <span className="h-2 w-2 rounded-full bg-accent"></span>
              {settingsData.brand.name}
            </Link>

            <ul className="hidden xl:flex items-center gap-8 text-sm">
              {navItems.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className={`article-link ${isActive(item.href) ? "text-accent" : "text-text-tertiary"} hover:text-white transition-colors duration-150 font-medium tracking-wide`}
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="hidden xl:flex items-center gap-3">
              <Link
                href={settingsData.resumePath}
                target="_blank"
                className="px-4 py-2 text-xs font-semibold tracking-[0.18em] uppercase text-text-secondary border border-white/10 rounded-full hover:border-white/40 transition-colors"
              >
                {settingsData.cta.downloadResume}
              </Link>
              <a
                href={`mailto:${settingsData.email}`}
                className="px-5 py-2 rounded-full text-xs font-semibold tracking-[0.2em] uppercase text-black bg-gradient-to-r from-accent to-accent-secondary hover:opacity-90 transition duration-150"
              >
                {settingsData.cta.contact}
              </a>
            </div>

            {/* Mobile menu button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="xl:hidden text-text-primary p-2 rounded-md hover:bg-white/10 transition-colors"
              aria-label="Toggle menu"
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {mobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>

          <div className="mt-6 h-[2px] rounded-full overflow-hidden progress-track">
            <span
              style={{ width: `${progress}%` }}
              className="block h-full progress-bar transition-[width] duration-300 ease-out"
            />
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            id="mobile-navigation"
            className="fixed top-[88px] left-0 right-0 max-h-[calc(100dvh-88px)] overflow-y-auto z-40 glass-strong border-t border-white/10 xl:hidden"
          >
            <div className="max-w-7xl mx-auto px-6 py-6">
              <ul className="space-y-4">
                {navItems.map((item) => (
                  <li key={item.name}>
                    <Link
                      href={item.href}
                      aria-current={isActive(item.href) ? "page" : undefined}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`article-link block ${isActive(item.href) ? "text-accent" : "text-text-secondary"} hover:text-text-primary transition-colors duration-150 text-base font-medium py-2`}
                    >
                      {item.name}
                    </Link>
                  </li>
                ))}
                <li className="pt-4 border-t border-white/10">
                  <Link
                    href={settingsData.resumePath}
                    target="_blank"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block px-5 py-3 rounded-lg border border-white/15 text-text-secondary text-sm uppercase tracking-[0.18em] hover:border-white/40 transition-all text-center"
                  >
                    {settingsData.cta.downloadResume}
                  </Link>
                </li>
                <li className="border-t border-white/10">
                  <a
                    href={`mailto:${settingsData.email}`}
                    className="block px-5 py-3 rounded-lg bg-white text-black text-sm font-medium hover:bg-white/90 transition-all duration-150 text-center border border-white"
                  >
                    {settingsData.cta.getInTouch}
                  </a>
                </li>
              </ul>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
