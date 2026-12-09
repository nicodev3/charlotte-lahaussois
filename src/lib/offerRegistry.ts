/**
 * Accompagnements proposés : la structure (URL, public, ordre, libellé de menu) vit ici,
 * le texte dans `src/content/offres/{id}.md` (éditable dans le CMS).
 * Sans dépendance à `astro:content` : utilisable par la config du CMS.
 */
export const OFFERS = [
  {
    id: "approche-integrative",
    navLabel: "Psychothérapie intégrative",
    audience: "particuliers",
  },
  {
    id: "psychotraumatisme-li-icv",
    navLabel: "Psychotraumatisme & LI-ICV",
    audience: "particuliers",
  },
  {
    id: "souffrance-au-travail",
    navLabel: "Souffrance au travail",
    audience: "particuliers",
  },
  {
    id: "entreprises",
    navLabel: "Entreprises",
    audience: "entreprises",
  },
] as const;

export type OfferId = (typeof OFFERS)[number]["id"];
export type OfferAudience = (typeof OFFERS)[number]["audience"];

export const ACCOMPANIMENTS_HREF = "/accompagnements/";

export function offerHref(id: OfferId): string {
  return `/${id}/`;
}
