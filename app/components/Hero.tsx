"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import Image from "next/image";

export default function Hero() {
  const [isHovering, setIsHovering] = useState(false);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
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
    <section className="relative min-h-screen flex items-center justify-center py-20 px-6 sm:px-8 xl:px-0" id="hero">
      <div className="w-full max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Text Content */}
          <motion.div
            className="lg:col-span-7 relative z-10"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {/* Background Glow Decor */}
            <div className="absolute -top-40 -left-40 w-80 h-80 bg-blue-600/15 rounded-full blur-[120px] pointer-events-none -z-10"></div>
            
            <motion.span
              variants={itemVariants}
              className="text-cyan-400 font-bold tracking-widest uppercase text-xs mb-4"
            >
              Based in India
            </motion.span>
            
            <motion.h1
              variants={itemVariants}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-8"
            >
              Hi, I'm 
              <br />
              <span className="gradient-text font-extrabold">Mayur Variya</span>,
              <br />
              Full Stack Developer
            </motion.h1>
            
            <motion.p
              variants={itemVariants}
              className="text-slate-300 text-base sm:text-lg md:text-lg max-w-2xl mb-8 leading-relaxed font-light"
            >
              I build fast, scalable, and SEO-optimized web applications using React, Next.js, Node.js, and modern CMS platforms like WordPress and Shopify.
            </motion.p>
            <motion.p
              variants={itemVariants}
              className="text-slate-300 text-base sm:text-lg md:text-lg max-w-2xl mb-8 leading-relaxed font-light"
            >
              Helping startups & businesses turn ideas into impactful digital products.
            </motion.p>
            
            <motion.div
              variants={itemVariants}
              className="flex flex-wrap gap-4"
            >
              <motion.a
                href="#projects"
                className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white px-8 py-4 rounded-full font-bold text-sm sm:text-base hover:shadow-[0_0_40px_rgba(59,130,246,0.4)] transition-all duration-300"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                View Projects
              </motion.a>
              
              <motion.a
                href="#contact"
                className="border-2 border-blue-500/40 text-blue-300 px-8 py-4 rounded-full font-bold text-sm sm:text-base hover:border-blue-400 hover:text-blue-200 hover:bg-blue-500/5 transition-all duration-300"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Let's Talk
              </motion.a>
            </motion.div>
          </motion.div>
          
          {/* Hero Image Section */}
          <motion.div
            className="lg:col-span-5 relative group h-96 sm:h-[500px] md:h-[600px] lg:h-[700px]"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.3, type: "spring", stiffness: 80 }}
          >
            {/* Glow Background */}
            <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 to-cyan-600/10 rounded-3xl blur-2xl opacity-0 group-hover:opacity-100 group-hover:from-blue-600/30 group-hover:to-cyan-600/20 transition-opacity duration-500"></div>
            
            {/* Image Container */}
            <div className="relative p-8 sm:p-10 w-full h-full overflow-hidden rounded-3xl border border-slate-700/40 bg-gradient-to-br from-slate-900/60 to-slate-900/30 backdrop-blur-xl hover:border-blue-500/30 transition-all duration-300">
              <Image
                src="/Mayur.png"
                alt="Mayur Variya - Professional Portrait"
                fill
                className="object-cover w-full h-full"
                priority
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              
              {/* Inner glow effect */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent pointer-events-none"></div>
            </div>
            
            {/* Experience Stats Card */}
            <motion.div
              className="absolute -bottom-6 -left-6 bg-slate-900/90 backdrop-blur-xl p-6 rounded-2xl border border-slate-700/60 hidden md:block shadow-2xl z-20"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              whileHover={{ y: -4 }}
            >
              <span className="text-cyan-400 text-4xl font-black block leading-none">2.5+</span>
              <span className="text-slate-400 text-xs uppercase tracking-widest font-semibold mt-2">Years Experience</span>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
