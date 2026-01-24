import imgHTML from "../assets/techno/html.png";
import imgCSS from "../assets/techno/css.png";
import imgJavaScript from "../assets/techno/js.png";
import imgTailwind from "../assets/techno/tailwind.png";
import imgReact from "../assets/techno/react.png";
// import imgNext from "../assets/techno/next-js.webp";
// import imgNode from "../assets/techno/node-js.png";
import imgPrisma from "../assets/techno/prisma.webp";
import imgPhotoShop from "../assets/techno/psd.png";
import imgIllustrator from "../assets/techno/adobe-illustrator-logo-transparent-free-png.webp";
import imgFigma from "../assets/techno/FigmaLogo@3x.png";
import Titre from "./Titre";

const skills = [
  { id: 1, nom: "HTML", image: imgHTML },
  { id: 2, nom: "CSS", image: imgCSS },
  { id: 3, nom: "JavaScript", image: imgJavaScript },
  { id: 4, nom: "Tailwind", image: imgTailwind },
  { id: 5, nom: "React", image: imgReact },
  // { id: 6, nom: "Next.js", image: imgNext.js },
  // { id: 6, nom: "Node.js", image: imgNode.js },
  { id: 6, nom: "Prisma", image: imgPrisma },
  { id: 7, nom: "PhotoShop", image: imgPhotoShop },
  { id: 8, nom: "Illustrator", image: imgIllustrator },
  { id: 9, nom: "Figma", image: imgFigma },
];

const experience = [
  {
    id: 1,
    role: "Devellopeur front",
    company: "Ong Eveil",
    periode: "juillet 2023 - Octobre 2025 ",
    contrat: "Stage",
    description: "Charger d'entrer et numeriser les données et l'ong ",
  },

  {
    id: 2,
    role: "Devellopeur front",
    company: "Vague Digital",
    periode: "juin 2025 - Septembre 2025 ",
    contrat: "Stage",
    description: "Charger la creation de page web dynamique et moderne.",
  },
  {
    id: 3,
    role: "Graphiste",
    company: "Scom Start-Up",
    periode: "Mars 2025 - Mars 2026",
    contrat: "Freelance",
    description: "Creation de visuel impactant et attractive",
  },
  {
    id: 4,
    role: "Webdesign",
    company: "Vague digital",
    periode: "juin 2025 - Septembre 2025 ",
    contrat: "Stage",
    description:
      " Charger de la creation de maquette web en respectant les regle pour un confort client-itulisateur optimal",
  },
];

const Experience = () => {
  return (
    <div className="" id="Experience">
      <Titre titre="Experience" />
      <div className="flex flex-col-reverse md:flex-row justify-center items-center pt-10">
        <div className="flex flex-wrap gap-4 justify-center items-center md:w-1/3  md:mt-0">
          {skills.map((skill) => (
            <div
              key={skill.id}
              className="flex justify-center items-center flex-col"
            >
              <div className="h-24 w-24 p-2 rounded-full border-2 border-accent">
                <img
                  src={skill.image}
                  alt={skill.nom}
                  className=" boject-cover rounded-full h-full w-full"
                />
              </div>
              <span> {skill.nom} </span>
            </div>
          ))}
        </div>
        <div className="md:ml-4 space-y-4 ">
          {experience.map((exp) => (
            <div
              key={exp.id}
              className="flex flex-col md:flex-row items-center bg-base-200 mb-6 p-4 rounded-xl md:w-96 shadow-xl"
            >
              <div className="mb-2 text-accent md:border-r-2 pr-2 md:mb-0 items-center">
                {" "}
                {exp.role}{" "}
              </div>
              <div className="md:ml-4 text-center md:text-left ">
                <p className="text-sm mb-0.5">
                  <span className="font-bold m-0">Description:</span>{" "}
                  {exp.description}
                </p>
                <p className="text-sm">
                  {" "}
                  <span className="font-bold mr-1">Contrat:</span>
                  {exp.contrat}
                </p>
                <p className="text-sm">
                  {" "}
                  <span className="font-bold mr-1">Company:</span>
                  {exp.company}
                </p>
                <h2 className=" mb-1 items-center ">
                  {" "}
                  <span className="font-bold mr-1">Periode:</span>
                  {exp.periode}{" "}
                </h2>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
export default Experience;
