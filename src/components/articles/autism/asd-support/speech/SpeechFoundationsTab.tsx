import {
  Activity,
  Clock,
  MessageSquare,
  MonitorSmartphone,
  Sparkles,
  Users,
  Volume2,
} from 'lucide-react';
import { ImageWithFallback } from '../../../../figma/ImageWithFallback';
import { YouTubeVideoCard } from '../../../../YouTubeVideoCard';

interface SpeechFoundationsTabProps {
  setCurrentArticle?: (article: string) => void;
}

export function SpeechFoundationsTab({
  setCurrentArticle,
}: SpeechFoundationsTabProps) {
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

      {/* SECTION 2: GESTALT LANGUAGE PROCESSING, ECHOLALIA & SCRIPTING (Gold Outer Card — Icon-Free Split-Rail + Paired Infographics & Videos) */}
      <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Gestalt Language Processing, Echolalia &amp; Scripting
        </h2>

        <p className="text-sm text-slate-700 leading-relaxed text-left mb-8 max-w-3xl mx-auto">
          While analytic language processors learn single words first and build sentences piece by piece, many autistic individuals are <strong className="text-[#0c264d]">Gestalt Language Processors (GLP)</strong>.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1, 2</sup> They acquire language &ldquo;top-down,&rdquo; storing rich, emotionally meaningful whole phrases or scripts first and gradually breaking them apart and recombining them into original language over time.
        </p>

        {/* Paired Split-Rail Dossier + Matching Infographic + Embedded Video */}
        <div className="max-w-5xl mx-auto space-y-10">
          {/* Pair 1: Gestalt Language Processing + GLP Video & Summary */}
          <div className="space-y-4">
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-gray-200">
              <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
              <div className="lg:col-span-4 min-w-0 bg-[#f4f4f4]/70 p-5 pl-6 flex flex-col justify-center gap-2">
                <span className="inline-block max-w-full bg-[#0A9DC4] text-white text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded leading-snug self-start">
                  Top-Down Path
                </span>
                <h3 className="text-[#0c264d] font-bold text-base">
                  Gestalt Language Processing
                  <sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup>
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed text-left">
                  Whole phrases learned in rich emotional context
                </p>
              </div>
              <div className="lg:col-span-8 min-w-0 p-5 space-y-3">
                <p className="text-sm text-slate-700 leading-relaxed text-left">
                  Described in Natural Language Acquisition frameworks, gestalt processors remember language linked to melody, intonation, and lived moments—such as saying <em>&ldquo;I can do it myself!&rdquo;</em>, <em>&ldquo;What&apos;s that?&rdquo;</em>, or <em>&ldquo;Here you go!&rdquo;</em> as complete units before mixing and matching words later.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup>
                </p>
                <ul className="list-disc ml-5 text-xs text-slate-700 space-y-1.5 leading-relaxed text-left">
                  <li><strong className="text-[#0c264d]">Context is Key:</strong> Phrases carry the feeling of the original moment where they were heard, not always the literal dictionary meaning.</li>
                  <li><strong className="text-[#0c264d]">Growth Over Time:</strong> With affirming modeling, whole scripts naturally break into smaller mix-and-match phrases and self-generated grammar.</li>
                  <li><strong className="text-[#0c264d]">Current Research Context:</strong> While research strongly affirms that echolalia carries real communicative meaning, formal six-stage NLA protocols remain an emerging clinical framework still being evaluated in ongoing peer-reviewed research.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3, 4, 5</sup></li>
                </ul>
              </div>
            </div>

            <ImageWithFallback
              src="/images/autism/autism-support-TTtab-speech-gestalt.webp"
              alt="Infographic showing the four stages of Gestalt Language Processing from whole phrases to original sentences"
              className="block mx-auto w-full max-w-3xl h-auto rounded-lg shadow-sm border border-[#ffd166]"
            />

            {/* Featured GLP Video & Timestamped Summary Directly Under Gestalt */}
            <YouTubeVideoCard
              videoId="O6Sbqktp_5o"
              heading="Featured Video: Introduction to Gestalt Language Processing (Ryann Sutera, SLP)"
              iframeTitle="Introduction to Gestalt Language Processing"
              sourceLabel="Speech-Language Pathologist Overview"
              caption="Speech-language pathologist Ryann Sutera introduces Gestalt Language Processing (GLP) as a natural language acquisition path used by many autistic individuals and intonation-driven learners (0:09–1:01, 2:22–2:25)."
              variant="light"
            />

            <div className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
              <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
              <div className="bg-[#f4f4f4] pl-6 pr-5 py-3 border-b border-gray-200 flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-[#0c264d] font-bold text-base">
                  Video Summary &amp; Key Timestamps: Gestalt Language Processing
                </h3>
                <span className="inline-block max-w-full bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded leading-snug">
                  GLP &amp; NLA Guide
                </span>
              </div>

              <div className="pl-6 pr-5 py-5 space-y-5">
                <p className="text-sm text-slate-700 leading-relaxed text-left">
                  In this video, speech-language pathologist Ryann Sutera introduces Gestalt Language Processing (GLP) as a natural language acquisition path used by many autistic individuals and intonation-driven learners (0:09–1:01, 2:22–2:25).
                </p>

                {/* Subsection 1: History & Language Learner Types (Top Border Only) */}
                <div className="bg-[#f4f4f4]/70 rounded-lg p-4 border-t-2 border-[#0A9DC4] space-y-2">
                  <h4 className="text-[#0c264d] font-bold text-sm">
                    History &amp; Language Learner Types
                  </h4>
                  <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed text-left">
                    <li>
                      <strong className="text-[#0c264d]">Research Background (1:04–1:53):</strong> Sutera highlights foundational work from Barry Prizant (1983), Ann Peters, and Lillian Stiegler, along with Marge Blanc&apos;s Natural Language Acquisition (NLA) framework (developed in 2005 and published in 2012).<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1, 2, 3</sup>
                    </li>
                    <li>
                      <strong className="text-[#0c264d]">Analytic vs. Gestalt Learners (3:05–4:51):</strong> Unlike analytic language learners (&ldquo;word babies&rdquo;) who build language one word at a time, gestalt language processors (&ldquo;intonation babies&rdquo;) store emotional, intonation-rich chunks or sounds as single units of meaning before breaking them down.
                    </li>
                  </ul>
                </div>

                {/* Subsection 2: How Gestalts Work (Top Border Only) */}
                <div className="bg-[#f4f4f4]/70 rounded-lg p-4 border-t-2 border-[#ffd166] space-y-2">
                  <h4 className="text-[#0c264d] font-bold text-sm">
                    How Gestalts Work
                  </h4>
                  <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed text-left">
                    <li>
                      <strong className="text-[#0c264d]">Emotion &amp; Echolalia (7:33–8:18, 9:57–10:40):</strong> Sutera shares that most autistic people are estimated to be gestalt language processors, often communicating through delayed or immediate echolalia, media scripts, songs, noises, or motor actions tied to emotions and episodic memories <em>(note: because language-processing styles are difficult to measure directly across the full spectrum, estimates vary widely)</em>.
                    </li>
                    <li>
                      <strong className="text-[#0c264d]">Validation &amp; AAC (11:55–12:30, 18:18–19:17):</strong> Ignoring or invalidating gestalts can cause learners to mask or hide them, whereas validating scripts and matching AAC tools to their inner voice helps communication flourish.
                    </li>
                  </ul>
                </div>

                {/* Subsection 3: Natural Language Acquisition Stages (Top Border Only) */}
                <div className="bg-[#f4f4f4]/70 rounded-lg p-4 border-t-2 border-[#0c264d] space-y-2">
                  <h4 className="text-[#0c264d] font-bold text-sm">
                    Natural Language Acquisition Stages
                  </h4>
                  <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed text-left">
                    <li>
                      <strong className="text-[#0c264d]">Non-Linear Progression (13:01–13:31):</strong> GLP stages are not linear, and learners may return to earlier stages during stress, illness, or emotional overwhelm.
                    </li>
                    <li>
                      <strong className="text-[#0c264d]">Stages 1–3 (14:34–15:14, 25:04–25:26):</strong> Learners move from Stage 1 (storing and scripting gestalts) to Stage 2 (mixing and mitigating chunks) and Stage 3 (isolating single words and two-word combinations, which can look like regression).
                    </li>
                    <li>
                      <strong className="text-[#0c264d]">Stages 4–6 &amp; Support Strategies (15:14–15:19, 19:49–21:50, 25:28–26:41, 27:00–27:30):</strong> Stage 4 introduces beginning grammar and <i>wh</i>-questions, followed by Stages 5–6 for fuller grammatical accuracy using guidelines like DSS or DST. Sutera advises validating language, doing detective work on scripts, modeling first-person pronouns like <i>&ldquo;I,&rdquo;</i> and avoiding questions until Stage 4.
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Pair 2: Immediate & Delayed Echolalia + Echolalia Parent Guide Video & Summary */}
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
                  Meaningful repetition for processing and connection
                </p>
              </div>
              <div className="lg:col-span-8 min-w-0 p-5 space-y-3">
                <p className="text-sm text-slate-700 leading-relaxed text-left">
                  Research shows echolalia serves genuine communicative and self-regulatory purposes—moving through <strong className="text-[#0c264d]">hearing → processing → repeating → connecting</strong>.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1, 3</sup>
                </p>
                <ul className="list-disc ml-5 text-xs text-slate-700 space-y-1.5 leading-relaxed text-left">
                  <li><strong className="text-[#0c264d]">Immediate Echolalia:</strong> Repeating words right after hearing them (e.g., answering <em>&ldquo;Let&apos;s go outside?&rdquo;</em> with <em>&ldquo;Let&apos;s go outside&rdquo;</em> to say yes or buy processing time).</li>
                  <li><strong className="text-[#0c264d]">Delayed Echolalia:</strong> Recalling lines from movies, songs, books, or past conversations hours, days, or months later to express a parallel feeling or need.</li>
                </ul>
              </div>
            </div>

            <ImageWithFallback
              src="/images/autism/autism-support-TTtab-speech-echolalia.webp"
              alt="Infographic explaining how immediate and delayed echolalia work for processing, communicating, regulating, and learning"
              className="block mx-auto w-full max-w-3xl h-auto rounded-lg shadow-sm border border-[#ffd166]"
            />

            {/* Featured Echolalia Video & Timestamped Summary Directly Under Echolalia */}
            <YouTubeVideoCard
              videoId="gQz5mAH8Gh8"
              heading="Featured Video: Supporting Children Who Rely on Echolalia Toward Flexible Communication"
              iframeTitle="Step-by-Step Parent Guide to Moving From Echolalia to Flexible Communication"
              sourceLabel="Agents of Speech · Parent Guide"
              caption="This walkthrough shares a step-by-step approach for parents to help children who rely on echolalia (repeating or scripting phrases) build comprehension and move toward flexible, meaningful communication (00:00–00:41)."
              variant="light"
            />

            <div className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
              <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
              <div className="bg-[#f4f4f4] pl-6 pr-5 py-3 border-b border-gray-200 flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-[#0c264d] font-bold text-base">
                  Video Summary &amp; Key Timestamps: Supporting Echolalia at Home
                </h3>
                <span className="inline-block max-w-full bg-[#0A9DC4] text-white text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded leading-snug">
                  Echolalia Parent Guide
                </span>
              </div>

              <div className="pl-6 pr-5 py-5 space-y-5">
                <p className="text-sm text-slate-700 leading-relaxed text-left">
                  The video explains a step-by-step approach for parents to help children who rely on echolalia (repeating or scripting phrases) move toward flexible, meaningful communication, illustrated with concrete home examples.
                </p>

                {/* Subsection 1: Understanding Echolalia and Why Kids Repeat (Top Border Only) */}
                <div className="bg-[#f4f4f4]/70 rounded-lg p-4 border-t-2 border-[#0A9DC4] space-y-2">
                  <h4 className="text-[#0c264d] font-bold text-sm">
                    Understanding Echolalia &amp; Why Kids Repeat
                  </h4>
                  <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed text-left">
                    <li>
                      <strong className="text-[#0c264d]">Common Warning Signs (00:00, 00:19):</strong> Repeating full sentences, relying on phrases like &ldquo;I want,&rdquo; and struggling with questions like &ldquo;what&apos;s your name&rdquo; or &ldquo;which one do you want.&rdquo;
                    </li>
                    <li>
                      <strong className="text-[#0c264d]">Why Repetition Happens (07:12, 18:04, 18:36):</strong> Echoing often signals a lack of understanding or acts as a way to dismiss demands and avoid constant quizzing like &ldquo;say this, say that.&rdquo;
                    </li>
                  </ul>
                </div>

                {/* Subsection 2: Step-by-Step Communication Roadmap (Top Border Only) */}
                <div className="bg-[#f4f4f4]/70 rounded-lg p-4 border-t-2 border-[#ffd166] space-y-2">
                  <h4 className="text-[#0c264d] font-bold text-sm">
                    Step-by-Step Communication Roadmap
                  </h4>
                  <ol className="list-decimal ml-5 text-xs text-slate-700 space-y-2 leading-relaxed text-left">
                    <li>
                      <strong className="text-[#0c264d]">Find the Expressive Breakdown Level (00:41, 01:37, 02:14):</strong> Model a sentence like &ldquo;the boy is kicking the ball&rdquo; on picture cards, then test if your child can use that structure on a new card like a man falling down stairs.
                    </li>
                    <li>
                      <strong className="text-[#0c264d]">Test Receptive Questions (02:53, 04:09, 04:49):</strong> Use non-preference contrasts like a piece of rubbish versus a cookie, or ask &ldquo;is this a turtle&rdquo; while holding a tissue roll to check yes/no comprehension.
                    </li>
                    <li>
                      <strong className="text-[#0c264d]">Build Multi-Element Chunks (09:03, 09:45, 12:16, 22:03):</strong> Test commands with two key pieces of info—such as &ldquo;give Ming the pen&rdquo; or &ldquo;put it on the sofa&rdquo;—and practice two-word structures like &ldquo;she eats&rdquo; or &ldquo;blue ball.&rdquo;
                    </li>
                    <li>
                      <strong className="text-[#0c264d]">Teach Real <i>Who</i> &amp; <i>Where</i> Questions (05:38, 06:05, 06:18, 16:18):</strong> Ask attribute questions like &ldquo;who has the collar&rdquo; or &ldquo;who&apos;s wearing glasses,&rdquo; and place familiar characters on known spots like a swimming pool.
                    </li>
                    <li>
                      <strong className="text-[#0c264d]">Fix Incentives &amp; Stop Quizzing (17:57, 20:09, 24:05, 24:24):</strong> Hold back a desired item, snack, screen time, bubbles, or game so responding earns a real reward instead of relying on praise alone.
                    </li>
                  </ol>
                </div>
              </div>
            </div>
          </div>

          {/* Pair 3: Purposeful Scripting + Structured Play & Language Routines Video & Summary */}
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
                  Mental libraries of rehearsed phrases and exchanges
                </p>
              </div>
              <div className="lg:col-span-8 min-w-0 p-5 space-y-3">
                <p className="text-sm text-slate-700 leading-relaxed text-left">
                  Across all ages, autistic individuals may intentionally draw from memorized phrases or rehearsed conversations to participate safely without the heavy cognitive drain of generating real-time spontaneous speech.
                </p>
                <ul className="list-disc ml-5 text-xs text-slate-700 space-y-1.5 leading-relaxed text-left">
                  <li><strong className="text-[#0c264d]">Reduces Cognitive Load &amp; Anxiety:</strong> Predictable dialogue frees up mental bandwidth for sensory regulation.</li>
                  <li><strong className="text-[#0c264d]">How to Support It:</strong> Validate scripts warmly, learn their emotional source, and expand gently (e.g., <em>&ldquo;To infinity and beyond!&rdquo;</em> → <em>&ldquo;Yes, to infinity! We are heading to the car.&rdquo;</em>).</li>
                </ul>
              </div>
            </div>

            <ImageWithFallback
              src="/images/autism/autism-support-TTtab-speech-scripting.webp"
              alt="Infographic showing how scripting works by storing meaningful phrases, cueing them in real time, and mapping scripts to intended meaning"
              className="block mx-auto w-full max-w-3xl h-auto rounded-lg shadow-sm border border-[#ffd166]"
            />

            {/* Featured Structured Play Video & Timestamped Summary Directly Under Scripting */}
            <YouTubeVideoCard
              videoId="H22zNSY5338"
              heading="Featured Video: How to Stop Children from Scripting and Initiate Conversations"
              iframeTitle="How to Stop Children from Scripting and Initiate Conversations"
              sourceLabel="Agents of Speech · Play & Language"
              caption="Ming treats play as the real-world foundation for building language functions and natural conversation, using early rewards to help children enjoy structured routines before fading them out (08:40, 09:33, 12:31)."
              variant="light"
            />

            <div className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
              <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
              <div className="bg-[#f4f4f4] pl-6 pr-5 py-3 border-b border-gray-200 flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-[#0c264d] font-bold text-base">
                  Video Summary &amp; Key Timestamps: Play-Based Language Routines
                </h3>
                <span className="inline-block max-w-full bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded leading-snug">
                  Play &amp; Language
                </span>
              </div>

              <div className="pl-6 pr-5 py-5 space-y-5">
                <p className="text-sm text-slate-700 leading-relaxed text-left">
                  Ming treats play as the real-world foundation for building language functions and natural conversation, using early rewards to help children enjoy structured routines before fading them out (08:40, 09:33, 12:31).
                </p>

                {/* Subsection 1: Play as the Foundation for Language (Top Border Only) */}
                <div className="bg-[#f4f4f4]/70 rounded-lg p-4 border-t-2 border-[#0A9DC4] space-y-2">
                  <h4 className="text-[#0c264d] font-bold text-sm">
                    Play as the Foundation for Language
                  </h4>
                  <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed text-left">
                    <li>
                      <strong className="text-[#0c264d]">Build on Play as Real-Life Simulation (08:46, 08:53):</strong> Toys like miniature washing machines, ovens, and sweepers mirror everyday adult routines, creating familiar contexts for communication.
                    </li>
                    <li>
                      <strong className="text-[#0c264d]">Layer Play, Function &amp; Language (04:58, 09:33):</strong> Ming places play at the base, language functions in the middle, and language on top, progressing through skills like requesting, commenting, questioning, and turn-taking.
                    </li>
                    <li>
                      <strong className="text-[#0c264d]">Teach Repeatable Play Sequences (10:13, 10:22):</strong> Instead of relying only on new toys, break play into clear, repeatable steps—such as a toy laundry routine—to give children structure.
                    </li>
                  </ul>
                </div>

                {/* Subsection 2: Using & Fading Early Rewards (Top Border Only) */}
                <div className="bg-[#f4f4f4]/70 rounded-lg p-4 border-t-2 border-[#ffd166] space-y-2">
                  <h4 className="text-[#0c264d] font-bold text-sm">
                    Using &amp; Fading Early Rewards
                  </h4>
                  <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed text-left">
                    <li>
                      <strong className="text-[#0c264d]">Use Rewards to Build a Positive Experience (09:47, 11:13, 12:31):</strong> Early rewards, such as a snack or a toy train, help make unfamiliar play routines enjoyable rather than feeling like work.
                    </li>
                    <li>
                      <strong className="text-[#0c264d]">Fade Rewards as Engagement Grows (10:56, 11:42, 11:47):</strong> In his 2014 train-track example, a reluctant client moved from guided track building and snacks to a full oval, motorized train, and independent requesting without needing a snack.
                    </li>
                  </ul>
                </div>
              </div>
            </div>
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
          Autistic communication spans speaking, inconsistently speaking, and nonspeaking profiles. Recognizing natural speech characteristics alongside motor-speech, vocal tic, and sensory factors ensures therapy supports comfort and clarity—never forced conformity.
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
            <div className="p-5 flex-1">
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
                  Honoring refusals (&ldquo;No,&rdquo; &ldquo;Stop,&rdquo; &ldquo;I need a break,&rdquo; &ldquo;Too loud&rdquo;) is the highest priority in affirming speech therapy—protecting bodily autonomy and building trust across every age group.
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
                  <strong className="text-[#0c264d]">Offer Connection Without Requiring a Reply:</strong> Warm, predictable greetings (<em>&ldquo;Good morning, I&apos;m right here with you&rdquo;</em>), shared sensory moments, and calm companionship build genuine belonging without ever requiring conversation.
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

      {/* REFERENCES SECTION (FLUSH, SELF-CONTAINED, CLEAN CITATION FORMAT) */}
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
              1. Prizant, B. M. (1983). Language acquisition and communicative behavior in autism: Toward an understanding of the &apos;whole&apos; of it. <i>Journal of Speech and Hearing Disorders</i>.
            </p>
            <p>
              2. Blanc, M. (2012). <i>Natural Language Acquisition on the Autism Spectrum: The Journey from Echolalia to Self-Generated Language</i>. Communication Development Center.
            </p>
            <p>
              3. Stiegler, L. N. (2015). Examining the echolalia literature: Where do we go from here? <i>American Journal of Speech-Language Pathology</i>.
            </p>
            <p>
              4. Hutchins, T. L., Knox, S. E., &amp; Fletcher, E. C. (2024). Natural language acquisition and gestalt language processing: A critical analysis of their application to autism and speech language therapy. <i>Autism &amp; Developmental Language Impairments</i>.
            </p>
            <p>
              5. Bryant, L., Bowen, C., et al. (2024). Systematic review of interventions based on gestalt language processing and Natural Language Acquisition (GLP/NLA): Clinical implications of absence of evidence and cautions for clinicians and parents. <i>Current Developmental Disorders Reports</i>.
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