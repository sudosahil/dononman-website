/**
 * Dononman website enquiries -> Google Sheet.
 * Lives in the sheet itself (Extensions > Apps Script). Run setup() once, then deploy as a web app. See SETUP.md.
 */
var TAB = 'Enquiries';
var ZONE = 'Asia/Kolkata';
var HEADERS = ['Enquiry ID', 'Submission Date and Time', 'Full Name', 'Mobile Number', 'Email Address', 'City', 'Area or PIN Code',
  'Garment Requirement', 'Occasion', 'Occasion Date', 'Preferred Visit Date', 'Approximate Budget', 'Additional Requirements',
  'Landing Page', 'Lead Source', 'UTM Source', 'UTM Medium', 'UTM Campaign', 'Lead Status', 'Follow-up Remarks'];
var STATUSES = ['New', 'Contacted', 'Appointment Confirmed', 'Order Placed', 'Closed'];
var CITIES = ['Mumbai', 'Navi Mumbai', 'Thane', 'Pune', 'Another city'];
var OCCASIONS = ['Business', 'Wedding', 'Evening or Black Tie', 'Smart Casual', 'Other'];
var MAX_BODY = 12000;

function setup() {
  var book = SpreadsheetApp.getActiveSpreadsheet();
  book.setSpreadsheetTimeZone(ZONE);
  var sheet = book.getSheetByName(TAB) || book.insertSheet(TAB);
  if (sheet.getLastRow() > 0 && sheet.getRange(1, 1).getValue() !== HEADERS[0]) throw new Error('The tab "' + TAB + '" already holds something else. Rename it and run setup again.');
  sheet.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]).setFontWeight('bold');
  sheet.setFrozenRows(1);
  sheet.getRange('B2:B').setNumberFormat('dd mmm yyyy, hh:mm');
  sheet.getRange('S2:S').setDataValidation(SpreadsheetApp.newDataValidation().requireValueInList(STATUSES, true).build());
  PropertiesService.getScriptProperties().setProperties({ BOOK: book.getId(), TAB_ID: String(sheet.getSheetId()) });
}

function doPost(e) {
  try {
    return reply_(store_(e && e.postData ? e.postData.contents : ''));
  } catch (err) {
    console.error(err);
    return reply_({ ok: false });
  }
}

function store_(body) {
  if (!body || body.length > MAX_BODY) return { ok: false };
  var row = check_(JSON.parse(body));
  if (!row) return { ok: false };
  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    var sheet = sheet_();
    var last = sheet.getLastRow();
    // the same enquiry sent twice (a double press, a retry after a slow reply) is stored once
    if (last > 1 && sheet.getRange(2, 1, last - 1, 1).createTextFinder(row[0]).matchEntireCell(true).findNext()) return { ok: true };
    sheet.getRange(last + 1, 1, 1, row.length).setValues([row]);
    SpreadsheetApp.flush(); // the website thanks the visitor only after this
    return { ok: true };
  } finally {
    lock.releaseLock();
  }
}

/** The row to write, or null when the enquiry is not valid. */
function check_(d) {
  if (!d || typeof d !== 'object' || d.website) return null; // "website" is the hidden field only programs fill in
  var v = function (key, max) { return typeof d[key] === 'string' ? d[key].replace(/[\u0000-\u001f\u007f]+/g, ' ').trim().slice(0, max) : ''; };
  var id = v('id', 20), name = v('name', 100), mobile = v('mobile', 25), email = v('email', 200), city = v('city', 40);
  var area = v('area', 120), need = v('need', 500), occasion = v('occasion', 40), occasionDate = v('occasionDate', 10), visitDate = v('visitDate', 10);
  var digits = mobile.replace(/\D/g, '').length;
  var date = /^\d{4}-\d{2}-\d{2}$/;
  if (!/^DN-\d{6}-[A-Z2-9]{6}$/.test(id) || !name || !area || !need) return null;
  if (digits < 8 || digits > 15 || CITIES.indexOf(city) < 0) return null;
  if (email && !/^[^\s@]+@[^\s@]+$/.test(email)) return null;
  if (occasion && OCCASIONS.indexOf(occasion) < 0) return null;
  if ((occasionDate && !date.test(occasionDate)) || (visitDate && !date.test(visitDate))) return null;
  return [id, new Date()].concat([name, mobile, email, city, area, need, occasion, occasionDate, visitDate, v('budget', 100), v('notes', 1000),
    v('landing', 200), v('source', 100), v('utmSource', 100), v('utmMedium', 100), v('utmCampaign', 200)].map(text_), ['New', '']);
}

/** The leading apostrophe makes Sheets keep the words as text, so "=..." or "+91..." never runs as a formula. */
function text_(s) { return s ? "'" + s : ''; }

function sheet_() {
  var p = PropertiesService.getScriptProperties();
  var id = p.getProperty('TAB_ID');
  var found = SpreadsheetApp.openById(p.getProperty('BOOK')).getSheets().filter(function (s) { return String(s.getSheetId()) === id; })[0];
  if (!found) throw new Error('The enquiries tab is missing. Run setup().');
  return found;
}

function reply_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
