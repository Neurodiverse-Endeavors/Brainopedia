import { ImageWithFallback } from '../../figma/ImageWithFallback';

interface ADHDSupportTabOverviewProps {
  setCurrentArticle?: (article: string) => void;
}

export function ADHDSupportTabOverview({
  setCurrentArticle,
}: ADHDSupportTabOverviewProps = {}) {
  return (
    <div className="space-y-8 animate-fadeIn w-full max-w-full min-w-0">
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