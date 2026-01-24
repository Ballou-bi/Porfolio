import { motion } from "framer-motion";
import Moi from "../assets/Moi/Moi.jpg";
import BtnContact from "./BtnContact";
// import { useEffect, useState } from "react";

const Home = () => {
  //   const [estGrand, setEstGrand] = useState(true);
  //   useEffect(() => {
  //     const chargement = () => {
  //       setEstGrand(window.innerWidth >= 768);
  //     };
  //     chargement();
  //     window.addEventListener("resize", chargement);
  //     return () => window.removeEventListener("resize", chargement);
  //   }, []);
  return (
    <div
      className="flex flex-col-reverse md:flex-row justify-center items-center md:my-30 my-10"
      id="Home"
    >
      <div className="flex flex-col  ">
        <motion.h1
          initial={/*estGrand ?*/ { y: -100, opacity: 0 } /*: {} */}
          animate={/*estGrand ?*/ { y: 0, opacity: 1 } /*: {} */}
          transition={{ duration: 1.3 }}
          viewport={{ once: true, amount: 0.2 }}
          className="text-5xl md:text-6xl font-bold text-center md:text-left mt-4 md:mt-0"
        >
          Bonjours, <br /> Je suis{" "}
          <span className="text-accent ">Ange desire.</span>
        </motion.h1>

        <motion.p
          initial={/*estGrand ?*/ { x: -200, opacity: 0 } /*: {} */}
          animate={/*estGrand ?*/ { x: 0, opacity: 1 } /*: {} */}
          transition={{ duration: 1, delay: 0.5 }}
          className="my-4 text-md text-center md:text-left"
        >
          Développeur web et un infographiste passionné. <br /> Je crée des
          applications et des designs intuitifs, élégants et adaptés à vos
          besoins.
        </motion.p>
        <motion.button
          initial={/*estGrand ?*/ { y: 100, opacity: 0 } /*: {} */}
          animate={/*estGrand ?*/ { y: 0, opacity: 1 } /*: {} */}
          transition={{ duration: 1, delay: 0.8 }}
          className="button"
        >
          <BtnContact />
        </motion.button>
      </div>

      <div className="md:ml-60 z-100">
        <img
          src={Moi}
          alt=""
          className="w-96 h-96 object-cover  border-8 border-accent shadow-xl "
          style={{
            borderRadius: "58% 42% 70% 30% / 30% 64% 36% 70% ",
          }}
        />
      </div>
    </div>
  );
};

export default Home;
