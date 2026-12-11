import { Pic } from "./Pic";
import { Uncover } from "./MotionParts";
import type { Photo } from "@/lib/site";

// A photo grid with no empty space: one large arch-topped photograph across two rows on the left, four
// beside it in two rows. Each uncovers in turn as it comes on screen. Dononman's own photographs only.
export function Bento({ photos }: { photos: [Photo, Photo, Photo, Photo, Photo] }) {
  return (
    <div className="bento">
      {photos.map((ph, i) => (
        <Uncover as="figure" key={ph.src} className={`bento__cell${i === 0 ? " bento__cell--big" : ""}`} delay={i * 0.08}>
          <Pic photo={ph} sizes={i === 0 ? "(max-width: 1023px) 100vw, 50vw" : "(max-width: 1023px) 50vw, 25vw"} />
        </Uncover>
      ))}
    </div>
  );
}

// The same grid as its own section, with a heading and one line.
export function BentoSection({ id, title, line, photos, ground }: { id: string; title: string; line?: string; photos: [Photo, Photo, Photo, Photo, Photo]; ground?: "sand" }) {
  return (
    <section className={`section lux-bento${ground ? " lux-bento--sand" : ""}`} id={id} aria-labelledby={`${id}-h`}>
      <div className="wrap">
        <div className="lux-head lux-head--split">
          <h2 id={`${id}-h`}>{title}</h2>
          {line ? <p>{line}</p> : <span />}
        </div>
        <Bento photos={photos} />
      </div>
    </section>
  );
}
