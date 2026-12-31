# Jambh Bhakti Shabdvani — mobile design system

This document defines the app’s current Expo React Native visual system. The screen references in `ui/_1` through `ui/_14` provide product scope, content hierarchy and supplied assets. Build each route with native components; do not embed reference HTML or use screenshots as interface backgrounds.

## Color and surfaces

Read colors from `useThemeColors()` and keep the token map in `src/theme.ts` aligned with `src/global.css`.

| Role | Light | Dark |
|---|---|---|
| Page | Warm blush `#FFF8F5` | Warm charcoal `#12100F` |
| Raised surface | White `#FFFFFF` | Charcoal `#1C1917` |
| Secondary surface | `#FBF0E9` | `#26211D` |
| Primary/action | Burnt saffron `#963F00` | Soft saffron `#FFAD66` |
| Main text | `#30231D` | `#F4ECE5` |
| Secondary text | `#786257` | `#C7B6A9` |
| Divider | `#E8C8B8` | `#44372F` |
| Contained forest surface | `#3D6656` | `#315849` |

Keep page backgrounds quiet. Reserve the filled saffron masthead for Home and first launch. Use a contained charcoal panel for the Home Panchang. Use saffron for primary actions and forest for occasional feature cards. Read the shared palette instead of introducing screen-specific colors.

## Type and layout

- Use `AppText` for UI copy so the saved text-size preference, Devanagari font padding and device font scale stay consistent.
- Let Hindi and Marwadi strings wrap. Titles, location names and actions must not be truncated to force a row to fit. Give text containers `minWidth: 0` and `flexShrink: 1`.
- The target width is 320–430 dp. Use content-sized cards, `minHeight` for touch targets and vertical padding. Avoid fixed heights around text.
- `Screen` owns the top safe area and 6 dp default content top spacing. Root tabs reserve room for the overlaid tab bar and bottom inset. Standalone scroll routes include bottom safe-area space.
- Keep interactive targets at least 44 dp, with clear press/selected/disabled states and accessible Hindi labels.

## Shared components

- Use `AppHeader` for route headers. Home uses the diya mark and supplied landscape in one masthead. Catalogue and detail routes use a compact title row, an optional subtitle below it, and a divider. Keep the reader’s controls in the second toolbar.
- Use `Card`, `ActionButton`, `IconButton`, `SearchField`, `SectionHeading`, `AnimatedSegmentedControl` and `Chip` where their behavior matches the screen. Do not rebuild a second theme or app-wide header.
- Prefer ruled rows for catalogues, timeline layouts for chronology, and larger panels for images and information that belongs together. Show each title, date, and availability notice where it helps the reader act. Place bookmark actions beside the row tap target so the two actions can be reached independently.
- Use PanelUI `BottomSheet` for pickers and multi-step choices, `Dialog` for confirmations, `Switch` for boolean settings and the root PanelUI toast path for action feedback.
- Keep the five tab destinations **होम · सबद · जप · मेले · नियम**. The active tab gets both a moving capsule and a stronger icon/label. Respect system reduced motion.

## Onboarding

The first step selects Hindi. Keep English and Rajasthani/Marwadi visible as disabled options labeled “जल्द आ रहा है” until the app interface has been translated. Put the status below the label and description so it can wrap with the row. The second step uses full-width radio rows for system/light/dark appearance and a separate text-size choice. Persist choices through the existing Zustand store. Use a brief horizontal slide and blur for step changes, and honor reduced motion. Keep the final action reachable on a 320 dp phone with large text.

## Content and imagery

- Use approved local assets from the matching screen folder or `assets/`. Do not hotlink artwork, turn a screenshot into a UI, or fabricate a photograph of a Dham.
- Do not invent sacred verse, meaning, Panchang values, event data or location details. Follow [CONTENT-GAPS.md](CONTENT-GAPS.md) for unavailable data.
- The Home moon illustration is a schematic matching the displayed paksha/tithi. Its date is ordinary dated content; it is not a live “today” calculation. The moon opens the educational gallery.
- Do not use React Native `ImageBackground`. Place an absolute-fill, non-interactive `Image` inside a clipped `View` and layer content above it.

## Before closing a screen task

Review light and dark, 320 dp and 430 dp, long Hindi copy, large text, empty/unavailable states, bottom clearance and every primary action. Open and dismiss sheets/dialogs through their close, backdrop and supported gesture paths. Run `pnpm typecheck` and `pnpm exec expo export --platform web`; use GitHub Actions for native builds. Track route completion in [todo.md](../todo.md) and update [SCREEN-COVERAGE.md](SCREEN-COVERAGE.md) when route flows change.
