import { useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ADHDMedicationComparison } from '../../infographics/ADHDMedicationComparison';
import { ImageWithFallback } from '../../figma/ImageWithFallback';

interface ADHDSupportProps {
  setCurrentArticle?: (article: string) => void;
  initialTab?: string;
}

interface SupportTabProps {
  setCurrentArticle?: (article: string) => void;
}

// ---------------------------------------------------------
// SUB-COMPONENTS (Moved outside to prevent re-renders)
// ---------------------------------------------------------

function OverviewContent({ setCurrentArticle }: SupportTabProps) {
  return (
    <div className="space-y-8 animate-fadeIn">
      {/* ==========================================
          SECTION 1: COMPREHENSIVE TREATMENT APPROACHES (Cyan #2abcd4 + Gold #ffd166)
      ========================================== */}
      <section className="bg-[#2abcd4]/20 border-2 border-[#2abcd4] rounded-xl p-6 shadow-sm flow-root">
        <p className="text-xs uppercase tracking-wider text-[#0c264d] font-bold text-center mb-1">
          Overview & Approach
        </p>
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Comprehensive Treatment Approaches
        </h2>

        <ImageWithFallback
          src="/images/adhd/adhd-support-overview-gray-happy-sad-brain.webp"
          alt="ADHD treatment and support overview"
          className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#2abcd4]"
        />

        {/* 2-Column Editorial Hairline Sheet */}
        <div className="max-w-5xl mx-auto bg-white rounded-xl border border-[#0c264d]/15 shadow-sm overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-[#0c264d]/15">
            <div className="bg-white p-6 space-y-3">
              <span className="inline-block text-xs uppercase tracking-wider font-bold px-4 py-1.5 rounded-full bg-[#2abcd4] text-[#0c264d]">
                01 · Individualized Care
              </span>
              <p className="text-sm text-slate-700 leading-relaxed">
                ADHD is now understood as a chronic, life-course persistent disorder requiring ongoing, integrated treatment across development. Effective ADHD management typically involves a multimodal approach combining several treatment strategies. There is no one-size-fits-all solution; the best treatment plan is individualized based on age, symptom severity, co-occurring conditions, personal preferences, and life circumstances.
              </p>
            </div>

            <div className="bg-white p-6 space-y-3">
              <span className="inline-block text-xs uppercase tracking-wider font-bold px-4 py-1.5 rounded-full bg-[#ffd166] text-[#0c264d]">
                02 · Combined Evidence
              </span>
              <p className="text-sm text-slate-700 leading-relaxed">
                The most effective treatment plans often include medication, behavioral interventions, educational or workplace accommodations, lifestyle modifications, and support systems. Research consistently shows that combination treatments are more effective than any single intervention alone. The landmark MTA study demonstrated that combined medication and behavioral treatment produced the best outcomes for children with ADHD.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1, 2</sup>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION 2: TREATMENT SEQUENCING (Gold #ffd166 + Cyan #2abcd4)
      ========================================== */}
      <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Treatment Sequencing
        </h2>

        <ImageWithFallback
          src="/images/adhd/adhd-support-overview-charts-running.webp"
          alt="Treatment approach charts and outcomes"
          className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#ffd166]"
        />

        <div className="max-w-5xl mx-auto bg-white rounded-xl p-6 border border-[#0c264d]/15 shadow-sm space-y-3">
          <span className="inline-block text-xs uppercase tracking-wider font-bold px-4 py-1.5 rounded-full bg-[#ffd166] text-[#0c264d]">
            Adaptive Starting Points
          </span>
          <p className="text-sm text-slate-700 leading-relaxed">
            Recent research on treatment sequencing suggests that starting with behavioral interventions first may be more effective and cost less than medication-first approaches, particularly for reducing classroom discipline referrals and disruptive behaviors.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup> However, the optimal treatment sequence depends on individual circumstances, severity of symptoms, and treatment response. Many individuals benefit from combining both medication and behavioral interventions from the outset.
          </p>
        </div>
      </section>

      {/* ==========================================
          SECTION 3: ACCESS TO EVIDENCE-BASED TREATMENT (Cyan #2abcd4 + Gold #ffd166)
      ========================================== */}
      <section className="bg-[#2abcd4]/20 border-2 border-[#2abcd4] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Access to Evidence-Based Treatment
        </h2>

        <ImageWithFallback
          src="/images/adhd/adhd-support-overview-pills-scattered.webp"
          alt="Overview of medication and treatment options"
          className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#2abcd4]"
        />

        <div className="max-w-5xl mx-auto space-y-5">
          {/* Typographic Stat Ribbon */}
          <div className="bg-white rounded-xl border border-[#0c264d]/15 shadow-sm overflow-hidden">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-[#0c264d]/15">
              <div className="bg-white p-5 text-center">
                <div className="text-3xl font-bold text-[#0c264d] tracking-tight">
                  31%
                </div>
                <div className="text-[11px] uppercase tracking-wider font-bold text-[#0c264d]/70 mt-1">
                  Families Receiving Behavioral Parent Training
                </div>
              </div>
              <div className="bg-[#ffd166]/20 p-5 text-center">
                <div className="text-3xl font-bold text-[#0c264d] tracking-tight">
                  32%
                </div>
                <div className="text-[11px] uppercase tracking-wider font-bold text-[#0c264d]/70 mt-1">
                  Families Receiving Classroom Management Support
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 border border-[#0c264d]/15 shadow-sm space-y-3">
            <span className="inline-block text-xs uppercase tracking-wider font-bold px-4 py-1.5 rounded-full bg-[#2abcd4]/20 text-[#0c264d]">
              Research-to-Practice Gap
            </span>
            <p className="text-sm text-slate-700 leading-relaxed">
              Despite strong evidence supporting psychosocial interventions, there is a significant gap between research and practice. Recent data indicates that only 31% of families of children with ADHD receive behavioral parent training, and just 32% receive behavioral classroom management interventions.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">4, 5</sup> Barriers include workforce shortages, lack of available providers trained in evidence-based approaches, and practical challenges such as transportation, childcare, and scheduling conflicts.
            </p>
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION 4: MULTIMODAL ADHD TREATMENT APPROACH (Gold #ffd166 + Cyan #2abcd4)
      ========================================== */}
      <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-3 text-2xl text-center">
          Multimodal ADHD Treatment Approach
        </h2>
        <p className="text-sm text-slate-700 leading-relaxed text-center max-w-3xl mx-auto mb-8">
          Research shows combination treatments are more effective than any single intervention alone.
        </p>

        {/* 6-Cell Multimodal Hairline Ledger */}
        <div className="max-w-5xl mx-auto bg-white rounded-xl border border-[#0c264d]/15 shadow-sm overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-[#0c264d]/15">
            <div className="bg-white p-6 space-y-3">
              <span className="inline-block text-xs uppercase tracking-wider font-bold px-4 py-1.5 rounded-full bg-[#2abcd4] text-[#0c264d]">
                01 · Medical
              </span>
              <h3 className="text-[#0c264d] font-bold text-base">Medication</h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                Stimulant and non-stimulant options to improve focus and reduce ADHD symptoms
              </p>
              <ul className="list-disc ml-5 text-xs space-y-1.5 text-slate-700 leading-relaxed">
                <li>First-line treatment for moderate to severe symptoms</li>
                <li>Individualized dosing and monitoring</li>
              </ul>
            </div>

            <div className="bg-white p-6 space-y-3">
              <span className="inline-block text-xs uppercase tracking-wider font-bold px-4 py-1.5 rounded-full bg-[#ffd166] text-[#0c264d]">
                02 · Therapy
              </span>
              <h3 className="text-[#0c264d] font-bold text-base">
                Behavioral Interventions
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                Therapy, CBT, coaching, and skill development strategies
              </p>
              <ul className="list-disc ml-5 text-xs space-y-1.5 text-slate-700 leading-relaxed">
                <li>Cognitive Behavioral Therapy (CBT)</li>
                <li>Parent training & executive function coaching</li>
              </ul>
            </div>

            <div className="bg-white p-6 space-y-3">
              <span className="inline-block text-xs uppercase tracking-wider font-bold px-4 py-1.5 rounded-full bg-[#2abcd4]/20 text-[#0c264d]">
                03 · Accommodations
              </span>
              <h3 className="text-[#0c264d] font-bold text-base">
                Educational & Workplace
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                IEP/504 plans and reasonable workplace accommodations
              </p>
              <ul className="list-disc ml-5 text-xs space-y-1.5 text-slate-700 leading-relaxed">
                <li>School-based support and modifications</li>
                <li>Environmental adaptations</li>
              </ul>
            </div>

            <div className="bg-white p-6 space-y-3">
              <span className="inline-block text-xs uppercase tracking-wider font-bold px-4 py-1.5 rounded-full bg-[#ffd166] text-[#0c264d]">
                04 · Daily Health
              </span>
              <h3 className="text-[#0c264d] font-bold text-base">
                Lifestyle Modifications
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                Exercise, sleep, nutrition, mindfulness, and stress management
              </p>
              <ul className="list-disc ml-5 text-xs space-y-1.5 text-slate-700 leading-relaxed">
                <li>Regular physical exercise & sleep hygiene</li>
                <li>Balanced nutrition and hydration</li>
              </ul>
            </div>

            <div className="bg-white p-6 space-y-3">
              <span className="inline-block text-xs uppercase tracking-wider font-bold px-4 py-1.5 rounded-full bg-[#2abcd4] text-[#0c264d]">
                05 · Community
              </span>
              <h3 className="text-[#0c264d] font-bold text-base">
                Support Systems
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                Family, friends, support groups, and community resources
              </p>
              <ul className="list-disc ml-5 text-xs space-y-1.5 text-slate-700 leading-relaxed">
                <li>Family education and involvement</li>
                <li>Peer support groups & advocacy</li>
              </ul>
            </div>

            <div className="bg-white p-6 space-y-3">
              <span className="inline-block text-xs uppercase tracking-wider font-bold px-4 py-1.5 rounded-full bg-[#ffd166] text-[#0c264d]">
                06 · Systems
              </span>
              <h3 className="text-[#0c264d] font-bold text-base">
                Self-Management Tools
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                Organizational systems, time management, and productivity strategies
              </p>
              <ul className="list-disc ml-5 text-xs space-y-1.5 text-slate-700 leading-relaxed">
                <li>Digital and physical planning tools</li>
                <li>Routine and structure building</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* BOTTOM BACK BUTTON (Immediately Before References) */}
      <div className="mt-8 mb-12 flex justify-end w-full clear-both">
        <button
          type="button"
          onClick={() => setCurrentArticle?.('adhd')}
          className="bg-[#ffd166] hover:bg-[#0c264d] text-[#0c264d] hover:text-white font-normal py-3 px-6 rounded-lg transition-colors duration-200 flex items-center gap-2 whitespace-nowrap shrink-0 shadow-sm"
        >
          <span className="text-xl">←</span>
          All About ADHD
        </button>
      </div>

      {/* ===== REFERENCES SECTION ===== */}
      <div className="clear-both mt-16 font-spartan">
        <h3 className="font-bold mb-5 text-xl text-[#0c264d]">References</h3>

        <div className="mb-6">
          <h4 className="text-sm uppercase tracking-wider text-[#10b981] font-bold mb-3 border-b border-[#10b981] border-opacity-20 pb-1">
            Cited Studies & Statistics
          </h4>
          <div
            className="text-xs space-y-3 text-slate-600 leading-relaxed"
            style={{ textIndent: 0 }}
          >
            <p>
              1. MTA Cooperative Group. (1999). A 14-month randomized clinical trial of treatment strategies for attention-deficit/hyperactivity disorder. <i>Archives of General Psychiatry</i>.
            </p>
            <p>
              2. Cortese, S., et al. (2018). Comparative efficacy and tolerability of medications for attention-deficit hyperactivity disorder in children, adolescents, and adults: a systematic review and network meta-analysis. <i>The Lancet Psychiatry</i>.
            </p>
            <p>
              3. Pelham, W. E., Jr., et al. (2016). Sequential, adaptive, behavioral and pharmacological treatment for childhood ADHD. <i>Journal of Clinical Child & Adolescent Psychology</i>.
            </p>
            <p>
              4. Chacko, A., et al. (2024). Improving the efficacy and effectiveness of evidence-based psychosocial interventions for attention-deficit/hyperactivity disorder (ADHD) in children and adolescents. <i>Translational Psychiatry</i>.
            </p>
            <p>
              5. Fabiano, G. A., et al. (2015). A systematic review of meta-analyses of psychosocial treatment for attention-deficit/hyperactivity disorder. <i>Clinical Child and Family Psychology Review</i>.
            </p>
          </div>
        </div>

        <div>
          <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
            Background Sources
          </h4>
          <ul
            className="list-none text-xs space-y-3 text-slate-600 leading-relaxed p-0 m-0"
            style={{ textIndent: 0 }}
          >
            <li>
              American Academy of Pediatrics. (2011). ADHD: Clinical practice guideline for the diagnosis, evaluation, and treatment of attention-deficit/hyperactivity disorder in children and adolescents. <i>Pediatrics</i>.
            </li>
            <li>
              Barkley, R. A. (2015). <i>Attention-Deficit Hyperactivity Disorder: A Handbook for Diagnosis and Treatment</i> (4th ed.). Guilford Press.
            </li>
            <li>
              National Institute of Mental Health. (2024). Attention-Deficit/Hyperactivity Disorder.
            </li>
            <li>
              Wolraich, M. L., et al. (2019). Clinical practice guideline for the diagnosis, evaluation, and treatment of attention-deficit/hyperactivity disorder in children and adolescents. <i>Pediatrics</i>.
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
function MedicalContent({ setCurrentArticle }: SupportTabProps) {
  return (
    <div className="space-y-8 animate-fadeIn w-full max-w-full min-w-0">
      {/* ==========================================
          SECTION 1: MEDICATION & STIMULANTS (Navy #0c264d + Dark Cyan #0A9DC4)
      ========================================== */}
      <section className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root min-w-0">
        <p className="text-xs uppercase tracking-wider text-[#0c264d] font-bold text-center mb-1">
          Pharmacological Options
        </p>
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Medication
        </h2>

        <ImageWithFallback
          src="/images/adhd/adhd-medical-pills-packaged.webp"
          alt="ADHD medication - packaged pills"
          className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#0c264d]"
        />

        <div className="max-w-5xl mx-auto space-y-5">
          {/* High-Contrast V4 Medical Disclaimer Plate (Zero Pink/Maroon) */}
          <div className="bg-[#0c264d] text-white rounded-xl p-6 shadow-sm space-y-2.5">
            <span className="inline-block text-xs uppercase tracking-wider font-bold px-4 py-1.5 rounded-full bg-[#0A9DC4] text-white">
              Medical Disclaimer
            </span>
            <p className="text-sm text-white/95 leading-relaxed">
              All prescription and over-the-counter medications should only be used under the guidance and recommendations of a qualified medical professional. This information is for educational purposes only and does not replace professional medical advice.
            </p>
          </div>

          {/* Typographic Stat Ribbon */}
          <div className="bg-white rounded-xl border border-[#0c264d]/15 shadow-sm overflow-hidden">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-px bg-[#0c264d]/15">
              <div className="bg-white p-5 text-center">
                <div className="text-3xl font-bold text-[#0c264d] tracking-tight">
                  70–80%
                </div>
                <div className="text-[11px] uppercase tracking-wider font-bold text-[#0A9DC4] mt-1">
                  Stimulant Response Rate
                </div>
              </div>
              <div className="bg-[#0A9DC4]/10 p-5 text-center">
                <div className="text-3xl font-bold text-[#0c264d] tracking-tight">
                  3–6 hrs
                </div>
                <div className="text-[11px] uppercase tracking-wider font-bold text-[#0A9DC4] mt-1">
                  Short-Acting Duration
                </div>
              </div>
              <div className="bg-white p-5 text-center">
                <div className="text-3xl font-bold text-[#0c264d] tracking-tight">
                  8–12 hrs
                </div>
                <div className="text-[11px] uppercase tracking-wider font-bold text-[#0A9DC4] mt-1">
                  Long-Acting Duration
                </div>
              </div>
            </div>
          </div>

          {/* 2-Column Editorial Hairline Sheet */}
          <div className="bg-white rounded-xl border border-[#0c264d]/15 shadow-sm overflow-hidden">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-[#0c264d]/15">
              <div className="bg-white p-6 space-y-3">
                <span className="inline-block text-xs uppercase tracking-wider font-bold px-4 py-1.5 rounded-full bg-[#0c264d] text-white">
                  01 · First-Line Efficacy
                </span>
                <p className="text-sm text-slate-700 leading-relaxed">
                  Medication is often the first-line treatment for ADHD, particularly for moderate to severe symptoms. Stimulant medications are highly effective for about 70-80% of people with ADHD,<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1, 2</sup> with improvements typically seen in attention, impulse control, and hyperactivity. Meta-analyses consistently demonstrate large effect sizes for stimulant medications across multiple outcome domains.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3, 4</sup>
                </p>
              </div>

              <div className="bg-white p-6 space-y-3">
                <span className="inline-block text-xs uppercase tracking-wider font-bold px-4 py-1.5 rounded-full bg-[#0A9DC4] text-white">
                  02 · Stimulant Medications
                </span>
                <h3 className="text-[#0c264d] font-bold text-base">
                  Stimulant Medications
                </h3>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Despite the name, stimulants have a paradoxically calming effect for people with ADHD by increasing dopamine and norepinephrine in the brain. Two main categories exist:
                </p>
                <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed">
                  <li>
                    <strong>Methylphenidate-based:</strong> Ritalin, Concerta, Focalin, Daytrana patch. Available in short-acting (3-6 hours) and long-acting (8-12 hours) formulations<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">5, 6</sup>
                  </li>
                  <li>
                    <strong>Amphetamine-based:</strong> Adderall, Vyvanse, Dexedrine. Also available in various durations of action
                  </li>
                </ul>
                <p className="text-xs text-slate-700 leading-relaxed pt-1">
                  Common side effects include decreased appetite, difficulty sleeping, increased heart rate, and mild headaches. Most side effects are mild and diminish over time or with dosage adjustment.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION 2: NON-STIMULANTS & CONSIDERATIONS (Dark Cyan #0A9DC4 + Navy #0c264d)
      ========================================== */}
      <section className="bg-[#0A9DC4]/15 border-2 border-[#0A9DC4] rounded-xl p-6 shadow-sm flow-root min-w-0">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Non-Stimulant Options & Clinical Considerations
        </h2>

        <div className="max-w-5xl mx-auto space-y-6">
          {/* 2-Column Editorial Split Sheet */}
          <div className="bg-white rounded-xl border border-[#0c264d]/15 shadow-sm overflow-hidden">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-[#0c264d]/15">
              <div className="bg-white p-6 space-y-4">
                <div className="pb-3 border-b border-[#0c264d]/10 space-y-2.5">
                  <span className="inline-block text-xs uppercase tracking-wider font-bold px-4 py-1.5 rounded-full bg-[#0A9DC4] text-white">
                    01 · Alternative Options
                  </span>
                  <h3 className="text-[#0c264d] font-bold text-lg">
                    Non-Stimulant Medications
                  </h3>
                </div>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Alternative options for those who don't respond to or can't tolerate stimulants:
                </p>
                <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed">
                  <li>
                    <strong>Atomoxetine (Strattera):</strong> A norepinephrine reuptake inhibitor that takes several weeks to reach full effect
                  </li>
                  <li>
                    <strong>Guanfacine (Intuniv):</strong> An alpha-2 adrenergic agonist, helpful for hyperactivity and impulsivity
                  </li>
                  <li>
                    <strong>Clonidine (Kapvay):</strong> Another alpha-2 agonist, sometimes used in combination with stimulants
                  </li>
                  <li>
                    <strong>Bupropion (Wellbutrin):</strong> Off-label use, particularly helpful if depression is also present
                  </li>
                </ul>
              </div>

              <div className="bg-white p-6 space-y-4">
                <div className="pb-3 border-b border-[#0c264d]/10 space-y-2.5">
                  <span className="inline-block text-xs uppercase tracking-wider font-bold px-4 py-1.5 rounded-full bg-[#0c264d] text-white">
                    02 · Ongoing Care
                  </span>
                  <h3 className="text-[#0c264d] font-bold text-lg">
                    Medication Considerations
                  </h3>
                </div>
                <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2.5 leading-relaxed">
                  <li>
                    Finding the right medication and dosage may take time and adjustment
                  </li>
                  <li>
                    Side effects are usually mild and often diminish over time
                  </li>
                  <li>
                    Regular monitoring by a healthcare provider is important for safety and effectiveness
                  </li>
                  <li>
                    Medication effectiveness can be influenced by sleep, nutrition, and stress levels
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Inset Important Reminder Plate (Zero Pink/Maroon) */}
          <div className="bg-white rounded-xl p-5 border border-[#0c264d]/15 shadow-sm">
            <div className="bg-[#f4f4f4] rounded-lg p-4 space-y-2">
              <span className="inline-block text-xs uppercase tracking-wider font-bold px-4 py-1.5 rounded-full bg-[#0c264d] text-white">
                Important Reminder
              </span>
              <p className="text-sm text-slate-700 leading-relaxed">
                All prescription and over-the-counter medications should only be used under the guidance and recommendations of a qualified medical professional.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION 3: MEDICATION COMPARISON CHART (Navy #0c264d — Full-Width Responsive Fit)
      ========================================== */}
      <section className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-4 sm:p-6 shadow-sm flow-root w-full max-w-full min-w-0 overflow-hidden">
        <div className="text-center mb-5 space-y-2">
          <span className="inline-block text-xs uppercase tracking-wider font-bold px-4 py-1.5 rounded-full bg-[#0A9DC4] text-white">
            Side-by-Side Reference
          </span>

        </div>

        <div className="w-full max-w-full min-w-0 overflow-x-auto bg-white p-3 sm:p-5 rounded-xl border border-[#0c264d]/15 shadow-sm [&>*]:w-full [&>*]:max-w-full [&>*]:min-w-0 [&>*]:mx-auto [&_svg]:w-full [&_svg]:max-w-full [&_svg]:h-auto [&_table]:w-full [&_table]:max-w-full [&_table]:min-w-0 [&_th]:whitespace-normal [&_td]:whitespace-normal [&_th]:break-words [&_td]:break-words">
          <ADHDMedicationComparison />
        </div>
      </section>

      {/* BOTTOM BACK BUTTON (Immediately Before References) */}
      <div className="mt-8 mb-12 flex justify-end w-full clear-both">
        <button
          type="button"
          onClick={() => setCurrentArticle?.('adhd')}
          className="bg-[#ffd166] hover:bg-[#0c264d] text-[#0c264d] hover:text-white font-normal py-3 px-6 rounded-lg transition-colors duration-200 flex items-center gap-2 whitespace-nowrap shrink-0 shadow-sm"
        >
          <span className="text-xl">←</span>
          All About ADHD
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
              1. Faraone, S. V., & Buitelaar, J. (2010). Comparing the efficacy of stimulants for ADHD in children and adolescents using meta-analysis. <i>European Child & Adolescent Psychiatry</i>.
            </p>
            <p>
              2. Spencer, T., et al. (1996). Pharmacotherapy of attention-deficit hyperactivity disorder across the life cycle. <i>Journal of the American Academy of Child & Adolescent Psychiatry</i>.
            </p>
            <p>
              3. Cortese, S., et al. (2018). Comparative efficacy and tolerability of medications for attention-deficit hyperactivity disorder in children, adolescents, and adults: a systematic review and network meta-analysis. <i>The Lancet Psychiatry</i>.
            </p>
            <p>
              4. Faraone, S. V., & Glatt, S. J. (2010). A comparison of the efficacy of medications for adult attention-deficit/hyperactivity disorder using meta-analysis of effect sizes. <i>The Journal of Clinical Psychiatry</i>.
            </p>
            <p>
              5. Pelham, W. E., et al. (2001). Once-a-day Concerta methylphenidate versus three-times-daily methylphenidate in laboratory and natural settings. <i>Pediatrics</i>.
            </p>
            <p>
              6. Biederman, J., et al. (2003). A comparison of once-daily and divided doses of modafinil in children with attention-deficit/hyperactivity disorder. <i>Journal of Clinical Psychiatry</i>.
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
              Barkley, R. A. (2015). <i>Attention-Deficit Hyperactivity Disorder: A Handbook for Diagnosis and Treatment</i> (4th ed.). Guilford Press.
            </li>
            <li>
              National Institute of Mental Health. (2024). Attention-Deficit/Hyperactivity Disorder.
            </li>
            <li>
              Wolraich, M. L., et al. (2019). Clinical practice guideline for the diagnosis, evaluation, and treatment of attention-deficit/hyperactivity disorder in children and adolescents. <i>Pediatrics</i>.
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

function BehavioralContent({ setCurrentArticle }: SupportTabProps) {
  return (
    <div className="space-y-8 animate-fadeIn">
      {/* ==========================================
          SECTION 1: BEHAVIORAL INTERVENTIONS & THERAPY (Gold #ffd166 + Navy #0c264d)
      ========================================== */}
      <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
        <p className="text-xs uppercase tracking-wider text-[#0c264d] font-bold text-center mb-1">
          Psychosocial Support
        </p>
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Behavioral Interventions and Therapy
        </h2>

        <ImageWithFallback
          src="/images/adhd/adhd-behavioral-family-therapy.webp"
          alt="Behavioral therapy and interventions for ADHD"
          className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#ffd166]"
        />

        <p className="text-sm text-slate-700 leading-relaxed text-center max-w-3xl mx-auto mb-8">
          Evidence-based psychosocial interventions play a critical role in ADHD treatment, particularly for children and adolescents. Recent research continues to refine these approaches to improve their efficacy and effectiveness in real-world settings.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1, 2</sup>
        </p>

        {/* CBT & Behavioral Parent Training Hairline Dossier */}
        <div className="max-w-5xl mx-auto bg-white rounded-xl border border-[#0c264d]/15 shadow-sm overflow-hidden">
          <div className="divide-y divide-[#0c264d]/15">
            {/* CBT */}
            <div className="p-6 space-y-4">
              <div className="space-y-2.5">
                <span className="inline-block text-xs uppercase tracking-wider font-bold px-4 py-1.5 rounded-full bg-[#0c264d] text-[#ffd166]">
                  01 · Cognitive & Skills Therapy
                </span>
                <h3 className="text-[#0c264d] font-bold text-xl">
                  Cognitive Behavioral Therapy (CBT)
                </h3>
              </div>
              <div className="space-y-3 text-sm text-slate-700 leading-relaxed">
                <p>
                  CBT for ADHD helps individuals develop practical skills for managing symptoms and addressing negative thought patterns. It focuses on organization, time management, planning, and challenging unhelpful beliefs about oneself. Studies show that CBT is effective for adults with ADHD, with significant reductions in ADHD symptoms and improvements in executive functioning.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3, 4, 5</sup>
                </p>
                <p>
                  Modern CBT approaches for ADHD incorporate skills training modules targeting specific executive function deficits. These include cognitive restructuring to address negative self-perceptions that often develop after years of ADHD-related challenges, mindfulness techniques to improve sustained attention and reduce impulsivity, and practical problem-solving strategies for everyday situations. Group CBT formats have shown particular promise, offering peer support while being more cost-effective than individual therapy.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">6, 7</sup>
                </p>
                <p>
                  Recent developments in CBT delivery include digital therapeutics and smartphone-based interventions that provide real-time support and skill practice. These technology-enhanced approaches show promising results in improving treatment accessibility and engagement, particularly for young adults who may prefer app-based support over traditional therapy sessions.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">8</sup>
                </p>
              </div>
            </div>

            {/* Behavioral Parent Training */}
            <div className="p-6 space-y-4">
              <div className="space-y-2.5">
                <span className="inline-block text-xs uppercase tracking-wider font-bold px-4 py-1.5 rounded-full bg-[#ffd166] text-[#0c264d]">
                  02 · Caregiver First-Line Support
                </span>
                <h3 className="text-[#0c264d] font-bold text-xl">
                  Behavioral Parent Training
                </h3>
              </div>
              <div className="space-y-3 text-sm text-slate-700 leading-relaxed">
                <p>
                  Behavioral Parent Training (BPT) is the most well-studied psychosocial intervention for ADHD and serves as a first-line intervention for younger children with ADHD. BPT is based on operant conditioning and social learning theories, teaching caregivers strategies for managing challenging behaviors, improving communication, establishing routines, and providing consistent positive reinforcement.
                </p>
                <p>
                  BPT focuses on both antecedents (effective instructions, clear rules) and consequences (active ignoring, time-out from positive reinforcement, rewards for positive behaviors). Research shows statistically significant improvements with small-to-medium effect sizes on child ADHD symptoms, parenting behaviors, parenting sense of competence, and parental mental health, with benefits sustained over the course of a year.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">9, 10, 11</sup>
                </p>
              </div>

              {/* Inset Adaptations Plate */}
              <div className="bg-[#f4f4f4] p-5 rounded-xl space-y-3">
                <span className="inline-block text-xs uppercase tracking-wider font-bold px-4 py-1.5 rounded-full bg-[#0c264d] text-[#ffd166]">
                  Modern Adaptations & Challenges
                </span>
                <div className="space-y-2.5 text-xs text-slate-700 leading-relaxed">
                  <p>
                    To address access barriers, researchers have developed innovative delivery formats including self-directed online programs, videoconference-based sessions, and brief intervention models that can be delivered in pediatric primary care settings. These adaptations show comparable effectiveness to traditional in-person formats while significantly improving accessibility for families facing transportation, work schedule, or geographic challenges.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">12, 13, 8</sup>
                  </p>
                  <p>
                    Recent programs also incorporate cultural adaptations to better serve diverse families, recognizing that parenting practices and family structures vary across cultures. Tailored approaches that respect cultural values while teaching core behavioral principles have demonstrated improved engagement and outcomes in underserved communities.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">14, 15</sup>
                  </p>
                  <p>
                    Despite its effectiveness, many families who could benefit from BPT never receive it. Common barriers include practical challenges, perceptual barriers about treatment, and cultural factors.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION 2: CLASSROOM, MINDFULNESS & COACHING (Navy #0c264d + Gold #ffd166)
      ========================================== */}
      <section className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          School, Mindfulness & Action-Oriented Supports
        </h2>

        {/* 3-Column Swiss Hairline Ledger */}
        <div className="max-w-5xl mx-auto bg-white rounded-xl border border-[#0c264d]/15 shadow-sm overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-px bg-[#0c264d]/15">
            <div className="bg-white p-6 space-y-3">
              <span className="inline-block text-xs uppercase tracking-wider font-bold px-4 py-1.5 rounded-full bg-[#0c264d] text-[#ffd166]">
                03 · School-Based
              </span>
              <h3 className="text-[#0c264d] font-bold text-lg">
                Behavioral Classroom Management
              </h3>
              <div className="space-y-3 text-xs text-slate-700 leading-relaxed">
                <p>
                  School-based behavioral interventions modify the classroom environment to support children with ADHD. Effective strategies include token economy systems, daily report cards that communicate between teachers and parents, preferential seating, and clear classroom rules with consistent consequences. These interventions directly target academic and social functioning in the setting where impairment is most pronounced.
                </p>
                <p>
                  Contemporary classroom interventions emphasize positive reinforcement systems and proactive environmental modifications rather than punitive approaches. Teachers are trained to provide frequent, specific feedback and to break tasks into manageable segments. Daily behavior report cards allow for home-school collaboration, enabling parents to reinforce classroom successes at home.
                </p>
              </div>
            </div>

            <div className="bg-white p-6 space-y-3">
              <span className="inline-block text-xs uppercase tracking-wider font-bold px-4 py-1.5 rounded-full bg-[#ffd166] text-[#0c264d]">
                04 · Complementary
              </span>
              <h3 className="text-[#0c264d] font-bold text-lg">
                Mindfulness-Based Interventions
              </h3>
              <div className="space-y-3 text-xs text-slate-700 leading-relaxed">
                <p>
                  Mindfulness training has emerged as a complementary approach to traditional behavioral interventions. Mindfulness-based programs teach present-moment awareness and non-judgmental acceptance of thoughts and feelings. For individuals with ADHD, these practices can improve attention regulation, reduce impulsivity, and enhance emotional control.
                </p>
                <p>
                  Adaptations designed specifically for ADHD incorporate shorter meditation periods, more movement-based practices, and concrete skill-building exercises. Family-based mindfulness programs that teach both parents and children have shown benefits for reducing parental stress while improving child behavior regulation.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">16, 17, 18</sup> While still an emerging area, mindfulness appears most effective when combined with other evidence-based treatments rather than used in isolation.
                </p>
              </div>
            </div>

            <div className="bg-white p-6 space-y-3">
              <span className="inline-block text-xs uppercase tracking-wider font-bold px-4 py-1.5 rounded-full bg-[#0c264d] text-[#ffd166]">
                05 · Goal-Focused
              </span>
              <h3 className="text-[#0c264d] font-bold text-lg">
                ADHD Coaching
              </h3>
              <div className="space-y-3 text-xs text-slate-700 leading-relaxed">
                <p>
                  ADHD coaching is a collaborative partnership between coach and client focused on developing practical strategies and systems for managing daily life challenges. Unlike therapy, coaching is action-oriented and future-focused, helping individuals identify goals, create accountability structures, and develop personalized organizational systems.
                </p>
                <p>
                  Coaches work with clients on time management, project planning, workplace productivity, academic success strategies, and relationship skills. Sessions typically occur weekly via phone or video call, with check-ins throughout the week. While research on ADHD coaching is still developing, preliminary studies suggest improvements in executive functioning, time management, and quality of life, particularly when coaching supplements medication or therapy.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">19, 20</sup>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BOTTOM BACK BUTTON (Immediately Before References) */}
      <div className="mt-8 mb-12 flex justify-end w-full clear-both">
        <button
          type="button"
          onClick={() => setCurrentArticle?.('adhd')}
          className="bg-[#ffd166] hover:bg-[#0c264d] text-[#0c264d] hover:text-white font-normal py-3 px-6 rounded-lg transition-colors duration-200 flex items-center gap-2 whitespace-nowrap shrink-0 shadow-sm"
        >
          <span className="text-xl">←</span>
          All About ADHD
        </button>
      </div>

      {/* ===== REFERENCES SECTION ===== */}
      <div className="clear-both mt-16 font-spartan">
        <h3 className="font-bold mb-5 text-xl text-[#0c264d]">References</h3>

        <div className="mb-6">
          <h4 className="text-sm uppercase tracking-wider text-[#10b981] font-bold mb-3 border-b border-[#10b981] border-opacity-20 pb-1">
            Cited Studies & Statistics
          </h4>
          <div
            className="text-xs space-y-3 text-slate-600 leading-relaxed"
            style={{ textIndent: 0 }}
          >
            <p>
              1. Chacko, A., et al. (2024). Improving the efficacy and effectiveness of evidence-based psychosocial interventions for attention-deficit/hyperactivity disorder (ADHD) in children and adolescents. <i>Translational Psychiatry</i>.
            </p>
            <p>
              2. Evans, S. W., et al. (2018). Evidence-based psychosocial treatments for children and adolescents with attention deficit/hyperactivity disorder. <i>Journal of Clinical Child & Adolescent Psychology</i>.
            </p>
            <p>
              3. Safren, S. A., et al. (2005). Cognitive-behavioral therapy for ADHD in medication-treated adults with continued symptoms. <i>Behaviour Research and Therapy</i>.
            </p>
            <p>
              4. Ramsay, J. R., & Rostain, A. L. (2008). <i>Cognitive-Behavioral Therapy for Adult ADHD: An Integrative Psychosocial and Medical Approach</i>. Routledge.
            </p>
            <p>
              5. Solanto, M. V., et al. (2010). Efficacy of meta-cognitive therapy for adult ADHD. <i>American Journal of Psychiatry</i>.
            </p>
            <p>
              6. Virta, M., et al. (2010). Adults with ADHD benefit from cognitive-behaviorally oriented group rehabilitation. <i>Journal of Attention Disorders</i>.
            </p>
            <p>
              7. Bramham, J., et al. (2009). Evaluation of group cognitive behavioral therapy for adults with ADHD. <i>Journal of Attention Disorders</i>.
            </p>
            <p>
              8. Franke, N., et al. (2018). Technology-assisted parenting interventions for families of children with ADHD. <i>Journal of Child and Family Studies</i>.
            </p>
            <p>
              9. Pelham, W. E., Jr., & Fabiano, G. A. (2008). Evidence-based psychosocial treatments for attention-deficit/hyperactivity disorder. <i>Journal of Clinical Child & Adolescent Psychology</i>.
            </p>
            <p>
              10. Fabiano, G. A., et al. (2015). A systematic review of meta-analyses of psychosocial treatment for attention-deficit/hyperactivity disorder. <i>Clinical Child and Family Psychology Review</i>.
            </p>
            <p>
              11. Fabiano, G. A., et al. (2009). A meta-analysis of behavioral treatments for attention-deficit/hyperactivity disorder. <i>Clinical Psychology Review</i>.
            </p>
            <p>
              12. Jones, D. J., et al. (2013). Technology-enhanced program for child disruptive behavior disorders. <i>Journal of Clinical Child & Adolescent Psychology</i>.
            </p>
            <p>
              13. Xie, Y., et al. (2013). Effectiveness of videoconferencing on teaching parent training skills to parents of children with ADHD. <i>Telemedicine and e-Health</i>.
            </p>
            <p>
              14. Epstein, J. N., et al. (2015). The role of children's ethnicity in the relationship between teacher ratings of ADHD and observed classroom behavior. <i>Journal of Consulting and Clinical Psychology</i>.
            </p>
            <p>
              15. Matos, M., et al. (2009). Parent-child interaction therapy for Puerto Rican preschool children with ADHD and behavior problems. <i>Family Process</i>.
            </p>
            <p>
              16. Zylowska, L., et al. (2008). Mindfulness meditation training in adults and adolescents with ADHD. <i>Journal of Attention Disorders</i>.
            </p>
            <p>
              17. Cairncross, M., & Miller, C. J. (2016). The effectiveness of mindfulness-based therapies for ADHD: A meta-analytic review. <i>Journal of Attention Disorders</i>.
            </p>
            <p>
              18. Mitchell, J. T., et al. (2017). A pilot trial of mindfulness meditation training for ADHD in adulthood. <i>Journal of Attention Disorders</i>.
            </p>
            <p>
              19. Safren, S. A. (2006). Cognitive-behavioral approaches to ADHD treatment in adulthood. <i>The Journal of Clinical Psychiatry</i>.
            </p>
            <p>
              20. Ramsay, J. R. (2010). <i>Nonmedication Treatments for Adult ADHD</i>. American Psychological Association.
            </p>
          </div>
        </div>

        <div>
          <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
            Background Sources
          </h4>
          <ul
            className="list-none text-xs space-y-3 text-slate-600 leading-relaxed p-0 m-0"
            style={{ textIndent: 0 }}
          >
            <li>
              American Academy of Pediatrics. (2011). ADHD: Clinical practice guideline for the diagnosis, evaluation, and treatment of attention-deficit/hyperactivity disorder in children and adolescents. <i>Pediatrics</i>.
            </li>
            <li>
              Barkley, R. A. (2015). <i>Attention-Deficit Hyperactivity Disorder: A Handbook for Diagnosis and Treatment</i> (4th ed.). Guilford Press.
            </li>
            <li>
              National Institute of Mental Health. (2024). Attention-Deficit/Hyperactivity Disorder.
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

function EducationalContent({ setCurrentArticle }: SupportTabProps) {
  return (
    <div className="space-y-8 animate-fadeIn">
      {/* ==========================================
          SECTION 1: EDUCATIONAL ACCOMMODATIONS (Cyan #2abcd4 + Navy #0c264d)
      ========================================== */}
      <section className="bg-[#2abcd4]/20 border-2 border-[#2abcd4] rounded-xl p-6 shadow-sm flow-root">
        <p className="text-xs uppercase tracking-wider text-[#0c264d] font-bold text-center mb-1">
          School & Legal Rights
        </p>
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Educational Accommodations and Support
        </h2>

        <ImageWithFallback
          src="/images/adhd/adhd-work-overhead-organized.webp"
          alt="Educational and workplace accommodations for ADHD"
          className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#2abcd4]"
        />

        <p className="text-sm text-slate-700 leading-relaxed text-center max-w-3xl mx-auto mb-8">
          Students with ADHD are entitled to accommodations under Section 504 of the Rehabilitation Act or through an Individualized Education Program (IEP) under the Individuals with Disabilities Education Act (IDEA).
        </p>

        {/* Academic Accommodations Editorial Sheet */}
        <div className="max-w-5xl mx-auto bg-white rounded-xl p-6 border border-[#0c264d]/15 shadow-sm space-y-4">
          <div className="pb-3 border-b border-[#0c264d]/10 space-y-2.5">
            <span className="inline-block text-xs uppercase tracking-wider font-bold px-4 py-1.5 rounded-full bg-[#0c264d] text-[#2abcd4]">
              Section 504 & IDEA
            </span>
            <h3 className="text-[#0c264d] font-bold text-lg">
              Common Academic Accommodations
            </h3>
          </div>
          <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed grid grid-cols-1 md:grid-cols-2 gap-x-8">
            <li>Extended time on tests and assignments</li>
            <li>Preferential seating near the teacher, away from distractions</li>
            <li>Breaking long assignments into smaller chunks</li>
            <li>Providing written and verbal instructions</li>
            <li>Use of assistive technology (computer for writing, calculators)</li>
            <li>Modified homework load and frequent breaks during work periods</li>
            <li>Note-taking assistance or access to teacher notes</li>
          </ul>
        </div>
      </section>

      {/* ==========================================
          SECTION 2: ORGANIZATIONAL SKILLS TRAINING (Navy #0c264d + Cyan #2abcd4)
      ========================================== */}
      <section className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-4 text-2xl text-center">
          Organizational Skills Training (OST)
        </h2>

        <p className="text-sm text-slate-700 leading-relaxed mb-8 text-center max-w-3xl mx-auto">
          Children and adolescents with ADHD have impaired organization, time management, and planning skills that undermine their academic abilities and potential. Homework management and organizational skills predict concurrent GPA and later academic outcomes.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup> Organizational Skills Training (OST) utilizes behavioral methods to directly teach these skills to students with ADHD.
        </p>

        {/* 3-Column OST Hairline Matrix */}
        <div className="max-w-5xl mx-auto bg-white rounded-xl border border-[#0c264d]/15 shadow-sm overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-[#0c264d]/15">
            <div className="bg-white p-6 space-y-3">
              <span className="inline-block text-xs uppercase tracking-wider font-bold px-4 py-1.5 rounded-full bg-[#0c264d] text-[#2abcd4]">
                01 · Core Skills
              </span>
              <h3 className="text-[#0c264d] font-bold text-base">
                What OST Includes
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                OST programs focus on materials organization (binders, lockers), time management (estimating task duration), and planning larger assignments. Behavioral management procedures reinforce skill use and progress.
              </p>
            </div>

            <div className="bg-white p-6 space-y-3">
              <span className="inline-block text-xs uppercase tracking-wider font-bold px-4 py-1.5 rounded-full bg-[#2abcd4]/20 text-[#0c264d]">
                02 · Ages 10–14
              </span>
              <h3 className="text-[#0c264d] font-bold text-base">
                Age & Effectiveness
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                Developed primarily for ages 10-14, research demonstrates improvements in organizational skills, planner use, homework performance, and reduced adolescent impairment across multiple domains.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2, 3</sup>
              </p>
            </div>

            <div className="bg-white p-6 space-y-3">
              <span className="inline-block text-xs uppercase tracking-wider font-bold px-4 py-1.5 rounded-full bg-[#0c264d] text-[#2abcd4]">
                03 · Delivery
              </span>
              <h3 className="text-[#0c264d] font-bold text-base">
                School Implementation
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                Embedding OST in schools enhances reach. Studies show that OST delivered by minimally trained school counselors leads to massive improvements in organization, time management, and planning.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">4</sup>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION 3: WORKPLACE ACCOMMODATIONS (Cyan #2abcd4 + Navy #0c264d)
      ========================================== */}
      <section className="bg-[#2abcd4]/20 border-2 border-[#2abcd4] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Workplace Accommodations
        </h2>

        <div className="max-w-5xl mx-auto bg-white rounded-xl p-6 border border-[#0c264d]/15 shadow-sm space-y-5">
          <div className="pb-3 border-b border-[#0c264d]/10 space-y-2.5">
            <span className="inline-block text-xs uppercase tracking-wider font-bold px-4 py-1.5 rounded-full bg-[#2abcd4]/20 text-[#0c264d]">
              ADA Protections
            </span>
            <p className="text-sm text-slate-700 leading-relaxed">
              Under the Americans with Disabilities Act (ADA), adults with ADHD may request reasonable accommodations:
            </p>
          </div>

          <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed">
            <li>Quiet workspace or noise-canceling headphones</li>
            <li>Flexible scheduling or work-from-home options</li>
            <li>
              Written instructions for complex tasks and regular check-ins with supervisors
            </li>
            <li>
              Task prioritization assistance and technology tools (apps, reminders, timers)
            </li>
          </ul>

          <div className="bg-[#f4f4f4] rounded-xl p-5 space-y-2">
            <span className="inline-block text-xs uppercase tracking-wider font-bold px-4 py-1.5 rounded-full bg-[#0c264d] text-[#2abcd4]">
              Disclosure Choice
            </span>
            <p className="text-xs text-slate-700 leading-relaxed">
              Disclosure of ADHD to employers is a personal choice. Some find that disclosure allows them to access helpful accommodations, while others prefer to implement unofficial strategies independently.
            </p>
          </div>
        </div>
      </section>

      {/* BOTTOM BACK BUTTON (Immediately Before References) */}
      <div className="mt-8 mb-12 flex justify-end w-full clear-both">
        <button
          type="button"
          onClick={() => setCurrentArticle?.('adhd')}
          className="bg-[#ffd166] hover:bg-[#0c264d] text-[#0c264d] hover:text-white font-normal py-3 px-6 rounded-lg transition-colors duration-200 flex items-center gap-2 whitespace-nowrap shrink-0 shadow-sm"
        >
          <span className="text-xl">←</span>
          All About ADHD
        </button>
      </div>

      {/* ===== REFERENCES SECTION ===== */}
      <div className="clear-both mt-16 font-spartan">
        <h3 className="font-bold mb-5 text-xl text-[#0c264d]">References</h3>

        <div className="mb-6">
          <h4 className="text-sm uppercase tracking-wider text-[#10b981] font-bold mb-3 border-b border-[#10b981] border-opacity-20 pb-1">
            Cited Studies & Statistics
          </h4>
          <div
            className="text-xs space-y-3 text-slate-600 leading-relaxed"
            style={{ textIndent: 0 }}
          >
            <p>
              1. Langberg, J. M., et al. (2011). Patterns and predictors of adolescent academic achievement and performance in a sample of children with ADHD. <i>Journal of Clinical Child & Adolescent Psychology</i>.
            </p>
            <p>
              2. Gureasko-Moore, S., et al. (2006). The effects of self-management in general education classrooms on the organizational skills of adolescents with ADHD. <i>Behavior Modification</i>.
            </p>
            <p>
              3. Vidal, R., et al. (2013). Organizational skills training for children with ADHD: A randomized controlled trial. <i>Journal of Clinical Child & Adolescent Psychology</i>.
            </p>
            <p>
              4. Evans, S. W., et al. (2016). Evaluation of a school-based treatment program for young adolescents with ADHD. <i>Journal of Consulting and Clinical Psychology</i>.
            </p>
          </div>
        </div>

        <div>
          <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
            Background Sources
          </h4>
          <ul
            className="list-none text-xs space-y-3 text-slate-600 leading-relaxed p-0 m-0"
            style={{ textIndent: 0 }}
          >
            <li>
              U.S. Department of Education. (2016). Supporting Child and Student Social, Emotional, Behavioral, and Mental Health Needs.
            </li>
            <li>
              Individuals with Disabilities Education Act (IDEA). (2004). 20 U.S.C. § 1400 et seq.
            </li>
            <li>
              Job Accommodation Network. (2024). Accommodation and Compliance: Attention Deficit/Hyperactivity Disorder (ADHD).
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

function LifestyleContent({ setCurrentArticle }: SupportTabProps) {
  return (
    <div className="space-y-8 animate-fadeIn">
      {/* ==========================================
          SECTION 1: LIFESTYLE MODIFICATIONS & MOVEMENT (Canva Slate #576d8e + Gold #ffd166)
      ========================================== */}
      <section className="bg-[#576d8e]/20 border-2 border-[#576d8e] rounded-xl p-6 shadow-sm flow-root">
        <p className="text-xs uppercase tracking-wider text-[#0c264d] font-bold text-center mb-1">
          Daily Health Foundations
        </p>
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Lifestyle Modifications
        </h2>

        <ImageWithFallback
          src="/images/adhd/adhd-support-lifestyle-kids-yoga.webp"
          alt="Kids doing yoga - lifestyle modifications for ADHD"
          className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#576d8e]"
        />

        <p className="text-sm text-slate-700 leading-relaxed text-center max-w-3xl mx-auto mb-6">
          While lifestyle modifications alone are not sufficient to treat ADHD, they play a crucial supporting role in symptom management and overall well-being. Research increasingly demonstrates that certain lifestyle interventions can meaningfully improve ADHD symptoms, executive function, and quality of life when combined with other evidence-based treatments.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup>
        </p>

        <div className="max-w-5xl mx-auto space-y-5">
          {/* Typographic Stat Ribbon */}
          <div className="bg-white rounded-xl border border-[#0c264d]/15 shadow-sm overflow-hidden">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-px bg-[#0c264d]/15">
              <div className="bg-white p-5 text-center">
                <div className="text-3xl font-bold text-[#0c264d] tracking-tight">
                  14 Studies
                </div>
                <div className="text-[11px] uppercase tracking-wider font-bold text-[#576d8e] mt-1">
                  Exercise Meta-Analysis Evidence
                </div>
              </div>
              <div className="bg-[#ffd166]/20 p-5 text-center">
                <div className="text-3xl font-bold text-[#0c264d] tracking-tight">
                  25–55%
                </div>
                <div className="text-[11px] uppercase tracking-wider font-bold text-[#576d8e] mt-1">
                  Children with Sleep Difficulties
                </div>
              </div>
              <div className="bg-white p-5 text-center">
                <div className="text-3xl font-bold text-[#0c264d] tracking-tight">
                  Up to 80%
                </div>
                <div className="text-[11px] uppercase tracking-wider font-bold text-[#576d8e] mt-1">
                  Adults with Sleep Difficulties
                </div>
              </div>
            </div>
          </div>

          {/* Physical Exercise Sheet */}
          <div className="bg-white rounded-xl p-6 border border-[#0c264d]/15 shadow-sm space-y-4">
            <div className="pb-3 border-b border-[#0c264d]/10 space-y-2.5">
              <span className="inline-block text-xs uppercase tracking-wider font-bold px-4 py-1.5 rounded-full bg-[#576d8e] text-white">
                01 · Aerobic & Movement
              </span>
              <h3 className="text-[#0c264d] font-bold text-xl">
                Physical Exercise
              </h3>
            </div>

            <p className="text-sm text-slate-700 leading-relaxed">
              Physical exercise has emerged as one of the most promising lifestyle interventions for ADHD management. A comprehensive meta-analysis of 14 studies found that acute and regular physical exercise significantly improved attention, hyperactivity, impulsivity, anxiety, executive function, and social disorders in children with ADHD.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup> The benefits appear to be most pronounced with moderate-to-vigorous intensity aerobic exercise.
            </p>

            <div className="bg-[#f4f4f4] p-5 rounded-xl space-y-2">
              <span className="inline-block text-xs uppercase tracking-wider font-bold px-4 py-1.5 rounded-full bg-[#ffd166] text-[#0c264d]">
                Neurobiological Mechanisms
              </span>
              <p className="text-xs text-slate-700 leading-relaxed">
                Exercise benefits ADHD through multiple mechanisms: it increases dopamine and norepinephrine levels in the brain (the same neurotransmitters targeted by ADHD medications), enhances brain-derived neurotrophic factor (BDNF) which supports neuroplasticity, improves blood flow to the prefrontal cortex, and reduces overall stress and anxiety. These neurochemical changes can improve attention, executive function, and behavioral regulation.
              </p>
            </div>

            <div className="space-y-2">
              <h4 className="text-[#0c264d] font-bold text-sm">
                Practical Recommendations
              </h4>
              <ul className="list-disc ml-5 space-y-2 text-xs text-slate-700 leading-relaxed">
                <li>
                  <strong>Duration and intensity:</strong> Aim for at least 30-60 minutes of moderate-to-vigorous physical activity most days of the week
                </li>
                <li>
                  <strong>Types of exercise:</strong> Aerobic activities (running, swimming, cycling), team sports, martial arts, dance, and activities requiring coordination show particular benefits
                </li>
                <li>
                  <strong>Timing & Movement breaks:</strong> Morning exercise primes focus for the day, while brief 5-10 minute activity breaks improve immediate attention and reduce restlessness
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION 2: SLEEP HYGIENE & INTERVENTIONS (Gold #ffd166 + Canva Slate #576d8e)
      ========================================== */}
      <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Sleep Hygiene and Interventions
        </h2>

        <div className="max-w-5xl mx-auto bg-white rounded-xl p-6 border border-[#0c264d]/15 shadow-sm space-y-5">
          <div className="space-y-2.5">
            <span className="inline-block text-xs uppercase tracking-wider font-bold px-4 py-1.5 rounded-full bg-[#ffd166] text-[#0c264d]">
              02 · Circadian & Rest
            </span>
            <p className="text-sm text-slate-700 leading-relaxed">
              Sleep problems are highly prevalent in individuals with ADHD, affecting 25-55% of children and up to 80% of adults with the condition.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3, 4</sup> Common sleep difficulties include delayed sleep onset, insomnia, restless sleep, difficulty waking, and daytime sleepiness. Poor sleep significantly exacerbates ADHD symptoms, creating a problematic cycle where ADHD interferes with sleep, and inadequate sleep worsens ADHD symptoms.
            </p>
          </div>

          <div className="bg-[#f4f4f4] p-5 rounded-xl space-y-2">
            <span className="inline-block text-xs uppercase tracking-wider font-bold px-4 py-1.5 rounded-full bg-[#576d8e] text-white">
              Sleep and ADHD Symptoms
            </span>
            <p className="text-xs text-slate-700 leading-relaxed">
              Research demonstrates that sleep deprivation in typically developing children produces behaviors remarkably similar to ADHD symptoms—including inattention, hyperactivity, and impulsivity.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">5</sup> For individuals with ADHD, sleep problems compound existing difficulties with attention, emotional regulation, and executive function. Some researchers have proposed that sleep problems may contribute to the development or maintenance of ADHD symptoms in certain individuals.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">6</sup>
            </p>
          </div>

          <div className="space-y-2">
            <h3 className="text-[#0c264d] font-bold text-sm">
              Evidence-Based Sleep Strategies
            </h3>
            <ul className="list-disc ml-5 space-y-2 text-xs text-slate-700 leading-relaxed">
              <li>
                <strong>Consistent sleep schedule:</strong> Going to bed and waking up at the same time every day, even on weekends, helps regulate the body's circadian rhythm
              </li>
              <li>
                <strong>Bedtime routine & Screen limits:</strong> A predictable 30-60 minute wind-down routine signals the body to prepare for sleep. Avoid screens 1-2 hours before bed, as blue light suppresses melatonin production
              </li>
              <li>
                <strong>Sleep environment & Stimulants:</strong> Keep the bedroom cool (65-68°F), dark, and quiet. Monitor caffeine intake and medication timing, as stimulant medications can interfere with sleep onset
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION 3: NUTRITION, DIET & MINDFULNESS (Canva Slate #576d8e + Gold #ffd166)
      ========================================== */}
      <section className="bg-[#576d8e]/20 border-2 border-[#576d8e] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Nutrition, Diet & Mindfulness
        </h2>

        <div className="max-w-5xl mx-auto space-y-5">
          {/* Nutrition Split Sheet */}
          <div className="bg-white rounded-xl border border-[#0c264d]/15 shadow-sm overflow-hidden">
            <div className="p-6 space-y-3 border-b border-[#0c264d]/15">
              <span className="inline-block text-xs uppercase tracking-wider font-bold px-4 py-1.5 rounded-full bg-[#576d8e] text-white">
                03 · Nutritional Support
              </span>
              <h3 className="text-[#0c264d] font-bold text-xl">
                Nutrition and Diet
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed">
                The relationship between diet and ADHD symptoms is complex and an area of ongoing research. While no single dietary intervention has been shown to be universally effective for ADHD, certain nutritional considerations may be helpful for some individuals.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-[#0c264d]/15">
              <div className="bg-white p-5 space-y-2.5">
                <span className="inline-block text-xs uppercase tracking-wider font-bold px-4 py-1.5 rounded-full bg-[#ffd166] text-[#0c264d]">
                  Supplementation
                </span>
                <h4 className="text-[#0c264d] font-bold text-sm">
                  Omega-3 Fatty Acids
                </h4>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Some research suggests that omega-3 fatty acid supplementation (particularly EPA and DHA) may produce modest improvements in ADHD symptoms, especially inattention.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">7</sup> While the effect sizes are generally small compared to medication, omega-3s are well-tolerated and may provide complementary benefits.
                </p>
              </div>

              <div className="bg-white p-5 space-y-2.5">
                <span className="inline-block text-xs uppercase tracking-wider font-bold px-4 py-1.5 rounded-full bg-[#576d8e]/20 text-[#0c264d]">
                  Sensitivities
                </span>
                <h4 className="text-[#0c264d] font-bold text-sm">
                  Artificial Food Colorings and Additives
                </h4>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Research on artificial food colorings and preservatives shows mixed results. Some meta-analyses find small but statistically significant effects of eliminating artificial additives on hyperactivity in children.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">8</sup> While not all children with ADHD are sensitive to these substances, a small subset may benefit from dietary restriction.
                </p>
              </div>

              <div className="bg-white p-5 space-y-2.5">
                <span className="inline-block text-xs uppercase tracking-wider font-bold px-4 py-1.5 rounded-full bg-[#576d8e] text-white">
                  Daily Basics
                </span>
                <h4 className="text-[#0c264d] font-bold text-sm">
                  General Nutritional Recommendations
                </h4>
                <ul className="list-disc ml-5 text-xs text-slate-700 space-y-1.5 leading-relaxed">
                  <li>Balanced, regular meals</li>
                  <li>Adequate protein intake (breakfast)</li>
                  <li>Limiting refined sugar/processed foods</li>
                  <li>Adequate daily hydration</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Mindfulness Plate */}
          <div className="bg-white rounded-xl p-6 border border-[#0c264d]/15 shadow-sm space-y-3">
            <span className="inline-block text-xs uppercase tracking-wider font-bold px-4 py-1.5 rounded-full bg-[#ffd166] text-[#0c264d]">
              04 · Attention Training
            </span>
            <h3 className="text-[#0c264d] font-bold text-xl">
              Mindfulness and Meditation
            </h3>
            <p className="text-sm text-slate-700 leading-relaxed">
              Mindfulness-based interventions show promise for individuals with ADHD, with research demonstrating improvements in attention, executive functioning, and emotional regulation.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">9</sup> Mindfulness meditation training helps individuals develop meta-awareness of their internal experiences and build skills for redirecting attention. While mindfulness practice can be challenging for individuals with ADHD, adapted programs with shorter sessions and more structure have shown positive results.
            </p>
          </div>
        </div>
      </section>

      {/* BOTTOM BACK BUTTON (Immediately Before References) */}
      <div className="mt-8 mb-12 flex justify-end w-full clear-both">
        <button
          type="button"
          onClick={() => setCurrentArticle?.('adhd')}
          className="bg-[#ffd166] hover:bg-[#0c264d] text-[#0c264d] hover:text-white font-normal py-3 px-6 rounded-lg transition-colors duration-200 flex items-center gap-2 whitespace-nowrap shrink-0 shadow-sm"
        >
          <span className="text-xl">←</span>
          All About ADHD
        </button>
      </div>

      {/* ===== REFERENCES SECTION ===== */}
      <div className="clear-both mt-16 font-spartan">
        <h3 className="font-bold mb-5 text-xl text-[#0c264d]">References</h3>

        <div className="mb-6">
          <h4 className="text-sm uppercase tracking-wider text-[#10b981] font-bold mb-3 border-b border-[#10b981] border-opacity-20 pb-1">
            Cited Studies & Statistics
          </h4>
          <div
            className="text-xs space-y-3 text-slate-600 leading-relaxed"
            style={{ textIndent: 0 }}
          >
            <p>
              1. Faraone, S. V., et al. (2015). Attention-deficit/hyperactivity disorder. <i>Nature Reviews Disease Primers</i>.
            </p>
            <p>
              2. Cerrillo-Urbina, A. J., et al. (2015). The effects of physical exercise in children with attention deficit hyperactivity disorder: A systematic review and meta-analysis of randomized control trials. <i>Child: Care, Health and Development</i>.
            </p>
            <p>
              3. Cortese, S., et al. (2009). Sleep in children with attention-deficit/hyperactivity disorder: Meta-analysis of subjective and objective studies. <i>Journal of the American Academy of Child & Adolescent Psychiatry</i>.
            </p>
            <p>
              4. Sobanski, E., et al. (2008). Sleep in adults with attention deficit hyperactivity disorder (ADHD) before and during treatment with methylphenidate: A controlled polysomnographic study. <i>Sleep</i>.
            </p>
            <p>
              5. Fallone, G., et al. (2005). Experimental restriction of sleep opportunity in children: Effects on teacher ratings. <i>Sleep</i>.
            </p>
            <p>
              6. Chervin, R. D., et al. (1997). Symptoms of sleep disorders, inattention, and hyperactivity in children. <i>Sleep</i>.
            </p>
            <p>
              7. Bloch, M. H., & Qawasmi, A. (2011). Omega-3 fatty acid supplementation for the treatment of children with attention-deficit/hyperactivity disorder symptomatology: Systematic review and meta-analysis. <i>Journal of the American Academy of Child & Adolescent Psychiatry</i>.
            </p>
            <p>
              8. Nigg, J. T., et al. (2012). Meta-analysis of attention-deficit/hyperactivity disorder or attention-deficit/hyperactivity disorder symptoms, restriction diet, and synthetic food color additives. <i>Journal of the American Academy of Child & Adolescent Psychiatry</i>.
            </p>
            <p>
              9. Cairncross, M., & Miller, C. J. (2016). The effectiveness of mindfulness-based therapies for ADHD: A meta-analytic review. <i>Journal of Attention Disorders</i>.
            </p>
          </div>
        </div>

        <div>
          <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
            Background Sources
          </h4>
          <ul
            className="list-none text-xs space-y-3 text-slate-600 leading-relaxed p-0 m-0"
            style={{ textIndent: 0 }}
          >
            <li>
              Cajochen, C., et al. (2011). Evening exposure to a light-emitting diodes (LED)-backlit computer screen affects circadian physiology and cognitive performance. <i>Journal of Applied Physiology</i>.
            </li>
            <li>
              Chang, Y. K., et al. (2012). Effect of acute exercise on executive function in children with attention deficit hyperactivity disorder. <i>Archives of Clinical Neuropsychology</i>.
            </li>
            <li>
              Corkum, P., et al. (1998). Sleep disturbances in children with attention-deficit/hyperactivity disorder. <i>Journal of the American Academy of Child & Adolescent Psychiatry</i>.
            </li>
            <li>
              Fedewa, A. L., & Ahn, S. (2011). The effects of physical activity and physical fitness on children's achievement and cognitive outcomes: A meta-analysis. <i>Research Quarterly for Exercise and Sport</i>.
            </li>
            <li>
              Gapin, J. I., et al. (2011). The effects of physical activity on attention deficit hyperactivity disorder symptoms: The evidence. <i>Preventive Medicine</i>.
            </li>
            <li>
              Gruber, R., et al. (2011). Impact of sleep extension and restriction on children's emotional lability and impulsivity. <i>Pediatrics</i>.
            </li>
            <li>
              Hillman, C. H., et al. (2008). Be smart, exercise your heart: Exercise effects on brain and cognition. <i>Nature Reviews Neuroscience</i>.
            </li>
            <li>
              Mahar, M. T., et al. (2006). Effects of a classroom-based program on physical activity and on-task behavior. <i>Medicine & Science in Sports & Exercise</i>.
            </li>
            <li>
              Medina, J. A., et al. (2010). Exercise impact on sustained attention of ADHD children, methylphenidate effects. <i>ADHD Attention Deficit and Hyperactivity Disorders</i>.
            </li>
            <li>
              Neeper, S. A., et al. (1995). Exercise and brain neurotrophins. <i>Nature</i>.
            </li>
            <li>
              Ratey, J. J., & Loehr, J. E. (2011). The positive impact of physical activity on cognition during adulthood: A review of underlying mechanisms, evidence and recommendations. <i>Reviews in the Neurosciences</i>.
            </li>
            <li>
              van de Weijer-Bergsma, E., et al. (2012). The effectiveness of mindfulness training on behavioral problems and attentional functioning in adolescents with ADHD. <i>Journal of Child and Family Studies</i>.
            </li>
            <li>
              Wigal, S. B., et al. (2013). Exercise: Applications to childhood ADHD. <i>Journal of Attention Disorders</i>.
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

function SelfManagementContent({ setCurrentArticle }: SupportTabProps) {
  return (
    <div className="space-y-8 animate-fadeIn">
      {/* ==========================================
          SECTION 1: SELF-MANAGEMENT & MOTIVATION (Dark Cyan #0A9DC4 + Gold #ffd166)
      ========================================== */}
      <section className="bg-[#0A9DC4]/15 border-2 border-[#0A9DC4] rounded-xl p-6 shadow-sm flow-root">
        <p className="text-xs uppercase tracking-wider text-[#0c264d] font-bold text-center mb-1">
          External Scaffolding
        </p>
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Self-Management Strategies and Tools
        </h2>

        <ImageWithFallback
          src="/images/adhd/adhd-tools-organizing-at-work.webp"
          alt="Self-management tools and apps for ADHD"
          className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#0A9DC4]"
        />

        <div className="max-w-5xl mx-auto space-y-6">
          <div className="bg-white rounded-xl p-6 border border-[#0c264d]/15 shadow-sm space-y-4">
            <p className="text-sm text-slate-700 leading-relaxed">
              Individuals with ADHD benefit from developing personalized systems and tools to compensate for executive function challenges. Effective self-management involves creating external supports to reduce cognitive load and build consistent routines.
            </p>
            <div className="bg-[#f4f4f4] rounded-xl p-5 space-y-2">
              <span className="inline-block text-xs uppercase tracking-wider font-bold px-4 py-1.5 rounded-full bg-[#ffd166] text-[#0c264d]">
                Key Insight
              </span>
              <p className="text-sm text-slate-700 leading-relaxed">
                The goal isn't to work harder, but to work smarter by building systems that compensate for ADHD-related executive function challenges.
              </p>
            </div>
          </div>

          {/* V4 YouTube Video Embed 1 (Style A) */}
          <div className="bg-white p-6 rounded-xl border border-[#0c264d]/15 shadow-sm max-w-2xl mx-auto w-full space-y-4">
            <div className="text-center space-y-2">
              <span className="inline-block text-xs uppercase tracking-wider font-bold px-4 py-1.5 rounded-full bg-[#0A9DC4] text-white">
                Featured Video
              </span>
              <h3 className="text-[#0c264d] font-bold text-lg font-spartan">
                Finding Motivation with ADHD
              </h3>
            </div>
            <div className="relative w-full overflow-hidden pt-[56.25%] rounded-lg shadow-inner border border-[#0c264d] border-opacity-10 bg-slate-50">
              <iframe
                className="absolute top-0 left-0 w-full h-full rounded-lg"
                src="https://www.youtube.com/embed/OM0Xv0eVGtY?rel=0"
                title="Video about finding motivation for those with ADHD"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION 2: TIME MANAGEMENT STRATEGIES (Gold #ffd166 + Dark Cyan #0A9DC4)
      ========================================== */}
      <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Time Management Strategies
        </h2>

        <div className="max-w-5xl mx-auto space-y-6">
          {/* 4-Cell Time Management Hairline Sheet */}
          <div className="bg-white rounded-xl border border-[#0c264d]/15 shadow-sm overflow-hidden">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-[#0c264d]/15">
              <div className="bg-white p-6 space-y-2.5">
                <span className="inline-block text-xs uppercase tracking-wider font-bold px-4 py-1.5 rounded-full bg-[#0A9DC4] text-white">
                  01 · External Cues
                </span>
                <h3 className="font-bold text-[#0c264d] text-base">
                  Visual Timers and Alarms
                </h3>
                <p className="text-xs text-slate-700 leading-relaxed">
                  External cues help compensate for difficulty with time perception
                </p>
              </div>

              <div className="bg-white p-6 space-y-2.5">
                <span className="inline-block text-xs uppercase tracking-wider font-bold px-4 py-1.5 rounded-full bg-[#ffd166] text-[#0c264d]">
                  02 · Scheduling
                </span>
                <h3 className="font-bold text-[#0c264d] text-base">
                  Time Blocking
                </h3>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Scheduling specific activities in dedicated time slots
                </p>
              </div>

              <div className="bg-white p-6 space-y-2.5">
                <span className="inline-block text-xs uppercase tracking-wider font-bold px-4 py-1.5 rounded-full bg-[#ffd166] text-[#0c264d]">
                  03 · Focus Sprints
                </span>
                <h3 className="font-bold text-[#0c264d] text-base">
                  The Pomodoro Technique
                </h3>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Working in focused 25-minute intervals with short breaks
                </p>
              </div>

              <div className="bg-white p-6 space-y-2.5">
                <span className="inline-block text-xs uppercase tracking-wider font-bold px-4 py-1.5 rounded-full bg-[#0A9DC4] text-white">
                  04 · Task Switching
                </span>
                <h3 className="font-bold text-[#0c264d] text-base">
                  Transition Warnings
                </h3>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Setting alerts 5-10 minutes before activities change
                </p>
              </div>
            </div>
          </div>

          {/* V4 YouTube Video Embed 2 (Style A) */}
          <div className="bg-white p-6 rounded-xl border border-[#0c264d]/15 shadow-sm max-w-2xl mx-auto w-full space-y-4">
            <div className="text-center space-y-2">
              <span className="inline-block text-xs uppercase tracking-wider font-bold px-4 py-1.5 rounded-full bg-[#ffd166] text-[#0c264d]">
                Featured Video
              </span>
              <h3 className="text-[#0c264d] font-bold text-lg font-spartan">
                Time Management for ADHD
              </h3>
            </div>
            <div className="relative w-full overflow-hidden pt-[56.25%] rounded-lg shadow-inner border border-[#0c264d] border-opacity-10 bg-slate-50">
              <iframe
                className="absolute top-0 left-0 w-full h-full rounded-lg"
                src="https://www.youtube.com/embed/YLkOZhROvA4?rel=0"
                title="Time Management Strategies for ADHD"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION 3: ORGANIZATION & TASK MANAGEMENT (Dark Cyan #0A9DC4 + Gold #ffd166)
      ========================================== */}
      <section className="bg-[#0A9DC4]/15 border-2 border-[#0A9DC4] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Organization Systems & Task Management
        </h2>

        <div className="max-w-5xl mx-auto bg-white rounded-xl border border-[#0c264d]/15 shadow-sm overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-[#0c264d]/15">
            {/* Organization Systems Column */}
            <div className="bg-white p-6 space-y-5">
              <div className="pb-3 border-b border-[#0c264d]/10 space-y-2.5">
                <span className="inline-block text-xs uppercase tracking-wider font-bold px-4 py-1.5 rounded-full bg-[#0A9DC4] text-white">
                  01 · Spatial & Digital Order
                </span>
                <h3 className="text-[#0c264d] font-bold text-lg">
                  Organization Systems
                </h3>
              </div>

              <div className="divide-y divide-[#0c264d]/10">
                <div className="pb-4">
                  <h4 className="font-bold text-[#0c264d] text-sm mb-1">
                    Everything in Its Place
                  </h4>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    Consistent homes for commonly used items (keys, wallet, phone)
                  </p>
                </div>
                <div className="py-4">
                  <h4 className="font-bold text-[#0c264d] text-sm mb-1">
                    Physical Filing Systems
                  </h4>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    Color-coding, labeled bins, and visual organization
                  </p>
                </div>
                <div className="py-4">
                  <h4 className="font-bold text-[#0c264d] text-sm mb-1">
                    Digital Organization
                  </h4>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    Cloud storage, naming conventions, and folder structures
                  </p>
                </div>
                <div className="pt-4">
                  <h4 className="font-bold text-[#0c264d] text-sm mb-1">
                    Minimal Clutter
                  </h4>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    Reducing visual distractions and decision fatigue
                  </p>
                </div>
              </div>
            </div>

            {/* Task Management Column */}
            <div className="bg-white p-6 space-y-5">
              <div className="pb-3 border-b border-[#0c264d]/10 space-y-2.5">
                <span className="inline-block text-xs uppercase tracking-wider font-bold px-4 py-1.5 rounded-full bg-[#ffd166] text-[#0c264d]">
                  02 · Execution & Follow-Through
                </span>
                <h3 className="text-[#0c264d] font-bold text-lg">
                  Task Management
                </h3>
              </div>

              <div className="divide-y divide-[#0c264d]/10">
                <div className="pb-4">
                  <h4 className="font-bold text-[#0c264d] text-sm mb-1">
                    To-Do Lists
                  </h4>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    External memory aids to track commitments and responsibilities
                  </p>
                </div>
                <div className="py-4">
                  <h4 className="font-bold text-[#0c264d] text-sm mb-1">
                    Breaking Down Projects
                  </h4>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    Dividing large tasks into smaller, manageable steps
                  </p>
                </div>
                <div className="py-4">
                  <h4 className="font-bold text-[#0c264d] text-sm mb-1">
                    Prioritization Methods
                  </h4>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    Using systems like Eisenhower Matrix (urgent/important)
                  </p>
                </div>
                <div className="pt-4">
                  <h4 className="font-bold text-[#0c264d] text-sm mb-1">
                    Accountability Partners
                  </h4>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    Body doubling or check-ins with others for motivation
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION 4: TECHNOLOGY, ENVIRONMENT & EMOTIONAL REGULATION (Gold #ffd166 + Dark Cyan #0A9DC4)
      ========================================== */}
      <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Technology, Environment & Emotional Regulation
        </h2>

        <div className="max-w-5xl mx-auto space-y-6">
          {/* Technology and Apps 3-Column Sheet */}
          <div className="bg-white rounded-xl border border-[#0c264d]/15 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-[#0c264d]/15 space-y-2">
              <span className="inline-block text-xs uppercase tracking-wider font-bold px-4 py-1.5 rounded-full bg-[#0A9DC4]/15 text-[#0c264d]">
                Digital Support
              </span>
              <h3 className="text-[#0c264d] font-bold text-lg">
                Technology and Apps
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed">
                Digital tools can provide structure and reminders for individuals with ADHD:
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-[#0c264d]/15">
              <div className="bg-white p-5 space-y-2.5">
                <span className="inline-block text-xs uppercase tracking-wider font-bold px-4 py-1.5 rounded-full bg-[#0A9DC4] text-white">
                  Task Apps
                </span>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Todoist, Things, TickTick for tracking responsibilities
                </p>
              </div>

              <div className="bg-white p-5 space-y-2.5">
                <span className="inline-block text-xs uppercase tracking-wider font-bold px-4 py-1.5 rounded-full bg-[#ffd166] text-[#0c264d]">
                  Calendar Apps
                </span>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Google Calendar, Fantastical with multiple reminders
                </p>
              </div>

              <div className="bg-white p-5 space-y-2.5">
                <span className="inline-block text-xs uppercase tracking-wider font-bold px-4 py-1.5 rounded-full bg-[#0A9DC4] text-white">
                  Focus Apps
                </span>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Forest, Freedom, Cold Turkey to block distractions
                </p>
              </div>
            </div>
          </div>

          {/* Environment & Emotional Regulation 2-Column Sheet */}
          <div className="bg-white rounded-xl border border-[#0c264d]/15 shadow-sm overflow-hidden">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-[#0c264d]/15">
              {/* Environmental Modifications */}
              <div className="bg-white p-6 space-y-4">
                <div className="pb-3 border-b border-[#0c264d]/10 space-y-2.5">
                  <span className="inline-block text-xs uppercase tracking-wider font-bold px-4 py-1.5 rounded-full bg-[#ffd166] text-[#0c264d]">
                    Physical Setup
                  </span>
                  <h3 className="text-[#0c264d] font-bold text-lg">
                    Environmental Modifications
                  </h3>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    Optimizing the physical environment can significantly reduce distractions and support focus:
                  </p>
                </div>

                <div className="divide-y divide-[#0c264d]/10">
                  <div className="pb-3.5">
                    <h4 className="font-bold text-[#0c264d] text-sm mb-1">
                      Noise Management
                    </h4>
                    <p className="text-xs text-slate-700 leading-relaxed">
                      Noise-canceling headphones or white noise for auditory distractions
                    </p>
                  </div>
                  <div className="py-3.5">
                    <h4 className="font-bold text-[#0c264d] text-sm mb-1">
                      Visual Clarity
                    </h4>
                    <p className="text-xs text-slate-700 leading-relaxed">
                      Removing visual clutter from work surfaces
                    </p>
                  </div>
                  <div className="py-3.5">
                    <h4 className="font-bold text-[#0c264d] text-sm mb-1">
                      Movement Options
                    </h4>
                    <p className="text-xs text-slate-700 leading-relaxed">
                      Fidget tools or standing desk options for physical movement needs
                    </p>
                  </div>
                  <div className="pt-3.5">
                    <h4 className="font-bold text-[#0c264d] text-sm mb-1">
                      Dedicated Workspace
                    </h4>
                    <p className="text-xs text-slate-700 leading-relaxed">
                      Separate workspace from leisure areas
                    </p>
                  </div>
                </div>
              </div>

              {/* Emotional Regulation Strategies */}
              <div className="bg-white p-6 space-y-4">
                <div className="pb-3 border-b border-[#0c264d]/10 space-y-2.5">
                  <span className="inline-block text-xs uppercase tracking-wider font-bold px-4 py-1.5 rounded-full bg-[#0A9DC4] text-white">
                    Self-Regulation
                  </span>
                  <h3 className="text-[#0c264d] font-bold text-lg">
                    Emotional Regulation Strategies
                  </h3>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    Managing emotional dysregulation is often a key challenge for individuals with ADHD:
                  </p>
                </div>

                <div className="divide-y divide-[#0c264d]/10">
                  <div className="pb-3.5">
                    <h4 className="font-bold text-[#0c264d] text-sm mb-1">
                      Awareness Building
                    </h4>
                    <p className="text-xs text-slate-700 leading-relaxed">
                      Developing awareness of emotional triggers and patterns
                    </p>
                  </div>
                  <div className="py-3.5">
                    <h4 className="font-bold text-[#0c264d] text-sm mb-1">
                      Response Pause
                    </h4>
                    <p className="text-xs text-slate-700 leading-relaxed">
                      Building a pause between stimulus and response
                    </p>
                  </div>
                  <div className="py-3.5">
                    <h4 className="font-bold text-[#0c264d] text-sm mb-1">
                      Relaxation Techniques
                    </h4>
                    <p className="text-xs text-slate-700 leading-relaxed">
                      Deep breathing, progressive muscle relaxation
                    </p>
                  </div>
                  <div className="pt-3.5">
                    <h4 className="font-bold text-[#0c264d] text-sm mb-1">
                      Challenging Negative Thoughts
                    </h4>
                    <p className="text-xs text-slate-700 leading-relaxed">
                      Identifying and challenging negative self-talk
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Inset Remember Plate */}
          <div className="bg-white rounded-xl p-5 border border-[#0c264d]/15 shadow-sm">
            <div className="bg-[#f4f4f4] rounded-lg p-5 space-y-2">
              <span className="inline-block text-xs uppercase tracking-wider font-bold px-4 py-1.5 rounded-full bg-[#ffd166] text-[#0c264d]">
                Remember
              </span>
              <p className="text-sm text-slate-700 leading-relaxed">
                Self-management strategies work best when tailored to your unique needs and consistently practiced. Be patient with yourself as you develop new habits and systems.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* BOTTOM BACK BUTTON (Immediately Before References) */}
      <div className="mt-8 mb-12 flex justify-end w-full clear-both">
        <button
          type="button"
          onClick={() => setCurrentArticle?.('adhd')}
          className="bg-[#ffd166] hover:bg-[#0c264d] text-[#0c264d] hover:text-white font-normal py-3 px-6 rounded-lg transition-colors duration-200 flex items-center gap-2 whitespace-nowrap shrink-0 shadow-sm"
        >
          <span className="text-xl">←</span>
          All About ADHD
        </button>
      </div>

      {/* ===== REFERENCES SECTION ===== */}
      <div className="clear-both mt-16 font-spartan">
        <h3 className="font-bold mb-5 text-xl text-[#0c264d]">References</h3>

        <div>
          <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
            Background Sources
          </h4>
          <ul
            className="list-none text-xs space-y-3 text-slate-600 leading-relaxed p-0 m-0"
            style={{ textIndent: 0 }}
          >
            <li>
              Barkley, R. A., et al. (1997). Sense of time in children with ADHD: Effects of duration, distraction, and stimulant medication. <i>Journal of the International Neuropsychological Society</i>.
            </li>
            <li>
              Brown, T. E. (2013). <i>A New Understanding of ADHD in Children and Adults: Executive Function Impairments</i>. Routledge.
            </li>
            <li>
              Dawson, P., & Guare, R. (2009). <i>Smart but Scattered: The Revolutionary "Executive Skills" Approach to Helping Kids Reach Their Potential</i>. Guilford Press.
            </li>
            <li>
              Lally, P., et al. (2010). How are habits formed: Modelling habit formation in the real world. <i>European Journal of Social Psychology</i>.
            </li>
            <li>
              Powell, L., et al. (2018). ADHD: Is there an app for that? A suitability assessment of apps for the parents of children and young people with ADHD. <i>JMIR mHealth and uHealth</i>.
            </li>
            <li>
              Sarver, D. E., et al. (2015). Hyperactivity in attention-deficit/hyperactivity disorder (ADHD): Impairing deficit or compensatory behavior? <i>Journal of Abnormal Child Psychology</i>.
            </li>
            <li>
              Shaw, P., et al. (2014). Emotion dysregulation in attention deficit hyperactivity disorder. <i>American Journal of Psychiatry</i>.
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

// ---------------------------------------------------------
// MAIN EXPORT COMPONENT
// ---------------------------------------------------------

export function ADHDSupport({ setCurrentArticle, initialTab }: ADHDSupportProps) {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeTab = searchParams.get('tab') || initialTab || 'overview';

  const handleTabChange = (newTab: string) => {
    setSearchParams({ tab: newTab });
  };

  useEffect(() => {
    if (initialTab) {
      handleTabChange(initialTab);
    }
  }, [initialTab]);

  const tabs = [
    { id: 'overview', label: 'Overview & Approach' },
    { id: 'medical', label: 'Medical Treatments' },
    { id: 'behavioral', label: 'Behavioral & Therapeutic' },
    { id: 'educational', label: 'Educational & Workplace' },
    { id: 'lifestyle', label: 'Lifestyle Modifications' },
    { id: 'self-management', label: 'Self-Management & Tools' },
  ];

  return (
    <article className="max-w-full w-full min-w-0 font-spartan text-[#0c264d]">
      {/* HEADER */}
      <div className="pb-6 border-b-4 border-[#0c264d] mb-10 mt-6 flex flex-col md:flex-row md:items-start justify-between gap-6">
        <h1 className="text-3xl font-normal text-[#0c264d]">
          ADHD: Support & Management
        </h1>

        <button
          type="button"
          onClick={() => setCurrentArticle?.('adhd')}
          className="bg-[#ffd166] hover:bg-[#0c264d] text-[#0c264d] hover:text-white font-normal py-3 px-6 rounded-lg transition-colors duration-200 flex items-center gap-2 whitespace-nowrap shrink-0 shadow-sm self-start"
        >
          <span className="text-xl">←</span>
          All About ADHD
        </button>
      </div>

      {/* TAB NAVIGATION */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 mb-10">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => handleTabChange(tab.id)}
            className={`px-4 py-3 rounded-lg text-sm transition-colors font-normal shadow-sm ${
              activeTab === tab.id
                ? 'bg-[#0A9DC4] text-white shadow-md'
                : 'bg-[#ffd166] text-[#0c264d] hover:bg-[#0c264d] hover:text-white'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* ACTIVE TAB CONTENT */}
      <div className="min-h-[400px]">
        {activeTab === 'overview' && (
          <OverviewContent setCurrentArticle={setCurrentArticle} />
        )}
        {activeTab === 'medical' && (
          <MedicalContent setCurrentArticle={setCurrentArticle} />
        )}
        {activeTab === 'behavioral' && (
          <BehavioralContent setCurrentArticle={setCurrentArticle} />
        )}
        {activeTab === 'educational' && (
          <EducationalContent setCurrentArticle={setCurrentArticle} />
        )}
        {activeTab === 'lifestyle' && (
          <LifestyleContent setCurrentArticle={setCurrentArticle} />
        )}
        {activeTab === 'self-management' && (
          <SelfManagementContent setCurrentArticle={setCurrentArticle} />
        )}
      </div>
    </article>
  );
}