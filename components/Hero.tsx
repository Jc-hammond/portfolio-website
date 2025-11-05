"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Subtle background glow */}
      <div className="absolute inset-0 bg-bg-primary">
        <div className="absolute top-1/3 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-white/5 rounded-full blur-[120px]"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black mb-6 tracking-tighter leading-none">
            <span className="block text-text-primary mb-3">Connor Hammond</span>
            <span className="text-text-primary glow-text">iOS Developer</span>
          </h1>

          <p className="text-lg md:text-xl text-text-secondary max-w-3xl mx-auto mb-6 leading-relaxed font-light">
            Building production apps with SwiftUI, React Native, and AI-powered workflows
          </p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="flex flex-wrap items-center justify-center gap-3 text-sm text-text-tertiary mb-14"
          >
            <span className="px-4 py-2 glass rounded-full">4 Production Apps</span>
            <span className="px-4 py-2 glass rounded-full">SwiftUI</span>
            <span className="px-4 py-2 glass rounded-full">React Native</span>
            <span className="px-4 py-2 glass rounded-full">AI-Enhanced</span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.8 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link
              href="#apps"
              className="px-8 py-4 rounded-xl bg-white text-black font-medium hover:bg-white/90 transition-all duration-150 hover:scale-[1.02] w-full sm:w-auto text-center border border-white"
            >
              View Work
            </Link>
            <Link
              href="#contact"
              className="px-8 py-4 rounded-xl glass-strong text-text-primary font-medium hover:bg-white/10 transition-all duration-150 hover:scale-[1.02] w-full sm:w-auto text-center border border-white/20"
            >
              Get In Touch
            </Link>
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 1.2, repeat: Infinity, repeatType: "reverse", repeatDelay: 0.5 }}
          className="absolute bottom-12 left-1/2 transform -translate-x-1/2"
        >
          <svg
            className="w-5 h-5 text-text-muted"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </motion.div>
      </div>
    </section>
  );
}
