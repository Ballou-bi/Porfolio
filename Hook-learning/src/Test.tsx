import { useState } from "react";
import { motion } from "framer-motion";

const Test = () => {
  const [count, setCount] = useState(0);

  const chargement = () => {
    setCount(count + 1);
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen gap-4">
      {/* gap-4 ajoute un petit espace entre le titre et le bouton */}
      <motion.h1
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 1.5, repeat: Infinity }}
        className="text-4xl font-bold"
      >
        Vous ferez une incrémentation de un pas
      </motion.h1>

      <motion.button
        whileHover={{ scale: 1.2, color: "#ffffff" }}
        className="bg-primary text-white px-4 py-2 rounded"
        // bg-primary color option
        onClick={chargement}
      >
        Cliquez {count}
      </motion.button>
    </div>
  );
};

export default Test;
