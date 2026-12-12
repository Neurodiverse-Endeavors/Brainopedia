import {
  Compass,
  MessageSquare,
  MonitorSmartphone,
  Users,
} from 'lucide-react';
import { ImageWithFallback } from '../../../../figma/ImageWithFallback';

interface SpeechAdultsStartingLaterProps {
  setCurrentArticle?: (article: string) => void;
}

const lateIdentifiedSupports = [
  {
    name: 'Affirming Adult Speech-Language Therapy',
    tag: 'Client-Chosen',
    subtitle: 'Workplace, Healthcare & Intermittent AAC Systems',
    citation: '2, 3, 5',
    stripe: 'bg-[#0A9DC4]',
    tagClass: 'bg-[#0A9DC4] text-white',
    summary:
      'Focuses on self-chosen adult goals rather than deficit remediation—such as managing video meetings, email, and indirect workplace requests, building one-page Healthcare Communication Passports, setting up part-time AAC for burnout or situational mutism, or exploring optional voice and fluency comfort without neurotypical masking.',
    highlights: [
      'Research with speaking autistic adults who adopted AAC in adulthood shows that releasing speech-only stigma lowers shame and expands safer self-expression',
      'Uses community-partnered tools such as the AASPIRE Healthcare Toolkit to make medical visits more accessible',
    ],
  },
  {
    name: 'Adult Occupational Therapy (OT) & Sensory Audits',
    tag: 'Sensory Fit',
    subtitle: 'Home, Workplace & Interoception Support',
    stripe: 'bg-[#ffd166]',
    tagClass: 'bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25',
    summary:
      'An autism-informed occupational therapist can audit home and work spaces—adjusting lighting, noise, sensory load, and daily task sequences—while strengthening interoception awareness so everyday communication and living require far less physical and cognitive strain.',
    highlights: [
      'Identifies low-cost sensory accommodations that prevent overload before speech or focus shuts down',
      'Supports sustainable routines for meal prep, hygiene, sleep transitions, and energy pacing',
    ],
  },
  {
    name: 'Trauma- & Autism-Informed Counseling',
    tag: 'Burnout Care',
    subtitle: 'Unpacking Masking, Grief & Outdated Therapy',
    citation: '4',
    stripe: 'bg-[#0A9DC4]',
    tagClass: 'bg-[#0A9DC4] text-white',
    summary:
      'Adults who went undiagnosed—or who were pushed through compliance-focused speech drills targeting eye contact, vocal tone, or stimming—often carry deep exhaustion and internalized shame. Autism-informed therapy helps process the mix of grief and relief after late discovery while treating co-occurring anxiety, depression, and burnout.',
    highlights: [
      'Recognizes autistic burnout as chronic exhaustion driven by prolonged masking and mismatched demands',
      'Rebuilds self-trust and bodily autonomy after years of invalidating environments',
    ],
  },
  {
    name: 'Executive Function Coaching & Autistic Peer Community',
    tag: 'Daily Systems',
    subtitle: 'Practical Scaffolding & Unmasked Belonging',
    citation: '6',
    stripe: 'bg-[#ffd166]',
    tagClass: 'bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25',
    summary:
      'Executive function coaches collaborate on external scaffolding—checklists, visual calendars, energy accounting, budgeting, and home workflows—while autistic-led peer groups offer low-pressure spaces to drop masking and trade real-world strategies.',
    highlights: [
      'A 2025 systematic review of post-diagnostic adult support highlighted peer connection, psychoeducation, and personalized low-barrier services as top priorities',
      'Relieves lifelong isolation by centering authentic autistic communication styles',
    ],
  },
];

export function SpeechAdultsStartingLater({
  setCurrentArticle,
}: SpeechAdultsStartingLaterProps) {
  return (
    <article className="space-y-8 text-[#0c264d] font-spartan max-w-full w-full min-w-0">
      {/* ===== PAGE HEADER (Back Button Returns Directly to Speech Therapy Adults Tab) ===== */}
      <div className="pb-6 border-b-4 border-[#0c264d] mb-10 mt-6 flex flex-col md:flex-row md:items-start justify-between gap-6">
        <h1 className="text-3xl font-normal text-[#0c264d]">
          Adults Who Never Had Modern Therapies
        </h1>
        <button
          type="button"
          onClick={() => setCurrentArticle?.('autism-speech-therapy-adults')}
          className="bg-[#ffd166] hover:bg-[#0c264d] text-[#0c264d] hover:text-white font-normal py-3 px-6 rounded-lg transition-colors duration-200 flex items-center gap-2 whitespace-nowrap shrink-0 shadow-sm self-start text-sm"
        >
          <span className="text-xl">←</span>
          Back to Speech Therapy (Adults)
        </button>
      </div>

      {/* ==========================================
          SECTION 1: NONSPEAKING / MINIMALLY SPEAKING ADULTS NEW TO AAC (Gold Outer Card)
      ========================================== */}
      <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Nonspeaking or Minimally Speaking Adults Who Never Had AAC
        </h2>

        <p className="text-sm text-slate-700 leading-relaxed text-left mb-4 max-w-3xl mx-auto">
          Missing out on modern, neurodiversity-affirming therapies in childhood does not close the door on meaningful progress in adulthood. Many autistic adults grew up before robust Augmentative and Alternative Communication (AAC) was widely offered, or were told they lacked &ldquo;prerequisite skills&rdquo; to use a communication device.
        </p>

        <ImageWithFallback
          src="/images/autism/autism-support-speech-adults-starting-later.webp"
          alt="Warm editorial scene of an autistic adult exploring modern AAC communication options with a supportive SLP and peer"
          className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#ffd166]"
        />

        <p className="text-sm text-slate-700 leading-relaxed text-left mb-8 max-w-3xl mx-auto">
          A 2026 systematic review of 69 autism AAC studies found that only 3 focused on adults—confirming that historical service gaps reflect research and system blind spots, not a limit on what autistic adults can learn and express when given the right tools.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">7</sup>
        </p>

        {/* Wide Horizontal Feature Blocks — Alternating Dark Cyan+Gold & Gold+Dark Cyan Double-Ring Badges */}
        <div className="max-w-5xl mx-auto space-y-4">
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
            <div className="w-10 h-10 rounded-full bg-[#0A9DC4] text-white flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166] mt-0.5">
              <MonitorSmartphone className="w-5 h-5 text-white" color="#ffffff" strokeWidth={2.25} />
            </div>
            <div className="pr-2 flex-1">
              <h3 className="text-[#0c264d] font-bold text-base mb-1">
                Interprofessional AAC Evaluation (SLP + OT)
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed">
                Pairing a Speech-Language Pathologist (SLP) with an Occupational Therapist (OT) matches the access method—touchscreen tablet apps, dedicated speech-generating devices (SGDs), eye-gaze, switch scanning, or durable printed core boards—to the adult&apos;s motor, visual, and sensory profile.
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
            <div className="w-10 h-10 rounded-full bg-[#ffd166] text-[#0c264d] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0A9DC4] mt-0.5">
              <MessageSquare className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
            </div>
            <div className="pr-2 flex-1">
              <h3 className="text-[#0c264d] font-bold text-base mb-1">
                Presuming Competence &amp; Full Adult Vocabulary
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed">
                Adult AAC systems should move well beyond requesting snacks or basic needs, offering age-appropriate vocabulary to protest, comment, ask questions, tell jokes, share opinions, manage personal routines, and report pain or discomfort.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">7</sup>
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
            <div className="w-10 h-10 rounded-full bg-[#0A9DC4] text-white flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166] mt-0.5">
              <Users className="w-5 h-5 text-white" color="#ffffff" strokeWidth={2.25} />
            </div>
            <div className="pr-2 flex-1">
              <h3 className="text-[#0c264d] font-bold text-base mb-1">
                Communication Partner Training in Daily Life
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed">
                Because adults spend most of their time with family, residential support staff, or job coaches rather than in a clinic room, training everyday partners to model the device naturally during daily routines—and to offer generous wait time—often drives the biggest real-world gains.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION 2: LATE-IDENTIFIED ADULTS & OUTDATED THERAPY SURVIVORS (Dark Cyan Outer Card — Split-Rail Dossier)
      ========================================== */}
      <section className="bg-[#0A9DC4]/15 border-2 border-[#0A9DC4] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Late-Identified Adults &amp; Survivors of Outdated Therapy
        </h2>

        <p className="text-sm text-slate-700 leading-relaxed text-left mb-8 max-w-3xl mx-auto">
          For adults who were diagnosed late after decades of masking—or who only experienced compliance-driven childhood therapy—modern adult support looks less like &ldquo;fixing deficits&rdquo; and more like rebuilding nervous-system energy, self-understanding, and practical accommodations.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1, 4</sup>
        </p>

        <ImageWithFallback
          src="/images/autism/autism-support-speech-later-pathways.webp"
          alt="Editorial illustration showing layered adult supports including speech communication, sensory adjustments, counseling, and peer community"
          className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#0A9DC4]"
        />

        {/* Icon-Free Split-Rail Dossier (Alternating Dark Cyan & Gold Stripes) */}
        <div className="max-w-5xl mx-auto space-y-4">
          {lateIdentifiedSupports.map((support) => (
            <div
              key={support.name}
              className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-gray-200"
            >
              <div className={`absolute left-0 top-0 bottom-0 w-1.5 ${support.stripe}`}></div>
              <div className="lg:col-span-4 min-w-0 bg-[#f4f4f4]/70 p-5 pl-6 flex flex-col justify-center gap-2">
                <span
                  className={`${support.tagClass} inline-block max-w-full text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded leading-snug self-start`}
                >
                  {support.tag}
                </span>
                <h3 className="text-[#0c264d] font-bold text-base">
                  {support.name}
                  {support.citation && (
                    <sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">
                      {support.citation}
                    </sup>
                  )}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">{support.subtitle}</p>
              </div>
              <div className="lg:col-span-8 min-w-0 p-5 space-y-3">
                <p className="text-sm text-slate-700 leading-relaxed">{support.summary}</p>
                <ul className="list-disc ml-5 text-xs text-slate-700 space-y-1.5 leading-relaxed">
                  {support.highlights.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ==========================================
          SECTION 3: NAVIGATING ACCESS & FUNDING WITHOUT SCHOOL IEPS (Gold Outer Card — Architectural Bento)
      ========================================== */}
      <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Navigating Adult Access &amp; Funding Without School Services
        </h2>

        <p className="text-sm text-slate-700 leading-relaxed text-left mb-6 max-w-3xl mx-auto">
          Once school-based IEP services end, adults typically piece together support across healthcare, employment, and community channels. Eligibility and reimbursement vary by state, country, and insurance plan, so starting with the clearest fit helps conserve energy.
        </p>

        <ImageWithFallback
          src="/images/autism/autism-support-speech-later-funding.webp"
          alt="Balanced visual representing adult funding and access options including healthcare coverage, vocational rehabilitation, workplace adjustments, and community clinics"
          className="block mx-auto w-full max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#ffd166]"
        />

        <div className="max-w-5xl mx-auto space-y-4">
          {/* High-Contrast Dark Cyan Spotlight Band */}
          <div className="bg-[#0A9DC4] text-white rounded-xl px-5 py-3.5 shadow-sm flex flex-wrap items-center justify-between gap-3">
            <h3 className="font-bold text-base text-white">
              Adult Funding &amp; Access Pathways
            </h3>
            <span className="bg-[#ffd166] text-[#0c264d] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
              Practical Guide
            </span>
          </div>

          {/* 4 Even Architectural Bento Tiles */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex flex-col">
              <div className="bg-[#f4f4f4] px-5 py-3 border-b border-gray-200 flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs uppercase tracking-wider font-bold text-[#0c264d]">
                  Healthcare Plans
                </span>
                <span className="bg-[#0A9DC4] text-white text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                  DME &amp; Therapy
                </span>
              </div>
              <div className="p-5 flex-1">
                <h3 className="text-[#0c264d] font-bold text-base mb-2">
                  Insurance, Medicaid &amp; DME Coverage
                </h3>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Dedicated speech-generating devices and adult SLP/OT evaluations can often be pursued through private insurance or Medicaid under Durable Medical Equipment (DME) or outpatient therapy benefits using Letters of Medical Necessity from an SLP and physician.
                </p>
              </div>
            </div>

            <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex flex-col">
              <div className="bg-[#f4f4f4] px-5 py-3 border-b border-gray-200 flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs uppercase tracking-wider font-bold text-[#0c264d]">
                  Career Support
                </span>
                <span className="bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                  Public Funding
                </span>
              </div>
              <div className="p-5 flex-1">
                <h3 className="text-[#0c264d] font-bold text-base mb-2">
                  State Vocational Rehabilitation (VR)
                </h3>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Public VR agencies frequently fund assistive technology, AAC devices, job coaching, and workplace communication supports when tied to employment, career training, or job-retention goals.
                </p>
              </div>
            </div>

            <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex flex-col">
              <div className="bg-[#f4f4f4] px-5 py-3 border-b border-gray-200 flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs uppercase tracking-wider font-bold text-[#0c264d]">
                  Privacy-First
                </span>
                <span className="bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                  No Disclosure
                </span>
              </div>
              <div className="p-5 flex-1">
                <h3 className="text-[#0c264d] font-bold text-base mb-2">
                  Workplace Adjustments Without Formal Disclosure
                </h3>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Many adults request practical adjustments—like written instructions, advance meeting agendas, or quieter workspaces—simply by framing them as productive work preferences, even if they prefer not to disclose a formal diagnosis.
                </p>
              </div>
            </div>

            <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex flex-col">
              <div className="bg-[#f4f4f4] px-5 py-3 border-b border-gray-200 flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs uppercase tracking-wider font-bold text-[#0c264d]">
                  Budget Options
                </span>
                <span className="bg-[#0A9DC4] text-white text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                  Lower Cost
                </span>
              </div>
              <div className="p-5 flex-1">
                <h3 className="text-[#0c264d] font-bold text-base mb-2">
                  Lower-Cost Entry Points &amp; Device Loans
                </h3>
                <p className="text-xs text-slate-700 leading-relaxed">
                  University speech and OT training clinics, telehealth providers, Health Savings Accounts (HSAs), state assistive technology lending libraries, and nonprofit AAC grants can help bridge gaps when private out-of-pocket fees are out of reach.
                </p>
              </div>
            </div>
          </div>

          {/* Full-Width Foundation Tile — Clean Rounded-Square Gold Badge (Explicit Navy Icon + Border) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
            <div className="w-10 h-10 rounded-lg bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 flex items-center justify-center shrink-0 shadow-sm mt-0.5">
              <Compass className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
            </div>
            <div className="pr-2 flex-1">
              <h3 className="text-[#0c264d] font-bold text-base mb-1">
                Progress Belongs to Every Stage of Adulthood
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed">
                Whether an adult is testing their very first AAC board at age 45 or setting up written workplace agendas after a late diagnosis, communication growth and nervous-system relief remain genuinely attainable across the entire lifespan.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* --- BOTTOM BACK BUTTON (Returns Directly to Speech Therapy Adults Tab) --- */}
      <div className="mt-8 mb-12 flex justify-end w-full clear-both">
        <button
          type="button"
          onClick={() => setCurrentArticle?.('autism-speech-therapy-adults')}
          className="bg-[#ffd166] hover:bg-[#0c264d] text-[#0c264d] hover:text-white font-normal py-3 px-6 rounded-lg transition-colors duration-200 flex items-center gap-2 whitespace-nowrap shrink-0 shadow-sm text-sm"
        >
          <span className="text-xl">←</span>
          Back to Speech Therapy (Adults)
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
            <p>1. Milton, D. E. (2012). On the ontological status of autism: the &apos;double empathy problem&apos;. <i>Disability &amp; Society</i>.</p>
            <p>2. Nicolaidis, C., et al. (2016). The development and evaluation of an online healthcare toolkit for autistic adults and their providers. <i>Journal of General Internal Medicine</i>.</p>
            <p>3. Zisk, A. H., &amp; Dalton, E. (2019). Augmentative and Alternative Communication for Speaking Autistic Adults: Overview and Recommendations. <i>Autism in Adulthood</i>.</p>
            <p>4. Raymaker, D. M., et al. (2020). &ldquo;Having All of Your Internal Resources Exhausted Beyond Measure and Being Left with No Clean-Up Crew&rdquo;: Defining Autistic Burnout. <i>Autism in Adulthood</i>.</p>
            <p>5. Donaldson, A. L., corbin, e., &amp; McCoy, J. (2021). &ldquo;Everyone Deserves AAC&rdquo;: Preliminary Study of the Experiences of Speaking Autistic Adults Who Use Augmentative and Alternative Communication. <i>Perspectives of the ASHA Special Interest Groups</i>.</p>
            <p>6. Norris, J. E., Harvey, R., &amp; Hull, L. (2025). Post-diagnostic support for adults diagnosed with autism in adulthood in the UK: A systematic review with narrative synthesis. <i>Autism</i>.</p>
            <p>7. Mifsud, S., Thomas, D., Bowron, R., &amp; Sutherland, R. (2026). The Predominant Focus Is Still on Teaching Children to Make Requests: A Systematic Review of AAC for Autistic Adults and Children. <i>International Journal of Language &amp; Communication Disorders</i>.</p>
          </div>
        </div>

        {/* BACKGROUND SOURCES: CYAN */}
        <div>
          <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
            Background Sources
          </h4>
          <ul className="list-none text-xs space-y-3 text-slate-600 leading-relaxed p-0 m-0" style={{ textIndent: 0 }}>
            <li>Academic Autism Spectrum Partnership in Research and Education (AASPIRE). <i>Healthcare Toolkit for Autistic Adults and Primary Care Providers</i>.</li>
            <li>American Speech-Language-Hearing Association (ASHA). <i>Augmentative and Alternative Communication (AAC) Practice Portal</i>.</li>
            <li>Autistic Self Advocacy Network (ASAN). <i>Navigating Healthcare and Therapy Options</i>.</li>
            <li>Beukelman, D. R., &amp; Light, J. C. (2020). <i>Augmentative &amp; Alternative Communication: Supporting Children and Adults with Complex Communication Needs</i>. Brookes Publishing.</li>
            <li>Job Accommodation Network (JAN). <i>Accommodation and Compliance Series: Employees with Autism Spectrum Disorder</i>.</li>
          </ul>
        </div>
      </div>
    </article>
  );
}