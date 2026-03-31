import { motion } from "motion/react";
import { PhulkariMotif, PhulkariDivider, PhulkariPattern } from "../components/PhulkariMotif";
import newPortraitImage from "figma:asset/cb6833de61c8a952667ca27db44d83d91e2c1569.png";
import workingImg from "figma:asset/f546be9d433f826a7b2986c74ca040fedfe165a2.png";
import meditatingImg from "figma:asset/e27f6aa13e803c445734fbe18c3a53a935826d8d.png";
import { ArrowRight, ExternalLink, Briefcase, GraduationCap, Award, Cpu, BookOpen } from "lucide-react";

export function AboutPage() {
  const experiences = [
    {
      role: "Senior Lead : Experience Design",
      company: "Infosys (WongDoody)",
      period: "08/2022 - Present",
      location: "India",
      points: [
        "Coordinated UX design for TDS 2.0 Website & Utility Portals for the Income Tax Department, streamlining tax processes impacting millions.",
        "Designed and optimised a low-code/no-code onboarding solution, enhancing user efficiency and reducing friction for banks globally.",
        "Created a fleet management dashboard/system for a global logistics giant, improving operational efficiency and data visualisation.",
        "Contributed to user research, prototyping, UI design, usability testing, POCs, RFPs, and proposals, securing new clients.",
        "Mentored and contributed to hiring new talent, strengthening the design team and fostering innovation."
      ]
    },
    {
      role: "UX UI Designer",
      company: "Larsen & Toubro Infotech",
      period: "04/2021 - 08/2022",
      location: "India",
      points: [
        "Designed a portal for a global American bank using Salesforce to manage credit card information for high-profile clients.",
        "Led UI/UX design for a global healthcare company, developing software to monitor warehouse data using Power BI.",
        "Contributed to the early-stage UX design for the revival of DoorDarshan as an OTT platform.",
        "Collaborated with cross-functional teams to align design strategies with business goals."
      ]
    },
    {
      role: "UX Intern (Product Design)",
      company: "Bosch Global",
      period: "01/2020 - 04/2020",
      location: "India",
      points: [
        "Completed a graduation internship focused on UX design of appliances.",
        "Contributed to design concepts now in the pipeline for R&D and manufacturing.",
        "Delivered presentations showcasing design solutions to stakeholders."
      ]
    },
    {
      role: "Furniture Design Intern",
      company: "Hettich India",
      period: "06/2019 - 08/2019",
      location: "India",
      points: [
        "Engaged in furniture design projects to enhance product development.",
        "Assisted in developing concepts for the Hettich Idea Book.",
        "Awarded the 'Most Innovative Ideas' recognition for creativity."
      ]
    }
  ];

  const education = [
    {
      degree: "M.B.A (Strategy and Leadership)",
      institution: "Indian Institute of Technology (IIT)",
      period: "08/2024 - 06/2026",
      location: "Patna, India"
    },
    {
      degree: "B.Des (Product Design)",
      institution: "School of Design, UPES",
      period: "08/2016 - 06/2020",
      location: "Dehradun, India"
    }
  ];

  const competencies = [
    "UX Design", "UX Strategy", "Design Thinking", "Visual Design", 
    "User Research", "Visual Communication", "Interaction Design", 
    "Concept Generation", "Data Visualization", "Team Management", "Process Re-engineering", "Generative AI"
  ];

  const industries = ["Banking & Finance", "Taxation & Compliance", "Logistics", "Health Care", "Media & Entertainment"];
  
  const software = ["Figma", "Adobe XD", "Photoshop", "Premiere Pro", "Adobe Illustrator", "Midjourney", "Miro", "Keyshot"];

  const achievements = [
    { title: "RISE Award (Infosys)", desc: "For TDS 2.0 as best project for the year 2025" },
    { title: "Insta Award (Infosys)", desc: "For the contribution to Digital Onboarding Project" },
    { title: "Winner - National Level Photography Competition", desc: "Curated by Huawei India" },
    { title: "Finalist - Data Visualisation Designathon", desc: "Organised by WongDoody Infosys" },
    { title: "Most Innovative Ideas", desc: "For the contribution to Hettich India Pvt. Ltd" },
    { title: "Event Head - Doon Design Fest", desc: "For Doon Design Fest 2020" }
  ];

  const courses = [
    { title: "The Simple Way to Conduct a UX Audit", issuer: "Udemy" },
    { title: "Enterprise Design Thinking Practitioner", issuer: "IBM" },
    { title: "Artificial Intelligence and Business Strategy", issuer: "Project Management Institute" },
    { title: "Driving Business Value with Complexity Thinking", issuer: "WongDoody" },
    { title: "Career Essentials in Project Management", issuer: "Microsoft" }
  ];

  const interests = ["Photography", "Theatre", "Film Making", "Digital Art", "Listening Music", "Cricket"];

  return (
    <div className="pt-32 pb-20 overflow-hidden relative">
      <div className="absolute top-0 right-0 w-full h-full overflow-hidden opacity-20 pointer-events-none z-0">
        <PhulkariPattern className="text-[#C9942E] w-[150%] h-[150%] -top-1/4 -right-1/4 origin-center rotate-12" opacity={0.05} />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* HERO SECTION */}
        <section className="flex flex-col lg:flex-row gap-16 lg:gap-20 items-start mb-32">
          <div className="w-full max-w-sm mx-auto lg:mx-0 lg:w-4/12 flex-shrink-0 lg:mt-3">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="relative aspect-[4/5] bg-[#FDFBF7] p-2.5 shadow-[0_15px_40px_-15px_rgba(45,36,34,0.1)] border border-[#2D2422]/10"
            >
              <div className="relative w-full h-full overflow-hidden bg-[#F3EDE3]">
                <img 
                  src={newPortraitImage} 
                  alt="Rizak Raj Singh" 
                  className="w-full h-full object-cover mix-blend-multiply opacity-95 filter contrast-105 scale-[1.12] origin-top" 
                  style={{ objectPosition: 'center 12%' }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#2D2422]/10 to-transparent mix-blend-overlay"></div>
              </div>
            </motion.div>
          </div>

          <div className="w-full lg:w-8/12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl text-[#2D2422] leading-tight mb-6">
                Rizak Raj Singh
              </h1>
              <h2 className="text-[#8B1A33] font-serif text-2xl md:text-3xl italic mb-10">
                Senior Lead : Experience Design
              </h2>
              
              <div className="space-y-6 text-[#2D2422]/80 font-sans text-lg font-light leading-relaxed max-w-2xl">
                <p>
                  I grew up surrounded by artists in my family & the stories they told through their work. Growing up in that environment taught me to see creativity as a way of observing, of noticing patterns, emotions, and the quiet stories that live in everyday life.
                </p>
                <p>
                  Over time, that sense of observation turned into a curiosity for design, a space where creativity meets systems thinking. From studying Design at UPES Dehradun to pursuing an MBA at IIT Patna, I've tried to bring both structure and imagination into how I approach problems.
                </p>
                <p>
                  I like to think of myself as multi-faceted, someone who enjoys moving between strategy, research, and creation, because each perspective adds a different kind of clarity. Mindfulness plays a quiet role in that process; it helps me slow down, listen better, and design with intention.
                </p>
                <p>
                  For me, design isn't about control, it's about awareness. It's about making sense of complexity, one thoughtful decision at a time.
                </p>
              </div>

              <div className="flex flex-wrap gap-8 mt-12 border-t border-[#2D2422]/10 pt-8">
                <a 
                  href="https://www.linkedin.com/in/rizak-raj-singh-nanda-615203189/" 
                  target="_blank" rel="noopener noreferrer" 
                  className="group flex items-center gap-2 text-[11px] md:text-xs tracking-[0.2em] uppercase font-medium text-[#2D2422] hover:text-[#8B1A33] transition-colors duration-300"
                >
                  <span>LinkedIn</span>
                  <ExternalLink className="w-3.5 h-3.5 opacity-50 group-hover:opacity-100 transition-opacity" />
                </a>
                <a 
                  href="https://www.behance.net/rizak" 
                  target="_blank" rel="noopener noreferrer" 
                  className="group flex items-center gap-2 text-[11px] md:text-xs tracking-[0.2em] uppercase font-medium text-[#2D2422] hover:text-[#8B1A33] transition-colors duration-300"
                >
                  <span>Behance</span>
                  <ExternalLink className="w-3.5 h-3.5 opacity-50 group-hover:opacity-100 transition-opacity" />
                </a>
                <a 
                  href="https://www.instagram.com/rizak_raj/" 
                  target="_blank" rel="noopener noreferrer" 
                  className="group flex items-center gap-2 text-[11px] md:text-xs tracking-[0.2em] uppercase font-medium text-[#2D2422] hover:text-[#8B1A33] transition-colors duration-300"
                >
                  <span>Instagram</span>
                  <ExternalLink className="w-3.5 h-3.5 opacity-50 group-hover:opacity-100 transition-opacity" />
                </a>
                <a 
                  href="mailto:rizakraj@gmail.com" 
                  className="group flex items-center gap-2 text-[11px] md:text-xs tracking-[0.2em] uppercase font-medium text-[#2D2422] hover:text-[#8B1A33] transition-colors duration-300"
                >
                  <span>Email</span>
                  <ExternalLink className="w-3.5 h-3.5 opacity-50 group-hover:opacity-100 transition-opacity" />
                </a>
              </div>
            </motion.div>
          </div>
        </section>

        <PhulkariDivider className="text-[#C9942E]/30 mb-24" />

        {/* EXPERIENCE & EDUCATION */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 mb-32">
          
          <div className="lg:col-span-7">
            <div className="flex items-center gap-5 mb-14 border-b border-[#2D2422]/10 pb-6">
              <Briefcase className="w-7 h-7 text-[#8B1A33]" />
              <h3 className="font-serif text-4xl text-[#2D2422]">Experience</h3>
            </div>

            <div className="space-y-16">
              {experiences.map((exp, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6, delay: idx * 0.1 }}
                  className="relative pl-10 border-l border-[#2D2422]/10 hover:border-[#8B1A33]/50 transition-colors duration-500 group"
                >
                  <div className="mb-3">
                    <span className="text-xs font-semibold tracking-[0.2em] text-[#2D2422]/50 uppercase block mb-3">
                      {exp.period}
                    </span>
                    <h4 className="font-serif text-3xl text-[#2D2422] mb-1 leading-tight">{exp.role}</h4>
                  </div>
                  
                  <div className="text-lg text-[#8B1A33] font-medium mb-6 flex items-center gap-3">
                    {exp.company} <span className="w-1 h-1 rounded-full bg-[#2D2422]/20"></span> <span className="text-[#2D2422]/50 text-sm font-sans uppercase tracking-widest">{exp.location}</span>
                  </div>
                  
                  <ul className="space-y-4 text-[#2D2422]/80 font-sans text-lg font-light leading-relaxed max-w-2xl">
                    {exp.points.map((point, i) => (
                      <li key={i} className="flex gap-4 items-start">
                        <span className="text-[#C9942E] mt-2.5 text-[0.5rem] uppercase leading-none">■</span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 space-y-16 lg:border-l lg:border-[#2D2422]/10 lg:pl-16">
            <div>
              <div className="flex items-center gap-5 mb-12 border-b border-[#2D2422]/10 pb-6">
                <GraduationCap className="w-7 h-7 text-[#C9942E]" />
                <h3 className="font-serif text-4xl text-[#2D2422]">Education</h3>
              </div>
              
              <div className="space-y-8">
                {education.map((edu, idx) => (
                  <div key={idx} className="relative group">
                    <span className="text-xs font-semibold tracking-[0.2em] text-[#2D2422]/50 uppercase block mb-2">{edu.period}</span>
                    <h4 className="font-serif text-2xl text-[#2D2422] mb-2 leading-tight">{edu.degree}</h4>
                    <div className="text-[#8B1A33] font-medium mb-1">{edu.institution}</div>
                    <div className="text-[#2D2422]/50 text-sm tracking-wide uppercase">{edu.location}</div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <div className="flex items-center gap-5 mb-10 border-b border-[#2D2422]/10 pb-6">
                <BookOpen className="w-6 h-6 text-[#2D2422]" />
                <h3 className="font-serif text-3xl text-[#2D2422]">Courses</h3>
              </div>
              <div className="space-y-6">
                {courses.map((course, idx) => (
                  <div key={idx} className="group">
                    <h4 className="font-medium text-[#2D2422] mb-1.5 text-lg leading-tight group-hover:text-[#8B1A33] transition-colors">{course.title}</h4>
                    <span className="text-xs text-[#2D2422]/50 uppercase tracking-[0.15em] font-medium">{course.issuer}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
          
        </div>

        <PhulkariDivider className="text-[#C9942E]/30 mb-24" />

        {/* SKILLS & BENTO GRID */}
        <div className="mb-24">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8 border-b border-[#2D2422]/10 pb-6">
            <div>
              <h3 className="font-serif text-4xl text-[#2D2422] mb-3">Core Competencies</h3>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            {/* Design & Strategy */}
            <div className="bg-[#F3EDE3] p-10 md:p-12 border border-[#2D2422]/5 md:col-span-8 relative overflow-hidden group">
              <div className="absolute -bottom-8 -right-8 p-8 opacity-[0.03] group-hover:opacity-5 transition-opacity duration-700 pointer-events-none">
                <PhulkariMotif className="w-48 h-48 text-[#2D2422]" />
              </div>
              <h4 className="font-serif text-3xl text-[#2D2422] mb-8 relative z-10 flex items-center gap-4">
                Design & Strategy
              </h4>
              <div className="flex flex-wrap gap-3 relative z-10">
                {competencies.map((skill, i) => (
                  <span key={i} className="px-5 py-2.5 bg-[#FDFBF7] text-[#2D2422] text-sm font-medium border border-[#2D2422]/10 hover:border-[#2D2422]/30 transition-colors cursor-default shadow-[0_2px_10px_-4px_rgba(0,0,0,0.05)]">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Software */}
            <div className="bg-[#2D2422] text-[#FDFBF7] p-10 md:p-12 relative overflow-hidden md:col-span-4 group">
              <div className="absolute inset-0 opacity-10 mix-blend-overlay group-hover:opacity-20 transition-opacity duration-700">
                 <img src={workingImg} alt="Texture" className="w-full h-full object-cover grayscale" />
              </div>
              <h4 className="font-serif text-3xl mb-8 text-[#FDFBF7] relative z-10">
                Software
              </h4>
              <div className="flex flex-wrap gap-2.5 relative z-10">
                {software.map((tool, i) => (
                  <span key={i} className="px-4 py-2 bg-[#FDFBF7]/5 text-[#FDFBF7]/90 text-sm border border-[#FDFBF7]/10 hover:bg-[#FDFBF7]/10 transition-colors cursor-default">
                    {tool}
                  </span>
                ))}
              </div>
            </div>

            {/* Achievements */}
            <div className="bg-[#FDFBF7] p-10 md:p-12 border border-[#2D2422]/10 md:col-span-7 relative overflow-hidden">
              <h4 className="font-serif text-3xl text-[#2D2422] mb-10 flex items-center gap-4">
                <Award className="w-6 h-6 text-[#8B1A33]" /> Key Achievements
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-10 relative z-10">
                {achievements.map((ach, i) => (
                  <div key={i} className="flex items-start gap-4">
                    <span className="text-[#C9942E] mt-1 text-xs">■</span>
                    <div>
                      <h5 className="font-sans font-medium text-[#2D2422] text-lg leading-tight mb-2">{ach.title}</h5>
                      <p className="text-sm text-[#2D2422]/60 leading-relaxed">{ach.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Industries */}
            <div className="bg-[#8B1A33] text-[#FDFBF7] p-10 md:p-12 relative overflow-hidden md:col-span-5 shadow-sm">
              <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-[#FDFBF7]/5 rounded-full blur-3xl"></div>
              <h4 className="font-serif text-3xl mb-10 text-[#FDFBF7] relative z-10">
                Industries
              </h4>
              <ul className="space-y-5 relative z-10">
                {industries.map((ind, i) => (
                  <li key={i} className="flex items-center gap-4 text-[#FDFBF7]/90 font-medium text-lg tracking-wide border-b border-[#FDFBF7]/10 pb-4 last:border-0 last:pb-0">
                    <span className="text-[#C9942E] text-[0.6rem]">◆</span> {ind}
                  </li>
                ))}
              </ul>
            </div>
            
            {/* Interests */}
            <div className="bg-[#F3EDE3] py-10 px-10 md:px-12 border border-[#2D2422]/5 md:col-span-12 relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8">
               <h4 className="font-serif text-2xl text-[#2D2422] whitespace-nowrap opacity-60">Beyond Design</h4>
               <div className="flex flex-wrap justify-center md:justify-end gap-x-8 gap-y-4">
                 {interests.map((interest, i) => (
                   <span key={i} className="text-[#2D2422] hover:text-[#8B1A33] uppercase tracking-[0.2em] text-xs font-semibold transition-colors cursor-default flex items-center gap-2">
                     <span className="w-1 h-1 rounded-full bg-[#C9942E]/50"></span>
                     {interest}
                   </span>
                 ))}
               </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
