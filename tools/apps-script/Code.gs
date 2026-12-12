/**
 * Example Google Apps Script web app for Shome's automatic e-mail export (mode B).
 *
 * Shome sends a POST request with a JSON body containing
 *   { to, fname, stamp, b64, message }
 * where b64 is the XLSX file encoded in Base64. This script decodes the file and
 * e-mails it as an attachment, then answers { ok: true } or { ok: false, error }.
 *
 * For safety, the recipient is fixed here and the "to" field sent by the browser is
 * ignored, so the published web app cannot be used to e-mail arbitrary addresses.
 */
const RECIPIENT = 'your.address@example.com';   // change to the address that receives datasets
const MAX_BYTES = 10 * 1024 * 1024;              // reject attachments larger than 10 MB

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    const bytes = Utilities.base64Decode(data.b64);
    if (bytes.length > MAX_BYTES) throw new Error('Attachment too large');

    const fname = String(data.fname || 'smarthome_dataset.xlsx').replace(/[^\w.\-]/g, '_');
    const blob = Utilities.newBlob(
      bytes,
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      fname
    );

    MailApp.sendEmail({
      to: RECIPIENT,
      subject: 'Shome dataset ' + (data.stamp || ''),
      body: String(data.message || 'Dataset exported from Shome.'),
      attachments: [blob]
    });
    return json_({ ok: true });
  } catch (err) {
    return json_({ ok: false, error: String(err) });
  }
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
