"use client";

import { useEffect, useRef, useState } from "react";
import { newEnquiryId, saveEnquiry } from "@/lib/enquiry";
import { ENQUIRY_ENDPOINT, MAIN_ACTION, WHATSAPP, WHATSAPP_NUMBER } from "@/lib/site";
import { sendEvent } from "./Track";

// The fields of the plan (23 Dec 2026, section 17.1) in the words of the homepage audit (31 Dec 2026): the required ones
// first, the rest folded away. With ENQUIRY_ENDPOINT set, the enquiry is saved in Dononman's Google Sheet and the thanks
// appear only once it is stored. Without it, the browser opens WhatsApp in a new tab with the request written out, and
// this tab moves to the thank-you page.
type Field = { id: string; name: string; label: string; key: string; type?: "text" | "tel" | "email" | "date"; auto?: string; required?: boolean; pattern?: string; max?: number; err?: string; choose?: string; options?: string[]; full?: boolean };

const MAIN: Field[] = [
  { id: "f-name", name: "name", label: "Full name", key: "Name", auto: "name", required: true, max: 100, err: "Please enter your full name." },
  { id: "f-mobile", name: "mobile", label: "Mobile number", key: "Mobile", type: "tel", auto: "tel", required: true, max: 25, pattern: "[^0-9]*([0-9][^0-9]*){8,15}", err: "Please enter a valid mobile number." },
  { id: "f-city", name: "city", label: "City", key: "City", required: true, err: "Please select your city.", choose: "Select your city", options: ["Mumbai", "Navi Mumbai", "Thane", "Pune", "Another city"] },
  { id: "f-area", name: "area", label: "Area or PIN code", key: "Area or PIN code", auto: "postal-code", required: true, max: 120, err: "Please enter your area or PIN code." },
  { id: "f-need", name: "need", label: "What would you like tailored?", key: "What I would like tailored", required: true, max: 500, err: "Please tell us what you would like tailored, for example, a suit or two shirts.", full: true },
];
const MORE: Field[] = [
  { id: "f-email", name: "email", label: "Email address", key: "Email", type: "email", auto: "email", max: 200, err: "Please enter a valid email address." },
  { id: "f-occasion", name: "occasion", label: "Occasion", key: "Occasion", choose: "Select an occasion", options: ["Business", "Wedding", "Evening or Black Tie", "Smart Casual", "Other"] },
  { id: "f-date", name: "occasionDate", label: "Occasion date", key: "Occasion date", type: "date" },
  { id: "f-visit", name: "visitDate", label: "Preferred visit date", key: "Preferred visit date", type: "date" },
  { id: "f-budget", name: "budget", label: "Approximate budget", key: "Approximate budget", max: 100 },
  { id: "f-notes", name: "notes", label: "Additional requirements", key: "Additional requirements", max: 1000 },
];
const FIELDS = [...MAIN, ...MORE];
const HELLO = "Hello Dononman, I would like to request a home fitting.";
const DIRECT = ENQUIRY_ENDPOINT !== "";

type Control = HTMLInputElement | HTMLSelectElement;
const control = (form: HTMLFormElement, f: Field) => form.querySelector<Control>(`#${f.id}`);
const isWrong = (el: Control | null, f: Field) => !!el && (!el.checkValidity() || (!!f.required && !el.value.trim()));

// The fields have no name attribute: on the way to WhatsApp only the written-out message ("text") may be sent.
function Input({ f, wrong }: { f: Field; wrong: boolean }) {
  const shared = { id: f.id, required: f.required, "aria-invalid": wrong || undefined, "aria-describedby": wrong ? `${f.id}-err` : undefined };
  return (
    <div className={`field${f.full ? " field--full" : ""}`}>
      <label htmlFor={f.id}>{f.label}</label>
      {f.options ? (
        <select {...shared} defaultValue=""><option value="">{f.choose}</option>{f.options.map((o) => <option key={o}>{o}</option>)}</select>
      ) : (
        <input {...shared} type={f.type ?? "text"} autoComplete={f.auto ?? "off"} pattern={f.pattern} maxLength={f.max} />
      )}
      {f.err ? <p className="field__error" id={`${f.id}-err`} hidden={!wrong}>{f.err}</p> : null}
    </div>
  );
}

function Thanks({ id }: { id: string }) {
  const head = useRef<HTMLHeadingElement>(null);
  useEffect(() => { head.current?.focus(); }, []);
  // the link carries the enquiry's number only, so no personal detail can reach an analytics tool through it
  const text = `${HELLO} My enquiry number is ${id}.`;
  return (
    <div className="form__thanks">
      <h3 ref={head} tabIndex={-1}>Thank You for Your Enquiry</h3>
      <p>We have received your request. Our team will contact you to discuss your requirements and confirm a convenient appointment.</p>
      <a className="button" href={`${WHATSAPP}?text=${encodeURIComponent(text)}`} target="_blank" rel="noopener">Continue on WhatsApp</a>
    </div>
  );
}

export function BookingForm({ action = MAIN_ACTION }: { action?: string }) {
  const [wrong, setWrong] = useState<ReadonlySet<string>>(new Set());
  const [state, setState] = useState<"ready" | "sending" | "failed">("ready");
  const [savedId, setSavedId] = useState<string | null>(null);
  const text = useRef<HTMLInputElement>(null);
  const trap = useRef<HTMLInputElement>(null);
  const more = useRef<HTMLDetailsElement>(null);
  const started = useRef(false);
  const busy = useRef(false);
  const last = useRef({ id: "", body: "" }); // the same words sent again keep their number, so the sheet stores them once

  const read = (form: HTMLFormElement) => Object.fromEntries(FIELDS.map((f) => [f.name, (control(form, f)?.value ?? "").trim()]));

  const onInput = (e: React.FormEvent<HTMLFormElement>) => {
    if (!started.current) { started.current = true; sendEvent("form_start", { page_path: location.pathname }); }
    const f = FIELDS.find((x) => x.id === (e.target as Element).id);
    if (f && wrong.has(f.id) && !isWrong(control(e.currentTarget, f), f)) setWrong(new Set([...wrong].filter((id) => id !== f.id)));
  };

  const save = async (values: Record<string, string>) => {
    const body = JSON.stringify(values);
    if (last.current.body !== body) last.current = { id: newEnquiryId(), body };
    busy.current = true;
    setState("sending");
    try {
      await saveEnquiry(last.current.id, { ...values, website: trap.current?.value ?? "" });
      sendEvent("generate_lead", { page_path: location.pathname }); // a stored enquiry; WhatsApp clicks are counted apart
      setSavedId(last.current.id);
    } catch {
      sendEvent("enquiry_error", { page_path: location.pathname });
      setState("failed");
    } finally {
      busy.current = false;
    }
  };

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    const form = e.currentTarget;
    const bad = FIELDS.filter((f) => isWrong(control(form, f), f));
    setWrong(new Set(bad.map((f) => f.id)));
    if (bad.length || busy.current) {
      e.preventDefault();
      if (bad.length && MORE.includes(bad[0]) && more.current) more.current.open = true;
      if (bad.length) control(form, bad[0])?.focus();
      return;
    }
    const values = read(form);
    if (DIRECT) { e.preventDefault(); void save(values); return; }
    if (text.current) text.current.value = [HELLO, ...FIELDS.filter((f) => values[f.name]).map((f) => `${f.key}: ${values[f.name]}`)].join("\n");
    sendEvent("whatsapp_form_open", { page_path: location.pathname }); // not generate_lead: the visitor still has to press send
    setTimeout(() => location.assign("/thank-you/"), 600);
  };

  if (savedId) return <Thanks id={savedId} />;
  const sending = state === "sending";
  return (
    <form className="form" action={`https://wa.me/${WHATSAPP_NUMBER}`} method="get" target="_blank" noValidate aria-busy={sending} onInput={onInput} onSubmit={onSubmit}>
      {MAIN.map((f) => <Input key={f.id} f={f} wrong={wrong.has(f.id)} />)}
      <details className="form__more field--full" ref={more}><summary>Add dates, budget or notes (optional)</summary><div className="form__grid">{MORE.map((f) => <Input key={f.id} f={f} wrong={wrong.has(f.id)} />)}</div></details>
      {/* no value here: React would put it back over the written-out message before the form is sent */}
      <input ref={text} type="hidden" name="text" />
      {/* people never see this field; a program that fills in everything gives itself away */}
      {DIRECT ? <div className="form__trap" aria-hidden="true"><label htmlFor="f-website">Leave this empty</label><input ref={trap} id="f-website" type="text" tabIndex={-1} autoComplete="off" /></div> : null}
      <div className="btn-row"><button className="btn btn--primary" type="submit" aria-disabled={sending}>{sending ? "Sending Your Enquiry" : action}</button></div>
      <p className="form__status" role="status">{state === "failed" ? <>We couldn&rsquo;t submit your enquiry. Please try again or contact us directly on <a className="textlink" href={WHATSAPP}>WhatsApp</a>.</> : null}</p>
      <p className="t-small">
        {DIRECT ? "Your enquiry will be submitted directly to our team. You can also continue on WhatsApp." : "Your enquiry will open in WhatsApp. Tap Send to share it with our team."}
        {" "}The ₹700 home visit fee is adjusted against your final invoice. View our <a href="/cancellation-refund-policy/">cancellation</a> and <a href="/privacy-return-policy/">privacy</a> policies.
      </p>
    </form>
  );
}
