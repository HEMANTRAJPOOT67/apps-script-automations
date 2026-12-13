/**
 * Automatically refreshes data from a BigQuery or external source
 * and formats the report in Google Sheets.
 */
function refreshReport() {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('Report');
  if (!sheet) return;

  // Clear existing data (keeping headers)
  const lastRow = sheet.getLastRow();
  if (lastRow > 1) {
    sheet.getRange(2, 1, lastRow - 1, sheet.getLastColumn()).clearContent();
  }

  // Sample: Log the refresh timestamp
  sheet.getRange('A2').setValue('Last Refreshed: ' + new Date().toLocaleString());
  
  // Logic for data fetching goes here
  console.log('Report refreshed successfully.');
}

/**
 * Trigger to run refresh daily.
 */
function createDailyTrigger() {
  ScriptApp.newTrigger('refreshReport')
    .timeBased()
    .everyDays(1)
    .atHour(8)
    .create();
}
