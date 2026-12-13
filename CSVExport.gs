/**
 * Exports a specific range of Google Sheets data as a CSV file to Google Drive.
 */
function exportSheetToCSV() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName('ExportData');
  if (!sheet) return;

  const data = sheet.getDataRange().getValues();
  let csv = "";

  for (let i = 0; i < data.length; i++) {
    for (let j = 0; j < data[i].length; j++) {
      let cell = data[i][j].toString();
      if (cell.indexOf(",") != -1) {
        cell = "\"" + cell + "\"";
      }
      csv += cell + (j < data[i].length - 1 ? "," : "");
    }
    csv += "\r\n";
  }

  const fileName = "Export_" + Utilities.formatDate(new Date(), "GMT+5:30", "yyyy-MM-dd") + ".csv";
  DriveApp.createFile(fileName, csv, MimeType.CSV);
  
  console.log('CSV Exported: ' + fileName);
}
