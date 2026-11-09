"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import testimonialsData from "@/content/testimonials.json";

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="py-32 px-6 lg:px-8 relative overflow-hidden">
      <div className="absolute inset-0 soft-gradient opacity-70 blur-2xl" />
      <div className="relative max-w-6xl mx-auto glass-strong border border-white/10 rounded-[34px] px-6 py-12 sm:px-8 md:px-16 md:py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="text-xs uppercase tracking-[0.35em] text-text-tertiary">{testimonialsData.sectionLabel}</p>
          <h2 className="mt-4 font-display text-4xl text-white">
            {testimonialsData.sectionHeading}
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-[2fr_1fr] gap-10">
          <motion.div
            key={activeIndex}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="min-w-0 glass border border-white/10 rounded-[28px] p-6 sm:p-8 md:p-10"
          >
            <p className="text-lg text-text-secondary leading-relaxed">
              {testimonialsData.testimonials[activeIndex].quote}
            </p>
            <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-4">
              <div className="h-12 w-12 shrink-0 rounded-full bg-accent/30 flex items-center justify-center font-display text-lg text-white">
                {testimonialsData.testimonials[activeIndex].avatar}
              </div>
              <div>
                <p className="text-white font-semibold">{testimonialsData.testimonials[activeIndex].name}</p>
                <p className="text-xs uppercase tracking-[0.25em] text-text-tertiary">
                  {testimonialsData.testimonials[activeIndex].title}
                </p>
              </div>
            </div>
          </motion.div>

          <div className="min-w-0 space-y-4">
            {testimonialsData.testimonials.map((testimonial, index) => {
              const isActive = index === activeIndex;
              return (
                <button
                  key={testimonial.name}
                  onClick={() => setActiveIndex(index)}
                  className={`w-full text-left px-6 py-5 rounded-[24px] border transition ${
                    isActive
                      ? "border-white/40 bg-white/10 text-white"
                      : "border-white/10 text-text-tertiary hover:border-white/30 hover:text-white/90"
                  }`}
                  aria-pressed={isActive}
                >
                  <span className="text-sm font-semibold uppercase tracking-[0.3em]">
                    {testimonial.company}
                  </span>
                  <p className="mt-2 text-sm text-text-secondary leading-relaxed">
                    {testimonial.title}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
