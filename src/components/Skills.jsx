import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import {
  FaPython,
  FaHtml5,
  FaCss3Alt,
  FaGitAlt,
  FaGithub,
} from "react-icons/fa";
import { SiCplusplus, SiMysql } from "react-icons/si";
import { TbBinaryTree, TbBrain } from "react-icons/tb";
import SectionHeading from "./SectionHeading";
import { skillCategories } from "../data/portfolioData";
import { staggerContainer, fadeUp, viewportOnce } from "../utils/animations";

const skillIcons = {
  "C++": SiCplusplus,
  Python: FaPython,
  HTML: FaHtml5,
  CSS: FaCss3Alt,
  SQL: SiMysql,
  DSA: TbBinaryTree,
  OOPs: TbBrain,
  Git: FaGitAlt,
  GitHub: FaGithub,
  "Data Science": TbBrain,
};

function SkillCard({ category }) {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [8, -8]));
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-8, 8]));

  const handleMouseMove = (e) => {
    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    x.set((e.clientX - centerX) / rect.width);
    y.set((e.clientY - centerY) / rect.height);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      variants={fadeUp}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      whileHover={{ scale: 1.02 }}
      className="relative glass gradient-border rounded-2xl p-6 group cursor-default"
    >
      <h3 className="font-display text-lg font-semibold text-white mb-5 group-hover:gradient-text transition-all">
        {category.title}
      </h3>

      <div className="space-y-4">
        {category.skills.map((skill) => {
          const Icon = skillIcons[skill.name];
          return (
            <div key={skill.name}>
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  {Icon && (
                    <Icon className="text-gray-400 group-hover:text-white transition-colors" size={16} />
                  )}
                  <span className="text-sm text-gray-300">{skill.name}</span>
                </div>
                <span className="text-xs text-gray-500">{skill.level}%</span>
              </div>
              <div className="h-1.5 rounded-full bg-white/5 overflow-hidden">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-[#7C3AED] via-[#3B82F6] to-[#06B6D4]"
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  viewport={viewportOnce}
                  transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
                />
              </div>
            </div>
          );
        })}
      </div>

      <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none bg-gradient-to-br from-[#7C3AED]/5 via-transparent to-[#06B6D4]/5" />
    </motion.div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="py-20 md:py-28">
      <div className="section-container">
        <SectionHeading
          title="Skills"
          subtitle="Technologies and tools I work with to build impactful solutions"
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6"
        >
          {skillCategories.map((category) => (
            <SkillCard key={category.title} category={category} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
