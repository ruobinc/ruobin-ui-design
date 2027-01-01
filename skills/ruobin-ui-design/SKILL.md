---
name: ruobin-ui-design
description: Apply Ruobin’s UI preferences when designing, implementing or reviewing interactive dashboards, AI chat interfaces, business productivity apps, creation and editing flows, and interactive product landing pages, especially Japanese mobile and desktop UIs. Use for approvals, returns for correction, bookings and frontend prototypes. ダッシュボード、チャット、業務アプリ、承認・差し戻し、予約、LPの画面設計・実装・改善・レビューに適用。
---

# Ruobin UI Design

Revision 0.12.0

## Requirements and priority

Protect accessibility, data accuracy and completion of the core task. Within those constraints, follow the explicit brief, then brand and product conventions, then the visual defaults below. Explain meaningful conflicts and choose the smallest adjustment that preserves the task. For example, use a darker accessible variant of a pale brand color for text. Work in the user's language. Default to natural Japanese for unspecified interface copy in Japanese projects.

- For web UI, target WCAG 2.2 AA. Check normal text at 4.5:1 and large text at 3:1 against actual backgrounds, subject to applicable exceptions. Check the 24 × 24 CSS pixel target minimum or a valid exception. Aim for 44 × 44 for frequent touch actions.
- For Japanese input, Enter confirming IME composition must never send or submit. Do not rely on isComposing alone. Provide a visible send button in chat. Verify composition, newline and deliberate submission separately on Safari and Chrome when available.
- In analytical conversations, bind the request and its answer to the filters, date ranges and data cutoff at submission. Keep those labels on past answers after filters change. Separate observations from possible explanations.

## Route by task

For a small repair preserve the direction and inspect only affected states and widths. Stop there unless the change affects other behavior. For review-only work prioritize observed issues. For new work inspect the stack and reuse existing tokens and controls. Deliver one coherent solution unless alternatives are requested. For blind comparisons, independent critique or interpreting design votes use [comparison](references/comparison.md).

Read the relevant rows of [preferences](references/profile.json) using all plus the active scope. Use all alone for unfamiliar domains. Apply mixed scopes locally. After requirements, brief and conventions, prioritize explicit feedback, then selections, review advice and hypotheses. Never infer taste from ties or non-selection.

Choose the dominant activity and read only its indicated guide or section. For **any write**, including static screens, follow [interaction priority and save outcomes](references/flows.md) before choosing the container. This overrides visual suggestions.

- **approval** (承認・差し戻し), **work** (tasks, editing, booking): use flows above. Align object, owner and deadline where relevant. Keep evidence and consequences visible. Offer a visible alternative to drag.
- **analytics**: read [charts](references/charts.md). Bind the selection, filters, detail and question. Address a selected point first.
- **chat**: use [conversation checks](references/scenarios.md#ai-conversation). Keep sources, drafts and reading position accessible.
- **demo** (landing page, LP): make the promised change operable. After sketching, check [product demonstrations](references/visual.md#product-demonstrations).

For original sites, new multi-view dashboards and major visual redesigns, run [studio](references/studio.md) before implementation and its critique after rendering. Keep one deliverable unless asked for alternatives. Skip studio for scoped repairs, reviews, faithful implementation of an approved design or a quick draft. Explicit research requests still apply. For lighter new directions use [art direction](references/art.md) directly. Establish a distinctive composition from the subject. Profile moves are optional experiments. Choose your own color, typography and form in context. For multiple designs apply [family comparison](references/art.md#avoid-convergence-across-runs) across the set. For additional paths consult [composition choices](references/directions.md). For missing implementation values consult [starting values](references/visual.md#starting-values-for-new-work) only after choosing a direction. Keep private materials out of deliverables.

For new sites and substantial redesigns read [motion](references/motion.md) before coding. Make the experience visibly alive by default. Choreograph one focal event on first view and a clear response through the primary action into its result. Implement it for touch and keyboard too. Hover effects alone are insufficient. Respect reduced motion and static briefs. Preserve scope on small repairs.

Use [icon checks](references/icons.md) for icon-heavy controls and [depth](references/visual.md#surfaces-and-depth) for layers. Keep visible keyboard focus, avoid hover-only controls and label simulations. For full builds test [the endpoint](references/art.md#make-the-endpoint-worth-opening), follow [rendered review](references/review.md) and consult only relevant [scenario checks](references/scenarios.md) for unresolved cases. For small fixes check only affected widths and states. Report observed results and limitations.

For a new visual direction record one short line in the handoff using the actual theme, focal object, field color, display font/size/weight and opening movement. Reuse it on follow-ups unless changed by the brief. Keep it out of the UI. Respect output-only requests.

## Optional tools

In Claude Code use the expanded skill path directly in each call:

    python3 "${CLAUDE_SKILL_DIR}/scripts/taste.py" approval
    python3 "${CLAUDE_SKILL_DIR}/scripts/taste.py" --check
    python3 "${CLAUDE_SKILL_DIR}/scripts/tokens.py" --css both
    python3 "${CLAUDE_SKILL_DIR}/scripts/review_flow.py" --full /private/A /private/B -o /private/review.html

In Codex or if substitution is unavailable, replace the placeholder with this SKILL.md's absolute parent in each command, e.g. `python3 "/absolute/skill/folder/scripts/taste.py" approval`. No shell state is required.

For a focal field append `--field lime`, `--field mint`, `--field cobalt` or `--field coral` to the CSS command. Choose independently of theme.

Aliases include landing and lp for demo, booking for work and return for approval. The [selector](scripts/taste.py) checks structure and local references with --check. Inspect semantic conflicts separately. The optional sheet requires Pillow.
