"use client";

import { useState } from "react";
import { PHOTO, type Photo } from "@/lib/site";

const OCCASIONS: { name: string; line: string; href: string; photo: Photo }[] = [
  { name: "Business & Corporate", line: "Business suits, formal shirts and trousers", href: "/occasions/business-suits/", photo: PHOTO.greySuit },
  { name: "Weddings", line: "Tuxedos, three-piece suits and Jodhpuri suits", href: "/occasions/wedding-suits/", photo: PHOTO.jodhpuri },
  { name: "Evening & Black Tie", line: "Tuxedos and dinner jackets", href: "/demo/tailoring/#tuxedos", photo: PHOTO.tuxedo },
  { name: "Smart Casual", line: "Blazers, sport jackets and trousers", href: "/demo/tailoring/#blazers", photo: PHOTO.redJacket },
];

// Four occasions as links; the photograph beside them follows the one pointed at or focused.
export function OccasionPicker() {
  const [on, setOn] = useState(0);
  return (
    <div className="occ">
      <ul className="occ__list">
        {OCCASIONS.map((o, i) => (
          <li key={o.name} className={i === on ? "is-on" : undefined}>
            <a href={o.href} onPointerEnter={() => setOn(i)} onFocus={() => setOn(i)}>
              <img src={o.photo.src.replace(".webp", "-400.webp")} alt="" width={400} height={533} loading="lazy" />
              <span><strong>{o.name}</strong><span>{o.line}</span></span>
            </a>
          </li>
        ))}
      </ul>
      <div className="occ__photo" aria-hidden="true">
        {OCCASIONS.map((o, i) => <img key={o.name} className={i === on ? "is-on" : undefined} src={o.photo.src.replace(".webp", "-1200.webp")} alt="" width={1200} height={1600} loading="lazy" />)}
      </div>
    </div>
  );
}
