import { SOCIALS, WHATSAPP } from "@/lib/site";

const LINKS: { label: string; href?: string; d: string }[] = [
  { label: "Instagram", href: SOCIALS[0].href, d: "M7.5 2h9A5.5 5.5 0 0 1 22 7.5v9a5.5 5.5 0 0 1-5.5 5.5h-9A5.5 5.5 0 0 1 2 16.5v-9A5.5 5.5 0 0 1 7.5 2Zm0 2A3.5 3.5 0 0 0 4 7.5v9A3.5 3.5 0 0 0 7.5 20h9a3.5 3.5 0 0 0 3.5-3.5v-9A3.5 3.5 0 0 0 16.500 4h-9ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm5.300-3.500a1.200 1.200 0 1 1 0 2.400 1.200 1.200 0 0 1 0-2.400Z" },
  // TODO(client): the LinkedIn page's address. Their plan says "LinkedIn, if active"; until then the icon is not a link.
  { label: "LinkedIn", d: "M5 3a2 2 0 1 1 0 4 2 2 0 0 1 0-4ZM3.300 8.700h3.400V21H3.300V8.700Zm5.500 0h3.300v1.700c.5-1 1.800-2 3.600-2 3.800 0 4.500 2.400 4.500 5.700V21h-3.400v-6.100c0-1.500 0-3.300-2-3.300-2.100 0-2.400 1.600-2.400 3.200V21H8.800V8.700Z" },
  { label: "WhatsApp", href: WHATSAPP, d: "M12 2a10 10 0 0 0-8.600 15L2 22l5.200-1.400A10 10 0 1 0 12 2Zm0 1.800a8.200 8.200 0 1 1-4.200 15.200l-.3-.2-3 .8.8-3-.2-.3A8.200 8.200 0 0 1 12 3.800ZM8.500 7.300c-.2 0-.5.1-.8.4-.3.300-1 1-1 2.300 0 1.400 1 2.700 1.100 2.900.2.200 2 3.100 4.900 4.300 2.400 1 2.900.8 3.400.7.500 0 1.700-.7 1.900-1.300.2-.7.2-1.200.200-1.300-.1-.2-.3-.2-.6-.4l-1.900-.9c-.300-.1-.5-.1-.7.1l-.8 1.100c-.2.200-.3.200-.6.100-.3-.200-1.200-.5-2.300-1.400-.8-.8-1.400-1.700-1.600-2-.2-.3 0-.4.100-.6l.8-1c.1-.2.100-.3 0-.5l-.9-2.100c-.2-.4-.4-.4-.6-.4h-.6Z" },
  // the channel of the video on dononman.com's home page (24 Dec 2026)
  { label: "YouTube", href: "https://www.youtube.com/@DONONMANBESPOKETAILORONDOOR", d: "M21.600 7.200a2.500 2.500 0 0 0-1.800-1.800C18.200 5 12 5 12 5s-6.200 0-7.800.4a2.500 2.500 0 0 0-1.800 1.800C2 8.800 2 12 2 12s0 3.200.4 4.800a2.500 2.500 0 0 0 1.800 1.800C5.800 19 12 19 12 19s6.200 0 7.800-.4a2.500 2.500 0 0 0 1.800-1.800c.4-1.600.4-4.800.4-4.800s0-3.200-.4-4.800ZM10 15V9l5.200 3L10 15Z" },
];

export function Social({ float = false }: { float?: boolean }) {
  return (
    <ul className={`social${float ? " social--float" : ""}`} aria-label={float ? "Follow or message Dononman" : "Dononman on social media"}>
      {LINKS.map(({ label, href, d }) => {
        const icon = <svg viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d={d} /></svg>;
        return <li key={label}>{href ? <a href={href} aria-label={label} title={label}>{icon}</a> : <span role="img" aria-label={label}>{icon}</span>}</li>;
      })}
    </ul>
  );
}
