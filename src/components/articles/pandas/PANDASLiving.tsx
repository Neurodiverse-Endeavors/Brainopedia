import { useSearchParams } from 'react-router-dom';
import { ImageWithFallback } from '../../figma/ImageWithFallback';
import {
  Activity,
  Clock,
  ShieldAlert,
  Heart,
  Users,
  Globe,
  Compass,
  GraduationCap,
  BookOpen,
  Brain,
  Sun,
} from 'lucide-react';

type TabId = 'course' | 'family' | 'school';

interface PANDASLivingProps {
  setCurrentArticle?: (article: string) => void;
  initialTab?: TabId;
}

const tabs: { id: TabId; label: string }[] = [
  { id: 'course', label: 'The Clinical Course' },
  { id: 'family', label: 'Family & Community' },
  { id: 'school', label: 'School & Resilience' },
];

export function PANDASLiving({
  setCurrentArticle,
  initialTab = 'course',
}: PANDASLivingProps) {
  const [searchParams, setSearchParams] = useSearchParams();
  const rawTab = searchParams.get('tab');
  const activeTab: TabId =
    rawTab === 'course' || rawTab === 'family' || rawTab === 'school'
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
          Living With PANDAS &amp; PANS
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

      {/* ===== TAB SUB-NAVIGATION (FULL-WIDTH 3-COLUMN CENTERED GRID) ===== */}
      <div
        role="tablist"
        aria-label="Living with PANDAS and PANS sections"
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
      <div className="mb-8 max-w-5xl mx-auto">
        <p className="text-sm text-slate-700 leading-relaxed text-left">
          Navigating daily life with PANDAS or PANS means adapting to an episodic, relapsing-remitting trajectory—combining early flare recognition, caregiver respite, and flexible school accommodations while long-term neuroimmune stability builds.
        </p>
      </div>

      {/* =====================================================================
          TAB 1: THE CLINICAL COURSE (Cyan #2abcd4 + Navy #0c264d)
      ===================================================================== */}
      {activeTab === 'course' && (
        <div className="space-y-8">
          {/* SECTION 1: RELAPSING-REMITTING TRAJECTORY (Cyan Outer Card — Scientific Cascade) */}
          <section className="bg-[#2abcd4]/20 border-2 border-[#2abcd4] rounded-xl p-6 shadow-sm flow-root">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              Understanding the Relapsing-Remitting Course
            </h2>

            <ImageWithFallback
              src="/images/pandas/pandas-living-course-1.webp"
              alt="Visual demonstrating the clinical course and healing timeline"
              className="block mx-auto w-96 max-w-full h-auto rounded-lg border border-[#2abcd4] mb-6 shadow-sm"
            />

            <p className="text-sm text-slate-700 leading-relaxed mb-8 text-left max-w-3xl mx-auto">
              Daily life with PANDAS or PANS rarely follows a straight recovery line. In large community surveys and the International PANS Registry, most youth follow an episodic &ldquo;sawtooth&rdquo; pattern in which symptoms remit substantially between flares, yet new illnesses—reported as the primary trigger in roughly 84% of cases—can spark sudden recurrences that typically take weeks to three or four months to fully settle.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1, 6</sup>
            </p>

            {/* Scientific Cascade — Non-Numbered Semantic Stage Pills */}
            <div className="max-w-5xl mx-auto relative pl-6 sm:pl-8 space-y-5">
              <div className="absolute left-2 sm:left-3 top-4 bottom-4 w-0.5 bg-[#0c264d]/30"></div>

              {/* Stage 1: Standard Double-Ring Badge (Navy + Cyan) */}
              <div className="relative bg-white p-5 rounded-xl border border-gray-200 shadow-sm">
                <div className="absolute -left-[22px] sm:-left-[26px] top-6 w-3 h-3 rounded-full bg-[#0c264d] ring-4 ring-white"></div>
                <div className="flex items-center gap-3.5 mb-2.5">
                  <div className="w-10 h-10 rounded-full bg-[#0c264d] text-[#2abcd4] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#2abcd4]">
                    <Activity className="w-5 h-5 text-[#2abcd4]" color="#2abcd4" strokeWidth={2.25} />
                  </div>
                  <div className="flex flex-wrap items-center gap-2.5 min-w-0">
                    <span className="bg-[#0c264d] text-[#2abcd4] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                      Early Prodrome
                    </span>
                    <h3 className="text-[#0c264d] font-bold text-base leading-snug">
                      Spotting Subtle Early Flare Signals
                    </h3>
                  </div>
                </div>
                <p className="text-sm text-slate-700 leading-relaxed text-left">
                  Many families learn to recognize an individual child&apos;s earliest warning cues—such as sudden handwriting changes, daytime urinary urgency, uncharacteristic separation panic, sensory irritability, or sleep fragmentation—allowing prompt medical evaluation for occult strep or respiratory infection and immediate demand reduction.
                </p>
              </div>

              {/* Stage 2: Inverted Twin Double-Ring Badge (Cyan + Navy) */}
              <div className="relative bg-white p-5 rounded-xl border border-gray-200 shadow-sm">
                <div className="absolute -left-[22px] sm:-left-[26px] top-6 w-3 h-3 rounded-full bg-[#2abcd4] ring-4 ring-white"></div>
                <div className="flex items-center gap-3.5 mb-2.5">
                  <div className="w-10 h-10 rounded-full bg-[#2abcd4] text-[#0c264d] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0c264d]">
                    <Clock className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
                  </div>
                  <div className="flex flex-wrap items-center gap-2.5 min-w-0">
                    <span className="bg-[#2abcd4] text-[#0c264d] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                      Post-Infection Lag
                    </span>
                    <h3 className="text-[#0c264d] font-bold text-base leading-snug">
                      Why Brain Calming Trails Bacterial Clearance
                    </h3>
                  </div>
                </div>
                <p className="text-sm text-slate-700 leading-relaxed text-left">
                  Even after an inciting infection is cleared with appropriate antibiotics, circulating antibodies and primed basal ganglia microglia take additional time to quiet down. Expecting gradual, uneven stabilization rather than overnight baseline return helps caregivers pace school and social re-entry realistically.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup>
                </p>
              </div>

              {/* Stage 3: Standard Double-Ring Badge (Navy + Cyan) */}
              <div className="relative bg-white p-5 rounded-xl border border-gray-200 shadow-sm">
                <div className="absolute -left-[22px] sm:-left-[26px] top-6 w-3 h-3 rounded-full bg-[#0c264d] ring-4 ring-white"></div>
                <div className="flex items-center gap-3.5 mb-2.5">
                  <div className="w-10 h-10 rounded-full bg-[#0c264d] text-[#2abcd4] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#2abcd4]">
                    <ShieldAlert className="w-5 h-5 text-[#2abcd4]" color="#2abcd4" strokeWidth={2.25} />
                  </div>
                  <div className="flex flex-wrap items-center gap-2.5 min-w-0">
                    <span className="bg-[#0c264d] text-[#2abcd4] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                      Consolidation Window
                    </span>
                    <h3 className="text-[#0c264d] font-bold text-base leading-snug">
                      Building CBT Skills Between Acute Flares
                    </h3>
                  </div>
                </div>
                <p className="text-sm text-slate-700 leading-relaxed text-left">
                  Calmer remission windows are often the most productive time to practice cognitive-behavioral coping tools (such as gentle Exposure and Response Prevention) so children carry familiar regulation strategies into any future immune flare.
                </p>
              </div>
            </div>
          </section>

          {/* SECTION 2: MULTI-YEAR LONGITUDINAL OUTCOMES (Navy Outer Card — Strictly Icon-Free 3D Accent Cards) */}
          <section className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              What Multi-Year Longitudinal Studies Show
            </h2>

            <p className="text-sm text-slate-700 leading-relaxed text-left mb-8 max-w-3xl mx-auto">
              Follow-up cohorts from the National Institute of Mental Health (NIMH), Sweden&apos;s Karolinska Institutet, and Stanford&apos;s Immune Behavioral Health Clinic offer a grounded, broadly encouraging picture of medium- and long-term outcomes while identifying subgroups who need sustained support.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2, 3, 5</sup>
            </p>

            <div className="space-y-4 max-w-5xl mx-auto">
              <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
                <div className="pl-2 space-y-1.5">
                  <h3 className="text-[#0c264d] font-bold text-base border-b border-gray-100 pb-1">
                    High Rates of Functional Improvement Over 2 to 5 Years
                  </h3>
                  <p className="text-sm text-slate-700 leading-relaxed text-left">
                    In an NIMH longitudinal follow-up of 33 youth with PANDAS, 72% experienced at least one interim exacerbation after initial treatment, yet 88% were free of clinically significant OCD symptoms at follow-up.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup> Similarly, a 2-to-5-year Karolinska follow-up of 34 youth with PANS documented marked overall drops in clinician-rated symptom severity, with only 15% remaining above clinical-trial OCD severity cutoffs and 6% showing clinically severe tic scores—while noting that roughly one-third followed a more chronic course requiring ongoing care.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup>
                  </p>
                </div>
              </div>

              <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]"></div>
                <div className="pl-2 space-y-1.5">
                  <h3 className="text-[#0c264d] font-bold text-base border-b border-gray-100 pb-1">
                    Ongoing Neurodevelopmental &amp; Attention Support Needs
                  </h3>
                  <p className="text-sm text-slate-700 leading-relaxed text-left">
                    Even when acute post-infectious flares quiet down, approximately one-third of followed youth receive diagnoses for residual or co-occurring neuropsychiatric traits—most commonly ADHD, mild tics, executive fatigue, or anxiety—highlighting the value of affirming educational and mental health continuity beyond flare management alone.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2, 3</sup>
                  </p>
                </div>
              </div>

              <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
                <div className="pl-2 space-y-1.5">
                  <h3 className="text-[#0c264d] font-bold text-base border-b border-gray-100 pb-1">
                    Autoimmune &amp; Joint Surveillance Across Childhood
                  </h3>
                  <p className="text-sm text-slate-700 leading-relaxed text-left">
                    In a longitudinal Stanford cohort tracking 193 consecutive children with PANS for an average of four years, researchers observed signs of broader systemic immune activation and an elevated risk of developing juvenile arthritis (most frequently enthesitis-related arthritis) or other autoimmune conditions—supporting routine pediatric attention to persistent joint stiffness, heel/tendon pain, or systemic inflammatory signs.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">5</sup>
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* SECTION 3: PUBERTY & TRANSITION TO ADULTHOOD (Cyan Outer Card — Broadsheet Monograph) */}
          <section className="bg-[#2abcd4]/20 border-2 border-[#2abcd4] rounded-xl p-6 shadow-sm flow-root">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              Adolescence, Puberty &amp; Young-Adult Transitions
            </h2>

            <p className="text-sm text-slate-700 leading-relaxed text-left mb-6 max-w-3xl mx-auto">
              Families frequently ask whether children &ldquo;outgrow&rdquo; PANDAS at puberty. Current longitudinal and qualitative research shows a dual reality depending on a child&apos;s underlying clinical course.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1, 3, 4</sup>
            </p>

            <div className="max-w-5xl mx-auto space-y-4">
              <div className="bg-[#0c264d] text-white rounded-xl px-5 py-3.5 shadow-sm flex flex-wrap items-center justify-between gap-3">
                <h3 className="font-bold text-base text-white">
                  Planning Across Adolescence Into Young Adulthood
                </h3>
                <span className="bg-[#2abcd4] text-[#0c264d] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                  Lifespan Trajectory
                </span>
              </div>

              <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-gray-200">
                <div className="p-6 border-t-2 border-[#0c264d] min-w-0 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-gray-100">
                    <h4 className="text-[#0c264d] font-bold text-base">
                      Adolescent Maturation &amp; Fewer Strep Flares
                    </h4>
                    <span className="bg-[#0c264d] text-[#2abcd4] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                      Common Remission Path
                    </span>
                  </div>
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    For many children with classic prepubertal PANDAS, flare frequency drops noticeably across mid-to-late adolescence as adaptive immunity against Group A streptococci matures, blood-brain barrier regulation stabilizes, and prefrontal inhibitory networks strengthen.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2, 3</sup>
                  </p>
                </div>

                <div className="p-6 border-t-2 border-[#2abcd4] min-w-0 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-gray-100">
                    <h4 className="text-[#0c264d] font-bold text-base">
                      Coordinated Care When Symptoms Persist
                    </h4>
                    <span className="bg-[#2abcd4] text-[#0c264d] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                      Adult Continuity
                    </span>
                  </div>
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    Symptoms do not automatically vanish at puberty for every individual.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1, 3</sup> Interview research with young adults aged 19 to 34 living with persistent PANS symptoms highlights how aging out of pediatric clinics can create care gaps and isolation unless neurology, immunology, and adult mental health providers coordinate warm handoffs.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">4</sup>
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

            {/* CITED STUDIES: GREEN (CHRONOLOGICAL) */}
            <div className="mb-6">
              <h4 className="text-sm uppercase tracking-wider text-[#10b981] font-bold mb-3 border-b border-[#10b981] border-opacity-20 pb-1">
                Cited Studies &amp; Statistics
              </h4>
              <div className="text-xs space-y-3 text-slate-600 leading-relaxed text-left" style={{ textIndent: 0 }}>
                <p>1. Calaprice, D., Tona, J., Parker-Athill, E. C., &amp; Murphy, T. K. (2017). A survey of pediatric acute-onset neuropsychiatric syndrome characteristics and course. <i>Journal of Child and Adolescent Psychopharmacology</i>.</p>
                <p>2. Leon, J., Hommer, R., Grant, P., et al. (2017). Longitudinal outcomes of children with pediatric autoimmune neuropsychiatric disorder associated with streptococcal infections (PANDAS). <i>European Child &amp; Adolescent Psychiatry</i>.</p>
                <p>3. Gromark, C., Hesselmark, E., Djupedal, I. G., et al. (2021). A two-to-five year follow-up of a pediatric acute-onset neuropsychiatric syndrome cohort. <i>Child Psychiatry &amp; Human Development</i>.</p>
                <p>4. Schön, U. K. (2023). Young adults&rsquo; experiences of living with paediatric acute-onset neuropsychiatric syndrome. An interview study. <i>International Journal of Qualitative Studies on Health and Well-being</i>.</p>
                <p>5. Ma, M., Masterson, E. E., Gao, J., et al. (2024). Development of autoimmune diseases among children with pediatric acute-onset neuropsychiatric syndrome. <i>JAMA Network Open</i>.</p>
                <p>6. Masterson, E. E., &amp; Gavin, J. M. (2024). Baseline characteristics of children in the International PANS Registry (IPR) Epidemiology Study. <i>BMJ Open</i>.</p>
              </div>
            </div>

            {/* BACKGROUND SOURCES: CYAN */}
            <div>
              <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
                Background Sources
              </h4>
              <ul className="list-none text-xs space-y-3 text-slate-600 leading-relaxed text-left p-0 m-0" style={{ textIndent: 0 }}>
                <li>American Academy of Pediatrics Board of Directors. (2025). Pediatric acute-onset neuropsychiatric syndrome (PANS): Clinical report. <i>Pediatrics</i>.</li>
                <li>Frankovich, J., Thienemann, M., Pearlstein, J., Crable, A., Brown, K., &amp; Chang, K. (2015). Multidisciplinary clinic dedicated to treating youth with pediatric acute-onset neuropsychiatric syndrome: Presenting characteristics of the first consecutive 47 patients. <i>Journal of Child and Adolescent Psychopharmacology</i>.</li>
                <li>Swedo, S. E., Frankovich, J., &amp; Murphy, T. K. (2017). Overview of treatment of pediatric acute-onset neuropsychiatric syndrome. <i>Journal of Child and Adolescent Psychopharmacology</i>.</li>
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* =====================================================================
          TAB 2: FAMILY & COMMUNITY (Navy #0c264d + Gold #ffd166)
      ===================================================================== */}
      {activeTab === 'family' && (
        <div className="space-y-8">
          {/* SECTION 1: CAREGIVER BURDEN & HOUSEHOLD RESEARCH (Navy Outer Card — Strictly Icon-Free 3D Accent Cards) */}
          <section className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              Family Impact &amp; Caregiver Strain Research
            </h2>

            <ImageWithFallback
              src="/images/pandas/pandas-living-family-1.webp"
              alt="Family support and recovery illustration"
              className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#0c264d]"
            />

            <p className="text-sm text-slate-700 leading-relaxed text-left mb-8 max-w-3xl mx-auto">
              Clinicians routinely describe PANS and PANDAS as whole-family diagnoses. Watching a child experience abrupt terror, food refusal, tics, or behavioral regression places intense logistical and emotional strain on parents and siblings—a reality now well documented in pediatric psychology research.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2, 4, 5</sup>
            </p>

            <div className="space-y-4 max-w-5xl mx-auto">
              <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
                <div className="pl-2 space-y-1.5">
                  <h3 className="text-[#0c264d] font-bold text-base border-b border-gray-100 pb-1">
                    Quantified Caregiver Burden &amp; Need for Formal Respite
                  </h3>
                  <p className="text-sm text-slate-700 leading-relaxed text-left">
                    Psychometric evaluation of the Caregiver Burden Inventory (CBI) in the Stanford PANS Clinic identified markedly elevated household strain—highest in <i>time dependency</i> during acute separation anxiety, sleep loss, and mealtime or ritual supervision—alongside frequent maternal work-hour reductions and school disruptions.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup> In a larger cross-sectional study of 216 caregivers, nearly 80% scored above CBI clinical thresholds indicating a need for formal respite care, with burden rising steeply alongside flare severity.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">5</sup>
                  </p>
                </div>
              </div>

              <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
                <div className="pl-2 space-y-1.5">
                  <h3 className="text-[#0c264d] font-bold text-base border-b border-gray-100 pb-1">
                    Advocacy Exhaustion &amp; Fragmented Clinical Systems
                  </h3>
                  <p className="text-sm text-slate-700 leading-relaxed text-left">
                    Qualitative interviews with parents of children with PANS indicate that caregiver distress stems not only from acute home symptoms, but also from having to coordinate disconnected pediatric, immunological, psychiatric, and school teams while encountering skepticism or unfamiliarity during crises.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">4</sup>
                  </p>
                </div>
              </div>

              <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
                <div className="pl-2 space-y-1.5">
                  <h3 className="text-[#0c264d] font-bold text-base border-b border-gray-100 pb-1">
                    Why Supporting Caregivers Directly Helps the Child
                  </h3>
                  <p className="text-sm text-slate-700 leading-relaxed text-left">
                    In a prospective electronic-tracking study of PANS families, higher caregiver burden at baseline significantly predicted greater child-reported PANS symptom severity over time—underscoring that caregiver counseling, respite breaks, and practical household help are active clinical supports rather than afterthoughts.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup>
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* SECTION 2: PRACTICAL HOUSEHOLD & SIBLING SCAFFOLDING (Gold Outer Card — Wide Horizontal Feature Blocks) */}
          <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              Household Regulation, Siblings &amp; Community Support
            </h2>

            <p className="text-sm text-slate-700 leading-relaxed text-left mb-8 max-w-3xl mx-auto">
              Protecting family cohesion during flares means pairing low-demand nervous-system safety in the acute phase with structured family coaching and peer connection as recovery progresses.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1, 5</sup>
            </p>

            <div className="space-y-4 max-w-5xl mx-auto">
              {/* Block 1: Standard Double-Ring Badge (Navy + Gold) */}
              <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
                <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
                <div className="w-10 h-10 rounded-full bg-[#0c264d] text-[#ffd166] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166] mt-0.5">
                  <Heart className="w-5 h-5 text-[#ffd166]" color="#ffd166" strokeWidth={2.25} />
                </div>
                <div className="pr-2 flex-1">
                  <h3 className="text-[#0c264d] font-bold text-base mb-1">
                    Low-Demand Co-Regulation &amp; Post-Outburst Repair
                  </h3>
                  <p className="text-sm text-slate-700 leading-relaxed text-left">
                    During peak neuroinflammatory rage or panic, traditional lectures or reward charts rarely register. In the International PANS Registry, 78% of youth consistently showed deep remorse once an irritable or aggressive outburst passed<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">6</sup>—making calm de-escalation and shame-free reconnection essential for preserving caregiver-child closeness.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">5</sup>
                  </p>
                </div>
              </div>

              {/* Block 2: Inverted Twin Double-Ring Badge (Gold + Navy, Explicit Contrast) */}
              <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
                <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
                <div className="w-10 h-10 rounded-full bg-[#ffd166] text-[#0c264d] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0c264d] mt-0.5">
                  <Users className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
                </div>
                <div className="pr-2 flex-1">
                  <h3 className="text-[#0c264d] font-bold text-base mb-1">
                    Protecting Sibling Emotional Safety &amp; Routines
                  </h3>
                  <p className="text-sm text-slate-700 leading-relaxed text-left">
                    Brothers and sisters can feel frightened or sidelined when a sibling&apos;s behavior shifts abruptly. Offering plain, non-blaming medical explanations (&ldquo;their brain&apos;s alarm center is inflamed right now&rdquo;), pre-planned safe rooms or relative check-ins during severe outbursts, and protected one-on-one parent time buffers sibling stress.
                  </p>
                </div>
              </div>

              {/* Block 3: Inverted Twin Clean Rounded-Square Badge (Gold + Explicit Navy Icon + Border) */}
              <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
                <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
                <div className="w-10 h-10 rounded-lg bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 flex items-center justify-center shrink-0 shadow-sm mt-0.5">
                  <Compass className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
                </div>
                <div className="pr-2 flex-1">
                  <h3 className="text-[#0c264d] font-bold text-base mb-1">
                    Parent Management Coaching as Flares Settle
                  </h3>
                  <p className="text-sm text-slate-700 leading-relaxed text-left">
                    Consensus psychiatric guidelines emphasize that supportive parent-focused strategies—helping caregivers gradually step back from participating in exhausting OCD rituals while coaching calm coping—provide meaningful relief even before a child feels ready for direct individual CBT.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup>
                  </p>
                </div>
              </div>

              {/* Block 4: Standard Clean Rounded-Square Badge (Navy + Gold) */}
              <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
                <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
                <div className="w-10 h-10 rounded-lg bg-[#0c264d] text-[#ffd166] flex items-center justify-center shrink-0 shadow-sm mt-0.5">
                  <Globe className="w-5 h-5 text-[#ffd166]" color="#ffd166" strokeWidth={2.25} />
                </div>
                <div className="pr-2 flex-1">
                  <h3 className="text-[#0c264d] font-bold text-base mb-1">
                    Evidence-Informed Family &amp; Educational Networks
                  </h3>
                  <p className="text-sm text-slate-700 leading-relaxed text-left">
                    Connecting with dedicated nonprofit organizations such as <strong>ASPIRE (Alliance to Solve PANS and Immune-Related Encephalopathies)</strong> and the <strong>PANDAS Network</strong> gives caregivers practical school-template toolkits, peer support groups, and referrals to clinicians familiar with acute-onset pediatric OCD and tics.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* SECTION 3: CALM-WEATHER FLARE ACTION PLAN (Navy Outer Card — Strictly Icon-Free 3D Accent Cards) */}
          <section className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              Preparing a Calm-Weather Flare Action Plan
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-5xl mx-auto">
              <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
                <div className="pl-2 space-y-1.5">
                  <h3 className="text-[#0c264d] font-bold text-base border-b border-gray-100 pb-1">
                    Pre-Agreed Clinical &amp; Household Triage
                  </h3>
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    During stable months, write down a simple one-page plan with your child&apos;s pediatrician and therapist: who swabs for strep or evaluates new infections, which household chores and extracurriculars pause automatically, and which trusted relatives or respite helpers can assist with sibling routines.
                  </p>
                </div>
              </div>

              <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
                <div className="pl-2 space-y-1.5">
                  <h3 className="text-[#0c264d] font-bold text-base border-b border-gray-100 pb-1">
                    Externalizing the Flare From the Child
                  </h3>
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    Naming symptoms as temporary neuroimmune weather—rather than &ldquo;bad behavior&rdquo; or permanent personality change—helps the entire family hold onto the child&apos;s true strengths, humor, and interests while riding out turbulent weeks.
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

            {/* CITED STUDIES: GREEN (CHRONOLOGICAL) */}
            <div className="mb-6">
              <h4 className="text-sm uppercase tracking-wider text-[#10b981] font-bold mb-3 border-b border-[#10b981] border-opacity-20 pb-1">
                Cited Studies &amp; Statistics
              </h4>
              <div className="text-xs space-y-3 text-slate-600 leading-relaxed text-left" style={{ textIndent: 0 }}>
                <p>1. Thienemann, M., Murphy, T., Leckman, J., et al. (2017). Clinical management of pediatric acute-onset neuropsychiatric syndrome: Part I—psychiatric and behavioral interventions. <i>Journal of Child and Adolescent Psychopharmacology</i>.</p>
                <p>2. Farmer, C., Thienemann, M., Leibold, C., Kamalani, G., Sauls, B., &amp; Frankovich, J. (2018). Psychometric evaluation of the Caregiver Burden Inventory in children and adolescents with PANS. <i>Journal of Pediatric Psychology</i>.</p>
                <p>3. Harris, E. C., Conelea, C. A., Shyne, M. T., &amp; Bernstein, G. A. (2021). Predictors and prospective course of PANS: A pilot study using electronic platforms for data collection. <i>Journal of Child and Adolescent Psychopharmacology</i>.</p>
                <p>4. Ringer, N., &amp; Roll-Pettersson, L. (2022). Understanding parental stress among parents of children with Paediatric Acute-onset Neuropsychiatric Syndrome (PANS) in Sweden. <i>International Journal of Qualitative Studies on Health and Well-being</i>.</p>
                <p>5. Tona, J. T., Ash, J., Brown, E., et al. (2023). Caregiver burden, stress, and relationship cohesion among self-identified caregivers of children with pediatric acute-onset neuropsychiatric syndrome. <i>Journal of Child and Adolescent Psychopharmacology</i>.</p>
                <p>6. Masterson, E. E., &amp; Gavin, J. M. (2024). Baseline characteristics of children in the International PANS Registry (IPR) Epidemiology Study. <i>BMJ Open</i>.</p>
              </div>
            </div>

            {/* BACKGROUND SOURCES: CYAN */}
            <div>
              <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
                Background Sources
              </h4>
              <ul className="list-none text-xs space-y-3 text-slate-600 leading-relaxed text-left p-0 m-0" style={{ textIndent: 0 }}>
                <li>American Academy of Pediatrics Board of Directors. (2025). Pediatric acute-onset neuropsychiatric syndrome (PANS): Clinical report. <i>Pediatrics</i>.</li>
                <li>Lebowitz, E. R., Omer, H., Hermes, H., &amp; Scahill, L. (2014). Parent training for childhood anxiety disorders: The SPACE program. <i>Cognitive and Behavioral Practice</i>.</li>
                <li>Storch, E. A., Murphy, T. K., Geffken, G. R., et al. (2006). Cognitive-behavioral therapy in pediatric obsessive-compulsive disorder: A case series of patients with pediatric autoimmune neuropsychiatric disorders associated with streptococcal infection. <i>Journal of the American Academy of Child and Adolescent Psychiatry</i>.</li>
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* =====================================================================
          TAB 3: SCHOOL & RESILIENCE (Gold #ffd166 + Canva Slate #576d8e)
      ===================================================================== */}
      {activeTab === 'school' && (
        <div className="space-y-8">
          {/* SECTION 1: WHY CLASSROOM FUNCTIONING SHIFTS ABRUPTLY (Gold Outer Card — Architectural Bento) */}
          <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              How Flares Reshape Classroom &amp; Daily Performance
            </h2>

            <ImageWithFallback
              src="/images/pandas/pandas-living-school-1.webp"
              alt="Child receiving accommodations in an educational setting"
              className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#ffd166]"
            />

            <p className="text-sm text-slate-700 leading-relaxed text-left mb-6 max-w-3xl mx-auto">
              Few pediatric conditions alter classroom functioning as abruptly as an acute PANS or PANDAS exacerbation. Occupational therapy and clinical comparison studies confirm that students whose academic and daily skills match peers during remission can experience sudden, severe drops across handwriting, math fluency, sensory tolerance, and stamina during active flares.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1, 3, 5</sup>
            </p>

            {/* Architectural Bento — Classroom Domains */}
            <div className="max-w-5xl mx-auto space-y-4">
              <div className="bg-[#576d8e] text-white rounded-xl px-5 py-3.5 shadow-sm flex flex-wrap items-center justify-between gap-3">
                <h3 className="font-bold text-base text-white">
                  Clinical &amp; Student-Reported Classroom Bottlenecks
                </h3>
                <span className="bg-[#ffd166] text-[#0c264d] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                  Educational Impact
                </span>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {/* Tile 1: Dysgraphia & Cognitive Blocks */}
                <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex flex-col">
                  <div className="bg-[#f4f4f4] px-5 py-3 border-b border-gray-200 flex items-center justify-between gap-2">
                    <span className="text-xs uppercase tracking-wider font-bold text-[#0c264d]">
                      Motor &amp; Working Memory
                    </span>
                    <span className="bg-[#576d8e] text-white text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                      Fine-Motor Shift
                    </span>
                  </div>
                  <div className="p-5 flex-1">
                    <h4 className="text-[#0c264d] font-bold text-base mb-1.5">
                      Abrupt Dysgraphia &amp; Math/Reading Blocks
                    </h4>
                    <p className="text-xs text-slate-700 leading-relaxed text-left">
                      Controlled clinical comparisons show that youth with PANDAS are significantly more likely than peers with non-PANDAS OCD to exhibit sudden handwriting deterioration (micrographia, margin drift, or illegible letter formation), hyperactivity, and working-memory stalls that disrupt math calculation and multi-step reading.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup>
                    </p>
                  </div>
                </div>

                {/* Tile 2: Sensory Reactivity & Somatic Urgency */}
                <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex flex-col">
                  <div className="bg-[#f4f4f4] px-5 py-3 border-b border-gray-200 flex items-center justify-between gap-2">
                    <span className="text-xs uppercase tracking-wider font-bold text-[#0c264d]">
                      Sensory &amp; Somatic Load
                    </span>
                    <span className="bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                      OT Research
                    </span>
                  </div>
                  <div className="p-5 flex-1">
                    <h4 className="text-[#0c264d] font-bold text-base mb-1.5">
                      Heightened Sensory Reactivity &amp; Urinary Urgency
                    </h4>
                    <p className="text-xs text-slate-700 leading-relaxed text-left">
                      Occupational therapy studies of children in active PANS exacerbations demonstrate that heightened visual, auditory, body-awareness, and balance reactivity correlates directly with declines in communication and daily living performance—compounded in school by acute separation dread and sudden daytime urinary frequency.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1, 3, 5</sup>
                    </p>
                  </div>
                </div>

                {/* Tile 3: Full-Width Foundation Tile — Child's Lived Voice */}
                <div className="lg:col-span-2 bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
                  <div className="bg-[#f4f4f4] px-5 py-3 border-b border-gray-200 flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs uppercase tracking-wider font-bold text-[#0c264d]">
                      Qualitative Child Interviews
                    </span>
                    <span className="bg-[#576d8e] text-white text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                      Student Perspective
                    </span>
                  </div>
                  <div className="p-5">
                    <h4 className="text-[#0c264d] font-bold text-base mb-1.5">
                      What Children Describe Experiencing Inside the Classroom
                    </h4>
                    <p className="text-xs text-slate-700 leading-relaxed text-left">
                      In qualitative interviews with Swedish children living with PANS, students described frightening physical exhaustion, feeling as though their &ldquo;head stood still&rdquo; on equations they previously solved easily, peer friction from sudden irritability, and painful self-blame over abruptly becoming &ldquo;a completely different student&rdquo; during flares—underscoring why compassionate adult framing protects academic self-esteem.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">4</sup>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* SECTION 2: DYNAMIC FLARE-RESPONSIVE IEP & 504 ACCOMMODATIONS (Canva Slate Outer Card — Wide Horizontal Blocks) */}
          <section className="bg-[#576d8e]/15 border-2 border-[#576d8e] rounded-xl p-6 shadow-sm flow-root">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              Dynamic &ldquo;Flare vs. Remission&rdquo; School Accommodations
            </h2>

            <p className="text-sm text-slate-700 leading-relaxed text-left mb-8 max-w-3xl mx-auto">
              Static annual school plans struggle to match a waxing-and-waning neuroimmune condition. Clinical management guidelines recommend structuring Section 504 plans or IEPs (often under <i>Other Health Impairment</i>) with pre-approved flare tiers that activate immediately when symptoms spike and peel back gradually as stamina recovers.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2, 3</sup>
            </p>

            <div className="space-y-4 max-w-5xl mx-auto">
              {/* Block 1: Standard Double-Ring Badge (Slate + Gold) */}
              <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
                <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#576d8e]"></div>
                <div className="w-10 h-10 rounded-full bg-[#576d8e] text-[#ffd166] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166] mt-0.5">
                  <Clock className="w-5 h-5 text-[#ffd166]" color="#ffd166" strokeWidth={2.25} />
                </div>
                <div className="pr-2 flex-1">
                  <h3 className="text-[#0c264d] font-bold text-base mb-1">
                    Flexible Attendance, Abbreviated Days &amp; Rest Buffers
                  </h3>
                  <p className="text-sm text-slate-700 leading-relaxed text-left">
                    Build formal provisions for excused medical absences, delayed morning arrival after severe insomnia, quiet rest breaks in a nurse or counselor office, and modified physical education when cognitive fatigue, tics, or joint pain flare.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup>
                  </p>
                </div>
              </div>

              {/* Block 2: Inverted Twin Double-Ring Badge (Gold + Slate, Explicit Navy Icon) */}
              <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
                <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
                <div className="w-10 h-10 rounded-full bg-[#ffd166] text-[#0c264d] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#576d8e] mt-0.5">
                  <BookOpen className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
                </div>
                <div className="pr-2 flex-1">
                  <h3 className="text-[#0c264d] font-bold text-base mb-1">
                    Dysgraphia Bypass &amp; Cognitive Load Trimming
                  </h3>
                  <p className="text-sm text-slate-700 leading-relaxed text-left">
                    Allow keyboarding, speech-to-text, oral testing, or teacher-provided notes whenever handwriting deteriorates; pause timed math drills; and grade mastery on a few core problems rather than piling up overdue busywork from flare weeks.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2, 3</sup>
                  </p>
                </div>
              </div>

              {/* Block 3: Inverted Twin Clean Rounded-Square Badge (Gold + Explicit Navy Icon + Border) */}
              <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
                <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
                <div className="w-10 h-10 rounded-lg bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 flex items-center justify-center shrink-0 shadow-sm mt-0.5">
                  <GraduationCap className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
                </div>
                <div className="pr-2 flex-1">
                  <h3 className="text-[#0c264d] font-bold text-base mb-1">
                    Unrestricted Restroom, Mealtime &amp; Safe-Adult Access
                  </h3>
                  <p className="text-sm text-slate-700 leading-relaxed text-left">
                    Provide non-questioned restroom passes for sudden urinary urgency, quiet lunch spaces with safe sealed foods from home if contamination or swallowing fears arise, and a designated trusted adult for brief transition check-ins.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1, 2</sup>
                  </p>
                </div>
              </div>

              {/* Block 4: Standard Clean Rounded-Square Badge (Slate + Gold) */}
              <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
                <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#576d8e]"></div>
                <div className="w-10 h-10 rounded-lg bg-[#576d8e] text-[#ffd166] flex items-center justify-center shrink-0 shadow-sm mt-0.5">
                  <Brain className="w-5 h-5 text-[#ffd166]" color="#ffd166" strokeWidth={2.25} />
                </div>
                <div className="pr-2 flex-1">
                  <h3 className="text-[#0c264d] font-bold text-base mb-1">
                    Neurological Staff Briefing Over Punitive Discipline
                  </h3>
                  <p className="text-sm text-slate-700 leading-relaxed text-left">
                    Share a concise clinician letter clarifying that tics, compulsive erasing, sensory overwhelm, or tearful transitions reflect acute neuropsychiatric dysregulation rather than defiance—preventing recess loss or suspension for involuntary symptoms.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup>
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* SECTION 3: BUILDING LONG-TERM RESILIENCE (Gold Outer Card — Bare Open High-Contrast Icon) */}
          <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              Protecting Identity &amp; Long-Term Resilience
            </h2>

            <div className="max-w-5xl mx-auto bg-white p-5 rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
              <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#576d8e]"></div>
              <div className="pl-2 flex items-center gap-3 mb-2">
                <Sun
                  className="w-6 h-6 text-[#0c264d] shrink-0"
                  color="#0c264d"
                  strokeWidth={2.25}
                />
                <h3 className="text-[#0c264d] font-bold text-base leading-snug">
                  Celebrating Remission Windows &amp; Interoceptive Self-Advocacy
                </h3>
              </div>
              <p className="pl-2 text-sm text-slate-700 leading-relaxed text-left">
                Living well through PANDAS or PANS means protecting space for ordinary childhood joy, friendships, and special interests during calm windows while keeping a ready clinical and school toolkit in reserve. When adults buffer academic shame during flares and invite youth to help customize their own accommodations as they grow, many young people emerge with remarkable interoceptive awareness, empathy for invisible health differences, and confidence in advocating for their boundaries.
              </p>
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

            {/* CITED STUDIES: GREEN (CHRONOLOGICAL) */}
            <div className="mb-6">
              <h4 className="text-sm uppercase tracking-wider text-[#10b981] font-bold mb-3 border-b border-[#10b981] border-opacity-20 pb-1">
                Cited Studies &amp; Statistics
              </h4>
              <div className="text-xs space-y-3 text-slate-600 leading-relaxed text-left" style={{ textIndent: 0 }}>
                <p>1. Bernstein, G. A., Victor, A. M., Pipal, A. J., &amp; Williams, K. A. (2010). Comparison of clinical characteristics of pediatric autoimmune neuropsychiatric disorders associated with streptococcal infections and childhood obsessive-compulsive disorder. <i>Journal of Child and Adolescent Psychopharmacology</i>.</p>
                <p>2. Thienemann, M., Murphy, T., Leckman, J., et al. (2017). Clinical management of pediatric acute-onset neuropsychiatric syndrome: Part I—psychiatric and behavioral interventions. <i>Journal of Child and Adolescent Psychopharmacology</i>.</p>
                <p>3. Tona, J. T., Bhattacharjya, S., &amp; Calaprice, D. (2017). Impact of PANS and PANDAS exacerbations on occupational performance: A mixed-methods study. <i>The American Journal of Occupational Therapy</i>.</p>
                <p>4. Ringer, N., Benjaminson, C., &amp; Bejnö, H. (2023). Living with Paediatric acute-onset neuropsychiatric syndrome (PANS) – a qualitative study of children&rsquo;s experiences in Sweden. <i>Cogent Psychology</i>.</p>
                <p>5. Newby, M. J., Lane, S. J., Haracz, K., Tona, J., Palazzi, K., &amp; Lambkin, D. (2024). Relationships between sensory reactivity and occupational performance in children with paediatric acute-onset neuropsychiatric syndrome (PANS). <i>Australian Occupational Therapy Journal</i>.</p>
              </div>
            </div>

            {/* BACKGROUND SOURCES: CYAN */}
            <div>
              <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
                Background Sources
              </h4>
              <ul className="list-none text-xs space-y-3 text-slate-600 leading-relaxed text-left p-0 m-0" style={{ textIndent: 0 }}>
                <li>American Academy of Pediatrics Board of Directors. (2025). Pediatric acute-onset neuropsychiatric syndrome (PANS): Clinical report. <i>Pediatrics</i>.</li>
                <li>Calaprice, D., Tona, J., Parker-Athill, E. C., &amp; Murphy, T. K. (2017). A survey of pediatric acute-onset neuropsychiatric syndrome characteristics and course. <i>Journal of Child and Adolescent Psychopharmacology</i>.</li>
                <li>Newby, M. J., Lane, S. J., Haracz, K., Tona, J., Palazzi, K., &amp; Lambkin, D. (2024). Occupational performance patterns in children with paediatric acute-onset neuropsychiatric syndrome. <i>Australian Occupational Therapy Journal</i>.</li>
              </ul>
            </div>
          </div>
        </div>
      )}
    </article>
  );
}