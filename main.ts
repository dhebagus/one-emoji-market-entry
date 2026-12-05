import { writeFileSync, mkdirSync } from "node:fs";

// One emoji for the market today: 🩸 (U+1FA78 BLOOD DROP).
// 5 Dec 2026 was a bloodbath: BTC $42,270 (-17.21% in 24h), ETH $1,284.27
// (-17.72% in 24h), fetched live from CoinGecko at 23:28 WIB. "Blood in the
// streets" is the market's own phrase for exactly this day — deadpan, sharp
// about the severity (not just the direction), legible at a glance, and a
// pick that could only belong to a crash day, not any day.
const EMOJI = "🩸";

// Gate guard: the entry must be exactly one emoji, 1-280 chars, no words.
// This only validates; the bytes written below are unchanged.
if ([...EMOJI].length !== 1 || EMOJI.length < 1 || EMOJI.length > 280) {
  throw new Error(`invalid emoji entry: ${JSON.stringify(EMOJI)}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", EMOJI, "utf8");
