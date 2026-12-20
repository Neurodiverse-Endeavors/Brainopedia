import { useSearchParams } from 'react-router-dom';
import { ADHDComorbidities } from '../../infographics/ADHDComorbidities';
import { ADHDDiagnosticProfessionals } from '../../infographics/ADHDDiagnosticProfessionals';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../ui/tabs';
import { ImageWithFallback } from '../../figma/ImageWithFallback';

interface ADHDDiagnosisProps {
  setCurrentArticle?: (article: string) => void;
  initialTab?: string;
}

export function ADHDDiagnosis({ setCurrentArticle, initialTab }: ADHDDiagnosisProps) {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeTab = searchParams.get('tab') || initialTab || 'process';

  const handleTabChange = (newTab: string) => {
    setSearchParams({ tab: newTab }, { replace: true });
  };

  return (
    <article className="max-w-6xl mx-auto w-full min-w-0 font-spartan text-[#0c264d]">
      {/* ===== HEADER WRAPPER (H1 + SINGLE RESPONSIVE COMPACT BACK BUTTON ONLY) ===== */}
      <div className="pb-6 border-b-4 border-[#0c264d] mb-8 mt-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <h1 className="text-2xl lg:text-3xl font-normal text-[#0c264d] leading-tight min-w-0">
          ADHD: Testing &amp; Diagnosing
        </h1>

        <button
          type="button"
          onClick={() => setCurrentArticle?.('adhd')}
          className="bg-[#ffd166] hover:bg-[#0c264d] text-[#0c264d] hover:text-white font-normal py-2.5 px-4 rounded-lg transition-colors duration-200 flex items-center gap-1.5 whitespace-nowrap shrink-0 shadow-sm self-start md:self-center text-sm"
        >
          <span className="text-lg leading-none">←</span>
          All About ADHD
        </button>
      </div>

      <Tabs
        defaultValue={activeTab}
        value={activeTab}
        onValueChange={handleTabChange}
        className="w-full"
      >
        <TabsList className="grid w-full grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-8 clear-both bg-transparent h-auto p-0">
          <TabsTrigger
            value="process"
            className="w-full bg-[#ffd166] text-[#0c264d] hover:bg-[#0c264d] hover:text-white data-[state=active]:bg-[#0A9DC4] data-[state=active]:text-white data-[state=active]:shadow-md font-normal text-sm transition-colors duration-200 shadow-sm rounded-md !px-5 !py-3 !h-auto text-center flex items-center justify-center"
          >
            Diagnostic Process
          </TabsTrigger>
          <TabsTrigger
            value="tests"
            className="w-full bg-[#ffd166] text-[#0c264d] hover:bg-[#0c264d] hover:text-white data-[state=active]:bg-[#0A9DC4] data-[state=active]:text-white data-[state=active]:shadow-md font-normal text-sm transition-colors duration-200 shadow-sm rounded-md !px-5 !py-3 !h-auto text-center flex items-center justify-center"
          >
            Tests &amp; Assessments
          </TabsTrigger>
          <TabsTrigger
            value="professionals"
            className="w-full bg-[#ffd166] text-[#0c264d] hover:bg-[#0c264d] hover:text-white data-[state=active]:bg-[#0A9DC4] data-[state=active]:text-white data-[state=active]:shadow-md font-normal text-sm transition-colors duration-200 shadow-sm rounded-md !px-5 !py-3 !h-auto text-center flex items-center justify-center"
          >
            Who Can Diagnose
          </TabsTrigger>
          <TabsTrigger
            value="adults"
            className="w-full bg-[#ffd166] text-[#0c264d] hover:bg-[#0c264d] hover:text-white data-[state=active]:bg-[#0A9DC4] data-[state=active]:text-white data-[state=active]:shadow-md font-normal text-sm transition-colors duration-200 shadow-sm rounded-md !px-5 !py-3 !h-auto text-center flex items-center justify-center"
          >
            Adult Diagnosis
          </TabsTrigger>
          <TabsTrigger
            value="challenges"
            className="w-full bg-[#ffd166] text-[#0c264d] hover:bg-[#0c264d] hover:text-white data-[state=active]:bg-[#0A9DC4] data-[state=active]:text-white data-[state=active]:shadow-md font-normal text-sm transition-colors duration-200 shadow-sm rounded-md !px-5 !py-3 !h-auto text-center flex items-center justify-center"
          >
            Challenges
          </TabsTrigger>
          <TabsTrigger
            value="after"
            className="w-full bg-[#ffd166] text-[#0c264d] hover:bg-[#0c264d] hover:text-white data-[state=active]:bg-[#0A9DC4] data-[state=active]:text-white data-[state=active]:shadow-md font-normal text-sm transition-colors duration-200 shadow-sm rounded-md !px-5 !py-3 !h-auto text-center flex items-center justify-center"
          >
            After Diagnosis
          </TabsTrigger>
          <TabsTrigger
            value="research"
            className="w-full bg-[#ffd166] text-[#0c264d] hover:bg-[#0c264d] hover:text-white data-[state=active]:bg-[#0A9DC4] data-[state=active]:text-white data-[state=active]:shadow-md font-normal text-sm transition-colors duration-200 shadow-sm rounded-md !px-5 !py-3 !h-auto text-center flex items-center justify-center"
          >
            Recent Research
          </TabsTrigger>
          <TabsTrigger
            value="audhd"
            className="w-full bg-[#ffd166] text-[#0c264d] hover:bg-[#0c264d] hover:text-white data-[state=active]:bg-[#0A9DC4] data-[state=active]:text-white data-[state=active]:shadow-md font-normal text-sm transition-colors duration-200 shadow-sm rounded-md !px-5 !py-3 !h-auto text-center flex items-center justify-center"
          >
            What is AuDHD?
          </TabsTrigger>
        </TabsList>

        {/* =========================================
            TAB 1: DIAGNOSTIC PROCESS (Cyan #2abcd4 + Navy #0c264d)
            ========================================= */}
        <TabsContent value="process" className="space-y-8 animate-fadeIn">
          {/* Section 1: Overview */}
          <section className="bg-[#2abcd4]/20 border-2 border-[#2abcd4] rounded-xl p-6 shadow-sm flow-root">
            <p className="text-xs uppercase tracking-wider text-[#0c264d] font-bold text-center mb-1">
              Clinical Evaluation
            </p>
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              The ADHD Diagnostic Process
            </h2>

            <ImageWithFallback
              src="/images/adhd/adhd-diag-proc-ball-over-head-boy.webp"
              alt="The ADHD diagnostic process - clinical evaluation"
              className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#2abcd4]"
            />

            <div className="max-w-5xl mx-auto space-y-5">
              {/* Callout Plate */}
              <div className="bg-white rounded-xl border border-[#0c264d]/20 shadow-sm overflow-hidden">
                <div className="bg-[#0c264d] text-[#2abcd4] px-5 py-2.5 min-h-[46px] flex items-center">
                  <span className="block text-sm uppercase tracking-wider font-bold leading-tight">
                    Important
                  </span>
                </div>
                <div className="p-5 bg-[#f4f4f4]/60">
                  <p className="text-sm text-slate-700 leading-relaxed text-left">
                    There is no single test for ADHD. Diagnosis requires a comprehensive evaluation by a qualified healthcare professional using multiple sources of information.
                  </p>
                </div>
              </div>

              {/* Editorial Two-Column Split Dossier (Matched md:h-12 Header Bars, No Numbers) */}
              <div className="bg-white rounded-xl border border-[#0c264d]/20 shadow-sm overflow-hidden">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-[#0c264d]/15">
                  <div className="bg-white flex flex-col">
                    <div className="bg-[#0c264d] text-white px-5 py-2.5 min-h-[46px] md:h-12 flex items-center">
                      <span className="block text-xs uppercase tracking-wide font-bold leading-tight">
                        Multi-Source Assessment
                      </span>
                    </div>
                    <div className="p-6 flex-1">
                      <p className="text-sm text-slate-700 leading-relaxed text-left">
                        ADHD diagnosis requires a comprehensive evaluation by a qualified healthcare professional—typically a psychiatrist, psychologist, pediatrician, or neurologist with training in ADHD assessment. The diagnostic process involves gathering information from multiple sources to determine whether symptoms meet diagnostic criteria and to rule out other conditions that might better explain the difficulties.
                      </p>
                    </div>
                  </div>

                  <div className="bg-white flex flex-col">
                    <div className="bg-[#2abcd4]/25 text-[#0c264d] border-b border-[#2abcd4]/40 px-5 py-2.5 min-h-[46px] md:h-12 flex items-center">
                      <span className="block text-sm uppercase tracking-wider font-bold leading-tight">
                        DSM-5-TR Framework
                      </span>
                    </div>
                    <div className="p-6 flex-1">
                      <p className="text-sm text-slate-700 leading-relaxed text-left">
                        ADHD diagnosis is based on the criteria outlined in the Diagnostic and Statistical Manual of Mental Disorders (DSM-5-TR).<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup> To receive an ADHD diagnosis, an individual must display a persistent pattern of inattention and/or hyperactivity-impulsivity that interferes with functioning or development, with symptoms present before age 12, occurring in multiple settings, and not better explained by another condition.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Section 2: Components of an ADHD Evaluation */}
          <section className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              Components of an ADHD Evaluation
            </h2>

            <div className="max-w-5xl mx-auto space-y-5">
              {/* 6-Cell Split Matrix (Matched md:h-12 Header Bars, No Numbers) */}
              <div className="bg-white rounded-xl border border-[#0c264d]/20 shadow-sm overflow-hidden">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-[#0c264d]/15">
                  <div className="bg-white flex flex-col">
                    <div className="bg-[#0c264d] text-[#2abcd4] px-5 py-2.5 min-h-[46px] md:h-12 flex items-center">
                      <span className="block text-sm uppercase tracking-wider font-bold leading-tight">
                        History
                      </span>
                    </div>
                    <div className="p-5 space-y-2 flex-1">
                      <h3 className="text-[#0c264d] font-bold text-base">
                        Clinical Interview
                      </h3>
                      <p className="text-xs text-slate-700 leading-relaxed text-left">
                        The clinician conducts detailed interviews with the individual (and parents/caregivers for children) about current symptoms, developmental history, medical history, family history, and functional impairment in various settings.
                      </p>
                    </div>
                  </div>

                  <div className="bg-white flex flex-col">
                    <div className="bg-[#2abcd4]/25 text-[#0c264d] border-b border-[#2abcd4]/40 px-5 py-2.5 min-h-[46px] md:h-12 flex items-center">
                      <span className="block text-sm uppercase tracking-wider font-bold leading-tight">
                        Quantitative
                      </span>
                    </div>
                    <div className="p-5 space-y-2 flex-1">
                      <h3 className="text-[#0c264d] font-bold text-base">
                        Rating Scales
                      </h3>
                      <p className="text-xs text-slate-700 leading-relaxed text-left">
                        Standardized questionnaires completed by the individual, parents, teachers, or other observers provide quantitative data about symptom frequency and severity. These tools have demonstrated reliability and validity.
                      </p>
                    </div>
                  </div>

                  <div className="bg-white flex flex-col">
                    <div className="bg-[#0c264d] text-[#2abcd4] px-5 py-2.5 min-h-[46px] md:h-12 flex items-center">
                      <span className="block text-xs uppercase tracking-wide font-bold leading-tight">
                        Direct Observation
                      </span>
                    </div>
                    <div className="p-5 space-y-2 flex-1">
                      <h3 className="text-[#0c264d] font-bold text-base">
                        Behavioral Observations
                      </h3>
                      <p className="text-xs text-slate-700 leading-relaxed text-left">
                        Clinicians observe the individual&apos;s behavior during the evaluation, though it&apos;s important to note that many people with ADHD can focus well in novel, one-on-one situations.
                      </p>
                    </div>
                  </div>

                  <div className="bg-white flex flex-col">
                    <div className="bg-[#2abcd4]/25 text-[#0c264d] border-b border-[#2abcd4]/40 px-5 py-2.5 min-h-[46px] md:h-12 flex items-center">
                      <span className="block text-xs uppercase tracking-wide font-bold leading-tight">
                        Differential Rule-Out
                      </span>
                    </div>
                    <div className="p-5 space-y-2 flex-1">
                      <h3 className="text-[#0c264d] font-bold text-base">
                        Medical Examination
                      </h3>
                      <p className="text-xs text-slate-700 leading-relaxed text-left">
                        A physical examination and review of medical history help rule out medical conditions that could cause ADHD-like symptoms (thyroid problems, sleep disorders, hearing/vision problems).
                      </p>
                    </div>
                  </div>

                  <div className="bg-white flex flex-col">
                    <div className="bg-[#0c264d] text-[#2abcd4] px-5 py-2.5 min-h-[46px] md:h-12 flex items-center">
                      <span className="block text-sm uppercase tracking-wider font-bold leading-tight">
                        Supplemental
                      </span>
                    </div>
                    <div className="p-5 space-y-2 flex-1">
                      <h3 className="text-[#0c264d] font-bold text-base">
                        Psychological Testing
                      </h3>
                      <p className="text-xs text-slate-700 leading-relaxed text-left">
                        While not required for ADHD diagnosis, testing may be conducted to identify learning disabilities, assess intellectual functioning, or evaluate executive function skills.
                      </p>
                    </div>
                  </div>

                  <div className="bg-white flex flex-col">
                    <div className="bg-[#2abcd4]/25 text-[#0c264d] border-b border-[#2abcd4]/40 px-5 py-2.5 min-h-[46px] md:h-12 flex items-center">
                      <span className="block text-sm uppercase tracking-wider font-bold leading-tight">
                        Documentation
                      </span>
                    </div>
                    <div className="p-5 space-y-2 flex-1">
                      <h3 className="text-[#0c264d] font-bold text-base">
                        Review of Records
                      </h3>
                      <p className="text-xs text-slate-700 leading-relaxed text-left">
                        Report cards, performance reviews, or other documentation can provide historical evidence of long-standing patterns of difficulty.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Cross-Link Strip */}
              <div className="bg-white rounded-xl border border-[#0c264d]/20 shadow-sm overflow-hidden">
                <div className="bg-[#2abcd4]/25 text-[#0c264d] border-b border-[#2abcd4]/40 px-5 py-2.5 min-h-[46px] flex items-center">
                  <span className="block text-sm uppercase tracking-wider font-bold leading-tight">
                    Related Reference
                  </span>
                </div>
                <div className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <h3 className="text-[#0c264d] font-bold text-base">
                      Looking for DSM-5 Criteria?
                    </h3>
                    <p className="text-xs text-slate-700 leading-relaxed text-left">
                      Review the full list of 18 diagnostic criteria.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setCurrentArticle?.('adhd-symptoms')}
                    className="bg-[#ffd166] hover:bg-[#0c264d] text-[#0c264d] hover:text-white font-normal py-3 px-6 rounded-lg transition-colors duration-200 flex items-center gap-2 whitespace-nowrap shrink-0 shadow-sm self-start sm:self-center text-sm"
                  >
                    View Symptoms Page →
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* BOTTOM BACK BUTTON */}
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

            <div className="mb-6">
              <h4 className="text-sm uppercase tracking-wider text-[#10b981] font-bold mb-3 border-b border-[#10b981] border-opacity-20 pb-1">
                Cited Studies &amp; Statistics
              </h4>
              <div
                className="text-xs space-y-3 text-slate-600 leading-relaxed text-left"
                style={{ textIndent: 0 }}
              >
                <p>
                  1. American Psychiatric Association. (2022). <i>Diagnostic and Statistical Manual of Mental Disorders</i> (5th ed., text rev.). American Psychiatric Publishing.
                </p>
              </div>
            </div>

            <div>
              <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
                Background Sources
              </h4>
              <ul
                className="list-none text-xs space-y-3 text-slate-600 leading-relaxed text-left p-0 m-0"
                style={{ textIndent: 0 }}
              >
                <li>
                  American Academy of Pediatrics. (2019). Clinical practice guideline for the diagnosis, evaluation, and treatment of attention-deficit/hyperactivity disorder in children and adolescents. <i>Pediatrics</i>.
                </li>
                <li>
                  Barkley, R. A. (2015). <i>Attention-Deficit Hyperactivity Disorder: A Handbook for Diagnosis and Treatment</i> (4th ed.). Guilford Press.
                </li>
                <li>
                  Pliszka, S. (2007). Practice parameter for the assessment and treatment of children and adolescents with attention-deficit/hyperactivity disorder. <i>Journal of the American Academy of Child &amp; Adolescent Psychiatry</i>.
                </li>
              </ul>
            </div>
          </div>
        </TabsContent>

        {/* =========================================
            TAB 2: TESTS & ASSESSMENTS (Navy #0c264d + Gold #ffd166)
            ========================================= */}
        <TabsContent value="tests" className="space-y-8 animate-fadeIn">
          {/* Section 1: ADHD-Specific Rating Scales */}
          <section className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              ADHD-Specific Rating Scales
            </h2>

            <ImageWithFallback
              src="/images/adhd/adhd-diagnosis-tests-1.webp"
              alt="3D graphic of assessment related icons"
              className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#0c264d]"
            />

            <p className="text-sm text-slate-700 leading-relaxed mb-6 text-left max-w-3xl mx-auto">
              Standardized questionnaires completed by parents, teachers, the individual, or observers to rate symptom frequency and severity.
            </p>

            <div className="max-w-5xl mx-auto space-y-5">
              {/* Important Note Plate */}
              <div className="bg-white rounded-xl border border-[#0c264d]/20 shadow-sm overflow-hidden">
                <div className="bg-[#ffd166] text-[#0c264d] px-5 py-2.5 min-h-[46px] flex items-center">
                  <span className="block text-sm uppercase tracking-wider font-bold leading-tight">
                    Important Note
                  </span>
                </div>
                <div className="p-5 bg-[#f4f4f4]/60">
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    Not all of these tests are needed for every evaluation. Your clinician will select the appropriate assessments based on your individual situation, age, and presenting concerns. ADHD can be diagnosed with clinical interview and rating scales alone—additional testing is used when needed to clarify diagnosis or identify co-occurring conditions.
                  </p>
                </div>
              </div>

              {/* 6-Cell Rating Scales Hairline Ledger (Matched sm:h-12 Header Bars, No Numbers) */}
              <div className="bg-white rounded-xl border border-[#0c264d]/20 shadow-sm overflow-hidden">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-[#0c264d]/15">
                  <div className="bg-white flex flex-col">
                    <div className="bg-[#0c264d] text-[#ffd166] px-5 py-2.5 min-h-[46px] sm:h-12 flex items-center">
                      <span className="block text-sm uppercase tracking-wider font-bold leading-tight">
                        Multi-Rater
                      </span>
                    </div>
                    <div className="p-5 space-y-2 flex-1">
                      <h3 className="text-[#0c264d] font-bold text-sm">
                        Conners Rating Scales
                      </h3>
                      <p className="text-xs text-slate-700 leading-relaxed text-left">
                        Widely used 4th Edition. Versions available for parents, teachers, and self-report. Assesses ADHD symptoms, executive function, and learning problems.
                      </p>
                    </div>
                  </div>

                  <div className="bg-white flex flex-col">
                    <div className="bg-[#ffd166] text-[#0c264d] px-5 py-2.5 min-h-[46px] sm:h-12 flex items-center">
                      <span className="block text-sm uppercase tracking-wider font-bold leading-tight">
                        DSM-Matched
                      </span>
                    </div>
                    <div className="p-5 space-y-2 flex-1">
                      <h3 className="text-[#0c264d] font-bold text-sm">
                        ADHD-RS-5
                      </h3>
                      <p className="text-xs text-slate-700 leading-relaxed text-left">
                        Brief questionnaire (18 items matching the 18 DSM symptoms) with versions for home and school settings.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup>
                      </p>
                    </div>
                  </div>

                  <div className="bg-white flex flex-col">
                    <div className="bg-[#0c264d] text-[#ffd166] px-5 py-2.5 min-h-[46px] sm:h-12 flex items-center">
                      <span className="block text-sm uppercase tracking-wider font-bold leading-tight">
                        Primary Care
                      </span>
                    </div>
                    <div className="p-5 space-y-2 flex-1">
                      <h3 className="text-[#0c264d] font-bold text-sm">
                        Vanderbilt Scales
                      </h3>
                      <p className="text-xs text-slate-700 leading-relaxed text-left">
                        Free, publicly available diagnostic scales often used in primary care settings. Includes critical screening for common comorbidities.
                      </p>
                    </div>
                  </div>

                  <div className="bg-white flex flex-col">
                    <div className="bg-[#ffd166] text-[#0c264d] px-5 py-2.5 min-h-[46px] sm:h-12 flex items-center">
                      <span className="block text-xs uppercase tracking-wide font-bold leading-tight">
                        Research Standard
                      </span>
                    </div>
                    <div className="p-5 space-y-2 flex-1">
                      <h3 className="text-[#0c264d] font-bold text-sm">
                        SNAP-IV
                      </h3>
                      <p className="text-xs text-slate-700 leading-relaxed text-left">
                        Includes DSM-based ADHD items plus oppositional defiant disorder symptoms. Free and widely used in research settings.
                      </p>
                    </div>
                  </div>

                  <div className="bg-white flex flex-col">
                    <div className="bg-[#0c264d] text-[#ffd166] px-5 py-2.5 min-h-[46px] sm:h-12 flex items-center">
                      <span className="block text-sm uppercase tracking-wider font-bold leading-tight">
                        Executive Focus
                      </span>
                    </div>
                    <div className="p-5 space-y-2 flex-1">
                      <h3 className="text-[#0c264d] font-bold text-sm">
                        Brown ADD Scales
                      </h3>
                      <p className="text-xs text-slate-700 leading-relaxed text-left">
                        Focuses heavily on the executive function aspects of ADHD, specifically activation, focus, effort, emotion, and memory.
                      </p>
                    </div>
                  </div>

                  <div className="bg-white flex flex-col">
                    <div className="bg-[#ffd166] text-[#0c264d] px-5 py-2.5 min-h-[46px] sm:h-12 flex items-center">
                      <span className="block text-sm uppercase tracking-wider font-bold leading-tight">
                        Adult Screening
                      </span>
                    </div>
                    <div className="p-5 space-y-2 flex-1">
                      <h3 className="text-[#0c264d] font-bold text-sm">
                        Adult ADHD (ASRS)
                      </h3>
                      <p className="text-xs text-slate-700 leading-relaxed text-left">
                        WHO-developed screening tool specifically designed for adults.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup> A brief version is available for highly efficient quick screening.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Section 2: Continuous Performance Tests (CPTs) */}
          <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              Continuous Performance Tests (CPTs)
            </h2>

            <ImageWithFallback
              src="/images/adhd/adhd-diagnosis-cpt-1.webp"
              alt="computer-based attention test"
              className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#ffd166]"
            />

            <p className="text-sm text-slate-700 leading-relaxed text-left mb-6 max-w-3xl mx-auto">
              Computer-based tests designed to objectively measure sustained attention, impulsivity, and response variability over a set period of time.
            </p>

            <div className="max-w-5xl mx-auto space-y-5">
              {/* 3-Column CPT Hairline Sheet (Matched md:h-12 Header Bars) */}
              <div className="bg-white rounded-xl border border-[#0c264d]/20 shadow-sm overflow-hidden">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-[#0c264d]/15">
                  <div className="bg-white flex flex-col">
                    <div className="bg-[#0c264d] text-[#ffd166] px-4 py-2.5 min-h-[46px] md:h-12 flex items-center justify-between gap-2">
                      <span className="text-xs uppercase tracking-wide font-bold leading-tight">
                        Visual Targets
                      </span>
                      <span className="text-xs font-bold whitespace-nowrap text-white">
                        14 min
                      </span>
                    </div>
                    <div className="p-5 space-y-2 flex-1">
                      <h3 className="text-[#0c264d] font-bold text-sm">
                        Conners CPT-3
                      </h3>
                      <p className="text-xs text-slate-700 leading-relaxed text-left">
                        A 14-minute computer test measuring inattention, impulsivity, sustained attention, and vigilance via visual targets.
                      </p>
                    </div>
                  </div>

                  <div className="bg-white flex flex-col">
                    <div className="bg-[#ffd166] text-[#0c264d] px-4 py-2.5 min-h-[46px] md:h-12 flex items-center justify-between gap-2">
                      <span className="text-xs uppercase tracking-wide font-bold leading-tight">
                        Visual / Auditory
                      </span>
                      <span className="text-xs font-bold whitespace-nowrap text-[#0c264d]">
                        21.6 min
                      </span>
                    </div>
                    <div className="p-5 space-y-2 flex-1">
                      <h3 className="text-[#0c264d] font-bold text-sm">TOVA</h3>
                      <p className="text-xs text-slate-700 leading-relaxed text-left">
                        The Test of Variables of Attention (TOVA) is a 21.6-minute visual or auditory attention test measuring response time, variability, and impulsivity.
                      </p>
                    </div>
                  </div>

                  <div className="bg-white flex flex-col">
                    <div className="bg-[#0c264d] text-[#ffd166] px-4 py-2.5 min-h-[46px] md:h-12 flex items-center justify-between gap-2">
                      <span className="text-xs uppercase tracking-wide font-bold leading-tight">
                        Simultaneous
                      </span>
                      <span className="text-xs font-bold whitespace-nowrap text-white">
                        Dual-Modal
                      </span>
                    </div>
                    <div className="p-5 space-y-2 flex-1">
                      <h3 className="text-[#0c264d] font-bold text-sm">IVA-2</h3>
                      <p className="text-xs text-slate-700 leading-relaxed text-left">
                        The Integrated Visual &amp; Auditory test evaluates both visual and auditory attention and response control simultaneously.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* High-Contrast Diagnostic Limitation Plate (Navy + Gold) */}
              <div className="bg-[#0c264d] text-white rounded-xl border border-[#0c264d] shadow-sm overflow-hidden">
                <div className="bg-[#ffd166] text-[#0c264d] px-5 py-2.5 min-h-[46px] flex items-center">
                  <span className="block text-sm uppercase tracking-wider font-bold leading-tight">
                    Diagnostic Limitation
                  </span>
                </div>
                <div className="p-6">
                  <p className="text-sm text-white/95 leading-relaxed text-left">
                    CPTs should <strong>NEVER</strong> be used alone to diagnose ADHD. Many people with ADHD perform perfectly normally on these tests, especially because the novel, highly structured testing environment temporarily stimulates their focus.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Section 3: Cognitive, Executive & Academic Tests */}
          <section className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              Cognitive, Executive &amp; Academic Tests
            </h2>

            <div className="max-w-5xl mx-auto space-y-5">
              {/* Two-Column Hairline Split Ledger (Matched md:h-12 Header Bars, No Numbers) */}
              <div className="bg-white rounded-xl border border-[#0c264d]/20 shadow-sm overflow-hidden">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-[#0c264d]/15">
                  {/* Column 1: Executive Function */}
                  <div className="bg-white flex flex-col">
                    <div className="bg-[#0c264d] text-[#ffd166] px-6 py-2.5 min-h-[46px] md:h-12 flex items-center">
                      <span className="block text-sm uppercase tracking-wider font-bold leading-tight">
                        Self-Regulation Batteries
                      </span>
                    </div>
                    <div className="p-6 space-y-5 flex-1">
                      <div className="pb-3 border-b border-[#0c264d]/10">
                        <h3 className="text-[#0c264d] font-bold text-lg">
                          Executive Function
                        </h3>
                      </div>

                      <div className="divide-y divide-[#0c264d]/10">
                        <div className="pb-4">
                          <h4 className="text-[#0c264d] font-bold text-sm mb-1">
                            BRIEF-2
                          </h4>
                          <p className="text-xs text-slate-700 leading-relaxed text-left">
                            Questionnaire assessing real-world executive function behaviors like working memory, planning, and emotional control.
                          </p>
                        </div>
                        <div className="py-4">
                          <h4 className="text-[#0c264d] font-bold text-sm mb-1">
                            D-KEFS
                          </h4>
                          <p className="text-xs text-slate-700 leading-relaxed text-left">
                            Battery of performance-based tests measuring cognitive flexibility, inhibition, problem-solving, and creativity.
                          </p>
                        </div>
                        <div className="pt-4">
                          <h4 className="text-[#0c264d] font-bold text-sm mb-1">
                            Wisconsin Card Sorting (WCST)
                          </h4>
                          <p className="text-xs text-slate-700 leading-relaxed text-left">
                            Measures abstract reasoning and set-shifting ability (the capacity to change strategies when rules suddenly change).
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Column 2: Intellectual & Academic */}
                  <div className="bg-white flex flex-col">
                    <div className="bg-[#ffd166] text-[#0c264d] px-6 py-2.5 min-h-[46px] md:h-12 flex items-center">
                      <span className="block text-xs uppercase tracking-wide font-bold leading-tight">
                        Cognitive &amp; Learning Batteries
                      </span>
                    </div>
                    <div className="p-6 space-y-5 flex-1">
                      <div className="pb-3 border-b border-[#0c264d]/10">
                        <h3 className="text-[#0c264d] font-bold text-lg">
                          Intellectual &amp; Academic
                        </h3>
                      </div>

                      <div className="divide-y divide-[#0c264d]/10">
                        <div className="pb-4">
                          <h4 className="text-[#0c264d] font-bold text-sm mb-1">
                            Wechsler Intelligence Scales
                          </h4>
                          <p className="text-xs text-slate-700 leading-relaxed text-left">
                            WISC-V, WAIS-IV, WPPSI-IV. Comprehensive IQ tests measuring verbal comprehension, processing speed, and working memory.
                          </p>
                        </div>
                        <div className="py-4">
                          <h4 className="text-[#0c264d] font-bold text-sm mb-1">
                            Wechsler Achievement (WIAT-4)
                          </h4>
                          <p className="text-xs text-slate-700 leading-relaxed text-left">
                            Assesses academic achievement in reading, writing, and math to help identify co-occurring learning disabilities.
                          </p>
                        </div>
                        <div className="pt-4">
                          <h4 className="text-[#0c264d] font-bold text-sm mb-1">
                            Woodcock-Johnson (WJ IV)
                          </h4>
                          <p className="text-xs text-slate-700 leading-relaxed text-left">
                            Comprehensive battery measuring academic skills and cognitive abilities for detailed educational planning.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* The Bottom Line Plate */}
              <div className="bg-white rounded-xl border border-[#0c264d]/20 shadow-sm overflow-hidden">
                <div className="bg-[#0c264d] text-[#ffd166] px-5 py-2.5 min-h-[46px] flex items-center">
                  <span className="block text-sm uppercase tracking-wider font-bold leading-tight">
                    The Bottom Line
                  </span>
                </div>
                <div className="p-6 bg-[#f4f4f4]/60">
                  <p className="text-sm text-slate-700 leading-relaxed text-left">
                    A typical ADHD evaluation uses a clinical interview + 1-2 rating scales + medical history. Additional testing is added only when there are questions about learning disabilities or diagnostic uncertainty. <strong>The quality of clinical judgment matters far more than the quantity of tests!</strong>
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* BOTTOM BACK BUTTON */}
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

            <div className="mb-6">
              <h4 className="text-sm uppercase tracking-wider text-[#10b981] font-bold mb-3 border-b border-[#10b981] border-opacity-20 pb-1">
                Cited Studies &amp; Statistics
              </h4>
              <div
                className="text-xs space-y-3 text-slate-600 leading-relaxed text-left break-words"
                style={{ textIndent: 0 }}
              >
                <p>
                  1. Kessler, R. C., et al. (2005). The World Health Organization Adult ADHD Self-Report Scale (ASRS): A short screening scale for use in the general population. <i>Psychological Medicine</i>.
                </p>
                <p>
                  2. DuPaul, G. J., et al. (2016). Parent and teacher ratings of attention-deficit/hyperactivity disorder symptoms: Factor structure and normative data. <i>Psychological Assessment</i>.
                </p>
              </div>
            </div>

            <div>
              <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
                Background Sources
              </h4>
              <ul
                className="list-none text-xs space-y-3 text-slate-600 leading-relaxed text-left p-0 m-0 break-words"
                style={{ textIndent: 0 }}
              >
                <li>
                  Barkley, R. A. (2015). <i>Attention-Deficit Hyperactivity Disorder: A Handbook for Diagnosis and Treatment</i> (4th ed.). Guilford Press.
                </li>
                <li>
                  DuPaul, G. J., Power, T. J., Anastopoulos, A. D., &amp; Reid, R. (2016). <i>ADHD Rating Scale-5 for Children and Adolescents: Checklists, Norms, and Clinical Interpretation</i>. Guilford Press.
                </li>
              </ul>
            </div>
          </div>
        </TabsContent>

        {/* =========================================
            TAB 3: WHO CAN DIAGNOSE (Dark Cyan #0A9DC4 + Navy #0c264d)
            ========================================= */}
        <TabsContent value="professionals" className="space-y-8 animate-fadeIn">
          {/* Section 1: Licensed Professionals Who Can Diagnose */}
          <section className="bg-[#0A9DC4]/15 border-2 border-[#0A9DC4] rounded-xl p-6 shadow-sm flow-root">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              Professionals Qualified to Diagnose ADHD
            </h2>

            {/* Preserved Infographic Container */}
            <div className="w-full max-w-lg mx-auto mb-6 bg-white p-4 rounded-xl border border-[#0c264d]/15 shadow-sm flex justify-center items-center">
              <ADHDDiagnosticProfessionals />
            </div>

            <div className="max-w-5xl mx-auto space-y-6">
              {/* Key Point Plate */}
              <div className="bg-white rounded-xl border border-[#0c264d]/20 shadow-sm overflow-hidden">
                <div className="bg-[#0c264d] text-white px-5 py-2.5 min-h-[46px] flex items-center">
                  <span className="block text-sm uppercase tracking-wider font-bold leading-tight">
                    Key Point
                  </span>
                </div>
                <div className="p-5 bg-[#f4f4f4]/60">
                  <p className="text-sm text-slate-700 leading-relaxed text-left">
                    Several types of licensed healthcare professionals can diagnose ADHD. What matters most is that they have specific training and experience in ADHD assessment.
                  </p>
                </div>
              </div>

              <h3 className="text-xl font-bold text-[#0c264d] text-center">
                Licensed Professionals Who Can Diagnose
              </h3>

              {/* 6-Cell Provider Matrix (Matched md:h-12 Header Bars, Longer Credentials in text-xs) */}
              <div className="bg-white rounded-xl border border-[#0c264d]/20 shadow-sm overflow-hidden">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-[#0c264d]/15">
                  <div className="bg-white flex flex-col">
                    <div className="bg-[#0c264d] text-white px-4 py-2.5 min-h-[46px] md:h-12 flex items-center">
                      <span className="block text-xs uppercase tracking-wide font-bold leading-tight">
                        M.D. / D.O. · Prescribes
                      </span>
                    </div>
                    <div className="p-5 space-y-2 flex-1">
                      <h4 className="font-bold text-[#0c264d] text-base">
                        Psychiatrists
                      </h4>
                      <p className="text-xs text-slate-700 leading-relaxed text-left">
                        Medical doctors (M.D. or D.O.) specializing in mental health. Can diagnose ADHD, prescribe medication, and provide therapy.
                      </p>
                    </div>
                  </div>

                  <div className="bg-white flex flex-col">
                    <div className="bg-[#0A9DC4] text-white px-4 py-2.5 min-h-[46px] md:h-12 flex items-center">
                      <span className="block text-xs uppercase tracking-wide font-bold leading-tight">
                        Ph.D. / Psy.D. · Testing
                      </span>
                    </div>
                    <div className="p-5 space-y-2 flex-1">
                      <h4 className="font-bold text-[#0c264d] text-base">
                        Psychologists
                      </h4>
                      <p className="text-xs text-slate-700 leading-relaxed text-left">
                        Doctoral-level (Ph.D. or Psy.D.) trained in psychological assessment. Conduct comprehensive testing, but generally cannot prescribe medication.
                      </p>
                    </div>
                  </div>

                  <div className="bg-white flex flex-col">
                    <div className="bg-[#0c264d] text-white px-4 py-2.5 min-h-[46px] md:h-12 flex items-center">
                      <span className="block text-xs uppercase tracking-wide font-bold leading-tight">
                        M.D. / D.O. · Primary Care
                      </span>
                    </div>
                    <div className="p-5 space-y-2 flex-1">
                      <h4 className="font-bold text-[#0c264d] text-base">
                        Pediatricians
                      </h4>
                      <p className="text-xs text-slate-700 leading-relaxed text-left">
                        Primary care doctors (M.D. or D.O.) can diagnose and treat ADHD. Often the first point of contact for families.
                      </p>
                    </div>
                  </div>

                  <div className="bg-white flex flex-col">
                    <div className="bg-[#0A9DC4] text-white px-4 py-2.5 min-h-[46px] md:h-12 flex items-center">
                      <span className="block text-xs uppercase tracking-wide font-bold leading-tight">
                        M.D. / D.O. · Neurological
                      </span>
                    </div>
                    <div className="p-5 space-y-2 flex-1">
                      <h4 className="font-bold text-[#0c264d] text-base">
                        Neurologists
                      </h4>
                      <p className="text-xs text-slate-700 leading-relaxed text-left">
                        Medical doctors specializing in the nervous system. Child neurologists frequently diagnose ADHD when neurological conditions are suspected.
                      </p>
                    </div>
                  </div>

                  <div className="bg-white flex flex-col">
                    <div className="bg-[#0c264d] text-white px-4 py-2.5 min-h-[46px] md:h-12 flex items-center">
                      <span className="block text-sm uppercase tracking-wider font-bold leading-tight">
                        PMHNP · Prescribes
                      </span>
                    </div>
                    <div className="p-5 space-y-2 flex-1">
                      <h4 className="font-bold text-[#0c264d] text-base">
                        Nurse Practitioners (NPs)
                      </h4>
                      <p className="text-xs text-slate-700 leading-relaxed text-left">
                        Advanced practice providers (PMHNPs) can diagnose ADHD and prescribe medication in most states.
                      </p>
                    </div>
                  </div>

                  <div className="bg-white flex flex-col">
                    <div className="bg-[#0A9DC4] text-white px-4 py-2.5 min-h-[46px] md:h-12 flex items-center">
                      <span className="block text-sm uppercase tracking-wider font-bold leading-tight">
                        Cognitive Specialist
                      </span>
                    </div>
                    <div className="p-5 space-y-2 flex-1">
                      <h4 className="font-bold text-[#0c264d] text-base">
                        Neuropsychologists
                      </h4>
                      <p className="text-xs text-slate-700 leading-relaxed text-left">
                        Specialized psychologists conducting deep testing of cognitive functions. Highly helpful when learning disabilities are also suspected.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Section 2: Scope Boundaries & Finding a Provider */}
          <section className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              Scope Boundaries &amp; Finding a Provider
            </h2>

            <div className="max-w-5xl mx-auto bg-white rounded-xl border border-[#0c264d]/20 shadow-sm overflow-hidden">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-px bg-[#0c264d]/15">
                {/* Left Sheet: Who CANNOT Diagnose ADHD */}
                <div className="bg-white flex flex-col">
                  <div className="bg-[#0c264d] text-white px-6 py-2.5 min-h-[46px] lg:h-12 flex items-center">
                    <span className="block text-xs uppercase tracking-wide font-bold leading-tight">
                      Not Qualified for Formal Diagnosis
                    </span>
                  </div>
                  <div className="p-6 space-y-5 flex-1">
                    <div className="pb-3 border-b border-[#0c264d]/10">
                      <h3 className="text-lg font-bold text-[#0c264d]">
                        Who CANNOT Diagnose ADHD
                      </h3>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div className="bg-[#f4f4f4] p-4 rounded-lg space-y-1">
                        <h4 className="font-bold text-[#0c264d] text-sm">
                          Teachers &amp; Counselors
                        </h4>
                        <p className="text-xs text-slate-700 leading-relaxed text-left">
                          Can recommend evaluation but cannot diagnose.
                        </p>
                      </div>
                      <div className="bg-[#f4f4f4] p-4 rounded-lg space-y-1">
                        <h4 className="font-bold text-[#0c264d] text-sm">
                          LCSWs
                        </h4>
                        <p className="text-xs text-slate-700 leading-relaxed text-left">
                          Can provide therapy but typically cannot diagnose (varies by state).
                        </p>
                      </div>
                      <div className="bg-[#f4f4f4] p-4 rounded-lg space-y-1">
                        <h4 className="font-bold text-[#0c264d] text-sm">
                          LPCs
                        </h4>
                        <p className="text-xs text-slate-700 leading-relaxed text-left">
                          Can provide therapy but typically cannot diagnose (varies by state).
                        </p>
                      </div>
                      <div className="bg-[#f4f4f4] p-4 rounded-lg space-y-1">
                        <h4 className="font-bold text-[#0c264d] text-sm">
                          Online Tests
                        </h4>
                        <p className="text-xs text-slate-700 leading-relaxed text-left">
                          Internet quizzes cannot replace a professional evaluation.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right Sheet: How to Find a Provider */}
                <div className="bg-white flex flex-col">
                  <div className="bg-[#0A9DC4] text-white px-6 py-2.5 min-h-[46px] lg:h-12 flex items-center">
                    <span className="block text-sm uppercase tracking-wider font-bold leading-tight">
                      Next Steps
                    </span>
                  </div>
                  <div className="p-6 space-y-5 flex-1">
                    <div className="pb-3 border-b border-[#0c264d]/10">
                      <h3 className="text-lg font-bold text-[#0c264d]">
                        How to Find a Provider
                      </h3>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div className="bg-[#0A9DC4]/10 p-4 rounded-lg space-y-1">
                        <h4 className="font-bold text-[#0c264d] text-sm">
                          Ask About Experience
                        </h4>
                        <p className="text-xs text-slate-700 leading-relaxed text-left">
                          Look for providers who regularly diagnose ADHD. Ask what percentage of their practice involves ADHD.
                        </p>
                      </div>
                      <div className="bg-[#0A9DC4]/10 p-4 rounded-lg space-y-1">
                        <h4 className="font-bold text-[#0c264d] text-sm">
                          Use Directories
                        </h4>
                        <p className="text-xs text-slate-700 leading-relaxed text-left">
                          CHADD maintains a directory of professionals. Psychology Today allows filtering by specialty.
                        </p>
                      </div>
                      <div className="bg-[#0A9DC4]/10 p-4 rounded-lg space-y-1">
                        <h4 className="font-bold text-[#0c264d] text-sm">
                          Check Credentials
                        </h4>
                        <p className="text-xs text-slate-700 leading-relaxed text-left">
                          Verify state licenses and look for additional ADHD-specific training or board certifications.
                        </p>
                      </div>
                      <div className="bg-[#0A9DC4]/10 p-4 rounded-lg space-y-1">
                        <h4 className="font-bold text-[#0c264d] text-sm">
                          Ask Primary Care
                        </h4>
                        <p className="text-xs text-slate-700 leading-relaxed text-left">
                          Your regular doctor can provide trusted local referrals to specialists with ADHD expertise.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* BOTTOM BACK BUTTON */}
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
            <div>
              <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
                Background Sources
              </h4>
              <ul
                className="list-none text-xs space-y-3 text-slate-600 leading-relaxed text-left p-0 m-0"
                style={{ textIndent: 0 }}
              >
                <li>
                  American Academy of Child and Adolescent Psychiatry. ADHD Resource Center.
                </li>
                <li>
                  American Academy of Pediatrics. (2019). Clinical Practice Guideline for the Diagnosis, Evaluation, and Treatment of ADHD in Children and Adolescents. <i>Pediatrics</i>.
                </li>
                <li>
                  American Psychological Association. Understanding ADHD: Information for Psychologists.
                </li>
                <li>
                  Children and Adults with Attention-Deficit/Hyperactivity Disorder (CHADD). Professional Directory.
                </li>
                <li>
                  Psychology Today. Find a Therapist Directory - ADHD Specialists.
                </li>
              </ul>
            </div>
          </div>
        </TabsContent>

        {/* =========================================
            TAB 4: ADULT DIAGNOSIS (Dark Cyan #0A9DC4 + Gold #ffd166)
            ========================================= */}
        <TabsContent value="adults" className="space-y-8 animate-fadeIn">
          {/* Section 1: Intro & Unique Challenges */}
          <section className="bg-[#0A9DC4]/15 border-2 border-[#0A9DC4] rounded-xl p-6 shadow-sm flow-root">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              Diagnosing ADHD in Adults
            </h2>

            <ImageWithFallback
              src="/images/adhd/adhd-adult-dx-adult-male.webp"
              alt="Adult ADHD diagnosis - recognizing symptoms in adulthood"
              className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#0A9DC4]"
            />

            <p className="mb-8 text-sm text-slate-700 leading-relaxed text-left max-w-3xl mx-auto">
              Adult ADHD diagnosis presents unique challenges. Many adults seeking evaluation never received a childhood diagnosis but struggled for years without understanding why. Girls, individuals with the inattentive presentation, and those who compensated well academically often go undiagnosed until adulthood when coping strategies can no longer keep up with demands.
            </p>

            <h3 className="text-xl font-bold mb-5 text-[#0c264d] text-center">
              Unique Challenges in Adult Diagnosis
            </h3>

            {/* 4-Cell Challenges Hairline Sheet (Matched md:h-12 Header Bars, No Numbers) */}
            <div className="max-w-5xl mx-auto bg-white rounded-xl border border-[#0c264d]/20 shadow-sm overflow-hidden">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-[#0c264d]/15">
                <div className="bg-white flex flex-col">
                  <div className="bg-[#0A9DC4] text-white px-5 py-2.5 min-h-[46px] md:h-12 flex items-center">
                    <span className="block text-sm uppercase tracking-wider font-bold leading-tight">
                      Onset Requirement
                    </span>
                  </div>
                  <div className="p-6 space-y-2 flex-1">
                    <h4 className="font-bold text-[#0c264d] text-base">
                      Childhood Evidence
                    </h4>
                    <p className="text-xs text-slate-700 leading-relaxed text-left">
                      DSM-5 requires symptoms to have been present before age 12.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup> Documenting this decades later is difficult. Clinicians rely on old report cards, adult recall, or parent interviews.
                    </p>
                  </div>
                </div>

                <div className="bg-white flex flex-col">
                  <div className="bg-[#ffd166] text-[#0c264d] px-5 py-2.5 min-h-[46px] md:h-12 flex items-center">
                    <span className="block text-sm uppercase tracking-wider font-bold leading-tight">
                      Internalized Traits
                    </span>
                  </div>
                  <div className="p-6 space-y-2 flex-1">
                    <h4 className="font-bold text-[#0c264d] text-base">
                      Symptom Presentation
                    </h4>
                    <p className="text-xs text-slate-700 leading-relaxed text-left">
                      Hyperactivity often manifests as internal restlessness rather than physical movement. Adults also develop strong compensatory strategies that can mask symptoms.
                    </p>
                  </div>
                </div>

                <div className="bg-white flex flex-col">
                  <div className="bg-[#ffd166] text-[#0c264d] px-5 py-2.5 min-h-[46px] md:h-12 flex items-center">
                    <span className="block text-xs uppercase tracking-wide font-bold leading-tight">
                      Overlapping Conditions
                    </span>
                  </div>
                  <div className="p-6 space-y-2 flex-1">
                    <h4 className="font-bold text-[#0c264d] text-base">
                      Comorbidities
                    </h4>
                    <p className="text-xs text-slate-700 leading-relaxed text-left">
                      Adults often have co-occurring anxiety, depression, or substance use disorders built up over years of struggling, complicating the diagnostic picture.
                    </p>
                  </div>
                </div>

                <div className="bg-white flex flex-col">
                  <div className="bg-[#0A9DC4] text-white px-5 py-2.5 min-h-[46px] md:h-12 flex items-center">
                    <span className="block text-sm uppercase tracking-wider font-bold leading-tight">
                      Observer Input
                    </span>
                  </div>
                  <div className="p-6 space-y-2 flex-1">
                    <h4 className="font-bold text-[#0c264d] text-base">
                      Lack of Collateral Info
                    </h4>
                    <p className="text-xs text-slate-700 leading-relaxed text-left">
                      Unlike children, adults don&apos;t have teachers actively observing them. Partners or close friends must step in to provide secondary input when available.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Section 2: Adult-Specific Evaluation Components */}
          <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              Adult-Specific Evaluation Components
            </h2>

            <div className="max-w-5xl mx-auto bg-white rounded-xl border border-[#0c264d]/20 shadow-sm overflow-hidden">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-px bg-[#0c264d]/15">
                <div className="bg-white flex flex-col">
                  <div className="bg-[#0A9DC4] text-white px-5 py-2.5 min-h-[46px] lg:h-12 flex items-center">
                    <span className="block text-xs uppercase tracking-wide font-bold leading-tight">
                      Retrospective Records
                    </span>
                  </div>
                  <div className="p-6 space-y-3 flex-1">
                    <h3 className="font-bold text-[#0c264d] text-base">
                      Childhood History
                    </h3>
                    <ul className="list-disc ml-5 space-y-2 text-xs text-slate-700 leading-relaxed text-left">
                      <li>
                        Review of old report cards (looking for comments on attention/completion)
                      </li>
                      <li>Retrospective parent interviews</li>
                      <li>
                        Standardized childhood symptom scales completed via recall
                      </li>
                    </ul>
                  </div>
                </div>

                <div className="bg-white flex flex-col">
                  <div className="bg-[#ffd166] text-[#0c264d] px-5 py-2.5 min-h-[46px] lg:h-12 flex items-center">
                    <span className="block text-sm uppercase tracking-wider font-bold leading-tight">
                      Standardized Tools
                    </span>
                  </div>
                  <div className="p-6 space-y-3 flex-1">
                    <h3 className="font-bold text-[#0c264d] text-base">
                      Adult Rating Scales
                    </h3>
                    <ul className="list-disc ml-5 space-y-2 text-xs text-slate-700 leading-relaxed text-left">
                      <li>Adult ADHD Self-Report Scale (ASRS)</li>
                      <li>Conners Adult ADHD Rating Scales (CAARS)</li>
                      <li>Barkley Adult ADHD Rating Scale (BAARS-IV)</li>
                    </ul>
                  </div>
                </div>

                <div className="bg-white flex flex-col">
                  <div className="bg-[#ffd166] text-[#0c264d] px-5 py-2.5 min-h-[46px] lg:h-12 flex items-center">
                    <span className="block text-sm uppercase tracking-wider font-bold leading-tight">
                      Clinical Rule-Outs
                    </span>
                  </div>
                  <div className="p-6 space-y-3 flex-1">
                    <h3 className="font-bold text-[#0c264d] text-base">
                      Differential Diagnosis
                    </h3>
                    <ul className="list-disc ml-5 space-y-2 text-xs text-slate-700 leading-relaxed text-left">
                      <li>Differentiating from Anxiety or Depression</li>
                      <li>
                        Checking for Sleep Disorders (sleep debt mimics ADHD)
                      </li>
                      <li>
                        Ruling out medical conditions (thyroid, menopause)
                      </li>
                    </ul>
                  </div>
                </div>

                <div className="bg-white flex flex-col">
                  <div className="bg-[#0A9DC4] text-white px-5 py-2.5 min-h-[46px] lg:h-12 flex items-center">
                    <span className="block text-sm uppercase tracking-wider font-bold leading-tight">
                      Daily Life Impact
                    </span>
                  </div>
                  <div className="p-6 space-y-3 flex-1">
                    <h3 className="font-bold text-[#0c264d] text-base">
                      Functional Impairment
                    </h3>
                    <ul className="list-disc ml-5 space-y-2 text-xs text-slate-700 leading-relaxed text-left">
                      <li>
                        Work performance (missed deadlines, disorganization)
                      </li>
                      <li>Relationships (forgetfulness, not listening)</li>
                      <li>
                        Daily responsibilities (paying bills, household management)
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Section 3: Common Adult Pathways to Diagnosis */}
          <section className="bg-[#0A9DC4]/15 border-2 border-[#0A9DC4] rounded-xl p-6 shadow-sm flow-root">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              Common Adult Pathways to Diagnosis
            </h2>

            <div className="max-w-5xl mx-auto bg-white rounded-xl border border-[#0c264d]/20 shadow-sm overflow-hidden">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-[#0c264d]/15">
                <div className="bg-white flex flex-col">
                  <div className="bg-[#0A9DC4] text-white px-5 py-2.5 min-h-[46px] sm:h-12 flex items-center">
                    <span className="block text-sm uppercase tracking-wider font-bold leading-tight">
                      Fading Structure
                    </span>
                  </div>
                  <div className="p-6 space-y-2 flex-1">
                    <h3 className="font-bold text-[#0c264d] text-base">
                      The High-Achiever
                    </h3>
                    <p className="text-xs text-slate-700 leading-relaxed text-left">
                      Compensated through high intelligence or supportive structure in childhood. Symptoms become unmanageable in college or complex work environments when supports fade.
                    </p>
                  </div>
                </div>

                <div className="bg-white flex flex-col">
                  <div className="bg-[#ffd166] text-[#0c264d] px-5 py-2.5 min-h-[46px] sm:h-12 flex items-center">
                    <span className="block text-sm uppercase tracking-wider font-bold leading-tight">
                      Inattentive Masking
                    </span>
                  </div>
                  <div className="p-6 space-y-2 flex-1">
                    <h3 className="font-bold text-[#0c264d] text-base">
                      The &ldquo;Daydreamer&rdquo;
                    </h3>
                    <p className="text-xs text-slate-700 leading-relaxed text-left">
                      Often women who were never disruptive in school. Described historically as &ldquo;spacey&rdquo; or &ldquo;not living up to potential.&rdquo; Diagnosed when organizational demands overwhelm them.
                    </p>
                  </div>
                </div>

                <div className="bg-white flex flex-col">
                  <div className="bg-[#ffd166] text-[#0c264d] px-5 py-2.5 min-h-[46px] sm:h-12 flex items-center">
                    <span className="block text-sm uppercase tracking-wider font-bold leading-tight">
                      Family Recognition
                    </span>
                  </div>
                  <div className="p-6 space-y-2 flex-1">
                    <h3 className="font-bold text-[#0c264d] text-base">
                      The Parent
                    </h3>
                    <p className="text-xs text-slate-700 leading-relaxed text-left">
                      Recognizes their own childhood experiences while going through their child&apos;s ADHD evaluation. A highly common pathway to an adult diagnosis.
                    </p>
                  </div>
                </div>

                <div className="bg-white flex flex-col">
                  <div className="bg-[#0A9DC4] text-white px-5 py-2.5 min-h-[46px] sm:h-12 flex items-center">
                    <span className="block text-sm uppercase tracking-wider font-bold leading-tight">
                      Workplace Friction
                    </span>
                  </div>
                  <div className="p-6 space-y-2 flex-1">
                    <h3 className="font-bold text-[#0c264d] text-base">
                      The Career Struggler
                    </h3>
                    <p className="text-xs text-slate-700 leading-relaxed text-left">
                      Experiences multiple job changes, underemployment despite intelligence, chronic lateness, and severe difficulty with paperwork/administrative tasks.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* BOTTOM BACK BUTTON */}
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

            <div className="mb-6">
              <h4 className="text-sm uppercase tracking-wider text-[#10b981] font-bold mb-3 border-b border-[#10b981] border-opacity-20 pb-1">
                Cited Studies &amp; Statistics
              </h4>
              <div
                className="text-xs space-y-3 text-slate-600 leading-relaxed text-left"
                style={{ textIndent: 0 }}
              >
                <p>
                  1. American Psychiatric Association. (2022). <i>Diagnostic and Statistical Manual of Mental Disorders</i> (5th ed., text rev.). American Psychiatric Publishing.
                </p>
              </div>
            </div>

            <div>
              <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
                Background Sources
              </h4>
              <ul
                className="list-none text-xs space-y-3 text-slate-600 leading-relaxed text-left p-0 m-0"
                style={{ textIndent: 0 }}
              >
                <li>
                  Barkley, R. A., Murphy, K. R., &amp; Fischer, M. (2008). <i>ADHD in Adults: What the Science Says</i>. Guilford Press.
                </li>
                <li>
                  Kessler, R. C., et al. (2006). The prevalence and correlates of adult ADHD in the United States: Results from the National Comorbidity Survey Replication. <i>American Journal of Psychiatry</i>.
                </li>
                <li>
                  Ramsay, J. R., &amp; Rostain, A. L. (2015). <i>The Adult ADHD Tool Kit</i>. Routledge.
                </li>
              </ul>
            </div>
          </div>
        </TabsContent>

        {/* =========================================
            TAB 5: CHALLENGES (Canva Slate #576d8e + Navy #0c264d)
            ========================================= */}
        <TabsContent value="challenges" className="space-y-8 animate-fadeIn">
          {/* Section 1: Challenges in Diagnosis */}
          <section className="bg-[#576d8e]/20 border-2 border-[#576d8e] rounded-xl p-6 shadow-sm flow-root">
            <p className="text-xs uppercase tracking-wider text-[#0c264d] font-bold text-center mb-1">
              Differential &amp; Comorbidity Factors
            </p>
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              Challenges in Diagnosis
            </h2>

            <ImageWithFallback
              src="/images/adhd/adhd-challenges-question-mark-maze.webp"
              alt="Diagnostic challenges and comorbidities in ADHD"
              className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#576d8e]"
            />

            <div className="max-w-5xl mx-auto bg-white rounded-xl border border-[#0c264d]/20 shadow-sm overflow-hidden">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-[#0c264d]/15">
                <div className="bg-white flex flex-col">
                  <div className="bg-[#0c264d] text-white px-5 py-2.5 min-h-[46px] md:h-12 flex items-center">
                    <span className="block text-sm uppercase tracking-wider font-bold leading-tight">
                      Differential
                    </span>
                  </div>
                  <div className="p-6 space-y-2 flex-1">
                    <h3 className="font-bold text-[#0c264d] text-base">
                      Symptom Overlap
                    </h3>
                    <p className="text-xs text-slate-700 leading-relaxed text-left">
                      Many conditions share symptoms with ADHD (anxiety, depression, sleep disorders). Skilled clinicians must carefully differentiate ADHD from these or recognize when they co-occur.
                    </p>
                  </div>
                </div>

                <div className="bg-white flex flex-col">
                  <div className="bg-[#576d8e] text-white px-5 py-2.5 min-h-[46px] md:h-12 flex items-center">
                    <span className="block text-sm uppercase tracking-wider font-bold leading-tight">
                      Rater Variance
                    </span>
                  </div>
                  <div className="p-6 space-y-2 flex-1">
                    <h3 className="font-bold text-[#0c264d] text-base">
                      Subjective Assessment
                    </h3>
                    <p className="text-xs text-slate-700 leading-relaxed text-left">
                      Diagnosis relies heavily on subjective reports. Teacher and parent ratings often show modest correlation, reflecting genuine behavior differences across settings.
                    </p>
                  </div>
                </div>

                <div className="bg-white flex flex-col">
                  <div className="bg-[#576d8e] text-white px-5 py-2.5 min-h-[46px] md:h-12 flex items-center">
                    <span className="block text-sm uppercase tracking-wider font-bold leading-tight">
                      Equity &amp; Masking
                    </span>
                  </div>
                  <div className="p-6 space-y-2 flex-1">
                    <h3 className="font-bold text-[#0c264d] text-base">
                      Diagnostic Biases
                    </h3>
                    <p className="text-xs text-slate-700 leading-relaxed text-left">
                      Girls and adults with the inattentive presentation are often overlooked because they are less disruptive. Cultural factors and implicit biases also affect who gets evaluated.
                    </p>
                  </div>
                </div>

                <div className="bg-white flex flex-col">
                  <div className="bg-[#0c264d] text-white px-5 py-2.5 min-h-[46px] md:h-12 flex items-center">
                    <span className="block text-sm uppercase tracking-wider font-bold leading-tight">
                      Clinic Novelty
                    </span>
                  </div>
                  <div className="p-6 space-y-2 flex-1">
                    <h3 className="font-bold text-[#0c264d] text-base">
                      Situational Variability
                    </h3>
                    <p className="text-xs text-slate-700 leading-relaxed text-left">
                      ADHD symptoms improve in novel or one-on-one situations (like a clinic!). An individual may appear completely focused during assessment but struggle in the real world.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Section 2: Conditions to Rule Out */}
          <section className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              Conditions to Rule Out
            </h2>

            <div className="max-w-5xl mx-auto bg-white rounded-xl border border-[#0c264d]/20 shadow-sm overflow-hidden">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-[#0c264d]/15">
                <div className="bg-white flex flex-col">
                  <div className="bg-[#576d8e] text-white px-4 py-2.5 min-h-[46px] sm:h-12 flex items-center">
                    <span className="block text-sm uppercase tracking-wider font-bold leading-tight">
                      Rest &amp; Recovery
                    </span>
                  </div>
                  <div className="p-5 space-y-1.5 flex-1">
                    <h3 className="font-bold text-[#0c264d] text-sm">
                      Sleep Disorders
                    </h3>
                    <p className="text-xs text-slate-700 leading-relaxed text-left">
                      Sleep debt/apnea causes severe inattention.
                    </p>
                  </div>
                </div>

                <div className="bg-white flex flex-col">
                  <div className="bg-[#0c264d] text-white px-4 py-2.5 min-h-[46px] sm:h-12 flex items-center">
                    <span className="block text-xs uppercase tracking-wide font-bold leading-tight">
                      Academic Processing
                    </span>
                  </div>
                  <div className="p-5 space-y-1.5 flex-1">
                    <h3 className="font-bold text-[#0c264d] text-sm">
                      Learning Disabilities
                    </h3>
                    <p className="text-xs text-slate-700 leading-relaxed text-left">
                      Dyslexia looks like inattention during tasks.
                    </p>
                  </div>
                </div>

                <div className="bg-white flex flex-col">
                  <div className="bg-[#576d8e] text-white px-4 py-2.5 min-h-[46px] sm:h-12 flex items-center">
                    <span className="block text-sm uppercase tracking-wider font-bold leading-tight">
                      Worry &amp; Arousal
                    </span>
                  </div>
                  <div className="p-5 space-y-1.5 flex-1">
                    <h3 className="font-bold text-[#0c264d] text-sm">Anxiety</h3>
                    <p className="text-xs text-slate-700 leading-relaxed text-left">
                      Worry and rumination cause distraction.
                    </p>
                  </div>
                </div>

                <div className="bg-white flex flex-col">
                  <div className="bg-[#0c264d] text-white px-4 py-2.5 min-h-[46px] sm:h-12 flex items-center">
                    <span className="block text-sm uppercase tracking-wider font-bold leading-tight">
                      Mood &amp; Energy
                    </span>
                  </div>
                  <div className="p-5 space-y-1.5 flex-1">
                    <h3 className="font-bold text-[#0c264d] text-sm">
                      Depression
                    </h3>
                    <p className="text-xs text-slate-700 leading-relaxed text-left">
                      Causes poor concentration and low motivation.
                    </p>
                  </div>
                </div>

                <div className="bg-white flex flex-col">
                  <div className="bg-[#576d8e] text-white px-4 py-2.5 min-h-[46px] sm:h-12 flex items-center">
                    <span className="block text-sm uppercase tracking-wider font-bold leading-tight">
                      Endocrine Health
                    </span>
                  </div>
                  <div className="p-5 space-y-1.5 flex-1">
                    <h3 className="font-bold text-[#0c264d] text-sm">
                      Thyroid Issues
                    </h3>
                    <p className="text-xs text-slate-700 leading-relaxed text-left">
                      Both hyper- and hypothyroidism mimic ADHD.
                    </p>
                  </div>
                </div>

                <div className="bg-white flex flex-col">
                  <div className="bg-[#0c264d] text-white px-4 py-2.5 min-h-[46px] sm:h-12 flex items-center">
                    <span className="block text-sm uppercase tracking-wider font-bold leading-tight">
                      Sensory Screening
                    </span>
                  </div>
                  <div className="p-5 space-y-1.5 flex-1">
                    <h3 className="font-bold text-[#0c264d] text-sm">
                      Vision/Hearing
                    </h3>
                    <p className="text-xs text-slate-700 leading-relaxed text-left">
                      Sensory issues cause apparent inattention.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Section 3: Common Co-occurring Conditions */}
          <section className="bg-[#576d8e]/20 border-2 border-[#576d8e] rounded-xl p-6 shadow-sm flow-root">
            <h2 className="text-[#0c264d] font-bold mb-4 text-2xl text-center">
              Common Co-occurring Conditions
            </h2>

            <p className="text-sm text-slate-700 text-left mb-6 max-w-3xl mx-auto leading-relaxed">
              ADHD rarely travels alone. About two-thirds of individuals with ADHD have at least one other condition.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup>
            </p>

            {/* Preserved Infographic Container */}
            <div className="w-full max-w-lg mx-auto mb-6 bg-white p-4 rounded-xl border border-[#0c264d]/15 shadow-sm flex justify-center items-center">
              <ADHDComorbidities />
            </div>

            <div className="max-w-5xl mx-auto space-y-5">
              {/* Typographic Stat Ribbon (12px+ Floor) */}
              <div className="bg-white rounded-xl border border-[#0c264d]/20 shadow-sm overflow-hidden">
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-[#0c264d]/15">
                  <div className="bg-white p-4 text-center">
                    <div className="text-2xl font-bold text-[#0c264d]">~2/3</div>
                    <div className="text-xs uppercase tracking-wide font-bold text-[#576d8e] mt-1">
                      &ge;1 Co-occurring Condition
                    </div>
                  </div>
                  <div className="bg-[#576d8e]/10 p-4 text-center">
                    <div className="text-2xl font-bold text-[#0c264d]">~40%</div>
                    <div className="text-xs uppercase tracking-wide font-bold text-[#576d8e] mt-1">
                      ODD in Children
                    </div>
                  </div>
                  <div className="bg-white p-4 text-center">
                    <div className="text-2xl font-bold text-[#0c264d]">~30%</div>
                    <div className="text-xs uppercase tracking-wide font-bold text-[#576d8e] mt-1">
                      Anxiety Disorders
                    </div>
                  </div>
                  <div className="bg-[#576d8e]/10 p-4 text-center">
                    <div className="text-2xl font-bold text-[#0c264d]">
                      30–50%
                    </div>
                    <div className="text-xs uppercase tracking-wide font-bold text-[#576d8e] mt-1">
                      Learning Disabilities
                    </div>
                  </div>
                </div>
              </div>

              {/* 5-Cell Comorbidities Hairline Ledger (Matched md:h-12 Header Bars) */}
              <div className="bg-white rounded-xl border border-[#0c264d]/20 shadow-sm overflow-hidden">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-[#0c264d]/15">
                  <div className="bg-white flex flex-col">
                    <div className="bg-[#0c264d] text-white px-4 py-2.5 min-h-[46px] md:h-12 flex items-center">
                      <span className="block text-sm uppercase tracking-wider font-bold leading-tight">
                        ~40% Prevalence
                      </span>
                    </div>
                    <div className="p-5 space-y-2 flex-1">
                      <h3 className="font-bold text-[#0c264d] text-sm">
                        Oppositional Defiant (ODD)
                      </h3>
                      <p className="text-xs text-slate-700 leading-relaxed text-left">
                        Occurs in ~40% of children with ADHD.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup> Characterized by defiance and irritability.
                      </p>
                    </div>
                  </div>

                  <div className="bg-white flex flex-col">
                    <div className="bg-[#576d8e] text-white px-4 py-2.5 min-h-[46px] md:h-12 flex items-center">
                      <span className="block text-sm uppercase tracking-wider font-bold leading-tight">
                        ~30% Prevalence
                      </span>
                    </div>
                    <div className="p-5 space-y-2 flex-1">
                      <h3 className="font-bold text-[#0c264d] text-sm">
                        Anxiety Disorders
                      </h3>
                      <p className="text-xs text-slate-700 leading-relaxed text-left">
                        Occurs in ~30% of individuals.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup> Excessive worry, nervousness, or phobias.
                      </p>
                    </div>
                  </div>

                  <div className="bg-white flex flex-col">
                    <div className="bg-[#0c264d] text-white px-4 py-2.5 min-h-[46px] md:h-12 flex items-center">
                      <span className="block text-xs uppercase tracking-wide font-bold leading-tight">
                        ~30–50% Prevalence
                      </span>
                    </div>
                    <div className="p-5 space-y-2 flex-1">
                      <h3 className="font-bold text-[#0c264d] text-sm">
                        Learning Disabilities
                      </h3>
                      <p className="text-xs text-slate-700 leading-relaxed text-left">
                        Occurs in ~30-50%.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup> Includes dyslexia, dyscalculia, or dysgraphia.
                      </p>
                    </div>
                  </div>

                  <div className="bg-white flex flex-col">
                    <div className="bg-[#576d8e] text-white px-4 py-2.5 min-h-[46px] md:h-12 flex items-center">
                      <span className="block text-xs uppercase tracking-wide font-bold leading-tight">
                        Significant Overlap
                      </span>
                    </div>
                    <div className="p-5 space-y-2 flex-1">
                      <h3 className="font-bold text-[#0c264d] text-sm">
                        Autism Spectrum (ASD)
                      </h3>
                      <p className="text-xs text-slate-700 leading-relaxed text-left">
                        Significant overlap. Many individuals (AuDHD) meet criteria for both conditions.
                      </p>
                    </div>
                  </div>

                  <div className="bg-white flex flex-col md:col-span-2 lg:col-span-2">
                    <div className="bg-[#0c264d] text-white px-4 py-2.5 min-h-[46px] md:h-12 flex items-center">
                      <span className="block text-xs uppercase tracking-wide font-bold leading-tight">
                        Elevated Co-occurrence
                      </span>
                    </div>
                    <div className="p-5 space-y-2 flex-1">
                      <h3 className="font-bold text-[#0c264d] text-sm">
                        Mood Disorders
                      </h3>
                      <p className="text-xs text-slate-700 leading-relaxed text-left">
                        Depression and bipolar disorder co-occur more frequently with ADHD.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup>
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* BOTTOM BACK BUTTON */}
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

            <div className="mb-6">
              <h4 className="text-sm uppercase tracking-wider text-[#10b981] font-bold mb-3 border-b border-[#10b981] border-opacity-20 pb-1">
                Cited Studies &amp; Statistics
              </h4>
              <div
                className="text-xs space-y-3 text-slate-600 leading-relaxed text-left"
                style={{ textIndent: 0 }}
              >
                <p>
                  1. Reale, L., et al. (2017). Comorbidity prevalence and treatment outcome in children and adolescents with ADHD. <i>European Child &amp; Adolescent Psychiatry</i>.
                </p>
                <p>
                  2. Faraone, S. V., et al. (2021). The World Federation of ADHD International Consensus Statement: 208 Evidence-based conclusions about the disorder. <i>Neuroscience &amp; Biobehavioral Reviews</i>.
                </p>
              </div>
            </div>

            <div>
              <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
                Background Sources
              </h4>
              <ul
                className="list-none text-xs space-y-3 text-slate-600 leading-relaxed text-left p-0 m-0"
                style={{ textIndent: 0 }}
              >
                <li>
                  Barkley, R. A. (2015). <i>Attention-Deficit Hyperactivity Disorder: A Handbook for Diagnosis and Treatment</i> (4th ed.). Guilford Press.
                </li>
                <li>
                  Brown, T. E. (2013). <i>A New Understanding of ADHD in Children and Adults: Executive Function Impairments</i>. Routledge.
                </li>
                <li>
                  National Institute of Mental Health. (2023). Attention-Deficit/Hyperactivity Disorder.
                </li>
              </ul>
            </div>
          </div>
        </TabsContent>

        {/* =========================================
            TAB 6: AFTER DIAGNOSIS (Cyan #2abcd4 + Navy #0c264d)
            ========================================= */}
        <TabsContent value="after" className="space-y-8 animate-fadeIn">
          <section className="bg-[#2abcd4]/20 border-2 border-[#2abcd4] rounded-xl p-6 shadow-sm flow-root">
            <p className="text-xs uppercase tracking-wider text-[#0c264d] font-bold text-center mb-1">
              Post-Diagnosis Roadmap
            </p>
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              What Comes After Diagnosis?
            </h2>

            <ImageWithFallback
              src="/images/adhd/adhd-after-dx-treatment-roadmap.webp"
              alt="After ADHD diagnosis - next steps and planning"
              className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#2abcd4]"
            />

            <p className="mb-8 text-sm text-slate-700 leading-relaxed text-left max-w-3xl mx-auto">
              Receiving an ADHD diagnosis is just the first step. The post-diagnosis period involves understanding what the diagnosis means for you, developing a treatment plan, and building a support system.
            </p>

            {/* 4-Card Editorial Hairline Roadmap (Matched md:h-12 Header Bars, No Numbers) */}
            <div className="max-w-5xl mx-auto bg-white rounded-xl border border-[#0c264d]/20 shadow-sm overflow-hidden">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-[#0c264d]/15">
                <div className="bg-white flex flex-col">
                  <div className="bg-[#0c264d] text-[#2abcd4] px-5 py-2.5 min-h-[46px] md:h-12 flex items-center">
                    <span className="block text-xs uppercase tracking-wide font-bold leading-tight">
                      Understanding &amp; Identity
                    </span>
                  </div>
                  <div className="p-6 space-y-3 flex-1">
                    <h3 className="text-[#0c264d] font-bold text-lg">
                      Education &amp; Acceptance
                    </h3>
                    <ul className="list-disc ml-5 text-xs space-y-2 text-slate-700 leading-relaxed text-left">
                      <li>Learn about ADHD neurobiology.</li>
                      <li>Identify your specific strengths and challenges.</li>
                      <li>
                        Process emotional reactions (relief, grief, anger).
                      </li>
                      <li>Connect with ADHD communities for support.</li>
                    </ul>
                  </div>
                </div>

                <div className="bg-white flex flex-col">
                  <div className="bg-[#2abcd4]/25 text-[#0c264d] border-b border-[#2abcd4]/40 px-5 py-2.5 min-h-[46px] md:h-12 flex items-center">
                    <span className="block text-sm uppercase tracking-wider font-bold leading-tight">
                      Clinical Care
                    </span>
                  </div>
                  <div className="p-6 space-y-3 flex-1">
                    <h3 className="text-[#0c264d] font-bold text-lg">
                      Treatment Planning
                    </h3>
                    <ul className="list-disc ml-5 text-xs space-y-2 text-slate-700 leading-relaxed text-left">
                      <li>Discuss medication options with your provider.</li>
                      <li>
                        Consider therapy (CBT, coaching) for skill-building.
                      </li>
                      <li>Address lifestyle factors (sleep, exercise).</li>
                      <li>Treat co-occurring conditions if present.</li>
                    </ul>
                  </div>
                </div>

                <div className="bg-white flex flex-col">
                  <div className="bg-[#2abcd4]/25 text-[#0c264d] border-b border-[#2abcd4]/40 px-5 py-2.5 min-h-[46px] md:h-12 flex items-center">
                    <span className="block text-xs uppercase tracking-wide font-bold leading-tight">
                      Environment &amp; Access
                    </span>
                  </div>
                  <div className="p-6 space-y-3 flex-1">
                    <h3 className="text-[#0c264d] font-bold text-lg">
                      Accommodations
                    </h3>
                    <ul className="list-disc ml-5 text-xs space-y-2 text-slate-700 leading-relaxed text-left">
                      <li>
                        <strong>School:</strong> Request IEP or 504 Plan.
                      </li>
                      <li>
                        <strong>College:</strong> Register with Disability Services.
                      </li>
                      <li>
                        <strong>Work:</strong> Identify helpful modifications.
                      </li>
                      <li>
                        <strong>Home:</strong> Organize for executive function.
                      </li>
                    </ul>
                  </div>
                </div>

                <div className="bg-white flex flex-col">
                  <div className="bg-[#0c264d] text-[#2abcd4] px-5 py-2.5 min-h-[46px] md:h-12 flex items-center">
                    <span className="block text-sm uppercase tracking-wider font-bold leading-tight">
                      Daily Systems
                    </span>
                  </div>
                  <div className="p-6 space-y-3 flex-1">
                    <h3 className="text-[#0c264d] font-bold text-lg">
                      Skill Building
                    </h3>
                    <ul className="list-disc ml-5 text-xs space-y-2 text-slate-700 leading-relaxed text-left">
                      <li>Develop systems that work for YOUR brain.</li>
                      <li>
                        Learn time management (timers, visual planners).
                      </li>
                      <li>Practice emotional regulation techniques.</li>
                      <li>Build lifelong self-advocacy skills.</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* BOTTOM BACK BUTTON */}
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
            <div>
              <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
                Background Sources
              </h4>
              <ul
                className="list-none text-xs space-y-3 text-slate-600 leading-relaxed text-left p-0 m-0"
                style={{ textIndent: 0 }}
              >
                <li>
                  Barkley, R. A. (2015). <i>Attention-Deficit Hyperactivity Disorder: A Handbook for Diagnosis and Treatment</i> (4th ed.). Guilford Press.
                </li>
                <li>
                  Ramsay, J. R., &amp; Rostain, A. L. (2015). <i>The Adult ADHD Tool Kit: Using CBT to Facilitate Coping Inside and Out</i>. Routledge.
                </li>
              </ul>
            </div>
          </div>
        </TabsContent>

        {/* =========================================
            TAB 7: RECENT RESEARCH (Navy #0c264d + Dark Cyan #0A9DC4)
            ========================================= */}
        <TabsContent value="research" className="space-y-8 animate-fadeIn">
          <section className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root">
            <p className="text-xs uppercase tracking-wider text-[#0c264d] font-bold text-center mb-1">
              Emerging Diagnostic Science
            </p>
            <h2 className="text-[#0c264d] font-bold mb-4 text-2xl text-center">
              Recent Research in Diagnosis
            </h2>

            <p className="mb-8 text-sm text-slate-700 leading-relaxed text-left max-w-3xl mx-auto">
              The field of ADHD research is rapidly evolving. Here are some key recent findings shaping the future of diagnosis:
            </p>

            {/* 4-Cell Hairline Research Dossier (Matched md:h-12 Header Bars, No Numbers) */}
            <div className="max-w-5xl mx-auto bg-white rounded-xl border border-[#0c264d]/20 shadow-sm overflow-hidden">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-[#0c264d]/15">
                <div className="bg-white flex flex-col">
                  <div className="bg-[#0c264d] text-white px-5 py-2.5 min-h-[46px] md:h-12 flex items-center">
                    <span className="block text-sm uppercase tracking-wider font-bold leading-tight">
                      Biometrics
                    </span>
                  </div>
                  <div className="p-6 space-y-2.5 flex-1">
                    <h3 className="text-[#0c264d] font-bold text-lg">
                      Objective Markers
                    </h3>
                    <p className="text-xs text-slate-700 leading-relaxed text-left">
                      Researchers are exploring eye-tracking, actigraphy (movement), and EEG patterns to supplement diagnosis.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup> While not ready for standalone use, they show high promise for improving diagnostic accuracy.
                    </p>
                  </div>
                </div>

                <div className="bg-white flex flex-col">
                  <div className="bg-[#0A9DC4] text-white px-5 py-2.5 min-h-[46px] md:h-12 flex items-center">
                    <span className="block text-xs uppercase tracking-wide font-bold leading-tight">
                      Computational Models
                    </span>
                  </div>
                  <div className="p-6 space-y-2.5 flex-1">
                    <h3 className="text-[#0c264d] font-bold text-lg">
                      Machine Learning (AI)
                    </h3>
                    <p className="text-xs text-slate-700 leading-relaxed text-left">
                      Studies are investigating how artificial intelligence can analyze patterns in behavioral data, neuroimaging, and genetics to identify specific ADHD subtypes and predict treatment responses.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup>
                    </p>
                  </div>
                </div>

                <div className="bg-white flex flex-col">
                  <div className="bg-[#0A9DC4] text-white px-5 py-2.5 min-h-[46px] md:h-12 flex items-center">
                    <span className="block text-xs uppercase tracking-wide font-bold leading-tight">
                      Lifespan Trajectory
                    </span>
                  </div>
                  <div className="p-6 space-y-2.5 flex-1">
                    <h3 className="text-[#0c264d] font-bold text-lg">
                      Adult-Onset Debate
                    </h3>
                    <p className="text-xs text-slate-700 leading-relaxed text-left">
                      Longitudinal studies have sparked debate about &ldquo;adult-onset&rdquo; ADHD. While some argue it emerges later, the consensus remains that it is a childhood neurodevelopmental condition that was simply missed or sub-threshold.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup>
                    </p>
                  </div>
                </div>

                <div className="bg-white flex flex-col">
                  <div className="bg-[#0c264d] text-white px-5 py-2.5 min-h-[46px] md:h-12 flex items-center">
                    <span className="block text-sm uppercase tracking-wider font-bold leading-tight">
                      Related Construct
                    </span>
                  </div>
                  <div className="p-6 space-y-2.5 flex-1">
                    <h3 className="text-[#0c264d] font-bold text-lg">
                      Sluggish Cognitive Tempo
                    </h3>
                    <p className="text-xs text-slate-700 leading-relaxed text-left">
                      Research continues into SCT (Cognitive Disengagement Syndrome), characterized by daydreaming and slow processing.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup> It is considered distinct from but related to ADHD Inattentive, though not an official DSM diagnosis yet.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* BOTTOM BACK BUTTON */}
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

            <div className="mb-6">
              <h4 className="text-sm uppercase tracking-wider text-[#10b981] font-bold mb-3 border-b border-[#10b981] border-opacity-20 pb-1">
                Cited Studies &amp; Statistics
              </h4>
              <div
                className="text-xs space-y-3 text-slate-600 leading-relaxed text-left"
                style={{ textIndent: 0 }}
              >
                <p>
                  1. Faraone, S. V., &amp; Biederman, J. (2016). Can Attention-Deficit/Hyperactivity Disorder Onset Occur in Adulthood? <i>JAMA Psychiatry</i>.
                </p>
                <p>
                  2. Becker, S. P., et al. (2023). Cognitive Disengagement Syndrome (Sluggish Cognitive Tempo). <i>Journal of Child Psychology and Psychiatry</i>.
                </p>
                <p>
                  3. Chen, J., et al. (2025). Artificial intelligence in ADHD assessment: a comprehensive review of research progress from early screening to precise differential diagnosis. <i>Frontiers in Artificial Intelligence</i>.
                </p>
              </div>
            </div>

            <div>
              <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
                Background Sources
              </h4>
              <ul
                className="list-none text-xs space-y-3 text-slate-600 leading-relaxed text-left p-0 m-0"
                style={{ textIndent: 0 }}
              >
                <li>
                  Faraone, S. V., et al. (2015). Attention-deficit/hyperactivity disorder. <i>Nature Reviews Disease Primers</i>.
                </li>
                <li>
                  Luo, Y., et al. (2019). A Review of Heterogeneity in Attention Deficit/Hyperactivity Disorder (ADHD). <i>Frontiers in Human Neuroscience</i>.
                </li>
                <li>
                  Posner, J., Polanczyk, G. V., &amp; Sonuga-Barke, E. (2020). Attention-deficit hyperactivity disorder. <i>The Lancet</i>.
                </li>
              </ul>
            </div>
          </div>
        </TabsContent>

        {/* =========================================
            TAB 8: AUDHD (Navy #0c264d + Gold #ffd166)
            ========================================= */}
        <TabsContent value="audhd" className="space-y-8 animate-fadeIn">
          {/* Section 1: What is AuDHD? */}
          <section className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              What is AuDHD?
            </h2>

            {/* Preserved Oversized Looping Video (max-w-lg) with ImageWithFallback Backup */}
            <div className="mx-auto w-full max-w-lg mb-6">
              <video
                poster="/images/adhd/adhd-audhd-bolt-gold-infinity.webp"
                className="w-full h-auto rounded-xl shadow-sm border border-[#0c264d] bg-white"
                autoPlay
                loop
                muted
                playsInline
                aria-label="lightning with gold infinity in it symbolizing autism and ADHD combined or AuDHD"
              >
                <source
                  src="/images/adhd/adhd-audhd-bolt-gold-infinity.mp4"
                  type="video/mp4"
                />
                <ImageWithFallback
                  src="/images/adhd/adhd-audhd-bolt-gold-infinity.webp"
                  alt="lightning with gold infinity in it symbolizing autism and ADHD combined or AuDHD"
                  className="block mx-auto w-full max-w-lg h-auto rounded-xl shadow-sm border border-[#0c264d]"
                />
              </video>
            </div>

            <p className="mb-8 text-sm text-slate-700 leading-relaxed text-left max-w-3xl mx-auto">
              When autism and ADHD co-occur, they don&apos;t simply exist side-by-side—they interact in complex ways that create a unique neurodevelopmental profile.
            </p>

            {/* 2-Column Split Dossier (Matched md:h-12 Header Bars, No Numbers) */}
            <div className="max-w-5xl mx-auto bg-white rounded-xl border border-[#0c264d]/20 shadow-sm overflow-hidden">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-[#0c264d]/15">
                <div className="bg-white flex flex-col">
                  <div className="bg-[#0c264d] text-[#ffd166] px-5 py-2.5 min-h-[46px] md:h-12 flex items-center">
                    <span className="block text-sm uppercase tracking-wider font-bold leading-tight">
                      Shared Domains
                    </span>
                  </div>
                  <div className="p-6 space-y-3 flex-1">
                    <h3 className="text-[#0c264d] font-bold text-lg">
                      Overlapping Traits
                    </h3>
                    <ul className="list-disc ml-5 text-xs space-y-2 text-slate-700 leading-relaxed text-left">
                      <li>Executive function challenges</li>
                      <li>Emotional regulation difficulties</li>
                      <li>Sensory sensitivities</li>
                      <li>Social difficulties</li>
                      <li>Sleep problems</li>
                    </ul>
                  </div>
                </div>

                <div className="bg-white flex flex-col">
                  <div className="bg-[#ffd166] text-[#0c264d] px-5 py-2.5 min-h-[46px] md:h-12 flex items-center">
                    <span className="block text-sm uppercase tracking-wider font-bold leading-tight">
                      Cumulative Load
                    </span>
                  </div>
                  <div className="p-6 space-y-3 flex-1">
                    <h3 className="text-[#0c264d] font-bold text-lg">
                      Compounding Effects
                    </h3>
                    <ul className="list-disc ml-5 text-xs space-y-2 text-slate-700 leading-relaxed text-left">
                      <li>Greater functional impairment than either alone</li>
                      <li>More severe executive dysfunction</li>
                      <li>Increased anxiety and depression</li>
                      <li>More complex support needs</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Section 2: Shared and Sole Symptoms */}
          <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              Shared and Sole Symptoms
            </h2>

            <ImageWithFallback
              src="/images/adhd/adhd-audhd-opposing-forces.webp"
              alt="abstract art showing a gap in the swirly design for opposing forces of AuDHD"
              className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#ffd166]"
            />

            <div className="max-w-5xl mx-auto space-y-5">
              {/* Important Note Plate */}
              <div className="bg-white rounded-xl border border-[#0c264d]/20 shadow-sm overflow-hidden">
                <div className="bg-[#0c264d] text-[#ffd166] px-5 py-2.5 min-h-[46px] flex items-center">
                  <span className="block text-sm uppercase tracking-wider font-bold leading-tight">
                    Important
                  </span>
                </div>
                <div className="p-5 bg-[#f4f4f4]/60">
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    Individuals with AuDHD experience traits from <strong>all three columns</strong>. Since there is no DSM-5-TR diagnosis for combined AuDHD, there isn&apos;t a quantifiable metric for &ldquo;how many&rdquo; from each are required. They are diagnosed independently. If both are diagnosed, it makes sense to identify as AuDHD.
                  </p>
                </div>
              </div>

              {/* 3-Column Comparison Matrix (Matched md:h-12 Header Bars, No Numbers) */}
              <div className="bg-white rounded-xl border border-[#0c264d]/20 shadow-sm overflow-hidden">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-[#0c264d]/15">
                  <div className="bg-[#ffd166]/15 flex flex-col">
                    <div className="bg-[#0c264d] text-[#ffd166] px-5 py-2.5 min-h-[46px] md:h-12 flex items-center">
                      <span className="block text-sm uppercase tracking-wider font-bold leading-tight">
                        Distinct to ADHD
                      </span>
                    </div>
                    <div className="p-6 space-y-3 flex-1">
                      <h3 className="text-[#0c264d] font-bold text-lg">
                        ADHD Only
                      </h3>
                      <ul className="list-disc ml-5 text-xs space-y-2 text-[#0c264d] leading-relaxed text-left">
                        <li>Hyperactivity or restlessness</li>
                        <li>Impulsivity or risk-taking</li>
                        <li>Difficulty sustaining attention</li>
                        <li>Difficulty with time management</li>
                        <li>Interrupting/talking excessively</li>
                        <li>Hyperfocus on stimulating activities</li>
                      </ul>
                    </div>
                  </div>

                  <div className="bg-[#0c264d] text-white flex flex-col">
                    <div className="bg-[#ffd166] text-[#0c264d] px-5 py-2.5 min-h-[46px] md:h-12 flex items-center">
                      <span className="block text-xs uppercase tracking-wide font-bold leading-tight">
                        Shared Intersection
                      </span>
                    </div>
                    <div className="p-6 space-y-3 flex-1">
                      <h3 className="font-bold text-lg text-white">
                        AuDHD (Both)
                      </h3>
                      <ul className="list-disc ml-5 text-xs space-y-2 text-white/90 leading-relaxed text-left">
                        <li>Executive dysfunction</li>
                        <li>Sensory processing differences</li>
                        <li>Emotional regulation challenges</li>
                        <li>Social difficulties</li>
                        <li>Struggles with transitions</li>
                        <li>Sleep issues</li>
                        <li>Rejection sensitivity</li>
                      </ul>
                    </div>
                  </div>

                  <div className="bg-white flex flex-col">
                    <div className="bg-[#0c264d] text-[#ffd166] px-5 py-2.5 min-h-[46px] md:h-12 flex items-center">
                      <span className="block text-sm uppercase tracking-wider font-bold leading-tight">
                        Distinct to Autism
                      </span>
                    </div>
                    <div className="p-6 space-y-3 flex-1">
                      <h3 className="text-[#0c264d] font-bold text-lg">
                        Autism Only
                      </h3>
                      <ul className="list-disc ml-5 text-xs space-y-2 text-slate-700 leading-relaxed text-left">
                        <li>Deep, narrow special interests</li>
                        <li>Stimming for self-regulation</li>
                        <li>Need for sameness/routines</li>
                        <li>Literal thinking</li>
                        <li>Difficulty reading social cues</li>
                        <li>Monotropic attention</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Section 3: The AuDHD "Paradox" & Diagnostic Considerations */}
          <section className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              The AuDHD &ldquo;Paradox&rdquo;
            </h2>

            <ImageWithFallback
              src="/images/adhd/adhd-audhd-split-face.webp"
              alt="Split face illustration representing the internal tug-of-war of AuDHD"
              className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#0c264d]"
            />

            <p className="text-sm text-slate-700 text-left mb-6 max-w-3xl mx-auto leading-relaxed">
              AuDHD can feel like a constant internal tug-of-war:
            </p>

            <div className="max-w-5xl mx-auto space-y-8">
              {/* 4-Cell Paradox Ledger (Matched md:h-12 Header Bars, No Numbers) */}
              <div className="bg-white rounded-xl border border-[#0c264d]/20 shadow-sm overflow-hidden">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-[#0c264d]/15">
                  <div className="bg-white flex flex-col">
                    <div className="bg-[#0c264d] text-[#ffd166] px-5 py-2.5 min-h-[46px] md:h-12 flex items-center">
                      <span className="block text-xs uppercase tracking-wide font-bold leading-tight">
                        Predictability &amp; Stimulation
                      </span>
                    </div>
                    <div className="p-6 space-y-2 flex-1">
                      <h3 className="font-bold text-[#0c264d] text-base">
                        Routine vs. Novelty
                      </h3>
                      <p className="text-xs text-slate-700 leading-relaxed text-left">
                        Autism craves predictability and sameness; ADHD craves stimulation and newness. An internal battle where neither need feels met.
                      </p>
                    </div>
                  </div>

                  <div className="bg-white flex flex-col">
                    <div className="bg-[#ffd166] text-[#0c264d] px-5 py-2.5 min-h-[46px] md:h-12 flex items-center">
                      <span className="block text-xs uppercase tracking-wide font-bold leading-tight">
                        Structure &amp; Executive Load
                      </span>
                    </div>
                    <div className="p-6 space-y-2 flex-1">
                      <h3 className="font-bold text-[#0c264d] text-base">
                        Order vs. Chaos
                      </h3>
                      <p className="text-xs text-slate-700 leading-relaxed text-left">
                        Autism wants rigid organization; ADHD struggles to create or maintain it, leading to extreme frustration.
                      </p>
                    </div>
                  </div>

                  <div className="bg-white flex flex-col">
                    <div className="bg-[#ffd166] text-[#0c264d] px-5 py-2.5 min-h-[46px] md:h-12 flex items-center">
                      <span className="block text-xs uppercase tracking-wide font-bold leading-tight">
                        Connection &amp; Capacity
                      </span>
                    </div>
                    <div className="p-6 space-y-2 flex-1">
                      <h3 className="font-bold text-[#0c264d] text-base">
                        Social Push-Pull
                      </h3>
                      <p className="text-xs text-slate-700 leading-relaxed text-left">
                        ADHD drives impulsive socializing, while autism finds it confusing or exhausting. Creates a cycle of seeking then avoiding connection.
                      </p>
                    </div>
                  </div>

                  <div className="bg-white flex flex-col">
                    <div className="bg-[#0c264d] text-[#ffd166] px-5 py-2.5 min-h-[46px] md:h-12 flex items-center">
                      <span className="block text-sm uppercase tracking-wider font-bold leading-tight">
                        Attention Regulation
                      </span>
                    </div>
                    <div className="p-6 space-y-2 flex-1">
                      <h3 className="font-bold text-[#0c264d] text-base">
                        Focus Extremes
                      </h3>
                      <p className="text-xs text-slate-700 leading-relaxed text-left">
                        Autism drives intense, sustained focus on special interests; ADHD makes it nearly impossible to sustain attention on anything else.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Diagnostic Considerations */}
              <div className="space-y-5">
                <div className="space-y-2">
                  <h3 className="text-xl font-bold text-[#0c264d] text-center">
                    Diagnostic Considerations
                  </h3>
                  <p className="text-sm text-slate-700 max-w-3xl mx-auto leading-relaxed text-left">
                    Identifying both autism and ADHD in the same individual can be diagnostically complex:
                  </p>
                </div>

                <div className="bg-white rounded-xl border border-[#0c264d]/20 shadow-sm overflow-hidden">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-[#0c264d]/15">
                    <div className="bg-white flex flex-col">
                      <div className="bg-[#0c264d] text-[#ffd166] px-5 py-2.5 min-h-[46px] md:h-12 flex items-center">
                        <span className="block text-sm uppercase tracking-wider font-bold leading-tight">
                          Shared Presentation
                        </span>
                      </div>
                      <div className="p-5 space-y-1.5 flex-1">
                        <h4 className="font-bold text-[#0c264d] text-sm">
                          Symptom Overlap
                        </h4>
                        <p className="text-xs text-slate-700 leading-relaxed text-left">
                          Attention difficulties and executive dysfunction appear in both, making it hard to determine which diagnosis explains specific behaviors.
                        </p>
                      </div>
                    </div>

                    <div className="bg-white flex flex-col">
                      <div className="bg-[#ffd166] text-[#0c264d] px-5 py-2.5 min-h-[46px] md:h-12 flex items-center">
                        <span className="block text-xs uppercase tracking-wide font-bold leading-tight">
                          Compensatory Camouflage
                        </span>
                      </div>
                      <div className="p-5 space-y-1.5 flex-1">
                        <h4 className="font-bold text-[#0c264d] text-sm">
                          Masking Effects
                        </h4>
                        <p className="text-xs text-slate-700 leading-relaxed text-left">
                          Strict autistic routines might mask ADHD disorganization, or ADHD social impulsivity might mask autistic social withdrawal.
                        </p>
                      </div>
                    </div>

                    <div className="bg-white flex flex-col">
                      <div className="bg-[#ffd166] text-[#0c264d] px-5 py-2.5 min-h-[46px] md:h-12 flex items-center">
                        <span className="block text-xs uppercase tracking-wide font-bold leading-tight">
                          Staged Identification
                        </span>
                      </div>
                      <div className="p-5 space-y-1.5 flex-1">
                        <h4 className="font-bold text-[#0c264d] text-sm">
                          Sequential Diagnosis
                        </h4>
                        <p className="text-xs text-slate-700 leading-relaxed text-left">
                          Often ADHD is diagnosed first in childhood, with autism identified later when support needs aren&apos;t fully met by ADHD interventions.
                        </p>
                      </div>
                    </div>

                    <div className="bg-white flex flex-col">
                      <div className="bg-[#0c264d] text-[#ffd166] px-5 py-2.5 min-h-[46px] md:h-12 flex items-center">
                        <span className="block text-xs uppercase tracking-wide font-bold leading-tight">
                          Diagnostic Overshadowing
                        </span>
                      </div>
                      <div className="p-5 space-y-1.5 flex-1">
                        <h4 className="font-bold text-[#0c264d] text-sm">
                          Assessment Bias
                        </h4>
                        <p className="text-xs text-slate-700 leading-relaxed text-left">
                          Some clinicians assume attention difficulties in autistic individuals are just part of autism rather than recognizing co-occurring ADHD.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Best Practice Callout Plate */}
                <div className="bg-[#0c264d] text-white rounded-xl border border-[#0c264d] shadow-sm overflow-hidden">
                  <div className="bg-[#ffd166] text-[#0c264d] px-5 py-2.5 min-h-[46px] flex items-center">
                    <span className="block text-sm uppercase tracking-wider font-bold leading-tight">
                      Best Practice
                    </span>
                  </div>
                  <div className="p-6">
                    <p className="text-sm text-white/95 leading-relaxed text-left">
                      Comprehensive evaluation should systematically assess for both conditions. Studies show that many autistic individuals benefit from ADHD-specific interventions once ADHD is properly identified.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Section 4: Why Recognizing Both Matters & Support Integration */}
          <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              Why Recognizing Both Matters
            </h2>

            <ImageWithFallback
              src="/images/adhd/adhd-audhd-med-edu-symbol.webp"
              alt="medical type symbol for education and medical support for autism and ADHD"
              className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#ffd166]"
            />

            <div className="max-w-5xl mx-auto space-y-5">
              {/* 2x2 Recognition Matrix (Roomy 2-Column Layout + Matched md:h-12 Header Bars, No Numbers) */}
              <div className="bg-white rounded-xl border border-[#0c264d]/20 shadow-sm overflow-hidden">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-[#0c264d]/15">
                  <div className="bg-white flex flex-col">
                    <div className="bg-[#0c264d] text-[#ffd166] px-5 py-2.5 min-h-[46px] md:h-12 flex items-center">
                      <span className="block text-sm uppercase tracking-wider font-bold leading-tight">
                        Whole-Person Care
                      </span>
                    </div>
                    <div className="p-5 space-y-1.5 flex-1">
                      <h3 className="font-bold text-[#0c264d] text-sm">
                        Comprehensive Planning
                      </h3>
                      <p className="text-xs text-slate-700 leading-relaxed text-left">
                        Addressing only one leaves significant needs unmet.
                      </p>
                    </div>
                  </div>

                  <div className="bg-white flex flex-col">
                    <div className="bg-[#ffd166] text-[#0c264d] px-5 py-2.5 min-h-[46px] md:h-12 flex items-center">
                      <span className="block text-xs uppercase tracking-wide font-bold leading-tight">
                        Sensory-Aware Prescribing
                      </span>
                    </div>
                    <div className="p-5 space-y-1.5 flex-1">
                      <h3 className="font-bold text-[#0c264d] text-sm">
                        Medication Impact
                      </h3>
                      <p className="text-xs text-slate-700 leading-relaxed text-left">
                        Stimulants help ADHD but require careful monitoring for autistic sensory sensitivities.
                      </p>
                    </div>
                  </div>

                  <div className="bg-white flex flex-col">
                    <div className="bg-[#ffd166] text-[#0c264d] px-5 py-2.5 min-h-[46px] md:h-12 flex items-center">
                      <span className="block text-xs uppercase tracking-wide font-bold leading-tight">
                        Dual Classroom Scaffolding
                      </span>
                    </div>
                    <div className="p-5 space-y-1.5 flex-1">
                      <h3 className="font-bold text-[#0c264d] text-sm">
                        Educational Supports
                      </h3>
                      <p className="text-xs text-slate-700 leading-relaxed text-left">
                        Students need BOTH social/sensory supports AND organizational strategies.
                      </p>
                    </div>
                  </div>

                  <div className="bg-white flex flex-col">
                    <div className="bg-[#0c264d] text-[#ffd166] px-5 py-2.5 min-h-[46px] md:h-12 flex items-center">
                      <span className="block text-sm uppercase tracking-wider font-bold leading-tight">
                        Advocacy &amp; Identity
                      </span>
                    </div>
                    <div className="p-5 space-y-1.5 flex-1">
                      <h3 className="font-bold text-[#0c264d] text-sm">
                        Self-Understanding
                      </h3>
                      <p className="text-xs text-slate-700 leading-relaxed text-left">
                        Understanding both aspects builds effective self-advocacy.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Support Integration & Community Recognition Sheet */}
              <div className="bg-white rounded-xl border border-[#0c264d]/20 shadow-sm overflow-hidden">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-px bg-[#0c264d]/15">
                  <div className="bg-white flex flex-col">
                    <div className="bg-[#0c264d] text-[#ffd166] px-6 py-2.5 min-h-[46px] lg:h-12 flex items-center">
                      <span className="block text-sm uppercase tracking-wider font-bold leading-tight">
                        Holistic Scaffolding
                      </span>
                    </div>
                    <div className="p-6 space-y-4 flex-1">
                      <div className="pb-2 border-b border-[#0c264d]/10">
                        <h3 className="text-[#0c264d] font-bold text-lg">
                          Support Integration
                        </h3>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="bg-[#f4f4f4] p-4 rounded-lg space-y-2">
                          <h4 className="font-bold text-[#0c264d] text-xs uppercase tracking-wider">
                            Autism Support
                          </h4>
                          <ul className="list-disc ml-4 text-xs text-slate-700 space-y-1.5 leading-relaxed text-left">
                            <li>Sensory accommodations</li>
                            <li>Predictability &amp; routine</li>
                            <li>Direct communication</li>
                          </ul>
                        </div>

                        <div className="bg-[#ffd166]/20 p-4 rounded-lg space-y-2">
                          <h4 className="font-bold text-[#0c264d] text-xs uppercase tracking-wider">
                            ADHD Support
                          </h4>
                          <ul className="list-disc ml-4 text-xs text-slate-700 space-y-1.5 leading-relaxed text-left">
                            <li>Executive coaching</li>
                            <li>Organization systems</li>
                            <li>Focus strategies</li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white flex flex-col">
                    <div className="bg-[#ffd166] text-[#0c264d] px-6 py-2.5 min-h-[46px] lg:h-12 flex items-center">
                      <span className="block text-sm uppercase tracking-wider font-bold leading-tight">
                        Identity &amp; Belonging
                      </span>
                    </div>
                    <div className="p-6 space-y-4 flex-1">
                      <div className="pb-2 border-b border-[#0c264d]/10">
                        <h3 className="text-[#0c264d] font-bold text-lg">
                          Community Recognition
                        </h3>
                      </div>

                      <p className="text-xs text-slate-700 leading-relaxed text-left">
                        &ldquo;AuDHD&rdquo; is widely embraced within neurodivergent communities because it:
                      </p>
                      <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed text-left">
                        <li>Acknowledges the unique overlap.</li>
                        <li>Provides a distinct identity and community.</li>
                        <li>Validates contradictory internal experiences.</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* BOTTOM BACK BUTTON */}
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

            <div className="mb-6">
              <h4 className="text-sm uppercase tracking-wider text-[#10b981] font-bold mb-3 border-b border-[#10b981] border-opacity-20 pb-1">
                Cited Studies &amp; Statistics
              </h4>
              <div
                className="text-xs space-y-3 text-slate-600 leading-relaxed text-left"
                style={{ textIndent: 0 }}
              >
                <p>
                  1. Joshi, G., et al. (2017). Symptom profile of ADHD in youth with high-functioning autism spectrum disorder. <i>Journal of Attention Disorders</i>.
                </p>
              </div>
            </div>

            <div>
              <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
                Background Sources
              </h4>
              <ul
                className="list-none text-xs space-y-3 text-slate-600 leading-relaxed text-left p-0 m-0"
                style={{ textIndent: 0 }}
              >
                <li>
                  American Psychiatric Association. (2022). <i>Diagnostic and Statistical Manual of Mental Disorders</i> (5th ed., text rev.). American Psychiatric Publishing.
                </li>
                <li>
                  Antshel, K. M., et al. (2016). An update on the comorbidity of ADHD and ASD: A focus on clinical management. <i>Expert Review of Neurotherapeutics</i>.
                </li>
                <li>
                  Hollingdale, J., et al. (2023). Understanding comorbid autism and ADHD (AuDHD) in adults. <i>Frontiers in Psychiatry</i>.
                </li>
                <li>
                  Leitner, Y. (2014). The co-occurrence of autism and attention deficit hyperactivity disorder in children — what do we know? <i>Frontiers in Human Neuroscience</i>.
                </li>
                <li>
                  Rommelse, N. N. J., et al. (2010). Shared heritability of attention-deficit/hyperactivity disorder and autism spectrum disorder. <i>European Child &amp; Adolescent Psychiatry</i>.
                </li>
              </ul>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </article>
  );
}