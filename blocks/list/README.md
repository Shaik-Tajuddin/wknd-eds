# List Block (`list`)

## 1. Purpose
Renders the List block with responsive layout and Universal Editor authoring.
Derived from AEM Component: `wknd/components/list`.

## 2. JCR Reference Content Path
- **Content Root:** `/content/wknd/language-masters/en/adventures/ski-touring-mont-blanc`
- **Sample Page Path:** `/content/wknd/language-masters/en/magazine/arctic-surfing`

## 3. For another AI / LLM
- **Pick this block when:** The AEM component is `wknd/components/list`.
- **Do not pick when:** A simple text paragraph suffices.

## 4. Fields / options
| Field | Component | Row? | Description |
|---|---|---|---|
| `id` | text | Yes (row 0) | Authorable unique block ID (page anchor & AI target) |
| `classes` | multiselect | No | Authorable CSS variant classes (dark-tone, compact, ...) |
| `showModificationDate` | text | Yes (row 1) | JCR property `showModificationDate` |
| `tagsMatch` | text | Yes (row 2) | JCR property `tagsMatch` |
| `linkItems` | aem-content | Yes (row 3) | JCR property `linkItems` |
| `orderBy` | text | Yes (row 4) | JCR property `orderBy` |
| `parentPage` | text | Yes (row 5) | JCR property `parentPage` |
| `sortOrder` | text | Yes (row 6) | JCR property `sortOrder` |
| `maxItems` | text | Yes (row 7) | JCR property `maxItems` |
| `showDescription` | richtext | Yes (row 8) | JCR property `showDescription` |
| `childDepth` | text | Yes (row 9) | JCR property `childDepth` |
| `listFrom` | text | Yes (row 10) | JCR property `listFrom` |

## 5. Row Map
- **Row 0:** `id`
- **Row 1:** `showModificationDate`
- **Row 2:** `tagsMatch`
- **Row 3:** `linkItems`
- **Row 4:** `orderBy`
- **Row 5:** `parentPage`
- **Row 6:** `sortOrder`
- **Row 7:** `maxItems`
- **Row 8:** `showDescription`
- **Row 9:** `childDepth`
- **Row 10:** `listFrom`
