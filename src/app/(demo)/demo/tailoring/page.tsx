import type { Metadata } from "next";
import { CollectionView } from "@/components/demo/CollectionView";

export const metadata: Metadata = { title: "Design demo: our collection | Dononman" };

export default function DemoTailoring() {
  return <CollectionView base="/demo" />;
}
