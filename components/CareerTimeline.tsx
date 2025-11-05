"use client";

import { motion } from "framer-motion";
import jobsData from "@/content/jobs.json";
import pageContentData from "@/content/page-content.json";

const parseYearFromLabel = (value: string) => {
  const match = value?.match(/\d{4}/);
  if (!match) return Number.MAX_SAFE_INTEGER;
  return Number.parseInt(match[0], 10);
};

const originalOrder = new Map(jobsData.jobs.map((job, index) => [job, index]));

const milestones = [...jobsData.jobs].sort((a, b) => {
  const yearDifference = parseYearFromLabel(a.year) - parseYearFromLabel(b.year);
  if (yearDifference !== 0) return yearDifference;
  return (originalOrder.get(a) ?? 0) - (originalOrder.get(b) ?? 0);
});

export default function CareerTimeline() {
  return (
    <section className="py-32 px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-xs uppercase tracking-[0.35em] text-text-tertiary">{pageContentData.sections.careerTimeline.label}</p>
          <h2 className="mt-4 font-display text-4xl text-white">
            {pageContentData.sections.careerTimeline.heading}
          </h2>
        </motion.div>

        <div className="relative">
          <div className="hidden lg:block absolute top-1/2 w-full h-[2px] timeline-line" />

          <div className="grid gap-10 lg:grid-cols-5">
            {milestones.map((milestone, index) => (
              <motion.div
                key={`${milestone.year}-${milestone.title}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative glass rounded-[28px] border border-white/10 px-6 py-8"
              >
                <div className="absolute -top-3 left-8 h-6 w-6 rounded-full bg-gradient-to-r from-accent to-accent-secondary shadow-lg shadow-black/40 border border-white/40" />
                <p className="text-xs uppercase tracking-[0.35em] text-text-tertiary">{milestone.year}</p>
                <h3 className="mt-4 text-xl font-display text-white">{milestone.title}</h3>
                <p className="text-sm uppercase tracking-[0.25em] text-text-tertiary mt-2">{milestone.org}</p>
                <p className="mt-4 text-text-secondary leading-relaxed text-sm">{milestone.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
