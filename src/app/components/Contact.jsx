"use client";

import { useState } from "react";
import { motion } from "framer-motion";

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export default function Contact() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData(e.target);

    const response = await fetch("https://formspree.io/f/xeevknzd", {
      method: "POST",
      body: formData,
      headers: {
        Accept: "application/json",
      },
    });

    setLoading(false);

    if (response.ok) {
      setSuccess(true);
      e.target.reset();
    } else {
      alert("Something went wrong. Try again.");
    }
  }

  return (
    <section id="contact" className="relative py-28 px-6 bg-black text-white overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-yellow-400/10 to-transparent blur-3xl opacity-20" />
      <div className="max-w-4xl mx-auto text-center">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-4xl md:text-5xl font-semibold mb-6"
        >
          Let's build something great.
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-gray-400 mb-12"
        >
          Have a project in mind or just want to connect? I'm open to freelance work.
        </motion.p>

        {success ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-green-400 text-lg"
          >
             Message sent successfully!
          </motion.div>
        ) : (
          <motion.form
            initial="hidden"
            whileInView="show"
            variants={{
              hidden: {},
              show: {
                transition: {
                  staggerChildren: 0.1,
                },
              },
            }}
            viewport={{ once: true, margin: "-100px" }}
            onSubmit={handleSubmit}
            className="flex flex-col gap-4"
          >

            <motion.input
              variants={itemVariants}
              name="name"
              placeholder="Your Name"
              required
              className="p-3 rounded-lg bg-white/5 border border-white/10 outline-none focus:border-yellow-400/50 focus:ring-2 focus:ring-yellow-400/30 transition duration-200"
            />

            <motion.input
              variants={itemVariants}
              type="email"
              name="email"
              placeholder="Your Email"
              required
              className="p-3 rounded-lg bg-white/5 border border-white/10 outline-none focus:border-yellow-400/50 focus:ring-2 focus:ring-yellow-400/30 transition duration-200"
            />

            <motion.textarea
              variants={itemVariants}
              name="message"
              placeholder="Tell me about your project..."
              rows="4"
              required
              className="p-3 rounded-lg bg-white/5 border border-white/10 outline-none focus:border-yellow-400/50 focus:ring-2 focus:ring-yellow-400/30 transition duration-200 resize-none"
            />

            <motion.button
              variants={itemVariants}
              type="submit"
              disabled={loading}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="mt-4 rounded-full px-6 py-3 bg-gradient-to-r from-yellow-400 to-amber-500 transition duration-300 disabled:opacity-50 shadow-lg shadow-yellow-500/10 hover:shadow-[0_0_30px_rgba(255,200,0,0.4)]"
            >
              {loading ? "Sending..." : "Send Message"}
            </motion.button>

          </motion.form>
        )}

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.3 }}
          viewport={{ once: true, margin: "-100px" }}
          className="mt-10 text-gray-400 text-sm"
        >
          Or reach me directly at:
          <br />
          <span className="text-white">safeekahamed5117@gmail.com</span>
        </motion.div>

      </div>
    </section>
  );
}