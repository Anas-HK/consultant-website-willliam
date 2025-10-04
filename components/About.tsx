"use client";

import React from "react";
import { motion } from "framer-motion";
import { useTheme } from "@/contexts/ThemeContext"; // ✅ correct path for your project
import { FiUser, FiTarget, FiShield } from "react-icons/fi";

const About: React.FC = () => {
  const { colorScheme } = useTheme();
  const isTalsomTheme = colorScheme === "talsom";

  return (
    <section
      id="about"
      className="relative py-24 bg-white dark:bg-dark-surface overflow-hidden"
    >
      {/* Subtle background */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div
          className={`absolute -top-24 -right-24 w-96 h-96 rounded-full blur-3xl opacity-10 ${
            isTalsomTheme ? "bg-primary-green" : "bg-primary-red"
          }`}
        />
      </div>

      <div className="section-padding relative z-10">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="font-display font-bold text-4xl md:text-5xl text-gray-900 dark:text-white">
            About us
          </h2>
          <p className="mt-4 text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            We turn AI from a headline into a helpful tool—starting small,
            keeping people in the loop, and proving value before you scale.
          </p>
        </motion.div>

        {/* Principles */}
        <motion.ul
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="grid sm:grid-cols-3 gap-6 max-w-5xl mx-auto mb-12"
        >
          <li className="rounded-2xl bg-gray-50 dark:bg-dark-bg p-6">
            <div className="flex items-center gap-3 mb-2">
              <FiTarget
                className="w-5 h-5 text-gray-900 dark:text-white"
                aria-hidden="true"
              />
              <p className="font-semibold text-gray-900 dark:text-white">
                Start small, prove it
              </p>
            </div>
            <p className="text-gray-600 dark:text-gray-300">
              One workflow at a time. Show it working, then decide the next
              step.
            </p>
          </li>
          <li className="rounded-2xl bg-gray-50 dark:bg-dark-bg p-6">
            <div className="flex items-center gap-3 mb-2">
              <FiUser
                className="w-5 h-5 text-gray-900 dark:text-white"
                aria-hidden="true"
              />
              <p className="font-semibold text-gray-900 dark:text-white">
                Human in the loop
              </p>
            </div>
            <p className="text-gray-600 dark:text-gray-300">
              People stay in charge. Clear notes explain what ran and why.
            </p>
          </li>
          <li className="rounded-2xl bg-gray-50 dark:bg-dark-bg p-6">
            <div className="flex items-center gap-3 mb-2">
              <FiShield
                className="w-5 h-5 text-gray-900 dark:text-white"
                aria-hidden="true"
              />
              <p className="font-semibold text-gray-900 dark:text-white">
                Practical and safe
              </p>
            </div>
            <p className="text-gray-600 dark:text-gray-300">
              Work inside your systems; easy to pause or undo. Privacy-minded
              (PIPEDA where it applies).
            </p>
          </li>
        </motion.ul>

        {/* Bios */}
        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          <motion.article
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="rounded-2xl bg-gray-50 dark:bg-dark-bg p-8"
          >
            <div className="flex items-center gap-3 mb-4">
              <div
                className={`inline-flex items-center justify-center w-11 h-11 rounded-full ${
                  isTalsomTheme ? "bg-primary-green" : "bg-primary-red"
                } text-white`}
                aria-hidden="true"
              >
                <FiUser className="w-5 h-5" />
              </div>
              <h3 className="font-display font-semibold text-2xl text-gray-900 dark:text-white">
                Sameer Zaheer
              </h3>
            </div>
            <p className="text-gray-700 dark:text-gray-300 text-lg leading-relaxed">
              Sameer has built AI systems for voice technology, enterprise
              operations, and medical imaging. He’s seen what fails in
              production and what people actually adopt. Focus: reliable tools
              that hand off cleanly when judgment matters.
            </p>
          </motion.article>

          <motion.article
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="rounded-2xl bg-gray-50 dark:bg-dark-bg p-8"
          >
            <div className="flex items-center gap-3 mb-4">
              <div
                className={`inline-flex items-center justify-center w-11 h-11 rounded-full ${
                  isTalsomTheme ? "bg-primary-green" : "bg-primary-red"
                } text-white`}
                aria-hidden="true"
              >
                <FiUser className="w-5 h-5" />
              </div>
              <h3 className="font-display font-semibold text-2xl text-gray-900 dark:text-white">
                William Hopkins
              </h3>
            </div>
            <p className="text-gray-700 dark:text-gray-300 text-lg leading-relaxed">
              William designs practical data and workflow systems for teams. He
              translates technical complexity into clear steps and measurable
              outcomes. Rule of thumb: if people can’t understand it, it won’t
              survive contact with day-to-day work.
            </p>
          </motion.article>
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-center mt-12"
        >
          <a
            href="#contact"
            className={`inline-flex items-center justify-center px-8 py-4 rounded-full font-semibold text-gray-900 ${
              isTalsomTheme
                ? "bg-accent-yellow hover:bg-yellow-300"
                : "bg-white hover:bg-gray-50"
            } transition-colors shadow-md`}
          >
            Book a call
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
