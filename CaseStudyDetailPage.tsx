import { useParams, Link } from "react-router";
import { motion } from "motion/react";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { PhulkariCorner, PhulkariPattern, PhulkariMotif } from "../components/PhulkariMotif";
import heroImage1 from "figma:asset/83bd1bdf2fc6678fb591fae4bebdce1546ed3e8a.png";

const caseStudiesData = {
  "cs-1": {
    title: "TDS 2.0",
    role: "Lead Experience Designer",
    duration: "14 Months",
    client: "Government Dept.",
    description: "Reimagining one of India's most complex tax systems into an intuitive, scalable, and trustworthy digital experience.",
    heroImage: heroImage1,
    color: "#1A6B72",
    challenge: "The legacy TDS system was deeply fragmented. Millions of users faced a steep learning curve with a platform that prioritized complex database structures over human intent. We needed to transform this daunting maze into an accessible, clear, and confidence-inspiring workflow without compromising regulatory integrity.",
    solution: "We moved away from a purely transactional interface towards a guided, progressive disclosure model. By mapping mental models of tax professionals and casual users alike, we restructured the information architecture, simplified jargon, and introduced contextual help, ultimately reducing task completion time by 40%."
  },
  "cs-2": {
    title: "Digital Onboarding",
    role: "Product Designer",
    duration: "8 Months",
    client: "Global Bank",
    description: "Creating a seamless onboarding experience for global banking clients, making complex financial enrollment feel like building with no-code blocks.",
    heroImage: "https://images.unsplash.com/photo-1570894808314-677b57f25e45?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2JpbGUlMjBiYW5raW5nJTIwYXBwJTIwaW50ZXJmYWNlJTIwbW9kZXJufGVufDF8fHx8MTc3Mzk4NzAwMnww&ixlib=rb-4.1.0&q=80&w=1080",
    color: "#C9942E",
    challenge: "Institutional banking clients were dropping off during onboarding due to repetitive paperwork, disjointed digital forms, and opaque approval processes. The experience was frustrating, costly, and heavily delayed revenue generation.",
    solution: "We conceptualized an intelligent, modular onboarding flow that dynamically adapted to the client's risk profile and organizational structure. By implementing real-time data validation and a unified document repository, we significantly improved user confidence and shortened onboarding from weeks to days."
  },
  "cs-3": {
    title: "Celebrity Biz Manager",
    role: "Principal Designer",
    duration: "12 Months",
    client: "FinTech Startup",
    description: "Designing an intelligent, high-end platform for celebrity teams to manage finances, multiple bills, and wealth seamlessly.",
    heroImage: "https://images.unsplash.com/photo-1583573736485-4add9bc7ac0a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcmVtaXVtJTIwbHV4dXJ5JTIwd2VhbHRoJTIwZmluYW5jZSUyMGRhc2hib2FyZHxlbnwxfHx8fDE3NzM5ODcwMDJ8MA&ixlib=rb-4.1.0&q=80&w=1080",
    color: "#8B1A33",
    challenge: "Business managers for high-net-worth individuals operate in chaos. They juggle dozens of accounts, approvals, and expenditures across a fragmented ecosystem of tools. A single oversight could cost millions, yet their interfaces looked like spreadsheets from the 90s.",
    solution: "We designed a bespoke, premium dashboard that centralizes cash flow, pending approvals, and predictive wealth insights. Emphasizing a dark-mode luxury aesthetic with robust access controls, the platform allowed managers to operate with precision, speed, and discretion."
  }
};

export function CaseStudyDetailPage() {
  const { id } = useParams();
  
  // Cast to ensure we get a valid key, fallback to cs-1 for unknown IDs
  const studyId = (id && id in caseStudiesData) ? id as keyof typeof caseStudiesData : "cs-1";
  const study = caseStudiesData[studyId];

  return (
    <div className="pt-24 pb-0 bg-[#FDFBF7] min-h-screen relative overflow-hidden">
      {/* Light Theme Header (NO Pattern Background) */}
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <Link 
          to="/work" 
          className="group inline-flex items-center gap-2 text-[#2D2422]/60 hover:text-[#8B1A33] transition-colors font-sans text-xs uppercase tracking-widest font-medium mb-12"
        >
          <PhulkariMotif className="w-3 h-3 group-hover:-rotate-90 transition-transform duration-300" />
          Back to Projects
        </Link>
        
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <span className="text-[#8B1A33] font-sans text-xs tracking-[0.3em] uppercase block mb-6">
              Case Study
            </span>
            <h1 className="font-serif text-5xl md:text-8xl text-[#2D2422] leading-none mb-8">
              {study.title}
            </h1>
            <p className="text-[#2D2422]/70 font-sans text-xl md:text-2xl font-light leading-relaxed max-w-2xl">
              {study.description}
            </p>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="flex flex-col gap-6 md:min-w-[200px]"
          >
            <div>
              <span className="block text-[#2D2422]/50 font-sans text-[10px] uppercase tracking-widest mb-1">Role</span>
              <span className="block text-[#2D2422] font-serif text-lg">{study.role}</span>
            </div>
            <div>
              <span className="block text-[#2D2422]/50 font-sans text-[10px] uppercase tracking-widest mb-1">Duration</span>
              <span className="block text-[#2D2422] font-serif text-lg">{study.duration}</span>
            </div>
            <div>
              <span className="block text-[#2D2422]/50 font-sans text-[10px] uppercase tracking-widest mb-1">Client</span>
              <span className="block text-[#2D2422] font-serif text-lg">{study.client}</span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Hero Image */}
      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.4 }}
        className="w-full h-[60vh] md:h-[80vh] relative mb-24"
      >
        <div className="absolute inset-0 z-10" style={{ backgroundColor: study.color, opacity: 0.1, mixBlendMode: 'multiply' }} />
        <img 
          src={study.heroImage} 
          alt={study.title} 
          className="w-full h-full object-cover"
        />
        <PhulkariCorner position="bottom-right" className="bottom-8 right-8 text-white scale-125 opacity-80 mix-blend-overlay z-20" />
      </motion.div>

      {/* Light Theme Content Section (NO Pattern Background) */}
      <div className="max-w-4xl mx-auto px-6 mb-32 relative z-10 bg-[#FDFBF7]">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-16">
          <div className="md:col-span-4">
            <h2 className="font-serif text-2xl md:text-3xl text-[#2D2422] sticky top-32">
              The Challenge
            </h2>
          </div>
          <div className="md:col-span-8">
            <p className="text-[#2D2422]/80 font-sans text-lg md:text-xl leading-relaxed font-light">
              {study.challenge}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
          <div className="md:col-span-4">
            <h2 className="font-serif text-2xl md:text-3xl text-[#2D2422] sticky top-32">
              Our Solution
            </h2>
          </div>
          <div className="md:col-span-8">
            <p className="text-[#2D2422]/80 font-sans text-lg md:text-xl leading-relaxed font-light">
              {study.solution}
            </p>
          </div>
        </div>
      </div>

      {/* Dark Brown Section WITH Pattern Background */}
      <section className="bg-[#2D2422] text-[#FDFBF7] py-24 md:py-32 relative overflow-hidden z-20">
        {/* Phulkari Pattern Background IS APPLIED HERE because it's a brown background */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          <PhulkariPattern color="#C9942E" opacity={0.04} />
        </div>

        <div className="max-w-4xl mx-auto px-6 relative z-10 text-center">
          <h2 className="font-serif text-3xl md:text-5xl text-[#FDFBF7] mb-8">
            The Impact
          </h2>
          <p className="text-[#FDFBF7]/80 font-sans text-xl md:text-2xl leading-relaxed font-light mb-16 max-w-2xl mx-auto">
            A meaningful transformation that shifted the system from a technical necessity to a trusted operational partner, fundamentally changing how users engage with complexity.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            {[
              { stat: "40%", label: "Faster Task Completion" },
              { stat: "2.5M+", label: "Active Users Impacted" },
              { stat: "65%", label: "Drop-off Reduction" }
            ].map((metric, i) => (
              <div key={i} className="border border-[#FDFBF7]/10 p-8 rounded-sm backdrop-blur-sm bg-[#FDFBF7]/5 hover:bg-[#FDFBF7]/10 transition-colors">
                <span className="block font-serif text-5xl md:text-6xl text-[#C9942E] mb-4">{metric.stat}</span>
                <span className="block font-sans text-xs tracking-widest uppercase text-[#FDFBF7]/70">{metric.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Next Project Nav */}
      <div className="py-24 max-w-7xl mx-auto px-6 flex justify-between items-center bg-[#FDFBF7]">
        <Link 
          to="/work" 
          className="group flex flex-col items-start gap-2"
        >
          <span className="text-[#2D2422]/50 font-sans text-[10px] uppercase tracking-widest">Back to</span>
          <span className="font-serif text-2xl md:text-4xl text-[#2D2422] group-hover:text-[#8B1A33] transition-colors flex items-center gap-3">
            <PhulkariMotif className="w-6 h-6 opacity-0 translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 group-hover:-rotate-90 transition-all duration-300" />
            All Projects
          </span>
        </Link>
        <Link 
          to="/work/cs-2" 
          className="group flex flex-col items-end gap-2 text-right"
        >
          <span className="text-[#2D2422]/50 font-sans text-[10px] uppercase tracking-widest">Up Next</span>
          <span className="font-serif text-2xl md:text-4xl text-[#2D2422] group-hover:text-[#C9942E] transition-colors flex items-center gap-3">
            Digital Onboarding
            <PhulkariMotif className="w-6 h-6 opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 group-hover:rotate-90 transition-all duration-300" />
          </span>
        </Link>
      </div>
    </div>
  );
}