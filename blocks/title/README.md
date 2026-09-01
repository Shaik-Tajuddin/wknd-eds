# Title Block (`title`)

## 1. Purpose
Renders the Title block with responsive layout and Universal Editor authoring.
Derived from AEM Component: `wknd/components/title`.

## 2. JCR Reference Content Path
- **Content Root:** `/content/wknd/language-masters/en/adventures/ski-touring-mont-blanc`
- **Sample Page Path:** `/content/wknd/language-masters/en/adventures/ski-touring-mont-blanc`

## 3. For another AI / LLM
- **Pick this block when:** The AEM component is `wknd/components/title`.
- **Do not pick when:** A simple text paragraph suffices.

## 4. Fields / options
| Field | Component | Row? | Description |
|---|---|---|---|
| `id` | text | Yes (row 0) | Authorable unique block ID (page anchor & AI target) |
| `classes` | multiselect | No | Authorable CSS variant classes (dark-tone, compact, ...) |
| `jcr:title` | richtext | Yes (row 1) | JCR property `jcr:title` |
| `type` | text | Yes (row 2) | JCR property `type` |

## 5. Row Map
- **Row 0:** `id`
- **Row 1:** `jcr:title`
- **Row 2:** `type`
