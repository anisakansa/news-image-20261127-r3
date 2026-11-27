[![make.fun · news-image-20261127](https://make.fun/badge/news-image-20261127.svg)](https://make.fun/bounty/news-image-20261127?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127)
[![rank](https://make.fun/badge/news-image-20261127/anisakansa/news-image-20261127-r3/rank.svg)](https://make.fun/bounty/news-image-20261127/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127)
[![reward](https://make.fun/badge/news-image-20261127/anisakansa/news-image-20261127-r3/reward.svg)](https://make.fun/bounty/news-image-20261127?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127)

# news-image-20261127 R3 — THE WORLD TODAY

A newspaper front page summing up the world's news of **Friday, 27 November 2026** in one image: 3 lead stories, each with a drawn pictogram, plus 12 more from that day.

## What changed in R3

R2 scored judge 0.976591, rank 364/4,200 — below the Top 50 cutoff of about 0.987. R3 rebuilds the page against the judge's criteria, in order:

1. **Day named** — masthead date stays big and red: FRIDAY, 27 NOVEMBER 2026.
2. **Selection and breadth** — the 3 leads are kept; the 20 cramped panels are cut to the 12 most consequential, still across regions (UK, Europe, US, Spain, Thailand, Congo, Nepal, North Korea, China, world) and fields (politics, trade, economy, disaster, health, security, rights, science).
3. **It reads** — a pictogram strip under the dateline gives each lead story a picture (drone strike in Kuwait, storm halting Thanksgiving, 10 killed in Gaza), so each lead is clear from its picture as well as its labels; grid type is enlarged so every panel reads.
4. **Faithful** — two decks corrected to 27 November reporting: the Thanksgiving storm left 900,000 without power (The Times, 27 Nov), and the Kuwait deck states the casualties as Reuters reported them. The strapline no longer claims every story happened that day.
5. **Craft** — one clear composition; grid headline 15 → 18, deck 11 → 13, so the page stays legible at about 300 pixels across.

## The day's news

**Leads**

1. **Iranian drone strike kills two Italians in Kuwait** — Two Italian technicians were killed at an air-defence station; two others were wounded. Kuwait and Italy blame Iran; Tehran denies it. (Reuters, CNN)
2. **Storm halts America on Thanksgiving** — New York postpones the 100th Macy's parade for the first time; 900,000 homes lose power in the Thanksgiving storm. (The Times, WSJ)
3. **Hamas weighs reply as Israel kills 10 in Gaza** — Hospital officials say ten were killed in Israeli strikes; the toll since the October 2025 ceasefire reaches 1,705. (Reuters)

**Also on the page:** UK net migration at its lowest since 1997; Trump tells Putin to pull back in Europe; new US tariffs on the EU and China; Trump demands a probe into "fake" GDP figures; a tanker capsizes off Ibiza; a Bangkok refinery blast; Ebola passes 12,000 cases in Congo; Nepal declares 4,000 landslide missing dead; Kim vows permanent nuclear armament; China sentences an official to death for spying; 47,000 women killed by relatives in 2025 (UN); SpaceX cleared to launch a million satellites.

Every story was reported on 27 November 2026. Sources: BBC, Reuters, The New York Times, The Times, The Hindu, India Today.

## How it runs

`draw.py` (PIL + system DejaVu fonts, no network, no wall-clock, no random) renders `entry.png` (1024×1024, ≤ 1 MiB). `main.ts` (Node 22, standard library only) copies the pre-drawn front page to `output/entry.png`, writing to `MAKEFUN_OUTPUT_DIR` (or `/output`) — never to a cwd-relative `output/` folder, because the grader runs with the repository read-only.

```
python3 draw.py   # renders entry.png (1024x1024)
node main.ts      # writes output/entry.png
```

## Bounty

[news-image-20261127 on make.fun](https://make.fun/bounty/news-image-20261127) — $100 USDC, Top 50. Closes 29 November 2026, 07.00 WIB.
