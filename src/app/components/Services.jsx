"use client";

import { motion } from "framer-motion";

const services = [
  {
    title: "UI/UX Design",
    desc: "I design clean, intuitive, and user-focused interfaces that improve usability and engagement. From wireframes to high-fidelity designs, I create experiences that feel seamless and modern.",
  },
  {
    title: "Web Development",
    desc: "I build fast, responsive, and scalable web applications using modern technologies like React and Tailwind. My focus is on performance, clean code, and real-world usability.",
  },
  {
    title: "Automation & AI Workflows",
    desc: "I design and develop automation systems using tools like n8n to streamline workflows, reduce manual effort, and improve efficiency. From API integrations to AI-powered decision systems, I build smart automation solutions.",
  },
  {
    title: "MVP Development",
    desc: "I build minimum viable products (MVPs) for startups and individuals, helping them quickly validate ideas and launch functional products with clean design and solid performance.",
  }
];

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

export default function Services() {
  return (
    <section id="services" className="relative py-28 px-6 bg-black text-white">
      <div className="absolute inset-0 bg-gradient-to-b from-yellow-400/10 to-transparent blur-3xl opacity-20" />
      <div className="relative z-10 max-w-6xl mx-auto text-center">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-4xl md:text-5xl font-semibold tracking-tight"
        >
          What I Do
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-gray-400 mt-4 leading-relaxed max-w-2xl mx-auto"
        >
          I help businesses and startups build modern, high-performing digital products.
        </motion.p>
        <motion.div
          initial="hidden"
          whileInView="show"
          variants={containerVariants}
          viewport={{ once: true, margin: "-100px" }}
          className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8"
        >
          {services.map((service, i) => (
            <motion.div
              key={i}
              variants={itemVariants}
              whileHover={{ scale: 1.03, rotateX: 2, rotateY: -2 }}
              whileTap={{ scale: 0.97 }}
              style={{ perspective: 1200 }}
              className="p-6 rounded-2xl bg-white/5 backdrop-blur-md border border-white/10 hover:border-blue-400/30 transition duration-300 cursor-pointer shadow-lg shadow-blue-500/5 hover:shadow-[0_0_30px_rgba(59,130,246,0.2)]"
            >
              <h3 className="text-xl font-semibold mb-3">
                {service.title}
              </h3>
              <p className="text-gray-400 text-sm">
                {service.desc}
              </p>
            </motion.div>
          ))}
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.3 }}
          viewport={{ once: true, margin: "-100px" }}
          className="mt-12"
        >
          <motion.a
            href="/#contact"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex rounded-full px-6 py-3 bg-gradient-to-r from-yellow-400 to-amber-500 transition duration-300 font-medium shadow-lg shadow-yellow-500/10 hover:shadow-[0_0_30px_rgba(255,200,0,0.4)]"
          >
            Work With Me
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}