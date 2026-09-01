# Teaser Block (`teaser`)

## 1. Purpose
Renders the Teaser block with responsive layout and Universal Editor authoring.
Derived from AEM Component: `wknd/components/teaser`.

## 2. JCR Reference Content Path
- **Content Root:** `/content/wknd/language-masters/en`
- **Sample Page Path:** `/content/wknd/language-masters/en/magazine`

## 3. For another AI / LLM
- **Pick this block when:** The AEM component is `wknd/components/teaser`.
- **Do not pick when:** A simple text paragraph suffices.

## 4. Fields / options
| Field | Component | Row? | Description |
|---|---|---|---|
| `id` | text | Yes (row 0) | Optional HTML anchor ID |
| `classes` | text (hidden) | No | Root class `eds-block-teaser` |
| `jcr:title` | richtext | Yes (row 1) | JCR property `jcr:title` |
| `fileReference` | text | Yes (row 2) | JCR property `fileReference` |
| `actionsEnabled` | text | Yes (row 3) | JCR property `actionsEnabled` |
| `pretitle` | richtext | Yes (row 4) | JCR property `pretitle` |
| `titleFromPage` | richtext | Yes (row 5) | JCR property `titleFromPage` |
| `descriptionFromPage` | richtext | Yes (row 6) | JCR property `descriptionFromPage` |
| `textIsRich` | richtext | Yes (row 7) | JCR property `textIsRich` |
| `jcr:description` | richtext | Yes (row 8) | JCR property `jcr:description` |

## 5. Row Map
- **Row 0:** `id`
- **Row 1:** `jcr:title`
- **Row 2:** `fileReference`
- **Row 3:** `actionsEnabled`
- **Row 4:** `pretitle`
- **Row 5:** `titleFromPage`
- **Row 6:** `descriptionFromPage`
- **Row 7:** `textIsRich`
- **Row 8:** `jcr:description`
