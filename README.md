# Jambh Bhakti — Shabdvani

Hindi-first, offline reading companion for Guru Jambheshwar Bhagwan, the 120 Sabad catalogue, the 29 rules, devotional collections, Vishnu Jap, Panchang, melas and sacred places.

## Run locally

```sh
corepack pnpm@10.34.10 install
corepack pnpm@10.34.10 start
```

`pnpm start` starts Metro for the **development client**. Get the Android development APK from the GitHub Actions **Build Android APK** workflow with `build_type: debug`, install it, then choose/scan the Metro project in the dev-client launcher. A physical phone and computer must be on a network that can reach one another. If the launcher cannot reach Metro, it should remain on the launcher; it does not have an offline JavaScript bundle.

To use Expo Go instead, run `pnpm start:go`. Expo Go is a separate path and does not install or rebuild the custom debug app. For an emulator, Expo CLI's Android open action uses the emulator's host route; do not hardcode that address for a physical phone.

The native startup renders routes while saved preferences load. AsyncStorage cannot block the splash. Hindi fonts have a bounded wait and fall back to system fonts if loading fails. Native APKs are built only through GitHub Actions; do not run Gradle or `expo run:android` locally for this project. The workflows regenerate the native project from Expo config before building.

The project uses Expo SDK 58, Expo Router and TypeScript. User preferences, saved items, reminders and Jap progress stay on the device. Bundled content does not require a network connection.

## Android builds

Push the changes you want to build, then open the repository's **Actions** tab and run one of these manual workflows:

- **Build Android APK** — phone APK, debug development client or signed release.
- **Build Emulator APK** — arm64 and/or x86_64 emulator APK.
- **Build Android App Bundle** — signed AAB.

Select **debug** in either APK workflow for a development-client build. Install that artifact, run `pnpm start` on the development machine, and connect the app to that Metro server. Select **release** when you need an APK that opens without a development server. The AAB workflow also builds remotely. Do not build APK/AAB files on the local workstation; the Android toolchain is intentionally delegated to these GitHub Actions workflows.

Android release builds explicitly leave R8 minification and resource shrinking disabled through `expo-build-properties`. This matches the existing sibling app configuration and prevents release-only startup failures in native modules; debug builds are unaffected. If release crashes return, capture Android `adb logcat` from the failing launch before changing AdMob or adding keep rules.

If **Build Android APK** cannot upload its APK to Actions artifact storage, it automatically attaches that APK to a uniquely tagged GitHub prerelease for the same build type, architecture and commit. Open the workflow run's job summary for the release link.

Release workflows use the app-specific upload keystore. Local secrets live in the ignored `.env`; the keystore file lives in the ignored `credentials/` directory. GitHub Actions reads the matching repository secrets `ANDROID_KEYSTORE_BASE64`, `ANDROID_KEYSTORE_PASSWORD`, `ANDROID_KEY_ALIAS` and `ANDROID_KEY_PASSWORD`. Do not commit `.env` or the keystore.

## App identity

The display name is **Jambh Bhakti Shabdvani**. The current Android package and iOS bundle identifiers are provisional: `com.example.jambhbhaktishabdvani`. Choose the final production namespace before store release. It is separate from the Jambh Bhakti music app.

## Content notes

The available Panchang snapshot is for Bikaner on 27 December 2026; other dates show missing Panchang values. The UI shows dates plainly without sample/demo badges and does not present the snapshot as today's live data. Confirm event dates with organizers. Sabad, Aarti, Katha and Bhajan readers do not invent verse text or commentary; they show a missing-content notice until verified material is provided. Dham images are symbolic illustrations.

See [screen coverage](docs/SCREEN-COVERAGE.md) and [content boundaries](docs/CONTENT-GAPS.md).

## UI implementation rules

Read [AGENTS.md](AGENTS.md) before changing UI or Expo configuration. It records the non-regression rules for mobile layout, tab selection, persisted theme, PanelUI sheets/dialogs/toasts, and BNA's mode toggle. The local reference folders `ui/_1` through `ui/_14` provide screen scope, source assets and visual direction; implement them as responsive React Native screens rather than embedding their HTML or screenshots. Assets used by the app live in `assets/images/`. Track screen work in [todo.md](todo.md) and route coverage in [SCREEN-COVERAGE.md](docs/SCREEN-COVERAGE.md). Do not add `+html.tsx` to repair a native screen.

The number picker is a PanelUI bottom sheet; reset confirmation uses a PanelUI dialog; transient reminder feedback uses PanelUI toast. The app root owns the single `PanelUIProvider` and Uniwind setup. Keep those pieces together when changing overlays or theme behavior.

Motion follows the same shared contract: a single Reanimated capsule travels between the five tab items, shared segmented controls use that moving selection treatment, and filter chips have brief selected and press feedback. Horizontal screen swipes change one adjacent tab only after clear horizontal intent; vertical scrolling takes priority, left from Shabdvani returns Home, and edge tabs do not wrap. Panchang and focused Sabad screens use the root stack transition, while Jap eases its bead ring and pulses the count on change. Every discrete state change shows a concise PanelUI toast, replacing the previous action toast; search stays quiet while typing and confirms submit/clear. All motion follows the system reduced-motion preference; do not add looping decoration or rely on platform ripple alone.

Android back returns through the route stack; an opened screen with no history falls back to Home. On Home, one back press shows an exit hint and a second press within two seconds exits. Feature artwork uses an absolute-fill `Image` inside a clipped `View`, never deprecated `ImageBackground`. `Screen` owns the top safe area and its compact header spacing; do not add another status-bar inset.

The Home tithi hero derives its moon glyph from the same displayed paksha/tithi and date. Do not add sample/demo badges or substitute a guessed live moon phase.

Unknown routes show a themed recovery card with Home and Search actions. Root Home navigation uses `/` or `/(tabs)`; do not send fallback actions to `/(tabs)/index`.

First launch shows `/onboarding` after persisted settings hydrate. It confirms a supported interface language and appearance choice, saves the existing theme preference, and persists completion. Users can reopen the preference screen from Settings. Do not offer a language that the app cannot actually render.

## Expo startup and screen checks

The root provider order is `GestureHandlerRootView` → `SafeAreaProvider` → `PanelUIProvider` → app data provider → theme bridge → Expo Router `Stack`. Keep it mounted once. Do not gate the navigator on AsyncStorage or an unbounded font request. A root error boundary hides splash and exposes retry. For native startup verification, run the GitHub Actions debug APK workflow, install its artifact, start Metro with `pnpm start`, and confirm the home route appears. Do not substitute a local Gradle build; a successful web export alone does not prove native launch works. Follow [the full implementation contract](AGENTS.md) and [the per-screen coverage map](docs/SCREEN-COVERAGE.md).
