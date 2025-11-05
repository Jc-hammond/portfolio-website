"use client";

import { motion } from "framer-motion";
import techStackData from "@/content/tech-stack.json";

export default function TechStack() {
  return (
    <section className="py-32 px-6 lg:px-8 relative">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-xs uppercase tracking-[0.35em] text-text-tertiary">{techStackData.sectionLabel}</p>
          <h2 className="mt-4 font-display text-4xl md:text-5xl text-white">
            {techStackData.sectionHeading}
          </h2>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto mt-4">
            {techStackData.sectionSubheading}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {techStackData.categories.map((category, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`${
                category.badge
                  ? "glass-strong border-2 border-white/25 shadow-[0_0_45px_rgba(255,107,107,0.24)]"
                  : "glass border border-white/10"
              } rounded-[28px] p-6 hover:border-white/25 transition-all duration-150 relative`}
            >
              {category.badge && (
                <div className="absolute -top-3 -right-3 w-8 h-8 bg-white text-black rounded-full flex items-center justify-center border border-white text-xs font-semibold uppercase tracking-[0.2em]">
                  {category.badge}
                </div>
              )}

              <div className="flex items-center gap-3 mb-4">
                <span className="text-3xl">{category.icon}</span>
                <h3 className="text-xl font-display text-white">{category.title}</h3>
              </div>

              <p className="text-sm text-text-secondary leading-relaxed mb-5">{category.description}</p>

              <div className="flex flex-wrap gap-2">
                {category.technologies.map((tech, techIndex) => (
                  <span
                    key={techIndex}
                    className="px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] bg-white/5 hover:bg-white/10 text-text-secondary rounded-full border border-white/10 transition-colors duration-150"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
