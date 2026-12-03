"use client";

import type { ReactNode } from "react";

import { CueStatement, CueSteps, VoiceoverCues, useVoiceoverPosition } from "@/components/voiceover-cues";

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
 * persistence → influence creative stays at the end. Times are phrase starts in the 11.27 take.
 */
const LONG_GAME_GEORGE_LINES = [
  { at: 0, text: "Critics dismissed their vision." },
  { at: 1.72, text: "The Technology failed." },
  { at: 3.1, text: "Capital disappeared." },
  { at: 4.37, text: "Timelines slipped." },
  { at: 5.47, text: "But they stayed in the arena." },
  { at: 6.97, text: "They built. Failed." },
  { at: 8.45, text: "Raised capital. Lost capital." },
  { at: 10.65, text: "Rebuilt. And tried again." },
  { at: 12.34, text: "Over time, ideas once considered impossible became valuable capabilities." },
  { at: 16.95, text: "Those capabilities entered—" },
] as const;

/** Sectors named by George. `src` is a photo; without one the sector shows as a title card. */
const LONG_GAME_SECTORS: readonly { at: number; title: string; caption: string; src?: string; note?: string }[] = [
  { at: 18.53, title: "Industry", caption: "Manufacturing · Energy · Logistics" },
  { at: 20.11, title: "Defense", caption: "Anduril — autonomous systems (Ghost X at Redstone Arsenal)", src: "/long-game/anduril-ghost-x.webp", note: "Photo: U.S. Army" },
  { at: 21.68, title: "Government", caption: "Palantir Technologies · CEO Alex Karp", src: "/long-game/palantir-karp.webp", note: "Photo: UK Government · CC BY 2.0" },
  { at: 23.28, title: "Capital markets", caption: "Trillions in market value" },
  { at: 24.98, title: "National infrastructure", caption: "Flock Safety — license-plate cameras across thousands of U.S. communities", src: "/long-game/flock-camera.webp", note: "Photo: Tony Webster · CC BY 2.0" },
];

// 11.27.26: pauses after each sector in s10a so every photo holds (sectors and steps moved later).
const LONG_GAME_STEPS_AT = 27.06;

function LongGameGeorge({ time }: { time: number }) {
  const sectors = time >= LONG_GAME_SECTORS[0].at;
  const line = LONG_GAME_GEORGE_LINES.reduce((found, l, i) => (time >= l.at ? i : found), 0);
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
            <p key={l.text} className={`absolute inset-x-0 top-1/2 -translate-y-1/2 text-center font-display text-[clamp(1.6rem,3.6vw,3.2rem)] font-medium leading-[1.18] tracking-[-0.02em] text-[#f4f2ec] transition-opacity duration-500 md:left-12 md:text-left ${i === line ? "opacity-100" : "opacity-0"}`}>
              {l.text}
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
 * Slide 8 — Technological Power (VF_Pres_11.30.26). Colin's c11a now has short pauses after each
 * item so every visual holds (cuts below); times are in the paced take. George's s11c names the
 * architecture behind policy, with examples for each part, then Colin closes on THE NETWORK.
 */
const C11A_CUTS = [[3.82, 1.2], [8.82, 1.0], [10.66, 1.2], [20.65, 1.2], [21.68, 1.2], [23.34, 1.6], [24.1, 1.4], [25.66, 1.4], [37.68, 0.8]] as const;
/** A word start in the original c11a take, moved to the paced take. */
const paced = (t: number) => t + C11A_CUTS.reduce((sum, [cut, pause]) => (t >= cut ? sum + pause : sum), 0);

const TECH_PEOPLE = [
  { name: "Peter Thiel", src: "/technocrats/peter-thiel.jpg" },
  { name: "Elon Musk", src: "/technocrats/elon-musk.webp" },
  { name: "Marc Andreessen", src: "/technocrats/marc-andreessen.jpg" },
  { name: "David Sacks", src: "/technocrats/david-sacks.jpg" },
  { name: "JD Vance", src: "/technocrats/jd-vance.jpg" },
  { name: "Alex Karp", src: "/tech-power/karp.webp" },
  { name: "Palmer Luckey", src: "/tech-power/luckey.webp" },
  { name: "Sam Altman", src: "/tech-power/altman.webp" },
  { name: "Jensen Huang", src: "/tech-power/huang.webp" },
  { name: "Mark Zuckerberg", src: "/tech-power/zuckerberg.webp" },
  { name: "Larry Ellison", src: "/tech-power/ellison.webp" },
] as const;

function TechPeople({ time }: { time: number }) {
  const look = time >= 2.28;
  return (
    <div className="pointer-events-none fixed inset-0 flex flex-col items-center justify-center bg-[#07101a] px-6">
      <div className={`grid w-full max-w-4xl grid-cols-4 gap-3 transition-all duration-700 sm:grid-cols-6 ${look ? "opacity-40" : ""}`}>
        {TECH_PEOPLE.map((person, i) => (
          <figure key={person.name} className="m-0 transition-all duration-500" style={{ opacity: time >= i * 0.16 ? 1 : 0, transform: time >= i * 0.16 ? "none" : "translateY(8px)" }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={person.src} alt={person.name} className="aspect-square w-full rounded-xl object-cover grayscale-[35%]" />
            <figcaption className="mt-1 text-center text-[0.62rem] uppercase tracking-[0.14em] text-[#9bb8ca] sm:text-xs">{person.name}</figcaption>
          </figure>
        ))}
      </div>
      <p className="mt-8 text-center font-display text-[clamp(1.8rem,4.4vw,4rem)] font-semibold tracking-[-0.03em] text-[#f4f2ec]">
        {look ? "Look at what they represent." : "Don’t get lost in the personalities."}
      </p>
    </div>
  );
}

type Beat = { title: string; caption: string; src?: string; contain?: boolean; note?: string; chips?: readonly string[] };

function PhotoBeat({ beat }: { beat: Beat }) {
  return (
    <div className="pointer-events-none fixed inset-0 bg-[#07101a]">
      {beat.src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={beat.src} alt={beat.caption} className={`absolute inset-0 h-full w-full ${beat.contain ? "object-contain p-[6vh] pl-[38vw]" : "object-cover"}`} />
      ) : null}
      <div className={`absolute inset-0 ${beat.src && !beat.contain ? "bg-[linear-gradient(90deg,rgba(7,16,26,.88),rgba(7,16,26,.25)_55%,rgba(7,16,26,.1))]" : ""}`} />
      <div className="absolute left-6 top-1/2 max-w-[36rem] -translate-y-1/2 sm:left-12">
        <p className="text-[0.72rem] font-semibold uppercase tracking-[0.32em] text-[#9beaff] sm:text-xs">Technological power</p>
        <p className="mt-3 font-display text-[clamp(2.4rem,5.6vw,5rem)] font-semibold leading-[0.98] tracking-[-0.035em] text-[#f4f2ec]">{beat.title}</p>
        <p className="mt-4 text-base leading-snug text-[#dbe6ec] sm:text-xl">{beat.caption}</p>
        {beat.chips ? (
          <div className="mt-5 flex flex-wrap gap-2">
            {beat.chips.map((chip) => <span key={chip} className="rounded-full border border-[#9beaff]/40 bg-[#9beaff]/10 px-4 py-1.5 text-sm font-semibold tracking-[0.04em] text-[#e8f6fb]">{chip}</span>)}
          </div>
        ) : null}
        {beat.note ? <p className="mt-3 text-[0.65rem] uppercase tracking-[0.2em] text-white/45">{beat.note}</p> : null}
      </div>
    </div>
  );
}

/** Beats over Colin's c11a, keyed by the original word starts. */
const TECH_BEATS: readonly { from: number; to: number; beat: Beat }[] = [
  { from: paced(8.02), to: paced(9.12), beat: { title: "Military", caption: "A robotic quadruped (Ghost Robotics Vision 60) on patrol at Barksdale Air Force Base.", src: "/tech-power/robot-dog.webp", note: "Photo: U.S. Air Force · public domain" } },
  { from: paced(9.12), to: paced(10.82), beat: { title: "Geopolitical", caption: "Palantir’s Maven Smart System — AI-driven targeting and battlefield awareness, in use across the U.S. military.", src: "/tech-power/maven.webp", note: "Photo: U.S. Army (soldier working in Maven) · public domain" } },
  { from: paced(19.22), to: paced(20.82), beat: { title: "Artificial intelligence", caption: "The companies racing to build frontier AI.", chips: ["OpenAI", "Google DeepMind", "Anthropic", "xAI", "Meta", "Microsoft", "NVIDIA"] } },
  { from: paced(20.82), to: paced(21.82), beat: { title: "Robotics", caption: "Tesla Optimus — a human-sized, bipedal robot for unsafe, repetitive and everyday tasks in factories and homes.", src: "/tech-power/optimus.webp", contain: true, note: "Photo: Sikander · CC BY-SA 4.0" } },
  { from: paced(21.82), to: paced(23.34) - 0.8, beat: { title: "Advanced manufacturing", caption: "Tesla’s “unboxed” process — a vehicle built as parallel sub-assemblies, then joined at the end (Gigafactory Texas).", src: "/tech-power/gigafactory-texas.webp", note: "Photo: Larry D. Moore · CC BY 4.0" } },
  { from: paced(23.34) - 0.8, to: paced(23.52), beat: { title: "Advanced manufacturing", caption: "Relativity Space — AI-driven, 3D-printed rockets (Terran R).", src: "/tech-power/terran-r.webp", contain: true, note: "Illustration: Osunpokeh · CC BY-SA 4.0" } },
  { from: paced(23.52), to: paced(24.32), beat: { title: "Energy", caption: "X-energy — TRISO-X fuel pebbles, the fuel for the Xe-100 four-pack advanced reactor.", src: "/tech-power/triso-particle.webp", contain: true, note: "Image: TRISO fuel particle, U.S. Department of Energy · public domain" } },
  { from: paced(24.32), to: paced(25.9), beat: { title: "Digital infrastructure", caption: "xAI’s “Colossus” in Memphis — one of the world’s largest AI supercomputers. The cloud, made physical.", src: "/long-game/ai-at-scale.webp", note: "Illustrative image" } },
];

function AccelerateChain({ time }: { time: number }) {
  const steps = [{ at: paced(28.12), text: "Remove barriers" }, { at: paced(29.58), text: "Mobilize capital" }, { at: paced(30.94), text: "Expand domestic capability" }];
  return (
    <div className="pointer-events-none fixed inset-0 flex flex-col items-center justify-center bg-[#07101a] px-6 text-center">
      <p className="text-[0.75rem] font-semibold uppercase tracking-[0.32em] text-[#9beaff] sm:text-sm">Then accelerate their development</p>
      <div className="mt-8 flex flex-col items-center gap-4 lg:flex-row lg:gap-6">
        {steps.map((s, i) => (
          <div key={s.text} className={`flex items-center gap-4 transition-all duration-500 lg:gap-6 ${time >= s.at ? "opacity-100" : "translate-y-2 opacity-0"}`}>
            {i > 0 ? <span aria-hidden="true" className="font-display text-4xl text-[#9beaff]">→</span> : null}
            <span className="rounded-2xl border border-[#9beaff]/40 bg-[#9beaff]/[0.07] px-6 py-4 font-display text-[clamp(1.5rem,3vw,2.6rem)] font-semibold uppercase tracking-[0.02em] text-[#f4f2ec]">{s.text}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function GovernmentIndustry({ time }: { time: number }) {
  const together = time >= paced(35.24);
  return (
    <div className="pointer-events-none fixed inset-0 flex flex-col items-center justify-center bg-[#07101a] px-6 text-center">
      <div className="relative flex items-center justify-center">
        {(["Government", "Industry"] as const).map((label, i) => (
          <div key={label} className={`flex h-44 w-44 items-center ${i === 0 ? "justify-start pl-6 sm:pl-8" : "justify-end pr-6 sm:pr-8"} rounded-full border-2 border-[#9beaff]/60 bg-[#9beaff]/10 font-display text-base font-semibold uppercase tracking-[0.1em] text-[#f4f2ec] transition-transform duration-[1400ms] ease-out sm:h-56 sm:w-56 sm:text-xl`} style={{ transform: `translateX(${(i === 0 ? 1 : -1) * (together ? 2.8 : -3)}rem)`, mixBlendMode: "screen" }}>
            {label}
          </div>
        ))}
      </div>
      <p className="mt-10 font-display text-[clamp(1.4rem,3vw,2.6rem)] tracking-[-0.02em] text-[#f4f2ec]">Bring government and industry together—<span className="text-[#9beaff]">to move faster.</span></p>
      <figure className={`mt-6 flex items-center gap-3 transition-opacity duration-700 ${together ? "opacity-100" : "opacity-0"}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/tech-power/white-house-dell.webp" alt="President Trump and Dell CEO Michael Dell at the White House" className="h-20 w-16 rounded-md object-cover" />
        <figcaption className="max-w-xs text-left text-xs text-[#9bb8ca]">President Trump with Dell CEO Michael Dell at the White House, December 2, 2025 <span className="block uppercase tracking-[0.16em] text-white/40">Photo: The White House · public domain</span></figcaption>
      </figure>
    </div>
  );
}

const ARCHITECTURE = [
  { at: 5.42, title: "Donors", examples: "Mega-donors across the spectrum — e.g., George Soros, the Koch network, Michael Bloomberg, Elon Musk" },
  { at: 6.22, title: "Foundations", examples: "Gates Foundation · Open Society Foundations · Ford Foundation · Bradley Foundation" },
  { at: 7.28, title: "Advocacy organizations", examples: "ACLU · NRA · AARP · Heritage Action" },
  { at: 8.72, title: "Political networks", examples: "ActBlue · WinRed · Americans for Prosperity · Turning Point USA" },
  { at: 9.9, title: "Media", examples: "Cable news · national newspapers · X · podcasts" },
  { at: 10.66, title: "Legal institutions", examples: "Federalist Society · American Constitution Society · the Supreme Court bar" },
  { at: 11.9, title: "Private capital", examples: "BlackRock · Vanguard · Andreessen Horowitz · Founders Fund" },
  { at: 12.92, title: "Competing centers of influence", examples: "Silicon Valley · Wall Street · Washington · Beijing" },
] as const;

function Architecture({ time }: { time: number }) {
  const lit = ARCHITECTURE.filter((a) => time >= a.at).length;
  return (
    <div className="pointer-events-none fixed inset-0 flex flex-col items-center justify-center bg-[#07101a] px-5 sm:px-10">
      <p className="text-center text-[0.72rem] font-semibold uppercase tracking-[0.32em] text-[#9beaff] sm:text-xs">Behind public policy sits another architecture</p>
      <ul className="mt-6 grid w-full max-w-6xl list-none grid-cols-1 gap-3 p-0 sm:grid-cols-2 lg:grid-cols-4">
        {ARCHITECTURE.map((a, i) => (
          <li key={a.title} className={`rounded-2xl border px-4 py-4 transition-all duration-500 ${i < lit ? "border-[#9beaff]/40 bg-[#9beaff]/[0.07] opacity-100" : "translate-y-2 border-transparent opacity-0"} ${i === lit - 1 ? "ring-1 ring-[#9beaff]/70" : ""}`}>
            <p className="font-display text-[clamp(1.05rem,1.6vw,1.4rem)] font-semibold uppercase tracking-[0.04em] text-[#f4f2ec]">{a.title}</p>
            <p className="mt-2 text-sm leading-snug text-[#b9ccd8]">{a.examples}</p>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-center text-[0.65rem] uppercase tracking-[0.2em] text-white/40">Illustrative examples from across the political spectrum</p>
    </div>
  );
}

/** Slide 8 — Technological Power (VF_Pres_11.30.26). */
export function TechnologicalPowerCues() {
  const c11a = colinTrack("c11a");
  const s11c = george("s11c");
  const at = (from: number, to: number, render: (t: number) => ReactNode) => ({ src: c11a, from, to, render: (p: number) => render(from + p * (to - from)) });
  return (
    <VoiceoverCues
      cues={[
        at(0.02, paced(4.06), (t) => <TechPeople time={t} />),
        at(paced(4.06), paced(8.02), () => (
          <CueStatement eyebrow="Technology is becoming one of the defining sources of">Economic— military— and geopolitical power.</CueStatement>
        )),
        ...TECH_BEATS.map(({ from, to, beat }) => at(from, to, () => <PhotoBeat beat={beat} />)),
        at(paced(10.82), paced(19.22), () => (
          <CueStatement eyebrow="Across their different ambitions, one pattern emerges">An effort to build technologies with the potential to shape the next century.</CueStatement>
        )),
        at(paced(25.9), paced(28.12), () => <Subtitles time={0} lines={[{ at: 0, text: "Then accelerate their development." }]} />),
        at(paced(28.12), paced(32.98), (t) => <AccelerateChain time={t} />),
        at(paced(32.98), paced(37.84), (t) => <GovernmentIndustry time={t} />),
        at(paced(37.84), paced(40.3), () => <Subtitles time={0} lines={[{ at: 0, text: "This is more than technological progress." }]} />),
        { src: c11a, from: paced(40.3), to: Number.POSITIVE_INFINITY, render: () => (
          <div className="pointer-events-none fixed inset-0 flex flex-col items-center justify-center bg-[#07101a] px-6 text-center">
            <p className="text-[0.75rem] font-semibold uppercase tracking-[0.32em] text-[#9beaff] sm:text-sm">It is</p>
            <p className="mt-4 max-w-6xl font-display text-[clamp(3rem,8.5vw,7.5rem)] font-semibold leading-[0.95] tracking-[-0.045em] text-[#f4f2ec]">A strategy for national power.</p>
          </div>
        ) },
        { src: s11c, from: 0.02, to: 5.3, render: (p) => (
          <Subtitles time={0.02 + p * 5.28} lines={[
            { at: 0, text: "Because technology is only one layer of power." },
            { at: 2.69, text: "Behind public policy sits another architecture." },
          ]} />
        ) },
        { src: s11c, from: 5.3, to: 14.75, render: (p) => <Architecture time={5.3 + p * 9.45} /> },
        { src: s11c, from: 14.75, to: Number.POSITIVE_INFINITY, render: (p) => (
          <Subtitles time={14.75 + p * 4} lines={[
            { at: 14.75, text: "Technology may determine what is possible." },
            { at: 17.01, text: "But networks can determine what becomes funded, permitted, adopted, and institutionalized." },
          ]} />
        ) },
        // THE NETWORK holds as Colin says it (c11c ends with 3 seconds of silence).
        { src: colinTrack("c11c"), from: 2.6, to: Number.POSITIVE_INFINITY, render: () => <CueStatement eyebrow="Another form of power">THE NETWORK</CueStatement> },
      ]}
    />
  );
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
      <p aria-hidden="true" className="absolute font-display text-[clamp(2.8rem,9vw,8rem)] font-semibold tracking-[-0.04em] text-[#9beaff] opacity-0 motion-safe:animate-[osToViralFusion_3s_ease-out_forwards]">Viral Fusion</p>
      <style>{`
        @keyframes osToLeft { 0%, 30% { transform: translateX(0); opacity: 1 } 75% { opacity: .35 } 100% { transform: translateX(-34vw); opacity: 0 } }
        @keyframes osToViralFusion { 0%, 55% { opacity: 0; transform: scale(.94) } 85%, 100% { opacity: 1; transform: scale(1) } }
      `}</style>
    </section>
  );
}
