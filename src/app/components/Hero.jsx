"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const containerVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export default function Hero() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, -150]);

  return (
    <section id="home" ref={sectionRef} className="relative min-h-[85vh] flex items-center justify-center px-6 pt-20 overflow-hidden">
      <motion.div
        style={{ y }}
        className="absolute inset-0 bg-gradient-to-br from-yellow-400/8 via-amber-500/5 to-transparent blur-3xl opacity-30"
      />
      <div className="relative z-10 mx-auto max-w-6xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-4"
        >
          <p className="text-sm text-gray-400 uppercase tracking-wider">
            UI/UX Designer & Web Developer
          </p>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 60, scale: 0.95 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-4xl md:text-6xl font-semibold leading-tight tracking-tight bg-gradient-to-r from-white via-gray-300 to-gray-500 bg-clip-text text-transparent mb-6"
        >
          I design and build digital products that convert and scale.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 60, scale: 0.95 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.1 }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-gray-400 mt-6 leading-relaxed max-w-2xl mx-auto mb-12"
        >
          Helping startups and businesses create modern, high-performing web experiences that drive results and delight users.
        </motion.p>

        <motion.div
          initial="hidden"
          whileInView="show"
          variants={containerVariants}
          viewport={{ once: true, margin: "-100px" }}
          className="flex flex-col gap-4 sm:flex-row sm:justify-center"
        >
          <motion.a
            href="#work"
            variants={itemVariants}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center justify-center rounded-full px-8 py-4 bg-gradient-to-r from-yellow-400 to-amber-500 font-medium transition duration-300 shadow-lg shadow-yellow-500/10 hover:shadow-[0_0_30px_rgba(255,200,0,0.4)]"
          >
            View Work
          </motion.a>
          <motion.a
            href="/#contact"
            variants={itemVariants}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center justify-center rounded-full px-8 py-4 border border-white/20 text-white transition duration-300 hover:border-white/40 hover:shadow-[0_0_30px_rgba(255,255,255,0.1)]"
          >
            Hire Me
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
