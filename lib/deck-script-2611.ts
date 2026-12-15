import type { ViralFusionSlideId } from "./viral-fusion-deck";

/**
 * Spoken script (revised through VF_Pres_11.27.26) for slides 3–22 of "VF_Pres_11.08.26.docx" (From Promises to Action),
 * with the 11.9.26 revision of Colin's introduction.
 *
 * Each slide lists its spoken segments in order. A segment with `src` has audio and
 * plays as part of the slide voiceover; a segment without one is waiting for a
 * recording. Replace a file and it plays in the same place.
 *
 * George's and Colin's lines use their ElevenLabs voice clones ("George Partsch",
 * "Colin Heaton") until they record them.
 */
export type ScriptSegment = {
  speaker: "george" | "colin";
  text: string;
  /** One file, or several when a long passage was recorded in parts. */
  src?: string | readonly string[];
  /** Spoken after the slide's video: playback waits here until the video is opened and closed. */
  afterVideo?: boolean;
};

const g = (file: string, text: string): ScriptSegment => ({ speaker: "george", text, src: `/voices/george-2611/${file}.mp3` });
const colin = (file: string | readonly string[], text: string): ScriptSegment => ({
  speaker: "colin",
  text,
  src: typeof file === "string" ? `/voices/colin-2611/${file}.mp3` : file.map((f) => `/voices/colin-2611/${f}.mp3`),
});

export const deckScript2611: Partial<Record<ViralFusionSlideId, readonly ScriptSegment[]>> = {
  // 11.22.26: Colin's introduction is rewritten and now hands over to George ("I'd like to introduce George Partsch.").
  "colin-intro": [
    colin("c03", "I'm Colin Heaton—author, military historian, former professor, veteran of both the United States Army and Marine Corps, and co-founder of the Forgotten History Channel. For decades, I've interviewed heroes and preserved the vital lessons of the past to help shape the leaders of tomorrow. Today, I'm standing with one of those leaders—a fellow Patriot—helping to share a vision, a strategy, and the technology with the power to change our future."),
    colin("c04", "I usually tell the stories of history. Today, we have the chance to make it. I'd like to introduce George Partsch."),
  ],
  agenda: [
    // 11.16.26: "Our agenda." in Colin's voice, leading into his walk through the four sections
    colin("c06a", "Our agenda."),
    colin("c06", "First— The Landscape. The problems we face, the systems shaping them, and why conventional approaches may no longer be enough. Then— The Architecture. The technology, legislation, infrastructure, media, and trust required to build something different. Then— The Alliance. The people and companies capable of bringing those pieces together. And finally— The Musk Conversation. Where the ideas, relationships, and capabilities that withstand scrutiny come together— and the next phase could begin."),
  ],
  problems: [
    colin("c07a", "Let's start with what people experience every day. Problems that consume people's attention—and shape their lives."),
    { ...g("s07b", "What you just saw is the world millions of people experience. The problems directly in front of them. I believe these problems, I call insulation and noise, serve a purpose. To keep people overwhelmed. Distracted. And divided. These problems allow decisions involving far greater power, control, and profit to create opportunities to consolidate power, influence, and wealth. I call these problems Beneath the Noise."), afterVideo: true },
  ],
  competition: [
    // 11.11 revision: no narration — the pie chart moves, then the Chapter 01 video plays.
    { ...g("s09", "Whether every part of that thesis proves correct isn't the point. The more important question is how a relatively small group of technology leaders accumulated this level of influence. The companies. The capital. The networks. The government relationships. The infrastructure. None of it appeared overnight. It was built over decades. And to understand their influence today, we need to understand how it was created. Because power rarely appears suddenly. It compounds. And some of the people shaping the future— have been playing the long game for decades."), afterVideo: true },
  ],
  "long-game": [
    colin("c10a", "Go back far enough— and many technologies now shaping national power were once considered unrealistic. Artificial intelligence at scale. Reusable rockets. Autonomous systems. Private space infrastructure. Entire industries rebuilt around technology. Some of the people leading these developments spent decades pursuing ideas others doubted could succeed. So to understand their influence today— we need to understand what it took to get here. Let's go back."),
    // 11.27.26: "The Technology failed." (re-voiced).
    { ...g("s10a", "Critics dismissed their vision. The Technology failed. Capital disappeared. Timelines slipped. But they stayed in the arena. They built. Failed. Raised capital. Lost capital. Rebuilt. And tried again. Over time, ideas once considered impossible became valuable capabilities. Those capabilities entered— Industry. Defense. Government. Capital markets. And national infrastructure. Persistence became capability. Capability became scale. And scale became influence."), afterVideo: true },
    // 11.20.26: George closes the slide after a pause (Colin's line struck).
    g("s10b", "And that is the long game."),
  ],
  "technological-power": [
    colin("c11a", "Don't get lost in the personalities. Look at what they represent. Technology is becoming one of the defining sources of economic— military— and geopolitical power. Across their different ambitions, one pattern emerges: An effort to build technologies with the potential to shape the next century. Artificial intelligence. Robotics. Advanced manufacturing. Energy. Digital infrastructure. Then accelerate their development. Remove barriers. Mobilize capital. Expand domestic capability. And increasingly— bring government and industry together to move faster. This is more than technological progress. It is a strategy for national power."),
    // 11.27.26: George now speaks the middle ("Because technology is only one layer…"); Colin opens and closes.
    colin("c11b1", "And that leads to a harder question. If the technology exists— the capital exists— the talent exists— and powerful institutions recognize the need for change— why is changing the system itself still so difficult?"),
    g("s11c", "Because technology is only one layer of power. Behind the decisions that shape public policy lies another architecture. An architecture of influence. Donors. Foundations. Advocacy organizations. Political networks. Media. Legal institutions. Private capital. And competing centers of influence. Technology may determine what is possible. But networks can shape what gets funded— what gets permitted— what gets adopted— and ultimately, what becomes institutionalized."),
    colin("c11c", "Which brings us to another form of power. The network."),
  ],
  networks: [
    // 11.17.26 (rev 2): the title shows, then the Power of Networks video plays — no lead-in narration.
    { ...g("s12b", "Whatever conclusion you draw about Soros himself— the larger lesson matters. Networks compound power. Capital alone is powerful. But connect it to— Institutions. Media. Law. Politics. Research. And organized action. It becomes something much larger. It becomes durable. Distributed. And capable of influencing decisions long after any single election— or individual— is gone."), afterVideo: true },
    colin("c12b", "And this is where the balance of power can change. Because historically— building influence at this scale took decades. But what happens when technology compresses that timeline? What happens when citizens can— Organize. Understand. Create change. And pursue lawful reform— faster than traditional institutions were designed to operate?"),
    // 11.30.26: "could" struck (re-voiced as "begins to weaken").
    g("s12c", "Then the advantage of established networks begins to weaken. Because citizens gain infrastructure of their own."),
    // 11.17.26: "Because our vision is global too." removed
  ],
  // 12.12.26: the Andrei Jikh video is removed. Colin widens the lens, George and Colin alternate,
  // and George's closing ("I'm here to show you…") leads into Slide 11.
  "global-incentives": [
    colin("c10n1", "We've examined some of the forces shaping public policy. But not all of them. And as we've seen, the power of networks extends far beyond any one individual or national border."),
    g("s10n1", "Foreign governments, financial institutions, advocacy organizations, and influential individuals can all seek to shape American policy in pursuit of their own interests. Interests that may not align with those of the American people. But there is another dimension to consider. Religion. Biblical prophecy. And political ideologies presented as religious conviction. To what extent do these beliefs influence decisions made at the highest levels of government?"),
    colin("c10n2", "When decisions are made that affect millions of lives, the American people deserve to understand the interests, influences, and beliefs behind them."),
    g("s10n2", "And that's why I believe so deeply in what we're building— and in what I'm presenting to you today. Because I believe meaningful change is now within our reach. Change that extends far beyond what any one president, politician, or political party could accomplish alone. Our actions and measurable achievements could lay the foundation for a new political party. One built by the people, for the people. One open to Democrats, Republicans, and Independents alike. Whether it earns the support of the majority will depend on what we accomplish and the trust we earn."),
    colin("c10n3", "Realizing that potential requires a different kind of thinking. It takes vision. It takes creativity. And it takes people capable of seeing possibilities where others see limitations."),
    g("s10n3", "I'm here to show you what those possibilities could become."),
  ],
  // 12.12.26: Slide 11 is WE BUILD IT. alone — George's "If capital can organize…" (s14a) is struck.
  "what-we-learned": [
    g("s14b", "We build it."),
  ],
  "executing-vision": [
    g("s15a", "A movement can start with one man— someone who executes a strong vision with absolute conviction and puts in the time. His vision— look at what it became."),
    // 11.22.26: George's middle section is rewritten (recounts and audits since 2000).
    g("s15b", "But the people are ready for more than talk and debate. We've had decades of that. Simply showing up to vote hasn't delivered the results people were promised. Since the year 2000, we've seen dozens of statewide recounts and tens of thousands of audits—yet millions of Americans are still left asking: Do our votes count with absolute certainty?"),
    g("s15c", "What do we do when our constitutional republic stops working for “We the People”—when leaders speak of protecting democracy, yet the system offers no real way to hold them accountable? Or create change?"),
    g("s15d", "I want you to see what becomes possible when we combine the raw distribution power of a podcast with a clear strategy, operational tools, intelligence, and people united by purpose. Not to start another conversation—but to put action into motion. To prove through execution what America First actually looks like. And through the results we achieve, build the foundation for the movement—and the new political party—we envision."),
    g("s15e", "TPUSA was a turning point. This platform is what comes next."),
  ],
  // inspiration (Slide 16): 11.13.26 removes George's "We can partner…" voiceover; the video ends at 0:31.
  "mission-vision": [
    g("s17", "Our Mission: Return power to the people through technology that builds civic trust, modernizes institutions, and creates economic value at scale. Our Vision: Make the public will impossible to ignore—turning civic engagement into an unstoppable engine for structural reform."),
  ],
  "five-pillars": [
    colin("c18", "If citizens are going to meaningfully shape what comes next— they need more than a voice. They need the infrastructure to act."),
    // 12.13.26: the revised Slide 14 script.
    g("s18a", "Technology. Connectivity. Economic Sustainability. Media Rails. An Ecosystem. Individually— they are capabilities. Connected— they become infrastructure. Technology creates capability. Connectivity creates scale. Economic sustainability provides a path to financial independence. Media Rails create reach and distribution. And the ecosystem brings together— people— businesses— capital— institutions— and expertise— creating shared value across the entire system. Each capability strengthens the others. Together, they form an architecture designed to sustain its operations— expand its reach— and turn opportunity into action. Because— action is the ultimate currency of freedom."),
    // 11.20.26: Colin's "And every pillar shortens the distance…" closing is struck too.
  ],
  // 11.18.26: "Our operation system." removed — the slide holds 2 seconds, then Viral Fusion follows.
  "viral-fusion": [
    // 11.21.26: George's revised line, sent in chat with the 11.20.26 deck ("However, Phase 1 has a different priority." struck).
    g("s20", "We call it Viral Fusion. A platform designed to connect voices and empower change. And Phase 1 begins with the foundation of our democracy—protecting the vote."),
  ],
  // Slide 21 (What If? — A Podcast Execution Engine): 12.01.26, the whole script in Colin Heaton's
  // voice (the October master's George and Narrator parts), with subtitles.
  "what-if": [
    colin("c21w1", "What if meaningful change doesn't begin inside government? What if it begins here—with a conversation? Think about Elon Musk. Palmer Luckey. Peter Thiel. They've helped build companies that transformed industries. But none of them did it alone. It took extraordinary people. Engineers. Inventors. Entrepreneurs. And everyday people who wanted to be part of something they believed in. People who wanted their work—and their lives—to have purpose. People who believed in a vision—and helped make it real."),
    colin("c21w2", "Technology. Manufacturing. Distribution. Individually, they create value. Together, they can create something greater than the sum of their parts. For their businesses. For the people involved. And potentially, for society."),
    colin("c21w3", "That's what I want to explore with you, Shawn. Not another conversation about what's wrong. A conversation about what we could build together. And what becomes possible when exceptional people find a shared purpose."),
    colin("c21w4", "A podcast cannot pass a law. But it can bring the right people together. Challenge ideas. Connect capabilities. And open the door to real-world action."),
    colin("c21w5", "We have a vision. A strategy. And technology we're developing to support it. But none of it reaches its potential without the right people. People who want to build. Who want their work to matter. And who see an opportunity to contribute to something larger than themselves. So here's the experiment. What if this podcast could become more than a conversation? What if it could become an execution engine?"),
  ],
  // 11.18.26: Colin and George alternate; George's "But when official elections are involved…" lead-in removed.
  "civic-os": [
    colin("c21", "Phase One begins with a Civic Operating System built around three core functions. First — Verify the Citizen. Second — Capture the Public Will. Record legitimate participation and real-time public sentiment. Third — Verify the Signal. Anchor defined events through tamper-evident digital records, creating an auditable record of public demand."),
    g("s21a", "When applied to elections, that means: paper ballots for the physical record— secure digital rails for verification and traceability— and independent parallel audits for accountability."),
    colin("c21b", "Three layers. One purpose: make the process independently verifiable."),
    g("s21b", "Paper provides the physical record. Digital systems help establish integrity and traceability. Independent audits challenge both."),
    colin("c21c", "The goal is not blind trust. It is verifiable trust. And paper is not the ideology. Verification is."),
    g("s21c", "Because one day— technology may meet a higher standard of: security— privacy— accessibility— auditability— and public confidence than paper can provide on its own. Our Civic Operating System is designed to evolve toward that future. The objective is not simply to digitize the old system. It is to replace outdated processes with something more secure— more efficient— more verifiable— and ultimately more participatory. Paper is the bridge. Verification is the standard. And the architecture is designed to evolve. And it will."),
  ],
  // 11.18.26: speakers alternate — Colin takes the commercial engine and resilience lead-in, George "That is the model" and the close.
  "physical-infrastructure": [
    colin("c22a", "Digital participation is one layer. But meaningful reach requires infrastructure beyond the screen in someone's hand. A distributed network of intelligent, connected assets— positioned where people already live, work, travel, and gather."),
    // 11.19.26: "Here's a glimpse of George's Vision", then the gas station footage plays (opened automatically).
    colin("c22g", "Here's a glimpse of George's vision."),
    { ...colin("c22a2", "These are more than advertising displays. They are designed to become physical gateways into the civic ecosystem. Bringing public-interest information into everyday environments— connecting citizens to digital participation— and extending the platform's reach into the physical world."), afterVideo: true },
    g("s22a", "And this is where ownership matters. If we control the physical infrastructure— we control the environment. The distribution. The integration. The user experience. And the applications built on top of it."),
    colin("c22b", "That creates a commercial engine around the civic layer: advertising— media— enterprise services— brand partnerships— data and analytics— and future AI applications. The objective is not infrastructure dependent on donations— grants— or one political cycle. The commercial engine helps finance the public infrastructure. It maintains it. Expands it. Upgrades it. And gives the system an economic reason to endure."),
    g("s22b", "That is the model. A physical civic network supported by commercial activity— designed to sustain itself beyond any single campaign, platform, or political moment."),
    g("s22c", "So the objective is bigger than distribution. It is permanence."),
  ],
  // Slide 17 (11.18.26): Colin and George alternate; the international section is removed.
  "strategic-alliance": [
    colin("c23a", "The physical layer gives the Civic Operating System a presence in the real world. But participation reaches its full potential when it can move at scale. A strategic alliance with X and xAI could create an extraordinary opportunity— connecting civic participation— real-time information— artificial intelligence— and global distribution. Accelerating understanding. Participation. And adoption. X and xAI represent our preferred strategic alliance."),
    g("g23n", "Viral Fusion is not designed to be dependent on X. The Civic Operating System is intended to operate independently— while supporting integration with other compatible platforms— including Facebook and other distribution networks."),
    colin("c23e", "The partnership strategy can evolve. But the independence of the civic infrastructure remains fundamental."),
    g("g23a", "Because acceleration without resilience creates dependency. And there is one principle we cannot compromise: No civic infrastructure this important should have a single point of failure."),
    g("g23b", "That is why the architecture includes a second rail: A Sovereign Parallel Network."),
    colin("c23b", "Designed to preserve continuity when conventional channels are: disrupted— restricted— unavailable— or simply change. Think about the countries that blocked X because of misinformation."),
    g("g23d", "Now imagine those citizens still having access to Viral Fusion to control and distribute irrefutable data. Their voice."),
    colin("c23d", "X and xAI give us acceleration. The parallel network gives us resilience. One helps us reach the world. The other ensures the infrastructure can endure."),
    g("g23f", "Together— they create scale without dependency."),
    g("g23c", "An architecture capable of scaling globally—without surrendering its independence."),
    colin("c23c", "The bottom line: Public participation— can become verified public demand. Verified demand— can provide the foundation for lawful action. And distribution and resilience determine how far— and how reliably— that participation can reach."),
    g("g23e", "The objective is to dramatically shorten the distance between— voice— verification— and action. At the speed of the digital age."),
  ],
  // 11.18.26: Slide 18 onward ("The Architecture Comes Together" and "Why the Need for Action Matters") is struck — George will provide new content.
};

/** Audio tracks for a slide, in script order, skipping segments still waiting for a recording. */
export function scriptTracks(id: ViralFusionSlideId) {
  return deckScript2611[id]?.flatMap((segment) => (segment.src ? [segment.src].flat() : []));
}

/** Track indices (into scriptTracks) where the voiceover waits for the slide's video. */
export function scriptVideoGates(id: ViralFusionSlideId) {
  const gates: number[] = [];
  let index = 0;
  for (const segment of deckScript2611[id] ?? []) {
    if (!segment.src) continue;
    if (segment.afterVideo) gates.push(index);
    index += [segment.src].flat().length;
  }
  return gates;
}
