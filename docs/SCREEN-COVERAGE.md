# Screen coverage

This map connects the 14 current mobile references in `ui/_1` through `ui/_14` to real Expo Router screens. The references guide content hierarchy, available assets and interaction flow. They are not web pages to embed. Follow [AGENTS.md](../AGENTS.md) for mobile layout, theme, motion and content rules; follow [todo.md](../todo.md) for implementation and review progress.

## Current reference map

| Reference | Screen | Route and primary actions |
|---|---|---|
| _1 | First-run onboarding | `/onboarding` — choose Hindi, then appearance and text size; Marwadi and English stay visible as disabled “जल्द आ रहा है” choices. |
| _2 | Home | `/(tabs)` — open Panchang/moon, reading, shortcuts, Jap, rules, events and Dham. |
| _3 | Shabdvani catalogue | `/(tabs)/shabdvani` — search, saved filter, choose a number from the bottom sheet and open a reader. |
| _4 | Sabad reader | `/shabdvani/[number]` — change text size/appearance, bookmark/share and navigate between supplied records. |
| _5 | Sakhi collection | `/bhakti?category=sakhi` — browse the filtered devotional collection and open an item. |
| _6 | Twenty-nine rules | `/(tabs)/niyam`, `/niyam/[number]` — browse all supplied rule titles and open detail. |
| _7 | Panchang and events | `/panchang`, `/(tabs)/melas`, `/melas/[id]` — move through calendar dates, select a date and open recorded events. |
| _8 | Dham directory | `/dham` — open a supplied Dham illustration and detail. |
| _9 | Dham detail | `/dham/[slug]` — see the supplied illustration, availability note, event link and next-Dham action. |
| _10 | Bhajan and Aarti collections | `/bhakti`, `/bhajan`, `/bhakti/[type]/[id]` — browse collections; use the Play Store action for the separate Jambhakti Bhajan app. |
| _11 | Religious events | `/(tabs)/melas`, `/melas/[id]` — browse dates and event details; reminder preferences do not schedule notifications. |
| _12 | Bishnoi history | `/biography` — read the supplied timeline and related history links. |
| _13 | Complete menu | `/menu` — navigate to the app’s main feature groups. |
| _14 | Vishnu Jap | `/(tabs)/jap` — increment/decrement, choose a goal, reset through confirmation and retain progress. |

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

## Expo development and startup

- `pnpm start` targets the custom Expo development client; `pnpm start:go` explicitly targets Expo Go.
- A development APK needs Metro on a reachable network. Use a preview/release APK when someone needs a standalone app with the JavaScript bundle included.
- The root mounts gesture handling, safe area, one PanelUI provider, data/query state, the theme bridge and the root stack once. AsyncStorage does not block the first route. Font failure or timeout uses system fallback; the root error boundary hides splash and exposes retry.
- Do not run Gradle, `expo run:android`, or local APK builds. Use the public GitHub Actions Android workflows. Native dependency or Expo plugin changes require a pushed commit and a fresh debug build; JavaScript-only UI changes use Metro.
- A web bundle and typecheck catch different faults from native startup. Native verification means opening the generated development client against fresh Metro and seeing the first route.

See [Expo startup and device steps](../README.md#expo-startup-and-screen-checks), [content boundaries](CONTENT-GAPS.md), and the detailed [implementation contract](../AGENTS.md).
