"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";

const HowWeWorkSection = () => {
  const [hoveredStep, setHoveredStep] = useState<number | null>(null);

  const steps = [
    {
      number: "1",
      title: "Start small",
      description:
        "We pick one problem where AI can make a real difference. Usually something repetitive that's eating up time.",
    },
    {
      number: "2",
      title: "Build it with you",
      description:
        "We create the solution, test it with your team, and make sure it actually fits your day-to-day work.",
    },
    {
      number: "3",
      title: "You decide what's next",
      description:
        "Once it's working, you choose: keep it as is, expand it, or try something new. No pressure.",
    },
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-4xl mx-auto px-6">
        {/* Headline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            We do the work. You see the results.
          </h2>
        </motion.div>

        {/* Timeline Steps */}
        <div className="relative">
          {/* Connecting Line */}
          <div className="absolute left-8 top-16 bottom-16 w-0.5 bg-gray-200 hidden md:block">
            <motion.div
              initial={{ height: 0 }}
              whileInView={{ height: "100%" }}
              viewport={{ once: true }}
              transition={{ duration: 1.5, delay: 0.5 }}
              className="w-full bg-gradient-to-b from-blue-600 to-purple-600"
              style={{ transformOrigin: "top" }}
            />
          </div>

          {/* Steps */}
          <div className="space-y-12">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.3 + index * 0.2 }}
                onMouseEnter={() => setHoveredStep(index)}
                onMouseLeave={() => setHoveredStep(null)}
                className="relative flex items-start gap-6 md:gap-8 transition-all duration-300"
                style={{
                  transform:
                    hoveredStep === index ? "translateX(8px)" : "translateX(0)",
                }}
              >
                {/* Number Badge */}
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    delay: 0.5 + index * 0.2,
                    type: "spring",
                    stiffness: 200,
                  }}
                  className="relative z-10 flex-shrink-0"
                >
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center shadow-lg">
                    <span className="text-white font-bold text-2xl">
                      {step.number}
                    </span>
                  </div>
                </motion.div>

                {/* Content */}
                <div className="flex-1 pt-2">
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">
                    {step.title}
                  </h3>
                  <p className="text-lg text-gray-600 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bottom Line */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 1.2 }}
          className="mt-16 text-center"
        >
          <div className="inline-block bg-blue-50 rounded-2xl px-8 py-6 border border-blue-100">
            <p className="text-xl font-semibold text-gray-900">
              No long contracts. No massive upfront costs.
              <br />
              <span className="text-blue-600">
                Just clear progress you can see.
              </span>
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HowWeWorkSection;
