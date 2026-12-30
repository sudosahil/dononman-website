import { garment } from "@/lib/garments";
import { PHOTO, type Photo } from "@/lib/site";
import type { CardData } from "./DemoParts";

// One photograph for each garment's card, from the collection series.
const PHOTOS: Record<string, Photo> = {
  "two-piece-suits": PHOTO.homeSuit, "three-piece-suits": PHOTO.collThreePiece, "sport-jackets": PHOTO.collSportJacket,
  suits: PHOTO.collSuit, tuxedos: PHOTO.collTuxedo, blazers: PHOTO.collBlazer, shirts: PHOTO.collShirt, trousers: PHOTO.collTrousers,
  waistcoats: PHOTO.collWaistcoat, "jodhpuri-suits": PHOTO.collJodhpuri, "nehru-jackets": PHOTO.collNehru,
};

export const cardOf = (slug: string): CardData => {
  const g = garment(slug);
  return { name: g.name, line: g.line, from: g.from, href: `/tailoring/${slug}/`, photo: PHOTOS[slug] ?? g.photo };
};
