# Download Block (`download`)

## 1. Purpose
Renders the Download block with responsive layout and Universal Editor authoring.
Derived from AEM Component: `wknd/components/download`.

## 2. JCR Reference Content Path
- **Content Root:** `/content/wknd/language-masters/en/adventures/ski-touring-mont-blanc`
- **Sample Page Path:** `/content/wknd/language-masters/en/magazine/western-australia`

## 3. For another AI / LLM
- **Pick this block when:** The AEM component is `wknd/components/download`.
- **Do not pick when:** A simple text paragraph suffices.

## 4. Fields / options
| Field | Component | Row? | Description |
|---|---|---|---|
| `id` | text | Yes (row 0) | Authorable unique block ID (page anchor & AI target) |
| `classes` | multiselect | No | Authorable CSS variant classes (dark-tone, compact, ...) |
| `jcr:title` | richtext | Yes (row 1) | JCR property `jcr:title` |
| `fileReference` | text | Yes (row 2) | JCR property `fileReference` |
| `inline` | text | Yes (row 3) | JCR property `inline` |
| `jcr:description` | richtext | Yes (row 4) | JCR property `jcr:description` |
| `titleFromAsset` | richtext | Yes (row 5) | JCR property `titleFromAsset` |
| `textIsRich` | richtext | Yes (row 6) | JCR property `textIsRich` |
| `actionText` | richtext | Yes (row 7) | JCR property `actionText` |
| `descriptionFromAsset` | richtext | Yes (row 8) | JCR property `descriptionFromAsset` |

## 5. Row Map
- **Row 0:** `id`
- **Row 1:** `jcr:title`
- **Row 2:** `fileReference`
- **Row 3:** `inline`
- **Row 4:** `jcr:description`
- **Row 5:** `titleFromAsset`
- **Row 6:** `textIsRich`
- **Row 7:** `actionText`
- **Row 8:** `descriptionFromAsset`
