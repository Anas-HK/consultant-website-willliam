"use client";

import React from "react";
import { motion } from "framer-motion";

const FinalCTASection = () => {
  return (
    <section className="relative py-32 bg-gradient-to-b from-gray-900 to-black overflow-hidden">
      {/* Subtle animated background */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/20 rounded-full blur-[120px] animate-pulse"></div>
      </div>

      <div className="relative max-w-4xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {/* Main headline */}
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
            Let's talk
          </h2>

          {/* Subtext */}
          <p className="text-xl md:text-2xl text-gray-300 mb-12 max-w-2xl mx-auto leading-relaxed">
            Book a call. We'll talk through your friction points, then circle
            back with some options that make sense for your situation.
          </p>

          {/* Primary CTA */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-12 py-5 bg-gradient-to-r from-blue-600 to-purple-600 text-white text-xl font-bold rounded-xl shadow-2xl hover:shadow-blue-500/50 transition-all duration-300 mb-6"
          >
            Schedule your call
          </motion.button>

          {/* Alternative contact */}
          <p className="text-gray-400 text-lg">
            Or email us at{" "}
            <a
              href="mailto:hello@yourcompany.com"
              className="text-blue-400 hover:text-blue-300 transition-colors duration-200"
            >
              hello@yourcompany.com
            </a>
          </p>

          {/* Reassurance */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-16 pt-12 border-t border-white/10"
          >
            <p className="text-gray-400 max-w-2xl mx-auto">
              We'll spend 20 minutes understanding what's eating up your team's
              time. If AI can help, we'll explain how. If it can't, we'll tell
              you that too.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default FinalCTASection;
