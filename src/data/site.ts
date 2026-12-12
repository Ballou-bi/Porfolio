/**
 * ─────────────────────────────────────────────────────────────
 *  FICHIER CENTRAL DE CONFIGURATION
 *  Toutes les informations affichées sur le portfolio viennent d'ici :
 *  identité, navigation, compétences, expériences, projets, contact.
 *  Modifier ce fichier suffit à mettre le site à jour.
 * ─────────────────────────────────────────────────────────────
 */
import type {
  Experience,
  NavItem,
  Project,
  ProjectImage,
  SkillGroup,
  SocialLink,
} from "./types";

export const site = {
  name: "Ange Désiré Ballou Bi",
  /** Monogramme utilisé comme logo et dans le favicon */
  monogram: "AD",
  title: "Développeur Web & Mobile | Full Stack Developer | Web Designer",
  heroRole: "Creative Developer & Web Designer",
  tagline: "Je transforme les idées en expériences numériques.",
  description:
    "Portfolio d'Ange Désiré Ballou Bi — développeur Web & Mobile, Full Stack Developer et Web Designer. Interfaces modernes et solutions numériques pensées pour des problèmes concrets.",
  /** Utilisé pour le copyright (volontairement statique pour rester prérendu) */
  year: 2026,
  locale: "fr_FR",
} as const;

export const nav: NavItem[] = [
  { label: "Accueil", href: "/#accueil", id: "accueil" },
  { label: "À propos", href: "/#a-propos", id: "a-propos" },
  { label: "Compétences", href: "/#competences", id: "competences" },
  { label: "Projets", href: "/#projets", id: "projets" },
  { label: "Expériences", href: "/#experiences", id: "experiences" },
  { label: "Contact", href: "/#contact", id: "contact" },
];

export const about = {
  lead: "Concevoir des solutions numériques, et leur donner un visage.",
  paragraphs: [
    "Je suis diplômé en Informatique et Développement d'Applications. Passionné par les technologies numériques, le développement web et le design, je conçois des interfaces modernes et des solutions numériques répondant à des problématiques concrètes.",
    "Je combine compétences techniques, sens esthétique et capacité d'adaptation pour transformer des idées en expériences numériques fonctionnelles.",
    "Mon objectif est de participer à la conception de solutions innovantes et de continuer à développer mon expertise dans l'écosystème technologique.",
  ],
  dualSkill: [
    {
      index: "A",
      title: "Développement",
      text: "Conception et développement de solutions numériques : applications web, bases de données, API et déploiement.",
    },
    {
      index: "B",
      title: "Design",
      text: "Design graphique et conception d'interfaces : identité visuelle, maquettes, expérience utilisateur.",
    },
  ],
  education: {
    title: "Licence en Création Digitale — Développement Web et Mobile",
    school: "ESMA — École de Spécialité Multimédia d'Abidjan",
  },
} as const;

/** Portrait affiché dans la section « À propos » (fichier : /public/images/portrait.webp). */
export const portrait: ProjectImage = {
  src: "/images/portrait.webp",
  alt: "Portrait en noir et blanc d'Ange Désiré Ballou Bi, assis sur un bureau, en veste sombre et casque audio, le regard tourné vers le côté.",
  width: 1200,
  height: 1600,
};

export const skills: SkillGroup[] = [
  {
    title: "Développement",
    caption: "Front-end",
    items: ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Next.js"],
  },
  {
    title: "Back-end & données",
    caption: "Serveur",
    items: ["Node.js", "API REST", "PostgreSQL", "Prisma ORM", "Neon"],
  },
  {
    title: "Design",
    caption: "Création",
    items: ["Figma", "Photoshop", "Illustrator", "UI/UX Design"],
  },
  {
    title: "Outils",
    caption: "Workflow",
    items: ["Git", "GitHub", "Vercel"],
  },
];

/**
 * Ordre chronologique : le plus récent en premier.
 * Les périodes ne sont PAS renseignées : ajouter `period: "2024"` (par ex.)
 * sur une entrée l'affichera automatiquement.
 */
export const experiences: Experience[] = [
  {
    organisation: "Mairie de Bondoukou",
    role: "Stage — Service de l'état civil",
    kind: "Stage",
  },
  {
    organisation: "Vague Digitale SARL",
    role: "Stage — Web Design",
    kind: "Stage",
  },
  {
    organisation: "SCOM START UP",
    role: "Graphiste freelance",
    kind: "Freelance",
  },
  {
    organisation: "ONG Éveil de Bondoukou",
    role: "Expérience associative",
    kind: "Associatif",
  },
];

/**
 * Pour ajouter un projet : dupliquer un objet de ce tableau.
 * La page /projets/[slug] et la section « Projets » le prennent en compte
 * automatiquement. Ajouter des captures dans /public/projects/<slug>/
 * puis les déclarer dans `images`.
 */
export const projects: Project[] = [
  {
    slug: "waya",
    index: "01",
    title: "WAYA",
    subtitle: "Digitalisation de l'état civil",
    category: "Plateforme web · Projet de mémoire de licence",
    summary:
      "Conception et développement d'une plateforme numérique permettant de digitaliser le processus de déclaration et de délivrance des extraits de naissance.",
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "Clerk"],
    links: [
      {
        label: "Voir l'application",
        href: "https://memoire-l3-app.vercel.app/",
        kind: "live",
      },
      {
        label: "Code source",
        href: "https://github.com/Ballou-bi/Memoire-L3",
        kind: "repo",
      },
    ],
    // Captures de la page d'accueil de l'application (découpées dans /public/projects/waya).
    images: [
      {
        src: "/projects/waya/accueil.webp",
        alt: "Page d'accueil de WAYA : titre « L'extrait de naissance à l'ère numérique » et aperçu d'un extrait d'acte de naissance numérique, sur fond vert sombre.",
        width: 1620,
        height: 1012,
      },
      {
        src: "/projects/waya/fonctionnalites.webp",
        alt: "Section Fonctionnalités de WAYA : le processus en quatre étapes, de la déclaration en ligne au suivi en temps réel.",
        width: 1620,
        height: 1012,
      },
      {
        src: "/projects/waya/roles.webp",
        alt: "Section Gestion des accès de WAYA : trois profils, Citoyen, Officier et Administrateur, avec leurs actions.",
        width: 1620,
        height: 1012,
      },
    ],
    caseStudy: {
      problem: [
        "Déclarer une naissance et obtenir un extrait de naissance implique des démarches administratives que l'on peut dématérialiser, de la déclaration initiale jusqu'à la délivrance du document.",
        "L'enjeu : permettre à un citoyen de déclarer une naissance, à un officier de l'état civil de la traiter, et à toute personne de vérifier l'authenticité d'un document délivré.",
      ],
      solution: [
        "WAYA est une plateforme web qui prend en charge l'ensemble du parcours : déclaration, traitement par l'officier de l'état civil, génération du document et vérification.",
        "Chaque acteur dispose d'un espace adapté à son rôle, avec des accès contrôlés selon son profil.",
      ],
      features: [
        {
          title: "Trois rôles distincts",
          text: "Citoyen, Officier de l'état civil et Administrateur, avec un contrôle d'accès par rôle.",
        },
        {
          title: "Déclaration en ligne",
          text: "Création du compte, puis soumission du formulaire de naissance avec les informations de l'enfant et des parents.",
        },
        {
          title: "Validation par l'officier",
          text: "L'officier examine la déclaration, la valide ou la rejette avec un motif, et attribue le numéro d'acte.",
        },
        {
          title: "Demande d'extrait",
          text: "Choix du type d'extrait : intégral, avec filiation ou sans filiation.",
        },
        {
          title: "Document PDF certifié",
          text: "Génération d'un extrait au format PDF portant un QR code de vérification de l'authenticité.",
        },
        {
          title: "Vérification publique",
          text: "Une route publique permet de contrôler l'authenticité d'un document délivré.",
        },
        {
          title: "Suivi et tableaux de bord",
          text: "Suivi en temps réel de chaque demande pour le citoyen ; suivi de l'activité, dont la performance par officier, côté administration.",
        },
        {
          title: "Tâches planifiées",
          text: "Exécution de traitements programmés grâce à une tâche cron Vercel.",
        },
      ],
      architecture: [
        {
          layer: "Présentation",
          detail: "Interface Next.js et TypeScript, avec des espaces propres à chaque rôle.",
        },
        {
          layer: "Authentification",
          detail: "Clerk gère les comptes ; les droits sont appliqués par rôle (RBAC).",
        },
        {
          layer: "Logique & API",
          detail: "Routes API Next.js qui orchestrent les déclarations, les documents et la vérification.",
        },
        {
          layer: "Données",
          detail: "PostgreSQL hébergé sur Neon, accédé via Prisma ORM.",
        },
        {
          layer: "Déploiement",
          detail: "Hébergement sur Vercel, avec une tâche cron planifiée.",
        },
      ],
      context: [
        { label: "Type", value: "Projet de mémoire de licence" },
        { label: "Domaine", value: "État civil · Côte d'Ivoire" },
        { label: "Méthode de conception", value: "MERISE" },
      ],
    },
  },
];

export const contact = {
  email: "desireshanara12@gmail.com",
  headline: "Un projet, une idée, une opportunité ?",
  text: "Écrivez-moi : je réponds volontiers aux recruteurs, aux entreprises et aux porteurs de projets.",
};

export const socials: SocialLink[] = [
  { label: "GitHub", href: "https://github.com/Ballou-bi" },
  // À compléter : renseigner l'URL du profil LinkedIn puis retirer `placeholder`.
  { label: "LinkedIn", href: "", placeholder: true },
];

export const marquee = [
  "Next.js",
  "React",
  "TypeScript",
  "PostgreSQL",
  "Prisma",
  "Figma",
  "UI/UX Design",
];
