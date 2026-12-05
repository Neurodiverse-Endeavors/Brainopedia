import { ImageWithFallback } from '../../../figma/ImageWithFallback';
import {
  Stethoscope,
  Brain,
  Moon,
  Activity,
  ShieldCheck,
} from 'lucide-react';

interface AutismMedicalManagementProps {
  setCurrentArticle?: (article: string) => void;
}

const medicalTeamRoles = [
  {
    name: 'Developmental-Behavioral Pediatrician or Neurologist',
    tag: 'Pediatric · Neuro',
    subtitle: 'Whole-Child Developmental & Neurological Care',
    stripe: 'bg-[#0c264d]',
    tagClass: 'bg-[#0c264d] text-[#ffd166]',
    summary:
      'Developmental-behavioral pediatricians and neurologists evaluate complex medical intersections alongside autism—including sleep disruptions, motor differences, tics, headaches, and seizure screening. They often act as medical quarterbacks who coordinate testing, school health plans, and subspecialty referrals without attributing every new physical symptom to autism alone.',
  },
  {
    name: 'Autism-Informed Psychiatrist or Psychiatric NP',
    tag: 'Psychiatry',
    subtitle: 'Co-Occurring Mental Health & Medication Management',
    stripe: 'bg-[#ffd166]',
    tagClass: 'bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25',
    summary:
      'Psychiatrists and psychiatric mental health nurse practitioners diagnose and treat co-occurring anxiety, depression, ADHD, OCD, and mood conditions. Autism-informed prescribers distinguish situational sensory burnout from clinical mood disorders and monitor closely for emotional blunting, activation, appetite shifts, and sleep changes.',
  },
  {
    name: 'Gastroenterologist & Sleep Medicine Specialist',
    tag: 'Body Systems',
    subtitle: 'Targeted Evaluation of Gut Comfort & Restorative Sleep',
    stripe: 'bg-[#0c264d]',
    tagClass: 'bg-[#0c264d] text-[#ffd166]',
    summary:
      'Because chronic constipation, reflux, food intolerances, sleep apnea, and circadian rhythm differences occur frequently in autistic children and adults, specialty evaluation can uncover treatable physical discomfort—such as occult constipation, silent reflux, or low iron stores (ferritin)—that directly impacts daytime energy and regulation.',
  },
  {
    name: 'The "Start Low, Go Slow" Prescribing Principle',
    tag: 'Prescribing',
    subtitle: 'Respecting Heightened Autistic Nervous-System Sensitivity',
    citation: '4',
    stripe: 'bg-[#ffd166]',
    tagClass: 'bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25',
    summary:
      'American Academy of Pediatrics clinical guidance notes that autistic individuals frequently show heightened sensitivity to standard medication doses and elevated rates of side effects such as jitteriness, irritability, sedation, or stomach upset. Collaborative prescribers initiate conservative starting doses, adjust one medication at a time, and schedule regular follow-ups to verify whether a prescription continues to improve daily comfort.',
  },
];

export function AutismMedicalManagement({
  setCurrentArticle,
}: AutismMedicalManagementProps) {
  return (
    <article className="space-y-8 text-[#0c264d] font-spartan max-w-full w-full min-w-0">
      {/* ===== PAGE HEADER ===== */}
      <div className="pb-6 border-b-4 border-[#0c264d] mb-10 mt-6 flex flex-col md:flex-row md:items-start justify-between gap-6">
        <h1 className="text-3xl font-normal text-[#0c264d]">
          Medication &amp; Co-Occurring Medical Management
        </h1>
        <button
          type="button"
          onClick={() => setCurrentArticle?.('autism-support-therapies')}
          className="bg-[#ffd166] hover:bg-[#0c264d] text-[#0c264d] hover:text-white font-normal py-3 px-6 rounded-lg transition-colors duration-200 flex items-center gap-2 whitespace-nowrap shrink-0 shadow-sm self-start text-sm"
        >
          <span className="text-xl">←</span>
          Back to Therapies &amp; Treatment
        </button>
      </div>

      {/* ==========================================
          SECTION 1: CORE MEDICAL PRINCIPLES (Navy Outer Card — Icon-Free 3D Accent Cards)
      ========================================== */}
      <section className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Treating Co-Occurring Needs, Not Treating Autism
        </h2>

        <ImageWithFallback
          src="/images/autism/autism-support-medical-management-overview.webp"
          alt="Warm editorial illustration of a collaborative healthcare check-in supporting whole-body comfort"
          className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#0c264d]"
        />

        <p className="text-sm text-slate-700 leading-relaxed text-center mb-8 max-w-3xl mx-auto">
          While no medication treats autism itself, careful medical care plays a vital role in addressing co-occurring conditions that significantly affect comfort and daily functioning—including ADHD, anxiety, depression, sleep disorders, gastrointestinal pain, and epilepsy. Collaborative physicians monitor dosing closely, respecting that autistic nervous systems can show heightened sensitivity to standard medications.
        </p>

        {/* 4 Icon-Free 3D Accent Border Cards (Strict Navy Outer Card Rule — Zero Inner Icons/Dots) */}
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Card 1: Navy Stripe */}
          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="pl-2">
              <h3 className="text-[#0c264d] font-bold text-base mb-1 border-b border-gray-100 pb-1">
                Autism Is Not a Disease to Medicate Away
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed">
                No prescription changes autistic neurology or &ldquo;cures&rdquo; autism. Instead, thoughtful medical care targets distinct, treatable conditions—such as migraine pain, reflux, insomnia, or severe anxiety—so an autistic person has the physical comfort and energy to thrive as themselves.
              </p>
            </div>
          </div>

          {/* Card 2: Gold Stripe */}
          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
            <div className="pl-2">
              <h3 className="text-[#0c264d] font-bold text-base mb-1 border-b border-gray-100 pb-1">
                Investigate Physical Pain Before Labeling Behavior
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed">
                Sudden increases in distress, sleep loss, aggression, or self-injury—especially in nonspeaking or minimally speaking individuals—often point to unvoiced medical pain like dental abscesses, ear infections, constipation, or menstrual cramps. Thorough physical exams should come before psychiatric medications.
              </p>
            </div>
          </div>

          {/* Card 3: Gold Stripe */}
          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
            <div className="pl-2">
              <h3 className="text-[#0c264d] font-bold text-base mb-1 border-b border-gray-100 pb-1">
                Beware &ldquo;Diagnostic Overshadowing&rdquo;
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed">
                Diagnostic overshadowing happens when clinicians dismiss real physical or psychiatric symptoms as &ldquo;just part of being autistic.&rdquo; Autistic children and adults deserve the same thorough diagnostic workups, pain relief, and preventive screenings offered to non-autistic patients.
              </p>
            </div>
          </div>

          {/* Card 4: Navy Stripe */}
          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="pl-2">
              <h3 className="text-[#0c264d] font-bold text-base mb-1 border-b border-gray-100 pb-1">
                Medication Complements, Never Replaces, Support
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed">
                Medication cannot fix an overwhelming classroom, lack of AAC access, or chronic workplace masking. When chosen carefully, medical treatment works alongside sensory accommodations, affirming therapies, and environmental adjustments to improve quality of life.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION 2: COMMON CO-OCCURRING CONDITIONS (Gold Outer Card — Wide Horizontal Blocks)
      ========================================== */}
      <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Common Co-Occurring Conditions &amp; Medical Supports
        </h2>

        <ImageWithFallback
          src="/images/autism/autism-support-medical-management-conditions.webp"
          alt="Editorial illustration representing gut comfort, mental wellbeing, sleep, and neurological care"
          className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#ffd166]"
        />

        <p className="text-sm text-slate-700 leading-relaxed text-center mb-8 max-w-3xl mx-auto">
          Autistic individuals experience several physical and mental health conditions more frequently than the general population. Understanding the most common areas helps families and adults seek proactive, informed care.
        </p>

        {/* Wide Horizontal Feature Blocks — Alternating Navy & Gold Smaller Double-Ring Badges */}
        <div className="max-w-5xl mx-auto space-y-4">
          {/* Condition 1: Standard Badge (Navy + Gold) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="w-10 h-10 rounded-full bg-[#0c264d] text-[#ffd166] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166] mt-0.5">
              <Stethoscope className="w-5 h-5 text-[#ffd166]" color="#ffd166" strokeWidth={2.25} />
            </div>
            <div className="pr-2 flex-1">
              <h3 className="text-[#0c264d] font-bold text-base mb-1">
                Gastrointestinal (GI) Health &amp; Comfort
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed">
                Constipation, gastroesophageal reflux (GERD), chronic abdominal pain, and diarrhea occur frequently alongside autism. Clinical consensus guidelines emphasize that GI discomfort can manifest as sleep disruption, food refusal, pressing on the stomach, or sudden agitation—and warrants standard, evidence-based gastroenterology evaluation rather than unproven restrictive diets.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup>
              </p>
            </div>
          </div>

          {/* Condition 2: Inverted Twin Badge (Gold + Navy) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
            <div className="w-10 h-10 rounded-full bg-[#ffd166] text-[#0c264d] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0c264d] mt-0.5">
              <Brain className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
            </div>
            <div className="pr-2 flex-1">
              <h3 className="text-[#0c264d] font-bold text-base mb-1">
                Co-Occurring ADHD, Anxiety &amp; Mood Conditions
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed">
                Large-scale meta-analytic research reports elevated pooled prevalence of ADHD (28%), anxiety disorders (20%), sleep-wake disorders (13%), and depressive disorders (11%) in autistic populations.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup> Clinicians may trial stimulants or non-stimulants (such as guanfacine or atomoxetine) for ADHD, or SSRIs for anxiety, OCD, and depression—starting conservatively and tracking closely for sensory or behavioral activation.
              </p>
            </div>
          </div>

          {/* Condition 3: Standard Badge (Navy + Gold) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="w-10 h-10 rounded-full bg-[#0c264d] text-[#ffd166] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166] mt-0.5">
              <Moon className="w-5 h-5 text-[#ffd166]" color="#ffd166" strokeWidth={2.25} />
            </div>
            <div className="pr-2 flex-1">
              <h3 className="text-[#0c264d] font-bold text-base mb-1">
                Sleep Disorders &amp; Circadian Support
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed">
                Difficulty falling asleep, frequent night waking, and shifted circadian rhythms are widespread across the lifespan. The American Academy of Neurology practice guideline recommends first ruling out medical disruptors (such as sleep apnea, reflux, or restless legs) and pairing sensory-friendly sleep routines with carefully dosed, pharmaceutical-grade melatonin when environmental strategies alone are not enough.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup>
              </p>
            </div>
          </div>

          {/* Condition 4: Inverted Twin Badge (Gold + Navy) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
            <div className="w-10 h-10 rounded-full bg-[#ffd166] text-[#0c264d] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0c264d] mt-0.5">
              <Activity className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
            </div>
            <div className="pr-2 flex-1">
              <h3 className="text-[#0c264d] font-bold text-base mb-1">
                Epilepsy, Seizures &amp; Neurological Care
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed">
                Autistic people have an elevated likelihood of developing epilepsy, with onset peaks commonly seen both in early childhood and during adolescence. Unexplained staring spells, sudden skill regressions, nocturnal stiffening, or repetitive rhythmic jerking warrant evaluation by a neurologist and targeted anti-seizure treatment when diagnosed.
              </p>
            </div>
          </div>

          {/* Condition 5: Standard Badge (Navy + Gold) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="w-10 h-10 rounded-full bg-[#0c264d] text-[#ffd166] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166] mt-0.5">
              <ShieldCheck className="w-5 h-5 text-[#ffd166]" color="#ffd166" strokeWidth={2.25} />
            </div>
            <div className="pr-2 flex-1">
              <h3 className="text-[#0c264d] font-bold text-base mb-1">
                Severe Agitation &amp; Safety-Risk Context
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed">
                Risperidone and aripiprazole are FDA-approved specifically for severe irritability associated with autism—such as intense aggression or severe self-injury that threatens physical safety.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">4</sup> Affirming clinical practice reserves these medications for clear safety needs only after ruling out medical pain, communication barriers, and sensory overload, paired with proactive metabolic and side-effect monitoring.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION 3: CARE TEAM & PRESCRIBING (Navy Outer Card — Icon-Free Split-Rail 3D Cards)
      ========================================== */}
      <section className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Building a Collaborative Medical Team
        </h2>

        <ImageWithFallback
          src="/images/autism/autism-support-medical-management-team.webp"
          alt="Diagrammatic illustration showing medical specialists collaborating around an autistic patient"
          className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#0c264d]"
        />

        <p className="text-sm text-slate-700 leading-relaxed text-center mb-8 max-w-3xl mx-auto">
          Co-occurring medical care often involves more than one clinic. Knowing which specialists evaluate which systems—and what thoughtful prescribing looks like—helps families and autistic adults build coordinated, respectful care.
        </p>

        {/* Icon-Free Split-Rail Dossier (4 / 8 Layout inside Navy Outer Card — Zero Icons, Circles, or Dots) */}
        <div className="max-w-5xl mx-auto space-y-4">
          {medicalTeamRoles.map((role) => (
            <div
              key={role.name}
              className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-gray-200"
            >
              <div className={`absolute left-0 top-0 bottom-0 w-1.5 ${role.stripe}`}></div>
              <div className="lg:col-span-4 min-w-0 bg-[#f4f4f4]/70 p-5 pl-6 flex flex-col justify-center gap-2">
                <span
                  className={`${role.tagClass} text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0 self-start`}
                >
                  {role.tag}
                </span>
                <h3 className="text-[#0c264d] font-bold text-base">
                  {role.name}
                  {role.citation && (
                    <sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">
                      {role.citation}
                    </sup>
                  )}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">{role.subtitle}</p>
              </div>
              <div className="lg:col-span-8 min-w-0 p-5 flex items-center">
                <p className="text-sm text-slate-700 leading-relaxed">{role.summary}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ==========================================
          SECTION 4: SELF-ADVOCACY & CLINIC ACCOMMODATIONS (Gold Outer Card — Broadsheet Monograph)
      ========================================== */}
      <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Advocating in Medical Settings &amp; Evaluating Safety
        </h2>

        <ImageWithFallback
          src="/images/autism/autism-support-medical-management-advocacy.webp"
          alt="Illustration of a calm, sensory-friendly doctor visit with clear written communication supports"
          className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#ffd166]"
        />

        <p className="text-sm text-slate-700 leading-relaxed text-center mb-8 max-w-3xl mx-auto">
          Bright fluorescent waiting rooms, rushed verbal questions, and sensory-heavy physical exams can make healthcare appointments overwhelming. Bringing clear questions and requesting practical clinic accommodations supports both diagnostic accuracy and emotional safety.
        </p>

        {/* Broadsheet Monograph 2-Column Ledger */}
        <div className="max-w-5xl mx-auto bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden mb-5">
          <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-gray-200">
            {/* Left Column: Questions for Your Prescriber */}
            <div className="p-6 border-t-2 border-[#0c264d] min-w-0">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4 pb-2 border-b border-gray-100">
                <h3 className="text-[#0c264d] font-bold text-base">
                  Questions for Your Prescriber
                </h3>
                <span className="bg-[#0c264d] text-[#ffd166] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                  Appointments
                </span>
              </div>
              <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2.5 leading-relaxed">
                <li>
                  <strong className="text-[#0c264d]">Specific Target:</strong> Which exact co-occurring symptom are we targeting, and how will we measure whether daily comfort genuinely improves?
                </li>
                <li>
                  <strong className="text-[#0c264d]">Dosing &amp; Form:</strong> Can we start with a conservative dose, and are liquid, chewable, or sprinkle options available if swallowing pills is hard?
                </li>
                <li>
                  <strong className="text-[#0c264d]">Side-Effect Plan:</strong> Which early side effects should prompt a call right away, and what routine labs or vital checks will we track?
                </li>
                <li>
                  <strong className="text-[#0c264d]">Tapering Safely:</strong> Stopping prescribed psychiatric or anti-seizure medications abruptly can trigger withdrawal or rebound symptoms; ask upfront how safe adjustments or tapering work if a medication is not a good fit.
                </li>
              </ul>
            </div>

            {/* Right Column: Sensory & Communication Accommodations */}
            <div className="p-6 border-t-2 border-[#ffd166] min-w-0">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4 pb-2 border-b border-gray-100">
                <h3 className="text-[#0c264d] font-bold text-base">
                  Sensory &amp; Clinic Accommodations
                </h3>
                <span className="bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                  Clinic Access
                </span>
              </div>
              <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2.5 leading-relaxed">
                <li>
                  <strong className="text-[#0c264d]">Waiting Room Alternatives:</strong> Ask for the first appointment of the day, waiting in the car until an exam room is open, or dimming overhead exam-room lights.
                </li>
                <li>
                  <strong className="text-[#0c264d]">Written &amp; AAC Support:</strong> Bring a one-page health summary, symptom timeline, or pain scale in writing, and ask clinicians to write down dosing steps clearly.
                </li>
                <li>
                  <strong className="text-[#0c264d]">Narrating Touch:</strong> Request that providers explain each step before touching, warm stethoscopes or hands when possible, and honor pauses during blood draws or exams.
                </li>
                <li>
                  <strong className="text-[#0c264d]">Pain-Assessment Tools:</strong> Because interoception and facial expressions can differ, ask clinicians not to assume calm posture or flat affect means low physical pain.
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bare Open High-Contrast Icon Callout — Separating Evidence-Based Care From Unproven Cures */}
        <div className="max-w-5xl mx-auto bg-white p-5 rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
          <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
          <div className="pl-2 flex flex-col sm:flex-row items-start justify-between gap-5">
            <div className="flex flex-col sm:flex-row items-start gap-4 flex-1">
              <ShieldCheck
                className="w-6 h-6 text-[#0c264d] shrink-0 mt-0.5"
                color="#0c264d"
                strokeWidth={2.25}
              />
              <div className="flex-1">
                <h3 className="text-[#0c264d] font-bold text-base mb-1">
                  Evidence-Based Medicine vs. Unproven &ldquo;Cure&rdquo; Claims
                </h3>
                <p className="text-sm text-slate-700 leading-relaxed">
                  Evidence-based medical management focuses on diagnosed co-occurring conditions with transparent risk-benefit monitoring. Be cautious of clinics selling expensive, unproven &ldquo;autism recovery&rdquo; protocols—such as chelation, bleach/MMS, or unverified supplement stacks—and review over-the-counter supplements with your prescribing clinician to prevent unsafe interactions.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setCurrentArticle?.('autism-biomedical-tiers')}
              className="bg-[#ffd166] hover:bg-[#0c264d] text-[#0c264d] hover:text-white font-normal py-3 px-5 rounded-lg transition-colors duration-200 whitespace-nowrap shrink-0 shadow-sm text-sm self-start sm:self-center"
            >
              View Evidence Tiers
            </button>
          </div>
        </div>
      </section>

      {/* --- BOTTOM BACK BUTTON --- */}
      <div className="mt-8 mb-12 flex justify-end w-full clear-both">
        <button
          type="button"
          onClick={() => setCurrentArticle?.('autism-support-therapies')}
          className="bg-[#ffd166] hover:bg-[#0c264d] text-[#0c264d] hover:text-white font-normal py-3 px-6 rounded-lg transition-colors duration-200 flex items-center gap-2 whitespace-nowrap shrink-0 shadow-sm text-sm"
        >
          <span className="text-xl">←</span>
          Back to Therapies &amp; Treatment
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
            <p>1. Buie, T., Campbell, D. B., Fuchs, G. J., et al. (2010). Evaluation, diagnosis, and treatment of gastrointestinal disorders in individuals with ASDs: A consensus report. <i>Pediatrics</i>, 125(Suppl 1), S1–S18.</p>
            <p>2. Lai, M.-C., et al. (2019). Prevalence of co-occurring mental health diagnoses in the autism population: A systematic review and meta-analysis. <i>The Lancet Psychiatry</i>, 6(10), 819–829.</p>
            <p>3. Buckley, A. W., Hirtz, D., Oskoui, M., et al. (2020). Practice guideline: Treatment for insomnia and disrupted sleep behavior in children and adolescents with autism spectrum disorder. <i>Neurology</i>, 94(9), 392–404.</p>
            <p>4. Hyman, S. L., Levy, S. E., &amp; Myers, S. M. (2020). Identification, Evaluation, and Management of Children With Autism Spectrum Disorder. <i>Pediatrics</i>, 145(1), e20193447.</p>
          </div>
        </div>

        {/* BACKGROUND SOURCES: CYAN */}
        <div>
          <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
            Background Sources
          </h4>
          <ul className="list-none text-xs space-y-3 text-slate-600 leading-relaxed p-0 m-0" style={{ textIndent: 0 }}>
            <li>Academic Autism Spectrum Partnership in Research and Education (AASPIRE). Healthcare Toolkit for Autistic Adults and Primary Care Providers.</li>
            <li>Autistic Self Advocacy Network (ASAN). Navigating Healthcare and Therapy Options.</li>
            <li>National Institute for Health and Care Excellence (NICE). Autism Spectrum Disorder in Adults and Under 19s: Support and Management Guidelines.</li>
          </ul>
        </div>
      </div>
    </article>
  );
}