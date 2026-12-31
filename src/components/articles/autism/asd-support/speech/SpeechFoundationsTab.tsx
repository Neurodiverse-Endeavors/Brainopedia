import {
  Clock,
  MessageSquare,
  Sparkles,
  Users,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { ImageWithFallback } from '../../../../figma/ImageWithFallback';
import type { SpeechPathwayTabId } from '././SpeechPathwaysHub';

interface SpeechFoundationsTabProps {
  setCurrentArticle?: (article: string) => void;
}

const pathwayDirectory: {
  id: SpeechPathwayTabId;
  category: string;
  badge: string;
  badgeStyle: 'cyan' | 'gold' | 'navy';
  title: string;
  summary: string;
}[] = [
  {
    id: 'gestalt',
    category: 'Top-Down Acquisition',
    badge: 'GLP & NLA',
    badgeStyle: 'cyan',
    title: 'Gestalt Language Processing',
    summary:
      'How intonation-driven learners store whole, emotion-linked scripts first and remix chunks into self-generated grammar across phases.',
  },
  {
    id: 'echolalia',
    category: 'Functional Repetition',
    badge: 'Immediate & Delayed',
    badgeStyle: 'gold',
    title: 'Echolalia & Receptive Scaffolding',
    summary:
      'Recognizing the communicative roles of immediate and delayed echoing, reading prosody cues, and lowering quiz-style question load.',
  },
  {
    id: 'scripting',
    category: 'Conversational Bridges',
    badge: 'Routines & Passions',
    badgeStyle: 'navy',
    title: 'Purposeful Scripting & Dialogue',
    summary:
      'Why rehearsed lines and media quotes conserve executive bandwidth, plus Joint Action Routines and special-interest conversation openings.',
  },
  {
    id: 'patterns',
    category: 'Voice & Overlap',
    badge: 'Prosody & Vocal Tics',
    badgeStyle: 'cyan',
    title: 'Speech Patterns, Stims & Vocal Tics',
    summary:
      'Understanding autistic prosody, uptalk, rate differences, and distinguishing involuntary vocal tics from regulating vocal stims.',
  },
  {
    id: 'motor',
    category: 'Differential Guide',
    badge: '7 Speaking Barriers',
    badgeStyle: 'gold',
    title: 'Motor Planning, Apraxia & Speaking Pathways',
    summary:
      'Research-backed guide separating Childhood Apraxia of Speech (CAS), dysarthria, DLD, situational mutism, burnout, and multimodal access.',
  },
  {
    id: 'aac',
    category: 'Multimodal Connection',
    badge: '7-Step Social Guide',
    badgeStyle: 'navy',
    title: 'Using AAC for Social Communication',
    summary:
      'Step-by-step setup for core social grids, aided modeling, special-interest folders, gestalt phrase boards, and quick-fire pacing bars.',
  },
];

export function SpeechFoundationsTab({
  setCurrentArticle,
}: SpeechFoundationsTabProps) {
  const navigate = useNavigate();

  const openPathwayTab = (tabId: SpeechPathwayTabId) => {
    setCurrentArticle?.('autism-speech-pathways');
    navigate(`/autism-speech-pathways?tab=${tabId}`, { replace: true });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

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
                Pause quietly after asking a question or sharing a comment instead of rushing to repeat or rephrase. While some autistic people only need a few extra seconds to organize a reply, individuals with higher support needs—or anyone filtering background noise, navigating sensory overload, or coordinating a motor-speech or AAC response—often need 10 to 15 seconds (or longer) to process and respond.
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
                Treat every way a person connects as equally valid—spoken words, scripts or echolalia, AAC devices, picture cards, typing, texting, gestures, vocalizations, hand-leading, eye gaze, or stepping away to signal a break. Responding consistently shows communicators across support levels that their voice carries weight, including speaking autistic people who rely on non-spoken backups during overwhelm.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">4</sup>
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
                <sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup>
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed text-left">
                When someone uses an AAC device, picture board, break card, or written choice menu, use it alongside them naturally while talking (aided language input)—for example, tapping &ldquo;drink&rdquo; while pouring water or pointing to &ldquo;break&rdquo; before moving to a quieter space.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup> Avoid forced hand-over-hand guidance or demands to copy you on the spot; low-pressure modeling builds trust and independent use over time.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: 6-TOPIC DIRECTORY TO SPEECH PATHWAYS, PATTERNS & SOCIAL AAC HUB (Gold Outer Card — Architectural Bento) */}
      <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Deep-Dive Guides: Language Styles, Motor Pathways &amp; Social AAC
        </h2>

        <p className="text-sm text-slate-700 leading-relaxed text-left mb-8 max-w-3xl mx-auto">
          Autistic speech and language development is not one single pathway—roughly 25% to 30% of autistic children remain minimally speaking into school age, while many speaking autistic youth and adults navigate gestalt scripting, motor-planning bottlenecks, or temporary shutdowns.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1, 4</sup> Jump directly into any of the six focused clinical tabs below to match support to the right mechanism.
        </p>

        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-4">
          {pathwayDirectory.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex flex-col justify-between"
            >
              <div>
                <div className="bg-[#f4f4f4] px-5 py-3 border-b border-gray-200 flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs uppercase tracking-wider font-bold text-[#0c264d]">
                    {item.category}
                  </span>
                  <span
                    className={`inline-block max-w-full text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded leading-snug ${
                      item.badgeStyle === 'cyan'
                        ? 'bg-[#0A9DC4] text-white'
                        : item.badgeStyle === 'gold'
                          ? 'bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25'
                          : 'bg-[#0c264d] text-[#ffd166]'
                    }`}
                  >
                    {item.badge}
                  </span>
                </div>

                <div className="p-5 pb-3">
                  <h3 className="text-[#0c264d] font-bold text-base mb-2">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    {item.summary}
                  </p>
                </div>
              </div>

              <div className="px-5 pb-5 pt-2 print:hidden">
                <button
                  type="button"
                  onClick={() => openPathwayTab(item.id)}
                  className="bg-[#ffd166] hover:bg-[#0c264d] text-[#0c264d] hover:text-white font-bold py-2 px-3.5 rounded-lg transition-colors duration-200 shadow-sm text-xs"
                >
                  Read more →
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 3: 10 PRACTICAL WAYS TO SUPPORT COMMUNICATION (Dark Cyan Outer Card — Icon-Free 3D Accent Cards) */}
      <section className="bg-[#0A9DC4]/15 border-2 border-[#0A9DC4] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          10 Practical Ways to Support Communication:
          <br />
          Speaking &amp; Nonspeaking
        </h2>

        <p className="text-sm text-slate-700 leading-relaxed text-left mb-8 max-w-3xl mx-auto">
          Whether an autistic person speaks fluently, speaks inconsistently, or does not use mouth speech, the goal stays the same: making communication accessible, low-pressure, and genuinely autonomous. Use this side-by-side quick-reference guide to support spoken communication when it is accessible and honor alternative pathways when speech is unavailable or unreliable.
        </p>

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
                  <strong className="text-[#0c264d]">Follow Their Lead &amp; Special Interests:</strong> Join preferred play, daily routines, or favorite topics. Shared enjoyment and genuine curiosity typically spark richer language than adult-directed drills.
                </li>
                <li>
                  <strong className="text-[#0c264d]">Treat Echolalia &amp; Scripts as Real Language:</strong> Validate the emotional meaning behind repeated movie lines, songs, or gestalt phrases first, then gently model natural phrases they can expand over time.
                </li>
                <li>
                  <strong className="text-[#0c264d]">Pair Speech With Visuals &amp; Check Motor-Speech Needs:</strong> Use picture schedules, gestures, or written cues to make spoken words concrete, and partner with an affirming SLP to screen for motor-planning challenges (such as apraxia) or hearing differences.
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
                  <strong className="text-[#0c264d]">Introduce Robust AAC With No &ldquo;Prerequisites&rdquo;:</strong> Offer printed core boards, choice cards, symbol-based tablet apps, text-to-speech, or eye-gaze devices early—or at any age—with vocabulary for commenting, joking, and sharing opinions, not only requesting snacks.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1, 2</sup>
                </li>
                <li>
                  <strong className="text-[#0c264d]">Model AAC Naturally Without Forcing Compliance:</strong> Use the person&apos;s communication board or device yourself while talking (aided language input), tapping key words without grabbing their hand or demanding they copy you.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup>
                </li>
                <li>
                  <strong className="text-[#0c264d]">Honor All Multimodal &amp; Unconventional Cues:</strong> Respond consistently to gestures, hand-leading, pointing, typing, eye gaze, vocalizations, posture shifts, and behavior as legitimate communication so they learn their voice carries real weight.
                </li>
                <li>
                  <strong className="text-[#0c264d]">Prioritize Autonomy &amp; Backup Communication Tools:</strong> Ensure low-effort ways to express <em>&ldquo;No,&rdquo; &ldquo;Stop,&rdquo; &ldquo;I need a break,&rdquo;</em> and <em>&ldquo;Something hurts.&rdquo;</em> Even speaking autistic people commonly rely on texting, phone-based AAC, or break cards during shutdowns, situational mutism, or burnout.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">4</sup>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: ALEXITHYMIA, INTEROCEPTION & SELF-ADVOCACY (Gold Outer Card) */}
      <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Alexithymia, Interoception &amp; Core Self-Advocacy
        </h2>

        <ImageWithFallback
          src="/images/autism/autism-support-TTtab-speech-alex-intero.webp"
          alt="Illustration representing alexithymia, interoception, and internal body awareness"
          className="block mx-auto w-full max-w-3xl h-auto mb-6 rounded-lg shadow-sm border border-[#ffd166]"
        />

        <p className="text-sm text-slate-700 leading-relaxed text-left mb-8 max-w-3xl mx-auto">
          <strong className="text-[#0c264d]">Alexithymia</strong> (difficulty identifying and naming emotions—estimated in meta-analytic research to co-occur in roughly half of autistic individuals compared with about 5% of neurotypical peers)<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup> is closely tied to <strong className="text-[#0c264d]">interoception</strong>, the internal sense that registers body signals like heart rate, hunger, a full bladder, pain, or shortness of breath. Therapy bridges physical cues (such as a tight chest) to concrete vocabulary and self-advocacy tools rather than relying on abstract feelings questions.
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
                  Honoring refusals (&ldquo;No,&rdquo; &ldquo;Stop,&rdquo; &ldquo;I need a break,&rdquo; &ldquo;Too loud&rdquo;) is a foundational priority in affirming speech therapy—protecting bodily autonomy and building trust across every age group.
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
                  Equipping individuals with reliable pain charts, body-part visuals, or AAC health pages helps ensure they can signal discomfort or illness even during sensory overwhelm.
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
                When an autistic person consistently replies <em>&ldquo;I don&apos;t know&rdquo;</em> to <em>&ldquo;How are you doing?&rdquo;</em>, it is usually an honest, literal answer rather than a brush-off. Taken literally, that broad question demands scanning physical state, emotions, energy, and recent events and summarizing all of it on the spot—which collides directly with alexithymia, interoception differences, and delayed emotional processing.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup> Retiring vague check-ins in favor of concrete prompts lowers pressure and opens warmer connection:
              </p>
              <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed text-left">
                <li>
                  <strong className="text-[#0c264d]">Swap Broad for Specific:</strong> Narrow the question to reduce cognitive load—try <em>&ldquo;How did your morning go?&rdquo;</em>, <em>&ldquo;Are you feeling steady today or pretty drained?&rdquo;</em>, or <em>&ldquo;Did anything fun happen today?&rdquo;</em>
                </li>
                <li>
                  <strong className="text-[#0c264d]">Use Concrete Anchors (1–10 or Battery Levels):</strong> Asking <em>&ldquo;Where&apos;s your social battery right now, 1 to 10?&rdquo;</em> or <em>&ldquo;Are you in the green, yellow, or red zone today?&rdquo;</em> offers a clear reference point without forcing an emotion label.
                </li>
                <li>
                  <strong className="text-[#0c264d]">Check Physical &amp; Sensory Comfort First:</strong> Concrete questions like <em>&ldquo;Is it too loud or bright in here?&rdquo;</em>, <em>&ldquo;Are you hungry or thirsty?&rdquo;</em>, or <em>&ldquo;Did you sleep okay?&rdquo;</em> are generally much easier to answer than abstract feelings questions.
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
                For individuals with profound autism—including nonspeaking or minimally speaking people, those with co-occurring intellectual disability, or anyone who reliably replies <em>&ldquo;I don&apos;t know&rdquo;</em> (or echoes the question) and does not engage in back-and-forth conversation—expecting verbal self-reports of mood or symptoms places an unfair demand on them.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup> Across higher support needs, meaningful check-ins shift from open questions to concrete choices, proactive comfort checks, and close attention to behavioral cues:
              </p>
              <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed text-left">
                <li>
                  <strong className="text-[#0c264d]">Offer Concrete Binary Choices:</strong> Instead of open-ended check-ins, present two real objects, photos, or AAC symbols—such as <em>&ldquo;Water or blanket?&rdquo;</em>, <em>&ldquo;Quiet room or music?&rdquo;</em>, or <em>&ldquo;Sit or walk?&rdquo;</em>—and honor reaching, eye gaze, pointing, vocalizing, or stepping away.
                </li>
                <li>
                  <strong className="text-[#0c264d]">Check Physical Comfort &amp; Hidden Pain Proactively:</strong> When someone cannot verbally describe internal distress, rule out physical causes first—such as dental pain, earaches, headaches, GI discomfort or constipation, hunger, thirst, tight clothing, or harsh lighting—rather than assuming a sudden behavioral shift is simply part of autism.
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

      {/* BOTTOM BACK BUTTON (STEPS BACK TO THERAPIES & TREATMENT) */}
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
              1. Tager-Flusberg, H., &amp; Kasari, C. (2013). Minimally verbal school-aged children with autism spectrum disorder: The neglected end of the spectrum. <i>Autism Research</i>.
            </p>
            <p>
              2. Sennott, S. C., Light, J. C., &amp; McNaughton, D. (2016). AAC modeling intervention research review. <i>Research and Practice for Persons with Severe Disabilities</i>.
            </p>
            <p>
              3. Kinnaird, E., Stewart, C., &amp; Tchanturia, K. (2019). Investigating alexithymia in autism: A systematic review and meta-analysis. <i>European Psychiatry</i>.
            </p>
            <p>
              4. Zisk, A. H., &amp; Dalton, E. (2019). Augmentative and Alternative Communication for Speaking Autistic Adults: Overview and Recommendations. <i>Autism in Adulthood</i>.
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
              Mahler, K. (2016). <i>Interoception: The Eighth Sensory System</i>. AAPC Publishing.
            </li>
            <li>
              Prizant, B. M. (1983). Language acquisition and communicative behavior in autism: Toward an understanding of the &apos;whole&apos; of it. <i>Journal of Speech and Hearing Disorders</i>.
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}