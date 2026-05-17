import { useState, useEffect } from "react";
import { motion } from "framer-motion";

export default function Navbar({ searchQuery, setSearchQuery }) {
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-4 md:px-12 py-4 transition-all duration-500 ${
        scrolled ? "bg-[#141414]" : "bg-gradient-to-b from-black/80 to-transparent"
      }`}
    >
      <div className="flex items-center gap-8">
        <span className="text-[#E50914] font-black text-3xl tracking-tighter select-none">
          NETCLONE
        </span>
        <div className="hidden md:flex gap-6 text-sm text-white/80">
          {["Início", "Séries", "Filmes", "Novidades", "Minha Lista"].map((item) => (
            <span key={item} className="hover:text-white cursor-pointer transition-colors">
              {item}
            </span>
          ))}
        </div>
      </div>

      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          {searchOpen && (
            <motion.input
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: 200, opacity: 1 }}
              exit={{ width: 0, opacity: 0 }}
              type="text"
              placeholder="Títulos, pessoas..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-black/60 border border-white/40 text-white text-sm px-3 py-1.5 rounded outline-none placeholder-white/40 focus:border-white/80 transition-colors"
            />
          )}
          <button
            onClick={() => {
              setSearchOpen(!searchOpen);
              if (searchOpen) setSearchQuery("");
            }}
            className="text-white hover:text-white/70 transition-colors"
          >
            {searchOpen ? (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            )}
          </button>
        </div>

        <div className="w-8 h-8 rounded bg-[#E50914] flex items-center justify-center text-white font-bold text-sm cursor-pointer hover:opacity-80 transition-opacity">
          U
        </div>
      </div>
    </motion.nav>
  );
}