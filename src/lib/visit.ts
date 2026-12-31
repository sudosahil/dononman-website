// How the visitor reached the site, kept for this browser tab only and sent with an enquiry: the first page opened, the
// source, and the campaign tags of an advertisement. Only the host of the referring site is kept, never its full address.
export type Visit = { landing: string; source: string; utmSource: string; utmMedium: string; utmCampaign: string };

const KEY = "dn-visit";

function read(): Visit {
  const q = new URLSearchParams(location.search);
  const utmSource = q.get("utm_source") ?? "";
  let from = "";
  try { from = document.referrer ? new URL(document.referrer).hostname.replace(/^www\./, "") : ""; } catch { /* not an address */ }
  if (from === location.hostname.replace(/^www\./, "")) from = "";
  return { landing: location.pathname, source: utmSource || from || "Direct", utmSource, utmMedium: q.get("utm_medium") ?? "", utmCampaign: q.get("utm_campaign") ?? "" };
}

// The first call of a visit stores it; later pages get the same answer.
export function visit(): Visit {
  try {
    const kept = sessionStorage.getItem(KEY);
    if (kept) return JSON.parse(kept) as Visit;
    const now = read();
    sessionStorage.setItem(KEY, JSON.stringify(now));
    return now;
  } catch {
    return read(); // storage is blocked
  }
}
