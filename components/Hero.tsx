"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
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

// Tech logos for floating cards
const techLogos = pageContentData.hero.techLogos || [];

// Position mapping for tech logos - Orbital layout around center "IN FLIGHT" card
// Center card is at: left-1/2, top-[42%]
// Creating 8 positions in a circle pattern with ~200px radius clearance
const positionStyles: Record<string, string> = {
  // Top arc (above center card)
  "orbit-top-left": "absolute left-[20%] top-[8%]",
  "orbit-top": "absolute left-1/2 -translate-x-1/2 top-[4%]",
  "orbit-top-right": "absolute right-[20%] top-[8%]",

  // Middle sides (left/right of center card)
  "orbit-left": "absolute left-[8%] top-[38%]",
  "orbit-right": "absolute right-[8%] top-[38%]",

  // Bottom arc (below center card)
  "orbit-bottom-left": "absolute left-[20%] bottom-[8%]",
  "orbit-bottom": "absolute left-1/2 -translate-x-1/2 bottom-[4%]",
  "orbit-bottom-right": "absolute right-[20%] bottom-[8%]",

  // Secondary positions for more logos
  "orbit-upper-left": "absolute left-[12%] top-[20%]",
  "orbit-upper-right": "absolute right-[12%] top-[20%]",
  "orbit-lower-left": "absolute left-[12%] bottom-[20%]",
  "orbit-lower-right": "absolute right-[12%] bottom-[20%]",
};

// Size mapping for tech logos with padding
const sizeClasses: Record<string, { container: string; logo: string; padding: string }> = {
  xs: { container: "glass rounded-xl border border-white/10", logo: "w-8 h-8", padding: "p-2" },
  small: { container: "glass rounded-2xl border border-white/10", logo: "w-12 h-12", padding: "p-3" },
  medium: { container: "glass rounded-2xl border border-white/10", logo: "w-16 h-16", padding: "p-4" },
  large: { container: "glass rounded-3xl border border-white/10", logo: "w-24 h-24", padding: "p-5" },
  xl: { container: "glass rounded-3xl border border-white/10", logo: "w-28 h-28", padding: "p-6" },
};

// Opacity layers for depth
const opacityLayers: Record<string, number> = {
  background: 0.35,
  midground: 0.55,
  foreground: 0.75,
};

// Animation variants for atmospheric floating - Slower and more organic
const getAnimationProps = (layer: string, index: number) => {
  // Stagger delays for wave-like motion
  const delays = [0.2, 0.6, 1.0, 1.4, 1.8, 2.2, 2.6, 3.0];
  const durations = [6.5, 7, 5.5, 6, 7.5, 6.5, 5.8, 6.8];
  const movements = [-20, -16, -18, -22, -15, -19, -17, -21];

  // Opacity based on layer
  const targetOpacity = opacityLayers[layer as keyof typeof opacityLayers] || opacityLayers.midground;

  return {
    initial: { opacity: 0, y: 30, scale: 0.9 },
    animate: {
      opacity: targetOpacity,
      y: [0, movements[index % movements.length], 0],
      scale: 1,
    },
    transition: {
      opacity: { duration: 1.2, delay: delays[index % delays.length] },
      y: {
        duration: durations[index % durations.length],
        repeat: Infinity,
        ease: "easeInOut",
        delay: delays[index % delays.length],
      },
      scale: { duration: 0.8, delay: delays[index % delays.length] },
    },
  };
};

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-hero-gradient">
      <div className="hero-noise" />
      <div className="ambient-blur top-[5%] left-[20%] w-[400px] h-[400px] bg-accent/40" />
      <div className="ambient-blur bottom-[-10%] right-[10%] w-[520px] h-[520px] bg-accent-secondary/35" />

      <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-black via-transparent to-transparent pointer-events-none" />
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black via-transparent to-transparent pointer-events-none" />

      <div className="relative z-10 w-full">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-28 lg:py-36">
          <div className="grid gap-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,420px)] items-center">
            <div className="relative">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.1 }}
                className="inline-flex items-center gap-3 px-4 py-2 rounded-full border border-white/10 bg-white/5 text-xs uppercase tracking-[0.3em] text-text-tertiary mb-8"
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
                className="mt-6 text-lg md:text-xl text-text-secondary max-w-2xl leading-relaxed"
              >
                {pageContentData.hero.subheading}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="mt-10 flex flex-col sm:flex-row gap-4"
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
                className="mt-12 grid gap-6 sm:grid-cols-3 glass-strong rounded-3xl p-6 border border-white/10"
              >
                {stats.map((stat) => (
                  <div key={stat.label} className="text-center sm:text-left">
                    <p className="text-text-tertiary text-xs uppercase tracking-[0.25em] mb-1">{stat.label}</p>
                    <p className="text-white text-2xl font-display font-semibold">{stat.value}</p>
                  </div>
                ))}
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="mt-10 flex flex-wrap items-center gap-4 text-xs uppercase tracking-[0.3em] text-text-tertiary"
              >
                <span className="text-text-muted">{pageContentData.hero.trustLabel}</span>
                {trustLogos.map((logo) => (
                  <span key={logo} className="px-4 py-2 border border-white/10 rounded-full bg-white/5">
                    {logo}
                  </span>
                ))}
              </motion.div>
            </div>

            <div className="relative hidden md:block">
              <div className="absolute -top-10 -left-16 w-64 h-64 rounded-full bg-accent/20 blur-3xl" />
              <div className="absolute -bottom-16 -right-20 w-72 h-72 rounded-full bg-accent-secondary/25 blur-3xl" />

              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="relative h-[520px]"
              >
                {/* Atmospheric Tech Logo Cards - Orbital layout around center */}
                {techLogos.map((tech: any, index: number) => {
                  const layer = tech.layer || "midground";
                  const animationProps = getAnimationProps(layer, index);
                  const positionClass = positionStyles[tech.position] || positionStyles["orbit-top-left"];
                  const size = sizeClasses[tech.size || "medium"];

                  return (
                    <motion.div
                      key={`${tech.name}-${index}`}
                      {...animationProps}
                      className={`${positionClass} ${size.container} ${size.padding}`}
                    >
                      <Image
                        src={tech.logo}
                        alt={`${tech.name} logo`}
                        width={200}
                        height={200}
                        className={`${size.logo} object-contain`}
                      />
                    </motion.div>
                  );
                })}

                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.7 }}
                  className="absolute left-1/2 -translate-x-1/2 top-[42%] px-6 py-4 rounded-2xl glass-strong border border-white/10 shadow-2xl shadow-black/40"
                >
                  <p className="text-xs uppercase tracking-[0.3em] text-text-tertiary mb-2">
                    {pageContentData.hero.floatingCard.badge}
                  </p>
                  <p className="text-white font-display text-lg">{pageContentData.hero.floatingCard.title}</p>
                  <p className="text-text-secondary text-sm mt-1">{pageContentData.hero.floatingCard.description}</p>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
