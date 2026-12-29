# DupliClean

Site vitrine bilingue de l'application Android DupliClean : [dupliclean.ca](https://dupliclean.ca/).

**Astro 7 · TypeScript · Tailwind CSS 4 · Sanity · Vercel**

## Points clés

- **Contenu géré dans Sanity.** Les pages sont rendues à la demande, puis gardées 30 secondes en cache par Vercel. Une publication apparaît sans redéploiement.
- **Tolérant aux pannes.** Si Sanity ne répond pas, le site affiche la copie enregistrée dans `src/content/fallback`.
- **HTML complet dès le serveur**, avec très peu de JavaScript : menu, animations et sommaire.
- **Français et anglais**, avec balises `hreflang` et adresses canoniques.
- **Studio pensé pour un client** : une entrée par section, les deux langues côte à côte, des listes libres et des liens choisis dans un menu.

## Démarrer

Node.js 24 est nécessaire.

```sh
npm install
npm run dev        # le site, sur http://localhost:4321
```

```sh
npm install --prefix studio
npm run studio     # le Studio, sur http://localhost:3333
```

| Commande | Effet |
| --- | --- |
| `npm test` | Tests du rendu, des listes, des liens et du contenu de secours |
| `npm run build` | Vérification des types, puis construction du site |
| `npm run typecheck --prefix studio` | Vérification des types du Studio |
| `npm run deploy --prefix studio` | Mise en ligne du Studio (dupliclean-admin.sanity.studio) |

## Organisation

```
src/
  pages/        Les adresses du site
  views/        La page d'accueil et le modèle des pages légales
  components/   Une section de la page par fichier
  lib/          Lecture de Sanity, images, liens, textes légaux
  content/      Copie de secours du contenu
  styles/       Feuilles de style
studio/
  sections.ts   La liste des sections, partagée par le menu et les formulaires
  schemas/      Les formulaires
  structure.ts  Le menu
  GUIDE.md      Le mode d'emploi pour l'éditeur du site
tests/
```

## Contenu

Projet Sanity `89363tcz`, jeu de données public `production`. Aucun jeton n'est nécessaire.

Chaque section a un document par langue : `section-faq` en français, `section-faq-en` en anglais. Les pages légales contiennent les deux langues dans un même document. Leurs adresses en `.html` sont utilisées par Google Play et ne doivent pas changer.
