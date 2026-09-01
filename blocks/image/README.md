# Image Block (`image`)

## 1. Purpose
Renders the Image block with responsive layout and Universal Editor authoring.
Derived from AEM Component: `wknd/components/image`.

## 2. JCR Reference Content Path
- **Content Root:** `/content/wknd/language-masters/en/adventures/ski-touring-mont-blanc`
- **Sample Page Path:** `/content/wknd/language-masters/en/adventures/ski-touring-mont-blanc`

## 3. For another AI / LLM
- **Pick this block when:** The AEM component is `wknd/components/image`.
- **Do not pick when:** A simple text paragraph suffices.

## 4. Fields / options
| Field | Component | Row? | Description |
|---|---|---|---|
| `id` | text | Yes (row 0) | Authorable unique block ID (page anchor & AI target) |
| `classes` | multiselect | No | Authorable CSS variant classes (dark-tone, compact, ...) |
| `fileReference` | text | Yes (row 1) | JCR property `fileReference` |
| `displayPopupTitle` | richtext | Yes (row 2) | JCR property `displayPopupTitle` |
| `titleValueFromDAM` | richtext | Yes (row 3) | JCR property `titleValueFromDAM` |
| `isDecorative` | text | Yes (row 4) | JCR property `isDecorative` |
| `altValueFromDAM` | text | Yes (row 5) | JCR property `altValueFromDAM` |
| `imageCrop` | text | Yes (row 6) | JCR property `imageCrop` |

## 5. Row Map
- **Row 0:** `id`
- **Row 1:** `fileReference`
- **Row 2:** `displayPopupTitle`
- **Row 3:** `titleValueFromDAM`
- **Row 4:** `isDecorative`
- **Row 5:** `altValueFromDAM`
- **Row 6:** `imageCrop`
