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
          Overview &amp; Approach
        </p>
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Comprehensive Treatment Approaches
        </h2>

        <ImageWithFallback
          src="/images/adhd/adhd-support-overview-gray-happy-sad-brain.webp"
          alt="ADHD treatment and support overview"
          className="block mx-auto w-80 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#2abcd4]"
        />

        {/* 2-Column Editorial Split Dossier (Matched md:h-12 Bars, Light-Blue Header Over bg-[#ffd166]/15) */}
        <div className="max-w-5xl mx-auto bg-white rounded-xl border border-[#0c264d]/20 shadow-sm overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-[#0c264d]/15">
            <div className="bg-white flex flex-col">
              <div className="bg-[#2abcd4] text-[#0c264d] border-b border-[#0c264d]/15 px-5 py-2.5 min-h-[46px] md:h-12 flex items-center">
                <span className="block text-xs sm:text-[13px] uppercase tracking-wider font-bold leading-tight">
                  Individualized Care
                </span>
              </div>
              <div className="p-6 flex-1 bg-[#ffd166]/15">
                <p className="text-sm text-slate-700 leading-relaxed text-left">
                  ADHD is now understood as a chronic, life-course persistent disorder requiring ongoing, integrated treatment across development. Effective ADHD management typically involves a multimodal approach combining several treatment strategies. There is no one-size-fits-all solution; the best treatment plan is individualized based on age, symptom severity, co-occurring conditions, personal preferences, and life circumstances.
                </p>
              </div>
            </div>

            <div className="bg-white flex flex-col">
              <div className="bg-[#ffd166] text-[#0c264d] border-b border-[#0c264d]/15 px-5 py-2.5 min-h-[46px] md:h-12 flex items-center">
                <span className="block text-xs sm:text-[13px] uppercase tracking-wider font-bold leading-tight">
                  Combined Evidence
                </span>
              </div>
              <div className="p-6 flex-1">
                <p className="text-sm text-slate-700 leading-relaxed text-left">
                  The most effective treatment plans often include medication, behavioral interventions, educational or workplace accommodations, lifestyle modifications, and support systems. Research consistently shows that combination treatments are more effective than any single intervention alone. The landmark MTA study demonstrated that combined medication and behavioral treatment produced the best outcomes for children with ADHD.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1, 2</sup>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION 2: TREATMENT SEQUENCING (Gold #ffd166 + Cyan #2abcd4)
      ========================================== */}
      <section className="bg-[#0a9dc4]/20  border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Treatment Sequencing
        </h2>

        <ImageWithFallback
          src="/images/adhd/adhd-support-overview-charts-running.webp"
          alt="Treatment approach charts and outcomes"
          className="block mx-auto w-64 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#ffd166]"
        />

        <div className="max-w-5xl mx-auto bg-white rounded-xl border border-[#0c264d]/20 shadow-sm overflow-hidden">
          <div className="bg-[#ffd166] text-[#0c264d] border-b border-[#0c264d]/15 px-5 py-2.5 min-h-[46px] flex items-center">
            <span className="block text-sm uppercase tracking-wider font-bold leading-tight">
              Adaptive Starting Points
            </span>
          </div>
          <div className="p-6">
            <p className="text-sm text-slate-700 leading-relaxed text-left">
              Recent research on treatment sequencing suggests that starting with behavioral interventions first may be more effective and cost less than medication-first approaches, particularly for reducing classroom discipline referrals and disruptive behaviors.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup> However, the optimal treatment sequence depends on individual circumstances, severity of symptoms, and treatment response. Many individuals benefit from combining both medication and behavioral interventions from the outset.
            </p>
          </div>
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
          className="block mx-auto w-80 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#2abcd4]"
        />

        <div className="max-w-5xl mx-auto space-y-5">
          {/* Typographic Stat Ribbon (12px+ Floor) */}
          <div className="bg-white rounded-xl border border-[#0c264d]/20 shadow-sm overflow-hidden">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-[#0c264d]/15">
              <div className="bg-white p-5 text-center">
                <div className="text-3xl font-bold text-[#0c264d] tracking-tight">
                  31%
                </div>
                <div className="text-xs uppercase tracking-wider font-bold text-[#0c264d]/80 mt-1">
                  Families Receiving Behavioral Parent Training
                </div>
              </div>
              <div className="bg-[#ffd166]/20 p-5 text-center">
                <div className="text-3xl font-bold text-[#0c264d] tracking-tight">
                  32%
                </div>
                <div className="text-xs uppercase tracking-wider font-bold text-[#0c264d]/80 mt-1">
                  Families Receiving Classroom Management Support
                </div>
              </div>
            </div>
          </div>

          {/* Light-Blue Header Card Over bg-[#ffd166]/15 Body */}
          <div className="bg-white rounded-xl border border-[#0c264d]/20 shadow-sm overflow-hidden">
            <div className="bg-[#2abcd4] text-[#0c264d] border-b border-[#0c264d]/15 px-5 py-2.5 min-h-[46px] flex items-center">
              <span className="block text-sm uppercase tracking-wider font-bold leading-tight">
                Research-to-Practice Gap
              </span>
            </div>
            <div className="p-6 bg-[#ffd166]/15">
              <p className="text-sm text-slate-700 leading-relaxed text-left">
                Despite strong evidence supporting psychosocial interventions, there is a significant gap between research and practice. Recent data indicates that only 31% of families of children with ADHD receive behavioral parent training, and just 32% receive behavioral classroom management interventions.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">4, 5</sup> Barriers include workforce shortages, lack of available providers trained in evidence-based approaches, and practical challenges such as transportation, childcare, and scheduling conflicts.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION 4: MULTIMODAL ADHD TREATMENT APPROACH (Gold #ffd166 + Cyan #2abcd4)
      ========================================== */}
      <section className="bg-[#0a9dc4]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-3 text-2xl text-center">
          Multimodal ADHD Treatment Approach
        </h2>
        <p className="text-sm text-slate-700 leading-relaxed text-left max-w-3xl mx-auto mb-8">
          Research shows combination treatments are more effective than any single intervention alone.
        </p>

        {/* 6-Cell Multimodal Hairline Ledger (Matched md:h-12 Bars, Light-Blue Headers Over bg-[#ffd166]/15, No Numbers) */}
        <div className="max-w-5xl mx-auto bg-white rounded-xl border border-[#0c264d]/20 shadow-sm overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-[#0c264d]/15">
            {/* Card 1: Light-Blue Header -> bg-[#ffd166]/15 Body */}
            <div className="bg-white flex flex-col">
              <div className="bg-[#2abcd4] text-[#0c264d] border-b border-[#0c264d]/15 px-5 py-2.5 min-h-[46px] md:h-12 flex items-center">
                <span className="block text-sm uppercase tracking-wider font-bold leading-tight">
                  Medical
                </span>
              </div>
              <div className="p-6 space-y-3 flex-1 bg-[#ffd166]/15">
                <h3 className="text-[#0c264d] font-bold text-base">
                  Medication
                </h3>
                <p className="text-xs text-slate-700 leading-relaxed text-left">
                  Stimulant and non-stimulant options to improve focus and reduce ADHD symptoms
                </p>
                <ul className="list-disc ml-5 text-xs space-y-1.5 text-slate-700 leading-relaxed text-left">
                  <li>First-line treatment for moderate to severe symptoms</li>
                  <li>Individualized dosing and monitoring</li>
                </ul>
              </div>
            </div>

            {/* Card 2: Gold Header -> White Body */}
            <div className="bg-white flex flex-col">
              <div className="bg-[#ffd166] text-[#0c264d] border-b border-[#0c264d]/15 px-5 py-2.5 min-h-[46px] md:h-12 flex items-center">
                <span className="block text-sm uppercase tracking-wider font-bold leading-tight">
                  Therapy
                </span>
              </div>
              <div className="p-6 space-y-3 flex-1">
                <h3 className="text-[#0c264d] font-bold text-base">
                  Behavioral Interventions
                </h3>
                <p className="text-xs text-slate-700 leading-relaxed text-left">
                  Therapy, CBT, coaching, and skill development strategies
                </p>
                <ul className="list-disc ml-5 text-xs space-y-1.5 text-slate-700 leading-relaxed text-left">
                  <li>Cognitive Behavioral Therapy (CBT)</li>
                  <li>Parent training &amp; executive function coaching</li>
                </ul>
              </div>
            </div>

            {/* Card 3: Light-Blue Header (Slightly Smaller Font for Longer Label) -> bg-[#ffd166]/15 Body */}
            <div className="bg-white flex flex-col">
              <div className="bg-[#2abcd4] text-[#0c264d] border-b border-[#0c264d]/15 px-5 py-2.5 min-h-[46px] md:h-12 flex items-center">
                <span className="block text-xs sm:text-[13px] uppercase tracking-wider font-bold leading-tight">
                  Accommodations
                </span>
              </div>
              <div className="p-6 space-y-3 flex-1 bg-[#ffd166]/15">
                <h3 className="text-[#0c264d] font-bold text-base">
                  Educational &amp; Workplace
                </h3>
                <p className="text-xs text-slate-700 leading-relaxed text-left">
                  IEP/504 plans and reasonable workplace accommodations
                </p>
                <ul className="list-disc ml-5 text-xs space-y-1.5 text-slate-700 leading-relaxed text-left">
                  <li>School-based support and modifications</li>
                  <li>Environmental adaptations</li>
                </ul>
              </div>
            </div>

            {/* Card 4: Gold Header -> White Body */}
            <div className="bg-white flex flex-col">
              <div className="bg-[#ffd166] text-[#0c264d] border-b border-[#0c264d]/15 px-5 py-2.5 min-h-[46px] md:h-12 flex items-center">
                <span className="block text-sm uppercase tracking-wider font-bold leading-tight">
                  Daily Health
                </span>
              </div>
              <div className="p-6 space-y-3 flex-1">
                <h3 className="text-[#0c264d] font-bold text-base">
                  Lifestyle Modifications
                </h3>
                <p className="text-xs text-slate-700 leading-relaxed text-left">
                  Exercise, sleep, nutrition, mindfulness, and stress management
                </p>
                <ul className="list-disc ml-5 text-xs space-y-1.5 text-slate-700 leading-relaxed text-left">
                  <li>Regular physical exercise &amp; sleep hygiene</li>
                  <li>Balanced nutrition and hydration</li>
                </ul>
              </div>
            </div>

            {/* Card 5: Light-Blue Header -> bg-[#ffd166]/15 Body */}
            <div className="bg-white flex flex-col">
              <div className="bg-[#2abcd4] text-[#0c264d] border-b border-[#0c264d]/15 px-5 py-2.5 min-h-[46px] md:h-12 flex items-center">
                <span className="block text-sm uppercase tracking-wider font-bold leading-tight">
                  Community
                </span>
              </div>
              <div className="p-6 space-y-3 flex-1 bg-[#ffd166]/15">
                <h3 className="text-[#0c264d] font-bold text-base">
                  Support Systems
                </h3>
                <p className="text-xs text-slate-700 leading-relaxed text-left">
                  Family, friends, support groups, and community resources
                </p>
                <ul className="list-disc ml-5 text-xs space-y-1.5 text-slate-700 leading-relaxed text-left">
                  <li>Family education and involvement</li>
                  <li>Peer support groups &amp; advocacy</li>
                </ul>
              </div>
            </div>

            {/* Card 6: Gold Header -> White Body */}
            <div className="bg-white flex flex-col">
              <div className="bg-[#ffd166] text-[#0c264d] border-b border-[#0c264d]/15 px-5 py-2.5 min-h-[46px] md:h-12 flex items-center">
                <span className="block text-sm uppercase tracking-wider font-bold leading-tight">
                  Systems
                </span>
              </div>
              <div className="p-6 space-y-3 flex-1">
                <h3 className="text-[#0c264d] font-bold text-base">
                  Self-Management Tools
                </h3>
                <p className="text-xs text-slate-700 leading-relaxed text-left">
                  Organizational systems, time management, and productivity strategies
                </p>
                <ul className="list-disc ml-5 text-xs space-y-1.5 text-slate-700 leading-relaxed text-left">
                  <li>Digital and physical planning tools</li>
                  <li>Routine and structure building</li>
                </ul>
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
          className="bg-[#ffd166] hover:bg-[#0c264d] text-[#0c264d] hover:text-white font-normal py-3 px-6 rounded-lg transition-colors duration-200 flex items-center gap-2 whitespace-nowrap shrink-0 shadow-sm text-sm"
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
            Cited Studies &amp; Statistics
          </h4>
          <div
            className="text-xs space-y-3 text-slate-600 leading-relaxed text-left"
            style={{ textIndent: 0 }}
          >
            <p>
              1. MTA Cooperative Group. (1999). A 14-month randomized clinical trial of treatment strategies for attention-deficit/hyperactivity disorder. <i>Archives of General Psychiatry</i>.
            </p>
            <p>
              2. Cortese, S., et al. (2018). Comparative efficacy and tolerability of medications for attention-deficit hyperactivity disorder in children, adolescents, and adults: a systematic review and network meta-analysis. <i>The Lancet Psychiatry</i>.
            </p>
            <p>
              3. Pelham, W. E., Jr., et al. (2016). Sequential, adaptive, behavioral and pharmacological treatment for childhood ADHD. <i>Journal of Clinical Child &amp; Adolescent Psychology</i>.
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
            className="list-none text-xs space-y-3 text-slate-600 leading-relaxed text-left p-0 m-0"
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