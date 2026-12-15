"use client";

import { ArrowDown, BadgeCheck, ClipboardCheck, Files, ShieldCheck, UserCheck, Users } from "lucide-react";
import type { ReactNode } from "react";
import { useVoiceoverPosition } from "@/components/voiceover-cues";

/**
 * Slide 17 — Civic Operating System (VF_Pres_11.9.26; simplified and re-sequenced per VF_Pres_12.12.26:
 * no card subtitles, border or outcome equation; five movements ending in a closing sequence).
 * Stage 1 lights the three Phase One functions as Colin names them; stage 2 adds the
 * separate election-integrity layers as George explains them. Times are seconds into
 * each voiceover track. Phase Two (petitions, recalls, referenda) is deliberately not
 * shown on this slide.
 */
// VF_Pres_11.18.26: Colin and George alternate (c21 → s21a → c21b → s21b → c21c → s21c).
const TRACKS = ["c21", "s21a", "c21b", "s21b", "c21c", "s21c"].map((f) => `/voices/${f.startsWith("c") ? "colin" : "george"}-2611/${f}.mp3`);

function useStage() {
  const position = useVoiceoverPosition();
  const track = position ? TRACKS.indexOf(position.src) : -1;
  const t = position?.time ?? 0;
  const after = (i: number, at: number) => track > i || (track === i && t >= at);
  // 11.22.26: c21 now opens with 2.6s of silence while the title holds large in the center.
  const lead = 2.6;
  // 12.12.26 timings (word starts): s21a "When applied to elections…", s21c with the spliced
  // "Our Civic Operating System is designed to evolve toward that future." at 12.0s.
  const restored = after(5, 12.0);
  return {
    intro: track === 0 && t < 2.1,
    phaseOne: after(0, lead),
    citizen: after(0, lead + 5.3),
    will: after(0, lead + 7.6),
    signal: after(0, lead + 14.1),
    // "When applied to elections…": the upper three dim while the election layers come in.
    election: after(1, 0) && !restored,
    upperDim: after(1, 0) && !restored,
    paper: after(1, 2.12),
    rails: after(1, 4.92),
    audits: after(1, 8.3),
    // "Because one day…": the election layers begin to fade.
    lowerFading: after(5, 0),
    // Colin: "It is verifiable trust."
    trust: after(4, 2.5),
    qualities: [3.88, 5.06, 6.3, 7.56, 8.58].map((at) => after(5, at)),
    // "Paper is the bridge." → the closing sequence, one statement at a time.
    closing: after(5, 29.22),
    closingLines: [29.22, 31.54, 33.56, 36.14].map((at) => after(5, at)),
    focus: track === 1 ? (t >= 8.3 ? 2 : t >= 4.92 ? 1 : t >= 2.12 ? 0 : -1) : -1,
  };
}

/** 12.12.26: icon and heading only; the voiceover explains each section. */
function Card({ icon, title, lit, focus = false }: { icon: ReactNode; title: string; lit: boolean; focus?: boolean }) {
  return (
    <div
      className={`flex flex-col items-center justify-center rounded-2xl border px-4 py-5 text-center transition-all duration-700 sm:py-7 ${
        lit ? "translate-y-0 border-[#9beaff]/45 bg-[#12283a]/90 opacity-100" : "translate-y-3 border-white/10 bg-[#101c28]/60 opacity-0"
      } ${focus ? "scale-[1.04] border-[#9beaff] shadow-[0_0_40px_rgba(155,234,255,0.25)]" : ""}`}
    >
      <span className="text-[#9beaff]">{icon}</span>
      <p className="mt-3 font-display text-[0.85rem] font-semibold tracking-[0.06em] text-[#f4f2ec] sm:text-[1rem]">{title}</p>
    </div>
  );
}

const CLOSING = [
  { text: "Paper is the bridge.", className: "text-[clamp(1.6rem,3.6vw,3rem)] text-[#a9bcc8]" },
  { text: "Verification is the standard.", className: "text-[clamp(2.2rem,5vw,4.4rem)] text-[#9beaff]" },
  { text: "And the architecture is designed to evolve.", className: "text-[clamp(1.4rem,3vw,2.6rem)] text-[#f4f2ec]" },
  { text: "And it will.", className: "text-[clamp(2rem,4.6vw,4rem)] text-[#f4f2ec]" },
] as const;

export function CivicOsDiagramSlide() {
  const s = useStage();
  const qualities = ["SECURITY", "PRIVACY", "ACCESSIBILITY", "AUDITABILITY", "PUBLIC CONFIDENCE"];
  return (
    <section className="flex h-full items-center justify-center overflow-y-auto px-5 py-8">
      {/* 11.22.26: the title starts large in the center of the screen, then moves to the left as Colin begins. */}
      <div aria-hidden="true" className={`pointer-events-none fixed inset-0 z-20 flex items-center justify-center bg-[#07101a] px-6 transition-opacity duration-700 ${s.intro ? "opacity-100" : "opacity-0"}`}>
        <p className={`max-w-5xl text-center font-display text-[clamp(2.4rem,6.5vw,5.8rem)] font-semibold leading-[1.02] tracking-[-0.035em] text-[#f4f2ec] transition-transform duration-700 ease-in-out ${s.intro ? "translate-x-0 scale-100" : "-translate-x-[28vw] -translate-y-[30vh] scale-50"}`}>
          Authenticating the Future of Representation
        </p>
      </div>
      {/* 12.12.26: the closing statements get their own cinematic sequence, one at a time. */}
      <div aria-hidden={!s.closing} className={`pointer-events-none fixed inset-0 z-20 flex flex-col items-center justify-center gap-6 bg-[#07101a] bg-[radial-gradient(ellipse_at_center,rgba(42,83,108,.4),#07101a_70%)] px-6 text-center transition-opacity duration-1000 ${s.closing ? "opacity-100" : "opacity-0"}`}>
        <p className="text-[0.7rem] font-semibold uppercase tracking-[0.4em] text-[#9beaff] sm:text-xs">Viral Fusion</p>
        {CLOSING.map((line, i) => (
          <p key={line.text} className={`font-display font-semibold leading-tight tracking-[-0.02em] transition-all duration-700 ${line.className} ${s.closingLines[i] ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"} ${i === 2 ? "mt-6 border-t border-[#9beaff]/20 pt-8" : ""}`}>
            {line.text}
          </p>
        ))}
      </div>
      <div className="mx-auto w-full max-w-5xl">
        <header className="text-left">
          <p className="text-[0.68rem] font-semibold uppercase tracking-[0.3em] text-[#9beaff] sm:text-xs">Civic Operating System</p>
          <h1 className="mt-2 font-display text-[clamp(1.6rem,3.4vw,2.8rem)] font-semibold leading-[1.05] tracking-[-0.03em] text-[#f4f2ec]">Authenticating the Future of Representation</h1>
        </header>

        <div className={`transition-opacity duration-700 ${s.upperDim ? "opacity-40" : "opacity-100"}`}>
          <p className={`mt-8 font-display text-[clamp(1.1rem,2.2vw,1.7rem)] font-semibold tracking-[-0.01em] text-[#9beaff] transition-all duration-700 ${s.phaseOne ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"}`}>
            Phase One <span className="text-[#a9bcc8]">— three core functions</span>
          </p>
          <div className="mt-3 grid gap-3 text-center sm:grid-cols-3 sm:gap-4">
            <Card icon={<UserCheck size={24} />} title="01 — VERIFY THE CITIZEN" lit={s.citizen} />
            <Card icon={<Users size={24} />} title="02 — CAPTURE THE PUBLIC WILL" lit={s.will} />
            <Card icon={<Files size={24} />} title="03 — VERIFY THE SIGNAL" lit={s.signal} />
          </div>
        </div>

        <div className={`text-center transition-opacity duration-[1500ms] ${s.election ? (s.lowerFading ? "opacity-20" : "opacity-100") : "pointer-events-none opacity-0"}`}>
          <p className="mt-6 flex items-center justify-center gap-2 text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-[#a9bcc8]">
            <ArrowDown size={14} aria-hidden="true" /> Application — election integrity
          </p>
          <div className="mt-3 grid gap-3 sm:grid-cols-3 sm:gap-4">
            <Card icon={<Files size={24} />} title="PAPER RECORD" lit={s.paper} focus={s.focus === 0} />
            <Card icon={<ShieldCheck size={24} />} title="SECURE DIGITAL RAILS" lit={s.rails} focus={s.focus === 1} />
            <Card icon={<ClipboardCheck size={24} />} title="INDEPENDENT AUDITS" lit={s.audits} focus={s.focus === 2} />
          </div>
        </div>

        <div className={`mt-8 text-center transition-all duration-700 ${s.trust ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"}`}>
          <p className="flex items-center justify-center gap-2 font-display text-[clamp(1.4rem,3vw,2.4rem)] font-semibold tracking-[0.04em] text-[#f4f2ec]">
            <BadgeCheck className="text-[#9beaff]" size={30} aria-hidden="true" /> VERIFIABLE TRUST
          </p>
          <ul className="mt-3 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-[0.75rem] font-semibold tracking-[0.18em] text-[#9beaff] sm:text-sm">
            {qualities.map((q, i) => (
              <li key={q} className={`transition-opacity duration-500 ${s.qualities[i] ? "opacity-100" : "opacity-0"}`}>
                {i > 0 ? <span aria-hidden="true" className="mr-3 text-[#9beaff]/50">·</span> : null}
                {q}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
