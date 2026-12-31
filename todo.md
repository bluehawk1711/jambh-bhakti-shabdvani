# UI redesign progress

Track each route against the current mobile direction in `ui/_1` through `ui/_14`. A screen is complete only after its primary flows, narrow layout, large text, light/dark theme, accessibility labels and bottom clearance have been reviewed. Do not mark a route complete based on palette changes alone.

## Shared foundation

- [x] Warm blush, burnt-saffron, cream and mint theme in light/dark, including PanelUI and system bars.
- [x] Reusable branded header with supplied diya mark; wrapping Hindi title and reachable actions.
- [ ] Consistent cards, list rows, spacing, focus/pressed states and bottom safe-area behavior.
- [x] Shared screen transitions respect reduced motion; onboarding uses a brief blur/fade between steps.

## New reference screens

- [x] **_1 Onboarding — language:** Hindi selection; visible disabled Marwadi/English choices with “जल्द आ रहा है”; branded step header; continue action.
- [x] **_1 Onboarding — preferences:** appearance and text-size choices persist; readable preview; blur transition to Home and back to language step.
- [ ] **_2 Home:** branded welcome/landscape hero, panchang and moon, Vrat, Sabad, feature shortcuts, Jap, rules, events, Dham and biography sections; full-scroll visual/action QA still pending.
- [ ] **_3 Shabdvani catalogue:** search, saved filter, number bottom sheet, numbered rows and bottom tab clearance.
- [ ] **_4 Sabad reader:** supplied excerpt and unavailable-text note, Sabad 1 meaning/context/glossary, font/appearance/bookmark/share controls and sticky navigation.
- [ ] **_5 Sakhi collection:** featured collection card, category/filter flow, separate save/share actions and honest source boundaries.
- [ ] **_6 Twenty-nine rules:** category filters, search, expanded state and all 29 supplied records.
- [ ] **_7 Panchang:** month view, date selection, dated snapshot, unsupported-date state and event navigation.
- [ ] **_8 Dham directory:** location filters, search/empty state, supplied local illustrations, names and detail navigation.
- [ ] **_9 Dham detail:** matching illustration, available details, event relation, facilities and next-Dham navigation.
- [ ] **_10 Bhajan/Aarti:** collection tabs, supplied entries, source availability and reader links.
- [ ] **_11 Religious events:** date selection, event list, event detail and saved reminder preference.
- [ ] **_12 Bishnoi history:** timeline hierarchy, supplied copy and local images.
- [x] **_13 Complete menu:** sections and routes for all app features; reachable from Home.
- [ ] **_14 Vishnu Jap:** goal selection, count, bead progress, reset confirmation, haptics and persistence.

## Supporting routes

- [ ] `/bhakti/[type]/[id]` devotional reader.
- [ ] `/bhajan` bhajan library and Play Store handoff.
- [ ] `/katha` directory, search/filter and empty state.
- [ ] `/katha/[id]` Katha detail/reader.
- [ ] `/niyam/[number]` individual rule detail.
- [ ] `/search` global search, keyboard submit and no-results recovery.
- [ ] `/settings` appearance, font size, city and reminder preferences.
- [ ] `/notifications` accurate empty history and settings link.
- [ ] `/saved` saved items by type and empty state.
- [ ] `/moon-gallery` eight educational phases, swipe and accessible previous/next controls.
- [ ] `+not-found` branded recovery with Home and Search actions.

## Final review

- [ ] Check all routes at 320 dp and 430 dp, in light and dark themes, with large text.
- [ ] Confirm no clipped Devanagari marks, horizontal overflow or content behind the tab bar/system inset.
- [ ] Confirm every visible control works and has an accessible Hindi label/state.
- [x] Run typecheck and web export; smoke-check all 24 registered routes at 320 dp with large text and alternating light/dark themes (no page errors or horizontal overflow).
- [x] Verify onboarding completion/theme/text-size selection, full Home scroll clearance, the 390 dp reader width, Dham filter/search/empty state, Sakhi save filter, Sabad number sheet routing and Jap increment.
- [ ] Review each reference route at 430 dp and in both themes; inspect empty states, every sheet/dialog close path and the remaining primary actions.
- [x] Update `docs/SCREEN-COVERAGE.md`, `docs/CONTENT-GAPS.md`, README and the mobile design system for the new routes/theme/content constraints.
