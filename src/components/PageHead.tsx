import { Arrow } from "./Arrow";
import { MAIN_ACTION } from "@/lib/site";

type Props = {
  label: string;
  title: string;
  lead: string;
  image: { src: string; alt: string; pos?: string };
  secondary?: { href: string; label: string };
  primaryHref?: string;
  facts?: ReadonlyArray<readonly [string, string]>;
};

export function PageHead({ label, title, lead, image, secondary, primaryHref = "/book/", facts }: Props) {
  return (
    <header className="phead">
      <div className="phead__pic">
        <img src={image.src} alt={image.alt} style={{ objectPosition: image.pos ?? "50% 35%" }} fetchPriority="high" />
      </div>
      <div className="wrap g12 phead__top">
        <div className="phead__title">
          <p className="label">{label}</p>
          <h1 className="h-xl">{title}</h1>
        </div>
        <div className="phead__side">
          <p className="lede">{lead}</p>
          <div className="btn-row">
            <a className="btn btn--brass" href={primaryHref}>{MAIN_ACTION}<Arrow /></a>
            {secondary ? <a className="btn" href={secondary.href}>{secondary.label}</a> : null}
          </div>
        </div>
      </div>
      {facts ? (
        <dl className="facts" style={{ "--n": facts.length } as React.CSSProperties}>
          {facts.map(([term, value]) => (
            <div key={term}><dt>{term}</dt><dd>{value}</dd></div>
          ))}
        </dl>
      ) : null}
    </header>
  );
}
