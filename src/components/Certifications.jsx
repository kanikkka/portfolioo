import { motion } from "framer-motion";
import { FaCertificate, FaExternalLinkAlt } from "react-icons/fa";
import SectionHeading from "./SectionHeading";
import MagneticButton from "./MagneticButton";
import { certifications } from "../data/portfolioData";
import { staggerContainer, fadeUp, viewportOnce } from "../utils/animations";

const gradients = [
  "from-violet-600/20 to-blue-600/20",
  "from-blue-600/20 to-cyan-600/20",
  "from-cyan-600/20 to-emerald-600/20",
  "from-purple-600/20 to-pink-600/20",
  "from-indigo-600/20 to-violet-600/20",
];

export default function Certifications() {
  return (
    <section id="certifications" className="py-20 md:py-28">
      <div className="section-container">
        <SectionHeading
          title="Certifications"
          subtitle="10+ certifications validating my technical knowledge and continuous learning"
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="columns-1 sm:columns-2 lg:columns-3 gap-5 md:gap-6 space-y-5 md:space-y-6"
        >
          {certifications.map((cert, index) => (
            <motion.div
              key={cert.title}
              variants={fadeUp}
              whileHover={{ scale: 1.03 }}
              className="break-inside-avoid"
            >
              <div className="glass gradient-border rounded-2xl overflow-hidden group">
                <div
                  className={`h-32 bg-gradient-to-br ${
                    gradients[index % gradients.length]
                  } flex items-center justify-center relative`}
                >
                  <FaCertificate
                    className="text-white/20 group-hover:text-white/40 transition-colors"
                    size={64}
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-16 h-16 rounded-xl bg-white/10 backdrop-blur-sm flex items-center justify-center border border-white/10">
                      <FaCertificate className="text-[#06B6D4]" size={24} />
                    </div>
                  </div>
                </div>

                <div className="p-5">
                  <h3 className="font-display text-base font-semibold text-white mb-2 group-hover:gradient-text transition-all line-clamp-2">
                    {cert.title}
                  </h3>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-gray-400 text-sm">{cert.issuer}</p>
                      <p className="text-gray-500 text-xs mt-0.5">{cert.year}</p>
                    </div>
                    <MagneticButton
                      href="#"
                      className="p-2 rounded-lg glass text-gray-400 hover:text-white transition-colors cursor-pointer"
                      aria-label={`View ${cert.title} certificate`}
                    >
                      <FaExternalLinkAlt size={14} />
                    </MagneticButton>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
