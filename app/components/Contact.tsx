"use client";

import { motion } from "framer-motion";
import { useState } from "react";

interface FormData {
  name: string;
  email: string;
  message: string;
}

export default function Contact() {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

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

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // In a real app, you would send this data to a server
    console.log("Form submitted:", formData);
    setSubmitted(true);
    setFormData({ name: "", email: "", message: "" });
    setTimeout(() => setSubmitted(false), 3000);
  };

  const socialLinks = [
    {
      name: "GitHub",
      icon: "🐙",
      link: "https://github.com",
      color: "from-gray-600 to-gray-800",
    },
    {
      name: "LinkedIn",
      icon: "💼",
      link: "https://linkedin.com",
      color: "from-blue-600 to-blue-800",
    },
    {
      name: "Twitter",
      icon: "𝕏",
      link: "https://twitter.com",
      color: "from-gray-600 to-gray-800",
    },
    {
      name: "Email",
      icon: "✉️",
      link: "mailto:mvariya35@gmail.com",
      color: "from-red-600 to-pink-600",
    },
  ];

  return (
    <section className="py-24" id="contact">
      <div className="max-w-7xl mx-auto px-8">
        <motion.div
          className="grid grid-cols-1 lg:grid-cols-2 gap-20"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {/* Contact Form */}
          <motion.div variants={itemVariants} className="bg-slate-900/50 p-10 rounded-3xl border border-slate-700/30">
            <h2 className="text-3xl font-extrabold text-white mb-8 tracking-tight">
              Let's <span className="text-cyan-400">Talk</span>
            </h2>
            <motion.form
              onSubmit={handleSubmit}
              className="space-y-6"
              variants={containerVariants}
            >
              {/* Name Field */}
              <motion.div variants={itemVariants} className="space-y-2">
                <label htmlFor="name" className="text-slate-300 text-sm font-medium">Full Name</label>
                <motion.input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="John Doe"
                  className="w-full bg-slate-800/50 border-none rounded-lg p-4 focus:ring-2 focus:ring-blue-500/50 text-white placeholder:text-slate-500 transition-all"
                  whileFocus={{ scale: 1.02 }}
                />
              </motion.div>

              {/* Email Field */}
              <motion.div variants={itemVariants} className="space-y-2">
                <label htmlFor="email" className="text-slate-300 text-sm font-medium">Email Address</label>
                <motion.input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="hello@domain.com"
                  className="w-full bg-slate-800/50 border-none rounded-lg p-4 focus:ring-2 focus:ring-blue-500/50 text-white placeholder:text-slate-500 transition-all"
                  whileFocus={{ scale: 1.02 }}
                />
              </motion.div>

              {/* Message Field */}
              <motion.div variants={itemVariants} className="space-y-2">
                <label htmlFor="message" className="text-slate-300 text-sm font-medium">Message</label>
                <motion.textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  placeholder="How can I help you?"
                  rows={4}
                  className="w-full bg-slate-800/50 border-none rounded-lg p-4 focus:ring-2 focus:ring-blue-500/50 text-white placeholder:text-slate-500 transition-all resize-none"
                  whileFocus={{ scale: 1.02 }}
                />
              </motion.div>

              {/* Submit Button */}
              <motion.button
                type="submit"
                className="w-full bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-bold py-4 rounded-xl hover:scale-[1.02] transition-transform active:scale-95"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.95 }}
              >
                Send Message
              </motion.button>

              {/* Success Message */}
              <motion.div
                animate={{
                  opacity: submitted ? 1 : 0,
                  y: submitted ? 0 : -10,
                }}
                transition={{ duration: 0.3 }}
                className="text-center text-green-400 text-sm"
              >
                {submitted && "✓ Message sent successfully!"}
              </motion.div>
            </motion.form>
          </motion.div>

          {/* Contact Info */}
          <motion.div variants={itemVariants} className="flex flex-col justify-center">
            <motion.div className="mb-12" variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <h3 className="text-slate-400 text-xs uppercase tracking-widest font-bold mb-4">Contact Details</h3>
              <motion.div className="space-y-8" variants={containerVariants}>
                {[
                  { icon: "✉️", label: "Email", value: "mvariya35@gmail.com" },
                  { icon: "📍", label: "Location", value: "Surat, Gujarat, India" },
                ].map((item, index) => (
                  <motion.div key={index} variants={itemVariants} className="flex items-center gap-6">
                    <div className="w-12 h-12 rounded-full bg-slate-800/50 flex items-center justify-center text-lg">
                      {item.icon}
                    </div>
                    <div>
                      <p className="text-slate-500 text-xs uppercase tracking-tighter">{item.label}</p>
                      <p className="text-white font-bold">{item.value}</p>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>

            <motion.div variants={itemVariants}>
              <h3 className="text-slate-400 text-xs uppercase tracking-widest font-bold mb-6">Digital Footprint</h3>
              <div className="flex gap-4">
                {[
                  { icon: "🐙", label: "GitHub", link: "https://github.com" },
                  { icon: "💼", label: "LinkedIn", link: "https://linkedin.com" },
                  { icon: "𝕏", label: "Twitter", link: "https://twitter.com" },
                  { icon: "✉️", label: "Email", link: "mailto:hello@mayur.dev" },
                ].map((social, index) => (
                  <motion.a
                    key={index}
                    href={social.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 rounded-xl bg-slate-800/50 flex items-center justify-center text-lg hover:bg-blue-600/20 transition-all"
                    whileHover={{ scale: 1.1 }}
                  >
                    {social.icon}
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
