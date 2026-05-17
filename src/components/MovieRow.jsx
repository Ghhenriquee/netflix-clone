import { useRef } from "react";
import { motion } from "framer-motion";

export default function MovieRow({ title, movies, onSelect }) {
  const rowRef = useRef(null);

  const scroll = (dir) => {
    if (rowRef.current) {
      rowRef.current.scrollBy({ left: dir * 600, behavior: "smooth" });
    }
  };

  return (
    <div className="px-4 md:px-12 group/row">
      <h2 className="text-white font-bold text-lg mb-3 pl-1">{title}</h2>

      <div className="relative">
        <button
          onClick={() => scroll(-1)}
          className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-black/60 hover:bg-black/90 text-white w-10 h-full flex items-center justify-center opacity-0 group-hover/row:opacity-100 transition-opacity -ml-4"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>

        <div
          ref={rowRef}
          className="flex gap-2 overflow-x-auto scrollbar-hide pb-2"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {movies.map((movie, i) => (
            <MovieCard key={movie.id} movie={movie} index={i} onSelect={onSelect} />
          ))}
        </div>

        <button
          onClick={() => scroll(1)}
          className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-black/60 hover:bg-black/90 text-white w-10 h-full flex items-center justify-center opacity-0 group-hover/row:opacity-100 transition-opacity -mr-4"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>
    </div>
  );
}

function MovieCard({ movie, index, onSelect }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.05 }}
      className="relative flex-none w-40 md:w-52 cursor-pointer group/card"
      onClick={() => onSelect(movie)}
    >
      <div className="relative rounded-md overflow-hidden">
        <img
          src={movie.thumbnail}
          alt={movie.title}
          className="w-full h-28 md:h-32 object-cover transition-transform duration-300 group-hover/card:scale-105"
        />
        <div className="absolute inset-0 bg-black/0 group-hover/card:bg-black/40 transition-all duration-300 flex items-center justify-center">
          <div className="opacity-0 group-hover/card:opacity-100 transition-opacity duration-300">
            <div className="w-10 h-10 rounded-full bg-white/90 flex items-center justify-center">
              <svg className="w-5 h-5 fill-black ml-0.5" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-1.5 px-0.5">
        <p className="text-white/80 text-xs truncate group-hover/card:text-white transition-colors">
          {movie.title}
        </p>
        <div className="flex items-center gap-1.5 mt-0.5">
          <span className="text-green-400 text-xs font-semibold">{movie.match}%</span>
          <span className="text-white/40 text-xs">{movie.year}</span>
        </div>
      </div>
    </motion.div>
  );
}