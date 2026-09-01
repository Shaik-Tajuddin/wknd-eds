# Image list Block (`image-list`)

## 1. Purpose
Renders the Image list block with responsive layout and Universal Editor authoring.
Derived from AEM Component: `wknd/components/image-list`.

## 2. JCR Reference Content Path
- **Content Root:** `/content/wknd/language-masters/en`
- **Sample Page Path:** `/content/wknd/language-masters/en/magazine`

## 3. For another AI / LLM
- **Pick this block when:** The AEM component is `wknd/components/image-list`.
- **Do not pick when:** A simple text paragraph suffices.

## 4. Fields / options
| Field | Component | Row? | Description |
|---|---|---|---|
| `id` | text | Yes (row 0) | Optional HTML anchor ID |
| `classes` | text (hidden) | No | Root class `eds-block-image-list` |
| `tagsMatch` | text | Yes (row 1) | JCR property `tagsMatch` |
| `orderBy` | text | Yes (row 2) | JCR property `orderBy` |
| `sortOrder` | text | Yes (row 3) | JCR property `sortOrder` |
| `childDepth` | text | Yes (row 4) | JCR property `childDepth` |
| `listFrom` | text | Yes (row 5) | JCR property `listFrom` |

## 5. Row Map
- **Row 0:** `id`
- **Row 1:** `tagsMatch`
- **Row 2:** `orderBy`
- **Row 3:** `sortOrder`
- **Row 4:** `childDepth`
- **Row 5:** `listFrom`
