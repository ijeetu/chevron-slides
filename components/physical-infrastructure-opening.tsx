"use client";

/**
 * Slide 18 — Physical Infrastructure opening (Slide_18.docx, 12.20.26).
 *
 * A short cinematic film before the integration video, all on one track (c22h) so the music bed
 * never breaks:
 *   0.0  PHYSICAL INFRASTRUCTURE / HARD-WIRED CONNECTIVITY (held ~3s), fade to black
 *   3.6  THE STARTING POINT. — large, no narration, under a soft cinematic hit
 *   7.0  "Here's a glimpse of the future." — dusk aerial of high-traffic America
 *  12.3  "…starting with gas stations." — the first definitive gas station reveal
 *  15.1  "These are everyday touchpoints…" — George's footage: pay, pump, receipt
 *  25.9  "And that's exactly where we begin." — back to the station, slow push
 * When the track ends, the gas station integration video opens (library-page GasStationVideoAutoOpen).
 *
 * The aerial and the wide station are illustrative stills; the close-ups are George's own footage.
 */
import Image from "next/image";
import { useEffect, useRef } from "react";
import { useVoiceoverPosition } from "@/components/voiceover-cues";

const TRACK = "/voices/colin-2611/c22h.mp3";
// Once Colin's later tracks start (after the integration video), the opening steps aside.
const LATER_TRACKS = ["c22a2", "s22a", "c22b", "s22b", "s22c"].map((k) =>
  k.startsWith("c") ? `/voices/colin-2611/${k}.mp3` : `/voices/george-2611/${k}.mp3`,
);

const CLIPS = [
  { src: "/gas-station/card-tap.mp4", from: 15.0, to: 18.1, label: "Paying at the pump" },
  { src: "/gas-station/pumping.mp4", from: 17.9, to: 20.5, label: "Filling up" },
  { src: "/gas-station/receipt.mp4", from: 20.3, to: 26.1, label: "The receipt" },
] as const;

const clamp01 = (x: number) => Math.min(1, Math.max(0, x));

function deckAudio() {
  return document.querySelector<HTMLAudioElement>("audio[data-slide-voiceover]");
}

/** A muted clip that follows the voiceover clock while its window is on screen. */
function SyncedClip({ src, from, to, t, label }: { src: string; from: number; to: number; t: number; label: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const on = t >= from && t < to;
  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (!on) {
      if (!video.paused) video.pause();
      if (t < from && video.currentTime !== 0) video.currentTime = 0;
      return;
    }
    const target = Math.max(0, t - from);
    if (Math.abs(video.currentTime - target) > 0.3) video.currentTime = Math.min(target, Math.max(0, (video.duration || target) - 0.05));
    const audio = deckAudio();
    const playing = !!audio && !audio.paused && !audio.ended;
    if (playing && video.paused) void video.play().catch(() => {});
    if (!playing && !video.paused) video.pause();
  }, [on, t, from]);
  return (
    <div className={`absolute inset-0 transition-opacity duration-700 ${on ? "opacity-100" : "opacity-0"}`}>
      <video
        ref={ref}
        src={src}
        muted
        playsInline
        preload="auto"
        aria-label={label}
        className="h-full w-full object-cover"
        style={{ transform: `scale(${1.02 + 0.05 * clamp01((t - from) / (to - from))})` }}
      />
    </div>
  );
}

function Still({ src, alt, on, scale }: { src: string; alt: string; on: boolean; scale: number }) {
  return (
    <div className={`absolute inset-0 overflow-hidden transition-opacity duration-[900ms] ${on ? "opacity-100" : "opacity-0"}`}>
      <div className="absolute inset-0" style={{ transform: `scale(${scale})`, transition: "transform 300ms linear" }}>
        <Image src={src} alt={alt} fill sizes="100vw" className="object-cover" priority />
      </div>
    </div>
  );
}

export function PhysicalInfrastructureOpening() {
  const position = useVoiceoverPosition();
  const later = !!position && LATER_TRACKS.includes(position.src);
  if (later) return null;
  const raw = position?.src === TRACK ? position.time : 0;
  const t = Number.isFinite(raw) ? raw : 99;

  const title = t < 3.0;
  const startingPoint = t >= 3.6 && t < 6.5;
  const footage = t >= 7.0;
  const aerial = t >= 7.0 && t < 12.6;
  const station = (t >= 12.3 && t < 15.4) || t >= 25.9;
  const stationScale = t >= 25.9 ? 1.02 + 0.07 * clamp01((t - 25.9) / 3.5) : 1.0 + 0.06 * clamp01((t - 12.3) / 3.1);

  return (
    <section aria-label="Physical Infrastructure — the starting point" className="pointer-events-none fixed inset-0 z-20 overflow-hidden bg-black text-[#f4f2ec]">
      {/* 01 — the slide title */}
      <div className={`absolute inset-0 flex flex-col items-center justify-center bg-[#0b1118] transition-opacity duration-700 ${title ? "opacity-100" : "opacity-0"}`}>
        <div className="flex flex-col items-center motion-safe:animate-[vfOpen_1.1s_ease-out]">
          <p className="text-[0.75rem] font-medium uppercase tracking-[0.28em] text-[#8fa3b3] sm:text-sm">Viral Fusion</p>
          <h1 className="mt-5 font-display text-[clamp(1.8rem,3.6vw,3.2rem)] font-semibold uppercase tracking-[0.02em]">Physical Infrastructure</h1>
          <span className="mt-6 block h-px w-28 bg-[#9beaff]/60" />
          <p className="mt-6 text-[clamp(0.95rem,1.6vw,1.35rem)] font-medium uppercase tracking-[0.14em] text-[#b9c8d4]">Hard-Wired Connectivity</p>
        </div>
      </div>

      {/* 02 — anticipation: larger than the title, nothing else */}
      <div className={`absolute inset-0 flex items-center justify-center transition-opacity duration-700 ${startingPoint ? "opacity-100" : "opacity-0"}`}>
        <p
          className="font-display text-[clamp(3rem,8.5vw,8rem)] font-bold uppercase tracking-[-0.01em] transition-transform duration-[3000ms] ease-out"
          style={{ transform: startingPoint ? "scale(1.04)" : "scale(1)" }}
        >
          The starting point.
        </p>
      </div>

      {/* 03/04 — the real-world environment and the human connection */}
      <div className={`absolute inset-0 transition-opacity duration-700 ${footage ? "opacity-100" : "opacity-0"}`}>
        <Still src="/gas-station/aerial.jpg" alt="Dusk aerial of a busy American boulevard with a gas station in view" on={aerial} scale={1.04 + 0.07 * clamp01((t - 7) / 5.6)} />
        <Still src="/gas-station/station.jpg" alt="A neighborhood gas station at dusk across a busy intersection" on={station} scale={stationScale} />
        {CLIPS.map((c) => <SyncedClip key={c.src} {...c} t={t} />)}
        {/* cinematic grade and letterbox */}
        <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_55%,rgba(0,0,0,.55))]" />
        <div aria-hidden="true" className="absolute inset-x-0 top-0 h-[7vh] bg-black" />
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[7vh] bg-black" />
      </div>
      <style>{`@keyframes vfOpen { from { opacity: 0; transform: translateY(8px) } to { opacity: 1; transform: none } }`}</style>
    </section>
  );
}
