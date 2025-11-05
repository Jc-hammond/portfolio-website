"use client";

import { motion } from "framer-motion";

const processSteps = [
  {
    title: "Ideation",
    description: "Define user problems and architect the solution",
    tools: ["Figma • ChatGPT • Notion"],
    icon: "💡",
  },
  {
    title: "Design",
    description: "Create high-fidelity designs and prototypes",
    tools: ["Figma • SF Symbols"],
    icon: "🎨",
  },
  {
    title: "AI-Enhanced Development",
    description: "Build features faster while maintaining quality",
    tools: ["Cursor • Claude • Copilot"],
    icon: "⚡",
    highlight: true,
  },
  {
    title: "Testing",
    description: "Comprehensive testing and optimization",
    tools: ["XCTest • TestFlight"],
    icon: "🔍",
  },
  {
    title: "Launch",
    description: "Deployment and continuous improvement",
    tools: ["App Store • RevenueCat"],
    icon: "🚀",
  },
];

export default function Process() {
  return (
    <section id="process" className="py-32 px-6 lg:px-8 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-bg-primary via-bg-secondary to-bg-primary"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-6xl font-black text-text-primary mb-4 tracking-tight">
            How I Build
          </h2>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto font-light">
            A streamlined development process leveraging AI to ship faster without compromising quality
          </p>
        </motion.div>

        {/* Process flow */}
        <div className="relative">
          {/* Connecting line */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent transform -translate-y-1/2"></div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            {processSteps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative"
              >
                <div
                  className={`${
                    step.highlight
                      ? "glass-strong border-2 border-white/20 subtle-glow"
                      : "glass border border-white/5"
                  } rounded-2xl p-6 h-full hover:border-white/20 transition-all duration-150 relative z-10`}
                >
                  {/* Icon */}
                  <div className="text-4xl mb-4 flex items-center justify-center">
                    {step.icon}
                  </div>

                  {/* Title */}
                  <h3 className="text-base font-bold text-text-primary mb-2 text-center">
                    {step.title}
                  </h3>

                  {/* Description */}
                  <p className="text-xs text-text-secondary mb-4 text-center leading-relaxed font-light">
                    {step.description}
                  </p>

                  {/* Tools */}
                  <div className="text-xs text-text-muted bg-white/5 rounded-lg px-3 py-2 text-center border border-white/5">
                    {step.tools[0]}
                  </div>

                  {/* Highlight badge */}
                  {step.highlight && (
                    <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 px-3 py-1 bg-white text-black rounded-full text-xs font-bold whitespace-nowrap border border-white">
                      AI-Powered
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* AI Workflow Callout */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-20 glass-strong rounded-3xl p-8 md:p-12 border border-white/10"
        >
          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="flex-shrink-0">
              <div className="w-20 h-20 bg-white rounded-2xl flex items-center justify-center border border-white">
                <svg
                  className="w-10 h-10 text-black"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 10V3L4 14h7v7l9-11h-7z"
                  />
                </svg>
              </div>
            </div>
            <div className="flex-1 text-center md:text-left">
              <h3 className="text-2xl font-bold text-text-primary mb-3">
                AI-Enhanced Development Workflow
              </h3>
              <p className="text-text-secondary leading-relaxed mb-4 font-light">
                I leverage <span className="text-white font-medium">Cursor</span>,{" "}
                <span className="text-white font-medium">Claude</span>, and{" "}
                <span className="text-white font-medium">GitHub Copilot</span> to
                accelerate development while maintaining code quality. AI handles boilerplate and
                routine tasks, allowing me to focus on architecture, user experience, and solving
                complex problems.
              </p>
              <div className="flex flex-wrap gap-3 justify-center md:justify-start">
                <span className="px-4 py-2 bg-white/10 rounded-full text-sm text-text-secondary border border-white/5">
                  Faster iteration cycles
                </span>
                <span className="px-4 py-2 bg-white/10 rounded-full text-sm text-text-secondary border border-white/5">
                  Higher code quality
                </span>
                <span className="px-4 py-2 bg-white/10 rounded-full text-sm text-text-secondary border border-white/5">
                  More time for UX
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
