"use client";

import { motion } from "framer-motion";

const processSteps = [
  {
    title: "Ideation & Planning",
    description: "Define user problems, create wireframes, and architect the solution",
    tools: ["Figma", "ChatGPT for research", "Notion"],
    icon: "💡",
  },
  {
    title: "Design & Prototyping",
    description: "Create high-fidelity designs and interactive prototypes",
    tools: ["Figma", "SF Symbols", "Color palettes"],
    icon: "🎨",
  },
  {
    title: "AI-Enhanced Development",
    description: "Build features faster with AI-assisted coding while maintaining quality",
    tools: ["Cursor", "Claude API", "GitHub Copilot"],
    icon: "⚡",
    highlight: true,
  },
  {
    title: "Testing & Refinement",
    description: "Comprehensive testing, debugging, and performance optimization",
    tools: ["XCTest", "TestFlight", "Xcode Instruments"],
    icon: "🔍",
  },
  {
    title: "Launch & Iteration",
    description: "App Store deployment, analytics monitoring, and continuous improvement",
    tools: ["App Store Connect", "RevenueCat", "User feedback"],
    icon: "🚀",
  },
];

export default function Process() {
  return (
    <section id="process" className="py-24 px-6 lg:px-8 relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-bg-primary via-bg-secondary to-bg-primary"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-text-primary mb-4">
            How I Build
          </h2>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            A streamlined development process that leverages AI to ship faster without compromising quality
          </p>
        </motion.div>

        {/* Process flow */}
        <div className="relative">
          {/* Connecting line */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-accent-purple to-transparent transform -translate-y-1/2"></div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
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
                      ? "glass-strong border-2 border-accent-purple shadow-lg shadow-accent-purple/20"
                      : "glass"
                  } rounded-2xl p-6 h-full hover:scale-105 transition-all duration-300 relative z-10`}
                >
                  {/* Icon */}
                  <div className="text-5xl mb-4 flex items-center justify-center">
                    {step.icon}
                  </div>

                  {/* Title */}
                  <h3 className="text-lg font-bold text-text-primary mb-2 text-center">
                    {step.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm text-text-secondary mb-4 text-center leading-relaxed">
                    {step.description}
                  </p>

                  {/* Tools */}
                  <div className="space-y-1.5">
                    {step.tools.map((tool, toolIndex) => (
                      <div
                        key={toolIndex}
                        className="text-xs text-text-tertiary bg-white/5 rounded-lg px-3 py-1.5 text-center"
                      >
                        {tool}
                      </div>
                    ))}
                  </div>

                  {/* Highlight badge */}
                  {step.highlight && (
                    <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 px-3 py-1 bg-gradient-to-r from-accent-purple to-accent-blue rounded-full text-xs font-bold text-white whitespace-nowrap">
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
          className="mt-16 glass-strong rounded-2xl p-8 md:p-12 border border-accent-purple/30"
        >
          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="flex-shrink-0">
              <div className="w-20 h-20 bg-gradient-to-br from-accent-purple to-accent-blue rounded-2xl flex items-center justify-center shadow-xl">
                <svg
                  className="w-10 h-10 text-white"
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
              <p className="text-text-secondary leading-relaxed mb-4">
                I leverage <span className="text-accent-purple font-semibold">Cursor</span>,{" "}
                <span className="text-accent-blue font-semibold">Claude</span>, and{" "}
                <span className="text-accent-green font-semibold">GitHub Copilot</span> to
                accelerate development while maintaining code quality. AI handles boilerplate and
                routine tasks, allowing me to focus on architecture, user experience, and solving
                complex problems.
              </p>
              <div className="flex flex-wrap gap-3 justify-center md:justify-start">
                <span className="px-4 py-2 bg-white/10 rounded-full text-sm text-text-secondary">
                  Faster iteration cycles
                </span>
                <span className="px-4 py-2 bg-white/10 rounded-full text-sm text-text-secondary">
                  Higher code quality
                </span>
                <span className="px-4 py-2 bg-white/10 rounded-full text-sm text-text-secondary">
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
