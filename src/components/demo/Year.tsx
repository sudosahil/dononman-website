"use client";

import { useSyncExternalStore } from "react";

const never = () => () => undefined;

// The pages are built once, so the year in the HTML is the year of the build; the browser then shows the current one.
export function Year({ built }: { built: number }) {
  return useSyncExternalStore(never, () => new Date().getFullYear(), () => built);
}
