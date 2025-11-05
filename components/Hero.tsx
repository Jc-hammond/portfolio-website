"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import pageContentData from "@/content/page-content.json";
import statsData from "@/content/stats.json";
import settingsData from "@/content/settings.json";
import appsData from "@/content/apps.json";

// Calculate smart defaults for stats
const stats = statsData.hero.map((stat) => ({
  label: stat.label,
  value: stat.value || String(appsData.apps.length), // Auto-calculate from apps count if null
}));

const trustLogos = pageContentData.hero.trustLogos;

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-hero-gradient">
      <div className="hero-noise" />
      <div className="ambient-blur top-[5%] left-[20%] w-[400px] h-[400px] bg-accent/40" />
      <div className="ambient-blur bottom-[-10%] right-[10%] w-[520px] h-[520px] bg-accent-secondary/35" />

      <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-black via-transparent to-transparent pointer-events-none" />
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black via-transparent to-transparent pointer-events-none" />

      <div className="relative z-10 w-full">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 py-28 lg:py-36">
          <div className="relative">
            <div className="text-center">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.1 }}
                className="inline-flex items-center justify-center gap-3 px-4 py-2 rounded-full border border-white/10 bg-white/5 text-xs uppercase tracking-[0.3em] text-text-tertiary mb-8"
              >
                <span className="h-2 w-2 rounded-full bg-warm-accent animate-pulse" />
                {pageContentData.hero.badge}
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="font-display text-4xl md:text-6xl xl:text-[4.5rem] leading-tight xl:leading-[1.05] tracking-tight text-white"
              >
                {pageContentData.hero.heading}
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="mt-6 text-lg md:text-xl text-text-secondary max-w-3xl mx-auto leading-relaxed"
              >
                {pageContentData.hero.subheading}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="mt-10 flex flex-col sm:flex-row gap-4 justify-center"
              >
                <Link
                  href="#apps"
                  className="inline-flex items-center justify-center px-8 py-4 rounded-full text-sm font-semibold uppercase tracking-[0.2em] text-black bg-gradient-to-r from-accent to-accent-secondary hover:opacity-90 transition"
                >
                  {settingsData.cta.primary}
                </Link>
                <Link
                  href="#contact"
                  className="inline-flex items-center justify-center px-8 py-4 rounded-full text-sm font-semibold uppercase tracking-[0.2em] border border-white/15 text-text-secondary hover:border-white/40 transition"
                >
                  {settingsData.cta.secondary}
                </Link>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.5 }}
                className="mt-12 grid gap-6 sm:grid-cols-3 glass-strong rounded-3xl p-6 border border-white/10 max-w-2xl mx-auto"
              >
                {stats.map((stat) => (
                  <div key={stat.label} className="text-center">
                    <p className="text-text-tertiary text-xs uppercase tracking-[0.25em] mb-1">{stat.label}</p>
                    <p className="text-white text-2xl font-display font-semibold">{stat.value}</p>
                  </div>
                ))}
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="mt-10 flex flex-wrap items-center justify-center gap-4 text-xs uppercase tracking-[0.3em] text-text-tertiary"
              >
                <span className="text-text-muted">{pageContentData.hero.trustLabel}</span>
                {trustLogos.map((logo) => (
                  <span key={logo} className="px-4 py-2 border border-white/10 rounded-full bg-white/5">
                    {logo}
                  </span>
                ))}
              </motion.div>
            </div>

            {/* Floating "IN FLIGHT" Card */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.7 }}
              className="hidden md:block absolute left-1/2 -translate-x-1/2 top-[50%] -translate-y-1/2 px-6 py-4 rounded-2xl glass-strong border border-white/10 shadow-2xl shadow-black/40 pointer-events-none"
            >
              <p className="text-xs uppercase tracking-[0.3em] text-text-tertiary mb-2">
                {pageContentData.hero.floatingCard.badge}
              </p>
              <p className="text-white font-display text-lg">{pageContentData.hero.floatingCard.title}</p>
              <p className="text-text-secondary text-sm mt-1 whitespace-nowrap">{pageContentData.hero.floatingCard.description}</p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
