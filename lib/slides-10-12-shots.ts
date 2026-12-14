/**
 * Full-screen photo timings for Slides 10 and 12 (VF_Pres_12.12.26), in seconds into each voiceover take.
 * Kept apart from the components so the cross-fades can be tested.
 */
export type Shot = { from: number; to: number; src: string; label?: string; note?: string; video?: boolean };

export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
export const SHOT_RAMP = 0.6;

/**
 * A shot's opacity. When the next shot starts right where this one ends, the outgoing photo stays
 * fully visible underneath while the next one fades in on top, so the change never dips to black.
 */
export function shotOpacity(shots: readonly Shot[], i: number, t: number) {
  const shot = shots[i];
  const next = shots[i + 1];
  const fadeIn = clamp01((t - shot.from) / SHOT_RAMP);
  if (next && Math.abs(next.from - shot.to) < 0.01) return t < shot.to + SHOT_RAMP ? fadeIn : 0;
  return Math.min(fadeIn, clamp01((shot.to - t) / SHOT_RAMP));
}

/** Consecutive shots that share a label (or note) show it once, without blinking between photos. */
export function runs(shots: readonly Shot[], key: "label" | "note") {
  const out: { text: string; from: number; to: number }[] = [];
  for (const shot of shots) {
    const text = shot[key];
    const last = out[out.length - 1];
    if (text && last && last.text === text && Math.abs(last.to - shot.from) < 0.01) last.to = shot.to;
    else if (text) out.push({ text, from: shot.from, to: shot.to });
  }
  return out;
}

/* Slide 10 — George's s10n1 and Colin's c10n2. */
export const FORCES: readonly Shot[] = [
  { from: -1, to: 1.32, src: "/global-incentives/diplomacy.webp", label: "Foreign governments", note: "Illustrative image" },
  { from: 1.32, to: 3.0, src: "/global-incentives/finance.webp", label: "Financial institutions", note: "Illustrative image" },
  { from: 3.0, to: 4.48, src: "/tech-power/inf-board.webp", label: "Advocacy organizations" },
  { from: 4.48, to: 10.6, src: "/tech-power/inf-capital.webp", label: "Influential individuals" },
  { from: 10.6, to: 14.3, src: "/global-incentives/workers.webp", label: "The American people", note: "Illustrative image" },
  // A noticeable change: each subject replaces the previous one.
  { from: 16.5, to: 18.12, src: "/global-incentives/religion.webp", label: "Religion", note: "Illustrative image" },
  { from: 18.12, to: 19.1, src: "/global-incentives/prophecy.webp", label: "Biblical prophecy", note: "Illustrative image" },
  { from: 19.1, to: 23.5, src: "/global-incentives/ideology.webp", label: "Political ideology", note: "Illustrative image" },
];

// The last photo before a full-screen card is held until the card has faded in over it.
export const QUESTION_AT = 22.9;

export const HUMAN: readonly Shot[] = [
  { from: -1, to: 4.9, src: "/global-incentives/main-street.webp", note: "Illustrative image" },
  { from: 4.9, to: 30, src: "/global-incentives/workers.webp", note: "Illustrative image" },
];

/* Slide 12 — George's s15a–s15d. */
export const EV = (name: string) => `/executing-vision/${name}`;

export const MOVEMENT: readonly Shot[] = [
  { from: 8.5, to: 12.1, src: EV("tpusa-early-1.webp") },
  { from: 12.1, to: 14.1, src: EV("tpusa-early-2.webp") },
  { from: 14.1, to: 16.9, src: EV("tpusa-crowd.mp4"), video: true },
  { from: 16.9, to: 18.9, src: EV("americafest-kirk.webp") },
  { from: 18.9, to: 60, src: EV("americafest-stage.webp"), label: "AmericaFest 2024" },
];

export const VOTING: readonly Shot[] = [
  // Three presidential debates: Bush–Gore (2000), Obama–Romney (2012), Trump–Clinton (2016).
  { from: -1, to: 1.7, src: EV("debate-2000.webp"), label: "Decades of debate" },
  { from: 1.7, to: 3.2, src: EV("debate-2012.webp"), label: "Decades of debate" },
  { from: 3.2, to: 4.85, src: EV("debate-2016.webp"), label: "Decades of debate" },
  { from: 4.85, to: 6.4, src: EV("vote-line-1.webp") },
  { from: 6.4, to: 7.6, src: EV("vote-line-2.webp") },
  { from: 7.6, to: 9.05, src: EV("ballot-box.webp"), note: "Illustrative image" },
  { from: 9.05, to: 13.0, src: EV("tabulation-maricopa.webp"), label: "Ballot tabulation", note: "Maricopa County election workers" },
  { from: 13.0, to: 15.1, src: EV("audit-georgia.webp"), label: "Election auditing", note: "Georgia election workers examining paper ballots" },
  { from: 15.1, to: 18.6, src: EV("vote-line-3.webp") },
];
export const VOTES_QUESTION_AT = 18.0;

export const REPRESENTATION: readonly Shot[] = [
  { from: -1, to: 4.85, src: EV("constitution.webp") },
  // The doc asks for photos of Gavin Newsom, President Obama and Kamala Harris here; none were in the photo emails yet.
  { from: 4.85, to: 9.3, src: EV("capitol-east.webp") },
  { from: 9.3, to: 10.7, src: EV("town-hall-2.webp") },
  { from: 10.7, to: 60, src: EV("town-hall.webp") },
];

export const COMPONENTS = [
  { at: 4.3, src: EV("podcast.webp"), key: "Podcast", label: "Podcast distribution", note: "Illustrative image" },
  { at: 5.7, src: EV("strategy.webp"), key: "Strategy", label: "Strategy", note: "Illustrative image" },
  { at: 7.1, src: EV("tools.webp"), key: "Tools", label: "Operational tools", note: "Illustrative image" },
  { at: 8.5, src: EV("intelligence.webp"), key: "Intelligence", label: "Intelligence", note: "Illustrative image" },
  { at: 9.5, src: EV("people.webp"), key: "People", label: "People", note: "Illustrative image" },
] as const;
export const INFRA: readonly Shot[] = COMPONENTS.map((c, i) => ({
  from: i === 0 ? -1 : c.at,
  to: COMPONENTS[i + 1]?.at ?? 12.6, // held until the architecture card covers it
  src: c.src,
  label: c.label,
  note: c.note,
}));
