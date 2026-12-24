import { SiteShell, siteMetadata, siteViewport } from "@/components/SiteShell";

export const metadata = siteMetadata;
export const viewport = siteViewport;

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return <SiteShell>{children}</SiteShell>;
}
