import { motion } from "framer-motion";
import { FaCode, FaLaptopCode, FaRocket } from "react-icons/fa";
import SectionHeading from "./SectionHeading";
import { aboutBadges } from "../data/portfolioData";
import { slideLeft, slideRight, staggerContainer, fadeUp, viewportOnce } from "../utils/animations";

const highlights = [
  { Icon: FaCode, label: "Clean Code", color: "#7C3AED" },
  { Icon: FaLaptopCode, label: "Web Dev", color: "#3B82F6" },
  { Icon: FaRocket, label: "Innovation", color: "#06B6D4" },
];

export default function About() {
  return (
    <section id="about" className="py-20 md:py-28">
      <div className="section-container">
        <SectionHeading title="About Me" />

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div
            variants={slideLeft}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="relative"
          >
            <div className="relative mx-auto max-w-md">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                className="absolute -inset-4 rounded-3xl bg-gradient-to-r from-[#7C3AED]/30 via-[#3B82F6]/20 to-[#06B6D4]/30 blur-xl"
              />

              <div className="relative glass-strong rounded-3xl gradient-border p-8 aspect-square flex flex-col items-center justify-center">
                <div className="w-40 h-40 rounded-2xl bg-gradient-to-br from-[#7C3AED] via-[#3B82F6] to-[#06B6D4] flex items-center justify-center mb-6 shadow-2xl">
                  <span className="font-display text-6xl font-bold text-white">KR</span>
                </div>
                <p className="text-gray-400 text-center text-sm">
                  B.Tech Computer Science Student
                </p>

                <div className="flex gap-4 mt-8">
                  {highlights.map(({ Icon, label, color }) => (
                    <motion.div
                      key={label}
                      whileHover={{ scale: 1.1, y: -4 }}
                      className="flex flex-col items-center gap-2"
                    >
                      <div
                        className="w-12 h-12 rounded-xl glass flex items-center justify-center"
                        style={{ boxShadow: `0 0 20px ${color}30` }}
                      >
                        <Icon size={20} style={{ color }} />
                      </div>
                      <span className="text-xs text-gray-500">{label}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            variants={slideRight}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="space-y-6"
          >
            <p className="text-gray-300 text-base md:text-lg leading-relaxed">
              I am a B.Tech Computer Science student passionate about software
              development and emerging technologies. My journey started with
              programming in C++ and gradually expanded into web development,
              data structures, and data science.
            </p>
            <p className="text-gray-400 text-base md:text-lg leading-relaxed">
              Through internships, hackathons, and real-world projects, I
              continuously work on strengthening my technical skills and
              problem-solving abilities. My goal is to become a skilled software
              engineer capable of building scalable and impactful solutions.
            </p>

            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
              className="flex flex-wrap gap-3 pt-4"
            >
              {aboutBadges.map((badge) => (
                <motion.span
                  key={badge}
                  variants={fadeUp}
                  whileHover={{ scale: 1.05 }}
                  className="px-4 py-2 rounded-full glass text-sm text-gray-300 border border-white/5"
                >
                  {badge}
                </motion.span>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
