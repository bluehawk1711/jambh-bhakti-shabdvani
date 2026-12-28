# Project implementation rules

Read this file before changing screens, navigation, shared components, theme, app configuration, or dependencies. The screen references and design system in `ui/` describe this product. This file is the implementation contract and takes precedence over older wording elsewhere in the repository when the two disagree.

## Mobile UI contract

- Build real Expo React Native screens with Expo Router. The app is phone-first at 320–430 dp; HTML in `ui/` is a visual and content reference, not a web page to embed or copy into a route.
- Match the supplied screen folder for the route being changed. In particular: `01b_home_full_scroll_overview`, `02_full_panchang`, `03_shabdvani_catalogue`, `04_sabad_reader_day`, and `04b_sabad_reader_night_large_text`. Read the screenshot and `code.html` together before changing that screen.
- Use warm ivory as the light page ground, white raised cards, sage-tinted highlights, ink text, fine dividers, and restrained amber. Forest green is for a contained hero, primary action, or small highlighted card. **Do not make a whole screen or most of a page green.** Jap uses the normal theme page ground and a light card surface.
- In dark mode use the implemented neutral charcoal palette (`#1C1C19` page, `#262722` surfaces, `#34352F` tint, `#F2EDE2` text, `#E9B65D` primary accent). Do not introduce a second green-heavy dark palette.
- Keep the five tabs visible on home and list screens: होम, सबद, जप, मेले, नियम. The selected tab must have a visible icon/container treatment and stronger label/contrast. Do not rely on color alone. Focused readers hide the tab bar and keep a sticky previous/current/next footer.
- Motion is calm and tactile. Use one shared Reanimated indicator that slides between tab slots; never mount five separate active backgrounds that jump between items. Give tab presses a small scale response, and use the same moving indicator for segmented filters and number ranges. Animate reusable filter chips with a brief selected-state color transition.
- Use horizontal screen swipes to move one tab left or right only when the gesture is clearly horizontal; let vertical scrolling win. Do not wrap from the first tab to the last. Panchang and focused Shabd routes use the shared stack transition. The Jap bead ring eases to its new progress and the count gives a small pulse when it changes.
- Respect the system reduced-motion preference: remove screen transitions and settle shared indicators without spring travel when reduced motion is enabled. Avoid looping or decorative motion and do not use default platform ripple as the only press feedback.
- Android back pops a real nested route first. If a deep link has no history, take the user to Home. At Home, the first hardware Back shows a short PanelUI toast; only a second Back within two seconds exits. A single Back press must never silently close the app.
- Do not use React Native `ImageBackground`. Put a non-interactive `Image` with `StyleSheet.absoluteFill` inside the clipped feature `View`, then layer gradients/content above it. This avoids the deprecated component warning.
- `Screen` owns the top safe-area inset and uses a compact 6 dp default content top padding. Do not add a second safe-area wrapper or a second status-bar-sized top margin to an individual route. Set a screen-specific top padding only when its supplied reference calls for one.
- Use `AppText`, `Card`, `SearchField`, `IconButton`, `ActionButton`, `Screen`, `AppHeader`, and shared reader/navigation components from `src/components/` where they fit. Keep 44 dp minimum targets, safe areas, Hindi wrapping, and bottom padding. Do not use fixed heights that clip Devanagari marks or large text.
- Every visible control has a working action and accessible Hindi label/state. Search filters real local data; rows open the matching record; bookmark, font size, theme, reminder preference, Jap count and number selection persist or update as advertised. Empty states explain what happened and how to recover.

## Theme contract

- Read colors through `useThemeColors()`; do not hardcode page, card, text, border, or selected-state colors inside screens. Hardcoded white/gold is allowed only for text/icons over a deliberately dark contained surface with verified contrast.
- All screens, tab chrome, dialogs, sheets, toasts, status bar, and Android window background must follow the persisted `appearance` setting (`system | light | dark`). Use the shared Zustand store. Do not add a local theme toggle or a second theme store/provider.
- The BNA UI `ModeToggle` is connected to the persisted store. Keep that connection intact when updating the control.
- Render navigation immediately with safe default theme values, then apply persisted settings when Zustand finishes AsyncStorage hydration. **Never hold the native splash or return `null` while persistence hydrates.** Storage errors must log and fall back to defaults instead of preventing the app from opening.

## Sheets, dialogs, feedback, and Expo setup

- Use PanelUI `BottomSheet` for pickers and multi-step mobile choices, PanelUI `Dialog` for confirmations, and PanelUI `useToast` for transient save/reminder feedback. Do not use `Alert.alert`, inline grids where the reference specifies a sheet, or hand-built platform popups.
- Use BNA UI's animated mode-toggle for light/dark. Its hook must use this app's Zustand store; do not mount BNA's independent `ModeProvider`.
- `PanelUIProvider` must remain mounted once at the app root. Keep `metro.config.js`, `src/global.css`, PanelUI's source scan and theme tokens aligned. A sheet that type-checks but has no root portal/provider is incomplete.
- React Native primitives such as `View`, `Text`, `Pressable`, and `TextInput` remain appropriate for layout and app-specific controls; “custom UI” does not mean replacing every layout primitive with a library wrapper.
- Do not add `app/+html.tsx` to fix a mobile screen, routing, styling, or Expo Go loading. That file is only for document-level web HTML customization when a concrete web-only requirement needs it. It does not create a mobile screen and is not required by this app.
- Keep Expo Go compatibility where possible. After Metro/CSS/provider changes, run the typecheck and start a fresh Metro process. Verify native artifacts through GitHub Actions; do not compile locally. Resolve Metro/runtime errors rather than treating a web bundle as proof that native screens work.
- The project has a development client: `expo-dev-client` is installed, the Expo config includes its plugin, and `pnpm start` targets the client. Do not make a debug APK wait at a splash screen for a Metro bundle. A development APK opens the dev-client launcher and needs Metro; run `pnpm exec expo start --dev-client` on the same reachable network. Use a preview/release build when a tester needs a standalone app with bundled JavaScript.
- In `app/_layout.tsx`, keep `GestureHandlerRootView` outermost, followed by `SafeAreaProvider`, the single `PanelUIProvider`, app data providers, theme bridge, and root `Stack`. Root routes stay mounted while fonts load. Font failure or timeout falls back to system fonts and cannot strand the native splash; hide splash after the root has laid out. A root Expo Router `ErrorBoundary` must also hide splash and offer retry.
- Build the native client only through the public repository's GitHub Actions workflows. After changing a native package or `app.json` plugin, commit/push and run **Build Android APK** with `build_type: debug`; that workflow regenerates Android with `expo prebuild --clean`. Never run Gradle, `expo run:android`, or a local APK build for this project unless the user explicitly asks. JavaScript-only edits use `pnpm start` and do not need a new APK.
- `pnpm start` means the development client. `pnpm start:go` is the explicit Expo Go path. The dev-client launcher must not hardcode a host address that only works on one emulator or physical device.

## Content and asset boundaries

- Never invent sacred verses, commentary, Panchang values, events, or Dham photography. Keep unavailable content explicit. Only show the supplied reader meaning/context/glossary for Sabad 1; other reader bodies stay unavailable until approved source material is added.
- Use local supplied assets from the matching `ui/` screen folder or approved `assets/` files. No hotlinked assets, screenshots as UI, fabricated site photos, or unused large HTML exports.
- Label the 27 December 2026 Panchang snapshot and sample event dates as sample data. Do not call that past fixture “today” without a clearly labeled demo state.

## Before declaring a screen complete

Check the light and dark states, a 320 dp width, a long Hindi title, large text, empty search/saved results, tab selected state, safe-area and footer clearance, and every primary action. Open and dismiss the sheet/dialog with the close control, backdrop, drag/back action where supported. Confirm list filters and number selection open the correct route. For startup changes, launch the generated development client against Metro and verify the first route appears; a web render or successful bundle alone does not verify native startup. Keep shared visual fixes consistent across the related screen families and update all relevant docs in the same change.

Reference docs: [design system](ui/jambh_bhakti_shabdvani_design_system.md), [screen map](docs/SCREEN-COVERAGE.md), [content boundaries](docs/CONTENT-GAPS.md), [Expo development builds](https://docs.expo.dev/develop/development-builds/introduction/), [Expo dev client](https://docs.expo.dev/versions/latest/sdk/dev-client/), [Expo splash screen](https://docs.expo.dev/versions/latest/sdk/splash-screen/), [Expo Router layouts](https://docs.expo.dev/router/basics/navigation-layouts/), [PanelUI components](https://panelui.dev/docs/components), and [BNA UI components](https://ui.ahmedbna.com/docs/components).
