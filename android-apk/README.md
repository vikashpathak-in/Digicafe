# DigiCafe Android APK

This Android project builds a directly installable debug APK that opens the existing DigiCafe website: https://vikashpathak-in.github.io/Digicafe/

GitHub Actions builds `app-debug.apk` on pushes to the APK branch and pull requests. Download it from the workflow run's Artifacts section.

For a local build, install JDK 17 and Android SDK 35, then run `gradle assembleDebug` from this directory.

This is a WebView-based Android wrapper. It requires an internet connection for the live site. The debug APK is signed for testing and is not a Play Store release.

Test sign-in, uploads, downloads, forms, external links and Firebase-backed screens on a physical Android device. Google OAuth providers may block authentication inside embedded WebViews; if DigiCafe uses Google sign-in, that flow may need a browser-based authentication handoff before release.

The package ID is provisional: `in.vikashpathak.digicafe`. A production release needs a private signing key. Never commit the keystore or its passwords to this repository.
