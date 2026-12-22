# Test cases: ask-cloud-playbook

Run `/ask-cloud-playbook` followed by the prompt.

| # | Prompt | Expected behaviour |
|---|---|---|
| 1 | *(no text)* | Asks one question about what the user is trying to do. |
| 2 | "Claude keeps ignoring our conventions in this repo" | Routes to `/context-audit`, says what to have ready, does not run it. |
| 3 | "I need to estimate what our support agent will cost per month" | Says `agent-cost-analysis` is planned, not yet available, and suggests `/context-audit` only for the context-cost part. |
| 4 | "Help me plan my vacation" | Says no skill fits. |
| 5 | Any | Reads the target skill's SKILL.md before describing it. |
