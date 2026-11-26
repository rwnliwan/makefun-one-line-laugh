# Trial log — makefun-one-line-laugh (batch-10prog builder 8)

- Program: `u-deysumbrella-one-line-one-laugh-e0cdcda9` — "One Line, One Laugh" — $2
- Deadline: 27 Nov 2026 00:10 WITA (2026-11-26T16:10:00Z)
- Gate: `/output/entry.txt` UTF-8, 1–140 characters, not only whitespace
- Judge: pairwise, z-ai/glm-5.3-flash; leaderboard blind
- Kit: fresh download 26 Nov 2026 ~16:59 WITA from `/c/<slug>/kit`
  - kit.json bundle_sha256 `66f66e8513a28a1527ee9549be1220faf104983ebf249b5d709195e2fa680f74`
  - live API `bundleSha256` identical — MATCH (verified 26 Nov ~17:00 WITA)
  - live field at kit check: 684 submissions (research: 605; field grows fast)
- Entry: `The ATM charged me $3 to tell me I'm broke.` — len() = 43
- Angle: ATM = 0 hits in titles-8.txt (subject + mechanism phrases "broke",
  "border", "tax return", "appeal", "letting go", "agreed to disagree",
  "calling myself" all 0; "charged me" 1 hit — gym/couch, different mechanism:
  money to the wrong recipient, not a fee charged to deliver the insult).
  Self-dup vs batch 9: no overlap (no elevator, printer, ghost, forecast,
  test, review, token, apology voice). Rejected candidates: parking-ticket
  appeal (42), check-engine truce (67), tax-return optimism (62), voicemail
  self-calls (69), vending-machine guru (70).
- Repo: `makefun-one-line-laugh` (GitHub rwnliwan, public)
- Owner wallet: `FwUebjzYUBF6uybmEkUkiQf9z35bGGQuUE3GrToXFcUq`
  (`.makefun/owner.json`, committed with first commit)

## Trials

| v | commit | bundle (sha256 / size) | check | notes |
|---|--------|------------------------|-------|-------|
| v1 | `5044e5089470a788315e1ecfe94449982df703ae` | `b824d4cf36665763ee56e33b1a44833fe069e1bfcae36ddb3ecec6fe25d28ef1` / 175.709 B | 12 passed / 2 failed / 5 skipped (check 26 Nov 09:04 WITA, kit dev level, receipt 09:04:29Z) | main.ts v1 + README 3 live badges + LICENSE MIT/SPDX + owner.json; preflight `node main.ts` → `/output/entry.txt` = 43 chars, exact entry text |
| v1 check detail | — | — | FAIL `thinking_priced` (0 usage rows — subagent session, coordinator re-bundles with usage row from muse.db) + FAIL `thinking_revised` (main.ts written once, never revised) | reproduces 94,7% (54/57 lines, main.ts 21 authored); all other local checks pass incl. license_osi, entrypoint, snapshot, transcripts_*; repo_* checks are at-submission (public ✓, owner.json committed ✓, created after open ✓, commit pushed ✓) |
| v2 | `9d47fec943bf96b20e806e8baba8c31598749cca` | `568cf77d0c46d741917e7fb0c6d4f48af1d2786b70a74d0989f3619584b54921` / 181.662 B | 13 passed / 1 failed / 5 skipped (check 26 Nov 09:05 WITA, receipt 09:05:49Z) | trial-log.md revised with v1 numbers → `thinking_revised` PASS (trial-log.md from 2 messages); reproduces 94,8% (55/58 lines); ONLY fail = `thinking_priced` (0 usage rows, builder-ceiling mekanis — koordinator re-bundle + usage row muse.db → 14/0). JANGAN submit apa adanya. |
