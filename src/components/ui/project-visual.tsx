import Image from "next/image";
import type { Project, ProjectImage } from "@/data/types";

type ProjectVisualProps = {
  project: Project;
  /** Image à afficher (par défaut : la première déclarée). */
  image?: ProjectImage;
  priority?: boolean;
  sizes?: string;
  className?: string;
};

/**
 * Visuel d'un projet.
 * - Si une capture réelle est déclarée dans la config, elle est affichée (next/image).
 * - Sinon, un emplacement PROVISOIRE, clairement identifié comme tel, prend sa place.
 *   Rien n'est inventé : aucune fausse interface n'est dessinée.
 */
export function ProjectVisual({
  project,
  image,
  priority = false,
  sizes = "(min-width: 1500px) 1500px, 100vw",
  className = "",
}: ProjectVisualProps) {
  const shot = image ?? project.images[0];

  if (shot) {
    return (
      <div
        className={`relative aspect-[16/10] overflow-hidden bg-ink-2 ${className}`}
      >
        <Image
          src={shot.src}
          alt={shot.alt}
          width={shot.width}
          height={shot.height}
          sizes={sizes}
          priority={priority}
          quality={90}
          className="size-full object-cover"
        />
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={`Emplacement provisoire : capture d'écran de ${project.title} à ajouter`}
      className={`relative aspect-[16/10] overflow-hidden bg-ink-2 ${className}`}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-60"
        style={{
          backgroundImage:
            "linear-gradient(var(--line) 1px, transparent 1px), linear-gradient(90deg, var(--line) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />
      <span
        aria-hidden="true"
        className="display absolute -bottom-[0.18em] -left-[0.04em] text-[clamp(14rem,34vw,32rem)] italic leading-none text-accent/90"
      >
        {project.title.charAt(0)}
      </span>
      <p className="eyebrow absolute right-5 top-5 max-w-[22ch] text-right md:right-8 md:top-8">
        Capture d&apos;écran à ajouter
      </p>
    </div>
  );
}
