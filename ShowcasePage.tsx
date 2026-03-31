import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import showcase1 from 'figma:asset/dbadd56e7331c45af8f05a32310f926aecd13736.png';
import showcase2 from 'figma:asset/720287dd5133063d18ee9a4e13b42090328a22d3.png';
import showcase3 from 'figma:asset/e2df94a3e6a1dd70ff09c20236bdfc8522999f2a.png';
import showcase4 from 'figma:asset/74718315da31c7b64d12c5de22b0bffc2800f67a.png';
import showcase5 from 'figma:asset/b1296144d8220a86d2ce4d7b308ef0368b56c564.png';
import showcase6 from 'figma:asset/05254ba26410f4a0b9dd61d60f87d76c9e34360a.png';
import showcase7 from 'figma:asset/3579470754e9634102873eda5f5ccbc4558264b9.png';
import showcase8 from 'figma:asset/c4fa1f5958ef1b518d2dfebbad0d06bdd5752d9d.png';
import showcase9 from 'figma:asset/9c93d79101b152f65101905bcf8a3395eeaf6f27.png';
import showcase10 from 'figma:asset/d049852a316037a9b1e9ad9b2059a342f5024361.png';
import showcase11 from 'figma:asset/f803ae1f34ea9396cd616828165a2b317921bc11.png';
import showcase12 from 'figma:asset/d68c57d5054b8a8b6481e00643aee284cd37b647.png';
import showcase13 from 'figma:asset/d81dc387f4785fdf0f07485ce37fd40ffdc1dfb9.png';
import showcase14 from 'figma:asset/f2ccc3f7906ea2318150e0fe8650012188ab971f.png';
import showcase15 from 'figma:asset/8d3230d59e7c6cdfe171e8f5bd1f826090c22bdd.png';
import showcase16 from 'figma:asset/b4ffdbfeed37538e428beefebbb20afa43616276.png';
import showcase17 from 'figma:asset/d2236b828f762cfe5383acf64fe19050ac6fefe1.png';
import showcase18 from 'figma:asset/b74f5007a3e46b5ea7de68a731ec39b8275ea9e4.png';
import showcase19 from 'figma:asset/56892e5f55cb92cf0c18506262b6596db1fa3fd5.png';
import showcase20 from 'figma:asset/a67f9d9ce3e2623b7e6f697ff5ef01e4669f187d.png';
import showcase21 from 'figma:asset/fa698f6d49abb3ba28be1b7f8580376d4524af1d.png';
import showcase22 from 'figma:asset/4266fab5e6f8c2fa06eb627fda658a4d9e0f5d9e.png';
import newArtwork1 from 'figma:asset/ccaab7d16c7843b6e9964a448b30dbd643bb737c.png';
import newArtwork2 from 'figma:asset/dc3b2aa07f86660d9a81f2f6e7d1a0fd4df30c7b.png';

const galleryItems = [
  { src: showcase2, alt: "Gurdwara in the Clouds", category: "Photography", type: "Photography" },
  { src: showcase1, alt: "Varanasi Boat Crafting", category: "Photography", type: "Photography" },
  { src: showcase4, alt: "Woman Painting", category: "Artworks", type: "Oil Painting" },
  { src: showcase9, alt: "Sunlit Portrait", category: "Photography", type: "Photography" },
  { src: newArtwork1, alt: "Whale in the Mountains", category: "Artworks", type: "Digital Artwork" },
  { src: showcase17, alt: "Sikh Man Portrait", category: "Photography", type: "Photography" },
  { src: showcase14, alt: "Woman Painting from Back", category: "Artworks", type: "Oil Painting" },
  { src: showcase3, alt: "Young Warrior", category: "Photography", type: "Photography" },
  { src: showcase10, alt: "Tree Silhouette Moon", category: "Photography", type: "Photography" },
  { src: newArtwork2, alt: "City Inception Illusion", category: "Artworks", type: "Digital Artwork" },
  { src: showcase13, alt: "Portrait in Blue", category: "Photography", type: "Photography" },
  { src: showcase6, alt: "Abstract Portrait Artwork", category: "Artworks", type: "Digital Illustration" },
  { src: showcase12, alt: "Golden Temple Reflection", category: "Photography", type: "Photography" },
  { src: showcase16, alt: "Abstract Reclining Figure", category: "Artworks", type: "Oil Painting" },
  { src: showcase18, alt: "Kitten in Leaves", category: "Photography", type: "Photography" },
  { src: showcase21, alt: "Turban Portrait Sketch", category: "Artworks", type: "Digital Illustration" },
  { src: showcase19, alt: "Sunflower and Bee", category: "Photography", type: "Photography" },
  { src: showcase5, alt: "Praying Figure Artwork", category: "Artworks", type: "Oil Painting" }
];

export function ShowcasePage() {
  const [filter, setFilter] = useState<"All" | "Artworks" | "Photography">("All");
  const [selectedImage, setSelectedImage] = useState<null | typeof galleryItems[0]>(null);

  const filteredItems = filter === "All" ? galleryItems : galleryItems.filter(item => item.category === filter);

  const navigateImage = useCallback((direction: number) => {
    if (!selectedImage) return;
    const currentIndex = filteredItems.findIndex(item => item.src === selectedImage.src);
    if (currentIndex === -1) return;
    let nextIndex = currentIndex + direction;
    if (nextIndex < 0) nextIndex = filteredItems.length - 1;
    if (nextIndex >= filteredItems.length) nextIndex = 0;
    setSelectedImage(filteredItems[nextIndex]);
  }, [selectedImage, filteredItems]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!selectedImage) return;
      if (e.key === "ArrowRight") navigateImage(1);
      if (e.key === "ArrowLeft") navigateImage(-1);
      if (e.key === "Escape") setSelectedImage(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedImage, navigateImage]);

  return (
    <main className="pt-32 pb-24 px-6 max-w-[1400px] mx-auto min-h-screen relative">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="w-full text-left mb-20 relative z-10"
      >
        <span className="text-[#8B1A33] font-sans text-xs tracking-[0.3em] uppercase mb-4 block">
          Curated Exhibition
        </span>
        <h1 className="font-serif text-5xl md:text-8xl text-[#2D2422] leading-tight">
          Selected Works
        </h1>
        <p className="max-w-2xl mt-8 mb-12 text-[#2D2422]/70 font-sans text-lg md:text-xl font-light leading-relaxed">
          A seamless blend of modern minimalism and vibrant maximalism. This collection brings together cultural explorations, analog warmth, and the vivid essence of everyday life without boundaries.
        </p>

        {/* Interactive Filter */}
        <div className="flex flex-wrap gap-2 md:gap-3 justify-center md:text-left md:justify-start w-full overflow-x-auto pb-2 -mx-2 px-2 md:mx-0 md:px-0 md:pb-0 scrollbar-hide">
          {(["All", "Artworks", "Photography"] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2 md:px-6 md:py-2.5 rounded-sm font-sans text-xs md:text-sm tracking-[0.15em] uppercase transition-all duration-300 border-2 whitespace-nowrap ${
                filter === f 
                  ? 'bg-[#8B1A33] border-[#8B1A33] text-[#F3EDE3] shadow-md' 
                  : 'bg-transparent border-[#EBE3D5] text-[#4E413E] hover:border-[#C9942E] hover:text-[#8B1A33]'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </motion.div>

      {/* Masonry Gallery */}
      <motion.div 
        layout
        className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-4 sm:gap-6 space-y-4 sm:space-y-6 mt-12"
      >
        <AnimatePresence mode="popLayout">
          {filteredItems.map((item) => (
            <motion.div
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.4 }}
              key={item.src}
              className="break-inside-avoid inline-block w-full group relative overflow-hidden rounded-sm cursor-pointer shadow-sm hover:shadow-xl transition-shadow bg-[#EBE3D5]"
              onClick={() => setSelectedImage(item)}
            >
              <img
                src={item.src}
                alt={item.alt}
                loading="lazy"
                className="w-full h-auto object-cover transform transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 bg-[#2D2422]/95 backdrop-blur-md"
            onClick={() => setSelectedImage(null)}
          >
            {/* Navigation Arrows */}
            <button
              className="absolute left-2 sm:left-6 top-1/2 -translate-y-1/2 text-[#EBE3D5]/60 hover:text-[#C9942E] transition-colors duration-300 p-3 sm:p-4 rounded-full z-50 group"
              onClick={(e) => { e.stopPropagation(); navigateImage(-1); }}
              aria-label="Previous image"
            >
              <ChevronLeft className="w-8 h-8 sm:w-10 sm:h-10" />
            </button>

            <button
              className="absolute right-2 sm:right-6 top-1/2 -translate-y-1/2 text-[#EBE3D5]/60 hover:text-[#C9942E] transition-colors duration-300 p-3 sm:p-4 rounded-full z-50 group"
              onClick={(e) => { e.stopPropagation(); navigateImage(1); }}
              aria-label="Next image"
            >
              <ChevronRight className="w-8 h-8 sm:w-10 sm:h-10" />
            </button>

            {/* Close Button */}
            <button 
              className="absolute top-6 right-6 sm:top-8 sm:right-8 text-[#EBE3D5]/60 hover:text-[#C9942E] transition-colors duration-300 p-3 z-50 group"
              onClick={() => setSelectedImage(null)}
              aria-label="Close modal"
            >
              <X className="w-8 h-8" />
            </button>

            <AnimatePresence mode="wait">
              <motion.div
                key={selectedImage.src}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.2 }}
                className="relative max-w-5xl w-full max-h-[90vh] flex flex-col items-center justify-center pointer-events-auto"
                onClick={(e) => e.stopPropagation()}
              >
                <img
                  src={selectedImage.src}
                  alt={selectedImage.alt}
                  className="w-auto h-auto max-w-full max-h-[70vh] object-contain shadow-2xl rounded-sm border border-[#EBE3D5]/10"
                />
                <div className="mt-6 text-center max-w-2xl mx-auto px-12">
                  <div className="flex items-center justify-center gap-3">
                    <span className="w-8 h-[1px] bg-[#C9942E]"></span>
                    <span className="font-sans text-[#C9942E] text-xs font-semibold tracking-[0.2em] uppercase">{selectedImage.type}</span>
                    <span className="w-8 h-[1px] bg-[#C9942E]"></span>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
