import { useLocation, Navigate, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import LoadingCard from "../components/HomePage/LoadingCard";
import MovieCard from "../components/HomePage/MovieCard";
import Backbutton from "../components/Backbutton";

const Recommendations = () => {
  const location = useLocation();
  const mood = location.state?.mood || "Sad";
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [showResults, setShowResults] = useState(false);

  // If user refreshes page → redirect home
  if (!mood) {
    return <Navigate to="/" replace />;
  }

  return (
    <section className=" bg-[#121212] px-6 py-16">
      <AnimatePresence mode="wait">
        {/* Loader */}
        {loading && (
          <motion.div
            key="loader"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex justify-center"
          >
            <LoadingCard
              mood={mood.name}
              accentColor={mood.accentColor}
              onComplete={() => {
                setLoading(false);
                setShowResults(true);
              }}
            />
          </motion.div>
        )}

        {/* Results */}
        {showResults && (
          <motion.div
            key="results"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="mx-auto max-w-6xl"
          >
            <Backbutton navigate={navigate}/>
            <h2 className="mb-10 text-center text-3xl font-semibold text-[#EDEDED]">
              Movies for{" "}
              <span style={{ color: mood.accentColor }}>
                {mood.name}
              </span>{" "}
              mood
            </h2>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3">
              {mockMovies.map((movie) => (
                <MovieCard
                  key={movie.id}
                  movie={movie}
                  accentColor={mood.accentColor}
                />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Recommendations;


const mockMovies = [
  {
  id: 1,
  title: "The Pursuit of Happyness",
  runtime: "117 min",
  platform: "Netflix",
  poster:
    "https://image.tmdb.org/t/p/w500/example.jpg",
  genres: ["Drama", "Biography"],
  actors: ["Will Smith", "Jaden Smith"]
},
{
  id: 2,
  title: "The Pursuit of Happyness",
  runtime: "117 min",
  platform: "Prime",
  poster:
    "https://image.tmdb.org/t/p/w500/example.jpg",
  genres: ["Drama", "Biography"],
  actors: ["Will Smith", "Jaden Smith"]
},
{
  id: 3,
  title: "The Pursuit of Happyness",
  runtime: "117 min",
  platform: "Disney",
  poster:
    "https://image.tmdb.org/t/p/w500/example.jpg",
  genres: ["Drama", "Biography"],
  actors: ["Will Smith", "Jaden Smith"]
}


];
