# Writing guidelines

Rules for the text of every Nethesis user interface. Use them together with the [glossary](?page=glossary). Where a rule comes from a [vue-components pattern](https://nethesis.github.io/vue-components/), use that pattern instead of rebuilding it.

The text should help users understand what is happening, identify the affected item, know what they can or must do next, and recognize the same patterns across products.

## Principles

- **Be clear and specific.** Use plain language and name the affected item, state or action. Keep the text short without removing what users need.
- **Write from the user's perspective.** Say what users need to know, not what the system did internally.
- **Be consistent.** Use the same term for the same concept in labels, titles, descriptions and actions: see the [glossary](?page=glossary).
- **Guide users when they can act.** When users can solve a problem or continue a task, say what to do next. Never suggest an action that is not available.
- **Explain consequences.** Before a destructive or irreversible action, say what will be affected and whether it can be undone.

| Do | Don't |
| --- | --- |
| User Alice Fox has been created. | Operation completed successfully |

## Voice and tone

Be clear, direct and calm. Say what happened and what users can do. Don't joke, and avoid jargon when a plain word exists.

- **Address users directly.** Use *you* and *your* when it makes an instruction clearer. Don't write "the user" in instructions.
- **Don't blame users.** Focus on the correction, not on what users did wrong.
- **No unnecessary politeness or enthusiasm.** Don't use "please" for routine instructions, and don't celebrate routine results.
- **No questions in titles.** Use a question only when the interface really asks users to decide.

| Do | Don't |
| --- | --- |
| Enter your password | The user must enter a password |
| Enter a valid IP address | You entered an invalid value |
| Enter your password | Please enter your password |
| User created | Great! The operation was completed successfully! |
| Delete user | Are you sure you want to delete this user? |
| Cannot connect to the leader node | Oops! Something bad happened |
| You don't have permission to view this page. | Access denied: insufficient privileges |

## Capitalization

Use sentence case everywhere: page titles, buttons, labels, tabs, menu items, table headers. Capitalize only the first word and proper nouns. Keep the official capitalization of products, protocols, acronyms and technical identifiers.

| Do | Don't |
| --- | --- |
| Change password | Change Password |
| Worker node | Worker Node |

When a sentence names a specific page, menu item or tab, write it exactly as it appears in the user interface. When the same word is used as a common noun, write it in lowercase.

| Where | Do | Don't |
| --- | --- | --- |
| Name of a page | Go to Dashboard | Go to dashboard |
| Common noun | The dashboard shows the cluster status | The Dashboard shows the cluster status |

## Punctuation

- The final period depends on where the text goes, not on how long it is. End with a period the text in a place that can hold long sentences, even when it is one short sentence: the descriptions of pages, drawers, modals, cards, form sections and empty states, the descriptions of notifications, both toast and inline, the tooltip of a form field when it is a sentence, and body text.
- Don't use a period where space is limited: helper text, validation messages, the descriptions of the options of radio buttons, checkboxes, toggles and selectable cards. When a helper text has two sentences, which is rare, end both with a period.
- Don't use a period in text that works as a label: titles, labels, buttons, tabs, badges, placeholders, table cells, the tooltip of an icon button, such as those in the top bar, and the tooltip of a form field that only names something, such as `Hostname of the node`.
- Don't end labels with a colon.
- Use the ellipsis character `…`, not three dots. Use it only for text that is in progress (`Loading…`).
- Use straight quotes around names the user must type: `Type 'Alice Fox' to confirm`. Don't put quotes around object names elsewhere.

| Where | Do | Don't |
| --- | --- | --- |
| Validation message | Enter a positive integer | Enter a positive integer. |
| Helper text | Use lowercase letters, digits and hyphens | Use lowercase letters, digits and hyphens. |
| Tooltip of an icon button | Delete user | Delete user. |
| Description of an empty state | Try changing your search filters. | Try changing your search filters |
| Description of a toast | User Alice Fox has been created. | User Alice Fox has been created |

## Style

- **Prefer active voice** for instructions and actions. Passive voice is fine when the affected object matters more than who acted: `User Alice Fox has been created.`
- **Name the affected item when it helps.** Keep titles short and reusable, and put the name in the description. Don't repeat the name when the context already makes the item clear.
- **Limit technical language** to what users need to understand or solve the problem. Explain a term on first use when the audience may not know it. Don't show implementation details or error codes as the main message (see [Error messages](#error-messages) for server messages).

## Titles and descriptions

Titles:

- Keep them short and scannable. Say the state, result, problem or action.
- Include the type of the affected item when it makes the message clearer.
- Don't repeat what the surrounding context already shows, and don't use a generic title when the task or state is known.
- Use an action for dialogs (`Delete user`) and a result or state for notifications (`User created`).

Descriptions:

- Add what the title doesn't say: the affected item, the cause (only when it is known and reliable), the consequences, what to do next.
- Give instructions only when users can follow them.
- Keep one main idea per sentence. Use more sentences when the cause, the consequence and the fix all need explaining.

## Buttons and actions

Start with a verb and name the object when the context is not obvious. Keep labels short, usually one to three words. The confirmation button repeats the verb of the title.

| Do | Don't |
| --- | --- |
| Create user | New, OK, Yes |
| Export to PDF | Confirm, Submit |

Use the [glossary](?page=glossary) verbs: **Create** a new object, **Add** an existing one, **Edit**, **Delete**, **Remove** from a list, **Uninstall** an application.

Recurring actions:

- **Cancel** abandons an unfinished action. **Close** dismisses information with no pending changes.
- **Back** returns to the previous page or view. **Previous** and **Next** move between the steps of a wizard.
- At the end of a flow, name the final action (`Install`, `Configure`, `Create`, `Save`) instead of `Done`.

For links and buttons that take the user somewhere else:

- **Go to** `<page>` navigates to another page of the same product: `Go to Dashboard`, `Go to Settings`.
- **Open** `<site>` opens an external website in a new tab: `Open Wikipedia`.

| Do | Don't |
| --- | --- |
| Go to Settings | Open Settings |
| Open Wikipedia | Go to Wikipedia |

A label is usually a verb and an object, but a few labels are shorter because the context already makes the action clear.

- **The button that confirms a drawer or a modal** repeats only the verb of the title, because the title already names the object: the drawer `Create user` ends with `Create` (`Crea`), the modal `Delete user` with `Delete` (`Elimina`). An edit drawer ends with **Save** (`Salva`): the drawer `Edit user` ends with `Save`.
- **Details** (`Dettagli`), with the eye icon, opens the page of the object from a table row or a card. The row or the card already shows which object it is. Add the object name for screen readers, after the visible label: "Details Alice Fox". Use `Show details` only for content that opens in place.
- **Actions in the dropdown menu of a row or a card** omit the object, because the menu belongs to that row or card: `Edit` (`Modifica`), `Delete` (`Elimina`). The confirmation that follows names the object, as in the title `Delete user`.

| Where | Do | Don't |
| --- | --- | --- |
| Drawer *Create user* | Create | Create user |
| Modal *Delete user* | Delete | Delete user |
| Drawer *Edit user* | Save | Edit user, Save changes |
| Row or card | Details | View, See details, View details |
| Menu of a row or a card | Edit, Delete | Edit user, Delete user |

Icon buttons need a tooltip, and screen readers read the same text. Describe the action, not the icon: a short verb phrase, naming the item when the context doesn't, with no final period. Common icon buttons, whose icon is clear wherever it appears, need no tooltip, only the text for screen readers: the menu of a row or a card (ellipsis), the chevron that opens a menu or expands a section, and the X that closes a modal, a drawer or a notification.

| Do | Don't |
| --- | --- |
| Delete user | Trash |
| Copy phone number | Click here |
| No tooltip on the X that closes a modal, only `Close` for screen readers | Tooltip `Close` on the X of a modal |

## Forms

From the [*New password form*](https://nethesis.github.io/vue-components/?path=/story/patterns-new-password-form--standard) and [*Create item drawer*](https://nethesis.github.io/vue-components/?path=/story/patterns-create-item-drawer--standard) patterns.

- **Labels** are nouns that name the information or setting, not the way to enter it: `Username`, `Language`, `Admin password`. Use the same terms as the table columns and the detail views. A label can be a short instruction when a noun would be unclear, as in `Confirm new password`.
- **Helper text** says how to fill in the field: the expected format, the allowed values, the requirements. Show the requirements before an error happens, and keep it true both when the field is empty and when it is filled.
- **The tooltip of a field**, on the info icon next to the label, says what the field represents, or gives short background: what a term means, what the setting changes. Keep it to a short phrase or one to three sentences. Never put in a tooltip what users need to fill in the field: it stays hidden until they hover or focus the icon.
- **Placeholders** show an example or the expected format (`e.g. name@example.com`), or say briefly what to do (`Filter users`). Never use a placeholder instead of a label.
- **Validation messages** are either a simple instruction that says how to fix the value (`Enter a valid email address`) or a clear statement of what is wrong, without an imperative (`This name is already in use`, `Passwords do not match`). Don't blame users, and don't use `Invalid value` when the requirement is known. After a failed validation, the focus moves to the first invalid field: see [Accessibility](?page=accessibility#keyboard-and-focus).
- Mark optional fields, not required ones. When a required field is empty, say `Required`, or give a positive instruction that names what is missing: `Enter a username`, `Select a language`, `Enter an integer number`.

Helper text and tooltip of a hostname field:

| Do | Don't |
| --- | --- |
| Helper text: `Use lowercase letters, digits and hyphens` | Helper text: `The name of the node in the cluster and in the alerts` |
| Tooltip: `The hostname identifies the node in the cluster and in the alerts.` | Tooltip: `Use lowercase letters, digits and hyphens.` |

Validation messages:

| Do | Don't |
| --- | --- |
| Enter a valid email address | Wrong input |
| This name is already in use | Name conflict |
| Password must contain at least 8 characters | Invalid value |
| Passwords do not match | You entered two different passwords |

## Page header

From the [*Table page* pattern](https://nethesis.github.io/vue-components/?path=/story/patterns-table-page--standard).

- Title: the name of the page in the menu, so users recognize where they are. For a list, it is usually the plural object (`Users`).
- Description: one sentence that says what the page shows or is for. For a list, a good pattern is `List of <objects>, including <main attributes>.` It is optional: leave it out when the title says it all, as for `Dashboard` or `Settings`, rather than repeating the title or listing what the page contains.
- Primary action: `Create <object>`. Where it goes is in [Layout](?page=layout#page-header).
- Text filter placeholder: `Filter <objects>`.

| Where | Do | Don't |
| --- | --- | --- |
| Description of a list | List of users, including role and status. | This page shows the users. |
| Page whose title says it all | No description | Data retention, automatic check-out and tablet. |

## Table filters

From the [*Table page* pattern](https://nethesis.github.io/vue-components/?path=/story/patterns-table-page--standard) and My Nethesis. A table can have a text filter, some dropdown filters and a date range filter. A filter can have a default value: for example, a status filter that shows only the active users when the page opens.

- **Reset** brings filters back to their default values. Use it in every case except the two below, even when all the defaults are empty.
- **Clear** empties a selection or a text. Use it only inside a single dropdown or date range filter that has nothing selected by default, and when the only filter of a table or a collection is a text filter: there, resetting means emptying, and "Clear" says it better.

| Applies to | Label | Italian |
| --- | --- | --- |
| All the filters of a table, from the toolbar or the empty state | Reset filters | Reimposta filtri |
| One dropdown or date range filter that has something selected by default | Reset selection | Reimposta selezione |
| One dropdown or date range filter that has nothing selected by default | Clear selection | Azzera selezione |
| The only filter of a table or a collection, a text filter, from the empty state | Clear filter | Azzera filtro |
| The clear button of the text filter (screen readers only) | Clear search | Azzera ricerca |

The label of a dropdown filter names the data category, with a noun and the same term used in the table. Keep its options parallel in grammar and level of detail. The label of a date range filter names the date that it filters, with the term of the table column. Name its presets as in [Numbers, dates and units](#numbers-dates-and-units).

| Where | Do | Don't |
| --- | --- | --- |
| Table with several filters | Reset filters | Clear filters |
| Dropdown filter with something selected by default | Reset selection | Clear selection |
| Dropdown filter with nothing selected by default | Clear selection | Reset selection |
| Date range filter with nothing selected by default | Clear selection | Clear dates |
| Table with only a text filter | Clear filter | Reset filters |
| Collection with only a text filter | Clear filter | Clear filters |
| Label of a dropdown filter | Company | Filter by company |
| Label of a dropdown filter | Status | Select status |
| Label of a date range filter | Creation date | Filter by date |

## Empty states

From the [*Empty state* pattern](https://nethesis.github.io/vue-components/?path=/story/patterns-empty-state--no-items). Pick the case that matches the situation.

| Case | Title | Description | Action |
| --- | --- | --- | --- |
| Nothing created yet | No users configured | (Optional) | Create user |
| Nothing to show, nothing to create | No voicemail messages | You currently have no voicemail messages. | none |
| Items will appear over time | No notifications yet | (Optional) | none |
| Filters match nothing | No users found | Try changing your search filters. | Reset filters |
| The only filter, a text filter, matches nothing | No users found | Try different or fewer words. | Clear filter |
| Feature turned off | Threat Shield DNS is disabled | Say how to enable it, if users can. | The action that enables it, if any |
| No permission | Restricted page | It seems that you don't have the necessary permissions to view this page. | Go to Dashboard |

- Title: the state, not the component, with the plural of the object. No instructions in the title.
- Description: the reason or the next step, without repeating the title. It can stay informative when there is nothing to do.
- Action: a short verb phrase, only when there is a meaningful next step.

## Modals

From the [*Delete item modal* pattern](https://nethesis.github.io/vue-components/?path=/story/patterns-delete-item-modal--standard).

- Title: an action for decisions and tasks (`Delete user`, `Perform factory reset`), a noun for information (`Connection details`). No questions, consequences or instructions in the title.
- Description: what the title doesn't say. Name the affected item, explain the consequences of destructive actions and say whether they can be undone.
- Buttons: the main button repeats the verb of the title (`Delete user` → `Delete`, `Perform factory reset` → `Reset`). Add `Cancel` when there is an unfinished action to abandon. A modal that only informs has a single `Close` button.

| Do | Don't |
| --- | --- |
| Delete user | Are you sure? |
| Download configuration | Confirm action |
| Connection details | Important information |

### Delete confirmation

- Title: `Delete <object type>`.
- Description: name the object and say what happens: `User Alice Fox will be permanently deleted.` Add the side effects, if any: `Their personal files will be deleted too.`
- Buttons: `Delete` (danger) and `Cancel`.
- When deletion has consequences beyond the object itself, for example it destroys data, removes many objects or breaks something that depends on it, ask the user to type the name: `Type 'Alice Fox' to confirm`. Don't ask it for routine deletions.

### Delete and destroy confirmation

In products where "Delete" is a soft delete, such as My Nethesis, the deleted object is kept and can be restored, and "Destroy" deletes it for good, soft-deleted or not (see [Destroy](?page=glossary#term-destroy) in the glossary). Only staff users, of the owner organization, see the soft-deleted objects and the Restore and Destroy actions. For the other users, Delete is final.

- Delete (soft delete): for the user it is a deletion like any other, so follow Delete confirmation, including when to ask to type the name. The description says what stops working. Don't say that the object can be restored, and don't say that it is deleted permanently: `System Server01 will be deleted. It will no longer receive updates, and you won't be able to request support for it.`
- Destroy: as in Delete confirmation, with the title `Destroy <object type>` and a `Destroy` (danger) button. Say that it cannot be undone: `Customer Acme will be permanently destroyed, with its users and systems. This cannot be undone.` Ask to type the name when it destroys other objects too.

## Notifications

### Error messages

From the [*Inline error notification* pattern](https://nethesis.github.io/vue-components/?path=/story/patterns-inline-error-notification--network-error).

- Title: `Cannot <verb> <object>`, for example `Cannot save phonebook contact`. Keep it specific even when the cause is unknown.
- Description: the cause and what to do: `Network error. Check your connection and reload the page.`
- Use `Something went wrong.` as description only when the cause is really unknown.
- Server errors, by kind:
  - **About a field**: the field shows a text from an i18n key built from the server message. A missing key shows as the key itself, which tells the developer what to add.
  - **About the state of an object, with no field**, such as `customer is already suspended`: show the server message as it is, with a capital first letter. These messages are rare, in English only and can hold names or numbers, so a key does not fit them; the server writes them for the user, by these rules. If one comes up in normal use, give it a field or check it in the interface first.
  - **Network errors and server faults (5xx)**: a fixed text in every language, never the server message, which can hold internal details.

| Do | Don't |
| --- | --- |
| Email address already in use. Enter another one. | email already exists |
| Network error. Check your connection and reload the page. | Network Error |
| Something went wrong. | failed to query organizations: connection refused |

### Success notifications

From the [*Success toast notification* pattern](https://nethesis.github.io/vue-components/?path=/story/patterns-success-toast-notification--item-created).

- Title: say concisely what happened, in the past tense, without names or articles. For changes to an object, a good pattern is `<Object> created`, `<Object> updated`, `<Object> deleted`.
- Description: add the details the title leaves out, such as which object or what happens next. For changes to an object, a good pattern is `<Object type> <name> has been created.`
- For several objects without a name: `Voicemail has been enabled for the selected users.` When the number matters: `8 users have been imported from the CSV file.`
- Don't show a toast for actions whose result is already visible on the page.

### Inline notifications

Keep the title short, and give the details in the description. Say clearly what to do when the notification reports a problem or a required step.

## Numbers, dates and units

- Format numbers and dates for the user's language.
- Put a space between a number and its unit: `10 GB`, `30 s`.
- Use the 24-hour clock in Italian.
- Don't ask users to type a date or a time in a given format, such as `dd/mm/yyyy`. Use a date field (NeDatePicker), which shows them in the user's language.
- Name a preset period, in a date field or in a date range filter, after its length or its calendar unit: `Today`, `Last 7 days`, `Last 30 days`, `This month` (`Oggi`, `Ultimi 7 giorni`, `Ultimi 30 giorni`, `Questo mese`). A period of the last days includes today.

| Do | Don't |
| --- | --- |
| Last 7 days | Past week |
| Last 30 days | Last month |
| This month | Current month |

## Text for translation

Every text of the interface is translated. Write it so that translators can work on it, and so that a change in the code or in a label doesn't require changing the translations.

- **Put values in parameters.** A value that is not text to translate, such as a number, a size, a minimum length, a name or an address, goes in the text as a parameter, never written into it: `Password must contain at least {min} characters`. Translators can't change or mistype the value, and when it changes in the code, no translation has to change.
- **Link the labels you name.** A text that names another element of the interface, such as a button, a menu item, a filter or a page, links that element's label instead of repeating its words. When the label changes, every text that names it changes too, in every language. Link the label as the interface shows it, without changing its case (see [Capitalization](#capitalization)).
- **Keep parameters and links in the translation.** Translate the text around them, and don't translate, rename or remove a parameter or a link.

| Do | Don't |
| --- | --- |
| Password must contain at least {min} characters | Password must contain at least 8 characters |
| Then choose *Change manager* again (with *Change manager* linked to the button's label) | Then choose Change manager again (with the label copied) |
| La password deve contenere almeno {min} caratteri | La password deve contenere almeno {minimo} caratteri |

## Italian translation

Verbs:

- Use the informal imperative (*tu*) for the verb that names an action or speaks to the user: buttons, menu items, links, titles of dialogs and drawers, tooltips of icon buttons, instructions in helper texts and messages. `Crea utente`, `Inserisci`, `Seleziona`, `Controlla`. Don't use the formal form (`Inserisca`).
- Use the infinitive only where Italian grammar needs it: after `Impossibile`, after `per`, and after another verb (`Prova a modificare`, `Puoi scaricare`). A label is never an infinitive: `Scarica`, not `Scaricare`.
- A title that describes an operation in progress is a noun, not a verb: `Restoring {app} to {node}` is `Ripristino di {app} su {node}`.

| Do | Don't |
| --- | --- |
| Crea utente | Creare utente, Crei utente |
| Mostra meno | Mostrare meno |
| Digita 'Alice Fox' per confermare | Digitare 'Alice Fox' per confermare |
| Ripristino di WebTop su Nodo 1 | Ripristinando WebTop su Nodo 1 |

Other rules:

- Keep the English capitalization: sentence case. Write the name of a page, menu item or tab exactly as its Italian label: `Vai alla Dashboard`, `Vai alle Impostazioni`. Translate **Go to** as *Vai a* and **Open** as *Apri*.
- Don't translate the terms marked *Keep in English* in the [glossary](?page=glossary). Translate everything else, including `Download` (`Scarica`) and `Upload` (`Carica`).
- For notifications about an object, use the definite article: `L'utente <name> è stato creato.`, `La regola <name> è stata eliminata.`
- Patterns to reuse:

| English | Italian |
| --- | --- |
| Cannot save phonebook contact | Impossibile salvare il contatto della rubrica |
| User created | Utente creato |
| User Alice Fox has been created. | L'utente Alice Fox è stato creato. |
| User Alice Fox will be deleted. | L'utente Alice Fox verrà eliminato. |
| Type 'Alice Fox' to confirm | Digita 'Alice Fox' per confermare |
| No users found | Nessun utente trovato |
| Try changing your search filters. | Prova a modificare i filtri di ricerca. |
| Go to Dashboard | Vai alla Dashboard |
| Open Wikipedia | Apri Wikipedia |
| Cancel | Annulla |
