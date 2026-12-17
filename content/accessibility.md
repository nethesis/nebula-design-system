# Accessibility

Nethesis user interfaces follow the [Web Content Accessibility Guidelines (WCAG) 2.2](https://www.w3.org/TR/WCAG22/)
at level AA. This page doesn't repeat them: it lists the choices that Nebula makes to meet them.
The components of [vue-components](https://nethesis.github.io/vue-components/) already handle
keyboard use, focus and screen readers. These rules matter when you combine components, write
your own markup or build with another stack.

## Color and contrast

- **Text has a contrast of at least 4.5:1** with its background, in both themes. Take its color
  from a Text token of the [Colors](?page=colors) page: the neutral, danger, warning and product
  link tokens reach 4.5:1 on the page and card backgrounds, `Elevation/L1` and `Elevation/L2 invert`.
- **Don't dim text with opacity**, such as `text-gray-900/60` or `opacity-70`: its contrast then
  depends on the background behind it and can't be checked once for the token. Use a lighter Text
  token instead. Opacity is only for disabled controls (`disabled:opacity-50`), which WCAG doesn't
  require to meet a contrast ratio.
- **A soft-deleted item is not disabled**: an item that is deleted but kept, so that it can be
  restored, as in My Nethesis, where only staff users see it. Neither is an item that is turned
  off, such as a disabled rule. Its row still has actions, such as restore or destroy, and its
  text is still read. Don't dim it with opacity: use the `Text/Tertiary neutral` token for its
  text and `Icon/Tertiary neutral` for its icons, and say its status in the status column, such
  as `Deleted` with its icon.
- **The placeholder is not enough**: `Text/Placeholder` is lighter than the other Text tokens.
  Never put information only in a placeholder (see [Forms](?page=writing-guidelines#forms)).
- **Color is never the only signal.** A status also has a text: show it as its icon followed by
  its label, such as in a status column, a details page or a card. Use a badge only in two
  cases. The first is a status next to the name of an object, in the same cell or line, such as
  `Never logged in` next to the name of a user in a table. The second is the severity of an alert
  (`Critical`, `Warning`, `Info`). A notification has an icon and a title, a field with an error
  has its validation message, not just a red border.

| Where | Do | Don't |
| --- | --- | --- |
| Less important text | `text-gray-600 dark:text-gray-400` | `text-gray-900/60`, `opacity-70` |
| Status | The `Expired` icon and label in the Status column; a `Never logged in` badge next to the name of a user; a `Critical` badge in the Severity column of alerts | A red dot alone; an `Expired` badge in the Status column |
| Soft-deleted row | `Text/Tertiary neutral`, with the `Deleted` status | `opacity-50` |

## Keyboard and focus

- **Everything works with the keyboard.** An action is a button or a link, never a click handler
  on a `div`, a `span` or a table row. When a whole row or card opens something, its main
  action is also a button or a link inside it, such as **Details**.
- **A link has an address.** `NeLink` renders an `<a>`, which the keyboard skips without an
  `href`: give it the `href` of the page it opens. For an action that opens a modal or a
  drawer, or runs something, use a button (`NeButton` with `kind="tertiary"`).
- **The focus ring is always visible.** Don't remove the outline or the ring of an interactive
  element without the focus ring of [Spacing and border](?page=spacing-and-border) in its place.
- **Modals and drawers keep the focus inside** while they are open, close with Esc and give the
  focus back to the element that opened them. `NeModal` and `NeSideDrawer` already do it: use them
  instead of your own overlay.
- **A failed validation moves the focus to the first invalid field**, so that keyboard and screen
  reader users reach the error at once. Use `focusElement` of `@nethesis/vue-components`, as in the
  [*Create item drawer* pattern](https://nethesis.github.io/vue-components/?path=/story/patterns-create-item-drawer--standard).

## Pointer and touch

- **A target is at least 24 × 24 px** (WCAG 2.5.8), such as an icon button with a 16 px icon and
  `p-1`. Bigger is better where there is room: fingers need about 44 px.
- **A control does the same with every input.** A click, a tap, the keyboard and a screen reader
  get the same result: users can't predict a control that changes with the input, and screen
  readers on phones send taps.
- **A control that shows on hover also shows with the focus**, and its action is also somewhere
  that touch screens reach, such as the menu of the row. While hidden, it takes no clicks. For
  example, the star of an object that is not a favorite appears when the pointer is on its row,
  and the row menu has **Add to favorites**.

## Screen readers

- **Every form field has a visible label**, linked to the field: the `label` prop of the `Ne*`
  input components. A placeholder is never a label.
- **An icon button has an accessible name** that matches its tooltip, when it has one, as in
  [Buttons and actions](?page=writing-guidelines#buttons-and-actions). An icon next to a text is
  decoration: hide it from screen readers with `aria-hidden="true"`.
- **An icon whose tooltip shows data**, such as the notes of an object, is named after what it
  shows (`Notes`), not after the data. Keep the tooltip short: crop long text, at 10 lines for
  notes, and show it in full in the page of the object.
- **The accessible name includes the visible text**, best at its start, so that people who use
  voice control can say what they see. An `aria-label` replaces the text of the element: don't
  put one on a link or a button that already shows text, such as `3 active alerts`. To add
  context, put hidden text after the visible one, as for **Details**.
- **Text for screen readers only is translated** like the visible text. The `Ne*` components take
  it from props that end in `Label`, such as `closeAriaLabel`, with English defaults: pass them in
  the language of the interface.
- **The page language follows the interface**: when the user changes language, update the `lang`
  attribute of the `html` element, so that screen readers read Italian with an Italian voice.
