# Contentfragment Block (`contentfragment`)

## 1. Purpose
Renders the Contentfragment block with responsive layout and Universal Editor authoring.
Derived from AEM Component: `wknd/components/contentfragment`.

## 2. JCR Reference Content Path
- **Content Root:** `/content/wknd/language-masters/en/adventures/ski-touring-mont-blanc`
- **Sample Page Path:** `/content/wknd/language-masters/en/adventures/riverside-camping-australia`

## 3. For another AI / LLM
- **Pick this block when:** The AEM component is `wknd/components/contentfragment`.
- **Do not pick when:** A simple text paragraph suffices.

## 4. Fields / options
| Field | Component | Row? | Description |
|---|---|---|---|
| `id` | text | Yes (row 0) | Authorable unique block ID (page anchor & AI target) |
| `classes` | multiselect | No | Authorable CSS variant classes (dark-tone, compact, ...) |
| `text` | richtext | Yes (row 1) | JCR property `text` |
| `variationName` | text | Yes (row 2) | JCR property `variationName` |
| `displayMode` | text | Yes (row 3) | JCR property `displayMode` |
| `fragmentPath` | aem-content | Yes (row 4) | JCR property `fragmentPath` |
| `elementNames` | text | Yes (row 5) | JCR property `elementNames` |
| `paragraphScope` | text | Yes (row 6) | JCR property `paragraphScope` |

## 5. Row Map
- **Row 0:** `id`
- **Row 1:** `text`
- **Row 2:** `variationName`
- **Row 3:** `displayMode`
- **Row 4:** `fragmentPath`
- **Row 5:** `elementNames`
- **Row 6:** `paragraphScope`
