# Image Block (`image`)

## 1. Purpose
Renders the Image block with responsive layout and Universal Editor authoring.
Derived from AEM Component: `wknd/components/image`.

## 2. JCR Reference Content Path
- **Content Root:** `/content/wknd/language-masters/en`
- **Sample Page Path:** `/content/wknd/language-masters/en/faqs`

## 3. For another AI / LLM
- **Pick this block when:** The AEM component is `wknd/components/image`.
- **Do not pick when:** A simple text paragraph suffices.

## 4. Fields / options
| Field | Component | Row? | Description |
|---|---|---|---|
| `id` | text | Yes (row 0) | Optional HTML anchor ID |
| `classes` | text (hidden) | No | Root class `eds-block-image` |
| `fileReference` | text | Yes (row 1) | JCR property `fileReference` |

## 5. Row Map
- **Row 0:** `id`
- **Row 1:** `fileReference`
