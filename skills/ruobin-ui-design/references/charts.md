# Chart decisions

Before styling, state the comparison in one sentence internally. Consider two encodings and keep the one that requires less mental arithmetic, legend lookup and scrolling. A familiar chart is often best. Give it a data-specific emphasis or interaction. Do not manufacture novelty or demand a chart where a number or table suffices.

- Contribution: use a shared zero line and signed bars for opposing changes. Show the net separately from its parts. Use a waterfall only if the steps reconcile and their order is meaningful.
- Timing: when the question is when a series fell behind, plot daily differences around zero. Label the supported change point directly. Retain both raw values on focus, tap and in accessible detail. For absolute volume use a common baseline instead. Preserve gaps, distinguish zero from missing data and avoid smoothing that implies unobserved values.
- Ranking or shifts: align labels and values on a shared scale. Consider paired dots for two observations per item. Show a target only if supplied. Check ties, negative values, long labels and filter changes.
- Worked example with fictional amounts in 万円: 店舗 +133 and EC −75 reconcile to 全体 +58. An EC drill-down can mark the first day of a sustained shortfall. Derive any annotation from the active data and remove it when unsupported. Never hard-code the example.

Avoid the automatic combination of identical KPI tiles with tiny lines, a gradient area plot and an unrelated donut. Remove redundant miniatures. Keep direct labels, dates, units and comparison basis before adding icons. Use icons for recognizable actions with accessible names. For selection, emphasize the active mark and connect it to the detail with a shared date. Follow [motion](motion.md) for the opening. Animate measured marks only on real state changes. Keep axes stable for like-for-like comparisons and retain the same information with motion disabled.

In review, hide ornamental effects. Can you still identify the comparison and its standout exception? If two panels answer the same question, merge them or give one a distinct analytical role.

For time-aligned rows, give the same date one horizontal position and the same unit one scale. Use a visible zero mark when no bar could look like missing data. Keep zero, missing and unobserved dates distinct. If a user switches from change to volume, preserve the selection and update the baseline, legend and accessible values together. Offer previous and next controls when phone columns are narrow. Provide a visible way back to the full period.

## Check the claim against the marks

| Question | Candidate | Counterexample to test |
| --- | --- | --- |
| How close to plan? | Actual and target on one labeled track, with signed gap | Missing plan means no attainment. A zero target cannot be a ratio denominator. |
| Where are concentrations? | Matrix for two discrete dimensions, one shared legend and exact cell detail | Sparse coverage can look like low demand. Mark unknown cells separately and show sample size. |
| Is the typical value representative? | Distribution with median and spread, or sorted observations for small samples | Two clusters can share a mean. Keep extremes visible and document bin edges. |
| Did the mix shift? | Aligned shares with denominators and absolute totals | Growth in share can coincide with a decline in counts. Avoid part-to-whole for overlapping categories. |

For channels use stable hue per channel and position or line style plus direct labels for periods. For a partial month use matched elapsed coverage by default and display both ranges. Check [period edge cases](scenarios.md#sales-analytics). Label full-period comparisons explicitly. For rates aggregate numerators and denominators before division where applicable. Distinguish percentage points from relative change.

Example with fictional data: 20/100 → 15/50 means 20% → 30%, +10ポイント, while 件数 drops by 5. Show both when judging improvement. The combined rate is 35/150, about 23.3%. After a filter removes the denominator display 算出不可 and clear stale annotations.

Test a reordered subset, a missing day and zero with the legend hidden. Check the same fact in accessible text, on a phone and in reduced motion. Recompute annotations, scale labels and scope together. A selected value and the highest value need independent cues.

## Cross-view exploration

For multiple pages choose one investigation that crosses a boundary. Start with the exception, select a subset, inspect its contributors, then return to the same mark and scroll position. Make the first selection change a second view or offer a labeled route directly to scoped evidence. A generic tab change alone does not qualify.

Keep period, population, selected key and units explicit. Derive linked marks and detail from one shared slice. For a preview use a labeled fixture. Preserve context visually with a quiet full distribution behind the subset when scales agree. Keep a visible reset. On phones place the changed value next to the control before the deeper view. If a filter no longer applies, explain the scope change. Clear impossible selections and stale highlights together.

Check two distinct selections in rapid succession, a no-match case, Back and reset. Verify that the final selection, annotation and any export agree on scope. With motion disabled keep endpoints and direction legible. Do not imply measured speed or traffic through decorative animation.
