import {
  Activity,
  MessageSquare,
  Radio,
  Volume2,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { ImageWithFallback } from '../../../../figma/ImageWithFallback';

interface SpeechPatternsTicsTabProps {
  setCurrentArticle?: (article: string) => void;
}

export function SpeechPatternsTicsTab({
  setCurrentArticle,
}: SpeechPatternsTicsTabProps) {
  const navigate = useNavigate();

  return (
    <div className="space-y-8 font-spartan w-full max-w-full min-w-0 animate-fadeIn">
      {/* LEFT-ALIGNED TAB INTRO */}
      <div className="mb-8 text-left">
        <p className="text-sm text-slate-700 leading-relaxed text-left">
          Autistic vocal expression includes distinctive patterns of melody, rhythm, pacing, and sensory vocalization alongside higher rates of co-occurring fluency differences and vocal tics.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1, 2, 3</sup> Separating natural autistic prosody and regulating vocal stims from involuntary tics or distressing disfluencies helps ensure care supports physical comfort and intelligibility rather than forced vocal masking.
        </p>
      </div>

      {/* SECTION 1: AUTISTIC PROSODY, VOICE QUALITY & FLUENCY PATTERNS (Dark Cyan Outer Card — Architectural Bento With Bare Icons) */}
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
          Many autistic speech traits reflect natural differences in auditory feedback, motor timing, and expressive style—requiring listener understanding rather than clinical normalization.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup>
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
                  <sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup>
                </h3>
              </div>
              <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed text-left">
                <li><strong className="text-[#0c264d]">Pitch &amp; Melody Variations:</strong> Steady/flat pitch, expressive sing-song cadence, or atypical syllable stress that does not mirror conventional emotional cues.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup></li>
                <li><strong className="text-[#0c264d]">Uptalk:</strong> Ending declarative statements with a rising inflection that can sound like a question to unfamiliar listeners.</li>
                <li><strong className="text-[#0c264d]">Volume Calibration:</strong> Shifts in loudness tied to room acoustics, proprioceptive feedback, deep focus, or sensory overload.</li>
                <li><strong className="text-[#0c264d]">Expressive Vocalizations:</strong> Joyful or regulating vocal sounds and hums that steady the nervous system.</li>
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
                  <sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup>
                </h3>
              </div>
              <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed text-left">
                <li><strong className="text-[#0c264d]">Stuttering Blocks &amp; Repetitions:</strong> Sound or syllable repetitions, prolongations, or tense airflow blocks that can increase under social or time pressure.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup></li>
                <li><strong className="text-[#0c264d]">Cluttering &amp; Rapid Bursts:</strong> Fast, uneven spurts of speech with collapsed syllables or mid-sentence revisions when thoughts move faster than oral-motor pacing.</li>
                <li><strong className="text-[#0c264d]">Word-Final Disfluencies:</strong> Repeating the ending sound or syllable of a word (e.g., <em>&ldquo;train-ain&rdquo;</em>) as a brief processing pause, documented more frequently in autistic speakers.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup></li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: VOCAL TICS VS. VOCAL STIMMING VS. ECHOLALIA (Gold Outer Card — Differential Bento Card + TOCD Bridge) */}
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
              Vocal tics are sudden, rapid, largely involuntary sounds—such as throat clearing, sniffing, grunting, coughing without illness, brief word bursts, or vocal blocking that interrupts speech flow. While tics are not a core trait of autism, clinical studies report co-occurring motor or vocal tics in roughly 22% of autistic youth (including about 11% meeting Tourette syndrome criteria), notably higher than general-population rates.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup> Because tics typically follow an uncomfortable physical urge (a premonitory sensation in the throat or chest), distinguishing them from vocal stims and echolalia ensures support matches the true mechanism.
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
      </section>

      {/* SECTION 3: AFFIRMING CARE FOR VOCAL COMFORT, FLUENCY & TICS (Dark Cyan Outer Card — Unified 3-Column Broadsheet Trio Sheet With Rounded-Square Badges) */}
      <section className="bg-[#0A9DC4]/15 border-2 border-[#0A9DC4] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Affirming Support for Voice Comfort, Fluency &amp; Tic Flares
        </h2>

        {/* Unified 3-Column Vertical Hairline Panel */}
        <div className="max-w-5xl mx-auto bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-gray-200">
          {/* Column 1 — Standard Dark Cyan Rounded-Square Badge */}
          <div className="flex flex-col justify-between min-w-0">
            <div>
              <div className="h-1.5 bg-[#0A9DC4]"></div>
              <div className="bg-[#f4f4f4]/70 px-5 py-4 border-b border-gray-200 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="w-10 h-10 rounded-lg bg-[#0A9DC4] text-white flex items-center justify-center shrink-0 shadow-sm">
                    <Activity className="w-5 h-5 text-white" color="#ffffff" strokeWidth={2.25} />
                  </div>
                  <span className="inline-block max-w-full bg-[#0A9DC4] text-white text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded leading-snug">
                    Low-Pressure Space
                  </span>
                </div>
                <h3 className="text-[#0c264d] font-bold text-base leading-snug text-left">
                  Skip Shaming, Eye-Contact Demands &amp; Forced Suppression
                </h3>
              </div>

              <div className="p-5">
                <p className="text-xs text-slate-700 leading-relaxed text-left">
                  Harmless prosody differences, vocal stims, stuttering blocks, and vocal tics do not require elimination for social appearance; calling negative attention to tics or rushing a disfluent speaker typically raises autonomic tension and intensifies blocks.
                </p>
              </div>
            </div>

            <div className="px-5 pb-5">
              <div className="bg-[#f4f4f4]/70 rounded-lg p-3 border-t-2 border-[#0A9DC4]">
                <p className="text-xs text-slate-700 leading-relaxed text-left">
                  <strong className="text-[#0c264d]">Partner Habit:</strong> Let speakers finish at their own pace without commenting on tics, blocks, or vocal melody.
                </p>
              </div>
            </div>
          </div>

          {/* Column 2 — Inverted Gold Rounded-Square Badge (Explicit Navy Icon Contrast) */}
          <div className="flex flex-col justify-between min-w-0">
            <div>
              <div className="h-1.5 bg-[#ffd166]"></div>
              <div className="bg-[#f4f4f4]/70 px-5 py-4 border-b border-gray-200 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="w-10 h-10 rounded-lg bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 flex items-center justify-center shrink-0 shadow-sm">
                    <MessageSquare className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
                  </div>
                  <span className="inline-block max-w-full bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded leading-snug">
                    Specialist Triage
                  </span>
                </div>
                <h3 className="text-[#0c264d] font-bold text-base leading-snug text-left">
                  Differentiate Mechanisms &amp; Coordinate Specialist Care
                </h3>
              </div>

              <div className="p-5">
                <p className="text-xs text-slate-700 leading-relaxed text-left">
                  Speech-language pathologists help distinguish cluttering, stuttering, vocal stims, echolalia, and vocal tics—collaborating with pediatricians, neurologists, or CBIT-trained clinicians (Comprehensive Behavioral Intervention for Tics) when painful or disruptive tics warrant targeted medical or behavioral options.
                </p>
              </div>
            </div>

            <div className="px-5 pb-5">
              <div className="bg-[#f4f4f4]/70 rounded-lg p-3 border-t-2 border-[#ffd166]">
                <p className="text-xs text-slate-700 leading-relaxed text-left">
                  <strong className="text-[#0c264d]">Clinical Focus:</strong> Match support to the underlying driver rather than treating tics, stims, and disfluency alike.
                </p>
              </div>
            </div>
          </div>

          {/* Column 3 — Standard Dark Cyan Rounded-Square Badge */}
          <div className="flex flex-col justify-between min-w-0">
            <div>
              <div className="h-1.5 bg-[#0A9DC4]"></div>
              <div className="bg-[#f4f4f4]/70 px-5 py-4 border-b border-gray-200 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="w-10 h-10 rounded-lg bg-[#0A9DC4] text-white flex items-center justify-center shrink-0 shadow-sm">
                    <Volume2 className="w-5 h-5 text-white" color="#ffffff" strokeWidth={2.25} />
                  </div>
                  <span className="inline-block max-w-full bg-[#0A9DC4] text-white text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded leading-snug">
                    Vocal &amp; AAC Relief
                  </span>
                </div>
                <h3 className="text-[#0c264d] font-bold text-base leading-snug text-left">
                  Protect Vocal Hygiene &amp; Keep Multimodal Backups Ready
                </h3>
              </div>

              <div className="p-5">
                <p className="text-xs text-slate-700 leading-relaxed text-left">
                  When throat-clearing tics, vocal blocking, or cluttering cause physical fatigue or listener breakdowns, affirming care focuses on hydration and gentle vocal-strain relief, self-chosen pacing cues, stigma-free sensory breaks, and part-time text or tablet AAC during heavy flare days.
                </p>
              </div>
            </div>

            <div className="px-5 pb-5">
              <div className="bg-[#f4f4f4]/70 rounded-lg p-3 border-t-2 border-[#0A9DC4]">
                <p className="text-xs text-slate-700 leading-relaxed text-left">
                  <strong className="text-[#0c264d]">Daily Backup:</strong> Pair throat-comfort habits with low-effort text or tablet AAC on high-fatigue days.
                </p>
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
              3. Scaler Scott, K., Tetnowski, J. A., Flaitz, J. R., &amp; Yaruss, J. S. (2014). Preliminary study of disfluency in school-aged children with autism. <i>International Journal of Language &amp; Communication Disorders</i>.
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