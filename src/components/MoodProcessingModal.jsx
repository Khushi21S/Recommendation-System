import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

const steps = [
  "Analyzing your mood",
  "Understanding tone and intent",
];

const MoodProcessingModal = ({ isOpen, onComplete }) => {
  const [stepIndex, setStepIndex] = useState(0);

  useEffect(() => {
    if (!isOpen) return;

    setStepIndex(0);

    const interval = setInterval(() => {
      setStepIndex((prev) => (prev < steps.length - 1 ? prev + 1 : prev));
    }, 3000);

    const timeout = setTimeout(() => {
      onComplete();
    }, 6000);

    return () => {
      clearInterval(interval);
      clearTimeout(timeout);
    };
  }, [isOpen, onComplete]);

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

          {/* Card */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="relative z-10 w-full max-w-md rounded-2xl border border-[#2A2A2A] bg-[#1A1A1A] px-6 py-8 text-center"
          >
            {/* Loader */}
            <div className="mx-auto mb-6 h-12 w-12 rounded-full border-2 border-[#2A2A2A] border-t-[#EDEDED] animate-spin" />

            {/* Main text */}
            <h3 className="text-lg font-semibold text-[#EDEDED]">
              {steps[stepIndex]}…
            </h3>

            {/* Sub text */}
            <p className="mt-2 text-sm text-[#9E9E9E]">
              Please hang tight while we personalize your recommendations
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default MoodProcessingModal;
