import type { ElementType } from "react";

export interface WebProspCreditProps {
  /** Texte avant le nom. Par défaut : « Built by ». */
  label?: string;
  /** Nom affiché et animé. Par défaut : « WebProsp ». */
  name?: string;
  /** Lien du nom. Par défaut : https://www.webprosp.com */
  href?: string;
  /** Classe ajoutée au conteneur, pour placer la signature dans le pied de page du site. */
  className?: string;
  /** Élément conteneur. Par défaut : p. */
  as?: ElementType;
}

/**
 * Signature « Built by WebProsp » : le nom glitche brièvement (effet « choc » du site webprosp.com) environ
 * toutes les 5 secondes. Composant serveur, sans JavaScript côté navigateur.
 * Importer aussi la feuille de style : `import "@webprosp/style/credit.css";`
 * Accessibilité : le lien est lu « WebProsp » (les calques du glitch sont exclus du nom accessible),
 * et l'animation s'arrête si le visiteur demande moins d'animations.
 */
export function WebProspCredit({
  label = "Built by",
  name = "WebProsp",
  href = "https://www.webprosp.com",
  className,
  as: Tag = "p",
}: WebProspCreditProps) {
  return (
    <Tag className={className ? `wp-credit ${className}` : "wp-credit"}>
      {label}{" "}
      <a className="wp-credit-link" href={href} rel="noopener" aria-label={name}>
        <span className="wp-credit-glitch" data-text={name}>
          {name}
        </span>
      </a>
    </Tag>
  );
}
