"use client";

import { useRef } from "react";
import { MAIN_ACTION, WHATSAPP_NUMBER } from "@/lib/site";
import { sendEvent } from "./Track";

// The kit's booking-form recipe (system.md, Forms), sent the way brief 7.3 (a) asks: the browser opens WhatsApp
// with the request written out, addressed to Dononman. system.js checks the fields and shows each error under its
// field; the visible fields carry no name, so the only thing sent is the written-out message in "text".
// No "thank you" is shown: the request reaches Dononman when the visitor presses send in WhatsApp.
const FIELDS = [
  { id: "f-name", label: "Name", type: "text", auto: "name", required: true, err: "Write your name.", key: "Name" },
  { id: "f-mobile", label: "Mobile number", type: "tel", auto: "tel", required: true, err: "Write a mobile number we can call or message.", key: "Mobile", mode: "tel" as const },
  { id: "f-area", label: "Area or PIN code", type: "text", auto: "postal-code", required: true, err: "Write your area or PIN code.", key: "Area or PIN code" },
  { id: "f-need", label: "What you need", type: "text", auto: "off", required: true, err: "Write what you would like made, a suit or two shirts.", key: "What I need" },
  { id: "f-date", label: "Occasion date, if you have one", type: "text", auto: "off", required: false, err: "", key: "Occasion date" },
  { id: "f-place", label: "City or country, if you are visiting", type: "text", auto: "country-name", required: false, err: "", key: "City or country" },
];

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
      className="form"
      action={`https://wa.me/${WHATSAPP_NUMBER}`}
      method="get"
      target="_blank"
      data-endpoint=""
      noValidate
      onInput={(e: React.FormEvent<HTMLFormElement>) => compose(e.currentTarget)}
      onSubmit={(e: React.FormEvent<HTMLFormElement>) => { compose(e.currentTarget); if (e.currentTarget.checkValidity()) sendEvent("generate_lead", { method: "whatsapp_form" }); }}
    >
      {FIELDS.map((f) => (
        <div className="field" key={f.id}>
          <label htmlFor={f.id}>{f.label}</label>
          <input id={f.id} type={f.type} autoComplete={f.auto} inputMode={f.mode} required={f.required} aria-describedby={f.err ? `${f.id}-err` : undefined} />
          {f.err ? <p className="field__error" id={`${f.id}-err`} hidden>{f.err}</p> : null}
        </div>
      ))}
      <input ref={text} type="hidden" name="text" defaultValue="Hello Dononman, I would like to request a home fitting." />
      <div className="btn-row"><button className="btn btn--primary" type="submit">{MAIN_ACTION}</button></div>
      <p className="form__status" role="status" data-form-status />
      <p className="t-small">The button opens WhatsApp with your request written out. Press send there and it reaches Dononman. A ₹700 master-visit charge is adjusted against your final invoice.</p>
    </form>
  );
}
