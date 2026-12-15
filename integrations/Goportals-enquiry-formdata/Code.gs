// This is the worksheet tab name at the bottom of the existing workbook.
const CONTACT_TAB_NAME = 'Goportals-enquiry-formdata';
const RATE_LIMIT_SECONDS = 5;
const SERVICE_OPTIONS = new Set([
  'Onboarding',
  'Listing, Setup & Approvals',
  'Account Management',
  'Ads & Scaling',
  'Custom, On-Demand',
  'Consultation',
  'Training',
]);
const CONTACT_HEADERS = [
  'Name',
  'Brand / Store Name',
  'Work email',
  'Phone number',
  'Service',
  'About the brand',
  'Submitted at',
];

/** Handles public contact-form POSTs. This endpoint only appends; it never reads or returns sheet data. */
function doPost(event) {
  const parameters = event && event.parameter ? event.parameter : {};
  const requestId = safeRequestId_(parameters.requestId);

  try {
    // Quietly discard honeypot submissions so automated senders do not learn the field name.
    if (String(parameters.companyWebsite || '').trim()) return resultPage_(requestId, true);

    const submission = validateSubmission_(parameters);
    if (!submission) return resultPage_(requestId, false);
    const properties = PropertiesService.getScriptProperties();
    const spreadsheetId = properties.getProperty('SPREADSHEET_ID');
    if (!spreadsheetId) return resultPage_(requestId, false);

    const lock = LockService.getScriptLock();
    lock.waitLock(10000);
    try {
      const cache = CacheService.getScriptCache();
      const rateIdentity = submission.email || submission.phone.replace(/\D/g, '');
      const rateKey = `contact_${sha256_(rateIdentity.toLowerCase())}`;
      if (cache.get(rateKey)) return resultPage_(requestId, false);

      const spreadsheet = SpreadsheetApp.openById(spreadsheetId);
      let sheet = spreadsheet.getSheetByName(CONTACT_TAB_NAME);
      if (!sheet) sheet = spreadsheet.insertSheet(CONTACT_TAB_NAME);
      if (sheet.getLastRow() === 0) {
        sheet.getRange(1, 1, 1, CONTACT_HEADERS.length).setValues([CONTACT_HEADERS]);
        sheet.setFrozenRows(1);
      } else {
        const currentHeaders = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0];
        if (currentHeaders.indexOf('Brand / Store Name') === -1) {
          // Preserve existing submissions while adding the new brand column after Name.
          sheet.insertColumnAfter(1);
          sheet.getRange(1, 1, 1, CONTACT_HEADERS.length).setValues([CONTACT_HEADERS]);
          sheet.setFrozenRows(1);
        }
      }
      sheet.appendRow([
        safeCell_(submission.name),
        safeCell_(submission.brandName),
        safeCell_(submission.email),
        safeCell_(submission.phone),
        safeCell_(submission.service),
        safeCell_(submission.message),
        new Date(),
      ]);
      cache.put(rateKey, '1', RATE_LIMIT_SECONDS);
    } finally {
      lock.releaseLock();
    }

    return resultPage_(requestId, true);
  } catch (error) {
    // Do not log submitted contact details or return implementation errors to public callers.
    console.error('Contact submission failed.');
    return resultPage_(requestId, false);
  }
}

function validateSubmission_(parameters) {
  const name = cleanText_(parameters.name, 120);
  const brandName = cleanText_(parameters.brandName, 180);
  const email = cleanText_(parameters.email, 254).toLowerCase();
  const phone = cleanText_(parameters.phone, 50);
  const service = cleanText_(parameters.service, 90);
  const message = cleanText_(parameters.message, 3000);
  const startedAt = Number(parameters.startedAt);
  const elapsed = Date.now() - startedAt;

  if (!/^[+0-9 ()-]{8,}$/.test(phone) || (phone.match(/[0-9]/g) || []).length < 8) return null;
  if (service && !SERVICE_OPTIONS.has(service)) return null;
  if (!Number.isFinite(startedAt) || elapsed < 1500 || elapsed > 60 * 60 * 1000) return null;

  return { name: name, brandName: brandName, email: email, phone: phone, service: service, message: message };
}

function cleanText_(value, maxLength) {
  return String(value || '').replace(/[\u0000-\u001f\u007f]/g, ' ').trim().slice(0, maxLength);
}

function safeCell_(value) {
  // Keep user-entered values as text so spreadsheet formula prefixes cannot execute.
  return /^[=+\-@]/.test(value) ? `'${value}` : value;
}

function sha256_(value) {
  return Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, value, Utilities.Charset.UTF_8)
    .map(function (byte) { return (`0${(byte & 0xff).toString(16)}`).slice(-2); })
    .join('');
}

function safeRequestId_(value) {
  const requestId = String(value || '');
  return /^[a-zA-Z0-9-]{12,80}$/.test(requestId) ? requestId : '';
}

function resultPage_(requestId, ok) {
  const message = JSON.stringify({ type: 'goportals-contact-result', requestId: requestId, ok: ok });
  const html = '<!doctype html><html><head><meta charset="utf-8"></head><body><script>parent.postMessage('
    + message
    + ', "*");</script></body></html>';
  return HtmlService.createHtmlOutput(html).setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}
