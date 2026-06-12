import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaEnvelope, FaHeart } from "react-icons/fa";
import { socialLinks } from "../data/portfolioData";

const socials = [
  { Icon: FaGithub, href: socialLinks.github, label: "GitHub" },
  { Icon: FaLinkedin, href: socialLinks.linkedin, label: "LinkedIn" },
  { Icon: FaEnvelope, href: socialLinks.email, label: "Email" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative pt-16 pb-8">
      <div className="section-container">
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="h-px bg-gradient-to-r from-transparent via-[#7C3AED] via-50% to-transparent mb-12 origin-center"
        />

        <div className="flex flex-col items-center text-center space-y-6">
          <h3 className="font-display text-2xl font-bold gradient-text">
            Kanika Rajput
          </h3>

          <p className="text-gray-400 text-sm md:text-base max-w-md">
            &ldquo;Building the future one project at a time.&rdquo;
          </p>

          <div className="flex items-center gap-4">
            {socials.map(({ Icon, href, label }) => (
              <motion.a
                key={label}
                href={href}
                target={label !== "Email" ? "_blank" : undefined}
                rel={label !== "Email" ? "noopener noreferrer" : undefined}
                whileHover={{ y: -4, scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                aria-label={label}
                className="w-11 h-11 rounded-xl glass flex items-center justify-center text-gray-400 hover:text-white transition-colors"
              >
                <Icon size={18} />
              </motion.a>
            ))}
          </div>

          <div className="flex items-center gap-1.5 text-gray-500 text-sm pt-4">
            <span>&copy; {year} Kanika Rajput.</span>
            <span className="hidden sm:inline">Made with</span>
            <FaHeart className="text-red-500 text-xs hidden sm:inline" />
            <span className="hidden sm:inline">and code.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
