import { collection } from "@/components/demo2/items";
import { placeOf, type DemoBase } from "./menu";
import type { Item } from "@/components/demo2/Pickers";
import type { Step } from "@/components/demo2/PinnedSteps";
import { PHOTO, STEPS, type Photo } from "@/lib/site";

// The client's demo shows every photograph once, so its panels and steps have their own.
const PANEL_PHOTOS: Record<string, Photo> = {
  suits: PHOTO.homeSuit, tuxedos: PHOTO.homeTuxedo, blazers: PHOTO.homeBlazer, shirts: PHOTO.homeShirt,
  trousers: PHOTO.homeTrousers, waistcoats: PHOTO.homeWaistcoat, "jodhpuri-suits": PHOTO.homeJodhpuri, "nehru-jackets": PHOTO.homeNehru,
};
export const panels = (base: DemoBase): Item[] => collection("/demo").map((g) => ({ ...g, href: placeOf(base, g.id ?? ""), photo: PANEL_PHOTOS[g.id ?? ""] ?? g.photo, closer: g.id === "trousers" }));

const STEP_PHOTOS: Pick<Step, "photo" | "clip">[] = [{ photo: PHOTO.visitNotes }, { photo: PHOTO.measureShoulder }, { photo: PHOTO.fitting }, { photo: PHOTO.delivered, clip: "/video/final-delivery.mp4" }];
export const EXPERIENCE: Step[] = STEPS.map((s, i) => ({ title: s.title, line: s.text, ...STEP_PHOTOS[i] }));
