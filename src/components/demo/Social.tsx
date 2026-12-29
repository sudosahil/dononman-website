import { SOCIALS } from "@/lib/site";

const LINKS: { label: string; href?: string; d: string }[] = [
  { label: "Instagram", href: SOCIALS[0].href, d: "M7.5 2h9A5.5 5.5 0 0 1 22 7.5v9a5.5 5.5 0 0 1-5.5 5.5h-9A5.5 5.5 0 0 1 2 16.5v-9A5.5 5.5 0 0 1 7.5 2Zm0 2A3.5 3.5 0 0 0 4 7.5v9A3.5 3.5 0 0 0 7.5 20h9a3.5 3.5 0 0 0 3.5-3.5v-9A3.5 3.5 0 0 0 16.500 4h-9ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm5.300-3.500a1.200 1.200 0 1 1 0 2.400 1.200 1.200 0 0 1 0-2.400Z" },
  { label: "Facebook", href: SOCIALS[1].href, d: "M13.7 22v-8.300h2.900l.5-3.500h-3.400V8c0-1 .4-1.800 1.900-1.800h1.700V3.200c-.8-.1-1.700-.2-2.500-.2-2.800 0-4.600 1.700-4.600 4.600v2.600H7.100v3.500h3.100V22h3.500Z" },
  // TODO(client): the LinkedIn page's address. Their plan says "LinkedIn, if active"; until then the icon is not a link.
  { label: "LinkedIn", d: "M5 3a2 2 0 1 1 0 4 2 2 0 0 1 0-4ZM3.300 8.700h3.400V21H3.300V8.700Zm5.500 0h3.300v1.700c.5-1 1.800-2 3.600-2 3.800 0 4.500 2.400 4.500 5.700V21h-3.400v-6.100c0-1.500 0-3.300-2-3.300-2.100 0-2.400 1.600-2.400 3.200V21H8.800V8.700Z" },
  // the channel of the video on dononman.com's home page (24 Dec 2026)
  { label: "YouTube", href: "https://www.youtube.com/@DONONMANBESPOKETAILORONDOOR", d: "M21.600 7.200a2.500 2.500 0 0 0-1.800-1.800C18.200 5 12 5 12 5s-6.200 0-7.800.4a2.500 2.500 0 0 0-1.800 1.800C2 8.800 2 12 2 12s0 3.200.4 4.800a2.500 2.500 0 0 0 1.800 1.800C5.800 19 12 19 12 19s6.200 0 7.800-.4a2.500 2.500 0 0 0 1.800-1.800c.4-1.600.4-4.800.4-4.800s0-3.200-.4-4.800ZM10 15V9l5.200 3L10 15Z" },
];

export function Social() {
  return (
    <ul className="social" aria-label="Dononman on social media">
      {LINKS.map(({ label, href, d }) => {
        const icon = <svg viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d={d} /></svg>;
        return <li key={label}>{href ? <a href={href} aria-label={label} title={label}>{icon}</a> : <span role="img" aria-label={label}>{icon}</span>}</li>;
      })}
    </ul>
  );
}
