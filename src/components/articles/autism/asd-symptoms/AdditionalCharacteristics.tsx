import { useState } from 'react';
import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  Legend,
  ResponsiveContainer,
  Tooltip,
} from 'recharts';
import { ImageWithFallback } from '../../../../components/figma/ImageWithFallback';
import {
  ChevronDown,
  MessageSquare,
  Repeat,
  Sliders,
  Cpu,
  HeartPulse,
  Activity,
  Stethoscope,
} from 'lucide-react';

const symptomData = [
  { category: 'Social Issues', value: 7, fullMark: 10 },
  { category: 'Communication', value: 6, fullMark: 10 },
  { category: 'Restricted Interests', value: 8, fullMark: 10 },
  { category: 'Sensory Processing', value: 9, fullMark: 10 },
  { category: 'Stimming', value: 5, fullMark: 10 },
  { category: 'Need for Routine', value: 8, fullMark: 10 },
  { category: 'Executive Function', value: 6, fullMark: 10 },
  { category: 'Motor Skills', value: 4, fullMark: 10 },
  { category: 'Anxiety', value: 7, fullMark: 10 },
  { category: 'Depression', value: 5, fullMark: 10 },
  { category: 'Dysregulation', value: 6, fullMark: 10 },
  { category: 'Posture Issues', value: 3, fullMark: 10 },
];

interface AdditionalCharacteristicsProps {
  setCurrentArticle?: (article: string) => void;
}

export function AdditionalCharacteristics({ setCurrentArticle }: AdditionalCharacteristicsProps) {
  const [expandedSection, setExpandedSection] = useState<string | null>(null);

  const toggleSection = (section: string) => {
    setExpandedSection(expandedSection === section ? null : section);
  };

  return (
    <article className="space-y-8 text-[#0c264d] font-spartan max-w-full w-full min-w-0 animate-in fade-in duration-300">
      {/* SECTION 1: INTRO (DARK CYAN CARD + CENTERED w-64 ImageWithFallback) */}
      <div className="bg-[#0A9DC4]/15 border-2 border-[#0A9DC4] rounded-xl p-4 sm:p-6 shadow-sm">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Spectrum Profile Characteristics
        </h2>

        <ImageWithFallback
          src="/images/autism/autism-symptoms-AddChartab-rainbowcircle.webp"
          alt="Rainbow circle graphic showing additional autistic characteristics"
          className="block mx-auto w-64 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#0A9DC4] bg-white"
        />

        <p className="text-sm text-slate-700 leading-relaxed text-left max-w-5xl mx-auto">
          Autism is a highly dimensional spectrum. Rather than a linear scale from &ldquo;mild&rdquo; to &ldquo;severe,&rdquo; individuals experience a unique combination of sensory, cognitive, communication, motor, and emotional characteristics across many categories.
        </p>
      </div>

      {/* SECTION 2: SYMPTOM PROFILE WHEEL (NAVY CARD + OVERSIZED WHEEL DIAGRAM + ICON-FREE 3D CARD) */}
      <div className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-4 sm:p-6 shadow-sm">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Symptom Profile Wheel
        </h2>

        <div className="w-full max-w-lg mx-auto mb-6">
          <ImageWithFallback
            src="/images/autism/autism-symptoms-AddChartab-numberswheel.webp"
            alt="Symptom profile wheel showing various trait scores"
            className="block mx-auto w-full max-w-full h-auto rounded-lg shadow-sm border border-[#0c264d] bg-white p-2"
          />
        </div>

        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden max-w-5xl mx-auto">
          <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
          <div className="pl-2">
            <h3 className="text-[#0c264d] font-bold text-sm mb-1 border-b border-gray-100 pb-1">
              Reading a Multi-Dimensional Profile
            </h3>
            <p className="text-xs text-slate-700 leading-relaxed text-left">
              Before diving into the specific traits below, this wheel illustrates how an individual&rsquo;s profile can vary dramatically from one domain to the next—with each slice representing a distinct characteristic scored on its own continuum.
            </p>
          </div>
        </div>
      </div>

      {/* SECTION 3: INTERACTIVE ACCORDION DIMENSIONS + VISIBLE GUT SYMPTOMS DEEP-DIVE CARD (DARK CYAN CARD) */}
      <div className="bg-[#0A9DC4]/15 border-2 border-[#0A9DC4] rounded-xl p-4 sm:p-6 shadow-sm">
        <h2 className="text-[#0c264d] font-bold mb-4 text-2xl text-center">
          Explore Profile Dimensions
        </h2>
        <p className="text-sm text-slate-700 leading-relaxed mb-8 text-left max-w-5xl mx-auto">
          Select any category below to expand detailed descriptions of how these characteristics show up in everyday life.
        </p>

        <div className="space-y-4 max-w-5xl mx-auto">
          {/* 1. Communication & Social Differences (Standard Navy Badge) */}
          <div className="bg-white rounded-xl border-l-4 border-[#0c264d] shadow-sm overflow-hidden">
            <button
              type="button"
              onClick={() => toggleSection('communication')}
              className="w-full p-4 sm:p-5 flex justify-between items-center text-left hover:bg-[#f4f4f4]/60 transition-colors gap-3"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 rounded-lg bg-[#0c264d] text-white flex items-center justify-center shrink-0 shadow-sm">
                  <MessageSquare className="w-5 h-5 text-white" color="#ffffff" strokeWidth={2.25} />
                </div>
                <h3 className="text-[#0c264d] font-bold text-base m-0">
                  Communication &amp; Social Differences
                </h3>
              </div>
              <ChevronDown
                className={`w-5 h-5 text-[#0c264d] shrink-0 transition-transform duration-200 ${
                  expandedSection === 'communication' ? 'rotate-180' : ''
                }`}
              />
            </button>

            {expandedSection === 'communication' && (
              <div className="px-4 sm:px-5 pb-5 pt-3 border-t border-gray-100">
                <p className="mb-4 text-sm text-slate-700 leading-relaxed text-left">
                  Differences in pragmatic language, social interaction, and conversational patterns.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <h4 className="font-bold text-[#0c264d] text-sm mb-1 flex items-center gap-2.5">
                      <span className="w-2.5 h-2.5 rotate-45 bg-[#0c264d] shrink-0" />
                      <span>Communication</span>
                    </h4>
                    <p className="text-xs text-slate-700 leading-relaxed text-left">
                      Differences with the social use of language, literal interpretation, conversational turn-taking, or distinct vocal prosody and tone.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-bold text-[#0c264d] text-sm mb-1 flex items-center gap-2.5">
                      <span className="w-2.5 h-2.5 rotate-45 bg-[#0A9DC4] shrink-0" />
                      <span>Social Navigation</span>
                    </h4>
                    <p className="text-xs text-slate-700 leading-relaxed text-left">
                      Navigating unspoken neurotypical social norms, making small talk, or experiencing &ldquo;social hangover&rdquo; after extended masking.
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* 2. Behavior, Routines & Interests (Inverted Dark Cyan Badge) */}
          <div className="bg-white rounded-xl border-l-4 border-[#0A9DC4] shadow-sm overflow-hidden">
            <button
              type="button"
              onClick={() => toggleSection('behavior')}
              className="w-full p-4 sm:p-5 flex justify-between items-center text-left hover:bg-[#f4f4f4]/60 transition-colors gap-3"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 rounded-lg bg-[#0A9DC4] text-white flex items-center justify-center shrink-0 shadow-sm">
                  <Repeat className="w-5 h-5 text-white" color="#ffffff" strokeWidth={2.25} />
                </div>
                <h3 className="text-[#0c264d] font-bold text-base m-0">
                  Behavior, Routines &amp; Interests
                </h3>
              </div>
              <ChevronDown
                className={`w-5 h-5 text-[#0c264d] shrink-0 transition-transform duration-200 ${
                  expandedSection === 'behavior' ? 'rotate-180' : ''
                }`}
              />
            </button>

            {expandedSection === 'behavior' && (
              <div className="px-4 sm:px-5 pb-5 pt-3 border-t border-gray-100">
                <p className="mb-4 text-sm text-slate-700 leading-relaxed text-left">
                  Intense passions, systemic thinking, and a strong preference for predictability.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <h4 className="font-bold text-[#0c264d] text-sm mb-1 flex items-center gap-2.5">
                      <span className="w-2.5 h-2.5 rotate-45 bg-[#0A9DC4] shrink-0" />
                      <span>Restricted Interests</span>
                    </h4>
                    <p className="text-xs text-slate-700 leading-relaxed text-left">
                      Deep, highly focused passions for specific topics—often leading to enthusiastic sharing and vast expertise in niche subjects.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-bold text-[#0c264d] text-sm mb-1 flex items-center gap-2.5">
                      <span className="w-2.5 h-2.5 rotate-45 bg-[#0c264d] shrink-0" />
                      <span>Need for Routine</span>
                    </h4>
                    <p className="text-xs text-slate-700 leading-relaxed text-left">
                      A strong reliance on predictable schedules where sudden transitions, unexpected plans, or disrupted routines can cause significant distress.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-bold text-[#0c264d] text-sm mb-1 flex items-center gap-2.5">
                      <span className="w-2.5 h-2.5 rotate-45 bg-[#0c264d] shrink-0" />
                      <span>Stimming (Self-Stimulatory Behavior)</span>
                    </h4>
                    <p className="text-xs text-slate-700 leading-relaxed text-left">
                      Repetitive physical movements or vocalizations (like hand-flapping, rocking, or repeating phrases) used to self-regulate, focus, or express joy.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-bold text-[#0c264d] text-sm mb-1 flex items-center gap-2.5">
                      <span className="w-2.5 h-2.5 rotate-45 bg-[#0A9DC4] shrink-0" />
                      <span>Pathological Demand Avoidance (PDA)</span>
                    </h4>
                    <p className="text-xs text-slate-700 leading-relaxed text-left">
                      Often reframed as a <strong className="text-[#0c264d]">Pervasive Drive for Autonomy</strong>—a nervous-system response where everyday demands trigger a fight-or-flight reaction, benefiting from collaborative, low-pressure environments.
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* 3. Sensory Processing (Standard Navy Badge) */}
          <div className="bg-white rounded-xl border-l-4 border-[#0c264d] shadow-sm overflow-hidden">
            <button
              type="button"
              onClick={() => toggleSection('sensory')}
              className="w-full p-4 sm:p-5 flex justify-between items-center text-left hover:bg-[#f4f4f4]/60 transition-colors gap-3"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 rounded-lg bg-[#0c264d] text-white flex items-center justify-center shrink-0 shadow-sm">
                  <Sliders className="w-5 h-5 text-white" color="#ffffff" strokeWidth={2.25} />
                </div>
                <h3 className="text-[#0c264d] font-bold text-base m-0">
                  Sensory Processing
                </h3>
              </div>
              <ChevronDown
                className={`w-5 h-5 text-[#0c264d] shrink-0 transition-transform duration-200 ${
                  expandedSection === 'sensory' ? 'rotate-180' : ''
                }`}
              />
            </button>

            {expandedSection === 'sensory' && (
              <div className="px-4 sm:px-5 pb-5 pt-3 border-t border-gray-100">
                <p className="mb-4 text-sm text-slate-700 leading-relaxed text-left">
                  Distinct ways of interpreting environmental inputs like sound, light, touch, movement, and smell.
                </p>
                <div>
                  <h4 className="font-bold text-[#0c264d] text-sm mb-1 flex items-center gap-2.5">
                    <span className="w-2.5 h-2.5 rotate-45 bg-[#0c264d] shrink-0" />
                    <span>Sensory Processing Differences</span>
                  </h4>
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    Can manifest as <strong className="text-[#0c264d]">hyper-reactivity</strong> (becoming overwhelmed by bright lights, loud noises, or specific textures) or <strong className="text-[#0c264d]">hypo-reactivity</strong> (seeking intense sensory input such as deep pressure, vigorous movement, or rich music).
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* 4. Executive Function Differences (Inverted Dark Cyan Badge) */}
          <div className="bg-white rounded-xl border-l-4 border-[#0A9DC4] shadow-sm overflow-hidden">
            <button
              type="button"
              onClick={() => toggleSection('exec')}
              className="w-full p-4 sm:p-5 flex justify-between items-center text-left hover:bg-[#f4f4f4]/60 transition-colors gap-3"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 rounded-lg bg-[#0A9DC4] text-white flex items-center justify-center shrink-0 shadow-sm">
                  <Cpu className="w-5 h-5 text-white" color="#ffffff" strokeWidth={2.25} />
                </div>
                <h3 className="text-[#0c264d] font-bold text-base m-0">
                  Executive Function Differences
                </h3>
              </div>
              <ChevronDown
                className={`w-5 h-5 text-[#0c264d] shrink-0 transition-transform duration-200 ${
                  expandedSection === 'exec' ? 'rotate-180' : ''
                }`}
              />
            </button>

            {expandedSection === 'exec' && (
              <div className="px-4 sm:px-5 pb-5 pt-3 border-t border-gray-100">
                <p className="mb-4 text-sm text-slate-700 leading-relaxed text-left">
                  Differences in cognitive management, planning, and self-regulation.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup>
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <h4 className="font-bold text-[#0c264d] text-sm mb-1 flex items-center gap-2.5">
                      <span className="w-2.5 h-2.5 rotate-45 bg-[#0A9DC4] shrink-0" />
                      <span>Executive Function</span>
                    </h4>
                    <p className="text-xs text-slate-700 leading-relaxed text-left">
                      Challenges planning multi-step tasks, holding working memory, organizing materials, or initiating open-ended projects.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-bold text-[#0c264d] text-sm mb-1 flex items-center gap-2.5">
                      <span className="w-2.5 h-2.5 rotate-45 bg-[#0c264d] shrink-0" />
                      <span>Cognitive Flexibility</span>
                    </h4>
                    <p className="text-xs text-slate-700 leading-relaxed text-left">
                      Challenges shifting attention quickly between tasks, adapting to sudden plan changes, or transitioning out of deep focus.
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* 5. Emotional Regulation & Mental Health (Standard Navy Badge) */}
          <div className="bg-white rounded-xl border-l-4 border-[#0c264d] shadow-sm overflow-hidden">
            <button
              type="button"
              onClick={() => toggleSection('emotional')}
              className="w-full p-4 sm:p-5 flex justify-between items-center text-left hover:bg-[#f4f4f4]/60 transition-colors gap-3"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 rounded-lg bg-[#0c264d] text-white flex items-center justify-center shrink-0 shadow-sm">
                  <HeartPulse className="w-5 h-5 text-white" color="#ffffff" strokeWidth={2.25} />
                </div>
                <h3 className="text-[#0c264d] font-bold text-base m-0">
                  Emotional Regulation &amp; Mental Health
                </h3>
              </div>
              <ChevronDown
                className={`w-5 h-5 text-[#0c264d] shrink-0 transition-transform duration-200 ${
                  expandedSection === 'emotional' ? 'rotate-180' : ''
                }`}
              />
            </button>

            {expandedSection === 'emotional' && (
              <div className="px-4 sm:px-5 pb-5 pt-3 border-t border-gray-100">
                <p className="mb-4 text-sm text-slate-700 leading-relaxed text-left">
                  How emotions are processed, recognized, and physically experienced across the nervous system.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <h4 className="font-bold text-[#0c264d] text-sm mb-1 flex items-center gap-2.5">
                      <span className="w-2.5 h-2.5 rotate-45 bg-[#0c264d] shrink-0" />
                      <span>Dysregulation</span>
                    </h4>
                    <p className="text-xs text-slate-700 leading-relaxed text-left">
                      Experiencing emotions with profound intensity, which can lead to involuntary meltdowns or non-responsive shutdowns when capacity is exceeded.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-bold text-[#0c264d] text-sm mb-1 flex items-center gap-2.5">
                      <span className="w-2.5 h-2.5 rotate-45 bg-[#0A9DC4] shrink-0" />
                      <span>Rejection Sensitive Dysphoria (RSD)</span>
                    </h4>
                    <p className="text-xs text-slate-700 leading-relaxed text-left">
                      An intense, almost physical emotional pain triggered by perceived rejection, criticism, or failure—often tied to deep empathy and responsiveness.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-bold text-[#0c264d] text-sm mb-1 flex items-center gap-2.5">
                      <span className="w-2.5 h-2.5 rotate-45 bg-[#0A9DC4] shrink-0" />
                      <span>Anxiety</span>
                    </h4>
                    <p className="text-xs text-slate-700 leading-relaxed text-left">
                      Highly prevalent in the autistic community, frequently fueled by chronic sensory overload or constant pressure to mask neurodivergent traits.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-bold text-[#0c264d] text-sm mb-1 flex items-center gap-2.5">
                      <span className="w-2.5 h-2.5 rotate-45 bg-[#0c264d] shrink-0" />
                      <span>Depression</span>
                    </h4>
                    <p className="text-xs text-slate-700 leading-relaxed text-left">
                      Commonly co-occurs—often tied to prolonged autistic burnout, social isolation, or navigating environments without needed accommodations.
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* 6. Motor Skills & Posture (Inverted Dark Cyan Badge) */}
          <div className="bg-white rounded-xl border-l-4 border-[#0A9DC4] shadow-sm overflow-hidden">
            <button
              type="button"
              onClick={() => toggleSection('motor')}
              className="w-full p-4 sm:p-5 flex justify-between items-center text-left hover:bg-[#f4f4f4]/60 transition-colors gap-3"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 rounded-lg bg-[#0A9DC4] text-white flex items-center justify-center shrink-0 shadow-sm">
                  <Activity className="w-5 h-5 text-white" color="#ffffff" strokeWidth={2.25} />
                </div>
                <h3 className="text-[#0c264d] font-bold text-base m-0">
                  Motor Skills &amp; Posture
                </h3>
              </div>
              <ChevronDown
                className={`w-5 h-5 text-[#0c264d] shrink-0 transition-transform duration-200 ${
                  expandedSection === 'motor' ? 'rotate-180' : ''
                }`}
              />
            </button>

            {expandedSection === 'motor' && (
              <div className="px-4 sm:px-5 pb-5 pt-3 border-t border-gray-100">
                <p className="mb-4 text-sm text-slate-700 leading-relaxed text-left">
                  Differences related to physical movement planning and spatial coordination.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup>
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <h4 className="font-bold text-[#0c264d] text-sm mb-1 flex items-center gap-2.5">
                      <span className="w-2.5 h-2.5 rotate-45 bg-[#0A9DC4] shrink-0" />
                      <span>Motor Skills</span>
                    </h4>
                    <p className="text-xs text-slate-700 leading-relaxed text-left">
                      Differences in gross motor coordination (balance, agility) or fine motor tasks (handwriting, tying shoes). Dyspraxia is a common co-occurrence.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-bold text-[#0c264d] text-sm mb-1 flex items-center gap-2.5">
                      <span className="w-2.5 h-2.5 rotate-45 bg-[#0c264d] shrink-0" />
                      <span>Posture Issues</span>
                    </h4>
                    <p className="text-xs text-slate-700 leading-relaxed text-left">
                      Lower muscle tone, distinct gait patterns (such as walking on toes), or preferred grounding sitting postures.
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* VISIBLE FULL-WIDTH DEEP-DIVE CALLOUT: PHYSICAL & GUT SYMPTOMS */}
          <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="pl-2 flex flex-col sm:flex-row items-start gap-4">
              <div className="w-10 h-10 rounded-lg bg-[#0c264d] text-white flex items-center justify-center shrink-0 shadow-sm mt-0.5">
                <Stethoscope className="w-5 h-5 text-white" color="#ffffff" strokeWidth={2.25} />
              </div>
              <div className="flex-1 min-w-0 space-y-2">
                <div className="flex flex-wrap items-center gap-2.5">
                  <h3 className="text-[#0c264d] font-bold text-base">
                    Physical &amp; Gut Symptoms: When Discomfort Hides Beneath Behavior
                  </h3>
                  <span className="bg-[#0A9DC4] text-white text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded inline-block max-w-full whitespace-nowrap shrink-0">
                    Deep Dive
                  </span>
                </div>
                <p className="text-sm text-slate-700 leading-relaxed text-left">
                  Digestive discomfort—including chronic or hidden constipation, acid reflux, and abdominal pain—is remarkably common across the autism spectrum, yet interoception differences and communication barriers mean it often shows up as nighttime waking, belly posturing, sudden food refusal, or unexplained meltdowns. Explore common GI patterns, nonverbal pain clues, sensory bathroom barriers, and medical red flags to track before a doctor visit.
                </p>
                <div className="pt-1">
                  <button
                    type="button"
                    onClick={() => setCurrentArticle?.('autism-gut-symptoms')}
                    className="px-4 py-2 bg-[#ffd166] text-[#0c264d] rounded-lg hover:bg-[#0c264d] hover:text-white transition-colors duration-200 font-bold text-sm inline-block shadow-sm"
                  >
                    Read more →
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* SECTION 4: INTERACTIVE PROFILE CHART (NAVY CARD + ICON-FREE 3D ACCENT CARDS + MOBILE-RESPONSIVE DUAL VIEW) */}
      <div className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-4 sm:p-6 shadow-sm space-y-6">
        <h2 className="text-[#0c264d] font-bold text-2xl text-center">
          Understanding Individual Profiles
        </h2>

        <p className="text-sm text-slate-700 leading-relaxed text-left max-w-5xl mx-auto">
          Each autistic person has a unique profile. The visualization below maps 12 trait categories on a scale from 0 (not present or no everyday friction) to 10 (maximum level of impact or support need).
        </p>

        {/* How to Read (Icon-Free 3D Accent Card) */}
        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden max-w-5xl mx-auto">
          <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
          <div className="pl-2">
            <h3 className="text-[#0c264d] font-bold text-sm mb-2 border-b border-gray-100 pb-1">
              How to Read This Interactive Profile
            </h3>
            <ul className="list-disc ml-5 text-xs text-slate-700 space-y-1.5 leading-relaxed text-left">
              <li>
                <strong className="text-[#0c264d]">0 (Center / Low):</strong> The characteristic is not present or creates no everyday difficulty
              </li>
              <li>
                <strong className="text-[#0c264d]">10 (Outer Edge / High):</strong> Maximum level of intensity or daily support need
              </li>
              <li>
                <strong className="text-[#0c264d]">Explore values:</strong> On desktop, hover over any spoke on the radar chart; on mobile, scan each category bar directly
              </li>
              <li>
                <strong className="text-[#0c264d]">Unique patterns:</strong> No two autistic people share the exact same profile
              </li>
            </ul>
          </div>
        </div>

        {/* RESPONSIVE CHART CONTAINER */}
        <div className="bg-white p-4 sm:p-6 rounded-xl border-2 border-[#0A9DC4] shadow-sm max-w-5xl mx-auto">
          {/* DESKTOP & TABLET: Full 12-Spoke Radar Chart */}
          <div className="hidden md:block w-full">
            <ResponsiveContainer width="100%" height={460}>
              <RadarChart
                data={symptomData}
                outerRadius="72%"
                margin={{ top: 20, right: 40, bottom: 20, left: 40 }}
              >
                <PolarGrid stroke="#0A9DC4" strokeOpacity={0.35} strokeWidth={1.25} />
                <PolarAngleAxis
                  dataKey="category"
                  tick={{ fill: '#0c264d', fontSize: 12, fontWeight: 'bold' }}
                />
                <PolarRadiusAxis
                  angle={105}
                  domain={[0, 10]}
                  tick={{ fill: '#0c264d', fontSize: 11 }}
                  tickCount={6}
                />
                <Radar
                  name="Example Profile"
                  dataKey="value"
                  stroke="#0A9DC4"
                  fill="#0A9DC4"
                  fillOpacity={0.45}
                  strokeWidth={2.5}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#ffffff',
                    border: '2px solid #0c264d',
                    borderRadius: '8px',
                    padding: '10px',
                  }}
                  labelStyle={{ color: '#0c264d', fontWeight: 'bold' }}
                />
                <Legend wrapperStyle={{ paddingTop: '16px' }} iconType="circle" />
              </RadarChart>
            </ResponsiveContainer>
          </div>

          {/* MOBILE: Clean Horizontal Trait Profile Bars (Zero Label Squishing) */}
          <div className="block md:hidden space-y-3">
            <div className="flex items-center justify-between border-b border-gray-200 pb-2 mb-3">
              <span className="text-xs font-bold uppercase tracking-wider text-[#0c264d]">
                Example Profile (0–10 Scale)
              </span>
              <span className="text-xs text-slate-600">Score</span>
            </div>

            {symptomData.map((item, idx) => (
              <div key={item.category} className="space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-[#0c264d]">{item.category}</span>
                  <span className="font-bold text-[#0A9DC4]">{item.value} / 10</span>
                </div>
                <div className="w-full h-2.5 bg-[#f4f4f4] rounded-full overflow-hidden border border-gray-200">
                  <div
                    className={`h-full rounded-full ${
                      idx % 2 === 0 ? 'bg-[#0A9DC4]' : 'bg-[#0c264d]'
                    }`}
                    style={{ width: `${(item.value / item.fullMark) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Why This Matters (Icon-Free 3D Accent Card) */}
        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden max-w-5xl mx-auto">
          <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
          <div className="pl-2">
            <h3 className="text-[#0c264d] font-bold text-sm mb-1 border-b border-gray-100 pb-1">
              Why This Matters
            </h3>
            <p className="text-xs text-slate-700 leading-relaxed text-left">
              Clinicians and self-advocates use profile mapping to visualize assessment insights and track shifting support needs over time. This example demonstrates how one person might experience high sensory processing needs (9/10) alongside minimal posture impact (3/10)—highlighting the true heterogeneity of the spectrum.
            </p>
          </div>
        </div>
      </div>

      {/* BOTTOM BACK BUTTON */}
      <div className="mt-8 mb-12 flex justify-end w-full clear-both">
        <button
          type="button"
          onClick={() => setCurrentArticle?.('autism')}
          className="bg-[#ffd166] hover:bg-[#0c264d] text-[#0c264d] hover:text-white font-normal py-3 px-6 rounded-lg transition-colors duration-200 flex items-center gap-2 whitespace-nowrap shrink-0 shadow-sm text-sm"
        >
          <span className="text-xl">←</span>
          All About Autism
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
          <div
            className="text-xs space-y-3 text-slate-600 leading-relaxed text-left"
            style={{ textIndent: 0 }}
          >
            <p>1. Demetriou, E. A., et al. (2018). Autism spectrum disorder: An executive function meta-analysis. <i>Neuroscience &amp; Biobehavioral Reviews</i>.</p>
            <p>2. Fournier, K. A., et al. (2010). Motor coordination in autism spectrum disorders: A synthesis and meta-analysis. <i>Journal of Autism and Developmental Disorders</i>.</p>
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
            <li>American Psychiatric Association. (2022). <i>Diagnostic and statistical manual of mental disorders</i> (5th ed., text rev.). American Psychiatric Publishing.</li>
            <li>Fletcher-Watson, S., &amp; Happé, F. (2019). <i>Autism: A new introduction to psychological theory and current debate</i>. Routledge.</li>
          </ul>
        </div>
      </div>
    </article>
  );
}