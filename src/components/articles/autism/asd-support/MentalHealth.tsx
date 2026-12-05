import {
  Activity,
  CloudRain,
  Zap,
  RefreshCw,
  Moon,
  HeartHandshake,
  Sparkles,
  Users,
} from 'lucide-react';
import { ASDComorbidities } from '../../../infographics/ASDComorbidities';
import { ImageWithFallback } from '../../../figma/ImageWithFallback';

interface MentalHealthContentProps {
  setCurrentArticle?: (article: string) => void;
}

export function MentalHealthContent({ setCurrentArticle }: MentalHealthContentProps) {
  return (
    <article className="space-y-8 text-[#0c264d] font-spartan max-w-full w-full min-w-0">
      {/* ==========================================
          SECTION 1: CO-OCCURRING CONDITIONS (Dark Cyan #0A9DC4 Outer Card)
      ========================================== */}
      <section className="bg-[#0A9DC4]/15 border-2 border-[#0A9DC4] rounded-xl p-6 shadow-sm flow-root">
        <p className="text-xs uppercase tracking-wider text-[#0c264d] font-bold text-center mb-1">
          Wellbeing &amp; Whole-Person Health
        </p>
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Co-Occurring Health, Neurodevelopmental &amp; Sleep Conditions
        </h2>

        <p className="text-sm text-slate-700 leading-relaxed text-center mb-8 max-w-3xl mx-auto">
          Autistic individuals frequently experience co-occurring conditions that span neurodevelopmental overlap (such as ADHD), physiological and circadian differences (such as sleep disorders), and mental health conditions like anxiety, depression, and OCD. While shared neurobiology plays a role in some overlaps, emotional distress is often amplified by the chronic stress of navigating environments not built for neurodivergent needs.
        </p>

        {/* Infographic Container (Preserved max-w-xl Oversized Diagram Rule) */}
        <div className="w-full max-w-xl mx-auto min-w-0 mb-8 bg-white p-5 sm:p-6 rounded-xl shadow-sm border border-[#0A9DC4]/30">
          <ASDComorbidities />
        </div>

        {/* 4 Compact Horizontal Cards (Smaller Double-Ring Badges) + 1 Full-Width Card (Clean Rounded-Square Badge) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-5xl mx-auto">
          {/* Standard Double-Ring Badge (Dark Cyan + Gold) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
            <div className="w-10 h-10 rounded-full bg-[#0A9DC4] text-white flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166] mt-0.5">
              <Activity className="w-5 h-5 text-white" color="#ffffff" strokeWidth={2.25} />
            </div>
            <div className="pr-2 flex-1">
              <h3 className="text-[#0c264d] font-bold text-base mb-1">
                Anxiety (20–42% prevalence)
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                Often tied to sensory overload, unannounced transitions, and social unpredictability.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1, 2</sup>
              </p>
            </div>
          </div>

          {/* Inverted Twin Double-Ring Badge (Gold + Dark Cyan) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
            <div className="w-10 h-10 rounded-full bg-[#ffd166] text-[#0c264d] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0A9DC4] mt-0.5">
              <CloudRain className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
            </div>
            <div className="pr-2 flex-1">
              <h3 className="text-[#0c264d] font-bold text-base mb-1">
                Depression (11–37% prevalence)
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                Frequently linked to social isolation, chronic invalidation, and the exhaustion of masking.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1, 3</sup>
              </p>
            </div>
          </div>

          {/* Inverted Twin Double-Ring Badge (Gold + Dark Cyan) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
            <div className="w-10 h-10 rounded-full bg-[#ffd166] text-[#0c264d] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0A9DC4] mt-0.5">
              <Zap className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
            </div>
            <div className="pr-2 flex-1">
              <h3 className="text-[#0c264d] font-bold text-base mb-1">
                ADHD (28–40% prevalence)
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                A co-occurring neurodevelopmental profile sharing executive function, attention, and sensory traits.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1, 5</sup>
              </p>
            </div>
          </div>

          {/* Standard Double-Ring Badge (Dark Cyan + Gold) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
            <div className="w-10 h-10 rounded-full bg-[#0A9DC4] text-white flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166] mt-0.5">
              <RefreshCw className="w-5 h-5 text-white" color="#ffffff" strokeWidth={2.25} />
            </div>
            <div className="pr-2 flex-1">
              <h3 className="text-[#0c264d] font-bold text-base mb-1">
                OCD (9–24% prevalence)
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                Driven by intrusive, distressing thoughts—distinct from comforting autistic routines or stimming.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1, 6</sup>
              </p>
            </div>
          </div>

          {/* Wide Full-Width Card — Clean Gold Rounded-Square Badge (Explicit Navy Icon + Border) */}
          <div className="md:col-span-2 flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
            <div className="w-10 h-10 rounded-lg bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 flex items-center justify-center shrink-0 shadow-sm mt-0.5">
              <Moon className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
            </div>
            <div className="pr-2 flex-1">
              <h3 className="text-[#0c264d] font-bold text-base mb-1">
                Sleep Disorders (40–80% prevalence)
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                Physiological and circadian sleep differences—including delayed melatonin onset and sensory arousal—directly shape daytime energy, focus, and emotional regulation.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">4</sup>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION 2: THREATS TO WELLBEING (Gold #ffd166 Outer Card — Wide Icon-Free 3D Accent Blocks)
      ========================================== */}
      <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Threats to Wellbeing
        </h2>

        <ImageWithFallback
          src="/images/autism/autism-living-MHandWtab-head-sideview.webp"
          alt="Side profile of a head representing threats to autistic wellbeing"
          className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#ffd166]"
        />

        {/* Wide Horizontal Feature Blocks (Replaces Skinny 3-Column Cards per V5 Anti-Clutter Rule) */}
        <div className="max-w-5xl mx-auto space-y-4">
          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
            <div className="pl-2">
              <h3 className="text-[#0c264d] font-bold text-base mb-1 border-b border-gray-100 pb-1">
                Masking &amp; Camouflaging
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed">
                Consciously or unconsciously suppressing natural stims, sensory needs, and communication styles to appear neurotypical—a major driver of chronic exhaustion and autistic burnout.
              </p>
            </div>
          </div>

          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
            <div className="pl-2">
              <h3 className="text-[#0c264d] font-bold text-base mb-1 border-b border-gray-100 pb-1">
                Chronic Invalidation
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed">
                Repeatedly being told that painful sensory overload, executive exhaustion, or social fatigue &ldquo;aren&apos;t real,&rdquo; which can erode self-trust over time.
              </p>
            </div>
          </div>

          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
            <div className="pl-2">
              <h3 className="text-[#0c264d] font-bold text-base mb-1 border-b border-gray-100 pb-1">
                Lack of Autonomy
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed">
                Having limited say over daily schedules, sensory environments, body boundaries, or support goals at school, work, or in clinical settings.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION 3: PROTECTIVE FACTORS (Dark Cyan #0A9DC4 Outer Card — Rounded-Square Badges + Bare Icon)
      ========================================== */}
      <section className="bg-[#0A9DC4]/15 border-2 border-[#0A9DC4] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Protective Factors
        </h2>

        {/* Centered Looping MP4/WebP Video (Preserved Verbatim Asset Path) */}
        <div className="mx-auto w-96 max-w-full mb-6">
          <video
            poster="/images/autism/autism-living-MHandWtab-female-motion.webp"
            className="w-full h-auto rounded-lg shadow-sm border border-[#0A9DC4]"
            autoPlay
            loop
            muted
            playsInline
            aria-label="Abstract figure in motion representing protective factors"
          >
            <source src="/images/autism/autism-living-MHandWtab-female-motion.mp4" type="video/mp4" />
            <ImageWithFallback
              src="/images/autism/autism-living-MHandWtab-female-motion.webp"
              alt="Abstract figure in motion representing protective factors"
              className="block mx-auto w-96 max-w-full h-auto rounded-lg shadow-sm border border-[#0A9DC4]"
            />
          </video>
        </div>

        {/* 2 Compact Cards (Clean Rounded-Square Badges) + 1 Full-Width Card (Bare High-Contrast Icon) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-5xl mx-auto">
          {/* Standard Rounded-Square Badge (Dark Cyan) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
            <div className="w-10 h-10 rounded-lg bg-[#0A9DC4] text-white flex items-center justify-center shrink-0 shadow-sm mt-0.5">
              <HeartHandshake className="w-5 h-5 text-white" color="#ffffff" strokeWidth={2.25} />
            </div>
            <div className="pr-2 flex-1">
              <div className="flex items-center gap-2 mb-1">
                <div className="w-2 h-2 rounded-full bg-[#0A9DC4] shrink-0"></div>
                <h3 className="text-[#0c264d] font-bold text-base">
                  Neuro-Affirming Support
                </h3>
              </div>
              <p className="text-xs text-slate-700 leading-relaxed">
                Healthcare, accommodations, and relationships that respect autistic communication and sensory needs without demanding conformity.
              </p>
            </div>
          </div>

          {/* Inverted Twin Rounded-Square Badge (Gold + Explicit Navy Icon) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
            <div className="w-10 h-10 rounded-lg bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 flex items-center justify-center shrink-0 shadow-sm mt-0.5">
              <Sparkles className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
            </div>
            <div className="pr-2 flex-1">
              <div className="flex items-center gap-2 mb-1">
                <div className="w-2 h-2 rounded-full bg-[#ffd166] border border-[#0c264d]/25 shrink-0"></div>
                <h3 className="text-[#0c264d] font-bold text-base">
                  Special Interests &amp; Flow
                </h3>
              </div>
              <p className="text-xs text-slate-700 leading-relaxed">
                Making unhurried space for deep passions, hobbies, and sensory joy that naturally restore nervous-system energy.
              </p>
            </div>
          </div>

          {/* Wide Full-Width Card — Bare High-Contrast Icon + 2-Color Diamond */}
          <div className="md:col-span-2 flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
            <Users
              className="w-6 h-6 text-[#0A9DC4] shrink-0 mt-0.5 ml-2"
              color="#0A9DC4"
              strokeWidth={2.25}
            />
            <div className="pr-2 flex-1">
              <div className="flex items-center gap-2.5 mb-1">
                <div className="w-2.5 h-2.5 rotate-45 bg-[#ffd166] border border-[#0c264d]/25 shrink-0"></div>
                <h3 className="text-[#0c264d] font-bold text-base">
                  Autistic &amp; Neurodivergent Community
                </h3>
              </div>
              <p className="text-xs text-slate-700 leading-relaxed">
                Connecting with fellow autistic peers where natural body language, direct communication, and shared experiences are immediately understood.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* BOTTOM BACK BUTTON */}
      <div className="mt-8 mb-12 flex justify-end w-full clear-both">
        <button
          type="button"
          onClick={() => setCurrentArticle?.('autism')}
          className="bg-[#ffd166] hover:bg-[#0c264d] text-[#0c264d] hover:text-white font-normal py-3 px-6 rounded-lg transition-colors duration-200 flex items-center gap-2 whitespace-nowrap shrink-0 shadow-sm text-sm"
        >
          <span className="text-xl">←</span>
          All About Autism
        </button>
      </div>

      {/* ===== REFERENCES SECTION ===== */}
      <div className="clear-both mt-16 font-spartan">
        <h3 className="font-bold mb-5 text-xl text-[#0c264d]">References</h3>

        {/* CITED STUDIES: GREEN (Chronological Order) */}
        <div className="mb-6">
          <h4 className="text-sm uppercase tracking-wider text-[#10b981] font-bold mb-3 border-b border-[#10b981] border-opacity-20 pb-1">
            Cited Studies &amp; Statistics
          </h4>
          <div className="text-xs space-y-3 text-slate-600 leading-relaxed" style={{ textIndent: 0 }}>
            <p>1. Lai, M.-C., et al. (2019). Prevalence of co-occurring mental health diagnoses in the autism population: a systematic review and meta-analysis. <i>The Lancet Psychiatry</i>, 6(10), 819–829.</p>
            <p>2. Hollocks, M. J., et al. (2019). Anxiety and depression in adults with autism spectrum disorder: a systematic review and meta-analysis. <i>Psychological Medicine</i>, 49(4), 559–572.</p>
            <p>3. Hudson, C. C., Hall, L., &amp; Harkness, K. L. (2019). Prevalence of depressive disorders in individuals with autism spectrum disorder: a meta-analysis. <i>Journal of Abnormal Child Psychology</i>, 47(1), 165–175.</p>
            <p>4. Carmassi, C., et al. (2019). Systematic review of sleep disturbances and circadian sleep desynchronization in autism spectrum disorder: Toward an integrative and comprehensive model. <i>Frontiers in Psychiatry</i>, 10, 366.</p>
            <p>5. Rong, Y., Yang, C.-J., Jin, Y., &amp; Wang, Y. (2021). Prevalence of attention-deficit/hyperactivity disorder in individuals with autism spectrum disorder: A meta-analysis. <i>Research in Autism Spectrum Disorders</i>, 83, 101759.</p>
            <p>6. Mutluer, T., et al. (2022). Population-based psychiatric comorbidity in children and adolescents with autism spectrum disorder: A meta-analysis. <i>Frontiers in Psychiatry</i>, 13, 856208.</p>
          </div>
        </div>

        {/* BACKGROUND SOURCES: CYAN */}
        <div>
          <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
            Background Sources
          </h4>
          <ul className="list-none text-xs space-y-3 text-slate-600 leading-relaxed p-0 m-0" style={{ textIndent: 0 }}>
            <li>Academic Autism Spectrum Partnership in Research and Education (AASPIRE). Healthcare Toolkit for Autistic Adults and Primary Care Providers.</li>
            <li>Autistic Women &amp; Nonbinary Network (AWN). Mental Health and Wellbeing Resources.</li>
            <li>Raymaker, D. M., et al. (2020). Defining Autistic Burnout. Autism in Adulthood.</li>
          </ul>
        </div>
      </div>
    </article>
  );
}