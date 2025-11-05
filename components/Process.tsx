"use client";

import { motion } from "framer-motion";
import processData from "@/content/process.json";

export default function Process() {
  return (
    <section id="process" className="py-32 px-6 lg:px-8 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-bg-secondary/60 to-transparent" />

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-xs uppercase tracking-[0.35em] text-text-tertiary">{processData.sectionLabel}</p>
          <h2 className="mt-4 font-display text-4xl md:text-5xl text-white">
            {processData.sectionHeading}
          </h2>
        </motion.div>

        <div className="relative">
          <div className="hidden xl:block absolute top-1/2 left-0 right-0 h-[2px] timeline-line" />
          <div className="flex flex-col gap-6 xl:grid xl:grid-cols-5">
            {processData.steps.map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="relative"
              >
                <div
                  className={`rounded-[28px] p-6 h-full border transition ${
                    step.highlight
                      ? "glass-strong border-white/20 shadow-[0_0_45px_rgba(255,107,107,0.24)]"
                      : "glass border-white/10 hover:border-white/20"
                  }`}
                >
                  <div className="inline-flex items-center justify-center px-4 py-2 rounded-full border border-white/10 text-xs uppercase tracking-[0.25em] text-text-tertiary">
                    {step.number}
                  </div>
                  <h3 className="mt-5 text-xl font-display text-white">{step.title}</h3>
                  <p className="mt-3 text-sm text-text-secondary leading-relaxed line-clamp-3">{step.description}</p>

                  <div className="mt-5 flex flex-col gap-3">
                    <div className="px-3 py-2 rounded-full bg-white/5 border border-white/10 text-[10px] text-text-secondary uppercase tracking-[0.2em]">
                      {step.deliverable}
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <span className="px-2 py-1 text-[10px] text-text-tertiary uppercase tracking-[0.2em]">Tools:</span>
                      {step.tools.map((tool, toolIndex) => (
                        <span
                          key={toolIndex}
                          className="px-3 py-1.5 rounded-full border border-white/10 text-[10px] text-text-tertiary uppercase tracking-[0.15em]"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>

                  {step.highlight && (
                    <div className="mt-6 px-4 py-3 rounded-[18px] bg-white/10 border border-white/20 text-xs uppercase tracking-[0.25em] text-white inline-flex items-center gap-2">
                      <span className="h-2 w-2 rounded-full bg-warm-accent animate-pulse" />
                      AI-Accelerated Core
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-20 glass-strong rounded-[34px] p-6 md:p-10 xl:p-12 border border-white/15 grid grid-cols-1 gap-8 xl:gap-12 lg:grid-cols-[1fr_1.2fr]"
        >
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/15 text-xs uppercase tracking-[0.25em] text-text-tertiary">
              <span className="h-2 w-2 rounded-full bg-accent" />
              {processData.aiWorkflow.badge}
            </div>
            <h3 className="text-xl md:text-2xl font-display text-white">{processData.aiWorkflow.heading}</h3>
            <p className="text-sm md:text-base text-text-secondary leading-relaxed">
              {processData.aiWorkflow.description}
            </p>
            <div className="flex flex-wrap gap-2.5 sm:gap-3">
              {processData.aiWorkflow.tags.map((tag) => (
                <span key={tag} className="px-4 py-2 rounded-full border border-white/10 text-xs uppercase tracking-[0.25em] text-text-secondary">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="glass rounded-[28px] border border-white/10 p-5 sm:p-6">
            <div className="text-xs uppercase tracking-[0.35em] text-text-tertiary mb-4">{processData.aiWorkflow.promptLabel}</div>
            <pre className="bg-black/50 border border-white/10 rounded-2xl p-4 sm:p-6 text-xs sm:text-sm font-mono text-text-secondary whitespace-pre-wrap leading-relaxed">
{processData.aiWorkflow.promptExample}
            </pre>
            <div className="mt-6 border-t border-white/10 pt-4">
              <p className="text-xs uppercase tracking-[0.3em] text-text-tertiary">{processData.aiWorkflow.guardrailsLabel}</p>
              <p className="mt-3 text-sm text-text-secondary leading-relaxed">
                {processData.aiWorkflow.guardrailsText}
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
