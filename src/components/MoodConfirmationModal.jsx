import { AnimatePresence, motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

const MoodConfirmationModal = ({
  isOpen,
  mood,
  confidence,
  explanation,
  accentColor = "#EDEDED",
  onConfirm,
  onChange,
}) => {
    const navigate = useNavigate();
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          {/* Overlay */}
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />

          {/* Modal Card */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="relative z-10 w-full max-w-md rounded-2xl border border-[#2A2A2A] bg-[#1A1A1A] px-6 py-8 text-center"
          >
            {/* Title */}
            <h3 className="text-lg font-semibold text-[#EDEDED]">
              We think you’re feeling
            </h3>

            {/* Mood Badge */}
            <div
              className="mx-auto mt-4 w-fit rounded-full px-6 py-2 text-lg font-semibold"
              style={{
                color: accentColor,
                border: `1px solid ${accentColor}33`,
                boxShadow: `0 0 20px ${accentColor}22`,
              }}
            >
              {mood}
            </div>

            {/* Confidence */}
            {confidence && (
              <p className="mt-2 text-sm text-[#9E9E9E]">
                Confidence: {(confidence * 100).toFixed(0)}%
              </p>
            )}

            {/* Explanation */}
            {explanation && (
              <p className="mt-4 text-sm text-[#9E9E9E] leading-relaxed">
                {explanation}
              </p>
            )}

            {/* Actions */}
            <div className="mt-6 flex flex-col gap-3">
              <button
                onClick={() => navigate("/recommendations")}
                className="rounded-xl bg-[#EDEDED] py-2 font-medium text-[#121212] cursor-pointer transition hover:opacity-90"
              >
                Yes, show me movies
              </button>

              <button
                onClick={onConfirm}
                className="rounded-xl border border-[#2A2A2A] py-2 text-[#EDEDED] cursor-pointer transition hover:bg-[#2A2A2A]"
              >
                Change mood
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default MoodConfirmationModal;
