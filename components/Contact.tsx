"use client";

import { motion } from "framer-motion";
import pageContentData from "@/content/page-content.json";
import settingsData from "@/content/settings.json";

// Icon mapping based on contact link name
const getIcon = (name: string) => {
  switch (name.toLowerCase()) {
    case "email":
      return (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
          />
        </svg>
      );
    case "linkedin":
      return (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
        </svg>
      );
    case "app launch club":
      return (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
          />
        </svg>
      );
    default:
      return null;
  }
};

export default function Contact() {
  const availability = pageContentData.contact.availabilityStatus;

  // Get href based on contact link name
  const getHref = (name: string) => {
    switch (name.toLowerCase()) {
      case "email":
        return `mailto:${settingsData.email}`;
      case "linkedin":
        return settingsData.social.linkedinUrl;
      case "app launch club":
        return settingsData.social.communityUrl;
      default:
        return "#";
    }
  };

  return (
    <section id="contact" className="py-32 px-6 lg:px-8 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/3 w-[520px] h-[520px] bg-accent/20 rounded-full blur-[140px]" />

      <div className="max-w-5xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <p className="text-xs uppercase tracking-[0.35em] text-text-tertiary">{pageContentData.contact.sectionLabel}</p>
          <h2 className="mt-4 font-display text-4xl md:text-5xl text-white">
            {pageContentData.contact.sectionHeading}
          </h2>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto mt-4">
            {pageContentData.contact.sectionSubheading}
          </p>
        </motion.div>

        <div className="flex flex-wrap items-center justify-center gap-4 text-center glass-strong border border-white/10 rounded-[28px] sm:rounded-full px-6 py-4 mb-12">
          <div className="flex items-center gap-3 text-sm text-text-secondary">
            <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-accent" />
            {availability.status}
          </div>
          <div className="hidden sm:block h-4 w-px bg-white/10" />
          <div className="text-sm text-text-tertiary">{availability.description}</div>
          <div className="hidden sm:block h-4 w-px bg-white/10" />
          <div className="text-sm text-text-tertiary">{availability.responseTime}</div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {pageContentData.contact.contactLinks.map((link, index) => {
            const href = getHref(link.name);
            return (
            <motion.a
              key={index}
              href={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.02 }}
              className="glass-strong rounded-[28px] p-6 hover:border-white/20 transition-all duration-150 group border border-white/10"
            >
              <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-150 border border-white">
                <div className="text-black">{getIcon(link.name)}</div>
              </div>

              <h3 className="text-xl font-display text-white mb-2">
                {link.name}
              </h3>

              <p className="text-sm text-text-secondary mb-3">{link.description}</p>

              <div className="flex items-center gap-2 text-white group-hover:translate-x-1 transition">
                <span className={`min-w-0 break-words text-sm font-semibold ${link.name === "Email" ? "" : "uppercase tracking-[0.2em]"}`}>{link.label}</span>
                <svg
                  className="w-4 h-4 shrink-0"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                  />
                </svg>
              </div>
            </motion.a>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center glass rounded-[28px] p-10 border border-white/10"
        >
          <p className="text-xs uppercase tracking-[0.35em] text-text-tertiary">{pageContentData.contact.bottomCard.heading}</p>
          <p className="text-lg text-text-secondary mt-4">
            {pageContentData.contact.bottomCard.description}
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-4">
            <a
              href={`mailto:${settingsData.email}`}
              className="px-6 py-3 rounded-full text-xs font-semibold uppercase tracking-[0.25em] bg-gradient-to-r from-accent to-accent-secondary text-black hover:opacity-90 transition"
            >
              {settingsData.cta.email}
            </a>
            <a
              href={settingsData.social.calUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 rounded-full text-xs font-semibold uppercase tracking-[0.25em] border border-white/15 text-text-secondary hover:border-white/40 transition"
            >
              {settingsData.cta.secondary}
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
