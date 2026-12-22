# Context audit: {{repo name}}

**Date:** {{YYYY-MM-DD}}
**Score:** {{total}}/100 ({{rating}})
**Always-loaded context:** ~{{tokens}} tokens across {{n}} files (estimate)

## Summary

{{Two or three sentences: the overall state, the single biggest problem, and what fixing the top items would change.}}

## Scores

| Dimension | Score | Key finding |
|---|---|---|
| Accuracy | {{0-3}} | {{one line}} |
| Coverage | {{0-3}} | {{one line}} |
| Signal density | {{0-3}} | {{one line}} |
| Consistency | {{0-3}} | {{one line}} |
| Structure | {{0-3}} | {{one line}} |
| Safety | {{0-3}} | {{one line}} |
| Token cost | {{0-3}} | {{one line}} |

## Prioritized fixes

{{Order: Safety, then wrong or conflicting instructions, then gaps, then bloat. Five to ten items. Each item:}}

1. **{{Short title}}** ({{dimension}}, {{file}}:{{line}})
   {{What is wrong, and why it matters for the agent.}}
   **Fix:** {{exact change, with suggested text where useful}}

## Context inventory

| File | Loaded | Lines | ~Tokens |
|---|---|---|---|
| {{path}} | {{always / on demand}} | {{n}} | {{n}} |

## What's working

{{Two or three things the repo does well, so they aren't removed by accident.}}

## Not checked

{{Anything you could not verify, and why. Write "Nothing" if everything was checked.}}

## Appendix: minor issues

{{Optional. Low-impact items that didn't make the main list.}}
