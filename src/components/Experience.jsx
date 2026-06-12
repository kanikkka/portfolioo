import { motion } from "framer-motion";
import { FaBriefcase } from "react-icons/fa";
import SectionHeading from "./SectionHeading";
import { experiences } from "../data/portfolioData";
import { fadeUp, viewportOnce } from "../utils/animations";

export default function Experience() {
  return (
    <section id="experience" className="py-20 md:py-28">
      <div className="section-container">
        <SectionHeading
          title="Experience"
          subtitle="My professional journey and hands-on learning experiences"
        />

        <div className="relative max-w-3xl mx-auto">
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-[#7C3AED] via-[#3B82F6] to-[#06B6D4] md:-translate-x-px" />

          {experiences.map((exp, index) => (
            <motion.div
              key={exp.company}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
              transition={{ delay: index * 0.15 }}
              className={`relative flex items-start gap-6 md:gap-0 mb-12 last:mb-0 ${
                index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
              }`}
            >
              <div className="hidden md:block md:w-1/2" />

              <motion.div
                whileHover={{ scale: 1.2 }}
                className="absolute left-6 md:left-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-gradient-to-br from-[#7C3AED] to-[#06B6D4] flex items-center justify-center z-10 shadow-lg shadow-purple-500/30"
              >
                <FaBriefcase className="text-white" size={16} />
              </motion.div>

              <div
                className={`ml-16 md:ml-0 md:w-1/2 ${
                  index % 2 === 0 ? "md:pl-12" : "md:pr-12"
                }`}
              >
                <motion.div
                  whileHover={{ y: -4 }}
                  className="glass gradient-border rounded-2xl p-6"
                >
                  <span className="inline-block px-3 py-1 rounded-full bg-white/5 text-xs text-[#06B6D4] font-medium mb-3">
                    {exp.period}
                  </span>
                  <h3 className="font-display text-lg font-semibold text-white mb-1">
                    {exp.company}
                  </h3>
                  <p className="text-gray-300 text-sm font-medium mb-3">
                    {exp.role}
                  </p>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    {exp.description}
                  </p>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
