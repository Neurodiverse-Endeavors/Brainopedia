import { useSearchParams } from 'react-router-dom';
import {
  AlertCircle,
  ClipboardList,
  Clock,
  Ear,
  FileCheck2,
  ShieldAlert,
  SlidersHorizontal,
  Zap,
} from 'lucide-react';
import { ImageWithFallback } from '../../figma/ImageWithFallback';

type TabId = 'challenge' | 'tools' | 'process';

interface MisophoniaDiagnosisProps {
  setCurrentArticle?: (article: string) => void;
  initialTab?: TabId;
}

const tabs: { id: TabId; label: string }[] = [
  { id: 'challenge', label: 'The Diagnostic Challenge' },
  { id: 'tools', label: 'Tools & Scales' },
  { id: 'process', label: 'Clinical Process' },
];

export function MisophoniaDiagnosis({
  setCurrentArticle,
  initialTab = 'challenge',
}: MisophoniaDiagnosisProps) {
  const [searchParams, setSearchParams] = useSearchParams();
  const rawTab = searchParams.get('tab');
  const activeTab: TabId =
    rawTab === 'challenge' || rawTab === 'tools' || rawTab === 'process'
      ? rawTab
      : initialTab;

  const handleTabChange = (newTab: TabId) => {
    setSearchParams({ tab: newTab }, { replace: true });
  };

  return (
    <article className="max-w-6xl mx-auto text-[#0c264d] font-spartan animate-in fade-in duration-300 w-full min-w-0">
      {/* ===== HEADER WRAPPER (H1 + SINGLE RESPONSIVE BACK BUTTON ONLY) ===== */}
      <div className="pb-6 border-b-4 border-[#0c264d] mb-8 mt-6 flex flex-col md:flex-row md:items-start justify-between gap-6">
        <h1 className="text-3xl font-normal text-[#0c264d]">
          Testing &amp; Diagnosing Misophonia
        </h1>

        <button
          type="button"
          onClick={() => setCurrentArticle?.('misophonia')}
          className="bg-[#ffd166] hover:bg-[#0c264d] text-[#0c264d] hover:text-white font-normal py-3 px-6 rounded-lg transition-colors duration-200 flex items-center gap-2 whitespace-nowrap shrink-0 shadow-sm self-start text-sm"
        >
          <span className="text-xl">←</span>
          Back to All About Misophonia
        </button>
      </div>

      {/* ===== TAB SUB-NAVIGATION (FULL-WIDTH 3-COLUMN CENTERED GRID) ===== */}
      <div
        role="tablist"
        aria-label="Testing and diagnosing misophonia sections"
        className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-8 clear-both"
      >
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => handleTabChange(tab.id)}
              className={`w-full px-6 py-3 rounded-md transition-colors duration-200 font-normal text-sm shadow-sm text-center flex items-center justify-center ${
                isActive
                  ? 'bg-[#0A9DC4] text-white'
                  : 'bg-[#ffd166] text-[#0c264d] hover:bg-[#0c264d] hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* ===== LEFT-ALIGNED INTRO BELOW TABS (V5.28 STANDARD) ===== */}
      <div className="mb-8 text-left">
        <p className="text-sm text-slate-700 leading-relaxed text-left">
          Although misophonia is not yet listed as a standalone diagnosis in the DSM-5-TR, audiologists and psychologists use consensus definitions, differential screening, and validated rating scales to distinguish selective sound sensitivity from fear- or volume-based auditory conditions.
        </p>
      </div>

      {/* =====================================================================
          TAB 1: THE DIAGNOSTIC CHALLENGE (Cyan #2abcd4 + Navy #0c264d)
      ===================================================================== */}
      {activeTab === 'challenge' && (
        <div className="space-y-8">
          {/* SECTION 1: THE INVISIBLE CONDITION (Cyan Outer Card) */}
          <section className="bg-[#2abcd4]/20 border-2 border-[#2abcd4] rounded-xl p-6 shadow-sm flow-root">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              The Invisible Condition
            </h2>

            <ImageWithFallback
              src="/images/misophonia/misophonia-diagnosis-challenge.webp"
              alt="Frustrated patient looking overwhelmed in a doctor's office"
              className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#2abcd4]"
            />

            <p className="text-sm text-slate-700 leading-relaxed text-left mb-8 max-w-3xl mx-auto">
              Because misophonia is not yet officially listed in the DSM-5-TR, getting a formal diagnosis can be frustrating. However, specialized clinicians draw on consensus criteria and validated assessment tools to identify the condition accurately.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1, 5</sup>
            </p>

            <div className="space-y-4 max-w-5xl mx-auto">
              {/* Wide Block 1: Standard Double-Ring Badge (Navy + Cyan) */}
              <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
                <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
                <div className="w-10 h-10 rounded-full bg-[#0c264d] text-[#2abcd4] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#2abcd4] mt-0.5">
                  <AlertCircle className="w-5 h-5 text-[#2abcd4]" color="#2abcd4" strokeWidth={2.25} />
                </div>
                <div className="pr-2 flex-1 min-w-0">
                  <h3 className="text-[#0c264d] font-bold text-base mb-1">
                    Frequent Misdiagnoses
                  </h3>
                  <p className="text-sm text-slate-700 leading-relaxed text-left">
                    Misophonia is often misdiagnosed as an anxiety disorder, Obsessive-Compulsive Disorder (OCD), or ADHD because of overlapping traits such as severe irritability, hyper-vigilance, and intense avoidance behaviors.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup>
                  </p>
                </div>
              </div>

              {/* Wide Block 2: Inverted Twin Double-Ring Badge (Cyan + Navy) */}
              <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
                <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]"></div>
                <div className="w-10 h-10 rounded-full bg-[#2abcd4] text-[#0c264d] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0c264d] mt-0.5">
                  <FileCheck2 className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
                </div>
                <div className="pr-2 flex-1 min-w-0">
                  <h3 className="text-[#0c264d] font-bold text-base mb-1">
                    A Call for Recognition
                  </h3>
                  <p className="text-sm text-slate-700 leading-relaxed text-left">
                    Clinical researchers have established an interdisciplinary consensus definition and proposed formal diagnostic criteria for misophonia, noting that its autonomic and emotional pattern is distinct from standard anxiety or sensory disorders.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1, 5</sup>
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* SECTION 2: DIFFERENTIAL DIAGNOSIS (Navy Outer Card — Strictly Icon-Free 3D Accent Cards) */}
          <section className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              Differential Diagnosis
            </h2>

            <ImageWithFallback
              src="/images/misophonia/misophonia-diagnosis-differential.webp"
              alt="Diagram showing differences between Misophonia, Hyperacusis, Phonophobia, and SPD"
              className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#0c264d]"
            />

            <p className="text-sm text-slate-700 leading-relaxed text-left mb-8 max-w-3xl mx-auto">
              A key part of the diagnostic process is differentiating misophonia from other auditory and sensory processing conditions that can look similar on the surface.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3, 4</sup>
            </p>

            <div className="space-y-4 max-w-5xl mx-auto">
              <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
                <div className="pl-2 space-y-1.5">
                  <h3 className="text-[#0c264d] font-bold text-base border-b border-gray-100 pb-1">
                    Hyperacusis
                  </h3>
                  <p className="text-sm text-slate-700 leading-relaxed text-left">
                    Sensitivity to <em>loudness</em>. A person with hyperacusis experiences physical discomfort or pain when sounds cross a certain decibel level. Misophonia, however, centers on the specific <em>type</em> or pattern of a sound, even at very quiet volumes.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup>
                  </p>
                </div>
              </div>

              <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]"></div>
                <div className="pl-2 space-y-1.5">
                  <h3 className="text-[#0c264d] font-bold text-base border-b border-gray-100 pb-1">
                    Phonophobia
                  </h3>
                  <p className="text-sm text-slate-700 leading-relaxed text-left">
                    A true fear of sound—either loud noises or the worry that a sound will cause physical pain or panic—where the core feeling is terror or dread. In misophonia, specific everyday noises flip an instant fight-or-flight response driven primarily by anger, rage, extreme irritation, or disgust rather than fear.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">4, 5</sup>
                  </p>
                </div>
              </div>

              <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
                <div className="pl-2 space-y-1.5">
                  <h3 className="text-[#0c264d] font-bold text-base border-b border-gray-100 pb-1">
                    Sensory Processing Disorder (SPD)
                  </h3>
                  <p className="text-sm text-slate-700 leading-relaxed text-left">
                    SPD involves broader neurological sensitivity across multiple sensory systems (such as touch, lighting, balance, or taste). Misophonia is hyper-focused primarily on specific repetitive auditory triggers and closely paired visual movements.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">4</sup>
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* SECTION 3: PHONOPHOBIA VS. MISOPHONIA PLAIN-ENGLISH COMPARISON (Cyan Outer Card) */}
          <section className="bg-[#2abcd4]/20 border-2 border-[#2abcd4] rounded-xl p-6 shadow-sm flow-root">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              Phonophobia vs. Misophonia: Fear vs. Anger
            </h2>

            <p className="text-sm text-slate-700 leading-relaxed text-left mb-8 max-w-3xl mx-auto">
              Phonophobia is a true fear of sound, whereas misophonia is an intense surge of anger or disgust triggered by specific noises. Looking at what drives each reaction in plain English makes the difference much easier to spot.
            </p>

            {/* Plain-English Breakdown Cards — Clean Rounded Squares (Standard Navy+Cyan & Inverted Cyan+Navy) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-5xl mx-auto mb-6">
              <div className="p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden flex flex-col min-w-0">
                <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
                <div className="flex items-center gap-3.5 mb-3 pr-2">
                  <div className="w-10 h-10 rounded-lg bg-[#0c264d] text-[#2abcd4] flex items-center justify-center shrink-0 shadow-sm">
                    <ShieldAlert className="w-5 h-5 text-[#2abcd4]" color="#2abcd4" strokeWidth={2.25} />
                  </div>
                  <div className="min-w-0">
                    <span className="inline-block max-w-full bg-[#0c264d] text-[#2abcd4] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded mb-1">
                      Driven by Fear
                    </span>
                    <h3 className="text-[#0c264d] font-bold text-base leading-snug">
                      Phonophobia
                    </h3>
                  </div>
                </div>
                <p className="text-xs text-slate-700 leading-relaxed text-left pr-2">
                  You are genuinely afraid of sound—either loud noises or the worry that a sound will cause physical pain or panic. The core feeling is terror or dread.
                </p>
              </div>

              <div className="p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden flex flex-col min-w-0">
                <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]"></div>
                <div className="flex items-center gap-3.5 mb-3 pr-2">
                  <div className="w-10 h-10 rounded-lg bg-[#2abcd4] text-[#0c264d] flex items-center justify-center shrink-0 shadow-sm">
                    <Zap className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
                  </div>
                  <div className="min-w-0">
                    <span className="inline-block max-w-full bg-[#2abcd4] text-[#0c264d] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded mb-1">
                      Driven by Anger
                    </span>
                    <h3 className="text-[#0c264d] font-bold text-base leading-snug">
                      Misophonia
                    </h3>
                  </div>
                </div>
                <p className="text-xs text-slate-700 leading-relaxed text-left pr-2">
                  Certain everyday noises (like chewing, pen clicking, or heavy breathing) flip an instant &ldquo;fight-or-flight&rdquo; switch. You might feel nervous waiting for the noise to happen, but once you hear it, the main reaction is rage, extreme irritation, or revulsion—not fear.
                </p>
              </div>
            </div>

            {/* Quick Comparison Table */}
            <div className="max-w-5xl mx-auto bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
              <div className="bg-[#0c264d] text-white px-5 py-3.5 flex flex-wrap items-center justify-between gap-3">
                <h3 className="font-bold text-base text-white">
                  Quick Comparison
                </h3>
                <span className="inline-block max-w-full bg-[#2abcd4] text-[#0c264d] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded">
                  At a Glance
                </span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-[#f4f4f4] border-b border-gray-200">
                      <th className="px-5 py-3 text-xs uppercase tracking-wider font-bold text-[#0c264d]">
                        Condition
                      </th>
                      <th className="px-5 py-3 text-xs uppercase tracking-wider font-bold text-[#0c264d]">
                        Main Trigger
                      </th>
                      <th className="px-5 py-3 text-xs uppercase tracking-wider font-bold text-[#0c264d]">
                        Core Emotion
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200 text-xs sm:text-sm text-slate-700">
                    <tr>
                      <td className="px-5 py-3.5 font-bold text-[#0c264d]">
                        Phonophobia
                      </td>
                      <td className="px-5 py-3.5 leading-relaxed">
                        Loud sounds or fear of sound hurting you
                      </td>
                      <td className="px-5 py-3.5 leading-relaxed">
                        Fear &amp; panic
                      </td>
                    </tr>
                    <tr className="bg-[#f4f4f4]/40">
                      <td className="px-5 py-3.5 font-bold text-[#0c264d]">
                        Misophonia
                      </td>
                      <td className="px-5 py-3.5 leading-relaxed">
                        Specific, often quiet, repetitive noises
                      </td>
                      <td className="px-5 py-3.5 leading-relaxed">
                        Anger, rage, &amp; disgust
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          {/* BOTTOM BACK BUTTON */}
          <div className="mt-8 mb-12 flex justify-end w-full clear-both">
            <button
              type="button"
              onClick={() => setCurrentArticle?.('misophonia')}
              className="bg-[#ffd166] hover:bg-[#0c264d] text-[#0c264d] hover:text-white font-normal py-3 px-6 rounded-lg transition-colors duration-200 flex items-center gap-2 whitespace-nowrap shrink-0 shadow-sm text-sm"
            >
              <span className="text-xl">←</span>
              Back to All About Misophonia
            </button>
          </div>

          {/* ===== TAB 1 REFERENCES ===== */}
          <div className="clear-both mt-16 font-spartan">
            <h3 className="font-bold mb-5 text-xl text-[#0c264d]">References</h3>

            {/* CITED STUDIES: GREEN (CHRONOLOGICAL) */}
            <div className="mb-6">
              <h4 className="text-sm uppercase tracking-wider text-[#10b981] font-bold mb-3 border-b border-[#10b981] border-opacity-20 pb-1">
                Cited Studies &amp; Statistics
              </h4>
              <div className="text-xs space-y-3 text-slate-600 leading-relaxed text-left" style={{ textIndent: 0 }}>
                <p>1. Schröder, A., Vulink, N., &amp; Denys, D. (2013). Misophonia: Diagnostic criteria for a new psychiatric disorder. <i>PLOS ONE</i>.</p>
                <p>2. Wu, M. S., Lewin, A. B., Murphy, T. K., &amp; Storch, E. A. (2014). Misophonia: Incidence, phenomenology, and clinical correlates in an undergraduate student sample. <i>Journal of Clinical Psychology</i>.</p>
                <p>3. Tyler, R. S., Pienkowski, M., Roncancio, E. R., et al. (2014). A review of hyperacusis and future directions: Part I. Definitions and manifestations. <i>American Journal of Audiology</i>.</p>
                <p>4. Brout, J. J., Edelstein, M., Erfanian, M., et al. (2018). Investigating misophonia: A review of the empirical literature, clinical implications, and a research agenda. <i>Frontiers in Neuroscience</i>.</p>
                <p>5. Swedo, S. E., Baguley, D. M., Denys, D., et al. (2022). Consensus definition of misophonia: A Delphi study. <i>Frontiers in Neuroscience</i>.</p>
              </div>
            </div>

            {/* BACKGROUND SOURCES: CYAN */}
            <div>
              <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
                Background Sources
              </h4>
              <ul className="list-none text-xs space-y-3 text-slate-600 leading-relaxed text-left p-0 m-0" style={{ textIndent: 0 }}>
                <li>American Psychiatric Association. (2022). <i>Diagnostic and Statistical Manual of Mental Disorders</i> (5th ed., text rev.). American Psychiatric Publishing.</li>
                <li>Jastreboff, P. J., &amp; Jastreboff, M. M. (2014). Treatments for decreased sound tolerance (hyperacusis and misophonia). <i>Seminars in Hearing</i>.</li>
                <li>Potgieter, I., MacDonald, C., Partridge, L., Cima, R., Sheldrake, J., &amp; Hoare, D. J. (2019). Misophonia: A scoping review of research. <i>Journal of Clinical Psychology</i>.</li>
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* =====================================================================
          TAB 2: TOOLS & SCALES (Navy #0c264d + Gold #ffd166)
      ===================================================================== */}
      {activeTab === 'tools' && (
        <div className="space-y-8">
          {/* SECTION 1: STANDARDIZED QUESTIONNAIRES (Navy Outer Card — Strictly Icon-Free 3D Accent Cards) */}
          <section className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              Standardized Questionnaires
            </h2>

            <ImageWithFallback
              src="/images/misophonia/misophonia-diagnosis-tools.webp"
              alt="Clipboard displaying a clinical questionnaire"
              className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#0c264d]"
            />

            <p className="text-sm text-slate-700 leading-relaxed text-left mb-8 max-w-3xl mx-auto">
              Because there is no blood test or brain scan that formally diagnoses misophonia in a clinical setting, specialists rely on validated psychometric scales to map trigger profiles and measure daily impact.
            </p>

            <div className="space-y-4 max-w-5xl mx-auto">
              <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
                <div className="pl-2 space-y-1.5">
                  <h3 className="text-[#0c264d] font-bold text-base border-b border-gray-100 pb-1">
                    Amsterdam Misophonia Scale (A-MISO-S)
                  </h3>
                  <p className="text-sm text-slate-700 leading-relaxed text-left">
                    One of the earliest recognized clinical instruments. Adapted from the Yale-Brown Obsessive-Compulsive Scale, it evaluates time spent preoccupied with trigger sounds, interference with daily life, distress intensity, and avoidance.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup>
                  </p>
                </div>
              </div>

              <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
                <div className="pl-2 space-y-1.5">
                  <h3 className="text-[#0c264d] font-bold text-base border-b border-gray-100 pb-1">
                    Misophonia Questionnaire (MQ)
                  </h3>
                  <p className="text-sm text-slate-700 leading-relaxed text-left">
                    A widely used self-report tool pairing a symptom scale (which specific trigger categories provoke sensitivity), an emotions and behaviors scale (how strongly the person reacts), and an overall severity rating.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup>
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* SECTION 2: MODERN CLINICAL ASSESSMENTS (Gold Outer Card — Wide Horizontal Blocks) */}
          <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              Modern Clinical Assessments
            </h2>

            <ImageWithFallback
              src="/images/misophonia/misophonia-diagnosis-scales.webp"
              alt="Stylized visual of a clinical rating scale"
              className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#ffd166]"
            />

            <p className="text-sm text-slate-700 leading-relaxed text-left mb-8 max-w-3xl mx-auto">
              Newer psychometric scales refine how clinicians separate misophonia from general sensory overload while capturing both internal distress and outward reactions.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3, 4</sup>
            </p>

            <div className="space-y-4 max-w-5xl mx-auto">
              {/* Wide Block 1: Standard Double-Ring Badge (Navy + Gold) */}
              <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
                <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
                <div className="w-10 h-10 rounded-full bg-[#0c264d] text-[#ffd166] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166] mt-0.5">
                  <ClipboardList className="w-5 h-5 text-[#ffd166]" color="#ffd166" strokeWidth={2.25} />
                </div>
                <div className="pr-2 flex-1 min-w-0">
                  <h3 className="text-[#0c264d] font-bold text-base mb-1">
                    MisoQuest
                  </h3>
                  <p className="text-sm text-slate-700 leading-relaxed text-left">
                    Published in 2020, MisoQuest is a 14-item self-report questionnaire designed specifically around clinical diagnostic criteria for misophonia, helping reliably distinguish selective sound sensitivity from broader sensory overload.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup>
                  </p>
                </div>
              </div>

              {/* Wide Block 2: Inverted Twin Clean Rounded Square (Gold + Explicit Navy Icon + Border) */}
              <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
                <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
                <div className="w-10 h-10 rounded-lg bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 flex items-center justify-center shrink-0 shadow-sm mt-0.5">
                  <SlidersHorizontal className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
                </div>
                <div className="pr-2 flex-1 min-w-0">
                  <h3 className="text-[#0c264d] font-bold text-base mb-1">
                    The S-Five Scale
                  </h3>
                  <p className="text-sm text-slate-700 leading-relaxed text-left">
                    Published in 2021, the Selective Sound Sensitivity Syndrome Scale (S-Five) is a multidimensional tool measuring internalizing responses (such as feeling trapped or distressed), externalizing reactions (such as anger or urges to lash out), perceived threat, outbursts, and daily life impact.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">4</sup>
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* BOTTOM BACK BUTTON */}
          <div className="mt-8 mb-12 flex justify-end w-full clear-both">
            <button
              type="button"
              onClick={() => setCurrentArticle?.('misophonia')}
              className="bg-[#ffd166] hover:bg-[#0c264d] text-[#0c264d] hover:text-white font-normal py-3 px-6 rounded-lg transition-colors duration-200 flex items-center gap-2 whitespace-nowrap shrink-0 shadow-sm text-sm"
            >
              <span className="text-xl">←</span>
              Back to All About Misophonia
            </button>
          </div>

          {/* ===== TAB 2 REFERENCES ===== */}
          <div className="clear-both mt-16 font-spartan">
            <h3 className="font-bold mb-5 text-xl text-[#0c264d]">References</h3>

            {/* CITED STUDIES: GREEN (CHRONOLOGICAL) */}
            <div className="mb-6">
              <h4 className="text-sm uppercase tracking-wider text-[#10b981] font-bold mb-3 border-b border-[#10b981] border-opacity-20 pb-1">
                Cited Studies &amp; Statistics
              </h4>
              <div className="text-xs space-y-3 text-slate-600 leading-relaxed text-left" style={{ textIndent: 0 }}>
                <p>1. Schröder, A., Vulink, N., &amp; Denys, D. (2013). Misophonia: Diagnostic criteria for a new psychiatric disorder. <i>PLOS ONE</i>.</p>
                <p>2. Wu, M. S., Lewin, A. B., Murphy, T. K., &amp; Storch, E. A. (2014). Misophonia: Incidence, phenomenology, and clinical correlates in an undergraduate student sample. <i>Journal of Clinical Psychology</i>.</p>
                <p>3. Siepsiak, M., Śliwerski, A., &amp; Łukasz Dragan, W. (2020). Development and psychometric properties of MisoQuest—a new self-report questionnaire for misophonia. <i>International Journal of Environmental Research and Public Health</i>.</p>
                <p>4. Vitoratou, S., Uglik-Marucha, N., Hayes, C., &amp; Gregory, J. (2021). Listening to people with misophonia: Exploring the multiple dimensions of sound intolerance using a new psychometric tool, the S-Five, in a large sample of individuals identifying with the condition. <i>Psych</i>.</p>
              </div>
            </div>

            {/* BACKGROUND SOURCES: CYAN */}
            <div>
              <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
                Background Sources
              </h4>
              <ul className="list-none text-xs space-y-3 text-slate-600 leading-relaxed text-left p-0 m-0" style={{ textIndent: 0 }}>
                <li>American Psychiatric Association. (2022). <i>Diagnostic and Statistical Manual of Mental Disorders</i> (5th ed., text rev.). American Psychiatric Publishing.</li>
                <li>Brout, J. J., Edelstein, M., Erfanian, M., et al. (2018). Investigating misophonia: A review of the empirical literature, clinical implications, and a research agenda. <i>Frontiers in Neuroscience</i>.</li>
                <li>Swedo, S. E., Baguley, D. M., Denys, D., et al. (2022). Consensus definition of misophonia: A Delphi study. <i>Frontiers in Neuroscience</i>.</li>
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* =====================================================================
          TAB 3: CLINICAL PROCESS (Gold #ffd166 + Dark Cyan #0A9DC4)
      ===================================================================== */}
      {activeTab === 'process' && (
        <div className="space-y-8">
          {/* SECTION 1: THE CLINICAL INTERVIEW (Gold Outer Card — Wide Horizontal Blocks) */}
          <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              The Clinical Interview
            </h2>

            <ImageWithFallback
              src="/images/misophonia/misophonia-diagnosis-interview.webp"
              alt="Supportive clinician actively listening during a patient interview"
              className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#ffd166]"
            />

            <p className="text-sm text-slate-700 leading-relaxed text-left mb-8 max-w-3xl mx-auto">
              Because misophonic reactions are internal and highly context-dependent, a thorough, collaborative clinical interview remains the cornerstone of accurate identification.
            </p>

            <div className="space-y-4 max-w-5xl mx-auto">
              {/* Wide Block 1: Standard Double-Ring Badge (Dark Cyan + Gold Ring) */}
              <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
                <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
                <div className="w-10 h-10 rounded-full bg-[#0A9DC4] text-white flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166] mt-0.5">
                  <Ear className="w-5 h-5 text-white" color="#ffffff" strokeWidth={2.25} />
                </div>
                <div className="pr-2 flex-1 min-w-0">
                  <h3 className="text-[#0c264d] font-bold text-base mb-1">
                    Trigger Specificity &amp; Context
                  </h3>
                  <p className="text-sm text-slate-700 leading-relaxed text-left">
                    The clinician asks which specific sounds (and paired visual cues, known as misokinesia) act as triggers, and explores whether the reaction shifts depending on the context or who is making the sound—such as close family members versus strangers.
                  </p>
                </div>
              </div>

              {/* Wide Block 2: Inverted Twin Clean Rounded Square (Gold + Explicit Navy Icon + Border) */}
              <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
                <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
                <div className="w-10 h-10 rounded-lg bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 flex items-center justify-center shrink-0 shadow-sm mt-0.5">
                  <Clock className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
                </div>
                <div className="pr-2 flex-1 min-w-0">
                  <h3 className="text-[#0c264d] font-bold text-base mb-1">
                    Onset Timeline &amp; Core Emotion
                  </h3>
                  <p className="text-sm text-slate-700 leading-relaxed text-left">
                    Clinicians trace when trigger reactions first emerged (commonly in late childhood or early adolescence, around ages 9 to 13) and clarify the primary involuntary emotional response—distinguishing anger, rage, and revulsion from fear-driven panic.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup>
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* SECTION 2: FINDING A SPECIALIST (Dark Cyan Outer Card — Centered-Drawer Specialist Cards) */}
          <section className="bg-[#0A9DC4]/15 border-2 border-[#0A9DC4] rounded-xl p-6 shadow-sm flow-root">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              Finding a Specialist
            </h2>

            <ImageWithFallback
              src="/images/misophonia/misophonia-diagnosis-specialist.webp"
              alt="Audiologist reviewing an audiogram in a soundproof booth"
              className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#0A9DC4]"
            />

            <p className="text-sm text-slate-700 leading-relaxed text-left mb-6 max-w-3xl mx-auto">
              Because misophonia sits at the intersection of hearing science and emotional-autonomic regulation, evaluation often works best when audiology and mental health specialists collaborate.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup>
            </p>

            <div className="max-w-5xl mx-auto space-y-5">
              {/* Specialist Card 1: Audiologists */}
              <div className="bg-white rounded-xl border border-gray-200 border-t-4 border-[#0A9DC4] shadow-sm overflow-hidden w-full min-w-0">
                <div className="bg-[#f4f4f4]/80 px-5 sm:px-6 py-4 border-b border-gray-200 text-center space-y-1.5">
                  <span className="inline-block max-w-full bg-[#0A9DC4] text-white text-xs uppercase tracking-wider font-bold px-3 py-1 rounded leading-snug">
                    Auditory Evaluation
                  </span>
                  <h3 className="text-[#0c264d] font-bold text-base sm:text-lg leading-snug">
                    Audiologists
                  </h3>
                </div>
                <div className="p-5 sm:p-6">
                  <p className="text-sm text-slate-700 leading-relaxed text-left">
                    An audiologist experienced in decreased sound tolerance is often a helpful starting point. They perform comprehensive hearing assessments and uncomfortable loudness level testing to rule out physiological hearing loss, tinnitus, hyperacusis, or structural auditory processing differences.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup>
                  </p>
                </div>
              </div>

              {/* Specialist Card 2: Psychologists */}
              <div className="bg-white rounded-xl border border-gray-200 border-t-4 border-[#ffd166] shadow-sm overflow-hidden w-full min-w-0">
                <div className="bg-[#f4f4f4]/80 px-5 sm:px-6 py-4 border-b border-gray-200 text-center space-y-1.5">
                  <span className="inline-block max-w-full bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 text-xs uppercase tracking-wider font-bold px-3 py-1 rounded leading-snug">
                    Psychometric &amp; Coping Care
                  </span>
                  <h3 className="text-[#0c264d] font-bold text-base sm:text-lg leading-snug">
                    Psychologists &amp; Specialized Therapists
                  </h3>
                </div>
                <div className="p-5 sm:p-6">
                  <p className="text-sm text-slate-700 leading-relaxed text-left">
                    Alongside or following an audiological check, psychologists or licensed therapists familiar with sound sensitivity administer standardized misophonia scales, screen for co-occurring anxiety or neurodivergent profiles, and build practical nervous-system regulation and accommodation plans.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* BOTTOM BACK BUTTON */}
          <div className="mt-8 mb-12 flex justify-end w-full clear-both">
            <button
              type="button"
              onClick={() => setCurrentArticle?.('misophonia')}
              className="bg-[#ffd166] hover:bg-[#0c264d] text-[#0c264d] hover:text-white font-normal py-3 px-6 rounded-lg transition-colors duration-200 flex items-center gap-2 whitespace-nowrap shrink-0 shadow-sm text-sm"
            >
              <span className="text-xl">←</span>
              Back to All About Misophonia
            </button>
          </div>

          {/* ===== TAB 3 REFERENCES ===== */}
          <div className="clear-both mt-16 font-spartan">
            <h3 className="font-bold mb-5 text-xl text-[#0c264d]">References</h3>

            {/* CITED STUDIES: GREEN (CHRONOLOGICAL) */}
            <div className="mb-6">
              <h4 className="text-sm uppercase tracking-wider text-[#10b981] font-bold mb-3 border-b border-[#10b981] border-opacity-20 pb-1">
                Cited Studies &amp; Statistics
              </h4>
              <div className="text-xs space-y-3 text-slate-600 leading-relaxed text-left" style={{ textIndent: 0 }}>
                <p>1. Edelstein, M., Brang, D., Rouw, R., &amp; Ramachandran, V. S. (2013). Misophonia: Physiological investigations and case descriptions. <i>Frontiers in Human Neuroscience</i>.</p>
                <p>2. Aazh, H., Erfanian, M., Danesh, A. A., &amp; Moore, B. C. J. (2022). Audiological and other factors predicting the presence of misophonia symptoms among a clinical population seeking help for tinnitus and/or hyperacusis. <i>Frontiers in Neuroscience</i>.</p>
              </div>
            </div>

            {/* BACKGROUND SOURCES: CYAN */}
            <div>
              <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
                Background Sources
              </h4>
              <ul className="list-none text-xs space-y-3 text-slate-600 leading-relaxed text-left p-0 m-0" style={{ textIndent: 0 }}>
                <li>Aazh, H., Landgrebe, M., Danesh, A. A., &amp; Moore, B. C. J. (2019). Cognitive behavioral therapy for alleviating the distress caused by tinnitus, hyperacusis and misophonia: Current perspectives. <i>Psychology Research and Behavior Management</i>.</li>
                <li>American Psychiatric Association. (2022). <i>Diagnostic and Statistical Manual of Mental Disorders</i> (5th ed., text rev.). American Psychiatric Publishing.</li>
                <li>Swedo, S. E., Baguley, D. M., Denys, D., et al. (2022). Consensus definition of misophonia: A Delphi study. <i>Frontiers in Neuroscience</i>.</li>
              </ul>
            </div>
          </div>
        </div>
      )}
    </article>
  );
}