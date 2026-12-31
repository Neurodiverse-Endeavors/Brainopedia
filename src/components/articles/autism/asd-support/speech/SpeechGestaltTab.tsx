import {
  Compass,
  Layers,
  MessageSquare,
  Music,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { ImageWithFallback } from '../../../../figma/ImageWithFallback';
import { YouTubeVideoCard } from '../../../../YouTubeVideoCard';

interface SpeechGestaltTabProps {
  setCurrentArticle?: (article: string) => void;
}

export function SpeechGestaltTab({
  setCurrentArticle,
}: SpeechGestaltTabProps) {
  return (
    <div className="space-y-8 font-spartan w-full max-w-full min-w-0 animate-fadeIn">
      {/* LEFT-ALIGNED TAB INTRO */}
      <div className="mb-8 text-left space-y-3">
        <p className="text-sm text-slate-700 leading-relaxed text-left">
          While analytic language learners acquire single words first and assemble sentences piece by piece, many autistic individuals are <strong className="text-[#0c264d]">Gestalt Language Processors (GLP)</strong>—acquiring language <strong className="text-[#0c264d]">&ldquo;top-down&rdquo;</strong> by storing emotionally meaningful, intonation-rich whole phrases, melodies, or sound-and-movement routines before gradually breaking them apart and recombining them into self-generated grammar.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2, 3, 4</sup>
        </p>

        <ul className="list-disc ml-5 text-sm text-slate-700 space-y-2 leading-relaxed text-left">
          <li>
            <strong className="text-[#0c264d]">Everyday Partner &amp; AAC Guide (Top Half):</strong> Practical ways for families, teachers, and partners to validate scripts so learners do not feel pressured to mask, decode emotional context, model easy-to-remix first-person phrases, and set up chunk-friendly AAC—paired with an introductory YouTube overview by speech-language pathologist <strong className="text-[#0c264d]">Ryann Sutera</strong>.
          </li>
          <li>
            <strong className="text-[#0c264d]">Brainopedia Textbook Section (Bottom Half):</strong> Covers bottom-up analytic (<em>&ldquo;word learners&rdquo;</em>) versus top-down gestalt (<em>&ldquo;intonation learners&rdquo;</em>) pathways, clinical lineage and 2024 evidence-review findings, and all <strong className="text-[#0c264d]">six stages of Natural Language Acquisition (NLA)</strong>.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1, 2, 3, 4, 5, 6</sup>
          </li>
        </ul>
      </div>

      {/* SECTION 1: AFFIRMING PARTNER & AAC MODELING STRATEGIES (Gold Outer Card — 2-Per-Row Mini Cards With Centered Top Navy/Gold Double-Ring Badges + Large Video) */}
      <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Everyday Partner &amp; AAC Modeling Strategies
        </h2>

        <p className="text-sm text-slate-700 leading-relaxed text-left mb-8 max-w-3xl mx-auto">
          Supporting a gestalt communicator centers on validating the meaning inside current scripts while modeling natural, easy-to-remix phrases during low-pressure shared moments.
        </p>

        {/* Two-to-a-Row Mini Cards (Centered Top Navy & Gold Double-Ring Icons Above Left-Aligned Paragraphs) */}
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Mini Card 1 — Standard Navy + Gold Double-Ring Badge */}
          <div className="p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden flex flex-col">
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-[#0c264d]"></div>
            <div className="pt-1 pb-3 mb-3 border-b border-gray-100 flex flex-col items-center text-center">
              <div className="w-10 h-10 rounded-full bg-[#0c264d] text-[#ffd166] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166] mb-2.5">
                <ShieldCheck className="w-5 h-5 text-[#ffd166]" color="#ffd166" strokeWidth={2.25} />
              </div>
              <h3 className="text-[#0c264d] font-bold text-sm">
                Validate Scripts to Prevent Masking
              </h3>
            </div>
            <p className="text-xs text-slate-700 leading-relaxed text-left">
              Ignoring, correcting, or dismissing gestalts can push learners to hide or mask their scripts. Acknowledge spoken lines, hummed melodies, and paired motor cues warmly so authentic communication stays safe.
            </p>
          </div>

          {/* Mini Card 2 — Inverted Gold + Navy Double-Ring Badge */}
          <div className="p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden flex flex-col">
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-[#ffd166]"></div>
            <div className="pt-1 pb-3 mb-3 border-b border-gray-100 flex flex-col items-center text-center">
              <div className="w-10 h-10 rounded-full bg-[#ffd166] text-[#0c264d] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0c264d] mb-2.5">
                <Compass className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
              </div>
              <h3 className="text-[#0c264d] font-bold text-sm">
                Trace Lived &amp; Emotional Context
              </h3>
            </div>
            <p className="text-xs text-slate-700 leading-relaxed text-left">
              Notice when a script appears, what sensory shifts just happened, and vocal melody or body cues to uncover the original episodic memory and emotion behind non-literal wording.
            </p>
          </div>

          {/* Mini Card 3 — Standard Navy + Gold Double-Ring Badge */}
          <div className="p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden flex flex-col">
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-[#0c264d]"></div>
            <div className="pt-1 pb-3 mb-3 border-b border-gray-100 flex flex-col items-center text-center">
              <div className="w-10 h-10 rounded-full bg-[#0c264d] text-[#ffd166] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166] mb-2.5">
                <MessageSquare className="w-5 h-5 text-[#ffd166]" color="#ffd166" strokeWidth={2.25} />
              </div>
              <h3 className="text-[#0c264d] font-bold text-sm">
                Model First-Person &amp; Joint Frames
              </h3>
            </div>
            <p className="text-xs text-slate-700 leading-relaxed text-left">
              Offer natural comments from a first-person or shared perspective (<em>&ldquo;I&apos;m ready to roll,&rdquo; &ldquo;Let&apos;s take five,&rdquo; &ldquo;That blender is loud&rdquo;</em>) instead of <em>&ldquo;Do you want...&rdquo;</em> prompts that trigger pronoun reversal.
            </p>
          </div>

          {/* Mini Card 4 — Inverted Gold + Navy Double-Ring Badge */}
          <div className="p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden flex flex-col">
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-[#ffd166]"></div>
            <div className="pt-1 pb-3 mb-3 border-b border-gray-100 flex flex-col items-center text-center">
              <div className="w-10 h-10 rounded-full bg-[#ffd166] text-[#0c264d] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0c264d] mb-2.5">
                <Layers className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
              </div>
              <h3 className="text-[#0c264d] font-bold text-sm">
                Match AAC to Whole-Chunk Thinking
              </h3>
            </div>
            <p className="text-xs text-slate-700 leading-relaxed text-left">
              Program whole phrases, favorite media scripts, and expressive exclamations alongside individual core words on AAC systems so devices reflect the learner&apos;s inner voice and support natural remixing.
            </p>
          </div>

          {/* Mini Card 5 — Standard Navy + Gold Double-Ring Badge */}
          <div className="p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden flex flex-col">
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-[#0c264d]"></div>
            <div className="pt-1 pb-3 mb-3 border-b border-gray-100 flex flex-col items-center text-center">
              <div className="w-10 h-10 rounded-full bg-[#0c264d] text-[#ffd166] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166] mb-2.5">
                <Sparkles className="w-5 h-5 text-[#ffd166]" color="#ffd166" strokeWidth={2.25} />
              </div>
              <h3 className="text-[#0c264d] font-bold text-sm">
                Hold Off on Early <i>Wh</i>-Quizzes
                <sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">4</sup>
              </h3>
            </div>
            <p className="text-xs text-slate-700 leading-relaxed text-left">
              While a communicator is working through Stages 1–3, swap direct <i>who/what/why</i> quiz questions for relaxed declarative observations and visual choices, introducing <i>wh</i>-questions as Stage 4 grammar emerges.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">4</sup>
            </p>
          </div>

          {/* Mini Card 6 — Inverted Gold + Navy Double-Ring Badge */}
          <div className="p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden flex flex-col">
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-[#ffd166]"></div>
            <div className="pt-1 pb-3 mb-3 border-b border-gray-100 flex flex-col items-center text-center">
              <div className="w-10 h-10 rounded-full bg-[#ffd166] text-[#0c264d] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0c264d] mb-2.5">
                <Music className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
              </div>
              <h3 className="text-[#0c264d] font-bold text-sm">
                Honor Scripts During Overload
                <sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">4</sup>
              </h3>
            </div>
            <p className="text-xs text-slate-700 leading-relaxed text-left">
              Returning to familiar Stage 1–2 scripts during illness, transitions, or sensory overwhelm is a healthy regulatory anchor rather than lost language progress—respond to the need for safety first.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">4</sup>
            </p>
          </div>
        </div>

        {/* Supplementary Video (max-w-lg "Large" Player Width) */}
        <div className="max-w-lg mx-auto w-full mt-8">
          <YouTubeVideoCard
            videoId="O6Sbqktp_5o"
            heading="Featured Video: Introduction to Gestalt Language Processing (Ryann Sutera, SLP)"
            iframeTitle="Introduction to Gestalt Language Processing"
            sourceLabel="Supplementary SLP Walkthrough"
            caption="In this supplementary video overview, speech-language pathologist Ryann Sutera walks through how intonation-driven learners store emotional scripts and gradually remix chunks toward self-generated speech."
            variant="light"
          />
        </div>
      </section>

      {/* SECTION DIVIDER BANNER BETWEEN PRACTICAL PARTNER STRATEGIES & BRAINOPEDIA TEXTBOOK SECTION */}
      <div className="w-full flow-root">
        <ImageWithFallback
          src="/images/autism/autism-support-gestalt-brainopedia-textbook-section.webp"
          alt="Brainopedia Textbook Section divider banner introducing the clinical lineage and six stages of Gestalt Language Processing"
          className="block mx-auto w-full max-w-full h-auto rounded-xl shadow-sm border-2 border-[#0c264d]"
        />
      </div>

      {/* SECTION 2: ANALYTIC VS. GESTALT ACQUISITION & RESEARCH LINEAGE (Navy Outer Card — Strictly Icon-Free 3D Accent Bento Tiles) */}
      <section className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Top-Down Language Acquisition &amp; Clinical Lineage
        </h2>

        <ImageWithFallback
          src="/images/autism/autism-support-TTtab-speech-gestalt.webp"
          alt="Infographic showing the stages of Gestalt Language Processing from whole phrases to original sentences"
          className="block mx-auto w-full max-w-3xl h-auto mb-6 rounded-lg shadow-sm border border-[#0c264d]"
        />

        <p className="text-sm text-slate-700 leading-relaxed text-left mb-8 max-w-3xl mx-auto">
          Clinicians frequently observe gestalt processing across a large share of speaking and multimodal autistic learners—though because internal language pathways are difficult to measure directly across the full spectrum, prevalence estimates vary widely.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">5, 6</sup> Early gestalts can surface as immediate or delayed echolalia, media scripts, hummed song melodies, expressive vocal sounds, or paired motor actions tied to an episodic memory; validating those chunks—rather than ignoring or correcting them—helps prevent learners from masking or hiding their natural voice.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3, 4</sup>
        </p>

        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* Bento Tile 1 (Icon-Free 3D Left Stripe) */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden flex flex-col">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="bg-[#f4f4f4] pl-6 pr-5 py-3 border-b border-gray-200 flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs uppercase tracking-wider font-bold text-[#0c264d]">
                Bottom-Up Pathway
              </span>
              <span className="inline-block max-w-full bg-[#0c264d] text-[#ffd166] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded leading-snug">
                Word Learners
              </span>
            </div>
            <div className="pl-6 pr-5 py-5 flex-1 space-y-2">
              <h3 className="text-[#0c264d] font-bold text-base">
                Analytic Learners (&ldquo;Word Babies&rdquo;)
                <sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup>
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed text-left">
                Described by linguist Ann Peters as analytic &ldquo;word learners,&rdquo; bottom-up processors treat single words as individual building blocks from the start—labeling isolated nouns or actions first (<em>&ldquo;cup,&rdquo; &ldquo;more,&rdquo; &ldquo;up&rdquo;</em>) and gradually combining two or three words into early phrases and original sentences.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup>
              </p>
            </div>
          </div>

          {/* Bento Tile 2 (Icon-Free 3D Left Stripe) */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden flex flex-col">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
            <div className="bg-[#f4f4f4] pl-6 pr-5 py-3 border-b border-gray-200 flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs uppercase tracking-wider font-bold text-[#0c264d]">
                Top-Down Pathway
              </span>
              <span className="inline-block max-w-full bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded leading-snug">
                Intonation Learners
              </span>
            </div>
            <div className="pl-6 pr-5 py-5 flex-1 space-y-2">
              <h3 className="text-[#0c264d] font-bold text-base">
                Gestalt Learners (&ldquo;Intonation Babies&rdquo;)
                <sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2, 3, 4</sup>
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed text-left">
                Often nicknamed &ldquo;intonation learners,&rdquo; top-down processors capture whole multi-word scripts, melodies, vocal sound patterns, or motor routines anchored to vivid emotional scenes—such as announcing <em>&ldquo;We have liftoff!&rdquo;</em> at the start of a favorite game or repeating <em>&ldquo;Please stand clear of the doors&rdquo;</em> when feeling crowded in a hallway.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2, 3, 4</sup>
              </p>
            </div>
          </div>

          {/* Full-Width Foundation Tile (Icon-Free 3D Left Stripe) */}
          <div className="lg:col-span-2 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="bg-[#f4f4f4] pl-6 pr-5 py-3 border-b border-gray-200 flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs uppercase tracking-wider font-bold text-[#0c264d]">
                Framework Origins &amp; Evidence Context
              </span>
              <span className="inline-block max-w-full bg-[#0c264d] text-[#ffd166] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded leading-snug">
                Peters · Prizant · Lee · Blanc
              </span>
            </div>
            <div className="pl-6 pr-5 py-5 space-y-2">
              <h3 className="text-[#0c264d] font-bold text-base">
                How the Six-Stage Natural Language Acquisition (NLA) Model Was Built
                <sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1, 2, 3, 4</sup>
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed text-left">
                Barry Prizant (1983) first outlined a four-phase gestalt trajectory in autism drawing on Ann Peters&apos;s (1983) unit-based language-acquisition research.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2, 3</sup> Speech-language pathologist Marge Blanc developed the six-stage <strong className="text-[#0c264d]">Natural Language Acquisition (NLA)</strong> clinical framework (introduced in 2005 and published in 2012) by merging Prizant&apos;s gestalt stages with Laura Lee&apos;s (1974) <strong className="text-[#0c264d]">Developmental Sentence Types (DST)</strong> and <strong className="text-[#0c264d]">Developmental Sentence Scoring (DSS)</strong>.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1, 3, 4</sup> While decades of peer-reviewed studies confirm the communicative and self-regulatory value of echolalia, recent systematic reviews note that formal six-stage NLA intervention protocols remain an emerging clinical framework still undergoing controlled empirical evaluation.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">5, 6</sup>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: ALL SIX NLA STAGES SPELLED OUT (Gold Outer Card — Strictly Icon-Free 2-Per-Row 3D Accent Cards) */}
      <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          The Six Stages of Natural Language Acquisition (NLA)
        </h2>

        <p className="text-sm text-slate-700 leading-relaxed text-left mb-8 max-w-3xl mx-auto">
          Movement across NLA stages is non-linear and fluid—communicators commonly return to earlier scripting stages during stress, illness, sensory overload, or emotional fatigue.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">4</sup>
        </p>

        <ImageWithFallback
          src="/images/autism/autism-support-speech-six-NLA.webp"
          alt="Diagram mapping the six stages of Natural Language Acquisition from whole gestalts and mitigated chunks to complex self-generated grammar"
          className="block mx-auto w-full max-w-full h-auto mb-8 rounded-lg shadow-sm border border-[#ffd166]"
        />

        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Stage 1 */}
          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="pl-2 space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-gray-100">
                <h3 className="text-[#0c264d] font-bold text-base">
                  Whole Gestalts &amp; Episodic Scripts
                </h3>
                <span className="inline-block max-w-full bg-[#0c264d] text-[#ffd166] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded leading-snug">
                  Stage 1
                </span>
              </div>
              <p className="text-xs text-slate-700 leading-relaxed text-left">
                Communicating with intact multi-word scripts, media lines, hummed song melodies, expressive vocal sounds, or paired motor actions tied to an emotional or sensory episode (e.g., <em>&ldquo;Time to head home!&rdquo;</em> whenever ready to leave a room).<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3, 4</sup>
              </p>
            </div>
          </div>

          {/* Stage 2 */}
          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
            <div className="pl-2 space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-gray-100">
                <h3 className="text-[#0c264d] font-bold text-base">
                  Mitigated &amp; Remixed Chunks
                </h3>
                <span className="inline-block max-w-full bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded leading-snug">
                  Stage 2
                </span>
              </div>
              <p className="text-xs text-slate-700 leading-relaxed text-left">
                Trimming longer scripts into smaller reusable starter frames and mixing chunks across contexts—such as splitting <em>&ldquo;Time to head home&rdquo;</em> into <em>&ldquo;Time to...&rdquo;</em> + <em>&ldquo;...eat lunch&rdquo;</em> or <em>&ldquo;...grab headphones.&rdquo;</em><sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">4</sup>
              </p>
            </div>
          </div>

          {/* Stage 3 */}
          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="pl-2 space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-gray-100">
                <h3 className="text-[#0c264d] font-bold text-base">
                  Isolated Words &amp; Two-Concept Pairs
                </h3>
                <span className="inline-block max-w-full bg-[#0c264d] text-[#ffd166] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded leading-snug">
                  Stage 3 · DST
                </span>
              </div>
              <p className="text-xs text-slate-700 leading-relaxed text-left">
                Freeing single words from scripts and combining two standalone meaning units without grammar glue (<em>&ldquo;quiet porch,&rdquo; &ldquo;cold juice,&rdquo; &ldquo;train tunnel&rdquo;</em>), tracked pre-sententially with <em>Developmental Sentence Types (DST)</em>.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1, 4</sup> Shorter utterances can briefly sound less polished than fluent movie quotes even though they mark emerging self-generated language.
              </p>
            </div>
          </div>

          {/* Stage 4 */}
          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
            <div className="pl-2 space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-gray-100">
                <h3 className="text-[#0c264d] font-bold text-base">
                  Beginning Grammar &amp; <i>Wh</i>-Questions
                </h3>
                <span className="inline-block max-w-full bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded leading-snug">
                  Stage 4 · DSS 1–3
                </span>
              </div>
              <p className="text-xs text-slate-700 leading-relaxed text-left">
                Building original early subject–verb sentences—often with natural developmental grammar experiments such as <em>&ldquo;I builded it&rdquo;</em>—aligned with early <em>Developmental Sentence Scoring (DSS)</em> levels, alongside starting to process and ask genuine <i>wh</i>-questions.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1, 4</sup>
              </p>
            </div>
          </div>

          {/* Stage 5 */}
          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="pl-2 space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-gray-100">
                <h3 className="text-[#0c264d] font-bold text-base">
                  Intermediate Grammar &amp; Clauses
                </h3>
                <span className="inline-block max-w-full bg-[#0c264d] text-[#ffd166] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded leading-snug">
                  Stage 5 · DSS 4–6
                </span>
              </div>
              <p className="text-xs text-slate-700 leading-relaxed text-left">
                Expanding self-generated sentences with more varied verb tenses, auxiliary verbs, conjunctions, negatives, and early multi-clause links (<em>DSS</em> Levels 4–6) to narrate past events, future plans, and cause-and-effect ideas.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1, 4</sup>
              </p>
            </div>
          </div>

          {/* Stage 6 */}
          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
            <div className="pl-2 space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-gray-100">
                <h3 className="text-[#0c264d] font-bold text-base">
                  Complex Self-Generated Grammar
                </h3>
                <span className="inline-block max-w-full bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded leading-snug">
                  Stage 6 · DSS 7–8
                </span>
              </div>
              <p className="text-xs text-slate-700 leading-relaxed text-left">
                Full grammatical flexibility across complex subordinate clauses, modal verbs, and nuanced pronoun and tense coordination (<em>DSS</em> Levels 7–8)—while keeping favorite scripts available for humor, shared culture, or low-energy moments.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1, 4</sup>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* BOTTOM BACK BUTTON (RETURNS TO SPEECH & LANGUAGE THERAPY) */}
      <div className="mt-8 mb-12 flex justify-end w-full clear-both">
        <button
          type="button"
          onClick={() => setCurrentArticle?.('autism-speech-therapy')}
          className="bg-[#ffd166] hover:bg-[#0c264d] text-[#0c264d] hover:text-white font-normal py-2.5 px-4 rounded-lg transition-colors duration-200 flex items-center gap-1.5 whitespace-nowrap shrink-0 shadow-sm text-sm"
        >
          <span className="text-lg leading-none">←</span>
          Speech &amp; Language Therapy
        </button>
      </div>

      {/* REFERENCES SECTION (FLUSH, SELF-CONTAINED, CHRONOLOGICAL CLEAN CITATION FORMAT) */}
      <div className="clear-both mt-16 font-spartan">
        <h3 className="font-bold mb-5 text-xl text-[#0c264d]">References</h3>
        <div className="mb-6">
          <h4 className="text-sm uppercase tracking-wider text-[#10b981] font-bold mb-3 border-b border-[#10b981] border-opacity-20 pb-1">
            Cited Studies &amp; Statistics
          </h4>
          <div
            className="text-xs space-y-3 text-slate-600 leading-relaxed text-left"
            style={{ textIndent: 0 }}
          >
            <p>
              1. Lee, L. L. (1974). <i>Developmental Sentence Analysis: A Grammatical Assessment Procedure for Speech and Language Clinicians</i>. Northwestern University Press.
            </p>
            <p>
              2. Peters, A. M. (1983). <i>The Units of Language Acquisition</i>. Cambridge University Press.
            </p>
            <p>
              3. Prizant, B. M. (1983). Language acquisition and communicative behavior in autism: Toward an understanding of the &apos;whole&apos; of it. <i>Journal of Speech and Hearing Disorders</i>.
            </p>
            <p>
              4. Blanc, M. (2012). <i>Natural Language Acquisition on the Autism Spectrum: The Journey from Echolalia to Self-Generated Language</i>. Communication Development Center.
            </p>
            <p>
              5. Bryant, L., Bowen, C., Grove, R., et al. (2024). Systematic review of interventions based on gestalt language processing and Natural Language Acquisition (GLP/NLA): Clinical implications of absence of evidence and cautions for clinicians and parents. <i>Current Developmental Disorders Reports</i>.
            </p>
            <p>
              6. Hutchins, T. L., Knox, S. E., &amp; Fletcher, E. C. (2024). Natural language acquisition and gestalt language processing: A critical analysis of their application to autism and speech language therapy. <i>Autism &amp; Developmental Language Impairments</i>.
            </p>
          </div>
        </div>
        <div>
          <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
            Background Sources
          </h4>
          <ul
            className="list-none text-xs space-y-3 text-slate-600 leading-relaxed text-left p-0 m-0"
            style={{ textIndent: 0 }}
          >
            <li>
              American Speech-Language-Hearing Association (ASHA). <i>Augmentative and Alternative Communication (AAC) Practice Portal</i>.
            </li>
            <li>
              Beukelman, D. R., &amp; Light, J. C. (2020). <i>Augmentative &amp; Alternative Communication: Supporting Children and Adults with Complex Communication Needs</i>. Brookes Publishing.
            </li>
            <li>
              Prizant, B. M., &amp; Rydell, P. J. (1984). Analysis of functions of delayed echolalia in autistic children. <i>Journal of Speech and Hearing Research</i>.
            </li>
            <li>
              Stiegler, L. N. (2015). Examining the echolalia literature: Where do we go from here? <i>American Journal of Speech-Language Pathology</i>.
            </li>
            <li>
              Sutera, R. <i>Introduction to Gestalt Language Processing</i>. YouTube.
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}