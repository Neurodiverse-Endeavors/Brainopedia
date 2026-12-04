import {
  Baby,
  GraduationCap,
  Briefcase,
  TrendingDown,
  Activity,
  Clock,
  Brain,
  Users,
  Zap,
  Pill,
  Stethoscope,
} from 'lucide-react';
import { ImageWithFallback } from '../../../components/figma/ImageWithFallback';

interface ADHDSymptomsTabHyperactivityProps {
  setCurrentArticle?: (article: string) => void;
}

export function ADHDSymptomsTabHyperactivity({
  setCurrentArticle,
}: ADHDSymptomsTabHyperactivityProps = {}) {
  return (
    <article className="space-y-8 text-[#0c264d] font-spartan max-w-full w-full min-w-0 animate-fadeIn">
      {/* ==========================================
          SECTION 1: HYPERACTIVITY SYMPTOMS & LIFESPAN TIMELINE (Cyan #2abcd4 + Gold #ffd166)
      ========================================== */}
      <section className="bg-[#2abcd4]/20 border-2 border-[#2abcd4] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Hyperactivity Symptoms
        </h2>

        <ImageWithFallback
          src="/images/adhd/adhd-hyperactivity-lifespan.webp"
          alt="Hyperactivity changes across the lifespan"
          className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#2abcd4]"
        />

        <p className="text-sm text-slate-700 leading-relaxed text-center max-w-3xl mx-auto mb-8">
          Hyperactivity involves excessive motor activity and restlessness. While often associated with children, hyperactivity persists into adulthood, though it typically manifests differently.
        </p>

        <h3 className="text-[#0c264d] font-bold mb-6 text-xl text-center">
          Hyperactivity Across the Lifespan
        </h3>

        {/* Preserved 3-Stage Lifespan Timeline — Alternating Standard & Inverted Twin Double-Ring Circle Badges */}
        <div className="relative max-w-5xl mx-auto mb-6">
          {/* Horizontal connecting line — hidden on mobile */}
          <div className="hidden md:block absolute top-7 left-12 right-12 h-1 bg-[#2abcd4]/50 z-0"></div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-4 relative z-10 items-stretch">
            {/* Stage 1: Childhood — Standard Circle Badge (Cyan + Gold) */}
            <div className="flex flex-col items-center">
              <div className="w-14 h-14 rounded-full bg-[#2abcd4] text-[#ffd166] flex items-center justify-center shrink-0 mb-4 shadow-md ring-2 ring-offset-2 ring-[#ffd166]">
                <Baby className="w-7 h-7" />
              </div>
              <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm w-full flex-1 relative overflow-hidden">
                <div className="absolute top-0 left-0 right-0 h-1.5 bg-[#2abcd4]"></div>
                <h4 className="text-[#0c264d] font-bold text-sm text-center mb-2 pb-2 border-b border-gray-100">
                  Childhood
                </h4>
                <p className="text-xs text-slate-700 leading-relaxed text-center">
                  Running around excessively, difficulty playing quietly, constantly climbing on furniture, inability to sit still during meals or class time.
                </p>
              </div>
            </div>

            {/* Stage 2: Adolescence — Inverted Twin Circle Badge (Gold + Cyan) */}
            <div className="flex flex-col items-center">
              <div className="w-14 h-14 rounded-full bg-[#ffd166] text-[#2abcd4] flex items-center justify-center shrink-0 mb-4 shadow-md ring-2 ring-offset-2 ring-[#2abcd4]">
                <GraduationCap className="w-7 h-7" />
              </div>
              <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm w-full flex-1 relative overflow-hidden">
                <div className="absolute top-0 left-0 right-0 h-1.5 bg-[#ffd166]"></div>
                <h4 className="text-[#0c264d] font-bold text-sm text-center mb-2 pb-2 border-b border-gray-100">
                  Adolescence
                </h4>
                <p className="text-xs text-slate-700 leading-relaxed text-center">
                  Feeling restless during classes, tapping feet or clicking pens, needing to move around frequently, difficulty sitting through movies or long activities.
                </p>
              </div>
            </div>

            {/* Stage 3: Adulthood — Standard Circle Badge (Cyan + Gold) */}
            <div className="flex flex-col items-center">
              <div className="w-14 h-14 rounded-full bg-[#2abcd4] text-[#ffd166] flex items-center justify-center shrink-0 mb-4 shadow-md ring-2 ring-offset-2 ring-[#ffd166]">
                <Briefcase className="w-7 h-7" />
              </div>
              <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm w-full flex-1 relative overflow-hidden">
                <div className="absolute top-0 left-0 right-0 h-1.5 bg-[#2abcd4]"></div>
                <h4 className="text-[#0c264d] font-bold text-sm text-center mb-2 pb-2 border-b border-gray-100">
                  Adulthood
                </h4>
                <p className="text-xs text-slate-700 leading-relaxed text-center">
                  Internal sense of restlessness, choosing active jobs over sedentary ones, fidgeting during meetings, feeling uncomfortable in situations requiring stillness, constantly keeping busy.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Age Trend Callout — Inverted Twin Rounded Square Badge (Gold + Cyan) */}
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
          <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
          <div className="w-12 h-12 rounded-lg bg-[#ffd166] text-[#2abcd4] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#2abcd4]">
            <TrendingDown className="w-6 h-6" />
          </div>
          <div className="pr-2">
            <h4 className="text-[#0c264d] font-bold text-sm mb-1">Age Trend</h4>
            <p className="text-xs text-slate-700 leading-relaxed">
              Hyperactivity symptoms tend to decrease with age, which is why many adults report that as children they "couldn't sit still" but now feel more internally restless rather than physically hyperactive.
            </p>
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION 2: RESEARCH ON HYPERACTIVITY AS A CORE ADHD SYMPTOM (Gold #ffd166 + Cyan #2abcd4)
      ========================================== */}
      <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Research on Hyperactivity as a Core ADHD Symptom
        </h2>

        <ImageWithFallback
          src="/images/adhd/adhd-hyperactivity-street-view.webp"
          alt="People running on a street - watercolor painting style"
          className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#ffd166]"
        />

        <p className="mb-8 text-sm text-slate-700 leading-relaxed text-center max-w-3xl mx-auto">
          Studies on ADHD hyperactivity show it is a persistent, quantifiable, and core symptom often characterized by excessive, non-goal-directed movement and high levels of behavioral impulsivity. Research utilizes infrared motion analysis, behavioral observation, and self-report surveys to track these behaviors across the lifespan, noting that they often manifest as high thought variability and social challenges.
        </p>

        {/* 6 Research Cards — 3x2 Checkerboard of Compact w-10 h-10 Rounded Square Double-Ring Badges */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 max-w-5xl mx-auto mb-6">
          {/* Card 1: Objective Measurement — Standard Small Square Badge (Cyan + Gold) */}
          <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm relative overflow-hidden flex flex-col">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]"></div>
            <div className="flex items-center gap-3 mb-3 pb-2 border-b border-gray-100 pr-2">
              <div className="w-10 h-10 rounded-lg bg-[#2abcd4] text-[#ffd166] flex items-center justify-center shrink-0 shadow-sm ring-2 ring-offset-2 ring-[#ffd166]">
                <Activity className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-[#0c264d] text-sm leading-tight">
                Objective Measurement
              </h3>
            </div>
            <p className="text-xs text-slate-700 flex-grow leading-relaxed pr-2">
              A National Institutes of Health (NIH) study used infrared motion analysis to objectively quantify hyperactive behavior in children with ADHD.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup> Boys with ADHD moved their heads 2.3 times more often and 3.4 times as far as typical children,<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup> demonstrating that hyperactivity is a measurable neurobiological phenomenon.
            </p>
          </div>

          {/* Card 2: Persistence in Adults — Inverted Twin Small Square Badge (Gold + Cyan) */}
          <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm relative overflow-hidden flex flex-col">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
            <div className="flex items-center gap-3 mb-3 pb-2 border-b border-gray-100 pr-2">
              <div className="w-10 h-10 rounded-lg bg-[#ffd166] text-[#2abcd4] flex items-center justify-center shrink-0 shadow-sm ring-2 ring-offset-2 ring-[#2abcd4]">
                <Clock className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-[#0c264d] text-sm leading-tight">
                Persistence in Adults
              </h3>
            </div>
            <p className="text-xs text-slate-700 flex-grow leading-relaxed pr-2">
              Research indicates that while hyperactivity may decrease with age, it still persists in many adults with ADHD.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup> Studies comparing movements to control groups have documented that hyperactive symptoms remain present and measurable in adulthood, though they manifest differently.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup>
            </p>
          </div>

          {/* Card 3: Behavioral & Cognitive — Standard Small Square Badge (Cyan + Gold) */}
          <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm relative overflow-hidden flex flex-col">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]"></div>
            <div className="flex items-center gap-3 mb-3 pb-2 border-b border-gray-100 pr-2">
              <div className="w-10 h-10 rounded-lg bg-[#2abcd4] text-[#ffd166] flex items-center justify-center shrink-0 shadow-sm ring-2 ring-offset-2 ring-[#ffd166]">
                <Brain className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-[#0c264d] text-sm leading-tight">
                Behavioral & Cognitive
              </h3>
            </div>
            <p className="text-xs text-slate-700 flex-grow leading-relaxed pr-2">
              Studies indicate that hyperactive, rather than inattentive, symptoms are specifically linked to increased variability in thought content.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup> This suggests that motor restlessness characteristic of hyperactivity may reflect underlying cognitive processes.
            </p>
          </div>

          {/* Card 4: Social Functioning — Inverted Twin Small Square Badge (Gold + Cyan) */}
          <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm relative overflow-hidden flex flex-col">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
            <div className="flex items-center gap-3 mb-3 pb-2 border-b border-gray-100 pr-2">
              <div className="w-10 h-10 rounded-lg bg-[#ffd166] text-[#2abcd4] flex items-center justify-center shrink-0 shadow-sm ring-2 ring-offset-2 ring-[#2abcd4]">
                <Users className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-[#0c264d] text-sm leading-tight">
                Social Functioning
              </h3>
            </div>
            <p className="text-xs text-slate-700 flex-grow leading-relaxed pr-2">
              Research highlights that hyperactivity/impulsivity is a strong predictor of social impairment, particularly in early childhood.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">4</sup> The excessive movement and difficulty with behavioral inhibition can interfere with peer relationships.
            </p>
          </div>

          {/* Card 5: Neurobiological Basis — Standard Small Square Badge (Cyan + Gold) */}
          <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm relative overflow-hidden flex flex-col">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]"></div>
            <div className="flex items-center gap-3 mb-3 pb-2 border-b border-gray-100 pr-2">
              <div className="w-10 h-10 rounded-lg bg-[#2abcd4] text-[#ffd166] flex items-center justify-center shrink-0 shadow-sm ring-2 ring-offset-2 ring-[#ffd166]">
                <Zap className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-[#0c264d] text-sm leading-tight">
                Neurobiological Basis
              </h3>
            </div>
            <p className="text-xs text-slate-700 flex-grow leading-relaxed pr-2">
              Findings indicate that levels of hyperactivity correlate with dopamine D₂ receptor density in the caudate,<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">5</sup> providing evidence for the neurobiological underpinnings of hyperactive behavior.
            </p>
          </div>

          {/* Card 6: Prevalence & Treatment — Inverted Twin Small Square Badge (Gold + Cyan) */}
          <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm relative overflow-hidden flex flex-col">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
            <div className="flex items-center gap-3 mb-3 pb-2 border-b border-gray-100 pr-2">
              <div className="w-10 h-10 rounded-lg bg-[#ffd166] text-[#2abcd4] flex items-center justify-center shrink-0 shadow-sm ring-2 ring-offset-2 ring-[#2abcd4]">
                <Pill className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-[#0c264d] text-sm leading-tight">
                Prevalence & Treatment
              </h3>
            </div>
            <p className="text-xs text-slate-700 flex-grow leading-relaxed pr-2">
              Studies show the hyperactive/impulsive and combined types account for a significant portion of ADHD cases.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">6</sup> Research has evaluated treatments like methylphenidate, demonstrating targeted pharmacological treatment can effectively address hyperactive symptoms.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">7</sup>
            </p>
          </div>
        </div>

        {/* Clinical Implications Callout — Wide White Card with Bare High-Contrast Icon */}
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border-2 border-[#2abcd4] shadow-sm relative overflow-hidden">
          <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
          <Stethoscope className="w-7 h-7 text-[#2abcd4] shrink-0 mt-0.5 ml-2" />
          <div className="pr-2">
            <h3 className="text-[#0c264d] font-bold text-sm mb-1">
              Clinical Implications
            </h3>
            <p className="text-xs text-slate-700 leading-relaxed">
              These findings suggest that hyperactivity is not just "excess energy" but a significant neurobiological component of ADHD that affects behavioral, cognitive, and social functioning, often requiring targeted treatment. Understanding hyperactivity as a measurable, persistent, and biologically-based symptom helps reduce stigma and supports evidence-based intervention approaches.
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
              1. Teicher, M. H., et al. (1996). Objective measurement of hyperactivity and attentional problems in ADHD. <i>Journal of the American Academy of Child & Adolescent Psychiatry</i>.
            </p>
            <p>
              2. Teicher, M. H., et al. (2012). Hyperactivity persists in male and female adults with ADHD and remains a highly discriminative feature of the disorder: A case-control study. <i>BMC Psychiatry</i>.
            </p>
            <p>
              3. Shaw, G. A., & Giambra, L. (1993). Task-unrelated thoughts of college students diagnosed as hyperactive in childhood. <i>Developmental Neuropsychology</i>.
            </p>
            <p>
              4. McQuade, J. D., & Hoza, B. (2008). Peer problems in attention deficit hyperactivity disorder: Current status and future directions. <i>Developmental Disabilities Research Reviews</i>.
            </p>
            <p>
              5. Volkow, N. D., et al. (2009). Evaluating dopamine reward pathway in ADHD: Clinical implications. <i>JAMA</i>.
            </p>
            <p>
              6. Willcutt, E. G. (2012). The prevalence of DSM-IV attention-deficit/hyperactivity disorder: A meta-analytic review. <i>Neurotherapeutics</i>.
            </p>
            <p>
              7. Greenhill, L. L., Halperin, J. M., & Abikoff, H. (1999). Stimulant medications. <i>Journal of the American Academy of Child & Adolescent Psychiatry</i>.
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
              Faraone, S. V., et al. (2006). Age-dependent decline of symptoms of attention deficit hyperactivity disorder: impact of remission definition and symptom type. <i>American Journal of Psychiatry</i>.
            </li>
            <li>
              Sibley, M. H., et al. (2012). Diagnosing ADHD in adolescence. <i>Journal of Consulting and Clinical Psychology</i>.
            </li>
            <li>
              Wilens, T. E., & Spencer, T. J. (2010). Understanding attention-deficit/hyperactivity disorder from childhood to adulthood. <i>Postgraduate Medicine</i>.
            </li>
          </ul>
        </div>
      </div>
    </article>
  );
}