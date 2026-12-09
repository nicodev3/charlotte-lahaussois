import { getCollection, type CollectionEntry } from "astro:content";

import {
  ACCOMPANIMENTS_HREF,
  OFFERS,
  offerHref,
  type OfferAudience,
  type OfferId,
} from "./offerRegistry";

export { ACCOMPANIMENTS_HREF, offerHref, type OfferAudience, type OfferId };

export type Offer = {
  id: OfferId;
  href: string;
  navLabel: string;
  audience: OfferAudience;
  entry: CollectionEntry<"offers">;
};

/** Accompagnements dans l’ordre du registre, filtrés par public si demandé. */
export async function getOffers(audience?: OfferAudience): Promise<Offer[]> {
  const entries = await getCollection("offers");
  return OFFERS.filter((offer) => !audience || offer.audience === audience).map((offer) => {
    const entry = entries.find((item) => item.id === offer.id);
    if (!entry) throw new Error(`[offers] Fichier manquant : src/content/offres/${offer.id}.md`);
    return { ...offer, href: offerHref(offer.id), entry };
  });
}

export async function getOffer(id: OfferId): Promise<Offer> {
  const offer = (await getOffers()).find((item) => item.id === id);
  if (!offer) throw new Error(`[offers] Accompagnement inconnu : ${id}`);
  return offer;
}
