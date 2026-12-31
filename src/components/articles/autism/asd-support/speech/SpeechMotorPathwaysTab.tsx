import {
  Brain,
  Compass,
  MessageSquare,
  MonitorSmartphone,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import { ImageWithFallback } from '../../../../figma/ImageWithFallback';
import { YouTubeVideoCard } from '../../../../YouTubeVideoCard';

interface SpeechMotorPathwaysTabProps {
  setCurrentArticle?: (article: string) => void;
}

export function SpeechMotorPathwaysTab({
  setCurrentArticle,
}: SpeechMotorPathwaysTabProps) {
  const [, setSearchParams] = useSearchParams();

  const jumpToAACTab = () => {
    setSearchParams({ tab: 'aac' });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="space-y-8 font-spartan w-full max-w-full min-w-0 animate-fadeIn">
      {/* LEFT-ALIGNED TAB INTRO */}
      <div className="mb-8 text-left space-y-3">
        <p className="text-sm text-slate-700 leading-relaxed text-left">
          In schools and clinics, limited, effortful, or intermittent speech in autism is often flattened into vague labels like &ldquo;speech delay&rdquo; or &ldquo;nonverbal.&rdquo; In reality, speaking barriers can stem from distinct—and frequently overlapping—<strong className="text-[#0c264d]">motor-planning, postural, neuromuscular, linguistic, autonomic, or interoceptive pathways</strong>.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1, 4, 6, 12, 16</sup>
        </p>

        <ul className="list-disc ml-5 text-sm text-slate-700 space-y-2 leading-relaxed text-left">
          <li>
            <strong className="text-[#0c264d]">Hands-On Home &amp; Classroom Guide (Top Half):</strong> Adapted from and paired with the featured YouTube walkthroughs by speech-language pathologist <strong className="text-[#0c264d]">Kelly Vess</strong>—showing how inside-out posture, motor imitation, commenting-first strips (<em>&ldquo;look&rdquo;</em> over <em>&ldquo;want&rdquo;</em>), and slow DTTC cueing support apraxia and speech readiness.
          </li>
          <li>
            <strong className="text-[#0c264d]">Brainopedia Textbook Section (Bottom Half):</strong> Covers motor-speech sequencing (CAS) and dysarthria findings, a seven-pathway speaking-barrier comparison, and neurodiversity-affirming SLP adaptations.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2, 3, 5, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16</sup>
          </li>
        </ul>
      </div>

      {/* SECTION 1: PRACTICAL HOME & CLASSROOM GUIDE — INSIDE-OUT MOTOR READINESS, APRAXIA CUEING & PLAYFUL IMITATION (Dark Cyan Outer Card) */}
      <section className="bg-[#0A9DC4]/15 border-2 border-[#0A9DC4] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Home &amp; Classroom Quick-Start:
          <br />
          Core Stability, Motor Imitation &amp; Apraxia Cueing
        </h2>

        <ImageWithFallback
          src="/images/autism/autism-support-motor-inside-out-readiness.webp"
          alt="Diagram showing inside-out motor readiness from core posture and shoulder stability to hand pointing, lip proprioception, and parallel AAC"
          className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#0A9DC4]"
        />

        <p className="text-sm text-slate-700 leading-relaxed text-left mb-8 max-w-3xl mx-auto">
          In a large cohort analysis of 707 autistic preschoolers receiving 10 hours per week of structured intervention (such as ABA, ESDM, or TEACCH), roughly one-third did not advance in spoken language by kindergarten—with <strong className="text-[#0c264d]">motor imitation</strong> standing out as a major predictor alongside oral-motor pathways.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">6, 12</sup> Building body anchors, commenting habits, and slow multimodal cues helps prevent table-drill burnout.
        </p>

        <div className="max-w-5xl mx-auto space-y-6">
          {/* Top 2-Column Bento: Inside-Out Progression + Prefrontal-to-Cerebellar Timing */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex flex-col">
              <div className="bg-[#f4f4f4] px-5 py-3 border-b border-gray-200 flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs uppercase tracking-wider font-bold text-[#0c264d]">
                  Developmental Order
                </span>
                <span className="inline-block max-w-full bg-[#0c264d] text-white text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded leading-snug">
                  Inside-Out Anchor
                </span>
              </div>
              <div className="p-5 flex-1 space-y-2.5">
                <h3 className="text-[#0c264d] font-bold text-base">
                  Why Speech Develops After Core &amp; Posture Control
                </h3>
                <p className="text-xs text-slate-700 leading-relaxed text-left">
                  Motor readiness typically matures from the core outward—trunk and pelvic stability first, then proximal neck and shoulder control, and finally distal actions like finger pointing, gaze shifts, and rapid lip-and-tongue speech movements.
                </p>
                <p className="text-xs text-slate-700 leading-relaxed text-left">
                  Children who struggle to sit upright without bracing, keep their mouth closed comfortably, or sense where their lips sit in space (proprioception) often hit a wall when therapists demand mouth imitation first.
                </p>
              </div>
            </div>

            <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex flex-col">
              <div className="bg-[#f4f4f4] px-5 py-3 border-b border-gray-200 flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs uppercase tracking-wider font-bold text-[#0c264d]">
                  Timing &amp; Peer Entry
                </span>
                <span className="inline-block max-w-full bg-[#0A9DC4] text-white text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded leading-snug">
                  Social Gatekeeper
                </span>
              </div>
              <div className="p-5 flex-1 space-y-2.5">
                <h3 className="text-[#0c264d] font-bold text-base">
                  Motor Imitation, Planning Loops &amp; Joining Play
                </h3>
                <p className="text-xs text-slate-700 leading-relaxed text-left">
                  Preschoolers frequently enter peer games by copying movement—stacking blocks or building train tracks—rather than asking verbally. Task-oriented imitation exercises prefrontal-to-cerebellar planning and timing loops that support smoother automaticity.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">6</sup>
                </p>
                <p className="text-xs text-slate-700 leading-relaxed text-left">
                  In Kelly Vess&apos;s walkthroughs, she highlights mirror-neuron activation during imitation as a proposed empathy and social-connection pathway—while researchers continue debating mirror-neuron measurement across autism.
                </p>
              </div>
            </div>
          </div>

          {/* 4-Row Icon-Free Split-Rail Dossier: Apraxia Cueing, Playful Movement, Multimodal Cues & Parallel AAC/Literacy */}
          <div className="space-y-4">
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-gray-200">
              <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
              <div className="lg:col-span-4 min-w-0 bg-[#f4f4f4]/70 p-5 pl-6 flex flex-col justify-center gap-2">
                <span className="inline-block max-w-full bg-[#0A9DC4] text-white text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded leading-snug self-start">
                  Apraxia &amp; DTTC
                </span>
                <h3 className="text-[#0c264d] font-bold text-base">
                  Lead With Commenting Strips &amp; Slow Continuant Cueing
                  <sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">17</sup>
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed text-left">
                  Visual sharing anchors and stretched auditory-motor models
                </p>
              </div>
              <div className="lg:col-span-8 min-w-0 p-5 space-y-2">
                <p className="text-xs text-slate-700 leading-relaxed text-left">
                  For minimally speaking learners with suspected apraxia, Kelly Vess uses visual sentence strips anchored to commenting (such as <em>&ldquo;look at safari animals&rdquo;</em> or <em>&ldquo;look a bus&rdquo;</em>) rather than only requesting, drawing on social-communication frameworks such as Amy Wetherby&apos;s CSBS where sharing carries strong predictive value.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">17</sup> Stretching continuant sounds like <em>&ldquo;l&rdquo;</em> (~150 ms) with consent-based Dynamic Tactile Temporal Cueing (DTTC) gives auditory processing and mouth sequencing more breathing room than clipped stop consonants.
                </p>
              </div>
            </div>

            <div className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-gray-200">
              <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
              <div className="lg:col-span-4 min-w-0 bg-[#f4f4f4]/70 p-5 pl-6 flex flex-col justify-center gap-2">
                <span className="inline-block max-w-full bg-[#0c264d] text-white text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded leading-snug self-start">
                  Play Over Drills
                </span>
                <h3 className="text-[#0c264d] font-bold text-base">
                  Swap Repetitive Clapping Drills for Movement Books &amp; Courses
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed text-left">
                  Whole-body sequences with real sensory payoffs
                </p>
              </div>
              <div className="lg:col-span-8 min-w-0 p-5 space-y-2">
                <p className="text-xs text-slate-700 leading-relaxed text-left">
                  Instead of food-bribed clapping tables, weave imitation into rich shared routines: act out movement books (such as <em>From Head to Toe</em>), sing action songs, or build obstacle courses with crawling, pushing, and balancing steps.
                </p>
              </div>
            </div>

            <div className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-gray-200">
              <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
              <div className="lg:col-span-4 min-w-0 bg-[#f4f4f4]/70 p-5 pl-6 flex flex-col justify-center gap-2">
                <span className="inline-block max-w-full bg-[#0A9DC4] text-white text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded leading-snug self-start">
                  Clearer Cues
                </span>
                <h3 className="text-[#0c264d] font-bold text-base">
                  Pair Slower Speech With Gestures &amp; Explicit Anchors
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed text-left">
                  Reducing hidden social and motor guesswork
                </p>
              </div>
              <div className="lg:col-span-8 min-w-0 p-5 space-y-2">
                <p className="text-xs text-slate-700 leading-relaxed text-left">
                  Slow your own speaking pace, pair words with natural hand gestures, and state implicit expectations out loud so learners do not have to guess both social subtext and oral-motor sequences at once.
                </p>
              </div>
            </div>

            <div className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-gray-200">
              <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
              <div className="lg:col-span-4 min-w-0 bg-[#f4f4f4]/70 p-5 pl-6 flex flex-col justify-center gap-2">
                <span className="inline-block max-w-full bg-[#0c264d] text-white text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded leading-snug self-start">
                  Zero-Wait Voice
                </span>
                <h3 className="text-[#0c264d] font-bold text-base">
                  Keep AAC &amp; Literacy Pathways Open From Day One
                  <sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">4, 7</sup>
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed text-left">
                  Never hold expression hostage to mouth-speech milestones
                </p>
              </div>
              <div className="lg:col-span-8 min-w-0 p-5 space-y-2">
                <p className="text-xs text-slate-700 leading-relaxed text-left">
                  Introduce robust speech-generating AAC, visual choices, and early letter/keyboard literacy instruction right alongside motor-speech care so learners can argue, joke, protest, and learn while speech pathways mature.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">4, 7</sup>
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Supplementary Video Walkthroughs (16:9 Wrapper per V5.29) */}
        <div className="max-w-2xl mx-auto w-full mt-8 space-y-6">
          <YouTubeVideoCard
            videoId="-afZ8LHG7iM"
            heading="Featured Video: Motor Imitation, Core Stability & Speech Readiness (Kelly Vess, SLP)"
            iframeTitle="Motor Imitation and Core Development in Autism Speech Therapy"
            sourceLabel="Supplementary SLP Walkthrough"
            caption="Speech-language pathologist Kelly Vess discusses the 707-preschooler motor-imitation findings, inside-out postural development, playful movement books, and early AAC/literacy support."
            variant="light"
          />

        </div>
      </section>

      {/* SECTION DIVIDER BANNER BETWEEN PRACTICAL GUIDE & BRAINOPEDIA TEXTBOOK SECTION */}
      <div className="w-full flow-root">
        <ImageWithFallback
          src="/images/autism/autism-support-motor-pathways-brainopedia-textbook-section.webp"
          alt="Brainopedia Textbook Section divider banner introducing the clinical research on apraxia, dysarthria, seven speaking barriers, and SLP adaptations"
          className="block mx-auto w-full max-w-full h-auto rounded-xl shadow-sm border-2 border-[#0c264d]"
        />
      </div>

  {/* SECTION 2: THE OVERLOOKED MOTOR-SPEECH CONNECTION — APRAXIA (CAS) & DYSARTHRIA (Dark Cyan Outer Card — Architectural Bento With Bare Icons + Apraxia Video After 2nd Mini-Card) */}
      <section className="bg-[#0A9DC4]/15 border-2 border-[#0A9DC4] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          The Overlooked Motor Connection: <br />Apraxia &amp; Oral-Motor Execution
        </h2>

        <p className="text-sm text-slate-700 leading-relaxed text-left mb-6 max-w-3xl mx-auto">
          Spoken speech is one of the fastest fine-motor acts in the human body, requiring split-second coordination across breath support, vocal folds, soft palate, jaw, lips, and tongue. Research with minimally speaking autistic youth shows that motor-speech impairment strongly predicts expressive spoken word production—often far more than receptive vocabulary does.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">10</sup>
        </p>

        <ImageWithFallback
          src="/images/autism/autism-support-speech-motor-apraxia.webp"
          alt="Diagram illustrating motor speech planning and neuromuscular coordination from brain sequencing to breath support, vocal folds, jaw, lips, and tongue"
          className="block mx-auto w-full max-w-full h-auto mb-8 rounded-lg shadow-sm border border-[#0A9DC4]"
        />

        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Bento Mini-Card 1: Childhood Apraxia of Speech (CAS) */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex flex-col">
            <div className="bg-[#f4f4f4] px-5 py-3 border-b border-gray-200 flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs uppercase tracking-wider font-bold text-[#0c264d]">
                Motor Sequencing
              </span>
              <span className="inline-block max-w-full bg-[#0c264d] text-white text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded leading-snug">
                Apraxia / Praxis
              </span>
            </div>
            <div className="p-5 flex-1 space-y-3">
              <div className="flex items-start gap-3">
                <Brain className="w-6 h-6 text-[#0c264d] shrink-0 mt-0.5" color="#0c264d" strokeWidth={2.25} />
                <h3 className="text-[#0c264d] font-bold text-base">
                  Childhood Apraxia of Speech (CAS) in Autism
                  <sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3, 8, 10</sup>
                </h3>
              </div>
              <p className="text-xs text-slate-700 leading-relaxed text-left">
                In CAS, the brain knows what it wants to communicate, and facial muscles are not paralyzed—yet planning the precise spatial and timing sequence from one speech sound to the next breaks down. Reported overlap varies widely by group: studies of verbally fluent autistic children did not find CAS to explain fluent autistic prosody differences as a whole,<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup> whereas clinical pediatric referrals and minimally speaking cohorts document substantial CAS and broader praxis overlap.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">8, 10</sup>
              </p>
            </div>
          </div>

          {/* Bento Mini-Card 2: Dysarthria & Perceptual Motor-Speech Signs */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex flex-col">
            <div className="bg-[#f4f4f4] px-5 py-3 border-b border-gray-200 flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs uppercase tracking-wider font-bold text-[#0c264d]">
                Muscle Execution
              </span>
              <span className="inline-block max-w-full bg-[#0A9DC4] text-white text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded leading-snug">
                Dysarthria &amp; Tone
              </span>
            </div>
            <div className="p-5 flex-1 space-y-3">
              <div className="flex items-start gap-3">
                <Sparkles className="w-6 h-6 text-[#0A9DC4] shrink-0 mt-0.5" color="#0A9DC4" strokeWidth={2.25} />
                <h3 className="text-[#0c264d] font-bold text-base">
                  Neuromuscular &amp; Perceptual Speech Findings
                  <sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">14</sup>
                </h3>
              </div>
              <p className="text-xs text-slate-700 leading-relaxed text-left">
                In an auditory-perceptual analysis of 54 low and minimally speaking autistic youth, clinicians identified widespread motor-speech signs across subgroups—including vowel distortions (72%), consonant errors (61%), resonance/nasality differences (56%), and voicing differences (48%)—pointing to both motor-planning (CAS) and neuromuscular execution (dysarthria) barriers.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">14</sup>
              </p>
            </div>
          </div>

          {/* Second Video Placed Immediately After the 2nd Mini-Card */}
          <div className="md:col-span-2 max-w-lg mx-auto w-full my-2">
            <YouTubeVideoCard
              videoId="slpd0wzHh4A"
              heading="Featured Video: Addressing Apraxia of Speech in Minimally Verbal Autistic Children (Kelly Vess, SLP)"
              iframeTitle="Addressing Apraxia of Speech in Pre-Verbal and Minimally Verbal Autistic Children"
              sourceLabel="Supplementary Apraxia Walkthrough"
              caption="Speech-language pathologist Kelly Vess demonstrates commenting-first visual sentence strips ('look' over 'want'), motor-imitation pairing, and slow multimodal Dynamic Tactile Temporal Cueing (DTTC) around stretched continuant sounds."
              variant="light"
            />
          </div>

          {/* Full-Width Foundation Tile */}
          <div className="md:col-span-2 bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
            <div className="bg-[#f4f4f4] px-5 py-3 border-b border-gray-200 flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs uppercase tracking-wider font-bold text-[#0c264d]">
                Why Mechanism Identification Matters
              </span>
              <span className="inline-block max-w-full bg-[#0c264d] text-white text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded leading-snug">
                Presume Competence
              </span>
            </div>
            <div className="p-5">
              <div className="flex items-start gap-3">
                <MonitorSmartphone className="w-6 h-6 text-[#0A9DC4] shrink-0 mt-0.5" color="#0A9DC4" strokeWidth={2.25} />
                <div className="min-w-0 space-y-1.5">
                  <h3 className="text-[#0c264d] font-bold text-base">
                    Why Compliance Drills Stall on a Motor-Planning Bottleneck
                  </h3>
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    Automatic, emotion-driven utterances (like a favorite song lyric or sudden exclamation) travel a different neural route than voluntary, on-demand speech. When an autistic person says a clear phrase spontaneously at home yet cannot repeat a single target word on cue at a therapy table, that gap is frequently a classic motor-planning signature rather than stubbornness or low comprehension—explaining why withholding rewards until a word is spoken aloud raises stress and makes motor execution harder.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* SECTION 3: SEVEN SPEAKING BARRIERS & PATHWAYS IN AUTISM (Navy Outer Card) */}
      <section className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Seven Speaking Barriers &amp; Pathways in Autism: <br />Identifying Which Patterns Fit
        </h2>

        <ImageWithFallback
          src="/images/autism/autism-support-speech-pathways-barriers.webp"
          alt="Diagram mapping seven distinct speaking barriers and communication pathways in autism across motor planning, neuromuscular execution, language processing, autonomic shutdowns, interoception, fluency, and multimodal access"
          className="block mx-auto w-full max-w-3xl h-auto mb-6 rounded-lg shadow-sm border border-[#0c264d]"
        />

        <p className="text-sm text-slate-700 leading-relaxed text-left mb-8 max-w-3xl mx-auto">
          Speaking difficulties in autism do not share one single root cause, and two or three pathways commonly overlap in the same individual—such as a minimally speaking child navigating both apraxia and gestalt processing, or a speaking adult experiencing situational mutism during burnout. Compare everyday signs below to match support to the active barrier.
        </p>

        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Pathway A: Motor Speech Planning (CAS) */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden flex flex-col justify-between">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div>
              <div className="bg-[#f4f4f4]/70 pl-6 pr-5 py-3.5 border-b border-gray-200 space-y-1.5">
                <span className="inline-block max-w-full bg-[#0c264d] text-white text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded leading-snug">
                  Motor Planning · CAS
                </span>
                <h3 className="text-[#0c264d] font-bold text-base">
                  Motor Speech Planning (Childhood Apraxia of Speech)
                  <sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">10, 12</sup>
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed text-left">
                  Sequencing jaw, lip, and tongue movements on demand
                </p>
              </div>
              <div className="pl-6 pr-5 py-4 space-y-3">
                <div>
                  <h4 className="text-[#0c264d] font-bold text-xs mb-1">
                    What You Commonly Notice
                  </h4>
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    Receptive understanding outpaces spoken words; visible mouth &ldquo;groping&rdquo; or silent positioning; vowel distortions; saying the same word differently across attempts; spontaneous scripts sounding clearer than on-demand words.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">12, 16</sup>
                  </p>
                </div>
              </div>
            </div>
            <div className="pl-6 pr-5 pb-4">
              <div className="bg-[#f4f4f4]/70 rounded-lg p-3 border-t-2 border-[#0c264d]">
                <p className="text-xs text-slate-700 leading-relaxed text-left">
                  <strong className="text-[#0c264d]">Matched Affirming Support:</strong> Dynamic motor-speech evaluation, sensory-respecting motor-planning practice around motivating words, and immediate parallel AAC so expression is not bottlenecked by oral coordination.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">7</sup>
                </p>
              </div>
            </div>
          </div>

          {/* Pathway B: Neuromuscular Execution (Dysarthria) */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden flex flex-col justify-between">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
            <div>
              <div className="bg-[#f4f4f4]/70 pl-6 pr-5 py-3.5 border-b border-gray-200 space-y-1.5">
                <span className="inline-block max-w-full bg-[#0A9DC4] text-white text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded leading-snug">
                  Neuromuscular
                </span>
                <h3 className="text-[#0c264d] font-bold text-base">
                  Neuromuscular Execution (Dysarthria &amp; Oral Tone)
                  <sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">16</sup>
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed text-left">
                  Muscle tone, breath support, resonance, and vocal endurance
                </p>
              </div>
              <div className="pl-6 pr-5 py-4 space-y-3">
                <div>
                  <h4 className="text-[#0c264d] font-bold text-xs mb-1">
                    What You Commonly Notice
                  </h4>
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    Consistent consonant slurring or imprecision, hyper- or hyponasal resonance, breathy or quiet voice volume, rapid physical fatigue during longer utterances, and sometimes co-occurring chewing or swallowing differences.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">16</sup>
                  </p>
                </div>
              </div>
            </div>
            <div className="pl-6 pr-5 pb-4">
              <div className="bg-[#f4f4f4]/70 rounded-lg p-3 border-t-2 border-[#0A9DC4]">
                <p className="text-xs text-slate-700 leading-relaxed text-left">
                  <strong className="text-[#0c264d]">Matched Affirming Support:</strong> Postural and breath-pacing strategies, collaboration with feeding/oral-motor specialists when indicated, acoustic amplification or quiet listening spaces, and low-effort AAC options to conserve physical energy.
                </p>
              </div>
            </div>
          </div>

          {/* Pathway C: Structural & Phonological Language Processing (DLD & GLP) */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden flex flex-col justify-between">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
            <div>
              <div className="bg-[#f4f4f4]/70 pl-6 pr-5 py-3.5 border-b border-gray-200 space-y-1.5">
                <span className="inline-block max-w-full bg-[#0A9DC4] text-white text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded leading-snug">
                  Language Structure
                </span>
                <h3 className="text-[#0c264d] font-bold text-base">
                  Structural &amp; Gestalt Language Processing (Co-Occurring DLD / GLP)
                  <sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup>
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed text-left">
                  Syntax assembly, phonological working memory, and top-down chunks
                </p>
              </div>
              <div className="pl-6 pr-5 py-4 space-y-3">
                <div>
                  <h4 className="text-[#0c264d] font-bold text-xs mb-1">
                    What You Commonly Notice
                  </h4>
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    Clear articulation on familiar scripts or single words paired with difficulty holding fast multi-step spoken directions in phonological memory, retrieving specific words, or building novel grammatical sentences on the spot.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup>
                  </p>
                </div>
              </div>
            </div>
            <div className="pl-6 pr-5 pb-4">
              <div className="bg-[#f4f4f4]/70 rounded-lg p-3 border-t-2 border-[#0A9DC4]">
                <p className="text-xs text-slate-700 leading-relaxed text-left">
                  <strong className="text-[#0c264d]">Matched Affirming Support:</strong> Visual schedules and written anchors, 10–15 second pause times, declarative modeling, and gestalt-aware phrase scaffolding rather than rapid-fire verbal quizzes.
                </p>
              </div>
            </div>
          </div>

          {/* Pathway D: Situational Mutism, Sensory Shutdowns & Burnout */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden flex flex-col justify-between">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div>
              <div className="bg-[#f4f4f4]/70 pl-6 pr-5 py-3.5 border-b border-gray-200 space-y-1.5">
                <span className="inline-block max-w-full bg-[#0c264d] text-white text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded leading-snug">
                  Autonomic &amp; Burnout
                </span>
                <h3 className="text-[#0c264d] font-bold text-base">
                  Situational Mutism, Shutdowns &amp; Autistic Burnout
                  <sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">11, 14, 15</sup>
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed text-left">
                  Context-dependent or overload-triggered loss of mouth speech
                </p>
              </div>
              <div className="pl-6 pr-5 py-4 space-y-3">
                <div>
                  <h4 className="text-[#0c264d] font-bold text-xs mb-1">
                    What You Commonly Notice
                  </h4>
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    Speaks comfortably in low-demand settings, yet speech locks up, drops to whispers, or vanishes in noisy rooms, unfamiliar clinics, social spotlights, or sustained burnout (in one clinical selective mutism cohort, 63% of children also met autism spectrum criteria).<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">11, 15</sup>
                  </p>
                </div>
              </div>
            </div>
            <div className="pl-6 pr-5 pb-4">
              <div className="bg-[#f4f4f4]/70 rounded-lg p-3 border-t-2 border-[#0c264d]">
                <p className="text-xs text-slate-700 leading-relaxed text-left">
                  <strong className="text-[#0c264d]">Matched Affirming Support:</strong> Lower sensory and performance pressure immediately, welcome texting, display cards, or phone-based AAC without saying <em>&ldquo;use your mouth words,&rdquo;</em> and reduce cumulative masking load.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">14, 15</sup>
                </p>
              </div>
            </div>
          </div>

          {/* Pathway E: Interoceptive & Emotional-Lexical Bottlenecks (Alexithymia) */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden flex flex-col justify-between">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div>
              <div className="bg-[#f4f4f4]/70 pl-6 pr-5 py-3.5 border-b border-gray-200 space-y-1.5">
                <span className="inline-block max-w-full bg-[#0c264d] text-white text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded leading-snug">
                  Interoceptive Access
                </span>
                <h3 className="text-[#0c264d] font-bold text-base">
                  Interoceptive &amp; Emotional-Lexical Bottlenecks (Alexithymia)
                  <sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">13</sup>
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed text-left">
                  Translating internal body sensations into spoken state labels
                </p>
              </div>
              <div className="pl-6 pr-5 py-4 space-y-3">
                <div>
                  <h4 className="text-[#0c264d] font-bold text-xs mb-1">
                    What You Commonly Notice
                  </h4>
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    Converses fluently about concrete projects or deep interests, yet freezes, echoes, or answers <em>&ldquo;I don&apos;t know&rdquo;</em> when asked open internal questions like <em>&ldquo;How are you feeling?&rdquo;</em> or <em>&ldquo;Where does it hurt?&rdquo;</em> (meta-analyses estimate alexithymia in roughly 50% of autistic people).<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">13</sup>
                  </p>
                </div>
              </div>
            </div>
            <div className="pl-6 pr-5 pb-4">
              <div className="bg-[#f4f4f4]/70 rounded-lg p-3 border-t-2 border-[#0c264d]">
                <p className="text-xs text-slate-700 leading-relaxed text-left">
                  <strong className="text-[#0c264d]">Matched Affirming Support:</strong> Visual body-sensation maps, concrete 1–10 energy scales, specific physical comfort checks, and visual health/pain charts instead of abstract emotion prompts.
                </p>
              </div>
            </div>
          </div>

          {/* Pathway F: Fluency, Rate & Premonitory Interruptions */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden flex flex-col justify-between">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
            <div>
              <div className="bg-[#f4f4f4]/70 pl-6 pr-5 py-3.5 border-b border-gray-200 space-y-1.5">
                <span className="inline-block max-w-full bg-[#0A9DC4] text-white text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded leading-snug">
                  Fluency &amp; Vocal Tics
                </span>
                <h3 className="text-[#0c264d] font-bold text-base">
                  Fluency, Cluttering &amp; Premonitory Interruptions
                  <sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2, 8</sup>
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed text-left">
                  Airflow blocks, rapid collapsed rate, or tic-driven vocal stops
                </p>
              </div>
              <div className="pl-6 pr-5 py-4 space-y-3">
                <div>
                  <h4 className="text-[#0c264d] font-bold text-xs mb-1">
                    What You Commonly Notice
                  </h4>
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    Sound/syllable repetitions or tense blocks (stuttering), rapid bursts with telescoped syllables (cluttering), word-final repetitions, or sudden involuntary throat-clearing and vocal blocking preceded by physical pressure (tics).<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2, 8</sup>
                  </p>
                </div>
              </div>
            </div>
            <div className="pl-6 pr-5 pb-4">
              <div className="bg-[#f4f4f4]/70 rounded-lg p-3 border-t-2 border-[#0A9DC4]">
                <p className="text-xs text-slate-700 leading-relaxed text-left">
                  <strong className="text-[#0c264d]">Matched Affirming Support:</strong> Unhurried listener patience, SLP differentiation between disfluency, stimming, and vocal tics, self-directed pacing tools, and neurology/CBIT collaboration when tics cause strain.
                </p>
              </div>
            </div>
          </div>

          {/* Pathway G: Full-Width Foundation Tile */}
          <div className="md:col-span-2 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="bg-[#f4f4f4]/70 pl-6 pr-5 py-3.5 border-b border-gray-200 flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="text-[#0c264d] font-bold text-base">
                  Global Symbolic &amp; Multimodal Access (Minimally Speaking Profiles)
                  <sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">4, 5</sup>
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed text-left mt-0.5">
                  Intersecting motor, symbolic, sensory, and cognitive pathways
                </p>
              </div>
              <span className="inline-block max-w-full bg-[#0c264d] text-white text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded leading-snug">
                Multimodal &amp; Profound
              </span>
            </div>
            <div className="pl-6 pr-5 py-4 grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="text-[#0c264d] font-bold text-xs mb-1">
                  What You Commonly Notice
                </h4>
                <p className="text-xs text-slate-700 leading-relaxed text-left">
                  Roughly 25% to 30% of autistic children remain minimally speaking into school age, often reflecting intersecting motor-speech, joint-attention, symbolic, or cognitive profiles while communicating meaningfully through body movement, vocal tone, reaching, or eye gaze.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">4, 5</sup>
                </p>
              </div>
              <div className="bg-[#f4f4f4]/70 rounded-lg p-3 border-t-2 border-[#0A9DC4]">
                <p className="text-xs text-slate-700 leading-relaxed text-left">
                  <strong className="text-[#0c264d]">Matched Affirming Support:</strong> Presuming competence, no-prerequisite access to robust object/photo/symbol AAC, aided partner modeling, binary concrete choices, and proactive physical pain/comfort screening.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">4, 7</sup>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: ADAPTING APRAXIA & MOTOR-SPEECH CARE FOR AUTISM (Dark Cyan Outer Card) */}
      <section className="bg-[#0A9DC4]/15 border-2 border-[#0A9DC4] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Adapting Motor-Speech &amp; Apraxia Therapy<br /> for Autistic Nervous Systems
        </h2>

        <p className="text-sm text-slate-700 leading-relaxed text-left mb-6 max-w-3xl mx-auto">
          Unmodified traditional apraxia protocols often lean on sustained watch-my-mouth eye contact, uninvited tactile prompts on the jaw or lips, and high-repetition table drills—all of which can trigger sensory overload in autism. Affirming motor-speech care adapts practice around regulation and agency.
        </p>

        <ImageWithFallback
          src="/images/autism/autism-support-speech-motor-adaptations.webp"
          alt="Illustration showing neurodiversity-affirming motor-speech therapy combining speech-generating AAC, consent-based visual and rhythmic cues, and motivating movement words"
          className="block mx-auto w-full max-w-full h-auto mb-8 rounded-lg shadow-sm border border-[#0A9DC4]"
        />

        <div className="max-w-5xl mx-auto bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden divide-y divide-gray-200">
          <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-gray-200">
            <div className="flex flex-col justify-between min-w-0">
              <div>
                <div className="h-1.5 bg-[#0c264d]"></div>
                <div className="bg-[#f4f4f4]/70 px-5 py-4 border-b border-gray-200 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <div className="w-10 h-10 rounded-lg bg-[#0c264d] text-white flex items-center justify-center shrink-0 shadow-sm">
                      <MonitorSmartphone className="w-5 h-5 text-white" color="#ffffff" strokeWidth={2.25} />
                    </div>
                    <span className="inline-block max-w-full bg-[#0c264d] text-white text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded leading-snug">
                      Parallel AAC
                    </span>
                  </div>
                  <h3 className="text-[#0c264d] font-bold text-base leading-snug text-left">
                    Pair Motor-Speech Practice Immediately With Speech-Generating AAC
                    <sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">7</sup>
                  </h3>
                </div>
                <div className="p-5">
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    In a landmark randomized trial with minimally speaking autistic children, blending naturalistic communication therapy with a speech-generating device produced significantly greater gains in spontaneous communicative utterances—including spoken words—than intervention without AAC.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">7</sup> Consistent acoustic output from AAC lowers frustration while giving the motor system a steady auditory model.
                  </p>
                </div>
              </div>
              <div className="px-5 pb-5">
                <div className="bg-[#f4f4f4]/70 rounded-lg p-3 border-t-2 border-[#0c264d]">
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    <strong className="text-[#0c264d]">Core Principle:</strong> Introduce robust AAC alongside spoken motor practice—never as a last resort.
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-col justify-between min-w-0">
              <div>
                <div className="h-1.5 bg-[#0A9DC4]"></div>
                <div className="bg-[#f4f4f4]/70 px-5 py-4 border-b border-gray-200 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <div className="w-10 h-10 rounded-lg bg-[#0A9DC4] text-white flex items-center justify-center shrink-0 shadow-sm">
                      <ShieldCheck className="w-5 h-5 text-white" color="#ffffff" strokeWidth={2.25} />
                    </div>
                    <span className="inline-block max-w-full bg-[#0A9DC4] text-white text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded leading-snug">
                      Sensory Consent
                    </span>
                  </div>
                  <h3 className="text-[#0c264d] font-bold text-base leading-snug text-left">
                    Use Consent-Based Visual, Rhythmic &amp; Gestural Cues Over Forced Face Touch
                  </h3>
                </div>
                <div className="p-5">
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    Replace forced eye-gaze demands and uninvited facial touch with side-by-side mirror play, hand-shape sound cues, melodic or rhythmic pacing, visual mouth-shape cards, or tactile cues used strictly with clear bodily consent.
                  </p>
                </div>
              </div>
              <div className="px-5 pb-5">
                <div className="bg-[#f4f4f4]/70 rounded-lg p-3 border-t-2 border-[#0A9DC4]">
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    <strong className="text-[#0c264d]">Sensory Boundary:</strong> Motor learning stalls when touch or eye contact triggers autonomic defense.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-gray-200">
            <div className="flex flex-col justify-between min-w-0">
              <div>
                <div className="h-1.5 bg-[#0A9DC4]"></div>
                <div className="bg-[#f4f4f4]/70 px-5 py-4 border-b border-gray-200 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <div className="w-10 h-10 rounded-lg bg-[#0A9DC4] text-white flex items-center justify-center shrink-0 shadow-sm">
                      <MessageSquare className="w-5 h-5 text-white" color="#ffffff" strokeWidth={2.25} />
                    </div>
                    <span className="inline-block max-w-full bg-[#0A9DC4] text-white text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded leading-snug">
                      High-Agency Words
                    </span>
                  </div>
                  <h3 className="text-[#0c264d] font-bold text-base leading-snug text-left">
                    Build Motor Plans Around High-Agency, Personally Meaningful Words
                  </h3>
                </div>
                <div className="p-5">
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    Practice motor transitions inside a small set of deeply motivating real-life words—such as movement commands (<em>go, stop, spin, up</em>), boundary words (<em>no, mine, done</em>), or favorite passion names—embedded inside joyful movement rather than flashcards.
                  </p>
                </div>
              </div>
              <div className="px-5 pb-5">
                <div className="bg-[#f4f4f4]/70 rounded-lg p-3 border-t-2 border-[#0A9DC4]">
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    <strong className="text-[#0c264d]">Practice Design:</strong> Embed target sound transitions inside preferred movement and play, not compliance drills.
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-col justify-between min-w-0">
              <div>
                <div className="h-1.5 bg-[#0c264d]"></div>
                <div className="bg-[#f4f4f4]/70 px-5 py-4 border-b border-gray-200 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <div className="w-10 h-10 rounded-lg bg-[#0c264d] text-white flex items-center justify-center shrink-0 shadow-sm">
                      <Compass className="w-5 h-5 text-white" color="#ffffff" strokeWidth={2.25} />
                    </div>
                    <span className="inline-block max-w-full bg-[#0c264d] text-white text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded leading-snug">
                      SLP Evaluation
                    </span>
                  </div>
                  <h3 className="text-[#0c264d] font-bold text-base leading-snug text-left">
                    What to Request in a Comprehensive SLP Assessment
                    <sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">4, 16</sup>
                  </h3>
                </div>
                <div className="p-5">
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    When speech remains minimal or effortful, ask an SLP experienced in both autism and motor speech to observe spontaneous versus imitated sound transitions, vowel accuracy, oral-motor coordination, hearing history, and multimodal AAC access—using play-based observation when standardized repetition tests are not yet accessible.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">4, 16</sup>
                  </p>
                </div>
              </div>
              <div className="px-5 pb-5">
                <div className="bg-[#f4f4f4]/70 rounded-lg p-3 border-t-2 border-[#0c264d]">
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    <strong className="text-[#0c264d]">Evaluation Focus:</strong> Observe natural play alongside motor-speech cues rather than relying on on-demand repetition tests alone.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Jump Directly to Tab 6: Social AAC Guide */}
        <div className="mt-6 flex justify-center print:hidden">
          <button
            type="button"
            onClick={jumpToAACTab}
            className="bg-[#ffd166] hover:bg-[#0c264d] text-[#0c264d] hover:text-white font-bold py-3 px-6 rounded-lg transition-colors duration-200 flex items-center gap-2 shadow-sm text-sm"
          >
            Explore Step-by-Step Social AAC Setup Across Profiles, read more &rarr;
          </button>
        </div>
      </section>

      {/* BOTTOM BACK BUTTON (RETURNS TO SPEECH & LANGUAGE THERAPY) */}
      <div className="mt-8 mb-12 flex justify-end w-full clear-both">
        <button
          type="button"
          onClick={() => setCurrentArticle?.('autism-speech-therapy')}
          className="bg-[#ffd166] hover:bg-[#0c264d] text-[#0c264d] hover:text-white font-normal py-2.5 px-4 rounded-lg transition-colors duration-200 flex items-center gap-1.5 whitespace-nowrap shrink-0 shadow-sm text-sm"
        >
          <span className="text-lg leading-none">&larr;</span>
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
              1. Kjelgaard, M. M., &amp; Tager-Flusberg, H. (2001). An investigation of language impairment in autism: Implications for genetic subgroups. <i>Language and Cognitive Processes</i>.
            </p>
            <p>
              2. Canitano, R., &amp; Vivanti, G. (2007). Tics and Tourette syndrome in autism spectrum disorders. <i>Autism</i>.
            </p>
            <p>
              3. Shriberg, L. D., Paul, R., Black, L. M., &amp; van Santen, J. P. (2011). The hypothesis of apraxia of speech in children with autism spectrum disorder. <i>Journal of Autism and Developmental Disorders</i>.
            </p>
            <p>
              4. Kasari, C., Brady, N., Lord, C., &amp; Tager-Flusberg, H. (2013). Assessing the minimally verbal school-aged child with autism spectrum disorder. <i>Autism Research</i>.
            </p>
            <p>
              5. Tager-Flusberg, H., &amp; Kasari, C. (2013). Minimally verbal school-aged children with autism spectrum disorder: The neglected end of the spectrum. <i>Autism Research</i>.
            </p>
            <p>
              6. Kasari, C., Kaiser, A., Goods, K., et al. (2014). Communication interventions for minimally verbal children with autism: A sequential multiple assignment randomized trial. <i>Journal of the American Academy of Child &amp; Adolescent Psychiatry</i>.
            </p>
            <p>
              7. Scaler Scott, K., Tetnowski, J. A., Flaitz, J. R., &amp; Yaruss, J. S. (2014). Preliminary study of disfluency in school-aged children with autism. <i>International Journal of Language &amp; Communication Disorders</i>.
            </p>
            <p>
              8. Tierney, C., Mayes, S., Lohs, S. R., et al. (2015). How valid is the checklist for autism spectrum disorder when a child has apraxia of speech? <i>Journal of Developmental &amp; Behavioral Pediatrics</i>.
            </p>
            <p>
              9. Steffenburg, H., Steffenburg, S., Gillberg, C., &amp; Billstedt, E. (2018). Children with autism spectrum disorders and selective mutism. <i>Neuropsychiatric Disease and Treatment</i>.
            </p>
            <p>
              10. Chenausky, K., Brignell, A., Morgan, A., &amp; Tager-Flusberg, H. (2019). Motor speech impairment predicts expressive language in minimally verbal, but not low-verbal, individuals with autism spectrum disorder. <i>Autism &amp; Developmental Language Impairments</i>.
            </p>
            <p>
              11. Kinnaird, E., Stewart, C., &amp; Tchanturia, K. (2019). Investigating alexithymia in autism: A systematic review and meta-analysis. <i>European Psychiatry</i>.
            </p>
            <p>
              12. Zisk, A. H., &amp; Dalton, E. (2019). Augmentative and Alternative Communication for Speaking Autistic Adults: Overview and Recommendations. <i>Autism in Adulthood</i>.
            </p>
            <p>
              13. Raymaker, D. M., Teo, A. R., Steckler, N. A., et al. (2020). &ldquo;Having all of your internal resources exhausted beyond measure and being left with no clean-up crew&rdquo;: Defining autistic burnout. <i>Autism in Adulthood</i>.
            </p>
            <p>
              14. Maffei, M. F., Chenausky, K. V., Haenssler, A., et al. (2024). Exploring motor speech disorders in low and minimally verbal autistic individuals: An auditory-perceptual analysis. <i>American Journal of Speech-Language Pathology</i>.
            </p>
            <p>
              15. Wetherby, A. M., &amp; Prizant, B. M. (2002). <i>Communication and Symbolic Behavior Scales Developmental Profile</i>. Paul H. Brookes Publishing.
            </p>
            <p>
              16. Strand, E. A. (2020). Dynamic Temporal and Tactile Cueing: A treatment strategy for childhood apraxia of speech. <i>American Journal of Speech-Language Pathology</i>.
            </p>
            <p>
              17. Vess, K. <i>Addressing Apraxia of Speech in Pre-Verbal and Minimally Verbal Autistic Children</i>. YouTube.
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
              American Speech-Language-Hearing Association (ASHA). <i>Childhood Apraxia of Speech (CAS) Practice Portal</i>.
            </li>
            <li>
              Beukelman, D. R., &amp; Light, J. C. (2020). <i>Augmentative &amp; Alternative Communication: Supporting Children and Adults with Complex Communication Needs</i>. Brookes Publishing.
            </li>
            <li>
              Prizant, B. M. (1983). Language acquisition and communicative behavior in autism: Toward an understanding of the &apos;whole&apos; of it. <i>Journal of Speech and Hearing Disorders</i>.
            </li>
            <li>
              Vess, K. <i>Motor Imitation and Core Development in Autism Speech Therapy</i>. YouTube.
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}