# Website enquiries in a Google Sheet

Status: **on since 31 December 2026**, for now in the Google account of Sahil Undale, who shares the sheet with Dononman. A test enquiry through the real form was stored, a repeat was not stored twice, and an invalid one was refused. The web app address is in `.env.local`, which is not in git: a build on another computer needs it, or the form falls back to WhatsApp.

To move it to info@dononman.com before launch, follow the steps below in that account and replace the address. Copy the rows already collected, then archive the old deployment.

The website is a set of static files with no server of its own, so the sheet receives enquiries through a small Google Apps Script web app that runs in Dononman's own Google account. No password or key is placed in the website.

## Switch it on (about 10 minutes, in Dononman's Google account)
1. Sign in as info@dononman.com and create a sheet, for example "Dononman Website Enquiries".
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
- The site loads the client's Tag Manager container (GTM-TZWQVD4N). The container loads GA4 (G-F69Z9CX95C), so the site does not load GA4 again. The site loads the Meta Pixel (690011403510384) itself. **Do not add the Pixel, or a second GA4 tag, in Tag Manager: visits would count twice.**
- Tracking runs only on dononman.com. To check it on staging, open a page with `?tracking=on` at the end of the address; it then stays on for that tab and is counted in the real reports.
- `generate_lead` (Meta: `Lead`): an enquiry stored in the sheet. Mark it as a key event in GA4. It cannot happen while the sheet is off.
- `whatsapp_click`: a click on a WhatsApp link. `whatsapp_form_open`: the form opened WhatsApp (only while the sheet is off). `enquiry_error`: the enquiry could not be stored.
- GA4 counts page views, scrolls, outbound clicks and `form_start` by itself. The site does not send them again.
- Our events carry the page address only, never what the visitor typed.
