import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  FaGithub,
  FaLinkedin,
  FaDownload,
  FaEnvelope,
  FaPython,
  FaReact,
  FaDatabase,
} from "react-icons/fa";
import { SiCplusplus } from "react-icons/si";
import { roles, socialLinks } from "../data/portfolioData";
import MagneticButton from "./MagneticButton";
import { fadeUp, slideLeft, slideRight, floatingAnimation } from "../utils/animations";

const floatingIcons = [
  { Icon: FaPython, color: "#3B82F6", x: "-20%", y: "10%", delay: 0 },
  { Icon: FaReact, color: "#06B6D4", x: "110%", y: "20%", delay: 1 },
  { Icon: SiCplusplus, color: "#7C3AED", x: "105%", y: "70%", delay: 2 },
  { Icon: FaDatabase, color: "#3B82F6", x: "-15%", y: "75%", delay: 1.5 },
];

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="home" className="min-h-screen flex items-center pt-28 pb-20">
      <div className="section-container w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div
            variants={slideLeft}
            initial="hidden"
            animate="visible"
            className="space-y-6"
          >
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              transition={{ delay: 0.1 }}
            >
              <span className="inline-block px-4 py-1.5 rounded-full glass text-sm text-gray-300 mb-4">
                Welcome to my portfolio
              </span>
            </motion.div>

            <motion.h1
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              transition={{ delay: 0.2 }}
              className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight"
            >
              Hi, I&apos;m{" "}
              <span className="gradient-text">Kanika Rajput</span>
            </motion.h1>

            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              transition={{ delay: 0.3 }}
              className="h-8 md:h-10"
            >
              <motion.p
                key={roleIndex}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="text-lg md:text-xl text-gray-300 font-medium"
              >
                {roles[roleIndex]}
              </motion.p>
            </motion.div>

            <motion.p
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              transition={{ delay: 0.4 }}
              className="text-gray-400 text-base md:text-lg leading-relaxed max-w-xl"
            >
              Passionate Computer Science student focused on software engineering,
              data structures, web development, and data science. I enjoy building
              impactful projects while continuously improving my problem-solving
              and development skills.
            </motion.p>

            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              transition={{ delay: 0.5 }}
              className="flex flex-wrap gap-3 pt-2"
            >
              <MagneticButton
                href="/resume.pdf"
                download
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-[#7C3AED] to-[#3B82F6] text-white font-medium text-sm cursor-pointer"
              >
                <FaDownload size={14} />
                Download Resume
              </MagneticButton>

              <MagneticButton
                href={socialLinks.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl glass text-gray-300 hover:text-white font-medium text-sm transition-colors cursor-pointer"
              >
                <FaGithub size={16} />
                GitHub
              </MagneticButton>

              <MagneticButton
                href={socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl glass text-gray-300 hover:text-white font-medium text-sm transition-colors cursor-pointer"
              >
                <FaLinkedin size={16} />
                LinkedIn
              </MagneticButton>

              <MagneticButton
                onClick={scrollToContact}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl glass text-gray-300 hover:text-white font-medium text-sm transition-colors cursor-pointer"
              >
                <FaEnvelope size={14} />
                Contact Me
              </MagneticButton>
            </motion.div>
          </motion.div>

          <motion.div
            variants={slideRight}
            initial="hidden"
            animate="visible"
            className="relative flex justify-center lg:justify-end"
          >
            <div className="relative w-72 h-72 sm:w-80 sm:h-80 md:w-96 md:h-96">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 rounded-full border border-dashed border-purple-500/30"
              />
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                className="absolute inset-4 rounded-full border border-dashed border-blue-500/20"
              />
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                className="absolute inset-8 rounded-full border border-dashed border-cyan-500/15"
              />

              <motion.div
                animate={floatingAnimation}
                className="absolute inset-12 glass-strong rounded-3xl gradient-border flex flex-col items-center justify-center p-6 shadow-2xl shadow-purple-500/10"
              >
                <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-2xl bg-gradient-to-br from-[#7C3AED] via-[#3B82F6] to-[#06B6D4] flex items-center justify-center mb-4 shadow-lg">
                  <span className="font-display text-4xl sm:text-5xl font-bold text-white">
                    KR
                  </span>
                </div>
                <h3 className="font-display text-xl font-semibold text-white">
                  Kanika Rajput
                </h3>
                <p className="text-gray-400 text-sm mt-1">Software Engineer</p>
                <div className="flex gap-2 mt-4">
                  {["React", "Python", "DSA"].map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded-lg bg-white/5 text-xs text-gray-400"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>

              {floatingIcons.map(({ Icon, color, x, y, delay }, i) => (
                <motion.div
                  key={i}
                  className="absolute w-12 h-12 glass rounded-xl flex items-center justify-center shadow-lg"
                  style={{ left: x, top: y }}
                  animate={{
                    y: [-6, 6, -6],
                    rotate: [0, 5, -5, 0],
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay,
                  }}
                >
                  <Icon size={20} style={{ color }} />
                </motion.div>
              ))}

              <div className="absolute -inset-4 bg-gradient-to-r from-[#7C3AED]/20 via-[#3B82F6]/10 to-[#06B6D4]/20 rounded-full blur-3xl -z-10" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
