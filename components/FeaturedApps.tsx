"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const apps = [
  {
    id: "rewire",
    name: "Rewire",
    tagline: "TSM Companion for Progress Tracking",
    description:
      "A productivity app empowering the TSM community with sleek drink and medication tracking. Features dynamic progress visualization, quick-action logging, and seamless iCloud synchronization.",
    gradient: "from-purple-600 via-violet-600 to-purple-800",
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
      "A comprehensive fitness ecosystem combining robust workout tracking with social features and competitive elements. Designed for dedicated lifters seeking community and progress.",
    gradient: "from-pink-500 via-rose-500 to-red-600",
    tech: ["Swift", "SwiftUI", "Swift Charts", "Superwall"],
    features: [
      "Real-time gym check-ins and user discovery",
      "Advanced workout logging with drop sets & supersets",
      "Performance analytics and leaderboards",
      "Extensive exercise library",
    ],
  },
  {
    id: "muunifi",
    name: "Muunifi",
    tagline: "Investment Knowledge Platform",
    description:
      "A knowledge-sharing platform democratizing investment insights. Empowers users to share strategies, discover market trends, and earn rewards for contributing expertise.",
    gradient: "from-cyan-500 via-blue-500 to-blue-700",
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
      "A professional app educating doctors about premium skincare products. Features in-depth educational content, product videos, and streamlined e-commerce for medical professionals.",
    gradient: "from-emerald-500 via-green-500 to-teal-600",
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
      staggerChildren: 0.2,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
};

export default function FeaturedApps() {
  return (
    <section id="apps" className="py-24 px-6 lg:px-8 relative">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-text-primary mb-4">
            Featured Applications
          </h2>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            Production apps serving real users across fitness, finance, health, and productivity
          </p>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-8"
        >
          {apps.map((app) => (
            <motion.div
              key={app.id}
              variants={item}
              whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}
              className="glass-strong rounded-2xl p-8 hover:shadow-2xl hover:shadow-accent-purple/20 transition-all duration-300 group"
            >
              {/* App Icon */}
              <div
                className={`w-24 h-24 rounded-3xl bg-gradient-to-br ${app.gradient} mb-6 shadow-xl flex items-center justify-center relative overflow-hidden`}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-white/20"></div>
                <span className="text-4xl font-bold text-white z-10">
                  {app.name.charAt(0)}
                </span>
              </div>

              {/* Content */}
              <h3 className="text-2xl font-bold text-text-primary mb-2">{app.name}</h3>
              <p className="text-accent-purple font-medium mb-4">{app.tagline}</p>
              <p className="text-text-secondary text-sm leading-relaxed mb-6">
                {app.description}
              </p>

              {/* Tech Stack */}
              <div className="flex flex-wrap gap-2 mb-6">
                {app.tech.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 text-xs font-medium rounded-full bg-white/5 text-text-tertiary border border-white/10"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Features */}
              <ul className="space-y-2 mb-6 border-t border-white/10 pt-6">
                {app.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-sm text-text-secondary">
                    <svg
                      className="w-5 h-5 text-accent-green flex-shrink-0 mt-0.5"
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

              {/* CTA - Hidden for now since we don't have case study pages yet */}
              {/*
              <Link
                href={`/case-studies/${app.id}`}
                className="inline-flex items-center gap-2 text-accent-purple hover:text-accent-blue transition-colors group-hover:gap-3 duration-300"
              >
                <span className="font-medium">View Case Study</span>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
              */}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
