import { useSearchParams } from 'react-router-dom';
import { ImageWithFallback } from '../../figma/ImageWithFallback';
import {
  ClipboardCheck,
  Brain,
  Clock,
  Activity,
  Bug,
  FlaskConical,
  AlertTriangle,
  ShieldAlert,
  Stethoscope,
} from 'lucide-react';

type TabId = 'criteria' | 'workup' | 'misdiagnoses';

interface PANDASDiagnosisProps {
  setCurrentArticle?: (article: string) => void;
  initialTab?: TabId;
}

const tabs: { id: TabId; label: string }[] = [
  { id: 'criteria', label: 'The Criteria' },
  { id: 'workup', label: 'The Diagnostic Workup' },
  { id: 'misdiagnoses', label: 'Differential & Misdiagnoses' },
];

export function PANDASDiagnosis({
  setCurrentArticle,
  initialTab = 'criteria',
}: PANDASDiagnosisProps) {
  const [searchParams, setSearchParams] = useSearchParams();
  const rawTab = searchParams.get('tab');
  const activeTab: TabId =
    rawTab === 'criteria' || rawTab === 'workup' || rawTab === 'misdiagnoses'
      ? rawTab
      : initialTab;

  const handleTabChange = (newTab: TabId) => {
    setSearchParams({ tab: newTab }, { replace: true });
  };

  return (
    <article className="max-w-6xl mx-auto text-[#0c264d] font-spartan animate-in fade-in duration-300 w-full min-w-0">
      {/* ===== HEADER & SINGLE RESPONSIVE BACK BUTTON ===== */}
      <div className="pb-6 border-b-4 border-[#0c264d] mb-10 mt-6 flex flex-col md:flex-row md:items-start justify-between gap-6">
        <h1 className="text-3xl font-normal text-[#0c264d]">
          Testing &amp; Diagnosing PANDAS &amp; PANS
        </h1>

        <button
          type="button"
          onClick={() => setCurrentArticle?.('pandas')}
          className="bg-[#ffd166] hover:bg-[#0c264d] text-[#0c264d] hover:text-white font-normal py-3 px-6 rounded-lg transition-colors duration-200 flex items-center gap-2 whitespace-nowrap shrink-0 shadow-sm self-start text-sm"
        >
          <span className="text-xl">←</span>
          Back to All About PANDAS
        </button>
      </div>

      {/* ===== TAB SUB-NAVIGATION ===== */}
      <div
        role="tablist"
        aria-label="PANDAS and PANS diagnostic sections"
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

      {/* ===== SHARED INTRO BELOW TABS (OPTIONAL — REMOVE IF NOT NEEDED) ===== */}
      <div className="mb-8 max-w-3xl mx-auto text-left">
        <p className="text-sm text-slate-700 leading-relaxed">
          How clinicians evaluate abrupt-onset pediatric neuropsychiatric flares, weigh commercial biomarker panels, and rule out overlapping neurological or medical conditions.
        </p>
      </div>

      {/* =====================================================================
          TAB 1: THE CRITERIA (Cyan #2abcd4 + Navy #0c264d)
      ===================================================================== */}
      {activeTab === 'criteria' && (
        <div className="space-y-8">
          {/* SECTION 1: PANDAS CLINICAL CHECKLIST (Cyan Outer Card) */}
          <section className="bg-[#2abcd4]/20 border-2 border-[#2abcd4] rounded-xl p-6 shadow-sm flow-root">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              The PANDAS Clinical Checklist
            </h2>

            <ImageWithFallback
              src="/images/pandas/pandas-diagnosis-criteria-1.webp"
              alt="Medical checklist and pediatric consultation"
              className="block mx-auto w-96 max-w-full h-auto rounded-lg border border-[#2abcd4] mb-6 shadow-sm"
            />

            <p className="text-sm text-slate-700 leading-relaxed mb-6 text-left max-w-3xl mx-auto">
              Diagnosing PANDAS is primarily a clinical process grounded in careful symptom timelines, medical history, and physical examination. No single blood panel can establish the diagnosis in isolation; under the operational research criteria first described by Swedo and colleagues, all five clinical features below are evaluated together.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup>
            </p>

            {/* Balanced 2-Column + Full-Width Base Grid (Alternating Standard Navy+Cyan & Inverted Cyan+Navy Badges) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-5xl mx-auto">
              {/* Criterion Card 1: Standard Double-Ring Badge (Navy + Cyan) */}
              <div className="p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden flex flex-col">
                <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
                <div className="flex items-center gap-3.5 mb-3 pr-2">
                  <div className="w-10 h-10 rounded-full bg-[#0c264d] text-[#2abcd4] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#2abcd4]">
                    <Brain className="w-5 h-5 text-[#2abcd4]" color="#2abcd4" strokeWidth={2.25} />
                  </div>
                  <div className="min-w-0">
                    <span className="inline-block bg-[#0c264d] text-[#2abcd4] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded mb-1">
                      Core Presentation
                    </span>
                    <h3 className="text-[#0c264d] font-bold text-base leading-snug">
                      Obsessive-Compulsive Symptoms and/or Tics
                    </h3>
                  </div>
                </div>
                <p className="text-xs text-slate-700 leading-relaxed text-left pr-2">
                  Presence of prominent obsessive-compulsive symptoms, a tic disorder, or a sharp, disabling escalation of previously mild motor or vocal tics.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup>
                </p>
              </div>

              {/* Criterion Card 2: Inverted Twin Double-Ring Badge (Cyan + Navy) */}
              <div className="p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden flex flex-col">
                <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]"></div>
                <div className="flex items-center gap-3.5 mb-3 pr-2">
                  <div className="w-10 h-10 rounded-full bg-[#2abcd4] text-[#0c264d] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0c264d]">
                    <Clock className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
                  </div>
                  <div className="min-w-0">
                    <span className="inline-block bg-[#2abcd4] text-[#0c264d] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded mb-1">
                      Developmental Window
                    </span>
                    <h3 className="text-[#0c264d] font-bold text-base leading-snug">
                      Prepubertal Pediatric Onset
                    </h3>
                  </div>
                </div>
                <p className="text-xs text-slate-700 leading-relaxed text-left pr-2">
                  Initial symptom onset typically occurs between age 3 and the beginning of puberty, matching the peak pediatric window for Group A streptococcal exposure.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup>
                </p>
              </div>

              {/* Criterion Card 3: Inverted Twin Clean Rounded-Square Badge (Cyan + Navy) */}
              <div className="p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden flex flex-col">
                <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]"></div>
                <div className="flex items-center gap-3.5 mb-3 pr-2">
                  <div className="w-10 h-10 rounded-lg bg-[#2abcd4] text-[#0c264d] flex items-center justify-center shrink-0 shadow-sm">
                    <Activity className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
                  </div>
                  <div className="min-w-0">
                    <span className="inline-block bg-[#2abcd4] text-[#0c264d] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded mb-1">
                      Temporal Pattern
                    </span>
                    <h3 className="text-[#0c264d] font-bold text-base leading-snug">
                      Abrupt &ldquo;Sawtooth&rdquo; Episodic Course
                    </h3>
                  </div>
                </div>
                <p className="text-xs text-slate-700 leading-relaxed text-left pr-2">
                  Symptoms emerge or spike dramatically over 24 to 72 hours—so clearly that caregivers can often name the exact day—followed by remissions and acute relapses.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup>
                </p>
              </div>

              {/* Criterion Card 4: Standard Clean Rounded-Square Badge (Navy + Cyan) */}
              <div className="p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden flex flex-col">
                <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
                <div className="flex items-center gap-3.5 mb-3 pr-2">
                  <div className="w-10 h-10 rounded-lg bg-[#0c264d] text-[#2abcd4] flex items-center justify-center shrink-0 shadow-sm">
                    <Bug className="w-5 h-5 text-[#2abcd4]" color="#2abcd4" strokeWidth={2.25} />
                  </div>
                  <div className="min-w-0">
                    <span className="inline-block bg-[#0c264d] text-[#2abcd4] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded mb-1">
                      Infectious Trigger
                    </span>
                    <h3 className="text-[#0c264d] font-bold text-base leading-snug">
                      Temporal Association With Group A Strep
                    </h3>
                  </div>
                </div>
                <p className="text-xs text-slate-700 leading-relaxed text-left pr-2">
                  Onset or acute exacerbations align temporally with documented Group A streptococcal infection, supported by a positive throat/site culture or rising convalescent antibody titers across paired draws.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup>
                </p>
              </div>

              {/* Criterion Card 5: Full-Width Foundation Card (Standard Double-Ring Navy + Cyan) */}
              <div className="md:col-span-2 flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
                <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
                <div className="w-10 h-10 rounded-full bg-[#0c264d] text-[#2abcd4] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#2abcd4] mt-0.5">
                  <ClipboardCheck className="w-5 h-5 text-[#2abcd4]" color="#2abcd4" strokeWidth={2.25} />
                </div>
                <div className="pr-2 flex-1">
                  <div className="flex flex-wrap items-center gap-2.5 mb-1.5">
                    <span className="bg-[#0c264d] text-[#2abcd4] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                      Motor &amp; Somatic Findings
                    </span>
                    <h3 className="text-[#0c264d] font-bold text-base leading-snug">
                      Associated Neurological Abnormalities During Flares
                    </h3>
                  </div>
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    During acute episodes, children commonly show subtle motor restlessness, mild piano-playing (choreiform) finger movements on exam, or sudden handwriting and fine-motor deterioration—while overt Sydenham chorea is ruled out.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup>
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* SECTION 2: PANS DIAGNOSTIC CRITERIA (Navy Outer Card — Strictly Icon-Free 3D Accent Cards) */}
          <section className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              The Broader PANS Diagnostic Framework
            </h2>

            <p className="text-sm text-slate-700 leading-relaxed text-left mb-8 max-w-3xl mx-auto">
              Because clinicians frequently encountered children with identical &ldquo;overnight&rdquo; neuropsychiatric flares without a confirmed streptococcal trigger, researchers defined <strong>Pediatric Acute-Onset Neuropsychiatric Syndrome (PANS)</strong> as an etiology-agnostic clinical syndrome encompassing PANDAS as a strep-linked subgroup.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2, 3</sup>
            </p>

            <div className="space-y-4 max-w-5xl mx-auto">
              <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
                <div className="pl-2 space-y-1.5">
                  <h3 className="text-[#0c264d] font-bold text-base border-b border-gray-100 pb-1">
                    Abrupt, Dramatic Primary Onset
                  </h3>
                  <p className="text-sm text-slate-700 leading-relaxed text-left">
                    Sudden, acute onset of severe obsessive-compulsive symptoms or severely restricted food/fluid intake (often driven by sudden contamination fears, choking dread, or acute sensory food aversions).<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup>
                  </p>
                </div>
              </div>

              <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]"></div>
                <div className="pl-2 space-y-1.5">
                  <h3 className="text-[#0c264d] font-bold text-base border-b border-gray-100 pb-1">
                    Concurrent Multi-Domain Neuropsychiatric Symptoms
                  </h3>
                  <p className="text-sm text-slate-700 leading-relaxed text-left">
                    Simultaneous abrupt onset of severe symptoms from at least <strong>two of seven domains</strong>: marked anxiety (especially separation anxiety); emotional lability or depression; irritability, aggression, or oppositional distress; behavioral/developmental regression; sudden decline in school or math/handwriting skills; sensory or motor abnormalities; and somatic signs such as sleep disruption, enuresis, or daytime urinary frequency.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2, 3</sup>
                  </p>
                </div>
              </div>

              <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
                <div className="pl-2 space-y-1.5">
                  <h3 className="text-[#0c264d] font-bold text-base border-b border-gray-100 pb-1">
                    Exclusion of Known Neurological or Medical Causes
                  </h3>
                  <p className="text-sm text-slate-700 leading-relaxed text-left">
                    Symptoms are not better accounted for by an established neurological or systemic disorder such as Sydenham chorea, autoimmune encephalitis, systemic lupus erythematosus, or baseline Tourette syndrome.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2, 3</sup>
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* BOTTOM BACK BUTTON */}
          <div className="mt-8 mb-12 flex justify-end w-full clear-both">
            <button
              type="button"
              onClick={() => setCurrentArticle?.('pandas')}
              className="bg-[#ffd166] hover:bg-[#0c264d] text-[#0c264d] hover:text-white font-normal py-3 px-6 rounded-lg transition-colors duration-200 flex items-center gap-2 whitespace-nowrap shrink-0 shadow-sm text-sm"
            >
              <span className="text-xl">←</span>
              Back to All About PANDAS
            </button>
          </div>

          {/* ===== REFERENCES SECTION (TAB 1) ===== */}
          <div className="clear-both mt-16 font-spartan">
            <h3 className="font-bold mb-5 text-xl text-[#0c264d]">References</h3>

            {/* CITED STUDIES: GREEN */}
            <div className="mb-6">
              <h4 className="text-sm uppercase tracking-wider text-[#10b981] font-bold mb-3 border-b border-[#10b981] border-opacity-20 pb-1">
                Cited Studies &amp; Statistics
              </h4>
              <div className="text-xs space-y-3 text-slate-600 leading-relaxed text-left" style={{ textIndent: 0 }}>
                <p>1. Swedo, S. E., Leonard, H. L., Garvey, M., et al. (1998). Pediatric autoimmune neuropsychiatric disorders associated with streptococcal infections: Clinical description of the first 50 cases. <i>American Journal of Psychiatry</i>.</p>
                <p>2. Swedo, S. E., Leckman, J. F., &amp; Rose, N. R. (2012). From research subgroup to clinical syndrome: Modifying the PANDAS criteria to describe PANS (Pediatric Acute-onset Neuropsychiatric Syndrome). <i>Pediatrics &amp; Therapeutics</i>.</p>
                <p>3. Chang, K., Frankovich, J., Cooperstock, M., et al. (2015). Clinical evaluation of youth with pediatric acute-onset neuropsychiatric syndrome (PANS): Recommendations from the 2013 PANS Consensus Conference. <i>Journal of Child and Adolescent Psychopharmacology</i>.</p>
              </div>
            </div>

            {/* BACKGROUND SOURCES: CYAN */}
            <div>
              <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
                Background Sources
              </h4>
              <ul className="list-none text-xs space-y-3 text-slate-600 leading-relaxed text-left p-0 m-0" style={{ textIndent: 0 }}>
                <li>American Academy of Pediatrics Board of Directors. (2025). Pediatric acute-onset neuropsychiatric syndrome (PANS): Clinical report. <i>Pediatrics</i>.</li>
                <li>Garvey, M. A., Giedd, J., &amp; Swedo, S. E. (1998). PANDAS: The search for environmental triggers of pediatric neuropsychiatric disorders. Lessons from rheumatic fever. <i>Journal of Child Neurology</i>.</li>
                <li>Leckman, J. F., King, R. A., Gilbert, D. L., et al. (2011). Streptococcal upper respiratory tract infections and exacerbations of tic and obsessive-compulsive symptoms: A prospective longitudinal study. <i>Journal of the American Academy of Child and Adolescent Psychiatry</i>.</li>
                <li>Murphy, M. L., &amp; Pichichero, M. E. (2002). Prospective identification and treatment of children with pediatric autoimmune neuropsychiatric disorder associated with group A streptococcal infection (PANDAS). <i>Archives of Pediatrics &amp; Adolescent Medicine</i>.</li>
                <li>Murphy, T. K., Kurlan, R., &amp; Leckman, J. (2010). The immunobiology of Tourette&apos;s disorder, pediatric autoimmune neuropsychiatric disorders associated with Streptococcus, and related disorders: A way forward. <i>Journal of Child and Adolescent Psychopharmacology</i>.</li>
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* =====================================================================
          TAB 2: THE DIAGNOSTIC WORKUP (Navy #0c264d + Gold #ffd166)
      ===================================================================== */}
      {activeTab === 'workup' && (
        <div className="space-y-8">
          {/* SECTION 1: STANDARD CLINICAL & LAB WORKUP (Navy Outer Card — Strictly Icon-Free 3D Accent Cards) */}
          <section className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              The Clinical &amp; Laboratory Workup
            </h2>

            <ImageWithFallback
              src="/images/pandas/pandas-diagnosis-workup-1.webp"
              alt="Medical laboratory and specialized blood testing"
              className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#0c264d]"
            />

            <p className="text-sm text-slate-700 leading-relaxed text-left mb-8 max-w-3xl mx-auto">
              A thoughtful workup pairs detailed family symptom logs with targeted medical evaluation to catch active treatable infections and rule out serious neurological conditions—without subjecting children to unnecessary broad blood draws.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">4</sup>
            </p>

            <div className="space-y-4 max-w-5xl mx-auto">
              <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
                <div className="pl-2 space-y-1.5">
                  <h3 className="text-[#0c264d] font-bold text-base border-b border-gray-100 pb-1">
                    Symptom Timeline, Physical Exam &amp; Handwriting Samples
                  </h3>
                  <p className="text-sm text-slate-700 leading-relaxed text-left">
                    Clinicians review dated schoolwork or drawings for abrupt dysgraphia (handwriting collapse), document sudden urinary frequency or sleep shifts, check skin and perianal sites alongside the throat for hidden infection, and perform a neurological exam looking for choreiform movements or focal deficits.
                  </p>
                </div>
              </div>

              <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
                <div className="pl-2 space-y-1.5">
                  <h3 className="text-[#0c264d] font-bold text-base border-b border-gray-100 pb-1">
                    Targeted Strep Swabs vs. Isolated Antibody Titers
                  </h3>
                  <p className="text-sm text-slate-700 leading-relaxed text-left">
                    When pharyngitis, fever, or close household strep exposure is present, clinicians typically order a rapid strep test backed by a 48-hour throat culture. Because baseline antistreptolysin O (ASO) and anti-DNase B blood titers frequently remain elevated for months in healthy school-age children after ordinary infections, the 2025 American Academy of Pediatrics (AAP) Clinical Report advises against using isolated single-point strep titers to diagnose PANDAS.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">4</sup>
                  </p>
                </div>
              </div>

              <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
                <div className="pl-2 space-y-1.5">
                  <h3 className="text-[#0c264d] font-bold text-base border-b border-gray-100 pb-1">
                    Selective Neuroimaging, EEG &amp; Lumbar Puncture
                  </h3>
                  <p className="text-sm text-slate-700 leading-relaxed text-left">
                    Brain MRI, electroencephalography (EEG), and cerebrospinal fluid testing are generally reserved for clinical red flags—such as seizures, altered consciousness, memory loss, sustained dystonia, or focal neurological signs—where autoimmune encephalitis or central nervous system vasculitis must be excluded.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">4</sup>
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* SECTION 2: THE CUNNINGHAM PANEL / AUTOIMMUNE BRAIN PANEL (Gold Outer Card — Architectural Bento) */}
          <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              The Cunningham Panel (Autoimmune Brain Panel)
            </h2>

            <ImageWithFallback
              src="/images/pandas/pandas-diagnosis-workup-cunningham-panel.webp"
              alt="Diagram illustrating the five serum assays of the Cunningham Panel including dopamine D1 and D2L receptors, lysoganglioside GM1, tubulin, and CaMKII enzyme activation"
              className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#ffd166]"
            />

            <p className="text-sm text-slate-700 leading-relaxed text-left mb-6 max-w-3xl mx-auto">
              Families researching PANDAS and PANS online frequently encounter the <strong>Cunningham Panel</strong>, now marketed commercially by Moleculera Biosciences as the <strong>Autoimmune Brain Panel</strong>. Based on molecular mimicry research modeled on Sydenham chorea, the blood test measures four antineuronal IgG autoantibodies alongside one cell-stimulation assay in an effort to detect immune activity targeting basal ganglia pathways.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1, 3</sup>
            </p>

            {/* Architectural Bento — 5-Assay Breakdown */}
            <div className="max-w-5xl mx-auto space-y-4">
              {/* Dark Navy Spotlight Banner */}
              <div className="bg-[#0c264d] text-white rounded-xl px-5 py-3.5 shadow-sm flex flex-wrap items-center justify-between gap-3">
                <h3 className="font-bold text-base text-white">
                  What the Five Serum Assays Measure
                </h3>
                <span className="bg-[#ffd166] text-[#0c264d] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                  5-Assay Blood Panel
                </span>
              </div>

              {/* 4 IgG Autoantibody Targets (Even 50/50 Grid) + 1 Full-Width CaMKII Foundation Tile */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {/* Tile 1: Anti-D1R */}
                <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex flex-col">
                  <div className="bg-[#f4f4f4] px-5 py-3 border-b border-gray-200 flex items-center justify-between gap-2">
                    <span className="text-xs uppercase tracking-wider font-bold text-[#0c264d]">
                      ELISA IgG Assay
                    </span>
                    <span className="bg-[#0c264d] text-[#ffd166] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                      Receptor Target
                    </span>
                  </div>
                  <div className="p-5 flex-1">
                    <h4 className="text-[#0c264d] font-bold text-base mb-1.5">
                      Anti-Dopamine D1 Receptor (D1R)
                    </h4>
                    <p className="text-xs text-slate-700 leading-relaxed text-left">
                      Measures IgG autoantibodies binding dopamine D1 receptors concentrated in striatal circuits; marketed by the laboratory in connection with acute mood shifts, anxiety, and psychiatric symptoms.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1, 3</sup>
                    </p>
                  </div>
                </div>

                {/* Tile 2: Anti-D2LR */}
                <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex flex-col">
                  <div className="bg-[#f4f4f4] px-5 py-3 border-b border-gray-200 flex items-center justify-between gap-2">
                    <span className="text-xs uppercase tracking-wider font-bold text-[#0c264d]">
                      ELISA IgG Assay
                    </span>
                    <span className="bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                      Receptor Target
                    </span>
                  </div>
                  <div className="p-5 flex-1">
                    <h4 className="text-[#0c264d] font-bold text-base mb-1.5">
                      Anti-Dopamine D2L Receptor (D2LR)
                    </h4>
                    <p className="text-xs text-slate-700 leading-relaxed text-left">
                      Measures IgG binding the long isoform of dopamine D2 receptors involved in motor and behavioral braking; investigated for potential associations with hyperactivity, choreiform movements, irritability, and sleep disruption.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1, 3</sup>
                    </p>
                  </div>
                </div>

                {/* Tile 3: Anti-Lysoganglioside GM1 */}
                <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex flex-col">
                  <div className="bg-[#f4f4f4] px-5 py-3 border-b border-gray-200 flex items-center justify-between gap-2">
                    <span className="text-xs uppercase tracking-wider font-bold text-[#0c264d]">
                      ELISA IgG Assay
                    </span>
                    <span className="bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                      Membrane Target
                    </span>
                  </div>
                  <div className="p-5 flex-1">
                    <h4 className="text-[#0c264d] font-bold text-base mb-1.5">
                      Anti-Lysoganglioside GM1
                    </h4>
                    <p className="text-xs text-slate-700 leading-relaxed text-left">
                      Detects antibodies against neuronal cell-membrane gangliosides involved in signal transmission; studied in Sydenham chorea research and marketed around motor tics, joint or sensory discomfort, and sleep changes.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1, 3</sup>
                    </p>
                  </div>
                </div>

                {/* Tile 4: Anti-Tubulin */}
                <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex flex-col">
                  <div className="bg-[#f4f4f4] px-5 py-3 border-b border-gray-200 flex items-center justify-between gap-2">
                    <span className="text-xs uppercase tracking-wider font-bold text-[#0c264d]">
                      ELISA IgG Assay
                    </span>
                    <span className="bg-[#0c264d] text-[#ffd166] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                      Structural Target
                    </span>
                  </div>
                  <div className="p-5 flex-1">
                    <h4 className="text-[#0c264d] font-bold text-base mb-1.5">
                      Anti-Tubulin (β-Tubulin)
                    </h4>
                    <p className="text-xs text-slate-700 leading-relaxed text-left">
                      Measures antibodies binding abundant intracellular microtubule proteins inside neurons; marketed by the manufacturer in relation to obsessive-compulsive symptoms and cognitive fog.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1, 3</sup>
                    </p>
                  </div>
                </div>

                {/* Tile 5: Full-Width Foundation Tile — CaMKII */}
                <div className="lg:col-span-2 bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
                  <div className="bg-[#f4f4f4] px-5 py-3 border-b border-gray-200 flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs uppercase tracking-wider font-bold text-[#0c264d]">
                      Cell-Stimulation Bioassay
                    </span>
                    <span className="bg-[#0c264d] text-[#ffd166] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                      Functional Signaling
                    </span>
                  </div>
                  <div className="p-5">
                    <h4 className="text-[#0c264d] font-bold text-base mb-1.5">
                      CaMKII (Calcium/Calmodulin-Dependent Protein Kinase II) Activation
                    </h4>
                    <p className="text-xs text-slate-700 leading-relaxed text-left">
                      Rather than measuring a single antibody titer, this functional assay tests whether a patient&apos;s serum stimulates CaMKII enzyme activity in cultured human neuronal cells—a signaling cascade hypothesized to increase dopamine synthesis and release during post-infectious flares.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1, 3</sup>
                    </p>
                  </div>
                </div>
              </div>

              {/* Practical Logistics & Cost Callout — Bare Open High-Contrast Icon */}
              <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
                <div className="pl-2 flex items-center gap-3 mb-2">
                  <FlaskConical
                    className="w-6 h-6 text-[#0c264d] shrink-0"
                    color="#0c264d"
                    strokeWidth={2.25}
                  />
                  <h3 className="text-[#0c264d] font-bold text-base leading-snug">
                    Practical Logistics, Specimen Rules &amp; Out-of-Pocket Cost
                  </h3>
                </div>
                <p className="pl-2 text-xs text-slate-700 leading-relaxed text-left">
                  The panel is run exclusively by a single CLIA/CAP-accredited laboratory (Moleculera Biosciences), requires a clinician&apos;s order and blood collection in additive-free glass red-top tubes (no serum-separator gel), and typically carries substantial out-of-pocket costs (listed around $995 USD in the contiguous United States as of 2026) with variable or denied insurance coverage, in part because PANS and PANDAS lack a dedicated ICD-10 diagnostic code.
                </p>
              </div>
            </div>
          </section>

          {/* SECTION 3: SCIENTIFIC EVIDENCE, CONTROVERSY & 2025 AAP GUIDANCE (Navy Outer Card — Strictly Icon-Free 3D Accent Cards) */}
          <section className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              Clinical Evidence, Controversy &amp; 2025 AAP Guidance
            </h2>

            <p className="text-sm text-slate-700 leading-relaxed text-left mb-8 max-w-3xl mx-auto">
              Separating neuroimmune research hypotheses from commercial test performance helps families weigh why specialty opinions on the Cunningham Panel differ sharply.
            </p>

            <div className="space-y-4 max-w-5xl mx-auto">
              <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
                <div className="pl-2 space-y-1.5">
                  <h3 className="text-[#0c264d] font-bold text-base border-b border-gray-100 pb-1">
                    Independent Validation Concerns &amp; Healthy-Control Positives
                  </h3>
                  <p className="text-sm text-slate-700 leading-relaxed text-left">
                    In a 2017 Swedish evaluation of 53 patients with suspected PANS or PANDAS and healthy controls, Hesselmark and Bejerot reported individual assay sensitivities of 15% to 60%, specificities of 28% to 92%, low positive predictive values (17% to 40%), and insufficient test-retest reliability, with most healthy controls returning at least one elevated result.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup> A 2019 follow-up analysis similarly found that CaMKII levels did not distinguish confirmed PANS participants from non-PANS peers and recommended restricting the panel to research settings.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup>
                  </p>
                </div>
              </div>

              <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
                <div className="pl-2 space-y-1.5">
                  <h3 className="text-[#0c264d] font-bold text-base border-b border-gray-100 pb-1">
                    Manufacturer Rebuttal &amp; Retrospective Pre/Post Study
                  </h3>
                  <p className="text-sm text-slate-700 leading-relaxed text-left">
                    Moleculera Biosciences contested the Swedish studies on specimen-handling grounds, noting that samples were collected in plastic serum-separator gel (&ldquo;Gold Top&rdquo;) tubes rather than additive-free glass tubes and included mixed-age controls. In 2020, a manufacturer-led retrospective review of 58 already-diagnosed patients with paired pre- and post-treatment panels reported 88% sensitivity and 83% specificity for tracking whether antibody shifts paralleled symptom changes—though independent reviewers note that without healthy or psychiatric control groups, retrospective symptom tracking does not establish diagnostic accuracy.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup>
                  </p>
                </div>
              </div>

              <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
                <div className="pl-2 space-y-1.5">
                  <h3 className="text-[#0c264d] font-bold text-base border-b border-gray-100 pb-1">
                    2025 American Academy of Pediatrics (AAP) Recommendation
                  </h3>
                  <p className="text-sm text-slate-700 leading-relaxed text-left">
                    In its March 2025 Clinical Report on PANS, the American Academy of Pediatrics recommends <strong>against</strong> ordering the Cunningham (autoantibody) panel for clinical diagnosis due to low specificity and high false-positive rates in healthy children.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">4</sup> Pediatric consensus emphasizes that a positive panel does not confirm PANDAS/PANS, a negative panel does not rule out clinical distress, and families should not delay proven behavioral, psychiatric, and school accommodations while pursuing commercial biomarker tests.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* BOTTOM BACK BUTTON */}
          <div className="mt-8 mb-12 flex justify-end w-full clear-both">
            <button
              type="button"
              onClick={() => setCurrentArticle?.('pandas')}
              className="bg-[#ffd166] hover:bg-[#0c264d] text-[#0c264d] hover:text-white font-normal py-3 px-6 rounded-lg transition-colors duration-200 flex items-center gap-2 whitespace-nowrap shrink-0 shadow-sm text-sm"
            >
              <span className="text-xl">←</span>
              Back to All About PANDAS
            </button>
          </div>

          {/* ===== REFERENCES SECTION (TAB 2) ===== */}
          <div className="clear-both mt-16 font-spartan">
            <h3 className="font-bold mb-5 text-xl text-[#0c264d]">References</h3>

            {/* CITED STUDIES: GREEN */}
            <div className="mb-6">
              <h4 className="text-sm uppercase tracking-wider text-[#10b981] font-bold mb-3 border-b border-[#10b981] border-opacity-20 pb-1">
                Cited Studies &amp; Statistics
              </h4>
              <div className="text-xs space-y-3 text-slate-600 leading-relaxed text-left" style={{ textIndent: 0 }}>
                <p>1. Hesselmark, E., &amp; Bejerot, S. (2017). Biomarkers for diagnosis of pediatric acute neuropsychiatric syndrome (PANS)—sensitivity and specificity of the Cunningham Panel. <i>Journal of Neuroimmunology</i>.</p>
                <p>2. Bejerot, S., Klang, A., &amp; Hesselmark, E. (2019). The Cunningham Panel: Concerns remain. <i>Translational Psychiatry</i>.</p>
                <p>3. Shimasaki, C., Frye, R. E., Trifiletti, R., et al. (2020). Evaluation of the Cunningham Panel in pediatric autoimmune neuropsychiatric disorder associated with streptococcal infection (PANDAS) and pediatric acute-onset neuropsychiatric syndrome (PANS): Changes in antineuronal antibody titers parallel changes in patient symptoms. <i>Journal of Neuroimmunology</i>.</p>
                <p>4. American Academy of Pediatrics Board of Directors. (2025). Pediatric acute-onset neuropsychiatric syndrome (PANS): Clinical report. <i>Pediatrics</i>.</p>
              </div>
            </div>

            {/* BACKGROUND SOURCES: CYAN */}
            <div>
              <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
                Background Sources
              </h4>
              <ul className="list-none text-xs space-y-3 text-slate-600 leading-relaxed text-left p-0 m-0" style={{ textIndent: 0 }}>
                <li>Chang, K., Frankovich, J., Cooperstock, M., et al. (2015). Clinical evaluation of youth with pediatric acute-onset neuropsychiatric syndrome (PANS): Recommendations from the 2013 PANS Consensus Conference. <i>Journal of Child and Adolescent Psychopharmacology</i>.</li>
                <li>Prato, A., Gulisano, M., Scerbo, M., et al. (2021). Diagnostic approach to pediatric autoimmune neuropsychiatric disorders associated with streptococcal infections (PANDAS): A narrative review of literature data. <i>Frontiers in Pediatrics</i>.</li>
                <li>Singer, H. S., Gilbert, D. L., Wolf, D. S., Mink, J. W., &amp; Kurlan, R. (2012). Moving from PANDAS to CANS. <i>The Journal of Pediatrics</i>.</li>
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* =====================================================================
          TAB 3: DIFFERENTIAL & MISDIAGNOSES (Gold #ffd166 + Canva Slate #576d8e)
      ===================================================================== */}
      {activeTab === 'misdiagnoses' && (
        <div className="space-y-8">
          {/* SECTION 1: MEDICAL & NEUROLOGICAL RULE-OUTS (Gold Outer Card — Wide Horizontal Blocks) */}
          <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              Differential Diagnosis: Medical &amp; Neurological Rule-Outs
            </h2>

            <ImageWithFallback
              src="/images/pandas/pandas-diagnosis-misdiagnoses-1.webp"
              alt="Medical chart distinguishing between overlapping psychiatric conditions"
              className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#ffd166]"
            />

            <p className="text-sm text-slate-700 leading-relaxed text-left mb-8 max-w-3xl mx-auto">
              Because PANDAS and PANS remain diagnoses of exclusion, clinicians carefully evaluate other medical and neurological conditions capable of producing abrupt behavioral, motor, or obsessive-compulsive changes.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup>
            </p>

            <div className="space-y-4 max-w-5xl mx-auto">
              {/* Block 1: Standard Double-Ring Badge (Slate + Gold) */}
              <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
                <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#576d8e]"></div>
                <div className="w-10 h-10 rounded-full bg-[#576d8e] text-[#ffd166] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166] mt-0.5">
                  <Stethoscope className="w-5 h-5 text-[#ffd166]" color="#ffd166" strokeWidth={2.25} />
                </div>
                <div className="pr-2 flex-1">
                  <h3 className="text-[#0c264d] font-bold text-base mb-1">
                    Sydenham Chorea &amp; Acute Rheumatic Fever
                  </h3>
                  <p className="text-sm text-slate-700 leading-relaxed text-left">
                    Sydenham chorea is a classic post-streptococcal autoimmune movement disorder that can also present with sudden OCD and emotional lability, but features continuous, irregular involuntary movements, muscle weakness, and potential cardiac valve involvement requiring prompt medical workup.
                  </p>
                </div>
              </div>

              {/* Block 2: Inverted Twin Double-Ring Badge (Gold + Slate, Explicit Navy Icon) */}
              <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
                <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
                <div className="w-10 h-10 rounded-full bg-[#ffd166] text-[#0c264d] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#576d8e] mt-0.5">
                  <ShieldAlert className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
                </div>
                <div className="pr-2 flex-1">
                  <h3 className="text-[#0c264d] font-bold text-base mb-1">
                    Autoimmune Encephalitis &amp; Systemic Autoimmunity
                  </h3>
                  <p className="text-sm text-slate-700 leading-relaxed text-left">
                    Conditions such as anti-NMDA receptor encephalitis or neuropsychiatric lupus can begin with abrupt anxiety, agitation, or sleep loss, typically accompanied by warning signs like seizures, confusion, speech loss, or abnormal EEG/MRI findings.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup>
                  </p>
                </div>
              </div>

              {/* Block 3: Standard Clean Rounded-Square Badge (Slate + Gold) */}
              <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
                <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#576d8e]"></div>
                <div className="w-10 h-10 rounded-lg bg-[#576d8e] text-[#ffd166] flex items-center justify-center shrink-0 shadow-sm mt-0.5">
                  <AlertTriangle className="w-5 h-5 text-[#ffd166]" color="#ffd166" strokeWidth={2.25} />
                </div>
                <div className="pr-2 flex-1">
                  <h3 className="text-[#0c264d] font-bold text-base mb-1">
                    Endocrine, Seizure &amp; Medication-Related Triggers
                  </h3>
                  <p className="text-sm text-slate-700 leading-relaxed text-left">
                    Acute thyroid dysfunction, focal seizures, acute sensory/medical pain, or behavioral activation from medications and substances can trigger sudden restlessness, panic, or tic-like episodes that warrant targeted screening.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* SECTION 2: TWO-WAY DIAGNOSTIC FRICTION (Canva Slate Outer Card — Broadsheet Monograph) */}
          <section className="bg-[#576d8e]/15 border-2 border-[#576d8e] rounded-xl p-6 shadow-sm flow-root">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              Two-Way Diagnostic Friction: Missed Flares vs. Over-Attribution
            </h2>

            <p className="text-sm text-slate-700 leading-relaxed text-left mb-6 max-w-3xl mx-auto">
              Diagnostic errors around PANDAS happen in both directions—making careful timeline documentation and multidisciplinary psychiatric-pediatric collaboration protective for children and families.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1, 3</sup>
            </p>

            <div className="max-w-5xl mx-auto space-y-4">
              <div className="bg-[#576d8e] text-white rounded-xl px-5 py-3.5 shadow-sm flex flex-wrap items-center justify-between gap-3">
                <h3 className="font-bold text-base text-white">
                  Balancing Both Sides of Differential Accuracy
                </h3>
                <span className="bg-[#ffd166] text-[#0c264d] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                  Clinical Nuance
                </span>
              </div>

              <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-gray-200">
                <div className="p-6 border-t-2 border-[#576d8e] min-w-0 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-gray-100">
                    <h4 className="text-[#0c264d] font-bold text-base">
                      When Abrupt Flares Are Missed
                    </h4>
                    <span className="bg-[#576d8e] text-white text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                      Under-Recognition
                    </span>
                  </div>
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    Children experiencing an explosive 24-to-72-hour onset of contamination terror, ARFID-like food refusal, urinary urgency, and handwriting deterioration are sometimes viewed solely through the lens of gradual-onset OCD, Tourette syndrome, ADHD, or Oppositional Defiant Disorder (ODD). Missing the acute onset pattern can leave an active strep infection untreated or lead to overly rapid SSRI titration that heightens agitation during acute flares.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup>
                  </p>
                </div>

                <div className="p-6 border-t-2 border-[#ffd166] min-w-0 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-gray-100">
                    <h4 className="text-[#0c264d] font-bold text-base">
                      When Gradual Profiles Are Over-Attributed
                    </h4>
                    <span className="bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                      Misattribution Risk
                    </span>
                  </div>
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    Conversely, specialty clinic comparisons have found that many children diagnosed with PANDAS in community settings did not meet the five operational criteria—often receiving prolonged, unwarranted antibiotic courses based on a single elevated strep titer.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup> Over-relying on unvalidated blood panels can delay gold-standard cognitive-behavioral therapy (ERP), sensory/school accommodations, and neurodiversity-affirming support.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2, 3</sup>
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* BOTTOM BACK BUTTON */}
          <div className="mt-8 mb-12 flex justify-end w-full clear-both">
            <button
              type="button"
              onClick={() => setCurrentArticle?.('pandas')}
              className="bg-[#ffd166] hover:bg-[#0c264d] text-[#0c264d] hover:text-white font-normal py-3 px-6 rounded-lg transition-colors duration-200 flex items-center gap-2 whitespace-nowrap shrink-0 shadow-sm text-sm"
            >
              <span className="text-xl">←</span>
              Back to All About PANDAS
            </button>
          </div>

          {/* ===== REFERENCES SECTION (TAB 3) ===== */}
          <div className="clear-both mt-16 font-spartan">
            <h3 className="font-bold mb-5 text-xl text-[#0c264d]">References</h3>

            {/* CITED STUDIES: GREEN */}
            <div className="mb-6">
              <h4 className="text-sm uppercase tracking-wider text-[#10b981] font-bold mb-3 border-b border-[#10b981] border-opacity-20 pb-1">
                Cited Studies &amp; Statistics
              </h4>
              <div className="text-xs space-y-3 text-slate-600 leading-relaxed text-left" style={{ textIndent: 0 }}>
                <p>1. Gabbay, V., Coffey, B. J., Babb, J. S., et al. (2008). Pediatric autoimmune neuropsychiatric disorders associated with Streptococcus: Comparison of diagnosis and treatment in the community and at a specialty clinic. <i>Pediatrics</i>.</p>
                <p>2. Thienemann, M., Murphy, T., Leckman, J., et al. (2017). Clinical management of pediatric acute-onset neuropsychiatric syndrome: Part I—psychiatric and behavioral interventions. <i>Journal of the American Academy of Child and Adolescent Psychiatry</i>.</p>
                <p>3. American Academy of Pediatrics Board of Directors. (2025). Pediatric acute-onset neuropsychiatric syndrome (PANS): Clinical report. <i>Pediatrics</i>.</p>
              </div>
            </div>

            {/* BACKGROUND SOURCES: CYAN */}
            <div>
              <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
                Background Sources
              </h4>
              <ul className="list-none text-xs space-y-3 text-slate-600 leading-relaxed text-left p-0 m-0" style={{ textIndent: 0 }}>
                <li>American Psychiatric Association. (2022). <i>Diagnostic and Statistical Manual of Mental Disorders</i> (5th ed., text rev.). American Psychiatric Publishing.</li>
                <li>Kurlan, R., &amp; Kaplan, E. L. (2004). The pediatric autoimmune neuropsychiatric disorders associated with streptococcal infection (PANDAS) etiology for tics and obsessive-compulsive symptoms: Hypothesis or entity? Practical considerations for the clinician. <i>Pediatrics</i>.</li>
                <li>Singer, H. S., Gilbert, D. L., Wolf, D. S., Mink, J. W., &amp; Kurlan, R. (2012). Moving from PANDAS to CANS. <i>The Journal of Pediatrics</i>.</li>
              </ul>
            </div>
          </div>
        </div>
      )}
    </article>
  );
}