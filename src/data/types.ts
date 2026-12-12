export type NavItem = {
  label: string;
  href: string;
  /** id de la section ciblée (sans #) — utilisé pour l'élément actif */
  id: string;
};

export type SkillGroup = {
  title: string;
  caption: string;
  items: string[];
};

export type Experience = {
  organisation: string;
  role: string;
  kind: "Stage" | "Freelance" | "Associatif";
  /** Laisser `undefined` tant que la période n'est pas confirmée : rien n'est affiché. */
  period?: string;
  summary?: string;
};

export type ProjectLink = {
  label: string;
  href: string;
  kind: "live" | "repo";
};

export type ProjectImage = {
  /** Chemin dans /public, ex. "/projects/waya/dashboard.png" */
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type Project = {
  slug: string;
  index: string;
  title: string;
  subtitle: string;
  category: string;
  /** Texte court affiché dans la liste des projets */
  summary: string;
  stack: string[];
  links: ProjectLink[];
  /** Captures d'écran réelles — vide tant qu'aucune n'est fournie. */
  images: ProjectImage[];
  caseStudy: {
    problem: string[];
    solution: string[];
    features: { title: string; text: string }[];
    architecture: { layer: string; detail: string }[];
    context: { label: string; value: string }[];
  };
};

export type SocialLink = {
  label: string;
  href: string;
  /** true tant que l'URL réelle n'a pas été renseignée */
  placeholder?: boolean;
};
