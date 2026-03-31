import { Link, useLocation } from "react-router";
import { motion } from "motion/react";
import { PhulkariMotif } from "./PhulkariMotif";

export function Navbar() {
  const location = useLocation();

  const links = [
    { name: "HOME", path: "/" },
    { name: "PROJECTS", path: "/work" },
    { name: "SHOWCASE", path: "/showcase" },
    { name: "ABOUT", path: "/about" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#FDFBF7]/90 backdrop-blur-md border-b border-[#2D2422]/10 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 md:h-20 flex items-center justify-between">
        
        {/* Logo */}
        <Link className="flex items-center gap-2 group z-50 shrink-0 mr-3 md:mr-6" to="/">
          <div className="w-10 h-10 md:w-12 md:h-12 bg-[#2D2422]/5 rounded-sm flex items-center justify-center border border-[#2D2422]/20 group-hover:border-[#C9942E] transition-colors">
            <PhulkariMotif className="w-5 h-5 md:w-6 md:h-6 text-[#8B1A33] group-hover:rotate-90 transition-transform duration-500" />
          </div>
        </Link>
        
        {/* Navigation - Visible on all screens, optimized for mobile */}
        <nav className="flex items-center justify-end flex-1 gap-3 sm:gap-6 md:gap-8 overflow-x-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
          {links.map((link) => {
            const isActive = location.pathname === link.path || (link.path !== '/' && location.pathname.startsWith(link.path));
            
            return (
              <Link
                key={link.name}
                to={link.path}
                className={`relative text-[10px] sm:text-[11px] md:text-sm font-medium tracking-wider md:tracking-widest uppercase transition-colors py-2 whitespace-nowrap ${
                  isActive ? "text-[#8B1A33]" : "text-[#2D2422]/75 hover:text-[#2D2422]"
                }`}
              >
                {link.name}
                {isActive && (
                  <motion.div
                    layoutId="nav-indicator"
                    className="absolute -bottom-1 left-0 right-0 h-[2px] bg-[#8B1A33]"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
              </Link>
            );
          })}
        </nav>
        
      </div>
    </header>
  );
}