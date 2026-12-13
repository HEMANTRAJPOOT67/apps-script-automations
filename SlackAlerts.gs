/**
 * Sends a notification to a Slack channel using an Incoming Webhook.
 */
function sendSlackAlert(message) {
  const webhookUrl = 'YOUR_SLACK_WEBHOOK_URL_HERE'; // Replace with actual webhook
  
  const payload = {
    "text": message || "🚨 Default Alert: An automated process has completed."
  };

  const options = {
    "method": "post",
    "contentType": "application/json",
    "payload": JSON.stringify(payload)
  };

  try {
    UrlFetchApp.fetch(webhookUrl, options);
    console.log('Slack alert sent.');
  } catch (e) {
    console.error('Error sending Slack alert: ' + e);
  }
}

/**
 * Example: Check for SLA breach and alert.
 */
function checkSLABreach() {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('Dashboard');
  const breachCount = sheet.getRange('B2').getValue(); // Assume B2 tracks breaches

  if (breachCount > 0) {
    sendSlackAlert("⚠️ *SLA Breach Alert:* There are " + breachCount + " active breaches in the Hub!");
  }
}
