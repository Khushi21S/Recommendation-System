import { useNavigate } from "react-router-dom";
import Input from "./Input";
import { AnimatePresence, motion } from "framer-motion";

const InputForm = () => {
  const navigate = useNavigate();

  const handleSelect = (mood) => {
    navigate("/recommendations", {
      state: { mood },
    });
  };

  return (
    <section className="bg-[#121212] px-6 py-16">
      {/* Heading */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-12 text-center"
      >
        <h1 className="text-3xl font-bold text-[#EDEDED]">
          How are you feeling today?
        </h1>
        <h4 className="mt-3 text-[#9E9E9E] italic">
          Choose a mood and we’ll recommend movies for you
        </h4>
      </motion.div>

      {/* Mood Cards */}
      <div className="mx-auto grid max-w-5xl grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3">
        {moods.map((mood) => (
          <Input
            key={mood.id}
            mood={mood.name}
            emoji={mood.emoji}
            accentColor={mood.accentColor}
            onClick={() => handleSelect(mood)}
          />
        ))}
      </div>
    </section>
  );
};

export default InputForm;



const moods = [
  { id: "happy", name: "Happy", emoji: "😊", accentColor: "#F5C518" },
  { id: "sad", name: "Sad", emoji: "😔", accentColor: "#6CA0DC" },
  { id: "relaxed", name: "Relaxed", emoji: "😌", accentColor: "#4ADE80" },
  { id: "excited", name: "Excited", emoji: "🔥", accentColor: "#F87171" },
  { id: "thoughtful", name: "Thoughtful", emoji: "🤔", accentColor: "#A78BFA" },
];