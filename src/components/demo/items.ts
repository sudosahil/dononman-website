import { collection } from "@/components/demo2/items";
import { placeOf, type DemoBase } from "./menu";
import type { Item } from "@/components/demo2/Pickers";
import type { Step } from "@/components/demo2/PinnedSteps";
import { PHOTO, type Photo } from "@/lib/site";

// The client's demo shows every photograph once, so its panels and steps have their own.
const PANEL_PHOTOS: Record<string, Photo> = {
  suits: PHOTO.homeSuit, tuxedos: PHOTO.homeTuxedo, blazers: PHOTO.homeBlazer, shirts: PHOTO.homeShirt,
  trousers: PHOTO.homeTrousers, waistcoats: PHOTO.homeWaistcoat, "jodhpuri-suits": PHOTO.homeJodhpuri, "nehru-jackets": PHOTO.homeNehru,
};
export const panels = (base: DemoBase): Item[] => collection("/demo").map((g) => ({ ...g, href: placeOf(base, g.id ?? ""), photo: PANEL_PHOTOS[g.id ?? ""] ?? g.photo, closer: g.id === "trousers" }));

export const EXPERIENCE: Step[] = [
  { title: "Request a Home Fitting", line: "Share what you need and where you are. We confirm a day and a time.", photo: PHOTO.visitNotes },
  { title: "Consultation & Measurements", line: "Our master tailor visits with fabric samples, measures you and agrees the design.", photo: PHOTO.measureShoulder },
  { title: "Tailoring & Trial", line: "Your garment is cut and stitched in our workshop, then fitted on you.", photo: PHOTO.fitting },
  { title: "Final Delivery", line: "It comes to your door in 7 to 10 days. Alterations are free for 7 days after.", photo: PHOTO.delivered, clip: "/video/final-delivery.mp4" },
];
