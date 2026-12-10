import type { Photo } from "@/lib/site";

type Props = { photo: Photo; sizes?: string; priority?: boolean };

// Each photo ships with 400, 800 and 1200px copies (narrower than the original only), so phones get small files.
// A landscape photo cropped into a portrait frame is drawn wider than its frame, so it asks for a bigger file.
export function Pic({ photo, sizes = photo.w > photo.h ? "(max-width: 820px) 100vw, 85vw" : "(max-width: 820px) 100vw, 50vw", priority }: Props) {
  const base = photo.src.replace(/\.webp$/, "");
  const widths = [400, 800, 1200].filter((w) => w < photo.w);
  const srcSet = [...widths.map((w) => `${base}-${w}.webp ${w}w`), `${photo.src} ${photo.w}w`].join(", ");
  return (
    <img
      src={photo.src}
      srcSet={srcSet}
      sizes={sizes}
      alt={photo.alt}
      width={photo.w}
      height={photo.h}
      loading={priority ? undefined : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      decoding="async"
      style={{ objectPosition: photo.pos ?? "50% 40%" }}
    />
  );
}
