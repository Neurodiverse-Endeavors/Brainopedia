import { 
  TrendingUp, 
  Clock, 
  Brain, 
  Zap, 
  Users, 
  FileText, 
  Baby, 
  GraduationCap, 
  Briefcase, 
  AlertTriangle, 
  Stethoscope 
} from 'lucide-react';
import { ImageWithFallback } from '../../../components/figma/ImageWithFallback';

interface ADHDSymptomsTabImpulsivityProps {
  setCurrentArticle?: (article: string) => void;
}

export function ADHDSymptomsTabImpulsivity({ setCurrentArticle }: ADHDSymptomsTabImpulsivityProps) {
  return (
    <article className="space-y-8 text-[#0c264d] font-spartan max-w-full w-full min-w-0 animate-fadeIn">
      {/* HEADER */}
      <div className="pb-6 border-b-4 border-[#0c264d] mb-10 mt-6 flex flex-col md:flex-row md:items-start justify-between gap-6">
        <h1 className="text-3xl font-normal text-[#0c264d]">
          ADHD: Impulsivity
        </h1>

        <button 
          onClick={() => setCurrentArticle?.('adhd')}
          className="bg-[#ffd166] hover:bg-[#0c264d] text-[#0c264d] hover:text-white font-normal py-3 px-6 rounded-lg transition-colors duration-200 flex items-center gap-2 whitespace-nowrap shrink-0 shadow-sm"
        >
          <span className="text-xl">←</span>
          All About ADHD
        </button>
      </div>

      {/* ==========================================
          SECTION 1: INTRO & LIFESPAN TIMELINE (Dark Cyan #0A9DC4 + Gold #ffd166)
      ========================================== */}
      <section className="bg-[#0A9DC4]/15 border-2 border-[#0A9DC4] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Impulsivity Symptoms
        </h2>

        <ImageWithFallback 
          src="/images/adhd/adhd-impulsivity-shopping.webp"
          alt="Illustration based on image_7.png, representing impulse shopping and impulsivity in daily life"
          className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#0A9DC4]"
        />
        
        <p className="text-sm text-slate-700 leading-relaxed text-center max-w-3xl mx-auto mb-8">
          Impulsivity involves acting without forethought or consideration of consequences. It reflects difficulty 
          with inhibition—the ability to stop oneself from acting on immediate impulses.
        </p>

        <h3 className="text-[#0c264d] font-bold mb-6 text-xl text-center">
          Impulsivity Across the Lifespan
        </h3>

        {/* Lifespan Timeline - Alternating Standard & Inverted Double-Ring Circle Badges */}
        <div className="relative max-w-5xl mx-auto mb-6">
          {/* Horizontal connecting line — hidden on mobile */}
          <div className="hidden md:block absolute top-7 left-12 right-12 h-1 bg-[#0A9DC4]/40 z-0"></div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-4 relative z-10 items-stretch">
            {/* Childhood - Standard Badge */}
            <div className="flex flex-col items-center">
              <div className="w-14 h-14 rounded-full bg-[#0A9DC4] text-[#ffd166] flex items-center justify-center shrink-0 mb-4 shadow-md ring-2 ring-offset-2 ring-[#ffd166]">
                <Baby className="w-7 h-7" />
              </div>
              <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm w-full flex-1 relative overflow-hidden">
                <div className="absolute top-0 left-0 right-0 h-1.5 bg-[#0A9DC4]"></div>
                <h4 className="text-[#0c264d] font-bold text-sm text-center mb-2 pb-2 border-b border-gray-100">Childhood</h4>
                <p className="text-xs text-slate-700 leading-relaxed text-center">
                  Grabbing toys from others, running into the street without looking, shouting out in class, difficulty waiting in line or taking turns.
                </p>
              </div>
            </div>

            {/* Adolescence - Inverted Twin Badge */}
            <div className="flex flex-col items-center">
              <div className="w-14 h-14 rounded-full bg-[#ffd166] text-[#0A9DC4] flex items-center justify-center shrink-0 mb-4 shadow-md ring-2 ring-offset-2 ring-[#0A9DC4]">
                <GraduationCap className="w-7 h-7" />
              </div>
              <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm w-full flex-1 relative overflow-hidden">
                <div className="absolute top-0 left-0 right-0 h-1.5 bg-[#ffd166]"></div>
                <h4 className="text-[#0c264d] font-bold text-sm text-center mb-2 pb-2 border-b border-gray-100">Adolescence</h4>
                <p className="text-xs text-slate-700 leading-relaxed text-center">
                  Experimenting with risky behaviors, saying hurtful things without thinking, impulsive spending, quick decisions about relationships or commitments.
                </p>
              </div>
            </div>

            {/* Adulthood - Standard Badge */}
            <div className="flex flex-col items-center">
              <div className="w-14 h-14 rounded-full bg-[#0A9DC4] text-[#ffd166] flex items-center justify-center shrink-0 mb-4 shadow-md ring-2 ring-offset-2 ring-[#ffd166]">
                <Briefcase className="w-7 h-7" />
              </div>
              <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm w-full flex-1 relative overflow-hidden">
                <div className="absolute top-0 left-0 right-0 h-1.5 bg-[#0A9DC4]"></div>
                <h4 className="text-[#0c264d] font-bold text-sm text-center mb-2 pb-2 border-b border-gray-100">Adulthood</h4>
                <p className="text-xs text-slate-700 leading-relaxed text-center">
                  Impulse purchases, quitting jobs suddenly, interrupting conversations, risky driving, making major life decisions without adequate planning.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION 2: NOTE BANNER (Gold #ffd166 + Dark Cyan #0A9DC4)
      ========================================== */}
      <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
          <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
          <div className="w-12 h-12 rounded-lg bg-[#ffd166] text-[#0A9DC4] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0A9DC4]">
            <AlertTriangle className="w-6 h-6" />
          </div>
          <div className="pr-2">
            <h4 className="text-[#0c264d] font-bold text-sm mb-1">Two Sides</h4>
            <p className="text-xs text-slate-700 leading-relaxed">
              Impulsivity can have serious consequences including financial problems, relationship difficulties, 
              legal issues, and safety concerns. However, it can also manifest as spontaneity and willingness to 
              take creative risks.
            </p>
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION 3: RESEARCH & STANDARDS (Dark Cyan #0A9DC4 + Gold #ffd166)
      ========================================== */}
      <section className="bg-[#0A9DC4]/15 border-2 border-[#0A9DC4] rounded-xl p-6 shadow-sm flow-root">
        <h3 className="text-[#0c264d] font-bold mb-6 text-xl text-center">
          Research on Impulsivity as a Core ADHD Symptom
        </h3>
        
        <ImageWithFallback 
          src="/images/adhd/adhd-impulsivity-cubist-art-hyper.webp"
          alt="Illustration based on cubist art, representing impulsivity, time dynamics, and neural connection dynamics"
          className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#0A9DC4]"
        />
        
        <p className="mb-8 text-sm text-slate-700 leading-relaxed text-center max-w-3xl mx-auto">
          Studies confirm that impulsivity is a core symptom of ADHD across the lifespan, characterized by deficits in motor, 
          cognitive, and attentional control<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup>. Research indicates that children and adults 
          with ADHD show higher rates of impulsive decision-making, such as instant gratification seeking and difficulty waiting, which 
          are linked to structural changes in the caudate nucleus and frontostriatal pathways<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup>.
        </p>

        {/* 6-Card Grid - Headers Above Paragraphs, Dynamic 3D Stripes */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 clear-both mb-6 max-w-5xl mx-auto">
          {/* Longitudinal Impact Card */}
          <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm relative overflow-hidden flex flex-col">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
            <div className="flex items-center gap-3 mb-3 pb-2 border-b border-gray-100 pr-2">
              <div className="w-10 h-10 rounded-lg bg-[#0A9DC4] text-[#ffd166] flex items-center justify-center shrink-0 shadow-sm ring-2 ring-offset-2 ring-[#ffd166]">
                <TrendingUp className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-[#0c264d] text-xs uppercase tracking-wider leading-tight">
                Longitudinal Impact
              </h4>
            </div>
            <p className="text-xs text-slate-700 leading-relaxed flex-grow pr-2">
              A 2024 study highlighted that key impulsive behaviors—specifically difficulty waiting turn, blurting out, and 
              interrupting—are central to ADHD and disruptive behavior disorder (DBD) from childhood through adolescence<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup>. 
              This demonstrates how core symptoms persist through developmental stages.
            </p>
          </div>

          {/* Decision-Making Card */}
          <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm relative overflow-hidden flex flex-col">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
            <div className="flex items-center gap-3 mb-3 pb-2 border-b border-gray-100 pr-2">
              <div className="w-10 h-10 rounded-lg bg-[#ffd166] text-[#0A9DC4] flex items-center justify-center shrink-0 shadow-sm ring-2 ring-offset-2 ring-[#0A9DC4]">
                <Clock className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-[#0c264d] text-xs uppercase tracking-wider leading-tight">
                Decision-Making & Delays
              </h4>
            </div>
            <p className="text-xs text-slate-700 leading-relaxed flex-grow pr-2">
              Research shows adults with ADHD often prioritize immediate, less valuable rewards over delayed, higher-value ones 
              (delay discounting)<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">4</sup>. A 2016 meta-analysis found this impulsive decision-making 
              was consistently present across ages<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">5</sup>.
            </p>
          </div>

          {/* Dimensions Card */}
          <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm relative overflow-hidden flex flex-col">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
            <div className="flex items-center gap-3 mb-3 pb-2 border-b border-gray-100 pr-2">
              <div className="w-10 h-10 rounded-lg bg-[#0A9DC4] text-[#ffd166] flex items-center justify-center shrink-0 shadow-sm ring-2 ring-offset-2 ring-[#ffd166]">
                <Brain className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-[#0c264d] text-xs uppercase tracking-wider leading-tight">
                Dimensions of Impulsivity
              </h4>
            </div>
            <p className="text-xs text-slate-700 leading-relaxed flex-grow pr-2">
              Adults with ADHD exhibit higher impulsivity across three main dimensions: motor (acting without thinking), cognitive 
              (poor planning), and attentional (short attention span)<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">6</sup>. This explains why 
              impulsivity manifests in diverse ways.
            </p>
          </div>

          {/* Neurobiological Card */}
          <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm relative overflow-hidden flex flex-col">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
            <div className="flex items-center gap-3 mb-3 pb-2 border-b border-gray-100 pr-2">
              <div className="w-10 h-10 rounded-lg bg-[#ffd166] text-[#0A9DC4] flex items-center justify-center shrink-0 shadow-sm ring-2 ring-offset-2 ring-[#0A9DC4]">
                <Zap className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-[#0c264d] text-xs uppercase tracking-wider leading-tight">
                Neurobiological Basis
              </h4>
            </div>
            <p className="text-xs text-slate-700 leading-relaxed flex-grow pr-2">
              Unlike other conditions, ADHD-related impulsivity is strongly associated with structural differences in the caudate 
              nucleus and frontostriatal pathways<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup>. These findings provide 
              evidence for the biological underpinnings of impulsive behavior in ADHD.
            </p>
          </div>

          {/* Behavioral Consequences Card */}
          <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm relative overflow-hidden flex flex-col">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
            <div className="flex items-center gap-3 mb-3 pb-2 border-b border-gray-100 pr-2">
              <div className="w-10 h-10 rounded-lg bg-[#0A9DC4] text-[#ffd166] flex items-center justify-center shrink-0 shadow-sm ring-2 ring-offset-2 ring-[#ffd166]">
                <Users className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-[#0c264d] text-xs uppercase tracking-wider leading-tight">
                Behavioral Consequences
              </h4>
            </div>
            <p className="text-xs text-slate-700 leading-relaxed flex-grow pr-2">
              High levels of impulsivity in ADHD are associated with increased risk for poor interpersonal skills, substance abuse, 
              and dangerous behavior<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">7</sup>. These adverse outcomes underscore the importance of 
              addressing impulsivity through support systems.
            </p>
          </div>

          {/* Commonly Used Measures Card */}
          <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm relative overflow-hidden flex flex-col">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
            <div className="flex items-center gap-3 mb-3 pb-2 border-b border-gray-100 pr-2">
              <div className="w-10 h-10 rounded-lg bg-[#ffd166] text-[#0A9DC4] flex items-center justify-center shrink-0 shadow-sm ring-2 ring-offset-2 ring-[#0A9DC4]">
                <FileText className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-[#0c264d] text-xs uppercase tracking-wider leading-tight">
                Commonly Used Measures
              </h4>
            </div>
            <p className="text-xs text-slate-700 mb-2 leading-relaxed">
              Researchers use several standardized tools to quantify impulsivity in ADHD:
            </p>
            <ul className="text-xs space-y-1.5 text-slate-700 flex-grow leading-relaxed">
              <li className="flex gap-2">
                <span className="text-[#0A9DC4] font-bold">•</span> 
                <span><strong>BIS:</strong> Measures cognitive, motor, and non-planning impulsivity</span>
              </li>
              <li className="flex gap-2">
                <span className="text-[#ffd166] font-bold">•</span> 
                <span><strong>CPT-II:</strong> Measures errors of commission (impulsive actions)</span>
              </li>
              <li className="flex gap-2">
                <span className="text-[#0A9DC4] font-bold">•</span> 
                <span><strong>IGT:</strong> Evaluates risky decision-making</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Clinical Significance Spotlight */}
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border-2 border-[#0A9DC4] shadow-sm relative overflow-hidden">
          <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
          <Stethoscope className="w-7 h-7 text-[#0A9DC4] shrink-0 mt-0.5 ml-2" />
          <div className="pr-2">
            <h4 className="text-[#0c264d] font-bold text-sm mb-1">
              Clinical Significance
            </h4>
            <p className="text-xs text-slate-700 leading-relaxed">
              These studies, often published in journals like <em>Journal of Child Psychology 
              and Psychiatry</em> and covered in PubMed and PMC, emphasize that ADHD impulsivity is a neurobiological trait that 
              requires distinct management compared to other disorders.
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
          <div className="text-xs space-y-3 text-slate-600 leading-relaxed" style={{ textIndent: 0 }}>
            <p>1. Nigg, J. T. (2017). Annual Research Review: On the relations among self-regulation, self-control, executive functioning, effortful control, cognitive control, impulsivity, risk-taking, and inhibition for developmental psychopathology. <i>Journal of Child Psychology and Psychiatry</i>.</p>
            <p>2. Plichta, M. M., & Scheres, A. (2014). Ventral-striatal responsiveness during reward anticipation in ADHD and its relation to trait impulsivity in the healthy population: A meta-analytic review of the fMRI literature. <i>Neuroscience & Biobehavioral Reviews</i>.</p>
            <p>3. Burns, G. L., et al. (2024). Longitudinal developmental relations of ADHD and oppositional defiant disorder symptoms with impulsivity symptoms in childhood and early adolescence. <i>Journal of Child Psychology and Psychiatry</i>.</p>
            <p>4. Sonuga-Barke, E. J., & Fairchild, G. (2012). Neuroeconomics of attention-deficit/hyperactivity disorder: differential influences of medial, dorsal, and ventral prefrontal brain networks on suboptimal decision making? <i>Biological Psychiatry</i>.</p>
            <p>5. Jackson, J. N., & MacKillop, J. (2016). Attention-deficit/hyperactivity disorder and monetary delay discounting: A meta-analysis of case-control studies. <i>Biological Psychiatry: Cognitive Neuroscience and Neuroimaging</i>.</p>
            <p>6. Moeller, F. G., et al. (2001). Psychiatric aspects of impulsivity. <i>American Journal of Psychiatry</i>.</p>
            <p>7. Barkley, R. A., & Fischer, M. (2010). The unique contribution of emotional impulsiveness to impairment in major life activities in hyperactive children as adults. <i>Journal of the American Academy of Child & Adolescent Psychiatry</i>.</p>
          </div>
        </div>
        
        {/* BACKGROUND SOURCES: CYAN */}
        <div>
          <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
            Background Sources
          </h4>
          <ul className="list-none text-xs space-y-3 text-slate-600 leading-relaxed p-0 m-0" style={{ textIndent: 0 }}>
            <li>American Psychiatric Association. (2022). <i>Diagnostic and Statistical Manual of Mental Disorders</i> (5th ed., text rev.).</li>
            <li>Barkley, R. A. (2015). <i>Attention-Deficit Hyperactivity Disorder: A Handbook for Diagnosis and Treatment</i> (4th ed.). Guilford Press.</li>
            <li>Dalley, J. W., & Robbins, T. W. (2017). Fractionating impulsivity: neuropsychiatric implications. <i>Nature Reviews Neuroscience</i>.</li>
            <li>Solanto, M. V. (2011). <i>Cognitive-Behavioral Therapy for Adult ADHD: Targeting Executive Dysfunction</i>. Guilford Press.</li>
          </ul>
        </div>
      </div>
    </article>
  );
}