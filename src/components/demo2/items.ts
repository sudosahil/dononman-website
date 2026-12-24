import { garment } from "@/lib/garments";
import { PHOTO } from "@/lib/site";
import type { Item } from "./Pickers";
import type { Step } from "./PinnedSteps";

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
  item("shirts", "Formal Shirts", "shirts", { photo: PHOTO.blueShirt }), item("trousers", "Trousers", "trousers", { photo: PHOTO.flannelTrousers }), item("waistcoats", "Waistcoats", "waistcoats"),
];
export const INDIAN = [
  item("jodhpuri-suits", "Jodhpuri Suits", "jodhpuri-suits", { line: "Jodhpuri and Prince suits for formal days." }),
  item("nehru-jackets", "Nehru Jackets", "nehru-jackets"),
];
// The home pages' panels: each opens its place on that demo's collection page.
export const collection = (base: "/demo" | "/demo2") => [{ ...SUITS[0], name: "Suits", id: "suits" }, ...WESTERN.filter((g) => g.id !== "sport-jackets"), ...INDIAN].map((g) => ({ ...g, href: `${base}/tailoring/#${g.id}` }));

export const tile = (g: Item, name = g.name) => ({ id: g.id, name, line: `Stitching from ${g.from}`, cta: `See ${name}`, href: g.href, photo: g.photo });

// "The Dononman Experience" on both home pages.
export const EXPERIENCE: Step[] = [
  { title: "Request a Home Fitting", line: "Share what you need and where you are. We confirm a day and a time.", photo: PHOTO.samples },
  { title: "Consultation & Measurements", line: "Our master tailor visits with fabric samples, measures you and agrees the design.", photo: PHOTO.measureShoulder },
  { title: "Tailoring & Trial", line: "Your garment is cut and stitched in our workshop, then fitted on you.", photo: PHOTO.fitting },
  { title: "Final Delivery", line: "It comes to your door in 7 to 10 days. Alterations are free for 7 days after.", photo: PHOTO.greySuit },
];
