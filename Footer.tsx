import { PhulkariMotif } from "./PhulkariMotif";

export function Footer() {
  return (
    <footer className="bg-[#2D2422] text-[#FDFBF7] pt-16 pb-8 mt-16 relative overflow-hidden group">
      {/* Phulkari Motif */}
      <div className="absolute top-8 right-8 md:top-12 md:right-12 opacity-20 pointer-events-none">
        <PhulkariMotif className="w-16 h-16 text-[#C9942E]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16 mt-4">
          <div className="max-w-3xl">
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-[#C9942E] leading-snug">
              Design solves problems.<br/>
              Then finds better ones.
            </h2>
          </div>
          
          <div className="flex pb-4">
            <div className="flex flex-col md:flex-row flex-wrap gap-8 md:gap-12 text-sm uppercase tracking-[0.25em] font-medium text-[#FDFBF7]/90">
              <a href="https://www.linkedin.com/in/rizak-raj-singh-nanda-615203189/" target="_blank" rel="noopener noreferrer" className="hover:text-[#C9942E] transition-colors relative group flex items-center gap-2">
                LinkedIn
                <PhulkariMotif className="w-3 h-3 opacity-0 group-hover:opacity-100 group-hover:rotate-90 transition-all duration-300 text-[#C9942E]" />
                <span className="absolute -bottom-2 left-0 w-0 h-[1px] bg-[#C9942E] transition-all duration-300 group-hover:w-full"></span>
              </a>
              <a href="https://www.behance.net/rizak" target="_blank" rel="noopener noreferrer" className="hover:text-[#C9942E] transition-colors relative group flex items-center gap-2">
                Behance
                <PhulkariMotif className="w-3 h-3 opacity-0 group-hover:opacity-100 group-hover:rotate-90 transition-all duration-300 text-[#C9942E]" />
                <span className="absolute -bottom-2 left-0 w-0 h-[1px] bg-[#C9942E] transition-all duration-300 group-hover:w-full"></span>
              </a>
              <a href="https://www.instagram.com/rizak_raj/" target="_blank" rel="noopener noreferrer" className="hover:text-[#C9942E] transition-colors relative group flex items-center gap-2">
                Instagram
                <PhulkariMotif className="w-3 h-3 opacity-0 group-hover:opacity-100 group-hover:rotate-90 transition-all duration-300 text-[#C9942E]" />
                <span className="absolute -bottom-2 left-0 w-0 h-[1px] bg-[#C9942E] transition-all duration-300 group-hover:w-full"></span>
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-[#C9942E]/20 flex flex-col md:flex-row justify-between items-center gap-6 text-[#FDFBF7]/50">
          <div className="text-xs font-sans tracking-[0.1em] uppercase text-left w-full md:w-auto">© RIZAK RAJ SINGH.</div>
          <div className="font-serif italic text-lg md:text-xl text-[#C9942E]/90 text-right w-full md:w-auto">let curiosity lead learning</div>
        </div>
      </div>
    </footer>
  );
}
