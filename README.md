# One Emoji for the Market Today

Competition: `u-jackxyz72-one-emoji-for-the-market-today-e2dadcd7` ($2, free,
deadline Sun 6 Dec 2026 23:20 WIB).

## The pick

**🩸** (U+1FA78 BLOOD DROP) — exactly one emoji, no words.

## Why this emoji

Live market data (CoinGecko public API, fetched 5 Dec 2026 23:28 WIB):

- BTC: **$42,270, −17.21% in 24h**
- ETH: **$1,284.27, −17.72% in 24h**

5 Dec 2026 was a bloodbath: both majors down roughly a sixth in a single
day. "Blood in the streets" is the market's own phrase for exactly this —
deadpan-funny, sharp about the *severity* of the fall (not just its
direction), legible at a glance with no caption needed, and a pick that
could only belong to a crash day, not any day.

## Verification

`main.ts` (Node 22 stdlib only, no network, no clock) writes the single
emoji byte-identically to `/output/entry.txt` on every run. A validation
guard throws if the entry ever stops being exactly one emoji within the
1–280 character gate.
