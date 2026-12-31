# Website enquiries in a Google Sheet

Status: built and tested against a stand-in for Google's service. It is **off** until management approves it and the web app address is set. Until then the form opens WhatsApp, as before.

The website is a set of static files with no server of its own, so the sheet receives enquiries through a small Google Apps Script web app that runs in Dononman's own Google account. No password or key is placed in the website.

## Switch it on (about 10 minutes, in Dononman's Google account)
1. Sign in with the company Google account and create a sheet, for example "Dononman Website Enquiries".
2. Share it only with the employees who follow up on enquiries. Leave general access on "Restricted".
3. Extensions > Apps Script. Replace the contents with `Code.gs` and save.
4. Choose `setup` and press Run. Google asks for permission once. The "Enquiries" tab appears with its 20 columns.
5. Deploy > New deployment > Web app. Execute as: **Me**. Who has access: **Anyone**. Copy the address ending in `/exec`.
   "Anyone" lets the form send an enquiry. It does not let anyone read the sheet.
6. Give the address to the developer, who sets it before building, in `.env.local` or the hosting settings:
   `NEXT_PUBLIC_ENQUIRY_ENDPOINT=https://script.google.com/macros/s/.../exec`
7. Rebuild, deploy, send one test enquiry, check the row, then delete it.

The form text, the thank-you message and the privacy policy change by themselves when the address is set.

## Good to know
- Rows can be sorted and filtered and the tab renamed. Do not insert, move or delete columns.
- To hear about new enquiries: Tools > Notification settings in the sheet.
- After a change to `Code.gs`: Deploy > Manage deployments > Edit > New version. The address stays the same.
- The address is public, as every website form's is. Invalid entries, repeats and simple form-filling programs are refused. If junk still arrives, a CAPTCHA is the next step.

## Tracking
- `generate_lead`: an enquiry that is stored in the sheet. Mark it as a key event in GA4, and use it in Google Tag Manager as the trigger for the Meta Pixel "Lead" event.
- `whatsapp_click`: a click on a WhatsApp link. `whatsapp_form_open`: the form opened WhatsApp (only while the sheet is off). `enquiry_error`: the enquiry could not be stored.
- Events carry the page address only, never what the visitor typed. Set `NEXT_PUBLIC_GTM_ID` or `NEXT_PUBLIC_GA_ID`; if both are set, do not add the same GA4 property inside Tag Manager.
