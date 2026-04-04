"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";

interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  tags: string[];
  link: string;
}

const projects: Project[] = [
  {
    id: 1,
    title: "Santhya Infotech Website",
    description:
      "This website represents an AI-powered digital marketing company providing SEO, PPC, social media marketing, and e-commerce growth solutions.",
    image: "/Santhya-infotech.svg",
    tags: ["WordPress", "PHP", "CSS", "JavaScript"],
    link: "https://www.santhyainfotech.com/",
  },
  {
    id: 2,
    title: "MonkeyLinks Blog Platform",
    description:
      "MonkeyLinks is a digital marketing & SEO agency website that offers services like link building, guest posting, PPC, and digital PR to improve website rankings and traffic.",
    image: "/monkeylinks.webp",
    tags: ["Elementor", "PHP", "jQuery", "Ajax"],
    link: "https://monkeylinks.io/",
  },
  {
    id: 3,
    title: "Metlonyx Jewellery Service Website",
    description:
      "This website is a jewellery-based service brand, focusing on custom jewellery design, manufacturing, and B2B services rather than direct online selling. It highlights craftsmanship, premium design, and client-based production.",
    image: "/metlonyx.webp",
    tags: ["Elementor", "Wordpress", "AJAX", "jQuery"],
    link: "https://www.metalonyx.com/",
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
    <section className="relative py-32 px-6 sm:px-8" id="projects">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-600/5 to-transparent pointer-events-none"></div>

      <div className="relative w-full max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-6 mb-20"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <span className="text-blue-500 font-bold tracking-widest uppercase text-xs mb-3 block">
              Selected Work
            </span>
            <h2 className="text-4xl sm:text-5xl lg:text-5xl font-extrabold tracking-tight text-white">
              Featured Projects
            </h2>
          </motion.div>
          <motion.a
            className="text-cyan-400 font-bold text-xs sm:text-sm tracking-widest uppercase flex items-center gap-2 hover:gap-3 transition-all"
            href="#"
            whileHover={{ x: 5 }}
          >
            SEE ALL PROJECTS <span className="text-lg">→</span>
          </motion.a>
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {projects.map((project) => (
            <motion.div
              key={project.id}
              variants={itemVariants}
              className="group relative bg-slate-900/40 rounded-2xl overflow-hidden border border-slate-700/50 hover:border-blue-500/40 transition-all duration-500"
              onHoverStart={() => setHoveredId(project.id)}
              onHoverEnd={() => setHoveredId(null)}
              whileHover={{ y: -8, boxShadow: "0 25px 50px rgba(0, 102, 255, 0.15)" }}
            >
              {/* Image Container */}
              <div className="relative h-52 bg-gradient-to-br from-blue-900/40 to-cyan-900/30 overflow-hidden flex items-center justify-center">
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full h-full flex items-center justify-center p-6 z-10 relative"
                >
                  <Image
                    src={project.image}
                    alt={project.title}
                    width={180}
                    height={180}
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
                    priority={project.id === 1}
                  />
                </a>
              </div>

              {/* Content Section */}
              <div className="p-6 sm:p-8">
                {/* Tag */}
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-cyan-400 text-[11px] uppercase font-bold tracking-widest">
                    {project.tags.join(" | ")}
                  </span>
                </div>

                {/* Title */}
                <motion.a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-400 text-xs font-bold uppercase flex items-center gap-2 hover:text-blue-300 transition-colors hover:gap-3"
                  whileHover={{ x: 3 }}
                >
                  <h3 className="text-lg sm:text-xl font-bold text-white mb-3 group-hover:text-cyan-400 transition-colors">
                    {project.title}
                  </h3>
                </motion.a>

                {/* Description */}
                <p className="text-slate-400 text-sm mb-6 line-clamp-2 leading-relaxed">
                  {project.description}
                </p>

                {/* CTA Link */}
                <motion.div>
                  <motion.a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-400 text-xs font-bold uppercase flex items-center gap-2 hover:text-blue-300 transition-colors hover:gap-3"
                    whileHover={{ x: 3 }}
                  >
                    LIVE DEMO <span>→</span>
                  </motion.a>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
