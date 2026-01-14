import {motion} from "framer-motion";

const Backbutton = ({ navigate }) => {
  return (
<motion.button
  onClick={() => navigate("/")}
  initial={{ opacity: 0, scale: 0.8 }}
  animate={{ opacity: 1, scale: 1 }}
  whileHover={{ scale: 1.1, x: -4 }}
  whileTap={{ scale: 0.95 }}
  transition={{ duration: 0.3 }}
  className="
    mb-10 flex h-12 w-12 items-center justify-center
    rounded-full
    bg-[#1A1A1A]
    border border-[#2A2A2A]
    text-xl text-white
    relative cursor-pointer
  "
>
  ←
</motion.button>
  );
};

export default Backbutton;
