import {
  Activity,
  Clock,
  MessageSquare,
  MonitorSmartphone,
  Sparkles,
  Users,
  Volume2,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { ImageWithFallback } from '../../../../figma/ImageWithFallback';
import { YouTubeVideoCard } from '../../../../YouTubeVideoCard';

interface SpeechFoundationsTabProps {
  setCurrentArticle?: (article: string) => void;
}

export function SpeechFoundationsTab({
  setCurrentArticle,
}: SpeechFoundationsTabProps) {
  const navigate = useNavigate();

  return (
    <div className="space-y-8 font-spartan w-full max-w-full min-w-0 animate-fadeIn">
      {/* SECTION 1: AUTONOMOUS COMMUNICATION & ENVIRONMENT (Dark Cyan Outer Card) */}
      <section className="bg-[#0A9DC4]/15 border-2 border-[#0A9DC4] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Autonomous Communication &amp; The Communication Environment
        </h2>

        <ImageWithFallback
          src="/images/autism/autism-support-TTtab-speech-intro.webp"
          alt="Illustration representing autonomous, neurodiversity-affirming speech and language therapy"
          className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#0A9DC4]"
        />

        <p className="text-sm text-slate-700 leading-relaxed text-left mb-4 max-w-3xl mx-auto">
          Modern, neurodiversity-affirming speech therapy has shifted away from compliance-based models or trying to make autistic individuals sound &ldquo;indistinguishable from their peers.&rdquo; Instead, the focus is on fostering <strong className="text-[#0c264d]">autonomous communication</strong>—supporting a person to say what they want, to whom they want, when they want, using whatever tools fit them best.
        </p>

        <p className="text-sm text-slate-700 leading-relaxed text-left mb-8 max-w-3xl mx-auto">
          Communication depends just as much on how partners interact and set up the sensory space as it does on the tools an individual uses.
        </p>

        {/* Wide Horizontal Feature Blocks — Alternating Standard Dark Cyan+Gold & Inverted Gold+Dark Cyan Double-Ring Badges */}
        <div className="max-w-5xl mx-auto space-y-4">
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
            <div className="w-10 h-10 rounded-full bg-[#0A9DC4] text-white flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166] mt-0.5">
              <Clock className="w-5 h-5 text-white" color="#ffffff" strokeWidth={2.25} />
            </div>
            <div className="pr-2 flex-1 min-w-0">
              <h3 className="text-[#0c264d] font-bold text-base mb-1">
                Allow Unhurried Wait Time
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed text-left">
                Pause quietly after asking a question or sharing a comment instead of rushing to repeat or rephrase. While some autistic people only need a few extra seconds to organize a reply, individuals with higher support needs—or anyone filtering background noise, navigating sensory overload, or coordinating a motor-speech or AAC response—may need 10 to 15 seconds (or longer) to process and respond.
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
            <div className="w-10 h-10 rounded-full bg-[#ffd166] text-[#0c264d] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0A9DC4] mt-0.5">
              <MessageSquare className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
            </div>
            <div className="pr-2 flex-1 min-w-0">
              <h3 className="text-[#0c264d] font-bold text-base mb-1">
                Reduce Verbal Pressure With Declarative Language
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed text-left">
                Cut back on rapid-fire quiz questions and constant prompts to perform on cue. Offering relaxed, concrete observations (e.g., <em>&ldquo;I see you&apos;re lining up the blue trains&rdquo;</em> or <em>&ldquo;It&apos;s getting pretty loud in here—I&apos;m going to dim the lights&rdquo;</em>) invites connection without putting someone on the spot, helping both learners with higher support needs and speaking individuals who freeze under direct questioning.
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
            <div className="w-10 h-10 rounded-full bg-[#0A9DC4] text-white flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166] mt-0.5">
              <Users className="w-5 h-5 text-white" color="#ffffff" strokeWidth={2.25} />
            </div>
            <div className="pr-2 flex-1 min-w-0">
              <h3 className="text-[#0c264d] font-bold text-base mb-1">
                Honor All Forms of Communication
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed text-left">
                Treat every way a person connects as equally valid—spoken words, scripts or echolalia, AAC devices, picture cards, typing, texting, gestures, vocalizations, hand-leading, eye gaze, or stepping away to signal a break. Responding consistently shows communicators at every support level that their voice carries weight, including speaking autistic people who rely on non-spoken backups during overwhelm.
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
            <div className="w-10 h-10 rounded-full bg-[#ffd166] text-[#0c264d] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0A9DC4] mt-0.5">
              <Sparkles className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
            </div>
            <div className="pr-2 flex-1 min-w-0">
              <h3 className="text-[#0c264d] font-bold text-base mb-1">
                Model Communication Supports Without Pressure
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed text-left">
                When someone uses an AAC device, picture board, break card, or written choice menu, use it alongside them naturally while talking (aided language input)—for example, tapping &ldquo;drink&rdquo; while pouring water or pointing to &ldquo;break&rdquo; before moving to a quieter space. Skip forced hand-over-hand guidance or demands to copy you on the spot; low-pressure modeling builds trust and independent use over time.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: GESTALT LANGUAGE PROCESSING, ECHOLALIA & SCRIPTING (Gold Outer Card — Icon-Free Split-Rail + Infographics + Clinical How-To Guides + Supplementary Videos) */}
      <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Gestalt Language Processing, Echolalia &amp; Scripting
        </h2>

        <p className="text-sm text-slate-700 leading-relaxed text-left mb-8 max-w-3xl mx-auto">
          While analytic language learners acquire single words first and assemble sentences piece by piece, many autistic individuals are <strong className="text-[#0c264d]">Gestalt Language Processors (GLP)</strong>.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2, 6</sup> They acquire language &ldquo;top-down,&rdquo; storing emotionally meaningful whole phrases or scripts first and gradually breaking them apart and recombining them into self-generated language over time.
        </p>

        {/* Paired Split-Rail Overview + Infographic + Independent Clinical How-To Card + Supplementary Video */}
        <div className="max-w-5xl mx-auto space-y-10">
          {/* Pair 1: Gestalt Language Processing */}
          <div className="space-y-4">
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-gray-200">
              <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
              <div className="lg:col-span-4 min-w-0 bg-[#f4f4f4]/70 p-5 pl-6 flex flex-col justify-center gap-2">
                <span className="inline-block max-w-full bg-[#0A9DC4] text-white text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded leading-snug self-start">
                  Top-Down Path
                </span>
                <h3 className="text-[#0c264d] font-bold text-base">
                  Gestalt Language Processing
                  <sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2, 6</sup>
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed text-left">
                  Whole phrases anchored to melody, emotion, and lived context
                </p>
              </div>
              <div className="lg:col-span-8 min-w-0 p-5 space-y-3">
                <p className="text-sm text-slate-700 leading-relaxed text-left">
                  First linked to autism in Barry Prizant&apos;s 1983 language-acquisition work and later organized into a six-stage clinical model in Marge Blanc&apos;s <strong className="text-[#0c264d]">Natural Language Acquisition (NLA)</strong> framework, gestalt processing describes learners who capture whole multi-word chunks tied to rich intonation and memorable situations before parsing individual words.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2, 6</sup>
                </p>
                <ul className="list-disc ml-5 text-xs text-slate-700 space-y-1.5 leading-relaxed text-left">
                  <li><strong className="text-[#0c264d]">Episodic Meaning Over Literal Words:</strong> A learner might announce <em>&ldquo;We have liftoff!&rdquo;</em> whenever starting an exciting game or repeat <em>&ldquo;Please stand clear of the doors&rdquo;</em> when feeling crowded during a hallway transition.</li>
                  <li><strong className="text-[#0c264d]">Current Research Context:</strong> Decades of research confirm that echoed scripts serve real communicative functions, while formal six-stage NLA intervention protocols remain an emerging clinical approach still undergoing independent empirical evaluation.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1, 3, 9, 10</sup></li>
                </ul>
              </div>
            </div>

            <ImageWithFallback
              src="/images/autism/autism-support-TTtab-speech-gestalt.webp"
              alt="Infographic showing the stages of Gestalt Language Processing from whole phrases to original sentences"
              className="block mx-auto w-full max-w-3xl h-auto rounded-lg shadow-sm border border-[#ffd166]"
            />

            {/* Independent Clinical How-To Card: Supporting Gestalt Language Development */}
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
              <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
              <div className="bg-[#f4f4f4] pl-6 pr-5 py-3 border-b border-gray-200 flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-[#0c264d] font-bold text-base">
                  How Gestalt Language Develops &amp; Ways to Support Each Phase
                </h3>
                <span className="inline-block max-w-full bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded leading-snug">
                  Clinical How-To Guide
                </span>
              </div>

              <div className="pl-6 pr-5 py-5 space-y-5">
                <p className="text-sm text-slate-700 leading-relaxed text-left">
                  Clinicians frequently report that a large share of autistic communicators draw on gestalt processing—though because internal language pathways are difficult to measure directly across speaking and nonspeaking profiles, prevalence estimates vary widely.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">9, 10</sup> Rather than treating language styles as a strict all-or-nothing binary, affirming therapy meets learners where they are and models natural chunks they can gradually remix.
                </p>

                {/* Subsection 1: How Whole Chunks Break Down Into Flexible Grammar (Top Border Only) */}
                <div className="bg-[#f4f4f4]/70 rounded-lg p-4 border-t-2 border-[#0A9DC4] space-y-2">
                  <h4 className="text-[#0c264d] font-bold text-sm">
                    From Whole Scripts to Self-Generated Grammar
                    <sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2, 6</sup>
                  </h4>
                  <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed text-left">
                    <li>
                      <strong className="text-[#0c264d]">Whole Scripts to Mitigated Frames (NLA Stages 1–2):</strong> Communicators typically begin with intact scripts, song melodies, or expressive sound patterns (Stage 1), then start trimming and swapping pieces across situations—such as splitting <em>&ldquo;Time to head home&rdquo;</em> into reusable frames like <em>&ldquo;Time to...&rdquo;</em> + <em>&ldquo;...eat lunch&rdquo;</em> or <em>&ldquo;...grab headphones&rdquo;</em> (Stage 2).<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">6</sup>
                    </li>
                    <li>
                      <strong className="text-[#0c264d]">Isolating Single Concepts &amp; Building Grammar (NLA Stages 3–6):</strong> Learners next pull standalone words out of chunks to form novel two-concept pairs like <em>&ldquo;quiet porch&rdquo;</em> or <em>&ldquo;cold juice&rdquo;</em> (Stage 3)—which can temporarily sound less polished than fluent movie quotes even though it reflects growing independence—before constructing original verb sentences and spontaneous questions across Stages 4–6.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">6</sup>
                    </li>
                    <li>
                      <strong className="text-[#0c264d]">Fluid Movement Under Stress:</strong> Even fluent speakers and advanced gestalt learners commonly lean back on comforting scripts during sensory overload, illness, or fatigue.
                    </li>
                  </ul>
                </div>

                {/* Subsection 2: Everyday Partner & Therapy Strategies (Top Border Only) */}
                <div className="bg-[#f4f4f4]/70 rounded-lg p-4 border-t-2 border-[#ffd166] space-y-2">
                  <h4 className="text-[#0c264d] font-bold text-sm">
                    Everyday Partner &amp; AAC Modeling Strategies
                  </h4>
                  <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed text-left">
                    <li>
                      <strong className="text-[#0c264d]">Trace the Lived Context Together:</strong> Notice when a script appears, what sensory shifts just happened, and the speaker&apos;s facial or body cues so you can validate the underlying feeling rather than correcting literal wording.
                    </li>
                    <li>
                      <strong className="text-[#0c264d]">Model Mitigable First-Person &amp; Shared Frames:</strong> Offer short, natural comments from a shared or first-person perspective during daily routines (<em>&ldquo;Let&apos;s take five,&rdquo; &ldquo;That blender is loud,&rdquo; &ldquo;I&apos;m ready to roll&rdquo;</em>) instead of second-person prompts (<em>&ldquo;Do you want a break?&rdquo;</em>) that often get echoed back with reversed pronouns.
                    </li>
                    <li>
                      <strong className="text-[#0c264d]">Pair Phrase Buttons With Core Words on AAC:</strong> Include whole-phrase buttons and favorite scripts alongside individual core vocabulary on AAC systems so multimodal learners can express immediate emotions while exploring word-by-word combinations at their own pace.
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            <YouTubeVideoCard
              videoId="O6Sbqktp_5o"
              heading="Featured Video: Introduction to Gestalt Language Processing (Ryann Sutera, SLP)"
              iframeTitle="Introduction to Gestalt Language Processing"
              sourceLabel="Supplementary SLP Walkthrough"
              caption="In this supplementary video overview, speech-language pathologist Ryann Sutera walks through how intonation-driven learners store emotional scripts and gradually remix chunks toward self-generated speech."
              variant="light"
            />
          </div>

          {/* Pair 2: Immediate & Delayed Echolalia */}
          <div className="space-y-4">
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-gray-200">
              <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
              <div className="lg:col-span-4 min-w-0 bg-[#f4f4f4]/70 p-5 pl-6 flex flex-col justify-center gap-2">
                <span className="inline-block max-w-full bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded leading-snug self-start">
                  Real-Time Tool
                </span>
                <h3 className="text-[#0c264d] font-bold text-base">
                  Immediate &amp; Delayed Echolalia
                  <sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1, 3</sup>
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed text-left">
                  Functional repetition for turn-taking, processing, and regulation
                </p>
              </div>
              <div className="lg:col-span-8 min-w-0 p-5 space-y-3">
                <p className="text-sm text-slate-700 leading-relaxed text-left">
                  Landmark functional analyses identified <strong className="text-[#0c264d]">seven communicative categories of immediate echolalia</strong> and <strong className="text-[#0c264d]">14 functional categories of delayed echolalia</strong>—demonstrating that echoing supports turn-taking, verbal rehearsal, motor self-regulation, protesting, requesting, and affirming choices.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1, 3</sup>
                </p>
                <ul className="list-disc ml-5 text-xs text-slate-700 space-y-1.5 leading-relaxed text-left">
                  <li><strong className="text-[#0c264d]">Immediate Echolalia:</strong> Repeating words right after hearing them—for instance, echoing <em>&ldquo;Ready for your boots?&rdquo;</em> while stepping toward the door to confirm &ldquo;yes&rdquo; and hold a conversational turn.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup></li>
                  <li><strong className="text-[#0c264d]">Delayed Echolalia:</strong> Recalling lines from books, shows, songs, or earlier conversations hours or months later to label a parallel emotion, request a familiar routine, or steady the nervous system.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup></li>
                </ul>
              </div>
            </div>

            <ImageWithFallback
              src="/images/autism/autism-support-TTtab-speech-echolalia.webp"
              alt="Infographic explaining how immediate and delayed echolalia work for processing, communicating, regulating, and learning"
              className="block mx-auto w-full max-w-3xl h-auto rounded-lg shadow-sm border border-[#ffd166]"
            />

            {/* Independent Clinical How-To Card: Supporting Echolalia & Scaffolding Comprehension */}
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
              <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
              <div className="bg-[#f4f4f4] pl-6 pr-5 py-3 border-b border-gray-200 flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-[#0c264d] font-bold text-base">
                  How to Respond to Echolalia &amp; Scaffold Receptive Understanding
                </h3>
                <span className="inline-block max-w-full bg-[#0A9DC4] text-white text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded leading-snug">
                  Comprehension &amp; Recasting
                </span>
              </div>

              <div className="pl-6 pr-5 py-5 space-y-5">
                <p className="text-sm text-slate-700 leading-relaxed text-left">
                  Clinical studies comparing <strong className="text-[#0c264d]">high-constraint utterances</strong> (direct test questions and commands) with <strong className="text-[#0c264d]">low-constraint utterances</strong> (relaxed comments and pauses) show that heavy adult questioning tends to increase reflexive echoing when auditory comprehension is taxed.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">5</sup> Lowering verbal demand while making meaning visible helps communicators move from automatic repetition toward flexible expression.
                </p>

                {/* Subsection 1: Reading Prosody & Lowering Linguistic Constraint (Top Border Only) */}
                <div className="bg-[#f4f4f4]/70 rounded-lg p-4 border-t-2 border-[#0A9DC4] space-y-2">
                  <h4 className="text-[#0c264d] font-bold text-sm">
                    Read Prosody Cues &amp; Lower Question Pressure
                    <sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1, 5</sup>
                  </h4>
                  <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed text-left">
                    <li>
                      <strong className="text-[#0c264d]">Listen to Tone, Pacing &amp; Posture:</strong> Repeating <em>&ldquo;Clean-up time&rdquo;</em> in a bright cadence while reaching for a bin usually signals cooperation, whereas repeating the same phrase sharply while turning away often signals protest or transition overload—and whispering steps aloud while zipping a jacket supports motor self-guidance.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup>
                    </li>
                    <li>
                      <strong className="text-[#0c264d]">Swap Spoken Either/Or Traps for Visual Choices:</strong> When a spoken choice like <em>&ldquo;Do you want your raincoat or fleece?&rdquo;</em> simply triggers an echo of the final word (<em>&ldquo;fleece&rdquo;</em>) even when the person dislikes it, hold both items up silently or point to photo icons so the learner can scan, reach, or tap with clear comprehension.
                    </li>
                  </ul>
                </div>

                {/* Subsection 2: Visual Anchors & Naturalistic Recasting (Top Border Only) */}
                <div className="bg-[#f4f4f4]/70 rounded-lg p-4 border-t-2 border-[#ffd166] space-y-2">
                  <h4 className="text-[#0c264d] font-bold text-sm">
                    Scaffold Flexible Meaning With Visuals &amp; Low-Pressure Recasts
                  </h4>
                  <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed text-left">
                    <li>
                      <strong className="text-[#0c264d]">Recast Echoes Into Short, Functional Phrases:</strong> Acknowledge the echo and gently model a concise phrase matching the learner&apos;s intent—for example, if they repeat <em>&ldquo;Backpack feels heavy?&rdquo;</em> while dropping their bag, reply warmly, <em>&ldquo;Heavy backpack—let&apos;s set it down.&rdquo;</em>
                    </li>
                    <li>
                      <strong className="text-[#0c264d]">Build Multi-Concept Links Inside Real Tasks:</strong> Pair concrete visuals with everyday actions so two-part relationships make immediate sense, such as <em>action + spot</em> (<em>&ldquo;hang by the door&rdquo;</em>), <em>attribute + object</em> (<em>&ldquo;striped mug,&rdquo; &ldquo;shaded bench&rdquo;</em>), or <em>tool + purpose</em> (<em>&ldquo;earplugs for assembly&rdquo;</em>).
                    </li>
                    <li>
                      <strong className="text-[#0c264d]">Keep Necessities Unconditional:</strong> Keep food, water, comfort items, and sensory regulation tools freely accessible rather than withholding basic needs to demand non-echoed speech.
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            <YouTubeVideoCard
              videoId="gQz5mAH8Gh8"
              heading="Featured Video: Supporting Children Who Rely on Echolalia Toward Flexible Communication"
              iframeTitle="Step-by-Step Parent Guide to Moving From Echolalia to Flexible Communication"
              sourceLabel="Supplementary Parent Walkthrough"
              caption="This supplementary parent walkthrough illustrates practical home ways to check receptive understanding, pair spoken words with concrete visuals, and step back from constant quizzing."
              variant="light"
            />
          </div>

          {/* Pair 3: Purposeful Scripting & Shared Routines */}
          <div className="space-y-4">
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-gray-200">
              <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
              <div className="lg:col-span-4 min-w-0 bg-[#f4f4f4]/70 p-5 pl-6 flex flex-col justify-center gap-2">
                <span className="inline-block max-w-full bg-[#0c264d] text-[#ffd166] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded leading-snug self-start">
                  Social Navigation
                </span>
                <h3 className="text-[#0c264d] font-bold text-base">
                  Purposeful Scripting
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed text-left">
                  Rehearsed dialogue, media quotes, and low-drain social bridges
                </p>
              </div>
              <div className="lg:col-span-8 min-w-0 p-5 space-y-3">
                <p className="text-sm text-slate-700 leading-relaxed text-left">
                  Across childhood, adolescence, and adulthood, autistic people commonly draw from memorized media lines or pre-planned conversational scripts—such as rehearsing a café order in advance, trading favorite game quotes with friends, or keeping reliable hallway greetings ready—to connect without the heavy cognitive drain of improvising speech on the spot.
                </p>
                <ul className="list-disc ml-5 text-xs text-slate-700 space-y-1.5 leading-relaxed text-left">
                  <li><strong className="text-[#0c264d]">Conserves Executive &amp; Sensory Bandwidth:</strong> Familiar phrasing lowers social uncertainty and leaves energy available for listening and sensory regulation.</li>
                  <li><strong className="text-[#0c264d]">Shared Cultural Shorthand:</strong> Quoting favorite shows, lyrics, or podcasts often serves as affectionate humor and community bonding rather than a symptom to extinguish.</li>
                </ul>
              </div>
            </div>

            <ImageWithFallback
              src="/images/autism/autism-support-TTtab-speech-scripting.webp"
              alt="Infographic showing how scripting works by storing meaningful phrases, cueing them in real time, and mapping scripts to intended meaning"
              className="block mx-auto w-full max-w-3xl h-auto rounded-lg shadow-sm border border-[#ffd166]"
            />

            {/* Independent Clinical How-To Card: Expanding Spontaneous Dialogue Around Scripts, Routines & Interests */}
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
              <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
              <div className="bg-[#f4f4f4] pl-6 pr-5 py-3 border-b border-gray-200 flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-[#0c264d] font-bold text-base">
                  Building Spontaneous Dialogue Around Scripts, Joint Routines &amp; Passions
                </h3>
                <span className="inline-block max-w-full bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded leading-snug">
                  Routines &amp; Interests
                </span>
              </div>

              <div className="pl-6 pr-5 py-5 space-y-5">
                <p className="text-sm text-slate-700 leading-relaxed text-left">
                  Rather than trying to eliminate comforting or expressive scripts, evidence-based naturalistic therapies help communicators expand into spontaneous initiation when memorized lines alone don&apos;t cover a new moment—combining <strong className="text-[#0c264d]">Joint Action Routines (JARs)</strong>, <strong className="text-[#0c264d]">Naturalistic Developmental Behavioral Interventions (NDBIs)</strong>, and special-interest engagement.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">4, 7, 8</sup>
                </p>

                {/* Subsection 1: Joint Action Routines & Environmental Arrangement (Top Border Only) */}
                <div className="bg-[#f4f4f4]/70 rounded-lg p-4 border-t-2 border-[#0A9DC4] space-y-2">
                  <h4 className="text-[#0c264d] font-bold text-sm">
                    Use Joint Action Routines &amp; Playful Openings
                    <sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">4, 7</sup>
                  </h4>
                  <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed text-left">
                    <li>
                      <strong className="text-[#0c264d]">Predictable Roles Lower Initiation Friction:</strong> Joint Action Routines organize shared activities—such as assembling a marble run, potting herbs, mixing smoothie ingredients, or co-building a digital map—around a clear theme, logical step sequence, and defined partner roles.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">4</sup> Knowing the routine frees learners to initiate turns, direct a partner, or comment when something changes.
                    </li>
                    <li>
                      <strong className="text-[#0c264d]">Create Natural Openings Inside Learner-Led Play:</strong> Drawing on NDBI environmental-arrangement strategies, invite genuine initiation without tabletop drills—such as setting out watercolor paper before the brush, pausing expectantly mid-countdown before launching a foam rocket, or adding a playful surprise (like placing a winter hat on a dinosaur model) and waiting quietly for a laugh, gesture, AAC tap, or comment.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">7</sup>
                    </li>
                  </ul>
                </div>

                {/* Subsection 2: Special Interests & Intrinsic Social Payoffs (Top Border Only) */}
                <div className="bg-[#f4f4f4]/70 rounded-lg p-4 border-t-2 border-[#ffd166] space-y-2">
                  <h4 className="text-[#0c264d] font-bold text-sm">
                    Bridge From Special Interests &amp; Rely on Intrinsic Payoffs
                    <sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">7, 8</sup>
                  </h4>
                  <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed text-left">
                    <li>
                      <strong className="text-[#0c264d]">Meet Inside Preferred Interests:</strong> In a survey of autistic adults, 96.2% reported that preferred interests should be encouraged and 46.8% actively used their passions to engage others in conversation.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">8</sup> Joining a person&apos;s favorite topic—transit systems, astronomy, animation, or coding—turns familiar scripts into natural springboards for back-and-forth commentary and peer clubs.
                    </li>
                    <li>
                      <strong className="text-[#0c264d]">Keep Consequences Natural to the Activity:</strong> In naturalistic practice, the payoff for communicating is the shared moment itself—watching the marble drop through the chute, seeing a partner act out a silly direction, or trading favorite facts—so initiating conversation feels intrinsically worthwhile rather than transactional.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">7</sup>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            <YouTubeVideoCard
              videoId="H22zNSY5338"
              heading="Featured Video: How to Stop Children from Scripting and Initiate Conversations"
              iframeTitle="How to Stop Children from Scripting and Initiate Conversations"
              sourceLabel="Supplementary Play Walkthrough"
              caption="While its title uses traditional phrasing, this supplementary walkthrough shows how repeatable everyday play routines give young learners structured openings to practice requesting, commenting, and turn-taking."
              variant="light"
            />
          </div>
        </div>
      </section>

      {/* SECTION 3: COMMON SPEECH DIFFERENCES, MOTOR SPEECH, VOCAL TICS & AAC BASICS (Dark Cyan Outer Card — Architectural Bento) */}
      <section className="bg-[#0A9DC4]/15 border-2 border-[#0A9DC4] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Common Speech Differences, Motor Speech &amp; AAC Basics
        </h2>

        <ImageWithFallback
          src="/images/autism/autism-support-TTtab-speech-diff-charcteristics.webp"
          alt="Illustration showing diverse autistic speech differences and communication traits"
          className="block mx-auto w-full max-w-3xl h-auto mb-6 rounded-lg shadow-sm border border-[#0A9DC4]"
        />

        <p className="text-sm text-slate-700 leading-relaxed text-left mb-8 max-w-3xl mx-auto">
          Autistic communication spans speaking, inconsistently speaking, and nonspeaking profiles. Recognizing natural speech characteristics alongside motor-speech, vocal tic, and sensory factors ensures therapy supports comfort and clarity rather than forced conformity.
        </p>

        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Bento Tile 1 */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex flex-col">
            <div className="bg-[#f4f4f4] px-5 py-3 border-b border-gray-200 flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs uppercase tracking-wider font-bold text-[#0c264d]">
                Voice &amp; Rhythm
              </span>
              <span className="inline-block max-w-full bg-[#0A9DC4] text-white text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded leading-snug">
                Speech Patterns
              </span>
            </div>
            <div className="p-5 flex-1">
              <div className="flex items-start gap-3 mb-3">
                <Volume2 className="w-6 h-6 text-[#0A9DC4] shrink-0 mt-0.5" color="#0A9DC4" strokeWidth={2.25} />
                <h3 className="text-[#0c264d] font-bold text-base">
                  Speech Characteristics
                </h3>
              </div>
              <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed text-left">
                <li><strong className="text-[#0c264d]">Prosody &amp; Fluency:</strong> Unique pitch, melody, rhythm, or monotone/sing-song cadence.</li>
                <li><strong className="text-[#0c264d]">Uptalk:</strong> Delivering statements with a rising inflection that can sound like a question.</li>
                <li><strong className="text-[#0c264d]">Tone, Volume &amp; Pace:</strong> Shifts in loudness or speed tied to excitement, focus, or sensory overload.</li>
                <li><strong className="text-[#0c264d]">Unique Vocalizations:</strong> Expressive sounds or vocal stims that regulate the nervous system or communicate emotion.</li>
              </ul>
            </div>
          </div>

          {/* Bento Tile 2 */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex flex-col">
            <div className="bg-[#f4f4f4] px-5 py-3 border-b border-gray-200 flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs uppercase tracking-wider font-bold text-[#0c264d]">
                Access Barriers
              </span>
              <span className="inline-block max-w-full bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded leading-snug">
                Clinical Support
              </span>
            </div>
            <div className="p-5 flex-1 flex flex-col justify-between">
              <div>
                <div className="flex items-start gap-3 mb-3">
                  <MonitorSmartphone className="w-6 h-6 text-[#0c264d] shrink-0 mt-0.5" color="#0c264d" strokeWidth={2.25} />
                  <h3 className="text-[#0c264d] font-bold text-base">
                    Common Speech Challenges &amp; AAC
                  </h3>
                </div>
                <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed text-left">
                  <li><strong className="text-[#0c264d]">Motor Speech (Apraxia / Dyspraxia):</strong> Difficulty coordinating lips, jaw, and tongue to turn clear internal thoughts into spoken words.</li>
                  <li><strong className="text-[#0c264d]">Situational Mutism &amp; Shutdowns:</strong> Temporary loss of reliable speech during intense anxiety, burnout, or sensory overload.</li>
                  <li><strong className="text-[#0c264d]">Auditory &amp; Receptive Processing:</strong> Needing visual cues or extra pause time to unpack fast multi-step spoken instructions.</li>
                  <li><strong className="text-[#0c264d]">AAC Does Not Hinder Speech:</strong> Research consistently shows Augmentative and Alternative Communication supports language growth and lowers frustration.</li>
                </ul>
              </div>

              {/* Option A Cross-Link to Standalone Social AAC Guide */}
              <div className="mt-4 pt-3 border-t-2 border-[#0A9DC4] flex flex-col gap-2.5 print:hidden">
                <p className="text-xs text-slate-700 leading-relaxed text-left">
                  <strong className="text-[#0c264d]">Teaching AAC for hangouts and conversation?</strong> Explore step-by-step modeling, special-interest pages, and quick-fire pacing buttons.
                </p>
                <button
                  type="button"
                  onClick={() => setCurrentArticle?.('autism-aac-social')}
                  className="bg-[#ffd166] hover:bg-[#0c264d] text-[#0c264d] hover:text-white font-bold py-2 px-3.5 rounded-lg transition-colors duration-200 self-start shadow-sm text-xs"
                >
                  Using AAC for Social Communication →
                </button>
              </div>
            </div>
          </div>

          {/* Full-Width Bento Foundation Tile: Vocal Tics vs. Vocal Stims & Echolalia */}
          <div className="md:col-span-2 bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex flex-col">
            <div className="bg-[#f4f4f4] px-5 py-3 border-b border-gray-200 flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs uppercase tracking-wider font-bold text-[#0c264d]">
                Voice &amp; Overlap
              </span>
              <span className="inline-block max-w-full bg-[#0c264d] text-[#ffd166] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded leading-snug">
                Co-Occurring Tics
              </span>
            </div>
            <div className="p-5 space-y-4">
              <div className="flex items-start gap-3">
                <Activity className="w-6 h-6 text-[#0A9DC4] shrink-0 mt-0.5" color="#0A9DC4" strokeWidth={2.25} />
                <div className="min-w-0">
                  <h3 className="text-[#0c264d] font-bold text-base mb-1">
                    Vocal Tics vs. Vocal Stims &amp; Echolalia
                  </h3>
                  <p className="text-sm text-slate-700 leading-relaxed text-left">
                    Vocal tics are sudden, rapid, largely involuntary sounds—such as throat clearing, sniffing, grunting, coughing without illness, brief word bursts, or vocal blocking that interrupts speech flow. While tics are not a core trait of autism, co-occurring tic disorders and Tourette syndrome overlap with autism at notably higher rates than in the general population. Because tics typically follow an uncomfortable physical urge (a premonitory sensation in the throat or chest) and wax and wane with stress, fatigue, or sensory overload, distinguishing them from vocal stims and echolalia ensures support matches the true cause.
                  </p>
                </div>
              </div>

              {/* 3-Way Neutral Comparison Strip (Top Border Only) */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <div className="bg-[#f4f4f4]/70 rounded-lg p-4 border-t-2 border-[#0A9DC4]">
                  <h4 className="text-[#0c264d] font-bold text-sm mb-1">
                    Vocal Tics
                  </h4>
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    Sudden and largely involuntary; typically preceded by physical pressure or an urge that eases briefly upon release. Forcing suppression generally builds tension.
                  </p>
                </div>

                <div className="bg-[#f4f4f4]/70 rounded-lg p-4 border-t-2 border-[#ffd166]">
                  <h4 className="text-[#0c264d] font-bold text-sm mb-1">
                    Vocal Stimming
                  </h4>
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    Rhythmic, voluntary or semi-voluntary sounds—such as humming, singing loops, or soothing vocal vibrations—used to regulate sensory load, support focus, or express joy.
                  </p>
                </div>

                <div className="bg-[#f4f4f4]/70 rounded-lg p-4 border-t-2 border-[#0c264d]">
                  <h4 className="text-[#0c264d] font-bold text-sm mb-1">
                    Echolalia &amp; Scripting
                  </h4>
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    Immediate or delayed repetition of stored phrases that buys processing time, shares emotional meaning, or helps navigate routines and social connection.
                  </p>
                </div>
              </div>

              <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed text-left">
                <li>
                  <strong className="text-[#0c264d]">Skip Shaming &amp; Forced Suppression:</strong> Harmless vocal tics do not require elimination; calling negative attention to them typically increases stress and tic frequency.
                </li>
                <li>
                  <strong className="text-[#0c264d]">Differentiate &amp; Collaborate:</strong> SLPs help distinguish vocal tics from vocal stims, echolalia, and stuttering, referring to pediatricians, neurologists, or CBIT-trained specialists when formal evaluation or tic-specific behavioral care is helpful.
                </li>
                <li>
                  <strong className="text-[#0c264d]">Protect Vocal Comfort &amp; Access:</strong> Affirming speech support centers on gentle vocal hygiene when tics cause throat strain, pacing tools for vocal blocking, stigma-free sensory breaks, and backup AAC options during intense tic flares.
                </li>
              </ul>

              {/* Cross-Link Bridge Directly to Repetitive Behaviors Tab (?tab=repetitive) */}
              <div className="bg-[#f4f4f4]/70 rounded-lg p-4 border-t-2 border-[#0A9DC4] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 print:hidden">
                <p className="text-xs text-slate-700 leading-relaxed text-left">
                  <strong className="text-[#0c264d]">Looking beyond voice and speech?</strong> Physical premonitory urges and &ldquo;not just right&rdquo; sensory tension also show up in body-wide repetitive patterns—helping separate <strong className="text-[#0c264d]">autistic stimming</strong> from <strong className="text-[#0c264d]">classic OCD</strong> and <strong className="text-[#0c264d]">Tourettic OCD (TOCD)</strong>.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setCurrentArticle?.('autism-symptoms');
                    navigate('/autism-symptoms?tab=repetitive', { replace: true });
                  }}
                  className="bg-[#ffd166] hover:bg-[#0c264d] text-[#0c264d] hover:text-white font-bold py-2.5 px-4 rounded-lg transition-colors duration-200 flex items-center gap-1.5 whitespace-nowrap shrink-0 shadow-sm text-xs"
                >
                  Stimming, OCD &amp; Tourettic OCD →
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: 10 PRACTICAL WAYS TO SUPPORT COMMUNICATION (Gold Outer Card — Icon-Free 3D Accent Cards) */}
      <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          10 Practical Ways to Support Communication:
          <br />
          Speaking &amp; Nonspeaking
        </h2>

        <p className="text-sm text-slate-700 leading-relaxed text-left mb-8 max-w-3xl mx-auto">
          Whether an autistic person speaks fluently, speaks inconsistently, or does not use mouth speech, the goal stays the same: making communication accessible, low-pressure, and genuinely autonomous. Use this side-by-side quick-reference guide to support spoken communication when it is accessible and honor alternative pathways when speech is unavailable or unreliable.
        </p>

        {/* Icon-Free 3D Accent Cards (2-Column Side-by-Side) */}
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Left Card: Supporting Spoken Communication */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
            <div className="pl-2">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4 pb-2.5 border-b border-gray-100">
                <h3 className="text-[#0c264d] font-bold text-base">
                  Supporting Spoken Communication
                </h3>
                <span className="inline-block max-w-full bg-[#0A9DC4] text-white text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded leading-snug">
                  When Accessible
                </span>
              </div>

              <ul className="list-disc ml-5 text-xs text-slate-700 space-y-3 leading-relaxed text-left">
                <li>
                  <strong className="text-[#0c264d]">Allow Unhurried Wait Time:</strong> Pause quietly after asking a question or sharing a comment without rushing to repeat or rephrase. While some speakers only need an extra few seconds, individuals with higher support needs—or anyone filtering noise or coordinating a motor-speech response—may need 10 to 15 seconds (or longer) to process and respond.
                </li>
                <li>
                  <strong className="text-[#0c264d]">Use Declarative Comments Instead of Quizzes:</strong> Narrate naturally around what they are doing or noticing (<em>&ldquo;You&apos;re lining up the blue cars&rdquo;</em>) rather than firing rapid test demands (<em>&ldquo;What color is that? Say car!&rdquo;</em>).
                </li>
                <li>
                  <strong className="text-[#0c264d]">Follow Their Lead &amp; Special Interests:</strong> Join preferred play, daily routines, or favorite topics. Shared enjoyment and genuine curiosity typically spark far richer language than adult-directed drills.
                </li>
                <li>
                  <strong className="text-[#0c264d]">Treat Echolalia &amp; Scripts as Real Language:</strong> Validate the emotional meaning behind repeated movie lines, songs, or gestalt phrases first, then gently model natural phrases they can expand over time.
                </li>
                <li>
                  <strong className="text-[#0c264d]">Pair Speech With Visuals &amp; Check Motor-Speech Needs:</strong> Use picture schedules, gestures, or written cues to make spoken words concrete, and partner with an affirming SLP to rule out motor-planning challenges (like apraxia) or hearing differences.
                </li>
              </ul>
            </div>
          </div>

          {/* Right Card: When Speech Isn't Available or Reliable */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="pl-2">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4 pb-2.5 border-b border-gray-100">
                <h3 className="text-[#0c264d] font-bold text-base">
                  When Speech Isn&apos;t Available
                </h3>
                <span className="inline-block max-w-full bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded leading-snug">
                  Or Unreliable
                </span>
              </div>

              <ul className="list-disc ml-5 text-xs text-slate-700 space-y-3 leading-relaxed text-left">
                <li>
                  <strong className="text-[#0c264d]">Presume Competence &amp; Put Connection First:</strong> Assume the individual understands far more than they can voice out loud. Establish sensory safety first—dimming harsh lights or reducing noise—so their nervous system can process communication.
                </li>
                <li>
                  <strong className="text-[#0c264d]">Introduce Robust AAC With No &ldquo;Prerequisites&rdquo;:</strong> Offer printed core boards, choice cards, symbol-based tablet apps, text-to-speech, or eye-gaze devices early—or at any age—with vocabulary for commenting, joking, and sharing opinions, not only requesting snacks.
                </li>
                <li>
                  <strong className="text-[#0c264d]">Model AAC Naturally Without Forcing Compliance:</strong> Use the person&apos;s communication board or device yourself while talking (aided language input), tapping key words without grabbing their hand or demanding they copy you.
                </li>
                <li>
                  <strong className="text-[#0c264d]">Honor All Multimodal &amp; Unconventional Cues:</strong> Respond consistently to gestures, hand-leading, pointing, typing, eye gaze, vocalizations, posture shifts, and behavior as legitimate communication so they learn their voice carries real weight.
                </li>
                <li>
                  <strong className="text-[#0c264d]">Prioritize Autonomy &amp; Backup Communication Tools:</strong> Ensure low-effort ways to express <em>&ldquo;No,&rdquo; &ldquo;Stop,&rdquo; &ldquo;I need a break,&rdquo;</em> and <em>&ldquo;Something hurts.&rdquo;</em> Even speaking autistic people commonly rely on texting, phone-based AAC, or break cards during shutdowns, situational mutism, or burnout.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: ALEXITHYMIA, INTEROCEPTION & SELF-ADVOCACY (Dark Cyan Outer Card) */}
      <section className="bg-[#0A9DC4]/15 border-2 border-[#0A9DC4] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Alexithymia, Interoception &amp; Core Self-Advocacy
        </h2>

        <ImageWithFallback
          src="/images/autism/autism-support-TTtab-speech-alex-intero.webp"
          alt="Illustration representing alexithymia, interoception, and internal body awareness"
          className="block mx-auto w-full max-w-3xl h-auto mb-6 rounded-lg shadow-sm border border-[#0A9DC4]"
        />

        <p className="text-sm text-slate-700 leading-relaxed text-left mb-8 max-w-3xl mx-auto">
          <strong className="text-[#0c264d]">Alexithymia</strong> (difficulty identifying and naming emotions) is closely tied to <strong className="text-[#0c264d]">interoception</strong>—the internal sense that registers body signals like heart rate, hunger, a full bladder, pain, or shortness of breath. A therapist cannot simply ask <em>&ldquo;How do you feel?&rdquo;</em> if internal signals go unnoticed; therapy bridges physical cues (such as a tight chest) to concrete vocabulary and self-advocacy tools.
        </p>

        {/* Clean 3D Accent Cards */}
        <div className="max-w-5xl mx-auto space-y-4">
          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
            <div className="pl-2">
              <h3 className="text-[#0c264d] font-bold text-base mb-1 border-b border-gray-100 pb-1">
                Body Mapping &amp; Interoception Signals
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed text-left">
                Using visual body maps and 1–5 regulation charts helps individuals link concrete sensations—racing heart rate, empty stomach, full bladder, shallow breathing, or clenched jaw—to clear words or AAC symbols before overload escalates.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
              <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
              <div className="pl-2">
                <h3 className="text-[#0c264d] font-bold text-base mb-1 border-b border-gray-100 pb-1">
                  The Power of &ldquo;No&rdquo; &amp; Requesting Breaks
                </h3>
                <p className="text-xs text-slate-700 leading-relaxed text-left">
                  Honoring refusals (&ldquo;No,&rdquo; &ldquo;Stop,&rdquo; &ldquo;I need a break,&rdquo; &ldquo;Too loud&rdquo;) is a top priority in affirming speech therapy—protecting bodily autonomy and building trust across every age group.
                </p>
              </div>
            </div>

            <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
              <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
              <div className="pl-2">
                <h3 className="text-[#0c264d] font-bold text-base mb-1 border-b border-gray-100 pb-1">
                  Communicating Pain &amp; Sickness
                </h3>
                <p className="text-xs text-slate-700 leading-relaxed text-left">
                  Equipping individuals with reliable pain charts, body-part visuals, or AAC health pages ensures they can signal discomfort or illness even during sensory overwhelm.
                </p>
              </div>
            </div>
          </div>

          {/* Card 4: Everyday Check-Ins Beyond "How Are You?" */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
            <div className="bg-[#f4f4f4] pl-6 pr-5 py-3 border-b border-gray-200 flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-[#0c264d] font-bold text-base">
                Beyond &ldquo;How Are You?&rdquo;: Checking In When the Answer Is &ldquo;I Don&apos;t Know&rdquo;
              </h3>
              <span className="inline-block max-w-full bg-[#0A9DC4] text-white text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded leading-snug">
                Everyday Check-Ins
              </span>
            </div>
            <div className="pl-6 pr-5 py-5 space-y-3">
              <p className="text-sm text-slate-700 leading-relaxed text-left">
                When an autistic person consistently replies <em>&ldquo;I don&apos;t know&rdquo;</em> to <em>&ldquo;How are you doing?&rdquo;</em>, it is usually an honest, literal answer rather than a brush-off. Taken literally, that broad question demands scanning physical state, emotions, energy, and recent events and summarizing all of it on the spot—which collides directly with alexithymia, interoception differences, and delayed emotional processing. Retiring the vague check-in in favor of concrete prompts lowers pressure and opens warmer connection:
              </p>
              <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed text-left">
                <li>
                  <strong className="text-[#0c264d]">Swap Broad for Specific:</strong> Narrow the question to reduce cognitive load—try <em>&ldquo;How did your morning go?&rdquo;</em>, <em>&ldquo;Are you feeling steady today or pretty drained?&rdquo;</em>, or <em>&ldquo;Did anything fun happen today?&rdquo;</em>
                </li>
                <li>
                  <strong className="text-[#0c264d]">Use Concrete Anchors (1–10 or Battery Levels):</strong> Asking <em>&ldquo;Where&apos;s your social battery right now, 1 to 10?&rdquo;</em> or <em>&ldquo;Are you in the green, yellow, or red zone today?&rdquo;</em> offers a clear reference point without forcing an emotion label.
                </li>
                <li>
                  <strong className="text-[#0c264d]">Check Physical &amp; Sensory Comfort First:</strong> Concrete questions like <em>&ldquo;Is it too loud or bright in here?&rdquo;</em>, <em>&ldquo;Are you hungry or thirsty?&rdquo;</em>, or <em>&ldquo;Did you sleep okay?&rdquo;</em> are often much easier to answer than abstract feelings questions.
                </li>
                <li>
                  <strong className="text-[#0c264d]">Lead With a Declarative Greeting:</strong> Warm comments like <em>&ldquo;It&apos;s really good to see you&rdquo;</em> or <em>&ldquo;I&apos;m glad you&apos;re here&rdquo;</em> communicate care without putting someone on the spot to report their internal state.
                </li>
                <li>
                  <strong className="text-[#0c264d]">Ask Their Preference Once:</strong> During a calm moment, check in directly—<em>&ldquo;Would you rather I skip &lsquo;How are you?&rsquo;, or is there a different check-in that feels easier?&rdquo;</em>
                </li>
              </ul>
            </div>
          </div>

          {/* Card 5: Profound Autism & High Support Needs (When Conversation Isn't Accessible) */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
            <div className="bg-[#f4f4f4] pl-6 pr-5 py-3 border-b border-gray-200 flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-[#0c264d] font-bold text-base">
                Supporting Profound Autism &amp; High Support Needs
              </h3>
              <span className="inline-block max-w-full bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded leading-snug">
                When Conversation Isn&apos;t Accessible
              </span>
            </div>
            <div className="pl-6 pr-5 py-5 space-y-3">
              <p className="text-sm text-slate-700 leading-relaxed text-left">
                For individuals with profound autism—including nonspeaking or minimally speaking people, those with co-occurring intellectual disability, or anyone who reliably replies <em>&ldquo;I don&apos;t know&rdquo;</em> (or echoes the question) and cannot engage in back-and-forth conversation—expecting verbal self-reports of mood or symptoms places an unfair demand on them. Across higher support needs, meaningful check-ins shift from open questions to concrete choices, proactive comfort checks, and close attention to behavioral cues:
              </p>
              <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed text-left">
                <li>
                  <strong className="text-[#0c264d]">Offer Concrete Binary Choices:</strong> Instead of open-ended check-ins, present two real objects, photos, or AAC symbols—such as <em>&ldquo;Water or blanket?&rdquo;</em>, <em>&ldquo;Quiet room or music?&rdquo;</em>, or <em>&ldquo;Sit or walk?&rdquo;</em>—and honor reaching, eye gaze, pointing, vocalizing, or stepping away.
                </li>
                <li>
                  <strong className="text-[#0c264d]">Check Physical Comfort &amp; Hidden Pain Proactively:</strong> When someone cannot verbally describe internal distress, rule out physical causes first—such as dental pain, earaches, headaches, GI discomfort or constipation, hunger, thirst, tight clothing, or harsh lighting—rather than assuming a sudden behavioral shift is just part of autism.
                </li>
                <li>
                  <strong className="text-[#0c264d]">Track Individualized Behavioral Baselines:</strong> Changes in sleep, appetite, posture, pacing, ear-covering, vocal pitch, withdrawal, or self-injury often serve as the clearest window into internal overload, illness, or sensory pain.
                </li>
                <li>
                  <strong className="text-[#0c264d]">Keep High-Priority Comfort &amp; Core AAC Ready:</strong> Maintain predictable routines and low-effort visual or AAC access to essential self-advocacy words (<em>eat, drink, bathroom, hurt, stop, break, all done</em>) across home, school, and medical visits.
                </li>
                <li>
                  <strong className="text-[#0c264d]">Offer Connection Without Requiring a Reply:</strong> Warm, predictable greetings (<em>&ldquo;Good morning, I&apos;m right here with you&rdquo;</em>), shared sensory moments, and calm companionship build genuine belonging without requiring spoken conversation.
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Cross-Link to Dysregulation Deep Dive */}
        <div className="mt-6 flex justify-center print:hidden">
          <button
            type="button"
            onClick={() => setCurrentArticle?.('autism-dysregulation')}
            className="bg-[#ffd166] hover:bg-[#0c264d] text-[#0c264d] hover:text-white font-bold py-3 px-6 rounded-lg transition-colors duration-200 flex items-center gap-2 shadow-sm text-sm"
          >
            For more information on supporting dysregulation in autism, read more →
          </button>
        </div>
      </section>

      {/* BOTTOM BACK BUTTON (V5.29 COMPACT LABEL RULE) */}
      <div className="mt-8 mb-12 flex justify-end w-full clear-both">
        <button
          type="button"
          onClick={() => setCurrentArticle?.('autism-support-therapies')}
          className="bg-[#ffd166] hover:bg-[#0c264d] text-[#0c264d] hover:text-white font-normal py-2.5 px-4 rounded-lg transition-colors duration-200 flex items-center gap-1.5 whitespace-nowrap shrink-0 shadow-sm text-sm"
        >
          <span className="text-lg leading-none">←</span>
          Therapies &amp; Treatment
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
              1. Prizant, B. M., &amp; Duchan, J. F. (1981). The functions of immediate echolalia in autistic children. <i>Journal of Speech and Hearing Disorders</i>.
            </p>
            <p>
              2. Prizant, B. M. (1983). Language acquisition and communicative behavior in autism: Toward an understanding of the &apos;whole&apos; of it. <i>Journal of Speech and Hearing Disorders</i>.
            </p>
            <p>
              3. Prizant, B. M., &amp; Rydell, P. J. (1984). Analysis of functions of delayed echolalia in autistic children. <i>Journal of Speech and Hearing Research</i>.
            </p>
            <p>
              4. Snyder-McLean, L. K., Solomonson, B., McLean, J. E., &amp; Sack, S. (1984). Structuring joint action routines: A strategy for facilitating communication and language development in the classroom. <i>Seminars in Speech and Language</i>.
            </p>
            <p>
              5. Rydell, P. J., &amp; Mirenda, P. (1994). Effects of high and low constraint utterances on the production of immediate and delayed echolalia in young children with autism. <i>Journal of Autism and Developmental Disorders</i>.
            </p>
            <p>
              6. Blanc, M. (2012). <i>Natural Language Acquisition on the Autism Spectrum: The Journey from Echolalia to Self-Generated Language</i>. Communication Development Center.
            </p>
            <p>
              7. Schreibman, L., Dawson, G., Stahmer, A. C., et al. (2015). Naturalistic Developmental Behavioral Interventions: Empirically validated treatments for autism spectrum disorder. <i>Journal of Autism and Developmental Disorders</i>.
            </p>
            <p>
              8. Koenig, K. P., &amp; Williams, L. H. (2017). Characterization and utilization of preferred interests: A survey of adults on the autism spectrum. <i>Occupational Therapy in Mental Health</i>.
            </p>
            <p>
              9. Hutchins, T. L., Knox, S. E., &amp; Fletcher, E. C. (2024). Natural language acquisition and gestalt language processing: A critical analysis of their application to autism and speech language therapy. <i>Autism &amp; Developmental Language Impairments</i>.
            </p>
            <p>
              10. Bryant, L., Bowen, C., Grove, R., et al. (2024). Systematic review of interventions based on gestalt language processing and Natural Language Acquisition (GLP/NLA): Clinical implications of absence of evidence and cautions for clinicians and parents. <i>Current Developmental Disorders Reports</i>.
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
              Canitano, R., &amp; Vivanti, G. (2007). Tics and Tourette syndrome in autism spectrum disorders. <i>Autism</i>.
            </li>
            <li>
              Mahler, K. (2016). <i>Interoception: The Eighth Sensory System</i>. AAPC Publishing.
            </li>
            <li>
              Peters, A. M. (1983). <i>The Units of Language Acquisition</i>. Cambridge University Press.
            </li>
            <li>
              Sterponi, L., &amp; Shankey, J. (2014). Rethinking echolalia: Repetition as interactional resource in the communication of a child with autism. <i>Journal of Child Language</i>.
            </li>
            <li>
              Stiegler, L. N. (2015). Examining the echolalia literature: Where do we go from here? <i>American Journal of Speech-Language Pathology</i>.
            </li>
            <li>
              Sutherland, R., Bryant, L., Dray, J., &amp; Roberts, J. (2024). Prevalence of echolalia in autism: A rapid review of current findings and a journey back to historical data. <i>Current Developmental Disorders Reports</i>.
            </li>
            <li>
              Tourette Association of America. <i>Understanding Tics, Tourette Syndrome, and Co-Occurring Conditions</i>.
            </li>
            <li>
              Zisk, A. H., &amp; Dalton, E. (2019). Augmentative and Alternative Communication for Speaking Autistic Adults: Overview and Recommendations. <i>Autism in Adulthood</i>.
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}