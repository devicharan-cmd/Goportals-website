# Contact form → Google Sheet setup

This integration sends the GoPortals contact and service-audit forms to a private Google Sheet through a Google Apps Script web app. The static site posts the form to the Apps Script `/exec` URL in a hidden iframe and verifies the response using a per-submit request ID. The script validates the submitted fields, rejects unexpected service values, uses a honeypot and a short duplicate-submission limit, and only appends rows. It does not expose or read sheet contents. Turnstile is not used.

## 1. Connect the existing private spreadsheet

The workbook file is **Goportals Website Enquiry Form Data**. Its worksheet tab is **Goportals-enquiry-formdata**. The script uses the workbook ID from its URL and appends submissions to the tab named by `CONTACT_TAB_NAME` in `Code.gs`; it does not create a second submissions tab. Phone numbers are stored as text so international prefixes and leading zeroes remain intact.

Keep the workbook sharing access restricted to the GoPortals admins who need to review enquiries. Do not enable “Anyone with the link”. Set the `SPREADSHEET_ID` script property to the ID in this workbook’s URL (the value between `/d/` and `/edit`). The tab’s columns are ordered: Name, Brand / Store Name, Work email, Phone number, Service, About the brand, Submitted date, and Submitted time. Time uses 12-hour format with AM or PM in the spreadsheet’s timezone. Run `migrateExistingEnquiries` once in the Apps Script editor to split existing Submitted at values and align existing rows to the top; the submission handler also performs this migration if it finds the old header. Phone number is required; name, brand/store name, work email, service and brand details are optional. The optional service value must match one of the seven current website options: Onboarding; Listing, Setup & Approvals; Account Management; Ads & Scaling; Custom, On-Demand; Consultation; or Training.

## 2. Install the Apps Script

1. From the Sheet, open **Extensions → Apps Script**.
2. Replace the starter code in `Code.gs` with the contents of this folder’s [`Code.gs`](./Code.gs), then save.
3. In Apps Script, open **Project Settings → Script Properties → Add script property** and add:

   | Property | Value |
   | --- | --- |
   | `SPREADSHEET_ID` | The ID copied from the **Goportals Website Enquiry Form Data** URL |

## 3. Deploy the web app

1. Choose **Deploy → New deployment**.
2. Select **Web app**.
3. Set **Execute as** to **Me** so the script can append rows to the owner’s private Sheet.
4. Set **Who has access** to **Anyone** so a visitor who is not signed in to Google can submit the public contact form. This makes the endpoint publicly reachable; server-side validation, the honeypot, rate limiting, and keeping the Sheet private help reduce abuse. If the Google Workspace account does not offer anonymous access, the account administrator must allow it or this deployment cannot accept public submissions.
5. Deploy, complete Google’s authorization prompts, and copy the web app URL ending in `/exec`.

The public endpoint can accept submissions, but it cannot list or read Sheet rows. Do not share the Sheet itself publicly. Protect the Google account with two-step verification and only grant Sheet access to the people handling enquiries. The script's HTML response sends a per-request success or failure message from Google's nested iframe to the website; the site clears the form and shows its confirmation dialog only after a success message for the current request.

## 4. Connect the website

Copy `.env.example` to `.env` for local development and set:

```dotenv
PUBLIC_CONTACT_FORM_ENDPOINT=https://script.google.com/macros/s/DEPLOYMENT_ID/exec
```

Use the actual `/exec` URL. Configure the same public endpoint variable in the production build environment and rebuild/redeploy the static site.

Start the local site with `npm run dev`, open `/contact/`, and submit a real test enquiry. Confirm that one row appears under the headers in the `Goportals-enquiry-formdata` tab, then delete the test row if appropriate. The page confirms success only after the Apps Script reports that the row was written.

## 5. Updating the script later

After changing `Code.gs`, use **Deploy → Manage deployments → Edit → New version → Deploy**. The existing `/exec` URL normally remains the same when updating that deployment. Test a valid enquiry and a rejected/invalid submission after updates.

## 6. Limits to understand

- This uses Google Sheets as the enquiry store; the Apps Script web app is the small server-side bridge. No separate database is needed.
- Anonymous public endpoints can still be targeted. The honeypot, validation, and rate limit help reduce basic abuse, but Apps Script does not provide the same request controls or observability as a dedicated backend. Monitor Apps Script quotas and the Sheet for unexpected submissions.
- The form requires `PUBLIC_CONTACT_FORM_ENDPOINT` at build time. When it is missing or invalid, the submit button is disabled and the form says it is not connected. Production builds need that variable configured before deployment.
