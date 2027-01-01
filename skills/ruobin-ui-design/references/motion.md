# Motion and interaction

## Make the focal object move

Default to a perceptible opening gesture that previews what the user can change. Then respond immediately to the first real action and let its result settle into place. Aim for a recognizable connection between the two. A site with a page fade and button hover alone needs another pass. Choose one sequence suited to the product. The suggestions below are starting points, not personal votes.

| Activity | First view, once | Interaction and result |
| --- | --- | --- |
| Analytics | Keep the plot readable. Trace a selected route once or settle a comparison band between two labeled observations. | Tap another mark. Move its locator, update the labeled detail immediately and keep all plotted heights accurate. |
| Chat | Let a highlighted source edge extend beside the first answer. In an empty thread let the composer settle into position. | On send place the actual question in the thread. On citation selection carry the same edge into the passage. Keep a reader's scroll position. |
| Work | Let the active row content settle 12px into its reserved position as its group background expands. Keep targets stationary. | Expand the insertion point into an editor. On save settle the real row into its sorted position. Use a local cue if it moves offscreen. |
| Approval | Let the two amount blocks converge 8px each onto their shared baseline once. Reserve space, keep numbers readable and finish immediately on input. | Open the reason field below the figures. Only after confirmation replace the pending state with the recorded status. |
| Demo or LP | Stage a brief transformation of the product itself, for example a phrase separating into editable timeline segments. | Let the first tap take over immediately. Scrubbing changes the linked preview. Leave a clear replay or reset when useful. |

Watch at normal speed without a pointer. Can you name the object and its destination without replay? If only a hairline changed, give the object itself a visible transition. If arriving late, the first tap should still produce a distinctive response. Never use pixel coverage as a pass threshold.

## Timing and implementation

- Start with content visible and usable. Animate an existing detail around it. Try 320–480 ms on first view, or 600–900 ms for a product demonstration. Keep recurring workspaces quieter. Do not replay entrances on every render, filter or history return.
- On expressive pages a slow ambient change can maintain life after the opening when tied to the subject. Keep it local, provide pause for continuous automatic motion, stop when hidden and disable with reduced motion. Never simulate active users, live data, loading or typing. Keep reading surfaces still.
- Use [motion tokens](tokens.json) or existing project timings. Prefer transform and opacity for visual layers. Apply movement to the cue, keeping the hit area stable. A thin rule alone is insufficient for work or approval. Example for a secondary selection underline inserted on first view, with the final state as the base style:

```css
.selection-rule { transform-origin: left center; }
@keyframes ru-draw { from { transform: scaleX(.12); } to { transform: scaleX(1); } }
@media (prefers-reduced-motion: no-preference) {
  [data-first-view]:not([data-motion="off"]) .selection-rule {
    animation: ru-draw var(--ru-motion-entry, 420ms) var(--ru-ease-out, ease-out) both;
  }
}
```

Set both attributes on the same container. Clear first-view on interaction or exit. Do not toggle it for subsequent selections. In static contexts render the final state directly.

- As starting points, use 100–160 ms for press feedback, 150–220 ms for selection and 180–260 ms for panels. Ease out on entry. Direct manipulation follows the pointer immediately. Cancel superseded effects. Repeated input should land on the last choice without waiting.
- Keep numerical truth available immediately. Preserve shared axes and units. If the metric or scale changes, replace the marks and legend together with a short fade. Do not interpolate between unrelated values. Retain date, filters, drafts and conversation scope.
- For dense touch charts, distinguish horizontal tracking from vertical page scroll. Allow tap and separate previous/next controls. Provide keyboard equivalents, a visible focus mark and a return path. When a modal closes, restore focus to its trigger.
- Respect the system motion preference and any explicit opt-out. A static cue must carry the same information. Test rapid input, pointer release, keyboard operation, closing and reopening, and motion disabled. Report browser width and input method accurately. A desktop pointer test does not verify touch physics or a software keyboard.

## Specify the static endpoint first

For each transition choose a trigger, persistent cue, interruption rule and focus destination. Use the motion to direct attention to the change.

| Event | Persistent endpoint | Interruption and reduced motion |
| --- | --- | --- |
| Change selection A → B → A | Outline, matching label and updated detail for the last A | Use request identity even when the key repeats. Ignore stale read results. Switch directly with motion off. |
| Open and close a detail | Named object and visible close action, then original selection | Cancel pending entrance on close. Restore focus to a surviving neighbor if the trigger disappears. |

For writes follow [save outcomes](flows.md#save-outcomes). Keep status independent of animation events.

Test with reduced motion enabled before load and switched during interaction. Cover CSS, scripted animation, chart libraries and smooth scrolling. Never gate completion on transitionend. Pause a sequence midway, interrupt it and check for stale overlays, stolen focus and duplicate announcements.
