import { motion } from "framer-motion";
import { useEffect } from "react";

export default function MovieModal({ movie, onClose }) {
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => (document.body.style.overflow = "");
  }, []);

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" />

      <motion.div
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0, y: 20 }}
        transition={{ type: "spring", damping: 25, stiffness: 300 }}
        className="relative z-10 bg-[#181818] rounded-xl overflow-hidden w-full max-w-2xl max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative h-64 md:h-80">
          <img
            src={movie.backdrop}
            alt={movie.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#181818] via-[#181818]/20 to-transparent" />

          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-8 h-8 rounded-full bg-[#181818] flex items-center justify-center hover:bg-[#333] transition-colors"
          >
            <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          <div className="absolute bottom-4 left-6 right-6">
            <h2 className="text-3xl font-black text-white drop-shadow-lg">{movie.title}</h2>
          </div>
        </div>

        <div className="p-6">
          <div className="flex items-center gap-3 mb-6">
            <button className="flex items-center gap-2 bg-white text-black font-bold px-5 py-2.5 rounded-md hover:bg-white/80 transition-colors text-sm">
              <svg className="w-4 h-4 fill-black" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z" />
              </svg>
              Assistir
            </button>
            <button className="w-10 h-10 rounded-full border-2 border-white/40 flex items-center justify-center hover:border-white transition-colors">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
            </button>
            <button className="w-10 h-10 rounded-full border-2 border-white/40 flex items-center justify-center hover:border-white transition-colors">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905 0 .714-.211 1.412-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5" />
              </svg>
            </button>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <div className="flex items-center gap-3 text-sm mb-3 flex-wrap">
                <span className="text-green-400 font-bold text-base">{movie.match}% relevante</span>
                <span className="text-white/60">{movie.year}</span>
                <span className="border border-white/30 px-1.5 py-0.5 text-xs text-white/70">{movie.rating}</span>
                <span className="text-white/60">{movie.duration}</span>
              </div>
              <p className="text-white/80 text-sm leading-relaxed">{movie.description}</p>
            </div>

            <div className="space-y-2 text-sm">
              <div>
                <span className="text-white/40">Gêneros: </span>
                <span className="text-white/80">{movie.genres?.join(", ")}</span>
              </div>
              <div>
                <span className="text-white/40">Elenco: </span>
                <span className="text-white/80">{movie.cast?.join(", ")}</span>
              </div>
              <div>
                <span className="text-white/40">Diretor: </span>
                <span className="text-white/80">{movie.director}</span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 mt-6">
            {movie.genres?.map((g) => (
              <span key={g} className="bg-white/10 text-white/60 text-xs px-3 py-1 rounded-full">
                {g}
              </span>
            ))}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}