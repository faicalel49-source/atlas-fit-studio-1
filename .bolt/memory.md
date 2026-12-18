# Project memory

## Product intent & audience

- Vitrine one-page pour Atlas Fit Studio, salle de sport fictive à Marrakech, Maroc.
- Audience : visiteurs potentiels (desktop + mobile) ; site de démonstration/showcase.
- Exactement 5 sections : Accueil, À propos, Nos services (Musculation, Fitness, Coaching sportif), Nos produits (Gourde 80 MAD, Sac 180 MAD, T-shirt 120 MAD, Corde à sauter 60 MAD), Contact.
- Navigation fluide par ancres ; logo intégré dans header et footer.
- Contact : coordonnées fictives + formulaire (nom, e-mail, sujet, message) avec confirmation visible.
- Boutons produits (« En savoir plus » / « Commander ») sans panier réel ; prix en dirhams.
- Préparé pour déploiement GitHub Pages.

## Brand personality & voice

- Énergique, motivant, orienté sport/fitness ; ton accrocheur.
- Valeurs affichées : motivation, discipline, accompagnement, bien-être.

## Visual design & UX direction

- Palette : bleu foncé/électrique, blanc, gris, avec fond noir/anthracite dominant.
- Logo local (`logo-atlas-fit-studio.png`) comme identité — ne pas modifier ; photos fitness réelles (Pexels) pour salle, coaching, accessoires.
- Hero « premium » : photo d'athlète masculin en effort dans une salle sombre, éclairage dramatique, reflets bleu électrique subtils, overlay sombre multi-niveaux pour lisibilité du texte ; split layout desktop, cadrage mobile optimisé (titre et CTA toujours visibles).
- Layout : sections pleine largeur, cartes pour services et produits, CTA (« Découvrir nos services », « Nous contacter »).
- Menu mobile responsive (hamburger) ; navigation ancres fluide ; performance et responsive prioritaires (images optimisées).
- Formulaire avec confirmation visible côté client.

## Decisions, constraints & rationale

- Stack : Vite + React + Tailwind + lucide-react (conforme aux instructions globales de `.bolt/prompt`, non restatées ici).
- Page unique à sections : adapté à une vitrine simple et à la navigation fluide demandée.
- Prix en MAD affichés directement ; pas de logique e-commerce réelle.
- Hero retravaillé avec image d'athlète premium + overlay sombre conservant l'identité bleu/noir ; textes français et logo inchangés.
- Compilation et vérification de types passées ; icônes inutilisées retirées pour propreté du code.

## Open questions & assumptions

- Contenu textuel fictif (mission, objectifs) — à remplacer par du réel si le projet devient sérieux.
- Formulaire sans backend : soumission simulée ; un service d'e-mails serait nécessaire en production.
- Images Pexels en placeholders ; le client pourrait fournir ses propres photos (dont une photo hero officielle).
- Configuration GitHub Pages supposée correcte mais non testée en déploiement réel.