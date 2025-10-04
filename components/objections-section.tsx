"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const ObjectionsSection = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const objections = [
    {
      question: "What if it doesn't work?",
      answer:
        "We only move forward if you see clear value. No long contracts means no risk. If the first project doesn't deliver, we part ways professionally and you've only invested a few weeks.",
    },
    {
      question: "Do we need special tech or expertise?",
      answer:
        "Nope. If you use email and spreadsheets, that's enough to start. We handle all the technical complexity. Your team just needs to tell us what's working and what's not.",
    },
    {
      question: "How much time will this take from my team?",
      answer:
        "Usually 2-3 short conversations over a few weeks. We handle the building. You validate that we're solving the right problem and that the solution actually fits your workflow.",
    },
  ];

  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-3xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Common questions before we start
          </h2>
        </motion.div>

        {/* Q&A Accordion */}
        <div className="space-y-4">
          {objections.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white rounded-xl border border-gray-200 overflow-hidden"
            >
              {/* Question Button */}
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-6 py-5 text-left flex items-center justify-between hover:bg-gray-50 transition-colors duration-200"
              >
                <span className="text-lg font-bold text-gray-900 pr-8">
                  {item.question}
                </span>
                <svg
                  className={`w-5 h-5 text-gray-500 flex-shrink-0 transition-transform duration-300 ${
                    openIndex === index ? "rotate-180" : ""
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>

              {/* Answer */}
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-5 pt-2">
                      <p className="text-gray-600 leading-relaxed">
                        {item.answer}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        {/* Bottom note */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-12 text-center"
        >
          <p className="text-gray-600">
            Have a different question?{" "}
            <button className="text-blue-600 font-medium hover:text-blue-700">
              Ask us directly
            </button>
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default ObjectionsSection;
