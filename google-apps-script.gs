/**
 * Optional 2-minute free cloud backend for GitHub Pages.
 *
 * Setup:
 * 1. Go to https://script.google.com and create a New Project.
 * 2. Paste this entire file into Code.gs and save.
 * 3. Click Deploy -> New deployment -> Web app:
 *      - Execute as: Me
 *      - Who has access: Anyone
 * 4. Copy the Web App URL and paste it into config.js -> CLOUD_ENDPOINT.
 * 5. Every response she submits on GitHub Pages will be appended to a Google Sheet
 *    (zero responses missed) and shown in responses.html after entering PIN 9080.
 */

const ADMIN_PIN = "9080";
const SHEET_NAME = "Responses";

function getOrCreateSheet() {
  const ss =
    SpreadsheetApp.getActiveSpreadsheet() ||
    (() => {
      const files = DriveApp.getFilesByName("Dpka_Confession_Responses");
      if (files.hasNext()) return SpreadsheetApp.open(files.next());
      return SpreadsheetApp.create("Dpka_Confession_Responses");
    })();

  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
    sheet.appendRow(["ID", "Timestamp", "SessionID", "Stage", "Question", "Answer"]);
  }
  return sheet;
}

function doPost(e) {
  try {
    const payload = JSON.parse(e.postData.contents);
    const items = Array.isArray(payload) ? payload : [payload];
    const sheet = getOrCreateSheet();

    const lock = LockService.getScriptLock();
    lock.waitLock(10000);
    try {
      const existingIds = new Set(
        sheet.getLastRow() > 1
          ? sheet.getRange(2, 1, sheet.getLastRow() - 1, 1).getValues().flat()
          : []
      );
      items.forEach((item) => {
        if (item && item.id && !existingIds.has(item.id)) {
          sheet.appendRow([
            item.id,
            item.timestamp || new Date().toISOString(),
            item.sessionId || "",
            item.stage || "",
            item.question || "",
            item.answer || ""
          ]);
          existingIds.add(item.id);
        }
      });
    } finally {
      lock.releaseLock();
    }

    return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(
      ContentService.MimeType.JSON
    );
  } catch (err) {
    return ContentService.createTextOutput(
      JSON.stringify({ ok: false, error: String(err) })
    ).setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet(e) {
  const pin = (e && e.parameter && e.parameter.pin) || "";
  if (pin !== ADMIN_PIN) {
    return ContentService.createTextOutput(
      JSON.stringify({ ok: false, error: "Invalid PIN" })
    ).setMimeType(ContentService.MimeType.JSON);
  }

  const sheet = getOrCreateSheet();
  const lastRow = sheet.getLastRow();
  const records = [];

  if (lastRow > 1) {
    const rows = sheet.getRange(2, 1, lastRow - 1, 6).getValues();
    rows.forEach((row) => {
      records.push({
        id: row[0],
        timestamp: row[1],
        sessionId: row[2],
        stage: row[3],
        question: row[4],
        answer: row[5]
      });
    });
  }

  return ContentService.createTextOutput(
    JSON.stringify({ ok: true, records })
  ).setMimeType(ContentService.MimeType.JSON);
}
