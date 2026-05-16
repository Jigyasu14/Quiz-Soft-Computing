// Google Apps Script for collecting quiz responses into a Google Sheet.
// 1. Create a new Google Sheet.
// 2. Open Extensions > Apps Script.
// 3. Replace this code, set SPREADSHEET_ID, save, and deploy as Web App (Anyone, even anonymous).

const SPREADSHEET_ID = "YOUR_SPREADSHEET_ID_HERE";

function doGet(e) {
  return ContentService
    .createTextOutput(JSON.stringify({ status: "ready" }))
    .setMimeType(ContentService.MimeType.JSON)
    .setHeader("Access-Control-Allow-Origin", "*");
}

function doPost(e) {
  try {
    const payload = JSON.parse(e.postData.contents);
    const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
    const sheetName = "Responses";
    let sheet = ss.getSheetByName(sheetName);
    if (!sheet) {
      sheet = ss.insertSheet(sheetName);
    }

    const responses = payload.responses || [];
    const headers = [
      "Timestamp",
      "Name",
      "Roll No",
      "Email",
      "Quiz Date"
    ];

    responses.forEach((response, index) => {
      const prefix = `Q${index + 1}`;
      headers.push(`${prefix} Selected`, `${prefix} Correct`, `${prefix} Status`, `${prefix} Marks`);
    });

    headers.push("Total Score", "Max Score");

    if (sheet.getLastRow() === 0) {
      sheet.appendRow(headers);
    } else {
      const currentHeaders = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0];
      if (currentHeaders.length < headers.length) {
        sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
      }
    }

    const row = [
      new Date(),
      payload.studentName || "",
      payload.rollNumber || "",
      payload.emailAddress || "",
      payload.quizDate || ""
    ];

    responses.forEach((response) => {
      row.push(response.selectedAnswer || "", response.correctAnswer || "", response.status || "", response.marks || "");
    });

    row.push(payload.totalScore || 0, payload.maxScore || 0);
    sheet.appendRow(row);

    return ContentService
      .createTextOutput(JSON.stringify({ status: "success" }))
      .setMimeType(ContentService.MimeType.JSON)
      .setHeader("Access-Control-Allow-Origin", "*");
  } catch (error) {
    return ContentService
      .createTextOutput(JSON.stringify({ status: "error", message: error.message }))
      .setMimeType(ContentService.MimeType.JSON)
      .setHeader("Access-Control-Allow-Origin", "*");
  }
}
