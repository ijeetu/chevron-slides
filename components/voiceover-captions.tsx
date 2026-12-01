"use client";

import { useVoiceoverPosition, type Position } from "@/components/voiceover-cues";
import { recordedVoiceoverCaptions } from "@/lib/recorded-voiceover-captions";

type Caption = { text: string; active: number };

export function getRecordedCaption(position: Position | null): Caption | null {
  if (!position || position.time <= 0 || !Number.isFinite(position.time)) return null;
  const { src, time } = position;
  const caption = recordedVoiceoverCaptions[src]?.find(([, starts, end]) => time >= starts[0] && time < end);
  if (!caption) return null;

  const [text, starts] = caption;
  const next = starts.findIndex((start) => time < start);
  return { text, active: next === -1 ? starts.length - 1 : next - 1 };
}

export function RecordedVoiceoverCaptions({ src }: { src: string }) {
  const position = useVoiceoverPosition();
  const caption = position?.src === src ? getRecordedCaption(position) : null;
  return caption && <VoiceoverCaption caption={caption} />;
}

export function CaptionWords({ text, active }: Caption) {
  return text.split(" ").map((word, i) => (
    <span key={i}>
      {i > 0 ? " " : null}
      {i === active ? <mark className="bg-transparent text-[#9beaff]">{word}</mark> : word}
    </span>
  ));
}

export function VoiceoverCaption({ caption, centered = false }: { caption: Caption; centered?: boolean }) {
  return (
    <div className={`pointer-events-none fixed z-[25] grid place-items-center px-5 sm:px-10 ${centered ? "inset-0" : "inset-x-0 bottom-20 sm:bottom-24"}`}>
      <p
        data-voiceover-caption
        className={`max-w-[min(44rem,100%)] rounded-xl bg-[#07101a]/90 px-4 py-2 text-center font-display font-semibold leading-tight text-[#f4f2ec] shadow-[0_4px_24px_rgba(7,16,26,.4)] ${centered ? "text-[clamp(1.3rem,4vw,2.5rem)] sm:px-6 sm:py-3" : "text-[clamp(1rem,2.4vw,1.65rem)]"}`}
      >
        <CaptionWords {...caption} />
      </p>
    </div>
  );
}
