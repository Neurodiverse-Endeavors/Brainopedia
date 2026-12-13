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
          Daily Life &amp; Practical Considerations
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {/* Communication Card — Standard Double-Ring Circle Badge (Navy + Gold) + 2-Color Diamonds */}
          <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm relative overflow-hidden flex flex-col">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>

            <div className="flex items-center gap-4 mb-5 pr-2">
              <div className="w-12 h-12 rounded-full bg-[#0c264d] text-[#ffd166] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166]">
                <MessageSquare className="w-6 h-6 text-[#ffd166]" color="#ffd166" strokeWidth={2.25} />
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
              Autistic people communicate in diverse ways, and speaking ability can vary across settings or shift during stress and fatigue:
            </p>

            <div className="space-y-2.5 pr-2">
              <div className="flex items-start gap-2.5">
                <div className="w-2.5 h-2.5 rotate-45 bg-[#0c264d] mt-1 shrink-0"></div>
                <span className="text-xs text-slate-700 leading-relaxed">
                  <strong>Verbal communication:</strong> Many speak fluently but may need extra processing time or clear, direct language rather than subtle hints.
                </span>
              </div>
              <div className="flex items-start gap-2.5">
                <div className="w-2.5 h-2.5 rotate-45 bg-[#ffd166] mt-1 shrink-0"></div>
                <span className="text-xs text-slate-700 leading-relaxed">
                  <strong>Situational mutism:</strong> Speaking comfortably in familiar spaces while finding speech difficult or inaccessible in unfamiliar or high-stress settings.
                </span>
              </div>
              <div className="flex items-start gap-2.5">
                <div className="w-2.5 h-2.5 rotate-45 bg-[#0c264d] mt-1 shrink-0"></div>
                <span className="text-xs text-slate-700 leading-relaxed">
                  <strong>Nonspeaking:</strong> Roughly 25–30% of autistic children are minimally verbal or nonspeaking, though speech and communication skills continue to develop across childhood.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup>
                </span>
              </div>
              <div className="flex items-start gap-2.5">
                <div className="w-2.5 h-2.5 rotate-45 bg-[#ffd166] mt-1 shrink-0"></div>
                <span className="text-xs text-slate-700 leading-relaxed">
                  <strong>AAC users:</strong> Using speech-generating tablets, typing, picture systems, or sign language as primary or backup communication tools.
                </span>
              </div>
            </div>
          </div>

          {/* Sensory Card — Inverted Twin Double-Ring Circle Badge (Gold + Navy) + 2-Color Diamonds */}
          <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm relative overflow-hidden flex flex-col">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>

            <div className="flex items-center gap-4 mb-5 pr-2">
              <div className="w-12 h-12 rounded-full bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0c264d]">
                <Headphones className="w-6 h-6 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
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
              Sensory differences shape every part of daily life—from home comfort and clothing choices to recognizing hunger, thirst, or fatigue:<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup>
            </p>

            <div className="space-y-2.5 pr-2">
              <div className="flex items-start gap-2.5">
                <div className="w-2.5 h-2.5 rotate-45 bg-[#ffd166] mt-1 shrink-0"></div>
                <span className="text-xs text-slate-700 leading-relaxed">
                  <strong>Environmental management:</strong> Adjusting lighting, acoustics, scents, and seating at home to lower daily sensory strain.
                </span>
              </div>
              <div className="flex items-start gap-2.5">
                <div className="w-2.5 h-2.5 rotate-45 bg-[#0c264d] mt-1 shrink-0"></div>
                <span className="text-xs text-slate-700 leading-relaxed">
                  <strong>Accommodations:</strong> Using noise-reducing headphones, sunglasses or tinted lenses, and low-friction clothing.
                </span>
              </div>
              <div className="flex items-start gap-2.5">
                <div className="w-2.5 h-2.5 rotate-45 bg-[#ffd166] mt-1 shrink-0"></div>
                <span className="text-xs text-slate-700 leading-relaxed">
                  <strong>Sensory seeking &amp; interoception:</strong> Engaging in movement, deep pressure, or stimming to stay regulated and notice internal body cues.
                </span>
              </div>
            </div>
          </div>

          {/* Executive Function Card — Inverted Twin Double-Ring Square Badge (Gold + Navy) + 2-Color Dots */}
          <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm relative overflow-hidden flex flex-col">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>

            <div className="flex items-center gap-4 mb-5 pr-2">
              <div className="w-12 h-12 rounded-lg bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0c264d]">
                <ListChecks className="w-6 h-6 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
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
              Planning, switching tasks, and carrying out everyday life skills can require substantial executive effort:<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup>
            </p>

            <div className="space-y-2.5 pr-2">
              <div className="flex items-start gap-2.5">
                <div className="w-2 h-2 rounded-full bg-[#ffd166] mt-1.5 shrink-0"></div>
                <span className="text-xs text-slate-700 leading-relaxed">
                  <strong>Visual supports:</strong> Using step-by-step checklists, visual schedules, calendars, and reminders to reduce memory load.
                </span>
              </div>
              <div className="flex items-start gap-2.5">
                <div className="w-2 h-2 rounded-full bg-[#0c264d] mt-1.5 shrink-0"></div>
                <span className="text-xs text-slate-700 leading-relaxed">
                  <strong>Task initiation &amp; switching:</strong> Breaking chores or errands into small entry steps and allowing buffer time between activities.
                </span>
              </div>
              <div className="flex items-start gap-2.5">
                <div className="w-2 h-2 rounded-full bg-[#ffd166] mt-1.5 shrink-0"></div>
                <span className="text-xs text-slate-700 leading-relaxed">
                  <strong>Routines:</strong> Relying on predictable daily sequences to conserve mental energy and lower decision fatigue.
                </span>
              </div>
            </div>
          </div>

          {/* Autistic Burnout Card — Standard Double-Ring Square Badge (Navy + Gold) + 2-Color Dots */}
          <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm relative overflow-hidden flex flex-col">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>

            <div className="flex items-center gap-4 mb-5 pr-2">
              <div className="w-12 h-12 rounded-lg bg-[#0c264d] text-[#ffd166] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166]">
                <BatteryCharging className="w-6 h-6 text-[#ffd166]" color="#ffd166" strokeWidth={2.25} />
              </div>
              <h3 className="text-[#0c264d] font-bold text-lg">
                Energy &amp; Burnout
              </h3>
            </div>

            <ImageWithFallback
              src="/images/autism/autism-living-Dailytab-exhausted-girl.webp"
              alt="Graphic representing an exhausted individual experiencing autistic burnout"
              className="block mx-auto w-96 max-w-full h-auto mb-5 rounded-lg shadow-sm border border-[#ffd166]"
            />

            <p className="mb-4 text-xs text-slate-700 leading-relaxed pr-2">
              Sustained masking, sensory strain, and unmet support needs can steadily drain daily reserves:
            </p>

            <div className="space-y-2.5 pr-2">
              <div className="flex items-start gap-2.5">
                <div className="w-2 h-2 rounded-full bg-[#0c264d] mt-1.5 shrink-0"></div>
                <span className="text-xs text-slate-700 leading-relaxed">
                  <strong>Autistic Burnout:</strong> Pervasive exhaustion, reduced sensory tolerance, and skill dips resulting from prolonged overload without adequate recovery.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">4</sup>
                </span>
              </div>
              <div className="flex items-start gap-2.5">
                <div className="w-2 h-2 rounded-full bg-[#ffd166] mt-1.5 shrink-0"></div>
                <span className="text-xs text-slate-700 leading-relaxed">
                  <strong>Recovery:</strong> Building in quiet low-demand downtime after school, work, or social and sensory outings.
                </span>
              </div>
              <div className="flex items-start gap-2.5">
                <div className="w-2 h-2 rounded-full bg-[#0c264d] mt-1.5 shrink-0"></div>
                <span className="text-xs text-slate-700 leading-relaxed">
                  <strong>Pacing:</strong> Matching daily expectations to real energy levels rather than pushing past warning signs.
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
          Living Arrangements &amp; Housing
        </h2>

        <ImageWithFallback
          src="/images/autism/autism-living-Dailytab-housing-options.webp"
          alt="Various housing options and living arrangements"
          className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#0c264d]"
        />

        <p className="text-sm text-slate-700 leading-relaxed text-center mb-8 max-w-3xl mx-auto">
          Autistic adults live in a wide variety of settings. The best fit depends on personal preferences, sensory and support needs, and practical resources—and can evolve across life stages.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">5</sup>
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
                Living alone, with roommates, or with a partner without formal support services, often supported by self-chosen routines and household systems.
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
                Living in a private home or apartment with flexible, tailored assistance for bills, appointments, groceries, cooking, or home upkeep.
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
                Sharing a home with family members for mutual support, closeness, or cost reasons, ideally alongside clear adult boundaries and autonomy.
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
                Shared homes or staffed residential programs offering predictable schedules, sensory-aware spaces, and ongoing daily support when needed.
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
            Cited Studies &amp; Statistics
          </h4>
          <div className="text-xs space-y-3 text-slate-600 leading-relaxed" style={{ textIndent: 0 }}>
            <p>1. Tager-Flusberg, H., &amp; Kasari, C. (2013). Minimally verbal school-aged children with autism spectrum disorder: The neglected end of the spectrum. <i>Autism Research</i>.</p>
            <p>2. Belek, B. (2019). Articulating sensory experience: What properties of the world matter to autistic people? <i>Ethos</i>.</p>
            <p>3. Raymaker, D. M., et al. (2020). &lsquo;Having All of Your Internal Resources Exhausted Beyond Measure&rsquo;: An Exploratory Study of Autistic Burnout. <i>Autism in Adulthood</i>.</p>
            <p>4. Gallego, E., et al. (2022). Executive Functions in Children and Adolescents with Autism Spectrum Disorder. <i>Children</i>.</p>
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
            <li>Raymaker, D. M., et al. (2026). The AASPIRE Autistic Burnout Scale: Creation, pilot testing, and psychometric properties of a new measure of autistic burnout. <i>Center for Open Science</i>.</li>
          </ul>
        </div>
      </div>
    </article>
  );
}