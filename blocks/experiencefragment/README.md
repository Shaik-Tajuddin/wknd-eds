# Experiencefragment Block (`experiencefragment`)

## 1. Purpose
Renders AEM Experience Fragments as WKND-style **contributor cards** (circular portrait, name, occupation, social actions) with responsive group layout and interaction behaviors.
Derived from AEM Component: `wknd/components/experiencefragment` (contributor style).

## 2. JCR Reference Content Path
- **Content Root:** `/content/wknd/language-masters/en/about-us`
- **Sample XF:** `/content/experience-fragments/wknd/language-masters/en/contributors/kumar-selveraj/master`

## 3. For another AI / LLM
- **Pick this block when:** The AEM component is `wknd/components/experiencefragment` used as a contributor (or similar) XF.
- **Do not pick when:** A simple text paragraph or standalone image/title is enough.

## 4. Fields / options
| Field | Component | Row? | Description |
|---|---|---|---|
| `id` | text | Yes (row 0) | Optional HTML anchor ID |
| `classes` | text (hidden) | No | Root class `eds-block-experiencefragment` |
| `fragmentVariationPath` | aem-content | Yes (row 1) | JCR XF path; used to hydrate when portrait/name are empty |
| `image` | reference | Yes (row 2) | Portrait image |
| `nameText` | text | Yes (row 3) | Contributor name |
| `occupation` | text | Yes (row 4) | Role / occupation line |
| `socials` | text | Yes (row 5) | `Label\|url` lines or HTML links |
| `summary` | richtext | Yes (row 6) | Optional short bio |

## 5. Row Map
- **Row 0:** `id`
- **Row 1:** `fragmentVariationPath`
- **Row 2:** `image`
- **Row 3:** `name` / `nameText`
- **Row 4:** `occupation`
- **Row 5:** `socials`
- **Row 6:** `summary`

## 6. Behaviors
- Adjacent cards auto-group into a responsive CSS grid
- Portrait fade-in on load; yellow ring on card hover
- Social icons: hover highlight, keyboard focus, hash-link press feedback + `experiencefragment:social` event
- Scroll-in reveal (disabled when `prefers-reduced-motion`)
- If only XF path is authored, decorate attempts `.plain.html` / local AEM author hydrate
