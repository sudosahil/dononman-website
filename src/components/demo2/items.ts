import { garment } from "@/lib/garments";
import { PHOTO } from "@/lib/site";
import type { Item } from "./Pickers";

const item = (id: string, name: string, slug: string, over: Partial<Item> = {}): Item => {
  const g = garment(slug);
  return { id, name, line: g.line, from: g.from, href: `/tailoring/${slug}/`, photo: g.photo, ...over };
};

export const SUITS = [
  item("two-piece-suits", "Two-Piece Suits", "suits", { line: "Jacket and trousers, cut from one cloth." }),
  item("three-piece-suits", "Three-Piece Suits", "suits", { line: "With a matching waistcoat, for formal days.", from: "₹9,999", photo: PHOTO.threePiece }),
];
export const WESTERN = [
  item("tuxedos", "Tuxedos", "tuxedos", { line: "Two-piece and three-piece, for evenings." }),
  item("blazers", "Blazers", "blazers", { line: "To wear with trousers or denim." }),
  item("sport-jackets", "Sport Jackets", "blazers", { line: "Tweed, wool and colour.", photo: PHOTO.redJacket }),
  item("shirts", "Formal Shirts", "shirts"), item("trousers", "Trousers", "trousers"), item("waistcoats", "Waistcoats", "waistcoats"),
];
export const INDIAN = [
  item("jodhpuri-suits", "Jodhpuri Suits", "jodhpuri-suits", { line: "Jodhpuri and Prince suits for formal days." }),
  item("nehru-jackets", "Nehru Jackets", "nehru-jackets"),
];
// The home page's list: each name opens its place on the collection page.
export const COLLECTION = [{ ...SUITS[0], name: "Suits", id: "suits" }, ...WESTERN.filter((g) => g.id !== "sport-jackets"), ...INDIAN].map((g) => ({ ...g, href: `/demo2/tailoring/#${g.id}` }));
export const OCCASIONS: Item[] = [
  { name: "Business & Corporate", line: "Suits, shirts and trousers", href: "/occasions/business-suits/", photo: PHOTO.greySuit },
  { name: "Weddings", line: "Tuxedos and Jodhpuri suits", href: "/occasions/wedding-suits/", photo: PHOTO.jodhpuri },
  { name: "Evening & Black Tie", line: "Tuxedos and dinner jackets", href: "/demo2/tailoring/#tuxedos", photo: PHOTO.tuxedo },
  { name: "Smart Casual", line: "Blazers and sport jackets", href: "/demo2/tailoring/#blazers", photo: PHOTO.redJacket },
];

export const tile = (g: Item, name = g.name) => ({ id: g.id, name, line: `Stitching from ${g.from}`, cta: `See ${name}`, href: g.href, photo: g.photo });
