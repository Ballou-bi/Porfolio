# Portfolio — Ange Désiré Ballou Bi

Next.js (App Router) · React · TypeScript · Tailwind CSS v4 · Motion · Lucide.

## Démarrer
```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Modifier le contenu
Tout est dans `src/data/site.ts` : identité, compétences, expériences (ajouter `period` pour afficher une date), projets, contact, liens de contact (`socials`).
Ajouter un projet = dupliquer un objet de `projects` ; la page `/projets/<slug>` est générée automatiquement.
Créations graphiques (carrousel 3D) : déposer l'image dans `public/design/`, une version allégée (1400 px max) dans `public/design/card/` (même nom de fichier), puis ajouter un objet dans `creations`.
Captures d'écran : les placer dans `public/projects/<slug>/` puis les déclarer dans `images`.

## Formulaire de contact
Voir `.env.example`. Avec `RESEND_API_KEY`, `CONTACT_TO_EMAIL` et `CONTACT_FROM_EMAIL`, les messages sont envoyés via Resend. Sans ces variables, le formulaire ouvre le client mail du visiteur avec le message pré-rempli.

## Déploiement
Pousser sur GitHub, importer le dépôt dans Vercel (aucune configuration supplémentaire).
