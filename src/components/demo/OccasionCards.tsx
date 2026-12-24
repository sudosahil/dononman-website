import { PHOTO, vars, type Photo } from "@/lib/site";

const OCCASIONS: { name: string; line: string; cta: string; href: string; photo: Photo }[] = [
  { name: "Business & Corporate", line: "Business suits, formal shirts and trousers", cta: "Explore Business Suits", href: "/occasions/business-suits/", photo: PHOTO.occasionBusiness },
  { name: "Weddings", line: "Tuxedos, three-piece suits and Jodhpuri suits", cta: "Explore Wedding Suits", href: "/occasions/wedding-suits/", photo: PHOTO.occasionWeddings },
  { name: "Evening & Black Tie", line: "Tuxedos and dinner jackets", cta: "Explore Tuxedos", href: "/demo/tailoring/#tuxedos", photo: PHOTO.occasionEvening },
  { name: "Smart Casual", line: "Blazers, sport jackets and trousers", cta: "Explore Blazers", href: "/demo/tailoring/#blazers", photo: PHOTO.occasionCasual },
];

// Four wide cards, one per occasion. Scrolling slides each card up over the one before it (position: sticky, no script).
export function OccasionCards() {
  return (
    <ul className="stack">
      {OCCASIONS.map((o, i) => {
        const file = o.photo.src.replace(".webp", "");
        return (
          <li key={o.name} style={vars({ "--i": i })}>
            <a href={o.href}>
              <img src={o.photo.src} srcSet={`${file}-1200.webp 1200w, ${o.photo.src} 2400w`} sizes="(max-width: 899px) 1100px, 100vw" alt={o.photo.alt} width={o.photo.w} height={o.photo.h} loading="lazy" />
              <span className="stack__text"><strong>{o.name}</strong><span>{o.line}</span><span className="more">{o.cta}</span></span>
            </a>
          </li>
        );
      })}
    </ul>
  );
}
