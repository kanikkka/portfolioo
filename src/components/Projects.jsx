import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import SectionHeading from "./SectionHeading";
import MagneticButton from "./MagneticButton";
import { projects } from "../data/portfolioData";
import { staggerContainer, fadeUp, viewportOnce } from "../utils/animations";

export default function Projects() {
  return (
    <section id="projects" className="py-20 md:py-28">
      <div className="section-container">
        <SectionHeading
          title="Featured Projects"
          subtitle="Real-world projects showcasing my development and problem-solving skills"
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="grid md:grid-cols-2 gap-6 md:gap-8"
        >
          {projects.map((project) => (
            <motion.article
              key={project.title}
              variants={fadeUp}
              whileHover={{ y: -8 }}
              className="group glass gradient-border rounded-2xl overflow-hidden"
            >
              <div
                className={`relative h-48 md:h-56 bg-gradient-to-br ${project.gradient} overflow-hidden`}
              >
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-500" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="font-display text-3xl md:text-4xl font-bold text-white/90 drop-shadow-lg">
                    {project.title}
                  </span>
                </div>

                <div className="absolute inset-0 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-all duration-500 bg-black/40 backdrop-blur-sm">
                  <MagneticButton
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/10 border border-white/20 text-white text-sm font-medium cursor-pointer hover:bg-white/20 transition-colors"
                  >
                    <FaGithub size={16} />
                    GitHub
                  </MagneticButton>
                  <MagneticButton
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#7C3AED] to-[#3B82F6] text-white text-sm font-medium cursor-pointer"
                  >
                    <FaExternalLinkAlt size={14} />
                    Live Demo
                  </MagneticButton>
                </div>

                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none shadow-[inset_0_0_60px_rgba(124,58,237,0.3)]" />
              </div>

              <div className="p-6 md:p-8">
                <h3 className="font-display text-xl font-semibold text-white mb-3 group-hover:gradient-text transition-all">
                  {project.title}
                </h3>
                <p className="text-gray-400 text-sm md:text-base leading-relaxed mb-5">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 rounded-lg bg-white/5 text-xs text-gray-400 border border-white/5"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
