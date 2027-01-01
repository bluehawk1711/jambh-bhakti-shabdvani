# UI redesign progress

Track route implementation and device review separately. The reference map is in [SCREEN-COVERAGE.md](docs/SCREEN-COVERAGE.md).

## Shared foundation

- [x] Warm blush, burnt-saffron, cream and mint theme in light/dark, including PanelUI and system bars.
- [x] Reusable branded header with supplied diya mark; wrapping Hindi title and reachable actions.
- [x] Compact inner headers, sticky reader actions, ruled list rows, separate bookmark controls and Hindi picker close buttons.
- [x] Onboarding honors reduced motion and slides horizontally with a brief blur.

## New reference screens

- [x] **_1 Onboarding — language:** Hindi selection; visible disabled Marwadi/English choices with “जल्द आ रहा है”; branded step header; continue action.
- [x] **_1 Onboarding — preferences:** appearance and text size, saved choices, and navigation to Home or back to Settings.
- [x] **_2 Home:** illustrated masthead, dated Panchang and moon, Vrat, Sabad, shortcuts, Jap, rules, events, Dham and biography.
- [x] **_3 Shabdvani catalogue:** search, saved filter, number bottom sheet and numbered rows.
- [x] **_4 Sabad reader:** supplied excerpt and availability note, Sabad 1 meaning/context/glossary, font, appearance, bookmark, share and sticky navigation.
- [x] **_5 Sakhi collection:** category filters, saved results, share action and the text availability notice.
- [x] **_6 Twenty-nine rules:** forest editorial header, animated single-open cards, category filters, Hindi/Latin search, empty-results recovery, bookmarks and detail links for all 29 records.
- [x] **_7 Panchang:** month view, picker, date selection, dated snapshot and recovery from unsupported dates.
- [x] **_8 Dham directory:** location filters, search, empty state, local illustrations and detail links.
- [x] **_9 Dham detail:** illustration, location, travel information status, related event and next Dham.
- [x] **_10 Bhajan/Aarti:** collection filters, supplied records, reader links and the external Bhajan app link.
- [x] **_11 Religious events:** date selection, event list, dated details and reminder preferences.
- [x] **_12 Bishnoi history:** timeline, supplied copy and related Katha and Dham links.
- [x] **_13 Complete menu:** sections and routes for all app features; reachable from Home.
- [x] **_14 Vishnu Jap:** goal selection, count, bead progress, reset confirmation and persistence.

## Supporting routes

- [x] `/bhakti/[type]/[id]` devotional reader and unavailable route recovery.
- [x] `/bhajan` Bhajan library and Play Store handoff.
- [x] `/katha` directory, search, filters and empty state.
- [x] `/katha/[id]` Katha detail and unavailable route recovery.
- [x] `/niyam/[number]` individual rule detail and unavailable route recovery.
- [x] `/search` global search, keyboard submit and no-results recovery.
- [x] `/settings` appearance, font size, city and reminder preferences.
- [x] `/notifications` empty history and settings link.
- [x] `/saved` saved items by type and empty state.
- [x] `/moon-gallery` eight educational phases, swipe and accessible previous/next controls.
- [x] `+not-found` recovery with Home and Search actions.

## Final review

- [x] Typecheck and web export.
- [x] Browser review at 320 and 430 px with large app text in both themes. Tested 26 route URLs, including Sakhi as a collection state and the recovery page.
- [x] Exercise onboarding, number selection, both picker close buttons, reader navigation, bookmark removal, Panchang date recovery, Dham navigation, moon controls, reminder settings, search recovery and Jap reset cancellation.
- [x] Scroll to the final text on Home, Panchang, moon gallery, Dham detail and mela detail at 320 px with large text. Each checked line cleared the bottom of its scroll area.
- [ ] Verify Android hardware Back, system text scaling, safe areas, sheet drag dismissal, haptics and Share on a physical phone or emulator.
