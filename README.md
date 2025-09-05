# Café Montplaisir — V3 Ultra (Next.js + Tailwind + React Three Fiber)

## Lancer
```bash
npm i
npm run dev
```
Ouvrez http://localhost:3000

## Prouesses clés
- Héro "affiche" : parallax (splash + grains) + **tasse 3D procédurale** (R3F) — pas de GLB requis
- Cartes "ticket" obliques, textures, palette via variables CSS
- Consentement RGPD unique (bannière + modal), injection Analytics conditionnelle
- Images Next/Image (perf), SEO de base + JSON-LD
- Sections en biais, transitions fluides

## Personnaliser
- Remplacez les images Unsplash par vos WebP (1200–2000 px)
- Ajoutez votre modèle en `/public/models/cup.glb` si vous préférez une vraie tasse
- Mettez votre ID GA4 dans `SeoHead` (remplacez `G-XXXXXXXX` si besoin)
