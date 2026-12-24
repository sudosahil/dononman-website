"use client";

import { useRef } from "react";
import { MAIN_ACTION, WHATSAPP_NUMBER } from "@/lib/site";
import { sendEvent } from "./Track";

// The fields of the plan (23 Dec 2026, section 17.1): the required ones first, the rest folded away. The browser opens
// WhatsApp in a new tab with the request written out, and this tab moves to the thank-you page. The visible fields carry
// no name, so the only thing sent is the written-out message in "text".
// TODO(client): direct submission with a lead database needs a form service and its key; the plan asks for it (17.4).
type Field = { id: string; label: string; key: string; type?: "text" | "tel" | "email" | "date"; auto?: string; required?: boolean; err?: string; options?: string[]; full?: boolean };

const MAIN: Field[] = [
  { id: "f-name", label: "Full name", key: "Name", auto: "name", required: true, err: "Write your name." },
  { id: "f-mobile", label: "Mobile number", key: "Mobile", type: "tel", auto: "tel", required: true, err: "Write a mobile number we can call or message." },
  { id: "f-city", label: "City", key: "City", required: true, err: "Choose a city.", options: ["Mumbai", "Navi Mumbai", "Thane", "Pune", "Another city"] },
  { id: "f-area", label: "Area or PIN code", key: "Area or PIN code", auto: "postal-code", required: true, err: "Write your area or PIN code." },
  { id: "f-need", label: "What you need", key: "What I need", required: true, err: "Write what you would like made, a suit or two shirts.", full: true },
];
const MORE: Field[] = [
  { id: "f-email", label: "Email", key: "Email", type: "email", auto: "email", err: "Check the email address." },
  { id: "f-occasion", label: "Occasion", key: "Occasion", options: ["Business", "Wedding", "Evening or black tie", "Smart casual", "Something else"] },
  { id: "f-date", label: "Occasion date", key: "Occasion date", type: "date" },
  { id: "f-visit", label: "Preferred visit date", key: "Preferred visit date", type: "date" },
  { id: "f-budget", label: "Approximate budget", key: "Budget" },
  { id: "f-notes", label: "Anything else", key: "Notes" },
];
const HELLO = "Hello Dononman, I would like to request a home fitting.";

function Input({ f }: { f: Field }) {
  const shared = { id: f.id, required: f.required, "aria-describedby": f.err ? `${f.id}-err` : undefined };
  return (
    <div className={`field${f.full ? " field--full" : ""}`}>
      <label htmlFor={f.id}>{f.label}</label>
      {f.options ? (
        <select {...shared} defaultValue=""><option value="">Choose</option>{f.options.map((o) => <option key={o}>{o}</option>)}</select>
      ) : (
        <input {...shared} type={f.type ?? "text"} autoComplete={f.auto ?? "off"} />
      )}
      {f.err ? <p className="field__error" id={`${f.id}-err`} hidden>{f.err}</p> : null}
    </div>
  );
}

export function BookingForm({ action = MAIN_ACTION }: { action?: string }) {
  const text = useRef<HTMLInputElement>(null);
  const started = useRef(false);

  const compose = (form: HTMLFormElement) => {
    const lines = [HELLO];
    for (const f of [...MAIN, ...MORE]) {
      const v = (form.querySelector<HTMLInputElement | HTMLSelectElement>(`#${f.id}`)?.value ?? "").trim();
      if (v) lines.push(`${f.key}: ${v}`);
    }
    if (text.current) text.current.value = lines.join("\n");
  };

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    compose(e.currentTarget);
    if (!e.currentTarget.checkValidity()) return;
    sendEvent("whatsapp_form_open", { page_path: location.pathname }); // not generate_lead: the visitor still has to press send
    setTimeout(() => location.assign("/thank-you/"), 600);
  };

  return (
    <form
      className="form"
      action={`https://wa.me/${WHATSAPP_NUMBER}`}
      method="get"
      target="_blank"
      data-endpoint=""
      onInput={(e: React.FormEvent<HTMLFormElement>) => { if (!started.current) { started.current = true; sendEvent("form_start", { page_path: location.pathname }); } compose(e.currentTarget); }}
      onSubmit={onSubmit}
    >
      {MAIN.map((f) => <Input key={f.id} f={f} />)}
      <details className="form__more field--full"><summary>Add dates, budget or notes (optional)</summary><div className="form__grid">{MORE.map((f) => <Input key={f.id} f={f} />)}</div></details>
      <input ref={text} type="hidden" name="text" defaultValue={HELLO} />
      <div className="btn-row"><button className="btn btn--primary" type="submit">{action}</button></div>
      <p className="form__status" role="status" data-form-status />
      <p className="t-small">The button opens WhatsApp with your request written out. Press send there and it reaches us. The home visit costs ₹700, adjusted against your final invoice. See our <a href="/cancellation-refund-policy/">cancellation</a> and <a href="/privacy-return-policy/">privacy</a> terms.</p>
    </form>
  );
}
