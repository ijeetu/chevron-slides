"use client";

import Image from "next/image";
import Link from "next/link";
import { type CSSProperties, type ReactNode, type RefObject, useEffect, useRef, useState } from "react";
import type { LucideIcon } from "lucide-react";
import {
  ArrowRight,
  BarChart3,
  Cable,
  ChevronLeft,
  ChevronRight,
  Cpu,
  Leaf,
  Orbit,
  Pause,
  Play,
  Presentation,
  RadioTower,
  TrendingUp,
  Volume2,
  X,
} from "lucide-react";
import { Cell, Pie, PieChart, ResponsiveContainer } from "recharts";
import {
  BENEATH_NOISE_POWER_VIDEO_URL,
  GlobalIncentivesSlide,
  FinalBeneathNoiseSlide,
} from "@/components/beneath-noise-slides";
import { WhatIfSlide } from "@/components/what-if-slide";
import { PodcastStrategySlide } from "@/components/podcast-strategy-slide";
import { GuestSeriesSlide } from "@/components/guest-series-slide";
import { AccelerationChapterSlide } from "@/components/acceleration-chapter-slide";
import { FollowonChapterSlide } from "@/components/followon-chapter-slide";
import { SlideVoiceover } from "@/components/slide-voiceover";
import { NetworkPowerSlide, RevisedFivePillarsSlide } from "@/components/opening-landscape-slides";
import { ExecutingVisionSlide1212, GlobalIncentivesSlide1212, WeBuildItSlide } from "@/components/slides-10-12-1212";
import { RevisedCivicConnectivitySlide, RevisedStrategicAllianceSlide, RevisedBlueprintSlide } from "@/components/opening-architecture-slides";
import { LONG_GAME_VIDEO_URL, RevisedLongGameSlide, RevisedTechnologicalPowerSlide } from "@/components/opening-context-slides";
import { CivicOsDiagramSlide } from "@/components/civic-os-diagram-slide";
import { useVoiceoverEnded, useVoiceoverPosition } from "@/components/voiceover-cues";
import { ColinIntroSlide, LongGameCues, OperatingSystemIntroSlide, PhysicalInfrastructureCues, ProblemsWordCues, StrategicAllianceCues, TechnologicalPowerCues } from "@/components/script-2611-slides";
import { namedHashMatchesSlide, pageFromHash, slideIndex, standaloneSlideDestination, viralFusionDeck } from "@/lib/viral-fusion-deck";

type Deck = {
  title: string;
  description: string;
  href: string;
  icon: LucideIcon;
  tone: string;
  iconTone: string;
  placementClass?: string;
  videoEmbedUrl?: string;
};

type ManifestoStatement = {
  text: string;
};

type FoundingFather = {
  name: string;
  imageSrc: string;
  accentClass: string;
};

type TechnocratFigure = {
  name: string;
  role: string;
  imageSrc: string;
  focusImageSrc?: string;
};

type PromiseItem = {
  title: string;
};

const architecturePillars = [
  { label: "Technology", Icon: Cpu, color: "#9beaff" },
  { label: "Connectivity", Icon: Cable, color: "#6f98e8" },
  { label: "Sustainability", Icon: Leaf, color: "#55c98c" },
  { label: "Media Rails", Icon: RadioTower, color: "#e7b45d" },
  { label: "Powerful Ecosystem", Icon: Orbit, color: "#e05c4e" },
] as const;

const deckPages: Deck[][] = [
  [
    {
      title: "Problems",
      description: "Insulation and Noise",
      href: "/tam",
      icon: BarChart3,
      placementClass: "xl:col-start-2 xl:col-span-2",
      tone:
        "bg-[linear-gradient(145deg,rgba(255,255,255,0.94),rgba(241,236,225,0.88))] hover:border-[#c9bb9a]/85 hover:shadow-[0_24px_55px_rgba(108,89,52,0.14)]",
      iconTone:
        "bg-[linear-gradient(145deg,rgba(245,239,227,0.98),rgba(230,216,187,0.94))] text-[#6c5835] border-[#cbbd9f]/50",
    },
    {
      title: "Beneath the Noise",
      description: "Incentives Behind Instability",
      href: "https://vimeo.com/share/d1eaa291-6c14-4d9c-85fd-307e321a81f4?share=copy&fl=sv&fe=ci",
      videoEmbedUrl: "https://player.vimeo.com/video/1208320570?h=27898b1a19&badge=0&autopause=0&player_id=0&app_id=58479&autoplay=1",
      icon: TrendingUp,
      placementClass: "xl:col-start-4 xl:col-span-2",
      tone:
        "bg-[linear-gradient(145deg,rgba(255,255,255,0.96),rgba(229,235,241,0.92))] hover:border-[#91a5b8]/85 hover:shadow-[0_24px_60px_rgba(55,79,105,0.16)]",
      iconTone:
        "bg-[linear-gradient(145deg,rgba(235,241,247,0.98),rgba(185,201,216,0.94))] text-[#3e5b74] border-[#9aafc1]/50",
    },
  ],
  [
    {
      title: "Core Presentation",
      description: "Vision Video and Strategic Initiatives",
      href: "/presentation",
      icon: Presentation,
      placementClass: "xl:col-start-2 xl:col-span-2",
      tone:
        "bg-[linear-gradient(145deg,rgba(255,255,255,0.96),rgba(228,235,244,0.9))] hover:border-[#94aac2]/85 hover:shadow-[0_24px_60px_rgba(59,88,129,0.16)]",
      iconTone:
        "bg-[linear-gradient(145deg,rgba(233,240,247,0.98),rgba(189,205,223,0.94))] text-[#37567b] border-[#98aec4]/50",
    },
  ],
];

const manifestoStatements: ManifestoStatement[] = [
  {
    text: "While others talk about America First, we designed the engine, mapped the strategy, and created a blueprint for global change.",
  },
];

function ManifestoStatementText() {
  return (
    <>
      While others talk about America First, we designed the engine, mapped the
      strategy, and created a blueprint for global change.
    </>
  );
}

const foundingFathers: FoundingFather[] = [
  {
    name: "George Washington",
    imageSrc: "/founding-fathers/george-washington.jpg",
    accentClass: "from-[#123a82]/92 via-[#244f9b]/78 to-[#c9d8ff]/18",
  },
  {
    name: "Thomas Jefferson",
    imageSrc: "/founding-fathers/thomas-jefferson.jpg",
    accentClass: "from-[#7e1425]/92 via-[#b92c42]/76 to-[#ffd0d6]/18",
  },
];

const openingQuestions = [
  "It’s challenging to feel hopeful about the future.",
  "A Republic Without Absolute Accountability Is Already in Decay.",
] as const;

const slideTitleTypography =
  "font-display text-6xl font-semibold leading-[0.92] sm:text-7xl lg:text-[5.6rem]";

const promiseItems: PromiseItem[] = [
  {
    title: "Defend Sovereignty",
  },
  {
    title: "Enforce Accountability",
  },
  {
    title: "Secure the Future",
  },
];

const promiseNotes = [
  "You’ve unmasked the systemic failures on this show, and your audience is ready for solutions. This is not a standard investment pitch. And money cannot buy what this platform can deliver.",
  "On the 250th anniversary of America, we are launching the infrastructure to upgrade democracy itself. Where traditional representation has failed, our network is built to scale.",
  "We will defend sovereignty through verifiable, citizen-backed legislation. We will enforce radical accountability to erase corruption. And we will secure a stable future for the next generation.",
  "We aren't here to dissect the past. We are here to execute the blueprint that changes the world.",
] as const;

const problemsNotes = [
  "Problems are rarely accidental.",
  "The friction points most people experience daily are intentionally designed—engineered to keep the majority distracted, vulnerable, and weak. While everyday populations remain occupied by these baseline distractions, a higher tier of disruption and corruption is manufactured globally: funding wars, toppling governments, and rewriting maps.",
  "Let's take a look at both layers of this architecture.",
] as const;

const livingWithPurposeNotes = [
  "Roosevelt believed in work worth doing. For us, there is no greater work than standing up to the tyranny running this country. Stop waiting for change. It is time to deploy the talents God gave us and build the future ourselves. Today, you will see what is possible. Through your platform. Through the power of a podcast. Through our technology, our strategy, and our intellectual property. By connecting the dots and building synergies, we will drive real action—and deliver a level of change the world has never seen.",
] as const;

const architecturePillarsNotes = [
  "To spark a historic American revival, we must stop playing by their rules and rewrite the game entirely. We cannot look to the architects of a broken system to fix it. We must step outside their walls and take command. And we know exactly how to draw the line.",
  "Look at the board. Technology. Connectivity. Sustainability. Media Rails. And a Powerful Ecosystem. To the passive observer, these are mere words. To us, they are weaponized into action. Because action is the ultimate currency of freedom.",
  "The era of idle talk is finished. The blueprint is live. We are deploying technology, integrating infrastructure, and laying down entirely new rails to claim our voice. This is how we forge the most formidable movement in American history. A global network fueled by pure execution. Built so that the actions of everyday patriots permanently lock in their sovereignty, their freedoms, and their future.",
  "We are bringing absolute accountability back to the American people—and in doing so, we will rescue our culture and forever transform this nation.",
] as const;

const technocratFigures: TechnocratFigure[] = [
  {
    name: "Peter Thiel",
    role: "The Philosopher-King & Financier",
    imageSrc: "/technocrats/peter-thiel.jpg",
  },
  {
    name: "Marc Andreessen",
    role: "The Ideologue & Manifestor",
    imageSrc: "/technocrats/marc-andreessen.jpg",
  },
  {
    name: "JD Vance",
    role: "The Political Vessel",
    imageSrc: "/technocrats/jd-vance.jpg",
  },
  {
    name: "Elon Musk",
    role: "The Operational Catalyst",
    imageSrc: "/technocrats/elon-musk.webp",
  },
  {
    name: "David Sacks",
    role: "The Convener & Bundler",
    imageSrc: "/technocrats/david-sacks.jpg",
  },
];

const post2010TechnocratFigures: TechnocratFigure[] = technocratFigures.map((figure) =>
  figure.name === "Elon Musk"
    ? { ...figure, imageSrc: "/technocrats/elon-musk.jpg" }
    : figure,
);

const elonFocusTechnocratFigures: TechnocratFigure[] = technocratFigures.map((figure) =>
  figure.name === "Elon Musk"
    ? { ...figure, focusImageSrc: "/technocrats/elonmusk.png" }
    : figure,
);

const agendaItems = [
  {
    title: "The Landscape",
    description: "What is broken, what is changing, and why the current system is no longer enough.",
  },
  {
    title: "The Architecture",
    description: "The technology, infrastructure, legislation, media, trust, and distribution required to build something different.",
  },
  {
    title: "The Alliance",
    description: "The people and companies capable of moving each piece.",
  },
  {
    title: "The Musk Conversation",
    description: "Where everything that survives scrutiny comes together—and the next phase begins.",
  },
] as const;

const technologyLeadershipFramework = [
  {
    label: "THE DRIVER",
    text: "Technology determines future economic and geopolitical power.",
  },
  {
    label: "THE FOCUS",
    text: "AI, robotics, advanced manufacturing, and digital infrastructure.",
  },
  {
    label: "THE METHOD",
    text: "Accelerate innovation by reducing regulatory barriers.",
  },
  {
    label: "THE ALLIANCE",
    text: "Government enables innovation and partners with the private sector.",
  },
  {
    label: "THE END GOAL",
    text: "Maintain U.S. technological leadership and long-term national competitiveness.",
  },
] as const;

const preCtaSlides = [
  "Sustainability Model",
  "Legislative Examples",
  "Probability Musk Will for a Strategic Alliance",
] as const;

const mainDeckSlides = [
  "/mainslides/VF1.jpg",
  "/mainslides/VF2.jpg",
  "/mainslides/VF3.jpg",
  "/mainslides/VF4.jpg",
  "/mainslides/VF5.jpg",
  "/mainslides/VF6.jpg",
  "/mainslides/VF7.jpg",
  "/mainslides/VF8.jpg",
] as const;

const vf8VideoEmbedUrl =
  "https://player.vimeo.com/video/1208168027?h=e82221e82e&badge=0&autopause=0&player_id=0&app_id=58479&autoplay=1";

function formatAudioTime(seconds: number) {
  if (!Number.isFinite(seconds) || seconds <= 0) {
    return "0:00";
  }

  const totalSeconds = Math.floor(seconds);
  const minutes = Math.floor(totalSeconds / 60);
  const remainingSeconds = totalSeconds % 60;

  return `${minutes}:${String(remainingSeconds).padStart(2, "0")}`;
}

function DeckCard({
  deck,
  onOpenVideo,
}: {
  deck: Deck;
  onOpenVideo: (videoEmbedUrl: string) => void;
}) {
  const Icon = deck.icon;
  const cardClassName = `group relative flex min-h-[17.25rem] flex-col overflow-hidden rounded-[1.9rem] border border-white/75 p-6 text-left transition-all duration-300 ease-out hover:-translate-y-1 xl:col-span-2 ${deck.placementClass ?? ""} ${deck.tone}`;
  const content = (
    <>
      <div className="pointer-events-none absolute inset-x-6 top-0 h-20 bg-gradient-to-r from-white/60 via-white/20 to-transparent blur-2xl" />

      <div className="relative flex h-full flex-col">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className="font-display text-[1.75rem] leading-[0.95] text-ink">
              {deck.title}
            </h2>
          </div>

          <div
            className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border shadow-[0_10px_24px_rgba(17,22,28,0.07)] ${deck.iconTone}`}
          >
            <Icon className="h-6 w-6" strokeWidth={1.9} />
          </div>
        </div>

        <p className="mt-5 max-w-sm text-[0.92rem] leading-6 text-graphite">
          {deck.description}
        </p>

        <div className="mt-auto w-full pt-6">
          <div className="flex items-center justify-between rounded-[1.25rem] border border-white/70 bg-white/55 px-4 py-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.7)] backdrop-blur-sm transition-all duration-300 group-hover:bg-white/72">
            <span className="text-[0.78rem] font-semibold uppercase tracking-[0.18em] text-graphite">
              Watch Video
            </span>
            <div className="flex h-9 w-9 items-center justify-center rounded-full border border-ink/10 bg-white/80 text-ink transition-transform duration-300 group-hover:translate-x-0.5">
              <ArrowRight className="h-4 w-4" strokeWidth={2.1} />
            </div>
          </div>
        </div>
      </div>
    </>
  );

  if (deck.videoEmbedUrl) {
    return (
      <button
        type="button"
        className={cardClassName}
        onClick={() => onOpenVideo(deck.videoEmbedUrl!)}
      >
        {content}
      </button>
    );
  }

  return (
    <Link href={deck.href} className={cardClassName}>
      {content}
    </Link>
  );
}

function FoundersCtaCard({ statement }: { statement: ManifestoStatement }) {
  return (
    <article className="relative overflow-hidden rounded-[2.4rem] border border-[#ebd7a8]/70 bg-[linear-gradient(145deg,#efe2b9,#b68d3d)] p-[1px] shadow-[0_28px_80px_rgba(19,38,74,0.28)]">
      <div className="relative overflow-hidden rounded-[calc(2.4rem-1px)] bg-[#f7f2e9] px-5 py-5 sm:px-7 sm:py-6 lg:px-8">
        <Image
          src="/american-flag-ai-generated_268835-11226.avif"
          alt="American flag background"
          fill
          priority
          sizes="100vw"
          className="pointer-events-none absolute inset-0 object-cover"
        />
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgba(7,20,44,0.42),rgba(7,20,44,0.12)_24%,rgba(246,241,232,0.66)_38%,rgba(248,244,236,0.84)_50%,rgba(246,241,232,0.66)_62%,rgba(9,24,48,0.12)_76%,rgba(9,24,48,0.4))]" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_18%_14%,rgba(255,255,255,0.28),transparent_16%),radial-gradient(circle_at_84%_18%,rgba(255,255,255,0.16),transparent_16%),linear-gradient(180deg,rgba(255,255,255,0.18),rgba(255,255,255,0.03)_28%,rgba(8,15,29,0.18)_100%)]" />
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(115deg,rgba(255,255,255,0.22)_0%,rgba(255,255,255,0)_30%,rgba(255,255,255,0.12)_46%,rgba(255,255,255,0)_60%,rgba(9,17,32,0.18)_100%)] mix-blend-soft-light" />
        <div className="pointer-events-none absolute inset-y-0 left-0 w-full bg-[radial-gradient(120%_75%_at_50%_-10%,rgba(255,255,255,0.18),transparent_50%),radial-gradient(120%_95%_at_50%_110%,rgba(7,14,27,0.16),transparent_52%)]" />
        <div className="pointer-events-none absolute inset-y-0 left-[29%] hidden w-px bg-white/18 xl:block" />
        <div className="pointer-events-none absolute inset-y-0 right-[29%] hidden w-px bg-[#173f8e]/10 xl:block" />

        <div className="relative grid gap-5 xl:grid-cols-[minmax(0,17rem)_1fr_minmax(0,17rem)] xl:items-center">
          {foundingFathers.map((father, index) => (
            <aside
              key={father.name}
              className={`group relative overflow-hidden rounded-[1.8rem] border border-white/18 bg-[rgba(7,19,42,0.16)] shadow-[0_20px_44px_rgba(7,19,42,0.2)] ${
                index === 0 ? "xl:order-1" : "xl:order-3"
              }`}
            >
              <div className="relative h-[16rem] sm:h-[18rem] xl:h-[20rem]">
                <Image
                  src={father.imageSrc}
                  alt={father.name}
                  fill
                  sizes="(min-width: 1280px) 17rem, (min-width: 640px) 50vw, 100vw"
                  className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]"
                />
                <div
                  className={`absolute inset-0 bg-[linear-gradient(180deg,rgba(8,17,34,0.06),rgba(8,17,34,0.38)_46%,rgba(5,10,20,0.88)_100%)]`}
                />
                <div className={`absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t ${father.accentClass}`} />
                <div className="absolute bottom-0 left-0 right-0 px-4 pb-5 pt-10 text-center text-white">
                  <p className="font-display text-[1.55rem] leading-none drop-shadow-[0_8px_18px_rgba(0,0,0,0.4)]">
                    {father.name}
                  </p>
                </div>
              </div>
            </aside>
          ))}

          <div className="relative overflow-hidden rounded-[2rem] border border-[#d7bc7d]/55 bg-[linear-gradient(165deg,rgba(255,255,255,0.96),rgba(247,241,227,0.93)_56%,rgba(234,241,255,0.94)_100%)] px-6 py-7 text-center shadow-[inset_0_1px_0_rgba(255,255,255,0.85),0_24px_60px_rgba(17,22,28,0.12)] sm:px-8 md:px-10 md:py-8 xl:order-2">
            <div className="pointer-events-none absolute inset-x-8 top-0 h-20 bg-gradient-to-r from-transparent via-white/85 to-transparent blur-2xl" />
            <div className="pointer-events-none absolute left-1/2 top-7 h-16 w-16 -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.95),rgba(255,255,255,0))] blur-xl" />

            <div className="relative mx-auto flex max-w-3xl flex-col items-center">
              <p className="max-w-3xl font-display text-[1.9rem] leading-[1.12] text-ink sm:text-[2.25rem] md:text-[2.7rem]">
                <ManifestoStatementText />
              </p>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

function QuestionSlide({
  question,
  videoEmbedSrc,
  videoTitle,
}: {
  question: ReactNode;
  videoEmbedSrc?: string;
  videoTitle?: string;
}) {
  if (videoEmbedSrc) {
    return (
      <section className="relative flex h-full items-center justify-center px-[5%]">
        <div className="mx-auto flex h-full w-full max-w-6xl items-center justify-center">
          <article className="relative flex h-full max-h-full w-full flex-col items-center justify-center px-5 py-6 sm:px-8">
            <div className="mx-auto flex w-full max-w-5xl flex-col items-center text-center">
              <p className="font-display text-[2.2rem] font-semibold leading-[1.1] text-[#f4f2ec] sm:text-[3.1rem] lg:text-[3.7rem]">
                {question}
              </p>
              <div className="mt-4 h-px w-44 bg-[linear-gradient(90deg,transparent,rgba(1,199,243,0.86),transparent)]" />

              <div className="mt-7 w-full max-w-[58rem] overflow-hidden rounded-[1.45rem] border border-[#01c7f3]/38 bg-black p-1 shadow-[0_24px_70px_rgba(0,0,0,0.42)]">
                <div className="aspect-video">
                  <iframe
                    src={videoEmbedSrc}
                    title={videoTitle ?? "Video"}
                    className="h-full w-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                  />
                </div>
              </div>
            </div>
          </article>
        </div>
      </section>
    );
  }

  return (
    <section className="relative flex min-h-full flex-col items-center justify-center px-[5%] py-10">
      <div className="mx-auto flex w-full max-w-6xl flex-col justify-center">
        <article className="relative overflow-hidden rounded-[2.15rem] bg-[linear-gradient(145deg,rgba(38,58,75,0.96),rgba(20,35,48,0.98)_48%,rgba(14,27,39,0.98))] px-8 py-10 shadow-[0_34px_90px_rgba(0,0,0,0.34),inset_0_1px_0_rgba(255,255,255,0.04)] sm:px-12 sm:py-12">
          <div className="absolute inset-x-16 top-0 h-px bg-gradient-to-r from-transparent via-[#9beaff]/85 to-transparent" />
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_-20%,rgba(1,199,243,0.17),transparent_42%),linear-gradient(115deg,rgba(255,255,255,0.045),transparent_28%,transparent_72%,rgba(1,199,243,0.04))]" />
          <div className="pointer-events-none absolute -left-px top-10 h-16 w-px bg-gradient-to-b from-transparent via-[#01c7f3]/50 to-transparent" />
          <div className="pointer-events-none absolute -right-px bottom-10 h-16 w-px bg-gradient-to-b from-transparent via-[#8fa8bd]/35 to-transparent" />
          <p className="relative text-center font-display text-[2rem] leading-[1.12] text-[#b9f2ff] sm:text-[2.65rem]">
            {question}
          </p>
        </article>
      </div>
    </section>
  );
}

function YearVideoSlide() {
  const videoFrameRef = useRef<HTMLIFrameElement | null>(null);
  const introAudioRef = useRef<HTMLAudioElement | null>(null);
  const outroAudioRef = useRef<HTMLAudioElement | null>(null);
  const hasOutroStartedRef = useRef(false);
  const [narrationPhase, setNarrationPhase] = useState<"intro" | "video" | "outro">("intro");
  const [isNarrationPlaying, setIsNarrationPlaying] = useState(false);

  useEffect(() => {
    const stopIntroListener = pauseWhenAnotherAudioStarts(introAudioRef);
    const stopOutroListener = pauseWhenAnotherAudioStarts(outroAudioRef);

    return () => {
      stopIntroListener();
      stopOutroListener();
    };
  }, []);

  useEffect(() => {
    const sendVimeoCommand = (method: string, value?: string) => {
      videoFrameRef.current?.contentWindow?.postMessage(
        JSON.stringify(value ? { method, value } : { method }),
        "https://player.vimeo.com",
      );
    };

    const startClosingVoiceover = () => {
      if (hasOutroStartedRef.current) return;

      const audio = outroAudioRef.current;
      if (!audio) return;

      hasOutroStartedRef.current = true;
      setNarrationPhase("outro");
      audio.currentTime = 0;
      claimExclusiveAudioPlayback(audio);
      void audio.play().catch(() => setIsNarrationPlaying(false));
    };

    const handleVimeoMessage = (event: MessageEvent) => {
      if (
        event.origin !== "https://player.vimeo.com" ||
        event.source !== videoFrameRef.current?.contentWindow
      ) {
        return;
      }

      let message = event.data;
      if (typeof message === "string") {
        try {
          message = JSON.parse(message);
        } catch {
          return;
        }
      }

      if (message?.event === "ready") {
        sendVimeoCommand("addEventListener", "play");
        sendVimeoCommand("addEventListener", "ended");
        sendVimeoCommand("addEventListener", "finish");
        sendVimeoCommand("addEventListener", "timeupdate");
        sendVimeoCommand("addEventListener", "seeked");
      }

      if (message?.event === "play") {
        hasOutroStartedRef.current = false;
        introAudioRef.current?.pause();
        outroAudioRef.current?.pause();
        setNarrationPhase("video");
        setIsNarrationPlaying(false);
      }

      const playbackData = message?.data;
      const reachedVideoEnd =
        (message?.event === "timeupdate" || message?.event === "seeked") &&
        typeof playbackData?.duration === "number" &&
        playbackData.duration > 0 &&
        ((typeof playbackData?.percent === "number" && playbackData.percent >= 0.995) ||
          (typeof playbackData?.seconds === "number" &&
            playbackData.seconds >= playbackData.duration - 0.5));

      if (
        message?.event === "ended" ||
        message?.event === "finish" ||
        reachedVideoEnd
      ) {
        startClosingVoiceover();
      }
    };

    window.addEventListener("message", handleVimeoMessage);
    return () => window.removeEventListener("message", handleVimeoMessage);
  }, []);

  const startVideo = () => {
    setNarrationPhase("video");
    setIsNarrationPlaying(false);
    videoFrameRef.current?.contentWindow?.postMessage(
      JSON.stringify({ method: "play" }),
      "https://player.vimeo.com",
    );
  };

  const toggleNarration = async () => {
    const audio = narrationPhase === "outro" ? outroAudioRef.current : introAudioRef.current;
    if (!audio || narrationPhase === "video") return;

    if (!audio.paused) {
      audio.pause();
      return;
    }

    if (audio.ended) {
      audio.currentTime = 0;
    }

    try {
      claimExclusiveAudioPlayback(audio);
      await audio.play();
    } catch {
      setIsNarrationPlaying(false);
    }
  };

  return (
    <section className="relative flex h-full items-center justify-center px-[5%]">
      <div className="mx-auto flex h-full w-full max-w-6xl items-center justify-center">
        <article className="relative flex h-full max-h-full w-full flex-col items-center justify-center px-5 py-6 sm:px-8">
          <div className="mx-auto flex w-full max-w-5xl flex-col items-center text-center">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#9beaff]">BENEATH THE NOISE // 02</p>
            <h1 className="mt-3 font-display text-[clamp(2rem,5.4vw,5rem)] font-semibold leading-none tracking-[-0.04em] text-[#f4f2ec]">THE LONG GAME</h1>
            <p className="mt-3 text-sm tracking-[0.18em] text-[#b8ccd7]">2010</p>
            <div className="mt-3 h-px w-36 bg-[linear-gradient(90deg,transparent,rgba(1,199,243,0.86),transparent)]" />

            <div className="mt-6 w-full max-w-[58rem] overflow-hidden rounded-[1.45rem] border border-[#01c7f3]/38 bg-black p-1 shadow-[0_24px_70px_rgba(0,0,0,0.42)]">
              <div className="aspect-video">
                <iframe
                  ref={videoFrameRef}
                  id="slide-16-video"
                  src="https://player.vimeo.com/video/1206848346?h=a76eaac1c9&badge=0&autopause=0&player_id=slide-16-video&app_id=58479&api=1"
                  title="2010 video"
                  className="h-full w-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                  onLoad={() => {
                    videoFrameRef.current?.contentWindow?.postMessage(
                      JSON.stringify({ method: "addEventListener", value: "play" }),
                      "https://player.vimeo.com",
                    );
                    videoFrameRef.current?.contentWindow?.postMessage(
                      JSON.stringify({ method: "addEventListener", value: "ended" }),
                      "https://player.vimeo.com",
                    );
                    videoFrameRef.current?.contentWindow?.postMessage(
                      JSON.stringify({ method: "addEventListener", value: "finish" }),
                      "https://player.vimeo.com",
                    );
                    videoFrameRef.current?.contentWindow?.postMessage(
                      JSON.stringify({ method: "addEventListener", value: "timeupdate" }),
                      "https://player.vimeo.com",
                    );
                    videoFrameRef.current?.contentWindow?.postMessage(
                      JSON.stringify({ method: "addEventListener", value: "seeked" }),
                      "https://player.vimeo.com",
                    );
                  }}
                />
              </div>
            </div>
          </div>
        </article>
      </div>

      {narrationPhase !== "video" ? (
        <button
          type="button"
          aria-label={`${isNarrationPlaying ? "Pause" : "Play"} ${narrationPhase === "intro" ? "introductory" : "closing"} voiceover`}
          onClick={toggleNarration}
          className="fixed right-6 top-6 z-30 flex h-12 w-12 items-center justify-center rounded-full border border-white/25 bg-black/65 text-white shadow-[0_14px_34px_rgba(0,0,0,0.34)] backdrop-blur-sm transition-all hover:-translate-y-0.5 hover:border-[#01c7f3]/75 hover:text-[#b9f2ff] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9beaff]/80 md:right-8 md:top-8"
        >
          {isNarrationPlaying ? (
            <Pause className="h-5 w-5" strokeWidth={2.4} />
          ) : (
            <Play className="ml-0.5 h-5 w-5" strokeWidth={2.4} />
          )}
        </button>
      ) : null}

      <audio
        ref={introAudioRef}
        src="/voices/2010_1.mp3"
        preload="auto"
        autoPlay
        onEnded={startVideo}
        onPause={() => setIsNarrationPlaying(false)}
        onPlay={(event) => {
          setNarrationPhase("intro");
          claimExclusiveAudioPlayback(event.currentTarget);
          setIsNarrationPlaying(true);
        }}
      />
      <audio
        ref={outroAudioRef}
        src="/voices/george/slide09.mp3"
        preload="auto"
        onEnded={() => setIsNarrationPlaying(false)}
        onPause={() => setIsNarrationPlaying(false)}
        onPlay={(event) => {
          setNarrationPhase("outro");
          claimExclusiveAudioPlayback(event.currentTarget);
          setIsNarrationPlaying(true);
        }}
      />
    </section>
  );
}

/**
 * The three complexes, with TIC growing as the chart moves. On Slide 9 (11.11 revision)
 * it opens the slide in place of Colin's narration and hands off to the Chapter 01 video.
 */
function TicMicPieSlide({ onOpenVideo }: { onOpenVideo?: (url: string) => void } = {}) {
  const [transitionProgress, setTransitionProgress] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setTransitionProgress(1);
      return;
    }

    const animationDelayMs = 1_800;
    const animationDurationMs = 14_600;
    const startedAt = window.performance.now();
    let animationFrame = 0;

    const updateChart = (now: number) => {
      const elapsed = now - startedAt - animationDelayMs;
      const linearProgress = Math.max(
        0,
        Math.min(1, elapsed / animationDurationMs),
      );

      // Keep the shift gradual at first, then emphasize TIC near the end of the narration.
      setTransitionProgress(Math.pow(linearProgress, 1.35));

      if (linearProgress < 1) {
        animationFrame = window.requestAnimationFrame(updateChart);
      }
    };

    animationFrame = window.requestAnimationFrame(updateChart);
    return () => window.cancelAnimationFrame(animationFrame);
  }, []);

  const chartData = [
    {
      key: "fic",
      name: "FIC",
      value: 1 + transitionProgress * 0.45,
      fill: "url(#fic-green-gradient)",
    },
    {
      key: "mic",
      name: "MIC",
      value: 1 - transitionProgress * 0.68,
      fill: "url(#mic-blue-gradient)",
    },
    {
      key: "tic",
      name: "TIC",
      value: 1 + transitionProgress * 0.55,
      fill: "url(#tic-red-gradient)",
    },
  ];

  return (
    <section className="presentation-scroll relative h-full overflow-x-hidden overflow-y-auto px-[5%] pb-28 pt-8 lg:flex lg:items-center lg:justify-center lg:pb-20">
      {onOpenVideo ? null : (
        <BackgroundVoiceoverButton
          src="/voices/ThreeComplexes.mp3"
          label="Three Complexes voiceover"
        />
      )}
      <div className="pointer-events-none absolute left-[9%] top-[30%] h-[25rem] w-[25rem] -translate-y-1/2 rounded-full bg-[#2ea66b]/12 blur-[110px]" />
      <div className="pointer-events-none absolute left-[27%] top-[70%] h-[25rem] w-[25rem] -translate-y-1/2 rounded-full bg-[#3f6fc8]/14 blur-[110px]" />
      <div className="pointer-events-none absolute right-[12%] top-1/2 h-[27rem] w-[27rem] -translate-y-1/2 rounded-full bg-[#c0392b]/12 blur-[110px]" />

      <div className="mx-auto grid min-h-full w-full max-w-7xl items-center gap-10 lg:h-full lg:grid-cols-[1.08fr_0.92fr]">
        <div className="relative mx-auto flex aspect-square w-full max-w-[34rem] items-center justify-center">
          <div className="pointer-events-none absolute inset-[-2.75rem] rounded-full border border-white/[0.055]" />
          <div className="pointer-events-none absolute inset-[-1.35rem] rounded-full border border-white/[0.085]" />
          <div className="pointer-events-none absolute inset-0 rounded-full bg-[radial-gradient(circle_at_28%_24%,rgba(46,166,107,0.16),transparent_34%),radial-gradient(circle_at_74%_72%,rgba(192,57,43,0.14),transparent_36%)] shadow-[0_38px_120px_rgba(0,0,0,0.46)]" />

          <div className="relative h-full w-full rounded-full border border-white/[0.12] bg-[#07111c]/82 p-4 shadow-[inset_0_0_70px_rgba(0,0,0,0.5)] backdrop-blur-md sm:p-5">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <defs>
                  <linearGradient id="fic-green-gradient" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#55c98c" />
                    <stop offset="52%" stopColor="#2ea66b" />
                    <stop offset="100%" stopColor="#18784a" />
                  </linearGradient>
                  <linearGradient id="tic-red-gradient" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#e05c4e" />
                    <stop offset="52%" stopColor="#c0392b" />
                    <stop offset="100%" stopColor="#96281b" />
                  </linearGradient>
                  <linearGradient id="mic-blue-gradient" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#2a54a4" />
                    <stop offset="48%" stopColor="#3f6fc8" />
                    <stop offset="100%" stopColor="#6f98e8" />
                  </linearGradient>
                  <filter id="chart-depth" x="-30%" y="-30%" width="160%" height="160%">
                    <feDropShadow dx="0" dy="12" stdDeviation="12" floodColor="#000814" floodOpacity="0.5" />
                  </filter>
                </defs>
                <Pie
                  data={chartData}
                  dataKey="value"
                  cx="50%"
                  cy="50%"
                  innerRadius="47%"
                  outerRadius="91%"
                  cornerRadius={5}
                  paddingAngle={1.2}
                  startAngle={90}
                  endAngle={-270}
                  stroke="#08131f"
                  strokeWidth={4}
                  isAnimationActive={false}
                  style={{ filter: "url(#chart-depth)" }}
                >
                  {chartData.map((entry) => (
                    <Cell
                      key={entry.key}
                      fill={entry.fill}
                      stroke="#08131f"
                      strokeWidth={4}
                      className="outline-none"
                    />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>

            <div className="pointer-events-none absolute left-1/2 top-1/2 flex h-[9.5rem] w-[9.5rem] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border border-white/[0.14] bg-[radial-gradient(circle_at_35%_25%,rgba(255,255,255,0.1),transparent_34%),linear-gradient(145deg,rgba(17,34,50,0.99),rgba(6,15,25,0.99))] text-[#f8fafc] shadow-[0_20px_60px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.1)] sm:h-[11rem] sm:w-[11rem]">
              <span className="font-display text-[3.2rem] font-black leading-none tracking-[-0.045em] sm:text-[4rem]">
                3
              </span>
              <span className="mt-1 text-[0.62rem] font-semibold uppercase tracking-[0.22em] text-[#a9c3d0] sm:text-[0.7rem]">
                Complexes
              </span>
            </div>

            <div className="pointer-events-none absolute right-[20%] top-[29%] translate-x-1/2 -translate-y-1/2 text-center text-white drop-shadow-[0_5px_22px_rgba(3,30,18,0.48)]">
              <p
                className="font-display text-[2.3rem] font-black leading-none tracking-[-0.04em] sm:text-[3.25rem]"
                style={{ transform: `scale(${1 + transitionProgress * 0.12})` }}
              >
                FIC
              </p>
            </div>

            <div className="pointer-events-none absolute bottom-[15%] left-1/2 -translate-x-1/2 translate-y-1/2 text-center text-white drop-shadow-[0_5px_22px_rgba(3,12,30,0.48)]">
              <p className="font-display text-[1.7rem] font-black leading-none tracking-[-0.04em] sm:text-[2.35rem]">
                MIC
              </p>
            </div>

            <div className="pointer-events-none absolute left-[20%] top-[29%] -translate-x-1/2 -translate-y-1/2 text-center text-white drop-shadow-[0_5px_22px_rgba(30,3,6,0.48)]">
              <p
                className="font-display text-[2.3rem] font-black leading-none tracking-[-0.04em] sm:text-[3.25rem]"
                style={{ transform: `scale(${1 + transitionProgress * 0.12})` }}
              >
                TIC
              </p>
            </div>
          </div>
        </div>

        <article className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-[linear-gradient(145deg,rgba(27,45,59,0.95),rgba(12,25,37,0.98))] px-7 py-7 shadow-[0_30px_90px_rgba(0,0,0,0.34)] sm:px-9 sm:py-9">
          <div className="pointer-events-none absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-[#9beaff]/80 to-transparent" />
          <div className="space-y-3">
            {[
              ["FIC", "Financial-Industrial Complex", "#55c98c"],
              ["MIC", "Military-Industrial Complex", "#6f98e8"],
              ["TIC", "Technological-Industrial Complex", "#e05c4e"],
            ].map(([acronym, label, color]) => (
              <div key={acronym} className="grid grid-cols-[3.5rem_1fr] items-baseline gap-3 border-b border-white/8 pb-3">
                <span className="font-display text-xl font-black" style={{ color }}>
                  {acronym}
                </span>
                <span className="text-sm leading-6 text-[#dceaf0] sm:text-[0.98rem]">
                  {label}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-6 border-l-2 border-[#9beaff]/70 pl-5">
            <p className="text-[0.98rem] leading-7 text-[#eef6f8] sm:text-[1.08rem]">
              The speaker contends that the world is entering a structural transition in which long-term investment shifts from perpetual military conflict toward AI, energy, robotics, and digital infrastructure as the primary engines of economic growth.
            </p>
          </div>
          {onOpenVideo ? (
            <button
              type="button"
              onClick={() => onOpenVideo(BENEATH_NOISE_POWER_VIDEO_URL)}
              className="group mt-7 inline-flex min-h-12 items-center gap-3 rounded-full border border-[#9beaff]/35 bg-[#9beaff]/[0.08] px-5 py-3 text-[0.78rem] font-semibold tracking-[0.08em] text-[#9beaff] transition-colors hover:border-[#9beaff]/70 hover:bg-[#9beaff]/15 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9beaff] sm:px-6 sm:text-[0.85rem]"
            >
              <Play aria-hidden="true" className="h-4 w-4 fill-current" />
              WATCH THE COMPETITION FOR POWER
            </button>
          ) : null}
        </article>
      </div>
    </section>
  );
}

// Slide 9 (VF_Pres_11.16.26): after the Chapter 01 video the pie chart holds on the left with
// TIC, MIC and FIC labelled while George says "…isn't the point." (ends 3.3s into s09), then rolls
// to the right and disappears; the technology leaders arrive on "…technology leaders" (7.1s).
const COMPETITION_TRACK = "/voices/george-2611/s09.mp3";
const PIE_HOLD = 3.3;
const PIE_EXIT = 6.6;

const PIE_COMPLEXES = [
  { label: "FIC", name: "Financial-Industrial Complex", grow: 0.45, color: "#2ea66b" },
  { label: "MIC", name: "Military-Industrial Complex", grow: -0.68, color: "#3f6fc8" },
  { label: "TIC", name: "Technological-Industrial Complex", grow: 0.55, color: "#c0392b" },
];

function RollingPie({ time }: { time: number }) {
  const growth = Math.min(1, time / PIE_HOLD);
  const roll = Math.max(0, Math.min(1, (time - PIE_HOLD) / (PIE_EXIT - PIE_HOLD)));
  const eased = roll * roll * (3 - 2 * roll);
  const segments = PIE_COMPLEXES.map((c) => ({ ...c, share: 1 + growth * c.grow }));
  const total = segments.reduce((sum, seg) => sum + seg.share, 0);
  const r = 90, c = 2 * Math.PI * r;
  const angle = eased * 320;
  let offset = 0;
  const pieOpacity = Math.min(1, time / 0.5, (1 - roll) / 0.25);
  const legendOpacity = Math.min(1, Math.max(0, (time - 0.3) / 0.6), Math.max(0, 1 - roll * 3));
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
      <div
        className="absolute left-1/2 top-1/2 h-[min(46vh,26rem,34vw)] w-[min(46vh,26rem,34vw)]"
        style={{
          transform: `translate(calc(-50% + ${(-22 + 64 * eased).toFixed(2)}vw), -50%) rotate(${angle.toFixed(1)}deg)`,
          opacity: Math.max(0, pieOpacity),
        }}
      >
        <svg viewBox="0 0 240 240" className="h-full w-full drop-shadow-[0_30px_60px_rgba(0,0,0,0.5)]">
          {segments.map((seg) => {
            const len = (seg.share / total) * c;
            const mid = ((offset + len / 2) / c) * 2 * Math.PI;
            const el = (
              <g key={seg.label}>
                <circle cx="120" cy="120" r={r} fill="none" stroke={seg.color} strokeWidth="58" strokeDasharray={`${len - 3} ${c - len + 3}`} strokeDashoffset={-offset} transform="rotate(-90 120 120)" />
                <text
                  x={120 + r * Math.sin(mid)}
                  y={120 - r * Math.cos(mid) + 6}
                  textAnchor="middle"
                  className="fill-white font-display"
                  fontSize="17"
                  fontWeight="800"
                  transform={`rotate(${(-angle).toFixed(1)} ${120 + r * Math.sin(mid)} ${120 - r * Math.cos(mid)})`}
                >
                  {seg.label}
                </text>
              </g>
            );
            offset += len;
            return el;
          })}
          <circle cx="120" cy="120" r="58" fill="#0b1724" stroke="rgba(255,255,255,0.12)" />
        </svg>
      </div>
      <ul className="absolute right-[8vw] top-1/2 grid -translate-y-1/2 gap-5 text-left" style={{ opacity: legendOpacity }}>
        {PIE_COMPLEXES.map((cx) => (
          <li key={cx.label} className="flex items-center gap-4">
            <span className="h-4 w-4 rounded-full" style={{ background: cx.color }} />
            <span className="font-display text-[clamp(1.4rem,2.6vw,2.4rem)] font-extrabold text-[#f4f2ec]">{cx.label}</span>
            <span className="text-[clamp(0.85rem,1.3vw,1.15rem)] uppercase tracking-[0.18em] text-[#a9bcc8]">{cx.name}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function CompetitionSequenceSlide({ onOpenVideo }: { onOpenVideo: (url: string) => void }) {
  const position = useVoiceoverPosition();
  const time = position?.src === COMPETITION_TRACK ? position.time : 0;
  const started = time > 0.02;
  // 11.27.26: a speaker-style visualizer around the center while George speaks.
  if (started && time >= PIE_EXIT) return <TechnocratsSlide speakerTrack={COMPETITION_TRACK} />;
  return (
    <section className="relative flex h-full items-center justify-center overflow-hidden px-6 text-center">
      {started ? (
        <RollingPie time={time} />
      ) : (
        <div className="mx-auto max-w-3xl">
          {/* 11.30.26: BENEATH THE NOISE // 01 starts large in the center, then shrinks and the title comes in. */}
          <p className="competition-intro-eyebrow text-[0.72rem] font-semibold uppercase tracking-[0.3em] text-[#9beaff] sm:text-xs">Beneath the Noise // 01</p>
          <h1 className={`${slideTitleTypography} competition-intro-rest mt-4 text-[#f4f2ec]`}>The Competition for Power</h1>
          <style>{`
            .competition-intro-eyebrow { animation: competitionEyebrow 3.4s cubic-bezier(.2,.7,.2,1) both; }
            .competition-intro-rest { animation: competitionRest 3.4s ease-out both; }
            @keyframes competitionEyebrow { 0%, 45% { transform: translateY(4.5rem) scale(4.2); color: #f4f2ec; letter-spacing: .12em } 75%, 100% { transform: none } }
            @keyframes competitionRest { 0%, 62% { opacity: 0; transform: translateY(12px) } 100% { opacity: 1; transform: none } }
            @media (prefers-reduced-motion: reduce) { .competition-intro-eyebrow, .competition-intro-rest { animation: none } }
          `}</style>
          <button
            type="button"
            onClick={() => onOpenVideo(BENEATH_NOISE_POWER_VIDEO_URL)}
            className="competition-intro-rest group mt-10 inline-flex min-h-12 items-center gap-3 rounded-full border border-[#9beaff]/35 bg-[#9beaff]/[0.08] px-6 py-3 text-[0.85rem] font-semibold tracking-[0.08em] text-[#9beaff] transition-colors hover:border-[#9beaff]/70 hover:bg-[#9beaff]/15 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9beaff]"
          >
            <Play aria-hidden="true" className="h-4 w-4 fill-current" />
            WATCH THE COMPETITION FOR POWER
          </button>
        </div>
      )}
    </section>
  );
}

/**
 * A ring of bars around the center that moves like a speaker while the slide voiceover plays
 * `track`. Driven by the playback position (not Web Audio), so the voiceover is never rerouted.
 */
function SpeakerRing({ track, radius = 104, className = "pointer-events-none absolute left-1/2 top-1/2 h-[175%] w-[175%] -translate-x-1/2 -translate-y-1/2 motion-reduce:hidden" }: { track: string; radius?: number; className?: string }) {
  const bars = 56;
  const ref = useRef<SVGSVGElement>(null);
  useEffect(() => {
    let frame = 0;
    const levels = new Array(bars).fill(0);
    const tick = () => {
      const audio = document.querySelector<HTMLAudioElement>("audio[data-slide-voiceover]");
      const src = audio ? decodeURI(new URL(audio.currentSrc || audio.src, window.location.href).pathname) : "";
      const speaking = !!audio && src === track && !audio.paused && !audio.ended;
      const t = audio?.currentTime ?? 0;
      // Syllable-rate envelope with per-bar variation.
      const envelope = speaking ? 0.35 + 0.65 * Math.abs(Math.sin(t * 7.3) * Math.sin(t * 2.1 + 0.6)) : 0;
      ref.current?.querySelectorAll("line").forEach((line, i) => {
        const target = envelope * (0.35 + 0.65 * Math.abs(Math.sin(t * (5 + (i % 7)) + i * 1.7)));
        levels[i] += (target - levels[i]) * 0.25;
        const a = (i / bars) * 2 * Math.PI;
        const r1 = radius, r2 = r1 + 6 + levels[i] * 30;
        line.setAttribute("x1", String(130 + r1 * Math.cos(a)));
        line.setAttribute("y1", String(130 + r1 * Math.sin(a)));
        line.setAttribute("x2", String(130 + r2 * Math.cos(a)));
        line.setAttribute("y2", String(130 + r2 * Math.sin(a)));
        line.setAttribute("opacity", String(0.25 + levels[i] * 0.75));
      });
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [track, radius]);
  return (
    <svg ref={ref} aria-hidden="true" viewBox="0 0 260 260" overflow="visible" className={className}>
      {Array.from({ length: bars }, (_, i) => <line key={i} stroke="#01c7f3" strokeWidth="3" strokeLinecap="round" />)}
    </svg>
  );
}

function TechnocratsSlide({
  figures = technocratFigures,
  frameworkSequence = false,
  elonFocusSequence = false,
  voiceoverSrc,
  voiceoverDelayMs = 0,
  speakerTrack,
}: {
  speakerTrack?: string;
  figures?: TechnocratFigure[];
  frameworkSequence?: boolean;
  elonFocusSequence?: boolean;
  voiceoverSrc?: string;
  voiceoverDelayMs?: number;
}) {
  const [mobileMandateVisible, setMobileMandateVisible] = useState(false);

  useEffect(() => {
    if (!frameworkSequence) return;

    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const showMandate = () => setMobileMandateVisible(true);
    if (preference.matches) {
      showMandate();
      return;
    }

    // Match the desktop sequence's complete transition at ten seconds.
    const timer = window.setTimeout(showMandate, 10_000);
    const onMotionPreferenceChange = () => {
      if (preference.matches) showMandate();
    };
    preference.addEventListener("change", onMotionPreferenceChange);
    return () => {
      window.clearTimeout(timer);
      preference.removeEventListener("change", onMotionPreferenceChange);
    };
  }, [frameworkSequence]);

  return (
    <section className={`relative flex h-full items-center justify-center px-[3%] py-6 ${frameworkSequence ? "technocrat-framework-slide" : ""}`}>
      {voiceoverSrc ? (
        <BackgroundVoiceoverButton
          src={voiceoverSrc}
          label={frameworkSequence ? "Technocrat Mandate voiceover" : "Elon Musk strategic catalyst voiceover"}
          autoPlayDelayMs={voiceoverDelayMs}
        />
      ) : null}
      <div className={`mx-auto flex h-full w-full max-w-7xl items-center justify-center text-center ${frameworkSequence ? "technocrat-framework-container" : ""}`}>
        <div data-mobile-mandate={mobileMandateVisible} className={`relative flex h-full max-h-[43rem] w-full max-w-[72rem] flex-col items-center justify-center gap-4 lg:block ${frameworkSequence ? "technocrat-framework-stage" : ""}`}>
          <div className={`relative z-30 flex h-32 w-32 shrink-0 items-center justify-center rounded-full border border-[#9beaff]/70 bg-[radial-gradient(circle_at_34%_24%,rgba(255,255,255,0.2),transparent_32%),linear-gradient(145deg,rgba(1,199,243,0.24),rgba(15,29,42,0.95))] shadow-[0_0_0_10px_rgba(1,199,243,0.055),0_22px_70px_rgba(1,199,243,0.18)] sm:h-40 sm:w-40 lg:absolute lg:left-1/2 lg:top-1/2 lg:h-44 lg:w-44 lg:-translate-x-1/2 lg:-translate-y-1/2 ${frameworkSequence ? "technocrat-framework-center" : elonFocusSequence ? "technocrat-focus-center" : ""}`}>
            <div className="absolute inset-[-1.35rem] rounded-full border border-[#01c7f3]/18" />
            <div className="absolute inset-[-2.8rem] rounded-full border border-[#8fa8bd]/10" />
            <span className="relative inline-flex min-h-[1.35em] min-w-[9.7rem] items-center justify-center px-3 text-center font-display text-[1.05rem] font-semibold uppercase tracking-[0.14em] text-[#e8fbff] sm:text-[1.22rem] lg:text-[1.32rem]">
              {frameworkSequence ? (
                <span>Technocrats</span>
              ) : (
                <>
                  <span className="technocrats-title-text technocrats-title-text-full">
                    Technocrats
                  </span>
                  <span className="technocrats-title-text technocrats-title-text-short">
                    TIC
                  </span>
                </>
              )}
            </span>
          </div>

          <div className={`pointer-events-none absolute left-1/2 top-1/2 hidden h-[29rem] w-[29rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#01c7f3]/16 lg:block ${frameworkSequence ? "technocrat-framework-orbit" : elonFocusSequence ? "technocrat-focus-orbit" : ""}`} />
          <div className={`pointer-events-none absolute left-1/2 top-1/2 hidden h-[21rem] w-[21rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#8fa8bd]/12 lg:block ${frameworkSequence ? "technocrat-framework-orbit" : elonFocusSequence ? "technocrat-focus-orbit" : ""}`} />
          {/* 12.12.26: the speaker visualizer sits on the two orbit circles, not around the center. */}
          {speakerTrack ? <>
            <SpeakerRing track={speakerTrack} radius={130} className={`pointer-events-none absolute left-1/2 top-1/2 hidden h-[21rem] w-[21rem] -translate-x-1/2 -translate-y-1/2 motion-reduce:hidden lg:block ${frameworkSequence ? "technocrat-framework-orbit" : elonFocusSequence ? "technocrat-focus-orbit" : ""}`} />
            <SpeakerRing track={speakerTrack} radius={130} className={`pointer-events-none absolute left-1/2 top-1/2 hidden h-[29rem] w-[29rem] -translate-x-1/2 -translate-y-1/2 opacity-70 motion-reduce:hidden lg:block ${frameworkSequence ? "technocrat-framework-orbit" : elonFocusSequence ? "technocrat-focus-orbit" : ""}`} />
          </> : null}

          <div className={`grid w-full grid-cols-2 gap-4 sm:grid-cols-3 lg:block ${frameworkSequence ? "technocrat-framework-grid" : ""}`}>
            {figures.map((figure, index) => {
              const isElon = figure.name === "Elon Musk";
              const isPeter = figure.name === "Peter Thiel";
              const positions = [
                "lg:left-1/2 lg:top-0 lg:-translate-x-1/2",
                "lg:right-0 lg:top-[22%]",
                "lg:right-[14%] lg:bottom-0",
                "lg:left-[14%] lg:bottom-0",
                "lg:left-0 lg:top-[22%]",
              ];
              const frameworkClass = frameworkSequence
                ? `technocrat-framework-card technocrat-framework-card-${index + 1}`
                : "";
              const focusClass = elonFocusSequence
                ? isElon
                  ? "technocrat-focus-card technocrat-focus-elon"
                  : isPeter
                    ? "technocrat-focus-card technocrat-focus-peter"
                    : "technocrat-focus-card technocrat-focus-away"
                : "";

              return (
                <article
                  key={figure.name}
                  className={`group relative flex min-h-[13.6rem] flex-col items-center rounded-[1.35rem] border border-[#9beaff]/22 bg-white/[0.055] px-3 pb-4 pt-4 text-center shadow-[0_20px_55px_rgba(0,0,0,0.18),inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-sm sm:last:col-start-2 lg:absolute lg:w-[13.8rem] lg:min-h-[14.1rem] ${positions[index]} ${frameworkClass} ${focusClass}`}
                >
                  <div className={`relative h-24 w-24 overflow-hidden rounded-full border border-[#b9f2ff]/70 bg-[#0d1823] shadow-[0_14px_35px_rgba(0,0,0,0.34)] sm:h-28 sm:w-28 ${frameworkSequence ? "technocrat-framework-portrait" : ""}`}>
                    <Image
                      src={figure.imageSrc}
                      alt={figure.name}
                      fill
                      sizes="7rem"
                      className={`object-cover object-top ${
                        elonFocusSequence && isElon && figure.focusImageSrc
                          ? "technocrat-focus-base-image"
                          : ""
                      }`}
                    />
                    {elonFocusSequence && isElon && figure.focusImageSrc ? (
                      <Image
                        src={figure.focusImageSrc}
                        alt={figure.name}
                        fill
                        sizes="7rem"
                        className="technocrat-focus-strong-image object-cover object-top"
                      />
                    ) : null}
                  </div>
                  <h2 className="mt-4 font-display text-[1.14rem] leading-none text-[#f4f2ec] sm:text-[1.28rem]">
                    {figure.name}
                  </h2>
                  <p className="mt-2 max-w-[10rem] text-[0.72rem] font-semibold uppercase leading-5 tracking-[0.11em] text-[#9beaff]">
                    {figure.role}
                  </p>
                </article>
              );
            })}
          </div>

          {frameworkSequence ? (
            <article className="technocrat-framework-content absolute inset-x-2 bottom-0 top-[14rem] z-20 flex flex-col overflow-hidden rounded-[1.8rem] border border-[#9beaff]/22 bg-[linear-gradient(145deg,rgba(24,42,57,0.96),rgba(8,20,32,0.98))] px-6 pb-6 pt-5 text-left shadow-[0_30px_100px_rgba(0,0,0,0.38),inset_0_1px_0_rgba(255,255,255,0.06)] sm:inset-x-8 sm:px-8 lg:inset-x-16">
              <div className="pointer-events-none absolute inset-x-16 top-0 h-px bg-gradient-to-r from-transparent via-[#9beaff]/90 to-transparent" />
              <header className="text-center">
                <p className="font-display text-[1.45rem] font-semibold leading-tight text-[#f4f2ec] sm:text-[1.8rem]">
                  THE TECHNOCRAT MANDATE
                </p>
                <p className="mt-1.5 text-[0.82rem] leading-5 text-[#b8ccd7] sm:text-[0.95rem]">
                  Driving the next generation of American infrastructure.
                </p>
              </header>

              <div className="mx-auto mt-4 grid min-h-0 w-full max-w-3xl flex-1 grid-cols-1">
                {technologyLeadershipFramework.map((item) => (
                  <section
                    key={item.label}
                    className="relative flex items-center border-t border-white/10 py-2.5"
                  >
                    <span className="absolute left-0 top-0 h-px w-12 bg-[#01c7f3]/75" />
                    <p className="text-[0.82rem] leading-5 text-[#d8e7ed] sm:text-[0.94rem] sm:leading-6">
                      <span className="font-display font-semibold text-[#9beaff]">
                        {item.label}:
                      </span>{" "}
                      {item.text}
                    </p>
                  </section>
                ))}
              </div>
            </article>
          ) : null}
        </div>
      </div>
    </section>
  );
}

function ArchitecturePillarsSlide() {
  return (
    <section className="relative flex h-full flex-col overflow-hidden px-[4%] py-6">
      <BackgroundVoiceoverButton
        src="/voices/george/slide14.mp3"
        label="Five architecture pillars voiceover"
      />

      <div className="pointer-events-none absolute left-[8%] top-[18%] h-72 w-72 rounded-full bg-[#01c7f3]/10 blur-[110px]" />
      <div className="pointer-events-none absolute bottom-[8%] right-[8%] h-80 w-80 rounded-full bg-[#e05c4e]/9 blur-[120px]" />

      <div className="flex min-h-0 flex-1 flex-col items-center justify-center">
        <div className="relative mx-auto w-full max-w-7xl">
          <header className="text-center">
            <h1 className="font-display text-[2.4rem] font-semibold leading-none text-[#f4f2ec] sm:text-[3.15rem] lg:text-[3.8rem]">
              Five pillars. Hard-wired to action.
            </h1>
          </header>

          <div className="relative mx-auto mt-10 w-full max-w-6xl">
            <div className="grid grid-cols-5 gap-3 sm:gap-5">
              {architecturePillars.map(({ label, Icon, color }, index) => (
                <div
                  key={label}
                  className="architecture-pillar flex min-w-0 flex-col items-center text-center"
                  style={{ animationDelay: `${0.35 + index * 0.18}s` }}
                >
                  <div
                    className="flex h-16 w-16 items-center justify-center rounded-full border bg-[#0d1b28]/92 shadow-[0_18px_45px_rgba(0,0,0,0.32),inset_0_1px_0_rgba(255,255,255,0.08)] sm:h-20 sm:w-20"
                    style={{ borderColor: `${color}88`, color }}
                  >
                    <Icon className="h-7 w-7 sm:h-9 sm:w-9" strokeWidth={1.65} />
                  </div>
                  <p className="mt-4 min-h-12 font-display text-[0.9rem] font-semibold leading-tight text-[#edf8fb] sm:text-[1.12rem] lg:text-[1.28rem]">
                    {label}
                  </p>
                  <div
                    className="mt-3 h-16 w-px bg-gradient-to-b from-current to-transparent sm:h-20"
                    style={{ color }}
                  />
                </div>
              ))}
            </div>

            <div className="architecture-action-rail relative -mt-px overflow-hidden rounded-[1.5rem] border border-[#01c7f3]/45 bg-[linear-gradient(90deg,rgba(11,25,37,0.96),rgba(30,65,84,0.98),rgba(11,25,37,0.96))] px-6 py-5 text-center shadow-[0_24px_70px_rgba(0,0,0,0.4),inset_0_1px_0_rgba(255,255,255,0.08)]">
              <div className="pointer-events-none absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-[#9beaff] to-transparent" />
              <p className="font-display text-[2.2rem] font-black tracking-[0.2em] text-[#b9f2ff] sm:text-[3rem]">
                ACTION
              </p>
              <p className="mt-1 text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-[#9eb9c7] sm:text-[0.76rem]">
                The only metric that generates true value
              </p>
            </div>

            <div className="mt-5 flex items-center justify-center gap-3 text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-[#8fa8bd] sm:gap-5 sm:text-[0.76rem]">
              <span>Deploy</span>
              <span className="text-[#01c7f3]">→</span>
              <span>Integrate</span>
              <span className="text-[#01c7f3]">→</span>
              <span>Build new rails</span>
              <span className="text-[#01c7f3]">→</span>
              <span>Drive global change</span>
            </div>
          </div>
        </div>
      </div>

      <div className="relative mx-auto w-full max-w-7xl shrink-0 pb-1">
        <div className="mx-auto max-w-4xl space-y-1.5 rounded-[1.1rem] border border-white/10 bg-[#0f1d2a]/55 px-5 py-3">
          {architecturePillarsNotes.map((note) => (
            <p
              key={note}
              className="text-[0.78rem] leading-snug text-[#d8edf6]/80 sm:text-[0.82rem]"
            >
              {note}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}

function IntroVideoSlide() {
  const georgeVideoRef = useRef<HTMLIFrameElement | null>(null);
  const trumpVideoRef = useRef<HTMLVideoElement | null>(null);
  const hasTriggeredTrumpRef = useRef(false);
  const transitionTimersRef = useRef<number[]>([]);
  const [videoPhase, setVideoPhase] = useState<"george" | "trump" | "hold" | "return" | "ended">("george");
  // VF_Pres_11.13.26: "Finish video @0:31". The video stops there, before the
  // January 6 splice below (captions finish that sentence at 85.219s).
  // 12.08.26: George's introduction is its own louder clip (vimeo.com/1253574862, 55.66s):
  // "My name is George Partsch…" through "…protecting the future of freedom.", from 0.
  const georgeStartTime = 0;
  const georgeEndTime = 55.6;
  const georgeSpliceTime = Number.POSITIVE_INFINITY; // the January 6 splice belonged to the earlier cut

  useEffect(() => () => transitionTimersRef.current.forEach(window.clearTimeout), []);

  const sendVimeoCommand = (method: "play" | "pause" | "addEventListener" | "getCurrentTime" | "setCurrentTime", value?: string | number) => {
    georgeVideoRef.current?.contentWindow?.postMessage(
      JSON.stringify(value !== undefined ? { method, value } : { method }),
      "https://player.vimeo.com",
    );
  };

  useEffect(() => {
    const onVimeoMessage = (event: MessageEvent) => {
      if (event.origin !== "https://player.vimeo.com") return;
      if (event.source !== georgeVideoRef.current?.contentWindow) return;

      let message: {
        event?: string;
        method?: string;
        value?: number;
        data?: { seconds?: number };
      };
      try {
        message = typeof event.data === "string" ? JSON.parse(event.data) : event.data;
      } catch {
        return;
      }

      if (message.event === "ready") {
        sendVimeoCommand("addEventListener", "timeupdate");
        sendVimeoCommand("setCurrentTime", georgeStartTime);
        return;
      }

      const currentTime =
        message.event === "timeupdate"
          ? message.data?.seconds
          : message.method === "getCurrentTime"
            ? message.value
            : undefined;

      if ((currentTime ?? 0) >= georgeEndTime && !hasTriggeredTrumpRef.current) {
        hasTriggeredTrumpRef.current = true;
        sendVimeoCommand("pause");
        setVideoPhase("ended");
        return;
      }

      if ((currentTime ?? 0) >= georgeSpliceTime && !hasTriggeredTrumpRef.current) {
        hasTriggeredTrumpRef.current = true;
        sendVimeoCommand("pause");
        setVideoPhase("trump");
      }
    };

    window.addEventListener("message", onVimeoMessage);
    return () => window.removeEventListener("message", onVimeoMessage);
  }, []);

  useEffect(() => {
    if (videoPhase !== "george") return;

    const timer = window.setInterval(() => {
      sendVimeoCommand("getCurrentTime");
    }, 100);

    return () => window.clearInterval(timer);
  }, [videoPhase]);

  useEffect(() => {
    if (videoPhase !== "trump") return;

    const video = trumpVideoRef.current;
    if (!video) return;

    video.currentTime = 0;
    void video.play().catch(() => undefined);

    return () => video.pause();
  }, [videoPhase]);

  const returnToGeorge = () => {
    // Preserve all of Trump's original audio, then hold a clean closed-mouth frame.
    setVideoPhase("hold");
    transitionTimersRef.current.push(window.setTimeout(() => {
      setVideoPhase("return");
      transitionTimersRef.current.push(window.setTimeout(() => sendVimeoCommand("play"), 700));
    }, 600));
  };

  const isTrumpPlaying = videoPhase === "trump" || videoPhase === "hold";

  return (
    <section className="relative flex h-full items-center justify-center overflow-hidden px-[4%] py-6">
      <div className="mx-auto flex h-full w-full max-w-7xl flex-col items-center justify-center text-center">
        <header className="relative z-20">
          <h1
            className={
              isTrumpPlaying
                ? "font-display text-4xl font-semibold leading-none text-[#f4f2ec] sm:text-5xl lg:text-[4rem]"
                : `${slideTitleTypography} text-[#f4f2ec]`
            }
          >
            {isTrumpPlaying ? "JANUARY 6, 2021" : "Inspiration"}
          </h1>
          <div className="mx-auto mt-4 h-px w-44 bg-[linear-gradient(90deg,transparent,rgba(1,199,243,0.86),transparent)]" />
          <p
            className={`overflow-hidden font-display text-[1.25rem] leading-tight text-[#b9f2ff] transition-all duration-500 sm:text-[1.55rem] lg:text-[1.8rem] ${
              isTrumpPlaying ? "mt-4 max-h-16 translate-y-0 opacity-100" : "mt-0 max-h-0 -translate-y-2 opacity-0"
            }`}
          >
            President Trump Video Statement on Capitol Protesters
          </p>
        </header>

        <div className="relative mt-5 h-[min(55vh,34rem)] w-full max-w-6xl">
          <div
            className={`absolute top-1/2 w-[92%] overflow-hidden rounded-[1.45rem] border bg-black p-1 shadow-[0_24px_70px_rgba(0,0,0,0.42)] transition-[left,width,max-width,transform,opacity,border-color] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] sm:w-[78%] ${
              isTrumpPlaying
                ? "left-[2%] max-w-[24rem] -translate-y-1/2 scale-[0.96] border-[#8fa8bd]/35 opacity-80"
                : "left-1/2 max-w-[58rem] -translate-x-1/2 -translate-y-1/2 scale-100 border-[#01c7f3]/38 opacity-100"
            }`}
          >
            <div className="relative aspect-video">
              <iframe
                ref={georgeVideoRef}
                src="https://player.vimeo.com/video/1253574862?h=10999b7efc&badge=0&autopause=0&api=1&player_id=george-intro&app_id=58479&autoplay=1"
                title="George introduction video"
                className="h-full w-full"
                allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
                onLoad={() => sendVimeoCommand("addEventListener", "timeupdate")}
              />
            </div>
          </div>

          <div
            className={`absolute right-[1%] top-1/2 w-[64%] -translate-y-1/2 overflow-hidden rounded-[1.45rem] border border-[#e7b45d]/50 bg-black p-1 shadow-[0_28px_80px_rgba(0,0,0,0.48)] transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              isTrumpPlaying
                ? "pointer-events-auto translate-x-0 scale-100 opacity-100 delay-300"
                : "pointer-events-none translate-x-[8%] scale-[0.96] opacity-0 delay-0"
            }`}
          >
            <div className="relative aspect-video">
              <video
                ref={trumpVideoRef}
                src="/President Trump.mp4"
                className="h-full w-full object-cover"
                controls
                playsInline
                onEnded={returnToGeorge}
              />
              {(videoPhase === "hold" || videoPhase === "return") && (
                <img src="/trump-closing-frame.jpg" alt="President Trump at the conclusion of his statement" className="absolute inset-0 h-full w-full object-cover" />
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function MuskAllianceVideoSlide() {
  return (
    <section className="relative flex h-full items-center justify-center px-[5%]">
      <div className="mx-auto flex h-full w-full max-w-6xl items-center justify-center">
        <article className="relative flex h-full max-h-full w-full flex-col items-center justify-center px-5 py-6 sm:px-8">
          <div className="mx-auto flex w-full max-w-5xl flex-col items-center text-center">
            <h1 className="font-display text-[2.1rem] font-semibold leading-[1.08] text-[#f4f2ec] sm:text-[2.85rem] lg:text-[3.35rem]">
              {preCtaSlides[2]}
            </h1>
            <div className="mt-4 h-px w-44 bg-[linear-gradient(90deg,transparent,rgba(1,199,243,0.86),transparent)]" />

            <p className="mt-6 max-w-[58rem] text-center font-display text-[1.35rem] font-bold uppercase leading-tight tracking-wide text-white sm:text-[1.85rem] lg:text-[2.15rem]">
              Control or be Controlled
            </p>

            <div className="mt-7 w-full max-w-[58rem] overflow-hidden rounded-[1.45rem] border border-[#01c7f3]/38 bg-black p-1 shadow-[0_24px_70px_rgba(0,0,0,0.42)]">
              <div className="aspect-video">
                <iframe
                  src="https://player.vimeo.com/video/1208359437?h=07eacda6d0&badge=0&autopause=0&player_id=0&app_id=58479"
                  title="Strategic Alliance"
                  className="h-full w-full"
                  allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
              </div>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}

function ItsAllALieVideoSlide() {
  return (
    <section className="relative flex h-full items-center justify-center px-[5%]">
      <div className="mx-auto flex h-full w-full max-w-6xl items-center justify-center">
        <article className="relative flex h-full max-h-full w-full flex-col items-center justify-center px-5 py-6 sm:px-8">
          <div className="mx-auto flex w-full max-w-5xl flex-col items-center text-center">
            <h1 className={`${slideTitleTypography} text-[#f4f2ec]`}>
              It’s All A Lie
            </h1>
            <div className="mt-4 h-px w-44 bg-[linear-gradient(90deg,transparent,rgba(1,199,243,0.86),transparent)]" />

            <div className="mt-7 w-full max-w-[58rem] overflow-hidden rounded-[1.45rem] border border-[#01c7f3]/38 bg-black p-1 shadow-[0_24px_70px_rgba(0,0,0,0.42)]">
              <div className="aspect-video">
                <iframe
                  src="https://www.youtube.com/embed/LlgTzWlrCAw?start=0&end=637"
                  title="It’s All A Lie"
                  className="h-full w-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
              </div>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}

// Full opening chapter (slide1_full, 30 min) hosted on Vimeo.
const OPENING_CHAPTER_VIMEO_URL =
  "https://player.vimeo.com/video/1253574522?h=bfecb2589c&badge=0&autopause=0&player_id=0&app_id=58479&autoplay=1";

function TulsiIntroVideoSlide() {
  return (
    <section className="fixed inset-0 z-0 bg-black">
      <iframe
        src={OPENING_CHAPTER_VIMEO_URL}
        title="From Promises to Action — opening chapter"
        className="h-full w-full"
        allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
      />
    </section>
  );
}

function GeorgeVoiceover({ src, label, secondary = false }: { src: string; label: string; secondary?: boolean }) {
  return <BackgroundVoiceoverButton src={src} label={label} autoPlay={false} secondary={secondary} />;
}

function NoHeadlineVideoSlide() {
  return (
    <section className="relative flex h-full items-center justify-center px-[5%]">
      <div className="mx-auto flex h-full w-full max-w-6xl items-center justify-center">
        <article className="relative flex h-full max-h-full w-full flex-col items-center justify-center px-5 py-6 sm:px-8">
          <div className="mx-auto flex w-full max-w-5xl flex-col items-center text-center">
            <div className="w-full max-w-[58rem] overflow-hidden rounded-[1.45rem] border border-[#01c7f3]/38 bg-black p-1 shadow-[0_24px_70px_rgba(0,0,0,0.42)]">
              <div className="aspect-video">
                <iframe
                  src="https://www.youtube.com/embed/u5h2OCcKYkc?start=0&end=164"
                  title="Video"
                  className="h-full w-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
              </div>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}

function GeorgeSorosVideoSlide() {
  return (
    <section className="relative flex h-full items-center justify-center px-[5%]">
      <div className="mx-auto flex h-full w-full max-w-6xl items-center justify-center">
        <article className="relative flex h-full max-h-full w-full flex-col items-center justify-center px-5 py-6 sm:px-8">
          <div className="mx-auto flex w-full max-w-5xl flex-col items-center text-center">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#9beaff]">BENEATH THE NOISE // 03</p>
            <h1 className="mt-3 font-display text-[clamp(1.8rem,4.4vw,4.4rem)] font-semibold leading-none tracking-[-0.04em] text-[#f4f2ec]">THE POWER OF NETWORKS</h1>
            <div className="mt-4 h-px w-44 bg-[linear-gradient(90deg,transparent,rgba(1,199,243,0.86),transparent)]" />

            <div className="mt-7 w-full max-w-[58rem] overflow-hidden rounded-[1.45rem] border border-[#01c7f3]/38 bg-black p-1 shadow-[0_24px_70px_rgba(0,0,0,0.42)]">
              <div className="aspect-video">
                <iframe
                  src="https://www.youtube.com/embed/vsVTsB_SaGQ"
                  title="George Soros"
                  className="h-full w-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
              </div>
            </div>

            <p className="mt-5 font-display text-base text-[#b8ccd7]">George Soros &amp; the Open Society ecosystem</p>
          </div>
        </article>
      </div>
    </section>
  );
}

function LivingWithPurposeSlide() {
  return (
    <section className="presentation-scroll relative flex h-full flex-col overflow-y-auto px-[6%] pb-28 pt-8">
      <div className="flex flex-1 flex-col items-center justify-center">
        <div className="mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-[1.2fr_0.95fr]">
          <div className="relative">
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-[#01c7f3]/70" />
              <p className="text-[0.72rem] font-semibold uppercase tracking-[0.34em] text-[#8fa8bd]">
                Purpose
              </p>
            </div>

            <h1 className={`${slideTitleTypography} mt-4 text-[#f4f2ec]`}>
              Living With
              <br />
              Purpose
            </h1>

            <div className="relative mt-10 max-w-xl">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -left-3 -top-10 select-none font-display text-[8rem] font-black leading-none text-[#01c7f3]/[0.08]"
              >
                &ldquo;
              </span>
              <blockquote className="relative border-l-2 border-[#01c7f3]/40 pl-6">
                <p className="font-display text-[1.5rem] font-medium leading-[1.32] text-[#d8edf6] sm:text-[1.8rem]">
                  Far and away the best{" "}
                  <span className="font-semibold text-[#7fd8ff]">
                    prize that life has to
                  </span>{" "}
                  offer is the chance to{" "}
                  <span className="font-semibold text-[#7fd8ff]">
                    work hard at work
                  </span>{" "}
                  worth doing.
                </p>
              </blockquote>
            </div>

            <div className="mt-8 flex items-center gap-3 pl-6">
              <span className="h-px w-10 bg-white/25" />
              <p className="text-[0.85rem] font-medium uppercase tracking-[0.18em] text-[#b8ccd7]">
                Theodore Roosevelt
              </p>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[15rem] sm:max-w-xs lg:mx-0 lg:ml-auto lg:max-w-sm">
            <div className="pointer-events-none absolute -inset-3 rounded-[2rem] border border-[#01c7f3]/15" />
            <div className="relative aspect-[4/5] overflow-hidden rounded-[1.6rem] border border-white/12 shadow-[0_30px_90px_rgba(0,0,0,0.5)]">
              <Image
                src="/Benjamin.png"
                alt="Theodore Roosevelt in Rough Rider uniform"
                fill
                sizes="(min-width: 1024px) 24rem, 90vw"
                className="object-cover [filter:grayscale(1)_contrast(1.08)_brightness(0.92)]"
              />
              <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(165deg,rgba(1,199,243,0.22),rgba(6,14,24,0.12)_38%,rgba(4,10,18,0.72))] mix-blend-multiply" />
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_15%,rgba(155,234,255,0.18),transparent_45%)]" />
              <div className="pointer-events-none absolute left-3 top-3 h-6 w-6 border-l border-t border-[#9beaff]/50" />
              <div className="pointer-events-none absolute bottom-3 right-3 h-6 w-6 border-b border-r border-[#9beaff]/50" />
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-8 w-full max-w-7xl shrink-0 pb-1">
        <div className="mx-auto max-w-4xl space-y-1.5 rounded-[1.1rem] border border-white/10 bg-[#0f1d2a]/55 px-5 py-3">
          {livingWithPurposeNotes.map((note) => (
            <p
              key={note}
              className="text-[0.78rem] leading-snug text-[#d8edf6]/80 sm:text-[0.82rem]"
            >
              {note}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}

function FullScreenFlagSlide({ src }: { src: string }) {
  return (
    <section className="fixed inset-0 z-0 bg-black">
      <video
        src={src}
        className="h-full w-full object-cover"
        autoPlay
        muted
        playsInline
      />
    </section>
  );
}

const exclusiveAudioPlayEvent = "chevron:exclusive-audio-play";

function pauseWhenAnotherAudioStarts(audioRef: RefObject<HTMLAudioElement | null>) {
  const pauseCurrentAudio = (event: Event) => {
    const nextAudio = (event as CustomEvent<HTMLAudioElement>).detail;
    const currentAudio = audioRef.current;

    if (currentAudio && currentAudio !== nextAudio && !currentAudio.paused) {
      currentAudio.pause();
    }
  };

  window.addEventListener(exclusiveAudioPlayEvent, pauseCurrentAudio);
  return () => window.removeEventListener(exclusiveAudioPlayEvent, pauseCurrentAudio);
}

function claimExclusiveAudioPlayback(audio: HTMLAudioElement) {
  window.dispatchEvent(
    new CustomEvent<HTMLAudioElement>(exclusiveAudioPlayEvent, { detail: audio }),
  );
}

function BackgroundVoiceoverButton({
  src,
  label,
  autoPlayDelayMs = 0,
  autoPlay = true,
  secondary = false,
}: {
  src: string;
  label: string;
  autoPlayDelayMs?: number;
  autoPlay?: boolean;
  secondary?: boolean;
}) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const hasManualPlaybackRef = useRef(false);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => pauseWhenAnotherAudioStarts(audioRef), []);

  useEffect(() => {
    if (!autoPlay || autoPlayDelayMs <= 0) return;

    const timer = window.setTimeout(() => {
      const audio = audioRef.current;
      if (!audio || hasManualPlaybackRef.current || !audio.paused) return;

      claimExclusiveAudioPlayback(audio);
      void audio.play().catch(() => setIsPlaying(false));
    }, autoPlayDelayMs);

    return () => window.clearTimeout(timer);
  }, [autoPlay, autoPlayDelayMs]);

  const toggleVoiceover = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    hasManualPlaybackRef.current = true;

    if (isPlaying) {
      audio.pause();
      return;
    }

    try {
      claimExclusiveAudioPlayback(audio);
      await audio.play();
    } catch {
      setIsPlaying(false);
    }
  };

  return (
    <>
      <button
        type="button"
        aria-label={isPlaying ? `Pause ${label}` : `Play ${label}`}
        onClick={toggleVoiceover}
        className={`fixed ${secondary ? "right-20 md:right-24" : "right-6 md:right-8"} top-6 z-30 flex h-12 w-12 items-center justify-center rounded-full border border-white/25 bg-black/65 text-white shadow-[0_14px_34px_rgba(0,0,0,0.34)] backdrop-blur-sm transition-all hover:-translate-y-0.5 hover:border-[#01c7f3]/75 hover:text-[#b9f2ff] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9beaff]/80 md:top-8`}
      >
        {isPlaying ? (
          <Pause className="h-5 w-5" strokeWidth={2.4} />
        ) : (
          <Play className="ml-0.5 h-5 w-5" strokeWidth={2.4} />
        )}
      </button>
      <audio
        ref={audioRef}
        src={src}
        preload="auto"
        autoPlay={autoPlay && autoPlayDelayMs <= 0}
        onEnded={() => setIsPlaying(false)}
        onPause={() => setIsPlaying(false)}
        onPlay={(event) => {
          claimExclusiveAudioPlayback(event.currentTarget);
          setIsPlaying(true);
        }}
      />
    </>
  );
}

function BlackSwanSlide() {
  return (
    <section className="fixed inset-0 flex items-center justify-center overflow-hidden bg-black">
      <Image
        src="/swanblack.webp"
        alt="Black Swan"
        width={1586}
        height={992}
        sizes="100vw"
        className="h-full w-full border border-white/30 object-fill"
      />
    </section>
  );
}

function IpoStrategySlide() {
  const layers = [
    { title: "Actions", accent: "bg-[#9beaff]" },
    { title: "Verticals", accent: "bg-[#6f98e8]" },
    { title: "Ecosystem", accent: "bg-[#55c98c]" },
    { title: "The xAI Velocity", accent: "bg-[#e05c4e]" },
  ];

  return (
    <section className="flex h-full flex-col items-center justify-center px-[5%] py-6 text-center">
      <BackgroundVoiceoverButton
        src="/voices/george/slide33.mp3"
        label="The Blueprint voiceover"
      />
      <header className="mx-auto max-w-6xl">
        <h1 className={`${slideTitleTypography} text-[#f4f2ec]`}>
          The Blueprint
        </h1>
        <div className="mx-auto mt-6 h-px w-40 bg-[linear-gradient(90deg,transparent,rgba(1,199,243,0.78),transparent)]" />
        <p className="mx-auto mt-5 max-w-5xl text-balance font-display text-[1.05rem] font-medium leading-[1.3] text-[#b9f2ff] sm:text-[1.35rem] lg:text-[1.6rem]">
          Operational Benchmark: SpaceX — Velocity, Infrastructure, Category Creation
        </p>
      </header>

      <div className="mx-auto mt-8 grid w-full max-w-6xl grid-cols-1 overflow-hidden border border-white/[0.15] bg-[#07111c]/[0.48] text-left shadow-[0_30px_90px_rgba(0,0,0,0.3)] sm:grid-cols-2">
        {layers.map((layer, index) => (
          <article
            key={layer.title}
            className={`relative flex min-h-[7.75rem] items-end overflow-hidden bg-[linear-gradient(135deg,rgba(36,57,74,0.72),rgba(10,23,35,0.9))] px-6 py-5 sm:min-h-[8.75rem] sm:px-8 sm:py-6 ${
              index > 0 ? "border-t border-white/[0.12]" : ""
            } ${index === 1 ? "sm:border-l sm:border-t-0" : ""} ${
              index === 3 ? "sm:border-l" : ""
            }`}
          >
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_100%_0%,rgba(155,234,255,0.08),transparent_45%)]" />
            <div className={`absolute left-0 top-0 h-1 w-28 ${layer.accent}`} />
            <span className="absolute right-5 top-4 font-mono text-[0.68rem] tracking-[0.18em] text-[#6f8798]">
              {String(index + 1).padStart(2, "0")}
            </span>
            <h2 className="relative font-display text-[2rem] font-semibold leading-none text-[#f4f2ec] sm:text-[2.35rem] lg:text-[2.65rem]">
              {layer.title}
            </h2>
          </article>
        ))}
      </div>
    </section>
  );
}

function MainDeckImageSlide({
  src,
  index,
  videoEmbedUrl,
  onOpenVideo,
}: {
  src: string;
  index: number;
  videoEmbedUrl?: string;
  onOpenVideo?: (videoEmbedUrl: string) => void;
}) {
  return (
    <section className="relative flex h-full w-full items-center justify-center overflow-hidden bg-black">
      <img
        src={src}
        alt={`Viral Fusion main deck slide ${index + 1}`}
        className={`h-full w-full ${index === 0 ? "object-cover" : "object-contain"}`}
        draggable={false}
      />
      {videoEmbedUrl && onOpenVideo ? (
        <button
          type="button"
          aria-label="Play VF8 video"
          onClick={() => onOpenVideo(videoEmbedUrl)}
          onKeyDown={(event) => event.stopPropagation()}
          className="absolute bottom-44 left-14 z-10 flex h-12 items-center gap-2 rounded-full border border-white/45 bg-black/62 px-4 text-white shadow-[0_14px_34px_rgba(0,0,0,0.42)] backdrop-blur-md transition-all hover:scale-[1.02] hover:border-[#9beaff]/80 hover:bg-black/78 focus:outline-none focus:ring-2 focus:ring-[#9beaff] focus:ring-offset-2 focus:ring-offset-black sm:bottom-48 sm:left-20 sm:h-14 sm:px-5"
        >
          <Play className="ml-0.5 h-5 w-5 sm:h-6 sm:w-6" fill="currentColor" strokeWidth={1.8} />
          <span className="text-sm font-semibold uppercase tracking-[0.14em] sm:text-[0.95rem]">
            Play Video
          </span>
        </button>
      ) : null}
    </section>
  );
}

// 12.12.26: "Viral Fusion" fades in as George says "We call it Viral Fusion" (0.64s into s20),
// and the tagline as he says "a platform designed to connect voices" (2.24s).
const VIRAL_FUSION_TRACK = "/voices/george-2611/s20.mp3";

function ViralFusionEarthSlide() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const position = useVoiceoverPosition();
  const narrating = position?.src === VIRAL_FUSION_TRACK;
  const vfTime = narrating ? position.time : Number.POSITIVE_INFINITY;
  const titleIn = vfTime >= 0.64;
  const taglineIn = vfTime >= 2.24;

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.currentTime = 0;
    void video.play().catch(() => undefined);
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    let animationFrame = 0;
    const slowdownWindowSeconds = 3;

    const updatePlaybackRate = () => {
      if (
        Number.isFinite(video.duration) &&
        video.duration > 0 &&
        !video.paused
      ) {
        const remaining = video.duration - video.currentTime;

        if (remaining <= 0.06) {
          video.pause();
          video.currentTime = Math.max(0, video.duration - 0.04);
          video.playbackRate = 0.18;
          return;
        }

        if (remaining < slowdownWindowSeconds) {
          const slowdownProgress =
            1 - remaining / slowdownWindowSeconds;
          video.playbackRate = Math.max(
            0.18,
            1 - slowdownProgress * 0.82,
          );
        } else {
          video.playbackRate = 1;
        }
      }

      animationFrame = window.requestAnimationFrame(updatePlaybackRate);
    };

    animationFrame = window.requestAnimationFrame(updatePlaybackRate);

    return () => {
      window.cancelAnimationFrame(animationFrame);
      video.pause();
    };
  }, []);

  const holdFinalFrame = () => {
    const video = videoRef.current;
    if (!video || !Number.isFinite(video.duration)) return;

    video.pause();
    video.currentTime = Math.max(0, video.duration - 0.04);
  };

  return (
    <section className="relative h-full w-full overflow-hidden bg-black">
      <video
        ref={videoRef}
        src="/EARTH.mp4"
        className="absolute inset-0 h-full w-full object-cover"
        autoPlay
        muted
        playsInline
        preload="auto"
        onEnded={holdFinalFrame}
      />

      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(0,7,15,0.18),rgba(0,8,18,0.06)_42%,rgba(0,7,15,0.42))]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_48%,transparent_16%,rgba(0,5,12,0.2)_68%,rgba(0,4,10,0.48)_100%)]" />

      <div className="relative z-10 flex h-full w-full items-center justify-start pl-[5%] pr-[7%] text-left">
        <header className="drop-shadow-[0_8px_32px_rgba(0,0,0,0.72)]">
          <h1 className={`font-display text-[clamp(3.2rem,7vw,7.8rem)] font-black leading-[0.92] tracking-[-0.055em] text-white transition-all duration-[1200ms] ease-out ${titleIn ? "translate-y-0 opacity-100 blur-0" : "translate-y-2 opacity-0 blur-sm"}`}>
            Viral Fusion
          </h1>
          <p className={`mt-6 text-[clamp(1.05rem,2vw,2.15rem)] font-medium tracking-[0.015em] text-[#e7f7fb] transition-opacity duration-1000 ${taglineIn ? "opacity-100" : "opacity-0"}`}>
            Connecting voices. Powering change.
          </p>
        </header>
      </div>
    </section>
  );
}

const missionVisionItems = [
  {
    number: "01",
    title: "Our Mission",
    body: "Return power to the people through technology that builds civic trust, modernizes institutions, and creates economic value at scale.",
    letter: "M",
  },
  {
    number: "02",
    title: "Our Vision",
    body: "Make the public will impossible to ignore—turning civic engagement into an unstoppable engine for structural reform.",
    letter: "V",
  },
] as const;

// 11.17.26: "Our Mission" lights up as George reads it, then "Our Vision" ("Our vision." at 10.4s
// into s17); when he finishes, "Driving Real Impact" fills the screen.
const MISSION_TRACK = "/voices/george-2611/s17.mp3";

function MissionVisionSlide() {
  const position = useVoiceoverPosition();
  const narrating = position?.src === MISSION_TRACK;
  const time = narrating ? position.time : 0;
  // 11.20.26: open on "Driving Real Impact" (s17 now has a 2.8s lead-in), then only the Mission
  // card, then only the Vision card, centered as George reads each; the full slide follows.
  const intro = narrating && time < 2.8;
  const spoken = !narrating || intro || !Number.isFinite(time) ? null : time < 12.9 ? 0 : 1;
  const spokenItem = spoken === null ? null : missionVisionItems[spoken];
  return (
    <section className="presentation-scroll relative h-full w-full overflow-y-auto text-[#f7f8f8] md:overflow-hidden">
      <div
        aria-hidden={spokenItem === null}
        className={`pointer-events-none fixed inset-0 z-20 flex items-center justify-center bg-[#07101a] px-6 transition-opacity duration-700 ${spokenItem ? "opacity-100" : "opacity-0"}`}
      >
        {spokenItem ? (
          <article key={spokenItem.title} className="relative w-full max-w-3xl overflow-hidden rounded-[1.75rem] border border-[#9beaff]/25 bg-[linear-gradient(145deg,rgba(38,58,75,0.74),rgba(14,27,39,0.88))] px-[clamp(1.4rem,5%,3.5rem)] py-[clamp(1.4rem,5vh,3rem)] shadow-[0_24px_65px_rgba(0,0,0,0.3)]">
            <div className="pointer-events-none absolute inset-x-10 top-0 h-px bg-[linear-gradient(90deg,transparent,rgba(155,234,255,0.72),transparent)]" />
            <span className="font-mono text-[clamp(.7rem,1.1vw,1.1rem)] font-bold tracking-[0.28em] text-[#18bfe3]">{spokenItem.number}</span>
            <h2 className="mt-3 font-display text-[clamp(2rem,4.6vw,4.2rem)] font-bold leading-none">{spokenItem.title}</h2>
            <div className="mt-6 border-l-[3px] border-[#18bfe3] pl-5">
              <p className="font-display text-[clamp(1.1rem,2.1vw,1.9rem)] leading-[1.45] text-[#d0d8db]">{spokenItem.body}</p>
            </div>
            <span className="pointer-events-none absolute bottom-[-8%] right-[4%] font-display text-[clamp(6rem,16vw,14rem)] font-bold leading-none text-transparent [-webkit-text-stroke:1px_rgba(155,234,255,0.10)]">{spokenItem.letter}</span>
          </article>
        ) : null}
      </div>
      <div
        aria-hidden={!intro}
        className={`pointer-events-none fixed inset-0 z-30 flex flex-col items-center justify-center bg-[#07101a] px-6 text-center transition-opacity duration-700 ${intro ? "opacity-100" : "opacity-0"}`}
      >
        <p className="font-display text-[clamp(.8rem,1.4vw,1.2rem)] font-medium tracking-[0.3em] text-[#9beaff]">MISSION &amp; VISION</p>
        <p className="mt-4 font-display text-[clamp(3rem,10vw,9rem)] font-bold leading-none tracking-[-0.045em] text-[#f4f2ec]">Driving Real Impact</p>
      </div>

      <div className="relative mx-auto flex min-h-full w-[92%] flex-col justify-center pb-32 pt-24 md:h-full md:w-[89%] md:py-[clamp(1rem,4vh,3rem)]">
        <p className="font-display text-[clamp(.68rem,min(1.35vw,2.2vh),1.65rem)] font-medium tracking-[0.09em] text-[#b8c0c3]">
          MISSION &amp; VISION
        </p>
        <h1 className="mt-[clamp(.25rem,.8vh,.5rem)] font-display text-[clamp(1.65rem,min(5vw,7vh),6rem)] font-bold leading-none tracking-[-0.045em]">
          Driving Real Impact
        </h1>
        <div className="mt-[clamp(.65rem,2vh,1.8rem)] h-px w-full bg-white/15">
          <div className="h-px w-[12%] bg-[#18bfe3]" />
        </div>

        <div className="mt-[clamp(.7rem,2vh,1.8rem)] grid shrink-0 grid-cols-1 gap-[clamp(.55rem,1.5vw,1.25rem)] md:grid-cols-2">
          {missionVisionItems.map((item, index) => (
            <article
              key={item.title}
              className="relative min-h-[clamp(9rem,25vh,18rem)] transition-[opacity,transform] duration-700 min-w-0 overflow-hidden rounded-[clamp(.8rem,1.6vw,1.75rem)] border border-[#9beaff]/20 bg-[linear-gradient(145deg,rgba(38,58,75,0.74),rgba(14,27,39,0.88))] px-[clamp(.7rem,6%,3rem)] py-[clamp(.7rem,2.4vh,2rem)] shadow-[0_24px_65px_rgba(0,0,0,0.22),inset_0_1px_0_rgba(255,255,255,0.04)]"
            >
              <div className="pointer-events-none absolute inset-x-10 top-0 h-px bg-[linear-gradient(90deg,transparent,rgba(155,234,255,0.72),transparent)]" />
              <span className="font-mono text-[clamp(.6rem,min(1vw,1.6vh),1.15rem)] font-bold tracking-[0.28em] text-[#18bfe3]">
                {item.number}
              </span>
              <h2 className="mt-[clamp(.35rem,1vh,.75rem)] font-display text-[clamp(1.15rem,min(3vw,4.5vh),3.7rem)] font-bold leading-none">
                {item.title}
              </h2>
              <div className="mt-[clamp(.55rem,2vh,1.5rem)] border-l-[clamp(1px,.22vw,3px)] border-[#18bfe3] pl-[clamp(.55rem,5%,1.5rem)]">
                <p className="relative z-10 max-w-[42rem] font-display text-base leading-[1.5] text-[#d0d8db] md:text-[clamp(.7rem,min(1.42vw,2.25vh),1.72rem)]">
                  {item.body}
                </p>
              </div>
              <span className="pointer-events-none absolute bottom-[-8%] right-[4%] font-display text-[clamp(5rem,min(16vw,24vh),18rem)] font-bold leading-none text-transparent [-webkit-text-stroke:1px_rgba(155,234,255,0.10)]">
                {item.letter}
              </span>
            </article>
          ))}
        </div>

        <div className="relative mt-[clamp(.6rem,1.7vh,1.35rem)] shrink-0 overflow-hidden rounded-[clamp(.75rem,1.3vw,1rem)] border border-[#9beaff]/20 bg-[#071426]/72 px-[clamp(.75rem,3.3%,2.5rem)] py-[clamp(.55rem,1.4vh,1.2rem)] shadow-[0_18px_50px_rgba(0,0,0,0.2)] before:absolute before:inset-y-0 before:left-0 before:w-1 before:bg-[#18bfe3]">
          <p className="font-mono text-[clamp(.58rem,min(.9vw,1.5vh),1rem)] font-bold tracking-[0.25em] text-[#18bfe3]">
            VIRAL FUSION
          </p>
          <p className="mt-[clamp(.25rem,.7vh,.5rem)] font-display text-[clamp(.72rem,min(1.55vw,2.3vh),1.9rem)] font-semibold leading-[1.3]">
            Productizing technology, trust, and public will into systemic reform.
          </p>
        </div>
      </div>
    </section>
  );
}

function SimpleRepublicSlide() {
  return (
    <section className="relative flex h-full w-full items-center justify-center overflow-hidden text-white">
      <Image
        src="/mainslides/BG5.jpg"
        alt="American flag framed by a civic technology interface"
        fill
        priority
        sizes="100vw"
        unoptimized
        className="object-cover opacity-70"
      />
      <div className="absolute inset-0 bg-black/5" />

      <div className="relative z-10 mx-auto w-[90%] text-center drop-shadow-[0_8px_24px_rgba(0,0,0,0.65)]">
        <p className="font-display text-[clamp(1.15rem,2.35vw,2.8rem)] font-medium text-white/90">
          We keep it simple:
        </p>
        <h1 className="mt-[2%] text-balance font-display text-[clamp(1.6rem,3.2vw,3.85rem)] font-bold leading-tight tracking-[-0.035em]">
          Connectivity. Tools. Uncompromised Decision-Making.
        </h1>
        <p className="mt-[2.2%] font-display text-[clamp(1.1rem,2.45vw,2.95rem)] font-medium text-white/92">
          A stronger Republic—powered by proof, voice, and action.
        </p>
      </div>
    </section>
  );
}

const problemTiers = [
  ["Public Safety & Justice"],
  ["Housing & Homelessness", "Education & Workforce Dev"],
  ["Economy, Jobs & Business", "Healthcare & Mental Health", "Infrastructure & Transport"],
  [
    "Energy, Water & Environment",
    "Fiscal Responsibility & Budget",
    "Governance & Accountability",
  ],
  [
    "Technology, Innovation, Privacy & Cybersecurity",
    "Civil Rights & Quality of Life",
    "Immigration & Border",
    "Civic OS / Platform / Controls",
  ],
] as const;

function ProblemsPyramidSlide() {
  return (
    <section className="presentation-scroll relative h-full w-full overflow-x-hidden overflow-y-auto text-[#f7f8f8] md:overflow-hidden">

      <div className="relative mx-auto flex min-h-full w-[89%] flex-col justify-center gap-7 pb-32 pt-24 md:grid md:h-full md:grid-cols-[29%_1fr] md:items-center md:gap-[5%] md:py-[7%]">
        <div className="flex min-h-0 min-w-0 flex-col justify-center">
          <p className="font-display text-[clamp(.82rem,1.4vw,1.65rem)] text-[#b8c0c3]">The Problems</p>
          <h1 className="mt-2 font-display text-[clamp(2.15rem,4.15vw,5.1rem)] font-bold leading-[.94] tracking-[-0.05em]">
            We’re Solving
          </h1>
          <div className="mt-[7%] h-px w-24 bg-[linear-gradient(90deg,#01c7f3,transparent)]" />
          <figure className="relative mt-[7%] hidden h-[42vh] min-h-[12rem] max-h-[24rem] w-full overflow-hidden rounded-[clamp(1rem,2vw,2rem)] border border-[#9beaff]/20 bg-[#07111c] shadow-[0_25px_70px_rgba(5,20,30,0.28)] md:block">
            <Image
              src="/mainslides/assets/ai-technology-unsplash.jpg"
              alt="Blue neon technology hardware"
              fill
              priority
              sizes="32vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(4,15,24,0.02),rgba(4,15,24,0.42))]" />
          </figure>
        </div>

        <div className="relative flex w-full min-h-0 min-w-0 flex-col justify-center">
          <div className="pointer-events-none absolute bottom-[3%] left-1/2 h-[94%] w-[94%] -translate-x-1/2 bg-[linear-gradient(180deg,rgba(1,199,243,0.025),rgba(1,199,243,0.12))] [clip-path:polygon(50%_0,100%_100%,0_100%)]" />
          <div className="relative z-10 flex flex-col gap-[clamp(.4rem,1vh,.85rem)]">
            {problemTiers.map((tier, tierIndex) => (
              <div
                key={tier.join("-")}
                className={`mx-auto grid w-full gap-2 md:w-[var(--tier-width)] md:gap-[1.7%] md:[grid-template-columns:var(--tier-columns)] ${tier.length === 1 ? "grid-cols-1" : "grid-cols-2"}`}
                style={{
                  "--tier-columns": `repeat(${tier.length}, minmax(0, 1fr))`,
                  "--tier-width": `${42 + tierIndex * 14.5}%`,
                } as CSSProperties}
              >
                {tier.map((label, itemIndex) => (
                  <div
                    key={label}
                    className="pyramid-item-reveal flex min-h-[clamp(3.6rem,8.3vh,6.25rem)] items-center justify-center rounded-[clamp(.6rem,1vw,1rem)] border border-[#5b6d73]/55 bg-[#091114]/82 px-[4%] py-3 text-center font-display text-[.85rem] font-medium leading-[1.3] text-[#f2f5f5] shadow-[0_10px_28px_rgba(0,0,0,0.18)] backdrop-blur-sm md:text-[clamp(.65rem,1.04vw,1.25rem)]"
                    style={{
                      animationDelay: `${(problemTiers.slice(0, tierIndex).reduce((count, row) => count + row.length, 0) + itemIndex) * 170}ms`,
                    }}
                  >
                    {label}
                  </div>
                ))}
              </div>
            ))}
          </div>
          <div className="pyramid-base-reveal relative z-10 mx-auto mt-[clamp(.5rem,1.1vh,.95rem)] flex min-h-[clamp(3.2rem,6.5vh,5rem)] w-[96%] flex-col items-center justify-center gap-2 border-t border-[#18bfe3]/35 bg-[#071012]/85 px-4 py-3 text-center font-display text-[#c4ced1]">
            <p className="text-[clamp(.65rem,1.12vw,1.35rem)] font-bold tracking-[0.32em]">
              TECHNOCRATIC NATIONALISM
            </p>
            <p className="text-[clamp(.65rem,.95vw,1.15rem)] font-medium leading-tight text-[#b9f2ff]">
              Technology in service of citizen sovereignty.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

type ArchitectureNarrativeSlideProps = {
  eyebrow?: string;
  title: string;
  sectionTitle: string;
  points: readonly (string | { title: string; emphasis: string; description: string })[];
  pointsLayout?: "rows" | "columns";
  connector?: string;
  takeawayLabel: string;
  takeaway: string;
  videoEmbedUrl?: string;
  onOpenVideo?: (videoEmbedUrl: string) => void;
};

function ArchitectureNarrativeSlide({
  eyebrow = "Core OS Architecture",
  title,
  sectionTitle,
  points,
  pointsLayout = "rows",
  connector,
  takeawayLabel,
  takeaway,
  videoEmbedUrl,
  onOpenVideo,
}: ArchitectureNarrativeSlideProps) {
  return (
    <section className="presentation-scroll relative h-full w-full overflow-y-auto text-[#f7f8f8] md:overflow-hidden">

      <div className="relative mx-auto flex min-h-full w-[92%] flex-col py-[clamp(1rem,4vh,3rem)] md:h-full md:w-[89%] md:justify-center">
        <p className="font-display text-[clamp(.7rem,min(1.25vw,2.2vh),1.45rem)] font-medium tracking-[0.08em] text-[#aebcc2]">
          {eyebrow}
        </p>
        <h1 className="mt-[clamp(.25rem,1vh,.5rem)] max-w-[96%] font-display text-[clamp(1.65rem,min(4.6vw,7vh),5.6rem)] font-bold leading-[.96] tracking-[-0.045em]">
          {title}
        </h1>
        <div className="mt-[clamp(.6rem,2vh,1.8rem)] h-px w-full bg-white/15">
          <div className="h-px w-[12%] bg-[#18bfe3]" />
        </div>

        <article className="relative mt-[clamp(.7rem,2.2vh,1.6rem)] shrink-0 overflow-hidden rounded-[clamp(.85rem,1.7vw,1.9rem)] border border-[#9beaff]/20 bg-[linear-gradient(145deg,rgba(38,58,75,0.72),rgba(14,27,39,0.9))] px-[clamp(.8rem,3.2%,2.5rem)] py-[clamp(.75rem,2.2vh,2rem)] shadow-[0_28px_75px_rgba(0,0,0,0.24),inset_0_1px_0_rgba(255,255,255,0.04)]">
          <div className="pointer-events-none absolute inset-x-16 top-0 h-px bg-[linear-gradient(90deg,transparent,rgba(155,234,255,0.72),transparent)]" />
          <h2 className="font-display text-[clamp(1rem,min(1.8vw,3vh),2.2rem)] font-semibold leading-tight text-[#eaf2f4]">
            {sectionTitle}
          </h2>

          <div className={`mt-[clamp(.55rem,1.7vh,1.25rem)] ${pointsLayout === "columns" ? "grid gap-[clamp(.75rem,2vw,1.5rem)] md:grid-cols-2" : "divide-y divide-white/10 border-y border-white/10"}`}>
            {points.map((point, index) => (
              <div
                key={typeof point === "string" ? point : point.title}
                className={`grid min-w-0 grid-cols-[clamp(2.4rem,5vw,4.5rem)_1fr] items-start gap-[clamp(.5rem,1.5vw,1.4rem)] py-[clamp(.55rem,1.35vh,1rem)] ${pointsLayout === "columns" ? "border-y border-white/10" : ""}`}
              >
                <span className="font-mono text-[clamp(.62rem,min(.9vw,1.6vh),1rem)] font-bold tracking-[0.2em] text-[#18bfe3]">
                  {String(index + 1).padStart(2, "0")}
                </span>
                {typeof point === "string" ? (
                  <p className="font-display text-[clamp(.74rem,min(1.18vw,1.95vh),1.4rem)] leading-[1.3] text-[#d2dde1]">
                    {point}
                  </p>
                ) : (
                  <div className="min-w-0 font-display">
                    <h3 className="text-[clamp(.85rem,min(1.5vw,2.5vh),1.8rem)] font-semibold leading-tight text-[#eaf2f4]">
                      {point.title}
                    </h3>
                    <p className="mt-2 font-mono text-[clamp(.6rem,min(.85vw,1.45vh),1rem)] font-bold tracking-[0.16em] text-[#18bfe3]">
                      {point.emphasis}
                    </p>
                    <p className="mt-2 text-[clamp(.74rem,min(1.18vw,1.95vh),1.4rem)] leading-[1.3] text-[#d2dde1]">
                      {point.description}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
          {connector ? (
            <div className="mt-[clamp(.55rem,1.7vh,1.25rem)] text-center">
              <div aria-hidden="true" className="mx-auto hidden w-[52%] md:block">
                <div className="h-3 border-x border-b border-[#18bfe3]/45" />
                <div className="mx-auto h-3 w-px bg-[#18bfe3]/45" />
              </div>
              <p className="text-balance font-mono text-[clamp(.65rem,min(1vw,1.7vh),1.15rem)] font-bold leading-tight tracking-[0.12em] text-[#b9f2ff]">
                {connector}
              </p>
            </div>
          ) : null}
        </article>

        <div className="relative mt-[clamp(.7rem,2.2vh,1.6rem)] shrink-0 overflow-hidden rounded-[clamp(.8rem,1.3vw,1rem)] border border-[#9beaff]/20 bg-[#071426]/78 px-[clamp(.8rem,3.2%,2.5rem)] py-[clamp(.65rem,1.5vh,1.25rem)] shadow-[0_18px_50px_rgba(0,0,0,0.2)] before:absolute before:inset-y-0 before:left-0 before:w-1 before:bg-[#18bfe3]">
          <p className="font-mono text-[clamp(.58rem,min(.8vw,1.4vh),.9rem)] font-bold tracking-[0.22em] text-[#18bfe3]">
            {takeawayLabel.toUpperCase()}
          </p>
          <p className="mt-[clamp(.3rem,.7vh,.5rem)] font-display text-[clamp(.74rem,min(1.22vw,2vh),1.48rem)] leading-[1.32] text-[#e2e9eb]">
            {takeaway}
          </p>
        </div>

        {videoEmbedUrl && onOpenVideo ? (
          <div className="mt-[clamp(.6rem,1.5vh,1.15rem)] flex shrink-0 justify-start">
            <button
              type="button"
              aria-label="Play strategic alliance video"
              onClick={() => onOpenVideo(videoEmbedUrl)}
              onKeyDown={(event) => event.stopPropagation()}
              className="flex h-11 items-center gap-2 rounded-full border border-[#9beaff]/45 bg-[#071426]/90 px-4 text-white shadow-[0_14px_34px_rgba(0,0,0,0.34)] backdrop-blur-md transition-all hover:-translate-y-0.5 hover:border-[#9beaff] focus:outline-none focus:ring-2 focus:ring-[#9beaff]"
            >
              <Play className="h-4 w-4" fill="currentColor" strokeWidth={1.8} />
              <span className="text-xs font-semibold uppercase tracking-[0.15em]">Play Video</span>
            </button>
          </div>
        ) : null}
      </div>
    </section>
  );
}

function CivicOperatingSystemSlide() {
  return (
    <ArchitectureNarrativeSlide
      title="Authenticating the Future of Representation"
      sectionTitle="Phase One — A Civic Operating System That…"
      points={[
        "Verifies citizens and captures real-time sentiment.",
        "Anchors that signal on-chain as tamper-evident proof of public demand.",
        "Converts public will into lawful action—petitions, recalls, referenda, and coordinated campaigns—executed fast and cost-effectively.",
      ]}
      takeawayLabel="Outcome"
      takeaway="Paper record + secure digital verification + independent audit = verifiable election integrity."
    />
  );
}

function CivicConnectivitySlide() {
  return (
    <ArchitectureNarrativeSlide
      eyebrow="Physical Infrastructure"
      title="Hard-Wired Civic Connectivity"
      sectionTitle="Anchoring the Digital Pulse into Physical Assets"
      points={[
        "AI-enabled technology anchors civic engagement in high-traffic public infrastructure—powering citizen-first media and scalable revenue verticals.",
        "Owning the physical infrastructure gives us control over distribution, integration, and the citizen experience.",
        "A high-margin data and advertising rail generates recurring revenue while providing a critical public service.",
      ]}
      takeawayLabel="The Goal"
      takeaway="Create a permanent physical foundation for civic participation—distributed, commercially sustainable, and resilient."
    />
  );
}

function StrategicAllianceSlide({
  videoEmbedUrl,
  onOpenVideo,
}: {
  videoEmbedUrl?: string;
  onOpenVideo?: (videoEmbedUrl: string) => void;
}) {
  return (
    <ArchitectureNarrativeSlide
      title="The Strategic Alliance"
      sectionTitle="A Global Distribution Pathway to Scale"
      pointsLayout="columns"
      points={[
        { title: "X / xAI", emphasis: "ACCELERATION", description: "Global distribution + AI intelligence." },
        { title: "SOVEREIGN PARALLEL NETWORK", emphasis: "RESILIENCE", description: "Independent continuity + verification." },
      ]}
      connector="TOGETHER: SCALE WITHOUT DEPENDENCY"
      takeawayLabel="The Bottom Line"
      takeaway="A pathway from verified public participation to lawful action—built for digital-age speed, global scale, and resilient continuity."
      videoEmbedUrl={videoEmbedUrl}
      onOpenVideo={onOpenVideo}
    />
  );
}

function GirlPage() {
  return (
    <section className="fixed inset-0 overflow-hidden bg-black">
      <article className="h-full w-full">
        <div className="relative h-full w-full">
          <Image
            src="/girlchild.webp"
            alt="Portrait of a young girl"
            fill
            sizes="(min-width: 1280px) 80vw, 92vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,17,34,0.08),rgba(8,17,34,0.22)_46%,rgba(5,10,20,0.78)_100%)]" />
          <div className="absolute inset-x-0 bottom-0 px-6 pb-24 pt-24 text-center sm:px-10 sm:pb-28">
            <p className="font-display text-[2.3rem] leading-[1.15] text-white drop-shadow-[0_10px_24px_rgba(0,0,0,0.5)] sm:text-[3.1rem]">
              Good intentions do not stop predators.
              <br />
              Only uncompromising laws will.
            </p>
          </div>
        </div>
      </article>
    </section>
  );
}

// 11.19.26 (Physical Infrastructure): George's gas station footage, opened as soon as Colin finishes
// "Here's a glimpse of George's vision." Colin continues when it ends (or is closed).
const GAS_STATION_VIDEO_URL =
  "https://player.vimeo.com/video/1208158930?h=84c1408dc2&badge=0&autopause=0&player_id=gas-station&app_id=58479&autoplay=1&api=1";

// 11.20.26: the Competition for Power video closes on its own too, so the pie chart and George follow it.
const AUTO_CLOSE_VIDEO_URLS = new Set([GAS_STATION_VIDEO_URL, LONG_GAME_VIDEO_URL, BENEATH_NOISE_POWER_VIDEO_URL]);

function GasStationVideoAutoOpen({ onOpenVideo }: { onOpenVideo: (url: string) => void }) {
  useVoiceoverEnded("/voices/colin-2611/c22g.mp3", () => onOpenVideo(GAS_STATION_VIDEO_URL));
  return null;
}

// 11.17.26 (Five Pillars): bring back "The people demand something better." and fade it out
// as Colin begins ("If citizens are going to meaningfully shape what comes next…").
function FivePillarsLeadIn() {
  const position = useVoiceoverPosition();
  if (position?.src !== "/voices/colin-2611/c18.mp3") return null;
  const opacity = Math.max(0, Math.min(1, 1 - (position.time - 0.8) / 2.6));
  // 11.18.26: then "High Level Overview" on screen; it fades as George begins and the Five Pillars creative appears.
  if (opacity <= 0) {
    if (position.time < 4.0) return null;
    return (
      <div className="pointer-events-none fixed inset-0 z-20 flex items-center justify-center bg-[#07101a]/85 backdrop-blur-sm motion-safe:animate-[fadeIn_.6s_ease-out]">
        <div className="text-center">
          <p className="text-[0.72rem] font-semibold uppercase tracking-[0.34em] text-[#9beaff] sm:text-xs">The Blueprint</p>
          <p className="mt-4 font-display text-[clamp(2.4rem,6.4vw,6rem)] font-semibold leading-none tracking-[-0.035em] text-[#f4f2ec]">High Level Overview</p>
        </div>
      </div>
    );
  }
  return (
    <div className="pointer-events-none fixed inset-0 z-20" style={{ opacity }}>
      <MagaPage />
    </div>
  );
}

function MagaPage() {
  return (
    <section className="fixed inset-0 overflow-hidden bg-black">
      <article className="h-full w-full">
        <div className="relative h-full w-full">
          <Image
            src="/maga.png"
            alt="Creative showing the division between MAGA and the Democratic Party"
            fill
            sizes="(min-width: 1280px) 80vw, 92vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,17,34,0.1),rgba(8,17,34,0.18)_38%,rgba(5,10,20,0.72)_100%)]" />
          <div className="absolute inset-x-0 bottom-0 px-6 pb-24 pt-24 text-center sm:px-10 sm:pb-28">
            <p className="font-display text-[2.3rem] leading-[1.15] text-white drop-shadow-[0_10px_24px_rgba(0,0,0,0.5)] sm:text-[3.1rem]">
              The people demand something better.
            </p>
          </div>
        </div>
      </article>
    </section>
  );
}

function ManifestoStatementsPage() {
  return (
    <section className="relative flex h-full min-h-full items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_50%_-10%,rgba(49,76,99,0.58),transparent_42%),linear-gradient(145deg,#101b26_0%,#142330_48%,#0e1822_100%)] px-[5%] py-10">
      <Image
        src="/america-first-blueprint-v2.png"
        alt="A blueprint-inspired vision of American civic institutions, infrastructure, and precision machinery"
        fill
        sizes="100vw"
        className="object-cover opacity-[0.24]"
      />
      <div className="pointer-events-none absolute inset-0 opacity-25 [background-image:linear-gradient(rgba(184,203,218,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(184,203,218,0.1)_1px,transparent_1px)] [background-position:center_center] [background-size:28px_28px]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(5,18,36,0.08),rgba(5,14,28,0.22)_75%)]" />

      <article className="relative mx-auto w-full max-w-5xl px-7 py-9 text-center sm:px-12 sm:py-12">
        <h1 className={`${slideTitleTypography} text-[#f4f2ec]`}>
          America First Blueprint
        </h1>
        <div className="mx-auto mt-7 h-px w-36 bg-[linear-gradient(90deg,transparent,rgba(155,234,255,0.9),transparent)]" />
        <p className="mx-auto mt-7 max-w-4xl text-[1.15rem] leading-relaxed text-[#d8edf6] sm:text-[1.45rem]">
          <span aria-hidden="true">• </span>
          <ManifestoStatementText />
        </p>
      </article>
    </section>
  );
}

function PromisePage() {
  return (
    <section className="relative flex h-full flex-col overflow-hidden py-6">
      <BackgroundVoiceoverButton
        src="/voices/ThePromise.mp3"
        label="The Promise voiceover"
      />

      <div className="flex min-h-0 flex-1 flex-col items-center justify-center">
        <header className="mx-auto max-w-4xl shrink-0 text-center">
          <h1 className={`${slideTitleTypography} text-[#f4f2ec]`}>
            The Promise
          </h1>
          <div className="mx-auto mt-6 h-px w-40 bg-[linear-gradient(90deg,transparent,rgba(1,199,243,0.78),transparent)]" />
        </header>

        <article className="relative mx-auto mt-6 w-full max-w-7xl shrink-0 overflow-hidden rounded-[2.35rem] bg-[linear-gradient(145deg,rgba(38,58,75,0.96),rgba(20,35,48,0.98)_46%,rgba(14,27,39,0.98))] shadow-[0_38px_100px_rgba(0,0,0,0.34),inset_0_1px_0_rgba(255,255,255,0.04)]">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_10%_0%,rgba(143,168,189,0.14),transparent_30%),radial-gradient(circle_at_90%_100%,rgba(1,199,243,0.11),transparent_30%),linear-gradient(115deg,rgba(255,255,255,0.04),transparent_28%,transparent_72%,rgba(1,199,243,0.035))]" />
          <div className="pointer-events-none absolute inset-x-20 top-0 h-px bg-[linear-gradient(90deg,transparent,rgba(155,234,255,0.88),transparent)]" />
          <div className="pointer-events-none absolute inset-x-28 bottom-0 h-px bg-[linear-gradient(90deg,transparent,rgba(143,168,189,0.32),transparent)]" />
          <div className="pointer-events-none absolute -left-px top-16 h-24 w-px bg-gradient-to-b from-transparent via-[#01c7f3]/42 to-transparent" />
          <div className="pointer-events-none absolute -right-px bottom-16 h-24 w-px bg-gradient-to-b from-transparent via-[#8fa8bd]/35 to-transparent" />

          <div className="relative grid md:grid-cols-3">
            {promiseItems.map((item, index) => {
              return (
                <section
                  key={item.title}
                  className={`relative flex min-h-[11rem] flex-col justify-between px-6 py-5 sm:px-8 sm:py-6 lg:px-10 ${
                    index > 0 ? "border-t border-white/10 md:border-l md:border-t-0" : ""
                  }`}
                >
                  <div className="flex items-start justify-end">
                    <span className="font-display text-4xl leading-none text-[#8fa8bd]/30">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <div className="mt-4 max-w-sm">
                    <h2 className="font-display text-[2rem] font-semibold leading-[0.98] text-[#f4f2ec] sm:text-[2.3rem] lg:text-[2.55rem]">
                      {item.title}
                    </h2>
                  </div>
                </section>
              );
            })}
          </div>
        </article>
      </div>

      <div className="mx-auto w-full max-w-7xl shrink-0 pb-1">
        <div className="mx-auto max-w-4xl space-y-1.5 rounded-[1.1rem] border border-white/10 bg-[#0f1d2a]/55 px-5 py-3">
          {promiseNotes.map((note) => (
            <p
              key={note}
              className="text-[0.78rem] leading-snug text-[#d8edf6]/75 sm:text-[0.82rem]"
            >
              {note}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}

function PlaceholderCtaPage() {
  return (
    <section className="flex min-h-full items-center justify-center py-8">
      <article className="relative w-full max-w-4xl overflow-hidden rounded-[2rem] border border-white/80 bg-[linear-gradient(145deg,rgba(255,255,255,0.96),rgba(230,236,243,0.9))] px-8 py-12 text-center shadow-[0_24px_60px_rgba(59,88,129,0.14)] sm:px-12 sm:py-16">
        <div className="pointer-events-none absolute inset-x-10 top-0 h-24 bg-gradient-to-r from-transparent via-white/65 to-transparent blur-2xl" />
        <p className="text-[0.78rem] font-semibold uppercase tracking-[0.28em] text-graphite">
          CTA
        </p>
        <h2 className="mt-5 font-display text-4xl leading-[0.95] text-ink sm:text-5xl">
          Call to action
        </h2>
        <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-graphite sm:text-lg">
          We will add content here later.
        </p>
      </article>
    </section>
  );
}

// 11.16.26: each agenda section lights up as Colin introduces it ("The Landscape" 1.3s,
// "The Architecture" 9.9s, "The Alliance" 18.5s, "The Musk Conversation" 24.4s into c06).
const AGENDA_INTRO_TRACK = "/voices/colin-2611/c06a.mp3";
const AGENDA_TRACK = "/voices/colin-2611/c06.mp3";
const AGENDA_MARKS = [1.3, 9.9, 18.5, 24.4];

function AgendaPage() {
  const position = useVoiceoverPosition();
  // -1: before Colin reaches the first section; null: not narrating, show every section
  const active =
    position?.src === AGENDA_INTRO_TRACK
      ? -1
      : position?.src === AGENDA_TRACK
        ? AGENDA_MARKS.filter((mark) => position.time >= mark).length - 1
        : null;
  return (
    <section className="flex h-full flex-col items-center justify-center text-center">
      <header className="mx-auto max-w-3xl">
        <h1 className={`${slideTitleTypography} text-[#f4f2ec]`}>
          Our Agenda
        </h1>
        <div className="mx-auto mt-4 h-px w-40 bg-[linear-gradient(90deg,transparent,rgba(1,199,243,0.78),transparent)]" />
      </header>

      <div className="relative mt-10 w-full max-w-3xl overflow-hidden rounded-[2rem] bg-[linear-gradient(145deg,rgba(38,58,75,0.94),rgba(20,35,48,0.97)_50%,rgba(14,27,39,0.97))] px-6 py-3 text-left shadow-[0_34px_90px_rgba(0,0,0,0.32),inset_0_1px_0_rgba(255,255,255,0.04)] sm:px-10 sm:py-4">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_-30%,rgba(1,199,243,0.15),transparent_45%),linear-gradient(115deg,rgba(255,255,255,0.04),transparent_30%,transparent_70%,rgba(1,199,243,0.035))]" />
        <div className="pointer-events-none absolute inset-x-20 top-0 h-px bg-[linear-gradient(90deg,transparent,rgba(155,234,255,0.82),transparent)]" />
        <div className="pointer-events-none absolute -left-px top-8 h-16 w-px bg-gradient-to-b from-transparent via-[#01c7f3]/42 to-transparent" />
        <div className="pointer-events-none absolute -right-px bottom-8 h-16 w-px bg-gradient-to-b from-transparent via-[#8fa8bd]/35 to-transparent" />
        <div className="relative">
          <ol className="divide-y divide-[rgba(155,234,255,0.1)]">
            {agendaItems.map((item, index) => (
              <li
                key={item.title}
                className="relative grid grid-cols-[2.5rem_1fr] items-baseline gap-4 py-4 transition-[opacity,transform] duration-700 sm:grid-cols-[3rem_1fr] sm:gap-6 sm:py-5"
                style={active === null ? undefined : { opacity: index === active ? 1 : index < active ? 0.55 : 0.22, transform: index === active ? "translateX(0.4rem)" : undefined }}
              >
                {active === index ? (
                  <span aria-hidden="true" className="absolute -left-6 top-1/2 h-10 w-[3px] -translate-y-1/2 rounded-full bg-[#01c7f3] shadow-[0_0_18px_rgba(1,199,243,0.8)] sm:-left-10" />
                ) : null}
                <span className="font-display text-sm font-semibold tabular-nums tracking-[0.12em] text-[#01c7f3]/80 sm:text-base">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <p className="font-display text-[1.25rem] font-medium leading-tight tracking-[-0.01em] text-[#f4f2ec] sm:text-[1.5rem] lg:text-[1.65rem]">
                    {item.title}
                  </p>
                  <p className="mt-1.5 text-[0.82rem] leading-relaxed text-[#93a8b6] sm:text-[0.92rem]">
                    {item.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

function VoiceoverPlayer({
  src,
  eyebrow,
  title,
}: {
  src: string;
  eyebrow: string;
  title: string;
}) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const visualizerCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const audioSourceRef = useRef<MediaElementAudioSourceNode | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  useEffect(() => pauseWhenAnotherAudioStarts(audioRef), []);

  const initializeAudioVisualizer = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (!audioContextRef.current) {
      const audioContext = new AudioContext();
      const analyser = audioContext.createAnalyser();
      const source = audioContext.createMediaElementSource(audio);

      analyser.fftSize = 128;
      analyser.smoothingTimeConstant = 0.82;
      source.connect(analyser);
      analyser.connect(audioContext.destination);

      audioContextRef.current = audioContext;
      analyserRef.current = analyser;
      audioSourceRef.current = source;
    }

    if (audioContextRef.current.state === "suspended") {
      await audioContextRef.current.resume();
    }
  };

  useEffect(() => {
    const canvas = visualizerCanvasRef.current;
    const canvasContext = canvas?.getContext("2d");
    if (!canvas || !canvasContext) return;

    const frequencyData = new Uint8Array(64);
    let animationFrame = 0;

    const drawVisualizer = () => {
      const bounds = canvas.getBoundingClientRect();
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
      const pixelWidth = Math.max(1, Math.round(bounds.width * pixelRatio));
      const pixelHeight = Math.max(1, Math.round(bounds.height * pixelRatio));

      if (canvas.width !== pixelWidth || canvas.height !== pixelHeight) {
        canvas.width = pixelWidth;
        canvas.height = pixelHeight;
      }

      canvasContext.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
      canvasContext.clearRect(0, 0, bounds.width, bounds.height);

      const analyser = analyserRef.current;
      if (analyser) {
        analyser.getByteFrequencyData(frequencyData);
      } else {
        frequencyData.fill(0);
      }

      const barCount = 42;
      const gap = 2.5;
      const barWidth = Math.max(1.5, (bounds.width - gap * (barCount - 1)) / barCount);
      const centerY = bounds.height / 2;
      const maxBarHeight = bounds.height * 0.78;
      const gradient = canvasContext.createLinearGradient(0, 0, bounds.width, 0);
      gradient.addColorStop(0, "rgba(91, 176, 211, 0.5)");
      gradient.addColorStop(0.48, "rgba(155, 234, 255, 0.98)");
      gradient.addColorStop(1, "rgba(1, 199, 243, 0.58)");
      canvasContext.fillStyle = gradient;
      canvasContext.globalAlpha = isPlaying ? 1 : 0.42;

      for (let index = 0; index < barCount; index += 1) {
        const frequencyIndex = Math.min(
          frequencyData.length - 1,
          Math.floor((index / barCount) * frequencyData.length * 0.72),
        );
        const frequencyLevel = frequencyData[frequencyIndex] / 255;
        const idleLevel = 0.055 + Math.sin(index * 0.72) * 0.018;
        const level = isPlaying ? Math.max(0.07, frequencyLevel) : idleLevel;
        const barHeight = Math.max(2, maxBarHeight * level);
        const x = index * (barWidth + gap);

        canvasContext.fillRect(x, centerY - barHeight / 2, barWidth, barHeight);
      }

      canvasContext.globalAlpha = 1;
      animationFrame = window.requestAnimationFrame(drawVisualizer);
    };

    drawVisualizer();
    return () => window.cancelAnimationFrame(animationFrame);
  }, [isPlaying, src]);

  useEffect(() => {
    return () => {
      audioSourceRef.current?.disconnect();
      analyserRef.current?.disconnect();

      const audioContext = audioContextRef.current;
      if (audioContext && audioContext.state !== "closed") {
        void audioContext.close();
      }
    };
  }, []);

  const toggleVoiceover = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
      return;
    }

    claimExclusiveAudioPlayback(audio);

    try {
      await initializeAudioVisualizer();
    } catch {
      // Keep voiceover playback available if Web Audio is unavailable.
    }

    try {
      await audio.play();
      setIsPlaying(true);
    } catch {
      setIsPlaying(false);
    }
  };

  const seekVoiceover = (value: string) => {
    const audio = audioRef.current;
    const nextTime = Number(value);

    if (!audio || !Number.isFinite(nextTime)) return;

    audio.currentTime = nextTime;
    setCurrentTime(nextTime);
  };

  return (
    <div className="w-full">
      <div className="relative overflow-hidden rounded-[1.7rem] border border-[#01c7f3]/45 bg-[linear-gradient(145deg,rgba(15,29,42,0.92),rgba(10,20,31,0.96))] p-4 text-left shadow-[0_18px_48px_rgba(0,0,0,0.3),inset_0_1px_0_rgba(255,255,255,0.05)] backdrop-blur-sm sm:p-5">
        <div className="pointer-events-none absolute inset-x-8 top-0 h-px bg-[linear-gradient(90deg,transparent,rgba(155,234,255,0.9),transparent)]" />
        <div className="relative flex items-center gap-4">
          <button
            type="button"
            aria-label={isPlaying ? `Pause ${title} voiceover` : `Play ${title} voiceover`}
            onClick={toggleVoiceover}
            className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-[#01c7f3]/65 bg-[#15283a] text-[#b9f2ff] shadow-[0_14px_34px_rgba(0,0,0,0.28)] transition-all hover:-translate-y-0.5 hover:border-[#01c7f3] hover:bg-[#1a3349]"
          >
            {isPlaying ? (
              <Pause className="h-5 w-5" strokeWidth={2.4} />
            ) : (
              <Play className="ml-0.5 h-5 w-5" strokeWidth={2.4} />
            )}
          </button>

          <div className="min-w-0 flex-1">
            <div className="flex items-center justify-between gap-4">
              <div className="min-w-0">
                <p className="text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-[#8ecfe1]">
                  {eyebrow}
                </p>
                <p className="mt-1 truncate font-display text-[1.35rem] leading-none text-[#f4f2ec]">
                  {title}
                </p>
              </div>
              <Volume2 className="hidden h-5 w-5 shrink-0 text-[#8fa8bd] sm:block" strokeWidth={2.1} />
            </div>

            <div className="mt-4">
              <div className="relative mb-3 h-12 overflow-hidden rounded-xl border border-[#01c7f3]/20 bg-[linear-gradient(180deg,rgba(1,199,243,0.055),rgba(4,13,22,0.36))] px-2">
                <div className="pointer-events-none absolute inset-x-3 top-1/2 h-px bg-[#9beaff]/10" />
                <canvas
                  ref={visualizerCanvasRef}
                  aria-hidden="true"
                  className="relative h-full w-full"
                />
              </div>
              <input
                type="range"
                aria-label={`${title} voiceover progress`}
                min="0"
                max={duration || 0}
                step="0.1"
                value={Math.min(currentTime, duration || currentTime)}
                onChange={(event) => seekVoiceover(event.target.value)}
                className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-[#274257] accent-[#01c7f3]"
              />
              <div className="mt-2 flex items-center justify-between font-mono text-[0.72rem] text-[#8fa8bd]">
                <span>{formatAudioTime(currentTime)}</span>
                <span>{formatAudioTime(duration)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <audio
        ref={audioRef}
        src={src}
        preload="metadata"
        onDurationChange={(event) => setDuration(event.currentTarget.duration)}
        onEnded={() => {
          setIsPlaying(false);
          setCurrentTime(0);
        }}
        onLoadedMetadata={(event) => setDuration(event.currentTarget.duration)}
        onPause={() => setIsPlaying(false)}
        onPlay={(event) => {
          claimExclusiveAudioPlayback(event.currentTarget);
          setIsPlaying(true);
        }}
        onTimeUpdate={(event) => setCurrentTime(event.currentTarget.currentTime)}
      />
    </div>
  );
}

function SectionTitleSlide({
  title,
  voiceoverSrc,
  introVoiceoverSrc,
  bottomCopy,
}: {
  title: string;
  voiceoverSrc?: string;
  introVoiceoverSrc?: string;
  bottomCopy?: ReactNode;
}) {
  return (
    <section className="flex min-h-full flex-col justify-center py-6">
      {introVoiceoverSrc ? (
        <BackgroundVoiceoverButton
          src={introVoiceoverSrc}
          label={`${title} introduction`}
        />
      ) : null}
      <header className="mx-auto w-full max-w-4xl text-center">
        <h1 className={`${slideTitleTypography} text-[#f4f2ec]`}>
          {title}
        </h1>
        <div className="mx-auto mt-6 h-px w-40 bg-[linear-gradient(90deg,transparent,rgba(1,199,243,0.78),transparent)]" />

        {voiceoverSrc ? (
          <div className="mx-auto mt-9 w-full max-w-xl">
            <VoiceoverPlayer
              src={voiceoverSrc}
              eyebrow="Manifesto Preview"
              title="Project 2026"
            />
          </div>
        ) : null}
      </header>
      {bottomCopy ? (
        <div className="absolute inset-x-0 bottom-10 px-6 text-center sm:bottom-12">
          <div className="mx-auto max-w-xl text-[#c9dce7]">{bottomCopy}</div>
        </div>
      ) : null}
    </section>
  );
}

function ProblemsFocusSlide({ onOpenVideo }: { onOpenVideo: (url: string) => void }) {
  return (
    <section className="presentation-scroll flex h-full flex-col items-center justify-center overflow-y-auto px-6 py-24 text-center text-[#f4f2ec]">
      <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#9beaff]">The landscape, the players &amp; problems</p>
      <h1 className="mt-5 font-display text-[clamp(3rem,8vw,7.8rem)] font-semibold leading-none tracking-[-0.055em]">PROBLEMS</h1>
      <p className="mt-5 font-display text-[clamp(1.4rem,3vw,2.7rem)] text-[#c9dce7]">Insulation &amp; Noise</p>
      <button type="button" onClick={() => onOpenVideo("https://player.vimeo.com/video/1247282703?h=1a099cf015&badge=0&autopause=0&player_id=0&app_id=58479&autoplay=1")} className="mt-10 inline-flex min-h-12 items-center gap-3 rounded-full border border-[#9beaff]/40 bg-[#9beaff]/[0.08] px-6 py-3 text-sm font-semibold text-[#9beaff] transition-colors hover:bg-[#9beaff]/15 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9beaff]">
        <Play size={17} fill="currentColor" /> Watch Video <ArrowRight size={17} />
      </button>
    </section>
  );
}

function ChapterContext({ number, title, children }: { number: string; title: string; children: ReactNode }) {
  return (
    <section className="flex h-full min-h-0 flex-col">
      <header className="shrink-0 px-6 pt-8 text-center">
        <p className="text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-[#9beaff]">BENEATH THE NOISE // {number}</p>
        <h1 className="mt-2 font-display text-[clamp(1.2rem,2.5vw,2.4rem)] font-semibold leading-tight text-[#f4f2ec]">{title}</h1>
      </header>
      <div className="min-h-0 flex-1">{children}</div>
    </section>
  );
}

function ExecutionCallToActionSlide() {
  return (
    <section className="presentation-scroll flex h-full flex-col justify-center overflow-y-auto px-[7%] py-24 text-[#f4f2ec]">
      <div className="mx-auto w-full max-w-6xl">
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#9beaff]">FROM ANALYSIS TO EXECUTION</p>
        <h1 className="mt-6 max-w-4xl font-display text-[clamp(2.2rem,5.8vw,6rem)] font-semibold leading-[1.02] tracking-[-0.05em]">PROVE THE MODEL HERE.</h1>
        <p className="mt-7 max-w-4xl font-display text-[clamp(1.4rem,3vw,3rem)] font-medium leading-[1.12] tracking-[-0.035em] text-[#c9dce7]">CREATE DEMAND NATIONALLY.</p>
        <p className="mt-4 max-w-4xl font-display text-[clamp(1.4rem,3vw,3rem)] font-medium leading-[1.12] tracking-[-0.035em] text-[#9beaff]">EARN THE RIGHT TO SCALE GLOBALLY.</p>
        <div className="mt-10 h-px w-16 bg-[#9beaff]/50" />
      </div>
    </section>
  );
}

export function LibraryPage() {
  const [currentPage, setCurrentPage] = useState(0);
  const [activeVideoEmbedUrl, setActiveVideoEmbedUrl] = useState<string | null>(null);
  const [isVideoLoading, setIsVideoLoading] = useState(false);
  const [hasResolvedInitialHash, setHasResolvedInitialHash] = useState(false);
  const pageContainerRef = useRef<HTMLDivElement>(null);
  const videoTriggerRef = useRef<HTMLElement | null>(null);
  const closeVideoRef = useRef<HTMLButtonElement>(null);
  const videoPlayerRef = useRef<HTMLIFrameElement>(null);
  const totalPages = viralFusionDeck.length;
  const activeSlide = viralFusionDeck[currentPage];
  const isLightSlide = false;

  const openVideo = (url: string) => {
    videoTriggerRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    setIsVideoLoading(true);
    setActiveVideoEmbedUrl(url);
  };
  const closeVideo = () => {
    setActiveVideoEmbedUrl(null);
  };

  // Close these videos on their own when they finish, so the voiceover picks up straight away
  // (the gas station footage before Colin; 11.20.26: the Long Game video before George).
  useEffect(() => {
    if (!activeVideoEmbedUrl || !AUTO_CLOSE_VIDEO_URLS.has(activeVideoEmbedUrl)) return;
    const send = (method: string, value?: string) =>
      videoPlayerRef.current?.contentWindow?.postMessage(JSON.stringify(value ? { method, value } : { method }), "https://player.vimeo.com");
    const onMessage = (event: MessageEvent) => {
      if (event.origin !== "https://player.vimeo.com" || event.source !== videoPlayerRef.current?.contentWindow) return;
      let message = event.data;
      if (typeof message === "string") {
        try { message = JSON.parse(message); } catch { return; }
      }
      if (message?.event === "ready") { send("addEventListener", "ended"); send("addEventListener", "finish"); }
      if (message?.event === "ended" || message?.event === "finish") setActiveVideoEmbedUrl(null);
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [activeVideoEmbedUrl]);

  useEffect(() => {
    const applyHashPage = () => {
      const standaloneDestination = standaloneSlideDestination(window.location.hash);
      if (standaloneDestination) {
        window.location.replace(standaloneDestination);
        return;
      }
      const page = pageFromHash(window.location.hash);
      if (page !== null) setCurrentPage(page);
      setHasResolvedInitialHash(true);
    };
    applyHashPage();
    window.addEventListener("hashchange", applyHashPage);
    return () => window.removeEventListener("hashchange", applyHashPage);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target;
      if (activeVideoEmbedUrl) {
        if (event.key === "Escape") closeVideo();
        return;
      }
      if (target instanceof HTMLElement && (target.isContentEditable || target.closest("button, a, input, textarea, select, video, summary"))) return;
      if (["ArrowRight", "PageDown", " "].includes(event.key)) {
        event.preventDefault();
        setCurrentPage((page) => Math.min(page + 1, totalPages - 1));
      }
      if (["ArrowLeft", "PageUp"].includes(event.key)) {
        event.preventDefault();
        setCurrentPage((page) => Math.max(page - 1, 0));
      }
      if (event.key === "Home") { event.preventDefault(); setCurrentPage(0); }
      if (event.key === "End") { event.preventDefault(); setCurrentPage(totalPages - 1); }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeVideoEmbedUrl, totalPages]);

  useEffect(() => {
    pageContainerRef.current?.scrollTo({ top: 0 });
    if (!hasResolvedInitialHash || namedHashMatchesSlide(window.location.hash, activeSlide.id)) return;
    const hash = "#slide-" + activeSlide.id;
    if (window.location.hash !== hash) window.history.replaceState(null, "", hash);
  }, [currentPage, hasResolvedInitialHash, activeSlide.id]);

  // VF_Pres_11.18.26 Slide 14: "Operation System" holds, then moves into Viral Fusion and its voiceover.
  // 11.20.26: the title moves left, fades and turns into Viral Fusion (3 seconds) before the deck moves on.
  useEffect(() => {
    if (activeSlide.id !== "operating-system" || activeVideoEmbedUrl) return;
    const timer = window.setTimeout(() => setCurrentPage((page) => Math.min(page + 1, totalPages - 1)), 3200);
    return () => window.clearTimeout(timer);
  }, [activeSlide.id, activeVideoEmbedUrl, totalPages]);

  useEffect(() => {
    document.documentElement.dataset.resourcesTone = isLightSlide ? "light" : "dark";
    return () => { delete document.documentElement.dataset.resourcesTone; };
  }, [isLightSlide]);

  useEffect(() => {
    if (activeVideoEmbedUrl) {
      closeVideoRef.current?.focus();
    } else if (videoTriggerRef.current) {
      // Restore focus after the dialog unmounts and the slide is no longer inert.
      videoTriggerRef.current.focus();
      videoTriggerRef.current = null;
    }
  }, [activeVideoEmbedUrl]);

  const slideContent = () => {
    switch (activeSlide.id) {
      case "tulsi-intro": return <TulsiIntroVideoSlide />;
      case "colin-intro": return <ColinIntroSlide />;
      case "agenda": return <AgendaPage />;
      case "problems": return <><ProblemsFocusSlide onOpenVideo={openVideo} /><ProblemsWordCues /></>;
      case "competition": return <CompetitionSequenceSlide onOpenVideo={openVideo} />;
      case "long-game": return <><RevisedLongGameSlide onOpenVideo={openVideo} /><LongGameCues /></>;
      case "technological-power": return <><RevisedTechnologicalPowerSlide /><TechnologicalPowerCues /></>;
      case "networks": return <NetworkPowerSlide onOpenVideo={openVideo} />;
      case "global-incentives": return <GlobalIncentivesSlide1212 />;
      case "what-we-learned": return <WeBuildItSlide />;
      case "executing-vision": return <ExecutingVisionSlide1212 />;
      case "five-pillars": return <><RevisedFivePillarsSlide /><FivePillarsLeadIn /></>;
      case "inspiration": return <IntroVideoSlide />;
      case "operating-system": return <OperatingSystemIntroSlide />;
      case "viral-fusion": return <ViralFusionEarthSlide />;
      case "mission-vision": return <MissionVisionSlide />;
      case "civic-os": return <CivicOsDiagramSlide />;
      case "physical-infrastructure": return <><RevisedCivicConnectivitySlide /><PhysicalInfrastructureCues /><GasStationVideoAutoOpen onOpenVideo={openVideo} /></>;
      case "strategic-alliance": return <><RevisedStrategicAllianceSlide /><StrategicAllianceCues /></>;
      case "blueprint": return <RevisedBlueprintSlide />;
      case "what-if": return <WhatIfSlide onContinue={() => setCurrentPage(slideIndex("podcast-strategy"))} />;
      case "podcast-strategy": return <PodcastStrategySlide onContinue={() => setCurrentPage(slideIndex("mo-gawdat"))} />;
      case "mo-gawdat":
      case "samsung":
      case "charles-adkins":
      case "palmer-luckey":
      case "ford":
      case "lynsi-snyder":
      case "chevron":
      case "x-energy":
      case "patrick-soon-shiong":
      case "brandon-cuevas":
      case "spencer-pratt":
      case "steve-davis":
      case "hedera-founders":
      case "michele-chan":
      case "chad-bianco": return <GuestSeriesSlide key={activeSlide.id} id={activeSlide.id} nextLabel={viralFusionDeck[currentPage + 1]?.title} onContinue={() => setCurrentPage((page) => Math.min(page + 1, totalPages - 1))} onOpenVideo={openVideo} />;
      case "blueprint-in-motion":
      case "missing-variable":
      case "acceleration-layer":
      case "why-musk":
      case "why-viral-fusion": return <AccelerationChapterSlide id={activeSlide.id} onContinue={() => setCurrentPage((page) => Math.min(page + 1, totalPages - 1))} />;
      case "two-flywheels":
      case "accumulated-execution":
      case "california-proof": return <FollowonChapterSlide id={activeSlide.id} />;
      case "black-swan": return <BlackSwanSlide />;
      case "sustainability": return <SectionTitleSlide title="Sustainability Model" />;
      case "legislation": return <SectionTitleSlide title="Legislative Examples" />;
      case "musk-alliance": return <MuskAllianceVideoSlide />;
      case "technology-alliance": return <TechnocratsSlide figures={elonFocusTechnocratFigures} elonFocusSequence />;
      case "global-frameworks": return <FinalBeneathNoiseSlide />;
      case "playbook": return <SectionTitleSlide title="OUR PLAYBOOK" />;
      case "project-2026": return <SectionTitleSlide title="PROJECT 2026" />;
      case "purpose": return <LivingWithPurposeSlide />;
      case "call-to-action": return <ExecutionCallToActionSlide />;
    }
  };

  return (
    <div className={"relative h-[100dvh] overflow-hidden " + (isLightSlide ? "bg-[linear-gradient(135deg,#d9ddd9,#e8e9e5_34%,#d9dee2)]" : "bg-[radial-gradient(circle_at_50%_-10%,rgba(49,76,99,0.58),transparent_42%),linear-gradient(145deg,#101b26_0%,#142330_48%,#0e1822_100%)]")}>
      <div className={"pointer-events-none absolute inset-0 [background-size:28px_28px] " + (isLightSlide ? "opacity-40 [background-image:linear-gradient(rgba(17,22,28,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(17,22,28,0.05)_1px,transparent_1px)]" : "opacity-20 [background-image:linear-gradient(rgba(184,203,218,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(184,203,218,0.08)_1px,transparent_1px)]")} />
      <main inert={Boolean(activeVideoEmbedUrl)} className="relative z-10 h-full w-full">
        <div key={activeSlide.id} ref={pageContainerRef} data-slide-id={activeSlide.id} aria-label={activeSlide.title} className="h-full min-h-0 overflow-hidden">
          {hasResolvedInitialHash && slideContent()}
          {hasResolvedInitialHash && <SlideVoiceover slideId={activeSlide.id} title={activeSlide.title} suspended={Boolean(activeVideoEmbedUrl)} />}
        </div>
      </main>

      {activeVideoEmbedUrl && (
        <div role="dialog" aria-modal="true" aria-label="Presentation video" className="fixed inset-0 z-[90] flex items-center justify-center bg-[#07101a]/90 p-4 backdrop-blur-md sm:p-8" onClick={closeVideo}>
          <div className="relative w-full max-w-[min(72rem,calc((100dvh-7.5rem)*1.7778))] overflow-hidden rounded-[1.5rem] border border-white/20 bg-black shadow-[0_36px_120px_rgba(0,0,0,0.6)]" onClick={(event) => event.stopPropagation()}>
            <span tabIndex={0} className="sr-only" onFocus={() => videoPlayerRef.current?.focus()} />
            <button ref={closeVideoRef} type="button" aria-label="Close video" onClick={closeVideo} className="absolute right-3 top-3 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-black/70 text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#9beaff]"><X size={20} /></button>
            <div className="relative aspect-video">
              {isVideoLoading && <div role="status" className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center gap-3 text-sm text-[#c9dce7]"><span className="h-5 w-5 animate-spin rounded-full border-2 border-[#9beaff]/20 border-t-[#9beaff] motion-reduce:animate-none" aria-hidden="true" />Loading video…</div>}
              <iframe ref={videoPlayerRef} src={activeVideoEmbedUrl} onLoad={() => setIsVideoLoading(false)} title="Presentation video" className="relative h-full w-full" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen />
            </div>
            <div className="flex min-h-12 items-center justify-end border-t border-white/10 bg-[#101f2d] px-4"><a href={activeVideoEmbedUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 text-xs text-[#c9dce7] hover:text-[#9beaff] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9beaff]">Open video in a new tab<ArrowRight className="h-3.5 w-3.5 -rotate-45" aria-hidden="true" /></a></div>
            <span tabIndex={0} className="sr-only" onFocus={() => closeVideoRef.current?.focus()} />
          </div>
        </div>
      )}

      <nav inert={Boolean(activeVideoEmbedUrl)} aria-label="Presentation navigation" className={"fixed bottom-4 right-4 z-20 flex items-center gap-2 rounded-full border px-2 py-1.5 shadow-deck sm:bottom-6 sm:right-6 md:bottom-8 md:right-8 " + (isLightSlide ? "border-line bg-white/95 text-ink" : "border-white/10 bg-[#172534]/95 text-[#f4f2ec]")}>
        <button type="button" aria-label="Previous page" onClick={() => setCurrentPage((page) => Math.max(page - 1, 0))} disabled={currentPage === 0} className={"flex h-10 w-10 items-center justify-center rounded-full transition-colors hover:bg-black/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#9beaff] disabled:cursor-not-allowed disabled:opacity-35 " + (isLightSlide ? "text-ink" : "text-[#f4f2ec]")}><ChevronLeft size={18} /></button>
        <span aria-live="polite" aria-atomic="true" className="min-w-16 px-2 text-center text-xs font-semibold tabular-nums tracking-[0.12em]"><span className="sr-only">{activeSlide.title}, slide </span>{currentPage + 1} / {totalPages}</span>
        <button type="button" aria-label="Next page" onClick={() => setCurrentPage((page) => Math.min(page + 1, totalPages - 1))} disabled={currentPage === totalPages - 1} className={"flex h-10 w-10 items-center justify-center rounded-full transition-colors hover:bg-black/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#9beaff] disabled:cursor-not-allowed disabled:opacity-35 " + (isLightSlide ? "text-ink" : "text-[#f4f2ec]")}><ChevronRight size={18} /></button>
      </nav>
    </div>
  );
}
