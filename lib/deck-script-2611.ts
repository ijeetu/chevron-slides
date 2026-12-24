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
  // Slide 17: the 12.15.26 Illustrated Production Guide — nine movements, ~7 minutes.
  "civic-os": [
    colin("c17a", "Phase One begins with a Civic Operating System built around three core functions. First— Verify the Citizen. Establish identity, authenticate citizenship, and verify eligibility. Second— Capture the Public Will. Record authenticated participation and real-time public sentiment. Third— Verify the Signal. Protect the integrity of civic data through tamper-evident digital records designed for independent verification and auditing."),
    g("s17a", "To accurately measure citizen participation, we must first establish who is participating. And that requires an important distinction. Verifying identity is not the same as verifying citizenship. As we explore the broader capabilities of our platform and how electoral frameworks may evolve, the significance of that distinction will become clear. A driver's license. A REAL ID. A Social Security number. Even standard identity verification services. Each serves an important purpose, but none, by itself, establishes U.S. citizenship. Our architecture is designed to verify both— identity and citizenship."),
    g("s17b", "It begins with registration. We establish the account, record the individual's citizenship declaration, and provide multiple pathways to establish proof of citizenship. We then authenticate the evidence— verify the individual presenting it— and establish a unique civic identity. One individual. One verified civic identity. But the objective extends far beyond creating another online account. It's to establish a secure, reusable civic credential— designed from the beginning to support multiple civic applications. And ultimately, much more."),
    colin("c17b", "But verifying the citizen is only the first function. The second is to capture the public will. Providing a measurable foundation for informed decision-making and lawful reform."),
    g("s17c", "Everyone can have a voice. But our architecture is designed to distinguish authenticated citizen participation from broader public sentiment— allowing us to measure both independently. Preserving open participation while establishing a verifiable citizen signal."),
    g("s17d", "But verifying the citizen is only part of the challenge. We must also protect the citizen— and preserve the integrity of the signal. That requires an architecture that separates personal identity from civic expression— and private operations from public verification. We call this approach: Sovereign Core. Public Proof. Our proposed architecture operates across two distinct layers. A protected, sovereign core— where sensitive information is processed under defined governance and privacy controls. And a public verification layer— where cryptographic evidence can be independently examined. We've explored technologies such as Hedera Hashgraph for public cryptographic anchoring. Not to place control of civic operations in the hands of an external network— but to utilize its capabilities as an independent verification layer. Using cryptographic data structures known as Merkle Trees, we can represent large volumes of participation records through a single mathematical commitment. A digital fingerprint of a defined set of records. That commitment can then be anchored to a public network. If a previously committed record is altered, the mathematical fingerprint changes— making the alteration detectable. This approach is designed to support integrity, scalability, and independent auditing. But integrity alone is not enough. Privacy must be engineered into the architecture itself. That's why we're also evaluating zero-knowledge proofs— cryptographic techniques that can establish whether defined conditions have been satisfied without revealing the underlying sensitive information. The objective is to make civic participation independently verifiable— without compromising the privacy of the individual. We've established the architectural direction. The next step is to bring together the expertise required to validate, refine, and scale it. Because the objective isn't to ask citizens to place their trust in another platform. It's to build an architecture where the integrity of the system can be independently verified. Private information. Publicly verifiable evidence."),
    g("s17e", "Now consider how this architecture could be applied to elections. Paper ballots provide the physical record. Secure digital rails provide an additional layer of verification and traceability. And independent audits provide accountability. But Viral Fusion introduces another possibility. An independent, authenticated record of participating citizens' reported choices— designed for comparison with official election results. Not to replace the official count— but to introduce an additional layer of transparency, comparison, and independent scrutiny."),
    colin("c17c", "The goal is not blind trust. The goal is verifiable trust."),
    g("s17f", "But we're not designing Viral Fusion solely as a private platform. From the beginning, we're designing for interoperability, scalability, and integration into state systems. That is our goal. And our initial focus is California. But California may have different legal and administrative requirements than Arizona or Texas. Rather than developing an entirely new operating system for each state, we're designing a modular architecture that can accommodate jurisdiction-specific requirements. Additional verification modules could be activated where legally authorized— verified residency— jurisdictional eligibility— government record validation— and state-specific statutory requirements. One foundational architecture. Adaptable to different jurisdictions. Without having to rebuild the underlying system."),
    colin("c17d", "The significance of this architectural decision extends far beyond state adoption. Scalability. Expand into new jurisdictions and markets without rebuilding the platform. Cost efficiency. Leverage existing software and verification infrastructure. Interoperability. Connect with external platforms and authorized government systems. Adaptability. Accommodate evolving laws, regulations, and technologies. And product expansion. Introduce new capabilities and revenue-generating products using the same foundational architecture. One architecture designed to support an expanding ecosystem."),
    g("s17g", "Imagine establishing a verified civic identity once— and being able to securely use that credential across multiple authorized civic functions. Public sentiment. Legislative consultation. Citizen initiatives. Government services. And, election-related verification. One verified civic identity. Multiple applications. Reducing administrative complexity. Creating efficiencies. And expanding opportunities for citizens to participate. But designing the technology is only part of the equation. Later, I'll show you our strategy for bringing this architecture into state systems."),
    g("s17h", "Verification is the standard. Participation is the opportunity. And trust is what we must earn. Our architecture is designed to evolve. And it will."),
  ],

  // 11.18.26: speakers alternate — Colin takes the commercial engine and resilience lead-in, George "That is the model" and the close.
  "physical-infrastructure": [
    // Slide_18 (1).docx: an in-deck film (physical-infrastructure-film.tsx) replaces the gas station Vimeo video.
    // Each track is pre-mixed with music and sound. s18m2 carries the Andy Walz excerpt; s18m3 has Colin's flag
    // and signage lines and ends with the AI Lady footage's own dialogue.
    colin("c18m1", "Here's a glimpse of the future. At the core of our strategy are high-traffic locations— starting with gas stations. These are everyday touchpoints— where Americans fill up week after week. Where the cost of energy is felt firsthand— in their wallets— and in their quality of life. And where personal safety is also a concern. And that's exactly where we begin."),
    g("s18m2", "California's energy transition— what exactly does that mean for the businesses that depend on this industry? Congress intervened to overturn the federal waiver supporting California's zero-emission vehicle mandate. Meanwhile, refinery closures and uncertainty surrounding future fuel demand raise questions about long-term investment, fuel supply, and the future of these businesses. That's where I see an opportunity. I want them to understand that, hey, if you close a refinery, it doesn't come back, okay? These are irreversible decisions. I think it's disastrous policy that's going to make it difficult for people to live their lives in California and expensive. So I have a hypothesis worth testing. If we can create new economic opportunities for these businesses, help stabilize their industry, and pursue legislation designed to improve employee safety, reduce insurance costs, and strengthen their long-term viability— and you'll see exactly what that means later in this presentation— we could establish the foundation for a meaningful commercial partnership. Here's a glimpse of my vision."),
    g("s18m3", "For participating gas stations and other brick and mortar locations, our strategy is to establish long-term commercial agreements, securing exclusive infrastructure and operating rights. Technology will continue to evolve. The long-term strategic value lies in the locations through which that technology can be delivered. Consider Southwest Airlines and its fuel hedging strategy. By locking in fuel costs in advance, Southwest sought to establish a competitive advantage. We're applying a similar strategic principle to physical infrastructure. Securing today the assets we believe will create significant value tomorrow. This establishes the foundation for our physical network and unlocks phase one of our new media rails, creating opportunities for advertising revenue, independent distribution, and control over our own media channels. At every participating gas station, we'll fly our flag— establishing a recognizable physical presence. And soon, those flags will glow. Replaced with illuminated signage— integrated with artificial intelligence. Visible day and night. These intelligent displays are designed to communicate with customers— respond to questions— deliver information— and create interactive experiences. Here's an example."),
    g("s18m4", "What you're seeing is more than digital signage. It's the convergence of artificial intelligence, physical infrastructure, media, and human interaction. But the greater opportunity is what happens when we connect these physical assets to the digital architecture we've just explored and what that architecture can ultimately evolve into. These locations become physical gateways into our digital ecosystem, creating new ways for people to access information, interact with technology, and participate. Developing intelligent technology is one opportunity. Building the infrastructure through which that intelligence can be delivered is another. We create an entirely new dimension of connectivity. And with that level of connectivity, entirely new opportunities become possible. Let me show you."),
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
