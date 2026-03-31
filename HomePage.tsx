import { motion, AnimatePresence } from "motion/react";
import { Link } from "react-router";
import { useState } from "react";
import { CaseStudyGrid } from "../components/CaseStudyGrid";
import { PhulkariMotif, PhulkariPattern } from "../components/PhulkariMotif";
import { ArrowRight } from "lucide-react";
import newPortraitImage from "figma:asset/db4f54b9c0f05ca368ec029b26c916fa50f8cd9c.png";
import workingImg from "figma:asset/f546be9d433f826a7b2986c74ca040fedfe165a2.png";
import meditatingImg from "figma:asset/e27f6aa13e803c445734fbe18c3a53a935826d8d.png";
import cameraImg from "figma:asset/c94818bf5329d30fa5f7d186aac0486c4d66f77e.png";
import drawingImg from "figma:asset/c63e0f1863109fe4164d2e51bd64c9818d3bb4fb.png";

export function HomePage() {
  const portraitUrl = newPortraitImage;
  const [isGridHovered, setIsGridHovered] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  return (
    <div className="pt-32 pb-20">
      {/* SECTION 1 - Hero Section */}
      <section className="min-h-[90vh] flex flex-col justify-center px-6 relative overflow-hidden max-w-7xl mx-auto pb-16 pt-10">
        
        {/* Subtle Background Pattern */}
        <div className="absolute top-0 right-0 w-full md:w-2/3 h-full overflow-hidden opacity-40 pointer-events-none z-0">
          <PhulkariPattern className="text-[#C9942E] w-[150%] h-[150%] md:-top-1/4 -right-1/4 origin-center rotate-12" opacity={0.03} />
        </div>

        {/* Mobile Bilingual Welcome (Hidden on Desktop) */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.1 }}
          className="flex lg:hidden flex-col items-center justify-center text-center gap-2 relative z-20 mb-8"
        >
          <div className="flex items-center gap-3">
            <PhulkariMotif className="w-4 h-4 text-[#C9942E]" />
            <span className="font-serif text-2xl md:text-3xl text-[#8B1A33] tracking-wide opacity-90">
              ਜੀ ਆਇਆਂ ਨੂੰ
            </span>
            <PhulkariMotif className="w-4 h-4 text-[#C9942E] scale-x-[-1]" />
          </div>
          <span className="font-sans text-[10px] md:text-[11px] uppercase tracking-[0.3em] text-[#2D2422]/50 mt-1">
            Welcome to my portfolio
          </span>
        </motion.div>

        {/* Two Column Layout */}
        <div className="flex flex-col-reverse lg:flex-row items-center justify-between gap-8 md:gap-12 lg:gap-16 w-full relative z-10">
          
          {/* Left Column: Text & Intro */}
          <div className="w-full lg:w-7/12 flex flex-col items-center lg:items-start justify-center text-center lg:text-left py-4 lg:py-0">
            
            {/* Desktop Bilingual Welcome (Hidden on Mobile) */}
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.1 }}
              className="hidden lg:flex mb-6 flex-col items-start gap-2 relative z-10 lg:ml-1"
            >
              <div className="flex items-center gap-3">
                <PhulkariMotif className="w-4 h-4 text-[#C9942E]" />
                <span className="font-serif text-xl md:text-2xl text-[#8B1A33] tracking-wide opacity-90">
                  ਜੀ ਆਇਆਂ ਨੂੰ
                </span>
              </div>
              <span className="font-sans text-[9px] md:text-[10px] uppercase tracking-[0.3em] text-[#2D2422]/40 lg:ml-1">
                Welcome to my portfolio
              </span>
            </motion.div>

            {/* Dominant Name & Role */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1.2, delay: 0.3, ease: "easeOut" }}
              className="w-full relative z-10 mb-6 lg:mb-8 pointer-events-none flex flex-col items-center lg:items-start"
            >
              <h1 className="font-serif text-[clamp(2.5rem,8vw,5.5rem)] leading-[1.1] whitespace-nowrap text-[#2D2422] mb-2 lg:-ml-1 tracking-tight">
                Rizak Raj Singh
              </h1>
              <h2 className="font-serif text-lg md:text-xl lg:text-2xl text-[#8B1A33] pointer-events-auto lg:ml-1 opacity-90">
                designer. artist. photographer.
              </h2>
            </motion.div>

            {/* Optimized Personal Story Intro */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 1 }}
              className="max-w-[40rem] relative z-20 lg:ml-1 mb-8 lg:mb-10 mx-auto lg:mx-0"
            >
              <div className="flex flex-col gap-2">
                <p className="font-sans text-[15px] md:text-[17px] leading-[1.9] tracking-[0.01em] text-[#2D2422]/75 py-2">
                  Design, to me, starts with understanding people and the context they live in. From there, it’s about shaping those insights into experiences that feel simple, thoughtful, and worth using.
                </p>
                <p className="font-sans text-[15px] md:text-[17px] leading-[1.9] tracking-[0.01em] text-[#2D2422]/75 py-2">
                  As an experience and product designer, I bring together research, creativity, strategic thinking, and intuition to create solutions that are clear, practical, and built to last.
                </p>
              </div>
            </motion.div>
            
            {/* Main Call to Actions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9, duration: 1 }}
              className="relative z-20 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 lg:gap-5 mt-2 w-full sm:w-auto lg:ml-1"
            >
              <Link 
                to="/work" 
                className="group relative overflow-hidden bg-[#8B1A33] text-[#FDFBF7] px-8 py-4 text-[11px] md:text-xs tracking-widest uppercase font-medium transition-all duration-300 flex items-center justify-center rounded-sm w-full sm:w-auto shadow-sm hover:shadow-md"
              >
                <div className="absolute inset-0 bg-[#C9942E] opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-0" />
                <span className="relative z-10 flex items-center transition-all duration-300">
                  <div className="w-0 overflow-hidden opacity-0 group-hover:w-5 group-hover:opacity-100 transition-all duration-300 flex items-center justify-start">
                    <PhulkariMotif className="w-3 h-3 transition-transform duration-300" />
                  </div>
                  <span>View Projects</span>
                  <ArrowRight className="w-4 h-4 ml-3 group-hover:translate-x-1 transition-transform duration-300" />
                </span>
              </Link>
              <Link 
                to="/about" 
                className="group relative px-8 py-4 text-[11px] md:text-xs tracking-widest uppercase font-medium text-[#2D2422] transition-colors duration-300 border border-[#2D2422]/20 hover:border-[#C9942E] bg-[#FDFBF7]/80 backdrop-blur-sm w-full sm:w-auto flex items-center justify-center rounded-sm overflow-hidden"
              >
                <div className="absolute inset-0 bg-[#C9942E]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-0" />
                <span className="relative z-10 flex items-center transition-all duration-300 group-hover:text-[#8B1A33]">
                  <div className="w-0 overflow-hidden opacity-0 group-hover:w-5 group-hover:opacity-100 transition-all duration-300 flex items-center justify-start">
                    <PhulkariMotif className="w-3 h-3 text-[#C9942E] transition-transform duration-300" />
                  </div>
                  <span>About Me</span>
                </span>
              </Link>
            </motion.div>

            {/* Snapshots / Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.1, duration: 1 }}
              className="mt-10 md:mt-16 flex flex-wrap items-center justify-center lg:justify-start gap-x-10 lg:gap-x-12 gap-y-8 w-full lg:ml-1 relative z-20 border-t border-[#C9942E]/20 pt-8"
            >
              <div className="flex flex-col items-center lg:items-start">
                <span className="font-serif text-4xl md:text-5xl text-[#2D2422] mb-1">5<span className="text-[#C9942E]">+</span></span>
                <span className="font-sans text-[10px] md:text-xs uppercase tracking-widest text-[#8B1A33] font-medium">Years of Experience</span>
              </div>
              <div className="flex flex-col items-center lg:items-start">
                <span className="font-serif text-4xl md:text-5xl text-[#2D2422] mb-1">10<span className="text-[#C9942E]">+</span></span>
                <span className="font-sans text-[10px] md:text-xs uppercase tracking-widest text-[#8B1A33] font-medium">Projects Delivered</span>
              </div>
              <div className="flex flex-col items-center lg:items-start">
                <span className="font-serif text-4xl md:text-5xl text-[#2D2422] mb-1">10<span className="text-[#C9942E]">+</span></span>
                <span className="font-sans text-[10px] md:text-xs uppercase tracking-widest text-[#8B1A33] font-medium">Workshops Conducted</span>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Balanced Bento Postcards */}
          <div className="w-full lg:w-6/12 flex items-center justify-center relative z-10 mt-8 mb-10 lg:mt-0 lg:mb-0 pb-12 lg:pb-8 pl-0 lg:pl-8">

            {/* 5-Card Messy Stack to Bento Grid */}
            <div 
              className="relative w-full max-w-[450px] aspect-square mx-auto mt-8 md:mt-0 flex items-center justify-center"
              onMouseEnter={() => setIsGridHovered(true)}
              onMouseLeave={() => setIsGridHovered(false)}
            >
              
              {/* Pose 4 - Far Left of Arch */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isGridHovered 
                  ? { opacity: 1, x: "-75%", y: "-10%", rotate: -24, scale: 0.55, zIndex: 20 } 
                  : { opacity: 1, x: -25, y: 25, rotate: -9, scale: 1, zIndex: 10 }
                }
                whileHover={isGridHovered 
                  ? { scale: 0.6, rotate: -20, zIndex: 60, y: "-15%" } 
                  : { scale: 1.05, rotate: -15, zIndex: 60, x: -80, y: 40 }
                }
                transition={{ type: "spring", stiffness: 200, damping: 20 }}
                className="absolute w-[50%] aspect-[4/5] bg-[#FDFBF7] p-1.5 md:p-2 shadow-sm hover:shadow-xl ring-1 ring-[#2D2422]/10 rounded-sm cursor-pointer origin-center"
              >
                <div className="relative w-full h-full overflow-hidden bg-[#F3EDE3] rounded-sm border border-[#2D2422]/15">
                  <img src={drawingImg} alt="Drawing Pose" className="object-cover object-top w-full h-full mix-blend-multiply opacity-95" />
                  <div className="absolute inset-0 bg-[#8B1A33]/5 mix-blend-multiply"></div>
                </div>
              </motion.div>

              {/* Pose 3 - Mid Left of Arch */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isGridHovered 
                  ? { opacity: 1, x: "-38%", y: "-48%", rotate: -12, scale: 0.55, zIndex: 30 } 
                  : { opacity: 1, x: 30, y: -15, rotate: 7, scale: 1, zIndex: 20 }
                }
                whileHover={isGridHovered 
                  ? { scale: 0.6, rotate: -8, zIndex: 60, y: "-53%" } 
                  : { scale: 1.05, rotate: 12, zIndex: 60, x: 80, y: -40 }
                }
                transition={{ type: "spring", stiffness: 210, damping: 20 }}
                className="absolute w-[50%] aspect-[4/5] bg-[#FDFBF7] p-1.5 md:p-2 shadow-md hover:shadow-xl ring-1 ring-[#2D2422]/10 rounded-sm cursor-pointer origin-center"
              >
                <div className="relative w-full h-full overflow-hidden bg-[#F3EDE3] rounded-sm border border-[#2D2422]/15">
                  <img src={meditatingImg} alt="Listening to Music Pose" className="object-cover object-top w-full h-full mix-blend-multiply opacity-95" />
                  <div className="absolute inset-0 bg-[#8B1A33]/5 mix-blend-multiply"></div>
                </div>
              </motion.div>

              {/* Pose 2 - Mid Right of Arch */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isGridHovered 
                  ? { opacity: 1, x: "38%", y: "-48%", rotate: 12, scale: 0.55, zIndex: 40 } 
                  : { opacity: 1, x: -18, y: -25, rotate: -4, scale: 1, zIndex: 30 }
                }
                whileHover={isGridHovered 
                  ? { scale: 0.6, rotate: 8, zIndex: 60, y: "-53%" } 
                  : { scale: 1.05, rotate: -8, zIndex: 60, x: -60, y: -70 }
                }
                transition={{ type: "spring", stiffness: 220, damping: 20 }}
                className="absolute w-[50%] aspect-[4/5] bg-[#FDFBF7] p-1.5 md:p-2 shadow-md hover:shadow-2xl ring-1 ring-[#2D2422]/10 rounded-sm cursor-pointer origin-center"
              >
                <div className="relative w-full h-full overflow-hidden bg-[#F3EDE3] rounded-sm border border-[#2D2422]/15">
                  <img src={cameraImg} alt="Photographer Pose" className="object-cover object-top w-full h-full mix-blend-multiply opacity-95" />
                  <div className="absolute inset-0 bg-[#C9942E]/5 mix-blend-overlay"></div>
                </div>
              </motion.div>

              {/* Pose 1 - Far Right of Arch */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isGridHovered 
                  ? { opacity: 1, x: "75%", y: "-10%", rotate: 24, scale: 0.55, zIndex: 50 } 
                  : { opacity: 1, x: 22, y: 25, rotate: 10, scale: 1, zIndex: 40 }
                }
                whileHover={isGridHovered 
                  ? { scale: 0.6, rotate: 20, zIndex: 60, y: "-15%" } 
                  : { scale: 1.05, rotate: 15, zIndex: 60, x: 70, y: 70 }
                }
                transition={{ type: "spring", stiffness: 230, damping: 20 }}
                className="absolute w-[50%] aspect-[4/5] bg-[#FDFBF7] p-1.5 md:p-2 shadow-lg hover:shadow-2xl ring-1 ring-[#2D2422]/10 rounded-sm cursor-pointer origin-center"
              >
                <div className="relative w-full h-full overflow-hidden bg-[#F3EDE3] rounded-sm border border-[#2D2422]/15">
                  <img src={workingImg} alt="Working Pose" className="object-cover object-center w-full h-full mix-blend-multiply opacity-95" />
                  <div className="absolute inset-0 bg-[#C9942E]/5 mix-blend-overlay"></div>
                </div>
              </motion.div>

              {/* Center Main Image (Top-most layer in resting, bottom in hover arch) */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isGridHovered 
                  ? { opacity: 1, scale: 0.75, x: 0, y: "20%", rotate: -1, zIndex: 10 } 
                  : { opacity: 1, scale: 1, x: 4, y: 4, rotate: -2, zIndex: 50 }
                }
                whileHover={isGridHovered 
                  ? { scale: 0.8, zIndex: 60, y: "15%" } 
                  : { scale: 1.03, rotate: 0, zIndex: 60, y: -10, x: 0 }
                }
                transition={{ type: "spring", stiffness: 250, damping: 20 }}
                className="absolute w-[60%] aspect-[4/5] bg-[#FDFBF7] p-2 md:p-3 shadow-2xl hover:shadow-3xl ring-1 ring-[#2D2422]/15 rounded-sm cursor-pointer origin-center"
              >
                <div className="relative w-full h-full overflow-hidden border border-[#2D2422]/15 bg-[#F3EDE3] rounded-sm">
                  <img 
                    src={portraitUrl} 
                    alt="Rizak Raj Singh" 
                    className="absolute inset-0 object-cover object-top w-full h-full"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#2D2422]/20 via-transparent to-transparent pointer-events-none mix-blend-multiply opacity-50" />
                </div>
              </motion.div>

            </div>
          </div>
        </div>
      </section>



      {/* SECTION 2 ��� Selected Projects */}
      <section className="max-w-7xl mx-auto px-6 py-12 md:py-20 relative z-20 bg-[#FDFBF7]">
        <div className="mb-16">
          <div className="max-w-2xl">
            <h2 className="font-serif text-5xl md:text-7xl text-[#2D2422] mb-4">
              Selected Projects
            </h2>
            <p className="text-[#2D2422]/70 font-sans leading-relaxed text-lg">
              Each project began with a question, how can design bring clarity to complexity, make systems more human, and create value that lasts.
            </p>
          </div>
        </div>

        <CaseStudyGrid limit={3} />

        <div className="mt-16 flex justify-start">
          <Link 
            to="/work" 
            className="group relative px-8 py-4 text-[11px] md:text-xs tracking-widest uppercase font-medium text-[#2D2422] transition-colors duration-300 border border-[#2D2422]/20 hover:border-[#C9942E] bg-[#FDFBF7]/80 backdrop-blur-sm flex items-center justify-center rounded-sm overflow-hidden"
          >
            <div className="absolute inset-0 bg-[#C9942E]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-0" />
            <span className="relative z-10 flex items-center transition-all duration-300 group-hover:text-[#8B1A33]">
              <div className="w-0 overflow-hidden opacity-0 group-hover:w-5 group-hover:opacity-100 transition-all duration-300 flex items-center justify-start">
                <PhulkariMotif className="w-3 h-3 text-[#C9942E] transition-transform duration-300" />
              </div>
              <span>View All Projects</span>
              <ArrowRight className="w-4 h-4 ml-3 group-hover:translate-x-1 transition-transform duration-300" />
            </span>
          </Link>
        </div>
      </section>

      {/* SECTION 3 — What Shapes My Work */}
      <section className="bg-[#2D2422] text-[#FDFBF7] py-24 md:py-32 relative overflow-hidden z-20">
        
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="max-w-3xl mb-16 md:mb-24">
            <h2 className="font-serif text-4xl md:text-6xl text-[#C9942E] mb-6">The Anatomy of My Craft</h2>
            <p className="text-[#FDFBF7]/80 text-lg md:text-xl font-sans font-light leading-relaxed">
              Design here goes beyond interfaces. It is about systems that think, visuals that move, and stories that connect people to purpose.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {[
              {
                num: "01",
                title: "Experience Design",
                desc: "Crafting digital products that balance empathy, logic, and scalability, ensuring every touchpoint feels intuitive and meaningful."
              },
              {
                num: "02",
                title: "Product Strategy",
                desc: "Shaping ideas that align user intent with business direction, driving outcomes that are sustainable, measurable, and impactful."
              },
              {
                num: "03",
                title: "Research & Insight",
                desc: "Discovering the why behind user behaviour through observation, testing, and synthesis, turning complexity into clear direction."
              },
              {
                num: "04",
                title: "Management",
                desc: "Building structure without stifling creativity. Guiding teams, nurturing design culture, and driving collaboration toward clarity."
              },
              {
                num: "05",
                title: "Visual Communication",
                desc: "Defining cohesive visual languages that tie together brand, function, and emotion, creating a consistent story across mediums."
              },
              {
                num: "06",
                title: "Art & Photography",
                desc: "Exploring composition, texture, and mood through visual arts, translating the essence of form and emotion back into design thinking."
              }
            ].map((item, i) => (
              <motion.div 
                key={item.num}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                className="h-full"
              >
                <div className="group relative bg-[#FDFBF7] p-6 md:p-8 hover:-translate-y-2 hover:shadow-xl hover:shadow-[#C9942E]/5 transition-all duration-500 overflow-hidden rounded-sm border border-[#2D2422]/5 flex flex-col h-full">
                  
                  {/* Stamp & Cancellation (Minimalized) */}
                  <div className="absolute top-6 right-6 z-0 flex justify-end opacity-40 group-hover:opacity-100 transition-opacity duration-500">
                    <div className="relative w-8 h-10 border border-[#2D2422]/10 bg-[#F4EFE6] flex items-center justify-center transition-transform duration-500">
                      <PhulkariMotif className="w-3 h-3 text-[#C9942E]/60" />
                    </div>
                  </div>
  
                  {/* Content Area */}
                  <div className="relative z-10 flex-1 flex flex-col pt-4">
                    <div className="flex-1 flex flex-col">
                      <h3 className="font-serif text-lg md:text-xl mb-4 text-[#2D2422] tracking-wide group-hover:text-[#8B1A33] transition-colors duration-300">
                        {item.title}
                      </h3>
                      
                      <div className="w-8 h-[1px] bg-[#C9942E]/30 mb-4"></div>
                      
                      <p className="text-[#2D2422]/60 font-sans text-xs md:text-sm leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4 �� Curious? Let’s Talk Design */}
      <section className="max-w-4xl mx-auto px-6 py-24 md:py-32 z-20 relative bg-[#FDFBF7]">
        <div className="text-left mb-16">
          <h2 className="font-serif text-4xl md:text-6xl text-[#2D2422] mb-6">
            Curious? Let’s Talk Design
          </h2>
          <p className="text-[#2D2422]/70 font-sans text-lg max-w-2xl leading-relaxed">
            Got a question or just exploring how I think?<br/>
            Here’s a quick look into how I approach problems, decisions, and collaboration.
          </p>
        </div>

        <div className="space-y-6">
          {[
            {
              q: "What does your role actually look like day-to-day?",
              a: "I spend less time making screens and more time understanding problems. Some days are focused on design work, while others are about aligning teams, asking the right questions, and deciding what not to build."
            },
            {
              q: "How do you approach a new problem with little context?",
              a: "I start by framing the problem before jumping into solutions. Who is this for, what’s changing for them, and why does it matter? Clarity builds over time. I focus on getting to a direction that makes sense before refining it."
            },
            {
              q: "How do you balance user needs and business goals?",
              a: "I don’t see them as opposing forces. The best solutions usually sit at the intersection of user value, business goals, and what’s feasible to build. The balance shifts depending on the situation."
            },
            {
              q: "How do you make decisions when data is limited?",
              a: "I rely on first principles, past experience, and quick validation. Waiting for perfect data can slow things down. Moving forward with a clear hypothesis often works better."
            },
            {
              q: "What’s something you’ve learned the hard way?",
              a: "I used to move too quickly into solutions. Over time, I’ve learned that spending more time understanding the problem leads to better outcomes."
            }
          ].map((faq, i) => {
            const isOpen = openFaqIndex === i;
            return (
              <div key={i} className="group border-b border-[#2D2422]/20 pb-6">
                <button
                  onClick={() => setOpenFaqIndex(isOpen ? null : i)}
                  className="w-full flex items-center justify-between cursor-pointer text-left font-serif text-xl md:text-2xl text-[#2D2422] hover:text-[#8B1A33] transition-colors focus:outline-none"
                >
                  {faq.q}
                  <span className={`transition-transform duration-300 text-[#8B1A33] font-light text-3xl leading-none ${isOpen ? 'rotate-45' : ''}`}>
                    +
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <p className="mt-4 text-[#2D2422]/70 font-sans leading-relaxed pr-8">
                        {faq.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
