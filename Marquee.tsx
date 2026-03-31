import { motion } from "motion/react";

const serif = "'Playfair Display', serif";

interface MarqueeProps {
  items: string[];
  speed?: number;
}

export function Marquee({ items, speed = 22 }: MarqueeProps) {
  const text = items.map(item => `${item}  \u2726  `).join("");

  return (
    <div className="overflow-hidden py-5 md:py-6" style={{ background: "var(--secondary)" }}>
      <motion.div
        className="flex whitespace-nowrap"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: speed, ease: "linear", repeat: Infinity }}
      >
        {[0, 1].map((i) => (
          <span
            key={i}
            className="shrink-0"
            style={{
              fontFamily: serif,
              fontSize: "clamp(1.5rem, 3.5vw, 2.75rem)",
              letterSpacing: "-0.01em",
              fontWeight: 400,
              fontStyle: "italic",
              color: "var(--maroon)",
              opacity: 0.12,
            }}
          >
            {text}
          </span>
        ))}
      </motion.div>
    </div>
  );
}
