"use client";

/**
 * Slide 18 — Physical Infrastructure, rebuilt as an in-deck film (Slide_18 (1).docx).
 *
 * The Vimeo gas station video is gone. The slide is four pre-mixed tracks (voice, music, sound) and every
 * picture below follows the track clock, so pausing or scrubbing the voiceover moves the film with it.
 *   c18m1  Movement 01  The Starting Point
 *   s18m2  Movement 02  The Strategic Opportunity (with the Andy Walz excerpt)
 *   s18m3  Movements 03 and 04  Establishing the Network, then the AI Lady footage with its own dialogue
 *   s18m4  Movement 05  Beyond Digital Signage
 *
 * aerial, station and family are illustrative AI stills. News clips are labelled with their source on screen.
 */
import Image from "next/image";
import { useEffect, useRef, type ReactNode } from "react";
import { useVoiceoverPosition } from "@/components/voiceover-cues";

const TRACKS = [
  { src: "/voices/colin-2611/c18m1.mp3", length: 36 },
  { src: "/voices/george-2611/s18m2.mp3", length: 69 },
  { src: "/voices/george-2611/s18m3.mp3", length: 150.7 },
  { src: "/voices/george-2611/s18m4.mp3", length: 52 },
] as const;

const DIR = "/gas-station";
const FADE = 0.8;
const clamp01 = (x: number) => Math.min(1, Math.max(0, x));

type SceneProps = { t: number; on: boolean };
type Scene = { from: number; to: number; view: (p: SceneProps) => ReactNode };

/** A muted clip that follows the voiceover clock. `at` is the track time of its first frame; it holds its last frame. */
function Clip({ src, at, t, on, label, className = "h-full w-full object-cover" }: SceneProps & { src: string; at: number; label: string; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const last = Math.max(0, (video.duration || Number.POSITIVE_INFINITY) - 0.05);
    const target = Math.min(last, Math.max(0, t - at));
    const audio = document.querySelector<HTMLAudioElement>("audio[data-slide-voiceover]");
    const play = on && t >= at && target < last && !!audio && !audio.paused && !audio.ended;
    if (Math.abs(video.currentTime - target) > 0.3) video.currentTime = target;
    if (play && video.paused) void video.play().catch(() => {});
    if (!play && !video.paused) video.pause();
  }, [on, t, at]);
  return <video ref={ref} src={`${DIR}/${src}`} muted playsInline preload="auto" aria-label={label} className={className} />;
}

/** A still with a slow push-in across its scene. */
function Still({ src, alt, t, from, to, position = "50% 50%" }: { src: string; alt: string; t: number; from: number; to: number; position?: string }) {
  return (
    <div className="absolute inset-0 overflow-hidden">
      <div className="absolute inset-0" style={{ transform: `scale(${1.02 + 0.07 * clamp01((t - from) / (to - from))})` }}>
        <Image src={src} alt={alt} fill sizes="100vw" className="object-cover" style={{ objectPosition: position }} />
      </div>
    </div>
  );
}

const Shade = ({ strong = false }: { strong?: boolean }) => (
  <div aria-hidden="true" className={`absolute inset-0 ${strong ? "bg-[#05090e]/75" : "bg-[linear-gradient(90deg,rgba(5,9,14,.88),rgba(5,9,14,.45)_50%,transparent)]"}`} />
);

function Rise({ show, children, className = "" }: { show: boolean; children: ReactNode; className?: string }) {
  return <div className={`transition-all duration-700 ${show ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"} ${className}`}>{children}</div>;
}

const eyebrow = "text-[0.72rem] font-semibold uppercase tracking-[0.28em] text-[#9beaff] sm:text-sm";
const headline = "font-display text-[clamp(1.9rem,4.4vw,4rem)] font-semibold leading-[1.05] tracking-[-0.03em]";
const left = "absolute inset-y-0 left-0 flex w-full max-w-[58rem] flex-col justify-center px-6 pb-[14vh] sm:px-[6vw]";
const middle = "absolute inset-0 flex flex-col items-center justify-center px-6 pb-[12vh] text-center";

/** Where a news or archive picture comes from. Sits under the letterbox, clear of the captions. */
const Source = ({ children }: { children: ReactNode }) => (
  <p className="absolute left-6 top-[9.5vh] max-w-[70vw] rounded bg-black/70 px-3 py-1.5 text-[0.72rem] text-[#dbe6ec] sm:left-[3vw] sm:text-[0.82rem]">{children}</p>
);

function Fact({ status, title, value, unit, note, source }: { status: string; title: string; value: string; unit: string; note: string; source: string }) {
  return (
    <div className="max-w-[34rem]">
      <p className={eyebrow}>{status}</p>
      <p className="mt-3 font-display text-[clamp(1.4rem,2.6vw,2.3rem)] font-semibold leading-tight">{title}</p>
      <p className="mt-3 font-display text-[clamp(2.6rem,6vw,5.4rem)] font-semibold leading-none tracking-[-0.04em]">{value}</p>
      <p className="mt-2 text-[clamp(1rem,1.5vw,1.3rem)] text-[#dbe6ec]">{unit}</p>
      <p className="mt-4 text-[clamp(0.95rem,1.3vw,1.15rem)] text-[#dbe6ec]">{note}</p>
      <p className="mt-3 text-[0.72rem] text-[#a9bcc8] sm:text-[0.82rem]">Source: {source}</p>
    </div>
  );
}

const PRICE = 5.14;
const GALLONS = 15;

// Slide 17's architecture on the left of the network, real-world locations on the right.
const CORE = ["Verify the citizen", "Capture the public will", "Verify the signal"] as const;
const PLACES = [
  { x: 640, y: 70, name: "Gas stations", at: 0 },
  { x: 850, y: 150, name: "Shopping centers", at: 0.18 },
  { x: 930, y: 270, name: "Offices", at: 0.36 },
  { x: 850, y: 390, name: "Government services", at: 0.54 },
  { x: 640, y: 470, name: "Classrooms", at: 0.72 },
] as const;

function Network({ p, t }: { p: number; t: number }) {
  return (
    <svg viewBox="0 0 1100 540" className="h-auto w-full max-w-[68rem]" role="img" aria-label="Physical locations connecting to the Civic Operating System from Slide 17">
      {CORE.map((name, i) => {
        const y = 150 + i * 120;
        return (
          <g key={name}>
            <line x1={250} y1={y} x2={420} y2={270} stroke="#9beaff" strokeOpacity=".55" strokeWidth="2" />
            <rect x={20} y={y - 27} width={230} height={54} rx={14} fill="#101f2d" stroke="#9beaff" strokeOpacity=".5" />
            <text x={135} y={y + 6} textAnchor="middle" fill="#f4f2ec" fontSize="18" fontWeight="600">{name}</text>
          </g>
        );
      })}
      {PLACES.map((n) => {
        const reach = clamp01((p - n.at) / 0.2);
        const pulse = (t * 0.45 + n.at) % 1;
        return (
          <g key={n.name}>
            <line x1={500} y1={270} x2={500 + (n.x - 500) * reach} y2={270 + (n.y - 270) * reach} stroke="#9beaff" strokeOpacity=".7" strokeWidth="2" />
            {reach === 1 && <circle cx={n.x + (500 - n.x) * pulse} cy={n.y + (270 - n.y) * pulse} r="4" fill="#f4f2ec" />}
            <g opacity={reach}>
              <circle cx={n.x} cy={n.y} r="11" fill="#9beaff" />
              <text x={n.x + 22} y={n.y + 7} fill="#f4f2ec" fontSize="20" fontWeight="600">{n.name}</text>
            </g>
          </g>
        );
      })}
      <circle cx={500} cy={270} r={84} fill="#12283a" stroke="#9beaff" strokeWidth="2" />
      <text x={500} y={254} textAnchor="middle" fill="#f4f2ec" fontSize="19" fontWeight="600">Civic</text>
      <text x={500} y={278} textAnchor="middle" fill="#f4f2ec" fontSize="19" fontWeight="600">Operating</text>
      <text x={500} y={302} textAnchor="middle" fill="#f4f2ec" fontSize="19" fontWeight="600">System</text>
    </svg>
  );
}

function List({ items, t }: { items: readonly { at: number; text: string }[]; t: number }) {
  return (
    <ul className="m-0 mt-6 list-none space-y-3 p-0">
      {items.map((item) => (
        <li key={item.text}>
          <Rise show={t >= item.at}>
            <p className="border-l-2 border-[#9beaff] pl-4 font-display text-[clamp(1.2rem,2.3vw,2rem)] font-semibold leading-tight">{item.text}</p>
          </Rise>
        </li>
      ))}
    </ul>
  );
}

const MOVEMENT_1: readonly Scene[] = [
  { from: 0, to: 3, view: () => (
    <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#0b1118] px-6 text-center motion-safe:animate-[fadeIn_1s_ease-out]">
      <h1 className="font-display text-[clamp(1.8rem,3.6vw,3.2rem)] font-semibold uppercase tracking-[0.02em]">Physical Infrastructure</h1>
      <span className="mt-6 block h-px w-28 bg-[#9beaff]/60" />
      <p className="mt-6 text-[clamp(0.95rem,1.6vw,1.35rem)] font-medium uppercase tracking-[0.14em] text-[#b9c8d4]">Hard-Wired Connectivity</p>
    </div>
  ) },
  { from: 3, to: 3.7, view: () => null },
  { from: 3.7, to: 6.2, view: ({ t }) => (
    <div className="absolute inset-0 flex items-center justify-center px-6 text-center">
      <p className="font-display text-[clamp(3rem,8.5vw,8rem)] font-bold uppercase tracking-[-0.01em]" style={{ transform: `scale(${1 + 0.04 * clamp01((t - 3.7) / 3)})` }}>The starting point.</p>
    </div>
  ) },
  { from: 6.2, to: 7, view: () => null },
  { from: 7, to: 14.9, view: ({ t }) => <Still src={`${DIR}/aerial.jpg`} alt="Dusk aerial of a busy American boulevard" t={t} from={7} to={14.9} /> },
  { from: 14.9, to: 16.1, view: (p) => <Clip {...p} src="st-corner.mp4" at={14.9} label="A corner gas station" /> },
  { from: 16.1, to: 17.2, view: (p) => <Clip {...p} src="st-arco.mp4" at={16.1} label="A gas station forecourt" /> },
  { from: 17.2, to: 19.3, view: ({ t }) => (
    <div className="absolute inset-0 grid grid-cols-2 gap-1">
      <div className="relative"><Still src={`${DIR}/george-2.jpg`} alt="A customer and an employee at a gas station store counter" t={t} from={17.2} to={20} /></div>
      <div className="relative"><Still src={`${DIR}/george-3.jpg`} alt="Customers inside a gas station café" t={t} from={17.2} to={20} /></div>
    </div>
  ) },
  { from: 19.3, to: 22, view: (p) => <Clip {...p} src="pumping.mp4" at={19.3} label="Filling up at the pump" /> },
  { from: 22, to: 24.8, view: (p) => (
    <>
      <Clip {...p} src="card-tap.mp4" at={22} label="Paying at the pump" />
      <Shade />
      <div className={left}>
        <p className={eyebrow}>California average, regular</p>
        <p className="mt-3 font-display text-[clamp(4rem,11vw,10rem)] font-semibold leading-none tracking-[-0.05em]">${PRICE}</p>
        <p className="mt-3 text-[clamp(1rem,1.7vw,1.5rem)] text-[#dbe6ec]">per gallon. The national average is $3.36.</p>
        <p className="mt-3 text-[0.72rem] text-[#a9bcc8] sm:text-[0.82rem]">Source: AAA, December 23, 2026</p>
      </div>
    </>
  ) },
  { from: 24.8, to: 26.3, view: (p) => {
    const gallons = GALLONS * clamp01((p.t - 24.8) / 1.4);
    return (
      <>
        <Clip {...p} src="receipt.mp4" at={24.8} label="The receipt" />
        <Shade />
        <div className={left}>
          <p className={eyebrow}>This sale</p>
          <p className="mt-3 font-display text-[clamp(4rem,11vw,10rem)] font-semibold leading-none tracking-[-0.05em] tabular-nums">${(gallons * PRICE).toFixed(2)}</p>
          <p className="mt-3 text-[clamp(1rem,1.7vw,1.5rem)] tabular-nums text-[#dbe6ec]">{gallons.toFixed(1)} gallons at ${PRICE}. Example fill-up.</p>
        </div>
      </>
    );
  } },
  { from: 26.3, to: 28.3, view: ({ t }) => <Still src={`${DIR}/family.jpg`} alt="A working family loading groceries at a gas station" t={t} from={26.3} to={29} /> },
  { from: 28.3, to: 31.6, view: (p) => (
    <>
      <Clip {...p} src="safety.mp4" at={28.3} label="Store camera footage of a documented gas station robbery" />
      <Source>One documented incident: gas station robbery, Woodland Hills, 2017. LAPD video via ABC7 Los Angeles.</Source>
    </>
  ) },
  { from: 31.6, to: 36, view: ({ t }) => <Still src={`${DIR}/station.jpg`} alt="A neighborhood gas station at dusk" t={t} from={31.6} to={36} /> },
];

const HYPOTHESIS = [
  { at: 45.3, text: "Create new economic opportunities" },
  { at: 48.9, text: "Help stabilize the industry" },
  { at: 52.4, text: "Improve employee safety" },
  { at: 54.3, text: "Reduce insurance costs" },
  { at: 55.9, text: "Strengthen long-term viability" },
] as const;

const MOVEMENT_2: readonly Scene[] = [
  { from: 0, to: 3.3, view: (p) => (
    <>
      <Clip {...p} src="st-arco.mp4" at={0} label="A gas station forecourt" />
      <Shade />
      <div className={left}><Rise show={p.t >= 0.8}><p className={headline}>California&apos;s energy transition</p></Rise></div>
    </>
  ) },
  { from: 3.3, to: 7.7, view: (p) => <Clip {...p} src="st-express.mp4" at={3.3} label="An independent gas station" /> },
  { from: 7.7, to: 13.9, view: (p) => (
    <>
      <Clip {...p} src="signing.mp4" at={7.7} label="White House signing ceremony, June 12, 2025" />
      <Shade />
      <Source>White House signing ceremony, June 12, 2025. Video via Diario AS.</Source>
      <div className={left}>
        <Rise show={p.t >= 8.4}>
          <p className={eyebrow}>Signed June 12, 2025</p>
          <p className="mt-3 max-w-[34rem] font-display text-[clamp(1.6rem,3.2vw,2.9rem)] font-semibold leading-tight tracking-[-0.02em]">Congress overturns California&apos;s zero-emission vehicle waiver</p>
          <p className="mt-4 text-[clamp(0.95rem,1.4vw,1.2rem)] text-[#dbe6ec]">California is challenging it in court. The case is pending.</p>
          <p className="mt-3 text-[0.72rem] text-[#a9bcc8] sm:text-[0.82rem]">Source: H.J. Res. 88; California v. United States (N.D. Cal.)</p>
        </Rise>
      </div>
    </>
  ) },
  { from: 13.9, to: 17.8, view: (p) => (
    <>
      <Clip {...p} src="p66.mp4" at={13.9} label="File footage of a Phillips 66 site" />
      <Shade />
      <Source>Phillips 66 file footage, FOX 11 Los Angeles, October 2024</Source>
      <div className={left}>
        <Fact status="Announced 2024. Closed 2025." title="Phillips 66, Los Angeles" value="139,000" unit="barrels a day" note="Refining ended in late 2025." source="U.S. EIA; company announcement" />
      </div>
    </>
  ) },
  { from: 17.8, to: 21.7, view: (p) => (
    <>
      <Clip {...p} src="valero.mp4" at={17.8} label="Aerial of the Valero Benicia refinery" />
      <Shade />
      <Source>KPIX CBS News Bay Area, January 2026</Source>
      <div className={left}>
        <Fact status="Announced 2025. Idled 2026." title="Valero, Benicia" value="145,000" unit="barrels a day" note="Together, the two sites were about 17% of California's refining capacity." source="U.S. EIA; Argus Media" />
      </div>
    </>
  ) },
  { from: 21.7, to: 26.4, view: (p) => (
    <>
      <Clip {...p} src="st-corner.mp4" at={21.7} label="A corner gas station" />
      <Shade />
      <div className={left}><Rise show={p.t >= 23.8}><p className={headline}>That&apos;s where I see an opportunity.</p></Rise></div>
    </>
  ) },
  { from: 26.4, to: 42.1, view: (p) => (
    <div className="absolute inset-0 grid items-center gap-8 bg-[#0b1118] px-6 pb-[14vh] pt-[9vh] md:grid-cols-[1.15fr_1fr] md:gap-[4vw] md:px-[5vw]">
      <Clip {...p} src="walz.mp4" at={26.6} label="Andy Walz of Chevron on Fox Business" className="w-full rounded-lg" />
      <div>
        <p className={eyebrow}>Andy Walz, Chevron</p>
        <div className="relative mt-4 min-h-[11rem] font-display text-[clamp(1.4rem,2.6vw,2.4rem)] font-semibold leading-[1.15] tracking-[-0.02em]">
          <Rise show={p.t < 33.7} className="absolute inset-0"><p>&ldquo;If you close a refinery, it doesn&apos;t come back. These are irreversible decisions.&rdquo;</p></Rise>
          <Rise show={p.t >= 33.8} className="absolute inset-0"><p>&ldquo;It&apos;s going to make it difficult for people to live their lives in California, and expensive.&rdquo;</p></Rise>
        </div>
        <p className="mt-4 text-[0.8rem] text-[#a9bcc8] sm:text-[0.9rem]">President, Global Refining. Fox Business, Varney &amp; Co., March 9, 2026. Two excerpts from one interview.</p>
      </div>
    </div>
  ) },
  { from: 42.1, to: 45.2, view: ({ t }) => (
    <div className={`${middle} bg-[#0b1118]`}><Rise show={t >= 42.5}><p className={headline}>A hypothesis worth testing</p></Rise></div>
  ) },
  { from: 45.2, to: 61.2, view: (p) => (
    <>
      <Still src={`${DIR}/station.jpg`} alt="A neighborhood gas station at dusk" t={p.t} from={45.2} to={61.2} />
      <Shade strong />
      <div className={left}><p className={eyebrow}>If we can</p><List items={HYPOTHESIS} t={p.t} /></div>
    </>
  ) },
  { from: 61.2, to: 65.6, view: (p) => (
    <>
      <Clip {...p} src="st-express.mp4" at={61.2} label="An independent gas station" />
      <Shade />
      <div className={left}><Rise show={p.t >= 61.4}><p className={headline}>The foundation for a meaningful commercial partnership</p></Rise></div>
    </>
  ) },
  { from: 65.6, to: 69, view: ({ t }) => <Still src={`${DIR}/aerial.jpg`} alt="Dusk aerial of a busy American boulevard" t={t} from={65.6} to={69} /> },
];

const AGREEMENTS = [
  { at: 6.4, text: "Long-term commercial agreements" },
  { at: 9, text: "Exclusive infrastructure rights" },
  { at: 10.8, text: "Operating rights" },
] as const;
const RAILS = [
  { at: 44.6, text: "Advertising revenue" },
  { at: 47.3, text: "Independent distribution" },
  { at: 48.7, text: "Control over our own media channels" },
] as const;
const DISPLAY = [
  { at: 72.1, text: "Communicate with customers" },
  { at: 74, text: "Respond to questions" },
  { at: 75.5, text: "Deliver information" },
  { at: 77, text: "Create interactive experiences" },
] as const;

const MOVEMENT_3: readonly Scene[] = [
  { from: 0, to: 4.8, view: (p) => <Clip {...p} src="st-express.mp4" at={0} label="An independent gas station" /> },
  { from: 4.8, to: 12.6, view: ({ t }) => (
    <>
      <Still src={`${DIR}/station.jpg`} alt="A neighborhood gas station at dusk" t={t} from={4.8} to={12.6} />
      <Shade strong />
      <div className={left}><p className={eyebrow}>Our strategy</p><List items={AGREEMENTS} t={t} /></div>
    </>
  ) },
  { from: 12.6, to: 14.8, view: ({ t }) => <Still src="/physical/ai-lady-office.webp" alt="An AI assistant on a connected office display" t={t} from={12.6} to={14.8} position="72% 50%" /> },
  { from: 14.8, to: 20.4, view: ({ t }) => (
    <>
      <Still src={`${DIR}/aerial.jpg`} alt="Dusk aerial of a busy American boulevard" t={t} from={14.8} to={20.4} />
      <Shade />
      <div className={left}><Rise show={t >= 15.5}><p className={headline}>The long-term value lies in the locations.</p></Rise></div>
    </>
  ) },
  { from: 20.4, to: 29.6, view: ({ t }) => (
    <>
      <Still src={`${DIR}/southwest-1995.jpg`} alt="A Southwest Airlines Boeing 737-200 in 1995" t={t} from={20.4} to={29.6} />
      <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(90deg,rgba(5,9,14,.94),rgba(5,9,14,.88)_45%,rgba(5,9,14,.35)_80%)]" />
      <Source>Southwest Boeing 737-200, 1995. Photo: Aero Icarus, CC BY-SA 2.0.</Source>
      <div className={left}>
        <p className={eyebrow}>Historical example: Southwest Airlines fuel hedging</p>
        <Rise show={t >= 24}>
          <p className="mt-3 font-display text-[clamp(3.4rem,8.5vw,7.6rem)] font-semibold leading-none tracking-[-0.05em]">$3.5 billion</p>
          <p className="mt-3 max-w-[40rem] text-[clamp(1rem,1.6vw,1.4rem)] text-[#f4f2ec]">estimated fuel savings, 1998 to 2008, against the average price other airlines paid. The program ended in 2025.</p>
        </Rise>
        <p className="mt-5 max-w-[44rem] text-[0.72rem] leading-relaxed text-[#dbe6ec] sm:text-[0.85rem]">Savings: Southwest Airlines; AP, 2008. Further reading: &ldquo;Fuel Hedging in the Airline Industry: The Case of Southwest Airlines,&rdquo; David A. Carter, Daniel A. Rogers and Betty J. Simkins, July 2004.</p>
      </div>
    </>
  ) },
  { from: 29.6, to: 38.2, view: ({ t }) => (
    <div className={`${middle} bg-[#0b1118]`}>
      <Rise show={t >= 30}><p className={eyebrow}>The strategic principle</p></Rise>
      <Rise show={t >= 33.4}><p className="mt-6 font-display text-[clamp(2.2rem,6vw,5.6rem)] font-semibold uppercase leading-none tracking-[-0.03em]">Securing today.</p></Rise>
      <Rise show={t >= 35.6}><p className="mt-4 font-display text-[clamp(2.2rem,6vw,5.6rem)] font-semibold uppercase leading-none tracking-[-0.03em] text-[#9beaff]">Creating value tomorrow.</p></Rise>
    </div>
  ) },
  { from: 38.2, to: 41.1, view: (p) => <Clip {...p} src="st-arco.mp4" at={38.2} label="A gas station forecourt" /> },
  { from: 41.1, to: 51.4, view: ({ t }) => (
    <>
      <Still src={`${DIR}/aerial.jpg`} alt="Dusk aerial of a busy American boulevard" t={t} from={41.1} to={51.4} />
      <Shade strong />
      <div className={left}><p className={headline}>Phase One of our new media rails</p><List items={RAILS} t={t} /></div>
    </>
  ) },
  // Night falls in the clip at 8.0s (59.4 on the track), on "And soon, those flags will glow."
  { from: 51.4, to: 69.9, view: (p) => (
    <>
      <Clip {...p} src="flags.mp4" at={51.4} label="The flag at a participating gas station becomes an illuminated sign" />
      <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(circle_at_60%_40%,rgba(255,240,215,.9),rgba(255,190,110,.35)_45%,transparent_75%)]" style={{ opacity: p.t >= 59.3 && p.t < 61 ? 0.55 * (1 - clamp01((p.t - 59.3) / 1.7)) : 0 }} />
    </>
  ) },
  { from: 69.9, to: 80.9, view: ({ t }) => (
    <>
      <Still src="/physical/ai-lady-mall.webp" alt="An AI assistant on a display in a shopping mall" t={t} from={69.9} to={80.9} position="72% 50%" />
      <Shade />
      <div className={left}><p className={eyebrow}>Intelligent displays</p><List items={DISPLAY} t={t} /></div>
    </>
  ) },
  { from: 80.9, to: 150.7, view: (p) => (
    <div className="absolute inset-0 transition-opacity duration-700" style={{ opacity: p.t > 149.9 ? 0 : 1 }}>
      <Clip {...p} src="ai-lady.mp4" at={81.2} label="People at a gas station talk with the AI assistant on an illuminated display" />
    </div>
  ) },
];

const CONVERGENCE = [
  { at: 5, text: "Artificial intelligence" },
  { at: 6.6, text: "Physical infrastructure" },
  { at: 8, text: "Media" },
  { at: 8.9, text: "Human interaction" },
] as const;

const Place = ({ t, from, to, src, title, note }: { t: number; from: number; to: number; src: string; title: string; note?: string }) => (
  <>
    <Still src={src} alt={`An AI assistant on a connected display. ${title}.`} t={t} from={from} to={to} position="72% 50%" />
    <Shade />
    <div className={left}>
      <p className={headline}>{title}</p>
      {note && <p className="mt-4 text-[clamp(1rem,1.5vw,1.3rem)] text-[#dbe6ec]">{note}</p>}
    </div>
  </>
);

const MOVEMENT_4: readonly Scene[] = [
  { from: 0, to: 10.3, view: ({ t }) => (
    <>
      <Still src="/physical/ai-lady-mall.webp" alt="An AI assistant on a display in a shopping mall" t={t} from={0} to={10.3} position="72% 50%" />
      <Shade />
      <div className={left}><p className={headline}>More than digital signage</p><List items={CONVERGENCE} t={t} /></div>
    </>
  ) },
  { from: 10.3, to: 20.5, view: ({ t }) => <div className={`${middle} bg-[#0b1118]`}><Network p={clamp01((t - 12.5) / 6)} t={t} /></div> },
  { from: 20.5, to: 24.8, view: ({ t }) => <Place t={t} from={20.5} to={24.8} src="/physical/ai-lady-office.webp" title="Physical gateways" /> },
  { from: 24.8, to: 27.5, view: ({ t }) => <Place t={t} from={24.8} to={27.5} src="/physical/ai-lady-dmv.webp" title="Access information" note="Concept for a future government service." /> },
  { from: 27.5, to: 30.7, view: ({ t }) => <Place t={t} from={27.5} to={30.7} src="/physical/ai-lady-classroom.webp" title="Interact and participate" note="Concept for a teacher-led classroom." /> },
  { from: 30.7, to: 38.4, view: ({ t }) => (
    <div className={`${middle} bg-[#0b1118]`}>
      <div className="grid w-full max-w-6xl gap-10 text-left md:grid-cols-2 md:gap-16">
        <Rise show={t >= 30.9}><p className={eyebrow}>One opportunity</p><p className={`mt-4 ${headline}`}>Developing intelligent technology</p></Rise>
        <Rise show={t >= 34.2}><p className={eyebrow}>Another</p><p className={`mt-4 ${headline}`}>Building the infrastructure that delivers it</p></Rise>
      </div>
    </div>
  ) },
  { from: 38.4, to: 47.9, view: ({ t }) => (
    <>
      <Still src={`${DIR}/aerial.jpg`} alt="Dusk aerial of a busy American boulevard" t={t} from={38.4} to={47.9} />
      <Shade strong />
      <div className={middle}><Network p={1} t={t} /></div>
    </>
  ) },
  { from: 47.9, to: 52, view: () => (
    <div className={`${middle} bg-black`}>
      <p className="font-display text-[clamp(2.4rem,6.6vw,6.2rem)] font-semibold uppercase leading-[1.02] tracking-[-0.03em]">A new dimension<br />of connectivity.</p>
    </div>
  ) },
];

const MOVEMENTS = [MOVEMENT_1, MOVEMENT_2, MOVEMENT_3, MOVEMENT_4] as const;

export function PhysicalInfrastructureFilm() {
  const position = useVoiceoverPosition();
  const track = Math.max(0, TRACKS.findIndex((x) => x.src === position?.src));
  const raw = position?.src === TRACKS[track].src ? position.time : 0;
  // A finished track holds its last picture until the next one starts.
  const t = Math.min(raw, TRACKS[track].length - 0.01);
  return (
    <section aria-label="Physical Infrastructure: Hard-Wired Connectivity" className="pointer-events-none fixed inset-0 z-20 overflow-hidden bg-black text-[#f4f2ec]">
      {/* The next movement is mounted early so its clips are loaded when it starts. */}
      {MOVEMENTS.map((scenes, m) => (m === track || m === track + 1) && scenes.map((scene, i) => {
        const time = m === track ? t : 0;
        const on = m === track && t >= scene.from && t < scene.to;
        // The outgoing picture stays underneath while the next one fades in over it.
        const under = m === track && t >= scene.to && t < scene.to + FADE;
        return (
          <div
            key={`${m}-${i}`}
            aria-hidden={!on}
            className="absolute inset-0 bg-black"
            style={{ opacity: on || under ? 1 : 0, transition: on ? `opacity ${FADE - 0.1}s ease-out` : "none" }}
          >
            {scene.view({ t: time, on: on || under })}
          </div>
        );
      }))}
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-[7vh] bg-black" />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[7vh] bg-black" />
    </section>
  );
}
