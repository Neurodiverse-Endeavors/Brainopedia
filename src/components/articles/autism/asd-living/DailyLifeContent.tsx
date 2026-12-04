import {
  MessageSquare,
  Headphones,
  ListChecks,
  BatteryCharging,
} from 'lucide-react';
import { ImageWithFallback } from '../../../figma/ImageWithFallback';

interface DailyLifeContentProps {
  setCurrentArticle?: (article: string) => void;
}

export function DailyLifeContent({ setCurrentArticle }: DailyLifeContentProps) {
  return (
    <article className="space-y-8 text-[#0c264d] font-spartan max-w-full w-full min-w-0 animate-fadeIn">
      {/* ==========================================
          SECTION 1: DAILY LIFE & PRACTICAL CONSIDERATIONS (Gold #ffd166 + Navy #0c264d)
      ========================================== */}
      <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Daily Life & Practical Considerations
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {/* Communication Card — Standard Double-Ring Circle Badge (Navy + Gold) + 2-Color Diamonds */}
          <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm relative overflow-hidden flex flex-col">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>

            <div className="flex items-center gap-4 mb-5 pr-2">
              <div className="w-12 h-12 rounded-full bg-[#0c264d] text-[#ffd166] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166]">
                <MessageSquare className="w-6 h-6" />
              </div>
              <h3 className="text-[#0c264d] font-bold text-lg">
                Communication in Daily Life
              </h3>
            </div>

            <ImageWithFallback
              src="/images/autism/autism-living-Dailytab-AAC-device.webp"
              alt="Graphic representing an AAC device for communication"
              className="block mx-auto w-96 max-w-full h-auto mb-5 rounded-lg shadow-sm border border-[#ffd166]"
            />

            <p className="mb-4 text-xs text-slate-700 leading-relaxed pr-2">
              Autistic people communicate in diverse ways, often diverging from neurotypical expectations:
            </p>

            <div className="space-y-2.5 pr-2">
              <div className="flex items-start gap-2.5">
                <div className="w-2.5 h-2.5 rotate-45 bg-[#0c264d] mt-1 shrink-0"></div>
                <span className="text-xs text-slate-700 leading-relaxed">
                  <strong>Verbal communication:</strong> Many are fluent but may struggle with processing speed or social pragmatics.
                </span>
              </div>
              <div className="flex items-start gap-2.5">
                <div className="w-2.5 h-2.5 rotate-45 bg-[#ffd166] mt-1 shrink-0"></div>
                <span className="text-xs text-slate-700 leading-relaxed">
                  <strong>Selective mutism:</strong> Speaking in certain comfortable situations but not others.
                </span>
              </div>
              <div className="flex items-start gap-2.5">
                <div className="w-2.5 h-2.5 rotate-45 bg-[#0c264d] mt-1 shrink-0"></div>
                <span className="text-xs text-slate-700 leading-relaxed">
                  <strong>Nonspeaking:</strong> Roughly 25-30% of autistic people are nonspeaking or minimally speaking.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup>
                </span>
              </div>
              <div className="flex items-start gap-2.5">
                <div className="w-2.5 h-2.5 rotate-45 bg-[#ffd166] mt-1 shrink-0"></div>
                <span className="text-xs text-slate-700 leading-relaxed">
                  <strong>AAC users:</strong> Utilizing tablets, letter boards, or sign language to communicate.
                </span>
              </div>
            </div>
          </div>

          {/* Sensory Card — Inverted Twin Double-Ring Circle Badge (Gold + Navy) + 2-Color Diamonds */}
          <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm relative overflow-hidden flex flex-col">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>

            <div className="flex items-center gap-4 mb-5 pr-2">
              <div className="w-12 h-12 rounded-full bg-[#ffd166] text-[#0c264d] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0c264d]">
                <Headphones className="w-6 h-6" />
              </div>
              <h3 className="text-[#0c264d] font-bold text-lg">
                Sensory Experiences
              </h3>
            </div>

            <ImageWithFallback
              src="/images/autism/autism-living-Dailytab-comfy-room.webp"
              alt="Graphic representing a comfortable, sensory-friendly room"
              className="block mx-auto w-96 max-w-full h-auto mb-5 rounded-lg shadow-sm border border-[#ffd166]"
            />

            <p className="mb-4 text-xs text-slate-700 leading-relaxed pr-2">
              Sensory differences are not just "preferences"; they profoundly affect daily functioning:<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup>
            </p>

            <div className="space-y-2.5 pr-2">
              <div className="flex items-start gap-2.5">
                <div className="w-2.5 h-2.5 rotate-45 bg-[#ffd166] mt-1 shrink-0"></div>
                <span className="text-xs text-slate-700 leading-relaxed">
                  <strong>Environmental management:</strong> Curating home spaces to reduce overwhelming stimuli.
                </span>
              </div>
              <div className="flex items-start gap-2.5">
                <div className="w-2.5 h-2.5 rotate-45 bg-[#0c264d] mt-1 shrink-0"></div>
                <span className="text-xs text-slate-700 leading-relaxed">
                  <strong>Accommodations:</strong> Using tools like noise-canceling headphones or tinted lenses.
                </span>
              </div>
              <div className="flex items-start gap-2.5">
                <div className="w-2.5 h-2.5 rotate-45 bg-[#ffd166] mt-1 shrink-0"></div>
                <span className="text-xs text-slate-700 leading-relaxed">
                  <strong>Sensory seeking:</strong> Actively engaging in "stimming" or sensory input to self-regulate.
                </span>
              </div>
            </div>
          </div>

          {/* Executive Function Card — Inverted Twin Double-Ring Square Badge (Gold + Navy) + 2-Color Dots */}
          <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm relative overflow-hidden flex flex-col">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>

            <div className="flex items-center gap-4 mb-5 pr-2">
              <div className="w-12 h-12 rounded-lg bg-[#ffd166] text-[#0c264d] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0c264d]">
                <ListChecks className="w-6 h-6" />
              </div>
              <h3 className="text-[#0c264d] font-bold text-lg">
                Executive Functioning
              </h3>
            </div>

            <ImageWithFallback
              src="/images/autism/autism-living-Dailytab-ex-fxn-mngt.webp"
              alt="Graphic representing executive function management"
              className="block mx-auto w-96 max-w-full h-auto mb-5 rounded-lg shadow-sm border border-[#ffd166]"
            />

            <p className="mb-4 text-xs text-slate-700 leading-relaxed pr-2">
              Managing the "business of being alive" can require significantly more cognitive effort:<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup>
            </p>

            <div className="space-y-2.5 pr-2">
              <div className="flex items-start gap-2.5">
                <div className="w-2 h-2 rounded-full bg-[#ffd166] mt-1.5 shrink-0"></div>
                <span className="text-xs text-slate-700 leading-relaxed">
                  <strong>Visual supports:</strong> Using checklists, calendars, and timers to compensate for internal organization challenges.
                </span>
              </div>
              <div className="flex items-start gap-2.5">
                <div className="w-2 h-2 rounded-full bg-[#0c264d] mt-1.5 shrink-0"></div>
                <span className="text-xs text-slate-700 leading-relaxed">
                  <strong>Task initiation:</strong> Finding it difficult to start even simple tasks without a clear "on-ramp."
                </span>
              </div>
              <div className="flex items-start gap-2.5">
                <div className="w-2 h-2 rounded-full bg-[#ffd166] mt-1.5 shrink-0"></div>
                <span className="text-xs text-slate-700 leading-relaxed">
                  <strong>Routines:</strong> Relying on strict routines to reduce the daily cognitive load.
                </span>
              </div>
            </div>
          </div>

          {/* Autistic Burnout Card — Standard Double-Ring Square Badge (Navy + Gold) + 2-Color Dots */}
          <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm relative overflow-hidden flex flex-col">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>

            <div className="flex items-center gap-4 mb-5 pr-2">
              <div className="w-12 h-12 rounded-lg bg-[#0c264d] text-[#ffd166] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166]">
                <BatteryCharging className="w-6 h-6" />
              </div>
              <h3 className="text-[#0c264d] font-bold text-lg">
                Energy & Burnout
              </h3>
            </div>

            <ImageWithFallback
              src="/images/autism/autism-living-Dailytab-exhausted-girl.webp"
              alt="Graphic representing an exhausted individual experiencing autistic burnout"
              className="block mx-auto w-96 max-w-full h-auto mb-5 rounded-lg shadow-sm border border-[#ffd166]"
            />

            <p className="mb-4 text-xs text-slate-700 leading-relaxed pr-2">
              Navigating a neurotypical world requires constant adaptation and energy expenditure:
            </p>

            <div className="space-y-2.5 pr-2">
              <div className="flex items-start gap-2.5">
                <div className="w-2 h-2 rounded-full bg-[#0c264d] mt-1.5 shrink-0"></div>
                <span className="text-xs text-slate-700 leading-relaxed">
                  <strong>Autistic Burnout:</strong> Chronic exhaustion and loss of skills caused by prolonged masking and over-exertion.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">4</sup>
                </span>
              </div>
              <div className="flex items-start gap-2.5">
                <div className="w-2 h-2 rounded-full bg-[#ffd166] mt-1.5 shrink-0"></div>
                <span className="text-xs text-slate-700 leading-relaxed">
                  <strong>Recovery:</strong> Needing significant, dedicated "recharge time" after social or sensory-heavy outings.
                </span>
              </div>
              <div className="flex items-start gap-2.5">
                <div className="w-2 h-2 rounded-full bg-[#0c264d] mt-1.5 shrink-0"></div>
                <span className="text-xs text-slate-700 leading-relaxed">
                  <strong>Pacing:</strong> Learning to measure and protect daily energy reserves.
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION 2: LIVING ARRANGEMENTS & HOUSING (Navy #0c264d — Icon-Free 3D Accent Cards)
      ========================================== */}
      <section className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Living Arrangements & Housing
        </h2>

        <ImageWithFallback
          src="/images/autism/autism-living-Dailytab-housing-options.webp"
          alt="Various housing options and living arrangements"
          className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#0c264d]"
        />

        <p className="text-sm text-slate-700 leading-relaxed text-center mb-8 max-w-3xl mx-auto">
          Autistic adults live in a wide variety of settings. The right environment depends entirely on an individual's support needs, financial resources, and personal preferences. There is no single "correct" way to live.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">5</sup>
        </p>

        {/* 4 Icon-Free 3D Accent Border Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-5xl mx-auto">
          {/* Card 1: Independent (Navy Stripe) */}
          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="pl-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-1 border-b border-gray-100 pb-1">
                Independent
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                Living alone, with roommates, or with a partner without formal support services. This relies heavily on strong executive functioning and self-advocacy skills.
              </p>
            </div>
          </div>

          {/* Card 2: Supported Living (Gold Stripe) */}
          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
            <div className="pl-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-1 border-b border-gray-100 pb-1">
                Supported Living
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                Living independently in a private residence, but receiving scheduled visits from support workers to assist with tasks like budgeting, meal prep, or cleaning.
              </p>
            </div>
          </div>

          {/* Card 3: With Family (Gold Stripe) */}
          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
            <div className="pl-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-1 border-b border-gray-100 pb-1">
                With Family
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                Remaining in the family home. This can be a purposeful choice for connection and safety, or a necessity due to a lack of affordable housing or high support needs.
              </p>
            </div>
          </div>

          {/* Card 4: Residential Options (Navy Stripe) */}
          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="pl-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-1 border-b border-gray-100 pb-1">
                Residential Options
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                Shared living environments or group homes designed for individuals with higher support needs, offering structured routines and 24-hour staff assistance.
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
            <p>1. Tager-Flusberg, H., & Kasari, C. (2013). Minimally verbal school-aged children with autism spectrum disorder: The neglected end of the spectrum. <i>Autism Research</i>.</p>
            <p>2. Belek, B. (2019). Articulating sensory experience: What properties of the world matter to autistic people? <i>Ethos</i>.</p>
            <p>3. Gallego, E., et al. (2022). Executive Functions in Children and Adolescents with Autism Spectrum Disorder. <i>Children</i>.</p>
            <p>4. Raymaker, D. M., et al. (2020). 'Having All of Your Internal Resources Exhausted Beyond Measure': An Exploratory Study of Autistic Burnout. <i>Autism in Adulthood</i>.</p>
            <p>5. Autism Society. (2024). Housing Options and Models for Residential Supports. <i>Autism Society of America</i>.</p>
          </div>
        </div>

        {/* BACKGROUND SOURCES: CYAN */}
        <div>
          <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
            Background Sources
          </h4>
          <ul className="list-none text-xs space-y-3 text-slate-600 leading-relaxed p-0 m-0" style={{ textIndent: 0 }}>
            <li>American Psychiatric Association. (2022). <i>Diagnostic and Statistical Manual of Mental Disorders</i> (5th ed., text rev.). American Psychiatric Publishing.</li>
            <li>Autism Housing Network. (2024). Housing Directory and National Resources.</li>
          </ul>
        </div>
      </div>
    </article>
  );
}