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
  Stethoscope,
} from 'lucide-react';
import { ImageWithFallback } from '../../../components/figma/ImageWithFallback';

interface ADHDSymptomsTabImpulsivityProps {
  setCurrentArticle?: (article: string) => void;
}

export function ADHDSymptomsTabImpulsivity({ setCurrentArticle }: ADHDSymptomsTabImpulsivityProps) {
  return (
    <article className="space-y-8 text-[#0c264d] font-spartan max-w-full w-full min-w-0 animate-in fade-in duration-300">
      {/* ==========================================
          SECTION 1: INTRO & LIFESPAN CASCADE (Dark Cyan #0A9DC4 + Gold #ffd166)
      ========================================== */}
      <section className="bg-[#0A9DC4]/15 border-2 border-[#0A9DC4] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Impulsivity Symptoms
        </h2>

        <ImageWithFallback
          src="/images/adhd/adhd-impulsivity-shopping.webp"
          alt="Illustration representing impulse shopping and everyday impulsivity in ADHD"
          className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#0A9DC4]"
        />

        <p className="text-sm text-slate-700 leading-relaxed text-left max-w-3xl mx-auto mb-8">
          Impulsivity involves acting without forethought or consideration of consequences. It reflects difficulty with inhibition—the ability to pause and stop oneself from acting on immediate impulses.
        </p>

        <h3 className="text-[#0c264d] font-bold mb-6 text-xl text-center">
          Impulsivity Across the Lifespan
        </h3>

        {/* Scientific Cascade — Connected Lifespan Pathway (Alternating Standard & Inverted Double-Ring Badges) */}
        <div className="max-w-5xl mx-auto relative pl-6 sm:pl-8 space-y-5 mb-2">
          <div className="absolute left-2 sm:left-3 top-4 bottom-4 w-0.5 bg-[#0A9DC4]/40"></div>

          {/* Stage 1: Childhood — Standard Double-Ring Badge (Dark Cyan + Gold Ring) */}
          <div className="relative bg-white p-5 rounded-xl border border-gray-200 shadow-sm">
            <div className="absolute -left-[22px] sm:-left-[26px] top-6 w-3 h-3 rounded-full bg-[#0A9DC4] ring-4 ring-white"></div>
            <div className="flex items-center gap-3.5 mb-2.5">
              <div className="w-10 h-10 rounded-full bg-[#0A9DC4] text-white flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166]">
                <Baby className="w-5 h-5 text-white" color="#ffffff" strokeWidth={2.25} />
              </div>
              <div className="flex flex-wrap items-center gap-2.5 min-w-0">
                <span className="bg-[#0A9DC4] text-white text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                  Early Years
                </span>
                <h4 className="text-[#0c264d] font-bold text-base leading-snug">
                  Childhood
                </h4>
              </div>
            </div>
            <p className="text-sm text-slate-700 leading-relaxed text-left">
              Grabbing toys from others, running into the street without looking, shouting out in class, and difficulty waiting in line or taking turns.
            </p>
          </div>

          {/* Stage 2: Adolescence — Inverted Twin Double-Ring Badge (Gold + Dark Cyan Ring, Explicit Navy Icon) */}
          <div className="relative bg-white p-5 rounded-xl border border-gray-200 shadow-sm">
            <div className="absolute -left-[22px] sm:-left-[26px] top-6 w-3 h-3 rounded-full bg-[#ffd166] ring-4 ring-white"></div>
            <div className="flex items-center gap-3.5 mb-2.5">
              <div className="w-10 h-10 rounded-full bg-[#ffd166] text-[#0c264d] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0A9DC4]">
                <GraduationCap className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
              </div>
              <div className="flex flex-wrap items-center gap-2.5 min-w-0">
                <span className="bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                  Teen Years
                </span>
                <h4 className="text-[#0c264d] font-bold text-base leading-snug">
                  Adolescence
                </h4>
              </div>
            </div>
            <p className="text-sm text-slate-700 leading-relaxed text-left">
              Experimenting with risky behaviors, blurting out hurtful remarks without thinking, impulsive spending, and rapid decisions about relationships or commitments.
            </p>
          </div>

          {/* Stage 3: Adulthood — Standard Double-Ring Badge (Dark Cyan + Gold Ring) */}
          <div className="relative bg-white p-5 rounded-xl border border-gray-200 shadow-sm">
            <div className="absolute -left-[22px] sm:-left-[26px] top-6 w-3 h-3 rounded-full bg-[#0A9DC4] ring-4 ring-white"></div>
            <div className="flex items-center gap-3.5 mb-2.5">
              <div className="w-10 h-10 rounded-full bg-[#0A9DC4] text-white flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166]">
                <Briefcase className="w-5 h-5 text-white" color="#ffffff" strokeWidth={2.25} />
              </div>
              <div className="flex flex-wrap items-center gap-2.5 min-w-0">
                <span className="bg-[#0A9DC4] text-white text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                  Adult Life
                </span>
                <h4 className="text-[#0c264d] font-bold text-base leading-snug">
                  Adulthood
                </h4>
              </div>
            </div>
            <p className="text-sm text-slate-700 leading-relaxed text-left">
              Impulse purchases, quitting jobs suddenly, interrupting conversations, risky driving, and making major life decisions without adequate planning.
            </p>
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION 2: TWO SIDES CALLOUT (Gold #ffd166 + Dark Cyan #0A9DC4)
      ========================================== */}
      <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Two Sides of Impulsivity
        </h2>

        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
          <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
          <div className="w-10 h-10 rounded-lg bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 flex items-center justify-center shrink-0 shadow-sm mt-0.5">
            <AlertTriangle className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
          </div>
          <div className="pr-2 flex-1">
            <h3 className="text-[#0c264d] font-bold text-base mb-1">
              Real-World Friction &amp; Creative Spontaneity
            </h3>
            <p className="text-sm text-slate-700 leading-relaxed text-left">
              Impulsivity can carry serious consequences including financial strain, relationship friction, legal challenges, and safety concerns. At the same time, fast-acting cognitive momentum can show up as warmth, humor, spontaneity, decisive crisis action, and willingness to take creative or entrepreneurial risks.
            </p>
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION 3: RESEARCH & STANDARDS (Dark Cyan #0A9DC4 + Gold #ffd166)
      ========================================== */}
      <section className="bg-[#0A9DC4]/15 border-2 border-[#0A9DC4] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Research on Impulsivity as a Core ADHD Symptom
        </h2>

        <ImageWithFallback
          src="/images/adhd/adhd-impulsivity-cubist-art-hyper.webp"
          alt="Illustration inspired by cubist art representing impulsivity, time perception, and neural dynamics"
          className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#0A9DC4]"
        />

        <p className="mb-8 text-sm text-slate-700 leading-relaxed text-left max-w-3xl mx-auto">
          Studies confirm that impulsivity is a core dimension of ADHD across the lifespan, involving differences in motor, cognitive, and attentional control.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">6</sup> Neuroimaging research indicates that children and adults with ADHD show higher rates of immediate-reward seeking and difficulty waiting, linked to functional and structural differences across the ventral striatum, caudate nucleus, and frontostriatal pathways.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">4</sup>
        </p>

        {/* Spacious 2-Column Research Grid — Clean Rounded-Square Badges (Checkerboard Standard & Inverted Twins) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 clear-both mb-6 max-w-5xl mx-auto">
          {/* Card 1: Standard Rounded Square (Dark Cyan + White) */}
          <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm relative overflow-hidden flex flex-col">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
            <div className="flex items-center gap-3.5 mb-3 pb-2 border-b border-gray-100 pr-2">
              <div className="w-10 h-10 rounded-lg bg-[#0A9DC4] text-white flex items-center justify-center shrink-0 shadow-sm">
                <TrendingUp className="w-5 h-5 text-white" color="#ffffff" strokeWidth={2.25} />
              </div>
              <h3 className="font-bold text-[#0c264d] text-base leading-snug">
                Longitudinal Impact
              </h3>
            </div>
            <p className="text-xs text-slate-700 leading-relaxed text-left flex-grow pr-2">
              A 2024 longitudinal study highlighted that key impulsive behaviors—specifically difficulty waiting one&apos;s turn, blurting out, and interrupting—sit at the center of ADHD symptom networks from childhood through early adolescence, demonstrating how core inhibitory traits persist across developmental stages.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">7</sup>
            </p>
          </div>

          {/* Card 2: Inverted Twin Rounded Square (Gold + Explicit Navy Icon + Border) */}
          <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm relative overflow-hidden flex flex-col">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
            <div className="flex items-center gap-3.5 mb-3 pb-2 border-b border-gray-100 pr-2">
              <div className="w-10 h-10 rounded-lg bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 flex items-center justify-center shrink-0 shadow-sm">
                <Clock className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
              </div>
              <h3 className="font-bold text-[#0c264d] text-base leading-snug">
                Decision-Making &amp; Delays
              </h3>
            </div>
            <p className="text-xs text-slate-700 leading-relaxed text-left flex-grow pr-2">
              Neuroeconomic research shows individuals with ADHD frequently favor immediate, smaller rewards over delayed, higher-value ones (delay discounting).<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup> Case-control meta-analyses confirm this steeper delay-discounting pattern across pediatric and adult ADHD cohorts.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">5</sup>
            </p>
          </div>

          {/* Card 3: Inverted Twin Rounded Square (Gold + Explicit Navy Icon + Border) */}
          <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm relative overflow-hidden flex flex-col">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
            <div className="flex items-center gap-3.5 mb-3 pb-2 border-b border-gray-100 pr-2">
              <div className="w-10 h-10 rounded-lg bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 flex items-center justify-center shrink-0 shadow-sm">
                <Brain className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
              </div>
              <h3 className="font-bold text-[#0c264d] text-base leading-snug">
                Dimensions of Impulsivity
              </h3>
            </div>
            <p className="text-xs text-slate-700 leading-relaxed text-left flex-grow pr-2">
              Clinical models distinguish three main dimensions of impulsivity: motor (acting on the spur of the moment), non-planning/cognitive (deciding quickly without mapping future steps), and attentional (rapidly shifting focus under boredom), clarifying why impulsivity looks different from person to person.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup>
            </p>
          </div>

          {/* Card 4: Standard Rounded Square (Dark Cyan + White) */}
          <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm relative overflow-hidden flex flex-col">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
            <div className="flex items-center gap-3.5 mb-3 pb-2 border-b border-gray-100 pr-2">
              <div className="w-10 h-10 rounded-lg bg-[#0A9DC4] text-white flex items-center justify-center shrink-0 shadow-sm">
                <Zap className="w-5 h-5 text-white" color="#ffffff" strokeWidth={2.25} />
              </div>
              <h3 className="font-bold text-[#0c264d] text-base leading-snug">
                Neurobiological Basis
              </h3>
            </div>
            <p className="text-xs text-slate-700 leading-relaxed text-left flex-grow pr-2">
              fMRI meta-analyses link ADHD-related impulsivity to hypo-responsiveness in ventral-striatal dopamine pathways during reward anticipation alongside altered prefrontal-caudate braking circuits, underscoring the biological roots of immediate-reward seeking.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">4</sup>
            </p>
          </div>

          {/* Card 5: Standard Rounded Square (Dark Cyan + White) */}
          <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm relative overflow-hidden flex flex-col">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
            <div className="flex items-center gap-3.5 mb-3 pb-2 border-b border-gray-100 pr-2">
              <div className="w-10 h-10 rounded-lg bg-[#0A9DC4] text-white flex items-center justify-center shrink-0 shadow-sm">
                <Users className="w-5 h-5 text-white" color="#ffffff" strokeWidth={2.25} />
              </div>
              <h3 className="font-bold text-[#0c264d] text-base leading-snug">
                Daily &amp; Emotional Impact
              </h3>
            </div>
            <p className="text-xs text-slate-700 leading-relaxed text-left flex-grow pr-2">
              Longitudinal follow-ups into adulthood show that unaccommodated behavioral and emotional impulsiveness contributes uniquely to strain across driving, finances, work, relationships, and substance misuse—highlighting why practical scaffolding matters early.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup>
            </p>
          </div>

          {/* Card 6: Inverted Twin Rounded Square (Gold + Explicit Navy Icon + Border) */}
          <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm relative overflow-hidden flex flex-col">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
            <div className="flex items-center gap-3.5 mb-3 pb-2 border-b border-gray-100 pr-2">
              <div className="w-10 h-10 rounded-lg bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 flex items-center justify-center shrink-0 shadow-sm">
                <FileText className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
              </div>
              <h3 className="font-bold text-[#0c264d] text-base leading-snug">
                Commonly Used Measures
              </h3>
            </div>
            <p className="text-xs text-slate-700 mb-2 leading-relaxed text-left pr-2">
              Researchers and clinicians use standardized tools to assess different facets of impulsivity:<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup>
            </p>
            <ul className="list-disc ml-5 text-xs space-y-1.5 text-slate-700 flex-grow leading-relaxed text-left pr-2">
              <li>
                <strong>BIS (Barratt Impulsiveness Scale):</strong> Evaluates attentional, motor, and non-planning impulsivity.
              </li>
              <li>
                <strong>CPT (Continuous Performance Tests):</strong> Tracks errors of commission (responding before a target cue).
              </li>
              <li>
                <strong>IGT (Iowa Gambling Task):</strong> Assesses real-time risk and reward decision-making.
              </li>
            </ul>
          </div>
        </div>

        {/* Clinical Significance Spotlight — Bare Open High-Contrast Icon */}
        <div className="max-w-5xl mx-auto p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
          <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
          <div className="pl-2 flex items-center gap-3 mb-2">
            <Stethoscope
              className="w-6 h-6 text-[#0A9DC4] shrink-0"
              color="#0A9DC4"
              strokeWidth={2.25}
            />
            <h3 className="text-[#0c264d] font-bold text-base leading-snug">
              Clinical Significance
            </h3>
          </div>
          <p className="pl-2 text-xs text-slate-700 leading-relaxed text-left">
            Developmental neuroscience and clinical research emphasize that ADHD impulsivity reflects frontostriatal braking and reward-timing biology rather than a moral shortcoming—responding best when external pause buffers, environmental design, coaching, and medical supports work together.
          </p>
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
          Back to All About ADHD
        </button>
      </div>

      {/* ===== REFERENCES SECTION ===== */}
      <div className="clear-both mt-16 font-spartan">
        <h3 className="font-bold mb-5 text-xl text-[#0c264d]">References</h3>

        {/* CITED STUDIES: GREEN (STRICT CHRONOLOGICAL ORDER) */}
        <div className="mb-6">
          <h4 className="text-sm uppercase tracking-wider text-[#10b981] font-bold mb-3 border-b border-[#10b981] border-opacity-20 pb-1">
            Cited Studies &amp; Statistics
          </h4>
          <div className="text-xs space-y-3 text-slate-600 leading-relaxed text-left" style={{ textIndent: 0 }}>
            <p>1. Moeller, F. G., Barratt, E. S., Dougherty, D. M., Schmitz, J. M., &amp; Swann, A. C. (2001). Psychiatric aspects of impulsivity. <i>American Journal of Psychiatry</i>.</p>
            <p>2. Barkley, R. A., &amp; Fischer, M. (2010). The unique contribution of emotional impulsiveness to impairment in major life activities in hyperactive children as adults. <i>Journal of the American Academy of Child &amp; Adolescent Psychiatry</i>.</p>
            <p>3. Sonuga-Barke, E. J., &amp; Fairchild, G. (2012). Neuroeconomics of attention-deficit/hyperactivity disorder: Differential influences of medial, dorsal, and ventral prefrontal brain networks on suboptimal decision making? <i>Biological Psychiatry</i>.</p>
            <p>4. Plichta, M. M., &amp; Scheres, A. (2014). Ventral-striatal responsiveness during reward anticipation in ADHD and its relation to trait impulsivity in the healthy population: A meta-analytic review of the fMRI literature. <i>Neuroscience &amp; Biobehavioral Reviews</i>.</p>
            <p>5. Jackson, J. N., &amp; MacKillop, J. (2016). Attention-deficit/hyperactivity disorder and monetary delay discounting: A meta-analysis of case-control studies. <i>Biological Psychiatry: Cognitive Neuroscience and Neuroimaging</i>.</p>
            <p>6. Nigg, J. T. (2017). Annual Research Review: On the relations among self-regulation, self-control, executive functioning, effortful control, cognitive control, impulsivity, risk-taking, and inhibition for developmental psychopathology. <i>Journal of Child Psychology and Psychiatry</i>.</p>
            <p>7. Burns, G. L., et al. (2024). Longitudinal developmental relations of ADHD and oppositional defiant disorder symptoms with impulsivity symptoms in childhood and early adolescence. <i>Journal of Child Psychology and Psychiatry</i>.</p>
          </div>
        </div>

        {/* BACKGROUND SOURCES: CYAN */}
        <div>
          <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
            Background Sources
          </h4>
          <ul className="list-none text-xs space-y-3 text-slate-600 leading-relaxed text-left p-0 m-0" style={{ textIndent: 0 }}>
            <li>American Psychiatric Association. (2022). <i>Diagnostic and Statistical Manual of Mental Disorders</i> (5th ed., text rev.). American Psychiatric Publishing.</li>
            <li>Barkley, R. A. (2015). <i>Attention-Deficit Hyperactivity Disorder: A Handbook for Diagnosis and Treatment</i> (4th ed.). Guilford Press.</li>
            <li>Dalley, J. W., &amp; Robbins, T. W. (2017). Fractionating impulsivity: Neuropsychiatric implications. <i>Nature Reviews Neuroscience</i>.</li>
            <li>Solanto, M. V. (2011). <i>Cognitive-Behavioral Therapy for Adult ADHD: Targeting Executive Dysfunction</i>. Guilford Press.</li>
          </ul>
        </div>
      </div>
    </article>
  );
}