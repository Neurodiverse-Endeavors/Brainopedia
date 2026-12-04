import {
  Sparkles,
  Compass,
  GraduationCap,
  Scale,
  ShieldCheck,
  Briefcase,
  Building2,
  Lightbulb,
} from 'lucide-react';
import { ImageWithFallback } from '../../../figma/ImageWithFallback';

interface EducationEmploymentContentProps {
  setCurrentArticle?: (article: string) => void;
}

export function EducationEmploymentContent({ setCurrentArticle }: EducationEmploymentContentProps) {
  return (
    <article className="space-y-8 text-[#0c264d] font-spartan max-w-full w-full min-w-0 animate-fadeIn">
      {/* ==========================================
          SECTION 1: HIGHER EDUCATION (Dark Cyan #0A9DC4 + Navy #0c264d)
      ========================================== */}
      <section className="bg-[#0A9DC4]/15 border-2 border-[#0A9DC4] rounded-xl p-6 shadow-sm flow-root">
        <p className="text-xs uppercase tracking-wider text-[#0A9DC4] font-bold text-center mb-1">
          Education & Employment
        </p>
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Higher Education
        </h2>

        <ImageWithFallback
          src="/images/autism/autism-living-EEtab-college.webp"
          alt="Graphic representing higher education and college life"
          className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#0A9DC4]"
        />

        <p className="text-sm text-slate-700 leading-relaxed text-center mb-8 max-w-3xl mx-auto">
          Increasing numbers of autistic students are pursuing college degrees, bringing deep focus and original thinking to academia:<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup>
        </p>

        {/* 3 Feature Cards — Big Double-Ring Circle Badges */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-5xl mx-auto">
          {/* Standard Circle Badge (Navy + Dark Cyan Ring) */}
          <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm relative overflow-hidden flex flex-col">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="flex items-center gap-3 mb-3 pb-2 border-b border-gray-100 pr-2">
              <div className="w-12 h-12 rounded-full bg-[#0c264d] text-white flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0A9DC4]">
                <Sparkles className="w-6 h-6" />
              </div>
              <h3 className="text-[#0c264d] font-bold text-sm">Strengths</h3>
            </div>
            <p className="text-xs text-slate-700 leading-relaxed pr-2">
              Intense dedication to subjects of interest and a high aptitude for detailed research.
            </p>
          </div>

          {/* Inverted Twin Circle Badge (Dark Cyan + Navy Ring) */}
          <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm relative overflow-hidden flex flex-col">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
            <div className="flex items-center gap-3 mb-3 pb-2 border-b border-gray-100 pr-2">
              <div className="w-12 h-12 rounded-full bg-[#0A9DC4] text-white flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0c264d]">
                <Compass className="w-6 h-6" />
              </div>
              <h3 className="text-[#0c264d] font-bold text-sm">Challenges</h3>
            </div>
            <p className="text-xs text-slate-700 leading-relaxed pr-2">
              Managing the "hidden curriculum" of college social life and the executive function demands of unstructured schedules.
            </p>
          </div>

          {/* Standard Circle Badge (Navy + Dark Cyan Ring) */}
          <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm relative overflow-hidden flex flex-col">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="flex items-center gap-3 mb-3 pb-2 border-b border-gray-100 pr-2">
              <div className="w-12 h-12 rounded-full bg-[#0c264d] text-white flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0A9DC4]">
                <GraduationCap className="w-6 h-6" />
              </div>
              <h3 className="text-[#0c264d] font-bold text-sm">Supports</h3>
            </div>
            <p className="text-xs text-slate-700 leading-relaxed pr-2">
              Accessing disability services for accommodations like extended testing time, quiet testing environments, or note-taking assistance. Structured peer mentoring and executive-function coaching also significantly boost retention and campus belonging.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup>
            </p>
          </div>
        </div>

        {/* Wide Full-Width Card — Big Rounded Square Badge + 2-Color Diamonds */}
        <div className="mt-5 max-w-5xl mx-auto flex flex-col sm:flex-row items-start gap-5 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
          <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
          <div className="w-14 h-14 rounded-lg bg-[#0A9DC4] text-white flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0c264d]">
            <Scale className="w-7 h-7" />
          </div>
          <div className="flex-1 pr-2">
            <h3 className="text-[#0c264d] font-bold text-base mb-1">
              Transitioning from IDEA to ADA & Section 504
            </h3>
            <p className="text-xs text-slate-700 leading-relaxed mb-3">
              Moving from high school to higher education changes how disability rights operate under federal law:<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup>
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="flex items-start gap-2.5">
                <div className="w-2.5 h-2.5 rotate-45 bg-[#0c264d] mt-1 shrink-0"></div>
                <span className="text-xs text-slate-700 leading-relaxed">
                  <strong>Self-Advocacy Required:</strong> IEPs end at high school graduation; college students must self-disclose to campus disability services to initiate accommodations.
                </span>
              </div>
              <div className="flex items-start gap-2.5">
                <div className="w-2.5 h-2.5 rotate-45 bg-[#0A9DC4] mt-1 shrink-0"></div>
                <span className="text-xs text-slate-700 leading-relaxed">
                  <strong>Access Over Modification:</strong> Colleges provide equal-access accommodations (such as priority registration, single-room housing, or recorded lectures) without altering core academic standards.
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION 2: EMPLOYMENT & THE WORKPLACE (Navy #0c264d — Icon-Free 3D Accent Cards)
      ========================================== */}
      <section className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Employment & The Workplace
        </h2>

        <ImageWithFallback
          src="/images/autism/autism-living-EEtab-workplace.webp"
          alt="Graphic representing employment and the workplace"
          className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#0c264d]"
        />

        <p className="text-sm text-slate-700 leading-relaxed text-center mb-8 max-w-3xl mx-auto">
          Autistic adults face disproportionately high rates of un- and underemployment, despite possessing valuable skills.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">4</sup> Standard interview processes often screen out capable autistic candidates by prioritizing neurotypical social skills over job-related competencies.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">5</sup>
        </p>

        {/* 2 Icon-Free 3D Accent Border Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-5xl mx-auto">
          {/* Common Barriers (Navy Stripe) */}
          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="pl-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-2 border-b border-gray-100 pb-1">
                Common Barriers
              </h3>
              <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed">
                <li>Sensory-hostile open office plans</li>
                <li>Unwritten social rules and office politics</li>
                <li>Vague or ambiguous instructions</li>
                <li>The social demands of networking</li>
              </ul>
            </div>
          </div>

          {/* Effective Accommodations (Dark Cyan Stripe) */}
          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
            <div className="pl-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-2 border-b border-gray-100 pb-1">
                Effective Accommodations
              </h3>
              <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed">
                <li>
                  Flexible or remote work options<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">6</sup>
                </li>
                <li>Written rather than verbal instructions</li>
                <li>Sensory-friendly workspaces</li>
                <li>Explicit, clear feedback loops</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Wide Icon-Free 3D Accent Card — Self-Employment */}
        <div className="mt-5 max-w-5xl mx-auto bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
          <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
          <div className="pl-2">
            <h3 className="text-[#0c264d] font-bold text-sm mb-1 border-b border-gray-100 pb-1">
              Self-Employment & Independent Paths
            </h3>
            <p className="text-xs text-slate-700 leading-relaxed">
              Many autistic individuals find significant success through self-employment, allowing them to curate their own environment and schedule around their specific needs.
            </p>
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION 3: WORKPLACE RIGHTS, HIRING & CAREER PATHWAYS (Dark Cyan #0A9DC4 + Navy #0c264d)
      ========================================== */}
      <section className="bg-[#0A9DC4]/15 border-2 border-[#0A9DC4] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-4 text-2xl text-center">
          Workplace Rights, Hiring & Career Pathways
        </h2>

        <p className="text-sm text-slate-700 leading-relaxed text-center mb-8 max-w-3xl mx-auto">
          Understanding legal protections, modern inclusive hiring practices, and public employment services helps autistic job seekers and employees build sustainable careers.
        </p>

        {/* 3 Compact Column Cards — Small Rounded Square Badges + 2-Color CSS Dots */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-5xl mx-auto">
          {/* Standard Small Square Badge (Navy + Dark Cyan Ring) */}
          <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm relative overflow-hidden flex flex-col">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="flex items-center gap-3 mb-3 pb-2 border-b border-gray-100 pr-2">
              <div className="w-10 h-10 rounded-lg bg-[#0c264d] text-white flex items-center justify-center shrink-0 shadow-sm ring-2 ring-offset-2 ring-[#0A9DC4]">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h3 className="text-[#0c264d] font-bold text-sm">
                ADA Title I & Disclosure
              </h3>
            </div>
            <div className="space-y-2.5 pr-2">
              <div className="flex items-start gap-2.5">
                <div className="w-2 h-2 rounded-full bg-[#0c264d] mt-1.5 shrink-0"></div>
                <span className="text-xs text-slate-700 leading-relaxed">
                  Covers employers with 15 or more employees and protects the right to reasonable workplace accommodations.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">7</sup>
                </span>
              </div>
              <div className="flex items-start gap-2.5">
                <div className="w-2 h-2 rounded-full bg-[#0A9DC4] mt-1.5 shrink-0"></div>
                <span className="text-xs text-slate-700 leading-relaxed">
                  Disclosure is optional and can be selective—focusing strictly on functional needs rather than sharing a full medical history.
                </span>
              </div>
            </div>
          </div>

          {/* Inverted Small Square Badge (Dark Cyan + Navy Ring) */}
          <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm relative overflow-hidden flex flex-col">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
            <div className="flex items-center gap-3 mb-3 pb-2 border-b border-gray-100 pr-2">
              <div className="w-10 h-10 rounded-lg bg-[#0A9DC4] text-white flex items-center justify-center shrink-0 shadow-sm ring-2 ring-offset-2 ring-[#0c264d]">
                <Briefcase className="w-5 h-5" />
              </div>
              <h3 className="text-[#0c264d] font-bold text-sm">
                Skills-Based Hiring
              </h3>
            </div>
            <div className="space-y-2.5 pr-2">
              <div className="flex items-start gap-2.5">
                <div className="w-2 h-2 rounded-full bg-[#0A9DC4] mt-1.5 shrink-0"></div>
                <span className="text-xs text-slate-700 leading-relaxed">
                  Neurodiversity hiring initiatives replace unstructured interviews with work samples, clear prompts, and practical assessments.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">8</sup>
                </span>
              </div>
              <div className="flex items-start gap-2.5">
                <div className="w-2 h-2 rounded-full bg-[#0c264d] mt-1.5 shrink-0"></div>
                <span className="text-xs text-slate-700 leading-relaxed">
                  Requesting interview questions in advance or opting for a quiet interview room can level the playing field.
                </span>
              </div>
            </div>
          </div>

          {/* Standard Small Square Badge (Navy + Dark Cyan Ring) */}
          <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm relative overflow-hidden flex flex-col">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="flex items-center gap-3 mb-3 pb-2 border-b border-gray-100 pr-2">
              <div className="w-10 h-10 rounded-lg bg-[#0c264d] text-white flex items-center justify-center shrink-0 shadow-sm ring-2 ring-offset-2 ring-[#0A9DC4]">
                <Building2 className="w-5 h-5" />
              </div>
              <h3 className="text-[#0c264d] font-bold text-sm">
                Vocational Rehabilitation
              </h3>
            </div>
            <div className="space-y-2.5 pr-2">
              <div className="flex items-start gap-2.5">
                <div className="w-2 h-2 rounded-full bg-[#0c264d] mt-1.5 shrink-0"></div>
                <span className="text-xs text-slate-700 leading-relaxed">
                  State Vocational Rehabilitation (VR) agencies offer career counseling, job coaching, and assistive technology for eligible youth and adults.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">9</sup>
                </span>
              </div>
              <div className="flex items-start gap-2.5">
                <div className="w-2 h-2 rounded-full bg-[#0A9DC4] mt-1.5 shrink-0"></div>
                <span className="text-xs text-slate-700 leading-relaxed">
                  Pre-Employment Transition Services (Pre-ETS) can begin as early as age 14–16 while students are still in high school.
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Wide Full-Width Card — Naked Bare Icon (No Shape) */}
        <div className="mt-5 max-w-5xl mx-auto flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
          <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
          <Lightbulb className="w-7 h-7 text-[#0A9DC4] shrink-0 mt-0.5 ml-2" />
          <div className="pr-2">
            <h3 className="text-[#0c264d] font-bold text-sm mb-1">
              Beyond Stereotypes: Diverse Career Fits
            </h3>
            <p className="text-xs text-slate-700 leading-relaxed">
              While autistic professionals are often stereotyped into STEM roles alone, research highlights wide-ranging strengths across creative arts, writing, education, healthcare, trades, animal care, and advocacy. Sustainable career fit depends far more on sensory compatibility, clear expectations, and supportive management than on any single industry.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">8</sup>
            </p>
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
            <p>1. Van Hees, V., et al. (2015). Higher education experiences of students with autism spectrum disorder: Challenges, benefits and support needs. <i>Journal of Autism and Developmental Disorders</i>.</p>
            <p>2. Gelbar, N. W., Smith, I., & Reichow, B. (2014). Systematic review of articles describing experience and supports of individuals with autism enrolled in college and university programs. <i>Journal of Autism and Developmental Disorders</i>.</p>
            <p>3. U.S. Department of Education, Office for Civil Rights. (2011). <i>Students with Disabilities Preparing for Postsecondary Education: Know Your Rights and Responsibilities</i>.</p>
            <p>4. Shattuck, P. T., et al. (2012). Postsecondary education and employment among youth with an autism spectrum disorder. <i>Pediatrics</i>.</p>
            <p>5. Hurley-Hanson, A. E., et al. (2020). Extreme loneliness: The status of the autistic workforce. <i>Journal of Business and Management</i>.</p>
            <p>6. Gurbuz, N., et al. (2019). Employment outcomes for autistic adults: Enablers and barriers to employment. <i>Autism</i>.</p>
            <p>7. U.S. Equal Employment Opportunity Commission (EEOC). <i>Enforcement Guidance on Reasonable Accommodation and Undue Hardship under the ADA</i>.</p>
            <p>8. Bury, S. M., Hedley, D., Uljarević, M., & Gal, E. (2020). The autism advantage at work: A critical and systematic review of current evidence. <i>Research in Autism Spectrum Disorders</i>.</p>
            <p>9. Roux, A. M., et al. (2015). <i>National Autism Indicators Report: Transition into Young Adulthood</i>. A.J. Drexel Autism Institute.</p>
          </div>
        </div>

        {/* BACKGROUND SOURCES: CYAN */}
        <div>
          <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
            Background Sources
          </h4>
          <ul className="list-none text-xs space-y-3 text-slate-600 leading-relaxed p-0 m-0" style={{ textIndent: 0 }}>
            <li>Autistic Self Advocacy Network (ASAN). Transition to Adulthood: A Health Care Guide for Youth and Families.</li>
            <li>Job Accommodation Network (JAN). Accommodation and Compliance Series: Autism Spectrum.</li>
            <li>Organization for Autism Research (OAR). Finding Your Way: A College Guide for Students on the Spectrum.</li>
          </ul>
        </div>
      </div>
    </article>
  );
}