import {
  Layers,
  MessageSquare,
  Music,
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
      <div className="mb-8 text-left">
        <p className="text-sm text-slate-700 leading-relaxed text-left">
          While analytic language learners acquire single words first and assemble sentences piece by piece, many autistic individuals are <strong className="text-[#0c264d]">Gestalt Language Processors (GLP)</strong>.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2, 3</sup> They acquire language &ldquo;top-down,&rdquo; storing emotionally meaningful, intonation-rich whole phrases or scripts first and gradually breaking them apart and recombining them into self-generated language over time.
        </p>
      </div>

      {/* SECTION 1: ANALYTIC VS. GESTALT ACQUISITION & RESEARCH LINEAGE (Cyan Outer Card — Icon-Free Architectural Bento) */}
      <section className="bg-[#2abcd4]/20 border-2 border-[#2abcd4] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Top-Down Language Acquisition &amp; Clinical Lineage
        </h2>

        <ImageWithFallback
          src="/images/autism/autism-support-TTtab-speech-gestalt.webp"
          alt="Infographic showing the stages of Gestalt Language Processing from whole phrases to original sentences"
          className="block mx-auto w-full max-w-3xl h-auto mb-6 rounded-lg shadow-sm border border-[#2abcd4]"
        />

        <p className="text-sm text-slate-700 leading-relaxed text-left mb-8 max-w-3xl mx-auto">
          Clinicians often observe gestalt processing across a large proportion of speaking and multimodal autistic learners—though because internal language pathways are difficult to measure directly across the full spectrum, prevalence estimates vary widely.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">4, 5</sup> Rather than treating processing styles as a rigid binary, affirming speech support meets learners inside the units of meaning they naturally use.
        </p>

        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* Bento Tile 1 */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex flex-col">
            <div className="bg-[#f4f4f4] px-5 py-3 border-b border-gray-200 flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs uppercase tracking-wider font-bold text-[#0c264d]">
                Bottom-Up Pathway
              </span>
              <span className="inline-block max-w-full bg-[#0c264d] text-[#2abcd4] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded leading-snug">
                Word-First Builders
              </span>
            </div>
            <div className="p-5 flex-1 space-y-2">
              <h3 className="text-[#0c264d] font-bold text-base">
                Analytic Language Processing
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed text-left">
                Learners treat individual words as standalone building blocks from the beginning—labeling single nouns or actions first (<em>&ldquo;cup,&rdquo; &ldquo;more,&rdquo; &ldquo;up&rdquo;</em>) and gradually linking two or three words into early phrases and sentences.
              </p>
            </div>
          </div>

          {/* Bento Tile 2 */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex flex-col">
            <div className="bg-[#f4f4f4] px-5 py-3 border-b border-gray-200 flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs uppercase tracking-wider font-bold text-[#0c264d]">
                Top-Down Pathway
              </span>
              <span className="inline-block max-w-full bg-[#2abcd4] text-[#0c264d] border border-[#0c264d]/20 text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded leading-snug">
                Intonation Builders
              </span>
            </div>
            <div className="p-5 flex-1 space-y-2">
              <h3 className="text-[#0c264d] font-bold text-base">
                Gestalt Language Processing
                <sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2, 3</sup>
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed text-left">
                Learners capture whole multi-word scripts, melodies, or expressive sound contours linked to vivid lived moments—such as announcing <em>&ldquo;We have liftoff!&rdquo;</em> at the start of a favorite game or repeating <em>&ldquo;Please stand clear of the doors&rdquo;</em> when feeling crowded in a hallway.
              </p>
            </div>
          </div>

          {/* Full-Width Foundation Tile */}
          <div className="lg:col-span-2 bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
            <div className="bg-[#f4f4f4] px-5 py-3 border-b border-gray-200 flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs uppercase tracking-wider font-bold text-[#0c264d]">
                Framework Origins &amp; Evidence Context
              </span>
              <span className="inline-block max-w-full bg-[#0c264d] text-[#2abcd4] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded leading-snug">
                Prizant · Lee · Blanc
              </span>
            </div>
            <div className="p-5 space-y-2">
              <h3 className="text-[#0c264d] font-bold text-base">
                How the Six-Stage Natural Language Acquisition (NLA) Model Was Built
                <sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1, 2, 3</sup>
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed text-left">
                Barry Prizant (1983) first described a four-phase gestalt trajectory in autism drawing on linguist Ann Peters&apos;s work on unit-based language acquisition.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup> Speech-language pathologist Marge Blanc (2012) expanded that progression into the six-stage <strong className="text-[#0c264d]">Natural Language Acquisition (NLA)</strong> framework by pairing Prizant&apos;s four gestalt phases with Laura Lee&apos;s (1974) <strong className="text-[#0c264d]">Developmental Sentence Scoring (DSS)</strong> to track advanced self-generated grammar.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1, 3</sup> While decades of peer-reviewed research confirm the communicative and regulatory value of echolalia, recent systematic reviews note that formal six-stage NLA intervention protocols remain an emerging clinical framework still undergoing controlled empirical evaluation.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">4, 5</sup>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: THE SIX NLA PHASES (Navy Outer Card — Strictly Icon-Free Split-Rail Dossier) */}
      <section className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          From Whole Scripts to Self-Generated Grammar
        </h2>

        <p className="text-sm text-slate-700 leading-relaxed text-left mb-8 max-w-3xl mx-auto">
          Movement across NLA phases is fluid rather than strictly linear—even fluent speakers and advanced gestalt learners commonly lean back on familiar scripts during sensory overload, illness, or emotional fatigue.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup>
        </p>

        <div className="max-w-5xl mx-auto space-y-4">
          {/* Stages 1–2 */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-gray-200">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="lg:col-span-4 min-w-0 bg-[#f4f4f4]/70 p-5 pl-6 flex flex-col justify-center gap-2">
              <span className="inline-block max-w-full bg-[#0c264d] text-[#2abcd4] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded leading-snug self-start">
                NLA Stages 1–2
              </span>
              <h3 className="text-[#0c264d] font-bold text-base">
                Whole Gestalts to Mitigated Frames
                <sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup>
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed text-left">
                Storing emotional scripts and trimming reusable chunks
              </p>
            </div>
            <div className="lg:col-span-8 min-w-0 p-5 space-y-2">
              <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed text-left">
                <li>
                  <strong className="text-[#0c264d]">Stage 1 (Whole Gestalts):</strong> Communicating with intact scripts, song lines, or intonation contours tied to an emotional or sensory episode (e.g., <em>&ldquo;Time to head home!&rdquo;</em> whenever feeling ready to leave any room).
                </li>
                <li>
                  <strong className="text-[#0c264d]">Stage 2 (Mitigated Chunks):</strong> Trimming longer scripts into smaller pieces and swapping endings across situations—splitting <em>&ldquo;Time to head home&rdquo;</em> into <em>&ldquo;Time to...&rdquo;</em> + <em>&ldquo;...eat lunch&rdquo;</em> or <em>&ldquo;...grab headphones.&rdquo;</em>
                </li>
              </ul>
            </div>
          </div>

          {/* Stage 3 */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-gray-200">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]"></div>
            <div className="lg:col-span-4 min-w-0 bg-[#f4f4f4]/70 p-5 pl-6 flex flex-col justify-center gap-2">
              <span className="inline-block max-w-full bg-[#2abcd4] text-[#0c264d] border border-[#0c264d]/20 text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded leading-snug self-start">
                NLA Stage 3
              </span>
              <h3 className="text-[#0c264d] font-bold text-base">
                Isolated Words &amp; Novel Two-Concept Pairs
                <sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup>
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed text-left">
                Freeing standalone concepts out of memorized scripts
              </p>
            </div>
            <div className="lg:col-span-8 min-w-0 p-5 space-y-2">
              <p className="text-xs text-slate-700 leading-relaxed text-left">
                Communicators begin pulling individual words out of larger chunks and combining two standalone concepts without grammar glue—such as <em>&ldquo;quiet porch,&rdquo; &ldquo;cold juice,&rdquo;</em> or <em>&ldquo;train tunnel.&rdquo;</em> Because short two-word pairs sound less polished than fluent movie quotes, Stage 3 can look like regression at first glance even though it marks a major step toward self-generated speech.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup>
              </p>
            </div>
          </div>

          {/* Stages 4–6 */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-gray-200">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="lg:col-span-4 min-w-0 bg-[#f4f4f4]/70 p-5 pl-6 flex flex-col justify-center gap-2">
              <span className="inline-block max-w-full bg-[#0c264d] text-[#2abcd4] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded leading-snug self-start">
                NLA Stages 4–6
              </span>
              <h3 className="text-[#0c264d] font-bold text-base">
                Beginning to Complex Self-Generated Grammar
                <sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1, 3</sup>
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed text-left">
                Original verb sentences, spontaneous questions, and complex syntax
              </p>
            </div>
            <div className="lg:col-span-8 min-w-0 p-5 space-y-2">
              <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed text-left">
                <li>
                  <strong className="text-[#0c264d]">Stage 4 (Early Grammar &amp; <i>Wh</i>-Questions):</strong> Learners assemble original early sentences—often showing natural developmental grammar experiments like <em>&ldquo;I builded it&rdquo;</em>—and begin processing and asking genuine <i>wh</i>-questions.
                </li>
                <li>
                  <strong className="text-[#0c264d]">Stages 5–6 (Advanced Sentence Structure):</strong> Utterances expand into multi-clause grammar and nuanced tense markers aligned with higher Developmental Sentence Scoring (DSS) benchmarks.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1, 3</sup>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: AFFIRMING PARTNER & AAC MODELING STRATEGIES (Cyan Outer Card — Wide Horizontal Blocks With Double-Ring Badges + Large Video) */}
      <section className="bg-[#2abcd4]/20 border-2 border-[#2abcd4] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Everyday Partner &amp; AAC Modeling Strategies
        </h2>

        <p className="text-sm text-slate-700 leading-relaxed text-left mb-8 max-w-3xl mx-auto">
          Supporting a gestalt communicator centers on honoring the meaning inside current scripts while modeling natural, easy-to-remix phrases during low-pressure shared moments.
        </p>

        <div className="max-w-5xl mx-auto space-y-4">
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="w-10 h-10 rounded-full bg-[#0c264d] text-[#2abcd4] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#2abcd4] mt-0.5">
              <Music className="w-5 h-5 text-[#2abcd4]" color="#2abcd4" strokeWidth={2.25} />
            </div>
            <div className="pr-2 flex-1 min-w-0">
              <h3 className="text-[#0c264d] font-bold text-base mb-1">
                Trace the Lived &amp; Emotional Context Together
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed text-left">
                Notice when a script surfaces, what sensory shifts just occurred, and the speaker&apos;s facial or posture cues so you can respond to the underlying feeling rather than correcting literal word choices.
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]"></div>
            <div className="w-10 h-10 rounded-full bg-[#2abcd4] text-[#0c264d] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0c264d] mt-0.5">
              <MessageSquare className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
            </div>
            <div className="pr-2 flex-1 min-w-0">
              <h3 className="text-[#0c264d] font-bold text-base mb-1">
                Model Mitigable First-Person &amp; Joint Frames
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed text-left">
                Offer natural comments from a shared or first-person perspective during daily routines (<em>&ldquo;Let&apos;s take five,&rdquo; &ldquo;That blender is loud,&rdquo; &ldquo;I&apos;m ready to roll&rdquo;</em>) instead of second-person prompts (<em>&ldquo;Do you want a break?&rdquo;</em>) that frequently get echoed back with reversed pronouns.
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="w-10 h-10 rounded-full bg-[#0c264d] text-[#2abcd4] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#2abcd4] mt-0.5">
              <Layers className="w-5 h-5 text-[#2abcd4]" color="#2abcd4" strokeWidth={2.25} />
            </div>
            <div className="pr-2 flex-1 min-w-0">
              <h3 className="text-[#0c264d] font-bold text-base mb-1">
                Pair Whole-Phrase Buttons With Core Words on AAC
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed text-left">
                Include whole-phrase buttons, expressive exclamations, and favorite scripts alongside individual core words on AAC systems so multimodal gestalt learners can share immediate emotions while exploring word-by-word combinations at their own pace.
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]"></div>
            <div className="w-10 h-10 rounded-full bg-[#2abcd4] text-[#0c264d] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0c264d] mt-0.5">
              <Sparkles className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
            </div>
            <div className="pr-2 flex-1 min-w-0">
              <h3 className="text-[#0c264d] font-bold text-base mb-1">
                Ease Back on Open <i>Wh</i>-Quizzes in Early Phases
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed text-left">
                While a learner is primarily communicating in whole or mitigated chunks, rely on relaxed declarative observations and visual choices rather than rapid-fire <i>who/what/why</i> testing questions.
              </p>
            </div>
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
              2. Prizant, B. M. (1983). Language acquisition and communicative behavior in autism: Toward an understanding of the &apos;whole&apos; of it. <i>Journal of Speech and Hearing Disorders</i>.
            </p>
            <p>
              3. Blanc, M. (2012). <i>Natural Language Acquisition on the Autism Spectrum: The Journey from Echolalia to Self-Generated Language</i>. Communication Development Center.
            </p>
            <p>
              4. Bryant, L., Bowen, C., Grove, R., et al. (2024). Systematic review of interventions based on gestalt language processing and Natural Language Acquisition (GLP/NLA): Clinical implications of absence of evidence and cautions for clinicians and parents. <i>Current Developmental Disorders Reports</i>.
            </p>
            <p>
              5. Hutchins, T. L., Knox, S. E., &amp; Fletcher, E. C. (2024). Natural language acquisition and gestalt language processing: A critical analysis of their application to autism and speech language therapy. <i>Autism &amp; Developmental Language Impairments</i>.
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
              Peters, A. M. (1983). <i>The Units of Language Acquisition</i>. Cambridge University Press.
            </li>
            <li>
              Stiegler, L. N. (2015). Examining the echolalia literature: Where do we go from here? <i>American Journal of Speech-Language Pathology</i>.
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}