"use client";

import { motion } from "framer-motion";

interface SkillItem {
  name: string;
  percentage: number;
}

interface SkillCategory {
  title: string;
  icon: string;
  skills: SkillItem[];
  color: string;
}

const skillCategories: SkillCategory[] = [
  {
    title: "Frontend",
    icon: "🎨",
    color: "from-blue-500 to-cyan-500",
    skills: [
      { name: "React.js", percentage: 75 },
      { name: "Next.js", percentage: 85 },
      { name: "Tailwind CSS", percentage: 95 },
    ],
  },
  {
    title: "CMS",
    icon: "🔧",
    color: "from-orange-500 to-red-500",
    skills: [
      { name: "WordPress", percentage: 90 },
      { name: "ACF / PHP", percentage: 80 },
      { name: "Theme Development", percentage: 75 },
    ],
  },
  {
    title: "Backend",
    icon: "⚙️",
    color: "from-purple-500 to-pink-500",
    skills: [
      { name: "Node.js", percentage: 70 },
      { name: "MySQL", percentage: 85 },
      { name: "REST APIs", percentage: 75 },
    ],
  },
  {
    title: "Tools",
    icon: "🛠️",
    color: "from-green-500 to-emerald-500",
    skills: [
      { name: "Git", percentage: 80 },
      { name: "NPM", percentage: 85 },
      { name: "Responsive Design", percentage: 80 },
    ],
  },
];

export default function Skills() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <section className="relative py-32 px-6 sm:px-8" id="skills">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-600/5 to-transparent pointer-events-none"></div>
      
      <div className="relative w-full max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          className="mb-20"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <motion.p 
            className="text-cyan-400 font-bold tracking-widest uppercase text-xs mb-4"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            My Arsenal
          </motion.p>
          <motion.h2 
            className="text-4xl sm:text-5xl lg:text-5xl font-extrabold tracking-tight text-white"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Technical Proficiencies
          </motion.h2>
        </motion.div>

        {/* Skills Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {skillCategories.map((category, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              whileHover={{ 
                y: -8,
                boxShadow: "0 25px 50px rgba(0, 102, 255, 0.15)",
              }}
              className="group relative"
            >
              {/* Card background with gradient hover effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-600/10 to-cyan-600/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-xl"></div>
              
              {/* Card container */}
              <div className="relative p-8 rounded-2xl border border-slate-700/50 bg-slate-900/40 backdrop-blur-sm hover:border-blue-500/40 transition-all duration-300">
                
                {/* Category Title */}
                <div className="mb-8 pb-6 border-b border-slate-700/30">
                  <motion.h3
                    className="text-cyan-400 text-sm font-bold uppercase tracking-widest"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                  >
                    {category.title}
                  </motion.h3>
                </div>

                {/* Skills List */}
                <motion.div
                  className="space-y-8"
                  variants={containerVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                >
                  {category.skills.map((skill, skillIndex) => (
                    <motion.div key={skillIndex} variants={cardVariants}>
                      {/* Skill Name and Percentage */}
                      <div className="flex justify-between items-center mb-3">
                        <span className="text-slate-200 text-sm font-medium">
                          {skill.name}
                        </span>
                        <motion.span
                          className="text-cyan-400 font-bold text-sm"
                          initial={{ opacity: 0 }}
                          whileInView={{ opacity: 1 }}
                          viewport={{ once: true }}
                        >
                          {skill.percentage}%
                        </motion.span>
                      </div>

                      {/* Progress Bar */}
                      <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden border border-slate-700/50">
                        <motion.div
                          className={`h-full bg-gradient-to-r ${category.color} rounded-full shadow-lg`}
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.percentage}%` }}
                          transition={{
                            duration: 1.4,
                            ease: "easeOut",
                            delay: skillIndex * 0.15,
                          }}
                          viewport={{ once: true }}
                          style={{
                            boxShadow: `0 0 20px ${
                              category.color.includes('blue') ? 'rgba(59, 130, 246, 0.5)' : 
                              category.color.includes('orange') ? 'rgba(249, 115, 22, 0.5)' :
                              category.color.includes('purple') ? 'rgba(168, 85, 247, 0.5)' :
                              'rgba(34, 197, 94, 0.5)'
                            }`
                          }}
                        />
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
