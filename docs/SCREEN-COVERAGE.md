# Screen coverage

Implementation map for the supplied 22-screen UI reference. Screens use native React Native views and controls, Expo Router routes, shared Devanagari typography, the Desert Dawn palette, and the persistent five-tab navigation where applicable.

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
| 17–18 | General Bhajan library and reader states | `/bhajan`, `/bhakti/bhajan/[id]` |
| 19 | Katha reader | `/katha/[id]` |
| 20 | Rule detail | `/niyam/[number]` |
| 21 | Saved items by type | `/saved` |
| 22 | Offline, loading example, no-result and settings states | `/settings`, `/search`, catalogue screens |

The root tab bar contains exactly **होम · सबद · जप · मेले · नियम**. Focused readers use a separate header and previous/next footer.
