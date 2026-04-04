"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";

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
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState(false);

  // Math Captcha state
  const [captcha, setCaptcha] = useState({ num1: 0, num2: 0 });
  const [captchaAnswer, setCaptchaAnswer] = useState("");
  const [captchaError, setCaptchaError] = useState(false);

  useEffect(() => {
    setCaptcha({
      num1: Math.floor(Math.random() * 10) + 1,
      num2: Math.floor(Math.random() * 10) + 1,
    });
  }, []);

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

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    // Check if the math CAPTCHA is correct
    if (parseInt(captchaAnswer) !== captcha.num1 + captcha.num2) {
      setCaptchaError(true);
      return;
    }
    
    setCaptchaError(false);
    setIsSubmitting(true);
    setError(false);

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          // TODO: Replace with your Web3Forms access key
          access_key: "e15ba79e-8c27-4510-af73-e33de08d2762",
          name: formData.name,
          email: formData.email,
          message: formData.message,
        }),
      });

      const result = await response.json();

      if (result.success) {
        setSubmitted(true);
        setFormData({ name: "", email: "", message: "" });
        setCaptchaAnswer(""); 
        setCaptcha({
          num1: Math.floor(Math.random() * 10) + 1,
          num2: Math.floor(Math.random() * 10) + 1,
        }); // Generate new question securely
        setTimeout(() => setSubmitted(false), 3000);
      } else {
        setError(true);
        console.error("Web3Forms Error:", result);
      }
    } catch (err) {
      setError(true);
      console.error("Submission Error:", err);
    } finally {
      setIsSubmitting(false);
    }
  };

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
              Have a project in mind? <br /><span className="text-cyan-400 text-lg">Let’s build something amazing together.</span>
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
                  placeholder="Enter your full name"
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
                  placeholder="hello@gmail.com"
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

              {/* Security Captcha Field */}
              <motion.div variants={itemVariants} className="space-y-2">
                <label htmlFor="captcha" className="text-slate-300 text-sm font-medium">
                  What is {captcha.num1} + {captcha.num2}?
                </label>
                <div className="relative">
                  <motion.input
                    type="text"
                    inputMode="numeric"
                    pattern="[0-9]*"
                    id="captcha"
                    value={captchaAnswer}
                    onChange={(e) => {
                      setCaptchaAnswer(e.target.value);
                      setCaptchaError(false);
                    }}
                    required
                    placeholder="Enter the sum"
                    className={`w-full bg-slate-800/50 border ${captchaError ? 'border-red-500/50 focus:ring-red-500/50' : 'border-none focus:ring-blue-500/50'} rounded-lg p-4 focus:ring-2 text-white placeholder:text-slate-500 transition-all`}
                    whileFocus={{ scale: 1.02 }}
                  />
                  {captchaError && (
                    <span className="absolute right-4 top-1/2 -translate-y-1/2 text-red-400 text-sm font-medium">
                      Incorrect
                    </span>
                  )}
                </div>
              </motion.div>

              {/* Submit Button */}
              <motion.button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-bold py-4 rounded-xl hover:scale-[1.02] transition-transform active:scale-95 disabled:opacity-70 disabled:hover:scale-100 disabled:cursor-not-allowed"
                whileHover={!isSubmitting ? { scale: 1.02 } : {}}
                whileTap={!isSubmitting ? { scale: 0.95 } : {}}
              >
                {isSubmitting ? "Sending..." : "Send Message"}
              </motion.button>

              {/* Forms Status Message */}
              <motion.div
                animate={{
                  opacity: submitted || error ? 1 : 0,
                  y: submitted || error ? 0 : -10,
                }}
                transition={{ duration: 0.3 }}
                className={`text-center text-sm ${error ? "text-red-400" : "text-green-400"}`}
              >
                {submitted && "✓ Message sent successfully!"}
                {error && "✗ Failed to send message. Please try again."}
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
                  {
                    label: "LinkedIn",
                    icon: <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" /></svg>,
                    link: "www.linkedin.com/in/mayur-variya-173229280",
                  },
                  {
                    label: "GitHub",
                    icon: <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" /></svg>,
                    link: "https://github.com/mayurvariya",
                  },
                  {
                    label: "Upwork",
                    icon: <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M17.4,11.37A4.6,4.6,0,0,0,13.6,13.5l-1.43-3.35H9.68v6.52A2.78,2.78,0,0,1,6.9,19.46,2.79,2.79,0,0,1,4.12,16.68V10.15H1.63v6.52A5.28,5.28,0,0,0,6.9,21.95a5.27,5.27,0,0,0,5.27-5.27V12.7L13,14.65v.13A4.59,4.59,0,1,0,17.4,11.37Zm0,7.09A2.49,2.49,0,1,1,19.89,16,2.49,2.49,0,0,1,17.4,18.46Z" /></svg>,
                    link: "https://www.upwork.com/freelancers/~01f0b909853483e1e2",
                  },
                  {
                    label: "Email",
                    icon: <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 12.713l-11.985-9.713h23.97l-11.985 9.713zm0 2.574l-12-9.725v15.438h24v-15.438l-12 9.725z" /></svg>,
                    link: "mailto:mvariya35@gmail.com",
                  },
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
