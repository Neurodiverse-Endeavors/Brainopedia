import { useSearchParams } from 'react-router-dom';
import { ImageWithFallback } from '../../figma/ImageWithFallback';

import {
  Activity,
  ClipboardList,
  Droplets,
  Eye,
  Hourglass,
  Moon,
  Repeat,
  Thermometer,
  TrendingUp,
} from 'lucide-react';


type TabId = 'primary' | 'associated' | 'cycle';

interface PANDASSymptomsProps {
  setCurrentArticle?: (article: string) => void;
  initialTab?: TabId;
}

const tabs: { id: TabId; label: string }[] = [
  { id: 'primary', label: 'Primary Symptoms' },
  { id: 'associated', label: 'Associated & Physical' },
  { id: 'cycle', label: 'The Flare Cycle' },
];

export function PANDASSymptoms({
  setCurrentArticle,
  initialTab = 'primary',
}: PANDASSymptomsProps) {
  const [searchParams, setSearchParams] = useSearchParams();
  const rawTab = searchParams.get('tab');
  const activeTab: TabId =
    rawTab === 'primary' || rawTab === 'associated' || rawTab === 'cycle'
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
          Symptoms &amp; Characteristics of PANDAS &amp; PANS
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
        aria-label="PANDAS and PANS symptoms sections"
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
          Unlike gradual-onset childhood anxiety, OCD, or developmental tic disorders, PANDAS and PANS are clinically defined by the hyperacute co-eruption of severe obsessive-compulsive symptoms, tics, or restricted food intake alongside motor, autonomic, cognitive, and REM-sleep changes over 24 to 72 hours.
        </p>
      </div>

      {/* =====================================================================
          TAB 1: PRIMARY SYMPTOMS (Cyan #2abcd4 + Navy #0c264d)
      ===================================================================== */}
      {activeTab === 'primary' && (
        <div className="space-y-8">
          {/* SECTION 1: PRIMARY GATEKEEPER SYMPTOMS (Cyan Outer Card — Architectural Bento) */}
          <section className="bg-[#2abcd4]/20 border-2 border-[#2abcd4] rounded-xl p-6 shadow-sm flow-root">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              The Hyperacute Onset: Primary Gatekeeper Symptoms
            </h2>

            <ImageWithFallback
              src="/images/pandas/pandas-symptoms-primary-1.webp"
              alt="Conceptual visual of sudden onset anxiety, intrusive thoughts, tics, and food restriction in PANDAS and PANS"
              className="block mx-auto w-full max-w-full h-auto rounded-lg border border-[#2abcd4] mb-6 shadow-sm"
            />

            <p className="text-sm text-slate-700 leading-relaxed mb-6 text-left max-w-3xl mx-auto">
              The defining clinical feature of PANDAS and PANS is an abrupt, dramatic &ldquo;overnight&rdquo; surge of core symptoms reaching full clinical intensity within 24 to 72 hours.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1, 3</sup> While PANDAS centers on abrupt obsessive-compulsive symptoms and/or tics linked to Group A streptococcal infection, the broader PANS framework recognizes sudden, severe food restriction as an equally critical primary presentation.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1, 3</sup>
            </p>

            {/* Architectural Bento — 3 Primary Gatekeeper Domains */}
            <div className="max-w-5xl mx-auto space-y-4">
              <div className="bg-[#0c264d] text-white rounded-xl px-5 py-3.5 shadow-sm flex flex-wrap items-center justify-between gap-3">
                <h3 className="font-bold text-base text-white">
                  Core Diagnostic Entry Symptoms Across PANDAS &amp; PANS
                </h3>
                <span className="bg-[#2abcd4] text-[#0c264d] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                  24–72 Hour Onset
                </span>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {/* Tile 1: Abrupt-Onset OCD */}
                <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex flex-col">
                  <div className="bg-[#f4f4f4] px-5 py-3 border-b border-gray-200 flex items-center justify-between gap-2">
                    <span className="text-xs uppercase tracking-wider font-bold text-[#0c264d]">
                      PANDAS &amp; PANS Core
                    </span>
                    <span className="bg-[#0c264d] text-[#2abcd4] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                      Intrusive Loops
                    </span>
                  </div>
                  <div className="p-5 flex-1 space-y-2">
                    <h4 className="text-[#0c264d] font-bold text-base">
                      Abrupt Obsessive-Compulsive Symptoms (OCD)
                    </h4>
                    <p className="text-xs text-slate-700 leading-relaxed text-left">
                      Previously unremarkable daily routines are suddenly overtaken by intense contamination fears (germs, bodily fluids, household chemicals), intrusive harm or religious/moral scrupulosity thoughts, exhausting &ldquo;just-right&rdquo; symmetry compulsions, and relentless confessing or reassurance-seeking from caregivers.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1, 2</sup>
                    </p>
                  </div>
                </div>

                {/* Tile 2: Abrupt-Onset Tics */}
                <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex flex-col">
                  <div className="bg-[#f4f4f4] px-5 py-3 border-b border-gray-200 flex items-center justify-between gap-2">
                    <span className="text-xs uppercase tracking-wider font-bold text-[#0c264d]">
                      PANDAS Core / PANS Motor
                    </span>
                    <span className="bg-[#2abcd4] text-[#0c264d] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                      Motor &amp; Vocal Release
                    </span>
                  </div>
                  <div className="p-5 flex-1 space-y-2">
                    <h4 className="text-[#0c264d] font-bold text-base">
                      Sudden Complex Motor &amp; Vocal Tics
                    </h4>
                    <p className="text-xs text-slate-700 leading-relaxed text-left">
                      Rather than starting as a single mild eye-blink that evolves slowly over years, tics in PANDAS often erupt rapidly across multiple muscle groups—combining forceful blinking, facial grimacing, head or shoulder jerking, throat-clearing, grunting, or word/phrase repetition, or causing an abrupt, disabling spike in pre-existing mild tics.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1, 2</sup>
                    </p>
                  </div>
                </div>

                {/* Tile 3: Full-Width Foundation — Severe Food & Fluid Restriction */}
                <div className="lg:col-span-2 bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
                  <div className="bg-[#f4f4f4] px-5 py-3 border-b border-gray-200 flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs uppercase tracking-wider font-bold text-[#0c264d]">
                      PANS Primary Gatekeeper
                    </span>
                    <span className="bg-[#0c264d] text-[#2abcd4] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                      Acute ARFID Crossover
                    </span>
                  </div>
                  <div className="p-5 space-y-2">
                    <h4 className="text-[#0c264d] font-bold text-base">
                      Abrupt, Severely Restricted Food or Fluid Intake
                    </h4>
                    <p className="text-xs text-slate-700 leading-relaxed text-left">
                      Clinical characterization of youth with PANS-related disordered eating (mean age 9 years, with a 2:1 male-to-female ratio) shows that sudden food or liquid refusal typically stems from acute fears of choking, vomiting, swallowing, or poisoned/contaminated food, alongside sudden visceral sensory aversions to food textures and smells.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3, 4</sup> While the presentation overlaps closely with Avoidant/Restrictive Food Intake Disorder (ARFID), a smaller subset also develops sudden body-image distortions—and severe refusal can trigger rapid dehydration or weight loss requiring urgent medical monitoring.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3, 4</sup>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* SECTION 2: HOW ACUTE FLARES DIFFER FROM GRADUAL OCD & TICS (Navy Outer Card — Strictly Icon-Free 3D Accent Cards) */}
          <section className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              Distinguishing Acute Flares From Gradual-Onset OCD &amp; Tic Profiles
            </h2>

            <p className="text-sm text-slate-700 leading-relaxed text-left mb-8 max-w-3xl mx-auto">
              Controlled clinical comparisons between children with PANDAS/PANS and peers with non-PANDAS childhood OCD highlight distinct phenomenological clues beyond the obsessive thoughts themselves.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2, 5</sup>
            </p>

            <div className="space-y-4 max-w-5xl mx-auto">
              <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
                <div className="pl-2 space-y-1.5">
                  <h3 className="text-[#0c264d] font-bold text-base border-b border-gray-100 pb-1">
                    Pinpoint Onset Acuity vs. Weeks-to-Months Build
                  </h3>
                  <p className="text-sm text-slate-700 leading-relaxed text-left">
                    In primary pediatric OCD and developmental Tourette syndrome, rituals or simple motor tics generally emerge gradually over months, making exact onset dates hard to recall. In PANDAS and PANS, caregivers can often name the exact weekend, morning, or car ride when terror, compulsions, or complex tics abruptly switched on.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1, 2</sup>
                  </p>
                </div>
              </div>

              <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]"></div>
                <div className="pl-2 space-y-1.5">
                  <h3 className="text-[#0c264d] font-bold text-base border-b border-gray-100 pb-1">
                    Simultaneous Somatic &amp; Motor Co-Eruption
                  </h3>
                  <p className="text-sm text-slate-700 leading-relaxed text-left">
                    In blinded diagnostic comparisons, children meeting PANDAS criteria were significantly more likely during their initial episode to present with concurrent separation panic, daytime urinary urgency, hyperactivity, impulsivity, handwriting deterioration, and abrupt school decline than children with standard pediatric OCD.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup>
                  </p>
                </div>
              </div>

              <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
                <div className="pl-2 space-y-1.5">
                  <h3 className="text-[#0c264d] font-bold text-base border-b border-gray-100 pb-1">
                    Transient Perceptual Distortions &amp; Hallucinations in Severe Flares
                  </h3>
                  <p className="text-sm text-slate-700 leading-relaxed text-left">
                    In a Stanford PANS clinic cohort study, more than one-third of evaluated youth experienced transient auditory or visual hallucinations during peak acute flares.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">5</sup> While associated with higher short-term functional distress, transient perceptual symptoms did not predict worse long-term disease progression—underscoring why clinicians screen for sudden OCD, food refusal, enuresis, and dysgraphia before assuming a primary psychotic disorder.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">5</sup>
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
                <p>1. Swedo, S. E., Leonard, H. L., Garvey, M., et al. (1998). Pediatric autoimmune neuropsychiatric disorders associated with streptococcal infections: Clinical description of the first 50 cases. <i>American Journal of Psychiatry</i>.</p>
                <p>2. Bernstein, G. A., Victor, A. M., Pipal, A. J., &amp; Williams, K. A. (2010). Comparison of clinical characteristics of pediatric autoimmune neuropsychiatric disorders associated with streptococcal infections and childhood obsessive-compulsive disorder. <i>Journal of Child and Adolescent Psychopharmacology</i>.</p>
                <p>3. Swedo, S. E., Leckman, J. F., &amp; Rose, N. R. (2012). From research subgroup to clinical syndrome: Modifying the PANDAS criteria to describe PANS (Pediatric Acute-onset Neuropsychiatric Syndrome). <i>Pediatrics &amp; Therapeutics</i>.</p>
                <p>4. Toufexis, M. D., Hommer, R., Gerardi, D. M., et al. (2015). Disordered eating and food restrictions in children with PANDAS/PANS. <i>Journal of Child and Adolescent Psychopharmacology</i>.</p>
                <p>5. Silverman, M., Frankovich, J., Nguyen, E., et al. (2019). Psychotic symptoms in youth with Pediatric Acute-onset Neuropsychiatric Syndrome (PANS) may reflect syndrome severity and heterogeneity. <i>Journal of Psychiatric Research</i>.</p>
              </div>
            </div>

            {/* BACKGROUND SOURCES: CYAN */}
            <div>
              <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
                Background Sources
              </h4>
              <ul className="list-none text-xs space-y-3 text-slate-600 leading-relaxed text-left p-0 m-0" style={{ textIndent: 0 }}>
                <li>American Psychiatric Association. (2022). <i>Diagnostic and Statistical Manual of Mental Disorders</i> (5th ed., text rev.). American Psychiatric Publishing.</li>
                <li>Chang, K., Frankovich, J., Cooperstock, M., et al. (2015). Clinical evaluation of youth with pediatric acute-onset neuropsychiatric syndrome (PANS): Recommendations from the 2013 PANS Consensus Conference. <i>Journal of Child and Adolescent Psychopharmacology</i>.</li>
                <li>Murphy, T. K., Kurlan, R., &amp; Leckman, J. (2010). The immunobiology of Tourette&apos;s disorder, pediatric autoimmune neuropsychiatric disorders associated with Streptococcus, and related disorders: A way forward. <i>Journal of Child and Adolescent Psychopharmacology</i>.</li>
                <li>Perlmutter, S. J., Leitman, S. F., Garvey, M. A., et al. (1999). Therapeutic plasma exchange and intravenous immunoglobulin for obsessive-compulsive disorder and tic disorders in childhood. <i>The Lancet</i>.</li>
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* =====================================================================
          TAB 2: ASSOCIATED & PHYSICAL (Navy #0c264d + Gold #ffd166)
      ===================================================================== */}
      {activeTab === 'associated' && (
        <div className="space-y-8">
          {/* SECTION 1: ASSOCIATED NEUROPSYCHIATRIC DOMAINS (Navy Outer Card — Strictly Icon-Free 3D Accent Cards) */}
          <section className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              Associated Neuropsychiatric &amp; Cognitive Domains
            </h2>

            <ImageWithFallback
              src="/images/pandas/pandas-symptoms-associated-1.webp"
              alt="Medical visual showing the overlapping neuropsychiatric, cognitive, and physical symptoms of PANDAS and PANS"
              className="block mx-auto w-full max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#0c264d]"
            />

            <p className="text-sm text-slate-700 leading-relaxed text-left mb-8 max-w-3xl mx-auto">
              Under formal PANS criteria, abrupt primary OCD or food restriction is accompanied by sudden, severe symptoms across at least <strong>two of seven</strong> co-occurring domains—reflecting widespread disinhibition across limbic, associative, and sensorimotor basal ganglia loops.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1, 2</sup>
            </p>

            {/* 2x2 Grid — Strictly Icon-Free 3D Accent Cards Inside Navy Container */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-5xl mx-auto">
              <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
                <div className="pl-2 space-y-2">
                  <h3 className="text-[#0c264d] font-bold text-base border-b border-gray-100 pb-1">
                    Separation Panic &amp; Generalized Terror
                  </h3>
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    Previously independent children may abruptly become unable to tolerate a caregiver stepping into another room, refuse to sleep in their own bed, or experience constant dread over family harm—reported in 46% of the initial NIMH cohort and roughly 85% to 90% of large PANS survey samples.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1, 4</sup>
                  </p>
                </div>
              </div>

              <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
                <div className="pl-2 space-y-2">
                  <h3 className="text-[#0c264d] font-bold text-base border-b border-gray-100 pb-1">
                    Emotional Lability, Fight-or-Flight Rage &amp; Depression
                  </h3>
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    Observed in 66% of the original NIMH series, children can cycle rapidly between inconsolable crying, acute depressive hopelessness, and explosive defensive rage when rituals or safety cues are interrupted—with 78% of youth in registry cohorts expressing deep remorse once the autonomic surge passes.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1, 7</sup>
                  </p>
                </div>
              </div>

              <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
                <div className="pl-2 space-y-2">
                  <h3 className="text-[#0c264d] font-bold text-base border-b border-gray-100 pb-1">
                    Behavioral &amp; Developmental Regression
                  </h3>
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    During acute exacerbations, children frequently display an abrupt loss of age-typical self-regulation—reverting to younger speech patterns (&ldquo;baby talk&rdquo;), physical clinging, floor tantrums typical of toddlers, or needing hands-on help with dressing and hygiene they mastered years earlier.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2, 4</sup>
                  </p>
                </div>
              </div>

              <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
                <div className="pl-2 space-y-2">
                  <h3 className="text-[#0c264d] font-bold text-base border-b border-gray-100 pb-1">
                    Abrupt Dysgraphia, Math Loss &amp; &ldquo;Brain Fog&rdquo;
                  </h3>
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    Schoolwork deterioration appeared in 60% and handwriting collapse in 36% of the first 50 NIMH cases.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup> Dated notebooks frequently show abrupt margin drift, illegible letter sizing, erased holes in paper, stalled working memory on familiar math facts, and ADHD-like motor restlessness.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1, 6</sup>
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* SECTION 2: PHYSICAL, AUTONOMIC & SLEEP ARCHITECTURE SIGNS (Gold Outer Card — Varied Badges) */}
          <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              Physical, Autonomic &amp; Sleep Architecture Signs
            </h2>

            <p className="text-sm text-slate-700 leading-relaxed text-left mb-8 max-w-3xl mx-auto">
              Physical and autonomic markers provide some of the clearest clinical evidence that an acute flare involves subcortical and brainstem circuits rather than isolated psychological stress.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3, 6, 8</sup>
            </p>

            {/* 2x2 Grid — Mixing Double-Ring Circles & Clean Rounded Squares (Navy + Gold Pair) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-5xl mx-auto">
              {/* Card 1: Standard Double-Ring Circle (Navy + Gold) */}
              <div className="p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden flex flex-col">
                <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
                <div className="flex items-center gap-3.5 mb-3 pr-2">
                  <div className="w-10 h-10 rounded-full bg-[#0c264d] text-[#ffd166] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166]">
                    <Moon className="w-5 h-5 text-[#ffd166]" color="#ffd166" strokeWidth={2.25} />
                  </div>
                  <h3 className="text-[#0c264d] font-bold text-base leading-snug">
                    REM Sleep Motor Disinhibition &amp; Insomnia
                  </h3>
                </div>
                <p className="text-xs text-slate-700 leading-relaxed text-left pr-2">
                  Sleep disturbances affect roughly 80% of youth with PANS.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">6</sup> Overnight polysomnography studies document objective abnormalities in 74% to 87% of tested cohorts—including severe sleep fragmentation, elevated periodic limb movements, and <strong>REM sleep without atonia (RSWA)</strong>, where pontine muscle paralysis drops during dreaming and drives nocturnal thrashing, vivid nightmares, and next-day cognitive fog.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3, 5, 6, 8</sup>
                </p>
              </div>

              {/* Card 2: Inverted Twin Double-Ring Circle (Gold + Navy, Explicit Contrast) */}
              <div className="p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden flex flex-col">
                <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
                <div className="flex items-center gap-3.5 mb-3 pr-2">
                  <div className="w-10 h-10 rounded-full bg-[#ffd166] text-[#0c264d] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0c264d]">
                    <Droplets className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
                  </div>
                  <h3 className="text-[#0c264d] font-bold text-base leading-snug">
                    Sterile Urinary Frequency &amp; Secondary Enuresis
                  </h3>
                </div>
                <p className="text-xs text-slate-700 leading-relaxed text-left pr-2">
                  Children frequently develop an abrupt daytime urge to urinate multiple times per hour—or sudden nighttime bedwetting after years of dryness—despite negative urinalysis and sterile urine cultures, reflecting disrupted basal ganglia gating of pontine bladder reflexes.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1, 2</sup>
                </p>
              </div>

              {/* Card 3: Inverted Twin Clean Rounded Square (Gold + Explicit Navy Icon + Border) */}
              <div className="p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden flex flex-col">
                <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
                <div className="flex items-center gap-3.5 mb-3 pr-2">
                  <div className="w-10 h-10 rounded-lg bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 flex items-center justify-center shrink-0 shadow-sm">
                    <Eye className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
                  </div>
                  <h3 className="text-[#0c264d] font-bold text-base leading-snug">
                    Sensory Hyper-Reactivity &amp; Autonomic Mydriasis
                  </h3>
                </div>
                <p className="text-xs text-slate-700 leading-relaxed text-left pr-2">
                  Flares commonly trigger sudden intolerance to everyday sock seams, waistbands, chewing sounds, food odors, or classroom lighting, often accompanied by caregiver-reported dilated pupils (mydriasis), pallor or flushing, and heightened startle responses during sympathetic arousal.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2, 4</sup>
                </p>
              </div>

              {/* Card 4: Standard Clean Rounded Square (Navy + Gold) */}
              <div className="p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden flex flex-col">
                <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
                <div className="flex items-center gap-3.5 mb-3 pr-2">
                  <div className="w-10 h-10 rounded-lg bg-[#0c264d] text-[#ffd166] flex items-center justify-center shrink-0 shadow-sm">
                    <Activity className="w-5 h-5 text-[#ffd166]" color="#ffd166" strokeWidth={2.25} />
                  </div>
                  <h3 className="text-[#0c264d] font-bold text-base leading-snug">
                    Choreiform Finger Movements &amp; Joint Pain
                  </h3>
                </div>
                <p className="text-xs text-slate-700 leading-relaxed text-left pr-2">
                  On neurological exam, outstretched hands and fingers often show subtle, irregular &ldquo;piano-playing&rdquo; choreiform twitches (distinct from continuous Sydenham chorea), while musculoskeletal reviews frequently note joint stiffness, heel/tendon enthesitis pain, or postural slouching.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1, 4</sup>
                </p>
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
                <p>1. Swedo, S. E., Leonard, H. L., Garvey, M., et al. (1998). Pediatric autoimmune neuropsychiatric disorders associated with streptococcal infections: Clinical description of the first 50 cases. <i>American Journal of Psychiatry</i>.</p>
                <p>2. Swedo, S. E., Leckman, J. F., &amp; Rose, N. R. (2012). From research subgroup to clinical syndrome: Modifying the PANDAS criteria to describe PANS (Pediatric Acute-onset Neuropsychiatric Syndrome). <i>Pediatrics &amp; Therapeutics</i>.</p>
                <p>3. Gaughan, T., Buckley, A., Hommer, R., et al. (2016). Rapid eye movement sleep abnormalities in children with pediatric acute-onset neuropsychiatric syndrome (PANS). <i>Journal of Clinical Sleep Medicine</i>.</p>
                <p>4. Calaprice, D., Tona, J., Parker-Athill, E. C., &amp; Murphy, T. K. (2017). A survey of pediatric acute-onset neuropsychiatric syndrome characteristics and course. <i>Journal of Child and Adolescent Psychopharmacology</i>.</p>
                <p>5. Santoro, J. D., Frankovich, J., &amp; Bhargava, S. (2018). Continued presence of period limb movements during REM sleep in patients with chronic static pediatric acute-onset neuropsychiatric syndrome (PANS). <i>Journal of Clinical Sleep Medicine</i>.</p>
                <p>6. Gagliano, A., Puligheddu, M., Ronzano, N., et al. (2021). Artificial neural networks analysis of polysomnographic and clinical features in Pediatric Acute-Onset Neuropsychiatric Syndrome (PANS): From sleep alteration to &ldquo;Brain Fog&rdquo;. <i>Nature and Science of Sleep</i>.</p>
                <p>7. Masterson, E. E., &amp; Gavin, J. M. (2024). Baseline characteristics of children in the International PANS Registry (IPR) Epidemiology Study. <i>BMJ Open</i>.</p>
                <p>8. Congiu, P., Gagliano, A., Carucci, S., Lanza, G., Ferri, R., &amp; Puligheddu, M. (2025). REM sleep atonia in patients with pediatric acute-onset neuropsychiatric syndrome: Implications for pathophysiology. <i>Journal of Clinical Sleep Medicine</i>.</p>
              </div>
            </div>

            {/* BACKGROUND SOURCES: CYAN */}
            <div>
              <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
                Background Sources
              </h4>
              <ul className="list-none text-xs space-y-3 text-slate-600 leading-relaxed text-left p-0 m-0" style={{ textIndent: 0 }}>
                <li>Frankovich, J., Thienemann, M., Pearlstein, J., Crable, A., Brown, K., &amp; Chang, K. (2015). Multidisciplinary clinic dedicated to treating youth with pediatric acute-onset neuropsychiatric syndrome: Presenting characteristics of the first consecutive 47 patients. <i>Journal of Child and Adolescent Psychopharmacology</i>.</li>
                <li>Newby, M. J., Lane, S. J., Haracz, K., Tona, J., Palazzi, K., &amp; Lambkin, D. (2024). Relationships between sensory reactivity and occupational performance in children with paediatric acute-onset neuropsychiatric syndrome (PANS). <i>Australian Occupational Therapy Journal</i>.</li>
                <li>Thienemann, M., Murphy, T., Leckman, J., et al. (2017). Clinical management of pediatric acute-onset neuropsychiatric syndrome: Part I—psychiatric and behavioral interventions. <i>Journal of the American Academy of Child and Adolescent Psychiatry</i>.</li>
              </ul>
            </div>
          </div>
        </div>
      )}

   {/* =====================================================================
          TAB 3: THE FLARE CYCLE (Gold #ffd166 + Dark Cyan #0A9DC4)
      ===================================================================== */}
      {activeTab === 'cycle' && (
        <div className="space-y-8">
          {/* SECTION 1: ANATOMY OF THE SAWTOOTH FLARE (Gold Outer Card — Scientific Cascade) */}
          <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              Anatomy of the &ldquo;Sawtooth&rdquo; Flare Cycle
            </h2>

            <ImageWithFallback
              src="/images/pandas/pandas-symptoms-cycle-1.webp"
              alt="Line graph demonstrating the episodic sawtooth flare and remission trajectory of PANDAS and PANS"
              className="block mx-auto w-full max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#ffd166]"
            />

            <p className="text-sm text-slate-700 leading-relaxed text-left mb-8 max-w-3xl mx-auto">
              Clinicians describe the classic PANDAS and PANS timeline as a <strong>&ldquo;sawtooth&rdquo;</strong> pattern: abrupt vertical spikes in symptom severity triggered by infectious or inflammatory events, followed by gradual, sloped recoveries as neuroinflammation settles.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1, 7</sup>
            </p>

            {/* Scientific Cascade — Varied Double-Ring & Rounded-Square Badges (Dark Cyan + Gold Pair) */}
            <div className="max-w-5xl mx-auto relative pl-6 sm:pl-8 space-y-5">
              <div className="absolute left-2 sm:left-3 top-4 bottom-4 w-0.5 bg-[#0A9DC4]/40"></div>

              {/* Stage 1: Standard Double-Ring Circle (Dark Cyan + Gold Ring) */}
              <div className="relative bg-white p-5 rounded-xl border border-gray-200 shadow-sm">
                <div className="absolute -left-[22px] sm:-left-[26px] top-6 w-3 h-3 rounded-full bg-[#0A9DC4] ring-4 ring-white"></div>
                <div className="flex items-center gap-3.5 mb-2.5">
                  <div className="w-10 h-10 rounded-full bg-[#0A9DC4] text-white flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166]">
                    <Thermometer className="w-5 h-5 text-white" color="#ffffff" strokeWidth={2.25} />
                  </div>
                  <div className="flex flex-wrap items-center gap-2.5 min-w-0">
                    <span className="bg-[#0A9DC4] text-white text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                      Inciting Exposure
                    </span>
                    <h3 className="text-[#0c264d] font-bold text-base leading-snug">
                      Infectious Trigger &amp; Immune Latency
                    </h3>
                  </div>
                </div>
                <p className="text-sm text-slate-700 leading-relaxed text-left">
                  A Group A streptococcal infection (throat, sinus, skin, or perianal—sometimes mild enough to miss without a swab) or another PANS-associated respiratory pathogen activates adaptive B-cell and Th17 immune signaling over several days to a few weeks.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1, 2, 7</sup>
                </p>
              </div>

              {/* Stage 2: Inverted Twin Clean Rounded Square (Gold + Explicit Navy Icon + Border) */}
              <div className="relative bg-white p-5 rounded-xl border border-gray-200 shadow-sm">
                <div className="absolute -left-[22px] sm:-left-[26px] top-6 w-3 h-3 rounded-full bg-[#ffd166] ring-4 ring-white"></div>
                <div className="flex items-center gap-3.5 mb-2.5">
                  <div className="w-10 h-10 rounded-lg bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 flex items-center justify-center shrink-0 shadow-sm">
                    <TrendingUp className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
                  </div>
                  <div className="flex flex-wrap items-center gap-2.5 min-w-0">
                    <span className="bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                      Vertical Climb
                    </span>
                    <h3 className="text-[#0c264d] font-bold text-base leading-snug">
                      24-to-72-Hour Hyperacute Symptom Escalation
                    </h3>
                  </div>
                </div>
                <p className="text-sm text-slate-700 leading-relaxed text-left">
                  Once blood-brain barrier permeability shifts and striatal interneuron braking drops, OCD rituals, complex tics, food refusal, urinary urgency, and separation terror surge simultaneously—creating the steep vertical front edge of the sawtooth wave.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1, 6</sup>
                </p>
              </div>

              {/* Stage 3: Standard Clean Rounded Square (Dark Cyan + White Icon) */}
              <div className="relative bg-white p-5 rounded-xl border border-gray-200 shadow-sm">
                <div className="absolute -left-[22px] sm:-left-[26px] top-6 w-3 h-3 rounded-full bg-[#0A9DC4] ring-4 ring-white"></div>
                <div className="flex items-center gap-3.5 mb-2.5">
                  <div className="w-10 h-10 rounded-lg bg-[#0A9DC4] text-white flex items-center justify-center shrink-0 shadow-sm">
                    <Hourglass className="w-5 h-5 text-white" color="#ffffff" strokeWidth={2.25} />
                  </div>
                  <div className="flex flex-wrap items-center gap-2.5 min-w-0">
                    <span className="bg-[#0A9DC4] text-white text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                      Sloped Descent
                    </span>
                    <h3 className="text-[#0c264d] font-bold text-base leading-snug">
                      Multi-Week Neuroinflammatory Taper
                    </h3>
                  </div>
                </div>
                <p className="text-sm text-slate-700 leading-relaxed text-left">
                  Clearing the inciting infection halts new antigen exposure, yet circulating antibodies and activated microglia typically quiet down gradually over several weeks to three or four months—producing an uneven downward slope with good mornings and tired evenings along the way.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">7</sup>
                </p>
              </div>

              {/* Stage 4: Inverted Twin Double-Ring Circle (Gold + Dark Cyan Ring, Explicit Navy Icon) */}
              <div className="relative bg-white p-5 rounded-xl border border-gray-200 shadow-sm">
                <div className="absolute -left-[22px] sm:-left-[26px] top-6 w-3 h-3 rounded-full bg-[#ffd166] ring-4 ring-white"></div>
                <div className="flex items-center gap-3.5 mb-2.5">
                  <div className="w-10 h-10 rounded-full bg-[#ffd166] text-[#0c264d] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0A9DC4]">
                    <Repeat className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
                  </div>
                  <div className="flex flex-wrap items-center gap-2.5 min-w-0">
                    <span className="bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                      Memory Response
                    </span>
                    <h3 className="text-[#0c264d] font-bold text-base leading-snug">
                      Secondary Re-Triggers &amp; Primed Sensitivity
                    </h3>
                  </div>
                </div>
                <p className="text-sm text-slate-700 leading-relaxed text-left">
                  Because immunological memory and sensitized microglia persist after an initial episode, subsequent strep exposures—or even ordinary viral colds, sinus inflammation, and acute psychosocial stress—can re-spark secondary sawtooth peaks faster than the original flare.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">4, 7</sup>
                </p>
              </div>
            </div>
          </section>

          {/* SECTION 2: THREE CLINICAL TRAJECTORY PATTERNS (Dark Cyan Outer Card — Architectural Bento) */}
          <section className="bg-[#0A9DC4]/15 border-2 border-[#0A9DC4] rounded-xl p-6 shadow-sm flow-root">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              Three Clinical Trajectory Patterns Over Time
            </h2>

            <p className="text-sm text-slate-700 leading-relaxed text-left mb-6 max-w-3xl mx-auto">
              Multidisciplinary PANS clinic cohorts and multi-year follow-up studies show that children do not all follow identical long-term curves after their first acute episode.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">6, 9</sup>
            </p>

            <div className="max-w-5xl mx-auto space-y-4">
              <div className="bg-[#0A9DC4] text-white rounded-xl px-5 py-3.5 shadow-sm flex flex-wrap items-center justify-between gap-3">
                <h3 className="font-bold text-base text-white">
                  Longitudinal Course Subtypes Observed in Specialty Cohorts
                </h3>
                <span className="bg-[#ffd166] text-[#0c264d] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                  Cohort Patterns
                </span>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {/* Tile 1: Single-Episode */}
                <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex flex-col">
                  <div className="bg-[#f4f4f4] px-5 py-3 border-b border-gray-200 flex items-center justify-between gap-2">
                    <span className="text-xs uppercase tracking-wider font-bold text-[#0c264d]">
                      Monophasic Course
                    </span>
                    <span className="bg-[#0A9DC4] text-white text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                      Full Baseline Return
                    </span>
                  </div>
                  <div className="p-5 flex-1">
                    <h4 className="text-[#0c264d] font-bold text-base mb-1.5">
                      Isolated Single-Episode Resolution
                    </h4>
                    <p className="text-xs text-slate-700 leading-relaxed text-left">
                      A subset of children experience one dramatic post-infectious episode that resolves completely following targeted antimicrobial, anti-inflammatory, and behavioral care, without developing recurrent neuropsychiatric spikes during later childhood illnesses.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">6</sup>
                    </p>
                  </div>
                </div>

                {/* Tile 2: Relapsing-Remitting */}
                <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex flex-col">
                  <div className="bg-[#f4f4f4] px-5 py-3 border-b border-gray-200 flex items-center justify-between gap-2">
                    <span className="text-xs uppercase tracking-wider font-bold text-[#0c264d]">
                      Episodic Course
                    </span>
                    <span className="bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                      Classic Sawtooth
                    </span>
                  </div>
                  <div className="p-5 flex-1">
                    <h4 className="text-[#0c264d] font-bold text-base mb-1.5">
                      Relapsing-Remitting Flares With Clear Remissions
                    </h4>
                    <p className="text-xs text-slate-700 leading-relaxed text-left">
                      The hallmark trajectory in clinic and community surveys: children return fully or nearly to their pre-illness baseline for months at a time, punctuated by discrete, recognizable exacerbations during seasonal infection waves that gradually become milder and less frequent with age.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">6, 7, 9</sup>
                    </p>
                  </div>
                </div>

                {/* Tile 3: Full-Width Foundation — Chronic-Static / Overlapping */}
                <div className="lg:col-span-2 bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
                  <div className="bg-[#f4f4f4] px-5 py-3 border-b border-gray-200 flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs uppercase tracking-wider font-bold text-[#0c264d]">
                      Stacked or Persistent Course
                    </span>
                    <span className="bg-[#0A9DC4] text-white text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                      Multidisciplinary Care
                    </span>
                  </div>
                  <div className="p-5">
                    <h4 className="text-[#0c264d] font-bold text-base mb-1.5">
                      Chronic-Static or Stacked Flares
                    </h4>
                    <p className="text-xs text-slate-700 leading-relaxed text-left">
                      In roughly one-quarter to one-third of youth followed in specialty cohorts over two to five years, closely spaced flares stack before baseline recovers—transitioning into a more persistent course marked by ongoing OCD, tics, REM sleep motor disruption, or executive fatigue that benefits from sustained CBT/ERP, sleep support, psychiatric care, and school accommodations.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">7, 8, 9</sup>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* SECTION 3: INTERPRETING SYMPTOM FLUCTUATIONS (Gold Outer Card — Broadsheet Monograph + Bare Open Icon) */}
          <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              Prospective Cohort Findings &amp; Grounded Symptom Tracking
            </h2>

            <div className="max-w-5xl mx-auto space-y-4">
              <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-gray-200">
                <div className="p-6 border-t-2 border-[#0A9DC4] min-w-0 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-gray-100">
                    <h3 className="text-[#0c264d] font-bold text-base">
                      What Prospective Strep Studies Show
                    </h3>
                    <span className="bg-[#0A9DC4] text-white text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                      Cohort Nuance
                    </span>
                  </div>
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    In an 8-month prospective school cohort of 693 elementary students, positive Group A streptococcal cultures correlated with increased movement and behavioral ratings—particularly balance/swaying and distal choreiform movements in children with repeated strep infections.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup> At the same time, prospective longitudinal studies comparing PANDAS and non-PANDAS youth with Tourette syndrome or OCD found that the majority of everyday tic and OCD exacerbations were not preceded by strep, though antecedent strep infection amplified the predictive impact of psychosocial stress in a sensitive minority.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3, 4, 5</sup>
                  </p>
                </div>

                <div className="p-6 border-t-2 border-[#ffd166] min-w-0 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-gray-100">
                    <h3 className="text-[#0c264d] font-bold text-base">
                      True Flare Clusters vs. Everyday Fatigue
                    </h3>
                    <span className="bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                      Practical Tracking
                    </span>
                  </div>
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    Every child—especially one with underlying neurodivergent traits—has harder afternoons driven by growth spurts, poor sleep, academic transitions, or sensory overload. Rather than treating every brief tic or anxious evening as an immune emergency, clinicians encourage tracking multi-domain 48-to-72-hour shifts (such as simultaneous urinary urgency, handwriting changes, food refusal, and sleep thrashing) to guide proportionate medical checkups.
                  </p>
                </div>
              </div>

              {/* Bare Open High-Contrast Icon Note */}
              <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
                <div className="pl-2 flex items-center gap-3 mb-2">
                  <ClipboardList
                    className="w-6 h-6 text-[#0A9DC4] shrink-0"
                    color="#0A9DC4"
                    strokeWidth={2.25}
                  />
                  <h3 className="text-[#0c264d] font-bold text-base leading-snug">
                    What to Bring to a Flare Evaluation
                  </h3>
                </div>
                <p className="pl-2 text-xs text-slate-700 leading-relaxed text-left">
                  A brief, one-page weekly log noting onset date, recent household sick contacts, dated before-and-after handwriting photos, sleep hours, fluid/food intake, and urinary frequency gives pediatricians concrete clinical anchors without requiring exhausting hour-by-hour charting.
                </p>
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

            {/* CITED STUDIES: GREEN (CHRONOLOGICAL) */}
            <div className="mb-6">
              <h4 className="text-sm uppercase tracking-wider text-[#10b981] font-bold mb-3 border-b border-[#10b981] border-opacity-20 pb-1">
                Cited Studies &amp; Statistics
              </h4>
              <div className="text-xs space-y-3 text-slate-600 leading-relaxed text-left" style={{ textIndent: 0 }}>
                <p>1. Swedo, S. E., Leonard, H. L., Garvey, M., et al. (1998). Pediatric autoimmune neuropsychiatric disorders associated with streptococcal infections: Clinical description of the first 50 cases. <i>American Journal of Psychiatry</i>.</p>
                <p>2. Murphy, T. K., Snider, L. A., Mutch, P. J., et al. (2007). Relationship of movements and behaviors to Group A Streptococcus infections in elementary school children. <i>Biological Psychiatry</i>.</p>
                <p>3. Kurlan, R., Johnson, D., Kaplan, E. L., &amp; Tourette Syndrome Study Group. (2008). Streptococcal infection and exacerbations of childhood tics and obsessive-compulsive symptoms: A prospective blinded cohort study. <i>Pediatrics</i>.</p>
                <p>4. Lin, H., Williams, K. A., Katsovich, L., et al. (2010). Streptococcal upper respiratory tract infections and psychosocial stress predict future tic and obsessive-compulsive symptom severity in children and adolescents with Tourette syndrome and obsessive-compulsive disorder. <i>Biological Psychiatry</i>.</p>
                <p>5. Leckman, J. F., King, R. A., Gilbert, D. L., et al. (2011). Streptococcal upper respiratory tract infections and exacerbations of tic and obsessive-compulsive symptoms: A prospective longitudinal study. <i>Journal of the American Academy of Child and Adolescent Psychiatry</i>.</p>
                <p>6. Frankovich, J., Thienemann, M., Pearlstein, J., Crable, A., Brown, K., &amp; Chang, K. (2015). Multidisciplinary clinic dedicated to treating youth with pediatric acute-onset neuropsychiatric syndrome: Presenting characteristics of the first consecutive 47 patients. <i>Journal of Child and Adolescent Psychopharmacology</i>.</p>
                <p>7. Calaprice, D., Tona, J., Parker-Athill, E. C., &amp; Murphy, T. K. (2017). A survey of pediatric acute-onset neuropsychiatric syndrome characteristics and course. <i>Journal of Child and Adolescent Psychopharmacology</i>.</p>
                <p>8. Santoro, J. D., Frankovich, J., &amp; Bhargava, S. (2018). Continued presence of period limb movements during REM sleep in patients with chronic static pediatric acute-onset neuropsychiatric syndrome (PANS). <i>Journal of Clinical Sleep Medicine</i>.</p>
                <p>9. Gromark, C., Hesselmark, E., Djupedal, I. G., et al. (2021). A two-to-five year follow-up of a pediatric acute-onset neuropsychiatric syndrome cohort. <i>Child Psychiatry &amp; Human Development</i>.</p>
              </div>
            </div>

            {/* BACKGROUND SOURCES: CYAN */}
            <div>
              <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
                Background Sources
              </h4>
              <ul className="list-none text-xs space-y-3 text-slate-600 leading-relaxed text-left p-0 m-0" style={{ textIndent: 0 }}>
                <li>American Academy of Pediatrics Board of Directors. (2025). Pediatric acute-onset neuropsychiatric syndrome (PANS): Clinical report. <i>Pediatrics</i>.</li>
                <li>Leon, J., Hommer, R., Grant, P., et al. (2017). Longitudinal outcomes of children with pediatric autoimmune neuropsychiatric disorder associated with streptococcal infections (PANDAS). <i>European Child &amp; Adolescent Psychiatry</i>.</li>
                <li>Thienemann, M., Murphy, T., Leckman, J., et al. (2017). Clinical management of pediatric acute-onset neuropsychiatric syndrome: Part I—psychiatric and behavioral interventions. <i>Journal of Child and Adolescent Psychopharmacology</i>.</li>
              </ul>
            </div>
          </div>
        </div>
      )}
    </article>
  );
}