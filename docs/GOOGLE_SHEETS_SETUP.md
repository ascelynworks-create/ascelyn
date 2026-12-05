# Google Sheets Integration Setup Guide (Google Apps Script)

The ASCELYN Contact Us form submits inquiries directly to a Google Sheet via a deployed **Google Apps Script Web App**. Follow these steps to create the spreadsheet, deploy the script, and connect your live endpoint.

---

## Step 1: Create the Google Sheet

1. Open [Google Sheets](https://sheets.google.com) and create a **Blank spreadsheet**.
2. Rename the spreadsheet to **`ASCELYN Contact Inquiries`**.
3. Rename the bottom tab (`Sheet1`) to **`Submissions`**.
4. Add the exact column headers in **Row 1 (`A1:H1`)**:

| A | B | C | D | E | F | G | H |
|---|---|---|---|---|---|---|---|
| `Timestamp` | `Full Name` | `Email` | `Phone` | `Company` | `Service Required` | `Budget` | `Message` |

*(Note: `Code.gs` will also auto-create the `Submissions` tab and headers if they do not exist.)*

---

## Step 2: Add the Google Apps Script Code

1. Inside your Google Sheet, click **Extensions → Apps Script** in the top menu.
2. Delete any default `myFunction()` code in `Code.gs`.
3. Copy the entire contents of `/google-apps-script/Code.gs` from this repository and paste it into the Apps Script editor.
4. Click **Save** (Ctrl/Cmd + S) and name the project **`ASCELYN Form Endpoint`**.

---

## Step 3: Deploy as a Web App (Manual Authorization Required)

1. In the top-right corner of the Apps Script editor, click **Deploy → New deployment**.
2. Click the gear icon next to **Select type** and choose **Web app**.
3. Configure the deployment settings:
   - **Description:** `ASCELYN Contact Form v1`
   - **Execute as:** `Me` *(your Google account)*
   - **Who has access:** `Anyone` *(required so website visitors can submit the form without logging into Google)*
4. Click **Deploy**.
5. **Authorize Access** when prompted:
   - Click **Authorize access** and choose your Google account.
   - If Google displays *"Google hasn't verified this app"*, click **Advanced → Go to ASCELYN Form Endpoint (unsafe) → Allow** (this appears because it is your own private script).
6. Copy the generated **Web app URL** (it looks like `https://script.google.com/macros/s/AKfycb.../exec`).

---

## Step 4: Connect the Endpoint to the ASCELYN Website

Choose **one** of the following methods:

### Option A: Environment Variable (Recommended for Hosting)
Set `VITE_GOOGLE_APPS_SCRIPT_URL` in your `.env` file or hosting provider's environment settings:
```env
VITE_GOOGLE_APPS_SCRIPT_URL="https://script.google.com/macros/s/YOUR_DEPLOYMENT_ID/exec"
```

### Option B: Direct Config File
Open `src/config/agencyConfig.ts` and replace `APPS_SCRIPT_PLACEHOLDER` (`'YOUR_DEPLOYED_GOOGLE_APPS_SCRIPT_WEB_APP_URL'`) with your deployed `/exec` URL.

---

## Step 5: Verify the Integration

1. Visit your deployed Web App `/exec` URL directly in a browser tab. You should see a JSON health response:
   ```json
   {"status":"ok","service":"ASCELYN Contact Form Google Sheets Endpoint","timestamp":"..."}
   ```
2. Open the **Contact** page on the ASCELYN website, fill out all required fields, and click **Submit Project Inquiry**.
3. Confirm the confirmation banner appears on the website and a new row is appended to the **`Submissions`** tab in your Google Sheet.

---

## Important Security Notes
- Never commit private credentials or OAuth secrets into frontend files.
- The Web App `/exec` URL only exposes `doPost()` with server-side validation and `LockService` concurrency protection; it cannot read or expose existing sheet rows to visitors.
