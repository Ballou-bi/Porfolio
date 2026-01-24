import { motion } from "framer-motion";
import { LetterText, Pencil, Puzzle } from "lucide-react";

const ListeTest = () => {
  const container = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.3 } },
  };

  const item = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, y: 0 },
  };

  const AboutSection = [
    {
      id: 1,
      titre: "Developpeur front-end",
      description:
        "je suis un devellopeur font-ende avec une bonne experience.",
      icon: <LetterText className="text-accent scale-150" />,
    },
    {
      id: 2,
      titre: "Webdesigner",
      description:
        "je suis un webdesingner ayant travailler sur differnts projets tout en eguisant une excellente technique et pratique.",
      icon: <Puzzle className="text-accent scale-150" />,
    },
    {
      id: 3,
      titre: "Infographiste",
      description:
        "je suis en graphisme poli au fil du temps entre stage et poste en tant que graphist dans quelques start-up de la place. ",
      icon: <Pencil className="text-accent scale-150" />,
    },
  ];
  return (
    <div className="flex flex-col items-center justify-center h-screen gap-4 text-white bg-base-300">
      <motion.ul
        className="  font-bold items-center md:ml-4 space-y-4"
        variants={container}
        initial="hidden"
        animate="visible"
      >
        {AboutSection.map((section) => (
          <motion.li
            key={section.id}
            variants={item}
            className="flex flex-col md:flex-row items-center bg-base-100 p-4 rounded-xl md:w-96 shadow-xl"
          >
            <div className="mb-2 md:mb-0"> {section.icon} </div>
            <div className="md:ml-4 text-center md:text-left">
              <h2 className="text-xl font-bold mb-1">{section.titre}</h2>
              <p className="text-sm">{section.description}</p>
            </div>
          </motion.li>
        ))}
      </motion.ul>
    </div>
  );
};

export default ListeTest;
