# Automatic e-mail export with Google Apps Script

Shome can e-mail each exported dataset automatically (mode B) through a Google Apps Script
web app deployed with your own Google account. Without it, Shome falls back to mode A,
which downloads the file and opens a pre-filled Gmail message.

## Setup

1. Go to https://script.google.com and create a **New project**.
2. Replace the contents of `Code.gs` with the file in this folder and set `RECIPIENT` to the
   address that should receive the datasets.
3. Click **Deploy → New deployment**, choose the type **Web app**, set
   *Execute as* to **Me** and *Who has access* to **Anyone**, and click **Deploy**.
4. Authorise the script when Google asks (it needs permission to send e-mail as you).
5. Copy the web app URL (it ends in `/exec`).
6. In `index.html`, set the two constants of the e-mail section

   ```js
   const RECIPIENT = 'your.address@example.com';
   const GAS_URL   = 'https://script.google.com/macros/s/XXXXXXXX/exec';
   ```

7. Open Shome, record a scenario and press **Enviar dataset por e-mail**. The badge under
   the buttons shows whether the delivery succeeded.

## Notes

- Anyone who has the web app URL can send datasets to the configured address, so do not
  publish a URL connected to a personal mailbox in a public deployment. Leave `GAS_URL`
  empty in public copies to use mode A instead.
- Gmail accounts have a daily e-mail quota for Apps Script. See Google's documentation on
  Apps Script quotas.
