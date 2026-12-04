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
    <article className="space-y-8 text-[#0c264d] font-spartan max-w-full w-full min-w-0 animate-fadeIn">
      {/* ==========================================
          SECTION 1: CO-OCCURRING CONDITIONS (Cyan #2abcd4 + Navy #0c264d)
      ========================================== */}
      <section className="bg-[#2abcd4]/20 border-2 border-[#2abcd4] rounded-xl p-6 shadow-sm flow-root">
        <p className="text-xs uppercase tracking-wider text-[#0c264d] font-bold text-center mb-1">
          Mental Health & Wellbeing
        </p>
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Co-occurring Conditions
        </h2>

        <p className="text-sm text-slate-700 leading-relaxed text-center mb-8 max-w-3xl mx-auto">
          Autistic individuals often experience co-occurring mental health conditions. These are frequently not "part of autism" itself, but rather a result of the chronic stress of living in a world not designed for neurodivergent needs.
        </p>

        {/* Infographic Container (max-w-xl) */}
        <div className="w-full max-w-xl mx-auto min-w-0 mb-8 bg-white p-5 sm:p-6 rounded-xl shadow-sm border border-[#2abcd4]/30">
          <ASDComorbidities />
        </div>

        {/* 4 Short Horizontal Feature Cards (Big Circle Badges) + 1 Wide Card (Big Square Badge) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-5xl mx-auto">
          {/* Standard Circle Badge (Navy + Cyan) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="w-12 h-12 rounded-full bg-[#0c264d] text-[#2abcd4] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#2abcd4]">
              <Activity className="w-6 h-6" />
            </div>
            <div className="pr-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-1">
                Anxiety (20–42% prevalence)
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                Often related to social unpredictability or sensory overwhelm.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1, 2</sup>
              </p>
            </div>
          </div>

          {/* Inverted Twin Circle Badge (Cyan + Navy) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]"></div>
            <div className="w-12 h-12 rounded-full bg-[#2abcd4] text-[#0c264d] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0c264d]">
              <CloudRain className="w-6 h-6" />
            </div>
            <div className="pr-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-1">
                Depression (11–37% prevalence)
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                Frequently linked to the exhaustion of "masking."<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1, 3</sup>
              </p>
            </div>
          </div>

          {/* Inverted Twin Circle Badge (Cyan + Navy) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]"></div>
            <div className="w-12 h-12 rounded-full bg-[#2abcd4] text-[#0c264d] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0c264d]">
              <Zap className="w-6 h-6" />
            </div>
            <div className="pr-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-1">
                ADHD (28–40% prevalence)
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                Significant overlap in executive function challenges.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1, 4</sup>
              </p>
            </div>
          </div>

          {/* Standard Circle Badge (Navy + Cyan) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="w-12 h-12 rounded-full bg-[#0c264d] text-[#2abcd4] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#2abcd4]">
              <RefreshCw className="w-6 h-6" />
            </div>
            <div className="pr-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-1">
                OCD (9–24% prevalence)
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                Distinct from, but often co-occurring with, autistic repetitive behaviors.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1, 5</sup>
              </p>
            </div>
          </div>

          {/* Wide Full-Width Card — Big Rounded Square Badge (Navy + Cyan) */}
          <div className="md:col-span-2 flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="w-12 h-12 rounded-lg bg-[#0c264d] text-[#2abcd4] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#2abcd4]">
              <Moon className="w-6 h-6" />
            </div>
            <div className="pr-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-1">
                Sleep Disorders (40–80% prevalence)
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                Affects overall emotional regulation and daily functioning.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">6</sup>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION 2: THREATS TO WELLBEING (Navy #0c264d — Icon-Free 3D Accent Cards)
      ========================================== */}
      <section className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Threats to Wellbeing
        </h2>

        <ImageWithFallback
          src="/images/autism/autism-living-MHandWtab-head-sideview.webp"
          alt="Side profile of a head representing mental health threats"
          className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#0c264d]"
        />

        {/* 3 Icon-Free 3D Accent Border Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-5xl mx-auto">
          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="pl-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-1 border-b border-gray-100 pb-1">
                Masking
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                Suppressing traits to fit in, leading to burnout.
              </p>
            </div>
          </div>

          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]"></div>
            <div className="pl-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-1 border-b border-gray-100 pb-1">
                Invalidation
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                Being told your sensory struggles "aren't real."
              </p>
            </div>
          </div>

          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="pl-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-1 border-b border-gray-100 pb-1">
                Lack of Autonomy
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                Feeling a lack of control over one's environment.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION 3: PROTECTIVE FACTORS (Cyan #2abcd4 — Small Square Badges + Naked Icon)
      ========================================== */}
      <section className="bg-[#2abcd4]/20 border-2 border-[#2abcd4] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Protective Factors
        </h2>

        {/* Centered Looping MP4/WebP Video */}
        <div className="mx-auto w-96 max-w-full mb-6">
          <video
            poster="/images/autism/autism-living-MHandWtab-female-motion.webp"
            className="w-full h-auto rounded-lg shadow-sm border border-[#2abcd4]"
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
              className="block mx-auto w-96 max-w-full h-auto rounded-lg shadow-sm border border-[#2abcd4]"
            />
          </video>
        </div>

        {/* 2 Short Cards (Small Rounded Square Badges + 2-Color Dots) + 1 Wide Card (Naked Icon + Diamond) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-5xl mx-auto">
          {/* Standard Small Square Badge (Navy + Cyan) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="w-10 h-10 rounded-lg bg-[#0c264d] text-[#2abcd4] flex items-center justify-center shrink-0 shadow-sm ring-2 ring-offset-2 ring-[#2abcd4]">
              <HeartHandshake className="w-5 h-5" />
            </div>
            <div className="pr-2">
              <div className="flex items-center gap-2 mb-1">
                <div className="w-2 h-2 rounded-full bg-[#0c264d] shrink-0"></div>
                <h3 className="text-[#0c264d] font-bold text-sm">
                  Neuro-Affirming Support
                </h3>
              </div>
              <p className="text-xs text-slate-700 leading-relaxed">
                Care that respects autistic ways of being.
              </p>
            </div>
          </div>

          {/* Inverted Twin Small Square Badge (Cyan + Navy) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]"></div>
            <div className="w-10 h-10 rounded-lg bg-[#2abcd4] text-[#0c264d] flex items-center justify-center shrink-0 shadow-sm ring-2 ring-offset-2 ring-[#0c264d]">
              <Sparkles className="w-5 h-5" />
            </div>
            <div className="pr-2">
              <div className="flex items-center gap-2 mb-1">
                <div className="w-2 h-2 rounded-full bg-[#2abcd4] shrink-0"></div>
                <h3 className="text-[#0c264d] font-bold text-sm">
                  Special Interests
                </h3>
              </div>
              <p className="text-xs text-slate-700 leading-relaxed">
                Using deep passions for regulation and joy.
              </p>
            </div>
          </div>

          {/* Wide Full-Width Card — Naked Bare Icon (No Shape) + 2-Color Diamond */}
          <div className="md:col-span-2 flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]"></div>
            <Users className="w-7 h-7 text-[#0c264d] shrink-0 mt-0.5 ml-2" />
            <div className="pr-2">
              <div className="flex items-center gap-2.5 mb-1">
                <div className="w-2.5 h-2.5 rotate-45 bg-[#2abcd4] shrink-0"></div>
                <h3 className="text-[#0c264d] font-bold text-sm">Community</h3>
              </div>
              <p className="text-xs text-slate-700 leading-relaxed">
                Connection with other autistic people.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* BOTTOM BACK BUTTON */}
      <div className="mt-8 mb-12 flex justify-end w-full clear-both">
        <button
          onClick={() => setCurrentArticle?.('autism')}
          className="bg-[#ffd166] hover:bg-[#0c264d] text-[#0c264d] hover:text-white font-normal py-3 px-6 rounded-lg transition-colors duration-200 flex items-center gap-2 whitespace-nowrap shrink-0 shadow-sm"
        >
          <span className="text-xl">←</span>
          All About Autism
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
            <p>1. Lai, M. C., et al. (2019). Prevalence of co-occurring mental health diagnoses in the autism population: a systematic review and meta-analysis. <i>The Lancet Psychiatry</i>.</p>
            <p>2. Hollocks, M. J., et al. (2019). Anxiety and depression in adults with autism spectrum disorder: a systematic review and meta-analysis. <i>Psychological Medicine</i>.</p>
            <p>3. Hudson, C. C., et al. (2019). Prevalence of depressive disorders in individuals with autism spectrum disorder: a meta-analysis. <i>Journal of Abnormal Child Psychology</i>.</p>
            <p>4. Rong, Y., et al. (2021). Prevalence of attention-deficit/hyperactivity disorder in individuals with autism spectrum disorder: A meta-analysis. <i>Research in Autism Spectrum Disorders</i>.</p>
            <p>5. Mutluer, T., et al. (2022). Population-based psychiatric comorbidity in children and adolescents with autism spectrum disorder: A meta-analysis. <i>Frontiers in Psychiatry</i>.</p>
            <p>6. Carmassi, C., et al. (2019). Systematic review of sleep disturbances and circadian sleep desynchronization in autism spectrum disorder: Toward an integrative and comprehensive model. <i>Frontiers in Psychiatry</i>.</p>
          </div>
        </div>

        {/* BACKGROUND SOURCES: CYAN */}
        <div>
          <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
            Background Sources
          </h4>
          <ul className="list-none text-xs space-y-3 text-slate-600 leading-relaxed p-0 m-0" style={{ textIndent: 0 }}>
            <li>Academic Autism Spectrum Partnership in Research and Education (AASPIRE). Healthcare Toolkit.</li>
            <li>Autistic Women & Nonbinary Network (AWN). Mental Health and Autism.</li>
          </ul>
        </div>
      </div>
    </article>
  );
}