# @webprosp/style

Éléments visuels de la marque WebProsp, à réutiliser tels quels sur les sites (clients ou non).
À la différence de `@webprosp/core` (technique sans choix visuel), ce paquet **impose** une apparence : celle de WebProsp.

## Signature « Built by WebProsp »

Le nom « WebProsp » glitche brièvement (l'effet « choc » de webprosp.com) environ toutes les 5 secondes, puis reste calme.
Composant serveur, aucun JavaScript côté navigateur. Le lien est lu « WebProsp » par les lecteurs d'écran, et l'animation
s'arrête si le visiteur a demandé moins d'animations.

### Installation

Le paquet est publié sur GitHub Packages, comme les autres paquets `@webprosp/*` (le `.npmrc` des sites clients et le
`NPM_TOKEN` suffisent) :

```bash
pnpm add @webprosp/style
```

### Avec React / Next.js

```tsx
// layout.tsx (une fois)
import "@webprosp/style/credit.css";

// pied de page
import { WebProspCredit } from "@webprosp/style";

<WebProspCredit className="mon-pied-credit" />;
```

Options : `label` (défaut « Built by »), `name` (défaut « WebProsp »), `href` (défaut https://www.webprosp.com),
`className`, `as` (élément conteneur, défaut `p`).

### Sans React (HTML)

Charger `credit.css` puis :

```html
<p class="wp-credit">
  Built by
  <a class="wp-credit-link" href="https://www.webprosp.com" rel="noopener" aria-label="WebProsp">
    <span class="wp-credit-glitch" data-text="WebProsp">WebProsp</span>
  </a>
</p>
```

### Réglages

Variables CSS, à poser sur `.wp-credit` ou un parent :

| Variable | Défaut | Rôle |
| --- | --- | --- |
| `--wp-credit-color` | couleur du texte | couleur de base du nom (ex. le blanc cassé du site) |
| `--wp-credit-weight` | `700` | graisse du nom |
| `--wp-credit-cycle` | `5s` | durée d'un cycle (la salve dure environ 10 % du cycle) |
| `--wp-credit-blend` | `screen` | fusion des calques : `screen` sur fond sombre, `multiply` sur fond clair |
| `--wp-credit-pink` / `--wp-credit-cyan` / `--wp-credit-green` | couleurs WebProsp | couleurs du glitch |
| `--wp-credit-focus` | vert | contour au focus clavier |

Exemple : `.mon-pied-credit { --wp-credit-color: #f7f6f1; font-size: 0.8rem; }`

## Publier une version

1. Monter la version dans `package.json`.
2. Pousser un tag : `git tag v0.2.0 && git push origin v0.2.0`. Le workflow `Release` publie le paquet.
