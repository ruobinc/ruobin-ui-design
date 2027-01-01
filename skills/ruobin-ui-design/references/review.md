# Rendered review

Use the actual application in a permitted test environment. For a review-only request report prioritized fixes. For implementation fix and retest within scope. Keep any captures private and out of project deliverables.

## Functional inspection

For a small repair limit this procedure to affected states and widths. For full work use the requested widths or 390 and 1440 CSS px. At each width follow one object through the applicable states. Use a safe fixture for failure and retry. Never perform a real consequential action solely for testing.

| State | Verify | Look at the composition |
| --- | --- | --- |
| start | Long Japanese data, empty recovery, focus order | At thumbnail size locate one focal relationship. |
| action | Input, keyboard clearance, cancel and reopen | Hide the opening. Can you identify what is changing and why? |
| error | Invalid input, failed save, retained draft, retry | Keep the correction beside its cause without covering the action. |
| result | One committed change, updated totals and locator | Recognize the changed object without relying on a toast or motion. |
| return | Filters, selected object, scroll and restored focus | Locate the next action without searching again. |

When script execution is permitted, evaluate [audit.js](../scripts/audit.js) as an expression in each settled document. Example with an existing Playwright page in Python, where skill_dir is the installed folder:

    findings = page.evaluate((skill_dir / "scripts/audit.js").read_text(encoding="utf8"))

Inspect flagged controls in zero-based document order among visible matches in the script. Review page overflow, offscreen controls, small targets, possible missing names and repeated arrows manually. Check local scrollers, spacing exceptions, actual accessibility names and genuine external destinations before fixing. This heuristic misses shadow roots, other frames, occlusion and many accessibility problems. No findings is not a pass. If unavailable, inspect directly. Inspect hidden horizontal clipping, repeated SVG arrows, inline link exceptions and SVG-only accessible names manually. Check contrast, zoom, keyboard, touch, IME and reduced motion separately.

## Motion in the running UI

On a fresh load without pointer movement, identify the first visible gesture and what it invites. Trigger the primary action before it settles, repeat rapidly and return. Verify immediate input, a visible connection to the result, no jump or replay, and the equivalent static outcome with motion disabled. Check at phone width without hover. If only hover or a generic fade is noticeable, strengthen the focal transition. Report what was observed live or in a recording. Still frames cannot verify timing.

For an optional motion trace evaluate [trace.js](../scripts/trace.js) as a function in a permitted page, e.g. `page.evaluate((skill_dir / "scripts/trace.js").read_text(), ["#active-row", 1200])` in Playwright Python. Start before the action in a concurrent page task or start sampling at mount for entry. Trace the moving layer itself. Compare frame times, bounds and opacity across repeated input and reduced motion. Missing samples indicate absence. This misses color-only changes and canvas contents. Pair with playback.

## Visual critique and repair

Compare the initial and weakest active state at normal size, reduced size and grayscale. Check spacing and grouping, repeated noise, symbols and data marks, then Japanese typography and units. Can a person see the main fact and exception without chat? Does a task-specific relationship survive at phone width? Compare with the chosen reference relationship. Use [scenario checks](scenarios.md#visual-review-before-delivery) where applicable.

Prioritize wrong data, lost work, inaccessible controls and blocked recovery first. Then fix unclear hierarchy or a generic editor. Leave optional refinements last. Record state, width, observed issue, change and recheck. Repeat the same transition at both widths and inspect adjacent states. Separate aesthetic hypotheses from functional failures. Report remaining limits briefly. Do not infer device tests or personal approval.

## Optional offline sheet

Use the command in SKILL.md to run [review_flow.py](../scripts/review_flow.py) on authorized screenshots with Pillow available. Use distinct folder names, lowercase state names and one pixel width and device scale per sheet. Toggle 原寸 for native pixels.

Use neutral folders and matching viewports, one run per width. One folder also works. Supply start.png, action.png, error.png, result.png and return.png. JPEG and WebP also work. Omit --full for a three-state sheet with optional matching error and return. Use a fresh output name. Inspect every image locally for load errors and comparable framing. Inspect originals for fine details. The sheet embeds all images and folder labels. It neither captures nor rates them.

## Delivery regression

Run the primary action on the actual delivery surface when available. In a file viewer that blocks scripts, a dynamic blank frame is a failed handoff. Prefer authorized private interactive delivery for mobile demos. Avoid making first paint dependent on a script inserting an entire page. Include usable static structure and a fallback message. Do not expose blind-test keys or private references. Verify direct routes independently.

Before handoff, check a narrow and wide frame, rerun the interaction that motivated the most important fix, and test one boundary value or interruption. Distinguish generated output from changes made during review. Record device emulation separately from real devices. A good curated outcome alone does not establish repeatable quality. Avoid numeric aesthetic scores without a defined user rubric.
