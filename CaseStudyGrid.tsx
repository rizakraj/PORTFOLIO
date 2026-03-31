import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { PhulkariMotif, PhulkariCorner, PhulkariPattern } from "./PhulkariMotif";
import digitalOnboardingImage from 'figma:asset/8dc55f0017cc7e4062885394205e7d9d0d5ef407.png';
import celebBizManagerImage from 'figma:asset/27d4ff2f0bb01ad850c7cef73902d5d779067faf.png';
import tdsImage from 'figma:asset/9ba67741a38a4b670ab0f3cb0163908e9f13f95c.png';
import bharatOttImage from 'figma:asset/f04486d68acafcab06949c0fe0c3b9f391b19d54.png';
import viaflowImage from 'figma:asset/ee4e86ff8f891ad3346780151e0543a4b080b089.png';
import fleetManagementImage from 'figma:asset/2fa6a832adf4e0d329a605c5d9bf785573c973bf.png';
import tdsLogoImage from 'figma:asset/d62e47787b2a1f624ec716cf4d84fbed054c2a9e.png';
import finacleLogoImage from 'figma:asset/cd98fefceb34b1e908179da7f93f72357363f5cc.png';
import mibLogoImage from 'figma:asset/af9e4fb304a56f3573d43fbfec1f45af1b570f0a.png';
import hapagLloydLogoImage from 'figma:asset/97e50f21bd73853e5c2d4fdaafba854f573165a4.png';
import cityNationalBankLogoImage from 'figma:asset/38008b70a13a2c4a948645ec35a1113de2133a32.png';
import viatrisLogoImage from 'figma:asset/efb76275c8867235e354d145f00ceeada357da77.png';

export interface CaseStudy {
  id: string;
  title: string;
  question: string;
  image: string;
  color: string;
  url: string;
  domains: string[];
  logoText?: string;
  logoImage?: string;
}

const defaultStudies: CaseStudy[] = [
  {
    id: "cs-1",
    title: "TDS 2.0 — India's Tax Platform",
    question: "Redesigning India’s tax filing experience across multiple systems. Simplified fragmented workflows into a guided, scalable system used nationwide.",
    image: tdsImage,
    color: "bg-[#120A8F]",
    url: "https://www.behance.net/gallery/246045755/TDS-Returns-20-Case-Study",
    domains: ["Fintech: Taxation & Compliance"],
    logoText: "Income Tax / TDS",
    logoImage: tdsLogoImage
  },
  {
    id: "cs-2",
    title: "Digital Onboarding Configurator",
    question: "Designing a low-code system for creating banking journeys. Enabled teams to configure and launch onboarding flows without engineering dependency.",
    image: digitalOnboardingImage,
    color: "bg-[#800000]",
    url: "https://www.behance.net/gallery/246046505/Digital-Onboarding-Solutions-Case-Study",
    domains: ["Fintech: Enterprise Banking"],
    logoText: "Finacle / Infosys",
    logoImage: finacleLogoImage
  },
  {
    id: "cs-4",
    title: "DoorDarshan OTT Mobile App",
    question: "Designing content discovery for a diverse national audience. Created intuitive browsing and playback experiences balancing cultural depth with modern consumption patterns.",
    image: bharatOttImage,
    color: "bg-[#7A28CB]",
    url: "https://www.behance.net/gallery/246046227/DoorDarshan-OTT-Case-Study",
    domains: ["Media & Entertainment"],
    logoText: "DoorDarshan / Bharat OTT",
    logoImage: mibLogoImage
  },
  {
    id: "cs-5",
    title: "ViaFlow — Pharma Product Analytics",
    question: "Turning complex production data into usable insights. Designed dashboards to help teams monitor, track, and optimize manufacturing processes in real time.",
    image: viaflowImage,
    color: "bg-[#008080]",
    url: "https://www.behance.net/gallery/246046075/Pharmaceutical-Production-Analytics-Case-Study",
    domains: ["Healthcare: Data Analytics"],
    logoText: "ViaFlow / Viatris",
    logoImage: viatrisLogoImage
  },
  {
    id: "cs-6",
    title: "Fleet Management System",
    question: "Designing operational tools for global shipping workflows. Simplified complex fleet operations into structured workflows improving visibility and decision-making.",
    image: fleetManagementImage,
    color: "bg-[#FF8C00]",
    url: "https://www.behance.net/gallery/246046699/Fleet-Management-Dashboard-Case-Study",
    domains: ["Logistics: Data Analytics"],
    logoText: "Hapag-Lloyd",
    logoImage: hapagLloydLogoImage
  },
  {
    id: "cs-3",
    title: "Celebrity Finance Management",
    question: "Managing high-value financial operations for celebrity accounts. Designed a secure and intuitive system for managing complex financial activities with precision and control.",
    image: celebBizManagerImage,
    color: "bg-[#87CEEB]",
    url: "https://www.behance.net/gallery/246046611/Finance-Management-for-Celebrities-Case-Study",
    domains: ["Fintech: Private Banking"],
    logoText: "City National Bank",
    logoImage: cityNationalBankLogoImage
  },
];

export function CaseStudyGrid({ limit = 6 }: { limit?: number }) {
  const studies = defaultStudies.slice(0, limit);

  return (
    <div className="flex flex-col gap-6 lg:gap-8 w-full">
      {studies.map((study, index) => (
        <motion.div
          key={study.id}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6, delay: index * 0.1 }}
          className="w-full"
        >
          <div className="w-full h-full group block bg-white border border-[#2D2422]/[0.08] overflow-hidden hover:-translate-y-1.5 focus-within:-translate-y-1.5 transition-transform duration-500 ease-[0.22,1,0.36,1] rounded-sm shadow-[0_4px_20px_rgba(45,36,34,0.03)] hover:shadow-[0_24px_48px_rgba(45,36,34,0.08)]">
            <a
              href={study.url}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full h-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B1A33] focus-visible:ring-offset-4 focus-visible:ring-offset-[#FDFBF7] cursor-pointer flex flex-col md:flex-row relative"
            >
              {/* Edge-to-bleed Image Container */}
              <div className="relative aspect-[3/2] md:aspect-auto md:w-[45%] lg:w-[40%] shrink-0 overflow-hidden bg-[#F3EDE3] border-b md:border-b-0 md:border-r border-[#2D2422]/[0.04] md:min-h-[320px]">
              
              {/* Base Image */}
              <img 
                src={study.image} 
                alt={study.title} 
                className="absolute inset-0 object-cover w-full h-full transform group-hover:scale-[1.05] transition-transform duration-700 ease-out"
              />

              {/* Vintage Phulkari Texture Overlay */}
              <div className="absolute inset-0 opacity-[0.08] z-20 pointer-events-none mix-blend-overlay">
                <PhulkariPattern color="#FDFBF7" className="scale-[2.5] origin-center" />
              </div>
              
              {/* Subtle Gradient Overlay for Modern Depth */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#2D2422]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10" />
            </div>
          
            {/* Card Content Container */}
            <div className="flex flex-col flex-grow relative z-20 transition-colors duration-500 ease-out bg-white">
              {/* Inner wrapper */}
              <div className="flex-grow flex flex-col justify-center relative z-10 p-6 sm:p-8 md:p-10 pb-6 md:pb-8">
                
                {/* Top Meta Row: Logo */}
                <div className="flex items-start mb-4 md:mb-6">
                  {/* Logo or Placeholder */}
                  {study.logoImage ? (
                    <div className="flex items-center h-8 md:h-10 max-w-[160px] md:max-w-[200px] shrink-0">
                      <img 
                        src={study.logoImage} 
                        alt={study.logoText || "Client Logo"} 
                        className="h-full w-full object-contain object-left mix-blend-multiply opacity-80 group-hover:opacity-100 transition-opacity duration-500 ease-out" 
                      />
                    </div>
                  ) : study.logoText ? (
                    <div className="flex items-center shrink-0">
                      <div className="h-8 px-3 rounded-sm border border-dashed border-[#2D2422]/20 flex items-center justify-center bg-[#2D2422]/[0.02]">
                        <span className="text-[10px] font-sans font-semibold text-[#4E413E]/50 uppercase tracking-[0.08em]">
                          [ Logo: {study.logoText} ]
                        </span>
                      </div>
                    </div>
                  ) : null}
                </div>

                <h3 className="font-sans text-[1.35rem] md:text-[1.75rem] font-semibold text-[#2D2422] group-hover:text-[#8B1A33] transition-colors duration-500 ease-out mb-2 leading-[1.3]">
                  {study.title}
                </h3>

                {/* Domain Label */}
                <div className="flex flex-wrap items-center gap-1.5 mt-2 mb-3">
                  {study.domains?.map((domain, i) => (
                    <div key={i} className="flex items-center">
                      <span className="text-[11px] md:text-[12px] font-sans font-semibold uppercase tracking-[0.1em] text-[#4E413E]/80">
                        {domain.toUpperCase()}
                      </span>
                      {i < (study.domains?.length || 0) - 1 && (
                        <span className="mx-1.5 text-[#2D2422]/20 text-[10px]">•</span>
                      )}
                    </div>
                  ))}
                </div>
                
                <p className="text-[#4E413E]/90 font-sans text-[15px] md:text-[16px] leading-[1.65] font-normal mt-1 md:mt-2 max-w-2xl">
                  {study.question}
                </p>
              </div>
              
              {/* Modern Professional Tertiary CTA */}
              <div className="px-6 sm:px-8 md:px-10 pb-6 sm:pb-8 md:pb-10 mt-auto flex items-center justify-start">
                <div className="inline-flex items-center gap-1.5 text-[#8B1A33] group-hover:text-[#C9942E] transition-colors duration-300 relative after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-[1.5px] after:bg-[#C9942E] group-hover:after:w-full after:transition-all after:duration-300">
                  <span className="font-sans text-[12px] uppercase tracking-[0.1em] font-bold">
                    View Case Study
                  </span>
                  <ArrowUpRight className="w-4 h-4 group-hover:translate-x-[2px] group-hover:-translate-y-[2px] transition-transform duration-300 ease-out" />
                </div>
              </div>
            </div>
            </a>
          </div>
        </motion.div>
      ))}
    </div>
  );
}