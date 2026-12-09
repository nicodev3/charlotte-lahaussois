import { client } from "./client";
import type { SiteNavLink } from "./astroPageNavigation";
import { getEnabledPracticePageNavItems } from "./practicePagesNav";
import { ACCOMPANIMENTS_HREF, getOffers } from "./offers";

export type MainNavItem = { href: string; label: string; children?: MainNavItem[] };

export type SiteNavigation = {
  /** Pages du menu principal à plat (pied de page), Contact en dernier. */
  main: SiteNavLink[];
  /** Pages pratique activées, triées. */
  practices: SiteNavLink[];
};

/** Menu principal : deux publics (particuliers via « Accompagnements », entreprises). */
export async function getMainNavigation(): Promise<MainNavItem[]> {
  const particuliers = await getOffers("particuliers");
  return [
    { href: "/a-propos/", label: "Qui suis-je" },
    {
      href: ACCOMPANIMENTS_HREF,
      label: "Accompagnements",
      children: particuliers.map((offer) => ({ href: offer.href, label: offer.navLabel })),
    },
    { href: "/entreprises/", label: "Entreprises" },
    { href: "/tarifs/", label: "Tarifs" },
  ];
}

/** Navigation partagée par le pied de page et les pages de contenu. */
export async function getSiteNavigation(): Promise<SiteNavigation> {
  const flat = (await getMainNavigation()).flatMap((item) => [item, ...(item.children ?? [])]);
  return {
    main: [...flat, { href: "/contact/", label: "Contact" }].map((item, order) => ({
      href: item.href,
      label: item.label,
      order,
    })),
    practices: getEnabledPracticePageNavItems(client),
  };
}
