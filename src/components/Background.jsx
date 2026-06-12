import { motion } from "framer-motion";

const blobs = [
  { size: 500, x: "10%", y: "10%", color: "rgba(124, 58, 237, 0.15)", delay: 0 },
  { size: 400, x: "70%", y: "20%", color: "rgba(59, 130, 246, 0.12)", delay: 2 },
  { size: 450, x: "50%", y: "60%", color: "rgba(6, 182, 212, 0.1)", delay: 4 },
  { size: 350, x: "85%", y: "70%", color: "rgba(124, 58, 237, 0.08)", delay: 1 },
  { size: 300, x: "5%", y: "80%", color: "rgba(59, 130, 246, 0.1)", delay: 3 },
];

const particles = Array.from({ length: 30 }, (_, i) => ({
  id: i,
  x: `${Math.random() * 100}%`,
  y: `${Math.random() * 100}%`,
  size: Math.random() * 3 + 1,
  duration: Math.random() * 10 + 10,
  delay: Math.random() * 5,
}));

export default function Background() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      <div className="absolute inset-0 bg-[#0B0F19]" />

      {blobs.map((blob, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full blur-3xl"
          style={{
            width: blob.size,
            height: blob.size,
            left: blob.x,
            top: blob.y,
            background: blob.color,
          }}
          animate={{
            x: [0, 30, -20, 0],
            y: [0, -40, 20, 0],
            scale: [1, 1.1, 0.95, 1],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut",
            delay: blob.delay,
          }}
        />
      ))}

      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full bg-white/20"
          style={{
            left: p.x,
            top: p.y,
            width: p.size,
            height: p.size,
          }}
          animate={{
            opacity: [0.1, 0.6, 0.1],
            y: [0, -30, 0],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            ease: "easeInOut",
            delay: p.delay,
          }}
        />
      ))}

      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />
    </div>
  );
}
