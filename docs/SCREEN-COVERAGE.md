# Screen coverage

This map connects the 14 current mobile references in `ui/_1` through `ui/_14` to real Expo Router screens. The references guide content hierarchy, available assets and interaction flow. They are not web pages to embed. Follow [AGENTS.md](../AGENTS.md) for mobile layout, theme, motion and content rules; follow [todo.md](../todo.md) for implementation and review progress.

## Current reference map

| Reference | Screen | Route and primary actions |
|---|---|---|
| _1 | First-run onboarding | `/onboarding` — choose Hindi, then appearance and text size; Marwadi and English stay visible as disabled “जल्द आ रहा है” choices. |
| _2 | Home | `/(tabs)` — illustrated masthead, date shortcuts linking to Panchang and the moon gallery, reading, Jap, rules, events and Dham. |
| _3 | Shabdvani catalogue | `/(tabs)/shabdvani` — source catalogue and available Hindi meaning, search by Hindi or Latin digits, saved filter, number picker and reader links. Marwadi remains unavailable. |
| _4 | Sabad reader | `/shabdvani/[number]` — saffron title panel, selectable excerpt, Hindi meaning and Marwadi availability where applicable, font and appearance controls, bookmark/share and fixed previous/next navigation. |
| _5 | Sakhi collection | `/bhakti?category=sakhi` — featured first record, catalogue cards, search, bookmarks and reader links. The featured record has a share action. Verified Sakhi bodies remain unavailable. |
| _6 | Twenty-nine rules | `/(tabs)/niyam`, `/niyam/[number]` — forest header, category filters, Hindi/Latin number search, animated numbered accordion cards, bookmarks and reader links for all 29 existing records. Verified explanations remain unavailable. |
| _7 | Panchang and events | `/panchang`, `/(tabs)/melas`, `/melas/[id]` — forest masthead with Vikram Samvat, city pill and menu action; मासिक / अमावस्या / पर्व व मेले views; month calendar with picker, daily panchang, searchable event cards and recorded event links. |
| _8 | Dham directory | `/dham` — saffron masthead with Dham count, toggle search, district filter chips and arch-image cards with tone backgrounds; open a supplied Dham illustration and detail. |
| _9 | Dham detail | `/dham/[slug]` — saffron masthead with arch illustration, tag pill, back and share; darshan time and fair bento row, history and facilities cards with unavailable notes for Dhams without verified detail, availability note, event link and next-Dham action. |
| _10 | Bhajan and Aarti collections | `/bhakti`, `/bhajan`, `/bhakti/[type]/[id]` — saffron masthead with saved link, featured text card with reader action, category and saved chips, tone cards with thumbnails, bookmarks and reader buttons; use the Play Store action for the separate Jambhakti Bhajan app. |
| _11 | Religious events | `/(tabs)/melas`, `/melas/[id]` — saffron masthead with Samvat pill and Panchang shortcut, tone event cards, and event detail with reminder preference and related Dham link; reminder preferences do not schedule notifications. |
| _12 | Bishnoi history | `/biography` — masthead with heritage pill, family card, tone milestone cards with local images, and Katha and Dham links. |
| _13 | Complete menu | `/menu` — opens from the Home header and the main sections link with a short rise. Masthead with search and close, two quick shortcut tiles, searchable accordion sections and an empty state. The close control returns to the previous route or Home. |
| _14 | Vishnu Jap | `/(tabs)/jap` — masthead with daily goal selector and progress, tap ring, increment/decrement, reset confirmation, haptics switch and retained progress. |

## Supporting routes

| Route | Purpose |
|---|---|
| `/search` | Search the bundled local catalogue and explain empty results. |
| `/settings` | Appearance, text size, city and reminder preferences. |
| `/notifications` | Notification history and the no-scheduled-alert state. |
| `/saved` | Saved items grouped by type. |
| `/moon-gallery` | Eight educational moon phases with swipe, direct selection and accessible previous/next actions. |
| `/katha`, `/katha/[id]` | Katha directory and unavailable-content-aware reader. |
| `+not-found` | Styled unavailable-link recovery with Home and Search actions. |

The root tab bar contains **होम · सबद · जप · मेले · नियम**. Focused readers hide it and use a sticky previous/current/next footer. The shared `AppHeader` is used across screen families. The Home moon disc is schematic, derived from the displayed paksha/tithi, and opens `/moon-gallery`; it does not claim live astronomy. Its geometry stays within React Native Web supported shapes.

## Ads

Banner ads use `react-native-google-mobile-ads` with Google's test App IDs (`ca-app-pub-3940256099942544~3347511713` Android, `ca-app-pub-3940256099942544~1458002511` iOS) and `TestIds.BANNER` in `src/components/ad-banner.native.tsx`. Replace the App IDs in `app.json` and add real unit IDs per placement before release monetisation. The package has native code: it needs a fresh development or release build, Expo Go does not include the ads module, and web builds skip ads. Real unit IDs per placement go in `PLACEMENT_UNIT_IDS`. Android R8 and release resource shrinking remain disabled through `expo-build-properties` because the current release build ran `minifyReleaseWithR8` before users reported a startup crash; the Google sample App IDs are present and valid, so they are not missing-App-ID startup failures.

## Expo development and startup

- `pnpm start` targets the custom Expo development client; `pnpm start:go` explicitly targets Expo Go.
- A development APK needs Metro on a reachable network. Use a preview/release APK when someone needs a standalone app with the JavaScript bundle included.
- The root mounts gesture handling, safe area, one PanelUI provider, data/query state, the theme bridge and the root stack once. AsyncStorage does not block the first route. Font failure or timeout uses system fallback; the root error boundary hides splash and exposes retry.
- Do not run Gradle, `expo run:android`, or local APK builds. Use the public GitHub Actions Android workflows. Native dependency or Expo plugin changes require a pushed commit and a fresh debug build; JavaScript-only UI changes use Metro.
- A web bundle and typecheck catch different faults from native startup. Native verification means opening the generated development client against fresh Metro and seeing the first route.

See [Expo startup and device steps](../README.md#expo-startup-and-screen-checks), [content boundaries](CONTENT-GAPS.md), and the detailed [implementation contract](../AGENTS.md).
