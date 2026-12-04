import {
  GraduationCap,
  School,
  HeartHandshake,
  Brain,
  BookOpen,
  Scale,
  AlertTriangle,
  CheckCircle2,
} from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../../ui/tabs';
import { ImageWithFallback } from '../../../figma/ImageWithFallback';

interface DiagnosisOverviewProps {
  setCurrentArticle?: (article: string) => void;
}

export function DiagnosisOverview({ setCurrentArticle }: DiagnosisOverviewProps) {
  return (
    <article className="max-w-full w-full min-w-0 font-spartan text-[#0c264d]">
      {/* HEADER */}
      <div className="pb-6 border-b-4 border-[#0c264d] mb-10 mt-6 flex flex-col md:flex-row md:items-start justify-between gap-6">
        <h1 className="text-3xl font-normal text-[#0c264d]">
          Dyslexia: Testing & Diagnosing
        </h1>

        <button
          type="button"
          onClick={() => setCurrentArticle?.('dyslexia')}
          className="bg-[#ffd166] hover:bg-[#0c264d] text-[#0c264d] hover:text-white font-normal py-3 px-6 rounded-lg transition-colors duration-200 flex items-center gap-2 whitespace-nowrap shrink-0 shadow-sm self-start"
        >
          <span className="text-xl">←</span>
          All About Dyslexia
        </button>
      </div>

      {/* TAB NAVIGATION */}
      <Tabs defaultValue="overview" className="w-full">
        <TabsList className="grid w-full grid-cols-1 sm:grid-cols-3 gap-3 mb-10 bg-transparent h-auto p-0">
          <TabsTrigger
            value="overview"
            className="bg-[#ffd166] text-[#0c264d] hover:bg-[#0c264d] hover:text-white data-[state=active]:bg-[#0A9DC4] data-[state=active]:text-white data-[state=active]:shadow-md font-normal text-sm transition-all duration-200 shadow-sm rounded-lg !px-6 !py-3 !h-auto"
          >
            Process & Criteria
          </TabsTrigger>
          <TabsTrigger
            value="evaluation"
            onClick={() => setCurrentArticle?.('dyslexia-diagnosis-evaluation')}
            className="bg-[#ffd166] text-[#0c264d] hover:bg-[#0c264d] hover:text-white data-[state=active]:bg-[#0A9DC4] data-[state=active]:text-white data-[state=active]:shadow-md font-normal text-sm transition-all duration-200 shadow-sm rounded-lg !px-6 !py-3 !h-auto"
          >
            Comprehensive Evaluation
          </TabsTrigger>
          <TabsTrigger
            value="ages"
            onClick={() => setCurrentArticle?.('dyslexia-diagnosis-ages')}
            className="bg-[#ffd166] text-[#0c264d] hover:bg-[#0c264d] hover:text-white data-[state=active]:bg-[#0A9DC4] data-[state=active]:text-white data-[state=active]:shadow-md font-normal text-sm transition-all duration-200 shadow-sm rounded-lg !px-6 !py-3 !h-auto"
          >
            Ages & Next Steps
          </TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-8 animate-fadeIn">
          {/* ==========================================
              SECTION 1: TESTING & DIAGNOSIS OVERVIEW (Navy #0c264d — Icon-Free 3D Accent Card)
          ========================================== */}
          <section className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              Testing & Diagnosis Overview
            </h2>

            <ImageWithFallback
              src="/images/dyslexia/dyslexia-diagnosis-overview-TAB-intro.webp"
              alt="Overview of dyslexia diagnosis process"
              className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#0c264d]"
            />

            <div className="max-w-4xl mx-auto bg-white p-6 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
              <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]"></div>
              <div className="pl-2">
                <p className="text-sm text-slate-700 leading-relaxed">
                  Diagnosing dyslexia requires comprehensive evaluation by qualified professionals using multiple assessment methods. Early identification enables timely intervention, which significantly improves reading outcomes. There is no single test for dyslexia—diagnosis involves gathering information from various sources to understand an individual's reading profile.
                </p>
              </div>
            </div>
          </section>

          {/* ==========================================
              SECTION 2: WHO CAN DIAGNOSE DYSLEXIA? (Cyan #2abcd4 — Role-Based Inverted Icon Directory)
          ========================================== */}
          <section className="bg-[#2abcd4]/20 border-2 border-[#2abcd4] rounded-xl p-6 shadow-sm flow-root">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              Who Can Diagnose Dyslexia?
            </h2>

            <ImageWithFallback
              src="/images/dyslexia/dyslexia-diagnosis-overview-TAB-professionals.webp"
              alt="Diagnostic professionals"
              className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#2abcd4]"
            />

            {/* Unordered Specialist Directory with Alternating Inverted Icon Badges */}
            <div className="max-w-5xl mx-auto bg-white rounded-xl border border-[#0c264d]/20 shadow-sm overflow-hidden">
              <div className="bg-[#0c264d] text-white px-5 py-3 flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs uppercase tracking-wider font-bold">
                  Qualified Diagnostic Professionals
                </span>
                <span className="text-xs text-white/85">
                  Any of these specialists can evaluate reading profiles
                </span>
              </div>

              <div className="divide-y divide-[#0c264d]/15">
                {/* Educational Psychologists — Standard Navy/Cyan Badge */}
                <div className="p-5 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-5 items-center bg-white">
                  <div className="sm:col-span-5 flex items-center gap-4">
                    <div className="w-10 h-10 rounded-lg bg-[#0c264d] text-[#2abcd4] flex items-center justify-center shrink-0 shadow-sm ring-2 ring-offset-2 ring-[#2abcd4]">
                      <GraduationCap className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-bold text-[#0c264d] text-sm">
                        Educational Psychologists
                      </h3>
                      <span className="text-xs text-slate-600">Academic Assessment</span>
                    </div>
                  </div>
                  <p className="sm:col-span-7 text-sm text-slate-700 leading-relaxed sm:border-l sm:border-[#0c264d]/15 sm:pl-5">
                    Specialize in learning and academic assessment.
                  </p>
                </div>

                {/* School Psychologists — Inverted Cyan/Navy Badge */}
                <div className="p-5 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-5 items-center bg-[#f4f4f4]/60">
                  <div className="sm:col-span-5 flex items-center gap-4">
                    <div className="w-10 h-10 rounded-lg bg-[#2abcd4] text-[#0c264d] flex items-center justify-center shrink-0 shadow-sm ring-2 ring-offset-2 ring-[#0c264d]">
                      <School className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-bold text-[#0c264d] text-sm">
                        School Psychologists
                      </h3>
                      <span className="text-xs text-slate-600">School-Based</span>
                    </div>
                  </div>
                  <p className="sm:col-span-7 text-sm text-slate-700 leading-relaxed sm:border-l sm:border-[#0c264d]/15 sm:pl-5">
                    Conduct evaluations within school settings.
                  </p>
                </div>

                {/* Clinical Psychologists — Standard Navy/Cyan Badge */}
                <div className="p-5 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-5 items-center bg-white">
                  <div className="sm:col-span-5 flex items-center gap-4">
                    <div className="w-10 h-10 rounded-lg bg-[#0c264d] text-[#2abcd4] flex items-center justify-center shrink-0 shadow-sm ring-2 ring-offset-2 ring-[#2abcd4]">
                      <HeartHandshake className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-bold text-[#0c264d] text-sm">
                        Clinical Psychologists
                      </h3>
                      <span className="text-xs text-slate-600">Clinical Practice</span>
                    </div>
                  </div>
                  <p className="sm:col-span-7 text-sm text-slate-700 leading-relaxed sm:border-l sm:border-[#0c264d]/15 sm:pl-5">
                    Licensed psychologists with expertise in learning disorders.
                  </p>
                </div>

                {/* Neuropsychologists — Inverted Cyan/Navy Badge */}
                <div className="p-5 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-5 items-center bg-[#f4f4f4]/60">
                  <div className="sm:col-span-5 flex items-center gap-4">
                    <div className="w-10 h-10 rounded-lg bg-[#2abcd4] text-[#0c264d] flex items-center justify-center shrink-0 shadow-sm ring-2 ring-offset-2 ring-[#0c264d]">
                      <Brain className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-bold text-[#0c264d] text-sm">
                        Neuropsychologists
                      </h3>
                      <span className="text-xs text-slate-600">Brain & Behavior</span>
                    </div>
                  </div>
                  <p className="sm:col-span-7 text-sm text-slate-700 leading-relaxed sm:border-l sm:border-[#0c264d]/15 sm:pl-5">
                    Assess brain-behavior relationships.
                  </p>
                </div>

                {/* Learning Specialists — Standard Navy/Cyan Badge */}
                <div className="p-5 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-5 items-center bg-white">
                  <div className="sm:col-span-5 flex items-center gap-4">
                    <div className="w-10 h-10 rounded-lg bg-[#0c264d] text-[#2abcd4] flex items-center justify-center shrink-0 shadow-sm ring-2 ring-offset-2 ring-[#2abcd4]">
                      <BookOpen className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-bold text-[#0c264d] text-sm">
                        Learning Specialists
                      </h3>
                      <span className="text-xs text-slate-600">Dyslexia-Specific</span>
                    </div>
                  </div>
                  <p className="sm:col-span-7 text-sm text-slate-700 leading-relaxed sm:border-l sm:border-[#0c264d]/15 sm:pl-5">
                    Professionals trained specifically in dyslexia assessment.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* ==========================================
              SECTION 3: DIAGNOSTIC CRITERIA & PATTERN RECOGNITION (Navy #0c264d — Icon-Free 3D Accent Columns)
          ========================================== */}
          <section className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              Diagnostic Criteria & Pattern Recognition
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
              {/* Diagnostic Criteria Column */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 relative overflow-hidden flex flex-col">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
                <div className="p-6 pl-7 flex flex-col flex-1">
                  <h3 className="text-[#0c264d] font-bold text-lg mb-4 pb-2 border-b border-gray-100 text-center">
                    Diagnostic Criteria
                  </h3>

                  <ImageWithFallback
                    src="/images/dyslexia/dyslexia-diagnosis-overview-TAB-criteria.webp"
                    alt="DSM-5 Diagnostic Criteria"
                    className="block mx-auto w-full max-w-full h-auto rounded-lg border border-[#0c264d] mb-5 shadow-sm"
                  />

                  <p className="text-sm text-[#0c264d] font-bold mb-4 leading-relaxed">
                    DSM-5 criteria for Specific Learning Disorder with impairment in reading:<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup>
                  </p>

                  <ul className="list-disc ml-5 text-xs text-slate-700 space-y-3 leading-relaxed flex-1">
                    <li>
                      Persistent difficulties learning and using academic skills for at least 6 months despite targeted intervention.
                    </li>
                    <li>
                      Academic skills substantially and measurably below expected for age - though this was later changed.
                    </li>
                    <li>
                      Learning difficulties begin during formal school years.
                    </li>
                    <li>
                      Not better explained by intellectual disability, uncorrected vision/hearing, or lack of instruction.
                    </li>
                  </ul>
                </div>
              </div>

              {/* Pattern Recognition Column */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 relative overflow-hidden flex flex-col">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]"></div>
                <div className="p-6 pl-7 flex flex-col flex-1">
                  <h3 className="text-[#0c264d] font-bold text-lg mb-4 pb-2 border-b border-gray-100 text-center">
                    Pattern Recognition
                  </h3>

                  <ImageWithFallback
                    src="/images/dyslexia/dyslexia-diagnosis-overview-TAB-patterns.webp"
                    alt="Pattern Recognition in Dyslexia"
                    className="block mx-auto w-full max-w-full h-auto rounded-lg border border-[#2abcd4] mb-5 shadow-sm"
                  />

                  <p className="text-sm text-[#0c264d] font-bold mb-4 leading-relaxed">
                    Evaluators look for specific profiles and cognitive patterns:
                  </p>

                  <ul className="list-disc ml-5 text-xs text-slate-700 space-y-3 leading-relaxed flex-1">
                    <li>
                      Discrepancy between listening comprehension and reading comprehension.
                    </li>
                    <li>
                      Evident phonological processing and decoding deficits.
                    </li>
                    <li>
                      Slow, effortful reading despite adequate educational instruction.
                    </li>
                    <li>
                      Unexpected reading difficulty relative to general cognitive abilities.
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* ==========================================
              SECTION 4: DSM-5 & THE SHIFT AWAY FROM THE "IQ GAP" (Cyan #2abcd4 — Then / Why It Changed / Now Evolution Flow)
          ========================================== */}
          <section className="bg-[#2abcd4]/20 border-2 border-[#2abcd4] rounded-xl p-6 shadow-sm flow-root">
            <h2 className="text-[#0c264d] font-bold mb-4 text-2xl text-center">
              DSM-5 & The Shift Away From the "IQ Gap"
            </h2>

            <p className="mb-8 text-sm text-slate-700 leading-relaxed text-center max-w-3xl mx-auto">
              In the DSM-5, dyslexia is formally classified under the overarching category of a <strong>Specific Learning Disorder with impairment in reading</strong> rather than as a standalone diagnosis. However, clinicians can still use "dyslexia" as an alternative descriptive term. One of the most critical changes in the DSM-5 was eliminating the requirement for an "IQ gap."<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1, 2</sup>
            </p>

            {/* Connected Clinical Evolution Flow: Then → Why It Changed → Now */}
            <div className="max-w-5xl mx-auto relative">
              {/* Vertical Connecting Rail (Desktop/Tablet) */}
              <div
                aria-hidden="true"
                className="hidden md:block absolute left-6 top-10 bottom-10 w-0.5 bg-[#0c264d]/25"
              ></div>

              <div className="space-y-6">
                {/* THEN: THE HISTORICAL "IQ GAP" MODEL */}
                <div className="relative md:pl-20">
                  <div className="hidden md:flex items-center justify-center w-12 h-12 rounded-full bg-[#0c264d] text-[#2abcd4] shadow-md ring-2 ring-offset-2 ring-[#2abcd4] absolute left-0 top-4">
                    <Scale className="w-6 h-6" />
                  </div>

                  <div className="bg-white rounded-xl border border-[#0c264d]/20 shadow-sm overflow-hidden">
                    <div className="bg-[#0c264d] text-white px-5 py-3 flex flex-wrap items-center justify-between gap-2">
                      <h3 className="font-bold text-base text-white">
                        The Historical "IQ Gap" Model
                      </h3>
                      <span className="text-xs uppercase tracking-wider font-bold text-[#2abcd4]">
                        Then · Past Practice
                      </span>
                    </div>

                    <div className="p-6 space-y-5">
                      <p className="text-sm text-slate-700 leading-relaxed">
                        Historically known as the <em>cognitive discrepancy model</em>, this traditional formula required a severe statistical gap (typically 1.5 to 2 standard deviations, or 15–22 points) between an individual's overall intelligence (IQ score) and their academic achievement scores.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup>
                      </p>

                      {/* Formula Plate */}
                      <div className="bg-[#f4f4f4] border border-[#0c264d]/20 rounded-lg p-4 text-center space-y-1">
                        <span className="text-xs uppercase tracking-wider text-[#0c264d] font-bold block">
                          Discrepancy Formula
                        </span>
                        <div className="text-sm font-bold text-[#0c264d]">
                          Discrepancy = Full Scale IQ Score - Standardized Achievement Score
                        </div>
                      </div>

                      {/* 2-Column Assessment Inputs */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="bg-[#2abcd4]/15 border border-[#2abcd4]/40 rounded-lg p-4">
                          <div className="text-xs uppercase tracking-wider font-bold text-[#0c264d] mb-1">
                            Expected Reading Ability
                          </div>
                          <p className="text-xs text-slate-700 leading-relaxed">
                            Predicted directly by standardized intelligence tests like the WISC.
                          </p>
                        </div>
                        <div className="bg-[#2abcd4]/15 border border-[#2abcd4]/40 rounded-lg p-4">
                          <div className="text-xs uppercase tracking-wider font-bold text-[#0c264d] mb-1">
                            Actual Reading Performance
                          </div>
                          <p className="text-xs text-slate-700 leading-relaxed">
                            Measured using academic achievement tests like the Woodcock-Johnson.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* WHY IT CHANGED: WHY THE DISCREPANCY MODEL WAS REMOVED */}
                <div className="relative md:pl-20">
                  <div className="hidden md:flex items-center justify-center w-12 h-12 rounded-full bg-[#2abcd4] text-[#0c264d] shadow-md ring-2 ring-offset-2 ring-[#0c264d] absolute left-0 top-4">
                    <AlertTriangle className="w-6 h-6" />
                  </div>

                  <div className="bg-white rounded-xl border border-[#0c264d]/20 shadow-sm overflow-hidden">
                    <div className="bg-[#2abcd4] text-[#0c264d] px-5 py-3 flex flex-wrap items-center justify-between gap-2">
                      <h3 className="font-bold text-base text-[#0c264d]">
                        Why the Discrepancy Model Was Removed
                      </h3>
                      <span className="text-xs uppercase tracking-wider font-bold text-[#0c264d]">
                        Why It Changed · The Evidence
                      </span>
                    </div>

                    <div className="p-6 space-y-4">
                      <p className="text-sm text-slate-700 leading-relaxed">
                        Decades of educational research revealed fundamental flaws in requiring an IQ-achievement gap:
                      </p>

                      {/* Structured 2-Column Split Ledger (Flaw vs. Evidence) */}
                      <div className="border border-[#0c264d]/15 rounded-lg overflow-hidden divide-y divide-[#0c264d]/15">
                        <div className="p-4 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-5 items-baseline bg-[#f4f4f4]/60">
                          <div className="md:col-span-4 font-bold text-xs uppercase tracking-wider text-[#0c264d]">
                            The "Wait to Fail" Trap
                          </div>
                          <p className="md:col-span-8 text-xs text-slate-700 leading-relaxed">
                            Children with dyslexia rarely show a massive gap in early childhood. Clinicians had to wait until 3rd or 4th grade for academic deficits to widen, missing critical early intervention windows.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup>
                          </p>
                        </div>

                        <div className="p-4 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-5 items-baseline bg-white">
                          <div className="md:col-span-4 font-bold text-xs uppercase tracking-wider text-[#0c264d]">
                            Flawed Neurological Logic
                          </div>
                          <p className="md:col-span-8 text-xs text-slate-700 leading-relaxed">
                            Research proved the brain mechanisms causing reading difficulties are identical regardless of whether a person has a high, average, or below-average IQ score.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">4</sup>
                          </p>
                        </div>

                        <div className="p-4 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-5 items-baseline bg-[#f4f4f4]/60">
                          <div className="md:col-span-4 font-bold text-xs uppercase tracking-wider text-[#0c264d]">
                            Socioeconomic & Cultural Inequity
                          </div>
                          <p className="md:col-span-8 text-xs text-slate-700 leading-relaxed">
                            IQ tests can carry cultural, linguistic, and economic biases, leading to inaccurate predictions of true reading potential.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup>
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* NOW: MODERN DIAGNOSTIC ALTERNATIVE: RESPONSE TO INTERVENTION (RTI) */}
                <div className="relative md:pl-20">
                  <div className="hidden md:flex items-center justify-center w-12 h-12 rounded-full bg-[#0c264d] text-[#2abcd4] shadow-md ring-2 ring-offset-2 ring-[#2abcd4] absolute left-0 top-4">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>

                  <div className="bg-white rounded-xl border-2 border-[#0c264d] shadow-sm overflow-hidden">
                    <div className="bg-[#0c264d] text-white px-5 py-3 flex flex-wrap items-center justify-between gap-2">
                      <h3 className="font-bold text-base text-white">
                        Modern Diagnostic Alternative: Response to Intervention (RTI)
                      </h3>
                      <span className="text-xs uppercase tracking-wider font-bold text-[#2abcd4]">
                        Now · Current Standard
                      </span>
                    </div>

                    <div className="p-6 space-y-5">
                      <p className="text-sm text-slate-700 leading-relaxed">
                        Instead of searching for a statistical gap, DSM-5 and modern educational systems evaluate reading difficulties based on <strong>low absolute performance</strong> relative to age peers and <strong>lack of progress</strong> following targeted help:<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1, 3, 5</sup>
                      </p>

                      {/* 2 Side-by-Side Core Criteria using V4 2-Color CSS Diamonds */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="bg-[#2abcd4]/15 border border-[#2abcd4] rounded-lg p-5 flex items-start gap-3">
                          <div className="w-2.5 h-2.5 rotate-45 bg-[#0c264d] mt-1.5 shrink-0"></div>
                          <div>
                            <h4 className="text-[#0c264d] font-bold text-sm mb-1">
                              Inadequate Response to Intervention
                            </h4>
                            <p className="text-xs text-slate-700 leading-relaxed">
                              The individual fails to make expected progress despite receiving targeted, evidence-based reading instruction for at least 6 months.
                            </p>
                          </div>
                        </div>

                        <div className="bg-[#f4f4f4] border border-[#0c264d]/25 rounded-lg p-5 flex items-start gap-3">
                          <div className="w-2.5 h-2.5 rotate-45 bg-[#2abcd4] mt-1.5 shrink-0"></div>
                          <div>
                            <h4 className="text-[#0c264d] font-bold text-sm mb-1">
                              Low Absolute Performance
                            </h4>
                            <p className="text-xs text-slate-700 leading-relaxed">
                              Academic skills are simply low relative to age-matched peers, regardless of how high or average the individual's IQ score is.
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* ==========================================
              SECTION 5: FREQUENTLY ASKED QUESTIONS (Navy #0c264d — Icon-Free 3D Accent Cards)
          ========================================== */}
          <section className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              Frequently Asked Questions
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-5xl mx-auto">
              <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
                <div className="pl-2">
                  <h3 className="text-[#0c264d] font-bold text-sm mb-1.5 border-b border-gray-100 pb-1">
                    How long does an evaluation take?
                  </h3>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    Typically 4-6 hours of testing plus report writing; may be spread across multiple sessions.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">6</sup>
                  </p>
                </div>
              </div>

              <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]"></div>
                <div className="pl-2">
                  <h3 className="text-[#0c264d] font-bold text-sm mb-1.5 border-b border-gray-100 pb-1">
                    Can dyslexia be diagnosed in kindergarten?
                  </h3>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    Risk factors can be identified early, but formal diagnosis usually occurs after reading instruction begins.
                  </p>
                </div>
              </div>

              <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]"></div>
                <div className="pl-2">
                  <h3 className="text-[#0c264d] font-bold text-sm mb-1.5 border-b border-gray-100 pb-1">
                    Do adults need a formal diagnosis?
                  </h3>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    It is highly helpful for understanding oneself, accessing accommodations at work or school, and receiving appropriate support.
                  </p>
                </div>
              </div>

              <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
                <div className="pl-2">
                  <h3 className="text-[#0c264d] font-bold text-sm mb-1.5 border-b border-gray-100 pb-1">
                    What if my child doesn't qualify for school services?
                  </h3>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    Options include private tutoring, advocating for a 504 Plan (which is less intensive than an IEP), or pursuing a private evaluation.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">7</sup>
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* BOTTOM BACK BUTTON (Immediately Before References) */}
          <div className="mt-8 mb-12 flex justify-end w-full clear-both">
            <button
              type="button"
              onClick={() => setCurrentArticle?.('dyslexia')}
              className="bg-[#ffd166] hover:bg-[#0c264d] text-[#0c264d] hover:text-white font-normal py-3 px-6 rounded-lg transition-colors duration-200 flex items-center gap-2 whitespace-nowrap shrink-0 shadow-sm"
            >
              <span className="text-xl">←</span>
              All About Dyslexia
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
                  1. American Psychiatric Association. (2022). <i>Diagnostic and Statistical Manual of Mental Disorders</i> (5th ed., text rev.). American Psychiatric Publishing.
                </p>
                <p>
                  2. Snowling, M. J., & Hulme, C. (2012). Annual research review: The nature and classification of reading disorders–a commentary on proposals for DSM-5. <i>Journal of Child Psychology and Psychiatry</i>.
                </p>
                <p>
                  3. Fletcher, J. M., et al. (2018). <i>Learning disabilities: From identification to intervention</i> (2nd ed.). Guilford Publications.
                </p>
                <p>
                  4. Shaywitz, S. E., & Shaywitz, B. A. (2005). Dyslexia (specific reading disability). <i>Biological Psychiatry</i>.
                </p>
                <p>
                  5. National Association of School Psychologists. (2015). <i>Identification of students with specific learning disabilities</i>.
                </p>
                <p>
                  6. Mather, N., & Wendling, B. J. (2011). <i>Essentials of dyslexia assessment and intervention</i>. John Wiley & Sons.
                </p>
                <p>
                  7. Zirkel, P. A. (2013). Is it time for elevating the standard for FAPE under IDEA? <i>Exceptional Children</i>.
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
                  Catts, H. W., et al. (2006). Language deficits in poor comprehenders: A case for the simple view of reading. <i>Journal of Speech, Language, and Hearing Research</i>.
                </li>
                <li>
                  Gerber, P. J. (2012). The impact of learning disabilities on adulthood: A review of the evidenced-based literature for research and practice in adult education. <i>Journal of Learning Disabilities</i>.
                </li>
                <li>
                  Hale, J. B., & Fiorello, C. A. (2004). <i>School neuropsychology: A practitioner's handbook</i>. Guilford Press.
                </li>
                <li>
                  International Dyslexia Association. (2017). <i>Dyslexia in the Classroom: What Every Teacher Needs to Know</i>.
                </li>
                <li>
                  Odegard, T. N., et al. (2020). Characteristics of students identified with dyslexia within the context of state legislation. <i>Journal of Learning Disabilities</i>.
                </li>
                <li>
                  Snowling, M. J. (2013). Early identification and interventions for dyslexia: A contemporary view. <i>Journal of Research in Special Educational Needs</i>.
                </li>
                <li>
                  Torgesen, J. K. (2004). Lessons learned from research on interventions for students who have difficulty learning to read. In P. McCardle & V. Chhabra (Eds.), <i>The voice of evidence in reading research</i>. Paul H. Brookes.
                </li>
                <li>
                  Wagner, R. K., et al. (2020). The prevalence of dyslexia: A new approach to its estimation. <i>Journal of Learning Disabilities</i>.
                </li>
              </ul>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </article>
  );
}