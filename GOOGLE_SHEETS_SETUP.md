# Google Sheets Setup for Quiz Response Collection

This site can send quiz responses directly into a Google Sheet using a Google Apps Script web app.

## Steps

1. Create a new Google Sheet in your Google Drive.
2. Open the sheet and go to `Extensions > Apps Script`.
3. Delete any existing code and paste the contents of `google-sheets-apps-script.gs`.
4. Replace `YOUR_SPREADSHEET_ID_HERE` with your sheet ID.
   - The sheet ID appears in the URL between `/d/` and `/edit`.
5. Save the script.
6. Deploy the script as a web app:
   - Click `Deploy` > `New deployment`.
   - Select `Web app`.
   - Set `Execute as` to `Me`.
   - Set `Who has access` to `Anyone` or `Anyone with link`.
   - Deploy and copy the web app URL.
7. Open `site.js` and replace the placeholder URL in `googleSheetWebAppUrl`.
   - Example: `https://script.google.com/macros/s/ABC123/exec`
8. Run the quiz from a browser served over HTTP (for example, with Live Server) so the web app can receive the POST.

## What the script does

- Creates a `Responses` sheet if it does not exist.
- Adds headers automatically.
- Appends one row per student submission.
- Stores:
  - Timestamp
  - Name
  - Roll No
  - Email
  - Quiz Date
  - Selected answer, correct answer, status, and marks for each question
  - Total Score and Max Score

## Notes

- The sheet owner (you) will receive all submissions in one central Google Sheet.
- Students do not need to download their own responses for your collection workflow.
- If the submission fails, a message appears on the quiz page in the result panel.
