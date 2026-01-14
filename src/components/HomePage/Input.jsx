import { motion } from "framer-motion";

const Input = ({ mood, emoji, accentColor, onClick }) => {
  return (
    <motion.button
      layout
      onClick={onClick}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.98 }}
      className="
        relative w-full max-w-[220px]
        rounded-2xl border border-[#2A2A2A]
        bg-[#1A1A1A] p-6 text-left
        cursor-pointer
      "
      style={{
        boxShadow: `0 0 20px ${accentColor}30`,
      }}
    >
      <div className="mb-4 text-4xl">{emoji}</div>

      <h3 className="text-lg font-semibold text-[#EDEDED]">
        {mood}
      </h3>

      <span
        className="absolute bottom-0 left-0 h-1 w-full rounded-b-2xl"
        style={{ backgroundColor: accentColor }}
      />
    </motion.button>
  );
};

export default Input;
