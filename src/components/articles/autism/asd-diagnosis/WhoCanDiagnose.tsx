import { ImageWithFallback } from '../../../../components/figma/ImageWithFallback';
import { Stethoscope, MessageSquare, Hand, BookOpen } from 'lucide-react';

interface WhoCanDiagnoseProps {
  setCurrentArticle?: (article: string) => void;
}

export function WhoCanDiagnose({ setCurrentArticle }: WhoCanDiagnoseProps) {
  const pediatricProfessionals = [
    {
      credential: 'MD',
      title: 'Developmental Pediatricians',
      description:
        'Pediatricians with specialized training in developmental and behavioral disorders. Often lead autism diagnostic teams. Can prescribe medication and coordinate care.',
      bullets: [
        'Most commonly first stop for children',
        'Can diagnose and manage ongoing care',
      ],
    },
    {
      credential: 'PhD',
      title: 'Child Psychologists',
      description:
        'Doctoral-level professionals (Ph.D. or Psy.D.) trained in psychological assessment and child development. Administer observational tools like the ADOS-2.',
      bullets: [
        'Comprehensive testing and evaluation',
        'Cannot prescribe medication (most states)',
      ],
    },
    {
      credential: 'MD',
      title: 'Child Psychiatrists',
      description:
        'Medical doctors specializing in child mental health. Can diagnose autism, prescribe medication, and treat co-occurring conditions.',
      bullets: [
        'Can prescribe and manage medications',
        'Treat co-occurring anxiety, ADHD, etc.',
      ],
    },
    {
      credential: 'MD',
      title: 'Child Neurologists',
      description:
        'Medical doctors specializing in nervous system disorders in children. Often diagnose autism when seizures or neurological issues are present.',
      bullets: [
        'Key when neurological concerns exist',
        'Can rule out other neurological conditions',
      ],
    },
    {
      credential: 'MD',
      title: 'Pediatricians (with training)',
      description:
        'General pediatricians CAN diagnose autism if they have appropriate training. May refer to specialists for complex cases or comprehensive testing.',
      bullets: [
        'Often first point of contact for families',
        'May refer to specialists for full eval',
      ],
    },
  ];

  const adultProfessionals = [
    {
      credential: 'PhD',
      title: 'Clinical Psychologists',
      description:
        'Doctoral-level psychologists (Ph.D. or Psy.D.) who are often the primary diagnosticians for adults. Look for those specifically stating they evaluate adults.',
      bullets: [
        'Conduct deep clinical interviews (MIGDAS-2)',
        'Identify high-masking presentations',
      ],
    },
    {
      credential: 'PhD',
      title: 'Neuropsychologists',
      description:
        'Psychologists specializing in brain-behavior relationships. Conduct comprehensive testing of cognitive, language, social, and adaptive functions across the lifespan.',
      bullets: [
        'Best for complex diagnostic profiles',
        'Detailed cognitive profile and report',
      ],
    },
    {
      credential: 'MD',
      title: 'Adult Psychiatrists',
      description:
        'Medical doctors (M.D. or D.O.) who can officially diagnose and are crucial for managing co-occurring conditions like severe anxiety, depression, or ADHD.',
      bullets: [
        'Can prescribe medication',
        'Differentiate autism from mental health disorders',
      ],
    },
    {
      credential: 'MD',
      title: 'Neurologists',
      description:
        'While less common for primary adult autism diagnosis, they are essential if there is a history of seizures, sudden regression, or overlapping neurological issues.',
      bullets: [
        'Rule out medical causes of symptoms',
        'Manage epilepsy and migraines',
      ],
    },
  ];

  const teamMembers = [
    {
      role: 'Evaluating Clinician',
      duty: 'Leads the evaluation, synthesizes data, makes the official diagnosis',
      icon: Stethoscope,
    },
    {
      role: 'Speech-Language Pathologist',
      duty: 'Evaluates communication differences, self-advocacy skills, and pragmatic (social) language',
      icon: MessageSquare,
    },
    {
      role: 'Occupational Therapist',
      duty: 'Assesses sensory processing differences, executive functioning, and motor skills',
      icon: Hand,
    },
    {
      role: 'Educational / Vocational Specialist',
      duty: 'Evaluates learning profiles, workplace accommodations, or educational needs',
      icon: BookOpen,
    },
  ];

  const cannotDiagnose = [
    {
      label: 'Licensed Therapists (LCSW, LPC, LMFT)',
      note: 'Often the first to suspect autism in adults. They can provide essential therapy and suggest pursuing an evaluation, but typically cannot legally diagnose it themselves (varies by state).',
    },
    {
      label: 'Teachers or School Counselors',
      note: 'Can recommend evaluation and provide school-based supports, but cannot diagnose medically.',
    },
    {
      label: 'Online "Autism Tests" (AQ, RAADS-R)',
      note: 'Excellent tools for self-discovery and deciding to seek an evaluation, but cannot replace a professional clinical diagnosis.',
    },
  ];

  return (
    <article className="space-y-8 text-[#0c264d] font-spartan max-w-full w-full min-w-0">
      {/* ==========================================
          SECTION 1: WHO CAN DIAGNOSE AUTISM? (Navy #0c264d — Icon-Free 3D Intro Card)
      ========================================== */}
      <section className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Who Can Diagnose Autism?
        </h2>

        <div className="max-w-4xl mx-auto bg-white p-6 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
          <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]"></div>
          <div className="pl-2 space-y-3">
            <p className="text-sm text-slate-700 leading-relaxed">
              Diagnosing autism involves a comprehensive evaluation of developmental history, behavior patterns, and current functioning. Because autism presents differently across the lifespan, the specialists who evaluate toddlers are rarely the same specialists who evaluate adults.
            </p>
            <p className="text-sm text-slate-700 leading-relaxed">
              An autism diagnosis must be made by licensed medical or mental health professionals with specific training in autism assessment.
            </p>
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION 2: EVALUATING CHILDREN & ADOLESCENTS (Cyan #2abcd4 — Wide Split-Rail Directory)
      ========================================== */}
      <section className="bg-[#2abcd4]/20 border-2 border-[#2abcd4] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Evaluating Children & Adolescents
        </h2>

        <ImageWithFallback
          src="/images/autism/autism-diagnosis-WhoCantab-doctor-plays.webp"
          alt="Doctor playing with child during assessment"
          className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#2abcd4] bg-white"
        />

        <p className="mb-8 text-sm text-slate-700 leading-relaxed text-center max-w-3xl mx-auto">
          These professionals are typically accessed through pediatric referrals, early intervention programs, or school systems.
        </p>

        {/* 5 Wide Horizontal Split-Rail Specialist Rows */}
        <div className="max-w-5xl mx-auto space-y-4">
          {pediatricProfessionals.map((pro, idx) => {
            const isNavyPrimary = idx % 2 === 0;
            return (
              <div
                key={pro.title}
                className="bg-white rounded-xl border border-[#0c264d]/20 shadow-sm overflow-hidden grid grid-cols-1 lg:grid-cols-12"
              >
                <div
                  className={`lg:col-span-4 p-5 flex flex-col justify-center gap-2 border-b lg:border-b-0 lg:border-r border-[#0c264d]/15 ${
                    isNavyPrimary ? 'bg-[#0c264d] text-white' : 'bg-[#f4f4f4] text-[#0c264d]'
                  }`}
                >
                  <span
                    className={`inline-block self-start text-xs uppercase tracking-wider font-bold px-3 py-1 rounded ${
                      isNavyPrimary
                        ? 'bg-[#2abcd4] text-[#0c264d]'
                        : 'bg-[#0c264d] text-[#2abcd4]'
                    }`}
                  >
                    {pro.credential}
                  </span>
                  <h3
                    className={`font-bold text-base leading-snug ${
                      isNavyPrimary ? 'text-white' : 'text-[#0c264d]'
                    }`}
                  >
                    {pro.title}
                  </h3>
                </div>

                <div className="lg:col-span-8 p-5 sm:p-6 space-y-3 flex flex-col justify-center">
                  <p className="text-sm text-slate-700 leading-relaxed">
                    {pro.description}
                  </p>
                  <ul className="list-disc ml-5 text-xs text-slate-700 space-y-1.5 leading-relaxed">
                    {pro.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ==========================================
          SECTION 3: EVALUATING ADULTS (Navy #0c264d — Icon-Free 3D Wide Split-Rail Cards)
      ========================================== */}
      <section className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Evaluating Adults
        </h2>

        <ImageWithFallback
          src="/images/autism/autism-diagnosis-WhoCantab-adult-dx.webp"
          alt="Adult in a clinical evaluation setting"
          className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#0c264d] bg-white"
        />

        <p className="mb-8 text-sm text-slate-700 leading-relaxed text-center max-w-3xl mx-auto">
          Adult assessments require clinicians experienced in high-masking presentations, psychiatric overlaps, and retrospective developmental interviews.
        </p>

        {/* 4 Stark White Wide 3D Left-Stripe Specialist Blocks (Zero Inner Icons/Circles per V4 Navy Rule) */}
        <div className="max-w-5xl mx-auto space-y-4">
          {adultProfessionals.map((pro, idx) => {
            const stripeColor = idx % 2 === 0 ? 'bg-[#0c264d]' : 'bg-[#2abcd4]';
            return (
              <div
                key={pro.title}
                className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden"
              >
                <div className={`absolute left-0 top-0 bottom-0 w-1.5 ${stripeColor}`}></div>
                <div className="p-5 sm:p-6 pl-7 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-start">
                  <div className="lg:col-span-4 lg:border-r lg:border-gray-200 lg:pr-5 space-y-1.5">
                    <span className="inline-block text-xs uppercase tracking-wider font-bold text-[#0c264d] bg-[#f4f4f4] border border-[#0c264d]/20 px-2.5 py-0.5 rounded">
                      {pro.credential}
                    </span>
                    <h3 className="text-[#0c264d] font-bold text-base">
                      {pro.title}
                    </h3>
                  </div>

                  <div className="lg:col-span-8 space-y-3">
                    <p className="text-sm text-slate-700 leading-relaxed">
                      {pro.description}
                    </p>
                    <ul className="list-disc ml-5 text-xs text-slate-700 space-y-1.5 leading-relaxed">
                      {pro.bullets.map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ==========================================
          SECTION 4: THE MULTIDISCIPLINARY APPROACH (Cyan #2abcd4 — Wide Blocks with Inverted Square Badges)
      ========================================== */}
      <section className="bg-[#2abcd4]/20 border-2 border-[#2abcd4] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-3 text-2xl text-center">
          The Multidisciplinary Approach
        </h2>
        <p className="mb-8 text-sm text-slate-700 leading-relaxed text-center max-w-3xl mx-auto">
          The most thorough evaluations, particularly for complex cases, involve a team of professionals mapping out a comprehensive support profile:
        </p>

        {/* 4 Wide Horizontal Feature Blocks — Alternating Navy & Cyan Rounded-Square Badges */}
        <div className="max-w-5xl mx-auto space-y-4">
          {teamMembers.map((m, idx) => {
            const Icon = m.icon;
            const isStandard = idx % 2 === 0;
            return (
              <div
                key={m.role}
                className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden"
              >
                <div
                  className={`absolute right-0 top-0 bottom-0 w-1.5 ${
                    isStandard ? 'bg-[#0c264d]' : 'bg-[#2abcd4]'
                  }`}
                ></div>
                <div
                  className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 shadow-sm mt-0.5 ${
                    isStandard
                      ? 'bg-[#0c264d] text-[#2abcd4]'
                      : 'bg-[#2abcd4] text-[#0c264d]'
                  }`}
                >
                  <Icon
                    className={`w-5 h-5 ${
                      isStandard ? 'text-[#2abcd4]' : 'text-[#0c264d]'
                    }`}
                    color={isStandard ? '#2abcd4' : '#0c264d'}
                    strokeWidth={2.25}
                  />
                </div>
                <div className="pr-2 flex-1">
                  <h3 className="text-[#0c264d] font-bold text-base mb-1">
                    {m.role}
                  </h3>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    {m.duty}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ==========================================
          SECTION 5: WHO CANNOT LEGALLY DIAGNOSE AUTISM (Navy #0c264d — Icon-Free 3D Clarification Ledger)
      ========================================== */}
      <section className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Who Cannot Legally Diagnose Autism
        </h2>

        <div className="max-w-5xl mx-auto space-y-4">
          {cannotDiagnose.map((row, idx) => (
            <div
              key={row.label}
              className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden"
            >
              <div
                className={`absolute left-0 top-0 bottom-0 w-1.5 ${
                  idx % 2 === 0 ? 'bg-[#0c264d]' : 'bg-[#2abcd4]'
                }`}
              ></div>
              <div className="p-5 pl-7 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-baseline">
                <div className="md:col-span-5 md:border-r md:border-gray-200 md:pr-5">
                  <span className="block text-xs uppercase tracking-wider font-bold text-[#0c264d]/70 mb-1">
                    Professional / Entity
                  </span>
                  <h3 className="text-[#0c264d] font-bold text-sm">
                    {row.label}
                  </h3>
                </div>
                <div className="md:col-span-7">
                  <span className="block text-xs uppercase tracking-wider font-bold text-[#0c264d]/70 mb-1">
                    Their Role
                  </span>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    {row.note}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ==========================================
          SECTION 6: NAVIGATING THE SYSTEM: FINDING A PROVIDER (Cyan #2abcd4 — Broadsheet Split + Navy Notice Band)
      ========================================== */}
      <section className="bg-[#2abcd4]/20 border-2 border-[#2abcd4] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Navigating the System: Finding a Provider
        </h2>

        <div className="max-w-5xl mx-auto space-y-6">
          {/* Facing Broadsheet Columns: For Children vs. For Adults */}
          <div className="bg-white rounded-xl border border-[#0c264d]/20 shadow-sm p-6 sm:p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[#0c264d]/15">
              {/* For Children */}
              <div className="pb-6 md:pb-0 md:pr-8 space-y-5">
                <div className="border-t-2 border-[#2abcd4] pt-4">
                  <h3 className="text-[#0c264d] font-bold text-lg">
                    For Children
                  </h3>
                </div>

                <div className="space-y-1.5">
                  <h4 className="font-bold text-[#0c264d] text-sm">
                    Start with the Pediatrician
                  </h4>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    They can provide the necessary medical referrals to regional Developmental Pediatricians or autism centers to ensure insurance covers the visit.
                  </p>
                </div>

                <div className="space-y-1.5 pt-3 border-t border-gray-100">
                  <h4 className="font-bold text-[#0c264d] text-sm">
                    State & School Resources
                  </h4>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    For children under 3, contact your state's Early Intervention program. For children 3+, submit a written request for evaluation to your local school district (these are federally mandated and free).
                  </p>
                </div>
              </div>

              {/* For Adults */}
              <div className="pt-6 md:pt-0 md:pl-8 space-y-5">
                <div className="border-t-2 border-[#0c264d] pt-4">
                  <h3 className="text-[#0c264d] font-bold text-lg">
                    For Adults
                  </h3>
                </div>

                <div className="space-y-1.5">
                  <h4 className="font-bold text-[#0c264d] text-sm">
                    Search Neurodiversity Directories
                  </h4>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    Search online therapeutic directories and filter your results specifically for "Autism" and "Adults." Please note that public directories are not formally vetted, so always ask potential providers about their specific training and experience with adult autism assessments.
                  </p>
                </div>

                <div className="space-y-1.5 pt-3 border-t border-gray-100">
                  <h4 className="font-bold text-[#0c264d] text-sm">
                    University Clinics
                  </h4>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    Many major university psychology departments operate training clinics that offer comprehensive adult neuropsychological evaluations on a sliding fee scale.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* High-Contrast Practical Realities Band (Replaces Retired Amber Box) */}
          <div className="bg-[#0c264d] text-white rounded-xl p-6 sm:p-7 shadow-sm">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 divide-y md:divide-y-0 md:divide-x divide-white/20">
              <div className="space-y-2">
                <span className="inline-block bg-[#2abcd4] text-[#0c264d] text-xs uppercase tracking-wider font-bold px-2.5 py-0.5 rounded">
                  Wait Times
                </span>
                <p className="text-sm text-white/95 leading-relaxed">
                  Evaluations at specialized clinics frequently have waitlists ranging from 6 to 18 months. Do not wait to seek an evaluation if you have concerns.
                </p>
              </div>

              <div className="pt-5 md:pt-0 md:pl-6 space-y-2">
                <span className="inline-block bg-[#2abcd4] text-[#0c264d] text-xs uppercase tracking-wider font-bold px-2.5 py-0.5 rounded">
                  Financial Reality
                </span>
                <p className="text-sm text-white/95 leading-relaxed">
                  While pediatric evaluations are often covered by health insurance or provided free by schools, adult evaluations are frequently out-of-network. Private clinical evaluations can range from $1,500 to $5,000 depending on the depth of testing.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BOTTOM BACK BUTTON (Immediately Before References) */}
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
              American Psychiatric Association. (2022). <i>Diagnostic and statistical manual of mental disorders</i> (5th ed., text rev.). American Psychiatric Publishing.
            </li>
            <li>
              Hull, L., et al. (2017). 'Putting on my best normal': Social camouflaging in adults with autism spectrum conditions. <i>Journal of Autism and Developmental Disorders</i>.
            </li>
            <li>
              Lord, C., et al. (2018). Autism spectrum disorder. <i>The Lancet</i>.
            </li>
          </ul>
        </div>
      </div>
    </article>
  );
}