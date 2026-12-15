"use client";

import { FLOCK_DOTS } from "@/lib/flock-dots";
import { guestUsStatePaths } from "@/lib/guest-us-state-paths";
import type { ReactNode } from "react";

import { CueStatement, CueSteps, VoiceoverCues, useVoiceoverPosition } from "@/components/voiceover-cues";
import { BlurHalo, PlexusField } from "@/components/plexus-field";

/** Slide 3 — Colin Heaton's personal introduction (VF_Pres_11.08.26; photo, books and channels per 11.16–11.17.26). */
export function ColinIntroSlide() {
  const credentials = ["Military historian", "Author", "Former professor", "U.S. Army & Marine Corps veteran", "Historical film & documentary consultant"];
  return (
    <section className="flex h-full items-center justify-center px-6">
      <div className="mx-auto grid w-full max-w-5xl items-center gap-10 md:grid-cols-[auto_1fr]">
        <div className="mx-auto w-40 overflow-hidden rounded-[1.4rem] border border-[#9beaff]/30 shadow-[0_24px_60px_rgba(0,0,0,0.45)] sm:w-48 md:w-56">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          {/* 11.22.26: the suit portrait George sent, lightly touched up (light, skin tone, studio backdrop). */}
          <img src="/colin/colin-heaton-suit.webp" alt="Colin D. Heaton" className="aspect-[2/3] h-full w-full object-cover object-top" />
        </div>
        <div className="text-center md:text-left">
          <p className="text-[0.72rem] font-semibold uppercase tracking-[0.34em] text-[#9beaff] sm:text-xs">Introducing the narrator</p>
          <h1 className="mt-4 font-display text-[clamp(2.8rem,7vw,5.8rem)] font-semibold leading-[0.95] tracking-[-0.04em] text-[#f4f2ec]">Colin D. Heaton</h1>
          <div className="mx-auto mt-5 h-px w-48 bg-[linear-gradient(90deg,transparent,rgba(1,199,243,0.78),transparent)] md:mx-0 md:bg-[linear-gradient(90deg,rgba(1,199,243,0.78),transparent)]" />
          <ul className="mt-6 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-[0.95rem] text-[#dbe6ec] sm:text-lg md:justify-start">
            {credentials.map((item, i) => (
              <li key={item} className="flex items-center gap-3">
                {i > 0 ? <span aria-hidden="true" className="text-[#9beaff]/60">·</span> : null}
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-5 text-sm leading-6 text-[#a9bcc8] sm:text-base">
            Author of <em className="text-[#f4f2ec]">Above the Reich</em> and <em className="text-[#f4f2ec]">Above the Pacific</em>
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3 md:justify-start">
            {["The Forgotten History Channel", "Heaton's History"].map((channel) => (
              <span key={channel} className="rounded-full border border-[#9beaff]/35 bg-[#9beaff]/[0.08] px-5 py-2 text-[0.8rem] font-semibold uppercase tracking-[0.16em] text-[#9beaff] sm:text-sm">
                {channel}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/** Slide 15 — Executing the Vision: 250 YEARS, then TPUSA archival footage under George. */
// 11.17.26: the slide opens on 1776–2026, fades to 250 YEARS, then EXECUTING THE VISION,
// over the lead-in of s15a before George begins. 11.20.26: more time between them — the
// lead-in is now 8.7s, so each title holds about 2.9s.
const VISION_LEAD_IN = 8.7;
const VISION_TITLES = [
  { text: "1776 – 2026", from: 0, to: 2.9 },
  { text: "250 YEARS", from: 2.9, to: 5.8 },
  // 11.30.26: "EXECUTING THE VISION" struck; READY FOR CHANGE? large on screen, then the slide format.
  { text: "READY FOR CHANGE?", from: 5.8, to: 8.5 },
];

function VisionTitleSequence() {
  const position = useVoiceoverPosition();
  if (position?.src !== "/voices/george-2611/s15a.mp3" || !(position.time < VISION_LEAD_IN)) return null;
  const t = position.time;
  return (
    <div className="pointer-events-none fixed inset-0 z-20 flex items-center justify-center bg-[#07101a]">
      {VISION_TITLES.map((title) => {
        const opacity = Math.max(0, Math.min(1, (t - title.from) / 0.45, (title.to - t) / 0.45));
        return (
          <p key={title.text} className="absolute font-display text-[clamp(2.6rem,8vw,7rem)] font-semibold tracking-[-0.02em] text-[#f4f2ec]" style={{ opacity }}>
            {title.text}
          </p>
        );
      })}
    </div>
  );
}

export function ExecutingVisionSlide() {
  const closing = "/voices/george-2611/s15e.mp3";
  return (
    <section className="flex h-full items-center justify-center px-6 py-10">
      <VisionTitleSequence />
      <div className="mx-auto grid w-full max-w-6xl items-center gap-10 md:grid-cols-[1.2fr_0.8fr]">
        <div className="text-center md:text-left">
          {/* 11.20.26: keep this simpler — the title alone beside the TPUSA footage. */}
          <p className="text-[0.72rem] font-semibold uppercase tracking-[0.34em] text-[#9beaff] sm:text-xs">1776 – 2026 · 250 years</p>
          <h1 className="mt-4 font-display text-[clamp(3rem,7.5vw,6.5rem)] font-semibold leading-[0.92] tracking-[-0.045em] text-[#f4f2ec]">Executing the Vision</h1>
        </div>
        <div className="mx-auto w-full max-w-[19rem] overflow-hidden rounded-[1.2rem] border border-[#9beaff]/30 bg-black shadow-[0_24px_70px_rgba(0,0,0,0.42)]">
          <video
            src="/executing-vision/tpusa-crowd.mp4"
            poster="/executing-vision/tpusa-crowd-poster.jpg"
            className="aspect-[9/16] h-full w-full object-cover"
            autoPlay
            muted
            loop
            playsInline
            aria-label="Charlie Kirk throwing hats into the crowd at a Turning Point USA event"
          />
        </div>
      </div>
      <VoiceoverCues
        cues={[
          { src: closing, from: 0, to: Number.POSITIVE_INFINITY, render: () => <CueStatement eyebrow="TPUSA was a turning point.">This platform is what comes next.</CueStatement> },
        ]}
      />
    </section>
  );
}

const george = (file: string) => `/voices/george-2611/${file}.mp3`;
const colinTrack = (file: string) => `/voices/colin-2611/${file}.mp3`;

/**
 * 11.17.26 (rev 2): a photo for each example as Colin names it (seconds into c10a).
 * Rockets: SpaceX (CC0). Ghost X: U.S. Army photo (public domain). Musk: U.S. Air Force photo (public domain).
 * The AI data center, orbital data center and Warhound images are illustrative renders.
 */
const LONG_GAME_EXAMPLES = [
  { at: 7.1, src: "/long-game/ai-at-scale.webp", title: "Artificial intelligence at scale", caption: "OpenAI · Google DeepMind · Anthropic · xAI · Meta", note: "Illustrative" },
  { at: 9.3, src: "/long-game/reusable-rockets.webp", title: "Reusable rockets", caption: "SpaceX Falcon Heavy side boosters landing, 2018", note: "Photo: SpaceX" },
  { at: 11.0, src: "/long-game/anduril-ghost-x.webp", title: "Autonomous systems", caption: "Anduril Ghost X at Redstone Arsenal", note: "Photo: U.S. Army" },
  { at: 12.6, src: "/long-game/space-data-center.webp", title: "Private space infrastructure", caption: "AI data centers in orbit", note: "Concept render" },
  // 11.20.26: "Software transforming government" is cut; Warhound shows its homepage image, slowly zooming.
  { at: 14.3, src: "/long-game/warhound-dogs.webp", title: "Entire industries rebuilt around technology", caption: "Warhound — the advanced canine genetics & cybernetic platform (Colossal Biosciences · Anduril)", note: "Image: warhound.com" },
] as const;

const LONG_GAME_EXAMPLES_START = 7.1;
const LONG_GAME_PEOPLE_AT = 17.6;

function LongGameExamples({ time }: { time: number }) {
  const current = LONG_GAME_EXAMPLES.reduce((found, item, i) => (time >= item.at ? i : found), 0);
  const people = time >= LONG_GAME_PEOPLE_AT;
  // 11.20.26: "The Long Game" holds in the center of the screen until the first example appears.
  const intro = time < LONG_GAME_EXAMPLES_START;
  const last = LONG_GAME_EXAMPLES[LONG_GAME_EXAMPLES.length - 1];
  const zoom = 1 + 0.14 * Math.max(0, Math.min(1, (time - last.at) / (LONG_GAME_PEOPLE_AT - last.at)));
  return (
    <div className="pointer-events-none fixed inset-0 bg-[#07101a]">
      {LONG_GAME_EXAMPLES.map((item, i) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          key={item.src}
          src={item.src}
          alt={item.title}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${!intro && !people && i === current ? "opacity-100" : "opacity-0"}`}
          style={item === last ? { transform: `scale(${zoom})` } : undefined}
        />
      ))}
      <div className={`absolute inset-0 flex items-center justify-center bg-[#07101a] px-6 transition-opacity duration-500 ${intro ? "opacity-100" : "opacity-0"}`}>
        <div className="text-center">
          <p className="text-[0.72rem] font-semibold uppercase tracking-[0.34em] text-[#9beaff] sm:text-xs">Beneath the Noise / 02</p>
          <p className="mt-4 font-display text-[clamp(3rem,9vw,7.5rem)] font-semibold leading-none tracking-[-0.04em] text-[#f4f2ec]">The Long Game</p>
        </div>
      </div>
      <div className={`absolute inset-0 flex items-center justify-center bg-[#07101a] px-6 transition-opacity duration-700 ${people ? "opacity-100" : "opacity-0"}`}>
        <div className="flex max-w-4xl flex-col items-center gap-8 text-center md:flex-row md:text-left">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/long-game/elon-musk.webp" alt="Elon Musk" className="h-[min(52vh,26rem)] rounded-[1.4rem] border border-[#9beaff]/30 object-cover shadow-[0_24px_60px_rgba(0,0,0,0.45)]" />
          <div>
            <p className="text-[0.72rem] font-semibold uppercase tracking-[0.32em] text-[#9beaff] sm:text-xs">Decades pursuing ideas others doubted</p>
            <p className="mt-3 font-display text-[clamp(2rem,4.6vw,4rem)] font-semibold leading-none tracking-[-0.03em] text-[#f4f2ec]">Elon Musk</p>
            <p className="mt-3 text-sm text-[#a9bcc8]">SpaceX · Tesla · Starlink · xAI</p>
            <p className="mt-6 text-[0.65rem] uppercase tracking-[0.2em] text-white/40">Photo: U.S. Air Force</p>
          </div>
        </div>
      </div>
      {!people && !intro ? (
        <>
          <div className="absolute inset-x-0 top-0 h-48 bg-[linear-gradient(180deg,rgba(7,16,26,0.9),transparent)]" />
          <div className="absolute left-6 top-6 max-w-[calc(100vw-7rem)] sm:left-10 sm:top-8">
            <p className="font-display text-[clamp(1.5rem,3.4vw,2.8rem)] font-semibold tracking-[-0.01em] text-[#f4f2ec]">{LONG_GAME_EXAMPLES[current].title}</p>
            <p className="mt-1 text-sm text-[#cfe3ec]">{LONG_GAME_EXAMPLES[current].caption}</p>
            {LONG_GAME_EXAMPLES[current].note ? <p className="mt-1 text-[0.65rem] uppercase tracking-[0.2em] text-white/45">{LONG_GAME_EXAMPLES[current].note}</p> : null}
          </div>
        </>
      ) : null}
    </div>
  );
}

/**
 * 11.27.26: while George speaks (s10a), "The Long Game" stays on the left with his words as
 * subtitles beside it; the sectors come in with photos (Anduril, Palantir, Flock), then the
 * persistence → influence creative stays at the end.
 * 12.12.26: subtitles re-timed to the s10a take word by word; each word lights as George says it.
 * Times are word starts in seconds (Whisper on public/voices/george-2611/s10a.mp3).
 */
const LONG_GAME_GEORGE_LINES: readonly (readonly [string, number])[][] = [
  [["Critics", 0], ["dismissed", 0.3], ["their", 0.78], ["vision.", 1.06]],
  [["The", 1.72], ["technology", 1.8], ["failed.", 2.28]],
  [["Capital", 3.0], ["disappeared.", 3.44]],
  [["Timelines", 4.35], ["slipped.", 4.72]],
  [["But", 5.48], ["they", 5.56], ["stayed", 5.72], ["in", 6.04], ["the", 6.26], ["arena.", 6.36]],
  [["They", 6.98], ["built.", 7.08], ["Failed.", 7.72]],
  [["Raised", 8.4], ["capital.", 8.76], ["Lost", 9.7], ["capital.", 9.78]],
  [["Rebuilt.", 10.7], ["And", 11.38], ["tried", 11.5], ["again.", 11.74]],
  [["Over", 12.34], ["time,", 12.54], ["ideas", 13.14], ["once", 13.38], ["considered", 13.68], ["impossible", 14.16], ["became", 14.84], ["valuable", 15.46], ["capabilities.", 15.92]],
  [["Those", 16.96], ["capabilities", 17.1], ["entered—", 17.7]],
];

/** Sectors named by George (word starts in s10a). `src` is a photo; without one the sector shows as a title card. */
const LONG_GAME_SECTORS: readonly { at: number; title: string; caption: string; src?: string; note?: string }[] = [
  { at: 18.24, title: "Industry", caption: "Manufacturing · Energy · Logistics" },
  { at: 20.5, title: "Defense", caption: "Anduril — autonomous systems (Ghost X at Redstone Arsenal)", src: "/long-game/anduril-ghost-x.webp", note: "Photo: U.S. Army" },
  { at: 21.26, title: "Government", caption: "Palantir Technologies · CEO Alex Karp", src: "/long-game/palantir-karp.webp", note: "Photo: UK Government · CC BY 2.0" },
  { at: 23.22, title: "Capital markets", caption: "Trillions in market value" },
  { at: 25.12, title: "National infrastructure", caption: "Flock Safety — license-plate cameras across thousands of U.S. communities", src: "/long-game/flock-camera.webp", note: "Photo: Tony Webster · CC BY 2.0" },
];

/** 12.12.26: after the Flock photo, the camera locations spread across a map of the U.S. */
const FLOCK_MAP_AT = 25.75;
const FLOCK_POINTS = FLOCK_DOTS.split(" ").map((p) => p.split(",").map(Number) as [number, number]);

function FlockMap({ progress }: { progress: number }) {
  const shown = Math.round(FLOCK_POINTS.length * progress);
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#07101a]/90 px-6" style={{ opacity: Math.min(1, progress * 3) }}>
      <svg viewBox="0 0 975 610" className="w-[min(92vw,140vh)] max-h-[72vh]" role="img" aria-label="Illustrative spread of Flock license-plate cameras across the United States">
        {guestUsStatePaths.filter((s) => s.name !== "Alaska" && s.name !== "Hawaii").map((s) => (
          <path key={s.fips} d={s.d} fill="#0e2232" stroke="#9beaff" strokeOpacity="0.28" strokeWidth="0.8" />
        ))}
        {FLOCK_POINTS.slice(0, shown).map(([x, y], i) => <circle key={i} cx={x} cy={y} r="1.6" fill="#ff5a4e" opacity="0.85" />)}
      </svg>
      <p className="mt-3 text-center text-[0.65rem] uppercase tracking-[0.2em] text-white/50">Illustrative — estimated spread of Flock cameras, not exact locations</p>
    </div>
  );
}

// 11.27.26: pauses after each sector in s10a so every photo holds (sectors and steps moved later).
const LONG_GAME_STEPS_AT = 27.06;

function LongGameGeorge({ time }: { time: number }) {
  const sectors = time >= LONG_GAME_SECTORS[0].at;
  const line = LONG_GAME_GEORGE_LINES.reduce((found, l, i) => (time >= l[0][1] ? i : found), 0);
  const sector = LONG_GAME_SECTORS.reduce((found, item, i) => (time >= item.at ? i : found), 0);
  const current = LONG_GAME_SECTORS[sector];
  return (
    <div className="pointer-events-none fixed inset-0 bg-[#07101a]">
      {/* Subtitles beside "The Long Game" */}
      <div className={`absolute inset-0 grid items-center gap-8 px-8 transition-opacity duration-500 md:grid-cols-[0.8fr_1.2fr] md:px-16 ${sectors ? "opacity-0" : "opacity-100"}`}>
        <div className="text-center md:text-left">
          <p className="text-[0.72rem] font-semibold uppercase tracking-[0.34em] text-[#9beaff] sm:text-xs">Beneath the Noise / 02</p>
          <p className="mt-4 font-display text-[clamp(2.6rem,6.5vw,6rem)] font-semibold leading-[0.95] tracking-[-0.04em] text-[#f4f2ec]">The Long Game</p>
        </div>
        <div className="relative min-h-[10rem] border-[#9beaff]/30 md:border-l md:pl-12">
          {LONG_GAME_GEORGE_LINES.map((l, i) => (
            <p key={i} className={`absolute inset-x-0 top-1/2 -translate-y-1/2 text-center font-display text-[clamp(1.6rem,3.6vw,3.2rem)] font-medium leading-[1.18] tracking-[-0.02em] text-[#f4f2ec] transition-opacity duration-300 md:left-12 md:text-left ${i === line ? "opacity-100" : "opacity-0"}`}>
              {l.map(([word, at], k) => (
                <span key={k} className="transition-colors duration-150" style={{ color: time >= at ? "#f4f2ec" : "rgba(244,242,236,0.28)" }}>{k > 0 ? " " : ""}{word}</span>
              ))}
            </p>
          ))}
        </div>
      </div>
      {/* Sectors */}
      {LONG_GAME_SECTORS.map((item, i) =>
        item.src ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img key={item.title} src={item.src} alt={item.caption} className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${sectors && i === sector ? "opacity-100" : "opacity-0"}`} />
        ) : null,
      )}
      {sectors ? (
        <>
          <div className={`absolute inset-0 ${current.src ? "bg-[linear-gradient(180deg,rgba(7,16,26,0.85),rgba(7,16,26,0.15)_45%,rgba(7,16,26,0.6))]" : "bg-[#07101a]"}`} />
          <div className={`absolute ${current.src ? "left-6 top-6 sm:left-10 sm:top-8" : "inset-0 flex items-center justify-center px-6 text-center"}`}>
            <div>
              <p className="text-[0.7rem] font-semibold uppercase tracking-[0.32em] text-[#9beaff] sm:text-xs">Those capabilities entered—</p>
              <p className={`mt-2 font-display font-semibold tracking-[-0.02em] text-[#f4f2ec] ${current.src ? "text-[clamp(1.8rem,4vw,3.4rem)]" : "text-[clamp(3rem,9vw,7.5rem)] leading-none"}`}>{current.title}</p>
              <p className="mt-2 text-sm text-[#cfe3ec] sm:text-base">{current.caption}</p>
              {current.note ? <p className="mt-1 text-[0.65rem] uppercase tracking-[0.2em] text-white/45">{current.note}</p> : null}
            </div>
          </div>
          {time >= FLOCK_MAP_AT ? <FlockMap progress={Math.min(1, (time - FLOCK_MAP_AT) / (LONG_GAME_STEPS_AT - FLOCK_MAP_AT - 0.1))} /> : null}
        </>
      ) : null}
    </div>
  );
}

function LongGameEndCard() {
  return (
    <div className="pointer-events-none fixed inset-0 flex flex-col items-center justify-center bg-[radial-gradient(ellipse_at_center,rgba(42,83,108,.45),#07101a_70%)] px-6 text-center">
      <p className="text-[0.75rem] font-semibold uppercase tracking-[0.34em] text-[#9beaff] sm:text-sm">And that is</p>
      <p className="mt-4 animate-[longGameEnd_1.6s_ease-out_both] font-display text-[clamp(3.2rem,10vw,8.5rem)] font-semibold leading-none tracking-[-0.045em] text-[#f4f2ec]">The Long Game</p>
      <p className="mt-8 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-[#9bb8ca] sm:text-sm">
        {["Persistence", "Capability", "Scale", "Influence"].map((s, i) => (
          <span key={s} className="flex items-center gap-3">{i > 0 ? <span aria-hidden="true" className="text-[#9beaff]">→</span> : null}{s}</span>
        ))}
      </p>
      <style>{`@keyframes longGameEnd { from { opacity: 0; transform: scale(.94); letter-spacing: 0 } to { opacity: 1; transform: scale(1) } }`}</style>
    </div>
  );
}

/** Slide 10 — the long game: example photos as Colin names them, then George's subtitles, sectors and persistence → influence. */
export function LongGameCues() {
  const s10a = george("s10a");
  return (
    <VoiceoverCues
      cues={[
        { src: colinTrack("c10a"), from: 0, to: 23.8, render: (p) => <LongGameExamples time={p * 23.8} /> },
        // Starts just after 0 so nothing shows while s10a waits for the video to be watched.
        { src: s10a, from: 0.02, to: LONG_GAME_STEPS_AT, render: (p) => <LongGameGeorge time={0.02 + p * (LONG_GAME_STEPS_AT - 0.02)} /> },
        // Kept from the earlier edit: each step lands as George says it (27.06s, 28.96s, 30.7s, 31.53s in the 11.27 take with sector pauses).
        { src: s10a, from: LONG_GAME_STEPS_AT, to: Number.POSITIVE_INFINITY, render: (p) => (
          <CueSteps steps={["PERSISTENCE", "CAPABILITY", "SCALE", "INFLUENCE"]} progress={atTimes([0, 1.9, 3.64, 4.47], 6.4)(Math.min(1, p))} />
        ) },
        // 11.27.26: the closing line gets its own end card instead of falling back to the busy slide.
        { src: george("s10b"), from: 0, to: Number.POSITIVE_INFINITY, render: () => <LongGameEndCard /> },
      ]}
    />
  );
}

/**
 * CueSteps reveals step i once progress reaches i / steps.length. This maps a cue's
 * progress to that scale so each step appears at its own time (seconds into the cue).
 */
function atTimes(times: readonly number[], span: number) {
  return (progress: number) => (times.filter((t) => progress * span >= t).length - 1) / times.length;
}

/** Full-screen subtitles: the current spoken line and nothing else. */
function Subtitles({ time, lines }: { time: number; lines: readonly { at: number; text: string }[] }) {
  const current = lines.reduce((found, line, i) => (time >= line.at ? i : found), 0);
  return (
    <div className="pointer-events-none fixed inset-0 z-20 flex items-center justify-center bg-[#07101a] px-8">
      {lines.map((line, i) => (
        <p key={line.text} className={`absolute max-w-5xl text-center font-display text-[clamp(1.8rem,4.4vw,4rem)] font-medium leading-[1.2] tracking-[-0.02em] text-[#f4f2ec] transition-opacity duration-500 ${i === current ? "opacity-100" : "opacity-0"}`}>
          {line.text}
        </p>
      ))}
    </div>
  );
}

/*
 * Slide 8 — Technological Power (Slide 8 production guide, 12.11.26). Colin's c11a has short
 * pauses after each item so every visual holds (cuts below; times are in the paced take). Then
 * the harder question (c11b1, with a silent THE POWER OF NETWORKS card in its 3-second tail),
 * George's architecture of influence (s11c) and Colin's THE NETWORK (c11c).
 * Photos come from the client's Slide 8 asset pack; those marked illustrative are not documentary.
 */
const C11A_CUTS = [[3.82, 1.2], [8.82, 1.0], [10.66, 1.2], [20.65, 1.2], [21.68, 1.2], [23.34, 1.6], [24.1, 1.4], [25.66, 1.4], [37.68, 0.8]] as const;
/** A word start in the original c11a take, moved to the paced take. */
const paced = (t: number) => t + C11A_CUTS.reduce((sum, [cut, pause]) => (t >= cut ? sum + pause : sum), 0);

const BG = "pointer-events-none fixed inset-0 bg-[#07101a]";
const EYEBROW = "text-[0.72rem] font-semibold uppercase tracking-[0.32em] text-[#9beaff] sm:text-xs";
const shown = (on: boolean) => (on ? "opacity-100" : "translate-y-2 opacity-0");

/** Text over the bottom of a photo, on a blurred strip that fades upward. Sizes follow the panel width. */
function PhotoCaption({ children, align = "left" }: { children: ReactNode; align?: "left" | "center" }) {
  return (
    <figcaption className={`absolute inset-x-0 bottom-0 ${align === "center" ? "text-center" : ""}`}>
      <div aria-hidden="true" className="absolute inset-0 -top-10 bg-[#07101a]/55 backdrop-blur-md [mask-image:linear-gradient(to_top,black_55%,transparent)]" />
      <div className="relative px-[7cqw] pb-[7cqw] pt-2">{children}</div>
    </figcaption>
  );
}

function Photo({ src, alt, className = "" }: { src: string; alt: string; className?: string }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} alt={alt} className={`h-full w-full object-cover ${className}`} />;
}

const PERSONALITIES = [
  { name: "Elon Musk", src: "/tech-power/p-musk.webp" },
  { name: "Palmer Luckey", src: "/tech-power/p-luckey.webp" },
  { name: "Sam Altman", src: "/tech-power/p-altman.webp" },
  { name: "Jensen Huang", src: "/tech-power/p-huang.webp" },
] as const;

/** 01 — four editorial portraits together on "Don't"; a slow pull back on "represent". */
function Personalities({ time }: { time: number }) {
  const look = time >= 2.28;
  return (
    <div className={`${BG} flex flex-col items-center justify-center px-6`}>
      <div className="grid w-full max-w-5xl grid-cols-4 gap-3 transition-transform ease-out sm:gap-4" style={{ transform: `scale(${look ? 0.9 : 1.04})`, transitionDuration: "2400ms" }}>
        {PERSONALITIES.map((p) => (
          <figure key={p.name} className="m-0 overflow-hidden rounded-xl">
            <div className="aspect-[4/5]"><Photo src={p.src} alt={p.name} className="grayscale-[30%]" /></div>
            <figcaption className="mt-2 text-center text-[0.65rem] uppercase tracking-[0.18em] text-[#9bb8ca] sm:text-xs">{p.name}</figcaption>
          </figure>
        ))}
      </div>
      <p className="mt-8 text-center font-display text-[clamp(1.6rem,3.8vw,3.4rem)] font-semibold tracking-[-0.03em] text-[#f4f2ec]">
        {look ? "Look at what they represent." : "Don’t get lost in the personalities."}
      </p>
    </div>
  );
}

const DIMENSIONS = [
  { at: paced(7.02), label: "Economic", src: "/tech-power/economic-colossus.webp", alt: "Rows of GPU servers inside xAI’s Colossus supercomputer" },
  { at: paced(7.94), label: "Military", src: "/tech-power/military-fury.webp", alt: "Anduril Fury autonomous combat aircraft" },
  { at: paced(9.1), label: "Geopolitical", src: "/tech-power/geopolitical-euv.webp", alt: "ASML lithography machine in a semiconductor cleanroom" },
] as const;

/** 02 — a left-to-right triptych, one panel per keyword, held through "Across their different ambitions…". */
function Triptych({ time }: { time: number }) {
  const pattern = time >= paced(10.82);
  return (
    <div className={`${BG} flex flex-col items-center justify-center px-5 sm:px-10`}>
      <p className={`${EYEBROW} text-center`}>Technology is becoming one of the defining sources of power</p>
      <div className={`mt-6 grid w-full max-w-6xl grid-cols-3 gap-3 transition-[opacity,filter] duration-700 sm:gap-4 ${pattern ? "opacity-35 blur-[6px]" : ""}`}>
        {DIMENSIONS.map((d) => (
          <figure key={d.label} className={`relative m-0 h-[min(62vh,48vw)] overflow-hidden rounded-2xl transition-all duration-700 [container-type:inline-size] ${shown(time >= d.at)}`}>
            <Photo src={d.src} alt={d.alt} />
            <PhotoCaption align="center"><p className="font-display text-[clamp(0.8rem,10cqw,2.6rem)] font-semibold uppercase tracking-[0.04em] text-[#f4f2ec]">{d.label}</p></PhotoCaption>
          </figure>
        ))}
      </div>
      {pattern ? (
        <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
          <p className={EYEBROW}>Across their different ambitions, one pattern emerges</p>
          <p className="mt-5 max-w-5xl font-display text-[clamp(2rem,4.6vw,4.2rem)] font-semibold leading-[1.05] tracking-[-0.03em] text-[#f4f2ec]">An effort to build technologies with the potential to shape the next century.</p>
        </div>
      ) : null}
    </div>
  );
}

const PILLARS = [
  { at: paced(19.22), label: "Artificial intelligence", src: "/tech-power/pillar-ai.webp", detail: "OpenAI · Anthropic · xAI · Google DeepMind · Meta AI" },
  { at: paced(20.82), label: "Robotics", src: "/tech-power/pillar-robotics.webp", detail: "Figure AI humanoid at BMW · Tesla Optimus · Boston Dynamics" },
  { at: paced(21.82), label: "Advanced manufacturing", src: "/tech-power/pillar-manufacturing.webp", detail: "SpaceX Starbase · Anduril Arsenal-1 · TSMC", note: "Illustrative image" },
  { at: paced(23.52), label: "Energy", src: "/tech-power/pillar-energy.webp", detail: "Grid-scale batteries · turbines · advanced nuclear" },
  { at: paced(24.32), label: "Digital infrastructure", src: "/tech-power/pillar-infrastructure.webp", detail: "Hyperscale data centers · NVIDIA GPUs · Starlink", note: "Illustrative image" },
] as const;

const ACCELERATE = [
  { at: paced(25.9), text: "Accelerate development" },
  { at: paced(28.12), text: "Remove barriers" },
  { at: paced(29.58), text: "Mobilize capital" },
  { at: paced(30.94), text: "Expand domestic capability" },
] as const;

/** 03–04 — five equal panels, one per beat; then dimmed under one overlay at a time. */
function Pillars({ time }: { time: number }) {
  const overlay = [...ACCELERATE].reverse().find((a) => time >= a.at);
  return (
    <div className={`${BG} flex items-center justify-center px-4 sm:px-8`}>
      <div className={`grid w-full max-w-7xl grid-cols-5 gap-2 transition-[opacity,filter] duration-700 sm:gap-3 ${overlay ? "opacity-30 blur-[6px]" : ""}`}>
        {PILLARS.map((p) => (
          <figure key={p.label} className={`relative m-0 h-[min(70vh,56vw)] overflow-hidden rounded-2xl transition-all duration-700 [container-type:inline-size] ${shown(time >= p.at)}`}>
            <Photo src={p.src} alt={p.label} />
            <PhotoCaption>
              <p className="font-display text-[clamp(0.6rem,9cqw,1.45rem)] font-semibold uppercase leading-[1.08] tracking-[0.01em] text-[#f4f2ec] [overflow-wrap:anywhere]">{p.label}</p>
              <p className="mt-[3cqw] text-[clamp(0.5rem,6cqw,0.82rem)] leading-snug text-[#c9d8e2]">{p.detail}</p>
              {"note" in p ? <p className="mt-[2cqw] text-[clamp(0.45rem,4.6cqw,0.62rem)] uppercase tracking-[0.16em] text-white/50">{p.note}</p> : null}
            </PhotoCaption>
          </figure>
        ))}
      </div>
      {overlay ? (
        <p key={overlay.text} className="absolute max-w-5xl px-6 text-center font-display text-[clamp(2rem,6vw,5.4rem)] font-semibold uppercase leading-[0.98] tracking-[-0.02em] text-[#f4f2ec] [text-shadow:0_2px_24px_rgba(7,16,26,.8)]">{overlay.text}</p>
      ) : null}
    </div>
  );
}

const GOV_INDUSTRY_WORDS: readonly (readonly [string, number, boolean?])[] = [
  ["Bring", 44.06], ["government", 44.7], ["and", 45.1], ["industry", 45.45], ["together—", 45.88],
  ["to", 46.4, true], ["move", 46.74, true], ["faster.", 47.04, true],
];

/** 05 — separate government and industry tracks that converge on "together". */
function GovernmentIndustry({ time }: { time: number }) {
  const together = time >= paced(35.24);
  const tracks = [
    { label: "Government", src: "/tech-power/gov-pentagon.webp", alt: "The Pentagon at dusk" },
    { label: "Industry", src: "/tech-power/industry-starbase.webp", alt: "SpaceX Starbase, Texas" },
  ] as const;
  return (
    <div className={`${BG} flex flex-col items-center justify-center px-5`}>
      <p className={EYEBROW}>And increasingly</p>
      <div className="relative mt-6 flex w-full max-w-6xl items-center justify-center">
        {tracks.map((t, i) => (
          <figure key={t.label} className={`relative m-0 h-[min(52vh,36vw)] w-1/2 overflow-hidden rounded-2xl transition-[transform,filter] duration-[1400ms] ease-out ${together ? "blur-[3px]" : ""}`} style={{ transform: `translateX(${together ? (i === 0 ? 12 : -12) : (i === 0 ? -2 : 2)}%)`, zIndex: i, opacity: together && i === 1 ? 0.82 : 1 }}>
            <Photo src={t.src} alt={t.alt} />
            <div className="absolute inset-0 bg-[rgba(7,16,26,.35)]" />
            <figcaption className={`absolute top-4 ${i === 0 ? "left-5" : "right-5"} rounded-lg bg-[#07101a]/45 px-3 py-1 backdrop-blur-md font-display text-[clamp(1.2rem,2.4vw,2.2rem)] font-semibold uppercase tracking-[0.06em] text-[#f4f2ec] transition-opacity duration-700 ${together ? "opacity-0" : ""}`}>{t.label}</figcaption>
          </figure>
        ))}
        <p className={`absolute z-10 rounded-xl border border-[#9beaff]/30 bg-[#07101a]/50 px-6 py-3 backdrop-blur-md font-display text-[clamp(1.6rem,3.6vw,3.2rem)] font-semibold uppercase tracking-[0.02em] text-[#9beaff] transition-all duration-700 ${shown(together)}`}>Accelerated capability</p>
      </div>
      {/* 12.12.26: each word lights as Colin says it (word starts in the paced c11a take). */}
      <p className="mt-6 font-display text-[clamp(1.2rem,2.4vw,2rem)] tracking-[-0.02em]">
        {GOV_INDUSTRY_WORDS.map(([word, at, accent], i) => (
          <span key={i} className="transition-colors duration-150" style={{ color: time >= at ? (accent ? "#9beaff" : "#f4f2ec") : "rgba(244,242,236,0.25)" }}>{i > 0 ? " " : ""}{word}</span>
        ))}
      </p>
      <p className="mt-3 text-[0.6rem] uppercase tracking-[0.2em] text-white/40">Illustrative images</p>
    </div>
  );
}

/** 06 — the national-power statement over a dark industrial aerial. */
function NationalPower({ time }: { time: number }) {
  const strategy = time >= paced(40.3);
  return (
    <div className={`${BG} flex flex-col items-center justify-center px-6 text-center`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/tech-power/industry-starbase.webp" alt="" className="absolute inset-0 h-full w-full scale-105 object-cover opacity-25 blur-[5px]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(7,16,26,.55),rgba(7,16,26,.95))]" />
      <p className={`relative font-display text-[clamp(1.4rem,3vw,2.6rem)] tracking-[-0.02em] transition-colors duration-700 ${strategy ? "text-[#9bb8ca]" : "text-[#f4f2ec]"}`}>This is more than technological progress.</p>
      <p className={`relative mt-6 max-w-6xl font-display text-[clamp(3rem,8.5vw,7.5rem)] font-semibold leading-[0.95] tracking-[-0.045em] text-[#f4f2ec] transition-all duration-700 ${shown(strategy)}`}>It is a strategy for national power.</p>
    </div>
  );
}

const PARADOX = [
  { at: 2.68, label: "Technology", src: "/tech-power/pillar-ai.webp" },
  { at: 4.62, label: "Capital", src: "/tech-power/inf-capital.webp" },
  { at: 6.2, label: "Talent", src: "/tech-power/geopolitical-euv.webp" },
  { at: 7.84, label: "Institutions", src: "/tech-power/gov-pentagon.webp" },
] as const;

/** 07–09 — the harder question, the four "exists" panels, the question itself, then the silent card. */
function HarderQuestion({ time }: { time: number }) {
  if (time < 2.6) {
    return <div className={`${BG} flex items-center justify-center px-6 text-center`}><p className="font-display text-[clamp(2.4rem,6vw,5.4rem)] font-semibold tracking-[-0.03em] text-[#f4f2ec]">And that leads to a harder question.</p></div>;
  }
  if (time < 11.55) {
    return (
      <div className={`${BG} flex items-center justify-center px-5 sm:px-10`}>
        <div className="grid w-full max-w-6xl grid-cols-4 gap-3 sm:gap-4">
          {PARADOX.map((p) => (
            <figure key={p.label} className={`relative m-0 h-[min(60vh,40vw)] overflow-hidden rounded-2xl transition-all duration-700 [container-type:inline-size] ${shown(time >= p.at)}`}>
              <Photo src={p.src} alt={p.label} className="grayscale-[40%]" />
              <PhotoCaption align="center">
                <p className="font-display text-[clamp(0.7rem,10cqw,2.2rem)] font-semibold uppercase tracking-[0.03em] text-[#f4f2ec]">{p.label}</p>
                <p className="text-[clamp(0.5rem,5cqw,0.75rem)] uppercase tracking-[0.24em] text-[#9beaff]">exists</p>
              </PhotoCaption>
            </figure>
          ))}
        </div>
      </div>
    );
  }
  if (time < 14.9) {
    return <div className={`${BG} flex items-center justify-center px-6 text-center`}><p className="max-w-5xl font-display text-[clamp(2.2rem,5.4vw,4.8rem)] font-semibold leading-[1.05] tracking-[-0.03em] text-[#f4f2ec]">Why is changing the system itself still so difficult?</p></div>;
  }
  return (
    <div className={`${BG} flex items-center justify-center px-6 text-center`}>
      <PlexusField />
      <BlurHalo><p className="font-display text-[clamp(2.2rem,6.4vw,5.8rem)] font-semibold uppercase tracking-[-0.02em] text-[#f4f2ec]">The power of networks</p></BlurHalo>
    </div>
  );
}

const INFLUENCE = [
  { at: 10.58, title: "Donors", src: "/tech-power/inf-board.webp", examples: "e.g. George Soros · the Koch network · Michael Bloomberg · Elon Musk" },
  { at: 11.34, title: "Foundations", src: "/tech-power/inf-board.webp", examples: "Gates · Open Society · Ford · Bradley" },
  { at: 12.5, title: "Advocacy organizations", src: "/tech-power/inf-hearing.webp", examples: "ACLU · NRA · AARP · Heritage Action" },
  { at: 14.1, title: "Political networks", src: "/tech-power/inf-hearing.webp", examples: "ActBlue · WinRed · Americans for Prosperity · Turning Point USA" },
  { at: 15.46, title: "Media", src: "/tech-power/inf-newsroom.webp", examples: "Cable news · national newspapers · X · podcasts" },
  { at: 16.34, title: "Legal institutions", src: "/tech-power/inf-court.webp", examples: "Federalist Society · American Constitution Society" },
  { at: 17.76, title: "Private capital", src: "/tech-power/inf-capital.webp", examples: "BlackRock · Vanguard · Andreessen Horowitz · Founders Fund" },
  { at: 18.94, title: "Competing centers of influence", examples: "Silicon Valley · Wall Street · Washington · Beijing" },
] as const;

/** 10–11 — one evolving network around public policy, one node per beat. */
function InfluenceNetwork({ time }: { time: number }) {
  return (
    <div className={`${BG} overflow-hidden`}>
      <PlexusField density={0.8} dim />
      <svg aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
        {INFLUENCE.map((n, i) => {
          const a = (i / INFLUENCE.length) * Math.PI * 2 - Math.PI / 2;
          return <line key={n.title} x1="50" y1="50" x2={50 + Math.cos(a) * 36} y2={50 + Math.sin(a) * 36} stroke="#9beaff" strokeWidth="0.12" style={{ opacity: time >= n.at ? 0.55 : 0, transition: "opacity .5s" }} />;
        })}
      </svg>
      <div className="absolute left-1/2 top-1/2 flex h-[min(11rem,17vw)] w-[min(11rem,17vw)] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border border-[#9beaff]/60 bg-[#07101a]/70 px-3 text-center shadow-[0_0_60px_rgba(155,234,255,.18)] backdrop-blur-md">
        <p className="text-[clamp(0.4rem,1.05vw,0.65rem)] uppercase tracking-[0.18em] text-[#9beaff]">An architecture of</p>
        <p className="font-display text-[clamp(0.95rem,2.3vw,1.6rem)] font-semibold uppercase leading-tight text-[#f4f2ec]">Influence</p>
        <p className="mt-1 text-[clamp(0.38rem,0.95vw,0.6rem)] uppercase tracking-[0.16em] text-[#9bb8ca]">behind public policy</p>
      </div>
      {INFLUENCE.map((n, i) => {
        const a = (i / INFLUENCE.length) * Math.PI * 2 - Math.PI / 2;
        const on = time >= n.at;
        const current = on && !INFLUENCE[i + 1]?.at ? time < n.at + 1.2 : on && time < INFLUENCE[i + 1].at;
        return (
          <div key={n.title} className={`absolute flex w-[min(15rem,21vw)] -translate-x-1/2 -translate-y-1/2 flex-col items-center text-center transition-all duration-500 ${on ? "opacity-100" : "scale-90 opacity-0"}`} style={{ left: `${50 + Math.cos(a) * 36}%`, top: `${50 + Math.sin(a) * 36}%` }}>
            <div className={`h-[min(5rem,6.5vw)] w-[min(5rem,6.5vw)] overflow-hidden rounded-full border-2 bg-[#0d1c2a] ${current ? "border-[#9beaff]" : "border-[#9beaff]/40"}`}>
              {"src" in n ? <Photo src={n.src} alt="" /> : <div className="flex h-full w-full items-center justify-center font-display text-2xl text-[#9beaff]">◎</div>}
            </div>
            <div className="mt-1.5 rounded-lg bg-[#07101a]/55 px-2 py-1 backdrop-blur-md">
              <p className="font-display text-[clamp(0.62rem,1.3vw,1.15rem)] font-semibold uppercase leading-tight tracking-[0.03em] text-[#f4f2ec]">{n.title}</p>
              <p className="text-[clamp(0.5rem,0.85vw,0.7rem)] leading-snug text-[#9bb8ca]">{n.examples}</p>
            </div>
          </div>
        );
      })}
      <p className="absolute bottom-4 left-0 right-0 text-center text-[0.6rem] uppercase tracking-[0.2em] text-white/40">Illustrative examples from across the political spectrum · not a single coordinated agenda</p>
    </div>
  );
}

const REALITY = [
  { at: 25.4, text: "Funded" },
  { at: 26.58, text: "Permitted" },
  { at: 27.82, text: "Adopted" },
  { at: 30.1, text: "Institutionalized" },
] as const;

/** 12 — from what is possible to what becomes reality. */
function PossibleToReality({ time }: { time: number }) {
  const networks = time >= 23.8;
  return (
    <div className={`${BG} flex flex-col items-center justify-center px-6 text-center`}>
      <div className="flex w-full max-w-6xl flex-col items-center gap-6 lg:flex-row lg:items-stretch lg:justify-center">
        <div className="flex min-w-[16rem] flex-col justify-center rounded-2xl border border-white/15 bg-white/[0.03] px-8 py-6">
          <p className="font-display text-[clamp(1.6rem,3vw,2.6rem)] font-semibold uppercase text-[#f4f2ec]">Technology</p>
          <p className="mt-1 text-sm uppercase tracking-[0.22em] text-[#9bb8ca]">What is possible</p>
        </div>
        <span aria-hidden="true" className={`self-center font-display text-5xl text-[#9beaff] transition-opacity duration-500 ${networks ? "opacity-100" : "opacity-0"}`}>→</span>
        <div className={`flex min-w-[16rem] flex-col justify-center rounded-2xl border border-[#9beaff]/50 bg-[#9beaff]/[0.07] px-8 py-6 transition-all duration-700 ${shown(networks)}`}>
          <p className="font-display text-[clamp(1.6rem,3vw,2.6rem)] font-semibold uppercase text-[#f4f2ec]">Networks</p>
          <p className="mt-1 text-sm uppercase tracking-[0.22em] text-[#9beaff]">What becomes reality</p>
        </div>
      </div>
      <div className="mt-10 flex flex-wrap items-center justify-center gap-3 sm:gap-5">
        {REALITY.map((r, i) => (
          <span key={r.text} className={`flex items-center gap-3 transition-all duration-500 sm:gap-5 ${shown(time >= r.at)}`}>
            {i > 0 ? <span aria-hidden="true" className="text-2xl text-[#9beaff]/70">›</span> : null}
            <span className={`font-display font-semibold uppercase tracking-[0.03em] text-[#f4f2ec] ${i === REALITY.length - 1 ? "text-[clamp(1.8rem,3.6vw,3.2rem)] text-[#9beaff]" : "text-[clamp(1.4rem,2.6vw,2.3rem)]"}`}>{r.text}</span>
          </span>
        ))}
      </div>
    </div>
  );
}

/** Slide 8 — Technological Power → The Network. */
export function TechnologicalPowerCues() {
  const c11a = colinTrack("c11a");
  const c11b1 = colinTrack("c11b1");
  const s11c = george("s11c");
  const c11c = colinTrack("c11c");
  const span = (src: string, from: number, to: number, render: (t: number) => ReactNode) => ({ src, from, to, render: (p: number) => render(from + p * (to - from)) });
  return (
    <VoiceoverCues
      cues={[
        span(c11a, 0, paced(4.06), (t) => <Personalities time={t} />),
        span(c11a, paced(4.06), paced(19.22), (t) => <Triptych time={t} />),
        span(c11a, paced(19.22), paced(32.98), (t) => <Pillars time={t} />),
        span(c11a, paced(32.98), paced(37.84), (t) => <GovernmentIndustry time={t} />),
        { src: c11a, from: paced(37.84), to: Number.POSITIVE_INFINITY, render: () => <NationalPowerClock /> },
        { src: c11b1, from: 0, to: Number.POSITIVE_INFINITY, render: () => <TrackClock src={c11b1} end={17.9}>{(t) => <HarderQuestion time={t} />}</TrackClock> },
        { src: s11c, from: 0, to: Number.POSITIVE_INFINITY, render: () => <TrackClock src={s11c} end={33.52}>{(t) => (
          t < 7.9 ? <Subtitles time={t} lines={[{ at: 0, text: "Because technology is only one layer of power." }, { at: 3.4, text: "Behind the decisions that shape public policy lies another architecture." }]} />
            : t < 21.25 ? <InfluenceNetwork time={t} />
              : <PossibleToReality time={t} />
        )}</TrackClock> },
        { src: c11c, from: 0, to: Number.POSITIVE_INFINITY, render: () => <TrackClock src={c11c} end={7.49}>{(t) => (
          <div className={`${BG} flex flex-col items-center justify-center px-6 text-center`}>
            <PlexusField dim={t >= 3.55} />
            <BlurHalo>
              {t < 3.55
                ? <p className="font-display text-[clamp(1.6rem,4.2vw,3.8rem)] tracking-[-0.02em] text-[#f4f2ec]">Which brings us to another form of power.</p>
                : <p className="font-display text-[clamp(3rem,10vw,9rem)] font-semibold uppercase leading-none tracking-[-0.04em] text-[#f4f2ec]">The network</p>}
            </BlurHalo>
          </div>
        )}</TrackClock> },
      ]}
    />
  );
}

/** Seconds into the given track (its full length once it has ended), for beats that hold after the voice. */
function TrackClock({ src, end, children }: { src: string; end: number; children: (time: number) => ReactNode }) {
  const position = useVoiceoverPosition();
  const time = position?.src === src ? Math.min(end, position.time) : end;
  return <>{children(Number.isFinite(time) ? time : end)}</>;
}

function NationalPowerClock() {
  return <TrackClock src="/voices/colin-2611/c11a.mp3" end={60}>{(t) => <NationalPower time={t} />}</TrackClock>;
}

/** Slide 7 (11.27.26) — OVERWHELMED, DISTRACTED, DIVIDED on screen as George says them (s07b). */
export function ProblemsWordCues() {
  const s07b = george("s07b");
  const words = [
    { at: 11.9, text: "OVERWHELMED" },
    { at: 13.11, text: "DISTRACTED" },
    { at: 14.35, text: "DIVIDED" },
  ];
  return (
    <VoiceoverCues
      cues={[
        { src: s07b, from: 11.9, to: 15.6, render: (p) => {
          const t = 11.9 + p * 3.7;
          return (
            <div className="flex flex-col items-center gap-3 text-center">
              <p className="mb-2 text-[0.7rem] font-semibold uppercase tracking-[0.32em] text-[#9beaff] sm:text-xs">To keep people—</p>
              {words.map((w) => (
                <p key={w.text} className={`font-display text-[clamp(2.4rem,7vw,6rem)] font-semibold leading-none tracking-[0.02em] text-[#f4f2ec] transition-all duration-500 ${t >= w.at ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"}`}>{w.text}</p>
              ))}
            </div>
          );
        } },
        // 11.30.26: "…to consolidate power, influence, and wealth." large on screen (22.3s, 23.26s, 24.1s).
        { src: s07b, from: 21.7, to: 25.1, render: (p) => {
          const t = 21.7 + p * 3.4;
          const gains = [{ at: 22.3, text: "POWER" }, { at: 23.26, text: "INFLUENCE" }, { at: 24.1, text: "WEALTH" }];
          return (
            <div className="flex flex-col items-center gap-3 text-center">
              <p className="mb-2 text-[0.7rem] font-semibold uppercase tracking-[0.32em] text-[#9beaff] sm:text-xs">Opportunities to consolidate—</p>
              {gains.map((w) => (
                <p key={w.text} className={`font-display text-[clamp(2.4rem,7vw,6rem)] font-semibold leading-none tracking-[0.02em] text-[#f4f2ec] transition-all duration-500 ${t >= w.at ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"}`}>{w.text}</p>
              ))}
            </div>
          );
        } },
      ]}
    />
  );
}

/*
 * Slide 14 (11.27.26, "Slide Format Sucks"): What We Learned, built as George speaks s14a —
 * four organized forces, then We the People, then "It requires action." Word starts in s14a.
 */
const LEARNED_FORCES = [
  { at: 0, text: "Capital" },
  { at: 2.02, text: "Industries" },
  { at: 3.96, text: "Political networks" },
  { at: 6.22, text: "Technology" },
] as const;

export function WhatWeLearnedSlide() {
  const position = useVoiceoverPosition();
  const s14a = george("s14a");
  const s14b = george("s14b");
  const speaking = position?.src === s14a && Number.isFinite(position.time);
  const after = position?.src === s14b || (position?.src === s14a && !Number.isFinite(position.time));
  const t = speaking ? position!.time : after || !position ? Number.POSITIVE_INFINITY : 0;
  const forces = LEARNED_FORCES.filter((f) => t >= f.at).length;
  const people = t >= 8.48;
  const republic = t >= 13.36;
  const action = t >= 17.18;
  // 11.30.26: "We build it." finishes the slide and stays on screen.
  if (position?.src === s14b) {
    return (
      <section className="flex h-full w-full items-center justify-center px-6 text-center" aria-label="We build it.">
        <p className="font-display text-[clamp(3rem,10vw,8rem)] font-semibold leading-none tracking-[-0.04em] text-[#f4f2ec] motion-safe:animate-[fadeIn_.6s_ease-out]">WE BUILD IT.</p>
      </section>
    );
  }
  return (
    <section className="flex h-full w-full flex-col items-center justify-center px-5 pb-20 pt-10 text-center text-[#f4f2ec] sm:px-10" aria-labelledby="learned-title">
      <p className="text-[0.7rem] font-semibold uppercase tracking-[0.34em] text-[#9beaff] sm:text-xs">Beneath the Noise</p>
      <h1 id="learned-title" className="mt-2 font-display text-[clamp(1.8rem,4vw,3.6rem)] font-semibold leading-none tracking-[-0.04em]">What We Learned</h1>
      <ul className="mt-8 grid w-full max-w-5xl list-none grid-cols-2 gap-3 p-0 md:grid-cols-4">
        {LEARNED_FORCES.map((f, i) => (
          <li key={f.text} className={`rounded-2xl border border-[#9beaff]/25 bg-[#9beaff]/[0.05] px-4 py-5 transition-all duration-500 ${i < forces ? "translate-y-0" : "translate-y-2 opacity-0"} ${people && i < forces ? "opacity-45" : ""}`}>
            <p className="font-display text-[clamp(1.05rem,1.9vw,1.55rem)] font-semibold leading-tight tracking-[-0.02em]">{f.text}</p>
            <p className="mt-1 text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-[#9beaff] sm:text-xs">can organize</p>
          </li>
        ))}
      </ul>
      <div className={`mt-4 w-full max-w-5xl rounded-2xl border border-[#f2c14e]/60 bg-[radial-gradient(ellipse_at_center,rgba(242,193,78,.16),rgba(242,193,78,.04))] px-6 py-6 transition-all duration-700 ${people ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"}`}>
        <p className="font-display text-[clamp(1.8rem,4.4vw,3.6rem)] font-semibold leading-none tracking-[-0.02em] text-[#f6d78a]">WE THE PEOPLE</p>
        <p className="mt-2 text-sm text-[#e9dcb8] sm:text-base">need infrastructure capable of organizing too.</p>
      </div>
      <p className={`mt-8 font-display text-[clamp(1.1rem,2.2vw,1.9rem)] tracking-[-0.02em] text-[#dbe6ec] transition-opacity duration-500 ${republic ? "opacity-100" : "opacity-0"}`}>
        Our Republic cannot be preserved by promises alone. <span className={`font-semibold text-[#9beaff] transition-opacity duration-500 ${action ? "opacity-100" : "opacity-0"}`}>It requires action.</span>
      </p>
    </section>
  );
}



const AI_LADY_SCENES = [
  { at: 0, src: "/physical/ai-lady-mall.webp", label: "Shopping mall", caption: "Public engagement" },
  { at: 4.4, src: "/physical/ai-lady-office.webp", label: "Office", caption: "Information & services" },
  { at: 8.8, src: "/physical/ai-lady-dmv.webp", label: "DMV", caption: "Government services · conceptual future implementation" },
  { at: 13.2, src: "/physical/ai-lady-classroom.webp", label: "Classroom", caption: "Education · teacher-led" },
] as const;

/** Slide 22 — the AI Lady on displays in four environments, presented as one connected network. */
function AiLadyScenes({ time }: { time: number }) {
  const current = AI_LADY_SCENES.reduce((found, scene, i) => (time >= scene.at ? i : found), 0);
  return (
    <div className="pointer-events-none fixed inset-0 bg-[#07101a]">
      {AI_LADY_SCENES.map((scene, i) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          key={scene.src}
          src={scene.src}
          alt={`AI civic assistant on a connected display — ${scene.label}`}
          className={`absolute inset-0 h-full w-full object-cover object-[72%_50%] transition-[opacity,transform] duration-1000 ${i === current ? "scale-105 opacity-100" : "scale-100 opacity-0"}`}
          style={{ transitionDuration: i === current ? "1000ms, 6000ms" : "1000ms, 1000ms" }}
        />
      ))}
      <div className="absolute inset-x-0 top-0 h-48 bg-[linear-gradient(180deg,rgba(7,16,26,0.9),transparent)]" />
      <div className="absolute left-6 top-6 max-w-[calc(100vw-7rem)] text-left sm:left-10 sm:top-8">
        <p className="text-[0.7rem] font-semibold uppercase tracking-[0.32em] text-[#9beaff] sm:text-xs">One connected network</p>
        <p className="mt-2 font-display text-[clamp(1.4rem,3vw,2.4rem)] font-semibold tracking-[0.02em] text-[#f4f2ec]">{AI_LADY_SCENES[current].label}</p>
        <p className="mt-1 text-sm text-[#a9bcc8]">{AI_LADY_SCENES[current].caption}</p>
        <ol className="mt-4 flex items-center gap-2" aria-hidden="true">
          {AI_LADY_SCENES.map((scene, i) => (
            <li key={scene.src} className={`h-1.5 rounded-full transition-all duration-700 ${i <= current ? "w-10 bg-[#01c7f3]" : "w-5 bg-white/25"}`} />
          ))}
        </ol>
      </div>
    </div>
  );
}

export function PhysicalInfrastructureCues() {
  return (
    <VoiceoverCues
      cues={[
        // 11.19.26: the AI Lady scenes run across Colin's "These are more than advertising displays…" (c22a2);
        // the Phase One teaser that followed them is struck.
        { src: colinTrack("c22a2"), from: 0, to: Number.POSITIVE_INFINITY, render: (p) => <AiLadyScenes time={p * 17.6} /> },
        // 11.18.26: "It is permanence." on screen as George says it (2.9s into s22c).
        { src: george("s22c"), from: 2.9, to: Number.POSITIVE_INFINITY, render: () => <CueStatement eyebrow="Bigger than distribution">It is permanence.</CueStatement> },
      ]}
    />
  );
}

function Node({ title, sub, state }: { title: string; sub: string; state: "on" | "off" | "core" }) {
  const tone =
    state === "core" ? "border-[#9beaff] bg-[#12283a]" : state === "on" ? "border-[#9beaff]/45 bg-[#101f2d]" : "border-red-400/50 bg-[#2a1416]/70 opacity-70";
  return (
    <div className={`rounded-2xl border px-4 py-3 text-center transition-all duration-700 ${tone}`}>
      <p className="font-display text-[0.85rem] font-semibold tracking-[0.04em] text-[#f4f2ec] sm:text-base">{title}</p>
      <p className={`mt-1 text-[0.7rem] sm:text-xs ${state === "off" ? "text-red-300" : "text-[#a9bcc8]"}`}>{sub}</p>
    </div>
  );
}

/** Slide 23 — interoperability hub, resilience (normal → X unavailable), and the closing progression. */
export function StrategicAllianceCues() {
  const hub = (
    <div className="mx-auto w-full max-w-3xl text-center">
      <p className="mb-4 text-[0.7rem] font-semibold uppercase tracking-[0.28em] text-[#9beaff]">Platforms connect to Viral Fusion — they do not replace it</p>
      <div className="grid gap-3 sm:grid-cols-3">
        <Node title="X + xAI" sub="Preferred strategic alliance" state="on" />
        <Node title="META / FACEBOOK" sub="Potential integration" state="on" />
        <Node title="OTHER PLATFORMS" sub="Future options" state="on" />
      </div>
      <p className="my-3 text-[#9beaff]" aria-hidden="true">↓ ↓ ↓</p>
      <Node title="VIRAL FUSION — CIVIC OPERATING SYSTEM" sub="Verified participation · Public sentiment · Auditable records" state="core" />
    </div>
  );
  const resilience = (xDown: boolean) => (
    <div className="mx-auto w-full max-w-3xl text-center">
      <p className="mb-4 text-[0.7rem] font-semibold uppercase tracking-[0.28em] text-[#9beaff]">
        {xDown ? "Hypothetical — X becomes unavailable" : "Proposed architecture — normal operation"}
      </p>
      <div className="grid gap-3 sm:grid-cols-2">
        <Node title={xDown ? "X ACCESS" : "X + xAI"} sub={xDown ? "Restricted or unavailable" : "Acceleration layer · Connected"} state={xDown ? "off" : "on"} />
        <Node title="SOVEREIGN NETWORK" sub={xDown ? "Core services continue where permitted" : "Independent continuity layer · Operational"} state="on" />
      </div>
      <p className="my-3 text-[#9beaff]" aria-hidden="true">↓</p>
      <Node
        title={xDown ? "VIRAL FUSION REMAINS INDEPENDENTLY ACCESSIBLE" : "VIRAL FUSION CIVIC OPERATING SYSTEM"}
        sub={xDown ? "Intended outcome, subject to lawful access and independent technical operation" : "Verified participation · Public sentiment · Auditable records"}
        state="core"
      />
    </div>
  );
  return (
    <VoiceoverCues
      cues={[
        // 11.18.26 order: Colin c23a → George g23n → Colin c23e → George g23a, g23b → Colin c23b → George g23d → Colin c23d → George g23f, g23c → Colin c23c → George g23e
        { src: george("g23n"), from: 0, to: Number.POSITIVE_INFINITY, render: () => hub },
        { src: colinTrack("c23e"), from: 0, to: Number.POSITIVE_INFINITY, render: () => hub },
        { src: george("g23a"), from: 0, to: Number.POSITIVE_INFINITY, render: () => resilience(false) },
        { src: george("g23b"), from: 0, to: Number.POSITIVE_INFINITY, render: () => resilience(false) },
        { src: colinTrack("c23b"), from: 0, to: 8.9, render: () => resilience(false) },
        // "Think about the countries that blocked X…"
        { src: colinTrack("c23b"), from: 8.9, to: Number.POSITIVE_INFINITY, render: () => resilience(true) },
        { src: george("g23d"), from: 0, to: Number.POSITIVE_INFINITY, render: () => resilience(true) },
        { src: colinTrack("c23d"), from: 0, to: 7.7, render: () => resilience(false) },
        // "The other ensures the infrastructure can endure."
        { src: colinTrack("c23d"), from: 7.7, to: Number.POSITIVE_INFINITY, render: () => resilience(true) },
        { src: george("g23f"), from: 0, to: Number.POSITIVE_INFINITY, render: () => <CueStatement eyebrow="Together">Scale without dependency.</CueStatement> },
        { src: george("g23c"), from: 0, to: Number.POSITIVE_INFINITY, render: () => <CueStatement eyebrow="Scaling globally">Without surrendering its independence.</CueStatement> },
        { src: colinTrack("c23c"), from: 1.5, to: Number.POSITIVE_INFINITY, render: (p) => (
          <CueSteps eyebrow="The bottom line" steps={["PUBLIC PARTICIPATION", "VERIFIED PUBLIC DEMAND", "LAWFUL ACTION"]} progress={atTimes([0.1, 1.9, 8.0], 16.65)(p)} />
        ) },
        { src: george("g23e"), from: 3.2, to: Number.POSITIVE_INFINITY, render: (p) => (
          <div className="text-center">
            <CueSteps steps={["VOICE", "VERIFICATION", "ACTION"]} progress={atTimes([0.1, 1.2, 2.5], 5.54)(p)} />
            <p className="mt-5 font-display text-[clamp(1rem,2.2vw,1.6rem)] font-semibold tracking-[0.12em] text-[#9beaff]">DISTRIBUTION + RESILIENCE</p>
          </div>
        ) },
      ]}
    />
  );
}

/**
 * Slide 15 — Operating System (11.20.26): the title moves to the left and fades out,
 * then turns into Viral Fusion before the deck moves on to George's voiceover.
 */
export function OperatingSystemIntroSlide() {
  return (
    <section className="relative flex h-full w-full items-center justify-center overflow-hidden px-6 text-[#f4f2ec]">
      <h1 className="absolute font-display text-[clamp(2.6rem,8vw,7rem)] font-semibold tracking-[-0.04em] motion-safe:animate-[osToLeft_2.2s_ease-in-out_forwards]">Operating System</h1>
      {/* 12.12.26: "Viral Fusion" is shown once — on the next slide, as George says it. */}
      <style>{`
        @keyframes osToLeft { 0%, 30% { transform: translateX(0); opacity: 1 } 75% { opacity: .35 } 100% { transform: translateX(-34vw); opacity: 0 } }
      `}</style>
    </section>
  );
}
