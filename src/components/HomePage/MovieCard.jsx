import { motion } from "framer-motion";
import MovieImage from "./../../../public/image.jfif"

const platformColors = {
  Netflix: "#E50914",
  Prime: "#00A8E1",
  Disney: "#113CCF",
};

const MovieCard = ({ movie, accentColor }) => {
  return (
    <motion.div
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3 }}
      className="
        overflow-hidden rounded-2xl
        border border-[#2A2A2A]
        bg-[#1A1A1A]
      "
      style={{
        boxShadow: `0 0 30px ${accentColor}20`,
      }}
    >
      {/* Poster */}
      <div className="relative h-60 w-full">
        <img
          src={MovieImage}
          alt={movie.title}
          className="h-full w-full object-cover"
        />

        {/* Platform Badge */}
        <span
          className="absolute right-3 top-3 rounded-full px-3 py-1 text-xs font-semibold text-white"
          style={{
            backgroundColor:
              platformColors[movie.platform] || "#444",
          }}
        >
          {movie.platform}
        </span>
      </div>

      {/* Content */}
      <div className="p-5">
        {/* Title */}
        <h3 className="text-lg font-semibold text-[#EDEDED]">
          {movie.title}
        </h3>

        {/* Meta */}
        <p className="mt-1 text-sm text-[#9E9E9E]">
          {movie.runtime}
        </p>

        {/* Actors */}
        <p className="mt-4 text-sm text-[#BDBDBD]">
          <span className="text-[#9E9E9E]">Starring:</span>{" "}
          {movie.actors.join(", ")}
        </p>
               <div className="mt-3 flex flex-wrap justify-center align-center gap-2">
          {movie.genres.map((genre) => (
            <span
              key={genre}
              className="rounded-full bg-[#222222] px-3 py-1 text-xs text-[#CFCFCF]"
            >
              {genre}
            </span>
          ))}
        </div>

      </div>
    </motion.div>
  );
};

export default MovieCard;
