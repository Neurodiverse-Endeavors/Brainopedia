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
      {/* SECTION 1: INTRO (CYAN CARD + CENTERED w-96 ImageWithFallback) */}
      <div className="bg-[#2abcd4]/20 border-2 border-[#2abcd4] rounded-xl p-6 shadow-sm">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Spectrum Profile Characteristics
        </h2>

        <ImageWithFallback
          src="/images/autism/autism-symptoms-AddChartab-rainbowcircle.webp"
          alt="Rainbow circle graphic showing additional autistic characteristics"
          className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#2abcd4]"
        />

        <p className="text-sm text-slate-700 leading-relaxed text-center max-w-3xl mx-auto">
          Autism is a highly multidimensional spectrum. Rather than a straight line from &ldquo;mild&rdquo; to &ldquo;severe,&rdquo; every individual carries a distinct combination of sensory, cognitive, motor, communication, and emotional traits across many domains.
        </p>
      </div>

      {/* SECTION 2: SYMPTOM PROFILE WHEEL (YELLOW CARD + FULL-SCALE CENTERED DIAGRAM) */}
      <div className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Symptom Profile Wheel
        </h2>

        <div className="w-full max-w-lg mx-auto mb-6">
          <ImageWithFallback
            src="/images/autism/autism-symptoms-AddChartab-numberswheel.webp"
            alt="Symptom profile wheel showing various trait scores"
            className="block mx-auto w-full max-w-full h-auto rounded-lg shadow-sm border border-[#ffd166] bg-white p-2"
          />
        </div>

        <p className="text-sm text-slate-700 leading-relaxed text-center max-w-3xl mx-auto">
          Before exploring each trait category below, this wheel illustrates how a single person&rsquo;s profile can vary dramatically across domains—with each slice representing a distinct characteristic measured on its own continuum.
        </p>
      </div>

      {/* SECTION 3: INTERACTIVE ACCORDION DIMENSIONS (CANVA SLATE CARD) */}
      <div className="bg-[#576d8e]/15 border-2 border-[#576d8e] rounded-xl p-6 shadow-sm">
        <h2 className="text-[#0c264d] font-bold mb-4 text-2xl text-center">
          Explore Profile Dimensions
        </h2>
        <p className="text-sm text-slate-700 leading-relaxed mb-8 text-center max-w-3xl mx-auto">
          Select any category below to expand detailed descriptions of how these characteristics commonly show up in everyday life.
        </p>

        <div className="space-y-4 max-w-5xl mx-auto">
          {/* 1. Communication & Social Differences (Navy) */}
          <div className="bg-white rounded-xl border-l-4 border-[#0c264d] shadow-sm overflow-hidden">
            <button
              onClick={() => toggleSection('communication')}
              className="w-full p-5 flex justify-between items-center text-left hover:bg-[#f4f4f4]/60 transition-colors gap-4"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-[#0c264d] text-[#ffd166] flex items-center justify-center shrink-0 shadow-sm">
                  <MessageSquare className="w-5 h-5" />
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
              <div className="px-5 pb-5 pt-3 border-t border-gray-100">
                <p className="mb-4 text-sm text-slate-700 leading-relaxed">
                  Differences in pragmatic language, social pacing, and conversational rhythm.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-[#f4f4f4]/70 p-4 rounded-lg border-l-4 border-[#0c264d]">
                    <h4 className="font-bold text-[#0c264d] text-sm mb-1">Communication</h4>
                    <p className="text-xs text-slate-700 leading-relaxed">
                      Literal interpretation, direct phrasing, distinct conversational turn-taking, or unique vocal prosody and cadence.
                    </p>
                  </div>
                  <div className="bg-[#f4f4f4]/70 p-4 rounded-lg border-l-4 border-[#0f766e]">
                    <h4 className="font-bold text-[#0c264d] text-sm mb-1">Social Navigation</h4>
                    <p className="text-xs text-slate-700 leading-relaxed">
                      Navigating unspoken neurotypical norms, small talk, or experiencing &ldquo;social hangover&rdquo; after extended periods of masking.
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* 2. Behavior, Routines & Interests (Deep Teal) */}
          <div className="bg-white rounded-xl border-l-4 border-[#0f766e] shadow-sm overflow-hidden">
            <button
              onClick={() => toggleSection('behavior')}
              className="w-full p-5 flex justify-between items-center text-left hover:bg-[#f4f4f4]/60 transition-colors gap-4"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-[#0f766e] text-white flex items-center justify-center shrink-0 shadow-sm">
                  <Repeat className="w-5 h-5" />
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
              <div className="px-5 pb-5 pt-3 border-t border-gray-100">
                <p className="mb-4 text-sm text-slate-700 leading-relaxed">
                  Deep passions, systemic thinking, self-regulation, and strong reliance on predictability.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-[#f4f4f4]/70 p-4 rounded-lg border-l-4 border-[#0f766e]">
                    <h4 className="font-bold text-[#0c264d] text-sm mb-1">Focused Interests</h4>
                    <p className="text-xs text-slate-700 leading-relaxed">
                      Passionate, absorbing curiosity in specific topics that often fosters deep expertise and enthusiastic sharing.
                    </p>
                  </div>
                  <div className="bg-[#f4f4f4]/70 p-4 rounded-lg border-l-4 border-[#ffd166]">
                    <h4 className="font-bold text-[#0c264d] text-sm mb-1">Need for Routine</h4>
                    <p className="text-xs text-slate-700 leading-relaxed">
                      Reliance on predictable schedules where sudden transitions or surprise changes can create intense nervous-system stress.
                    </p>
                  </div>
                  <div className="bg-[#f4f4f4]/70 p-4 rounded-lg border-l-4 border-[#0c264d]">
                    <h4 className="font-bold text-[#0c264d] text-sm mb-1">Stimming (Self-Stimulatory Behavior)</h4>
                    <p className="text-xs text-slate-700 leading-relaxed">
                      Rhythmic movements or vocalizations (like hand-flapping, rocking, or repeating phrases) used to self-regulate, focus, or express joy.
                    </p>
                  </div>
                  <div className="bg-[#f4f4f4]/70 p-4 rounded-lg border-l-4 border-[#2c5282]">
                    <h4 className="font-bold text-[#0c264d] text-sm mb-1">Demand Avoidance (PDA)</h4>
                    <p className="text-xs text-slate-700 leading-relaxed">
                      Often reframed as a <strong className="text-[#0c264d]">Pervasive Drive for Autonomy</strong>—a nervous-system threat response to perceived demands that thrives in collaborative, low-pressure environments.
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* 3. Sensory Processing (Warm Ochre) */}
          <div className="bg-white rounded-xl border-l-4 border-[#b45309] shadow-sm overflow-hidden">
            <button
              onClick={() => toggleSection('sensory')}
              className="w-full p-5 flex justify-between items-center text-left hover:bg-[#f4f4f4]/60 transition-colors gap-4"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-[#b45309] text-white flex items-center justify-center shrink-0 shadow-sm">
                  <Sliders className="w-5 h-5" />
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
              <div className="px-5 pb-5 pt-3 border-t border-gray-100">
                <p className="mb-4 text-sm text-slate-700 leading-relaxed">
                  Distinct ways of filtering and interpreting environmental inputs like sound, light, touch, smell, and movement.
                </p>
                <div className="bg-[#f4f4f4]/70 p-4 rounded-lg border-l-4 border-[#b45309]">
                  <h4 className="font-bold text-[#0c264d] text-sm mb-1">Sensory Processing Differences</h4>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    Can manifest as <strong className="text-[#0c264d]">hyper-reactivity</strong> (feeling overwhelmed by bright lights, overlapping sounds, or certain fabrics) or <strong className="text-[#0c264d]">hypo-reactivity</strong> (seeking deep pressure, vigorous movement, or richer sensory feedback).
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* 4. Executive Function Differences (Steel Blue) */}
          <div className="bg-white rounded-xl border-l-4 border-[#2c5282] shadow-sm overflow-hidden">
            <button
              onClick={() => toggleSection('exec')}
              className="w-full p-5 flex justify-between items-center text-left hover:bg-[#f4f4f4]/60 transition-colors gap-4"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-[#2c5282] text-white flex items-center justify-center shrink-0 shadow-sm">
                  <Cpu className="w-5 h-5" />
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
              <div className="px-5 pb-5 pt-3 border-t border-gray-100">
                <p className="mb-4 text-sm text-slate-700 leading-relaxed">
                  Differences in cognitive management, task sequencing, and attentional shifting.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup>
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-[#f4f4f4]/70 p-4 rounded-lg border-l-4 border-[#2c5282]">
                    <h4 className="font-bold text-[#0c264d] text-sm mb-1">Executive Function</h4>
                    <p className="text-xs text-slate-700 leading-relaxed">
                      Differences in planning multi-step projects, holding working memory, organizing materials, or initiating open-ended tasks.
                    </p>
                  </div>
                  <div className="bg-[#f4f4f4]/70 p-4 rounded-lg border-l-4 border-[#ffd166]">
                    <h4 className="font-bold text-[#0c264d] text-sm mb-1">Cognitive Flexibility</h4>
                    <p className="text-xs text-slate-700 leading-relaxed">
                      Shifting gears rapidly between tasks, adapting to sudden plan changes, or transitioning out of deep focus.
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* 5. Emotional Regulation & Mental Health (Canva Slate) */}
          <div className="bg-white rounded-xl border-l-4 border-[#576d8e] shadow-sm overflow-hidden">
            <button
              onClick={() => toggleSection('emotional')}
              className="w-full p-5 flex justify-between items-center text-left hover:bg-[#f4f4f4]/60 transition-colors gap-4"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-[#576d8e] text-white flex items-center justify-center shrink-0 shadow-sm">
                  <HeartPulse className="w-5 h-5" />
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
              <div className="px-5 pb-5 pt-3 border-t border-gray-100">
                <p className="mb-4 text-sm text-slate-700 leading-relaxed">
                  How emotions are experienced, recognized, and physically processed across the nervous system.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-[#f4f4f4]/70 p-4 rounded-lg border-l-4 border-[#0c264d]">
                    <h4 className="font-bold text-[#0c264d] text-sm mb-1">Dysregulation</h4>
                    <p className="text-xs text-slate-700 leading-relaxed">
                      Experiencing emotions with profound intensity, which can lead to involuntary meltdowns or protective shutdowns when nervous-system capacity is exceeded.
                    </p>
                  </div>
                  <div className="bg-[#f4f4f4]/70 p-4 rounded-lg border-l-4 border-[#0f766e]">
                    <h4 className="font-bold text-[#0c264d] text-sm mb-1">Rejection Sensitive Dysphoria (RSD)</h4>
                    <p className="text-xs text-slate-700 leading-relaxed">
                      An intense, almost physical emotional sting triggered by perceived rejection, criticism, or disappointment—often paired with deep empathy.
                    </p>
                  </div>
                  <div className="bg-[#f4f4f4]/70 p-4 rounded-lg border-l-4 border-[#b45309]">
                    <h4 className="font-bold text-[#0c264d] text-sm mb-1">Anxiety</h4>
                    <p className="text-xs text-slate-700 leading-relaxed">
                      Frequently co-occurs in autistic people, often fueled by chronic sensory overload, unpredictability, or the sustained effort of masking.
                    </p>
                  </div>
                  <div className="bg-[#f4f4f4]/70 p-4 rounded-lg border-l-4 border-[#576d8e]">
                    <h4 className="font-bold text-[#0c264d] text-sm mb-1">Depression &amp; Burnout</h4>
                    <p className="text-xs text-slate-700 leading-relaxed">
                      Commonly linked to prolonged autistic burnout, social isolation, or navigating environments without adequate accommodations.
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* 6. Motor Skills & Posture (Dark Cyan) */}
          <div className="bg-white rounded-xl border-l-4 border-[#0A9DC4] shadow-sm overflow-hidden">
            <button
              onClick={() => toggleSection('motor')}
              className="w-full p-5 flex justify-between items-center text-left hover:bg-[#f4f4f4]/60 transition-colors gap-4"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-[#e0f2fe] text-[#0A9DC4] flex items-center justify-center shrink-0 shadow-sm border border-[#bae6fd]">
                  <Activity className="w-5 h-5" />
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
              <div className="px-5 pb-5 pt-3 border-t border-gray-100">
                <p className="mb-4 text-sm text-slate-700 leading-relaxed">
                  Differences related to physical movement planning, coordination, and spatial awareness.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup>
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-[#f4f4f4]/70 p-4 rounded-lg border-l-4 border-[#0A9DC4]">
                    <h4 className="font-bold text-[#0c264d] text-sm mb-1">Motor Coordination</h4>
                    <p className="text-xs text-slate-700 leading-relaxed">
                      Variations in gross motor balance or fine motor tasks such as handwriting or fasteners; developmental coordination disorder (dyspraxia) frequently co-occurs.
                    </p>
                  </div>
                  <div className="bg-[#f4f4f4]/70 p-4 rounded-lg border-l-4 border-[#0c264d]">
                    <h4 className="font-bold text-[#0c264d] text-sm mb-1">Posture &amp; Gait</h4>
                    <p className="text-xs text-slate-700 leading-relaxed">
                      Lower muscle tone, hypermobility, distinctive gait patterns (such as toe-walking), or preferred grounding sitting postures.
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* SECTION 4: INTERACTIVE RADAR CHART (DEEP TEAL CARD) */}
      <div className="bg-[#0f766e]/15 border-2 border-[#0f766e] rounded-xl p-6 shadow-sm">
        <h2 className="text-[#0c264d] font-bold mb-4 text-2xl text-center">
          Understanding Individual Profiles
        </h2>

        <p className="text-sm text-slate-700 leading-relaxed mb-6 text-center max-w-3xl mx-auto">
          Each autistic person has a one-of-a-kind profile. The interactive chart below maps 12 trait categories on a scale from 0 (not present or no friction) to 10 (highest intensity or support need).
        </p>

        <div className="bg-[#ffd166]/45 border-l-4 border-[#0c264d] p-4 rounded-lg mb-6 max-w-4xl mx-auto shadow-sm">
          <p className="text-sm font-bold text-[#0c264d] mb-2">
            How to Read This Interactive Chart:
          </p>
          <ul className="list-disc ml-5 text-xs text-slate-700 space-y-1.5 leading-relaxed">
            <li><strong className="text-[#0c264d]">Center (0):</strong> Characteristic is not present or creates no everyday friction</li>
            <li><strong className="text-[#0c264d]">Outer edge (10):</strong> Maximum level of intensity or daily support need</li>
            <li><strong className="text-[#0c264d]">Hover over data points:</strong> View exact values for all 12 categories</li>
            <li><strong className="text-[#0c264d]">Unique patterns:</strong> No two autistic people share the exact same shape</li>
          </ul>
        </div>

        <div className="bg-white p-4 sm:p-6 rounded-xl border-2 border-[#0f766e]/40 shadow-sm max-w-4xl mx-auto mb-6">
          <ResponsiveContainer width="100%" height={500}>
            <RadarChart data={symptomData}>
              <PolarGrid stroke="#576d8e" strokeOpacity={0.35} strokeWidth={1.25} />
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
                fill="#2abcd4"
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
              <Legend wrapperStyle={{ paddingTop: '20px' }} iconType="circle" />
            </RadarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white border-l-4 border-[#0f766e] p-4 rounded-lg max-w-4xl mx-auto shadow-sm">
          <p className="text-sm text-slate-700 leading-relaxed">
            <strong className="text-[#0c264d]">Why This Matters:</strong> Clinicians and self-advocates use profile mapping to pinpoint tailored supports and observe shifts over time. In this example, a person experiences high sensory processing needs (9/10) alongside minimal posture impact (3/10)—illustrating why individualized support always outperforms generic labels.
          </p>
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
            <p>1. Demetriou, E. A., et al. (2018). Autism spectrum disorder: An executive function meta-analysis. <i>Neuroscience &amp; Biobehavioral Reviews</i>.</p>
            <p>2. Fournier, K. A., Hass, C. J., Naik, S. K., Lodha, N., &amp; Cauraugh, J. H. (2010). Motor coordination in autism spectrum disorders: A synthesis and meta-analysis. <i>Journal of Autism and Developmental Disorders</i>.</p>
          </div>
        </div>

        {/* BACKGROUND SOURCES: CYAN */}
        <div>
          <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
            Background Sources
          </h4>
          <ul className="list-none text-xs space-y-3 text-slate-600 leading-relaxed p-0 m-0" style={{ textIndent: 0 }}>
            <li>American Psychiatric Association. (2022). <i>Diagnostic and Statistical Manual of Mental Disorders</i> (5th ed., text rev.). American Psychiatric Publishing.</li>
            <li>Fletcher-Watson, S., &amp; Happé, F. (2019). <i>Autism: A New Introduction to Psychological Theory and Current Debate</i>. Routledge.</li>
          </ul>
        </div>
      </div>
    </article>
  );
}