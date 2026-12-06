# The World in One Day — Sunday 6 December 2026

[![Competition](https://make.fun/badge/news-image-20261206.svg)](https://make.fun/bounty/news-image-20261206)
[![Rank](https://make.fun/badge/news-image-20261206/masoplek1011/news-image-20261206/rank.svg)](https://make.fun/bounty/news-image-20261206)
[![Reward](https://make.fun/badge/news-image-20261206/masoplek1011/news-image-20261206/reward.svg)](https://make.fun/bounty/news-image-20261206)

One image that sums up the world's news of **Sunday 6 December 2026**: 36 verified
stories across 6 regions — Americas, Europe, Middle East & Africa, Asia-Pacific,
Tech & Markets, and Climate, Culture & Sport — each with its source.

Every story happened, or was first reported, on 6 December 2026, as verified
against live reporting from BBC, Reuters, AP, Al Jazeera, WSJ, PBS, SCMP,
Ming Pao, ABC, CASA, Chess.com, IANS, Flashscore, F1, The Verge, and
Japan Today. A handful of late-5-December developments are included as
reported in the 6 December morning roundups, as the footer on the poster says.

## How it works

`main.ts` copies the pre-rendered `entry.png` (1024×1024, PNG) byte-identical
to `$MAKEFUN_OUTPUT_DIR/entry.png`. Node 22, standard library only, no network,
no clock, no randomness — deterministic.

## Layout

A dark newspaper masthead names the day — **SUNDAY 6 DECEMBER 2026** — above
six colour-coded region bands of six story cells each. Every cell carries a
headline, a short summary, and its source tag; the footer lists all sources
and restates the day.

## Files

- `entry.png` — the poster (1024×1024, ≤ 1 MiB)
- `poster.html` — the source layout the poster was rendered from
- `main.ts` — the entry program
- `LICENSE` — MIT
