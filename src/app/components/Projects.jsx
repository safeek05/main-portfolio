"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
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

// Project Card with Parallax Effect
function ProjectCard({ project }) {
  const ref = useRef(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [80, -80]);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 1], [0.8, 1, 0.8]);

  return (
    <motion.div
      ref={ref}
      style={{ y, opacity }}
      variants={itemVariants}
      whileHover={{ scale: 1.03, rotateX: 2, rotateY: -2 }}
      whileTap={{ scale: 0.97 }}
      className="group flex flex-col rounded-3xl bg-white/5 backdrop-blur-md border border-white/10 min-h-[420px] transition duration-300 hover:border-yellow-400/40 shadow-lg shadow-yellow-500/5 hover:shadow-[0_0_40px_rgba(255,200,0,0.15)]"
      style={{ perspective: 1200 }}
    >
      {/* IMAGE */}
      <div className="relative h-52 rounded-t-3xl overflow-hidden">
        <Image
          src={project.image}
          alt={project.title}
          fill
          className="object-cover group-hover:scale-110 transition duration-500"
          priority={false}
        />

        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/80 to-transparent" />

        <div className="absolute top-4 right-4">
          <span className="px-3 py-1 text-xs font-medium bg-black/60 backdrop-blur-md text-white rounded-full border border-white/10">
            {project.tag}
          </span>
        </div>
      </div>

      {/* CONTENT */}
      <div className="flex-1 p-6 flex flex-col">
        <h3 className="text-xl font-semibold mb-3">
          {project.title}
        </h3>

        <p className="text-gray-300 text-sm leading-7 mb-6 flex-1">
          {project.description}
        </p>

        {/* BUTTON */}
        <motion.a
          href={project.link}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="mt-auto inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 border border-white/10 bg-white/5 text-sm font-semibold transition duration-300 hover:border-yellow-400/50 hover:text-yellow-300 hover:bg-yellow-500/10 hover:shadow-[0_0_20px_rgba(255,200,0,0.25)]"
        >
          <span>View Case Study</span>
          <motion.span
            className="transition-transform duration-300 group-hover:translate-x-1"
            whileHover={{ x: 4 }}
          >
            →
          </motion.span>
        </motion.a>
      </div>
    </motion.div>
  );
}

const projects = [
  {
    id: 0,
    title: "Campus Cart",
    description:
      "A smart campus food ordering system that eliminates queues with real-time tracking, pre-ordering, and vendor dashboards.",
    image: "/projects/campus-cart/cc.png" ,
    tag: "Product Design",
    link: "/projects/campus-cart",
  },
  {
    id: 1,
    title: "Autonomous Shopping Assistant",
    description:
      "AI-powered automation system that compares products, applies discounts, and makes purchase decisions using n8n workflows.",
    image: "/projects/n8n/n8n.png",
    tag: "Automation & AI",
    link: "/projects/n8n",
  },
];

export default function Projects() {
  return (
    <section
      id="work"
      className="relative py-32 px-6 bg-black text-white overflow-hidden"
    >
      {/* GOLD GLOW BACKGROUND */}
      <div className="absolute inset-0 bg-gradient-to-b from-yellow-500/10 via-yellow-400/5 to-transparent blur-3xl opacity-30" />

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* HEADER */}
        <div className="text-center mb-4">
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            viewport={{ once: true, margin: "-100px" }}
            className="text-4xl md:text-5xl font-semibold tracking-tight mb-4"
          >
            Selected Work
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
            viewport={{ once: true, margin: "-50px" }}
            className="text-gray-300 mt-4 max-w-2xl mx-auto mb-12"
          >
            A curated selection of projects focused on design, performance, and user experience.
          </motion.p>
        </div>

        {/* PROJECT GRID */}
        <motion.div
          initial="hidden"
          whileInView="show"
          variants={containerVariants}
          viewport={{ once: true, margin: "-50px" }}
          className="grid md:grid-cols-2 gap-10 max-w-5xl mx-auto mt-12"
        >
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </motion.div>

        {/* 🔥 PORTFOLIO BUTTON */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.3 }}
          viewport={{ once: true, margin: "-100px" }}
          className="mt-20 text-center"
        >
          <p className="text-gray-400 mb-6">
            Interested in exploring more projects?
          </p>

          <motion.a
            href="/projects"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center justify-center rounded-full px-8 py-4 border border-white/20 text-white transition duration-300 hover:border-yellow-400/50 hover:text-yellow-300 hover:bg-yellow-500/10 hover:shadow-[0_0_30px_rgba(255,200,0,0.3)]"
          >
            View Full Portfolio
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}