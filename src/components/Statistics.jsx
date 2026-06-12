import { motion } from "framer-motion";
import { stats } from "../data/portfolioData";
import { useCountUp } from "../hooks/useCountUp";
import { staggerContainer, fadeUp, viewportOnce } from "../utils/animations";

function StatCard({ stat }) {
  const { displayValue, ref } = useCountUp(
    stat.isText ? stat.value : stat.value,
    2000,
    stat.suffix
  );

  return (
    <motion.div
      ref={ref}
      variants={fadeUp}
      whileHover={{ y: -8, transition: { duration: 0.3 } }}
      className="glass gradient-border rounded-2xl p-6 md:p-8 text-center group cursor-default"
    >
      <div className="text-3xl md:text-4xl lg:text-5xl font-display font-bold gradient-text mb-2">
        {stat.isText ? stat.value : displayValue}
      </div>
      <p className="text-gray-400 text-sm md:text-base font-medium group-hover:text-gray-300 transition-colors">
        {stat.label}
      </p>
    </motion.div>
  );
}

export default function Statistics() {
  return (
    <section className="py-16 md:py-20">
      <div className="section-container">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6"
        >
          {stats.map((stat) => (
            <StatCard key={stat.label} stat={stat} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
