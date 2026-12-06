# Activate enquiry delivery

The website has a real Formspree AJAX integration. No form endpoint was supplied, so it currently displays an activation notice and does not send data or claim success. Phone and email links work independently.

1. Create a company-controlled account at https://formspree.io/register and verify the recipient **raseldesert@gmail.com**.
2. Create a form named `DECC Website Enquiries`. Set its notification recipient to that verified address. Copy the public form ID from `https://formspree.io/f/YOUR_FORM_ID`.
3. Copy `.env.example` to `.env` and set `PUBLIC_FORMSPREE_ID=YOUR_FORM_ID`. On the host, set the same environment variable before the production build. The ID is intentionally public; do not enter an API key or email password.
4. In Formspree’s notification workflow, configure the subject using the submitted `_subject` field: `New DECC Website Enquiry — [service]`. The `email` field supplies the visitor Reply-To; `_replyto` is also sent. Keep Formspree’s verified sender; never use the visitor as From.
5. Enable the provider’s spam filtering and production-domain restriction. The form includes `_gotcha` and rejects filled honeypots locally. Confirm server-side honeypot support for your selected plan. Formspree also applies its own service limits. Client checks and the 30-second UI cooldown are convenience protections, not a server security boundary.
6. Configure server-side validation in the provider’s available form/workflow rules: require name, email, service, message and privacy; validate email; allow only the seven listed service values; enforce name 100, company 150, email 254, phone 40, location 150 and message 10–5000 characters. If your chosen plan does not support these rules, use an appropriate paid workflow or a validated server gateway before launch. Do not assume browser limits protect the endpoint.
7. Confirm the account’s CAPTCHA settings work with AJAX. This implementation does not load a CAPTCHA script. Do not turn on a challenge requiring a token until you add that challenge to the frontend. Choose and verify the provider’s compatible spam controls before public launch.
8. Run `npm run build`, deploy `dist/` over HTTPS, and send one clearly labelled test enquiry from the deployed site. Include every optional field and a real reply address you control.
9. Verify the Formspree submission record **and** receipt at raseldesert@gmail.com (including spam folders). Confirm every field, subject and Reply-To, then reply to verify routing. Record the successful test date in your release notes.

## Behaviour and failure checks

- Missing fields, invalid email, short message and missing privacy acknowledgement are blocked by validation.
- Missing endpoint: an explicit activation error; no network transmission.
- Pending request: button disabled, form marked busy; duplicate clicks blocked.
- HTTP rejection / 429 / network error / timeout: error feedback, fields retained, no success claim.
- Successful HTTP acceptance: exact requested thank-you message and form reset. Provider acceptance is not a guarantee of inbox placement.
- A timeout can occur after provider acceptance. Check the inbox/dashboard before resubmitting.

The implementation was tested locally for required-field validation, service preselection and missing-endpoint feedback. **Real inbox delivery has not been tested.** Provider acceptance/error states require activation and a controlled end-to-end test. Never load-test a third-party submission endpoint.

Documentation: [AJAX](https://help.formspree.io/articles/building-your-form/submit-forms-with-javascript-ajax/), [system limits](https://help.formspree.io/articles/form-and-project-settings/system-limits/), [Netlify integration and Reply-To](https://formspree.io/guides/netlify/).
