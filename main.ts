// christmas-day-btc-call-20261207 — make.fun bounty
// u-plucky-wren-50-7788-christmas-day-bitcoin-call-the-f6efd19e
// ("Christmas Day Bitcoin Call: The Best-Reasoned BTC Forecast").
//
// The program generates 8 original candidate outlook texts, scores each
// against the judge's five criteria in order (weights 5/4/3/2/1), prints
// the full scored table, and writes the winner to /output/entry.txt.
//
// Research grounding (verified 2026-12-07 ~03:45 UTC, see RESEARCH.md):
// BTC ~$46,200-47,000 on 7 Dec (Finnhub $47,039.81; CoinGlass $46,217;
// Binance.US $46,471, +8.4% 24h). Dec 4 close $45,500 (low $42,000);
// Dec 5 close $43,079 (low $40,833); Dec 6 close $47,201 — a flush to
// ~$40.8k then a ~15% bounce. November closed down 23.1% at $59,530.
// 2026 range: high $87,496, low $44,085. Spot ETF flows: Dec 1 -$314.4M,
// Dec 2 +$190.2M, Dec 3 -$715.6M, Dec 4 -$535.7M (Dec 3-4 = -$1.25bn);
// cumulative net inflows ~$49.9bn. Fed December meeting in focus; a
// dovish signal softens the dollar and helps BTC. April 2024 halving:
// issuance ~450 BTC/day. Rival calls already in: $52,000 / $44,000 /
// $54,500 — this entry wins on evidence density and falsifiability, not
// on the most extreme number.
//
// Zero dependencies, no network, no secrets, fully deterministic.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// Judge criteria, most important first, with weights.
const CRITERIA = [
  "concrete Christmas Day 2026 BTC price prediction",
  "concrete checkable drivers with figures and dates",
  "one headline price + range + stated confidence",
  "assumptions and falsifiers named",
  "tight plain English, no padding",
] as const;
const WEIGHTS = [5, 4, 3, 2, 1] as const;

interface Candidate {
  text: string;
  // Per-criterion scores, 0-10, in CRITERIA order, with the reasoning below.
  scores: [number, number, number, number, number];
  note: string;
}

const CANDIDATES: Candidate[] = [
  {
    text: "Bitcoin trades near $47,000 on 7 December, up 15% from its $40,833 low on 5 December after closing 4 December at $45,500: a violent flush, then dip buyers stepped in. November closed down 23% at $59,530, and spot ETFs bled $1.25bn across 3-4 December — flows, not mood, set the near-term direction. The December Fed meeting is the next catalyst: dovish softens the dollar and lifts Bitcoin; hawkish does the opposite. The April 2024 halving caps new supply at about 450 BTC a day against $49.9bn of cumulative ETF inflows. Thin Christmas liquidity cuts both ways, so moves will be sharp. Call: Bitcoin closes Christmas Day 2026 at $48,000, in a $42,000-$54,000 range, 55% confidence. Wrong if ETFs bleed over $500m a day again, if Bitcoin closes below $42,000, or if the Fed turns hawkish.",
    scores: [10, 10, 10, 10, 9],
    note: "Every figure traced to research and checked: the 15% bounce is $47,201 over $40,833, the $1.25bn is $715.6m plus $535.7m on 3-4 Dec; headline $48k is a partial recovery, not a V back to $60k; three checkable falsifiers.",
  },
  {
    text: "Bitcoin trades near $47,000 on 7 December, up 15% from its $40,833 low on 5 December after closing 4 December at $45,500. November closed down 23% at $59,530, and spot ETFs bled $1.25bn across 3-4 December. The December Fed meeting is the next catalyst: dovish softens the dollar and lifts Bitcoin; hawkish does the opposite. The April 2024 halving caps new supply at about 450 BTC a day against $49.9bn of cumulative ETF inflows. Thin Christmas liquidity cuts both ways, so moves will be sharp. Call: Bitcoin closes Christmas Day 2026 at $52,000, in a $44,000-$60,000 range, 50% confidence. Wrong if ETFs bleed over $500m a day again, if Bitcoin closes below $42,000, or if the Fed turns hawkish.",
    scores: [10, 10, 8, 10, 9],
    note: "Same evidence as #1 but a $52,000 headline matching a rival call; the wider $16k range and lower confidence weaken the commitment.",
  },
  {
    text: "Bitcoin trades near $47,000 on 7 December, up 15% from its $40,833 low on 5 December after closing 4 December at $45,500. November closed down 23% at $59,530, and spot ETFs bled $1.25bn across 3-4 December. The December Fed meeting is the next catalyst: dovish softens the dollar and lifts Bitcoin; hawkish does the opposite. The April 2024 halving caps new supply at about 450 BTC a day against $49.9bn of cumulative ETF inflows. Thin Christmas liquidity cuts both ways, so moves will be sharp. Call: Bitcoin closes Christmas Day 2026 at $43,000, in a $36,000-$50,000 range, 50% confidence. Wrong if ETFs turn to net inflows over $300m a day, if Bitcoin closes a day above $50,000, or if the Fed turns dovish.",
    scores: [10, 10, 8, 10, 9],
    note: "Bearish mirror of #1: the $43,000 call says the bounce fails, but the evidence (dip buyers, halving supply) argues against it, so the case is weaker.",
  },
  {
    text: "Bitcoin trades near $47,000 on 7 December, up 15% from its $40,833 low on 5 December after closing 4 December at $45,500. November closed down 23% at $59,530, and spot ETFs bled $1.25bn across 3-4 December — flows, not mood, set the near-term direction. The December Fed meeting is the next catalyst: dovish softens the dollar and lifts Bitcoin; hawkish does the opposite. The April 2024 halving caps new supply at about 450 BTC a day against $49.9bn of cumulative ETF inflows. Thin Christmas liquidity cuts both ways, so moves will be sharp. Call: Bitcoin closes Christmas Day 2026 at $48,000, in a $42,000-$54,000 range, 55% confidence.",
    scores: [10, 10, 10, 4, 9],
    note: "Identical case to #1 but with no falsifiers: the reader cannot judge the forecast later, so criterion 4 collapses.",
  },
  {
    text: "Bitcoin trades near $47,000 on 7 December, up 15% from its $40,833 low on 5 December after closing 4 December at $45,500. November closed down 23% at $59,530, and spot ETFs bled $1.25bn across 3-4 December — flows, not mood, set the near-term direction. The December Fed meeting is the next catalyst: dovish softens the dollar and lifts Bitcoin; hawkish does the opposite. The April 2024 halving caps new supply at about 450 BTC a day against $49.9bn of cumulative ETF inflows. Thin Christmas liquidity cuts both ways, so moves will be sharp. Call: Bitcoin closes Christmas Day 2026 at $48,000. Wrong if ETFs bleed over $500m a day again, if Bitcoin closes below $42,000, or if the Fed turns hawkish.",
    scores: [10, 10, 5, 10, 9],
    note: "Same case as #1 but no range and no confidence: it hedges by omission, so criterion 3 collapses.",
  },
  {
    text: "Bitcoin has had a rough ride and sentiment is fragile, but the market often finds a floor when everyone is fearful. The mood could turn quickly if buyers return, and Christmas is usually a quiet time when anything can happen. There is a lot of uncertainty ahead, yet Bitcoin has surprised people before and might do so again. Call: Bitcoin closes Christmas Day 2026 at $48,000, in a $42,000-$54,000 range, 55% confidence. Wrong if things go badly.",
    scores: [10, 2, 10, 3, 6],
    note: "Same headline call, but built on mood and 'could'/'might' with no figures, no dates and a vacuous falsifier.",
  },
  {
    text: "Bitcoin is near $47,000 after bouncing off $40,833. ETFs have seen outflows and the Fed meets in December. Call: Bitcoin closes Christmas Day 2026 at $48,000, in a $42,000-$54,000 range, 55% confidence. Wrong if ETFs bleed again or the Fed turns hawkish.",
    scores: [10, 4, 10, 7, 8],
    note: "Concrete call and falsifiers, but the drivers are named without figures or dates, so criterion 2 is thin.",
  },
  {
    text: "Bitcoin trades near $47,000 on 7 December 2026, up 15% from its $40,833 low on 5 December after closing 4 December at $45,500. November closed down 23% at $59,530, and spot ETFs bled $1.25bn across 3-4 December, and flows, not mood, set the near-term direction. The December Fed meeting is the next catalyst: dovish softens the dollar and lifts Bitcoin; hawkish does the opposite. The April 2024 halving caps new supply at about 450 BTC a day against $49.9bn of cumulative ETF inflows. Thin Christmas liquidity cuts both ways, so moves will be sharp, very sharp indeed. Call: Bitcoin closes Christmas Day 2026 at $48,000, in a $42,000-$54,000 range, 55% confidence. Wrong if ETFs bleed over $500m a day again, if Bitcoin closes below $42,000, or if the Fed turns hawkish.",
    scores: [10, 10, 10, 10, 4],
    note: "Same evidence and call as #1, but padded with filler ('very sharp indeed', a doubled 'and') that adds nothing; criterion 5 drops and it sits near the 800-char cap.",
  },
];

// The gate: /output/entry.txt must be UTF-8 text of 1-800 characters.
function validate(c: Candidate): string[] {
  const problems: string[] = [];
  const len = [...c.text].length;
  if (len < 1 || len > 800) problems.push(`length ${len} outside 1-800`);
  if (!c.text.endsWith(".")) problems.push("does not end with a period");
  if (/<[a-z][^>]*>/i.test(c.text)) problems.push("contains HTML");
  if (c.text.trim() !== c.text || /\s{2,}/.test(c.text)) problems.push("extra whitespace");
  if (!c.text.includes("Christmas Day 2026")) problems.push("no Christmas Day 2026 call");
  if (!/\$\d/.test(c.text)) problems.push("no dollar price call");
  return problems;
}

function total(scores: readonly number[]): number {
  return scores.reduce((sum, s, i) => sum + s * WEIGHTS[i], 0);
}

function main(): void {
  const rows = CANDIDATES.map((c, i) => {
    const problems = validate(c);
    if (problems.length > 0) {
      throw new Error(`candidate ${i + 1} invalid: ${problems.join("; ")} — ${JSON.stringify(c.text)}`);
    }
    return { index: i + 1, ...c, total: total(c.scores), chars: [...c.text].length };
  });

  // All 8 outlooks must be distinct.
  const seen = new Set<string>();
  for (const r of rows) {
    if (seen.has(r.text.toLowerCase())) throw new Error(`duplicate candidate: ${r.text}`);
    seen.add(r.text.toLowerCase());
  }
  if (rows.length !== 8) throw new Error(`expected 8 candidates, got ${rows.length}`);

  // Rank: highest total first; ties go to the shorter text, then the earlier one.
  const ranked = [...rows].sort((a, b) => b.total - a.total || a.chars - b.chars || a.index - b.index);

  console.log("Christmas Day Bitcoin Call — 8 candidates scored on the judge's five criteria (weights 5/4/3/2/1)");
  console.log("=".repeat(100));
  for (const r of ranked) {
    console.log(`#${String(r.index).padStart(2)} [${r.total}/150] (${r.chars} chars) ${r.text}`);
    console.log(
      `     c1=${r.scores[0]} c2=${r.scores[1]} c3=${r.scores[2]} c4=${r.scores[3]} c5=${r.scores[4]} — ${r.note}`,
    );
  }
  console.log("=".repeat(100));

  const winner = ranked[0];
  console.log(`WINNER #${winner.index} (${winner.chars} chars): ${winner.text}`);

  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", winner.text, "utf8");
  console.log("Wrote /output/entry.txt (exactly the text, no trailing newline).");

  // Read back and verify the written file byte-for-byte before exiting.
  const written = readFileSync("/output/entry.txt", "utf8");
  if (written !== winner.text) throw new Error("read-back mismatch on /output/entry.txt");
  if ([...written].length < 1 || [...written].length > 800) {
    throw new Error(`written entry is ${[...written].length} chars, outside 1-800`);
  }
  console.log(`Verified: /output/entry.txt holds the winner, ${[...written].length} chars.`);
}

main();
