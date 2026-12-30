import type { Metadata } from "next";
import { Closing, Nav } from "@/components/kit";
import { JsonLd } from "@/components/JsonLd";
import { Crumbs, PostList } from "@/components/Parts";
import { SITE_URL } from "@/lib/site";
import { POSTS, categoryOf, longDate, readPost, related, serviceFor } from "@/lib/journal";

// The articles keep the addresses they have on the old site: /<article>/.
export const dynamicParams = false;
export const generateStaticParams = () => POSTS.map((p) => ({ post: p.slug }));

type Props = { params: Promise<{ post: string }> };
const find = async (params: Props["params"]) => { const { post } = await params; return POSTS.find((p) => p.slug === post)!; };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = await find(params);
  return {
    title: { absolute: p.seoTitle }, description: p.description, alternates: { canonical: `/${p.slug}/` },
    openGraph: { type: "article", title: p.seoTitle, description: p.description, publishedTime: p.date, modifiedTime: p.modified, images: [p.image.src] },
  };
}

export default async function PostPage({ params }: Props) {
  const p = await find(params);
  const { html, headings } = readPost(p.slug);
  const url = `${SITE_URL}/${p.slug}/`;
  const [catId, catName] = categoryOf(p.slug);
  const updated = p.modified.slice(0, 10) !== p.date.slice(0, 10);
  return (
    <>
      <Nav current="/about-dononman/" />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Article", headline: p.title, description: p.description, datePublished: p.date, dateModified: p.modified, mainEntityOfPage: url, image: `${SITE_URL}${p.image.src}`, author: { "@id": `${SITE_URL}/#org` }, publisher: { "@id": `${SITE_URL}/#org` } }} />
      <main id="top">
        <Crumbs trail={[["/blog/", "Journal"], [`/${p.slug}/`, p.title]]} />
        <article className="post wrap">
          <header>
            <h1>{p.title}</h1>
            <p>By Dononman. Published {longDate(p.date)}{updated ? `, updated ${longDate(p.modified)}` : ""}. In <a href={`/blog/#${catId}`}>{catName}</a>.</p>
          </header>
          {html.includes(p.image.src) ? null : <img className="post__lead" src={p.image.src} alt="" width={p.image.width} height={p.image.height} fetchPriority="high" />}
          {headings.length > 3 ? (
            <details className="post__toc"><summary>In This Article</summary><ol>{headings.map((h) => <li key={h.id}><a href={`#${h.id}`}>{h.text}</a></li>)}</ol></details>
          ) : null}
          {/* cleaned to a short list of tags when it is imported (scripts/import-journal.mjs) */}
          <div className="post__body" dangerouslySetInnerHTML={{ __html: html }} />
          <p className="post__note">Prices and visit charges in this article are from the day it was written. See the <a href="/pricing/">current rate card</a>.</p>
          <footer className="post__foot">
            <a className="button" href="/book/">Request a Home Fitting</a>
            {serviceFor(p.slug).map(([href, label]) => <a className="more" key={href} href={href}>{label}</a>)}
            <a className="more" href={`https://wa.me/?text=${encodeURIComponent(`${p.title} ${url}`)}`}>Share on WhatsApp</a>
          </footer>
        </article>
        <PostList id="related" title="Related Articles" posts={related(p.slug)} />
        <Closing />
      </main>
    </>
  );
}
