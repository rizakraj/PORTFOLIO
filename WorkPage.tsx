import { motion } from "motion/react";
import { CaseStudyGrid } from "../components/CaseStudyGrid";

export function WorkPage() {
  return (
    <div className="pt-32 pb-24 px-6 max-w-7xl mx-auto min-h-screen flex flex-col items-start relative">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="w-full text-left mb-20 relative z-10"
      >
        <span className="text-[#8B1A33] font-sans text-xs tracking-[0.3em] uppercase mb-4 block">
          Featured Projects
        </span>
        <h1 className="font-serif text-5xl md:text-8xl text-[#2D2422] leading-tight">
          Selected Works
        </h1>
        <p className="max-w-2xl mt-8 text-[#2D2422]/70 font-sans text-lg md:text-xl font-light leading-relaxed">
          Each project began with a question, how can design bring clarity to complexity, make systems more human, and create value that lasts.
        </p>
      </motion.div>

      <CaseStudyGrid limit={6} />
    </div>
  );
}
