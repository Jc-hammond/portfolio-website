"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import pageContentData from "@/content/page-content.json";
import settingsData from "@/content/settings.json";

const principles = pageContentData.about.operatingPrinciples.items;

export default function About() {
  return (
    <section id="about" className="py-32 px-6 lg:px-8 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-bg-secondary/50 to-transparent" />

      <div className="max-w-5xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-xs uppercase tracking-[0.35em] text-text-tertiary">{pageContentData.about.sectionLabel}</p>
          <h2 className="mt-4 font-display text-4xl md:text-5xl text-white">
            {pageContentData.about.sectionHeading}
          </h2>
        </motion.div>

        <div className="grid gap-10 lg:grid-cols-[320px_minmax(0,1fr)]">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="relative"
          >
            <div className="absolute -inset-5 bg-accent/10 blur-2xl" />
            <div className="relative rounded-[32px] overflow-hidden border border-white/10 h-full min-h-[360px] flex items-center justify-center">
              <div className="absolute inset-0 gradient-sheen opacity-70" />
              <div className="relative text-center p-10">
                {settingsData.brand.profileImage ? (
                  <div className="relative w-40 h-40 mx-auto rounded-full overflow-hidden border border-white/20">
                    <Image
                      src={settingsData.brand.profileImage}
                      alt={settingsData.brand.name}
                      width={160}
                      height={160}
                      className="object-cover w-full h-full"
                      priority
                    />
                  </div>
                ) : (
                  <span className="inline-flex items-center justify-center w-40 h-40 rounded-full bg-white/10 border border-white/20 text-4xl font-display text-white">
                    {settingsData.brand.initials}
                  </span>
                )}
                <p className="mt-6 text-sm uppercase tracking-[0.35em] text-text-tertiary">{settingsData.brand.name}</p>
                <p className="mt-2 text-lg font-display text-white">{pageContentData.about.profile.title}</p>
                <p className="mt-4 text-sm text-text-secondary">
                  {pageContentData.about.profile.location}
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="glass-strong rounded-[34px] p-8 md:p-10 border border-white/10 space-y-8"
          >
            <div className="space-y-4">
              <p className="text-lg text-text-secondary leading-relaxed">
                {pageContentData.about.bio.paragraph1}
              </p>
              <p className="text-lg text-text-secondary leading-relaxed">
                {pageContentData.about.bio.paragraph2}
              </p>
            </div>

            <div>
              <h3 className="text-sm uppercase tracking-[0.3em] text-text-tertiary">{pageContentData.about.operatingPrinciples.label}</h3>
              <ul className="mt-5 space-y-3">
                {principles.map((principle) => (
                  <li key={principle} className="flex gap-3 text-sm text-text-secondary">
                    <span className="mt-1 h-1.5 w-1.5 rounded-full bg-warm-accent" />
                    <span>{principle}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-sm uppercase tracking-[0.3em] text-text-tertiary">{pageContentData.about.education.label}</h3>
              <div className="mt-5 space-y-4">
                {pageContentData.about.education.items.map((item, index) => (
                  <div key={index} className="flex gap-3">
                    <span className="mt-1 h-1.5 w-1.5 rounded-full bg-warm-accent" />
                    <div className="text-sm">
                      <p className="text-white font-medium">{item.school}</p>
                      <p className="text-text-secondary">{item.degree} • {item.year}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {pageContentData.about.cards.map((card, index) => (
                <div key={index} className="border border-white/10 rounded-[24px] p-6 glass">
                  <h3 className="text-sm uppercase tracking-[0.3em] text-text-tertiary">{card.title}</h3>
                  <p className="mt-3 text-text-secondary leading-relaxed">{card.description}</p>
                  {card.tags && card.tags.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-2">
                      {card.tags.map((tag, tagIndex) => (
                        <span key={tagIndex} className="px-3 py-1.5 rounded-full border border-white/10 text-xs uppercase tracking-[0.25em] text-text-tertiary">
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
