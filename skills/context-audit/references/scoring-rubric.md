# Scoring rubric

Score each dimension from 0 to 3. Use the descriptions below, and pick the lower score when you're unsure.

| Score | Meaning |
|---|---|
| 0 | Missing or harmful |
| 1 | Present but with serious problems |
| 2 | Good, with minor problems |
| 3 | Excellent, nothing worth fixing |

## Dimensions and weights

| Dimension | Weight | 0 | 1 | 2 | 3 |
|---|---|---|---|---|---|
| Accuracy | 20 | Several wrong commands or paths | One or two wrong commands, or several stale paths | A few minor stale details | Everything checked is correct |
| Coverage | 20 | No build or test commands | Commands present but no architecture or conventions | Most areas covered, one or two gaps | Commands, architecture, conventions, gotchas, workflow, and boundaries all covered |
| Signal density | 15 | Mostly generic or duplicated | About half could be removed | A little generic advice | Every line changes behaviour |
| Consistency | 15 | Direct contradictions on important points | Contradictions on minor points | Small drift between files | Fully consistent, or one source of truth imported everywhere |
| Structure | 10 | One huge unstructured file | Some structure, important content buried | Clear structure, little progressive disclosure | Short root, details loaded on demand |
| Safety | 15 | Live secret, or permissions that allow destructive actions freely | Over-broad permissions or risky instructions | Minor tightening possible | Nothing to fix |
| Token cost | 5 | Over 10k tokens always loaded | 5k to 10k | 2k to 5k | Under 2k, or larger but justified by density |

## Computing the total

```
total = sum(score / 3 * weight)   # out of 100, round to the nearest whole number
```

| Total | Rating |
|---|---|
| 85 to 100 | Strong: agents can work here with little guessing |
| 65 to 84 | Good: fix the top items |
| 40 to 64 | Weak: agents will often guess or follow wrong instructions |
| 0 to 39 | Poor: start with the top three fixes before anything else |

## Overrides

- A live secret in any context file caps the rating at **Poor**, whatever the total. Say why.
- If there are no context files at all, the total is 0. Make creating a starter file the first fix.
