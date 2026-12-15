"use client";

/**
 * Slide 14 — The Architecture of Action (VF_Pres_12.13.26), in six movements driven by the voiceover:
 *  01 title, then Colin over the citizens creative (push-in; the political figures recede; fade out)
 *  02 the five capabilities, one per word; "Connected—" draws the lines, "infrastructure" the base
 *  03 each pillar lights with its keyword as George describes it
 *  04 the Ecosystem opens into a network of participants around SHARED VALUE
 *  05 the unbranded flywheel lights clockwise, then pulses
 *  06 the closing statement, with the subtitle after George finishes, held
 */
import Image from "next/image";
import type { ComponentType } from "react";
import { Building2, Coins, Cpu, GraduationCap, Landmark, Network, Orbit, RadioTower, RefreshCw, Users } from "lucide-react";
import { useVoiceoverPosition } from "@/components/voiceover-cues";

const TRACKS = ["/voices/colin-2611/c18.mp3", "/voices/george-2611/s18a.mp3"];

type Icon = ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
const PILLARS: { name: string; keyword: string; Icon: Icon; at: number; lit: number }[] = [
  { name: "Technology", keyword: "Capability", Icon: Cpu, at: 0, lit: 13.96 },
  { name: "Connectivity", keyword: "Scale", Icon: Network, at: 1.34, lit: 16.48 },
  { name: "Economic Sustainability", keyword: "Financial Independence", Icon: RefreshCw, at: 2.34, lit: 18.64 },
  { name: "Media Rails", keyword: "Reach & Distribution", Icon: RadioTower, at: 4.32, lit: 22.82 },
  { name: "Ecosystem", keyword: "Shared Value", Icon: Orbit, at: 5.66, lit: 25.64 },
];
const CONNECTED_AT = 10.14;
const INFRASTRUCTURE_AT = 11.38;
const NETWORK_AT = 27.1;
const PARTICIPANTS: { name: string; Icon: Icon; at: number }[] = [
  { name: "People", Icon: Users, at: 27.32 },
  { name: "Businesses", Icon: Building2, at: 28.54 },
  { name: "Capital", Icon: Coins, at: 29.36 },
  { name: "Institutions", Icon: Landmark, at: 30.0 },
  { name: "Expertise", Icon: GraduationCap, at: 31.42 },
];
const SHARED_VALUE_AT = 32.6;
const FLYWHEEL_AT = 35.8;
const FLYWHEEL = ["Useful Technology", "Participation & Adoption", "Audience & Distribution", "Commercial Revenue", "Infrastructure Expansion", "Greater Utility"];
const FLYWHEEL_LIT = [36.0, 36.6, 37.2, 37.8, 38.4, 39.0];
const CLOSING_AT = 46.5;

function useSlideTime() {
  const position = useVoiceoverPosition();
  const track = position ? TRACKS.indexOf(position.src) : -1;
  return { track, t: position?.time ?? 0 };
}

const fade = (on: boolean) => (on ? "opacity-100" : "pointer-events-none opacity-0");
const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

export function ArchitectureOfActionSlide() {
  const { track, t } = useSlideTime();
  const colin = track === 0;
  const george = track === 1;
  const g = george ? t : -1;
  const ended = george && !Number.isFinite(t);

  const title = track === -1 || (colin && t < 1.9);
  const creative = colin && t >= 1.9;
  const creativeOut = colin && t >= 7.86;
  const pushIn = colin ? 1 + 0.08 * clamp01((t - 1.9) / 8) : 1;
  const figuresDim = colin ? clamp01((t - 5.86) / 1.6) : 0;

  const board = george && g < NETWORK_AT;
  const network = george && g >= NETWORK_AT && g < FLYWHEEL_AT;
  const flywheel = george && g >= FLYWHEEL_AT && g < CLOSING_AT;
  const closing = george && g >= CLOSING_AT;
  const describing = g >= PILLARS[0].lit - 0.3;
  const focus = PILLARS.reduce((f, p, i) => (g >= p.lit ? i : f), -1);
  const connected = g >= CONNECTED_AT && !describing;
  const infrastructure = g >= INFRASTRUCTURE_AT && !describing;

  return (
    <section className="relative h-full w-full overflow-hidden bg-[#0b1620] text-[#f4f2ec]">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_20%,rgba(42,83,108,.35),transparent_60%)]" />

      {/* 01 — title */}
      <div className={`absolute inset-0 z-30 flex flex-col items-center justify-center bg-[#0b1620] transition-opacity duration-700 ${fade(title)}`}>
        <p className="text-[0.72rem] font-semibold uppercase tracking-[0.34em] text-[#9beaff] sm:text-sm">The Architecture of</p>
        <h1 className="mt-3 font-display text-[clamp(3.6rem,11vw,9.5rem)] font-semibold leading-none tracking-[0.06em]">ACTION</h1>
        <span aria-hidden="true" className="mt-8 h-px w-20 bg-[#9beaff]/60" />
      </div>

      {/* 01 — the citizens creative (no words), pushing in; the figures recede, then everything fades */}
      <div className={`absolute inset-0 z-20 transition-opacity ${creativeOut ? "duration-[1800ms]" : "duration-700"} ${creative && !creativeOut ? "opacity-100" : "pointer-events-none opacity-0"}`}>
        <div className="absolute inset-0 transition-transform duration-300 ease-linear" style={{ transform: `scale(${pushIn})`, transformOrigin: "50% 70%" }}>
          <Image src="/maga.png" alt="Citizens standing together in front of the Capitol, between political figures" fill priority sizes="100vw" className="object-cover" />
        </div>
        <div className="absolute inset-0 bg-[linear-gradient(90deg,#05090f_0%,transparent_32%,transparent_68%,#05090f_100%),linear-gradient(180deg,#05090f_0%,transparent_45%)] transition-opacity duration-300" style={{ opacity: figuresDim * 0.92 }} />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,10,20,0)_55%,rgba(5,10,20,.55))]" />
      </div>

      {/* 02–03 — the five capabilities */}
      <div className={`absolute inset-0 z-10 flex flex-col items-center justify-center px-[5%] transition-opacity duration-700 ${fade(board)}`}>
        <h2 className="font-display text-[clamp(1.4rem,3vw,2.6rem)] font-semibold uppercase tracking-[0.06em]">The Architecture of Action</h2>
        <div className="relative mt-8 grid w-full max-w-6xl grid-cols-5 gap-3 sm:gap-4">
          {PILLARS.map(({ name, Icon, at }, i) => {
            const shown = g >= at;
            const lit = describing ? focus === i : true;
            return (
              <div key={name} className={`flex min-h-[9.5rem] flex-col items-center justify-center rounded-xl border px-2 py-5 text-center transition-all duration-500 sm:min-h-[12rem] ${shown ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"} ${describing && focus === i ? "border-[#9beaff] bg-[#1b3a4c] shadow-[0_0_36px_rgba(155,234,255,.22)]" : "border-[#9beaff]/30 bg-[#12283a]/80"} ${lit ? "" : "opacity-40"}`}>
                <Icon size={34} strokeWidth={1.4} className="text-[#9beaff]" />
                <p className="mt-4 text-[clamp(0.62rem,1.15vw,1rem)] font-semibold uppercase tracking-[0.06em]">{name}</p>
              </div>
            );
          })}
        </div>
        {/* "Connected—": thin illuminated lines join the five; "infrastructure": the unified base */}
        <div className="relative w-full max-w-6xl">
          <svg viewBox="0 0 1000 120" className={`h-[clamp(4rem,9vw,7.5rem)] w-full transition-opacity duration-700 ${fade(connected)}`} aria-hidden="true">
            {[100, 300, 500, 700, 900].map((x, i) => (
              <path key={x} d={`M${x} 0 V50 Q${x} 62 ${x < 500 ? x + 12 : x > 500 ? x - 12 : x} 62 H500`} fill="none" stroke="#9beaff" strokeWidth="2.5" strokeDasharray="420" strokeDashoffset={connected ? 0 : 420} style={{ transition: `stroke-dashoffset 900ms ease-out ${i * 90}ms`, filter: "drop-shadow(0 0 5px rgba(155,234,255,.7))" }} />
            ))}
            <path d="M500 62 V108 M490 98 L500 110 L510 98" fill="none" stroke="#9beaff" strokeWidth="2.5" strokeLinecap="round" />
            <circle cx="500" cy="62" r="7" fill="#9beaff" />
          </svg>
          <div className={`rounded-xl border border-[#9beaff]/60 bg-[#163246] py-4 text-center font-display text-[clamp(0.95rem,2vw,1.7rem)] font-semibold uppercase tracking-[0.08em] shadow-[0_0_40px_rgba(155,234,255,.18)] transition-all duration-700 ${infrastructure ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"}`}>
            Connected Infrastructure
          </div>
          {/* 03 — the lit pillar and its keyword */}
          <div className={`absolute inset-x-0 top-6 flex flex-col items-center text-center transition-opacity duration-500 ${fade(describing && focus >= 0)}`}>
            {PILLARS.map(({ name, keyword, Icon }, i) => (
              <div key={name} className={`absolute flex flex-col items-center transition-all duration-500 ${focus === i ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"}`}>
                <Icon size={44} strokeWidth={1.3} className="text-[#9beaff]" />
                <p className="mt-4 font-display text-[clamp(1.4rem,2.8vw,2.4rem)] font-semibold uppercase tracking-[0.04em]">{name}</p>
                <p className="mt-2 text-[clamp(1rem,1.8vw,1.5rem)] font-semibold uppercase tracking-[0.12em] text-[#9beaff]">{keyword}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 04 — the ecosystem: participants around shared value */}
      <div className={`absolute inset-0 z-10 flex flex-col items-center justify-center transition-opacity duration-700 ${fade(network)}`}>
        <p className="text-[0.72rem] font-semibold uppercase tracking-[0.34em] text-[#9beaff] sm:text-sm">The Ecosystem</p>
        <div className="relative mt-4 aspect-square w-[min(80vh,88vw)]">
          <svg viewBox="0 0 600 600" className="absolute inset-0 h-full w-full" aria-hidden="true">
            {PARTICIPANTS.map((p, i) => {
              const a = (-90 + i * 72) * (Math.PI / 180);
              const b = (-90 + ((i + 1) % 5) * 72) * (Math.PI / 180);
              const on = g >= p.at;
              const both = on && g >= PARTICIPANTS[(i + 1) % 5].at;
              return (
                <g key={p.name}>
                  <line x1={300 + 92 * Math.cos(a)} y1={300 + 92 * Math.sin(a)} x2={300 + 228 * Math.cos(a)} y2={300 + 228 * Math.sin(a)} stroke="#9beaff" strokeOpacity={on ? 0.55 : 0} strokeWidth="1.5" style={{ transition: "stroke-opacity 600ms" }} />
                  <line x1={300 + 228 * Math.cos(a)} y1={300 + 228 * Math.sin(a)} x2={300 + 228 * Math.cos(b)} y2={300 + 228 * Math.sin(b)} stroke="#9beaff" strokeOpacity={both ? 0.25 : 0} strokeWidth="1" strokeDasharray="6 6" style={{ transition: "stroke-opacity 600ms" }} />
                </g>
              );
            })}
          </svg>
          <div className={`absolute left-1/2 top-1/2 flex aspect-square w-[30%] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border-2 border-[#9beaff] bg-[#163246] transition-all duration-700 ${g >= SHARED_VALUE_AT ? "scale-100 shadow-[0_0_60px_rgba(155,234,255,.35)]" : "scale-90 opacity-50"}`}>
            <p className="font-display text-[clamp(1rem,2.4vw,2rem)] font-bold leading-tight">SHARED</p>
            <p className="font-display text-[clamp(1rem,2.4vw,2rem)] font-bold leading-tight text-[#9beaff]">VALUE</p>
          </div>
          {PARTICIPANTS.map(({ name, Icon, at }, i) => {
            const a = (-90 + i * 72) * (Math.PI / 180);
            return (
              <div key={name} className={`absolute flex -translate-x-1/2 -translate-y-1/2 items-center gap-2 rounded-xl border border-[#9beaff]/50 bg-[#12283a] px-4 py-3 transition-all duration-500 ${g >= at ? "scale-100 opacity-100" : "scale-90 opacity-0"}`} style={{ left: `${50 + 38 * Math.cos(a)}%`, top: `${50 + 38 * Math.sin(a)}%` }}>
                <Icon size={20} strokeWidth={1.5} className="text-[#9beaff]" />
                <span className="text-[clamp(0.7rem,1.2vw,1rem)] font-semibold uppercase tracking-[0.08em]">{name}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* 05 — the flywheel, lit clockwise, then pulsing */}
      <div className={`absolute inset-0 z-10 flex flex-col items-center justify-center transition-opacity duration-700 ${fade(flywheel)}`}>
        <div className="relative aspect-square w-[min(78vh,88vw)]">
          <svg viewBox="0 0 600 600" className="absolute inset-0 h-full w-full" aria-hidden="true">
            <circle id="vf-flywheel-ring" cx="300" cy="300" r="215" fill="none" stroke="#9beaff" strokeOpacity={g >= FLYWHEEL_LIT[5] ? 0.4 : 0.12} strokeWidth="2" strokeDasharray="10 9" className="motion-safe:animate-[vfFlow_6s_linear_infinite]" style={{ transition: "stroke-opacity 700ms" }} />
            {g >= FLYWHEEL_LIT[5] + 0.4 ? (
              [0, 1, 2].map((k) => (
                <circle key={k} r="6" fill="#9beaff" style={{ filter: "drop-shadow(0 0 6px #9beaff)" }}>
                  <animateMotion dur="7.5s" begin={`${k * 2.5}s`} repeatCount="indefinite" path="M300 85 A215 215 0 1 1 299.9 85" />
                </circle>
              ))
            ) : null}
          </svg>
          <div className="absolute left-1/2 top-1/2 flex aspect-square w-[32%] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border-2 border-[#9beaff] bg-[#163246] shadow-[0_0_60px_rgba(155,234,255,.3)]">
            <p className="font-display text-[clamp(1rem,2.4vw,2rem)] font-bold leading-tight">SHARED</p>
            <p className="font-display text-[clamp(1rem,2.4vw,2rem)] font-bold leading-tight text-[#9beaff]">VALUE</p>
          </div>
          {FLYWHEEL.map((name, i) => {
            const a = (-90 + i * 60) * (Math.PI / 180);
            const lit = g >= FLYWHEEL_LIT[i];
            return (
              <div key={name} className={`absolute w-[27%] -translate-x-1/2 -translate-y-1/2 rounded-xl border px-3 py-3 text-center text-[clamp(0.72rem,1.3vw,1.1rem)] font-semibold leading-snug transition-all duration-500 ${lit ? "border-[#9beaff]/80 bg-[#163246] text-[#f4f2ec] shadow-[0_0_28px_rgba(155,234,255,.2)]" : "border-white/10 bg-[#12202c] text-white/30"}`} style={{ left: `${50 + 36 * Math.cos(a)}%`, top: `${50 + 36 * Math.sin(a)}%` }}>
                {name}
              </div>
            );
          })}
        </div>
        <style>{`@keyframes vfFlow { to { stroke-dashoffset: -190 } }`}</style>
      </div>

      {/* 06 — the closing declaration; the subtitle after George finishes, held */}
      <div className={`absolute inset-0 z-10 flex flex-col items-center justify-center px-6 text-center transition-opacity duration-1000 ${fade(closing)}`}>
        <p className={`font-display text-[clamp(2.2rem,5.6vw,5rem)] font-semibold uppercase leading-[1.05] tracking-[-0.01em] transition-all duration-700 ${g >= 47.42 ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"}`}>Action is the ultimate</p>
        <p className={`mt-3 font-display text-[clamp(2.2rem,5.6vw,5rem)] font-semibold uppercase leading-[1.05] tracking-[-0.01em] text-[#9beaff] transition-all duration-700 ${g >= 49.5 ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"}`}>Currency of freedom.</p>
        <span aria-hidden="true" className={`mt-10 h-px w-24 bg-[#9beaff]/60 transition-opacity duration-700 ${ended ? "opacity-100" : "opacity-0"}`} />
        <p className={`mt-8 max-w-4xl text-[clamp(1rem,1.9vw,1.6rem)] text-[#c7d5df] transition-opacity duration-1000 ${ended ? "opacity-100" : "opacity-0"}`}>
          And every pillar shortens the distance between public voice and lawful action.
        </p>
      </div>
    </section>
  );
}
