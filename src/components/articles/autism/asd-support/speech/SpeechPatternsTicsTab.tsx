import {
  Activity,
  BookOpen,
  Ear,
  MessageSquare,
  MonitorSmartphone,
  Radio,
  ShieldCheck,
  Users,
  Volume2,
  Wind,
} from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import { ImageWithFallback } from '../../../../figma/ImageWithFallback';
import { YouTubeVideoCard } from '../../../../YouTubeVideoCard';

interface SpeechPatternsTicsTabProps {
  setCurrentArticle?: (article: string) => void;
}

export function SpeechPatternsTicsTab({
  setCurrentArticle,
}: SpeechPatternsTicsTabProps) {
  const [, setSearchParams] = useSearchParams();

  return (
    <div className="space-y-8 font-spartan w-full max-w-full min-w-0 animate-fadeIn">
      {/* LEFT-ALIGNED TAB INTRO */}
      <div className="mb-8 text-left space-y-3">
        <p className="text-sm text-slate-700 leading-relaxed text-left">
          Autistic vocal expression encompasses distinctive patterns of <strong className="text-[#0c264d]">pitch, melody, breathing rhythm, and sensory vocalization</strong> alongside higher rates of co-occurring fluency differences and involuntary vocal tics.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1, 2, 5</sup> Because speech patterns alone cannot diagnose autism, recognizing what drives these traits helps families, teachers, and clinicians foster listener understanding and physical vocal comfort rather than forced vocal masking.
        </p>

        <ul className="list-disc ml-5 text-sm text-slate-700 space-y-2 leading-relaxed text-left">
          <li>
            <strong className="text-[#0c264d]">Hands-On Home &amp; Classroom Guide (Top Half):</strong> Plain-language insight into vocal tension, flat or booming delivery, mid-sentence pauses, sudden speed-ups, and metaphor or big-picture hurdles—adapted from and paired with the featured YouTube overview by psychiatrist <strong className="text-[#0c264d]">Dr. Asaki Matsuzaki</strong>—plus everyday support for fluency blocks, vocal stims, and vocal tic flares.
          </li>
          <li>
            <strong className="text-[#0c264d]">Brainopedia Textbook Section (Bottom Half):</strong> Covers clinical differentials separating <strong className="text-[#0c264d]">vocal tics</strong> (and premonitory urges) from <strong className="text-[#0c264d]">vocal stimming</strong> and <strong className="text-[#0c264d]">echolalia</strong>, alongside peer-reviewed research on <strong className="text-[#0c264d]">prosody, audio-vocal feedback, stuttering, cluttering, and word-final disfluencies</strong>.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1, 2, 3, 5, 6</sup>
          </li>
        </ul>
      </div>

      {/* SECTION 1: PARENT & CLASSROOM QUICK-START — VOICE TONE, PAUSES & WORD CHOICE (Gold Outer Card — Separated 2x2 Mini Cards With Double-Ring Badges) */}
      <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Parent &amp; Classroom Quick-Start:
          <br />
          What Voice Tone, Pauses &amp; <br />Word Choice Actually Mean
        </h2>

        <p className="text-sm text-slate-700 leading-relaxed text-left mb-6 max-w-3xl mx-auto">
          At home or in school, unusual vocal pitch, flat intonation, abrupt pauses, or literal phrasing are frequently misread as rudeness, disengagement, or defiance. Understanding the physical and cognitive load behind these four everyday traits turns listener frustration into calm, practical support.
        </p>

        <ImageWithFallback
          src="/images/autism/autism-support-patterns-voice-quickstart.webp"
          alt="Four-panel parent and teacher overview illustrating vocal cord tension, real-time pitch and volume self-monitoring, breathing rhythm and conversational load, and literal word choice or big-picture framing"
          className="block mx-auto w-full max-w-full h-auto mb-8 rounded-lg shadow-sm border border-[#ffd166]"
        />

        {/* Separated 2-Per-Row Mini Cards (Thinner max-w-4xl Container for Comfortable Eye Scanning) */}
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Mini Card 1 — Standard Dark Cyan + Gold Double-Ring Badge */}
          <div className="p-5 bg-white rounded-xl border border-gray-200 shadow-sm flex flex-col justify-between">
            <div>
              <div className="pb-3 mb-3 border-b border-gray-100 flex flex-col items-center text-center">
                <div className="w-10 h-10 rounded-full bg-[#0A9DC4] text-white flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166] mb-2.5">
                  <Volume2 className="w-5 h-5 text-white" color="#ffffff" strokeWidth={2.25} />
                </div>
                <h3 className="text-[#0c264d] font-bold text-sm">
                  Higher Pitch &amp; Vocal Cord Tension
                </h3>
              </div>
              <p className="text-xs text-slate-700 leading-relaxed text-left mb-3">
                Tightly tensed vocal cords—often linked to putting extra effort into controlling one&apos;s voice or differences in fine throat-muscle regulation—can produce a slightly higher pitch or strained, tight vocal quality.
              </p>
            </div>
            <div className="bg-[#f4f4f4]/70 rounded-lg p-3 border-t-2 border-[#0A9DC4]">
              <p className="text-xs text-slate-700 leading-relaxed text-left">
                <strong className="text-[#0c264d]">At Home &amp; School:</strong> Lower spotlight pressure and offer water or a quiet breath rather than telling the speaker to &ldquo;use a normal voice.&rdquo;
              </p>
            </div>
          </div>

          {/* Mini Card 2 — Inverted Gold + Dark Cyan Double-Ring Badge */}
          <div className="p-5 bg-white rounded-xl border border-gray-200 shadow-sm flex flex-col justify-between">
            <div>
              <div className="pb-3 mb-3 border-b border-gray-100 flex flex-col items-center text-center">
                <div className="w-10 h-10 rounded-full bg-[#ffd166] text-[#0c264d] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0A9DC4] mb-2.5">
                  <Ear className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
                </div>
                <h3 className="text-[#0c264d] font-bold text-sm">
                  Steady Pitch, Volume &amp; &ldquo;Blunt&rdquo; Delivery
                  <sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1, 3</sup>
                </h3>
              </div>
              <p className="text-xs text-slate-700 leading-relaxed text-left mb-3">
                Most speakers unconsciously adjust pitch and loudness in real time as they hear themselves talk. When that auditory self-monitoring loop works differently, pitch and volume vary less—making it harder to convey subtle feelings through vocal melody alone.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1, 3</sup>
              </p>
            </div>
            <div className="bg-[#f4f4f4]/70 rounded-lg p-3 border-t-2 border-[#ffd166]">
              <p className="text-xs text-slate-700 leading-relaxed text-left">
                <strong className="text-[#0c264d]">At Home &amp; School:</strong> Trust the speaker&apos;s actual words rather than reading flat or loud tone as &ldquo;attitude&rdquo; or lack of empathy.
              </p>
            </div>
          </div>

          {/* Mini Card 3 — Inverted Gold + Dark Cyan Double-Ring Badge */}
          <div className="p-5 bg-white rounded-xl border border-gray-200 shadow-sm flex flex-col justify-between">
            <div>
              <div className="pb-3 mb-3 border-b border-gray-100 flex flex-col items-center text-center">
                <div className="w-10 h-10 rounded-full bg-[#ffd166] text-[#0c264d] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0A9DC4] mb-2.5">
                  <Wind className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
                </div>
                <h3 className="text-[#0c264d] font-bold text-sm">
                  Unexpected Pauses &amp; Sudden Speed-Ups
                </h3>
              </div>
              <p className="text-xs text-slate-700 leading-relaxed text-left mb-3">
                Pausing at unusual spots or suddenly accelerating mid-conversation typically reflects two hidden demands: coordinating breathing with speaking rhythm, and the heavy mental burden of organizing coherent speech while adapting to another person in real time.
              </p>
            </div>
            <div className="bg-[#f4f4f4]/70 rounded-lg p-3 border-t-2 border-[#ffd166]">
              <p className="text-xs text-slate-700 leading-relaxed text-left">
                <strong className="text-[#0c264d]">At Home &amp; School:</strong> Slow your own speaking pace and wait quietly—avoid finishing their sentences or saying <em>&ldquo;Slow down and start over!&rdquo;</em>
              </p>
            </div>
          </div>

          {/* Mini Card 4 — Standard Dark Cyan + Gold Double-Ring Badge */}
          <div className="p-5 bg-white rounded-xl border border-gray-200 shadow-sm flex flex-col justify-between">
            <div>
              <div className="pb-3 mb-3 border-b border-gray-100 flex flex-col items-center text-center">
                <div className="w-10 h-10 rounded-full bg-[#0A9DC4] text-white flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166] mb-2.5">
                  <BookOpen className="w-5 h-5 text-white" color="#ffffff" strokeWidth={2.25} />
                </div>
                <h3 className="text-[#0c264d] font-bold text-sm">
                  Metaphors, Connecting Words &amp; the Big Picture
                  <sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">6</sup>
                </h3>
              </div>
              <p className="text-xs text-slate-700 leading-relaxed text-left mb-3">
                Alongside vocal sound, learners may find everyday metaphors tricky,<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">6</sup> struggle to pick context-fitting words or conjunctions (<em>although, meanwhile, unless</em>) on the spot, or dive straight into details without framing the overall picture first.
              </p>
            </div>
            <div className="bg-[#f4f4f4]/70 rounded-lg p-3 border-t-2 border-[#0A9DC4]">
              <p className="text-xs text-slate-700 leading-relaxed text-left">
                <strong className="text-[#0c264d]">At Home &amp; School:</strong> Keep adult language concrete and offer gentle story anchors (<em>&ldquo;What&apos;s the main headline, then the details?&rdquo;</em>).
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: AFFIRMING EVERYDAY SUPPORT FOR VOICE COMFORT, FLUENCY & TICS (Dark Cyan Outer Card — Separated 2x2 Mini Cards + Featured Video at Bottom) */}
      <section className="bg-[#0A9DC4]/15 border-2 border-[#0A9DC4] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Affirming Support for Voice Comfort,<br /> Fluency &amp; Tic Flares
        </h2>

        <p className="text-sm text-slate-700 leading-relaxed text-left mb-8 max-w-3xl mx-auto">
          Whether a child, teen, or adult is navigating regulating vocal stims, stuttering blocks, rapid cluttering bursts, or involuntary throat-clearing tics, supportive care prioritizes physical comfort and low-pressure communication access.
        </p>
        <ImageWithFallback
          src="/images/autism/autism-support-patterns-voice-accommodations.webp"
          alt="Layered paper-cut diorama four-panel guide in navy, gold, cyan, slate, and off-white illustrating affirming support for vocal differences, disfluency, and vocal tics: Low-Pressure Space with calm speech bubbles and a pause medallion; Room Accommodations with headphones, a visual volume cue card, a quiet-corner cushion, and a water pass lanyard; Specialist Triage with three distinct vocal waveform tracks branching to a clinical clipboard and stethoscope; and Vocal & AAC Relief with a water bottle and glass flowing into an AAC tablet and communication cards."
          className="block mx-auto w-full max-w-full h-auto mb-8 rounded-lg shadow-sm border border-[#ffd166]"
        />
        {/* Separated 2-Per-Row Mini Cards (Thinner max-w-4xl Container — Replaces Stuck-Together 3-Column Panel) */}
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Card 1 — Standard Dark Cyan Rounded-Square Badge */}
          <div className="p-5 bg-white rounded-xl border border-gray-200 shadow-sm flex flex-col justify-between">
            <div>
              <div className="pb-3 mb-3 border-b border-gray-100 flex items-center justify-between gap-2">
                <div className="w-10 h-10 rounded-lg bg-[#0A9DC4] text-white flex items-center justify-center shrink-0 shadow-sm">
                  <ShieldCheck className="w-5 h-5 text-white" color="#ffffff" strokeWidth={2.25} />
                </div>
                <span className="inline-block max-w-full bg-[#0A9DC4] text-white text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded leading-snug">
                  Low-Pressure Space
                </span>
              </div>
              <h3 className="text-[#0c264d] font-bold text-sm mb-2 text-left">
                Skip Shaming, Eye-Contact Demands &amp; Forced Suppression
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed text-left mb-3">
                Harmless prosody differences, vocal stims, stuttering blocks, and vocal tics do not require elimination for social appearance; calling negative attention to tics or rushing a disfluent speaker typically raises autonomic tension and intensifies blocks.
              </p>
            </div>
            <div className="bg-[#f4f4f4]/70 rounded-lg p-3 border-t-2 border-[#0A9DC4]">
              <p className="text-xs text-slate-700 leading-relaxed text-left">
                <strong className="text-[#0c264d]">Partner Habit:</strong> Practice calm &ldquo;planned ignoring&rdquo; for harmless tics and let speakers finish at their own pace.
              </p>
            </div>
          </div>

          {/* Card 2 — Inverted Gold Rounded-Square Badge */}
          <div className="p-5 bg-white rounded-xl border border-gray-200 shadow-sm flex flex-col justify-between">
            <div>
              <div className="pb-3 mb-3 border-b border-gray-100 flex items-center justify-between gap-2">
                <div className="w-10 h-10 rounded-lg bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 flex items-center justify-center shrink-0 shadow-sm">
                  <Users className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
                </div>
                <span className="inline-block max-w-full bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded leading-snug">
                  Room Accommodations
                </span>
              </div>
              <h3 className="text-[#0c264d] font-bold text-sm mb-2 text-left">
                Adjust Classroom Spotlights &amp; Shared Acoustic Spaces
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed text-left mb-3">
                Swap cold-called read-aloud turns for advance warning or small-group options, use discreet visual volume cues instead of public corrections, and balance focus humming with quiet corners or headphones so shared sensory spaces stay comfortable.
              </p>
            </div>
            <div className="bg-[#f4f4f4]/70 rounded-lg p-3 border-t-2 border-[#ffd166]">
              <p className="text-xs text-slate-700 leading-relaxed text-left">
                <strong className="text-[#0c264d]">Classroom Tip:</strong> Give stigma-free hall or water passes when a student feels a heavy tic cluster building.
              </p>
            </div>
          </div>

          {/* Card 3 — Inverted Gold Rounded-Square Badge */}
          <div className="p-5 bg-white rounded-xl border border-gray-200 shadow-sm flex flex-col justify-between">
            <div>
              <div className="pb-3 mb-3 border-b border-gray-100 flex items-center justify-between gap-2">
                <div className="w-10 h-10 rounded-lg bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 flex items-center justify-center shrink-0 shadow-sm">
                  <MessageSquare className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
                </div>
                <span className="inline-block max-w-full bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded leading-snug">
                  Specialist Triage
                </span>
              </div>
              <h3 className="text-[#0c264d] font-bold text-sm mb-2 text-left">
                Differentiate Mechanisms &amp; Coordinate Specialist Care
                <sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">4</sup>
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed text-left mb-3">
                Speech-language pathologists help distinguish cluttering, stuttering, vocal stims, echolalia, and vocal tics—collaborating with pediatricians, neurologists, or CBIT-trained clinicians (<em>Comprehensive Behavioral Intervention for Tics</em>) when painful or disruptive tics warrant targeted medical or behavioral options.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">4</sup>
              </p>
            </div>
            <div className="bg-[#f4f4f4]/70 rounded-lg p-3 border-t-2 border-[#ffd166]">
              <p className="text-xs text-slate-700 leading-relaxed text-left">
                <strong className="text-[#0c264d]">Clinical Focus:</strong> Match care to the true underlying driver rather than treating tics, stims, and disfluency alike.
              </p>
            </div>
          </div>

          {/* Card 4 — Standard Dark Cyan Rounded-Square Badge */}
          <div className="p-5 bg-white rounded-xl border border-gray-200 shadow-sm flex flex-col justify-between">
            <div>
              <div className="pb-3 mb-3 border-b border-gray-100 flex items-center justify-between gap-2">
                <div className="w-10 h-10 rounded-lg bg-[#0A9DC4] text-white flex items-center justify-center shrink-0 shadow-sm">
                  <MonitorSmartphone className="w-5 h-5 text-white" color="#ffffff" strokeWidth={2.25} />
                </div>
                <span className="inline-block max-w-full bg-[#0A9DC4] text-white text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded leading-snug">
                  Vocal &amp; AAC Relief
                </span>
              </div>
              <h3 className="text-[#0c264d] font-bold text-sm mb-2 text-left">
                Protect Vocal Hygiene &amp; Keep Multimodal Backups Ready
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed text-left mb-3">
                When throat-clearing tics, vocal tension, vocal blocking, or cluttering cause physical fatigue or listener breakdowns, affirming care focuses on hydration, gentle vocal-strain relief, self-chosen pacing cues, and part-time text or tablet AAC during heavy flare days.
              </p>
            </div>
            <div className="bg-[#f4f4f4]/70 rounded-lg p-3 border-t-2 border-[#0A9DC4]">
              <p className="text-xs text-slate-700 leading-relaxed text-left">
                <strong className="text-[#0c264d]">Daily Backup:</strong> Pair throat-comfort habits with low-effort typing, cards, or tablet AAC on high-fatigue days.
              </p>
            </div>
          </div>
        </div>

        {/* Supplementary Video Walkthrough Placed at Bottom of Section (max-w-lg "Large" Player Width) */}
        <div className="max-w-lg mx-auto w-full mt-8">
          <YouTubeVideoCard
            videoId="elMwCkynLUU"
            heading="Featured Video: Four Speech Characteristics in Autism Spectrum Disorder (Dr. Asaki Matsuzaki)"
            iframeTitle="Four Speech Characteristics Often Seen in Autism Spectrum Disorder"
            sourceLabel="Supplementary Clinical Overview"
            caption="Psychiatrist Dr. Asaki Matsuzaki outlines vocal tension, real-time pitch and volume self-monitoring, breath-pacing and conversational load, and metaphor or big-picture framing—emphasizing that speech traits alone cannot diagnose autism and should foster everyday listener understanding."
            variant="light"
          />
        </div>
      </section>

      {/* SECTION DIVIDER BANNER BETWEEN PRACTICAL GUIDANCE & BRAINOPEDIA TEXTBOOK SECTION */}
      <div className="w-full flow-root">
        <ImageWithFallback
          src="/images/autism/autism-support-patterns-tics-brainopedia-textbook-section.webp"
          alt="Brainopedia Textbook Section divider banner introducing the clinical differential and research taxonomy on autistic prosody, fluency, and vocal tics"
          className="block mx-auto w-full max-w-full h-auto rounded-xl shadow-sm border-2 border-[#0A9DC4]"
        />
      </div>

      {/* SECTION 3: VOCAL TICS VS. VOCAL STIMMING VS. ECHOLALIA (Gold Outer Card — Differential Bento Card + TOCD Bridge) */}
      <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Vocal Tics vs. Vocal Stims &amp; Echolalia
        </h2>

        <div className="max-w-5xl mx-auto bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
          <div className="bg-[#f4f4f4] px-5 py-3 border-b border-gray-200 flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs uppercase tracking-wider font-bold text-[#0c264d]">
              Differential Comparison
            </span>
            <span className="inline-block max-w-full bg-[#0A9DC4] text-white text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded leading-snug">
              Co-Occurring Tics
            </span>
          </div>

          <div className="p-5 space-y-5">
            <p className="text-sm text-slate-700 leading-relaxed text-left">
              Vocal tics are sudden, rapid, largely involuntary sounds—such as throat clearing, sniffing, grunting, coughing without illness, brief word bursts, or vocal blocking that interrupts speech flow. While tics are not a core trait of autism, clinical studies report co-occurring motor or vocal tics in roughly 22% of autistic youth (including about 11% meeting Tourette syndrome criteria), notably higher than general-population rates.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup> Because tics typically follow an uncomfortable physical urge (a premonitory sensation in the throat or chest), distinguishing them from vocal stims and echolalia helps match support to the active mechanism.
            </p>

            {/* 3-Way Neutral Comparison Strip (Top Borders Strictly Alternating Dark Cyan & Gold) */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <div className="bg-[#f4f4f4]/70 rounded-lg p-4 border-t-2 border-[#0A9DC4]">
                <h3 className="text-[#0c264d] font-bold text-sm mb-1">
                  Vocal Tics
                  <sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup>
                </h3>
                <p className="text-xs text-slate-700 leading-relaxed text-left">
                  Sudden and largely involuntary; typically preceded by physical pressure or an urge that eases briefly upon release. Forcing suppression generally builds internal tension.
                </p>
              </div>

              <div className="bg-[#f4f4f4]/70 rounded-lg p-4 border-t-2 border-[#ffd166]">
                <h3 className="text-[#0c264d] font-bold text-sm mb-1">
                  Vocal Stimming
                </h3>
                <p className="text-xs text-slate-700 leading-relaxed text-left">
                  Rhythmic, voluntary or semi-voluntary sounds—such as humming, singing loops, or soothing vocal vibrations—used to regulate sensory load, support focus, or express joy.
                </p>
              </div>

              <div className="bg-[#f4f4f4]/70 rounded-lg p-4 border-t-2 border-[#0A9DC4]">
                <h3 className="text-[#0c264d] font-bold text-sm mb-1">
                  Echolalia &amp; Scripting
                </h3>
                <p className="text-xs text-slate-700 leading-relaxed text-left">
                  Immediate or delayed repetition of stored phrases that buys processing time, shares emotional meaning, or helps navigate routines and social connection.
                </p>
              </div>
            </div>

            {/* Cross-Link Bridge Directly to Repetitive Behaviors Tab (?tab=repetitive via State + SearchParams) */}
            <div className="bg-[#f4f4f4]/70 rounded-lg p-4 border-t-2 border-[#0A9DC4] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 print:hidden">
              <p className="text-xs text-slate-700 leading-relaxed text-left">
                <strong className="text-[#0c264d]">Looking beyond voice and speech?</strong> Physical premonitory urges and &ldquo;not just right&rdquo; sensory tension also show up in body-wide repetitive patterns—helping separate <strong className="text-[#0c264d]">autistic stimming</strong> from <strong className="text-[#0c264d]">classic OCD</strong> and <strong className="text-[#0c264d]">Tourettic OCD (TOCD)</strong>.
              </p>
              <button
                type="button"
                onClick={() => {
                  setCurrentArticle?.('autism-symptoms');
                  setSearchParams({ tab: 'repetitive' });
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="bg-[#ffd166] hover:bg-[#0c264d] text-[#0c264d] hover:text-white font-bold py-2.5 px-4 rounded-lg transition-colors duration-200 flex items-center gap-1.5 whitespace-nowrap shrink-0 shadow-sm text-xs"
              >
                Stimming, OCD &amp; Tourettic OCD →
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: CLINICAL RESEARCH TAXONOMY — AUTISTIC PROSODY, AUDIO-VOCAL FEEDBACK & FLUENCY (Dark Cyan Outer Card — Architectural Bento With Bare Icons) */}
      <section className="bg-[#0A9DC4]/15 border-2 border-[#0A9DC4] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Autistic Prosody, Pacing &amp; Fluency Characteristics
        </h2>

        <ImageWithFallback
          src="/images/autism/autism-support-TTtab-speech-diff-charcteristics.webp"
          alt="Illustration showing diverse autistic speech differences and communication traits"
          className="block mx-auto w-full max-w-3xl h-auto mb-6 rounded-lg shadow-sm border border-[#0A9DC4]"
        />

        <p className="text-sm text-slate-700 leading-relaxed text-left mb-8 max-w-3xl mx-auto">
          Many autistic speech traits reflect documented differences in audio-vocal feedback regulation, respiratory-articulatory timing, and online discourse formulation—calling for listener understanding rather than clinical normalization.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1, 3</sup>
        </p>

        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Bento Tile 1 */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex flex-col">
            <div className="bg-[#f4f4f4] px-5 py-3 border-b border-gray-200 flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs uppercase tracking-wider font-bold text-[#0c264d]">
                Melody &amp; Cadence
              </span>
              <span className="inline-block max-w-full bg-[#0A9DC4] text-white text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded leading-snug">
                Natural Prosody
              </span>
            </div>
            <div className="p-5 flex-1">
              <div className="flex items-start gap-3 mb-3">
                <Volume2 className="w-6 h-6 text-[#0A9DC4] shrink-0 mt-0.5" color="#0A9DC4" strokeWidth={2.25} />
                <h3 className="text-[#0c264d] font-bold text-base">
                  Prosody, Inflection &amp; Vocal Tone
                  <sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1, 3</sup>
                </h3>
              </div>
              <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed text-left">
                <li><strong className="text-[#0c264d]">Pitch, Tension &amp; Melody Variations:</strong> Narrower pitch range, laryngeal tension with slightly elevated fundamental frequency, expressive sing-song cadence, or atypical lexical stress that does not mirror conventional affective prosody.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1, 3</sup></li>
                <li><strong className="text-[#0c264d]">Uptalk:</strong> Ending declarative statements with a rising terminal contour that can sound like a question to unfamiliar listeners.</li>
                <li><strong className="text-[#0c264d]">Audio-Vocal Volume Calibration:</strong> Differences in real-time auditory feedback monitoring alongside room acoustics, proprioceptive input, or sensory load.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup></li>
                <li><strong className="text-[#0c264d]">Expressive Vocalizations:</strong> Joyful or regulating vocal sounds and hums that steady autonomic arousal.</li>
              </ul>
            </div>
          </div>

          {/* Bento Tile 2 */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex flex-col">
            <div className="bg-[#f4f4f4] px-5 py-3 border-b border-gray-200 flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs uppercase tracking-wider font-bold text-[#0c264d]">
                Timing &amp; Flow
              </span>
              <span className="inline-block max-w-full bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded leading-snug">
                Rate &amp; Fluency
              </span>
            </div>
            <div className="p-5 flex-1">
              <div className="flex items-start gap-3 mb-3">
                <Radio className="w-6 h-6 text-[#0c264d] shrink-0 mt-0.5" color="#0c264d" strokeWidth={2.25} />
                <h3 className="text-[#0c264d] font-bold text-base">
                  Stuttering, Cluttering &amp; Word-Final Disfluency
                  <sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">5</sup>
                </h3>
              </div>
              <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed text-left">
                <li><strong className="text-[#0c264d]">Stuttering Blocks &amp; Repetitions:</strong> Sound or syllable repetitions, prolongations, or tense airflow blocks that often increase under social or time pressure.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">5</sup></li>
                <li><strong className="text-[#0c264d]">Cluttering &amp; Respiratory Pacing Shifts:</strong> Fast, uneven spurts of speech with collapsed syllables, mid-clause pauses tied to breath-speech coordination, or revisions when thoughts outpace oral-motor timing.</li>
                <li><strong className="text-[#0c264d]">Word-Final Disfluencies:</strong> Repeating the ending sound or syllable of a word (e.g., <em>&ldquo;train-ain&rdquo;</em>) as a brief formulation pause, documented more frequently in autistic speakers.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">5</sup></li>
              </ul>
            </div>
          </div>

          {/* Full-Width Foundation Bento Tile */}
          <div className="md:col-span-2 bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
            <div className="bg-[#f4f4f4] px-5 py-3 border-b border-gray-200 flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs uppercase tracking-wider font-bold text-[#0c264d]">
                Pragmatic &amp; Figurative Formulation Load
              </span>
              <span className="inline-block max-w-full bg-[#0A9DC4] text-white text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded leading-snug">
                Discourse &amp; Context
              </span>
            </div>
            <div className="p-5">
              <div className="flex items-start gap-3">
                <Activity className="w-6 h-6 text-[#0A9DC4] shrink-0 mt-0.5" color="#0A9DC4" strokeWidth={2.25} />
                <div className="min-w-0 space-y-1.5">
                  <h3 className="text-[#0c264d] font-bold text-base">
                    How Real-Time Conversational &amp; Figurative Load Shapes Speech Rhythm
                    <sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">6</sup>
                  </h3>
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    Spoken rhythm and word retrieval interact closely with cognitive load during live dialogue. Meta-analytic research shows that processing non-literal metaphors and idioms places heavier semantic-integration demands on many autistic communicators,<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">6</sup> while selecting context-dependent conjunctions and organizing detail-rich thoughts into macro-level (&ldquo;big-picture&rdquo;) summaries simultaneously taxes working memory—explaining why speech pacing often smooths out during low-demand monologues on familiar topics.
                  </p>
                </div>
              </div>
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

      {/* ===== REFERENCES SECTION (FLUSH, SELF-CONTAINED, CHRONOLOGICAL CLEAN CITATION FORMAT) ===== */}
      <div className="clear-both mt-16 font-spartan">
        <h3 className="font-bold mb-5 text-xl text-[#0c264d]">References</h3>

        {/* CITED STUDIES: GREEN */}
        <div className="mb-6">
          <h4 className="text-sm uppercase tracking-wider text-[#10b981] font-bold mb-3 border-b border-[#10b981] border-opacity-20 pb-1">
            Cited Studies &amp; Statistics
          </h4>
          <div
            className="text-xs space-y-3 text-slate-600 leading-relaxed text-left"
            style={{ textIndent: 0 }}
          >
            <p>
              1. McCann, J., &amp; Pepp&eacute;, S. (2003). Prosody in autism spectrum disorders: A critical review. <i>International Journal of Language &amp; Communication Disorders</i>.
            </p>
            <p>
              2. Canitano, R., &amp; Vivanti, G. (2007). Tics and Tourette syndrome in autism spectrum disorders. <i>Autism</i>.
            </p>
            <p>
              3. Russo, N., Larson, C., &amp; Kraus, N. (2008). Audio-vocal system regulation in children with autism spectrum disorders. <i>Experimental Brain Research</i>.
            </p>
            <p>
              4. Piacentini, J., Woods, D. W., Scahill, L., et al. (2010). Behavior therapy for children with Tourette disorder: A randomized controlled trial. <i>JAMA</i>.
            </p>
            <p>
              5. Scaler Scott, K., Tetnowski, J. A., Flaitz, J. R., &amp; Yaruss, J. S. (2014). Preliminary study of disfluency in school-aged children with autism. <i>International Journal of Language &amp; Communication Disorders</i>.
            </p>
            <p>
              6. Kalandadze, T., Norbury, C., N&aelig;rland, T., &amp; N&aelig;ss, K. B. (2018). Figurative language comprehension in individuals with autism spectrum disorder: A meta-analytic review. <i>Autism</i>.
            </p>
          </div>
        </div>

        {/* BACKGROUND SOURCES: CYAN */}
        <div>
          <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
            Background Sources
          </h4>
          <ul
            className="list-none text-xs space-y-3 text-slate-600 leading-relaxed text-left p-0 m-0"
            style={{ textIndent: 0 }}
          >
            <li>
              American Speech-Language-Hearing Association (ASHA). <i>Fluency Disorders &amp; Voice Disorders Practice Portals</i>.
            </li>
            <li>
              Matsuzaki, A. <i>Four Characteristics of Speech in Autism Spectrum Disorder (ASD)</i>. YouTube.
            </li>
            <li>
              Prizant, B. M., &amp; Duchan, J. F. (1981). The functions of immediate echolalia in autistic children. <i>Journal of Speech and Hearing Disorders</i>.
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