"use client";

import React, { useEffect, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const HeroSection = () => {
  const [mounted, setMounted] = useState(false);
  const { scrollY } = useScroll();

  // Parallax transforms for floating shapes
  const shape1Y = useTransform(scrollY, [0, 500], [0, 150]);
  const shape2Y = useTransform(scrollY, [0, 500], [0, 250]);
  const shape3Y = useTransform(scrollY, [0, 500], [0, 350]);
  const shape4Y = useTransform(scrollY, [0, 500], [0, 200]);

  // Background gradient shift on scroll
  const backgroundY = useTransform(scrollY, [0, 500], [0, 100]);

  useEffect(() => {
    setMounted(true);
  }, []);

  const scrollToExamples = () => {
    const examplesSection = document.getElementById("examples-section");
    if (examplesSection) {
      examplesSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-gray-900 via-gray-800 to-black">
      {/* Animated Background Gradient */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-br from-blue-950/30 via-purple-950/20 to-black opacity-70"
        style={{ y: backgroundY }}
      />

      {/* Floating Geometric Shapes */}
      <motion.div
        className="absolute top-20 left-[10%] w-32 h-32 bg-blue-500/10 rounded-full blur-xl"
        style={{ y: shape1Y }}
      />
      <motion.div
        className="absolute top-40 right-[15%] w-40 h-40 bg-purple-500/10 rounded-3xl blur-xl"
        style={{ y: shape2Y }}
      />
      <motion.div
        className="absolute bottom-32 left-[20%] w-36 h-36 bg-indigo-500/10 rounded-full blur-xl"
        style={{ y: shape3Y }}
      />
      <motion.div
        className="absolute bottom-20 right-[25%] w-44 h-44 bg-blue-400/10 rounded-2xl blur-xl"
        style={{ y: shape4Y }}
      />

      {/* Content Container */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        {/* Headline - Restored larger sizing */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={mounted ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight"
        >
          AI that becomes part of{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
            your team
          </span>
        </motion.h1>

        {/* Subheadline - Restored larger sizing */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={mounted ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
          className="text-xl md:text-2xl text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed"
        >
          We handle the AI complexity. You focus on growing your business.
        </motion.p>

        {/* CTA Buttons - Restored larger sizing */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={mounted ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6, ease: "easeOut" }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          {/* Primary CTA */}
          <motion.button
            whileHover={{
              y: -2,
              boxShadow: "0 10px 40px rgba(99, 102, 241, 0.4)",
            }}
            whileTap={{ scale: 0.98 }}
            animate={{
              scale: [1, 1.03, 1],
            }}
            transition={{
              scale: {
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
              },
            }}
            className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white text-lg font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
          >
            Book a free call
          </motion.button>

          {/* Secondary CTA */}
          <motion.button
            onClick={scrollToExamples}
            whileHover={{
              y: -2,
              boxShadow: "0 10px 30px rgba(255, 255, 255, 0.1)",
            }}
            whileTap={{ scale: 0.98 }}
            className="px-8 py-4 bg-white/10 backdrop-blur-sm text-white text-lg font-semibold rounded-xl shadow-md hover:shadow-lg transition-all duration-300 border border-white/20"
          >
            View project examples
          </motion.button>
        </motion.div>

        {/* Story-Driven Dots Animation */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={mounted ? { opacity: 1 } : {}}
          transition={{ duration: 1, delay: 1.2 }}
          className="mt-20"
        >
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 md:gap-12">
            {/* Left: Scattered (Your business now) */}
            <div className="flex flex-col items-center">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.7 }}
                transition={{ delay: 1.5 }}
                className="text-sm font-medium text-gray-400 mb-4"
              >
                Scattered tasks
              </motion.div>
              <svg
                width="100"
                height="100"
                viewBox="0 0 100 100"
                className="overflow-visible"
              >
                <motion.circle
                  cx="25"
                  cy="30"
                  r="6"
                  fill="#60a5fa"
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{
                    scale: 1,
                    opacity: 0.8,
                    cx: [25, 28, 23, 25],
                    cy: [30, 27, 33, 30],
                  }}
                  transition={{
                    scale: { duration: 0.4, delay: 1.6 },
                    opacity: { duration: 0.4, delay: 1.6 },
                    cx: {
                      duration: 3,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: 2,
                    },
                    cy: {
                      duration: 3,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: 2,
                    },
                  }}
                />
                <motion.circle
                  cx="60"
                  cy="25"
                  r="6"
                  fill="#a78bfa"
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{
                    scale: 1,
                    opacity: 0.8,
                    cx: [60, 63, 58, 60],
                    cy: [25, 28, 23, 25],
                  }}
                  transition={{
                    scale: { duration: 0.4, delay: 1.7 },
                    opacity: { duration: 0.4, delay: 1.7 },
                    cx: {
                      duration: 3.5,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: 2.2,
                    },
                    cy: {
                      duration: 3.5,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: 2.2,
                    },
                  }}
                />
                <motion.circle
                  cx="40"
                  cy="50"
                  r="6"
                  fill="#818cf8"
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{
                    scale: 1,
                    opacity: 0.8,
                    cx: [40, 37, 43, 40],
                    cy: [50, 53, 48, 50],
                  }}
                  transition={{
                    scale: { duration: 0.4, delay: 1.8 },
                    opacity: { duration: 0.4, delay: 1.8 },
                    cx: {
                      duration: 2.8,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: 2.4,
                    },
                    cy: {
                      duration: 2.8,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: 2.4,
                    },
                  }}
                />
                <motion.circle
                  cx="70"
                  cy="55"
                  r="6"
                  fill="#60a5fa"
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{
                    scale: 1,
                    opacity: 0.8,
                    cx: [70, 68, 72, 70],
                    cy: [55, 58, 53, 55],
                  }}
                  transition={{
                    scale: { duration: 0.4, delay: 1.9 },
                    opacity: { duration: 0.4, delay: 1.9 },
                    cx: {
                      duration: 3.2,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: 2.6,
                    },
                    cy: {
                      duration: 3.2,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: 2.6,
                    },
                  }}
                />
                <motion.circle
                  cx="20"
                  cy="70"
                  r="6"
                  fill="#a78bfa"
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{
                    scale: 1,
                    opacity: 0.8,
                    cx: [20, 23, 18, 20],
                    cy: [70, 67, 72, 70],
                  }}
                  transition={{
                    scale: { duration: 0.4, delay: 2.0 },
                    opacity: { duration: 0.4, delay: 2.0 },
                    cx: {
                      duration: 3.6,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: 2.8,
                    },
                    cy: {
                      duration: 3.6,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: 2.8,
                    },
                  }}
                />
                <motion.circle
                  cx="55"
                  cy="75"
                  r="6"
                  fill="#818cf8"
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{
                    scale: 1,
                    opacity: 0.8,
                    cx: [55, 52, 58, 55],
                    cy: [75, 78, 73, 75],
                  }}
                  transition={{
                    scale: { duration: 0.4, delay: 2.1 },
                    opacity: { duration: 0.4, delay: 2.1 },
                    cx: {
                      duration: 3.3,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: 3,
                    },
                    cy: {
                      duration: 3.3,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: 3,
                    },
                  }}
                />
              </svg>
            </div>

            {/* Arrow */}
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 2.5 }}
            >
              <svg
                width="60"
                height="24"
                viewBox="0 0 60 24"
                fill="none"
                className="hidden sm:block"
              >
                <motion.path
                  d="M 5 12 L 50 12"
                  stroke="url(#arrowGradient)"
                  strokeWidth="2"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.6, delay: 2.5 }}
                />
                <motion.path
                  d="M 45 7 L 50 12 L 45 17"
                  stroke="url(#arrowGradient)"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.3, delay: 3 }}
                />
                <defs>
                  <linearGradient
                    id="arrowGradient"
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="0%"
                  >
                    <stop offset="0%" stopColor="#60a5fa" />
                    <stop offset="100%" stopColor="#a78bfa" />
                  </linearGradient>
                </defs>
              </svg>
              <svg
                width="24"
                height="40"
                viewBox="0 0 24 60"
                fill="none"
                className="block sm:hidden"
              >
                <motion.path
                  d="M 12 5 L 12 50"
                  stroke="url(#arrowGradientMobile)"
                  strokeWidth="2"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.6, delay: 2.5 }}
                />
                <motion.path
                  d="M 7 45 L 12 50 L 17 45"
                  stroke="url(#arrowGradientMobile)"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.3, delay: 3 }}
                />
                <defs>
                  <linearGradient
                    id="arrowGradientMobile"
                    x1="0%"
                    y1="0%"
                    x2="0%"
                    y2="100%"
                  >
                    <stop offset="0%" stopColor="#60a5fa" />
                    <stop offset="100%" stopColor="#a78bfa" />
                  </linearGradient>
                </defs>
              </svg>
            </motion.div>

            {/* Right: Organized */}
            <div className="flex flex-col items-center">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.7 }}
                transition={{ delay: 3.2 }}
                className="text-sm font-medium text-gray-400 mb-4"
              >
                Organized systems
              </motion.div>
              <svg width="100" height="100" viewBox="0 0 100 100">
                <motion.line
                  x1="20"
                  y1="30"
                  x2="80"
                  y2="30"
                  stroke="#a78bfa"
                  strokeWidth="1"
                  opacity="0.2"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.4, delay: 3.8 }}
                />
                <motion.line
                  x1="20"
                  y1="50"
                  x2="80"
                  y2="50"
                  stroke="#a78bfa"
                  strokeWidth="1"
                  opacity="0.2"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.4, delay: 3.9 }}
                />
                <motion.line
                  x1="20"
                  y1="70"
                  x2="80"
                  y2="70"
                  stroke="#a78bfa"
                  strokeWidth="1"
                  opacity="0.2"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.4, delay: 4 }}
                />
                <motion.line
                  x1="30"
                  y1="20"
                  x2="30"
                  y2="80"
                  stroke="#a78bfa"
                  strokeWidth="1"
                  opacity="0.2"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.4, delay: 4.1 }}
                />
                <motion.line
                  x1="50"
                  y1="20"
                  x2="50"
                  y2="80"
                  stroke="#a78bfa"
                  strokeWidth="1"
                  opacity="0.2"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.4, delay: 4.2 }}
                />
                <motion.line
                  x1="70"
                  y1="20"
                  x2="70"
                  y2="80"
                  stroke="#a78bfa"
                  strokeWidth="1"
                  opacity="0.2"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.4, delay: 4.3 }}
                />
                {[
                  { x: 30, y: 30, delay: 3.3 },
                  { x: 50, y: 30, delay: 3.4 },
                  { x: 70, y: 30, delay: 3.5 },
                  { x: 30, y: 50, delay: 3.6 },
                  { x: 50, y: 50, delay: 3.7 },
                  { x: 70, y: 50, delay: 3.8 },
                  { x: 30, y: 70, delay: 3.9 },
                  { x: 50, y: 70, delay: 4.0 },
                  { x: 70, y: 70, delay: 4.1 },
                ].map((dot, i) => (
                  <motion.circle
                    key={i}
                    cx={dot.x}
                    cy={dot.y}
                    r="6"
                    fill={
                      i % 3 === 0
                        ? "#60a5fa"
                        : i % 3 === 1
                          ? "#818cf8"
                          : "#a78bfa"
                    }
                    initial={{ scale: 0 }}
                    animate={{ scale: [0, 1.2, 1] }}
                    transition={{ duration: 0.4, delay: dot.delay }}
                  />
                ))}
              </svg>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={mounted ? { opacity: 1, y: [0, 10, 0] } : {}}
        transition={{
          opacity: { delay: 1.5 },
          y: { duration: 1.5, repeat: Infinity, ease: "easeInOut" },
        }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <div className="w-6 h-10 border-2 border-gray-500 rounded-full flex justify-center pt-2">
          <div className="w-1.5 h-1.5 bg-gray-400 rounded-full"></div>
        </div>
      </motion.div>

      <div id="examples-section" className="absolute -bottom-[100vh]"></div>
    </div>
  );
};

export default HeroSection;
