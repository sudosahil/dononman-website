import { Arrow } from "./Arrow";
import { Pic } from "./Pic";
import { MAIN_ACTION, type Photo } from "@/lib/site";

type Props = {
  title: string;
  lead: string;
  image?: Photo;
  secondary?: { href: string; label: string };
  primaryHref?: string;
  noAction?: boolean;
};

// Inner-page head: the same split as the home hero (text left, photograph right), one screen tall.
export function PageHead({ title, lead, image, secondary, primaryHref = "/book/", noAction }: Props) {
  return (
    <section className="hero phead" data-enter aria-labelledby="page-h">
      <div className={image ? "wrap split" : "wrap"}>
        <div className="stack hero-text">
          <h1 id="page-h" className="h1">{title}</h1>
          <p className="lede">{lead}</p>
          {noAction ? null : <a className="btn" href={primaryHref}>{MAIN_ACTION}<Arrow /></a>}
          {secondary ? <a className="link" href={secondary.href}>{secondary.label}</a> : null}
        </div>
        {image ? <div className="pic"><Pic photo={image} priority /></div> : null}
      </div>
    </section>
  );
}
