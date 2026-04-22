"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 }
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

const projects = [
  {
    id: "campus-cart",
    title: "Campus Cart",
    description: "Smart campus food ordering platform that eliminates queues and streamlines the food ordering process for students and vendors.",
    image: "/projects/campus-cart/cc.png" ,
    tags: ["React", "Tailwind", "Product Design"],
    link: "/projects/campus-cart"
  },
  {
    id: "n8n",
    title: "Autonomous Shopping Assistant",
    description: "AI-powered automation system that compares products, applies discounts, and makes purchase decisions using n8n workflows.",
    image: "/projects/n8n/n8n.png",
    tags: ["n8n", "AI Agents", "Automation"],
    link: "/projects/n8n"
  },
  {
    id: "learning-platform",
    title: "Learning Platform UI",
    description: "Redesigned an education platform to simplify course discovery and improve engagement for learners.",
    image: "/projects/learning-platform/learning.png",
    tags: ["UI/UX", "React", "Education"],
    link: "/projects/learning-platform"
  },
  {
    id: "weather-buddy",
    title: "Weather Buddy",
    description: "A weather forecasting app that provides accurate and timely weather updates with a user-friendly interface.",
    image:  "/projects/weather-buddy/wbb.png",
    tags: ["React Native", "API Integration", "Geolocation"],
    link: "/projects/weather-buddy"
  }
];

export default function ProjectsPage() {
  return (
    <div className="min-h-screen bg-black text-white relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-yellow-400/5 via-orange-500/3 to-transparent blur-3xl opacity-50" />

      <div className="relative z-10">
        {/* Hero Section */}
        <section className="py-24 px-6">
          <div className="max-w-6xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="mb-8">
                <Link
                  href="/"
                  className="inline-flex items-center text-gray-400 hover:text-white transition-colors duration-300 mb-6"
                >
                  ← Back to Home
                </Link>
              </div>
              <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-white to-yellow-400 bg-clip-text text-transparent">
                My Projects
              </h1>
              <p className="text-xl text-gray-400 mb-8 max-w-2xl mx-auto">
                A showcase of my work in product design, development, and innovation.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Projects Grid */}
        <section className="py-24 px-6">
          <div className="max-w-6xl mx-auto">
            <motion.div
              className="grid md:grid-cols-2 gap-8"
              variants={staggerContainer}
              initial="initial"
              animate="animate"
            >
              {projects.map((project) => (
                <motion.div
                  key={project.id}
                  className="bg-white/5 backdrop-blur-md rounded-2xl p-8 border border-white/10 hover:border-yellow-400/30 hover:scale-105 transition duration-300 group"
                  variants={fadeInUp}
                >
                  <div className="h-48 rounded-lg mb-6 overflow-hidden bg-gradient-to-br from-gray-800 to-gray-900 relative">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-cover group-hover:scale-110 transition duration-500"
                      priority={false}
                    />
                  </div>
                  <h3 className="text-2xl font-bold mb-4 group-hover:text-yellow-400 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-gray-400 mb-6 leading-relaxed">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 bg-yellow-400/10 text-yellow-400 rounded-full text-sm"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <Link
                    href={project.link}
                    className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full font-semibold hover:scale-105 hover:shadow-lg hover:shadow-yellow-500/20 transition duration-300"
                  >
                    View Case Study →
                  </Link>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 px-6">
          <div className="max-w-4xl mx-auto text-center">
            <motion.h2
              className="text-3xl md:text-4xl font-bold mb-8"
              {...fadeInUp}
            >
              Have a project in mind? Let's build it.
            </motion.h2>

            <motion.a
              href="/#contact"
              className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full font-semibold hover:scale-105 hover:shadow-lg hover:shadow-yellow-500/20 transition duration-300"
              whileHover={{ scale: 1.05 }}
            >
              Start a Project
            </motion.a>
          </div>
        </section>
      </div>
    </div>
  );
}