"use client";

/**
 * Slide 17 — Authenticating the Future of Representation
 * (Viral_Fusion_Slide_17_Illustrated_Production_Guide, 12.15.26).
 *
 * Nine movements over twelve voiceover tracks (~7 minutes). Every reveal is keyed to a word start in
 * the recorded voiceover (see lib/recorded-voiceover-captions.ts). The scenes are stacked and
 * crossfade; only the active one is visible.
 *
 *  01 the three core functions              (Colin c17a)
 *  02 identity is not citizenship           (George s17a)
 *  03 the enrollment demonstration          (George s17b)
 *  04 capture the public will               (Colin c17b, George s17c)
 *  05 verify the signal — Sovereign Core. Public Proof., two tiers, Merkle tree, zero-knowledge
 *                                           (George s17d)
 *  06 election integrity as an application  (George s17e, Colin c17c)
 *  07 designed for adoption and scale       (George s17f, Colin c17d)
 *  08 verify once, enable many              (George s17g)
 *  09 cinematic closing                     (George s17h)
 *
 * The documents in Movement 02 are drawn specimens (no real card imagery). States on the map are
 * neutral illustrations, not planned deployments.
 */
import type { ComponentType, ReactNode } from "react";
import {
  ArrowDown, BadgeCheck, Car, CheckCircle2, ClipboardCheck, Cpu, CreditCard, FileCheck2, FileText,
  Files, Fingerprint, Gauge, Globe2, IdCard, Landmark, Layers, Lock, MapPin, Megaphone, Network, Puzzle,
  RefreshCw, ScanFace, ScanLine, Scale, ShieldCheck, TrendingUp, UserCheck, UserPlus, Users, Vote, Workflow,
} from "lucide-react";
import { useVoiceoverPosition } from "@/components/voiceover-cues";
import { guestUsStatePaths } from "@/lib/guest-us-state-paths";

const TRACKS = [
  "/voices/colin-2611/c17a.mp3", // 0
  "/voices/george-2611/s17a.mp3", // 1
  "/voices/george-2611/s17b.mp3", // 2
  "/voices/colin-2611/c17b.mp3", // 3
  "/voices/george-2611/s17c.mp3", // 4
  "/voices/george-2611/s17d.mp3", // 5
  "/voices/george-2611/s17e.mp3", // 6
  "/voices/colin-2611/c17c.mp3", // 7
  "/voices/george-2611/s17f.mp3", // 8
  "/voices/colin-2611/c17d.mp3", // 9
  "/voices/george-2611/s17g.mp3", // 10
  "/voices/george-2611/s17h.mp3", // 11
];

type Icon = ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
type Clock = { track: number; t: number };

const ACCENT = "#9beaff";
const show = (on: boolean) => (on ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0");

/* ───────────────────────────── shared pieces ───────────────────────────── */

function Scene({ on, children, className = "" }: { on: boolean; children: ReactNode; className?: string }) {
  return (
    <div aria-hidden={!on} className={`absolute inset-0 flex flex-col items-center justify-center px-[5%] transition-opacity duration-700 ${on ? "opacity-100" : "pointer-events-none opacity-0"} ${className}`}>
      {on ? children : null}
    </div>
  );
}

function Eyebrow({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <p className={`text-[0.7rem] font-semibold uppercase tracking-[0.34em] text-[#9beaff] sm:text-xs ${className}`}>{children}</p>;
}

function Tile({ icon: I, title, sub, lit = true, focus = false, shown = true, className = "" }: { icon: Icon; title: string; sub?: string; lit?: boolean; focus?: boolean; shown?: boolean; className?: string }) {
  return (
    <div className={`flex flex-col items-center justify-center rounded-2xl border px-4 py-6 text-center transition-all duration-700 ${show(shown)} ${
      focus ? "scale-[1.04] border-[#9beaff] bg-[#1b3a4c] shadow-[0_0_44px_rgba(155,234,255,.25)]" : lit ? "border-[#9beaff]/40 bg-[#12283a]/90" : "border-white/10 bg-[#0f1d29]/80 opacity-40"
    } ${className}`}>
      <I size={30} strokeWidth={1.5} className="text-[#9beaff]" />
      <p className="mt-3 text-[clamp(0.7rem,1.15vw,1rem)] font-semibold uppercase tracking-[0.08em] text-[#f4f2ec]">{title}</p>
      {sub ? <p className="mt-1.5 text-[clamp(0.68rem,1vw,0.9rem)] text-[#9beaff]">{sub}</p> : null}
    </div>
  );
}

function Bracket({ count, on, className = "" }: { count: number; on: boolean; className?: string }) {
  const xs = Array.from({ length: count }, (_, i) => (1000 / count) * (i + 0.5));
  return (
    <svg viewBox="0 0 1000 110" className={`h-[clamp(3.2rem,8vh,6rem)] w-full transition-opacity duration-500 ${on ? "opacity-100" : "opacity-0"} ${className}`} aria-hidden="true">
      {xs.map((x, i) => (
        <path key={x} d={`M${x} 0 V45 H500`} fill="none" stroke={ACCENT} strokeWidth="2.5" strokeDasharray="700" strokeDashoffset={on ? 0 : 700} style={{ transition: `stroke-dashoffset 900ms ease-out ${i * 100}ms`, filter: "drop-shadow(0 0 4px rgba(155,234,255,.6))" }} />
      ))}
      <path d="M500 45 V100 M488 88 L500 102 L512 88" fill="none" stroke={ACCENT} strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

function Statement({ children, on, accent = false, size = "lg", className = "" }: { children: ReactNode; on: boolean; accent?: boolean; size?: "md" | "lg" | "xl"; className?: string }) {
  const s = size === "xl" ? "text-[clamp(2.6rem,7vw,6.4rem)]" : size === "lg" ? "text-[clamp(1.8rem,4.2vw,3.6rem)]" : "text-[clamp(1.2rem,2.4vw,2rem)]";
  return <p className={`font-display font-semibold uppercase leading-tight tracking-[0.01em] transition-all duration-700 ${s} ${accent ? "text-[#9beaff] drop-shadow-[0_0_24px_rgba(155,234,255,.35)]" : "text-[#f4f2ec]"} ${show(on)} ${className}`}>{children}</p>;
}

/* ──────────────────────────── 01 / 04 functions ─────────────────────────── */

const FUNCTIONS: { icon: Icon; title: string; key: string }[] = [
  { icon: UserCheck, title: "Verify the Citizen", key: "Identity" },
  { icon: Users, title: "Capture the Public Will", key: "Participation" },
  { icon: ShieldCheck, title: "Verify the Signal", key: "Integrity" },
];

function Functions({ c }: { c: Clock }) {
  const { track, t } = c;
  const shown = track === 0 ? [8.02, 15.1, 21.76].map((a) => t >= a) : [true, true, true];
  // which function is illuminated, and whether we are "entering" it (push-in)
  const focus = track === 0 ? (t === Infinity ? 0 : -1) : track === 1 ? 0 : track === 3 ? (t >= 3.66 ? 1 : 0) : track === 5 ? 2 : -1;
  const entering = track === 1 || (track === 3 && t >= 3.66) || track === 5;
  const split = track === 5;
  return (
    <div className={`w-full max-w-6xl transition-transform duration-[2000ms] ease-out ${entering ? "scale-[1.06]" : "scale-100"}`}>
      <div className={`text-center transition-opacity duration-700 ${track === 0 && t < 2.6 ? "opacity-0" : "opacity-100"}`}>
        <Eyebrow>Phase One</Eyebrow>
        <h2 className="mt-3 font-display text-[clamp(1.6rem,3.4vw,3rem)] font-semibold tracking-[-0.02em]">The Civic Operating System</h2>
      </div>
      <div className="mt-10 grid grid-cols-3 gap-4">
        {FUNCTIONS.map((f, i) => (
          <div key={f.title} className="relative">
            <Tile icon={f.icon} title={`0${i + 1} — ${f.title}`} sub={f.key} shown={shown[i]} lit={focus < 0 || focus === i} focus={focus === i} className="min-h-[11rem]" />
            {track === 3 && i === 0 ? <CheckCircle2 size={22} className="absolute right-3 top-3 text-[#9beaff]/80" /> : null}
          </div>
        ))}
      </div>
      {/* Movement 05 opener: the two separations the architecture makes */}
      <div className={`mt-10 grid gap-3 transition-opacity duration-500 ${split ? "opacity-100" : "opacity-0"}`}>
        {[
          { at: 9.82, a: "Personal identity", b: "Civic expression" },
          { at: 13.08, a: "Private operations", b: "Public verification" },
        ].map((r) => (
          <div key={r.a} className={`flex items-center justify-center gap-5 text-[clamp(0.8rem,1.5vw,1.25rem)] font-semibold uppercase tracking-[0.1em] transition-all duration-700 ${show(split && t >= r.at)}`}>
            <span className="text-[#f4f2ec]">{r.a}</span>
            <span className="h-px w-[min(18vw,14rem)] bg-[linear-gradient(90deg,transparent,#9beaff,transparent)]" />
            <span className="rounded-full border border-[#9beaff]/50 px-2 py-0.5 text-[0.7rem] tracking-[0.2em] text-[#9beaff]">Separated</span>
            <span className="h-px w-[min(18vw,14rem)] bg-[linear-gradient(90deg,transparent,#9beaff,transparent)]" />
            <span className="text-[#9beaff]">{r.b}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ───────────────────────── 02 identity ≠ citizenship ────────────────────── */

function IdentityVsCitizenship({ t }: { t: number }) {
  return (
    <div className="w-full max-w-5xl text-center">
      <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-6">
        <div className={`rounded-2xl border border-[#9beaff]/40 bg-[#12283a]/90 px-6 py-10 transition-all duration-700 ${show(t >= 8.72)}`}>
          <Fingerprint size={44} strokeWidth={1.3} className="mx-auto text-[#9beaff]" />
          <p className="mt-4 font-display text-[clamp(1.3rem,2.6vw,2.2rem)] font-semibold uppercase">Identity</p>
          <p className="mt-2 text-[clamp(0.9rem,1.5vw,1.25rem)] text-[#a9bcc8]">Who are you?</p>
        </div>
        <span className={`font-display text-[clamp(2.4rem,5vw,4.4rem)] text-[#9beaff] transition-opacity duration-700 ${t >= 9.92 ? "opacity-100" : "opacity-0"}`}>≠</span>
        <div className={`rounded-2xl border border-[#9beaff]/40 bg-[#12283a]/90 px-6 py-10 transition-all duration-700 ${show(t >= 10.98)}`}>
          <BadgeCheck size={44} strokeWidth={1.3} className="mx-auto text-[#9beaff]" />
          <p className="mt-4 font-display text-[clamp(1.3rem,2.6vw,2.2rem)] font-semibold uppercase">Citizenship</p>
          <p className="mt-2 text-[clamp(0.9rem,1.5vw,1.25rem)] text-[#a9bcc8]">Are you a U.S. citizen?</p>
        </div>
      </div>
      <p className={`mt-10 border-t border-white/10 pt-8 font-display text-[clamp(1rem,2vw,1.6rem)] font-semibold uppercase tracking-[0.08em] transition-all duration-700 ${show(t >= 12.78)}`}>Two distinct verification requirements.</p>
    </div>
  );
}

const DOCUMENTS: { icon: Icon; name: string; role: string; at: number; tone: string }[] = [
  { icon: Car, name: "Driver's License", role: "Identity · driving privilege", at: 21.12, tone: "from-[#1d3b52] to-[#132a3b]" },
  { icon: IdCard, name: "REAL ID", role: "Identity · federal access", at: 22.6, tone: "from-[#2a3f5a] to-[#16283a]" },
  { icon: CreditCard, name: "Social Security", role: "Number assigned", at: 23.84, tone: "from-[#2b4350] to-[#152833]" },
  { icon: ScanFace, name: "Identity Services", role: "Identity assurance", at: 25.64, tone: "from-[#22384a] to-[#122230]" },
];

function DocumentCard({ d, on }: { d: (typeof DOCUMENTS)[number]; on: boolean }) {
  const I = d.icon;
  return (
    <div className={`transition-all duration-700 ${on ? "translate-y-0 rotate-0 opacity-100" : "translate-y-6 -rotate-2 opacity-0"}`}>
      {/* a drawn specimen, not a real document */}
      <div className={`relative aspect-[1.58] overflow-hidden rounded-xl border border-white/15 bg-gradient-to-br ${d.tone} p-3 shadow-[0_16px_40px_rgba(0,0,0,.45)]`}>
        <div className="flex items-center justify-between">
          <span className="text-[0.55rem] font-semibold uppercase tracking-[0.18em] text-white/70">{d.name}</span>
          <I size={16} className="text-[#9beaff]" />
        </div>
        <div className="mt-3 flex gap-3">
          <div className="aspect-[0.8] w-[30%] rounded-md bg-white/10" />
          <div className="flex-1 space-y-1.5 pt-1">
            <div className="h-1.5 w-4/5 rounded bg-white/25" />
            <div className="h-1.5 w-3/5 rounded bg-white/15" />
            <div className="h-1.5 w-2/3 rounded bg-white/15" />
            <div className="h-1.5 w-1/2 rounded bg-white/10" />
          </div>
        </div>
        <span className="absolute bottom-2 right-3 text-[0.5rem] font-semibold uppercase tracking-[0.3em] text-white/35">Specimen</span>
      </div>
      <p className="mt-3 text-[clamp(0.75rem,1.2vw,1rem)] font-semibold uppercase tracking-[0.08em]">{d.name}</p>
      <p className="mt-1 text-[clamp(0.68rem,1vw,0.88rem)] text-[#a9bcc8]">{d.role}</p>
    </div>
  );
}

function Documents({ t }: { t: number }) {
  return (
    <div className="w-full max-w-6xl text-center">
      <Eyebrow>Identity is not citizenship</Eyebrow>
      <div className="mt-8 grid grid-cols-4 gap-5">
        {DOCUMENTS.map((d) => <DocumentCard key={d.name} d={d} on={t >= d.at} />)}
      </div>
      {/* 12.15 guide: no large red crosses or warning symbols — these serve legitimate purposes. */}
      <p className={`mt-10 inline-flex items-center gap-3 rounded-full border border-[#9beaff]/30 bg-[#12283a]/80 px-6 py-3 text-[clamp(0.85rem,1.5vw,1.2rem)] text-[#dbe6ec] transition-all duration-700 ${show(t >= 28.5)}`}>
        <span className="h-2 w-2 rounded-full bg-[#9beaff]" /> Citizenship not independently established.
      </p>
    </div>
  );
}

function VerificationArchitecture({ t }: { t: number }) {
  return (
    <div className="w-full max-w-4xl text-center">
      <div className="grid grid-cols-2 gap-4">
        <Tile icon={Fingerprint} title="Identity" shown={t >= 34.76} focus={t >= 37.14 && t < 38.06} />
        <Tile icon={BadgeCheck} title="Citizenship" shown={t >= 34.76} focus={t >= 38.06 && t < 39.2} />
      </div>
      <Bracket count={2} on={t >= 35.78} />
      <div className={`rounded-2xl border border-[#9beaff]/70 bg-[#163246] px-6 py-6 shadow-[0_0_50px_rgba(155,234,255,.2)] transition-all duration-700 ${show(t >= 36.34)}`}>
        <p className="font-display text-[clamp(1.2rem,2.4vw,2rem)] font-semibold uppercase tracking-[0.04em]">The Verification Architecture</p>
        <p className="mt-2 text-[clamp(0.85rem,1.4vw,1.15rem)] text-[#9beaff]">Designed to establish both.</p>
      </div>
    </div>
  );
}

/* ───────────────────────────── 03 enrollment ───────────────────────────── */

const STEPS: { icon: Icon; title: string; body: string; at: number }[] = [
  { icon: UserPlus, title: "Create the account", body: "Establish the account and secure access.", at: 0.4 },
  { icon: FileText, title: "Declare citizenship", body: "Record the declaration. Verification remains pending.", at: 3.46 },
  { icon: Files, title: "Submit citizenship evidence", body: "Select and securely submit qualifying documents.", at: 6.16 },
  { icon: ScanLine, title: "Authenticate the evidence", body: "Validate available document security features.", at: 10.06 },
  { icon: Fingerprint, title: "Verify the individual", body: "Match the evidence to the person presenting it.", at: 12.08 },
  { icon: Users, title: "Verify unique identity", body: "Check for duplicate verified registrations.", at: 14.02 },
  { icon: BadgeCheck, title: "Issue the civic credential", body: "Provide a reusable verification acknowledgment.", at: 16.84 },
];

function Enrollment({ t }: { t: number }) {
  const step = STEPS.reduce((s, x, i) => (t >= x.at ? i : s), 0);
  const cur = STEPS[step];
  const CurIcon = cur.icon;
  return (
    <div className="w-full max-w-6xl">
      <Eyebrow className="text-center">Viral Fusion — Conceptual Enrollment</Eyebrow>
      <div className="mt-8 grid grid-cols-[1.1fr_1fr] items-center gap-10">
        <ol className="space-y-2">
          {STEPS.map((s, i) => {
            const I = s.icon;
            const done = i < step;
            return (
              <li key={s.title} className={`flex items-center gap-3 rounded-lg px-4 py-2.5 text-[clamp(0.78rem,1.25vw,1.05rem)] transition-all duration-500 ${i === step ? "bg-[#1b3a4c] text-[#f4f2ec] shadow-[inset_3px_0_0_#9beaff]" : done ? "bg-[#12283a]/70 text-[#dbe6ec]" : "bg-[#0f1d29]/60 text-white/35"}`}>
                {done ? <CheckCircle2 size={18} className="text-[#9beaff]" /> : <I size={18} className={i === step ? "text-[#9beaff]" : ""} />}
                <span>{i + 1}. {s.title}</span>
              </li>
            );
          })}
        </ol>
        {/* the phone */}
        <div className="mx-auto w-[min(19rem,30vw)]">
          <div className="relative aspect-[0.5] rounded-[2.6rem] border border-[#9beaff]/40 bg-[#08121b] p-3 shadow-[0_30px_80px_rgba(0,0,0,.55),0_0_60px_rgba(155,234,255,.12)]">
            <div className="mx-auto h-1.5 w-16 rounded-full bg-white/15" />
            <div className="mt-3 flex h-[calc(100%-1.2rem)] flex-col items-center justify-center rounded-[2rem] bg-gradient-to-b from-[#12283a] to-[#0c1a26] px-5 text-center">
              <p className="text-[0.62rem] font-semibold uppercase tracking-[0.3em] text-[#9beaff]">Viral Fusion</p>
              <div key={step} className="mt-6 flex flex-col items-center motion-safe:animate-[vfStep_.6s_ease-out]">
                <CurIcon size={44} strokeWidth={1.4} className="text-[#9beaff]" />
                <p className="mt-4 font-display text-[clamp(1rem,1.6vw,1.35rem)] font-semibold leading-tight">{cur.title}</p>
                <p className="mt-2 text-[clamp(0.7rem,1vw,0.85rem)] text-[#a9bcc8]">{cur.body}</p>
                {step === 6 ? (
                  <div className="mt-5 rounded-xl border border-[#9beaff]/70 px-4 py-3 shadow-[0_0_28px_rgba(155,234,255,.25)]">
                    <CheckCircle2 size={20} className="mx-auto text-[#9beaff]" />
                    <p className="mt-1 text-[0.7rem] font-semibold uppercase tracking-[0.12em]">Verified U.S. Citizen</p>
                    <p className="text-[0.62rem] text-[#a9bcc8]">Illustrative credential</p>
                  </div>
                ) : null}
              </div>
              <div className="mt-6 h-1 w-full overflow-hidden rounded-full bg-white/10">
                <div className="h-full rounded-full bg-[#9beaff] transition-all duration-700" style={{ width: `${((step + 1) / 7) * 100}%` }} />
              </div>
              <p className="mt-2 text-[0.65rem] text-[#a9bcc8]">Step {step + 1} of 7</p>
            </div>
          </div>
        </div>
      </div>
      <style>{`@keyframes vfStep { from { opacity: 0; transform: translateY(10px) } to { opacity: 1; transform: none } }`}</style>
    </div>
  );
}

function Credential({ t }: { t: number }) {
  // the three components converge into one verified civic identity; "reusable" adds the band
  const converge = t >= 18.32;
  return (
    <div className="w-full max-w-5xl text-center">
      <div className="grid grid-cols-3 gap-4">
        {[
          { icon: Files, title: "Citizenship evidence" },
          { icon: Fingerprint, title: "Identity verification" },
          { icon: UserCheck, title: "Uniqueness check" },
        ].map((x, i) => (
          <div key={x.title} className="transition-transform duration-1000 ease-in-out" style={{ transform: converge ? `translateX(${(1 - i) * 6}%) scale(.96)` : "none" }}>
            <Tile icon={x.icon} title={x.title} shown={t >= 17.2 + i * 0.25} />
          </div>
        ))}
      </div>
      <Bracket count={3} on={converge} />
      <div className={`rounded-2xl border border-[#9beaff]/70 bg-[#163246] px-6 py-7 shadow-[0_0_60px_rgba(155,234,255,.22)] transition-all duration-700 ${show(converge)}`}>
        <CheckCircle2 size={32} className="mx-auto text-[#9beaff]" />
        <p className="mt-3 font-display text-[clamp(1.3rem,2.6vw,2.2rem)] font-semibold uppercase tracking-[0.04em]">Verified Civic Identity</p>
        <p className="mt-2 text-[clamp(0.85rem,1.4vw,1.15rem)] text-[#a9bcc8]">One individual. One verified civic identity.</p>
      </div>
      <div className={`mt-6 border-t border-white/10 pt-6 transition-all duration-700 ${show(t >= 26.24)}`}>
        <p className="font-display text-[clamp(1.2rem,2.4vw,2rem)] font-semibold uppercase tracking-[0.06em] text-[#9beaff] drop-shadow-[0_0_18px_rgba(155,234,255,.35)]">A Reusable Civic Credential</p>
        <p className={`mt-2 text-[clamp(0.8rem,1.3vw,1.05rem)] text-[#a9bcc8] transition-opacity duration-700 ${t >= 29.66 ? "opacity-100" : "opacity-0"}`}>Designed to support multiple civic applications — and ultimately, much more.</p>
      </div>
    </div>
  );
}

/* ─────────────────────────── 04 participation stream ────────────────────── */

function ParticipationStream({ t }: { t: number }) {
  const groups = [
    { icon: CheckCircle2, title: "Verified citizens", sub: "Authenticated citizen sentiment", at: 4.78, main: true },
    { icon: UserCheck, title: "Self-declared non-citizens", sub: "Separately categorized sentiment", at: 7.24, main: false },
    { icon: Users, title: "Unverified participants", sub: "Separately categorized sentiment", at: 7.6, main: false },
  ];
  return (
    <div className="w-full max-w-6xl text-center">
      <div className={`transition-all duration-700 ${show(t >= 0)}`}>
        <Megaphone size={40} strokeWidth={1.3} className="mx-auto text-[#9beaff]" />
        <p className="mt-3 font-display text-[clamp(1.4rem,3vw,2.6rem)] font-semibold uppercase tracking-[0.04em]">Everyone can have a voice.</p>
      </div>
      <svg viewBox="0 0 1000 120" className={`mt-2 h-[clamp(3.5rem,9vh,6.5rem)] w-full transition-opacity duration-500 ${t >= 2.56 ? "opacity-100" : "opacity-0"}`} aria-hidden="true">
        {[167, 500, 833].map((x, i) => (
          <path key={x} d={`M500 0 V40 H${x} V110 M${x - 12} 96 L${x} 110 L${x + 12} 96`} fill="none" stroke={ACCENT} strokeWidth="2.5" strokeDasharray="900" strokeDashoffset={t >= 2.56 ? 0 : 900} style={{ transition: `stroke-dashoffset 1100ms ease-out ${i * 120}ms` }} />
        ))}
        {/* particles flowing down each stream */}
        {t >= 3.6 ? [167, 500, 833].map((x, i) => (
          <circle key={x} r="5" fill={ACCENT} style={{ filter: "drop-shadow(0 0 5px #9beaff)" }}>
            <animateMotion dur={`${1.6 + i * 0.25}s`} repeatCount="indefinite" path={`M500 0 V40 H${x} V105`} />
          </circle>
        )) : null}
      </svg>
      <div className="grid grid-cols-3 gap-4">
        {groups.map((g) => <Tile key={g.title} icon={g.icon} title={g.title} sub={g.sub} shown={t >= g.at} focus={g.main && t >= 4.78 && t < 11.5} lit className="min-h-[9.5rem]" />)}
      </div>
      <div className="mt-8 border-t border-white/10 pt-6">
        <Statement on={t >= 11.56} size="md">Open participation.</Statement>
        <Statement on={t >= 14.3} size="md" accent className="mt-2">Verifiable citizen signal.</Statement>
      </div>
    </div>
  );
}

/* ───────────────────────────── 05 verify the signal ────────────────────── */

function SovereignCorePublicProof({ t }: { t: number }) {
  return (
    <div className="text-center">
      <Eyebrow>Viral Fusion — Proposed Architecture</Eyebrow>
      <Statement on={t >= 16.96} size="xl" className="mt-6">Sovereign Core.</Statement>
      <span className={`mx-auto mt-6 block h-px w-28 bg-[#9beaff]/70 transition-opacity duration-700 ${t >= 18.2 ? "opacity-100" : "opacity-0"}`} />
      <Statement on={t >= 18.6} size="xl" accent className="mt-6">Public Proof.</Statement>
    </div>
  );
}

function TwoTiers({ t }: { t: number }) {
  const core = ["Identity & eligibility", "Protected civic records", "Privacy controls", "Defined governance", "Local operations"];
  const anchor = ["Cryptographic commitments", "Timestamped receipts", "Independent verification", "Public integrity evidence", "External anchoring service"];
  const crossing = t >= 35.84;
  return (
    <div className="w-full max-w-6xl text-center">
      <p className="font-display text-[clamp(1.2rem,2.4vw,2rem)] font-semibold">Sovereign Core. <span className="text-[#9beaff]">Public Proof.</span></p>
      <div className="relative mt-8 grid grid-cols-[1fr_auto_1fr] gap-6 text-left">
        <div className={`rounded-2xl border border-[#9beaff]/40 bg-[#12283a]/90 p-6 transition-all duration-700 ${show(t >= 23.68)}`}>
          <p className="text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-[#9beaff]">Tier 01 — Private</p>
          <div className="mt-4 flex items-center gap-3"><Lock size={26} className="text-[#9beaff]" /><p className="font-display text-[clamp(1.1rem,2vw,1.6rem)] font-semibold uppercase">Sovereign Core</p></div>
          <ul className="mt-5 space-y-2.5 text-[clamp(0.8rem,1.2vw,1rem)] text-[#dbe6ec]">
            {core.map((x, i) => <li key={x} className={`flex items-center gap-2 transition-opacity duration-500 ${t >= 25.34 + i * 0.7 ? "opacity-100" : "opacity-0"}`}><CheckCircle2 size={15} className="text-[#9beaff]" />{x}</li>)}
          </ul>
        </div>
        {/* the trust boundary */}
        <div className={`relative flex w-12 flex-col items-center transition-opacity duration-700 ${t >= 30.44 ? "opacity-100" : "opacity-0"}`}>
          <div className="h-full w-px bg-[repeating-linear-gradient(180deg,#9beaff_0_8px,transparent_8px_16px)] opacity-70" />
          <p className="absolute top-1/2 -translate-y-1/2 rotate-90 whitespace-nowrap bg-[#0b1620] px-2 text-[0.6rem] font-semibold uppercase tracking-[0.3em] text-[#9beaff]">Trust boundary</p>
        </div>
        <div className={`rounded-2xl border border-[#9beaff]/40 bg-[#12283a]/90 p-6 transition-all duration-700 ${show(t >= 30.44)}`}>
          <p className="text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-[#9beaff]">Tier 02 — Public</p>
          <div className="mt-4 flex items-center gap-3"><Globe2 size={26} className="text-[#9beaff]" /><p className="font-display text-[clamp(1.1rem,2vw,1.6rem)] font-semibold uppercase">Public Anchor</p></div>
          <ul className="mt-5 space-y-2.5 text-[clamp(0.8rem,1.2vw,1rem)] text-[#dbe6ec]">
            {anchor.map((x, i) => <li key={x} className={`flex items-center gap-2 transition-opacity duration-500 ${t >= 32.56 + i * 0.6 ? "opacity-100" : "opacity-0"}`}><CheckCircle2 size={15} className="text-[#9beaff]" />{x}</li>)}
          </ul>
        </div>
        {/* a commitment packet crossing the boundary, again and again */}
        {crossing ? (
          <div aria-hidden="true" className="pointer-events-none absolute left-[22%] right-[22%] top-1/2 h-0">
            <span className="absolute -top-2 left-0 flex h-4 w-4 items-center justify-center rounded-sm bg-[#9beaff] shadow-[0_0_16px_#9beaff] motion-safe:animate-[vfCross_3.2s_ease-in-out_infinite]" />
          </div>
        ) : null}
      </div>
      <div className={`mt-6 rounded-2xl border border-[#9beaff]/60 bg-[#163246] px-6 py-4 transition-all duration-700 ${show(crossing)}`}>
        <p className="flex items-center justify-center gap-3 text-[clamp(0.85rem,1.5vw,1.2rem)] font-semibold uppercase tracking-[0.1em] text-[#9beaff]"><Lock size={16} /> → Cryptographic commitment → <Globe2 size={16} /></p>
        <p className="mt-1.5 text-[clamp(0.78rem,1.2vw,1rem)] text-[#dbe6ec]">Only appropriate cryptographic evidence crosses the trust boundary.</p>
      </div>
      <p className={`mt-3 text-[clamp(0.7rem,1vw,0.85rem)] text-[#a9bcc8] transition-opacity duration-700 ${t >= 37.52 ? "opacity-100" : "opacity-0"}`}>Hedera Consensus Service — candidate anchoring technology, not the authority governing the civic system</p>
      <style>{`@keyframes vfCross { 0% { left: 0; opacity: 0 } 15% { opacity: 1 } 85% { opacity: 1 } 100% { left: 100%; opacity: 0 } }`}</style>
    </div>
  );
}

function MerkleTree({ t }: { t: number }) {
  // build, commit, anchor; then Record C is altered and the change propagates to the root
  const records = t >= 48.78;
  const leaves = t >= 51.94;
  const branches = t >= 53.7;
  const root = t >= 55.26;
  const anchored = t >= 60.06;
  const altered = t >= 63.94;
  const leafChanged = t >= 64.82;
  const branchChanged = t >= 65.68;
  const rootChanged = t >= 66.16;
  const detected = t >= 67.72;
  const W = 1000;
  const xs = [125, 375, 625, 875];
  const box = (x: number, y: number, w: number, label: string, sub: string | null, on: boolean, warn = false, key = label) => (
    <g key={key} style={{ opacity: on ? 1 : 0, transition: "opacity 600ms" }}>
      <rect x={x - w / 2} y={y - 26} width={w} height={52} rx="10" fill={warn ? "#3a2a12" : "#12283a"} stroke={warn ? "#f2c14e" : ACCENT} strokeOpacity={warn ? 1 : 0.6} strokeWidth="1.6" style={{ transition: "fill 500ms, stroke 500ms" }} />
      <text x={x} y={sub ? y - 3 : y + 6} textAnchor="middle" fill={warn ? "#f6d78a" : "#f4f2ec"} fontSize="17" fontWeight="600" letterSpacing="1">{label}</text>
      {sub ? <text x={x} y={y + 17} textAnchor="middle" fill={warn ? "#f2c14e" : ACCENT} fontSize="13">{sub}</text> : null}
    </g>
  );
  const line = (x1: number, y1: number, x2: number, y2: number, on: boolean, warn = false, key = `${x1}-${y1}-${x2}`) => (
    <line key={key} x1={x1} y1={y1} x2={x2} y2={y2} stroke={warn ? "#f2c14e" : ACCENT} strokeOpacity={on ? 0.75 : 0} strokeWidth="1.8" style={{ transition: "stroke-opacity 600ms, stroke 500ms" }} />
  );
  return (
    <div className="w-full max-w-5xl text-center">
      <Eyebrow>Merkle Tree — Integrity Demonstration</Eyebrow>
      <svg viewBox={`0 0 ${W} 640`} className="mt-4 h-[min(66vh,38rem)] w-full" role="img" aria-label="Four records hashed into a Merkle root that is anchored publicly; altering one record changes the root">
        {/* anchor */}
        {box(500, 40, 300, "PUBLIC ANCHOR", "Original committed root", anchored)}
        {line(500, 66, 500, 114, anchored && root)}
        {box(500, 140, 260, "MERKLE ROOT", rootChanged ? "Recalculated root ≠ anchor" : "Single commitment", root, rootChanged)}
        {line(500, 166, 250, 254, branches)}
        {line(500, 166, 750, 254, branches, branchChanged)}
        {box(250, 280, 190, "HASH AB", null, branches)}
        {box(750, 280, 190, "HASH CD", branchChanged ? "changed" : null, branches, branchChanged)}
        {xs.map((x, i) => line(i < 2 ? 250 : 750, 306, x, 394, leaves, i === 2 && leafChanged, `l${i}`))}
        {xs.map((x, i) => box(x, 420, 170, `HASH ${"ABCD"[i]}`, i === 2 && leafChanged ? "changed" : null, leaves, i === 2 && leafChanged, `h${i}`))}
        {xs.map((x, i) => line(x, 446, x, 514, records && leaves, i === 2 && altered, `r${i}`))}
        {xs.map((x, i) => box(x, 540, 170, `RECORD ${"ABCD"[i]}`, i === 2 && altered ? "altered" : null, records, i === 2 && altered, `rec${i}`))}
        {/* a hash pulse running up from each record while the tree is built */}
        {leaves && !altered ? xs.map((x, i) => (
          <circle key={`p${i}`} r="4.5" fill={ACCENT} style={{ filter: "drop-shadow(0 0 5px #9beaff)" }}>
            <animateMotion dur="2.4s" begin={`${i * 0.3}s`} repeatCount="indefinite" path={`M${x} 514 V306 L${i < 2 ? 250 : 750} 306 L500 166 V114`} />
          </circle>
        )) : null}
      </svg>
      <div className="relative h-16">
        <p className={`absolute inset-x-0 text-[clamp(0.9rem,1.6vw,1.3rem)] text-[#dbe6ec] transition-all duration-700 ${show(t >= 57.08 && !altered)}`}>A digital fingerprint of a defined set of records.</p>
        <p className={`absolute inset-x-0 flex items-center justify-center gap-2 text-[clamp(0.95rem,1.7vw,1.4rem)] font-semibold uppercase tracking-[0.08em] text-[#f2c14e] transition-all duration-700 ${show(detected && t < 69.72)}`}><ShieldCheck size={20} /> Alteration detected</p>
        <div className={`absolute inset-x-0 flex justify-center gap-3 transition-all duration-700 ${show(t >= 69.72)}`}>
          {[{ w: "Integrity", at: 71.3 }, { w: "Scalability", at: 72.2 }, { w: "Independent auditing", at: 73.18 }].map((x) => (
            <span key={x.w} className={`rounded-full border border-[#9beaff]/50 px-4 py-1.5 text-[clamp(0.75rem,1.2vw,1rem)] font-semibold uppercase tracking-[0.1em] text-[#9beaff] transition-opacity duration-500 ${t >= x.at ? "opacity-100" : "opacity-0"}`}>{x.w}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

function ZeroKnowledge({ t }: { t: number }) {
  const steps: { icon: Icon; title: string; sub?: string; at: number; main?: boolean }[] = [
    { icon: UserCheck, title: "Private civic action", at: 77.4 },
    { icon: ClipboardCheck, title: "Defined verification conditions", sub: "Eligibility · Uniqueness · Validity", at: 85.64 },
    { icon: ShieldCheck, title: "Zero-knowledge proof", sub: "Prove defined conditions without revealing private inputs", at: 82.02, main: true },
    { icon: Network, title: "Private ledger + Merkle commitment", at: 91.34 },
    { icon: Globe2, title: "Public cryptographic anchor", at: 93.38 },
  ];
  return (
    <div className="w-full max-w-3xl text-center">
      <Eyebrow>Proposed privacy architecture</Eyebrow>
      <p className={`mt-3 font-display text-[clamp(1.2rem,2.4vw,2rem)] font-semibold transition-all duration-700 ${show(t >= 74.62)}`}>Integrity alone is not enough.</p>
      <div className="mt-6 space-y-2">
        {steps.map((s, i) => {
          const I = s.icon;
          return (
            <div key={s.title}>
              {i > 0 ? <ArrowDown size={16} className={`mx-auto text-[#9beaff] transition-opacity duration-500 ${t >= s.at ? "opacity-70" : "opacity-0"}`} /> : null}
              <div className={`mt-1 flex flex-col items-center rounded-xl border px-5 py-3 transition-all duration-700 ${show(t >= s.at)} ${s.main ? "border-[#9beaff] bg-[#1b3a4c] py-5 shadow-[0_0_40px_rgba(155,234,255,.22)]" : "border-[#9beaff]/35 bg-[#12283a]/90"}`}>
                <div className="flex items-center gap-2"><I size={s.main ? 24 : 18} className="text-[#9beaff]" /><span className={`font-semibold uppercase tracking-[0.08em] ${s.main ? "text-[clamp(0.95rem,1.7vw,1.35rem)]" : "text-[clamp(0.78rem,1.25vw,1rem)]"}`}>{s.title}</span></div>
                {s.sub ? <p className="mt-1 text-[clamp(0.7rem,1.05vw,0.88rem)] text-[#a9bcc8]">{s.sub}</p> : null}
                {s.main && t >= 87.2 ? <p className="mt-2 flex items-center gap-2 text-[clamp(0.72rem,1.1vw,0.92rem)] font-semibold text-[#9beaff] motion-safe:animate-[vfStep_.6s_ease-out]"><CheckCircle2 size={15} /> Conditions satisfied — private inputs not revealed</p> : null}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function ArchitecturalDirection({ t }: { t: number }) {
  const items: { icon: Icon; title: string; sub: string }[] = [
    { icon: Lock, title: "Sovereign Core", sub: "Control & governance" },
    { icon: Network, title: "Merkle Trees", sub: "Cryptographic integrity" },
    { icon: Globe2, title: "Public Anchoring", sub: "Independent verification" },
    { icon: ShieldCheck, title: "Zero-Knowledge Proofs", sub: "Privacy-preserving verification" },
  ];
  return (
    <div className="w-full max-w-4xl text-center">
      <Eyebrow>The architectural direction</Eyebrow>
      <div className="mt-8 grid grid-cols-2 gap-4">
        {items.map((x, i) => <Tile key={x.title} icon={x.icon} title={x.title} sub={x.sub} shown={t >= 98.4 + i * 0.45} />)}
      </div>
      <div className="mt-8 flex justify-center gap-4">
        {[{ w: "Validate", at: 104.02 }, { w: "Refine", at: 104.8 }, { w: "Scale", at: 105.62 }].map((x) => (
          <span key={x.w} className={`rounded-full border border-[#9beaff]/50 bg-[#12283a] px-5 py-2 text-[clamp(0.8rem,1.3vw,1.05rem)] font-semibold uppercase tracking-[0.14em] text-[#9beaff] transition-all duration-500 ${show(t >= x.at)}`}>{x.w}</span>
        ))}
      </div>
    </div>
  );
}

function PrivateInformation({ t }: { t: number }) {
  const finale = t >= 116.16;
  return (
    <div className="relative w-full max-w-5xl text-center">
      <div className={`transition-opacity duration-700 ${finale ? "opacity-0" : "opacity-100"}`}>
        <p className={`font-display text-[clamp(1.2rem,2.6vw,2.2rem)] text-[#a9bcc8] transition-all duration-700 ${show(t >= 106.42)}`}>Not another platform to trust.</p>
        <p className={`mt-4 font-display text-[clamp(1.4rem,3vw,2.6rem)] font-semibold transition-all duration-700 ${show(t >= 110.86)}`}>An architecture whose integrity <span className="text-[#9beaff]">can be independently verified.</span></p>
      </div>
      <div className={`absolute inset-0 flex flex-col items-center justify-center transition-opacity duration-700 ${finale ? "opacity-100" : "opacity-0"}`}>
        <Eyebrow>Viral Fusion</Eyebrow>
        <ShieldCheck size={40} strokeWidth={1.4} className="mt-4 text-[#9beaff]" />
        <Statement on={finale} size="lg" className="mt-5">Private information.</Statement>
        <span className="mt-6 block h-px w-[min(40rem,70vw)] bg-white/15" />
        <Statement on={t >= 117.64} size="lg" accent className="mt-6">Publicly verifiable evidence.</Statement>
      </div>
    </div>
  );
}

/* ─────────────────────────── 06 election integrity ─────────────────────── */

function ElectionLayers({ t }: { t: number }) {
  // 12.15 note: the stock audit photo "does not work" — these are Viral Fusion's own icon layers
  return (
    <div className="w-full max-w-6xl text-center">
      <Eyebrow>Proposed application — Election integrity</Eyebrow>
      <p className={`mt-3 font-display text-[clamp(1.3rem,2.8vw,2.4rem)] font-semibold transition-all duration-700 ${show(t >= 0)}`}>Applied to elections.</p>
      <div className="mt-10 grid grid-cols-3 gap-5">
        <Tile icon={Vote} title="Paper ballots" sub="Physical record" shown={t >= 4.08} focus={t >= 4.08 && t < 6.86} className="min-h-[12rem]" />
        <Tile icon={Workflow} title="Secure digital rails" sub="Verification & traceability" shown={t >= 6.86} focus={t >= 6.86 && t < 11.42} className="min-h-[12rem]" />
        <Tile icon={Scale} title="Independent audits" sub="Accountability" shown={t >= 11.42} focus={t >= 11.42} className="min-h-[12rem]" />
      </div>
    </div>
  );
}

function Comparison({ t }: { t: number }) {
  return (
    <div className="w-full max-w-5xl text-center">
      <Eyebrow>But Viral Fusion introduces another possibility</Eyebrow>
      <div className="mt-8 grid grid-cols-2 gap-5">
        <div className={`rounded-2xl border border-[#9beaff]/40 bg-[#12283a]/90 p-6 transition-all duration-700 ${show(t >= 14.34)}`}>
          <Landmark size={30} className="mx-auto text-[#9beaff]" />
          <p className="mt-3 font-display text-[clamp(1rem,1.9vw,1.5rem)] font-semibold uppercase">Official election results</p>
          <div className="mx-auto my-4 h-px w-2/3 bg-white/10" />
          <p className="text-[clamp(0.8rem,1.2vw,1rem)] text-[#dbe6ec]">Official ballots</p>
          <p className="mt-1 text-[clamp(0.8rem,1.2vw,1rem)] text-[#dbe6ec]">Official tabulation</p>
        </div>
        <div className={`rounded-2xl border border-[#9beaff]/70 bg-[#163246] p-6 shadow-[0_0_40px_rgba(155,234,255,.18)] transition-all duration-700 ${show(t >= 17.64)}`}>
          <ShieldCheck size={30} className="mx-auto text-[#9beaff]" />
          <p className="mt-3 font-display text-[clamp(1rem,1.9vw,1.5rem)] font-semibold uppercase">Viral Fusion civic record</p>
          <div className="mx-auto my-4 h-px w-2/3 bg-white/10" />
          <p className="text-[clamp(0.8rem,1.2vw,1rem)] text-[#dbe6ec]">Verified participants</p>
          <p className="mt-1 text-[clamp(0.8rem,1.2vw,1rem)] text-[#dbe6ec]">Voluntarily reported choices</p>
        </div>
      </div>
      <Bracket count={2} on={t >= 22.62} />
      <div className={`rounded-2xl border border-[#9beaff]/70 bg-[#163246] px-6 py-5 transition-all duration-700 ${show(t >= 23.2)}`}>
        <p className="flex items-center justify-center gap-3 font-display text-[clamp(1.1rem,2.2vw,1.8rem)] font-semibold uppercase tracking-[0.06em]"><RefreshCw size={22} className="text-[#9beaff]" /> Independent comparison</p>
        <p className={`mt-2 text-[clamp(0.78rem,1.2vw,1rem)] text-[#a9bcc8] transition-opacity duration-700 ${t >= 25.8 ? "opacity-100" : "opacity-0"}`}>Not a replacement for the official count.</p>
      </div>
      <div className="mt-5 flex justify-around text-[clamp(0.75rem,1.2vw,1rem)] font-semibold uppercase tracking-[0.16em] text-[#9beaff]">
        {[{ w: "Transparency", at: 29.74 }, { w: "Comparison", at: 30.84 }, { w: "Scrutiny", at: 31.86 }].map((x) => <span key={x.w} className={`transition-all duration-500 ${show(t >= x.at)}`}>{x.w}</span>)}
      </div>
    </div>
  );
}

function VerifiableTrust({ t }: { t: number }) {
  const blind = t >= 0.86 && t < 2.6;
  const verifiable = t >= 3.76;
  return (
    <div className="relative h-[60vh] w-full text-center">
      <div className={`absolute inset-0 flex flex-col items-center justify-center transition-opacity duration-700 ${blind ? "opacity-100" : "opacity-0"}`}>
        <p className="text-[0.8rem] font-semibold uppercase tracking-[0.34em] text-white/40">The goal is not</p>
        <p className="mt-4 font-display text-[clamp(2.4rem,6vw,5.4rem)] font-semibold uppercase tracking-[0.06em] text-white/25">Blind trust.</p>
      </div>
      <div className={`absolute inset-0 flex flex-col items-center justify-center transition-opacity duration-1000 ${t >= 2.9 ? "opacity-100" : "opacity-0"}`}>
        <p className="text-[0.8rem] font-semibold uppercase tracking-[0.34em] text-[#dbe6ec]">The goal is</p>
        <p className={`mt-4 font-display text-[clamp(2.8rem,8vw,7.4rem)] font-bold uppercase tracking-[0.06em] text-[#9beaff] transition-all duration-1000 ${verifiable ? "scale-100 opacity-100 drop-shadow-[0_0_40px_rgba(155,234,255,.5)]" : "scale-95 opacity-0"}`}>Verifiable trust.</p>
      </div>
    </div>
  );
}

/* ─────────────────────────── 07 adoption and scale ─────────────────────── */

function AdoptionScale({ t }: { t: number }) {
  return (
    <div className="w-full max-w-5xl text-center">
      <p className="font-display text-[clamp(1.4rem,3vw,2.6rem)] font-semibold uppercase tracking-[0.04em]">Designed for adoption and scale</p>
      <div className="mt-10 grid grid-cols-3 gap-5">
        <Tile icon={Puzzle} title="Interoperability" shown={t >= 5.7} focus={t >= 5.7 && t < 7.06} className="min-h-[10rem]" />
        <Tile icon={TrendingUp} title="Scalability" shown={t >= 7.06} focus={t >= 7.06 && t < 7.98} className="min-h-[10rem]" />
        <Tile icon={Layers} title="Integration" shown={t >= 7.98} focus={t >= 7.98} className="min-h-[10rem]" />
      </div>
      <p className={`mt-8 text-[clamp(0.9rem,1.6vw,1.3rem)] text-[#a9bcc8] transition-all duration-700 ${show(t >= 10.02)}`}>Into state systems — that is our goal.</p>
    </div>
  );
}

const MAP_STATES = guestUsStatePaths.filter((s) => s.name !== "Alaska" && s.name !== "Hawaii");
const CA = MAP_STATES.find((s) => s.name === "California")!;
// neutral illustration of a network reaching across the country (not planned deployments)
const NETWORK = ["Nevada", "Arizona", "Texas", "Colorado", "Washington", "Illinois", "Georgia", "Pennsylvania", "New York", "Florida", "Ohio", "Minnesota", "North Carolina", "Missouri", "Utah", "Virginia"]
  .map((n) => MAP_STATES.find((s) => s.name === n)!)
  .filter(Boolean);
const MODULES: { icon: Icon; title: string; at: number }[] = [
  { icon: MapPin, title: "Residency verification", at: 32.72 },
  { icon: Landmark, title: "Jurisdictional eligibility", at: 34.36 },
  { icon: FileCheck2, title: "Government record validation", at: 36.18 },
  { icon: FileText, title: "Statutory requirements", at: 37.88 },
];

function ModularMap({ t }: { t: number }) {
  const caOn = t >= 12.72;
  const az = t >= 17.46;
  const tx = t >= 17.94;
  const nation = t >= 19.24;
  const core = t >= 23.24;
  const lastStates = t >= 42.82; // "adaptable to different jurisdictions": the states come in last
  const mapDim = core && !lastStates;
  return (
    <div className="relative h-full w-full">
      <div className="absolute inset-x-0 top-[5%] text-center">
        <Eyebrow>Viral Fusion</Eyebrow>
        <p className="mt-2 font-display text-[clamp(1.3rem,2.8vw,2.4rem)] font-semibold uppercase tracking-[0.04em]">A scalable, modular architecture</p>
        <p className="mt-1 text-[0.75rem] uppercase tracking-[0.3em] text-[#9beaff]">From California to the nation</p>
      </div>
      <svg viewBox="-20 0 1000 620" className={`absolute inset-x-[6%] top-[16%] h-[66%] w-[88%] transition-all duration-1000 ${mapDim ? "opacity-25 blur-[1px]" : "opacity-100"}`} aria-hidden="true">
        {MAP_STATES.map((s) => {
          const isCA = s === CA;
          const isNet = NETWORK.includes(s);
          const lit = (isCA && caOn) || (s.name === "Arizona" && az) || (s.name === "Texas" && tx) || (lastStates && isNet);
          return <path key={s.fips} d={s.d} fill={isCA && caOn ? "#1f5672" : lit ? "#173e52" : "#0e2232"} stroke={ACCENT} strokeOpacity={lit ? 0.85 : 0.22} strokeWidth={lit ? 1.4 : 0.7} style={{ transition: "fill 800ms, stroke-opacity 800ms" }} />;
        })}
        {nation ? NETWORK.map((s, i) => (
          <line key={s.fips} x1={CA.center[0]} y1={CA.center[1]} x2={s.center[0]} y2={s.center[1]} stroke={ACCENT} strokeOpacity={lastStates ? 0.55 : 0.3} strokeWidth="1.2" strokeDasharray="5 6" className="motion-safe:animate-[vfFlow_3s_linear_infinite]" style={{ animationDelay: `${i * 0.1}s` }} />
        )) : null}
        {(lastStates ? NETWORK : nation ? NETWORK.slice(0, 6) : []).map((s) => <circle key={`n${s.fips}`} cx={s.center[0]} cy={s.center[1]} r="5" fill={ACCENT} style={{ filter: "drop-shadow(0 0 5px #9beaff)" }} />)}
        {caOn ? (
          <g>
            <circle cx={CA.center[0]} cy={CA.center[1]} r="9" fill={ACCENT} />
            <circle cx={CA.center[0]} cy={CA.center[1]} r="9" fill="none" stroke={ACCENT} strokeWidth="2" className="motion-safe:animate-[vfPing_2s_ease-out_infinite]" style={{ transformOrigin: `${CA.center[0]}px ${CA.center[1]}px` }} />
          </g>
        ) : null}
      </svg>
      <div className={`absolute left-[7%] top-[24%] rounded-lg border border-[#9beaff]/60 bg-[#0b1620]/85 px-4 py-2 transition-all duration-700 ${show(caOn && !mapDim)}`}>
        <p className="font-display text-[clamp(0.9rem,1.5vw,1.2rem)] font-semibold uppercase">California</p>
        <p className="text-[0.65rem] uppercase tracking-[0.2em] text-[#9beaff]">Initial focus</p>
      </div>
      {/* the core and its jurisdictional modules, over the map */}
      <div className={`absolute inset-x-[10%] top-[22%] transition-all duration-1000 ${core && !lastStates ? "opacity-100" : lastStates ? "translate-y-[42%] scale-[.7] opacity-100" : "pointer-events-none opacity-0"}`}>
        <div className={`mx-auto max-w-3xl rounded-2xl border border-[#9beaff]/70 bg-[#163246]/95 px-6 py-5 text-center shadow-[0_0_60px_rgba(155,234,255,.25)] transition-all duration-700 ${show(core)}`}>
          <div className="flex items-center justify-center gap-3"><Cpu size={28} className="text-[#9beaff]" /><p className="font-display text-[clamp(1.2rem,2.4vw,2rem)] font-semibold uppercase tracking-[0.06em]">Viral Fusion Core</p></div>
          <p className="mt-1 text-[clamp(0.8rem,1.3vw,1.05rem)] text-[#9beaff]">Common foundational technology</p>
        </div>
        <p className={`mt-3 text-center text-[#9beaff] transition-opacity duration-500 ${t >= 27.88 && !lastStates ? "opacity-100" : "opacity-0"}`}>+</p>
        <div className={`mx-auto mt-2 grid max-w-4xl grid-cols-4 gap-3 transition-opacity duration-500 ${lastStates ? "opacity-0" : "opacity-100"}`}>
          {MODULES.map((m) => <Tile key={m.title} icon={m.icon} title={m.title} shown={t >= m.at} focus={t >= m.at && t < m.at + 1.6} className="min-h-[8rem] bg-[#12283a]/95" />)}
        </div>
      </div>
      <div className="absolute inset-x-0 bottom-[5%] text-center">
        <Statement on={t >= 40.74 && !lastStates} size="md">One foundational architecture.</Statement>
        <Statement on={lastStates} size="md" accent className="-mt-[1.6em]">Adaptable to different jurisdictions.</Statement>
        <p className={`mt-2 text-[clamp(0.8rem,1.3vw,1.05rem)] text-[#a9bcc8] transition-all duration-700 ${show(t >= 45.1)}`}>Without having to rebuild the underlying system.</p>
      </div>
      <style>{`@keyframes vfFlow { to { stroke-dashoffset: -44 } } @keyframes vfPing { from { transform: scale(1); opacity: .9 } to { transform: scale(3.2); opacity: 0 } }`}</style>
    </div>
  );
}

function Modularity({ t }: { t: number }) {
  const adv: { icon: Icon; title: string; at: number }[] = [
    { icon: TrendingUp, title: "Scalability", at: 5.34 },
    { icon: Gauge, title: "Cost efficiency", at: 10.96 },
    { icon: Puzzle, title: "Interoperability", at: 15.92 },
    { icon: RefreshCw, title: "Adaptability", at: 21.6 },
    { icon: Layers, title: "Product expansion", at: 25.94 },
  ];
  const active = adv.reduce((a, x, i) => (t >= x.at ? i : a), -1);
  return (
    <div className="w-full max-w-6xl text-center">
      <Eyebrow>The strategic value of modularity</Eyebrow>
      <div className="mt-10 grid grid-cols-5 gap-3">
        {adv.map((a, i) => <Tile key={a.title} icon={a.icon} title={a.title} shown lit={i <= active} focus={i === active && t < 34.42} className="min-h-[9.5rem]" />)}
      </div>
      <div className="mt-10 border-t border-white/10 pt-8">
        <Statement on={t >= 34.42} size="md">One architecture.</Statement>
        <Statement on={t >= 36.66} size="md" accent className="mt-2">An expanding ecosystem.</Statement>
      </div>
    </div>
  );
}

/* ─────────────────────────── 08 verify once, enable many ───────────────── */

function VerifyOnce({ t }: { t: number }) {
  const apps: { title: string; at: number; angle: number }[] = [
    { title: "Public sentiment", at: 9.38, angle: -90 },
    { title: "Legislative consultation", at: 10.74, angle: -18 },
    { title: "Citizen initiatives", at: 12.54, angle: 54 },
    { title: "Government services", at: 14.02, angle: 126 },
    { title: "Election-related verification", at: 15.5, angle: 198 },
  ];
  const benefits = t >= 22.44;
  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center">
      <Eyebrow>Viral Fusion</Eyebrow>
      <p className="mt-2 font-display text-[clamp(1.3rem,2.6vw,2.2rem)] font-semibold uppercase tracking-[0.04em]">Verify once. Enable many.</p>
      <div className="relative mt-4 aspect-square w-[min(56vh,60vw)]">
        <svg viewBox="0 0 400 400" className="absolute inset-0 h-full w-full" aria-hidden="true">
          <circle cx="200" cy="200" r="150" fill="none" stroke={ACCENT} strokeOpacity=".18" strokeDasharray="4 6" />
          {apps.map((a) => {
            const r = (a.angle * Math.PI) / 180;
            return <line key={a.title} x1={200 + 62 * Math.cos(r)} y1={200 + 62 * Math.sin(r)} x2={200 + 150 * Math.cos(r)} y2={200 + 150 * Math.sin(r)} stroke={ACCENT} strokeWidth="1.6" strokeOpacity={t >= a.at && !benefits ? 0.7 : 0} style={{ transition: "stroke-opacity 600ms" }} />;
          })}
        </svg>
        <div className="absolute left-1/2 top-1/2 flex aspect-square w-[34%] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border-2 border-[#9beaff] bg-[#163246] text-center shadow-[0_0_60px_rgba(155,234,255,.3)] motion-safe:animate-[vfStep_.7s_ease-out]">
          <ShieldCheck size={34} strokeWidth={1.4} className="text-[#9beaff]" />
          <p className="mt-1 text-[clamp(0.7rem,1.2vw,1rem)] font-bold uppercase leading-tight">Verified</p>
          <p className="text-[clamp(0.7rem,1.2vw,1rem)] font-bold uppercase leading-tight text-[#9beaff]">Civic identity</p>
        </div>
        {apps.map((a) => {
          const r = (a.angle * Math.PI) / 180;
          return (
            <div key={a.title} className={`absolute w-[30%] -translate-x-1/2 -translate-y-1/2 rounded-xl border border-[#9beaff]/60 bg-[#12283a] px-3 py-2.5 text-center text-[clamp(0.62rem,1vw,0.85rem)] font-semibold uppercase leading-snug tracking-[0.06em] transition-all duration-500 ${t >= a.at && !benefits ? "scale-100 opacity-100" : "scale-90 opacity-0"}`} style={{ left: `${50 + 37.5 * Math.cos(r)}%`, top: `${50 + 37.5 * Math.sin(r)}%` }}>
              {a.title}
            </div>
          );
        })}
      </div>
      <div className="relative mt-4 h-28 w-full max-w-4xl">
        <div className={`absolute inset-0 text-center transition-opacity duration-500 ${benefits ? "opacity-0" : "opacity-100"}`}>
          <Statement on={t >= 18.26} size="md">One verified civic identity.</Statement>
          <Statement on={t >= 20.52} size="md" accent className="mt-1">Multiple applications.</Statement>
        </div>
        <div className={`absolute inset-0 grid grid-cols-3 gap-4 transition-opacity duration-500 ${benefits ? "opacity-100" : "pointer-events-none opacity-0"}`}>
          <Tile icon={Workflow} title="Reduced complexity" shown={t >= 22.44} className="py-4" />
          <Tile icon={Gauge} title="Greater efficiency" shown={t >= 24.4} className="py-4" />
          <Tile icon={Users} title="Broader participation" shown={t >= 26.72} className="py-4" />
        </div>
      </div>
    </div>
  );
}

function Anticipation({ t }: { t: number }) {
  // 12.15 guide: George on camera with a subtle push-in. No footage yet, so his words hold the screen.
  return (
    <div className="max-w-4xl text-center transition-transform duration-[9000ms] ease-out" style={{ transform: t >= 31 ? "scale(1.06)" : "scale(1)" }}>
      <p className={`font-display text-[clamp(1.6rem,3.4vw,3rem)] font-semibold leading-tight transition-all duration-700 ${show(t >= 30.98)}`}>But designing the technology is only part of the equation.</p>
      <p className={`mt-8 text-[clamp(1.1rem,2vw,1.7rem)] text-[#9beaff] transition-all duration-700 ${show(t >= 34.82)}`}>Later — our strategy for bringing this architecture into state systems.</p>
    </div>
  );
}

/* ─────────────────────────────── 09 closing ────────────────────────────── */

function Closing({ t }: { t: number }) {
  const evolve = t >= 7.5;
  return (
    <div className="relative h-[60vh] w-full text-center">
      <div className={`absolute inset-0 flex flex-col items-center justify-center gap-5 transition-opacity duration-700 ${evolve ? "opacity-0" : "opacity-100"}`}>
        <p className={`font-display text-[clamp(1.6rem,3.6vw,3.2rem)] font-semibold transition-all duration-700 ${show(t >= 0)}`}>Verification is the standard.</p>
        <p className={`font-display text-[clamp(1.6rem,3.6vw,3.2rem)] font-semibold transition-all duration-700 ${show(t >= 3.06)}`}>Participation is the opportunity.</p>
        <p className={`font-display text-[clamp(1.6rem,3.6vw,3.2rem)] font-semibold text-[#9beaff] transition-all duration-700 ${show(t >= 5.02)}`}>Trust is what we must earn.</p>
      </div>
      <div className={`absolute inset-0 flex flex-col items-center justify-center transition-opacity duration-1000 ${evolve ? "opacity-100" : "opacity-0"}`}>
        <Eyebrow>Viralfusion</Eyebrow>
        <Statement on={evolve} size="lg" className="mt-6">Designed to evolve.</Statement>
        <span className={`mt-6 block h-px w-24 bg-[#9beaff]/70 transition-opacity duration-700 ${t >= 9.6 ? "opacity-100" : "opacity-0"}`} />
        <Statement on={t >= 10.18} size="lg" accent className="mt-6">And it will.</Statement>
      </div>
    </div>
  );
}

/* ─────────────────────────────── the slide ─────────────────────────────── */

export function CivicOsSlide17() {
  const position = useVoiceoverPosition();
  const track = position ? TRACKS.indexOf(position.src) : -1;
  const t = position?.time ?? 0;
  const c = { track, t };
  const at = (i: number, from = 0, to = Infinity) => track === i && t >= from && t < to;

  const title = track === -1 || at(0, 0, 2.2);
  const functions = at(0, 2.2) || at(1, 0, 8.72) || track === 3 || at(5, 0, 15.92);

  return (
    <section className="relative h-full w-full overflow-hidden bg-[#0b1620] text-[#f4f2ec]">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_15%,rgba(42,83,108,.38),transparent_62%)]" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-[0.07] [background-image:linear-gradient(rgba(155,234,255,.5)_1px,transparent_1px),linear-gradient(90deg,rgba(155,234,255,.5)_1px,transparent_1px)] [background-size:48px_48px]" />

      <Scene on={title}>
        <Eyebrow>Viralfusion</Eyebrow>
        <h1 className="mt-5 text-center font-display text-[clamp(2rem,5vw,4.4rem)] font-semibold leading-[1.05] tracking-[-0.03em]">Authenticating the Future of Representation</h1>
        <span className="mt-7 block h-px w-24 bg-[#9beaff]/70" />
        <p className="mt-6 text-[clamp(0.9rem,1.8vw,1.5rem)] font-semibold uppercase tracking-[0.14em] text-[#9beaff]">The Civic Operating System</p>
      </Scene>
      <Scene on={functions}><Functions c={c} /></Scene>

      <Scene on={at(1, 8.72, 21.12)}><IdentityVsCitizenship t={t} /></Scene>
      <Scene on={at(1, 21.12, 34.76)}><Documents t={t} /></Scene>
      <Scene on={at(1, 34.76)}><VerificationArchitecture t={t} /></Scene>

      <Scene on={at(2, 0, 17.2)}><Enrollment t={t} /></Scene>
      <Scene on={at(2, 17.2)}><Credential t={t} /></Scene>

      <Scene on={track === 4}><ParticipationStream t={t} /></Scene>

      <Scene on={at(5, 15.92, 19.82)}><SovereignCorePublicProof t={t} /></Scene>
      <Scene on={at(5, 19.82, 48.78)}><TwoTiers t={t} /></Scene>
      <Scene on={at(5, 48.78, 74.62)}><MerkleTree t={t} /></Scene>
      <Scene on={at(5, 74.62, 98.28)}><ZeroKnowledge t={t} /></Scene>
      <Scene on={at(5, 98.28, 106.42)}><ArchitecturalDirection t={t} /></Scene>
      <Scene on={at(5, 106.42)}><PrivateInformation t={t} /></Scene>

      <Scene on={at(6, 0, 14.34)}><ElectionLayers t={t} /></Scene>
      <Scene on={at(6, 14.34)}><Comparison t={t} /></Scene>
      <Scene on={track === 7}><VerifiableTrust t={t} /></Scene>

      <Scene on={at(8, 0, 11.54)}><AdoptionScale t={t} /></Scene>
      <Scene on={at(8, 11.54)} className="px-0"><ModularMap t={t} /></Scene>
      <Scene on={track === 9}><Modularity t={t} /></Scene>

      <Scene on={at(10, 0, 30.98)}><VerifyOnce t={t} /></Scene>
      <Scene on={at(10, 30.98)}><Anticipation t={t} /></Scene>
      <Scene on={track === 11}><Closing t={t} /></Scene>
      <style>{`@keyframes vfStep { from { opacity: 0; transform: translateY(10px) } to { opacity: 1; transform: none } }`}</style>
    </section>
  );
}

