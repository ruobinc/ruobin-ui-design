# Scenario checks

Use the closest scenario as a functional check. These are examples and implementation hypotheses. They do not establish additional personal preferences.

## Sales analytics

「今月の売上と前月との差を、販売経路別に確認したい」

- Lead with the amount, comparison basis and trend. Keep each channel's hue stable across all views. Use solid and dashed lines with direct period labels. For bars, use paired positions and labels. A current-series gradient must not suggest another metric.
- Use the last complete reporting day in the dataset's timezone. For a cutoff of May 15, compare May 1–15 with April 1–15. If the prior month is shorter, compare through the last shared day and label any remaining current days separately. Honor specified fiscal, trading-day or full-month definitions and display actual coverage. Never silently fill missing days with zero.
- Switch from all channels to EC. Verify the KPI, chart, accessible summary and detail refer to the same period and subset. Check a zero baseline and distinguish missing data from zero.
- At phone width, select a point by touch and read the exact value without hover. Keep context when returning from detail.

## AI conversation

「資料を要約し、元の会話を開き直して追記したい」

- Make a long Japanese answer readable with headings and lists. Allow a wide code block to scroll locally. Keep draft text per thread when navigating.
- Test a multiline question, pending state, failure and retry. Try converting うりあげ to 売上, confirm with Enter and verify zero requests. Insert a newline and deliberately send once. Verify exactly one request on iPhone Safari, macOS Safari and desktop Chrome where available. Preserve scroll position when a user reads earlier replies.
- Keep the input reachable with the keyboard open. Return focus when closing the conversation drawer.

## Tracing a result

Use two examples with different source order. For an action summary, swap the order of the owner and deadline in the second conversation. Open each result and verify the highlighted passage supports it. Preserve the selected item and reading position on return. If evidence is missing, ambiguous or inaccessible, state the limit and avoid invented links. Repeat with motion disabled and after a rapid change of selection.

For analytics, try the same check from an aggregate to its contributing records with the original filters intact. For task lists, open a detail and return to the same row. Treat transfer across domains as a hypothesis.

## Project work

「未完了の準備タスクを並べ替え、担当者を確認したい」

- Filter open tasks, reorder with drag and buttons, then clear the filter. Check that hidden tasks kept their relative order.
- Complete a task and verify progress, count, detail and undo. Check the empty result and recovery path when the last visible item disappears.
- Use a single calm list for dense work. Preserve consistent tap areas.

## Mixed analytics and chat

「売上を見ながら、AIに減少理由を質問したい」

Use a shared period and channel label. Keep vivid colors inside charts and the conversation on a quiet surface. On a phone, switch between views without losing filters, draft or selected data point. Ask about EC, switch to stores before the answer arrives and confirm the answer remains labeled EC with its original dates. The next request must use stores. Distinguish measured facts from proposed causes.

## Approval checks

- Keep amount, receipt and policy exception easy to compare. Distinguish exceptions with text. Separate conflicting actions and explain their effects.
- Confirm whether a decision applies to a line or the entire claim. For a single-line return verify that sibling lines remain unchanged.
- Test a workflow that requires a return reason. Block blank input in that workflow. Preserve the reason on failure. Test double taps and uncertain network outcomes against a single recorded decision. Verify server behavior before claiming duplicate prevention. Omit undo if the decision is final.

## Visual review before delivery

Use actual rendered screens when available. Example widths are 390 and 1440 CSS pixels. Check both the initial state and a meaningful interaction.

- **Analytics.** Can the viewer identify the metric, unit, period and standout change without a tooltip? Select a different point. Verify that emphasis follows the selection, the underlying comparison remains legible and no data series changes meaning. A peak and a selected point can differ.
- **Boards.** Compare two neighboring tasks with long Japanese titles. Check that owner, due date and status remain easy to match to each title. Move a task and verify order, overflow and focus.
- **Planner.** Switch dates and inspect a busy day. Check that an overdue item is distinguishable from a pastel category, that the active date remains clear and that one primary action is evident.
- **Mixed views.** Read an answer beside a vivid chart. Check that prose stays readable, the referenced item is identifiable, and the composer does not cover the last line.

Review visual quality and functional correctness independently. A working interaction can still need visual refinement. Record an observed issue, change and recheck when a fix is needed. Never present a simulated check as a device test.
