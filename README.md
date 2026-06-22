# Présentation PNC Next.js

Projet neuf Next.js App Router pour une présentation institutionnelle.
Chaque diapositive est une vraie page TSX : `app/slides/01/page.tsx`, `app/slides/02/page.tsx`, jusqu’à `app/slides/22/page.tsx`.

## Installation

```bash
npm install
npm run dev
```

Puis ouvrir :

```txt
http://localhost:3000/slides/01
```

La route suivante renvoie aussi vers le début de la présentation :

```txt
http://localhost:3000/slides
```

## Navigation

- Flèche droite : slide suivante
- Flèche gauche : slide précédente
- Touche `F` : plein écran
- Touche `P` : impression / export PDF

## Structure

```txt
app/
  slides/
    01/page.tsx
    02/page.tsx
    ...
components/presentation/
  SlidePage.tsx
  SlideControls.tsx
  SlideVisual.tsx
data/
  slides.ts
```

## Modifier le contenu

Le contenu est centralisé dans `data/slides.ts`.
Chaque page TSX importe seulement sa slide, ce qui garde une architecture propre.
