import { ImageWithFallback } from '../../../figma/ImageWithFallback';
import {
  Activity,
  MessageSquare,
  Layers,
  ShieldCheck,
  Repeat,
  RefreshCw,
  Target,
  Clock,
  Zap,
  Compass,
} from 'lucide-react';

interface RepetitiveBehaviorsProps {
  setCurrentArticle?: (article: string) => void;
}

export function RepetitiveBehaviors({ setCurrentArticle }: RepetitiveBehaviorsProps) {
  return (
    <article className="space-y-8 text-[#0c264d] font-spartan max-w-full w-full min-w-0 animate-in fade-in duration-300">
      {/* SECTION 1: INTRO (CANVA SLATE CARD + CENTERED w-64 LOOPING MP4/WEBP VIDEO) */}
      <div className="bg-[#576d8e]/15 border-2 border-[#576d8e] rounded-xl p-6 shadow-sm">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Restricted/Repetitive Behaviors
        </h2>

        <div className="mx-auto w-64 max-w-full mb-6">
 
            
            <ImageWithFallback
              src="/images/autism/autism-symptoms-Reptab-pattern.webp"
              alt="Kaleidoscope pattern showing repetitive patterns in motion"
              className="block mx-auto w-64 max-w-full h-auto rounded-lg shadow-sm border border-[#576d8e]"
            />
          
        </div>

        <p className="text-sm text-slate-700 leading-relaxed text-center max-w-3xl mx-auto">
          While these behaviors are often clinically categorized as &ldquo;restricted&rdquo; or &ldquo;repetitive,&rdquo; they frequently serve as essential tools for emotional regulation, deep focus, and joyful expression. Explore the four primary ways these behaviors naturally present across the spectrum below.
        </p>
      </div>

      {/* SECTION 2: STEREOTYPED OR REPETITIVE MOVEMENTS (YELLOW CARD + w-64 GRAPHIC + INVERTED SLATE/GOLD ROUNDED SQUARES) */}
      <div className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Stereotyped or Repetitive Movements, Speech, or Object Use
        </h2>

        <ImageWithFallback
          src="/images/autism/autism-symptoms-Reptab-movements.webp"
          alt="Illustration representing stereotyped movements and self-regulatory stimming"
          className="block mx-auto w-64 max-w-full h-auto mb-3 rounded-lg shadow-sm border border-[#ffd166] bg-white"
        />
        <p className="text-center text-xs italic text-slate-600 max-w-md mx-auto mb-6">
          Stimming can include physical movements or vocalizations that actively help regulate the nervous system.
        </p>

        <p className="text-sm text-slate-700 leading-relaxed mb-8 text-center max-w-3xl mx-auto">
          These behaviors, often called &ldquo;stimming,&rdquo; serve essential functions including self-regulation, expressing emotions, and responding to sensory input.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup>
        </p>

        <div className="space-y-4 max-w-4xl mx-auto mb-6">
          {/* Standard Slate/Gold Badge */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#576d8e]"></div>
            <div className="w-12 h-12 rounded-lg bg-[#576d8e] text-[#ffd166] flex items-center justify-center shrink-0 shadow-sm">
              <Activity className="w-6 h-6" />
            </div>
            <div className="pr-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-1">Motor Stereotypies</h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                Hand flapping, rocking, spinning, jumping, and finger flicking that help release excess energy or soothe the nervous system.
              </p>
            </div>
          </div>

          {/* Inverted Gold/Slate Twin Badge */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
            <div className="w-12 h-12 rounded-lg bg-[#ffd166] text-[#0c264d] flex items-center justify-center shrink-0 shadow-sm border border-[#576d8e]/20">
              <MessageSquare className="w-6 h-6" />
            </div>
            <div className="pr-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-1">Vocal Stereotypies</h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                Echolalia (repeating words or phrases), scripting, and rhythmic vocalizations used to process language and self-regulate.
              </p>
            </div>
          </div>

          {/* Standard Slate/Gold Badge */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#576d8e]"></div>
            <div className="w-12 h-12 rounded-lg bg-[#576d8e] text-[#ffd166] flex items-center justify-center shrink-0 shadow-sm">
              <Layers className="w-6 h-6" />
            </div>
            <div className="pr-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-1">Object Use</h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                Lining up toys, spinning wheels, flicking strings, or organizing items in visually calming patterns.
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white border-l-4 border-[#576d8e] p-4 rounded-lg shadow-sm max-w-4xl mx-auto flex items-start gap-3">
          <ShieldCheck className="w-5 h-5 text-[#576d8e] shrink-0 mt-0.5" />
          <p className="text-xs text-slate-700 leading-relaxed">
            <strong className="text-[#0c264d]">Note:</strong> Stimming serves important regulatory functions and should not be suppressed unless a behavior causes physical harm, in which case safe alternatives can be supported.
          </p>
        </div>
      </div>

      {/* SECTION 3: INSISTENCE ON SAMENESS (CANVA SLATE CARD + w-64 GRAPHIC + INVERTED SLATE/GOLD DOUBLE RINGS) */}
      <div className="bg-[#576d8e]/15 border-2 border-[#576d8e] rounded-xl p-6 shadow-sm">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Insistence on Sameness and Predictable Routines
        </h2>

        <ImageWithFallback
          src="/images/autism/autism-symptoms-Reptab-sameness.webp"
          alt="Illustration representing comfort in sameness and structured routines"
          className="block mx-auto w-64 max-w-full h-auto mb-3 rounded-lg shadow-sm border border-[#576d8e] bg-white"
        />
        <p className="text-center text-xs italic text-slate-600 max-w-md mx-auto mb-6">
          Predictability provides a strong sense of safety and reduces cognitive load in an unpredictable world.
        </p>

        <p className="text-sm text-slate-700 leading-relaxed mb-8 text-center max-w-3xl mx-auto">
          Many autistic individuals find grounding comfort, clarity, and security in reliable predictability and sameness.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-4xl mx-auto">
          {/* Standard Slate/Gold Double Ring */}
          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 flex flex-col items-center text-center">
            <div className="w-12 h-12 rounded-full bg-[#576d8e] text-[#ffd166] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166] mb-3">
              <Repeat className="w-6 h-6" />
            </div>
            <h3 className="text-[#0c264d] font-bold text-sm mb-1">Structured Routines</h3>
            <p className="text-xs text-slate-700 leading-relaxed">
              Following a specific sequence of activities reduces daily uncertainty, while unexpected disruptions can trigger significant distress.
            </p>
          </div>

          {/* Inverted Gold/Slate Double Ring */}
          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 flex flex-col items-center text-center">
            <div className="w-12 h-12 rounded-full bg-[#ffd166] text-[#0c264d] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#576d8e] mb-3">
              <RefreshCw className="w-6 h-6" />
            </div>
            <h3 className="text-[#0c264d] font-bold text-sm mb-1">Navigating Transitions</h3>
            <p className="text-xs text-slate-700 leading-relaxed">
              Shifting suddenly between activities or environments can feel overwhelming—making advance notice and gentle transition buffers especially helpful.
            </p>
          </div>
        </div>
      </div>

      {/* SECTION 4: DEEP FOCUSED INTERESTS (YELLOW CARD + w-64 GRAPHIC + INVERTED HORIZONTAL FEATURE CARDS) */}
      <div className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Highly Focused, Passionate Interests
        </h2>

        <ImageWithFallback
          src="/images/autism/autism-symptoms-Reptab-interests.webp"
          alt="Illustration representing deep specialized interests and flow states"
          className="block mx-auto w-64 max-w-full h-auto mb-3 rounded-lg shadow-sm border border-[#ffd166] bg-white"
        />
        <p className="text-center text-xs italic text-slate-600 max-w-md mx-auto mb-6">
          Deep, specialized interests often lead to profound expertise, flow states, and immense personal joy.
        </p>

        <p className="text-sm text-slate-700 leading-relaxed mb-8 text-center max-w-3xl mx-auto">
          Special interests are a hallmark feature of autism and serve as a rich source of joy, mastery, relaxation, and personal identity.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-4xl mx-auto">
          {/* Standard Slate/Gold Badge */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#576d8e]"></div>
            <div className="w-12 h-12 rounded-lg bg-[#576d8e] text-[#ffd166] flex items-center justify-center shrink-0 shadow-sm">
              <Target className="w-6 h-6" />
            </div>
            <div className="pr-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-1">Intensity</h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                Passionate, all-consuming focus paired with extraordinary depth of knowledge and curiosity.
              </p>
            </div>
          </div>

          {/* Inverted Gold/Slate Twin Badge */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
            <div className="w-12 h-12 rounded-lg bg-[#ffd166] text-[#0c264d] flex items-center justify-center shrink-0 shadow-sm border border-[#576d8e]/20">
              <Clock className="w-6 h-6" />
            </div>
            <div className="pr-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-1">Persistence</h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                Enduring interests that may last months, years, or a lifetime and frequently evolve into fulfilling hobbies or careers.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* SECTION 5: SENSORY REACTIVITY (CANVA SLATE CARD + w-64 GRAPHIC + 2-COLOR SLATE/GOLD CSS DIAMONDS) */}
      <div className="bg-[#576d8e]/15 border-2 border-[#576d8e] rounded-xl p-6 shadow-sm">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Hyper- or Hyporeactivity to Sensory Input
        </h2>

        <ImageWithFallback
          src="/images/autism/autism-symptoms-Reptab-sensory.webp"
          alt="Illustration representing heightened and reduced sensory reactivity"
          className="block mx-auto w-64 max-w-full h-auto mb-3 rounded-lg shadow-sm border border-[#576d8e] bg-white"
        />
        <p className="text-center text-xs italic text-slate-600 max-w-md mx-auto mb-6">
          Sensory processing differences mean the environment is often experienced with unique and powerful intensity.
        </p>

        <p className="text-sm text-slate-700 leading-relaxed mb-8 text-center max-w-3xl mx-auto">
          Autistic individuals frequently experience distinct patterns of sensory sensitivity and sensory seeking across sound, light, touch, taste, smell, and movement.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup>
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {/* Hypersensitivity Card (Slate Header Badge) */}
          <div className="bg-white p-6 rounded-xl shadow-sm border-t-4 border-[#576d8e]">
            <div className="flex items-center gap-3 mb-4 border-b border-gray-100 pb-3">
              <div className="w-10 h-10 rounded-lg bg-[#576d8e] text-[#ffd166] flex items-center justify-center shrink-0 shadow-sm">
                <Zap className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-[#0c264d] text-base">
                Hypersensitivity
              </h3>
            </div>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <div className="w-2.5 h-2.5 rotate-45 bg-[#576d8e] mt-1.5 shrink-0"></div>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Overwhelmed by loud sounds, bright lighting, strong scents, or uncomfortable textures.
                </p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2.5 h-2.5 rotate-45 bg-[#ffd166] mt-1.5 shrink-0"></div>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Cumulative sensory overload that can trigger meltdowns, shutdowns, or the need for quiet recovery.
                </p>
              </div>
            </div>
          </div>

          {/* Hyposensitivity Card (Inverted Gold Header Badge) */}
          <div className="bg-white p-6 rounded-xl shadow-sm border-t-4 border-[#ffd166]">
            <div className="flex items-center gap-3 mb-4 border-b border-gray-100 pb-3">
              <div className="w-10 h-10 rounded-lg bg-[#ffd166] text-[#0c264d] flex items-center justify-center shrink-0 shadow-sm border border-[#576d8e]/20">
                <Compass className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-[#0c264d] text-base">
                Hyposensitivity
              </h3>
            </div>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <div className="w-2.5 h-2.5 rotate-45 bg-[#ffd166] mt-1.5 shrink-0"></div>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Actively seeking intense sensory experiences such as vigorous movement, deep pressure, or rich sound.
                </p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2.5 h-2.5 rotate-45 bg-[#576d8e] mt-1.5 shrink-0"></div>
                <p className="text-xs text-slate-700 leading-relaxed">
                  High pain tolerance or seeking engaging tactile input to feel grounded and regulated.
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
            <p>2. MacLennan, K., et al. (2021). In Our Own Words: The Complex Sensory Experiences of Autistic Adults. <i>Journal of Autism and Developmental Disorders</i>.</p>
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