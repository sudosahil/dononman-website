import { ENQUIRY_ENDPOINT } from "./site";
import { visit } from "./visit";

// Sends an enquiry to the web app that writes it in Dononman's Google Sheet (integrations/google-sheets/Code.gs).
const WAIT = 30_000;

export function newEnquiryId(): string {
  const day = new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" }).replaceAll("-", "").slice(2);
  const code = [...crypto.getRandomValues(new Uint8Array(6))].map((n) => "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"[n % 32]).join("");
  return `DN-${day}-${code}`;
}

// Resolves only when the sheet has confirmed the row; anything else throws. text/plain keeps it a simple request, because
// Apps Script does not answer the preflight a JSON content type would cause.
export async function saveEnquiry(id: string, values: Record<string, string>): Promise<void> {
  const res = await fetch(ENQUIRY_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify({ id, ...values, ...visit() }),
    signal: AbortSignal.timeout(WAIT),
  });
  const reply = (await res.json()) as { ok?: unknown };
  if (reply.ok !== true) throw new Error("The enquiry was not stored");
}
