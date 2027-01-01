# Designing the primary action

Use this when a user makes, changes or inspects something. Start with the object they care about. Ask what they must see while acting and what will prove that the change took effect.

## Choose the interaction

| Situation | Try first | Keep visible |
| --- | --- | --- |
| Add several small items to a group | In-place composer at the insertion point | Destination, neighboring items, next insertion point |
| Compare details with the original | Adjacent inspector on wide screens, focused sheet or page on phones | Item identity and the value being compared |
| Create something with dependencies | Dedicated workspace with a preview or running summary | Consequences of each choice, unresolved constraints |
| Resolve one short blocking decision | Compact dialog with the specific decision as its title | Affected object, consequence, safe exit |

Evidence takes priority over brevity. When the judgment depends on comparison, use the comparison row even for a short decision. Only use a dialog for a self-contained decision whose summary includes every necessary fact. Keep disputed values and access to the original beside the reason during correction. Never signal a match as a warning or default to rejection just because the action exists.

Use the product's existing patterns when they fit. Check whether the user's eyes must travel between the editor and the source. If so, avoid covering the source. On narrow screens reposition the essential context above the controls. Never require a desktop layout to understand a decision.

## Compose the active state

- Design the open state while sketching the entry point. Carry over one useful relationship such as a selected time range, a task title baseline, or a highlighted quote. Color alone cannot supply that context.
- Give the core input visual priority. For quick creation, start with an editable object name. Group short metadata such as owner and date beside it when space permits. Use visible labels and readable values. Reveal optional notes on demand if they rarely affect the decision. Keep required fields and high-impact choices immediately discoverable.
- Inherit safe context like the chosen project or selected date. Show defaults and make them editable. Leave consequential unknowns unset. Distinguish creation from editing in the commit verb. Examples include 「予約を作成」 and 「変更を保存」.
- Use spacing, type and alignment to distinguish content, settings and commitment. Inspect the editor by itself. If every field has the same visual weight, identify which choice drives the others and rebuild the hierarchy around it.
- After success show the changed object where it belongs. If a filter hides it, explain where it went and offer a way to reveal it. Keep the user's filter unless they ask to change it. Ensure feedback clears or can be dismissed without covering actions.
- Avoid moving the viewport away from ongoing work just to showcase an animation. Animate only when the origin and destination are understandable. For an offscreen destination use a named confirmation with a way to locate the item. Preserve meaning with reduced motion.

## Save outcomes

Keep the object identity, scope and draft through the entire attempt. Apply these rules independently of motion.

- Pending: show 「保存中」, guard every submission path against repeats, including Enter. Closing the UI does not cancel a write. Use server-supported idempotency where available.
- Confirmed failure with no write: retain values and focus the correction. Retry only after correction or when safe. Explain permission failures without a futile retry.
- Unknown outcome, including timeout after dispatch: show 「保存結果を確認中」 and block resubmission. Reconcile by operation ID or authoritative record. If committed, show that result once. Only retry after definitive non-commit. If unverifiable, preserve the draft and offer status checking or support. A stale read is insufficient.
- Confirmed success: follow the placement rule above. Check sibling records and ignore stale responses for other objects.

## Japanese input

Prefer a multiline textarea with native Enter for newlines and a visible send button. For shortcuts, track compositionstart and compositionend on the editor and guard keydown before preventing defaults or dispatching:

    if (composing || e.isComposing || e.keyCode === 229) return
    if (e.key === "Enter" && (e.metaKey || e.ctrlKey) && !e.repeat) {
      e.preventDefault()
      requestSend()
    }

Use 229 only as a legacy fallback. Route all sends through one guarded handler. Prevent implicit form submission from bypassing it. Check conversion confirmation, newline and deliberate send separately with a real IME.
