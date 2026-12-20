# RISE — reproduction de boutique Shopify (Next.js + thème Liquid)

**Démo en ligne : https://hydrowellbico-code.github.io/risebands-demo/**

![Page d'accueil](docs/home.jpg)

Reproduction fidèle de la boutique Shopify d'un bracelet-réveil vibrant (thème Shrine / Dawn), réalisée pour mon portfolio, en deux versions :

1. **Front-end Next.js** (dossier `src/`) — la boutique et ses pages de vente (advertorials / listicles) reconstruites et exportées en site statique (la démo ci-dessus).
2. **Thème Shopify Online Store 2.0** (dossier `shopify-theme/`) — le même site converti en thème Liquid installable (`RISE-1.0.0.zip`), sans application tierce, plus les **notifications e-mail** en Liquid (`shopify-notifications/`).

## Ce qui a été réalisé

**Site Next.js**
- Accueil : slideshow, produit mis en avant avec achat rapide, collection en grille, formulaire de contact, séparateurs en vague.
- Fiches produit : galerie média, sélecteur de variantes, **paliers de quantité façon Kaching** (Single / Double / 3-Pack / 4-Pack), avis clients façon Judge.me chargés depuis des JSON, onglets, produits associés.
- Panier tiroir avec upsells, assurance livraison et minuteur de réservation ; page panier ; recherche (produits + pages) avec tri ; collections avec filtres.
- Popup « Mystery Discount », barre défilante, suivi de commande, page de connexion.
- **15 pages de vente** (GemPages / Replo) rendues à partir du HTML d'origine, avec un runtime React qui rebranche ajout au panier, offres groupées et médias différés.

**Thème Shopify Liquid (OS 2.0)**
- 70 sections : `header`, `ticker-bar`, `slideshow`, `featured-product`, `featured-collection`, `main-product`, `main-collection-product-grid`, `main-cart-items`, `cart-drawer`, `product-reviews`, `facebook-testimonials`, `collapsible-content`, `promo-popup`, `main-track-order`, une série `presell-*` (hero, offre, FAQ, preuves, onglets science…) et 15 sections `adv-*` pour les advertorials.
- 46 snippets : `card-product`, `price` (prix barré + badge « SAVE xx% »), `judgeme-stars`, `quick-add-modal`, `facets`, `pagination`, `section-divider`, fragments `adv-*-pN` (pages découpées sous la limite de 256 Ko par fichier Liquid)…
- 46 templates : produit (variantes `deaf-band`, `doorbell`, `charger`, `gift-card`, `shipping-insurance`…), collection, panier, recherche, blog, 20 templates de pages (contact, instructions, suivi de commande, advertorials) et comptes client ; layout `builder-bare` sans header/footer pour les listicles.
- JavaScript sans build (`theme.js` exposant `RiseTheme.addToCart` via l'API AJAX + Section Rendering API, `builder-runtime.js`, `section-product.js`…), `settings_schema.json` complet (couleurs, typo, panier, upsells, popup).
- Paliers de quantité natifs (blocs de section) + liste des réductions automatiques à créer, documentés dans `shopify-theme/README.md`.

## Stack

Next.js 16 (App Router, export statique) · React 19 · TypeScript · CSS · Shopify Liquid · Online Store 2.0 (sections, blocs, templates JSON, Section Rendering API)

## Lancer en local

```bash
npm ci
npm run dev
```

Les médias (`public/cdn/`, `public/data/`) ne sont pas versionnés sur `main` pour alléger le dépôt : ils sont publiés avec le site sur la branche `gh-pages`.

## Notes sur la démo

- Paiement désactivé : aucun achat n'est possible, aucun formulaire n'envoie de données.
- La recherche fonctionne entièrement côté navigateur.

---

> Reproduction réalisée à des fins de portfolio ; ce n'est pas le site officiel de la marque. La marque, les textes et les images appartiennent à leurs propriétaires respectifs.
