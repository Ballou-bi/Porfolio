import { motion } from "framer-motion";
import { Computer } from "lucide-react";

const Navbar = () => {
  return (
    <div className="flex justify-center md:justify-between items-center p-4">
      <motion.a
        href="#"
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 1.5, repeat: Infinity }}
        className=" flex items-center font-bold text-3xl md:text-2xl"
      >
        <Computer className="mr-2" />
        Ange
        <span className="text-accent">Ballou</span>
      </motion.a>
      <ul className="hidden md:flex space-x-4">
        <li>
          <a href="#" className="btn btn-sm btn-ghost">
            Acceuil
          </a>
        </li>

        <li>
          <a href="#" className="btn btn-sm btn-ghost">
            A propos
          </a>
        </li>

        <li>
          <a href="#" className="btn btn-sm btn-ghost">
            Mes experiences
          </a>
        </li>

        <li>
          <a href="#" className="btn btn-sm btn-ghost">
            Mes projects
          </a>
        </li>
      </ul>
    </div>
  );
};

export default Navbar;
