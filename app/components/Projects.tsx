"use client";

import { motion } from "framer-motion";
import { useState } from "react";

interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  tags: string[];
  link: string;
  github: string;
}

const projects: Project[] = [
  {
    id: 1,
    title: "WordPress Custom Website",
    description:
      "Fully responsive WordPress website with custom theme development, optimization for performance, and SEO implementation for better search rankings.",
    image: "🌐",
    tags: ["WordPress", "PHP", "CSS", "JavaScript", "MySQL"],
    link: "https://example.com/wordpress-site",
    github: "https://github.com/example/wordpress-theme",
  },
  {
    id: 2,
    title: "E-Commerce Store",
    description:
      "Full-stack e-commerce platform built with Laravel backend and React frontend. Features product catalog, shopping cart, and payment integration.",
    image: "🛍️",
    tags: ["React.js", "Laravel", "MySQL", "REST APIs"],
    link: "https://example.com/ecommerce",
    github: "https://github.com/example/ecommerce",
  },
  {
    id: 3,
    title: "Dynamic Web Application",
    description:
      "Interactive web application built with jQuery and AJAX for real-time data fetching, dynamic form submissions, and smooth user interactions.",
    image: "⚡",
    tags: ["JavaScript", "jQuery", "AJAX", "HTML/CSS"],
    link: "https://example.com/web-app",
    github: "https://github.com/example/web-app",
  },
  {
    id: 4,
    title: "Landing Page Builder",
    description:
      "GoBuilder-based landing page project with conversion optimization, responsive design, and integration with email marketing tools.",
    image: "🎨",
    tags: ["GoBuilder", "HTML", "CSS", "Responsive Design"],
    link: "https://example.com/landing-page",
    github: "https://github.com/example/landing-page",
  },
  {
    id: 5,
    title: "Developer Portfolio",
    description:
      "Modern portfolio website built with Next.js showcasing projects with smooth animations, responsive design, and optimized performance.",
    image: "💼",
    tags: ["Next.js", "React", "Tailwind CSS", "Framer Motion"],
    link: "https://example.com/portfolio",
    github: "https://github.com/example/portfolio",
  },
];

export default function Projects() {
  const [hoveredId, setHoveredId] = useState<number | null>(null);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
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
    <section className="py-24 bg-slate-900/50" id="projects">
      <div className="max-w-7xl mx-auto px-8">
        <motion.div
          className="flex flex-col md:flex-row justify-between items-end mb-16 gap-4"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <span className="text-blue-500 font-bold tracking-widest uppercase text-xs mb-2 block">
              Selected Work
            </span>
            <h2 className="text-4xl font-extrabold tracking-tighter text-white">
              Featured Projects
            </h2>
          </motion.div>
          <motion.a
            className="text-cyan-400 font-bold text-sm tracking-widest uppercase flex items-center gap-2 hover:translate-x-2 transition-transform"
            href="#"
            whileHover={{ x: 5 }}
          >
            SEE ALL PROJECTS →
          </motion.a>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {projects.map((project) => (
            <motion.div
              key={project.id}
              variants={itemVariants}
              className="group relative bg-slate-900/50 rounded-2xl overflow-hidden border border-slate-700/50 hover:border-slate-600 transition-all duration-500"
              onHoverStart={() => setHoveredId(project.id)}
              onHoverEnd={() => setHoveredId(null)}
            >
              <div className="relative h-48 bg-gradient-to-br from-blue-900/50 to-cyan-900/50 overflow-hidden flex items-center justify-center">
                <motion.div
                  className="text-7xl"
                  animate={{
                    scale: hoveredId === project.id ? 1.2 : 1,
                    rotate: hoveredId === project.id ? 5 : 0,
                  }}
                  transition={{ duration: 0.3 }}
                >
                  {project.image}
                </motion.div>

                <motion.div
                  className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  initial={false}
                />
              </div>

              <div className="p-8">
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-cyan-400 text-sm">✨</span>
                  <span className="text-slate-400 text-[10px] uppercase font-bold tracking-widest">
                    {project.tags[0]}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-cyan-400 transition-colors">
                  {project.title}
                </h3>

                <p className="text-slate-400 text-sm mb-6 line-clamp-2">
                  {project.description}
                </p>

                <motion.div className="flex items-center gap-6">
                  <motion.a
                    href={project.link}
                    className="text-blue-500 text-xs font-bold uppercase flex items-center gap-1 hover:text-blue-400 transition-colors"
                    whileHover={{ x: 3 }}
                  >
                    LIVE DEMO →
                  </motion.a>
                  <motion.a
                    href={project.github}
                    className="text-slate-400 text-xs font-bold uppercase flex items-center gap-1 hover:text-white transition-colors"
                    whileHover={{ x: 3 }}
                  >
                    GITHUB →
                  </motion.a>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          variants={itemVariants}
          className="flex justify-center mt-12"
        >
          <motion.a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-4 border-2 border-blue-600 text-blue-400 hover:bg-blue-600 hover:text-white rounded-full font-semibold text-lg transition-all duration-300"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            View More Projects on GitHub
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
