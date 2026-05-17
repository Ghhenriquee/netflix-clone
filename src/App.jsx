import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import MovieRow from "./components/MovieRow";
import MovieModal from "./components/MovieModal";
import { movies } from "./data/movies";

export default function App() {
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");

  const trending = movies.filter((m) => m.category === "trending");
  const popular = movies.filter((m) => m.category === "popular");
  const action = movies.filter((m) => m.category === "action");
  const scifi = movies.filter((m) => m.category === "scifi");

  const filtered = searchQuery
    ? movies.filter((m) =>
        m.title.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : null;

  return (
    <div className="min-h-screen bg-[#141414] text-white overflow-x-hidden">
      <Navbar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />

      <AnimatePresence>
        {selectedMovie && (
          <MovieModal movie={selectedMovie} onClose={() => setSelectedMovie(null)} />
        )}
      </AnimatePresence>

      {filtered ? (
        <div className="pt-28 px-4 md:px-12">
          <h2 className="text-2xl font-bold mb-6 text-white/80">
            Resultados para "{searchQuery}"
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
            {filtered.map((movie) => (
              <motion.div
                key={movie.id}
                whileHover={{ scale: 1.05 }}
                className="cursor-pointer rounded-md overflow-hidden"
                onClick={() => setSelectedMovie(movie)}
              >
                <img
                  src={movie.thumbnail}
                  alt={movie.title}
                  className="w-full h-40 object-cover"
                />
              </motion.div>
            ))}
          </div>
        </div>
      ) : (
        <>
          <Hero movie={trending[0]} onPlay={() => setSelectedMovie(trending[0])} />
          <div className="relative z-10 -mt-32 pb-20 space-y-8">
            <MovieRow title="🔥 Em Alta" movies={trending} onSelect={setSelectedMovie} />
            <MovieRow title="⭐ Populares" movies={popular} onSelect={setSelectedMovie} />
            <MovieRow title="💥 Ação" movies={action} onSelect={setSelectedMovie} />
            <MovieRow title="🚀 Ficção Científica" movies={scifi} onSelect={setSelectedMovie} />
          </div>
        </>
      )}
    </div>
  );
}