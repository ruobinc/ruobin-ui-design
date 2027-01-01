# Compare designs

## Freeze the question

Distinguish feedback on a finished design from an experiment about process. For the former, match data, controls, copy, device and task. For the latter use isolated fresh runs, identical briefs, fixed reference sets where relevant and comparable budgets. Do not disclose earlier outputs to later runs. Log confounds such as shared code, order, model and scope changes. Never claim a method caused a result from one comparison.

## Blind review

Keep method names, prior votes, author rationale and keys outside public files, screenshots, filenames and URLs. Assign neutral labels once before presenting. Preserve the mapping across widths and sessions of one trial. Reveal methods after feedback. A reviewer inspecting source may identify variants. Describe the actual blinding used.

For an independent reviewer, provide authorized neutral artifacts only, the task, test width and one failure or return path. Ask for an observed action, outcome, location and severity for each problem, then separate judgments on visual character and use. Ask what works before proposing repairs. Keep an independent assessment separate from self-critique. Without a reviewer, mark it pending. Do not contact external services without authorization.

## Record only supported conclusions

Keep multiple picks unordered. Interpret > only among ranked items. Preserve no difference, none acceptable and untested as distinct. Do not convert omitted choices into dislikes. Store private answers separately from reusable guidance. Promote a mechanism to a scoped hypothesis with a counterexample. Confirm it by changing just that mechanism on a fresh task. Never infer causality, global preference or a composite score by counting selections.

Optional offline [ballot helper](../scripts/blind.py). Replace SKILL with the absolute skill directory and PRIVATE with an existing private folder outside project and publish roots. Use local aliases for candidates. Keep the key intact. The first command prints labels and a sample JSON object. Redirect standard output to a new answers.json and adapt criteria to the brief. Accept 01、02 for multiple choices, 03 > 02 for ranking, 差なし, 該当なし or 未評価. The second prints private decoded answers.

    python3 "SKILL/scripts/blind.py" "PRIVATE/key.json" --assign base study polished
    python3 "SKILL/scripts/blind.py" "PRIVATE/key.json" --decode "PRIVATE/answers.json"
