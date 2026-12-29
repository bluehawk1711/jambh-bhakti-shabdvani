# Screen coverage

Implementation map for the original 22-screen reference set. Screens use Expo Router and shared React Native components, with PanelUI overlays and the persisted app theme. The `ui/` files record content and intended flows; their old visuals are no longer pixel targets. Read [AGENTS.md](../AGENTS.md) before making UI changes.

| Ref | Screen | App route / state |
|---|---|---|
| 01–01b | Home viewport and full scroll | `/(tabs)` |
| 02 | Full Panchang | `/panchang` |
| 03 | Shabdvani catalogue, filters, number ranges | `/(tabs)/shabdvani` |
| 04–04b | Sabad reader, large text and night mode | `/shabdvani/[number]` |
| 05 | Twenty-nine rules, categories and search | `/(tabs)/niyam` |
| 06 | Aarti, Sakhi, Bhajan and Mantra collection | `/bhakti` |
| 07 | Devotional reader | `/bhakti/[type]/[id]` |
| 08 | Katha directory and series filters | `/katha` |
| 09 | Vishnu Jap, bead count, reset and daily goal | `/(tabs)/jap` |
| 10 | Mela and Tithi calendar | `/(tabs)/melas` |
| 11 | Mela detail and saved reminder preference | `/melas/[id]` |
| 12–13 | Dham directory and detail | `/dham`, `/dham/[slug]` |
| 14 | Biography timeline | `/biography` |
| 15 | Hindi search, suggestions and empty result | `/search` |
| 16 | City, appearance, text size and reminder preferences | `/settings` |
| 16b | Notification history and no-scheduled-alert state | `/notifications` |
| 16a | First-run language and appearance confirmation | `/onboarding` |
| 17–18 | General Bhajan library and reader states | `/bhajan`, `/bhakti/bhajan/[id]` |
| 19 | Katha reader | `/katha/[id]` |
| 20 | Rule detail | `/niyam/[number]` |
| 21 | Saved items by type | `/saved` |
| 22 | Offline, loading example, no-result and settings states | `/settings`, `/search`, catalogue screens |

The root tab bar contains exactly **होम · सबद · जप · मेले · नियम**. Focused readers use a separate header and previous/next footer.

The additional `/moon-gallery` route opens from the Home banner's moon. It offers eight educational lunar phases with animated geometry, horizontal swipe, previous/next buttons, direct phase selection and return to the Panchang-associated phase. Its diagram is not a dated astronomical measurement. Explanatory content follows [NASA's moon-phase guide](https://science.nasa.gov/moon/moon-phases/).

## Expo dev-client and startup coverage

- `pnpm start` targets the custom Expo development client; `pnpm start:go` explicitly targets Expo Go.
- Development builds include `expo-dev-client` and open its launcher when there is no reachable Metro session. They require Metro to show the current JavaScript UI. Preview/release builds are the standalone option.
- The root layout mounts gesture handling, safe-area, PanelUI, query, theme and navigation providers once. AsyncStorage does not gate the first route. Font startup has a timeout and fallback, and the root error boundary hides splash and offers retry.
- Native dependency or `app.json` plugin changes require a new development build through the **Build Android APK** GitHub Actions workflow; the workflow regenerates native Android. Screen-only TypeScript changes do not require a new APK.
- Do not compile locally with Gradle or `expo run:android`. Push the changes first, run the manual workflow, download its artifact, then use local `pnpm start` only to serve Metro.
- Native verification means opening the Android dev client against a fresh Metro server and seeing the home route. Web export, typecheck and native bundling catch different classes of faults and do not substitute for that check.

See [Expo startup and device steps](../README.md#expo-startup-and-screen-checks) and the detailed [project contract](../AGENTS.md).

## UI non-regression checklist

- Page backgrounds remain white in light mode and black in dark mode. Saffron is the shared action and selection accent; keep page grounds neutral.
- Each route preserves its content and actions while following the current shared visual language. Panchang uses the shared animated month calendar and month/year bottom sheet, then shows the one supplied dated snapshot or a clear unavailable state. Shabdvani keeps search, resume, filter and result rows; “नंबर से खोलें” opens the PanelUI bottom sheet with 1–40, 41–80 and 81–120 ranges. The reader has the supplied मूल पाठ, सरल भावार्थ, प्रसंग, glossary and sticky navigation when available.
- Every tab has a visible selected treatment. Readers hide the five-tab bar. All controls remain legible at 320 dp and with the large reader text setting.
- Home content stays within the phone viewport. Location names, tithi copy, card titles, event details and action labels wrap instead of being clipped; line height follows device font scaling. Root tab scrolls reserve clearance for the overlaid tab bar and bottom safe-area inset. The Home notification bell opens `/notifications`, whose empty state explains that saved reminder preferences do not schedule real notifications and links to reminder settings.
- Standalone screens also respect the bottom safe area; scroll the final note and action fully above the gesture area at 320 dp with large text. The Home banner uses the complete dated Panchang label, never a lone day-number badge.
- Inspect the full Home scroll at 320 and 390 dp, in both themes: Vrat date/reminder, Sabad opening and next selection, feature tiles, eight larger shortcuts in a two-column grid, Bhajan link, Jap card, rule navigation, event rows, both Dham images and biography timeline. Shortcut labels wrap and cards grow; the Dham image crops stay 4:3 inside equal-width tiles and their names wrap. Cards and actions show press feedback.
- Onboarding presents Hindi confirmation and three appearance choices as spacious radio rows. Check label and detail wrapping, selection feedback, and the final action at 320 dp with large text.
- The focused reader's second toolbar has separate smaller/larger font buttons with disabled end states, theme, bookmark and share. Its supplied excerpt and explanation can be selected; the certified-text gap stays explicit. Check source notice wrapping, glossary columns, sticky previous/current/next controls and the valid-position progress line at 320 dp and large text.
- Shabdvani catalogue rows are separate rounded, tappable cards with book icon, number and supplied title. The “शुरू करें” banner opens Sabad 1; do not claim a saved resume location unless reading progress is actually used to choose that record. Keep search, saved filter and number-sheet actions visible at 320 dp.
- Dham detail uses the matching supplied illustration in a 16:9 hero, then two compact unavailable-information cards, its linked event where present, and a next-Dham card whose image, title and 44 dp arrow stay within the viewport. Verify the next row opens the intended Dham at 320 and 390 dp in both themes.
- After returning from the Sabad reader, check Home text at the saved scroll position and with the large text choice. The shared `AppText` shrinks inside rows and keeps font padding so titles, city names, dates and actions wrap without cropping.
- Home uses one dark Panchang panel with an inset facts surface and separate moon/Panchang touch targets. Shared headers use a serif title, outlined 44 dp controls, and a full-width metadata row; reader controls occupy a second toolbar. Check Home → moon gallery → Back at 320 dp, and gallery phase controls in both themes with large text and reduced motion.
- The Home Panchang hero pairs its displayed date and paksha/tithi with a matching moon-phase glyph and short phase label. Show no sample/demo badge and do not present the stored date as live astronomy or as today's Panchang.
- Home and the Bhajan library both include “भजन सुनें”, which opens the Jambhakti Bhajan Play Store listing.
- The five-tab bar has one Reanimated active capsule that springs between tab positions. Do not render an independent selected background per item or rely on a background-color swap. Press feedback is a restrained scale response. Swipe left advances one tab and swipe right returns one tab only after clear horizontal intent; vertical scrolling must remain natural and edge tabs do not wrap.
- Shabdvani saved/all and number-range selectors use the shared sliding segmented control. Category chips use the shared short selected-state and press animation. Panchang and the focused Sabad reader keep the root stack transition. Vishnu Jap animates bead-ring progress and briefly pulses its count when it changes.
- All motion follows system reduced-motion settings. Reduced motion disables screen transitions and settles indicators without travel; no decorative loops or ripple-only controls.
- Every discrete state change gives concise PanelUI toast feedback: bookmarks, reminders, city/appearance/font choices, filters, calendar dates, and Jap count/goal/reset. A new toast replaces the preceding action toast. Search inputs stay quiet while typing; submit and clear actions confirm. Navigation is confirmed by the screen transition.
- Swiping right from Shabdvani returns to Home; swiping left advances to Jap. The Home tab route is the group index (`/(tabs)`); do not navigate to `/(tabs)/index` from the swipe handler. Swiping at either end stays on that edge tab.
- The 404 route provides clear unavailable-link guidance and working Home and Search recovery buttons. Keep it on the theme palette and phone-sized layout.
- First launch routes to `/onboarding` after settings hydration without holding the splash. The screen confirms a supported language and appearance choice, persists completion, and remains available from Settings. Never advertise an untranslated interface as a working language option.
- Light/dark changes propagate to screen surfaces, text, headers, tabs, PanelUI overlays and system bars, and survive restart. Saffron stays consistent across themes (`#8C5E00` light, `#FFAD66` dark); preserve full labels at 320 dp with larger system text. Reminder settings use the PanelUI switch. Action toasts are compact and content-sized. Read colors from `useThemeColors()` instead of introducing screen-local hardcoded palettes.
- Confirmations use PanelUI Dialog, task pickers use PanelUI BottomSheet, and transient feedback uses PanelUI Toast. No `Alert.alert` or inline number grid in place of the sheet.
- HTML references are not embedded. `+html.tsx` is not a mobile fix; use it only for an explicit web document customization requirement.
- Android back pops nested routes; a route opened without history falls back to Home. Home requires a second back within two seconds to exit.
- Do not use deprecated `ImageBackground`; layer an absolute-fill `Image` and gradient inside the clipped hero View. Keep the shared 6 dp top content spacing after the one safe-area inset; do not stack another header/status-bar top margin.
- Never restore a splash gate that waits for AsyncStorage. Do not interpret a CI debug APK as a standalone app; a dev client must connect to Metro, while a preview/release build embeds the app bundle.

Before marking a screen complete, check its primary navigation, no-result/missing-data state, safe-area and sticky-footer spacing, light/dark appearance, long Hindi copy, and sheet/dialog close behavior. Keep the content boundaries in [CONTENT-GAPS.md](CONTENT-GAPS.md).
