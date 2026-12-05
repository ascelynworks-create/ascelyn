/**
 * ASCELYN Contact Form -> Google Sheets Backend (Google Apps Script)
 * Target Spreadsheet: ASCELYN Contact Inquiries (ascelynworks@gmail.com)
 * ---------------------------------------------------------------------------
 * Target Columns (Row 1 Headers):
 * Timestamp | Full Name | Email | Phone | Company | Service Required | Budget | Message
 */

const SHEET_NAME = 'Submissions';
const HEADERS = [
  'Timestamp',
  'Full Name',
  'Email',
  'Phone',
  'Company',
  'Service Required',
  'Budget',
  'Message',
];

function jsonResponse(payload) {
  return ContentService.createTextOutput(JSON.stringify(payload)).setMimeType(
    ContentService.MimeType.JSON
  );
}

/**
 * Neutralize potential spreadsheet formula injection while keeping readable text.
 */
function sanitizeCell(value) {
  var str = String(value || '').trim();
  if (/^[=@\t\r]/.test(str)) {
    return "'" + str;
  }
  // Allow leading + for international phone numbers without triggering formula evaluation
  if (/^[+\-]/.test(str)) {
    return "'" + str;
  }
  return str;
}

function getOrCreateSheet() {
  var spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = spreadsheet.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = spreadsheet.insertSheet(SHEET_NAME);
  }

  // Ensure Row 1 headers exist
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold');
    sheet.setFrozenRows(1);
  }

  return sheet;
}

/**
 * Health check endpoint (GET request in browser)
 */
function doGet() {
  return jsonResponse({
    status: 'ok',
    service: 'ASCELYN Contact Form Google Sheets Endpoint',
    account: 'ascelynworks@gmail.com',
    timestamp: new Date().toISOString(),
  });
}

/**
 * Form submission handler (POST request from ASCELYN Contact Page)
 */
function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);

    if (!e || !e.postData || !e.postData.contents) {
      return jsonResponse({
        status: 'error',
        message: 'Empty request payload received.',
      });
    }

    var data;
    try {
      data = JSON.parse(e.postData.contents);
    } catch (parseErr) {
      return jsonResponse({
        status: 'error',
        message: 'Invalid JSON request body.',
      });
    }

    var fullName = String(data.fullName || '').trim();
    var email = String(data.email || '').trim();
    var phone = String(data.phone || '').trim();
    var company = String(data.company || '').trim();
    var serviceRequired = String(data.serviceRequired || '').trim();
    var budget = String(data.budget || 'Not specified').trim() || 'Not specified';
    var message = String(data.message || '').trim();

    // Server-side validation
    if (fullName.length < 2) {
      return jsonResponse({
        status: 'error',
        message: 'Full Name must be at least 2 characters.',
      });
    }

    var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!emailPattern.test(email)) {
      return jsonResponse({
        status: 'error',
        message: 'A valid Email Address is required.',
      });
    }

    var phoneDigits = phone.replace(/\D/g, '');
    var coreNumber = phoneDigits;
    if (phoneDigits.startsWith('91') && phoneDigits.length === 12) {
      coreNumber = phoneDigits.slice(2);
    } else if (phoneDigits.startsWith('0') && phoneDigits.length === 11) {
      coreNumber = phoneDigits.slice(1);
    }
    if (coreNumber.length !== 10) {
      return jsonResponse({
        status: 'error',
        message: 'Phone Number must be a valid 10-digit mobile number (received ' + coreNumber.length + ' digits).',
      });
    }

    if (!company) {
      return jsonResponse({
        status: 'error',
        message: 'Company / Brand Name is required.',
      });
    }

    if (!serviceRequired) {
      return jsonResponse({
        status: 'error',
        message: 'Service Required must be selected.',
      });
    }

    if (message.length < 10) {
      return jsonResponse({
        status: 'error',
        message: 'Message must be at least 10 characters.',
      });
    }

    var sheet = getOrCreateSheet();
    var timestamp = Utilities.formatDate(
      new Date(),
      Session.getScriptTimeZone() || 'Asia/Kolkata',
      'dd/MM/yyyy HH:mm:ss (IST)'
    );

    sheet.appendRow([
      timestamp,
      sanitizeCell(fullName),
      sanitizeCell(email),
      sanitizeCell(phone),
      sanitizeCell(company),
      sanitizeCell(serviceRequired),
      sanitizeCell(budget),
      sanitizeCell(message),
    ]);

    // Send instant lead notification email to studio inbox
    try {
      MailApp.sendEmail({
        to: 'ascelynworks@gmail.com',
        subject: '🚀 New ASCELYN Lead: ' + fullName + ' (' + company + ')',
        body:
          'You have received a new project inquiry via the ASCELYN website form:\n\n' +
          '• Full Name: ' + fullName + '\n' +
          '• Email: ' + email + '\n' +
          '• Phone: ' + phone + '\n' +
          '• Company: ' + company + '\n' +
          '• Service Required: ' + serviceRequired + '\n' +
          '• Budget: ' + budget + '\n' +
          '• Submitted At: ' + timestamp + '\n\n' +
          'Project Brief / Message:\n' + message + '\n\n' +
          '---\nRecorded in your "ASCELYN Contact Inquiries" Google Sheet.'
      });
    } catch (mailError) {
      // Continue even if email quota is reached
      Logger.log('Notification email could not be sent: ' + mailError);
    }

    return jsonResponse({
      status: 'success',
      message: 'Your inquiry has been recorded successfully in Google Sheets.',
    });
  } catch (err) {
    return jsonResponse({
      status: 'error',
      message: 'Server error while saving submission: ' + err.message,
    });
  } finally {
    lock.releaseLock();
  }
}
