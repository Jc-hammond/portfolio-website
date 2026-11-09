"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import appsData from "@/content/apps.json";
import pageContentData from "@/content/page-content.json";

const createLogoPlaceholder = (start: string, end: string) => {
  const svg = `
    <svg width="1024" height="1024" viewBox="0 0 1024 1024" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="logo-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${start}"/>
          <stop offset="100%" stop-color="${end}"/>
        </linearGradient>
      </defs>
      <rect fill="${start}" width="1024" height="1024" rx="180"/>
      <rect fill="url(#logo-grad)" opacity="0.85" width="1024" height="1024" rx="180"/>
      <circle cx="512" cy="512" r="280" fill="rgba(255,255,255,0.12)" />
      <circle cx="512" cy="512" r="180" fill="rgba(255,255,255,0.08)" />
    </svg>
  `;

  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
};

const createScreenshotPlaceholder = (start: string, end: string) => {
  const svg = `
    <svg width="2000" height="1500" viewBox="0 0 2000 1500" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="screenshot-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${start}"/>
          <stop offset="100%" stop-color="${end}"/>
        </linearGradient>
      </defs>
      <rect fill="${start}" width="2000" height="1500" rx="60"/>
      <rect fill="url(#screenshot-grad)" opacity="0.85" width="2000" height="1500" rx="60"/>
      <rect x="150" y="150" width="1700" height="400" rx="40" fill="rgba(255,255,255,0.08)" />
      <rect x="150" y="650" width="800" height="600" rx="40" fill="rgba(255,255,255,0.10)" />
      <rect x="1050" y="650" width="800" height="600" rx="40" fill="rgba(255,255,255,0.10)" />
    </svg>
  `;

  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
};

// Map the JSON data and add the image placeholders
const apps = appsData.apps.map((app) => ({
  ...app,
  logo: app.logo || createLogoPlaceholder(app.imageColors.start, app.imageColors.end),
  screenshot: app.screenshot || createScreenshotPlaceholder(app.imageColors.start, app.imageColors.end),
  // Keep the metrics array for backwards compatibility (though we removed it from display)
  metrics: [
    { label: "Platform", value: app.platform },
    { label: "Focus", value: app.focus },
  ],
}));

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
};

export default function FeaturedApps() {
  const [activeApp, setActiveApp] = useState<string | null>(null);

  useEffect(() => {
    if (!activeApp) {
      document.body.style.removeProperty("overflow");
      return;
    }

    document.body.style.overflow = "hidden";
    const handleKeydown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActiveApp(null);
      }
    };
    window.addEventListener("keydown", handleKeydown);

    return () => {
      document.body.style.removeProperty("overflow");
      window.removeEventListener("keydown", handleKeydown);
    };
  }, [activeApp]);

  const openCaseStudy = (id: string) => setActiveApp(id);
  const closeCaseStudy = () => setActiveApp(null);
  const activeCaseStudy = apps.find((app) => app.id === activeApp);

  return (
    <section id="apps" className="py-32 px-6 lg:px-8 relative">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 md:mb-20"
        >
          <h2 className="font-display text-4xl md:text-6xl text-white mb-6 tracking-tight">
            {pageContentData.sections.featuredApps.heading}
          </h2>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            {pageContentData.sections.featuredApps.subheading}
          </p>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 xl:grid-cols-2 gap-8"
        >
          {apps.map((app) => (
            <motion.div
              key={app.id}
              variants={item}
              whileHover={{ translateY: -6, transition: { duration: 0.2 } }}
              className="glass-strong rounded-[34px] p-6 sm:p-8 md:p-10 transition-all duration-200 group border border-white/10 gradient-border"
            >
              <div className="space-y-8">
                {/* Image Section: Logo + Screenshot */}
                <div className="flex items-start gap-6">
                  {/* Logo - Always visible */}
                  <div className="relative flex-shrink-0">
                    <div className="absolute inset-0 rounded-2xl bg-accent/10 blur-lg opacity-60" />
                    <div className="relative w-20 h-20 rounded-2xl border border-white/10 overflow-hidden">
                      <Image
                        src={app.logo}
                        alt={`${app.name} logo`}
                        width={80}
                        height={80}
                        className="object-cover w-full h-full"
                        priority={app.id === "rewire"}
                      />
                    </div>
                  </div>

                  {/* Screenshot - Desktop only */}
                  <div className="hidden md:block relative flex-1 rounded-2xl border border-white/10 overflow-hidden">
                    <Image
                      src={app.screenshot}
                      alt={`${app.name} screenshot`}
                      width={2000}
                      height={1500}
                      className="object-cover w-full h-auto"
                    />
                  </div>
                </div>

                {/* Text Content Section - Below images */}
                <div className="space-y-6">
                  <div>
                    <p className="text-xs uppercase tracking-[0.3em] text-accent">
                      {app.categories.join(" • ")} • {app.platform} • {app.focus}
                    </p>
                    <h3 className="text-2xl md:text-3xl font-display text-white mt-2">{app.name}</h3>
                    <p className="mt-3 inline-flex rounded-full border border-white/15 px-3 py-1 text-xs text-text-secondary">
                      {app.status}
                    </p>
                    <p className="text-sm text-text-tertiary uppercase tracking-[0.2em] mt-3">
                      {app.tagline}
                    </p>
                    <p className="text-text-secondary text-base leading-relaxed mt-4">
                      {app.summary}
                    </p>
                  </div>

                  <ul className="space-y-3 border-t border-white/10 pt-5">
                    {app.highlights.map((feature: string, idx: number) => (
                      <li key={idx} className="flex items-start gap-3 text-sm text-text-secondary">
                        <span className="h-5 w-5 rounded-full bg-white/10 flex items-center justify-center mt-0.5">
                          <svg
                            className="w-3 h-3 text-accent"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                        </span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2 pt-2">
                    {app.tech.map((tech: string) => (
                      <span
                        key={tech}
                        className="px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-text-tertiary border border-white/10 rounded-full"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <button
                    onClick={() => openCaseStudy(app.id)}
                    className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] text-accent hover:text-white transition"
                    aria-label={`Open case study for ${app.name}`}
                  >
                    See case study
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 12h14m0 0l-5 5m5-5l-5-5" />
                    </svg>
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {activeCaseStudy && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[60] flex items-center justify-center px-4 py-10 bg-black/70 backdrop-blur"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.2 }}
            role="dialog"
            aria-modal="true"
            aria-labelledby={`${activeCaseStudy.id}-title`}
            className="relative max-w-4xl w-full glass-strong rounded-[34px] border border-white/10 overflow-hidden max-h-[90vh] overflow-y-auto"
          >
            <button
              onClick={closeCaseStudy}
              className="absolute top-6 right-6 text-text-tertiary hover:text-white transition"
              aria-label="Close case study"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            <div className="p-6 sm:p-10 space-y-10">
              <header>
                <p className="text-xs uppercase tracking-[0.3em] text-accent">
                  {activeCaseStudy.categories.join(" • ")}
                </p>
                <h3 id={`${activeCaseStudy.id}-title`} className="mt-3 text-3xl font-display text-white">
                  {activeCaseStudy.name}
                </h3>
                <p className="mt-3 text-sm text-accent">{activeCaseStudy.status}</p>
                <p className="mt-3 text-text-secondary leading-relaxed">
                  {activeCaseStudy.summary}
                </p>
              </header>

              {/* Screenshot Image */}
              <div className="rounded-2xl border border-white/10 overflow-hidden">
                <Image
                  src={activeCaseStudy.screenshot}
                  alt={`${activeCaseStudy.name} screenshot`}
                  width={2000}
                  height={1500}
                  className="object-cover w-full h-auto"
                />
              </div>

              <div className="grid md:grid-cols-3 gap-4">
                {activeCaseStudy.metrics.map((metric: { label: string; value: string }) => (
                  <div key={metric.label} className="glass rounded-3xl p-5 border border-white/10">
                    <p className="text-xs uppercase tracking-[0.25em] text-text-tertiary">{metric.label}</p>
                    <p className="text-2xl font-display text-white mt-2">{metric.value}</p>
                  </div>
                ))}
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h4 className="text-xs uppercase tracking-[0.3em] text-text-tertiary mb-3">Problem</h4>
                  <p className="text-text-secondary leading-relaxed">{activeCaseStudy.problem}</p>
                </div>
                <div>
                  <h4 className="text-xs uppercase tracking-[0.3em] text-text-tertiary mb-3">Approach</h4>
                  <p className="text-text-secondary leading-relaxed">{activeCaseStudy.approach}</p>
                </div>
              </div>

              <div>
                <h4 className="text-xs uppercase tracking-[0.3em] text-text-tertiary mb-3">Result</h4>
                <p className="text-text-secondary leading-relaxed">{activeCaseStudy.result}</p>
              </div>

              <div>
                <h4 className="text-xs uppercase tracking-[0.3em] text-text-tertiary mb-4">Highlights</h4>
                <ul className="space-y-3">
                  {activeCaseStudy.highlights.map((highlight: string, idx: number) => (
                    <li key={idx} className="flex items-start gap-3 text-sm text-text-secondary">
                      <span className="h-5 w-5 rounded-full bg-white/10 flex items-center justify-center mt-0.5">
                        <svg className="w-3 h-3 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </span>
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap gap-3">
                {activeCaseStudy.tech.map((tech: string) => (
                  <span
                    key={tech}
                    className="px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-[0.25em] border border-white/15 text-text-tertiary"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </section>
  );
}
