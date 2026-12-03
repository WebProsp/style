import type { CSSProperties, ElementType } from "react";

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

  /* Apparence, pour accorder la signature au site (toute valeur CSS : couleur, var(--…), police…). */

  /** Couleur du nom au repos. Par défaut : la couleur du texte. */
  color?: string;
  /** Couleur du texte « Built by ». Par défaut : la couleur du texte. */
  labelColor?: string;
  /** Police de toute la signature, ex. "var(--font-body)". Par défaut : celle du parent. */
  fontFamily?: string;
  /** Police du nom seul, si elle diffère du reste (ex. la police des titres). Par défaut : fontFamily. */
  nameFontFamily?: string;
  /** Taille du texte, ex. "0.9rem". Par défaut : celle du parent. */
  fontSize?: string;
  /** Graisse du nom. Par défaut : 700. */
  fontWeight?: number | string;
  /** Fusion des calques du glitch : "screen" sur fond sombre (défaut), "multiply" sur fond clair. */
  blend?: "screen" | "multiply";
  /** Styles supplémentaires du conteneur (appliqués en dernier). */
  style?: CSSProperties;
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
  color,
  labelColor,
  fontFamily,
  nameFontFamily,
  fontSize,
  fontWeight,
  blend,
  style,
}: WebProspCreditProps) {
  // Les valeurs non fournies restent indéfinies : React ne les écrit pas, la feuille de style garde la main.
  const vars = {
    color: labelColor,
    fontFamily,
    fontSize,
    "--wp-credit-color": color,
    "--wp-credit-font": nameFontFamily,
    "--wp-credit-weight": fontWeight,
    "--wp-credit-blend": blend,
    ...style,
  } as CSSProperties;
  const hasStyle = Object.values(vars).some((v) => v !== undefined);

  return (
    <Tag className={className ? `wp-credit ${className}` : "wp-credit"} style={hasStyle ? vars : undefined}>
      {label}{" "}
      <a className="wp-credit-link" href={href} rel="noopener" aria-label={name}>
        <span className="wp-credit-glitch" data-text={name}>
          {name}
        </span>
      </a>
    </Tag>
  );
}
