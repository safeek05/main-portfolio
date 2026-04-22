"use client";

import { motion } from "framer-motion";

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

export default function CampusCartCaseStudy() {
  return (
    <div className="min-h-screen bg-black text-white relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-orange-600/5 via-orange-600/3 to-transparent blur-3xl opacity-50" />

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
                <a
                  href="/"
                  className="inline-flex items-center text-gray-400 hover:text-white transition-colors duration-300 mb-6"
                >
                  ← Back to Portfolio
                </a>
              </div>
              <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-white to-orange-600 bg-clip-text text-transparent">
                Campus Cart — Smart Campus Food Ordering
              </h1>
              <p className="text-xl text-gray-400 mb-8 max-w-2xl mx-auto">
                Order food on campus without standing in line.
              </p>

              <div className="flex flex-wrap justify-center gap-8 mb-12 text-sm text-gray-500">
                <div>
                  <span className="text-orange-600 font-semibold">Role:</span> Product Design & Development
                </div>
                <div>
                  <span className="text-orange-600 font-semibold">Tools:</span> React, Tailwind, Figma
                </div>
                <div>
                  <span className="text-orange-600 font-semibold">Duration:</span> 3 Months
                </div>
              </div>

              <motion.a
                href="/#contact"
                className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-orange-600 to-orange-700 rounded-full font-semibold hover:scale-105 hover:shadow-lg hover:shadow-orange-600/20 transition duration-300"
                whileHover={{ scale: 1.05 }}
              >
                Start a Project
              </motion.a>
            </motion.div>
          </div>
        </section>

        {/* Problem Section */}
        <section id="problem" className="py-24 px-6">
          <div className="max-w-6xl mx-auto">
            <motion.h2
              className="text-3xl md:text-4xl font-bold text-center mb-16"
              {...fadeInUp}
            >
              The Problem
            </motion.h2>

            <motion.div
              className="grid md:grid-cols-2 gap-12"
              variants={staggerContainer}
              initial="initial"
              animate="animate"
            >
              {/* Students */}
              <motion.div
                className="bg-white/5 backdrop-blur-md rounded-2xl p-8 border border-white/10"
                variants={fadeInUp}
              >
                <h3 className="text-2xl font-semibold mb-6 text-orange-600">👨‍🎓 Students Face</h3>
                <ul className="space-y-4 text-gray-300">
                  <li className="flex items-start gap-3">
                    <span className="text-orange-600 mt-1">•</span>
                    Long queues during breaks
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-orange-600 mt-1">•</span>
                    Time wasted waiting for food
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-orange-600 mt-1">•</span>
                    No order tracking
                  </li>
                </ul>
              </motion.div>

              {/* Vendors */}
              <motion.div
                className="bg-white/5 backdrop-blur-md rounded-2xl p-8 border border-white/10"
                variants={fadeInUp}
              >
                <h3 className="text-2xl font-semibold mb-6 text-orange-600">🧑‍🍳 Vendors Face</h3>
                <ul className="space-y-4 text-gray-300">
                  <li className="flex items-start gap-3">
                    <span className="text-orange-600 mt-1">•</span>
                    Order confusion and mismanagement
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-orange-600 mt-1">•</span>
                    Payment issues and fraud
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-orange-600 mt-1">•</span>
                    No structured tracking system
                  </li>
                </ul>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* Solution Section */}
        <section id="solution" className="py-24 px-6">
          <div className="max-w-6xl mx-auto">
            <motion.h2
              className="text-3xl md:text-4xl font-bold text-center mb-16"
              {...fadeInUp}
            >
              A smarter way to order food on campus
            </motion.h2>

            <motion.div
              className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
              variants={staggerContainer}
              initial="initial"
              animate="animate"
            >
              {[
                { icon: "📅", title: "Pre-order System", desc: "Order ahead to skip queues" },
                { icon: "🔔", title: "Real-time Tracking", desc: "Know when food is ready" },
                { icon: "💳", title: "Verified Payments", desc: "Secure, fraud-free transactions" },
                { icon: "📊", title: "Vendor Dashboard", desc: "Manage orders efficiently" }
              ].map((feature, index) => (
                <motion.div
                  key={index}
                  className="bg-white/5 backdrop-blur-md rounded-2xl p-6 border border-white/10 hover:border-orange-600/30 hover:scale-105 transition duration-300 text-center"
                  variants={fadeInUp}
                >
                  <div className="text-4xl mb-4">{feature.icon}</div>
                  <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                  <p className="text-gray-400 text-sm">{feature.desc}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* User Flow Section */}
        <section id="flow" className="py-24 px-6">
          <div className="max-w-6xl mx-auto">
            <motion.h2
              className="text-3xl md:text-4xl font-bold text-center mb-16"
              {...fadeInUp}
            >
              User Flow
            </motion.h2>

            <motion.div
              className="space-y-12"
              variants={staggerContainer}
              initial="initial"
              animate="animate"
            >
              {/* Student Flow */}
              <motion.div
                className="bg-white/5 backdrop-blur-md rounded-2xl p-8 border border-white/10"
                variants={fadeInUp}
              >
                <h3 className="text-xl font-semibold mb-6 text-orange-600">👨‍🎓 Student Flow</h3>
                <div className="flex flex-wrap justify-center gap-4 text-center">
                  {["Login", "Browse", "Order", "Track", "Pickup"].map((step, index) => (
                    <div key={index} className="flex items-center">
                      <div className="bg-orange-600/20 text-orange-600 px-4 py-2 rounded-full font-semibold">
                        {step}
                      </div>
                      {index < 4 && <span className="mx-4 text-gray-500">→</span>}
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Vendor Flow */}
              <motion.div
                className="bg-white/5 backdrop-blur-md rounded-2xl p-8 border border-white/10"
                variants={fadeInUp}
              >
                <h3 className="text-xl font-semibold mb-6 text-orange-600">🧑‍🍳 Vendor Flow</h3>
                <div className="flex flex-wrap justify-center gap-4 text-center">
                  {["Receive", "Prepare", "Update", "Deliver"].map((step, index) => (
                    <div key={index} className="flex items-center">
                      <div className="bg-orange-600/20 text-orange-600 px-4 py-2 rounded-full font-semibold">
                        {step}
                      </div>
                      {index < 3 && <span className="mx-4 text-gray-500">→</span>}
                    </div>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* UI Showcase Section */}
        <section id="showcase" className="py-24 px-6">
          <div className="max-w-6xl mx-auto">
            <motion.h2
              className="text-3xl md:text-4xl font-bold text-center mb-16"
              {...fadeInUp}
            >
              UI Showcase
            </motion.h2>

            <motion.div
              className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
              variants={staggerContainer}
              initial="initial"
              animate="animate"
            >
              {[
                { title: "Login Screen", desc: "Simple authentication for students and vendors", image: "/projects/campus-cart/login.jpeg" },
                { title: "Food Discovery", desc: "Swipe-based menu browsing", image: "/projects/campus-cart/discovery.svg" },
                { title: "Order Tracking", desc: "Real-time status updates", image: "/projects/campus-cart/tracking.svg" },
                { title: "Vendor Dashboard", desc: "Order management interface", image: "/projects/campus-cart/dashboard.jpeg" },
                { title: "Home", desc: "Seamless UI flow", image: "/projects/campus-cart/home.jpeg" },
                { title: "Menu Management", desc: "Vendor menu editing", image: "/projects/campus-cart/menu.svg" }
              ].map((item, index) => (
                <motion.div
                  key={index}
                  className="group bg-white/5 backdrop-blur-md rounded-2xl p-6 border border-white/10 hover:border-orange-600/30 hover:scale-105 transition duration-300"
                  variants={fadeInUp}
                >
                  <div className="overflow-hidden rounded-xl mb-4 h-48">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                    />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                  <p className="text-gray-400 text-sm">{item.desc}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Impact Section */}
        <section id="impact" className="py-24 px-6">
          <div className="max-w-6xl mx-auto text-center">
            <motion.h2
              className="text-3xl md:text-4xl font-bold mb-16"
              {...fadeInUp}
            >
              Impact
            </motion.h2>

            <motion.div
              className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
              variants={staggerContainer}
              initial="initial"
              animate="animate"
            >
              {[
                { metric: "10–20 mins", desc: "Saved per student daily" },
                { metric: "Crowd Chaos", desc: "Significantly reduced" },
                { metric: "Vendor Losses", desc: "Prevented through verification" },
                { metric: "Efficiency", desc: "Improved for all users" }
              ].map((item, index) => (
                <motion.div
                  key={index}
                  className="bg-white/5 backdrop-blur-md rounded-2xl p-8 border border-white/10 hover:border-orange-600/30 transition duration-300"
                  variants={fadeInUp}
                >
                  <div className="text-3xl font-bold text-orange-600 mb-2">{item.metric}</div>
                  <p className="text-gray-400">{item.desc}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* My Role Section */}
        <section id="role" className="py-24 px-6">
          <div className="max-w-4xl mx-auto text-center">
            <motion.h2
              className="text-3xl md:text-4xl font-bold mb-8"
              {...fadeInUp}
            >
              My Role
            </motion.h2>

            <motion.p
              className="text-lg text-gray-400 leading-relaxed"
              {...fadeInUp}
            >
              I handled product ideation, UI/UX design, and frontend development using React and Tailwind CSS. This project taught me the importance of understanding real user problems and creating simple, effective solutions.
            </motion.p>
          </div>
        </section>

        {/* Final CTA Section */}
        <section className="py-24 px-6">
          <div className="max-w-4xl mx-auto text-center">
            <motion.h2
              className="text-3xl md:text-4xl font-bold mb-8"
              {...fadeInUp}
            >
              Have a similar idea? Let's build it.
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