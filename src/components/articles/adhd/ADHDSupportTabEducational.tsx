import { ImageWithFallback } from '../../figma/ImageWithFallback';

interface ADHDSupportTabEducationalProps {
  setCurrentArticle?: (article: string) => void;
}

export function ADHDSupportTabEducational({
  setCurrentArticle,
}: ADHDSupportTabEducationalProps = {}) {
  return (
    <div className="space-y-8 animate-fadeIn w-full max-w-full min-w-0">
      {/* ==========================================
          SECTION 1: EDUCATIONAL ACCOMMODATIONS (Cyan #2abcd4 Outer — White Inner Card Only)
      ========================================== */}
      <section className="bg-[#2abcd4]/20 border-2 border-[#2abcd4] rounded-xl p-6 shadow-sm flow-root">
        <p className="text-xs uppercase tracking-wider text-[#0c264d] font-bold text-center mb-1">
          School &amp; Legal Rights
        </p>
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Educational Accommodations and Support
        </h2>

        <ImageWithFallback
          src="/images/adhd/adhd-work-overhead-organized.webp"
          alt="Educational and workplace accommodations for ADHD"
          className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#2abcd4]"
        />

        <p className="text-sm text-slate-700 leading-relaxed text-left max-w-3xl mx-auto mb-8">
          Students with ADHD are entitled to accommodations under Section 504 of the Rehabilitation Act or through an Individualized Education Program (IEP) under the Individuals with Disabilities Education Act (IDEA).
        </p>

        {/* Academic Accommodations Editorial Sheet (Navy Header Over Crisp White Body) */}
        <div className="max-w-5xl mx-auto bg-white rounded-xl border border-[#0c264d]/20 shadow-sm overflow-hidden">
          <div className="bg-[#0c264d] text-[#2abcd4] px-6 py-3 min-h-[46px] flex items-center">
            <span className="block text-sm uppercase tracking-wider font-bold leading-tight">
              Section 504 &amp; IDEA
            </span>
          </div>
          <div className="p-6 space-y-4">
            <div className="pb-3 border-b border-[#0c264d]/10">
              <h3 className="text-[#0c264d] font-bold text-lg">
                Common Academic Accommodations
              </h3>
            </div>
            <ul className="list-disc ml-5 text-xs text-slate-700 leading-relaxed text-left grid grid-cols-1 md:grid-cols-2 gap-y-2 gap-x-8">
              <li>Extended time on tests and assignments</li>
              <li>Preferential seating near the teacher, away from distractions</li>
              <li>Breaking long assignments into smaller chunks</li>
              <li>Providing written and verbal instructions</li>
              <li>Use of assistive technology (computer for writing, calculators)</li>
              <li>Modified homework load and frequent breaks during work periods</li>
              <li>Note-taking assistance or access to teacher notes</li>
            </ul>
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION 2: ORGANIZATIONAL SKILLS TRAINING (Navy #0c264d Outer — Contrasts Light-Cyan & White Inner Cards)
      ========================================== */}
      <section className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-4 text-2xl text-center">
          Organizational Skills Training (OST)
        </h2>

        <p className="text-sm text-slate-700 leading-relaxed mb-8 text-left max-w-3xl mx-auto">
          Children and adolescents with ADHD have impaired organization, time management, and planning skills that undermine their academic abilities and potential. Homework management and organizational skills predict concurrent GPA and later academic outcomes.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup> Organizational Skills Training (OST) utilizes behavioral methods to directly teach these skills to students with ADHD.
        </p>

        {/* 3-Column OST Hairline Matrix (Matched md:h-12 Bars, Light-Blue Header Over bg-[#0a9dc4]/20, No Numbers) */}
        <div className="max-w-5xl mx-auto bg-white rounded-xl border border-[#0c264d]/20 shadow-sm overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-[#0c264d]/15">
            {/* Column 1: Navy Header -> White Body */}
            <div className="bg-white flex flex-col">
              <div className="bg-[#0c264d] text-[#2abcd4] px-5 py-2.5 min-h-[46px] md:h-12 flex items-center">
                <span className="block text-sm uppercase tracking-wider font-bold leading-tight">
                  Core Skills
                </span>
              </div>
              <div className="p-6 space-y-3 flex-1">
                <div className="pb-2.5 border-b border-[#0c264d]/10 md:min-h-[42px] flex items-center">
                  <h3 className="text-[#0c264d] font-bold text-base leading-snug">
                    What OST Includes
                  </h3>
                </div>
                <p className="text-xs text-slate-700 leading-relaxed text-left">
                  OST programs focus on materials organization (binders, lockers), time management (estimating task duration), and planning larger assignments. Behavioral management procedures reinforce skill use and progress.
                </p>
              </div>
            </div>

            {/* Column 2: Light-Blue Header -> bg-[#0a9dc4]/20 Body */}
            <div className="bg-white flex flex-col">
              <div className="bg-[#2abcd4] text-[#0c264d] border-b border-[#0c264d]/15 px-5 py-2.5 min-h-[46px] md:h-12 flex items-center">
                <span className="block text-sm uppercase tracking-wider font-bold leading-tight">
                  Ages 10–14
                </span>
              </div>
              <div className="p-6 space-y-3 flex-1 bg-[#0a9dc4]/20">
                <div className="pb-2.5 border-b border-[#0c264d]/15 md:min-h-[42px] flex items-center">
                  <h3 className="text-[#0c264d] font-bold text-sm lg:text-[15px] leading-snug">
                    Age &amp; Effectiveness
                  </h3>
                </div>
                <p className="text-xs text-slate-700 leading-relaxed text-left">
                  Developed primarily for ages 10-14, research demonstrates improvements in organizational skills, planner use, homework performance, and reduced adolescent impairment across multiple domains.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2, 3</sup>
                </p>
              </div>
            </div>

            {/* Column 3: Navy Header -> White Body */}
            <div className="bg-white flex flex-col">
              <div className="bg-[#0c264d] text-[#2abcd4] px-5 py-2.5 min-h-[46px] md:h-12 flex items-center">
                <span className="block text-sm uppercase tracking-wider font-bold leading-tight">
                  Delivery
                </span>
              </div>
              <div className="p-6 space-y-3 flex-1">
                <div className="pb-2.5 border-b border-[#0c264d]/10 md:min-h-[42px] flex items-center">
                  <h3 className="text-[#0c264d] font-bold text-sm lg:text-[15px] leading-snug">
                    School Implementation
                  </h3>
                </div>
                <p className="text-xs text-slate-700 leading-relaxed text-left">
                  Embedding OST in schools enhances reach. Studies show that OST delivered by minimally trained school counselors leads to massive improvements in organization, time management, and planning.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">4</sup>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION 3: WORKPLACE ACCOMMODATIONS (Gold #ffd166 Outer — Contrasts Light-Cyan & White Standalone Cards)
      ========================================== */}
      <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Workplace Accommodations
        </h2>

        {/* Two Separate Un-Nested Cards */}
        <div className="max-w-5xl mx-auto space-y-5">
          {/* Card 1: ADA Protections (Light-Blue Header Over bg-[#0a9dc4]/20 Body) */}
          <div className="bg-white rounded-xl border border-[#0c264d]/20 shadow-sm overflow-hidden">
            <div className="bg-[#2abcd4] text-[#0c264d] border-b border-[#0c264d]/15 px-6 py-3 min-h-[46px] flex items-center">
              <span className="block text-sm uppercase tracking-wider font-bold leading-tight">
                ADA Protections
              </span>
            </div>
            <div className="p-6 space-y-4 bg-[#0a9dc4]/20">
              <p className="text-sm text-slate-700 leading-relaxed text-left pb-3 border-b border-[#0c264d]/15">
                Under the Americans with Disabilities Act (ADA), adults with ADHD may request reasonable accommodations:
              </p>
              <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed text-left">
                <li>Quiet workspace or noise-canceling headphones</li>
                <li>Flexible scheduling or work-from-home options</li>
                <li>
                  Written instructions for complex tasks and regular check-ins with supervisors
                </li>
                <li>
                  Task prioritization assistance and technology tools (apps, reminders, timers)
                </li>
              </ul>
            </div>
          </div>

          {/* Card 2: Disclosure Choice (Navy Header Over Crisp White Body) */}
          <div className="bg-white rounded-xl border border-[#0c264d]/20 shadow-sm overflow-hidden">
            <div className="bg-[#0c264d] text-[#2abcd4] px-6 py-3 min-h-[46px] flex items-center">
              <span className="block text-sm uppercase tracking-wider font-bold leading-tight">
                Disclosure Choice
              </span>
            </div>
            <div className="p-6">
              <p className="text-sm text-slate-700 leading-relaxed text-left">
                Disclosure of ADHD to employers is a personal choice. Some find that disclosure allows them to access helpful accommodations, while others prefer to implement unofficial strategies independently.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* BOTTOM BACK BUTTON (Immediately Before References) */}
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

        {/* CITED STUDIES: GREEN */}
        <div className="mb-6">
          <h4 className="text-sm uppercase tracking-wider text-[#10b981] font-bold mb-3 border-b border-[#10b981] border-opacity-20 pb-1">
            Cited Studies &amp; Statistics
          </h4>
          <div
            className="text-xs space-y-3 text-slate-600 leading-relaxed text-left"
            style={{ textIndent: 0 }}
          >
            <p>
              1. Langberg, J. M., et al. (2011). Patterns and predictors of adolescent academic achievement and performance in a sample of children with ADHD. <i>Journal of Clinical Child &amp; Adolescent Psychology</i>.
            </p>
            <p>
              2. Gureasko-Moore, S., et al. (2006). The effects of self-management in general education classrooms on the organizational skills of adolescents with ADHD. <i>Behavior Modification</i>.
            </p>
            <p>
              3. Vidal, R., et al. (2013). Organizational skills training for children with ADHD: A randomized controlled trial. <i>Journal of Clinical Child &amp; Adolescent Psychology</i>.
            </p>
            <p>
              4. Evans, S. W., et al. (2016). Evaluation of a school-based treatment program for young adolescents with ADHD. <i>Journal of Consulting and Clinical Psychology</i>.
            </p>
          </div>
        </div>

        {/* BACKGROUND SOURCES: CYAN */}
        <div>
          <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
            Background Sources
          </h4>
          <ul
            className="list-none text-xs space-y-3 text-slate-600 leading-relaxed text-left p-0 m-0"
            style={{ textIndent: 0 }}
          >
            <li>
              U.S. Department of Education. (2016). Supporting Child and Student Social, Emotional, Behavioral, and Mental Health Needs.
            </li>
            <li>
              Individuals with Disabilities Education Act (IDEA). (2004). 20 U.S.C. § 1400 et seq.
            </li>
            <li>
              Job Accommodation Network. (2024). Accommodation and Compliance: Attention Deficit/Hyperactivity Disorder (ADHD).
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}