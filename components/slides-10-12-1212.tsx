"use client";

import type { ReactNode } from "react";

import { BlurHalo, PlexusField } from "@/components/plexus-field";
import { getRecordedCaption, VoiceoverCaption } from "@/components/voiceover-captions";
import { useVoiceoverPosition } from "@/components/voiceover-cues";

const george = (file: string) => `/voices/george-2611/${file}.mp3`;
const colin = (file: string) => `/voices/colin-2611/${file}.mp3`;

/** Slide 10 (VF_Pres_12.12.26): the Andrei Jikh video is removed; Colin and George alternate. */
export const SLIDE10_TRACKS = {
  intro: colin("c10n1"),
  forces: george("s10n1"),
  human: colin("c10n2"),
  purpose: george("s10n2"),
  possibility: colin("c10n3"),
  close: george("s10n3"),
} as const;

const fade = (t: number, from: number, to: number, ramp = 0.45) =>
  Math.max(0, Math.min(1, (t - from) / ramp, (to - t) / ramp));

type Shot = { from: number; to: number; src: string; label?: string; note?: string; video?: boolean };

/** Full-screen photographs that replace one another (never accumulate), with a slow push-in. */
function Shots({ shots, time, dim = 0.45 }: { shots: readonly Shot[]; time: number; dim?: number }) {
  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden bg-[#07101a]">
      {shots.map((shot) => {
        const opacity = fade(time, shot.from, shot.to, 0.6);
        const zoom = 1.02 + 0.08 * Math.max(0, Math.min(1, (time - shot.from) / Math.max(1, shot.to - shot.from)));
        return (
          shot.video ? (
            <video key={shot.src + shot.from} src={shot.src} className="absolute inset-0 h-full w-full object-cover" style={{ opacity }} autoPlay muted loop playsInline />
          ) : (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={shot.src + shot.from} src={shot.src} alt="" className="absolute inset-0 h-full w-full object-cover" style={{ opacity, transform: `scale(${zoom})` }} />
          )
        );
      })}
      <div className="absolute inset-0" style={{ background: `linear-gradient(180deg, rgba(7,16,26,${dim * 0.6}) 0%, rgba(7,16,26,${dim * 0.3}) 45%, rgba(7,16,26,${Math.min(0.95, dim + 0.35)}) 100%)` }} />
      {shots.map((shot) =>
        shot.label ? (
          <div key={`l-${shot.src}-${shot.from}`} className="absolute inset-x-0 top-[14vh] flex justify-center px-6" style={{ opacity: fade(time, shot.from + 0.15, shot.to, 0.5) }}>
            <p className="rounded-full border border-white/15 bg-[#07101a]/45 px-6 py-2.5 text-center text-[clamp(0.8rem,1.6vw,1.15rem)] font-semibold uppercase tracking-[0.28em] text-[#f4f2ec] backdrop-blur-md">{shot.label}</p>
          </div>
        ) : null,
      )}
      {shots.map((shot) =>
        shot.note ? (
          <p key={`n-${shot.src}-${shot.from}`} className="absolute bottom-4 right-5 text-[0.62rem] uppercase tracking-[0.18em] text-white/45" style={{ opacity: fade(time, shot.from, shot.to) }}>
            {shot.note}
          </p>
        ) : null,
      )}
    </div>
  );
}

/** A full-screen title card on the dark Viral Fusion background. */
function TitleCard({ opacity, children }: { opacity: number; children: ReactNode }) {
  return (
    <div className="pointer-events-none fixed inset-0 z-10 flex items-center justify-center bg-[#07101a] px-6 text-center" style={{ opacity }}>
      {children}
    </div>
  );
}

function SpeakerTag({ name, role }: { name: string; role: string }) {
  return (
    <div className="pointer-events-none fixed left-6 top-8 z-[22] sm:left-10">
      <p className="text-[0.62rem] font-semibold uppercase tracking-[0.3em] text-[#9beaff] sm:text-[0.7rem]">{role}</p>
      <p className="mt-1 font-display text-lg font-semibold tracking-[-0.01em] text-[#f4f2ec] sm:text-xl">{name}</p>
    </div>
  );
}

const FORCES: readonly Shot[] = [
  { from: -1, to: 1.32, src: "/global-incentives/diplomacy.webp", label: "Foreign governments", note: "Illustrative image" },
  { from: 1.32, to: 3.0, src: "/global-incentives/finance.webp", label: "Financial institutions", note: "Illustrative image" },
  { from: 3.0, to: 4.48, src: "/tech-power/inf-board.webp", label: "Advocacy organizations" },
  { from: 4.48, to: 10.6, src: "/tech-power/inf-capital.webp", label: "Influential individuals" },
  { from: 10.6, to: 14.3, src: "/global-incentives/workers.webp", label: "The American people", note: "Illustrative image" },
  // A noticeable change: each subject replaces the previous one.
  { from: 16.5, to: 18.12, src: "/global-incentives/religion.webp", label: "Religion", note: "Illustrative image" },
  { from: 18.12, to: 19.1, src: "/global-incentives/prophecy.webp", label: "Biblical prophecy", note: "Illustrative image" },
  { from: 19.1, to: 22.9, src: "/global-incentives/ideology.webp", label: "Political ideology", note: "Illustrative image" },
];

const QUESTION_AT = 22.9;

const HUMAN: readonly Shot[] = [
  { from: -1, to: 4.9, src: "/global-incentives/main-street.webp", note: "Illustrative image" },
  { from: 4.9, to: 30, src: "/global-incentives/workers.webp", note: "Illustrative image" },
];

const POSSIBILITIES = [
  { n: "01", word: "VISION", from: 4.1, to: 5.3 },
  { n: "02", word: "CREATIVITY", from: 5.3, to: 8.55 },
  { n: "03", word: "POSSIBILITIES", from: 8.55, to: 30 },
] as const;

/** Slide 10 — Beneath the Noise // 04, rebuilt from the 12.12.26 annotated voiceover. */
export function GlobalIncentivesSlide1212() {
  const position = useVoiceoverPosition();
  const src = position?.src;
  const t = position && Number.isFinite(position.time) ? position.time : Number.POSITIVE_INFINITY;
  const caption = position ? getRecordedCaption(position) : null;
  const tracks = SLIDE10_TRACKS;
  let stage: ReactNode = null;
  let showCaption = true;

  if (src === tracks.forces) {
    const question = t >= QUESTION_AT;
    showCaption = !question && !(t >= 16.5 && t < 22.9);
    stage = (
      <>
        <Shots shots={FORCES} time={t} dim={0.5} />
        <TitleCard opacity={question ? Math.min(1, (t - QUESTION_AT) / 0.6) : 0}>
          <div className="max-w-5xl">
            <p className="font-display text-[clamp(1.6rem,4vw,3.4rem)] font-semibold leading-tight tracking-[-0.02em] text-[#f4f2ec]">To what extent do these beliefs</p>
            <p className="mt-3 font-display text-[clamp(2.4rem,7vw,6rem)] font-semibold leading-none tracking-[-0.035em] text-[#9beaff]">influence decisions</p>
            <p className="mt-4 font-display text-[clamp(1.6rem,4vw,3.4rem)] font-semibold leading-tight tracking-[-0.02em] text-[#f4f2ec]">made at the highest levels of government?</p>
          </div>
        </TitleCard>
      </>
    );
  } else if (src === tracks.human) {
    stage = <Shots shots={HUMAN} time={t} dim={0.35} />;
  } else if (src === tracks.purpose) {
    // George's personal turn: no supporting graphics, then "Built by the people. For the people."
    const people = t >= 20.6 && t < 23.3;
    showCaption = !people;
    stage = (
      <>
        <div className="pointer-events-none fixed inset-0 bg-[#07101a]">
          <PlexusField density={0.6} dim />
        </div>
        <SpeakerTag role="In his own words" name="George Partsch" />
        <TitleCard opacity={fade(t, 20.6, 23.3, 0.5)}>
          <div>
            <p className="font-display text-[clamp(2.4rem,7vw,6rem)] font-semibold leading-none tracking-[-0.03em] text-[#f4f2ec]">BUILT BY THE PEOPLE.</p>
            <p className="mt-5 font-display text-[clamp(2.4rem,7vw,6rem)] font-semibold leading-none tracking-[-0.03em] text-[#9beaff]">FOR THE PEOPLE.</p>
          </div>
        </TitleCard>
      </>
    );
  } else if (src === tracks.possibility) {
    const word = POSSIBILITIES.find((p) => t >= p.from && t < p.to);
    showCaption = !word;
    stage = (
      <>
        <div className="pointer-events-none fixed inset-0 bg-[#07101a]">
          <PlexusField density={0.8} dim />
        </div>
        {POSSIBILITIES.map((p) => (
          <TitleCard key={p.word} opacity={fade(t, p.from, p.to, 0.35)}>
            <div>
              <p className="font-mono text-[clamp(0.9rem,1.6vw,1.2rem)] tracking-[0.3em] text-[#9beaff]">{p.n}</p>
              <p className="mt-4 font-display text-[clamp(3rem,11vw,9.5rem)] font-semibold leading-none tracking-[-0.03em] text-[#f4f2ec]">{p.word}</p>
            </div>
          </TitleCard>
        ))}
      </>
    );
  } else if (src === tracks.close) {
    stage = (
      <>
        <div className="pointer-events-none fixed inset-0 bg-[#07101a]" />
        <SpeakerTag role="In his own words" name="George Partsch" />
        <div className="pointer-events-none fixed inset-0 z-10 flex items-center justify-center px-6 text-center">
          <p className="max-w-4xl font-display text-[clamp(2rem,5vw,4.4rem)] font-semibold leading-[1.05] tracking-[-0.03em] text-[#f4f2ec] motion-safe:animate-[fadeIn_.8s_ease-out]">
            I&apos;m here to show you what those possibilities <span className="text-[#9beaff]">could become.</span>
          </p>
        </div>
      </>
    );
    showCaption = false;
  } else {
    // Colin widens the lens: a global network, gradually pulling back.
    const pull = src === tracks.intro ? Math.min(1, t / 11) : 1;
    const titleOpacity = src === tracks.intro ? fade(t, -1, 3.4, 0.6) : 1;
    stage = (
      <>
        <div className="pointer-events-none fixed inset-0 overflow-hidden bg-[#07101a]">
          <div className="absolute inset-0" style={{ transform: `scale(${1.7 - 0.7 * pull})`, transition: "transform .3s linear" }}>
            <PlexusField density={1.1} />
          </div>
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,rgba(7,16,26,.85)_80%)]" />
        </div>
        <div className="pointer-events-none fixed inset-0 z-10 flex items-center justify-center" style={{ opacity: titleOpacity }}>
          <BlurHalo>
            <p className="text-center text-[0.7rem] font-semibold uppercase tracking-[0.34em] text-[#9beaff] sm:text-xs">Beneath the Noise // 04</p>
            <h1 className="mt-3 text-center font-display text-[clamp(2.2rem,6vw,5rem)] font-semibold leading-none tracking-[-0.04em] text-[#f4f2ec]">Global Incentives</h1>
          </BlurHalo>
        </div>
      </>
    );
  }

  return (
    <section className="h-full w-full" aria-label="Beneath the Noise 04 — Global Incentives">
      {stage}
      {showCaption && caption && Object.values(tracks).includes(src as never) ? <VoiceoverCaption caption={caption} /> : null}
    </section>
  );
}

/** Slide 11 (12.12.26) — WE BUILD IT. alone on the dark background, in George's voice. */
export function WeBuildItSlide() {
  return (
    <section className="flex h-full w-full items-center justify-center bg-[#07101a] px-6 text-center" aria-label="We build it.">
      <p className="font-display text-[clamp(3rem,10vw,8rem)] font-semibold leading-none tracking-[-0.04em] text-[#f4f2ec] motion-safe:animate-[fadeIn_.6s_ease-out]">WE BUILD IT.</p>
    </section>
  );
}

/* ------------------------------------------------------------------------------------------------
 * Slide 12 (12.12.26) — Executing the Vision as a cinematic sequence: 250 years, the TPUSA story,
 * voting and public confidence, constitutional representation, the proposed infrastructure, NRUSA.
 * Times are seconds into George's s15a–s15e takes.
 * ---------------------------------------------------------------------------------------------- */
const EV = (name: string) => `/executing-vision/${name}`;
const S15 = { a: george("s15a"), b: george("s15b"), c: george("s15c"), d: george("s15d"), e: george("s15e") } as const;

const OPENING_TITLES = [
  { text: "1776 — 2026", from: -1, to: 2.6 },
  { text: "250 YEARS", from: 2.6, to: 5.2 },
  // Held for three seconds, as requested.
  { text: "READY FOR CHANGE?", from: 5.2, to: 8.7 },
] as const;

const MOVEMENT: readonly Shot[] = [
  { from: 8.5, to: 12.1, src: EV("tpusa-early-1.webp") },
  { from: 12.1, to: 14.1, src: EV("tpusa-early-2.webp") },
  { from: 14.1, to: 16.9, src: EV("tpusa-crowd.mp4"), video: true },
  { from: 16.9, to: 18.9, src: EV("americafest-kirk.webp") },
  { from: 18.9, to: 60, src: EV("americafest-stage.webp"), label: "AmericaFest 2024" },
];

const VOTING: readonly Shot[] = [
  // Three presidential debates: Bush–Gore (2000), Obama–Romney (2012), Trump–Clinton (2016).
  { from: -1, to: 1.7, src: EV("debate-2000.webp"), label: "Decades of debate" },
  { from: 1.7, to: 3.2, src: EV("debate-2012.webp"), label: "Decades of debate" },
  { from: 3.2, to: 4.85, src: EV("debate-2016.webp"), label: "Decades of debate" },
  { from: 4.85, to: 6.4, src: EV("vote-line-1.webp") },
  { from: 6.4, to: 7.6, src: EV("vote-line-2.webp") },
  { from: 7.6, to: 9.05, src: EV("ballot-box.webp"), note: "Illustrative image" },
  { from: 9.05, to: 13.0, src: EV("tabulation-maricopa.webp"), label: "Ballot tabulation", note: "Maricopa County election workers" },
  { from: 13.0, to: 15.1, src: EV("audit-georgia.webp"), label: "Election auditing", note: "Georgia election workers examining paper ballots" },
  { from: 15.1, to: 18.0, src: EV("vote-line-3.webp") },
];
const VOTES_QUESTION_AT = 18.0;

const REPRESENTATION: readonly Shot[] = [
  { from: -1, to: 4.85, src: EV("constitution.webp") },
  // The doc asks for photos of Gavin Newsom, President Obama and Kamala Harris here; none were in the photo emails yet.
  { from: 4.85, to: 9.3, src: EV("capitol-east.webp") },
  { from: 9.3, to: 10.7, src: EV("town-hall-2.webp") },
  { from: 10.7, to: 60, src: EV("town-hall.webp") },
];

const COMPONENTS = [
  { at: 4.3, src: EV("podcast.webp"), key: "Podcast", label: "Podcast distribution", note: "Illustrative image" },
  { at: 5.7, src: EV("strategy.webp"), key: "Strategy", label: "Strategy", note: "Illustrative image" },
  { at: 7.1, src: EV("tools.webp"), key: "Tools", label: "Operational tools", note: "Illustrative image" },
  { at: 8.5, src: EV("intelligence.webp"), key: "Intelligence", label: "Intelligence", note: "Illustrative image" },
  { at: 9.5, src: EV("people.webp"), key: "People", label: "People", note: "Illustrative image" },
] as const;
const INFRA: readonly Shot[] = COMPONENTS.map((c, i) => ({
  from: i === 0 ? -1 : c.at,
  to: COMPONENTS[i + 1]?.at ?? 11.95,
  src: c.src,
  label: c.label,
  note: c.note,
}));
const ARCHITECTURE_AT = 11.95;
const PARTY_LINE_AT = 23.7;

function Architecture({ time }: { time: number }) {
  return (
    <div className="pointer-events-none fixed inset-0 z-10 flex items-center justify-center bg-[#07101a] px-5" style={{ opacity: Math.min(1, (time - ARCHITECTURE_AT) / 0.6) }}>
      <div className="absolute inset-0 opacity-60"><PlexusField density={0.7} dim /></div>
      <div className="relative w-full max-w-5xl">
        <p className="text-center text-[0.7rem] font-semibold uppercase tracking-[0.32em] text-[#9beaff] sm:text-xs">Proposed platform components</p>
        <ul className="mt-5 grid list-none grid-cols-5 gap-2 p-0 sm:gap-3">
          {COMPONENTS.map((c, i) => (
            <li key={c.key} className="rounded-xl border border-[#9beaff]/30 bg-[#0f2231]/80 px-1 py-4 text-center backdrop-blur-sm transition-opacity duration-500 sm:py-6" style={{ opacity: time >= ARCHITECTURE_AT + 0.25 * i ? 1 : 0 }}>
              <p className="text-[clamp(0.55rem,1.3vw,0.95rem)] font-semibold uppercase tracking-[0.12em] text-[#f4f2ec]">{c.key}</p>
            </li>
          ))}
        </ul>
        <p className="my-3 text-center text-xl text-[#9beaff]" aria-hidden="true">↓</p>
        <div className="rounded-2xl border border-[#9beaff]/45 bg-[#0f2231]/85 px-6 py-6 text-center backdrop-blur-sm transition-opacity duration-700 sm:py-8" style={{ opacity: time >= ARCHITECTURE_AT + 1.5 ? 1 : 0 }}>
          <p className="font-display text-[clamp(1.8rem,4.5vw,3.6rem)] font-semibold leading-none tracking-[-0.02em] text-[#f4f2ec]">VIRAL FUSION</p>
          <p className="mt-3 text-sm text-[#cfe0ea] sm:text-base">Proposed civic infrastructure</p>
        </div>
      </div>
    </div>
  );
}

export function ExecutingVisionSlide1212() {
  const position = useVoiceoverPosition();
  const src = position?.src;
  const t = position && Number.isFinite(position.time) ? position.time : Number.POSITIVE_INFINITY;
  const caption = position ? getRecordedCaption(position) : null;
  let stage: ReactNode;
  let showCaption = true;

  if (src === S15.a) {
    const opening = t < 8.7;
    showCaption = !opening;
    stage = (
      <>
        <Shots shots={MOVEMENT} time={t} dim={0.4} />
        <div className="pointer-events-none fixed inset-0 z-10 bg-[#07101a]" style={{ opacity: opening ? 1 : Math.max(0, 1 - (t - 8.7) / 0.6) }}>
          {/* The Declaration of Independence behind the opening dates, fading to the dark background. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={EV("declaration.webp")} alt="" className="absolute inset-0 h-full w-full object-cover" style={{ opacity: 0.32 * Math.max(0, Math.min(1, (3.4 - t) / 1.4)) }} />
          {OPENING_TITLES.map((title) => (
            <p key={title.text} className="absolute inset-0 flex items-center justify-center px-6 text-center font-display text-[clamp(2.6rem,8vw,7rem)] font-semibold tracking-[-0.02em] text-[#f4f2ec]" style={{ opacity: fade(t, title.from, title.to, 0.45) }}>
              {title.text}
            </p>
          ))}
        </div>
      </>
    );
  } else if (src === S15.b) {
    const question = t >= VOTES_QUESTION_AT;
    showCaption = !question;
    stage = (
      <>
        <Shots shots={VOTING} time={t} dim={0.45} />
        <TitleCard opacity={question ? Math.min(1, (t - VOTES_QUESTION_AT) / 0.6) : 0}>
          <div>
            <p className="font-display text-[clamp(2rem,5vw,4.4rem)] font-semibold leading-tight tracking-[-0.02em] text-[#f4f2ec]">Do our votes count</p>
            <p className="mt-2 font-display text-[clamp(2.4rem,6.5vw,5.6rem)] font-semibold leading-tight tracking-[-0.03em] text-[#9beaff]">with absolute certainty?</p>
          </div>
        </TitleCard>
      </>
    );
  } else if (src === S15.c) {
    stage = <Shots shots={REPRESENTATION} time={t} dim={0.45} />;
  } else if (src === S15.d) {
    const party = t >= PARTY_LINE_AT;
    showCaption = t < ARCHITECTURE_AT || (t >= ARCHITECTURE_AT && !party);
    stage = (
      <>
        <Shots shots={INFRA} time={t} dim={0.4} />
        {t >= ARCHITECTURE_AT ? <Architecture time={t} /> : null}
        <TitleCard opacity={party ? Math.min(1, (t - PARTY_LINE_AT) / 0.5) : 0}>
          <p className="max-w-5xl font-display text-[clamp(2.2rem,6vw,5.2rem)] font-semibold leading-[1.05] tracking-[-0.03em] text-[#f4f2ec]">
            And the New Political Party—<span className="text-[#9beaff]">We Envision.</span>
          </p>
        </TitleCard>
      </>
    );
  } else if (src === S15.e) {
    showCaption = false;
    const endT = Number.isFinite(t) ? t : 99;
    stage = (
      <>
        <div className="pointer-events-none fixed inset-0 bg-[#07101a]" />
        <TitleCard opacity={fade(endT, -1, 5.6, 0.4)}>
          <div>
            <p className="font-display text-[clamp(1.4rem,3.4vw,2.6rem)] font-semibold tracking-[-0.01em] text-[#cfe0ea]">TPUSA was a turning point.</p>
            <p className="mt-4 font-display text-[clamp(2.2rem,6vw,5rem)] font-semibold leading-tight tracking-[-0.03em] text-[#f4f2ec]">This platform is what comes next.</p>
          </div>
        </TitleCard>
        <TitleCard opacity={fade(endT, 5.6, 8.3, 0.4)}>
          <div>
            <p className="font-display text-[clamp(1.3rem,3vw,2.2rem)] font-semibold text-[#cfe0ea]">George Partsch&apos;s</p>
            <p className="mt-3 font-display text-[clamp(2rem,5.4vw,4.4rem)] font-semibold tracking-[-0.02em] text-[#f4f2ec]">Proposed Political Party</p>
          </div>
        </TitleCard>
        <TitleCard opacity={Math.min(1, Math.max(0, (endT - 8.3) / 0.6))}>
          <div>
            <p className="font-display text-[clamp(4.5rem,17vw,13rem)] font-semibold leading-none tracking-[0.12em] text-[#f4f2ec]">NRUSA</p>
            <p className="mt-6 text-[clamp(0.85rem,1.8vw,1.35rem)] font-semibold uppercase tracking-[0.14em] text-[#dbe6ec]">The New Republic of the United States of America</p>
            <p className="mt-3 text-sm text-[#a9bcc8] sm:text-base">Proposed political party</p>
          </div>
        </TitleCard>
      </>
    );
  } else {
    // Before the voiceover starts: the opening date card.
    stage = (
      <TitleCard opacity={1}>
        <p className="font-display text-[clamp(2.6rem,8vw,7rem)] font-semibold tracking-[-0.02em] text-[#f4f2ec]">1776 — 2026</p>
      </TitleCard>
    );
    showCaption = false;
  }

  return (
    <section className="h-full w-full" aria-label="Executing the Vision">
      {stage}
      {showCaption && caption && Object.values(S15).includes(src as never) ? <VoiceoverCaption caption={caption} /> : null}
    </section>
  );
}
