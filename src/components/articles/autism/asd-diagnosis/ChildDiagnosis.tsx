import { Clock, ClipboardCheck, ListChecks } from 'lucide-react';
import { ImageWithFallback } from '../../../../components/figma/ImageWithFallback';

interface ChildDiagnosisProps {
  setCurrentArticle?: (article: string) => void;
}

export function ChildDiagnosis({ setCurrentArticle }: ChildDiagnosisProps) {
  return (
    <article className="space-y-8 text-[#0c264d] font-spartan max-w-full w-full min-w-0">
      {/* ==========================================
          SECTION 1: EARLY IDENTIFICATION & ASSESSMENT (Navy #0c264d — Icon-Free 3D Accent Card)
      ========================================== */}
      <section className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Early Identification & Assessment
        </h2>

        <ImageWithFallback
          src="/images/autism/autism-diagnosis-DiagProctab-checkmark-gold.webp"
          alt="Diagnostic Process Graphic with gold infinity and clipboard"
          className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#0c264d] bg-white"
        />

        <div className="max-w-4xl mx-auto bg-white p-6 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
          <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
          <div className="pl-2">
            <p className="text-sm text-slate-700 leading-relaxed">
              Diagnosing autism in children relies heavily on observational play, assessing early developmental milestones, and gathering behavioral history from parents and caregivers. Early diagnosis enables earlier access to support and services, which can significantly impact outcomes.
            </p>
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION 2: SCREENING & EVALUATION PATHWAYS (Gold #ffd166 — Starting Point -> 2 Parallel Paths)
      ========================================== */}
      <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-3 text-2xl text-center">
          Screening & Evaluation Pathways
        </h2>
        <p className="mb-8 text-sm text-slate-700 leading-relaxed text-center max-w-3xl mx-auto">
          Pediatric autism identification typically begins with brief developmental screening. When screening flags concerns, families usually move into either a focused developmental-behavioral evaluation or a broader multidisciplinary team evaluation depending on the child's needs.
        </p>

        <div className="max-w-5xl mx-auto space-y-5">
          {/* STARTING POINT: INITIAL SCREENING */}
          <div className="bg-white rounded-xl border border-[#0c264d]/20 shadow-sm overflow-hidden">
            <div className="bg-[#0c264d] text-white px-5 py-3 flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-block bg-[#ffd166] text-[#0c264d] text-xs uppercase tracking-wider font-bold px-2.5 py-0.5 rounded">
                  Starting Point
                </span>
                <h3 className="font-bold text-base text-white">
                  Initial Screening
                </h3>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#ffd166]">
                <Clock className="w-3.5 h-3.5 text-[#ffd166]" color="#ffd166" strokeWidth={2.25} />
                Brief (10-20 min)
              </span>
            </div>

            <div className="p-5 sm:p-6">
              <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2.5 leading-relaxed">
                <li>
                  General screening at 9, 18, 24 or 30 months<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup>
                </li>
                <li>
                  Autism-specific screening at 18 and 24 months
                </li>
                <li>
                  M-CHAT-R/F and parent questionnaires
                </li>
              </ul>
            </div>
          </div>

          {/* BRANCH CONNECTOR LABEL */}
          <div className="flex items-center justify-center gap-3 py-1">
            <div className="h-px bg-[#0c264d]/25 flex-1 max-w-24"></div>
            <span className="text-xs uppercase tracking-wider font-bold text-[#0c264d] bg-white px-4 py-1.5 rounded-full border border-[#0c264d]/20 shadow-sm text-center">
              If Screening Raises Concerns · Two Diagnostic Paths
            </span>
            <div className="h-px bg-[#0c264d]/25 flex-1 max-w-24"></div>
          </div>

          {/* TWO PARALLEL EVALUATION PATHS (NOT A MANDATORY 2 -> 3 SEQUENCE) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-stretch">
            {/* Path A: Developmental-Behavioral Evaluation */}
            <div className="bg-white rounded-xl border border-[#0c264d]/20 shadow-sm overflow-hidden flex flex-col">
              <div className="bg-[#f4f4f4] px-5 py-3.5 border-b border-[#0c264d]/15 flex flex-wrap items-center justify-between gap-2">
                <span className="inline-block bg-[#0c264d] text-[#ffd166] text-xs uppercase tracking-wider font-bold px-2.5 py-0.5 rounded">
                  Focused Clinical Path
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0c264d]">
                  <Clock className="w-3.5 h-3.5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
                  Several hours across visits
                </span>
              </div>

              <div className="p-5 sm:p-6 flex-1 flex flex-col space-y-3">
                <h3 className="font-bold text-[#0c264d] text-lg">
                  Developmental-Behavioral Evaluation
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Often sufficient on its own for a clear diagnosis when conducted by a qualified specialist.
                </p>
                <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2.5 leading-relaxed flex-1">
                  <li>Detailed parent interview about milestones</li>
                  <li>Direct observation in various settings</li>
                  <li>Standardized assessment tools</li>
                </ul>
              </div>
            </div>

            {/* Path B: Comprehensive Evaluation */}
            <div className="bg-white rounded-xl border border-[#0c264d]/20 shadow-sm overflow-hidden flex flex-col">
              <div className="bg-[#f4f4f4] px-5 py-3.5 border-b border-[#0c264d]/15 flex flex-wrap items-center justify-between gap-2">
                <span className="inline-block bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 text-xs uppercase tracking-wider font-bold px-2.5 py-0.5 rounded">
                  Expanded Team Path · When Needed
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0c264d]">
                  <Clock className="w-3.5 h-3.5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
                  Multi-session, weeks to months
                </span>
              </div>

              <div className="p-5 sm:p-6 flex-1 flex flex-col space-y-3">
                <h3 className="font-bold text-[#0c264d] text-lg">
                  Comprehensive Evaluation
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Typically used for complex profiles, co-occurring conditions, or detailed school and therapy planning.
                </p>
                <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2.5 leading-relaxed flex-1">
                  <li>Multidisciplinary team approach</li>
                  <li>Multiple settings (clinic, school, home)</li>
                  <li>Collateral info from parents, teachers</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION 3: GOLD STANDARD PEDIATRIC INSTRUMENTS (Navy #0c264d — Icon-Free 3D Accent Cards)
      ========================================== */}
      <section className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Gold Standard Pediatric Instruments
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-5xl mx-auto">
          {/* ADOS-2 */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden flex flex-col">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="pl-2 space-y-4 flex-1">
              <div className="border-b border-gray-100 pb-3">
                <h3 className="text-[#0c264d] font-bold text-lg">ADOS-2</h3>
                <p className="text-xs text-slate-600 font-bold mt-0.5">
                  Autism Diagnostic Observation Schedule
                </p>
              </div>

              <div className="bg-[#f4f4f4]/70 rounded-lg p-4 border border-gray-200 space-y-2.5 text-xs text-slate-700 leading-relaxed">
                <p>
                  <strong className="text-[#0c264d]">Type:</strong> Direct observation
                </p>
                <p>
                  <strong className="text-[#0c264d]">Method:</strong> Semi-structured play and interaction tasks
                </p>
                <p>
                  <strong className="text-[#0c264d]">Note:</strong> Most widely used observational assessment<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup>
                </p>
              </div>
            </div>
          </div>

          {/* ADI-R */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden flex flex-col">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
            <div className="pl-2 space-y-4 flex-1">
              <div className="border-b border-gray-100 pb-3">
                <h3 className="text-[#0c264d] font-bold text-lg">ADI-R</h3>
                <p className="text-xs text-slate-600 font-bold mt-0.5">
                  Autism Diagnostic Interview-Revised
                </p>
              </div>

              <div className="bg-[#f4f4f4]/70 rounded-lg p-4 border border-gray-200 space-y-2.5 text-xs text-slate-700 leading-relaxed">
                <p>
                  <strong className="text-[#0c264d]">Type:</strong> Parent or caregiver interview
                </p>
                <p>
                  <strong className="text-[#0c264d]">Method:</strong> In-depth questions about behavior
                </p>
                <p>
                  <strong className="text-[#0c264d]">Note:</strong> Comprehensive developmental history
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION 4: SCREENING TOOLS (Gold #ffd166 — Wide Blocks with Inverted Square Badges)
      ========================================== */}
      <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Screening Tools
        </h2>

        <div className="max-w-5xl mx-auto space-y-4">
          {/* CARS-2 — Standard Navy Square Badge */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="w-10 h-10 rounded-lg bg-[#0c264d] text-[#ffd166] flex items-center justify-center shrink-0 shadow-sm mt-0.5">
              <ClipboardCheck className="w-5 h-5 text-[#ffd166]" color="#ffd166" strokeWidth={2.25} />
            </div>
            <div className="pr-2 flex-1">
              <div className="flex flex-wrap items-baseline gap-2 mb-1">
                <h3 className="text-[#0c264d] font-bold text-base">CARS-2</h3>
                <span className="text-xs font-bold text-slate-600">
                  Childhood Autism Rating Scale
                </span>
              </div>
              <p className="text-sm text-slate-700 leading-relaxed">
                Brief rating scale based on observation covering imitation, emotional response, and object use.
              </p>
            </div>
          </div>

          {/* M-CHAT-R/F — Inverted Gold Square Badge (Explicit Navy Icon) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
            <div className="w-10 h-10 rounded-lg bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 flex items-center justify-center shrink-0 shadow-sm mt-0.5">
              <ListChecks className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
            </div>
            <div className="pr-2 flex-1">
              <div className="flex flex-wrap items-baseline gap-2 mb-1">
                <h3 className="text-[#0c264d] font-bold text-base">M-CHAT-R/F</h3>
                <span className="text-xs font-bold text-slate-600">
                  Modified Checklist for Autism in Toddlers
                </span>
              </div>
              <p className="text-sm text-slate-700 leading-relaxed">
                Free screening tool for toddlers (16-30 months). Parent questionnaire with follow-up interview.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* BOTTOM BACK BUTTON (Immediately Before References) */}
      <div className="mt-8 mb-12 flex justify-end w-full clear-both">
        <button
          type="button"
          onClick={() => setCurrentArticle?.('autism')}
          className="bg-[#ffd166] hover:bg-[#0c264d] text-[#0c264d] hover:text-white font-normal py-3 px-6 rounded-lg transition-colors duration-200 flex items-center gap-2 whitespace-nowrap shrink-0 shadow-sm"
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
            Cited Studies & Statistics
          </h4>
          <div
            className="text-xs space-y-3 text-slate-600 leading-relaxed"
            style={{ textIndent: 0 }}
          >
            <p>
              1. Zwaigenbaum, L., et al. (2015). Early identification and interventions for autism spectrum disorder. <i>Pediatrics</i>.
            </p>
            <p>
              2. Lord, C., et al. (2012). <i>Autism Diagnostic Observation Schedule, Second Edition (ADOS-2)</i>. Western Psychological Services.
            </p>
          </div>
        </div>

        {/* BACKGROUND SOURCES: CYAN */}
        <div>
          <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
            Background Sources
          </h4>
          <ul
            className="list-none text-xs space-y-3 text-slate-600 leading-relaxed p-0 m-0"
            style={{ textIndent: 0 }}
          >
            <li>
              American Psychiatric Association. (2022). <i>Diagnostic and Statistical Manual of Mental Disorders</i> (5th ed., text rev.). American Psychiatric Publishing.
            </li>
          </ul>
        </div>
      </div>
    </article>
  );
}