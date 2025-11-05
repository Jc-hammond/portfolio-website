"use client";

import { motion } from "framer-motion";
import statsData from "@/content/stats.json";
import appsData from "@/content/apps.json";

// Calculate smart defaults
const stats = statsData.statsBand.map((stat) => ({
  label: stat.label,
  value: stat.value || String(appsData.apps.length), // Auto-calculate from apps count if null
}));

export default function StatsBand() {
  return (
    <section className="py-20 px-6 lg:px-8">
      <div className="max-w-6xl mx-auto glass-strong border border-white/10 rounded-[34px] px-8 py-10 md:px-12 md:py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8"
        >
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col gap-2">
              <span className="text-xs uppercase tracking-[0.25em] text-text-tertiary">{stat.label}</span>
              <span className="text-3xl font-display text-white">{stat.value}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
