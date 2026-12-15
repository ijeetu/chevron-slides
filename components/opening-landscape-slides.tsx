"use client";

import { useEffect, useId, useState, type ReactNode } from "react";
import { ArrowRight, Cable, ChevronRight, Cpu, Leaf, Orbit, Pause, Play, RadioTower, RotateCcw, SkipForward } from "lucide-react";
import styles from "./opening-landscape-slides.module.css";
import { CaptionWords, getRecordedCaption, VoiceoverCaption } from "@/components/voiceover-captions";
import { useVoiceoverEnded, useVoiceoverPosition } from "@/components/voiceover-cues";
import { CAPITAL_CUE_AT, CAPITAL_REVEAL_AT } from "@/lib/recorded-voiceover-captions";

type MediaProps = { onOpenVideo?: (url: string) => void };

// These controls manage the visual build; the deck owns slide narration.
function useVisualBuild(labels: readonly string[], interval = 5500) {
  const [stage, setStage] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => {
      setReducedMotion(preference.matches);
      if (preference.matches) { setStage(labels.length - 1); setPlaying(false); }
    };
    update();
    preference.addEventListener("change", update);
    return () => preference.removeEventListener("change", update);
  }, [labels.length]);
  useEffect(() => {
    if (!playing || reducedMotion || stage >= labels.length - 1) return;
    const timer = window.setTimeout(() => setStage(value => Math.min(value + 1, labels.length - 1)), interval);
    return () => window.clearTimeout(timer);
  }, [interval, labels.length, playing, reducedMotion, stage]);
  return { stage, playing: playing && stage < labels.length - 1, reducedMotion,
    pause: () => setPlaying(false),
    next: () => { setPlaying(false); setStage(value => Math.min(value + 1, labels.length - 1)); },
    complete: () => { setPlaying(false); setStage(labels.length - 1); },
    replay: () => { setStage(0); setPlaying(false); },
    toggle: () => { if (stage >= labels.length - 1) setStage(0); setPlaying(value => !value); },
    label: labels[stage], last: stage === labels.length - 1,
  };
}

function BuildControls({ build }: { build: ReturnType<typeof useVisualBuild> }) {
  return <div className={styles.controls} role="group" aria-label="Slide animation controls" onKeyDown={event => event.stopPropagation()}>
    <button type="button" onClick={build.replay} aria-label="Replay visual sequence" title="Replay visual sequence"><RotateCcw size={16} /></button>
    {!build.reducedMotion && <button type="button" onClick={build.toggle} aria-label={build.playing ? "Pause visual sequence" : "Play visual sequence"} title={build.playing ? "Pause visual sequence" : "Play visual sequence"}>{build.playing ? <Pause size={16} /> : <Play size={16} />}</button>}
    <button type="button" onClick={build.next} disabled={build.last} aria-label="Next visual scene" title="Next visual scene"><ChevronRight size={17} /></button>
    <button type="button" onClick={build.complete} disabled={build.last} aria-label="Show complete slide" title="Show complete slide"><SkipForward size={16} /></button>
    <span aria-live="polite">{build.label}</span>
  </div>;
}

function SlideFrame({ children, title, eyebrow, build, centeredHeader = false }: { children: ReactNode; title: string; eyebrow?: string; build: ReturnType<typeof useVisualBuild>; centeredHeader?: boolean }) {
  const titleId = useId();
  return <section className={styles.root} aria-labelledby={titleId} data-reduced-motion={build.reducedMotion} data-scene={build.stage}>
    <div className={styles.frame}>
      <header className={`${styles.header} ${centeredHeader ? styles.centeredHeader : ""}`}>{eyebrow && <p>{eyebrow}</p>}<h1 id={titleId} className="font-display">{title}</h1></header>
      {children}
    </div>
    <BuildControls build={build} />
  </section>;
}

function MediaButton({ url, children, onOpenVideo, onPlay }: MediaProps & { url: string; children: ReactNode; onPlay: () => void }) {
  return onOpenVideo
    ? <button className={styles.mediaButton} type="button" onClick={() => { onPlay(); onOpenVideo(url); }}><Play size={16} aria-hidden="true" />{children}<ArrowRight size={16} aria-hidden="true" /></button>
    : <a className={styles.mediaButton} href={url} target="_blank" rel="noopener noreferrer" onClick={onPlay}><Play size={16} aria-hidden="true" />{children}<ArrowRight size={16} aria-hidden="true" /></a>;
}

const ANNIVERSARY_SCENES = ["250 years", "A movement", "The Constitution", "Accountability", "Execution", "A movement through results", "The next chapter"] as const;

export function RevisedAnniversarySlide({ onOpenVideo }: MediaProps = {}) {
  const build = useVisualBuild(ANNIVERSARY_SCENES, 9000);
  const { stage } = build;
  return <SlideFrame title="1776–2026" eyebrow="250 YEARS" build={build} centeredHeader>
    <div className={styles.anniversary} key={stage}>
      {(stage === 0 || stage === 6) && <div className={styles.anniversaryTitle}>
        <span className={styles.yearsRule} aria-hidden="true" />
        <h2 className="font-display">{stage === 0 ? <>DOES “WE THE PEOPLE”<br />STILL RULE?</> : <>THIS PLATFORM IS<br /><em>WHAT COMES NEXT.</em></>}</h2>
        {stage === 6 && <p>And it starts right here, today.</p>}
      </div>}
      {stage === 1 && <div className={styles.mediaScene}>
        <p className={styles.eyebrow}>A MOVEMENT CAN START WITH ONE MAN</p>
        <h2 className="font-display">A vision.<br />Conviction. <em>Execution.</em></h2>
        <MediaButton url="https://www.youtube.com/embed/XnKxnoZMCjM?autoplay=1" onOpenVideo={onOpenVideo} onPlay={build.pause}>Charlie Kirk / TPUSA — source footage</MediaButton>
        <p className={styles.caption}>Archival excerpt · 5–8 seconds</p>
      </div>}
      {stage === 2 && <div className={styles.mediaScene}>
        <p className={styles.eyebrow}>PUBLIC RESPONSIBILITY</p>
        <h2 className="font-display">Promises.<br />The oath. <em>The Constitution.</em></h2>
        <MediaButton url="https://www.youtube.com/embed/EMxgI9kdTyY?start=242&end=258&autoplay=1" onOpenVideo={onOpenVideo} onPlay={build.pause}>Tulsi Gabbard · 4:02–4:18</MediaButton>
      </div>}
      {stage === 3 && <div className={styles.accountability}>
        <p className={styles.eyebrow}>CONSTITUTIONAL ACCOUNTABILITY</p>
        <h2 className="font-display">What do we do when our constitutional republic is no longer working for <em>“We the People”?</em></h2>
      </div>}
      {(stage === 4 || stage === 5) && <div className={styles.executionScene}>
        <p className={styles.eyebrow}>{stage === 4 ? "THREE HOURS. A SHARED PURPOSE." : "BUILD THE FOUNDATION"}</p>
        <ol className={styles.progression}>
          {(stage === 4 ? ["DISTRIBUTION", "STRATEGY", "TECHNOLOGY", "EXECUTION"] : ["PLATFORM", "PROVEN RESULTS", "MOVEMENT"]).map((word, index) => <li key={word}><span className="font-display">{word}</span>{index < (stage === 4 ? 3 : 2) && <ArrowRight size={22} aria-hidden="true" />}</li>)}
        </ol>
      </div>}
    </div>
  </SlideFrame>;
}

const PYRAMID_SCENES = ["The problems", "Protect our children"] as const;
const PROBLEM_TIERS = [
  ["Public Safety & Justice"],
  ["Housing & Homelessness", "Education & Workforce"],
  ["Economy, Jobs & Business", "Healthcare & Mental Health", "Infrastructure & Transport"],
  ["Energy, Water & Environment", "Fiscal Responsibility", "Governance & Accountability"],
  ["Technology, Privacy & Cybersecurity", "Civil Rights & Quality of Life", "Immigration & Border", "Civic Participation"],
] as const;

export function ChildrenPyramidSlide() {
  const build = useVisualBuild(PYRAMID_SCENES, 14000);
  return <SlideFrame title="The problems we must understand" build={build} centeredHeader>
    <div className={styles.pyramid}>
      <div className={styles.pyramidGlow} aria-hidden="true" />
      <div className={styles.childrenApex} data-visible={build.stage >= 1} aria-hidden={build.stage < 1}>CHILDREN</div>
      {PROBLEM_TIERS.map((tier, index) => <div className={styles.pyramidTier} style={{ width: `${42 + index * 14.5}%`, gridTemplateColumns: `repeat(${tier.length}, minmax(0, 1fr))` }} key={index}>
        {tier.map(label => <span key={label}>{label}</span>)}
      </div>)}
      <p className={styles.pyramidClosing} data-visible={build.stage >= 1} aria-hidden={build.stage < 1}>We cannot be united if we cannot even protect our children.</p>
    </div>
  </SlideFrame>;
}

const NETWORK_NODES = ["INSTITUTIONS", "MEDIA", "LAW", "POLITICS", "RESEARCH", "ORGANIZED ACTION"] as const;
const NETWORK_VIDEO_URL = "https://www.youtube.com/embed/vsVTsB_SaGQ?autoplay=1";

/**
 * 11.20.26: THE POWER OF NETWORKS starts alone in the middle of the screen, then the video plays.
 * George's voice then comes in over a cleaned-up slide: capital at the center, six connections around it.
 */
export function NetworkPowerSlide({ onOpenVideo }: MediaProps = {}) {
  const [opened, setOpened] = useState(false);
  const open = () => {
    setOpened(true);
    if (onOpenVideo) onOpenVideo(NETWORK_VIDEO_URL); else window.open(NETWORK_VIDEO_URL, "_blank", "noopener,noreferrer");
  };
  useEffect(() => {
    if (opened || !onOpenVideo) return;
    const timer = window.setTimeout(() => { setOpened(true); onOpenVideo(NETWORK_VIDEO_URL); }, 2800);
    return () => window.clearTimeout(timer);
  }, [opened, onOpenVideo]);
  if (!opened) {
    return <section className="flex h-full w-full flex-col items-center justify-center px-6 text-center text-[#f4f2ec]">
      <p className="text-[0.72rem] font-semibold uppercase tracking-[0.34em] text-[#9beaff] sm:text-xs">Beneath the Noise // 03</p>
      <h1 className="mt-4 font-display text-[clamp(2.8rem,8vw,7rem)] font-semibold leading-[0.95] tracking-[-0.04em]">THE POWER OF NETWORKS</h1>
      <button type="button" onClick={open} className="mt-10 inline-flex items-center gap-2 rounded-full border border-[#9beaff]/40 px-5 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#9beaff] hover:bg-[#9beaff]/10"><Play size={14} aria-hidden="true" />Play the documentary</button>
    </section>;
  }
  return <NetworkStage onReplay={open} />;
}

/*
 * 11.27.26 ("This slide is also not working"): one network diagram that George and Colin build
 * as they speak, instead of word chains laid over a dimmed copy of the slide. Times are word
 * starts in s12b (George), c12b (Colin) and s12c (George).
 */
const S12B = "/voices/george-2611/s12b.mp3";
const C12B = "/voices/colin-2611/c12b.mp3";
const S12C = "/voices/george-2611/s12c.mp3";
const NODE_AT = [11.08, 12.8, 13.86, 14.88, 15.6, 16.54] as const;
const CITIZEN_VERBS = [
  { at: 12.9, text: "Organize" },
  { at: 14.62, text: "Understand" },
  { at: 15.36, text: "Create change" },
  { at: 16.64, text: "Pursue lawful reform" },
] as const;

const HUB = { x: 500, y: 250 };
/** Seconds into Colin's c12b at which he says "What happens when citizens can—". */
const CITIZENS_CENTER_AT = 11.28;
const NODE_POS = NETWORK_NODES.map((_, i) => {
  const a = (-90 + i * 60) * (Math.PI / 180);
  return { x: HUB.x + 300 * Math.cos(a), y: HUB.y + 168 * Math.sin(a) };
});
// The citizens' network: many small points spread across the field, linked to their neighbours.
const CITIZENS = Array.from({ length: 34 }, (_, i) => {
  const a = i * 2.39996; // golden angle
  const r = 0.45 + 0.55 * Math.sqrt((i + 0.5) / 34);
  return { x: HUB.x + 470 * r * Math.cos(a), y: HUB.y + 230 * r * Math.sin(a) };
});
const CITIZEN_LINKS = CITIZENS.flatMap((c, i) =>
  CITIZENS.map((d, j) => ({ i, j, d: Math.hypot(c.x - d.x, (c.y - d.y) * 1.8) }))
    .filter(({ i: a, j, d }) => a < j && d < 150 && j !== i)
    .map(({ j }) => [i, j] as const),
).flat();

/** Seconds since mount, ticking every frame while `running`; drives the citizens' network drift. */
function useClock(running: boolean) {
  const [now, setNow] = useState(0);
  useEffect(() => {
    if (!running) return;
    let frame = 0;
    const start = performance.now() - now * 1000;
    const tick = () => { setNow((performance.now() - start) / 1000); frame = requestAnimationFrame(tick); };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [running]);
  return now;
}

/** Each citizen point drifts on its own slow orbit, so the network is always alive. */
const drift = (i: number, clock: number) => ({
  x: CITIZENS[i].x + 11 * Math.sin(clock * 0.55 + i * 1.7),
  y: CITIZENS[i].y + 7 * Math.cos(clock * 0.47 + i * 2.3),
});

function NetworkStage({ onReplay }: { onReplay: () => void }) {
  const position = useVoiceoverPosition();
  const src = position?.src;
  const t = position?.time ?? 0;
  // Phase: 0 George builds the network, 1 Colin's question, 2 George's answer, 3 finished / no voiceover.
  const phase = !src || src === S12B ? 0 : src === C12B ? 1 : src === S12C && Number.isFinite(t) ? 2 : 3;
  const nodesLit = phase === 0 ? NODE_AT.filter(at => t >= at).length : 6;
  const linked = phase !== 0 || t >= 18.0;
  const pulse = phase === 0 && t >= 20.28;
  const capitalLit = phase !== 0 || t >= CAPITAL_CUE_AT;
  const capitalReveal = phase === 0 ? Math.max(0, Math.min(1, (t - CAPITAL_REVEAL_AT) / 0.3)) : 1;
  // 12.12.26: the centre stays CAPITAL until Colin's "What happens when citizens can—", then becomes CITIZENS.
  const citizensCenter = phase === 1 ? Math.max(0, Math.min(1, (t - CITIZENS_CENTER_AT) / 0.5)) : phase >= 2 ? 1 : 0;
  const citizensIn = phase === 1 ? Math.min(1, Math.max(0, (t - 11.3) / 6)) : phase >= 2 ? 1 : 0;
  const clock = useClock(citizensIn > 0);
  const establishmentDim = phase === 3 || (phase === 2 && t >= 3.82) ? 0.32 : phase === 2 ? 0.55 : phase === 1 ? 0.75 : 1;
  const caption = getRecordedCaption(position);
  const centeredCaption = phase === 0 && t < CAPITAL_REVEAL_AT;
  const verbs = phase === 1 ? CITIZEN_VERBS.filter(v => t >= v.at) : phase >= 2 ? CITIZEN_VERBS : [];
  const finalCitizens = phase === 3 || (phase === 2 && t >= 3.82);
  return <section className="flex h-full w-full flex-col items-center justify-center overflow-hidden px-4 pb-20 pt-10 text-[#f4f2ec] sm:px-8" aria-labelledby="network-power-title">
    <p className="text-[0.7rem] font-semibold uppercase tracking-[0.34em] text-[#9beaff] sm:text-xs">Beneath the Noise // 03</p>
    <h1 id="network-power-title" className="mt-2 text-center font-display text-[clamp(1.6rem,3.4vw,3rem)] font-semibold leading-none tracking-[-0.04em]">The Power of Networks</h1>
    <svg viewBox="0 0 1000 500" className="mt-4 w-full max-w-5xl flex-1 overflow-visible" style={{ maxHeight: "58vh" }} role="img" aria-label="Capital connected to institutions, media, law, politics, research and organized action; then citizens take the centre as their own network forms">
      <defs>
        <radialGradient id="netHub" cx="50%" cy="40%" r="60%"><stop offset="0" stopColor="#2a536c" /><stop offset="1" stopColor="#0b1a27" /></radialGradient>
      </defs>
      {/* Citizens' network */}
      <g style={{ opacity: citizensIn, transition: "opacity .6s" }}>
        {Array.from({ length: CITIZEN_LINKS.length / 2 }, (_, k) => {
          const a = drift(CITIZEN_LINKS[2 * k], clock), b = drift(CITIZEN_LINKS[2 * k + 1], clock);
          // A dash pattern flowing along every link: signals moving through the citizens' network.
          return <line key={k} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke="#f2c14e" strokeOpacity={finalCitizens ? 0.6 : 0.35} strokeWidth="1.3" strokeDasharray="10 7" strokeDashoffset={-clock * 22 - k * 5} style={{ transition: "stroke-opacity .6s" }} />;
        })}
        {CITIZENS.map((_, i) => {
          const c = drift(i, clock);
          const glow = 0.5 + 0.5 * Math.sin(clock * 1.6 + i * 0.9);
          return <circle key={i} cx={c.x} cy={c.y} r={(finalCitizens ? 5.5 : 4.2) + glow * 1.4} fill="#f2c14e" style={{ opacity: i / CITIZENS.length <= citizensIn ? 0.75 + 0.25 * glow : 0, transition: "opacity .4s" }} />;
        })}
      </g>
      {/* Established network */}
      <g style={{ opacity: establishmentDim, transition: "opacity .8s" }}>
        {linked ? NODE_POS.map((p, i) => { const q = NODE_POS[(i + 1) % 6]; return <line key={`r${i}`} x1={p.x} y1={p.y} x2={q.x} y2={q.y} stroke="#9beaff" strokeOpacity=".35" strokeWidth="1.5" strokeDasharray="4 6" />; }) : null}
        {NODE_POS.map((p, i) => <line key={`s${i}`} x1={HUB.x} y1={HUB.y} x2={p.x} y2={p.y} stroke="#01c7f3" strokeWidth={pulse ? 3 : 2} strokeOpacity={i < nodesLit ? 0.8 : 0} style={{ transition: "stroke-opacity .5s, stroke-width .5s" }} />)}
        {NODE_POS.map((p, i) => <g key={NETWORK_NODES[i]} style={{ opacity: i < nodesLit ? 1 : 0, transition: "opacity .5s" }}>
          <rect x={p.x - (NETWORK_NODES[i].length * 7.6 + 30)} y={p.y - 24} width={NETWORK_NODES[i].length * 15.2 + 60} height="48" rx="12" fill="#0e2232" stroke="#9beaff" strokeOpacity=".55" />
          <text x={p.x} y={p.y + 6} textAnchor="middle" fill="#e8f6fb" fontSize="17" fontWeight="600" letterSpacing="2.4">{NETWORK_NODES[i]}</text>
        </g>)}
        <g data-capital-hub opacity={capitalReveal}>
          <circle cx={HUB.x} cy={HUB.y} r={pulse ? 84 : 76} fill="url(#netHub)" stroke="#9beaff" strokeOpacity={capitalLit ? 0.9 : 0.35} strokeWidth="2" style={{ transition: "r .6s, stroke-opacity .6s" }} />
          {pulse ? <circle cx={HUB.x} cy={HUB.y} r="84" fill="none" stroke="#01c7f3" strokeWidth="2" className="network-pulse" /> : null}
          <g opacity={1 - citizensCenter}>
            <text x={HUB.x} y={HUB.y - 14} textAnchor="middle" fill="#9beaff" fontSize="12" fontWeight="600" letterSpacing="3.5">{nodesLit ? "CONNECTED" : "ALONE"}</text>
            <text x={HUB.x} y={HUB.y + 20} textAnchor="middle" fill="#f4f2ec" fontSize="34" fontWeight="700" letterSpacing="1">CAPITAL</text>
          </g>
        </g>
      </g>
      {/* The centre changes hands: drawn above the dimmed establishment so it stays bright. */}
      <g data-citizens-hub opacity={citizensCenter}>
        <circle cx={HUB.x} cy={HUB.y} r={82 + 3 * Math.sin(clock * 2)} fill="#241c08" stroke="#f2c14e" strokeWidth="2.5" />
        <circle cx={HUB.x} cy={HUB.y} r={92 + 10 * ((clock * 0.6) % 1)} fill="none" stroke="#f2c14e" strokeWidth="1.5" strokeOpacity={0.6 * (1 - ((clock * 0.6) % 1))} />
        <text x={HUB.x} y={HUB.y - 14} textAnchor="middle" fill="#f6d78a" fontSize="12" fontWeight="600" letterSpacing="3.5">ORGANIZED</text>
        <text x={HUB.x} y={HUB.y + 20} textAnchor="middle" fill="#f2c14e" fontSize="32" fontWeight="700" letterSpacing="1">CITIZENS</text>
      </g>
    </svg>
    <div className="flex min-h-[2.6rem] flex-wrap items-center justify-center gap-2">
      {verbs.map(v => <span key={v.text} className="rounded-full border border-[#f2c14e]/60 bg-[#f2c14e]/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#f6d78a] sm:text-sm">{v.text}</span>)}
    </div>
    {centeredCaption && caption && <VoiceoverCaption caption={caption} centered />}
    <p data-voiceover-caption={caption && !centeredCaption ? "" : undefined} className="mt-2 min-h-[1.375em] max-w-4xl text-center font-display text-[clamp(1.15rem,2.3vw,2rem)] leading-snug tracking-[-0.02em] text-[#f4f2ec]">
      {caption && !centeredCaption ? <CaptionWords {...caption} /> : phase === 3 ? "Citizens gain infrastructure of their own." : null}
    </p>
    {phase === 3 ? <button type="button" onClick={onReplay} className="mt-4 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#9bb8ca] hover:text-[#9beaff]"><Play size={12} aria-hidden="true" />Replay the documentary</button> : null}
    <style>{`.network-pulse { transform-origin: 500px 250px; animation: netPulse 1.6s ease-out infinite }
      @keyframes netPulse { from { opacity: .7; transform: scale(1) } to { opacity: 0; transform: scale(2.2) } }
      @media (prefers-reduced-motion: reduce) { .network-pulse { animation: none } }`}</style>
  </section>;
}


/*
 * 11.27.26 ("Slide Format Sucks"): rebuilt around Colin's single-take c13. The lens widens from
 * domestic politics to global forces, the four explanations appear as he names them, and the
 * Andrei Jikh video opens on "Let's watch." Times are word starts in c13.
 */
const C13 = "/voices/colin-2611/c13.mp3";
const GLOBAL_VIDEO_URL = "https://www.youtube.com/embed/6CN5UBeEwrU?autoplay=1";
const EXPLANATIONS = [
  { at: 11.46, title: "Iranian economic warfare" },
  { at: 13.76, title: "Transnational capital" },
  { at: 15.46, title: "American energy strategy" },
  { at: 17.26, title: "Religious prophecy & geopolitics", sub: "A geopolitical interpretation shaped by religious prophecy" },
] as const;

export function GlobalIncentivesMapSlide({ onOpenVideo }: MediaProps = {}) {
  const position = useVoiceoverPosition();
  const [watched, setWatched] = useState(false);
  const open = () => {
    setWatched(true);
    if (onOpenVideo) onOpenVideo(GLOBAL_VIDEO_URL); else window.open(GLOBAL_VIDEO_URL, "_blank", "noopener,noreferrer");
  };
  useVoiceoverEnded(C13, () => { if (!watched) open(); });
  const speaking = position?.src === C13 && Number.isFinite(position.time);
  const caption = speaking ? getRecordedCaption(position) : null;
  const t = speaking ? position!.time : Number.POSITIVE_INFINITY;
  const global = t >= 2.46;
  const explaining = t >= 6.94;
  const shown = EXPLANATIONS.filter(e => t >= e.at).length;
  const letsWatch = t >= 25.26;
  return <section className="flex h-full w-full flex-col items-center justify-center overflow-hidden px-5 pb-20 pt-10 text-[#f4f2ec] sm:px-10" aria-labelledby="global-incentives-title">
    <p className="text-[0.7rem] font-semibold uppercase tracking-[0.34em] text-[#9beaff] sm:text-xs">Beneath the Noise // 04</p>
    <h1 id="global-incentives-title" className="mt-2 text-center font-display text-[clamp(1.8rem,4vw,3.6rem)] font-semibold leading-none tracking-[-0.04em]">Global Incentives</h1>
    <div className={`mt-6 grid w-full max-w-6xl flex-1 items-center gap-8 transition-all duration-700 ${explaining ? "md:grid-cols-[0.8fr_1.2fr]" : "md:grid-cols-1"}`} style={{ maxHeight: "62vh" }}>
      {/* The lens widens: domestic politics → global forces */}
      <div className={`relative mx-auto aspect-square w-full transition-all duration-700 ${explaining ? "max-w-[18rem] md:max-w-[22rem]" : "max-w-[24rem] md:max-w-[30rem]"}`} aria-hidden="true">
        <svg viewBox="0 0 400 400" className="h-full w-full overflow-visible">
          <g style={{ opacity: global ? 1 : 0, transform: global ? "scale(1)" : "scale(.4)", transformOrigin: "200px 200px", transition: "opacity .9s, transform 1.2s cubic-bezier(.2,.7,.2,1)" }}>
            <circle cx="200" cy="200" r="190" fill="rgba(1,199,243,.05)" stroke="#9beaff" strokeOpacity=".5" strokeWidth="1.5" />
            {[-120, -60, 0, 60, 120].map(y => <ellipse key={y} cx="200" cy={200 + y} rx={Math.sqrt(190 * 190 - y * y)} ry={Math.sqrt(190 * 190 - y * y) * 0.16} fill="none" stroke="#9beaff" strokeOpacity=".18" />)}
            {[0.2, 0.55, 0.85].map(k => <ellipse key={k} cx="200" cy="200" rx={190 * k} ry="190" fill="none" stroke="#9beaff" strokeOpacity=".18" />)}
            <text x="200" y="38" textAnchor="middle" fill="#9beaff" fontSize="13" fontWeight="600" letterSpacing="4">GLOBAL FORCES</text>
          </g>
          <circle cx="200" cy="200" r="62" fill="#0e2232" stroke="#f2c14e" strokeOpacity=".8" strokeWidth="1.5" />
          <text x="200" y="196" textAnchor="middle" fill="#f6d78a" fontSize="12" fontWeight="600" letterSpacing="2.5">DOMESTIC</text>
          <text x="200" y="214" textAnchor="middle" fill="#f6d78a" fontSize="12" fontWeight="600" letterSpacing="2.5">POLITICS</text>
        </svg>
      </div>
      {/* Four competing explanations */}
      <div className={`transition-opacity duration-700 ${explaining ? "opacity-100" : "pointer-events-none hidden opacity-0"}`}>
        <p className="text-center text-[0.7rem] font-semibold uppercase tracking-[0.28em] text-[#9beaff] md:text-left sm:text-xs">Four competing explanations · Andrei Jikh</p>
        <ol className="mt-4 grid list-none gap-3 p-0 sm:grid-cols-2">
          {EXPLANATIONS.map((e, i) => <li key={e.title} className={`rounded-2xl border border-[#9beaff]/25 bg-[#9beaff]/[0.05] px-5 py-4 transition-all duration-500 ${i < shown ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"}`}>
            <span className="font-mono text-xs tracking-[0.14em] text-[#68a9c3]">0{i + 1}</span>
            <p className="mt-1 font-display text-[clamp(1.1rem,1.9vw,1.6rem)] font-semibold leading-tight tracking-[-0.02em]">{e.title}</p>
          </li>)}
        </ol>
        <div className={`mt-5 flex justify-center transition-opacity duration-500 md:justify-start ${letsWatch || !speaking ? "opacity-100" : "opacity-0"}`}>
          <button type="button" onClick={open} className={`inline-flex items-center gap-2 rounded-full border border-[#9beaff]/50 bg-[#9beaff]/10 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#9beaff] hover:bg-[#9beaff]/20 ${letsWatch && speaking ? "animate-pulse" : ""}`}><Play size={14} aria-hidden="true" />{watched ? "Watch again" : "Let's watch"}</button>
        </div>
      </div>
    </div>
    <p data-voiceover-caption={caption ? "" : undefined} className="mt-4 min-h-[2.4rem] max-w-3xl text-center font-display text-[clamp(1.1rem,2.1vw,1.8rem)] tracking-[-0.02em] text-[#dbe6ec]">
      {caption && <CaptionWords {...caption} />}
    </p>
  </section>;
}

const PILLARS = [
  { name: "Technology", detail: "CAPABILITY", Icon: Cpu },
  { name: "Connectivity", detail: "SCALE", Icon: Cable },
  { name: "Sustainability", detail: "LONGEVITY", Icon: Leaf },
  { name: "Media Rails", detail: "UNDERSTANDING & DISTRIBUTION", Icon: RadioTower },
  { name: "Powerful Ecosystem", detail: "PEOPLE · CAPITAL · EXPERTISE", Icon: Orbit },
] as const;
const PILLAR_SCENES = ["Five pillars", "Technology", "Connectivity", "Sustainability", "Media Rails", "A Powerful Ecosystem", "Hard-wired to action"] as const;

// Seconds into George's s18a where he names each pillar, then "Because— action is the ultimate currency of freedom."
const PILLAR_VOICE_TIMES = [1.5, 2.6, 3.5, 4.85, 6.1, 33.8] as const;

export function RevisedFivePillarsSlide() {
  const build = useVisualBuild(PILLAR_SCENES, 5500);
  // 11.20.26: the board was staying empty under George's narration — each pillar now appears as he names it,
  // and the completed graphic holds through his closing statement.
  const position = useVoiceoverPosition();
  const voiceStage = position?.src === "/voices/george-2611/s18a.mp3" ? PILLAR_VOICE_TIMES.filter(t => position.time >= t).length : null;
  const stage = voiceStage ?? build.stage;
  return <SlideFrame title="FIVE PILLARS" eyebrow="HARD-WIRED TO ACTION" build={build}>
    <div className={styles.pillars}>
      {PILLARS.map(({ name, detail, Icon }, index) => <article key={name} data-visible={stage >= index + 1} aria-hidden={stage < index + 1}>
        <span className={styles.pillarNumber}>0{index + 1}</span><Icon size={36} strokeWidth={1.3} aria-hidden="true" /><h2 className="font-display">{name}</h2><p>{detail}</p>
      </article>)}
    </div>
    {/* 11.20.26: the struck "Shorten the distance… Deploy. Integrate…" closing gives way to George's final line. */}
    <div className={styles.pillarOutcome} data-visible={stage >= 6} aria-hidden={stage < 6}>
      <h2 className="font-display">Action is the ultimate currency of freedom.</h2>
    </div>
    {/* 11.30.26: after George's last line, this subtitle comes back at the bottom and holds. */}
    {position?.src === "/voices/george-2611/s18a.mp3" && !Number.isFinite(position.time)
      ? <VoiceoverCaption caption={{ text: "And every pillar shortens the distance between public voice and lawful action.", active: -1 }} />
      : null}
  </SlideFrame>;
}
