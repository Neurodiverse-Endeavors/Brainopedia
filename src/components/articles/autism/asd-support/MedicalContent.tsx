import { ImageWithFallback } from '../../../figma/ImageWithFallback';
import {
  Pill,
  AlertTriangle,
  ShieldAlert,
  Activity,
  FlaskConical,
  MessageSquare,
  Headphones,
  Stethoscope,
  CalendarCheck,
} from 'lucide-react';

interface MedicalContentProps {
  setCurrentArticle?: (article: string) => void;
}

export function MedicalContent({ setCurrentArticle }: MedicalContentProps) {
  return (
    <article className="space-y-8 text-[#0c264d] font-spartan w-full max-w-full min-w-0">
      <style>
        {`
          .medication-table td { padding: 0.35rem 0.5rem !important; font-size: 0.75rem; line-height: 1.3; }
          .medication-table th { padding: 0.5rem !important; }
        `}
      </style>

      {/* ==========================================
          SECTION 1: MEDICAL MANAGEMENT & MEDICATIONS (Dark Cyan #0A9DC4 + Navy #0c264d)
      ========================================== */}
      <div className="bg-[#0A9DC4]/15 border-2 border-[#0A9DC4] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Medical Management
        </h2>

        {/* Preserved Oversized Graphic (> w-96) */}
        <ImageWithFallback
          src="/images/autism/autism-support-MMtab-5guys.webp"
          alt="5 stick figures representing support of 5 different co-occurring conditions"
          className="block mx-auto w-full max-w-[550px] h-auto mb-6 rounded-lg shadow-sm border border-[#0A9DC4]"
        />

        {/* Role of Medication & Hidden Pain Warning */}
        <div className="space-y-4 max-w-5xl mx-auto mb-6">
          {/* Standard Big Circle Badge (Navy + Dark Cyan) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="w-12 h-12 rounded-full bg-[#0c264d] text-white flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0A9DC4]">
              <Pill className="w-6 h-6" />
            </div>
            <div className="pr-2 flex-1">
              <h3 className="text-[#0c264d] font-bold text-base mb-1">
                The Role of Medication
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed">
                It is critical to understand that there is no medication that treats or "cures" autism itself. Rather, psychiatric and behavioral medications are prescribed strictly to manage <strong>symptoms</strong> (such as severe aggression, anxiety, or hyperactivity) that co-occur with the autistic neurotype.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup>
              </p>
            </div>
          </div>

          {/* Inverted Big Rounded Square Alert Badge (Dark Cyan + Navy) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl  shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
            <div className="w-12 h-12 rounded-lg bg-[#0A9DC4] text-white flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0c264d]">
              <AlertTriangle className="w-6 h-6" />
            </div>
            <div className="pr-2 flex-1">
              <h3 className="text-[#0c264d] font-bold text-sm mb-1">
                Rule Out Hidden Physical Pain First
              </h3>
              <p className="text-xs text-[#0c264d] font-bold leading-relaxed">
                Because these medications only suppress behavioral symptoms, they can sometimes mask underlying physiological issues. A child exhibiting sudden, severe dysregulation may actually be experiencing untreated gastrointestinal pain, dental issues, or metabolic distress. Always ensure a full physical medical workup is completed to rule out hidden pain before relying solely on psychiatric medication to manage "behavior."
              </p>
            </div>
          </div>

          {/* Wide Notice Card — Naked Bare Icon (No Shape) */}
          <div className="flex flex-col sm:flex-row items-start gap-3 p-4 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <ShieldAlert className="w-6 h-6 text-[#0c264d] shrink-0 mt-0.5 ml-2" />
            <p className="text-xs text-slate-700 leading-relaxed">
              <strong className="text-[#0c264d]">Important:</strong> All prescription and over-the-counter medications should only be used under the guidance and recommendations of a qualified medical professional. This information is for educational purposes only.
            </p>
          </div>
        </div>

        {/* TABLE 1: BEHAVIOR/PSYCH MEDICATIONS */}
        <div className="grid grid-cols-1 min-w-0 w-full mb-5">
          <div className="w-full overflow-x-auto pb-2">
            <table className="medication-table w-full min-w-[700px] table-fixed border-2 border-[#0c264d] rounded-lg text-sm bg-white shadow-sm">
              <thead>
                <tr className="bg-[#0c264d] text-white">
                  <th className="text-left border-r border-white/20 text-xs w-[14%]">Medication</th>
                  <th className="text-left border-r border-white/20 text-xs w-[14%]">Class</th>
                  <th className="text-left border-r border-white/20 text-xs w-[12%]">FDA Status</th>
                  <th className="text-left border-r border-white/20 text-xs w-[15%]">Target Symptoms</th>
                  <th className="text-left border-r border-white/20 text-xs w-[28%]">Warnings & Side Effects</th>
                  <th className="text-left text-xs w-[17%]">Notes</th>
                </tr>
              </thead>
              <tbody>
                {/* BEHAVIOR */}
                <tr className="bg-[#0A9DC4]">
                  <td colSpan={6} className="p-2 font-bold text-white tracking-wide">
                    BEHAVIOR (Irritability, Aggression, Self-Injury)
                  </td>
                </tr>
                <tr className="bg-white border-b border-[#0A9DC4]/40">
                  <td className="p-3 border-r border-gray-300">
                    <strong>Risperidone</strong>
                    <br />
                    (Risperdal)
                  </td>
                  <td className="p-3 border-r border-gray-300">Atypical Antipsychotic</td>
                  <td className="p-3 border-r border-gray-300">
                    <span className="inline-block bg-[#0c264d] text-white px-2 py-0.5 rounded text-[10px] font-bold">
                      FDA Approved
                    </span>
                  </td>
                  <td className="p-3 border-r border-gray-300">Irritability, aggression, self-injury, tantrums</td>
                  <td className="p-3 border-r border-gray-300">
                    Significant weight gain, increased appetite, metabolic syndrome, elevated prolactin, sedation, extrapyramidal symptoms (EPS), tardive dyskinesia risk
                  </td>
                  <td className="p-3">
                    Ages 5-16; monitor weight gain, metabolic effects
                    <sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup>
                  </td>
                </tr>
                <tr className="bg-[#f4f4f4]/60 border-b border-[#0A9DC4]/40">
                  <td className="p-3 border-r border-gray-300">
                    <strong>Aripiprazole</strong>
                    <br />
                    (Abilify)
                  </td>
                  <td className="p-3 border-r border-gray-300">Atypical Antipsychotic</td>
                  <td className="p-3 border-r border-gray-300">
                    <span className="inline-block bg-[#0c264d] text-white px-2 py-0.5 rounded text-[10px] font-bold">
                      FDA Approved
                    </span>
                  </td>
                  <td className="p-3 border-r border-gray-300">Irritability, aggression, self-injury</td>
                  <td className="p-3 border-r border-gray-300">
                    Weight gain, sedation, drooling, tremor, akathisia (restlessness), potential metabolic effects, tardive dyskinesia risk
                  </td>
                  <td className="p-3">
                    Ages 6-17; less weight gain than risperidone
                    <sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup>
                  </td>
                </tr>

                {/* ATTENTION & IMPULSIVITY */}
                <tr className="bg-[#0A9DC4]">
                  <td colSpan={6} className="p-2 font-bold text-white tracking-wide">
                    ATTENTION & IMPULSIVITY (ADHD Symptoms)
                  </td>
                </tr>
                <tr className="bg-white border-b border-[#0A9DC4]/40">
                  <td className="p-3 border-r border-gray-300">
                    <strong>Methylphenidate</strong>
                    <br />
                    (Ritalin, Concerta)
                  </td>
                  <td className="p-3 border-r border-gray-300">Stimulant</td>
                  <td className="p-3 border-r border-gray-300">
                    <span className="inline-block bg-[#0A9DC4]/15 text-[#0c264d] border border-[#0A9DC4]/40 px-2 py-0.5 rounded text-[10px] font-bold">
                      Off-Label
                    </span>
                  </td>
                  <td className="p-3 border-r border-gray-300">Hyperactivity, inattention, impulsivity</td>
                  <td className="p-3 border-r border-gray-300">
                    Decreased appetite, weight loss, insomnia, irritability/emotional lability, increased heart rate/blood pressure, potential for tics
                  </td>
                  <td className="p-3">
                    Effective for co-occurring ADHD; monitor for increased irritability
                    <sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup>
                  </td>
                </tr>
                <tr className="bg-[#f4f4f4]/60 border-b border-[#0A9DC4]/40">
                  <td className="p-3 border-r border-gray-300">
                    <strong>Amphetamine salts</strong>
                    <br />
                    (Adderall)
                  </td>
                  <td className="p-3 border-r border-gray-300">Stimulant</td>
                  <td className="p-3 border-r border-gray-300">
                    <span className="inline-block bg-[#0A9DC4]/15 text-[#0c264d] border border-[#0A9DC4]/40 px-2 py-0.5 rounded text-[10px] font-bold">
                      Off-Label
                    </span>
                  </td>
                  <td className="p-3 border-r border-gray-300">Hyperactivity, inattention</td>
                  <td className="p-3 border-r border-gray-300">
                    Appetite suppression, weight loss, insomnia, irritability, cardiovascular effects, anxiety, potential for abuse
                  </td>
                  <td className="p-3">
                    For ADHD symptoms; may reduce appetite
                    <sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup>
                  </td>
                </tr>
                <tr className="bg-white border-b border-[#0A9DC4]/40">
                  <td className="p-3 border-r border-gray-300">
                    <strong>Atomoxetine</strong>
                    <br />
                    (Strattera)
                  </td>
                  <td className="p-3 border-r border-gray-300">Non-Stimulant</td>
                  <td className="p-3 border-r border-gray-300">
                    <span className="inline-block bg-[#0A9DC4]/15 text-[#0c264d] border border-[#0A9DC4]/40 px-2 py-0.5 rounded text-[10px] font-bold">
                      Off-Label
                    </span>
                  </td>
                  <td className="p-3 border-r border-gray-300">Hyperactivity, inattention</td>
                  <td className="p-3 border-r border-gray-300">
                    Nausea, decreased appetite, fatigue, mood changes, increased heart rate, suicidal ideation warning in children
                  </td>
                  <td className="p-3">
                    Alternative to stimulants; takes weeks to work
                    <sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup>
                  </td>
                </tr>
                <tr className="bg-[#f4f4f4]/60 border-b border-[#0A9DC4]/40">
                  <td className="p-3 border-r border-gray-300">
                    <strong>Guanfacine</strong>
                    <br />
                    (Intuniv)
                  </td>
                  <td className="p-3 border-r border-gray-300">Alpha-2 Agonist</td>
                  <td className="p-3 border-r border-gray-300">
                    <span className="inline-block bg-[#0A9DC4]/15 text-[#0c264d] border border-[#0A9DC4]/40 px-2 py-0.5 rounded text-[10px] font-bold">
                      Off-Label
                    </span>
                  </td>
                  <td className="p-3 border-r border-gray-300">Hyperactivity, impulsivity</td>
                  <td className="p-3 border-r border-gray-300">
                    Sedation, fatigue, low blood pressure, dizziness, headache; do not stop abruptly
                  </td>
                  <td className="p-3">
                    May help with emotional regulation
                    <sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup>
                  </td>
                </tr>

                {/* MOOD */}
                <tr className="bg-[#0A9DC4]">
                  <td colSpan={6} className="p-2 font-bold text-white tracking-wide">
                    MOOD (Anxiety, OCD, Depression)
                  </td>
                </tr>
                <tr className="bg-white border-b border-[#0A9DC4]/40">
                  <td className="p-3 border-r border-gray-300">
                    <strong>Sertraline</strong>
                    <br />
                    (Zoloft)
                  </td>
                  <td className="p-3 border-r border-gray-300">SSRI</td>
                  <td className="p-3 border-r border-gray-300">
                    <span className="inline-block bg-[#0A9DC4]/15 text-[#0c264d] border border-[#0A9DC4]/40 px-2 py-0.5 rounded text-[10px] font-bold">
                      Off-Label
                    </span>
                  </td>
                  <td className="p-3 border-r border-gray-300">Anxiety, OCD, depression</td>
                  <td className="p-3 border-r border-gray-300">
                    Nausea, diarrhea, insomnia, activation/restlessness, behavioral disinhibition, suicidal ideation warning in youth
                  </td>
                  <td className="p-3">
                    Monitor for activation/behavioral side effects
                    <sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">4</sup>
                  </td>
                </tr>
                <tr className="bg-[#f4f4f4]/60 border-b border-[#0A9DC4]/40">
                  <td className="p-3 border-r border-gray-300">
                    <strong>Fluoxetine</strong>
                    <br />
                    (Prozac)
                  </td>
                  <td className="p-3 border-r border-gray-300">SSRI</td>
                  <td className="p-3 border-r border-gray-300">
                    <span className="inline-block bg-[#0A9DC4]/15 text-[#0c264d] border border-[#0A9DC4]/40 px-2 py-0.5 rounded text-[10px] font-bold">
                      Off-Label
                    </span>
                  </td>
                  <td className="p-3 border-r border-gray-300">Anxiety, OCD, depression</td>
                  <td className="p-3 border-r border-gray-300">
                    Autistic individuals may have heightened sensitivity: activation, agitation, insomnia, GI upset
                  </td>
                  <td className="p-3">
                    Mixed evidence; sensitive to side effects
                    <sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">4</sup>
                  </td>
                </tr>

                {/* SLEEP & SEIZURES */}
                <tr className="bg-[#0A9DC4]">
                  <td colSpan={6} className="p-2 font-bold text-white tracking-wide">
                    SLEEP & EPILEPSY
                  </td>
                </tr>
                <tr className="bg-white border-b border-[#0A9DC4]/40">
                  <td className="p-3 border-r border-gray-300">
                    <strong>Melatonin</strong>
                  </td>
                  <td className="p-3 border-r border-gray-300">Hormone</td>
                  <td className="p-3 border-r border-gray-300">
                    <span className="inline-block bg-[#0A9DC4]/15 text-[#0c264d] border border-[#0A9DC4]/40 px-2 py-0.5 rounded text-[10px] font-bold">
                      Off-Label
                    </span>
                  </td>
                  <td className="p-3 border-r border-gray-300">Sleep onset insomnia</td>
                  <td className="p-3 border-r border-gray-300">
                    Generally safe; mild drowsiness; not FDA regulated
                  </td>
                  <td className="p-3">
                    First-line for sleep; well-studied
                    <sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">5</sup>
                  </td>
                </tr>
                <tr className="bg-[#f4f4f4]/60">
                  <td className="p-3 border-r border-gray-300">
                    <strong>Levetiracetam</strong>
                    <br />
                    (Keppra)
                  </td>
                  <td className="p-3 border-r border-gray-300">Anticonvulsant</td>
                  <td className="p-3 border-r border-gray-300">
                    <span className="inline-block bg-[#0A9DC4]/15 text-[#0c264d] border border-[#0A9DC4]/40 px-2 py-0.5 rounded text-[10px] font-bold">
                      Off-Label
                    </span>
                  </td>
                  <td className="p-3 border-r border-gray-300">Seizures</td>
                  <td className="p-3 border-r border-gray-300">
                    Behavioral changes (irritability, aggression), fatigue
                  </td>
                  <td className="p-3">
                    For epilepsy; generally well-tolerated
                    <sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">6</sup>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Start Low, Go Slow Callout — Small Inverted Circle Badge */}
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-start gap-4 p-4 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
          <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
          <div className="w-10 h-10 rounded-full bg-[#0A9DC4] text-white flex items-center justify-center shrink-0 shadow-sm">
            <Activity className="w-5 h-5" />
          </div>
          <p className="text-xs text-slate-700 leading-relaxed pr-2">
            <strong className="text-[#0c264d]">Important:</strong> Autistic individuals may be more sensitive to medication side effects. Start low, go slow, and monitor carefully.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">7</sup> Always work with a qualified healthcare provider who understands autism when considering medication.
          </p>
        </div>
      </div>

      {/* ==========================================
          SECTION 2: CRUCIAL GI CONSIDERATIONS & MANAGEMENT (Navy — Icon-Free 3D Accent Cards)
      ========================================== */}
      <div className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Crucial GI Considerations
        </h2>

        {/* 6 Icon-Free 3D Accent Border Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-5xl mx-auto mb-8">
          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="pl-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-1 border-b border-gray-100 pb-1">
                Behavior as Communication
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                Nonverbal children may show sudden behavioral changes (aggression, self-injury) as the <i>only</i> sign of severe GI distress.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">8</sup>
              </p>
            </div>
          </div>

          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
            <div className="pl-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-1 border-b border-gray-100 pb-1">
                Rule Out the Root
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                Celiac disease, severe food allergies, and inflammatory bowel disease (IBD) must be actively evaluated by a specialist.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">9</sup>
              </p>
            </div>
          </div>

          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
            <div className="pl-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-1 border-b border-gray-100 pb-1">
                Medication Side Effects
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                Many psychotropic and behavioral medications actively worsen or outright cause severe constipation.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">9</sup>
              </p>
            </div>
          </div>

          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="pl-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-1 border-b border-gray-100 pb-1">
                Hydration is Key
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                Ensure adequate fluid intake, especially when utilizing fiber supplements or osmotic laxatives to prevent blockages.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">9</sup>
              </p>
            </div>
          </div>

          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="pl-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-1 border-b border-gray-100 pb-1">
                Dietary Modifications
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                Address extreme food selectivity, actively identify physiological trigger foods, and safely increase fiber.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">9</sup>
              </p>
            </div>
          </div>

          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
            <div className="pl-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-1 border-b border-gray-100 pb-1">
                Toileting Trauma
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                Address sensory aversions, fear of the physical toilet, or a lack of interoceptive awareness (not feeling the urge to go).<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">9</sup>
              </p>
            </div>
          </div>
        </div>

        {/* TABLE 2: COMMON GI MANAGEMENT */}
        <h3 className="text-[#0c264d] font-bold mb-4 text-lg text-center">
          Common GI Management
        </h3>

        <div className="grid grid-cols-1 min-w-0 w-full">
          <div className="w-full overflow-x-auto pb-2">
            <table className="medication-table w-full min-w-[700px] table-fixed border-2 border-[#0c264d] rounded-lg text-sm bg-white shadow-sm">
              <thead>
                <tr className="bg-[#0c264d] text-white">
                  <th className="text-left border-r border-white/20 text-xs w-[16%]">Medication/Supplement</th>
                  <th className="text-left border-r border-white/20 text-xs w-[14%]">Type</th>
                  <th className="text-left border-r border-white/20 text-xs w-[10%]">Status</th>
                  <th className="text-left border-r border-white/20 text-xs w-[15%]">Indication</th>
                  <th className="text-left border-r border-white/20 text-xs w-[28%]">Warnings & Side Effects</th>
                  <th className="text-left text-xs w-[17%]">Notes & Considerations</th>
                </tr>
              </thead>
              <tbody>
                {/* Constipation */}
                <tr className="bg-[#0A9DC4]">
                  <td colSpan={6} className="p-2 font-bold text-white tracking-wide">
                    CONSTIPATION (Most Common GI Issue in Autism)
                  </td>
                </tr>
                <tr className="bg-white border-b border-[#0A9DC4]/40">
                  <td className="p-3 border-r border-gray-300">
                    <strong>Polyethylene glycol 3350</strong>
                    <br />
                    (MiraLAX, GlycoLax)
                  </td>
                  <td className="p-3 border-r border-gray-300">Osmotic Laxative</td>
                  <td className="p-3 border-r border-gray-300">
                    <span className="inline-block bg-[#f4f4f4] text-[#0c264d] border border-[#0c264d]/25 px-2 py-0.5 rounded text-[10px] font-bold">
                      OTC
                    </span>
                  </td>
                  <td className="p-3 border-r border-gray-300">Chronic constipation</td>
                  <td className="p-3 border-r border-gray-300">
                    Bloating, gas, nausea; electrolyte imbalance with prolonged use
                  </td>
                  <td className="p-3">
                    First-line treatment; tasteless powder mixes in liquids
                    <sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">9</sup>
                  </td>
                </tr>
                <tr className="bg-[#f4f4f4]/60 border-b border-[#0A9DC4]/40">
                  <td className="p-3 border-r border-gray-300">
                    <strong>Senna</strong>
                    <br />
                    (Senokot, Ex-Lax)
                  </td>
                  <td className="p-3 border-r border-gray-300">Stimulant Laxative</td>
                  <td className="p-3 border-r border-gray-300">
                    <span className="inline-block bg-[#f4f4f4] text-[#0c264d] border border-[#0c264d]/25 px-2 py-0.5 rounded text-[10px] font-bold">
                      OTC
                    </span>
                  </td>
                  <td className="p-3 border-r border-gray-300">Occasional constipation</td>
                  <td className="p-3 border-r border-gray-300">
                    Abdominal cramping; long-term use can cause dependency or "lazy bowel"
                  </td>
                  <td className="p-3">
                    Short-term use only; not for chronic use
                    <sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">9</sup>
                  </td>
                </tr>

                {/* Reflux */}
                <tr className="bg-[#0A9DC4]">
                  <td colSpan={6} className="p-2 font-bold text-white tracking-wide">
                    REFLUX & GERD
                  </td>
                </tr>
                <tr className="bg-white">
                  <td className="p-3 border-r border-gray-300">
                    <strong>Omeprazole</strong>
                    <br />
                    (Prilosec)
                  </td>
                  <td className="p-3 border-r border-gray-300">Proton Pump Inhibitor (PPI)</td>
                  <td className="p-3 border-r border-gray-300">
                    <span className="inline-block bg-[#f4f4f4] text-[#0c264d] border border-[#0c264d]/25 px-2 py-0.5 rounded text-[10px] font-bold">
                      OTC
                    </span>
                  </td>
                  <td className="p-3 border-r border-gray-300">GERD, heartburn</td>
                  <td className="p-3 border-r border-gray-300">
                    Long-term: decreased calcium absorption, B12 deficiency
                  </td>
                  <td className="p-3">
                    Most effective for acid suppression
                    <sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">9</sup>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* ==========================================
          SECTION 3: DRUG-INDUCED NUTRIENT DEPLETION (Dark Cyan #0A9DC4)
      ========================================== */}
      <div className="bg-[#0A9DC4]/15 border-2 border-[#0A9DC4] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          The Physiological Cost: Nutrient Depletion
        </h2>

        {/* Why This Matters — High-Contrast Wide Card with Big Double-Ring Badge */}
        <div className="max-w-5xl mx-auto mb-6 flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border-2 border-[#0c264d] shadow-sm relative overflow-hidden">
          <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
          <div className="w-12 h-12 rounded-full bg-[#0c264d] text-white flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0A9DC4]">
            <FlaskConical className="w-6 h-6" />
          </div>
          <div className="pr-2 flex-1">
            <h3 className="text-[#0c264d] font-bold text-sm mb-1">Why This Matters</h3>
            <p className="text-xs text-slate-700 leading-relaxed">
              Psychiatric and gastrointestinal medications commonly deplete essential micronutrients and alter metabolic pathways. For an autistic individual with a highly sensitive nervous system, these chemical depletions can inadvertently worsen sensory vulnerabilities, trigger panic, and fuel emotional dysregulation.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">10</sup>
            </p>
          </div>
        </div>

        {/* TABLE 3: DRUG-INDUCED NUTRIENT DEPLETION */}
        <div className="grid grid-cols-1 min-w-0 w-full">
          <div className="w-full overflow-x-auto pb-2">
            <table className="medication-table w-full min-w-[700px] table-fixed border-2 border-[#0c264d] rounded-lg text-sm bg-white shadow-sm">
              <thead>
                <tr className="bg-[#0c264d] text-white">
                  <th className="text-left border-r border-white/20 text-xs w-[18%]">Medication Class</th>
                  <th className="text-left border-r border-white/20 text-xs w-[22%]">Primary Depletions</th>
                  <th className="text-left text-xs w-[60%]">Physiological Impact on the Autistic Profile</th>
                </tr>
              </thead>
              <tbody>
                <tr className="bg-white border-b border-[#0A9DC4]/40">
                  <td className="p-3 border-r border-gray-200">
                    <strong>Atypical Antipsychotics</strong>
                    <br />
                    (Risperidone, Abilify)
                  </td>
                  <td className="p-3 border-r border-gray-200 text-[#0A9DC4] font-bold">CoQ10, B-Vitamins</td>
                  <td className="p-3 text-slate-700">
                    Aggressively alters glucose metabolism. Frequently elevates prolactin, disrupting the entire endocrine system. Metabolic shifts often alter the gut microbiome, exacerbating existing gastrointestinal pain.
                  </td>
                </tr>
                <tr className="bg-[#f4f4f4]/60 border-b border-[#0A9DC4]/40">
                  <td className="p-3 border-r border-gray-200">
                    <strong>Stimulants</strong>
                    <br />
                    (Ritalin, Adderall)
                  </td>
                  <td className="p-3 border-r border-gray-200 text-[#0c264d] font-bold">Magnesium, Zinc</td>
                  <td className="p-3 text-slate-700">
                    Magnesium is the nervous system's primary relaxation mineral; its depletion actively worsens sensory overload, muscle tension, and anxiety. Appetite suppression leads to generalized macronutrient and micronutrient starvation.
                  </td>
                </tr>
                <tr className="bg-white border-b border-[#0A9DC4]/40">
                  <td className="p-3 border-r border-gray-200">
                    <strong>SSRIs</strong>
                    <br />
                    (Sertraline, Prozac)
                  </td>
                  <td className="p-3 border-r border-gray-200 text-[#0A9DC4] font-bold">Melatonin, Sodium</td>
                  <td className="p-3 text-slate-700">
                    Depleting melatonin paradoxically worsens severe sleep-onset insomnia. Because 90% of serotonin is produced in the gut, SSRIs actively alter gut motility, frequently triggering diarrhea, nausea, or severe constipation.
                  </td>
                </tr>
                <tr className="bg-[#f4f4f4]/60 border-b border-[#0A9DC4]/40">
                  <td className="p-3 border-r border-gray-200">
                    <strong>Anticonvulsants</strong>
                    <br />
                    (Keppra)
                  </td>
                  <td className="p-3 border-r border-gray-200 text-[#0c264d] font-bold">
                    Vitamin B6, Folate (B9), Vitamin D
                  </td>
                  <td className="p-3 text-slate-700">
                    Vitamin B6 depletion is a primary biochemical driver of the severe irritability, aggression, and behavioral changes (colloquially known as "Kepprage") frequently associated with this specific drug.
                  </td>
                </tr>
                <tr className="bg-white border-b border-[#0A9DC4]/40">
                  <td className="p-3 border-r border-gray-200">
                    <strong>Proton Pump Inhibitors</strong>
                    <br />
                    (Omeprazole)
                  </td>
                  <td className="p-3 border-r border-gray-200 text-[#0A9DC4] font-bold">
                    Vitamin B12, Magnesium, Iron, Zinc
                  </td>
                  <td className="p-3 text-slate-700">
                    Low B12 and iron worsen fatigue and cognitive fog. Zinc depletion impacts taste and smell, severely worsening selective eating. Lowered stomach acid significantly increases the risk of Small Intestinal Bacterial Overgrowth (SIBO).
                  </td>
                </tr>
                <tr className="bg-[#f4f4f4]/60">
                  <td className="p-3 border-r border-gray-200">
                    <strong>Laxatives (Osmotic/Stimulant)</strong>
                    <br />
                    (MiraLAX, Senna)
                  </td>
                  <td className="p-3 border-r border-gray-200 text-[#0c264d] font-bold">
                    Potassium, Magnesium, Gut Flora
                  </td>
                  <td className="p-3 text-slate-700">
                    Flushes out crucial electrolytes. Electrolyte imbalances cause muscle cramping and heart palpitations, which an individual with interoception differences may experience as sudden panic, leading to an aggressive meltdown.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* ==========================================
          SECTION 4: BEYOND THE GUT (Navy — Icon-Free 3D Accent Cards)
      ========================================== */}
      <div className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Beyond the Gut: Other Medical Realities
        </h2>

        {/* 3 Icon-Free 3D Accent Border Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-5xl mx-auto">
          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="pl-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-1 border-b border-gray-100 pb-1">
                Sleep Disorders
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                Insomnia and highly irregular sleep-wake cycles are pervasive. Melatonin and strict sleep hygiene are front-line supports.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">11</sup>
              </p>
            </div>
          </div>

          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
            <div className="pl-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-1 border-b border-gray-100 pb-1">
                Seizure Disorders
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                Epilepsy has a significantly higher prevalence in autism. Regular neurology follow-ups and EEGs are critical.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">12</sup>
              </p>
            </div>
          </div>

          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="pl-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-1 border-b border-gray-100 pb-1">
                Immune Dysregulation
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                Emerging evidence points to distinct immune differences, requiring active management of severe allergies and autoimmune conditions.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">13</sup>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ==========================================
          SECTION 5: THE CLINIC TOOLKIT (Dark Cyan #0A9DC4 — Small Rounded Square Badges)
      ========================================== */}
      <div className="bg-[#0A9DC4]/15 border-2 border-[#0A9DC4] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          The Clinic Toolkit: Healthcare Access
        </h2>

        {/* 4 Short 2-Column Cards — Alternating Standard & Inverted Small Rounded Square Badges */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-5xl mx-auto">
          {/* Standard Small Square Badge (Navy + Dark Cyan Ring) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="w-10 h-10 rounded-lg bg-[#0c264d] text-white flex items-center justify-center shrink-0 shadow-sm ring-2 ring-offset-2 ring-[#0A9DC4]">
              <MessageSquare className="w-5 h-5" />
            </div>
            <div className="pr-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-1">
                Communication Access
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                Ensure AAC devices and visual supports are prepped and utilized for every medical visit.
              </p>
            </div>
          </div>

          {/* Inverted Small Square Badge (Dark Cyan + Navy Ring) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
            <div className="w-10 h-10 rounded-lg bg-[#0A9DC4] text-white flex items-center justify-center shrink-0 shadow-sm ring-2 ring-offset-2 ring-[#0c264d]">
              <Headphones className="w-5 h-5" />
            </div>
            <div className="pr-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-1">
                Sensory Shields
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                Bring weighted lap pads, noise-canceling headphones, and explicitly request dimmed lights in exam rooms.
              </p>
            </div>
          </div>

          {/* Inverted Small Square Badge (Dark Cyan + Navy Ring) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
            <div className="w-10 h-10 rounded-lg bg-[#0A9DC4] text-white flex items-center justify-center shrink-0 shadow-sm ring-2 ring-offset-2 ring-[#0c264d]">
              <Stethoscope className="w-5 h-5" />
            </div>
            <div className="pr-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-1">
                Routine Preventive Care
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                Do not neglect routine dental, vision, and well visits despite the high sensory challenges of clinics.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">14</sup>
              </p>
            </div>
          </div>

          {/* Standard Small Square Badge (Navy + Dark Cyan Ring) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="w-10 h-10 rounded-lg bg-[#0c264d] text-white flex items-center justify-center shrink-0 shadow-sm ring-2 ring-offset-2 ring-[#0A9DC4]">
              <CalendarCheck className="w-5 h-5" />
            </div>
            <div className="pr-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-1">
                Adult Transition
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                Proactively plan the highly difficult transition from pediatric specialists to adult providers well before age 18.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">15</sup>
              </p>
            </div>
          </div>
        </div>
      </div>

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
            <p>1. Lai, M. C., et al. (2019). Evidence-based support for autistic people across the lifespan. <i>The Lancet</i>.</p>
            <p>2. Fung, L. K., et al. (2016). Pharmacologic treatment of severe irritability and problem behaviors in autism: A systematic review and meta-analysis. <i>Pediatrics</i>.</p>
            <p>3. Cortese, S., et al. (2020). Pharmacological treatment of attention deficit hyperactivity disorder in children and adolescents with autism spectrum disorder: A systematic review. <i>Autism</i>.</p>
            <p>4. Williams, K., et al. (2013). Selective serotonin reuptake inhibitors (SSRIs) for autism spectrum disorders (ASD). <i>Cochrane Database of Systematic Reviews</i>.</p>
            <p>5. Rossignol, D. A., & Frye, R. E. (2011). Melatonin in autism spectrum disorders: a systematic review and meta-analysis. <i>Developmental Medicine & Child Neurology</i>.</p>
            <p>6. Besag, F. M. C. (2018). Epilepsy in patients with autism: links, risks and treatment challenges. <i>Neuropsychiatric Disease and Treatment</i>.</p>
            <p>7. Volkmar, F., et al. (2014). Practice parameter for the assessment and treatment of children and adolescents with autism spectrum disorder. <i>Journal of the American Academy of Child & Adolescent Psychiatry</i>.</p>
            <p>8. McElhanon, B. O., et al. (2014). Gastrointestinal symptoms in autism spectrum disorder: a meta-analysis. <i>Pediatrics</i>.</p>
            <p>9. Buie, T., et al. (2010). Evaluation, diagnosis, and treatment of gastrointestinal disorders in individuals with ASDs: a consensus report. <i>Pediatrics</i>.</p>
            <p>10. Pelton, R., LaValle, J. B., Hawkins, E. B., & Krinsky, D. L. (2001). <i>Drug-Induced Nutrient Depletion Handbook</i>. Lexi-Comp.</p>
            <p>11. Devnani, P. A., & Hegde, A. U. (2015). Autism and sleep disorders. <i>Journal of Pediatric Neurosciences</i>.</p>
            <p>12. Tuchman, R., & Rapin, I. (2002). Epilepsy in autism. <i>The Lancet Neurology</i>.</p>
            <p>13. Hughes, H. K., et al. (2018). Immune dysfunction and autoimmunity as pathological mechanisms in autism spectrum disorders. <i>Frontiers in Cellular Neuroscience</i>.</p>
            <p>14. Nicolaidis, C., et al. (2014). Healthcare experiences of autistic adults. <i>Journal of General Internal Medicine</i>.</p>
            <p>15. Cheak-Zamora, N. C., et al. (2015). Health care transition in youth with autism spectrum disorder. <i>Pediatrics</i>.</p>
          </div>
        </div>

        {/* BACKGROUND SOURCES: CYAN */}
        <div>
          <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
            Background Sources
          </h4>
          <ul className="list-none text-xs space-y-3 text-slate-600 leading-relaxed p-0 m-0" style={{ textIndent: 0 }}>
            <li>Academic Autism Spectrum Partnership in Research and Education (AASPIRE). <i>Healthcare Toolkit for Patients and Providers</i>.</li>
            <li>Autistic Self Advocacy Network (ASAN). <i>Navigating Healthcare: A Guide for Autistic Adults</i>.</li>
          </ul>
        </div>
      </div>
    </article>
  );
}