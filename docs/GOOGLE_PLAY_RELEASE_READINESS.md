# DigiCafe Google Play release readiness

## Current web app
- Production URL: https://vikashpathak-in.github.io/Digicafe/
- GitHub Pages project path: /Digicafe/
- Web app manifest: /Digicafe/manifest.webmanifest
- Service worker: /Digicafe/sw.js
- Offline fallback: /Digicafe/offline.html
- Privacy notice: /Digicafe/privacy.html
- Terms: /Digicafe/terms.html
- Firebase project: digicafe-ee519 (configuration is in the existing website; do not put private service-account credentials in the client).

## Changes in this branch
- Register the service worker from the main page with an explicit /Digicafe/ scope.
- Increment the service-worker cache namespace so clients can install the updated worker and cache.

## Pre-build checks
- Confirm the published site serves the manifest, service worker, privacy notice, terms and offline page over HTTPS.
- On Android Chrome, run Lighthouse/PWA checks and verify installation, standalone launch, offline fallback, navigation, authentication, service requests, document upload/download and admin-only actions.
- Test on a clean browser profile and at least one real Android device.
- Confirm Firebase Authentication authorised domains include vikashpathak-in.github.io.
- Review Firebase Firestore and Storage rules and ensure no secrets or privileged credentials are exposed in website code.
- Verify every data-collection, document-upload, notification and account-deletion flow is accurately described in the privacy policy and Play Console Data safety form. The current privacy page is a starting point and needs a final product-specific review.

## Android wrapper and Play Console
- Proposed packaging: Trusted Web Activity (TWA) using Bubblewrap, provided the PWA passes quality checks.
- Proposed application ID: to be confirmed before the first Play Console app record; Android application IDs cannot be casually changed after release.
- Generate the Android signing key securely and back it up outside the repository. Never commit keystore files or passwords.
- Generate the Android App Bundle (.aab), test the signed build, then configure Digital Asset Links at /.well-known/assetlinks.json using the final signing certificate SHA-256 fingerprint.
- Complete Play Console app content, store listing, privacy policy, Data safety, app access instructions and content rating.
- For a new personal developer account subject to Google's current testing rule, recruit at least 12 testers and keep them opted in to the closed test continuously for 14 days before applying for production access.

## Not yet completed
- No Android project, signed AAB, Digital Asset Links file or Play Console app submission has been created by this readiness change.
- Do not publish until the live PWA, Firebase access controls, privacy disclosures and Play policy declarations have been reviewed and tested.
