/**
 * Google Apps Script — Guestbook Backend
 */

var SHEET_ID = "121a3-wTZR_15ku5gsyy73wGBinEWzyyiChiBLo6GstU";
var SHEET_NAME = "Sheet1";

function doGet(e) {
  var sheet = SpreadsheetApp.openById(SHEET_ID).getSheetByName(SHEET_NAME);
  var rows = sheet.getDataRange().getValues();
  var approved = [];

  for (var i = 1; i < rows.length; i++) {
    if (String(rows[i][3]).toLowerCase() === "yes" || rows[i][3] === true) {
      approved.push({
        timestamp: String(rows[i][0] || ""),
        name: String(rows[i][1] || "Anonymous"),
        message: String(rows[i][2] || ""),
      });
    }
  }

  return ContentService
    .createTextOutput(JSON.stringify({ approved: approved }))
    .setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  var sheet = SpreadsheetApp.openById(SHEET_ID).getSheetByName(SHEET_NAME);
  var data = JSON.parse(e.postData.getDataAsString());

  sheet.appendRow([
    new Date().toISOString(),
    data.name || "Anonymous",
    data.message || "",
    "No",
  ]);

  return ContentService
    .createTextOutput(JSON.stringify({ status: "ok" }))
    .setMimeType(ContentService.MimeType.JSON);
}
