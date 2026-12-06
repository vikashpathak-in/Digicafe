# DigiCafe GSTIN API setup

## What this adds
- Authenticated Firebase callable function in `asia-south1`.
- GSTIN API key stored as a Firebase Functions secret.
- Browser page calls the function; the provider key is never sent to the browser.
- The function returns a limited, display-safe GST registration profile.

## One-time setup
Run from the repository root with Firebase CLI installed and logged in:

```bash
firebase use digicafe-ee519
cd functions
npm install
cd ..
firebase functions:secrets:set GSTIN_API_KEY
```

When prompted, paste the API key into the terminal prompt. Do not commit it or put it in HTML, JavaScript, GitHub Actions logs, or chat.

Then deploy:

```bash
firebase deploy --only functions:lookupGstin
```

Cloud Functions deployment may require the Firebase project to be on the Blaze billing plan. Review the expected Google Cloud costs before upgrading.

## User requirements
- Users must be signed in to DigiCafe. The function rejects unauthenticated requests.
- A successful provider lookup consumes the provider's applicable credit.
- No profile is saved to Firestore automatically; the page only fills the GST registration fields. Review details before adding them to a client record.
- The callable function does not retrieve GST returns or file returns.

## Test
1. Sign in to DigiCafe.
2. Open `gst-engine.html`.
3. Enter a GSTIN and select **Fetch GSTIN details**.
4. Verify legal name, trade name, status and address against the GST Portal before using the details.
