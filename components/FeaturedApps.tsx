"use client";

import { motion } from "framer-motion";

const apps = [
  {
    id: "rewire",
    name: "Rewire",
    tagline: "TSM Companion for Progress Tracking",
    description:
      "Productivity app empowering the TSM community with sleek drink and medication tracking, dynamic progress visualization, and seamless iCloud sync.",
    iconBg: "bg-zinc-900",
    tech: ["Swift", "SwiftUI", "Core Data", "CloudKit", "RevenueCat"],
    features: [
      "Dynamic progress tracking (weekly, monthly, yearly)",
      "Custom drink lists tailored to preferences",
      "RevenueCat payment integration",
    ],
  },
  {
    id: "rose",
    name: "ROSE",
    tagline: "Fitness Tracking & Social Platform",
    description:
      "Comprehensive fitness ecosystem combining robust workout tracking with social features and competitive elements for dedicated lifters.",
    iconBg: "bg-zinc-800",
    tech: ["Swift", "SwiftUI", "Swift Charts", "Superwall"],
    features: [
      "Real-time gym check-ins and user discovery",
      "Advanced workout logging with drop sets & supersets",
      "Performance analytics and leaderboards",
    ],
  },
  {
    id: "muunifi",
    name: "Muunifi",
    tagline: "Investment Knowledge Platform",
    description:
      "Knowledge-sharing platform democratizing investment insights. Empowers users to share strategies and earn rewards for contributing expertise.",
    iconBg: "bg-zinc-700",
    tech: ["TypeScript", "React Native", "Stripe"],
    features: [
      "Collaborative investment strategy sharing",
      "Personalized financial insights",
      "Digital currency rewards system",
    ],
  },
  {
    id: "lbh",
    name: "LBH Skincare",
    tagline: "Professional Skincare Companion",
    description:
      "Professional app educating doctors about premium skincare products with in-depth content, videos, and streamlined e-commerce.",
    iconBg: "bg-zinc-600",
    tech: ["TypeScript", "React Native", "Stripe"],
    features: [
      "Educational content hub with videos",
      "Seamless ordering & purchasing",
      "Personalized product recommendations",
    ],
  },
];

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
  return (
    <section id="apps" className="py-32 px-6 lg:px-8 relative">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-6xl font-black text-text-primary mb-4 tracking-tight">
            Featured Work
          </h2>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto font-light">
            Production apps serving real users across fitness, finance, health, and productivity
          </p>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-6"
        >
          {apps.map((app) => (
            <motion.div
              key={app.id}
              variants={item}
              whileHover={{ scale: 1.01, transition: { duration: 0.15 } }}
              className="glass-strong rounded-3xl p-8 hover:bg-white/[0.07] transition-all duration-150 group border border-white/5"
            >
              {/* App Icon */}
              <div
                className={`w-20 h-20 rounded-2xl ${app.iconBg} mb-6 flex items-center justify-center relative overflow-hidden border border-white/10`}
              >
                <span className="text-3xl font-black text-white z-10">
                  {app.name.charAt(0)}
                </span>
              </div>

              {/* Content */}
              <h3 className="text-2xl font-bold text-text-primary mb-1">{app.name}</h3>
              <p className="text-text-tertiary text-sm font-medium mb-4">{app.tagline}</p>
              <p className="text-text-secondary text-sm leading-relaxed mb-6 font-light">
                {app.description}
              </p>

              {/* Tech Stack */}
              <div className="flex flex-wrap gap-2 mb-6">
                {app.tech.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 text-xs font-medium rounded-full bg-white/5 text-text-muted border border-white/5"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Features */}
              <ul className="space-y-2 border-t border-white/5 pt-6">
                {app.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-sm text-text-secondary font-light">
                    <svg
                      className="w-4 h-4 text-white flex-shrink-0 mt-0.5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
