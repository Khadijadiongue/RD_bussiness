# RD Business

Prototype de boutique RD Business développé avec React et Vite. Les photos de
produits sont incluses localement dans `src/assets`.

## Démarrer en local

```sh
npm install
npm run dev
```

## Structure

- `src/components/atoms` : éléments visuels simples (identité, image produit)
- `src/components/molecules` : carte produit
- `src/components/organisms` : galerie de produits

Les deux produits de démonstration sont définis dans
`src/components/organisms/ProductGallery.jsx`. Remplacez leurs noms, catégories,
prix et images par les informations réelles de RD Business. Les prix affichés
sont indicatifs pour le prototype.

La galerie est limitée à deux produits. Sur mobile, elle se parcourt
horizontalement ; les images s'agrandissent au survol sur les appareils adaptés.
Le panier de démonstration permet d'ajouter des articles et d'en voir le sous-total.
Les couleurs et styles partagés sont centralisés en variables CSS dans
`src/index.css`.

## Vérification

```sh
npm run lint
npm run build
```
