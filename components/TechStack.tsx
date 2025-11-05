"use client";

import { motion } from "framer-motion";

const techCategories = [
  {
    title: "iOS Development",
    icon: "📱",
    technologies: [
      "Swift",
      "SwiftUI",
      "UIKit",
      "Core Data",
      "CloudKit",
      "Swift Charts",
      "Combine",
    ],
  },
  {
    title: "Cross-Platform",
    icon: "🌐",
    technologies: ["React Native", "TypeScript", "JavaScript", "Expo"],
  },
  {
    title: "AI Tools",
    icon: "🤖",
    technologies: ["Cursor", "Claude API", "GitHub Copilot", "ChatGPT"],
    highlight: true,
  },
  {
    title: "Backend & Services",
    icon: "⚙️",
    technologies: ["RevenueCat", "Stripe", "Firebase", "Superwall", "REST APIs"],
  },
  {
    title: "Design & Tools",
    icon: "🎨",
    technologies: ["Figma", "Xcode", "TestFlight", "App Store Connect", "Git"],
  },
];

export default function TechStack() {
  return (
    <section className="py-32 px-6 lg:px-8 relative">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-6xl font-black text-text-primary mb-4 tracking-tight">
            Technologies & Tools
          </h2>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto font-light">
            A modern tech stack optimized for building production-ready mobile applications
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {techCategories.map((category, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`${
                category.highlight
                  ? "glass-strong border-2 border-white/20 subtle-glow"
                  : "glass border border-white/5"
              } rounded-3xl p-6 hover:border-white/20 transition-all duration-150 relative`}
            >
              {category.highlight && (
                <div className="absolute -top-3 -right-3 w-7 h-7 bg-white rounded-full flex items-center justify-center border border-white">
                  <span className="text-xs">✨</span>
                </div>
              )}

              <div className="flex items-center gap-3 mb-4">
                <span className="text-3xl">{category.icon}</span>
                <h3 className="text-xl font-bold text-text-primary">{category.title}</h3>
              </div>

              <div className="flex flex-wrap gap-2">
                {category.technologies.map((tech, techIndex) => (
                  <span
                    key={techIndex}
                    className="px-3 py-1.5 text-sm bg-white/5 hover:bg-white/10 text-text-secondary rounded-lg border border-white/5 transition-colors duration-150"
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
