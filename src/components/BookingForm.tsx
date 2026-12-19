"use client";

import { useRef } from "react";
import { WHATSAPP_NUMBER } from "@/lib/site";
import { sendEvent } from "./Track";

// The booking form (team feedback, 19 Dec 2026, section 13). It still opens WhatsApp with the request written out
// (brief 7.3 a), so the button says so. TODO(client): a direct website submission with lead tracking needs a form
// service (Formspree, Web3Forms or a function) and its key.
const FIELDS = [
  { id: "f-name", label: "Full name", type: "text", auto: "name", required: true, err: "Write your full name.", key: "Name" },
  { id: "f-mobile", label: "Mobile number", type: "tel", auto: "tel", required: true, err: "Write a mobile number we can call or message.", key: "Mobile", mode: "tel" as const },
  { id: "f-area", label: "Area or PIN code", type: "text", auto: "postal-code", required: true, err: "Write your area or PIN code.", key: "Area or PIN code" },
  { id: "f-need", label: "Garment requirement", type: "text", auto: "off", required: true, err: "Write what you would like made, for example a suit or two shirts.", key: "Garment requirement", list: "garments" },
  { id: "f-date", label: "Occasion date (optional)", type: "date", auto: "off", required: false, err: "", key: "Occasion date" },
  { id: "f-appt", label: "Preferred appointment date (optional)", type: "date", auto: "off", required: false, err: "", key: "Preferred appointment date" },
  { id: "f-place", label: "City or country, if you are visiting (optional)", type: "text", auto: "country-name", required: false, err: "", key: "City or country" },
];
const GARMENTS = ["Two-piece suit", "Three-piece suit", "Tuxedo", "Blazer", "Formal shirts", "Trousers", "Waistcoat", "Nehru jacket", "Jodhpuri suit"];

export function BookingForm() {
  const text = useRef<HTMLInputElement>(null);

  const compose = (form: HTMLFormElement) => {
    const lines = ["Hello Dononman, I would like to request a home fitting."];
    for (const f of FIELDS) {
      const v = (form.querySelector<HTMLInputElement>(`#${f.id}`)?.value ?? "").trim();
      if (v) lines.push(`${f.key}: ${v}`);
    }
    if (text.current) text.current.value = lines.join("\n");
  };

  return (
    <form
      className="form b-form"
      action={`https://wa.me/${WHATSAPP_NUMBER}`}
      method="get"
      target="_blank"
      data-endpoint=""
      noValidate
      onInput={(e: React.FormEvent<HTMLFormElement>) => compose(e.currentTarget)}
      onSubmit={(e: React.FormEvent<HTMLFormElement>) => { compose(e.currentTarget); if (e.currentTarget.checkValidity()) sendEvent("generate_lead", { method: "whatsapp_form" }); }}
    >
      {FIELDS.map((f) => (
        <div className={`field${f.required ? "" : " field--half"}`} key={f.id}>
          <label htmlFor={f.id}>{f.label}</label>
          <input id={f.id} type={f.type} autoComplete={f.auto} inputMode={f.mode} required={f.required} list={f.list} aria-describedby={f.err ? `${f.id}-err` : undefined} />
          {f.err ? <p className="field__error" id={`${f.id}-err`} hidden>{f.err}</p> : null}
        </div>
      ))}
      <datalist id="garments">{GARMENTS.map((g) => <option key={g} value={g} />)}</datalist>
      <input ref={text} type="hidden" name="text" defaultValue="Hello Dononman, I would like to request a home fitting." />
      <div className="btn-row"><button className="btn btn--primary" type="submit">Continue to WhatsApp</button></div>
      <p className="form__status" role="status" data-form-status />
      <p className="t-small">The button opens WhatsApp with your request written out. Press send there and it reaches Dononman.</p>
    </form>
  );
}
