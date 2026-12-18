# Project memory

## Product intent & audience

- Vitrine one-page pour Atlas Fit Studio, salle de sport fictive à Marrakech, Maroc.
- Audience : visiteurs potentiels de la salle (desktop + mobile) ; site de démonstration/showcase.
- Exactement 5 sections : Accueil, À propos, Nos services (Musculation, Fitness, Coaching sportif), Nos produits (Gourde 80 MAD, Sac 180 MAD, T-shirt 120 MAD, Corde à sauter 60 MAD), Contact.
- Navigation fluide par ancres ; logo intégré dans header et footer.
- Contact : adresse/téléphone/e-mail fictifs + formulaire (nom, e-mail, sujet, message) avec confirmation visible.
- Boutons produits (« En savoir plus » / « Commander ») sans panier réel ; prix en dirhams.
- Préparé pour déploiement GitHub Pages.

## Brand personality & voice

- Énergique, motivant, orienté sport/fitness ; ton accrocheur.
- Valeurs affichées : motivation, discipline, accompagnement, bien-être.

## Visual design & UX direction

- Palette : bleu foncé/électrique, blanc, gris.
- Logo local (`logo-atlas-fit-studio.png`) comme identité ; photos fitness réelles (Pexels) pour salle, coaching, accessoires — seule ressource locale est le logo.
- Layout : sections pleine largeur, cartes pour services et produits, boutons d'action CTA (« Découvrir nos services », « Nous contacter »).
- Menu mobile responsive (hamburger) ; navigation ancres fluide.
- Formulaire avec confirmation visible côté client.

## Decisions, constraints & rationale

- Stack : Vite + React + Tailwind + lucide-react (conforme aux instructions globales de `.bolt/prompt`, non restatées ici).
- Page unique à sections plutôt que multi-pages : adapté à une vitrine simple et à la navigation fluide demandée.
- Prix en MAD affichés directement ; pas de logique e-commerce réelle.
- Compilation et vérification de types passées ; icônes inutilisées retirées pour propreté du code.

## Open questions & assumptions

- Contenu textuel (mission, objectifs, description détaillée) rédigé de façon fictive — à valider/remplacer par du réel si le projet devient sérieux.
- Formulaire sans backend : la soumission est simulée ; un service d'envoi d'e-mails serait nécessaire en production.
- Images Pexels utilisées comme placeholders ; le client pourrait fournir ses propres photos de salle.
- Configuration GitHub Pages (base path, workflow) supposée correcte mais non testée en déploiement réel.