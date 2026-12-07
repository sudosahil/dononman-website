import type { Metadata } from "next";
import { PageHead } from "@/components/PageHead";
import { STEPS, STEP_PICS } from "@/lib/site";

export const metadata: Metadata = {
  title: "How a home fitting works | Dononman",
  description: "Request a fitting, be measured at home, and receive your finished garment at your door. Standard orders take 7 to 10 days; express takes 3 days for select garments.",
  alternates: { canonical: "/how-it-works/" },
};

export default function HowItWorksPage() {
  return (
    <main id="top">
      <PageHead
        label="How it works"
        title="How custom suit tailoring at your door works"
        lead="The first step is a message. Send your name, area and what you need by form, call or WhatsApp, and we confirm a day and a time. Standard orders take 7 to 10 days."
        image={{ src: "/stock/6766375.jpg", alt: "A tailor adjusting a client's collar in a bright room with a mannequin behind", pos: "50% 40%" }}
        secondary={{ href: "/pricing/", label: "See pricing" }}
        facts={[["Measuring visit", "Home or office"], ["Standard orders", "7 to 10 days"], ["Express", "3 days, select garments"], ["Alterations", "Free"]]}
      />
      <section className="sec" aria-label="The four steps">
        <div className="wrap">
          {STEPS.map((step, i) => (
            <div key={step.title} className={`g12 duo${i % 2 ? " duo--rev" : ""}`} style={{ marginBottom: i < STEPS.length - 1 ? "var(--s6)" : 0 }}>
              <div className="duo__pic"><img src={STEP_PICS[i].src} alt={STEP_PICS[i].alt} loading="lazy" style={{ objectPosition: STEP_PICS[i].pos }} /></div>
              <div className="duo__text">
                <span className="step__n">{String(i + 1).padStart(2, "0")}</span>
                <h2 className="h-lg">{step.title}</h2>
                <p className="lede">{step.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
