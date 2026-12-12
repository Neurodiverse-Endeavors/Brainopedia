import {
  Clock,
  MessageSquare,
  MonitorSmartphone,
  Sparkles,
  Users,
  Volume2,
} from 'lucide-react';
import { ImageWithFallback } from '../../../../figma/ImageWithFallback';

interface SpeechFoundationsTabProps {
  setCurrentArticle?: (article: string) => void;
}

export function SpeechFoundationsTab({
  setCurrentArticle,
}: SpeechFoundationsTabProps) {
  return (
    <div className="space-y-8">
      {/* SECTION 1: AUTONOMOUS COMMUNICATION & ENVIRONMENT (Cyan Outer Card) */}
      <section className="bg-[#2abcd4]/20 border-2 border-[#2abcd4] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Autonomous Communication &amp; The Communication Environment
        </h2>

        <p className="text-sm text-slate-700 leading-relaxed text-left mb-4 max-w-3xl mx-auto">
          Modern, neurodiversity-affirming speech therapy has shifted away from compliance-based models or trying to make autistic individuals sound &ldquo;indistinguishable from their peers.&rdquo; Instead, the focus is on fostering <strong className="text-[#0c264d]">autonomous communication</strong>—supporting a person to say what they want, to whom they want, when they want, using whatever tools fit them best.
        </p>

        <p className="text-sm text-slate-700 leading-relaxed text-left mb-8 max-w-3xl mx-auto">
          Communication depends just as much on how partners interact and set up the sensory space as it does on the tools an individual uses.
        </p>

        <ImageWithFallback
          src="/images/autism/autism-support-TTtab-speech-intro.webp"
          alt="Illustration representing autonomous, neurodiversity-affirming speech and language therapy"
          className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#2abcd4]"
        />

        {/* Wide Horizontal Feature Blocks — Alternating Standard Navy+Cyan & Inverted Cyan+Navy Double-Ring Badges */}
        <div className="max-w-5xl mx-auto space-y-4">
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="w-10 h-10 rounded-full bg-[#0c264d] text-[#2abcd4] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#2abcd4] mt-0.5">
              <Clock className="w-5 h-5 text-[#2abcd4]" color="#2abcd4" strokeWidth={2.25} />
            </div>
            <div className="pr-2 flex-1">
              <h3 className="text-[#0c264d] font-bold text-base mb-1">
                Wait Time (10–15 Seconds)
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed">
                After asking a question or sharing a comment, pause quietly for at least 10 to 15 seconds. Processing spoken language, filtering background noise, and organizing a motor or AAC response often takes extra time.
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]"></div>
            <div className="w-10 h-10 rounded-full bg-[#2abcd4] text-[#0c264d] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0c264d] mt-0.5">
              <MessageSquare className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
            </div>
            <div className="pr-2 flex-1">
              <h3 className="text-[#0c264d] font-bold text-base mb-1">
                Reduce Verbal Demands With Declarative Language
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed">
                Avoid firing rapid-fire quiz questions. Use relaxed declarative comments (e.g., <em>&ldquo;I see you&apos;re looking at the blue train&rdquo;</em>) rather than constant testing demands (e.g., <em>&ldquo;What color is that? Say train!&rdquo;</em>).
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="w-10 h-10 rounded-full bg-[#0c264d] text-[#2abcd4] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#2abcd4] mt-0.5">
              <Users className="w-5 h-5 text-[#2abcd4]" color="#2abcd4" strokeWidth={2.25} />
            </div>
            <div className="pr-2 flex-1">
              <h3 className="text-[#0c264d] font-bold text-base mb-1">
                Accept All Forms of Communication
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed">
                Treat every attempt to connect—spoken words, AAC buttons, typing, gestures, sounds, leading someone by the hand, eye gaze, or body movement—as valid communication and respond naturally.
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]"></div>
            <div className="w-10 h-10 rounded-full bg-[#2abcd4] text-[#0c264d] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0c264d] mt-0.5">
              <Sparkles className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
            </div>
            <div className="pr-2 flex-1">
              <h3 className="text-[#0c264d] font-bold text-base mb-1">
                Model Tools Without Expectation
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed">
                Use the person&apos;s AAC board or device yourself while talking (aided language input)—for example, tapping &ldquo;drink&rdquo; while pouring water—without grabbing their hand or demanding they copy you.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: GESTALT LANGUAGE PROCESSING, ECHOLALIA & SCRIPTING (Navy Outer Card — Strictly Icon-Free) */}
      <section className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Gestalt Language Processing, Echolalia &amp; Scripting
        </h2>

        <p className="text-sm text-slate-700 leading-relaxed text-left mb-8 max-w-3xl mx-auto">
          While analytic language processors learn single words first and build sentences piece by piece, many autistic individuals are <strong className="text-[#0c264d]">Gestalt Language Processors (GLP)</strong>.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1, 2</sup> They acquire language &ldquo;top-down,&rdquo; storing rich, emotionally meaningful whole phrases or scripts first and gradually breaking them apart and recombining them into original language over time.
        </p>

        <ImageWithFallback
          src="/images/autism/autism-support-TTtab-speech-echolalia.webp"
          alt="Illustration depicting echolalia and gestalt language processing"
          className="block mx-auto w-full max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#0c264d]"
        />

        {/* Split-Rail Dossier (Icon-Free Inside Navy Outer Card) */}
        <div className="max-w-5xl mx-auto space-y-4">
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-gray-200">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="lg:col-span-4 min-w-0 bg-[#f4f4f4]/70 p-5 pl-6 flex flex-col justify-center gap-2">
              <span className="inline-block max-w-full bg-[#0c264d] text-[#2abcd4] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded leading-snug self-start">
                Top-Down Path
              </span>
              <h3 className="text-[#0c264d] font-bold text-base">
                Gestalt Language Processing
                <sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup>
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Whole phrases learned in rich emotional context
              </p>
            </div>
            <div className="lg:col-span-8 min-w-0 p-5 space-y-3">
              <p className="text-sm text-slate-700 leading-relaxed">
                Described in Natural Language Acquisition frameworks, gestalt processors remember language linked to melody, intonation, and lived moments—such as saying <em>&ldquo;I can do it myself!&rdquo;</em>, <em>&ldquo;What&apos;s that?&rdquo;</em>, or <em>&ldquo;Here you go!&rdquo;</em> as complete units before mixing and matching words later.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup>
              </p>
              <ul className="list-disc ml-5 text-xs text-slate-700 space-y-1.5 leading-relaxed">
                <li><strong className="text-[#0c264d]">Context is Key:</strong> Phrases carry the feeling of the original moment where they were heard, not always the literal dictionary meaning.</li>
                <li><strong className="text-[#0c264d]">Growth Over Time:</strong> With affirming modeling, whole scripts naturally break into smaller mix-and-match phrases and self-generated grammar.</li>
              </ul>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-gray-200">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]"></div>
            <div className="lg:col-span-4 min-w-0 bg-[#f4f4f4]/70 p-5 pl-6 flex flex-col justify-center gap-2">
              <span className="inline-block max-w-full bg-[#2abcd4] text-[#0c264d] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded leading-snug self-start">
                Real-Time Tool
              </span>
              <h3 className="text-[#0c264d] font-bold text-base">
                Immediate &amp; Delayed Echolalia
                <sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1, 3</sup>
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Meaningful repetition for processing and connection
              </p>
            </div>
            <div className="lg:col-span-8 min-w-0 p-5 space-y-3">
              <p className="text-sm text-slate-700 leading-relaxed">
                Research shows echolalia serves genuine communicative and self-regulatory purposes—moving through <strong className="text-[#0c264d]">hearing → processing → repeating → connecting</strong>.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1, 3</sup>
              </p>
              <ul className="list-disc ml-5 text-xs text-slate-700 space-y-1.5 leading-relaxed">
                <li><strong className="text-[#0c264d]">Immediate Echolalia:</strong> Repeating words right after hearing them (e.g., answering <em>&ldquo;Let&apos;s go outside?&rdquo;</em> with <em>&ldquo;Let&apos;s go outside&rdquo;</em> to say yes or buy processing time).</li>
                <li><strong className="text-[#0c264d]">Delayed Echolalia:</strong> Recalling lines from movies, songs, books, or past conversations hours, days, or months later to express a parallel feeling or need.</li>
              </ul>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-gray-200">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="lg:col-span-4 min-w-0 bg-[#f4f4f4]/70 p-5 pl-6 flex flex-col justify-center gap-2">
              <span className="inline-block max-w-full bg-[#0c264d] text-[#2abcd4] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded leading-snug self-start">
                Social Navigation
              </span>
              <h3 className="text-[#0c264d] font-bold text-base">
                Purposeful Scripting
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Mental libraries of rehearsed phrases and exchanges
              </p>
            </div>
            <div className="lg:col-span-8 min-w-0 p-5 space-y-3">
              <p className="text-sm text-slate-700 leading-relaxed">
                Across all ages, autistic individuals may intentionally draw from memorized phrases or rehearsed conversations to participate safely without the heavy cognitive drain of generating real-time spontaneous speech.
              </p>
              <ul className="list-disc ml-5 text-xs text-slate-700 space-y-1.5 leading-relaxed">
                <li><strong className="text-[#0c264d]">Reduces Cognitive Load &amp; Anxiety:</strong> Predictable dialogue frees up mental bandwidth for sensory regulation.</li>
                <li><strong className="text-[#0c264d]">How to Support It:</strong> Validate scripts warmly, learn their emotional source, and expand gently (e.g., <em>&ldquo;To infinity and beyond!&rdquo;</em> → <em>&ldquo;Yes, to infinity! We are heading to the car.&rdquo;</em>).</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: COMMON SPEECH DIFFERENCES & AAC FOUNDATIONS (Cyan Outer Card — Architectural Bento) */}
      <section className="bg-[#2abcd4]/20 border-2 border-[#2abcd4] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Common Speech Differences, Motor Speech &amp; AAC Basics
        </h2>

        <p className="text-sm text-slate-700 leading-relaxed text-left mb-8 max-w-3xl mx-auto">
          Autistic communication spans speaking, inconsistently speaking, and nonspeaking profiles. Recognizing natural speech characteristics alongside motor-speech and sensory factors ensures therapy supports comfort and clarity—never forced conformity.
        </p>

        <ImageWithFallback
          src="/images/autism/autism-support-TTtab-speech-diff-charcteristics.webp"
          alt="Illustration showing diverse autistic speech differences and communication traits"
          className="block mx-auto w-full max-w-3xl h-auto mb-6 rounded-lg shadow-sm border border-[#2abcd4]"
        />

        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex flex-col">
            <div className="bg-[#f4f4f4] px-5 py-3 border-b border-gray-200 flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs uppercase tracking-wider font-bold text-[#0c264d]">
                Voice &amp; Rhythm
              </span>
              <span className="bg-[#0c264d] text-[#2abcd4] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                Speech Patterns
              </span>
            </div>
            <div className="p-5 flex-1">
              <div className="flex items-start gap-3 mb-3">
                <Volume2 className="w-6 h-6 text-[#0c264d] shrink-0 mt-0.5" color="#0c264d" strokeWidth={2.25} />
                <h3 className="text-[#0c264d] font-bold text-base">
                  Speech Characteristics
                </h3>
              </div>
              <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed">
                <li><strong className="text-[#0c264d]">Prosody &amp; Fluency:</strong> Unique pitch, melody, rhythm, or monotone/sing-song cadence.</li>
                <li><strong className="text-[#0c264d]">Uptalk:</strong> Delivering statements with a rising inflection that can sound like a question.</li>
                <li><strong className="text-[#0c264d]">Tone, Volume &amp; Pace:</strong> Shifts in loudness or speed tied to excitement, focus, or sensory overload.</li>
                <li><strong className="text-[#0c264d]">Unique Vocalizations:</strong> Expressive sounds or vocal stims that regulate the nervous system or communicate emotion.</li>
              </ul>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex flex-col">
            <div className="bg-[#f4f4f4] px-5 py-3 border-b border-gray-200 flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs uppercase tracking-wider font-bold text-[#0c264d]">
                Access Barriers
              </span>
              <span className="bg-[#2abcd4] text-[#0c264d] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                Clinical Support
              </span>
            </div>
            <div className="p-5 flex-1">
              <div className="flex items-start gap-3 mb-3">
                <MonitorSmartphone className="w-6 h-6 text-[#2abcd4] shrink-0 mt-0.5" color="#2abcd4" strokeWidth={2.25} />
                <h3 className="text-[#0c264d] font-bold text-base">
                  Common Speech Challenges &amp; AAC
                </h3>
              </div>
              <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed">
                <li><strong className="text-[#0c264d]">Motor Speech (Apraxia / Dyspraxia):</strong> Difficulty coordinating lips, jaw, and tongue to turn clear internal thoughts into spoken words.</li>
                <li><strong className="text-[#0c264d]">Situational Mutism &amp; Shutdowns:</strong> Temporary loss of reliable speech during intense anxiety, burnout, or sensory overload.</li>
                <li><strong className="text-[#0c264d]">Auditory &amp; Receptive Processing:</strong> Needing visual cues or extra pause time to unpack fast multi-step spoken instructions.</li>
                <li><strong className="text-[#0c264d]">AAC Does Not Hinder Speech:</strong> Research consistently shows Augmentative and Alternative Communication supports language growth and lowers frustration.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: ALEXITHYMIA, INTEROCEPTION & SELF-ADVOCACY (Navy Outer Card — Strictly Icon-Free) */}
      <section className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Alexithymia, Interoception &amp; Core Self-Advocacy
        </h2>

        <p className="text-sm text-slate-700 leading-relaxed text-left mb-8 max-w-3xl mx-auto">
          <strong className="text-[#0c264d]">Alexithymia</strong> (difficulty identifying and naming emotions) is closely tied to <strong className="text-[#0c264d]">interoception</strong>—the internal sense that registers body signals like heart rate, hunger, a full bladder, pain, or shortness of breath. A therapist cannot simply ask <em>&ldquo;How do you feel?&rdquo;</em> if internal signals go unnoticed; therapy bridges physical cues (such as a tight chest) to concrete vocabulary and self-advocacy tools.
        </p>

        <ImageWithFallback
          src="/images/autism/autism-support-TTtab-speech-alex-intero.webp"
          alt="Illustration representing alexithymia, interoception, and internal body awareness"
          className="block mx-auto w-full max-w-3xl h-auto mb-6 rounded-lg shadow-sm border border-[#0c264d]"
        />

        {/* Icon-Free 3D Accent Cards Inside Navy Outer Card */}
        <div className="max-w-5xl mx-auto space-y-4">
          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="pl-2">
              <h3 className="text-[#0c264d] font-bold text-base mb-1 border-b border-gray-100 pb-1">
                Body Mapping &amp; Interoception Signals
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed">
                Using visual body maps and 1–5 regulation scales helps individuals link concrete sensations—racing heart rate, empty stomach, full bladder, shallow breathing, or clenched jaw—to clear words or AAC symbols before overload escalates.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
              <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]"></div>
              <div className="pl-2">
                <h3 className="text-[#0c264d] font-bold text-base mb-1 border-b border-gray-100 pb-1">
                  The Power of &ldquo;No&rdquo; &amp; Requesting Breaks
                </h3>
                <p className="text-xs text-slate-700 leading-relaxed">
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
                <p className="text-xs text-slate-700 leading-relaxed">
                  Equipping individuals with reliable pain scales, body-part visuals, or AAC health pages ensures they can signal discomfort or illness even during sensory overwhelm.
                </p>
              </div>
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

      {/* SECTION 5: 10 PRACTICAL WAYS TO SUPPORT COMMUNICATION (Cyan Outer Card — Broadsheet Monograph 2-Column Ledger) */}
      <section className="bg-[#2abcd4]/20 border-2 border-[#2abcd4] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          10 Practical Ways to Support Communication:
          <br />
          Speaking &amp; Nonspeaking
        </h2>

        <p className="text-sm text-slate-700 leading-relaxed text-left mb-8 max-w-3xl mx-auto">
          Whether an autistic person speaks fluently, speaks inconsistently, or does not use mouth speech, the goal stays the same: making communication accessible, low-pressure, and genuinely autonomous. Use this side-by-side quick-reference guide to support spoken communication when it is accessible and honor alternative pathways when speech is unavailable or unreliable.
        </p>

        {/* Broadsheet Monograph 2-Column Ledger (Alternating Navy & Cyan CSS Diamonds — No Misleading Step Numbers) */}
        <div className="max-w-5xl mx-auto bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-gray-200">
            {/* Left Column: Supporting Spoken Communication */}
            <div className="p-6 border-t-4 border-[#0c264d] min-w-0">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-5 pb-2.5 border-b border-gray-100">
                <h3 className="text-[#0c264d] font-bold text-base">
                  Supporting Spoken Communication
                </h3>
                <span className="bg-[#0c264d] text-[#2abcd4] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                  When Accessible
                </span>
              </div>

              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-2.5 h-2.5 rotate-45 bg-[#0c264d] mt-1.5 shrink-0"></div>
                  <div>
                    <h4 className="text-[#0c264d] font-bold text-sm mb-0.5">
                      Give Generous Wait Time (10–15 Seconds)
                    </h4>
                    <p className="text-xs text-slate-700 leading-relaxed">
                      Pause quietly after asking a question or sharing a comment without repeating or rephrasing right away, giving extra time to process words, filter noise, and organize a motor-speech response.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-2.5 h-2.5 rotate-45 bg-[#2abcd4] mt-1.5 shrink-0"></div>
                  <div>
                    <h4 className="text-[#0c264d] font-bold text-sm mb-0.5">
                      Use Declarative Comments Instead of Quizzes
                    </h4>
                    <p className="text-xs text-slate-700 leading-relaxed">
                      Narrate naturally around what they are doing or noticing (<em>&ldquo;You&apos;re lining up the blue cars&rdquo;</em>) rather than firing rapid test demands (<em>&ldquo;What color is that? Say car!&rdquo;</em>).
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-2.5 h-2.5 rotate-45 bg-[#0c264d] mt-1.5 shrink-0"></div>
                  <div>
                    <h4 className="text-[#0c264d] font-bold text-sm mb-0.5">
                      Follow Their Lead &amp; Special Interests
                    </h4>
                    <p className="text-xs text-slate-700 leading-relaxed">
                      Join preferred play, daily routines, or favorite topics. Shared enjoyment and genuine curiosity typically spark far richer language than adult-directed drills.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-2.5 h-2.5 rotate-45 bg-[#2abcd4] mt-1.5 shrink-0"></div>
                  <div>
                    <h4 className="text-[#0c264d] font-bold text-sm mb-0.5">
                      Treat Echolalia &amp; Scripts as Real Language
                    </h4>
                    <p className="text-xs text-slate-700 leading-relaxed">
                      Validate the emotional meaning behind repeated movie lines, songs, or gestalt phrases first, then gently model natural phrases they can expand over time.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-2.5 h-2.5 rotate-45 bg-[#0c264d] mt-1.5 shrink-0"></div>
                  <div>
                    <h4 className="text-[#0c264d] font-bold text-sm mb-0.5">
                      Pair Speech With Visuals &amp; Check Motor-Speech Needs
                    </h4>
                    <p className="text-xs text-slate-700 leading-relaxed">
                      Use picture schedules, gestures, or written cues to make spoken words concrete, and partner with an affirming SLP to rule out motor-planning challenges (like apraxia) or hearing differences.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: When Speech Isn't Available or Reliable */}
            <div className="p-6 border-t-4 border-[#2abcd4] min-w-0">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-5 pb-2.5 border-b border-gray-100">
                <h3 className="text-[#0c264d] font-bold text-base">
                  When Speech Isn&apos;t Available
                </h3>
                <span className="bg-[#2abcd4] text-[#0c264d] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                  Or Unreliable
                </span>
              </div>

              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-2.5 h-2.5 rotate-45 bg-[#2abcd4] mt-1.5 shrink-0"></div>
                  <div>
                    <h4 className="text-[#0c264d] font-bold text-sm mb-0.5">
                      Presume Competence &amp; Put Connection First
                    </h4>
                    <p className="text-xs text-slate-700 leading-relaxed">
                      Assume the individual understands far more than they can voice out loud. Establish sensory safety first—dimming harsh lights or reducing noise—so their nervous system can process communication.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-2.5 h-2.5 rotate-45 bg-[#0c264d] mt-1.5 shrink-0"></div>
                  <div>
                    <h4 className="text-[#0c264d] font-bold text-sm mb-0.5">
                      Introduce Robust AAC With No &ldquo;Prerequisites&rdquo;
                    </h4>
                    <p className="text-xs text-slate-700 leading-relaxed">
                      Offer printed core boards, choice cards, symbol-based tablet apps, text-to-speech, or eye-gaze devices early—or at any age—with vocabulary for commenting, joking, and sharing opinions, not only requesting snacks.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-2.5 h-2.5 rotate-45 bg-[#2abcd4] mt-1.5 shrink-0"></div>
                  <div>
                    <h4 className="text-[#0c264d] font-bold text-sm mb-0.5">
                      Model AAC Naturally Without Forcing Compliance
                    </h4>
                    <p className="text-xs text-slate-700 leading-relaxed">
                      Use the person&apos;s communication board or device yourself while talking (aided language input), tapping key words without grabbing their hand or demanding they copy you.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-2.5 h-2.5 rotate-45 bg-[#0c264d] mt-1.5 shrink-0"></div>
                  <div>
                    <h4 className="text-[#0c264d] font-bold text-sm mb-0.5">
                      Honor All Multimodal &amp; Unconventional Cues
                    </h4>
                    <p className="text-xs text-slate-700 leading-relaxed">
                      Respond consistently to gestures, hand-leading, pointing, typing, eye gaze, vocalizations, posture shifts, and behavior as legitimate communication so they learn their voice carries real weight.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-2.5 h-2.5 rotate-45 bg-[#2abcd4] mt-1.5 shrink-0"></div>
                  <div>
                    <h4 className="text-[#0c264d] font-bold text-sm mb-0.5">
                      Prioritize Autonomy &amp; Backup Communication Tools
                    </h4>
                    <p className="text-xs text-slate-700 leading-relaxed">
                      Ensure low-effort ways to express <em>&ldquo;No,&rdquo; &ldquo;Stop,&rdquo; &ldquo;I need a break,&rdquo;</em> and <em>&ldquo;Something hurts.&rdquo;</em> Even speaking autistic people commonly rely on texting, phone-based AAC, or break cards during shutdowns, situational mutism, or burnout.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BOTTOM BACK BUTTON */}
      <div className="mt-8 mb-12 flex justify-end w-full clear-both">
        <button
          type="button"
          onClick={() => setCurrentArticle?.('autism-support-therapies')}
          className="bg-[#ffd166] hover:bg-[#0c264d] text-[#0c264d] hover:text-white font-normal py-3 px-6 rounded-lg transition-colors duration-200 flex items-center gap-2 whitespace-nowrap shrink-0 shadow-sm text-sm"
        >
          <span className="text-xl">←</span>
          Back to Therapies &amp; Treatment
        </button>
      </div>

      {/* REFERENCES SECTION */}
      <div className="clear-both mt-16 font-spartan">
        <h3 className="font-bold mb-5 text-xl text-[#0c264d]">References</h3>
        <div className="mb-6">
          <h4 className="text-sm uppercase tracking-wider text-[#10b981] font-bold mb-3 border-b border-[#10b981] border-opacity-20 pb-1">
            Cited Studies &amp; Statistics
          </h4>
          <div className="text-xs space-y-3 text-slate-600 leading-relaxed" style={{ textIndent: 0 }}>
            <p>1. Prizant, B. M. (1983). Language acquisition and communicative behavior in autism: Toward an understanding of the &apos;whole&apos; of it. <i>Journal of Speech and Hearing Disorders</i>.</p>
            <p>2. Blanc, M. (2012). <i>Natural Language Acquisition on the Autism Spectrum: The Journey from Echolalia to Self-Generated Language</i>. Communication Development Center.</p>
            <p>3. Stiegler, L. N. (2015). Examining the echolalia literature: Where do we go from here? <i>American Journal of Speech-Language Pathology</i>.</p>
          </div>
        </div>
        <div>
          <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
            Background Sources
          </h4>
          <ul className="list-none text-xs space-y-3 text-slate-600 leading-relaxed p-0 m-0" style={{ textIndent: 0 }}>
            <li>American Speech-Language-Hearing Association (ASHA). <i>Augmentative and Alternative Communication (AAC) Practice Portal</i>.</li>
            <li>Beukelman, D. R., &amp; Light, J. C. (2020). <i>Augmentative &amp; Alternative Communication: Supporting Children and Adults with Complex Communication Needs</i>. Brookes Publishing.</li>
            <li>Mahler, K. (2016). <i>Interoception: The Eighth Sensory System</i>. AAPC Publishing.</li>
            <li>Zisk, A. H., &amp; Dalton, E. (2019). Augmentative and Alternative Communication for Speaking Autistic Adults: Overview and Recommendations. <i>Autism in Adulthood</i>.</li>
          </ul>
        </div>
      </div>
    </div>
  );
}