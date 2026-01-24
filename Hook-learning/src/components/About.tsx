import { LetterText, Pencil, Puzzle } from "lucide-react";
import Titre from "./Titre";
import Moi from "../assets/Moi/Moi.jpg";

import { motion } from "framer-motion";

//   const itemVariants: Variants = {
//     hidden: {
//       opacity: 0,
//       y: 40,
//     },
//     show: {
//       opacity: 1,
//       y: 0,

//       transition: {
//         duration: 0.6,
//         ease: "easeOut",
//       },
//     },
//   };

// const containerVariants: Variants = {
//   hidden: { opacity: 0 },
//   show: {
//     opacity: 1,
//     transition: {
//       staggerChildren: 0.25,
//       delayChildren: 0.3,
//     },
//   },
// };

const AboutSection = [
  {
    id: 1,
    titre: "Developpeur front-end",
    description: "je suis un devellopeur font-ende avec une bonne experience.",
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

const container = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.5 } },
};

const item = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, y: 0 },
};

const About = () => {
  return (
    <div className="bg-base-300 p-10 mb-10 md:mb-32" id="About">
      <Titre titre="A propos" />
      <div className="md:h-screen flex justify-center items-center">
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          viewport={{ once: true, amount: 0.3 }}
          className="hidden md:block"
        >
          <img
            src={Moi}
            alt="photo"
            className="w-96 h-96 object-cover shadow-xl rounded-xl "
          />
        </motion.div>
        <div className="flex flex-col items-center justify-center min-h-screen gap-4 bg-base-300">
          <motion.ul
            className="md:ml-4 space-y-4 w-full flex flex-col items-center"
            variants={container}
            initial="hidden"
            animate="visible"
          >
            {AboutSection.map((section) => (
              <motion.li
                key={section.id}
                variants={item}
                className="
              flex flex-col md:flex-row items-center gap-3
              bg-base-100 p-4 rounded-xl
              w-full md:w-96
              shadow-lg hover:shadow-xl
              transition-shadow duration-300
            "
              >
                <div className="shrink-0 text-3xl">{section.icon}</div>

                <div className="text-center md:text-left">
                  <h2 className="text-lg md:text-xl font-semibold mb-1">
                    {section.titre}
                  </h2>
                  <p className="text-sm text-base-content/80">
                    {section.description}
                  </p>
                </div>
              </motion.li>
            ))}
          </motion.ul>
        </div>

        {/* <div className="md:ml-4 space-y-4">
          {AboutSection.map((section) => (
            <div
              key={section.id}
              className="flex flex-col md:flex-row items-center bg-base-100 p-4 rounded-xl md:w-96 shadow-xl"
            >
              <div className="mb-2 md:mb-0"> {section.icon} </div>
              <div className="md:ml-4 text-center md:text-left">
                <h2 className="text-xl font-bold mb-1">{section.titre}</h2>
                <p className="text-sm">{section.description}</p>
              </div>
            </div>
          ))}
        </div> */}
      </div>
    </div>
  );
};
export default About;
