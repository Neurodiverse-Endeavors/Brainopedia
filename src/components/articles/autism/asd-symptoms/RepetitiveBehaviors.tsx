import { ImageWithFallback } from '../../../figma/ImageWithFallback';
import {
  Activity,
  MessageCircle,
  Layers,
  ShieldCheck,
  Target,
  Compass,
} from 'lucide-react';

interface RepetitiveBehaviorsProps {
  setCurrentArticle?: (article: string) => void;
}

export function RepetitiveBehaviors({ setCurrentArticle }: RepetitiveBehaviorsProps) {
  return (
    <article className="space-y-8 text-[#0c264d] font-spartan max-w-full w-full min-w-0 animate-in fade-in duration-300">
      {/* SECTION 1: INTRO (CYAN CARD + CENTERED LOOPING MP4/WEBP VIDEO) */}
      <div className="bg-[#2abcd4]/20 border-2 border-[#2abcd4] rounded-xl p-6 shadow-sm">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Restricted &amp; Repetitive Behaviors
        </h2>

        <div className="w-full mb-6">
          <div className="mx-auto w-96 max-w-full">
            <video
              poster="/images/autism/autism-symptoms-Reptab-pattern.webp"
              className="w-full h-auto rounded-lg shadow-sm border border-[#2abcd4]"
              autoPlay
              loop
              muted
              playsInline
              aria-label="Kaleidoscope pattern animation showing rhythmic repetition in motion"
            >
              <source
                src="/images/autism/autism-symptoms-Reptab-pattern.mp4"
                type="video/mp4"
              />
              <ImageWithFallback
                src="/images/autism/autism-symptoms-Reptab-pattern.webp"
                alt="Kaleidoscope pattern showing rhythmic repetition in motion"
                className="block mx-auto w-96 max-w-full h-auto rounded-lg shadow-sm border border-[#2abcd4]"
              />
            </video>
          </div>
        </div>

        <p className="text-sm text-slate-700 leading-relaxed text-center max-w-3xl mx-auto">
          While these traits are clinically grouped as &ldquo;restricted&rdquo; or &ldquo;repetitive,&rdquo; they frequently serve as essential tools for nervous-system regulation, deep focus, sensory comfort, and joyful expression. Below are the four primary ways these patterns naturally appear across the spectrum.
        </p>
      </div>

      {/* SECTION 2: STIMMING & REPETITIVE MOVEMENTS (YELLOW CARD + HORIZONTAL LEFT-ICON FEATURE CARDS, 2-COLOR NAVY/TEAL GROUPING) */}
      <div className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Stereotyped or Repetitive Movements, Speech, or Object Use
        </h2>

        <ImageWithFallback
          src="/images/autism/autism-symptoms-Reptab-movements.webp"
          alt="Illustration representing rhythmic self-regulatory movements and stimming"
          className="block mx-auto w-96 max-w-full h-auto mb-3 rounded-lg shadow-sm border border-[#ffd166]"
        />
        <p className="text-center text-xs italic text-slate-600 max-w-md mx-auto mb-6">
          Stimming can include physical movements or vocalizations that actively help regulate the nervous system.
        </p>

        <p className="text-sm text-slate-700 leading-relaxed mb-8 text-center max-w-3xl mx-auto">
          Often called &ldquo;stimming&rdquo; (self-stimulatory behavior), these patterns serve vital functions including emotional regulation, sensory grounding, focus, and expressing excitement or distress.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup>
        </p>

        <div className="space-y-4 max-w-4xl mx-auto mb-6">
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="w-12 h-12 rounded-lg bg-[#0c264d] text-[#ffd166] flex items-center justify-center shrink-0 shadow-sm">
              <Activity className="w-6 h-6" />
            </div>
            <div className="pr-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-1">Motor Stereotypies</h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                Rhythmic physical movements such as hand-flapping, rocking, spinning, bouncing, pacing, or finger-flicking that release excess sensory energy or soothe overwhelm.
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0f766e]"></div>
            <div className="w-12 h-12 rounded-lg bg-[#0f766e] text-white flex items-center justify-center shrink-0 shadow-sm">
              <MessageCircle className="w-6 h-6" />
            </div>
            <div className="pr-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-1">Vocal Stereotypies</h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                Echolalia (repeating words or phrases), gestalt language scripting, humming, or rhythmic vocalizations that support communication processing and self-calming.
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="w-12 h-12 rounded-lg bg-[#0c264d] text-[#ffd166] flex items-center justify-center shrink-0 shadow-sm">
              <Layers className="w-6 h-6" />
            </div>
            <div className="pr-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-1">Object Interaction</h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                Lining up objects in visual order, spinning wheels, sorting by color or texture, or engaging with fidgets for predictable tactile and visual feedback.
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white border-l-4 border-[#0c264d] p-4 rounded-lg shadow-sm max-w-4xl mx-auto flex items-start gap-3">
          <ShieldCheck className="w-5 h-5 text-[#0f766e] shrink-0 mt-0.5" />
          <p className="text-xs text-slate-700 leading-relaxed">
            <strong className="text-[#0c264d]">Affirming Note:</strong> Stimming serves protective regulatory functions and should be supported—never suppressed—unless a specific behavior poses physical harm, in which case safe sensory alternatives can be offered.
          </p>
        </div>
      </div>

      {/* SECTION 3: INSISTENCE ON SAMENESS (NAVY CARD + 3D ACCENT BORDER MINI-CARDS, ZERO ICONS/BULLETS) */}
      <div className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Preference for Sameness &amp; Predictable Routines
        </h2>

        <ImageWithFallback
          src="/images/autism/autism-symptoms-Reptab-sameness.webp"
          alt="Illustration representing comfort in sameness and structured routines"
          className="block mx-auto w-96 max-w-full h-auto mb-3 rounded-lg shadow-sm border border-[#0c264d]"
        />
        <p className="text-center text-xs italic text-slate-600 max-w-md mx-auto mb-6">
          Predictability provides a strong sense of safety and reduces cognitive load in an unpredictable world.
        </p>

        <p className="text-sm text-slate-700 leading-relaxed mb-8 text-center max-w-3xl mx-auto">
          Many autistic individuals find clarity, energy conservation, and emotional security in steady schedules and familiar patterns.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-4xl mx-auto">
          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
            <div className="pl-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-1 border-b border-gray-100 pb-1">
                Structured Routines
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                Following a consistent sequence of daily activities, routes, or rituals lowers background anxiety; abrupt disruptions can feel destabilizing.
              </p>
            </div>
          </div>

          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0f766e]"></div>
            <div className="pl-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-1 border-b border-gray-100 pb-1">
                Navigating Transitions
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                Shifting rapidly between tasks, environments, or expectations takes extra processing effort—making advance notice and transition buffers especially helpful.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* SECTION 4: DEEP FOCUSED INTERESTS (DEEP TEAL CARD + VARIED MULTI-COLOR DOUBLE RINGS) */}
      <div className="bg-[#0f766e]/15 border-2 border-[#0f766e] rounded-xl p-6 shadow-sm">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Deep, Focused Interests
        </h2>

        <ImageWithFallback
          src="/images/autism/autism-symptoms-Reptab-interests.webp"
          alt="Illustration representing deep specialized interests and monotropic focus"
          className="block mx-auto w-96 max-w-full h-auto mb-3 rounded-lg shadow-sm border border-[#0f766e]"
        />
        <p className="text-center text-xs italic text-slate-600 max-w-md mx-auto mb-6">
          Deep, specialized interests often lead to profound expertise, restorative flow states, and immense personal joy.
        </p>

        <p className="text-sm text-slate-700 leading-relaxed mb-8 text-center max-w-3xl mx-auto">
          Passionate special interests are a defining hallmark for many autistic people—offering deep fulfillment, creative fuel, community connection, and often lifelong mastery.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-4xl mx-auto">
          <div className="bg-white p-5 rounded-xl shadow-sm border border-[#0f766e]/30 flex flex-col items-center text-center">
            <div className="w-12 h-12 rounded-full bg-[#0c264d] text-[#ffd166] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166] mb-3">
              <Target className="w-6 h-6" />
            </div>
            <h3 className="text-[#0c264d] font-bold text-sm mb-1">Intensity &amp; Depth</h3>
            <p className="text-xs text-slate-700 leading-relaxed">
              Immersive, monotropic focus that builds extraordinary technical, artistic, or encyclopedic knowledge in chosen subjects.
            </p>
          </div>

          <div className="bg-white p-5 rounded-xl shadow-sm border border-[#0f766e]/30 flex flex-col items-center text-center">
            <div className="w-12 h-12 rounded-full bg-[#2c5282] text-white flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166] mb-3">
              <Compass className="w-6 h-6" />
            </div>
            <h3 className="text-[#0c264d] font-bold text-sm mb-1">Persistence &amp; Identity</h3>
            <p className="text-xs text-slate-700 leading-relaxed">
              Dedicated passions that can span months, years, or an entire lifetime—providing grounding stability and meaningful career or hobby pathways.
            </p>
          </div>
        </div>
      </div>

      {/* SECTION 5: SENSORY REACTIVITY (CANVA SLATE CARD + MULTI-COLORED CSS DIAMONDS) */}
      <div className="bg-[#576d8e]/15 border-2 border-[#576d8e] rounded-xl p-6 shadow-sm">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Hyper- or Hyporeactivity to Sensory Input
        </h2>

        <ImageWithFallback
          src="/images/autism/autism-symptoms-Reptab-sensory.webp"
          alt="Illustration representing heightened and reduced sensory processing"
          className="block mx-auto w-96 max-w-full h-auto mb-3 rounded-lg shadow-sm border border-[#576d8e]"
        />
        <p className="text-center text-xs italic text-slate-600 max-w-md mx-auto mb-6">
          Sensory processing differences mean the environment is often experienced with unique and powerful intensity.
        </p>

        <p className="text-sm text-slate-700 leading-relaxed mb-8 text-center max-w-3xl mx-auto">
          Autistic adults and children commonly experience distinct sensory profiles across sound, light, touch, smell, taste, movement, and internal body cues—often combining hypersensitivity in one sense with hyposensitivity in another.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup>
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          <div className="bg-white p-6 rounded-xl shadow-sm border-t-4 border-[#b45309]">
            <h3 className="text-[#0c264d] font-bold text-base mb-4 border-b border-gray-100 pb-2">
              Hypersensitivity (Sensory Sensitivity)
            </h3>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <div className="w-2.5 h-2.5 rotate-45 bg-[#b45309] mt-1.5 shrink-0"></div>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Experiencing fluorescent lighting, overlapping background noise, strong scents, or clothing seams as painful or exhausting.
                </p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2.5 h-2.5 rotate-45 bg-[#0c264d] mt-1.5 shrink-0"></div>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Cumulative sensory overload that can trigger protective meltdowns, shutdowns, or the need for quiet recovery spaces.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border-t-4 border-[#0A9DC4]">
            <h3 className="text-[#0c264d] font-bold text-base mb-4 border-b border-gray-100 pb-2">
              Hyposensitivity (Sensory Seeking)
            </h3>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <div className="w-2.5 h-2.5 rotate-45 bg-[#0A9DC4] mt-1.5 shrink-0"></div>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Actively seeking rich sensory input such as deep pressure, weighted blankets, vigorous movement, bold flavors, or rhythmic music.
                </p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2.5 h-2.5 rotate-45 bg-[#ffd166] mt-1.5 shrink-0"></div>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Higher pain or temperature thresholds, or reduced registration of internal interoceptive cues like hunger or thirst.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* BOTTOM BACK BUTTON */}
      <div className="mt-8 mb-12 flex justify-end w-full clear-both">
        <button
          onClick={() => setCurrentArticle?.('autism')}
          className="bg-[#ffd166] hover:bg-[#0c264d] text-[#0c264d] hover:text-white font-normal py-3 px-6 rounded-lg transition-colors duration-200 flex items-center gap-2 whitespace-nowrap shrink-0 shadow-sm"
        >
          <span className="text-xl">←</span>
          Back to All About Autism
        </button>
      </div>

      {/* ===== REFERENCES SECTION ===== */}
      <div className="clear-both mt-16 font-spartan">
        <h3 className="font-bold mb-5 text-xl text-[#0c264d]">References</h3>

        {/* CITED STUDIES: GREEN */}
        <div className="mb-6">
          <h4 className="text-sm uppercase tracking-wider text-[#10b981] font-bold mb-3 border-b border-[#10b981] border-opacity-20 pb-1">
            Cited Studies &amp; Statistics
          </h4>
          <div className="text-xs space-y-3 text-slate-600 leading-relaxed" style={{ textIndent: 0 }}>
            <p>1. Petty, S., et al. (2022). Revising our understanding of emotional distress for autistic adults; call for research. <i>Current Psychology</i>.</p>
            <p>2. MacLennan, K., O&rsquo;Brien, S., &amp; Tavassoli, T. (2021). In our own words: The complex sensory experiences of autistic adults. <i>Journal of Autism and Developmental Disorders</i>.</p>
          </div>
        </div>

        {/* BACKGROUND SOURCES: CYAN */}
        <div>
          <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
            Background Sources
          </h4>
          <ul className="list-none text-xs space-y-3 text-slate-600 leading-relaxed p-0 m-0" style={{ textIndent: 0 }}>
            <li>American Psychiatric Association. (2022). <i>Diagnostic and Statistical Manual of Mental Disorders</i> (5th ed., text rev.). American Psychiatric Publishing.</li>
            <li>Kapp, S. K., Steward, R., Crane, L., et al. (2019). &lsquo;People should be allowed to do what they like&rsquo;: Autistic adults&rsquo; views and experiences of stimming. <i>Autism</i>.</li>
          </ul>
        </div>
      </div>
    </article>
  );
}