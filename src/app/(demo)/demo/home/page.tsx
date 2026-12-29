import type { Metadata } from "next";
import { HomeView } from "@/components/demo/HomeView";

export const metadata: Metadata = { title: "Design demo: home | Dononman" };

export default function DemoHome() {
  return <HomeView base="/demo" />;
}
