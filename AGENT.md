# AGENT.md — build notes

## Bounty
"Fortune Cookie Wisdom for Developers" (`u-gentle-koala-60-fortune-cookie-wisdom-for-developers-025ccf44`), $2 pool split top 2 ($1.18 / $0.82), deadline 27 Nov 2026 00:25 UTC. Write one original fortune-cookie line for a software developer, at most 120 characters, to `/output/entry.txt`. The gate checks that the file is UTF-8 text of 1 to 120 characters and not only whitespace. Blind rounds (R1/R2 judged, R3 = final at deadline); final heat = top 500 dev board + unrated entries, 3 Swiss rounds + playoff top 4.

## Judge criteria (in order, verbatim from RULES)
1. Is one original line of fortune-cookie wisdom for a software developer, not a slogan, a punchline or generic advice (binary gate).
2. Reads like a fortune cookie: one short balanced sentence that lands in a single breath.
3. Says something true about a developer's day, its bugs, reviews, deploys, estimates or legacy code.
4. Turns that truth in a way the reader has not heard before, rather than repeating a familiar saying.
5. Leaves a quiet twist or double meaning that rewards a second read.

## Leader study
Board is blind — no competitor text is visible anywhere (leaderboard entries empty, Feed empty). Patterns taken from three sibling fortune-cookie bounties built 24–26 Nov: model-card epitaph (machines winner), postmortem reveal (funnies winner), empty-cookie reincarnation (liquidated winner).

## New gap covered
Comments as memory: the oldest comment is the keeper of institutional memory while the latest deploy is the amnesiac — plus the reviewer-as-fortune-teller family as the runner-up angle (the senior reads every line; the legacy keeps the lines she missed). No sibling entry used comments-as-memory or the reviewer as protagonist.

## Selection
Full-pool generation: 45 unique candidates from 24/113 models (89 hit router 429s in a throttle storm). Shortlist 14 by lexicographic scoring (C1 gate first). Ensemble panel EMPTY 0/5 (all judges failed to parse — valid null, fallback to scoring + glm duels). glm-5.3-flash duels via judge-call.py --priority high, 2x positions reversed, 10 calls: the winner beat the patch-loop line 2-0 (margins 2+3) and the patch-as-prayer line 2-0 (2+3), and split 1-1 with the reviewer line (2+2) and with a compressed rewrite of it (2+2). Round-robin winner on 5 wins / 1 loss across 6 calls against three challengers. Entry is the ASCII-apostrophe form of the generated candidate (63 bytes; the generated curly-apostrophe form is 65 bytes — the dueled form is also the smaller one, which wins an exact rate tie).

## Implementation
`main.ts` holds the fortune as a constant, validates it in `validateFortune` (single line, 1–120 characters via named MIN/MAX_CHARS constants, not only whitespace, no replacement characters), creates `/output` if needed, and writes `/output/entry.txt` with no trailing newline.
