"use client";

import { useState } from "react";
import { MAIN_ACTION, VISIT_CHARGE, WHATSAPP_NUMBER, EMAIL } from "@/lib/site";
import { sendEvent } from "./Track";

// Delivery route (brief 7.3, option a): the form fills a WhatsApp message to Dononman. No server needed.
// The visitor presses send in WhatsApp, so the thank-you says so. TODO(client): reply-time promise (question 6).
export function BookingForm() {
  const [link, setLink] = useState<string | null>(null);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const get = (k: string) => String(d.get(k) ?? "").trim();
    const lines = [
      "Hello Dononman, I would like to request a home fitting.",
      `Name: ${get("name")}`,
      `Mobile: ${get("mobile")}`,
      `Area or PIN code: ${get("area")}`,
      `What I need: ${get("need")}`,
      get("date") ? `Occasion date: ${get("date")}` : "",
      get("place") ? `City or country: ${get("place")}` : "",
    ].filter(Boolean);
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
    setLink(url);
    sendEvent("generate_lead", { method: "whatsapp_form" });
    window.open(url, "_blank", "noopener");
  };

  if (link) {
    return (
      <div className="thanks" role="status">
        <h2 className="h3">Thank you. One step left.</h2>
        <p>Your request is ready in WhatsApp. Press send there and it reaches us. If WhatsApp did not open, use the button below.</p>
        <a className="btn" href={link}>Open WhatsApp</a>
        <p className="small muted">No WhatsApp? Email {EMAIL} with the same details.</p>
      </div>
    );
  }

  return (
    <form className="form" onSubmit={onSubmit}>
      <div className="form__row">
        <div className="field"><label htmlFor="f-name">Name</label><input id="f-name" name="name" type="text" autoComplete="name" required /></div>
        <div className="field"><label htmlFor="f-mobile">Mobile number</label><input id="f-mobile" name="mobile" type="tel" autoComplete="tel" inputMode="tel" required /></div>
      </div>
      <div className="form__row">
        <div className="field"><label htmlFor="f-area">Area or PIN code</label><input id="f-area" name="area" type="text" autoComplete="postal-code" required /></div>
        <div className="field"><label htmlFor="f-need">What you need</label><input id="f-need" name="need" type="text" autoComplete="off" required /></div>
      </div>
      <div className="form__row">
        <div className="field"><label htmlFor="f-date">Occasion date, if you have one</label><input id="f-date" name="date" type="text" autoComplete="off" /></div>
        <div className="field"><label htmlFor="f-place">City or country, if you are visiting</label><input id="f-place" name="place" type="text" autoComplete="off" /></div>
      </div>
      <p className="form__note">{VISIT_CHARGE}</p>
      <div><button className="btn" type="submit">{MAIN_ACTION}</button></div>
    </form>
  );
}
