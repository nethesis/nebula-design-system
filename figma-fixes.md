# Figma fixes

Changes to make in the [Nebula Figma file](https://www.figma.com/design/ZRZzzlqb9GfB9Xdz6iGufh/Nebula-Design-System)
so that it agrees with this guide. Remove an item once it is done.

## Text to correct

- [ ] **Writing guidelines** page, *Writing guidelines 2*, Labels: "Do not include instructions in
  the label" needs the exception `Confirm new password`.
- [ ] **Writing guidelines** page, *Writing guidelines 2*, Placeholder: "Use placeholders only to
  show an example or expected format" and "Avoid instructional sentences inside the field" are too
  strict. A placeholder can also say what to do, such as `Filter <objects>`.
- [ ] **Writing guidelines** page, *Writing guidelines 2*, Validation messages: for an empty
  required field, allow `Required` or a positive instruction that names what is missing
  (`Enter a username`, `Select a language`).
- [ ] **Empty state** page, *Empty state_writing-guidelines*: the example "Threat shield DNS is
  disabled" becomes "Threat Shield DNS is disabled". Check other occurrences of "Threat shield" in
  the file.
- [ ] **Modal** page, *modal_guidelines*: the example `Speed dial “Jenny Wilson” will be deleted.`
  loses the quotes: `Speed dial Jenny Wilson will be deleted.`
- [ ] **Toast Notification** page, *Toast Notification_Guideline and use cases*: the Italian
  example "La segreteria per l'interno 101 è stata attivata" becomes "… è stata abilitata"
  (Enable is *Abilita*, not *Attiva*).
- [ ] **Toast Notification** page, *Toast Notification_Guideline and use cases*: "Toast
  descriptions do not require a final period" becomes "Omit the final period when the description
  is one short sentence; use normal punctuation when it has more sentences", as on the Writing
  guidelines page.

- [ ] **Colors** page, *Colors documentation*: typos "sush" (such) in the Text token description,
  and "Emerald /500" (Emerald/500) in the NethVoice Product Primary table.

- [ ] **Spacing and border** page, *Border radius* table: the names follow Tailwind 3 (`Rounded sm`,
  `Rounded`, `Rounded md`…), while the variables follow Tailwind 4 (`rounded-xs` 2 px,
  `rounded-sm` 4 px, `rounded-md` 6 px…). Rename the rows as the variables.

- [ ] **Semantic colors** variables, descriptions copied from other tokens:
  - the Favicon and Placeholder tokens of NethSecurity, NethVoice, NethLink and NethService say
    "Focus … components";
  - the My Nethesis tokens mention NethService;
  - `Text/Warning` says "on rose background";
  - `Border/Ring/Toast` and the `Border/Accent` tokens say "components like InlineNotification";
  - `Text/Danger` says "on rose background", while it is the text of dangers and errors;
  - `Border/Ring/Error-focus` says "components like InlineNotification", while it is the ring of
    an input with an error;
  - `Elevation/L0`, `L2`, `L2 invert`, `L3` and `L4` say "Background color for content on S0 (es:
    cards)": S0 does not exist, "es:" is Italian, and each level has its own use (L0 the sidebar
    and the top bar, L1 the page and the drawer, each next level content on the previous one, L2
    invert the L0 color on an L1 surface); `Elevation/L1` also says "es:";
  - 29 `Surface` tokens (Rounded icon, Phone island, Toggle, Skeleton, Scrollbar, the status
    surfaces…) and the 5 `Text/Calls and status` tokens say "Icons or content not text", the
    description of the Icon tokens.

  Until Figma is fixed, `scripts/import-colors.mjs` replaces these copies in `colors.json`: with the right
  description when its meaning is known, otherwise with none.
- [ ] **Semantic colors** variables: 163 of the 251 tokens have no description, among them 52 of the
  56 `Icon` tokens, 30 of the 47 `Text` tokens and all the `Utility` tokens. The site and
  `colors.json` show the descriptions to designers and coding agents.
- [ ] **Semantic colors** variables: the `Product Primary/<product>/Focus` tokens move from shade
  200 to shade 300 in the dark theme. Shade 200 is the value of the design; shade 300 is a
  compromise with vue-components (`dark:focus:ring-primary-300`), which My Nethesis and this guide
  (`dark:focus-visible:ring-primary-300`) follow, because changing every component is not worth it
  now. Until the variables are updated, `scripts/import-colors.mjs` writes shade 300 in
  `colors.json`: remove that override afterwards.
- [ ] **Semantic colors** variables: the scrollbar tokens take the values of vue-components.
  `Surface/Scrollbar` moves from Gray/400 to Gray/500 in the light theme: Gray/400 has 2.5:1
  contrast on white, below the 3:1 of a component. `Surface/Scrollbar bg` moves from Gray/200
  (dark Gray/800) to White (dark Gray/950), the color of the top bar (`Elevation/L0`): it is the
  track of the page scrollbar, next to the top bar, and the scrollbars inside the page have a
  transparent track, so that it never differs from the surface under it. Its description becomes
  "Track of the page scrollbar, next to the top bar. The scrollbars inside the page have a
  transparent track". Until the variables are updated, `scripts/import-colors.mjs` writes these
  values in `colors.json`: remove that override afterwards.
- [ ] **Semantic colors** variables: add `Icon/Favourite hover`, Indigo/900 in the light theme
  and Indigo/300 in the dark one, the hover color of the favorite star (see the `favorite` icon),
  and give `Icon/Favourite` a description: "The favorite star, solid and outline". My Nethesis
  already uses both, as `--icon-favourite` and `--icon-favourite-hover`.
- [ ] **Elevation and shadow** page: the variables include `Elevation/L4` (gray-300, dark gray-600),
  which the page does not show.
- [ ] **Elevation and shadow** page, Shadow Dark table: the second shadow of sm, md, lg and xl is
  written `#374151` (gray-700), while the `Shadow dark/*` effect styles use `#4B5563` (gray-600)
  for both shadows, as the site does.
- [ ] **Inline notification** page: "Keep titles concise (max one line)" and "Use concise titles
  and optional descriptions with one sentence" set fixed limits. The guide asks only for a short
  title, with the details in the description, which can take more than one sentence.

## Contrast

The [Accessibility](https://nethesis.github.io/nebula-design-system/?page=accessibility) page asks
for text with a contrast of at least 4.5:1 (WCAG AA). These Text tokens don't reach it on the page
and card backgrounds (`Elevation/L1` and `Elevation/L2 invert`):

- [ ] `Text/Secondary`, dark theme: Indigo/500 is 4.5:1 on L2 invert and 4.0:1 on L1. Indigo/400
  reaches 5.9:1 on L1.
- [ ] `Text/Link/Nethesis`, light theme: Nethesis/Light blue is 3.0:1 on L2 invert.
- [ ] `Text/Placeholder`: Gray/400 is 2.5:1 on white in the light theme, Gray/500 is 4.2:1 on
  Gray/950 in the dark theme, and WCAG counts placeholders as text. Gray/500 in the light theme
  (4.8:1) would reach it; in the dark theme Gray/400 (7.9:1) is already `Text/Tertiary neutral`,
  so the placeholder would look like real text. To decide with the designer. vue-components uses
  `placeholder:text-gray-400 dark:placeholder:text-gray-500` and would change too.

## Icons to correct

- [ ] **Badge** page: the badges use `circle-check` (7) and `circle-xmark` (4). The guide does not
  use the `circle-*` icons inside a badge: `check` and `xmark` instead.

## Sizes to correct

- [ ] **Main sidebar** page, *Main sidebar + labels*: the sidebar is 300 px wide and its labels
  16 px. The guide (Layout, *App shell*) and the products use 288 px (`w-72`) and 14 px labels
  (`text-sm`).

## To complete or remove

- [ ] Guideline frames still with the template text: **Card**, **Side drawer**, **Table**,
  **Tabs**, **Toggle**, **Topbar**, **Text area**, **Notification button**, **Main sidebar**,
  **Vertical navigation**, **Phone island**, and most of **Combobox**, **Dropdown** and **Radio
  selection**. Fill them in or remove them.
- [ ] **Inline notification** page: the example "Please sign in again" becomes "Sign in again." (no
  "please" for routine instructions).
- [ ] **Toast Notification** page, *When not to use*: one cell has placeholder text (Nullam
  feugiat…) and one is cut ("In NethSecurity after t").
- [ ] **Breadcrumbs** page, *Guidelines*: the title is still "Component name".
- [ ] **Checkbox** page: "Storybook link" is a placeholder.
- [ ] **Empty state** page, *Behavior* and *Content*: the Do and Don't descriptions are still the
  template text ("This would be the description…").
- [ ] **Checkbox** and **Combobox** pages: "less than 6 options" and "more than 6 options" leave
  out exactly 6.
- [ ] **Website** text styles: remove `Website/H1` to `Website/H5`, `Website/Paragraph` and
  `UI/Button/xl website`.
- [ ] **Semantic colors** variables: rename the `Product Primary/Website and My Nethesis` group to
  `Product Primary/My Nethesis`. Until then, `scripts/import-colors.mjs` renames it on import:
  remove the rename from `RENAMED_GROUPS` once Figma is fixed.

## Questions for the designer

- [ ] **Spacing and border** page, *Focus ring*: when is the "Focus ring/2 … primary" effect style
  (shade 700) used instead of "Focus ring/2" (shade 500)? In vue-components the primary button
  uses shade 500, and shade 700 appears only on the focused card of `NeCheckboxCards` and
  `NeRadioSelection`.

## Once the writing rules live in this guide

- [ ] Replace the writing rules in Figma (Writing guidelines page and the writing sections of the
  component pages) with a short link to the corresponding section of
  https://nethesis.github.io/nebula-design-system/, so there is a single source.
