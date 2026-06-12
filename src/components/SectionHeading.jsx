import { motion } from "framer-motion";
import { fadeUp, viewportOnce } from "../utils/animations";

export default function SectionHeading({ title, subtitle }) {
  return (
    <motion.div
      className="text-center mb-16"
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
    >
      <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
        <span className="gradient-text">{title}</span>
      </h2>
      {subtitle && (
        <p className="text-gray-400 text-base md:text-lg max-w-2xl mx-auto">
          {subtitle}
        </p>
      )}
      <div className="mt-6 mx-auto w-20 h-1 rounded-full bg-gradient-to-r from-[#7C3AED] via-[#3B82F6] to-[#06B6D4]" />
    </motion.div>
  );
}
