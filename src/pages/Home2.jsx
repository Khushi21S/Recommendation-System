import { motion } from "framer-motion";
import ModInput from "../components/ModInput";
import { useEffect, useState } from "react";
import MoodProcessingModal from "../components/MoodProcessingModal.jsx";
import MoodConfirmationModal from "../components/MoodConfirmationModal.jsx";

const Home2 = () => {
  const [value, setValue] = useState("");
  const [flowState, setFlowState] = useState("idle");

  const detectedMood = {
    mood: "Relaxed",
    confidence: 0.82,
    explanation:
      "You mentioned feeling tired and wanting something comforting.",
    accentColor: "#4ADE80",
  };

  const onButtonClick = () => {
    setFlowState("processing");
  };
  return (
    <section className="bg-[#121212] px-6 py-16">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-12 text-center"
      >
        <h1 className="text-3xl font-bold text-[#EDEDED]">
          How are you feeling today?
        </h1>
        <h4 className="mt-3 text-[#9E9E9E] italic">
          Write something and we’ll recommend movies for you
        </h4>
      </motion.div>
      <ModInput onSubmit={onButtonClick} value={value} onChange={setValue} />
      <MoodProcessingModal
        isOpen={flowState === "processing"}
        onComplete={() => {
          // fake AI result could be set here
          setFlowState("confirming");
        }}
      />
      <MoodConfirmationModal
        isOpen={flowState === "confirming"}
        {...detectedMood}
        onConfirm={() => {
          setFlowState("done");
          // navigate to recommendations
        }}
        onChange={() => {
          setFlowState("idle");
        }}
      />
    </section>
  );
};

export default Home2;
