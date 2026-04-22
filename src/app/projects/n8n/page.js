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

export default function N8nProject() {
  return (
    <div className="min-h-screen bg-black text-white">
      {/* Background Glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-yellow-400/5 via-orange-500/3 to-transparent blur-3xl opacity-50" />

      <div className="relative z-10">
        {/* Back Button & Hero */}
        <section className="py-24 px-6">
          <div className="max-w-4xl mx-auto">
            <Link
              href="/"
              className="inline-flex items-center text-gray-400 hover:text-white transition-colors duration-300 mb-12"
            >
              ← Back to Home
            </Link>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-block px-4 py-2 bg-yellow-400/10 rounded-full border border-yellow-400/30 mb-6">
                <span className="text-sm text-yellow-400 font-semibold">Automation & AI</span>
              </div>

              <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
                Autonomous Shopping Assistant
              </h1>

              <p className="text-xl text-gray-300 mb-8 leading-relaxed max-w-2xl">
                An intelligent automation system that navigates e-commerce platforms, compares products, applies discounts, and makes purchase decisions autonomously.
              </p>

              <div className="grid grid-cols-3 gap-8 py-8 border-t border-b border-white/10">
                <div>
                  <p className="text-sm text-gray-500 mb-2">ROLE</p>
                  <p className="text-lg font-semibold">Automation Design & Development</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500 mb-2">TECH STACK</p>
                  <p className="text-lg font-semibold">n8n, JavaScript, AI Agents</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500 mb-2">YEAR</p>
                  <p className="text-lg font-semibold">2024</p>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Workflow Overview */}
        <section className="py-28 px-6">
          <div className="max-w-6xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-semibold mb-10 tracking-tight">
                Workflow Overview
              </h2>

              <div className="relative rounded-2xl overflow-hidden border border-white/10 shadow-2xl hover:shadow-[0_0_60px_rgba(255,200,0,0.1)] transition duration-500">
                <Image
                  src="/projects/n8n/n8n.png"
                  alt="n8n multi-agent automation workflow"
                  width={1400}
                  height={800}
                  className="w-full h-auto object-cover hover:scale-105 transition duration-500"
                  priority={false}
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              </div>

              <p className="text-gray-400 mt-8 text-sm">
                Multi-agent automation workflow built using n8n — showcasing how different agents collaborate to search, compare, and make decisions
              </p>
            </motion.div>
          </div>
        </section>

        {/* Overview */}
        <section className="py-24 px-6">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold mb-6">Overview</h2>
              <p className="text-gray-400 text-lg leading-relaxed mb-6">
                This project focuses on building an autonomous shopping assistant capable of handling end-to-end e-commerce workflows.
              </p>
              <p className="text-gray-400 text-lg leading-relaxed">
                Designed using n8n, the system integrates multiple agents to search products, compare options, apply discounts, and make structured decisions while maintaining transparency in its reasoning.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Responsibilities */}
        <section className="py-24 px-6 bg-white/5">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold mb-8">Responsibilities</h2>
              <ul className="grid gap-4">
                {[
                  "Designed multi-agent workflow architecture",
                  "Built automation pipelines using n8n",
                  "Implemented product comparison and decision logic",
                  "Structured system for scalability and modularity"
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-4">
                    <span className="text-yellow-400 font-bold">→</span>
                    <span className="text-gray-400 text-lg">{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </section>

        {/* Features */}
        <section className="py-24 px-6">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold mb-8">Key Features</h2>
              <div className="grid md:grid-cols-2 gap-6">
                {[
                  { title: "Autonomous Search", desc: "Intelligent product search and evaluation across multiple platforms" },
                  { title: "Smart Comparison", desc: "Automatic comparison between multiple products based on criteria" },
                  { title: "Discount Detection", desc: "Real-time discount identification and application" },
                  { title: "Decision Making", desc: "AI-powered decision logic based on defined parameters" },
                  { title: "Multi-Agent System", desc: "Modular workflow architecture with specialized agents" },
                  { title: "Explainable Output", desc: "Structured and transparent reasoning for all decisions" }
                ].map((feature, i) => (
                  <div key={i} className="p-6 bg-white/5 rounded-lg border border-white/10">
                    <h3 className="text-lg font-semibold mb-2 text-yellow-400">{feature.title}</h3>
                    <p className="text-gray-400">{feature.desc}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* How It Works */}
        <section className="py-24 px-6 bg-white/5">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold mb-8">How It Works</h2>
              <div className="space-y-6">
                <div className="flex gap-6">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-yellow-400 flex items-center justify-center text-black font-bold">1</div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">Webhook Trigger</h3>
                    <p className="text-gray-400">The workflow begins with a webhook trigger that initiates the automation process.</p>
                  </div>
                </div>
                <div className="flex gap-6">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-yellow-400 flex items-center justify-center text-black font-bold">2</div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">Planner Agent</h3>
                    <p className="text-gray-400">Interprets user intent and creates a plan for the shopping task.</p>
                  </div>
                </div>
                <div className="flex gap-6">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-yellow-400 flex items-center justify-center text-black font-bold">3</div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">Search Agent</h3>
                    <p className="text-gray-400">Retrieves product data and information from e-commerce platforms.</p>
                  </div>
                </div>
                <div className="flex gap-6">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-yellow-400 flex items-center justify-center text-black font-bold">4</div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">Comparison Agent</h3>
                    <p className="text-gray-400">Evaluates products and applies business logic for decision making.</p>
                  </div>
                </div>
                <div className="flex gap-6">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-yellow-400 flex items-center justify-center text-black font-bold">5</div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">Response Normalization</h3>
                    <p className="text-gray-400">Structures and normalizes the final response before delivery.</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Why It Matters */}
        <section className="py-24 px-6">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold mb-8">Why This Project Matters</h2>
              <div className="bg-gradient-to-r from-yellow-400/10 to-orange-500/10 rounded-2xl p-8 border border-yellow-400/20">
                <p className="text-lg text-gray-300 leading-relaxed">
                  This project demonstrates combining automation, AI, and real-world problem solving using n8n and agent-based systems. 
                  It showcases the power of workflow automation in handling complex, multi-step processes and the value of modularity in 
                  building scalable systems. By integrating multiple specialized agents, the system achieves both efficiency and transparency, 
                  making it suitable for production environments where explainability matters.
                </p>
              </div>
            </motion.div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-24 px-6 border-t border-white/10">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold mb-8">Interested in automation solutions?</h2>
              <Link
                href="/#contact"
                className="inline-flex px-8 py-4 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full font-semibold hover:scale-105 hover:shadow-lg hover:shadow-yellow-500/20 transition duration-300"
              >
                Get In Touch
              </Link>
            </motion.div>
          </div>
        </section>
      </div>
    </div>
  );
}
