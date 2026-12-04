import {
  Baby,
  GraduationCap,
  Briefcase,
  Users,
  TrendingDown,
  Info,
  Stethoscope,
} from 'lucide-react';
import { ImageWithFallback } from '../../../components/figma/ImageWithFallback';

interface ADHDSymptomsTabInattentionProps {
  setCurrentArticle?: (article: string) => void;
}

export function ADHDSymptomsTabInattention({
  setCurrentArticle,
}: ADHDSymptomsTabInattentionProps) {
  return (
    <article className="space-y-8 text-[#0c264d] font-spartan max-w-full w-full min-w-0 animate-fadeIn">
      {/* ==========================================
          SECTION 1: INATTENTION SYMPTOMS & LIFESPAN TIMELINE (Dark Cyan #0A9DC4 + Gold #ffd166)
      ========================================== */}
      <section className="bg-[#0A9DC4]/15 border-2 border-[#0A9DC4] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Inattention Symptoms
        </h2>

        <ImageWithFallback
          src="/images/adhd/adhd-inattention-across-ages.webp"
          alt="ADHD Inattention Across Different Life Stages"
          className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#0A9DC4]"
        />

        <p className="text-sm text-slate-700 leading-relaxed text-center max-w-3xl mx-auto mb-8">
          The inattentive presentation is characterized by difficulty sustaining attention and organizational challenges. This is sometimes referred to as "ADD" though that term is no longer used diagnostically. People with this presentation may seem forgetful, disorganized, or "spacey."
        </p>

        {/* Preserved 3-Stage Lifespan Timeline — Alternating Standard & Inverted Twin Double-Ring Circle Badges */}
        <div className="relative max-w-5xl mx-auto mb-6">
          {/* Horizontal connecting line — hidden on mobile */}
          <div className="hidden md:block absolute top-7 left-12 right-12 h-1 bg-[#0A9DC4]/50 z-0"></div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-4 relative z-10 items-stretch">
            {/* Stage 1: Childhood — Standard Circle Badge (Dark Cyan + Gold) */}
            <div className="flex flex-col items-center">
              <div className="w-14 h-14 rounded-full bg-[#0A9DC4] text-[#ffd166] flex items-center justify-center shrink-0 mb-4 shadow-md ring-2 ring-offset-2 ring-[#ffd166]">
                <Baby className="w-7 h-7" />
              </div>
              <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm w-full flex-1 relative overflow-hidden">
                <div className="absolute top-0 left-0 right-0 h-1.5 bg-[#0A9DC4]"></div>
                <h3 className="text-[#0c264d] font-bold text-sm text-center mb-2 pb-2 border-b border-gray-100">
                  Childhood
                </h3>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Trouble completing homework, difficulty following multi-step directions, losing school supplies, appearing to daydream during lessons, making careless errors on schoolwork.
                </p>
              </div>
            </div>

            {/* Stage 2: Adolescence — Inverted Twin Circle Badge (Gold + Dark Cyan) */}
            <div className="flex flex-col items-center">
              <div className="w-14 h-14 rounded-full bg-[#ffd166] text-[#0A9DC4] flex items-center justify-center shrink-0 mb-4 shadow-md ring-2 ring-offset-2 ring-[#0A9DC4]">
                <GraduationCap className="w-7 h-7" />
              </div>
              <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm w-full flex-1 relative overflow-hidden">
                <div className="absolute top-0 left-0 right-0 h-1.5 bg-[#ffd166]"></div>
                <h3 className="text-[#0c264d] font-bold text-sm text-center mb-2 pb-2 border-b border-gray-100">
                  Adolescence
                </h3>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Struggling with long-term projects, difficulty keeping track of assignments across multiple classes, poor time management, bedroom and backpack disorganization.
                </p>
              </div>
            </div>

            {/* Stage 3: Adulthood — Standard Circle Badge (Dark Cyan + Gold) */}
            <div className="flex flex-col items-center">
              <div className="w-14 h-14 rounded-full bg-[#0A9DC4] text-[#ffd166] flex items-center justify-center shrink-0 mb-4 shadow-md ring-2 ring-offset-2 ring-[#ffd166]">
                <Briefcase className="w-7 h-7" />
              </div>
              <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm w-full flex-1 relative overflow-hidden">
                <div className="absolute top-0 left-0 right-0 h-1.5 bg-[#0A9DC4]"></div>
                <h3 className="text-[#0c264d] font-bold text-sm text-center mb-2 pb-2 border-b border-gray-100">
                  Adulthood
                </h3>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Missing deadlines at work, difficulty managing household tasks and finances, chronic lateness, trouble listening in conversations or meetings, frequently misplacing important items like wallet or keys.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Underdiagnosis Note — Inverted Twin Rounded Square Badge (Gold + Dark Cyan) */}
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
          <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
          <div className="w-12 h-12 rounded-lg bg-[#ffd166] text-[#0A9DC4] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0A9DC4]">
            <Info className="w-6 h-6" />
          </div>
          <div className="pr-2">
            <h3 className="text-[#0c264d] font-bold text-sm mb-1">Note</h3>
            <p className="text-xs text-slate-700 leading-relaxed">
              Inattentive symptoms can be less obvious than hyperactive symptoms, particularly in individuals assigned female at birth, leading to underdiagnosis. These individuals may be labeled as "lazy," "unmotivated," or "not living up to potential" when in fact they're struggling with executive function deficits.
            </p>
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION 2: INATTENTION AND LONG-TERM FUNCTIONAL OUTCOMES (Gold #ffd166 + Dark Cyan #0A9DC4)
      ========================================== */}
      <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Inattention and Long-Term Functional Outcomes
        </h2>

        <ImageWithFallback
          src="/images/adhd/adhd-inattention-boy-looks-out-window.webp"
          alt="ADHD Inattention"
          className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#ffd166]"
        />

        <p className="mb-8 text-sm text-slate-700 leading-relaxed text-center max-w-3xl mx-auto">
          Several studies indicate that inattention is a stronger or more consistent predictor of negative, long-term functional outcomes in adults with ADHD—specifically regarding career, education, and financial stability—compared to hyperactivity/impulsivity, which tends to wane with age.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1, 2, 3, 4</sup>
        </p>

        {/* Three Pillar Cards — Compact w-10 h-10 Rounded Square Double-Ring Badges */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-5xl mx-auto">
          {/* Employment Card — Standard Small Square Badge (Dark Cyan + Gold) */}
          <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm relative overflow-hidden flex flex-col">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
            <div className="flex items-center gap-3 mb-3 pb-2 border-b border-gray-100 pr-2">
              <div className="w-10 h-10 rounded-lg bg-[#0A9DC4] text-[#ffd166] flex items-center justify-center shrink-0 shadow-sm ring-2 ring-offset-2 ring-[#ffd166]">
                <Briefcase className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-[#0c264d] text-sm leading-tight">
                Employment & Occupation
              </h3>
            </div>
            <p className="text-xs text-slate-700 leading-relaxed flex-grow pr-2">
              In a study of adults with ADHD (N=149), inattentiveness was a significant predictor of employment status, while hyperactivity/impulsivity was not.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup> A later analysis confirmed a stronger-than-anticipated role for inattention in predicting negative occupational outcomes, with these outcomes often mediated by functional impairments.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup>
            </p>
          </div>

          {/* Relationships Card — Inverted Twin Small Square Badge (Gold + Dark Cyan) */}
          <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm relative overflow-hidden flex flex-col">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
            <div className="flex items-center gap-3 mb-3 pb-2 border-b border-gray-100 pr-2">
              <div className="w-10 h-10 rounded-lg bg-[#ffd166] text-[#0A9DC4] flex items-center justify-center shrink-0 shadow-sm ring-2 ring-offset-2 ring-[#0A9DC4]">
                <Users className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-[#0c264d] text-sm leading-tight">
                Life Success & Relationships
              </h3>
            </div>
            <p className="text-xs text-slate-700 leading-relaxed flex-grow pr-2">
              Following participants over a 15-year period, research found that inattention symptoms in early/middle adulthood were consistently associated with poorer life success, including lower career and relationship satisfaction.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup> Inattention emerged as a more consistent predictor of negative life outcomes in middle adulthood.
            </p>
          </div>

          {/* Financial Card — Standard Small Square Badge (Dark Cyan + Gold) */}
          <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm relative overflow-hidden flex flex-col">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
            <div className="flex items-center gap-3 mb-3 pb-2 border-b border-gray-100 pr-2">
              <div className="w-10 h-10 rounded-lg bg-[#0A9DC4] text-[#ffd166] flex items-center justify-center shrink-0 shadow-sm ring-2 ring-offset-2 ring-[#ffd166]">
                <TrendingDown className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-[#0c264d] text-sm leading-tight">
                Financial Distress & Welfare
              </h3>
            </div>
            <p className="text-xs text-slate-700 leading-relaxed flex-grow pr-2">
              Research highlights that ADHD, particularly with inattention and executive dysfunction, leads to higher financial distress, including increased debt and default rates.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">4</sup> Additionally, inattention and aggressive behaviors in childhood predicted adult welfare receipt, whereas hyperactivity did not.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">5</sup>
            </p>
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION 3: WHY INATTENTION HAS GREATER LONG-TERM IMPACT (Dark Cyan #0A9DC4 + Gold #ffd166)
      ========================================== */}
      <section className="bg-[#0A9DC4]/15 border-2 border-[#0A9DC4] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Why Inattention Has Greater Long-Term Impact
        </h2>

        {/* 3 Explanation Cards — Alternating 2-Color CSS Diamonds */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-5xl mx-auto mb-6">
          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200">
            <div className="flex items-start gap-2.5 mb-1.5">
              <div className="w-2.5 h-2.5 rotate-45 bg-[#0A9DC4] mt-1 shrink-0"></div>
              <h3 className="text-[#0c264d] font-bold text-sm">
                Stability of Symptoms
              </h3>
            </div>
            <p className="text-xs text-slate-700 leading-relaxed">
              While hyperactivity/impulsivity often declines with age, inattention symptoms often remain stable or become more impairing in adulthood.
            </p>
          </div>

          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200">
            <div className="flex items-start gap-2.5 mb-1.5">
              <div className="w-2.5 h-2.5 rotate-45 bg-[#ffd166] mt-1 shrink-0"></div>
              <h3 className="text-[#0c264d] font-bold text-sm">
                Nature of Impairment
              </h3>
            </div>
            <p className="text-xs text-slate-700 leading-relaxed">
              Inattention typically leads to chronic underachievement, such as missed deadlines, poor job performance, and lower socioeconomic status.
            </p>
          </div>

          <div className="bg-white p-5 rounded-xl shadow-sm border-2 border-[#ffd166]">
            <div className="flex items-start gap-2.5 mb-1.5">
              <div className="w-2.5 h-2.5 rotate-45 bg-[#0A9DC4] mt-1 shrink-0"></div>
              <h3 className="text-[#0c264d] font-bold text-sm">
                Important Exception
              </h3>
            </div>
            <p className="text-xs text-slate-700 leading-relaxed">
              Hyperactivity/impulsivity can still be a significant predictor for specific, immediate work-related issues like receiving disciplinary action.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup>
            </p>
          </div>
        </div>

        {/* Clinical Implications Callout — Wide White Card with Bare High-Contrast Icon */}
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border-2 border-[#0A9DC4] shadow-sm relative overflow-hidden">
          <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
          <Stethoscope className="w-7 h-7 text-[#0A9DC4] shrink-0 mt-0.5 ml-2" />
          <div className="pr-2">
            <h3 className="text-[#0c264d] font-bold text-sm mb-1">
              Clinical Implications
            </h3>
            <p className="text-xs text-slate-700 leading-relaxed">
              These findings underscore the critical importance of identifying and treating inattention symptoms in adults with ADHD. Even as hyperactive symptoms diminish with age, ongoing support for inattentive symptoms is essential for improving long-term career, financial, and relationship outcomes.
            </p>
          </div>
        </div>
      </section>

      {/* BOTTOM BACK BUTTON */}
      <div className="mt-8 mb-12 flex justify-end w-full clear-both">
        <button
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
              1. Gjervan, B., et al. (2012). Functional impairment and occupational outcome in adults with ADHD. <i>Journal of Attention Disorders</i>.
            </p>
            <p>
              2. Gjervan, B., et al. (2016). Functional impairments associated with ADHD in adulthood: The mediating role of emotional dysregulation. <i>Nordic Psychology</i>.
            </p>
            <p>
              3. Henning, A., Summerfeldt, L. J., & Parker, J. D. A. (2024). Longitudinal associations between symptoms of ADHD and life success in middle adulthood. <i>Journal of Attention Disorders</i>.
            </p>
            <p>
              4. Beauchaine, T. P., Zisner, A. R., & Sauder, C. L. (2020). ADHD, financial distress, and suicide in adulthood. <i>Science Advances</i>.
            </p>
            <p>
              5. Vergunst, F., et al. (2021). Association of behavior in boys from low socioeconomic neighborhoods with employment earnings in adulthood. <i>JAMA Pediatrics</i>.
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
              American Psychiatric Association. (2022). <i>Diagnostic and Statistical Manual of Mental Disorders</i> (5th ed., text rev.).
            </li>
            <li>
              Barkley, R. A. (2015). <i>Attention-Deficit Hyperactivity Disorder: A Handbook for Diagnosis and Treatment</i> (4th ed.). Guilford Press.
            </li>
            <li>
              Willcutt, E. G. (2012). The prevalence of DSM-IV attention-deficit/hyperactivity disorder: A meta-analytic review. <i>Neurotherapeutics</i>.
            </li>
            <li>
              Quinn, P. O., & Madhoo, M. (2014). A review of attention-deficit/hyperactivity disorder in women and girls: Uncovering this hidden diagnosis. <i>The Primary Care Companion for CNS Disorders</i>.
            </li>
            <li>
              Hinshaw, S. P., et al. (2022). Annual Research Review: Attention-deficit/hyperactivity disorder in girls and women: underrepresentation, longitudinal processes, and key directions. <i>Journal of Child Psychology and Psychiatry</i>.
            </li>
          </ul>
        </div>
      </div>
    </article>
  );
}