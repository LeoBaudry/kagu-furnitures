# L'esprit du tansu

Site de l'escape game des 10 ans de Kagu (projet étudiant, marque fictive).
Astro, Tailwind v4, GSAP (ScrollTrigger, SplitText, Flip) et Lenis.

## Lancer le projet

```bash
npm install
npm run dev
```

Le site tourne sur http://localhost:4321.

Pour une version de production :

```bash
npm run build
npm run preview
```

## Pages

| Adresse | Contenu |
| --- | --- |
| `/` | Accueil : affiche rouge, Kagu, l'escape game, infos, réservation |
| `/a-propos` | 10 ans de Kagu, la légende, le voyage 1900 → 2027, niveaux, indices |
| `/cadeaux` | Tickets points en éventail, ticket doré (le tansu pour la meilleure équipe), bons d'achat |
| `/commander` | Boutique filtrable, fiche détaillée, réservation de meuble |
| `/connexion` | Fausse connexion (maquette, rien n'est envoyé) |
| `/mes-reservations` | Compte fictif |
| `/reserver` | Formulaire de réservation et confirmation animée |
| `/404` | Page introuvable |

## Où modifier quoi

- Meubles : `src/data/meubles.json`. Pour une vraie photo, mettre le fichier dans `public/images/meubles/` et renseigner `image`.
- Menu en couches : réglages (couleurs, durées, décalage, ease) en haut de `src/components/Menu.astro`.
- Couleurs et typos : `src/styles/global.css`.
- Images : `public/images/` (webp).
- Fond du site : `?theme=noir`, `?theme=gris` ou `?theme=blanc` dans l'adresse, ou le sélecteur en bas à gauche.

## Langues

Le site existe en français (`/`), en anglais (`/en/…`) et en japonais (`/ja/…`).

- Le contenu de chaque page est dans `src/views/` : en haut de chaque fichier, un objet `T` contient les textes `fr`, `en` et `ja`.
- Les fichiers de `src/pages/`, `src/pages/en/` et `src/pages/ja/` ne font qu'appeler la vue avec la bonne langue.
- Menu et footer : textes dans `src/components/Menu.astro` et `src/layouts/Base.astro`.
- Meubles : le français est dans `src/data/meubles.json`, l'anglais et le japonais dans `src/data/meubles-i18n.ts`.
- Pour modifier un texte, changer les trois langues dans la vue.
