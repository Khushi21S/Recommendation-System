import { useRef, useState } from "react";
import { motion } from "framer-motion";

const ModInput = ({ value, onChange, onSubmit }) => {
  const divRef = useRef(null);
  const [isFocused, setIsFocused] = useState(false);

  const handleInput = () => {
    onChange(divRef.current.innerText);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="mx-auto w-full max-w-3xl"
    >
      <div
        className={`
          rounded-2xl border bg-[#1A1A1A]
          px-1 py-3 transition-all
          ${isFocused
            ? "border-[#3A3A3A] shadow-[0_0_20px_rgba(255,255,255,0.05)]"
            : "border-[#2A2A2A]"
          }
        `}
      >
        {/* Contenteditable Input */}
        <div
          ref={divRef}
          contentEditable = "plaintext-only"
          suppressContentEditableWarning
          onInput={handleInput}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          data-placeholder="Describe how you're feeling in your own words…"
          className="
            min-h-[1.5rem]
            max-h-[9rem]
            overflow-y-auto
            outline-none
            text-[#EDEDED]
            text-base
            leading-relaxed
            empty:before:content-[attr(data-placeholder)]
            empty:before:text-[#7A7A7A]
          "
        />

        <div className="mt-2 flex justify-end">
          <button
            onClick={onSubmit}
            disabled={!value?.trim()}
            className="
              rounded-full px-4 py-1
              bg-[#EDEDED]
              text-[#121212]
              font-medium
              disabled:opacity-40
              transition
              cursor-pointer
            "
          >
            Detect mood
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default ModInput;
