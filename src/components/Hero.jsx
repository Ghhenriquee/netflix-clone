import { motion } from "framer-motion";

export default function Hero({ movie, onPlay }) {
  if (!movie) return null;

  return (
    <div className="relative h-[85vh] w-full overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={movie.backdrop}
          alt={movie.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#141414] via-[#141414]/60 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-transparent to-transparent" />
      </div>

      <div className="absolute bottom-[30%] left-4 md:left-12 max-w-xl">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="flex items-center gap-2 mb-3">
            <span className="text-[#E50914] font-black text-sm tracking-widest uppercase">N</span>
            <span className="text-white/70 text-xs tracking-[0.3em] uppercase">Série</span>
          </div>

          <h1 className="text-4xl md:text-6xl font-black leading-none mb-4 drop-shadow-2xl">
            {movie.title}
          </h1>

          <div className="flex items-center gap-3 text-sm mb-4 text-white/80">
            <span className="text-green-400 font-bold">{movie.match}% relevante</span>
            <span>{movie.year}</span>
            <span className="border border-white/40 px-1.5 py-0.5 text-xs">{movie.rating}</span>
            <span>{movie.duration}</span>
          </div>

          <p className="text-white/80 text-sm md:text-base leading-relaxed mb-6 max-w-md line-clamp-3">
            {movie.description}
          </p>

          <div className="flex gap-3">
            <button
              onClick={onPlay}
              className="flex items-center gap-2 bg-white text-black font-bold px-6 py-3 rounded hover:bg-white/80 transition-colors text-sm"
            >
              <svg className="w-5 h-5 fill-black" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z" />
              </svg>
              Assistir
            </button>
            <button
              onClick={onPlay}
              className="flex items-center gap-2 bg-white/20 text-white font-bold px-6 py-3 rounded hover:bg-white/30 transition-colors text-sm backdrop-blur-sm"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Mais informações
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}