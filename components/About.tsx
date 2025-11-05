"use client";

import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="about" className="py-32 px-6 lg:px-8 relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-bg-primary via-bg-secondary to-bg-primary"></div>

      <div className="max-w-5xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-6xl font-black text-text-primary mb-4 tracking-tight">About</h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="glass-strong rounded-3xl p-8 md:p-12 space-y-6 border border-white/10"
        >
          <p className="text-lg text-text-primary leading-relaxed font-light">
            I'm <span className="font-bold text-white">Connor Hammond</span>, an iOS developer
            passionate about creating exceptional mobile experiences that solve real-world problems.
            With expertise spanning native iOS development and cross-platform solutions, I specialize
            in building polished, user-centered applications that prioritize both design and
            performance.
          </p>

          <p className="text-lg text-text-secondary leading-relaxed font-light">
            From fitness tracking platforms like <span className="text-white font-medium">ROSE</span> to productivity apps like{" "}
            <span className="text-white font-medium">Rewire</span>, I've delivered
            applications that serve diverse communities while maintaining a strong focus on intuitive
            design and robust functionality.
          </p>

          <p className="text-lg text-text-secondary leading-relaxed font-light">
            What sets me apart is my embrace of{" "}
            <span className="text-white font-medium">AI-enhanced development workflows</span>.
            By leveraging tools like Cursor, Claude, and GitHub Copilot, I ship features faster while
            maintaining high code quality. This isn't about replacing craftsmanship—it's about
            amplifying it. AI handles the boilerplate, freeing me to focus on architecture, user
            experience, and solving complex problems.
          </p>

          <div className="pt-6 border-t border-white/10">
            <h3 className="text-xl font-bold text-text-primary mb-4">Community Involvement</h3>
            <p className="text-text-secondary leading-relaxed font-light">
              I'm an active member of the{" "}
              <a
                href="https://www.skool.com/app-launch-club"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white hover:opacity-80 transition-opacity underline decoration-white/30 hover:decoration-white/60"
              >
                App Launch Club
              </a>
              , a community of indie developers and entrepreneurs helping each other ship great
              products. I believe in learning in public, sharing knowledge, and lifting others as we
              climb.
            </p>
          </div>

          <div className="pt-6 border-t border-white/10">
            <h3 className="text-xl font-bold text-text-primary mb-4">What I'm Looking For</h3>
            <p className="text-text-secondary leading-relaxed mb-4 font-light">
              I'm open to <span className="text-text-primary font-medium">full-time opportunities</span>,{" "}
              <span className="text-text-primary font-medium">contract work</span>, and{" "}
              <span className="text-text-primary font-medium">collaborations</span> with teams that
              value quality, innovation, and user-first thinking. Whether you're building the next
              big consumer app or solving complex enterprise problems, I bring technical depth,
              design sensibility, and a bias toward action.
            </p>
            <div className="flex flex-wrap gap-3">
              <span className="px-4 py-2 bg-white/10 rounded-full text-sm text-text-secondary border border-white/5">
                Full-time roles
              </span>
              <span className="px-4 py-2 bg-white/10 rounded-full text-sm text-text-secondary border border-white/5">
                Contract projects
              </span>
              <span className="px-4 py-2 bg-white/10 rounded-full text-sm text-text-secondary border border-white/5">
                Technical consulting
              </span>
              <span className="px-4 py-2 bg-white/10 rounded-full text-sm text-text-secondary border border-white/5">
                Startup collaboration
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
