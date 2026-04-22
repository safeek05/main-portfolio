"use client";

import { motion } from "framer-motion";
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

export default function WeatherBuddyCaseStudy() {
  return (
    <div className="min-h-screen bg-black text-white relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/5 via-blue-500/3 to-transparent blur-3xl opacity-50" />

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
                  ← Back to Portfolio
                </Link>
              </div>
              <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-white to-cyan-400 bg-clip-text text-transparent">
                Weather Buddy
              </h1>
              <p className="text-xl text-gray-400 mb-8 max-w-2xl mx-auto">
                Will It Rain on My Parade? ✨
              </p>

              <div className="flex flex-wrap justify-center gap-8 mb-12 text-sm text-gray-500">
                <div>
                  <span className="text-cyan-400 font-semibold">Built For:</span> NASA Space Apps
                </div>
                <div>
                  <span className="text-cyan-400 font-semibold">Team:</span> Team Onyxlogic
                </div>
                <div>
                  <span className="text-cyan-400 font-semibold">Year:</span> 2025
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Overview Section */}
        <section className="py-24 px-6">
          <div className="max-w-6xl mx-auto">
            <motion.div
              className="bg-white/5 backdrop-blur-md rounded-2xl p-12 border border-white/10"
              {...fadeInUp}
            >
              <h2 className="text-3xl font-bold mb-6 text-cyan-400">Overview</h2>
              <p className="text-gray-300 text-lg leading-relaxed mb-4">
                Weather Buddy is an intelligent web application designed to help event planners make informed decisions about outdoor activities. By providing real-time weather risk analysis and an AI-powered chatbot companion, it transforms uncertainty into actionable insights.
              </p>
              <p className="text-gray-300 text-lg leading-relaxed">
                Whether you're planning a parade, outdoor wedding, or community event, Weather Buddy predicts weather risks with detailed breakdowns of Heat, Cold, Wind, Rain, and overall Comfort levels.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Problem Section */}
        <section className="py-24 px-6">
          <div className="max-w-6xl mx-auto">
            <motion.h2
              className="text-3xl md:text-4xl font-bold text-center mb-16"
              {...fadeInUp}
            >
              The Problem
            </motion.h2>

            <motion.div
              className="bg-white/5 backdrop-blur-md rounded-2xl p-8 border border-white/10"
              {...fadeInUp}
            >
              <div className="flex items-start gap-6">
                <div className="text-5xl">⛈️</div>
                <div>
                  <h3 className="text-2xl font-semibold mb-4 text-cyan-400">Weather Uncertainty</h3>
                  <p className="text-gray-300 mb-4">
                    Event planners face significant uncertainty when scheduling outdoor activities. Traditional weather forecasts don't provide actionable risk indicators.
                  </p>
                  <ul className="space-y-3 text-gray-300">
                    <li className="flex items-start gap-3">
                      <span className="text-cyan-400 mt-1">•</span>
                      <span>No clear risk metrics for different weather parameters</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-cyan-400 mt-1">•</span>
                      <span>Difficulty assessing cumulative weather impact on events</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-cyan-400 mt-1">•</span>
                      <span>Lack of personalized guidance for event-specific conditions</span>
                    </li>
                  </ul>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Solution Section */}
        <section className="py-24 px-6">
          <div className="max-w-6xl mx-auto">
            <motion.h2
              className="text-3xl md:text-4xl font-bold text-center mb-16"
              {...fadeInUp}
            >
              Our Solution
            </motion.h2>

            <motion.div
              className="grid md:grid-cols-2 gap-8"
              variants={staggerContainer}
              initial="initial"
              animate="animate"
            >
              <motion.div
                className="bg-white/5 backdrop-blur-md rounded-2xl p-8 border border-white/10"
                variants={fadeInUp}
              >
                <h3 className="text-2xl font-semibold mb-4 text-cyan-400">🎯 Weather Risk Analysis</h3>
                <p className="text-gray-300 leading-relaxed">
                  Input your location and event time to receive instant risk assessments. Weather Buddy analyzes multiple factors including temperature extremes, precipitation, wind conditions, and overall comfort levels.
                </p>
              </motion.div>

              <motion.div
                className="bg-white/5 backdrop-blur-md rounded-2xl p-8 border border-white/10"
                variants={fadeInUp}
              >
                <h3 className="text-2xl font-semibold mb-4 text-cyan-400">💬 ChatBuddy AI Assistant</h3>
                <p className="text-gray-300 leading-relaxed">
                  Chat naturally with our AI companion to get weather tips, understand risks, and receive personalized recommendations. ChatBuddy converts complex weather data into conversational insights.
                </p>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-24 px-6">
          <div className="max-w-6xl mx-auto">
            <motion.h2
              className="text-3xl md:text-4xl font-bold text-center mb-16"
              {...fadeInUp}
            >
              Key Features
            </motion.h2>

            <motion.div
              className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
              variants={staggerContainer}
              initial="initial"
              animate="animate"
            >
              {[
                {
                  icon: "🌡️",
                  title: "Heat Risk Analysis",
                  desc: "Detects extreme temperature conditions and heat stress risk"
                },
                {
                  icon: "🌧️",
                  title: "Rain Prediction",
                  desc: "Accurate precipitation probability and intensity forecasts"
                },
                {
                  icon: "💨",
                  title: "Wind Assessment",
                  desc: "Wind speed and direction analysis for outdoor safety"
                },
                {
                  icon: "❄️",
                  title: "Cold Detection",
                  desc: "Identifies freezing risks and cold stress conditions"
                },
                {
                  icon: "😊",
                  title: "Comfort Index",
                  desc: "Overall comfort level based on all weather parameters"
                },
                {
                  icon: "⏰",
                  title: "Hourly Forecast",
                  desc: "Detailed hour-by-hour weather predictions"
                }
              ].map((feature, index) => (
                <motion.div
                  key={index}
                  className="bg-white/5 backdrop-blur-md rounded-2xl p-6 border border-white/10 hover:border-cyan-400/30 hover:scale-105 transition duration-300"
                  variants={fadeInUp}
                >
                  <div className="text-4xl mb-4">{feature.icon}</div>
                  <h3 className="text-lg font-semibold mb-2 text-cyan-300">{feature.title}</h3>
                  <p className="text-gray-400 text-sm">{feature.desc}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* UI Showcase Section */}
        <section className="py-24 px-6">
          <div className="max-w-6xl mx-auto">
            <motion.h2
              className="text-3xl md:text-4xl font-bold text-center mb-16"
              {...fadeInUp}
            >
              UI Experience
            </motion.h2>

            <motion.div
              className="space-y-12"
              variants={staggerContainer}
              initial="initial"
              animate="animate"
            >
              {/* Cover Image */}
              <motion.div
                className="bg-white/5 backdrop-blur-md rounded-2xl p-8 border border-white/10 overflow-hidden"
                variants={fadeInUp}
              >
                <h3 className="text-2xl font-semibold mb-6 text-cyan-400">Weather Input Interface</h3>
                <img
                  src="/projects/weather-buddy/wb2.jpg"
                  alt="Weather Buddy Input Screen"
                  className="w-full h-auto rounded-xl border border-white/10"
                />
              </motion.div>

              {/* Dashboard Image */}
              <motion.div
                className="bg-white/5 backdrop-blur-md rounded-2xl p-8 border border-white/10 overflow-hidden"
                variants={fadeInUp}
              >
                <h3 className="text-2xl font-semibold mb-6 text-cyan-400">Weather Results Dashboard</h3>
                <img
                  src="/projects/weather-buddy/wb1.jpg"
                  alt="Weather Buddy Dashboard"
                  className="w-full h-auto rounded-xl border border-white/10"
                />
              </motion.div>

              {/* Chat Interaction */}
              <motion.div
                variants={fadeInUp}
              >
                <section className="mt-24">
  <h2 className="text-3xl font-semibold mb-4 text-white">
    ChatBuddy Interaction
  </h2>

  <p className="text-gray-400 mb-8 max-w-2xl">
    AI-powered conversational assistant that helps users get instant weather insights and recommendations.
  </p>

  <div className="relative rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md overflow-hidden group">
    
    {/* Glow */}
    <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-purple-500/10 to-transparent blur-2xl opacity-40 group-hover:opacity-60 transition" />

    <img
      src="/projects/weather-buddy/ww.png"  // use your chat image here
      alt="ChatBuddy AI"
      className="relative z-10 w-full rounded-2xl object-cover transition duration-500 group-hover:scale-[1.03]"
    />

    {/* Fake typing indicator (premium feel) */}
    <div className="absolute bottom-4 left-4 bg-black/60 px-4 py-2 rounded-full text-xs text-gray-300 backdrop-blur">
      Typing...
    </div>
  </div>
</section>
              
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* Tech Stack Section */}
        <section className="py-24 px-6">
          <div className="max-w-6xl mx-auto">
            <motion.h2
              className="text-3xl md:text-4xl font-bold text-center mb-16"
              {...fadeInUp}
            >
              Tech Stack
            </motion.h2>

            <motion.div
              className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
              variants={staggerContainer}
              initial="initial"
              animate="animate"
            >
              {[
                { name: "React", desc: "Frontend framework for dynamic UI" },
                { name: "Tailwind CSS", desc: "Utility-first styling framework" },
                { name: "JavaScript", desc: "Core application logic" },
                { name: "Mock APIs", desc: "Backend-ready architecture" },
                { name: "Real-time Updates", desc: "Live weather data synchronization" },
                { name: "Responsive Design", desc: "Mobile and desktop optimization" }
              ].map((tech, index) => (
                <motion.div
                  key={index}
                  className="bg-white/5 backdrop-blur-md rounded-xl p-4 border border-white/10"
                  variants={fadeInUp}
                >
                  <h3 className="font-semibold text-cyan-300 mb-2">{tech.name}</h3>
                  <p className="text-gray-400 text-sm">{tech.desc}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Impact Section */}
        <section className="py-24 px-6">
          <div className="max-w-6xl mx-auto text-center">
            <motion.h2
              className="text-3xl md:text-4xl font-bold mb-16"
              {...fadeInUp}
            >
              Impact & Outcomes
            </motion.h2>

            <motion.div
              className="grid md:grid-cols-3 gap-8"
              variants={staggerContainer}
              initial="initial"
              animate="animate"
            >
              {[
                { metric: "NASA Space Apps", desc: "Official competition submission" },
                { metric: "Real-time Data", desc: "Live weather analysis engine" },
                { metric: "AI-Powered", desc: "ChatBuddy conversational assistance" }
              ].map((item, index) => (
                <motion.div
                  key={index}
                  className="bg-white/5 backdrop-blur-md rounded-2xl p-8 border border-white/10 hover:border-cyan-400/30 transition duration-300"
                  variants={fadeInUp}
                >
                  <div className="text-3xl font-bold text-cyan-400 mb-2">{item.metric}</div>
                  <p className="text-gray-400">{item.desc}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Interested in similar projects?</h2>
            <p className="text-gray-400 mb-8 max-w-2xl mx-auto">
              I'm available for freelance work on innovative AI solutions, weather applications, and NASA Space Apps collaborations.
            </p>
            <Link
              href="/#contact"
              className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full font-semibold hover:scale-105 hover:shadow-lg hover:shadow-cyan-500/20 transition duration-300"
            >
              Start a Project
            </Link>
          </motion.div>
        </section>
      </div>
    </div>
  );
}