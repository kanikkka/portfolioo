import { motion } from "framer-motion";
import { FaTrophy, FaHackerrank, FaFlask } from "react-icons/fa";
import SectionHeading from "./SectionHeading";
import { achievements } from "../data/portfolioData";
import { staggerContainer, fadeUp, viewportOnce } from "../utils/animations";

const iconMap = {
  trophy: FaTrophy,
  hackathon: FaHackerrank,
  science: FaFlask,
};

export default function Achievements() {
  return (
    <section id="achievements" className="py-20 md:py-28">
      <div className="section-container">
        <SectionHeading
          title="Achievements"
          subtitle="Milestones and recognitions from my academic and professional journey"
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6 max-w-5xl mx-auto"
        >
          {achievements.map((item) => {
            const Icon = iconMap[item.icon];
            return (
              <motion.div
                key={item.title}
                variants={fadeUp}
                whileHover={{ y: -8, scale: 1.02 }}
                className="glass gradient-border rounded-2xl p-8 text-center group cursor-default relative overflow-hidden"
              >
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-[#7C3AED]/10 via-transparent to-[#06B6D4]/10" />

                <motion.div
                  whileHover={{ rotate: [0, -10, 10, 0] }}
                  transition={{ duration: 0.5 }}
                  className="relative w-16 h-16 mx-auto mb-5 rounded-2xl bg-gradient-to-br from-[#7C3AED] to-[#06B6D4] flex items-center justify-center shadow-lg shadow-purple-500/20 group-hover:shadow-purple-500/40 transition-shadow"
                >
                  <Icon className="text-white" size={28} />
                </motion.div>

                <h3 className="relative font-display text-lg font-semibold text-white mb-2 group-hover:gradient-text transition-all">
                  {item.title}
                </h3>
                <p className="relative text-gray-400 text-sm">{item.subtitle}</p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
