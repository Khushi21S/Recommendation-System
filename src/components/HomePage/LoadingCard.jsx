import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const LoadingCard = ({ mood, accentColor, onComplete }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          onComplete?.();
          return 100;
        }
        return prev + 1;
      });
    }, 20); // controls speed

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <motion.div
      layout
      className="
        flex flex-col items-center justify-center
        rounded-2xl border border-[#2A2A2A]
        bg-[#1A1A1A]
        px-10 py-14 text-center
        w-[280px]
      "
      style={{
        boxShadow: `0 0 40px ${accentColor}40`,
      }}
    >
      {/* Circular Loader */}
      <div className="relative mb-6 h-16 w-16">
        <svg className="h-full w-full rotate-[-90deg]">
          <circle
            cx="32"
            cy="32"
            r="28"
            stroke="#2A2A2A"
            strokeWidth="4"
            fill="none"
          />
          <motion.circle
            cx="32"
            cy="32"
            r="28"
            stroke={accentColor}
            strokeWidth="4"
            fill="none"
            strokeDasharray={2 * Math.PI * 28}
            strokeDashoffset={
              2 * Math.PI * 28 * (1 - progress / 100)
            }
            transition={{ ease: "linear" }}
          />
        </svg>

        {/* Percentage */}
        <span className="absolute inset-0 flex items-center justify-center text-sm font-semibold text-[#EDEDED]">
          {progress}%
        </span>
      </div>

      {/* Text */}
      <h2 className="text-lg font-semibold text-[#EDEDED]">
        Finding{" "}
        <span style={{ color: accentColor }}>{mood}</span> movies
      </h2>

      <p className="mt-2 text-sm text-[#9E9E9E]">
        Please wait a moment
      </p>
    </motion.div>
  );
};

export default LoadingCard;
