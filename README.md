# Jambh Bhakti — Shabdvani

Hindi-first, offline reading companion for Guru Jambheshwar Bhagwan, the 120 Sabad catalogue, the 29 rules, devotional collections, Vishnu Jap, a sample Panchang, melas and sacred places.

## Run locally

```sh
corepack pnpm@10.34.10 install
corepack pnpm@10.34.10 start
```

Open the project in Expo Go, or build a native development app with `pnpm exec expo run:android` / `pnpm exec expo run:ios`.

The project uses Expo SDK 58, Expo Router and TypeScript. User preferences, saved items, reminders and Jap progress stay on the device. Bundled content does not require a network connection.

## Android builds

The GitHub Actions tab has three manual workflows:

- **Build Android APK** — phone APK, debug or signed release.
- **Build Emulator APK** — arm64 and/or x86_64 APK.
- **Build Android App Bundle** — signed AAB.

Release workflows use the app-specific upload keystore. Local secrets live in the ignored `.env`; the keystore file lives in the ignored `credentials/` directory. GitHub Actions reads the matching repository secrets `ANDROID_KEYSTORE_BASE64`, `ANDROID_KEYSTORE_PASSWORD`, `ANDROID_KEY_ALIAS` and `ANDROID_KEY_PASSWORD`. Do not commit `.env` or the keystore.

## App identity

The display name is **Jambh Bhakti Shabdvani**. The current Android package and iOS bundle identifiers are provisional: `com.example.jambhbhaktishabdvani`. Choose the final production namespace before store release. It is separate from the Jambh Bhakti music app.

## Content notes

The Panchang is a labeled Bikaner snapshot for 27 December 2026, not live data. Other dates show missing Panchang values. Event dates are examples and should be confirmed with organizers. Sabad, Aarti, Katha and Bhajan readers do not invent verse text or commentary; they show a missing-content notice until verified material is provided. Dham images are symbolic illustrations.

See [screen coverage](docs/SCREEN-COVERAGE.md) and [content boundaries](docs/CONTENT-GAPS.md).
