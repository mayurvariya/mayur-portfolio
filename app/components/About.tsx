"use client";

import { motion } from "framer-motion";

export default function About() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section className="relative py-32 px-6 sm:px-8" id="about">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-600/5 to-transparent pointer-events-none"></div>

      <div className="relative w-full max-w-7xl mx-auto">
        <motion.div
          className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {/* Left Column */}
          <motion.div variants={itemVariants} className="space-y-6">
            {/* Heading */}
            <motion.h2
              className="text-4xl sm:text-5xl lg:text-5xl font-extrabold tracking-tight text-white leading-[1.2]"
              variants={itemVariants}
            >
              Building Scalable<span className="gradient-text">Digital Experiences</span>
            </motion.h2>

            {/* Description */}
            <motion.p
              variants={itemVariants}
              className="text-slate-300 text-base sm:text-lg leading-relaxed font-light max-w-xl"
            >
              I design and develop high-performance digital products that are not only visually engaging but also optimized for speed, scalability, and conversions. With experience across modern stacks and CMS platforms, I help businesses improve user experience, boost performance, and build reliable systems that scale.
            </motion.p>

            {/* Stats Grid */}
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid grid-cols-3 gap-4 pt-4"
            >
              {[
                { label: "Projects Delivered", value: "10+" },
                { label: "Technologies Mastered", value: "10+" },
                { label: "Client Satisfaction", value: "100%" },
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  whileHover={{ y: -4, boxShadow: "0 20px 40px rgba(0, 102, 255, 0.1)" }}
                  className="relative p-6 rounded-2xl border border-slate-700/40 bg-slate-900/50 backdrop-blur-sm transition-all duration-300 hover:border-blue-500/30 group"
                >
                  {/* Left border accent */}
                  <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-cyan-400 to-blue-500 rounded-l-4xl"></div>

                  <span className="text-3xl sm:text-4xl font-black text-white block mb-2">{stat.value}</span>
                  <span className="text-slate-400 text-[11px] uppercase tracking-widest font-semibold">{stat.label}</span>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right Column */}
          <motion.div variants={itemVariants} className="flex flex-col justify-start pt-8 lg:pt-0 space-y-6 lg:space-y-8">
            {/* Core Philosophy Card */}
            <motion.div
              className="relative group"
              whileHover={{ y: -6 }}
              transition={{ duration: 0.3 }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 to-cyan-600/10 rounded-3xl blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

              <div className="relative p-8 sm:p-10 rounded-3xl border border-slate-700/40 bg-gradient-to-br from-slate-900/60 to-slate-900/30 backdrop-blur-xl hover:border-blue-500/30 transition-all duration-300">
                {/* Header */}
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center">
                    <span className="text-xs">✨</span>
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight">
                    Core Philosophy
                  </h3>
                </div>

                {/* Quote */}
                <p className="text-slate-300 text-sm sm:text-base leading-relaxed italic font-light">
                  “I believe great products are built at the intersection of performance, scalability, and user experience. Every line of code I write is focused on delivering real-world impact, not just visuals.”
                </p>
              </div>
            </motion.div>

            {/* Full Stack Expertise Card */}
            <motion.div
              className="relative group"
              whileHover={{ y: -6 }}
              transition={{ duration: 0.3 }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 to-cyan-600/10 rounded-3xl blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

              <div className="relative p-8 sm:p-10 rounded-3xl border border-slate-700/40 bg-gradient-to-br from-slate-900/60 to-slate-900/30 backdrop-blur-xl hover:border-blue-500/30 transition-all duration-300">
                {/* Header */}
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center">
                    <span className="text-xs">💻</span>
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight">
                    Full Stack Expertise
                  </h3>
                </div>

                {/* Description */}
                <p className="text-slate-300 text-sm sm:text-base leading-relaxed italic font-light">
                  "From dynamic frontends to secure and efficient backend systems, I build complete solutions that ensure smooth performance and excellent user experience across all platforms."
                </p>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
