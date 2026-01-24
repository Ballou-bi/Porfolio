import { Github } from "lucide-react";
import Titre from "./Titre";

import img1 from "../assets/projects/1.png";
import img2 from "../assets/projects/2.png";
import img3 from "../assets/projects/3.png";
import img4 from "../assets/projects/4.png";
import img5 from "../assets/projects/5.png";
import img6 from "../assets/projects/6.png";

const projects = [
  {
    id: 1,
    titre: "Creation d'une landing page",
    description:
      "    Lorem ipsum dolor sit amet consectetur adipisicing elit. Totam, explicabo dolorum, incidunt hic aut libero veniam reiciendis nisi molestias nulla at impedit aliquid architecto fugit laudantium, iusto omnis voluptatem harum.",
    technologie: ["Figma", "Html", "Tailwind css"],
    repoLink: "#", //pour afficher le lien de mon gitHub, je dois ajouter les liens ici pour que les changement s'effectue dans le navigateur
    image: img1,
  },
  {
    id: 2,
    titre: "Creation d'une identité visuel",
    description:
      "    Lorem ipsum dolor sit amet consectetur adipisicing elit. Totam, explicabo dolorum, incidunt hic aut libero veniam reiciendis nisi molestias nulla at impedit aliquid architecto fugit laudantium, iusto omnis voluptatem harum.",
    technologie: ["Figma", "Html", "Tailwind css"],
    repoLink: "#",
    image: img2,
  },
  {
    id: 3,
    titre: "Creation d'un site E-commerce",
    description:
      "    Lorem ipsum dolor sit amet consectetur adipisicing elit. Totam, explicabo dolorum, incidunt hic aut libero veniam reiciendis nisi molestias nulla at impedit aliquid architecto fugit laudantium, iusto omnis voluptatem harum.",
    technologie: ["Figma", "Html", "Tailwind css"],
    repoLink: "#",
    image: img3,
  },
  {
    id: 4,
    titre: "Creation d'une landing page",
    description:
      "    Lorem ipsum dolor sit amet consectetur adipisicing elit. Totam, explicabo dolorum, incidunt hic aut libero veniam reiciendis nisi molestias nulla at impedit aliquid architecto fugit laudantium, iusto omnis voluptatem harum.",
    technologie: ["Figma", "Html", "Tailwind css"],
    repoLink: "#",
    image: img4,
  },
  {
    id: 5,
    titre: "Creation d'une landing page",
    description:
      "    Lorem ipsum dolor sit amet consectetur adipisicing elit. Totam, explicabo dolorum, incidunt hic aut libero veniam reiciendis nisi molestias nulla at impedit aliquid architecto fugit laudantium, iusto omnis voluptatem harum.",
    technologie: ["Figma", "Html", "Tailwind css"],
    repoLink: "#",
    image: img5,
  },
  {
    id: 6,
    titre: "Creation d'une landing page",
    description:
      "    Lorem ipsum dolor sit amet consectetur adipisicing elit. Totam, explicabo dolorum, incidunt hic aut libero veniam reiciendis nisi molestias nulla at impedit aliquid architecto fugit laudantium, iusto omnis voluptatem harum.",
    technologie: ["Figma", "Html", "Tailwind css"],
    repoLink: "#",
    image: img6,
  },
];
const Project = () => {
  return (
    <div className="mt-10 px-10" id="Projects">
      <Titre titre="Mes Projets" />
      <div className="grid md:grid-cols-3 gap-6 p-5">
        {projects.map((project) => (
          <div
            key={project.id}
            className="bg-base-300 p-5 h-fit rounded-xl shadow-lg"
          >
            <img
              className="w-full rounded-xl h-58 object-cover"
              src={project.image}
              alt={project.titre}
            />
            <div className="">
              <h1 className="mt-2 font-bold">{project.titre} </h1>
              <p className="text-sm mt-0.5">{project.description} </p>
            </div>
            <div className="flex justify-between md:w-full">
              <div className="flex flex-wrap gap-2 my-3 ">
                {project.technologie.map((techno) => (
                  <span
                    key={techno.length}
                    className="badge badge-accent badge-sm p-4"
                  >
                    {techno}{" "}
                  </span>
                ))}
              </div>
              <div className="flex items-center justify-center ">
                <a
                  href={project.repoLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 btn btn-neutral rounded-xl "
                >
                  {" "}
                  <Github className="w-4 text-white" />
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
export default Project;
