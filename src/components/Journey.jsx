import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import { journeyMilestones } from "../data/portfolioData";
import { fadeUp, viewportOnce } from "../utils/animations";

export default function Journey() {
  return (
    <section id="journey" className="py-20 md:py-28">
      <div className="section-container">
        <SectionHeading
          title="My Journey"
          subtitle="The roadmap of my growth as a developer and technologist"
        />

        <div className="max-w-2xl mx-auto">
          {journeyMilestones.map((milestone, index) => (
            <motion.div
              key={milestone}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
              transition={{ delay: index * 0.1 }}
              className="flex gap-6"
            >
              <div className="flex flex-col items-center">
                <motion.div
                  whileHover={{ scale: 1.2 }}
                  className="w-10 h-10 rounded-full bg-gradient-to-br from-[#7C3AED] to-[#06B6D4] flex items-center justify-center text-sm font-bold text-white shadow-lg shadow-purple-500/30 shrink-0"
                >
                  {index + 1}
                </motion.div>
                {index < journeyMilestones.length - 1 && (
                  <motion.div
                    initial={{ height: 0 }}
                    whileInView={{ height: "100%" }}
                    viewport={viewportOnce}
                    transition={{ duration: 0.8, delay: index * 0.15 }}
                    className="w-px flex-1 min-h-[60px] bg-gradient-to-b from-[#7C3AED] via-[#3B82F6] to-[#06B6D4] my-2"
                  />
                )}
              </div>

              <motion.div
                whileHover={{ x: 8 }}
                className="glass gradient-border rounded-2xl p-5 mb-4 flex-1"
              >
                <h3 className="font-display text-base md:text-lg font-semibold text-white">
                  {milestone}
                </h3>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
