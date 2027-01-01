# Content and data boundaries

The moon gallery contains educational vector diagrams of eight lunar phases, not photographs or live sky observations. The Home glyph uses the displayed paksha/tithi as a schematic cue. No illumination percentage is asserted for the stored Panchang date; that requires a verified astronomical source. Phase explanations reference [NASA's Moon Phases guide](https://science.nasa.gov/moon/moon-phases/).

The app currently uses bundled offline reference content with a repository boundary ready for an eventual content API. User activity is stored separately from the read-only content.

## Available fixture data

- A single Panchang snapshot for Bikaner on **2026-12-27**: Paush Krishna Chaturthi, Vikram Samvat 2083, the supplied sunrise, sunset, nakshatra, Rahukaal and next-tithi values.
- Ten supplied Sabad titles and all 29 rule titles.
- Aarti catalogue titles, Katha series titles, Dham labels, and sample mela dates present in the provided UI files.

## Missing or sample data

- Sabad titles beyond the supplied ten, and verified bodies, meanings, contexts and glossaries for all Sabad readers.
- Verified full Aarti, Sakhi, Bhajan, Mantra and Katha text, author/source details where not supplied, and all rule explanations.
- Astronomical Panchang values outside the one dated snapshot. Month navigation uses Gregorian dates only; other lunar data is explicitly unavailable.
- Event dates, locations, routes and countdowns are sample references. Check with organizers before travel.
- Dham photography and location detail. The app uses supplied symbolic illustrations from the matching `ui/` folders, not photographs of real sites. Mukam shows the supplied `ui/_9` tag, location, darshan time, fair, history and facility list; other Dhams and route/sightseeing rows keep the explicit unavailable note until verified source content exists.
- Real local notifications. Reminder preferences persist on device, but no notification permission is requested and no alert is scheduled.

Missing text is marked as unavailable in the reader. The app does not scrape or mirror website prose, artwork or lyrics.

## UI must preserve these boundaries

- Show the supplied sample meaning, context and glossary only for Sabad 1. A title alone is not permission to invent a verse or explanation for another reader.
- Do not show sample/demo/static-data badges for bundled reference content. Show the stored 27 December 2026 date as ordinary content, never label it “आज”, and show `जानकारी उपलब्ध नहीं` for unsupported dates. Never extrapolate lunar dates.
- Use the same theme-aware surfaces when content is missing: warm blush and cream surfaces with restrained burnt-saffron and forest accents in light mode, and neutral charcoal surfaces with readable saffron accents in dark mode. Keep large page backgrounds quiet.
- Hindi is the only available interface language. Marwadi and English appear in onboarding as disabled “जल्द आ रहा है” choices until their interface copy is translated. Sabad source text remains unchanged by interface language.
- Do not fill missing image/text regions with HTML screenshots, stock photos of a specific Dham, or generated devotional copy. Use the supplied local illustration or a plain unavailable state.

The shared implementation rules and mobile UI checklist are in [AGENTS.md](../AGENTS.md).

## Delivery boundary for native startup fixes

The Android debug artifact must include `expo-dev-client` and be built by the public repository's GitHub Actions **Build Android APK** workflow. A debug artifact is a development client and must connect to Metro; it is not a standalone offline preview. Do not run Gradle, `expo run:android`, or APK/AAB builds locally. Run `pnpm start` only to serve Metro, and use a release workflow when the APK must contain the app bundle.
