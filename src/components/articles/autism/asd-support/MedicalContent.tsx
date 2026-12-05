import { ImageWithFallback } from '../../../figma/ImageWithFallback';
import {
  Pill,
  AlertTriangle,
  ShieldAlert,
  Activity,
  Compass,
  Moon,
  Zap,
  ShieldCheck,
} from 'lucide-react';

interface MedicalContentProps {
  setCurrentArticle?: (article: string) => void;
}

export function MedicalContent({ setCurrentArticle }: MedicalContentProps) {
  return (
    <article className="space-y-8 text-[#0c264d] font-spartan w-full max-w-full min-w-0">
      {/* ==========================================
          SECTION 1: MEDICAL MANAGEMENT & MEDICATIONS (Dark Cyan #0A9DC4 + Navy #0c264d)
      ========================================== */}
      <section className="bg-[#0A9DC4]/15 border-2 border-[#0A9DC4] rounded-xl p-4 sm:p-6 shadow-sm flow-root w-full max-w-full min-w-0 overflow-hidden">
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
          {/* Standard Smaller Double-Ring Badge (Navy + Dark Cyan) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="w-10 h-10 rounded-full bg-[#0c264d] text-white flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0A9DC4] mt-0.5">
              <Pill className="w-5 h-5 text-white" color="#ffffff" strokeWidth={2.25} />
            </div>
            <div className="pr-2 flex-1 min-w-0">
              <h3 className="text-[#0c264d] font-bold text-base mb-1">
                The Role of Medication
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed">
                It is critical to understand that there is no medication that treats or &ldquo;cures&rdquo; autism itself. Rather, psychiatric and behavioral medications are prescribed strictly to manage <strong>symptoms</strong> (such as severe aggression, anxiety, or hyperactivity) that co-occur with the autistic neurotype.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">15</sup>
              </p>
            </div>
          </div>

          {/* Inverted Twin Rounded-Square Alert Badge (Dark Cyan) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
            <div className="w-10 h-10 rounded-lg bg-[#0A9DC4] text-white flex items-center justify-center shrink-0 shadow-sm mt-0.5">
              <AlertTriangle className="w-5 h-5 text-white" color="#ffffff" strokeWidth={2.25} />
            </div>
            <div className="pr-2 flex-1 min-w-0">
              <h3 className="text-[#0c264d] font-bold text-base mb-1">
                Rule Out Hidden Physical Pain First
              </h3>
              <p className="text-xs text-[#0c264d] font-bold leading-relaxed">
                Because these medications only suppress behavioral symptoms, they can sometimes mask underlying physiological issues. A child or adult exhibiting sudden, severe dysregulation may actually be experiencing untreated gastrointestinal pain, dental issues, or metabolic distress. A thorough physical medical workup should be completed to rule out hidden pain before relying solely on psychiatric medication to manage &ldquo;behavior.&rdquo;
              </p>
            </div>
          </div>

          {/* Wide Notice Card — Bare Open High-Contrast Icon */}
          <div className="flex flex-col sm:flex-row items-start gap-3 p-4 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <ShieldAlert
              className="w-6 h-6 text-[#0c264d] shrink-0 mt-0.5 ml-2"
              color="#0c264d"
              strokeWidth={2.25}
            />
            <p className="text-xs text-slate-700 leading-relaxed min-w-0">
              <strong className="text-[#0c264d]">Important:</strong> All prescription and over-the-counter medications and supplements should only be used under the guidance and recommendations of a qualified medical professional. This information is for educational purposes only.
            </p>
          </div>
        </div>

        {/* CHART 1: CO-OCCURRING SYMPTOM MEDICATIONS (Locked Full-Width Plate) */}
        <div className="w-full max-w-full min-w-0 mb-5">
          <div className="text-center mb-4 space-y-2">
            <span className="inline-block text-xs uppercase tracking-wider font-bold px-4 py-1.5 rounded-full bg-[#0A9DC4] text-white whitespace-nowrap shrink-0">
              Side-by-Side Reference
            </span>
            <h3 className="text-[#0c264d] font-bold text-xl">
              Co-Occurring Symptom Medication Comparison
            </h3>
          </div>

          <div className="w-full max-w-full min-w-0 overflow-x-auto bg-white p-2 sm:p-4 rounded-xl border border-[#0c264d]/15 shadow-sm">
            <table className="w-full max-w-full table-fixed border-collapse text-[13px] bg-white rounded-lg overflow-hidden">
              <thead>
                <tr className="bg-[#0c264d] text-white text-xs">
                  <th className="px-2.5 py-3 text-left font-bold border-r border-white/15 w-[26%] align-bottom">
                    Medication &amp; Class
                  </th>
                  <th className="px-2.5 py-3 text-left font-bold border-r border-white/15 w-[20%] align-bottom">
                    Target Symptoms
                  </th>
                  <th className="px-2.5 py-3 text-left font-bold border-r border-white/15 w-[34%] align-bottom">
                    Warnings &amp; Side Effects
                  </th>
                  <th className="px-2.5 py-3 text-left font-bold w-[20%] align-bottom">
                    Notes
                  </th>
                </tr>
              </thead>
              <tbody className="text-slate-700 leading-snug">
                {/* BEHAVIOR */}
                <tr className="bg-[#0A9DC4]">
                  <td colSpan={4} className="px-3 py-2 font-bold text-xs uppercase tracking-wider text-white">
                    Behavior (Irritability, Aggression, Self-Injury)
                  </td>
                </tr>
                <tr className="bg-white border-b border-[#0c264d]/15">
                  <td className="px-2.5 py-3 border-r border-[#0c264d]/10 align-top break-words text-[#0c264d]">
                    <strong className="text-sm font-bold block leading-tight">Risperidone</strong>
                    <span className="block text-xs text-slate-600 mt-0.5">(Risperdal)</span>
                    <span className="block text-xs font-medium text-[#0c264d]/80 mt-1">
                      Atypical Antipsychotic
                    </span>
                    <span className="inline-block mt-1.5 bg-[#0c264d] text-white px-2.5 py-1 rounded text-xs font-bold whitespace-nowrap shrink-0">
                      FDA Approved
                    </span>
                  </td>
                  <td className="px-2.5 py-3 border-r border-[#0c264d]/10 align-top break-words">
                    Irritability, aggression, self-injury, severe meltdowns
                  </td>
                  <td className="px-2.5 py-3 border-r border-[#0c264d]/10 align-top break-words">
                    Significant weight gain, increased appetite, metabolic syndrome, elevated prolactin, sedation, extrapyramidal symptoms (EPS), tardive dyskinesia risk
                  </td>
                  <td className="px-2.5 py-3 align-top break-words">
                    Ages 5–16; monitor weight gain and metabolic markers<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">12</sup>
                  </td>
                </tr>
                <tr className="bg-[#f4f4f4]/60 border-b border-[#0c264d]/15">
                  <td className="px-2.5 py-3 border-r border-[#0c264d]/10 align-top break-words text-[#0c264d]">
                    <strong className="text-sm font-bold block leading-tight">Aripiprazole</strong>
                    <span className="block text-xs text-slate-600 mt-0.5">(Abilify)</span>
                    <span className="block text-xs font-medium text-[#0c264d]/80 mt-1">
                      Atypical Antipsychotic
                    </span>
                    <span className="inline-block mt-1.5 bg-[#0c264d] text-white px-2.5 py-1 rounded text-xs font-bold whitespace-nowrap shrink-0">
                      FDA Approved
                    </span>
                  </td>
                  <td className="px-2.5 py-3 border-r border-[#0c264d]/10 align-top break-words">
                    Irritability, aggression, self-injury
                  </td>
                  <td className="px-2.5 py-3 border-r border-[#0c264d]/10 align-top break-words">
                    Weight gain, sedation, drooling, tremor, akathisia (restlessness), potential metabolic effects, tardive dyskinesia risk
                  </td>
                  <td className="px-2.5 py-3 align-top break-words">
                    Ages 6–17; typically less weight gain than risperidone<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">12</sup>
                  </td>
                </tr>

                {/* ATTENTION & IMPULSIVITY */}
                <tr className="bg-[#0A9DC4]">
                  <td colSpan={4} className="px-3 py-2 font-bold text-xs uppercase tracking-wider text-white">
                    Attention &amp; Impulsivity (ADHD Symptoms)
                  </td>
                </tr>
                <tr className="bg-white border-b border-[#0c264d]/15">
                  <td className="px-2.5 py-3 border-r border-[#0c264d]/10 align-top break-words text-[#0c264d]">
                    <strong className="text-sm font-bold block leading-tight">Methylphenidate</strong>
                    <span className="block text-xs text-slate-600 mt-0.5">(Ritalin, Concerta)</span>
                    <span className="block text-xs font-medium text-[#0c264d]/80 mt-1">
                      Stimulant
                    </span>
                    <span className="inline-block mt-1.5 bg-[#0A9DC4]/15 text-[#0c264d] border border-[#0A9DC4]/40 px-2.5 py-1 rounded text-xs font-bold whitespace-nowrap shrink-0">
                      Off-Label
                    </span>
                  </td>
                  <td className="px-2.5 py-3 border-r border-[#0c264d]/10 align-top break-words">
                    Hyperactivity, inattention, impulsivity
                  </td>
                  <td className="px-2.5 py-3 border-r border-[#0c264d]/10 align-top break-words">
                    Decreased appetite, weight loss, insomnia, irritability / emotional lability, increased heart rate / blood pressure, potential for tics
                  </td>
                  <td className="px-2.5 py-3 align-top break-words">
                    Often effective for co-occurring ADHD; monitor for increased irritability<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">16</sup>
                  </td>
                </tr>
                <tr className="bg-[#f4f4f4]/60 border-b border-[#0c264d]/15">
                  <td className="px-2.5 py-3 border-r border-[#0c264d]/10 align-top break-words text-[#0c264d]">
                    <strong className="text-sm font-bold block leading-tight">Amphetamine salts</strong>
                    <span className="block text-xs text-slate-600 mt-0.5">(Adderall)</span>
                    <span className="block text-xs font-medium text-[#0c264d]/80 mt-1">
                      Stimulant
                    </span>
                    <span className="inline-block mt-1.5 bg-[#0A9DC4]/15 text-[#0c264d] border border-[#0A9DC4]/40 px-2.5 py-1 rounded text-xs font-bold whitespace-nowrap shrink-0">
                      Off-Label
                    </span>
                  </td>
                  <td className="px-2.5 py-3 border-r border-[#0c264d]/10 align-top break-words">
                    Hyperactivity, inattention
                  </td>
                  <td className="px-2.5 py-3 border-r border-[#0c264d]/10 align-top break-words">
                    Appetite suppression, weight loss, insomnia, irritability, cardiovascular effects, anxiety, potential for misuse
                  </td>
                  <td className="px-2.5 py-3 align-top break-words">
                    For ADHD symptoms; may suppress appetite noticeably<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">16</sup>
                  </td>
                </tr>
                <tr className="bg-white border-b border-[#0c264d]/15">
                  <td className="px-2.5 py-3 border-r border-[#0c264d]/10 align-top break-words text-[#0c264d]">
                    <strong className="text-sm font-bold block leading-tight">Atomoxetine</strong>
                    <span className="block text-xs text-slate-600 mt-0.5">(Strattera)</span>
                    <span className="block text-xs font-medium text-[#0c264d]/80 mt-1">
                      Non-Stimulant
                    </span>
                    <span className="inline-block mt-1.5 bg-[#0A9DC4]/15 text-[#0c264d] border border-[#0A9DC4]/40 px-2.5 py-1 rounded text-xs font-bold whitespace-nowrap shrink-0">
                      Off-Label
                    </span>
                  </td>
                  <td className="px-2.5 py-3 border-r border-[#0c264d]/10 align-top break-words">
                    Hyperactivity, inattention
                  </td>
                  <td className="px-2.5 py-3 border-r border-[#0c264d]/10 align-top break-words">
                    Nausea, decreased appetite, fatigue, mood changes, increased heart rate, suicidal ideation warning in children
                  </td>
                  <td className="px-2.5 py-3 align-top break-words">
                    Alternative to stimulants; typically takes several weeks for full effect<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">16</sup>
                  </td>
                </tr>
                <tr className="bg-[#f4f4f4]/60 border-b border-[#0c264d]/15">
                  <td className="px-2.5 py-3 border-r border-[#0c264d]/10 align-top break-words text-[#0c264d]">
                    <strong className="text-sm font-bold block leading-tight">Guanfacine</strong>
                    <span className="block text-xs text-slate-600 mt-0.5">(Intuniv)</span>
                    <span className="block text-xs font-medium text-[#0c264d]/80 mt-1">
                      Alpha-2 Agonist
                    </span>
                    <span className="inline-block mt-1.5 bg-[#0A9DC4]/15 text-[#0c264d] border border-[#0A9DC4]/40 px-2.5 py-1 rounded text-xs font-bold whitespace-nowrap shrink-0">
                      Off-Label
                    </span>
                  </td>
                  <td className="px-2.5 py-3 border-r border-[#0c264d]/10 align-top break-words">
                    Hyperactivity, impulsivity
                  </td>
                  <td className="px-2.5 py-3 border-r border-[#0c264d]/10 align-top break-words">
                    Sedation, fatigue, low blood pressure, dizziness, headache; must be tapered rather than stopped abruptly
                  </td>
                  <td className="px-2.5 py-3 align-top break-words">
                    May support emotional regulation and calmer transitions<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">16</sup>
                  </td>
                </tr>

                {/* MOOD */}
                <tr className="bg-[#0A9DC4]">
                  <td colSpan={4} className="px-3 py-2 font-bold text-xs uppercase tracking-wider text-white">
                    Mood (Anxiety, OCD, Depression)
                  </td>
                </tr>
                <tr className="bg-white border-b border-[#0c264d]/15">
                  <td className="px-2.5 py-3 border-r border-[#0c264d]/10 align-top break-words text-[#0c264d]">
                    <strong className="text-sm font-bold block leading-tight">Sertraline</strong>
                    <span className="block text-xs text-slate-600 mt-0.5">(Zoloft)</span>
                    <span className="block text-xs font-medium text-[#0c264d]/80 mt-1">
                      SSRI
                    </span>
                    <span className="inline-block mt-1.5 bg-[#0A9DC4]/15 text-[#0c264d] border border-[#0A9DC4]/40 px-2.5 py-1 rounded text-xs font-bold whitespace-nowrap shrink-0">
                      Off-Label
                    </span>
                  </td>
                  <td className="px-2.5 py-3 border-r border-[#0c264d]/10 align-top break-words">
                    Anxiety, OCD, depression
                  </td>
                  <td className="px-2.5 py-3 border-r border-[#0c264d]/10 align-top break-words">
                    Nausea, diarrhea, insomnia, activation / restlessness, behavioral disinhibition, suicidal ideation warning in youth
                  </td>
                  <td className="px-2.5 py-3 align-top break-words">
                    Monitor closely for activation or behavioral side effects<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">5</sup>
                  </td>
                </tr>
                <tr className="bg-[#f4f4f4]/60 border-b border-[#0c264d]/15">
                  <td className="px-2.5 py-3 border-r border-[#0c264d]/10 align-top break-words text-[#0c264d]">
                    <strong className="text-sm font-bold block leading-tight">Fluoxetine</strong>
                    <span className="block text-xs text-slate-600 mt-0.5">(Prozac)</span>
                    <span className="block text-xs font-medium text-[#0c264d]/80 mt-1">
                      SSRI
                    </span>
                    <span className="inline-block mt-1.5 bg-[#0A9DC4]/15 text-[#0c264d] border border-[#0A9DC4]/40 px-2.5 py-1 rounded text-xs font-bold whitespace-nowrap shrink-0">
                      Off-Label
                    </span>
                  </td>
                  <td className="px-2.5 py-3 border-r border-[#0c264d]/10 align-top break-words">
                    Anxiety, OCD, depression
                  </td>
                  <td className="px-2.5 py-3 border-r border-[#0c264d]/10 align-top break-words">
                    Autistic individuals may show heightened sensitivity: activation, agitation, insomnia, GI upset
                  </td>
                  <td className="px-2.5 py-3 align-top break-words">
                    Mixed evidence; start conservatively and track tolerance<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">5</sup>
                  </td>
                </tr>

                {/* SLEEP & EPILEPSY */}
                <tr className="bg-[#0A9DC4]">
                  <td colSpan={4} className="px-3 py-2 font-bold text-xs uppercase tracking-wider text-white">
                    Sleep &amp; Epilepsy
                  </td>
                </tr>
                <tr className="bg-white border-b border-[#0c264d]/15">
                  <td className="px-2.5 py-3 border-r border-[#0c264d]/10 align-top break-words text-[#0c264d]">
                    <strong className="text-sm font-bold block leading-tight">Melatonin</strong>
                    <span className="block text-xs font-medium text-[#0c264d]/80 mt-1">
                      Hormone
                    </span>
                    <span className="inline-block mt-1.5 bg-[#0A9DC4]/15 text-[#0c264d] border border-[#0A9DC4]/40 px-2.5 py-1 rounded text-xs font-bold whitespace-nowrap shrink-0">
                      Off-Label
                    </span>
                  </td>
                  <td className="px-2.5 py-3 border-r border-[#0c264d]/10 align-top break-words">
                    Sleep-onset insomnia
                  </td>
                  <td className="px-2.5 py-3 border-r border-[#0c264d]/10 align-top break-words">
                    Generally well-tolerated; mild drowsiness; OTC brands vary in purity because supplements are not FDA-regulated like prescriptions
                  </td>
                  <td className="px-2.5 py-3 align-top break-words">
                    Well-studied first-line option for sleep onset; look for third-party tested brands<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">4</sup>
                  </td>
                </tr>
                <tr className="bg-[#f4f4f4]/60">
                  <td className="px-2.5 py-3 border-r border-[#0c264d]/10 align-top break-words text-[#0c264d]">
                    <strong className="text-sm font-bold block leading-tight">Levetiracetam</strong>
                    <span className="block text-xs text-slate-600 mt-0.5">(Keppra)</span>
                    <span className="block text-xs font-medium text-[#0c264d]/80 mt-1">
                      Anticonvulsant
                    </span>
                    <span className="inline-block mt-1.5 bg-[#0A9DC4]/15 text-[#0c264d] border border-[#0A9DC4]/40 px-2.5 py-1 rounded text-xs font-bold whitespace-nowrap shrink-0">
                      Off-Label
                    </span>
                  </td>
                  <td className="px-2.5 py-3 border-r border-[#0c264d]/10 align-top break-words">
                    Seizures
                  </td>
                  <td className="px-2.5 py-3 border-r border-[#0c264d]/10 align-top break-words">
                    Behavioral changes (irritability, agitation), fatigue
                  </td>
                  <td className="px-2.5 py-3 align-top break-words">
                    Common epilepsy option; monitor mood shifts closely<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">13</sup>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Start Low, Go Slow Callout — Smaller Inverted Double-Ring Badge */}
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-start gap-4 p-4 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
          <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
          <div className="w-10 h-10 rounded-full bg-[#0A9DC4] text-white flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0c264d] mt-0.5">
            <Activity className="w-5 h-5 text-white" color="#ffffff" strokeWidth={2.25} />
          </div>
          <p className="text-xs text-slate-700 leading-relaxed pr-2 self-center min-w-0">
            <strong className="text-[#0c264d]">Start Low, Go Slow:</strong> Autistic individuals are frequently more sensitive to medication side effects. Clinical guidelines recommend starting at conservative doses, changing one variable at a time, and monitoring daily comfort closely with an autism-informed prescriber.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">9</sup>
          </p>
        </div>
      </section>

      {/* ==========================================
          SECTION 2: CRUCIAL GI CONSIDERATIONS & MANAGEMENT (Navy — Icon-Free 3D Accent Cards + Chart 2)
      ========================================== */}
      <section className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-4 sm:p-6 shadow-sm flow-root w-full max-w-full min-w-0 overflow-hidden">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Crucial GI Considerations &amp; Medical Options
        </h2>

        {/* 6 Icon-Free 3D Accent Border Cards (Strict Navy Outer Card Rule — Zero Inner Icons/Dots) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-5xl mx-auto mb-8">
          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="pl-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-1 border-b border-gray-100 pb-1">
                Behavior as Communication
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                Minimally speaking or nonspeaking individuals may show sudden behavioral changes (aggression, self-injury, posturing) as the primary outward sign of severe GI pain.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">6</sup>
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
                Celiac disease, food allergies, eosinophilic esophagitis, and inflammatory bowel disease (IBD) warrant active specialist evaluation when symptoms persist.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup>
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
                Many psychotropic and behavioral medications slow gut motility and can cause or worsen chronic constipation.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup>
              </p>
            </div>
          </div>

          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="pl-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-1 border-b border-gray-100 pb-1">
                Hydration Is Key
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                Steady fluid intake is essential—especially when using fiber supplements or osmotic laxatives—because dry fiber without water can worsen blockages.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup>
              </p>
            </div>
          </div>

          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="pl-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-1 border-b border-gray-100 pb-1">
                Sensory-Respectful Diet Tweaks
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                Severe food selectivity limits natural fiber and fluids; affirming teams protect safe foods while gently screening for trigger foods and low-texture hydration supports.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup>
              </p>
            </div>
          </div>

          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
            <div className="pl-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-1 border-b border-gray-100 pb-1">
                Toileting Pain &amp; Interoception
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                Painful past bowel movements, sensory aversions to bathrooms, or muted interoceptive cues (not noticing the urge to go) often fuel stool withholding.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup>
              </p>
            </div>
          </div>
        </div>

        {/* CHART 2: COMMON GI MANAGEMENT — EXPANDED WITH GENTLER ALTERNATIVES */}
        <div className="w-full max-w-full min-w-0">
          <div className="text-center mb-4 space-y-2">
            <span className="inline-block text-xs uppercase tracking-wider font-bold px-4 py-1.5 rounded-full bg-[#0A9DC4] text-white whitespace-nowrap shrink-0">
              Side-by-Side Reference
            </span>
            <h3 className="text-[#0c264d] font-bold text-xl">
              Common GI Medications &amp; Gentler Alternatives
            </h3>
            <p className="text-xs text-slate-700 max-w-3xl mx-auto leading-relaxed">
              While PEG 3350 (MiraLAX) is commonly prescribed first-line, some autistic individuals find it harsh—experiencing bloating, cramping, or urgent stools that heighten toileting stress. Discussing gentler softening, osmotic, or fiber options with a clinician helps tailor care to sensory and gut tolerance.
            </p>
          </div>

          <div className="w-full max-w-full min-w-0 overflow-x-auto bg-white p-2 sm:p-4 rounded-xl border border-[#0c264d]/15 shadow-sm">
            <table className="w-full max-w-full table-fixed border-collapse text-[13px] bg-white rounded-lg overflow-hidden">
              <thead>
                <tr className="bg-[#0c264d] text-white text-xs">
                  <th className="px-2.5 py-3 text-left font-bold border-r border-white/15 w-[26%] align-bottom">
                    Medication &amp; Type
                  </th>
                  <th className="px-2.5 py-3 text-left font-bold border-r border-white/15 w-[20%] align-bottom">
                    Indication
                  </th>
                  <th className="px-2.5 py-3 text-left font-bold border-r border-white/15 w-[34%] align-bottom">
                    Warnings &amp; Side Effects
                  </th>
                  <th className="px-2.5 py-3 text-left font-bold w-[20%] align-bottom">
                    Notes &amp; Why It Helps
                  </th>
                </tr>
              </thead>
              <tbody className="text-slate-700 leading-snug">
                {/* Constipation */}
                <tr className="bg-[#0A9DC4]">
                  <td colSpan={4} className="px-3 py-2 font-bold text-xs uppercase tracking-wider text-white">
                    Constipation (Most Common GI Issue in Autism)
                  </td>
                </tr>
                <tr className="bg-white border-b border-[#0c264d]/15">
                  <td className="px-2.5 py-3 border-r border-[#0c264d]/10 align-top break-words text-[#0c264d]">
                    <strong className="text-sm font-bold block leading-tight">Polyethylene glycol 3350</strong>
                    <span className="block text-xs text-slate-600 mt-0.5">(MiraLAX, GlycoLax)</span>
                    <span className="block text-xs font-medium text-[#0c264d]/80 mt-1">
                      Osmotic Laxative
                    </span>
                    <span className="inline-block mt-1.5 bg-[#f4f4f4] text-[#0c264d] border border-[#0c264d]/25 px-2.5 py-1 rounded text-xs font-bold whitespace-nowrap shrink-0">
                      OTC
                    </span>
                  </td>
                  <td className="px-2.5 py-3 border-r border-[#0c264d]/10 align-top break-words">
                    Chronic constipation
                  </td>
                  <td className="px-2.5 py-3 border-r border-[#0c264d]/10 align-top break-words">
                    Bloating, gas, cramping, nausea, or unpredictable loose stools; electrolyte shifts with prolonged heavy use
                  </td>
                  <td className="px-2.5 py-3 align-top break-words">
                    Standard first-line clinical option; tasteless powder mixes in liquids, though some find it harsh<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3, 8</sup>
                  </td>
                </tr>
                <tr className="bg-[#f4f4f4]/60 border-b border-[#0c264d]/15">
                  <td className="px-2.5 py-3 border-r border-[#0c264d]/10 align-top break-words text-[#0c264d]">
                    <strong className="text-sm font-bold block leading-tight">Docusate sodium</strong>
                    <span className="block text-xs text-slate-600 mt-0.5">(Colace)</span>
                    <span className="block text-xs font-medium text-[#0c264d]/80 mt-1">
                      Stool Softener (Emollient)
                    </span>
                    <span className="inline-block mt-1.5 bg-[#f4f4f4] text-[#0c264d] border border-[#0c264d]/25 px-2.5 py-1 rounded text-xs font-bold whitespace-nowrap shrink-0">
                      OTC
                    </span>
                  </td>
                  <td className="px-2.5 py-3 border-r border-[#0c264d]/10 align-top break-words">
                    Hard, dry stools; preventing painful straining
                  </td>
                  <td className="px-2.5 py-3 border-r border-[#0c264d]/10 align-top break-words">
                    Mild stomach cramping, loose stools, or throat irritation (liquid form); avoid combining with mineral oil
                  </td>
                  <td className="px-2.5 py-3 align-top break-words">
                    Gentle option that helps water and fats mix into stool without forcing contractions; typically less effective alone for stubborn backups
                  </td>
                </tr>
                <tr className="bg-white border-b border-[#0c264d]/15">
                  <td className="px-2.5 py-3 border-r border-[#0c264d]/10 align-top break-words text-[#0c264d]">
                    <strong className="text-sm font-bold block leading-tight">Magnesium Hydroxide / Citrate</strong>
                    <span className="block text-xs text-slate-600 mt-0.5">(Milk of Magnesia, Mag Citrate)</span>
                    <span className="block text-xs font-medium text-[#0c264d]/80 mt-1">
                      Saline Osmotic Laxative
                    </span>
                    <span className="inline-block mt-1.5 bg-[#f4f4f4] text-[#0c264d] border border-[#0c264d]/25 px-2.5 py-1 rounded text-xs font-bold whitespace-nowrap shrink-0">
                      OTC
                    </span>
                  </td>
                  <td className="px-2.5 py-3 border-r border-[#0c264d]/10 align-top break-words">
                    PEG-free constipation relief
                  </td>
                  <td className="px-2.5 py-3 border-r border-[#0c264d]/10 align-top break-words">
                    Loose stools, abdominal cramping, or electrolyte shifts if overdosed; verify safety with a doctor if kidney issues exist
                  </td>
                  <td className="px-2.5 py-3 align-top break-words">
                    Draws water into stool while relaxing smooth muscle; available in liquid, chewable, or mild powder forms<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">8</sup>
                  </td>
                </tr>
                <tr className="bg-[#f4f4f4]/60 border-b border-[#0c264d]/15">
                  <td className="px-2.5 py-3 border-r border-[#0c264d]/10 align-top break-words text-[#0c264d]">
                    <strong className="text-sm font-bold block leading-tight">Lactulose</strong>
                    <span className="block text-xs text-slate-600 mt-0.5">(Enulose, Kristalose)</span>
                    <span className="block text-xs font-medium text-[#0c264d]/80 mt-1">
                      Osmotic Sugar Solution
                    </span>
                    <span className="inline-block mt-1.5 bg-[#0c264d] text-white px-2.5 py-1 rounded text-xs font-bold whitespace-nowrap shrink-0">
                      Prescription
                    </span>
                  </td>
                  <td className="px-2.5 py-3 border-r border-[#0c264d]/10 align-top break-words">
                    Chronic constipation when PEG is not tolerated
                  </td>
                  <td className="px-2.5 py-3 border-r border-[#0c264d]/10 align-top break-words">
                    Gas, mild bloating, or abdominal gurgling as gut bacteria ferment the liquid; sweet taste may bother some eaters
                  </td>
                  <td className="px-2.5 py-3 align-top break-words">
                    Guideline-backed first-line alternative to PEG; draws water gently and acts as a prebiotic<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">8</sup>
                  </td>
                </tr>
                <tr className="bg-white border-b border-[#0c264d]/15">
                  <td className="px-2.5 py-3 border-r border-[#0c264d]/10 align-top break-words text-[#0c264d]">
                    <strong className="text-sm font-bold block leading-tight">Clear Soluble Fiber</strong>
                    <span className="block text-xs text-slate-600 mt-0.5">(PHGG / Sunfiber, Acacia)</span>
                    <span className="block text-xs font-medium text-[#0c264d]/80 mt-1">
                      Prebiotic Soluble Fiber
                    </span>
                    <span className="inline-block mt-1.5 bg-[#0A9DC4]/15 text-[#0c264d] border border-[#0A9DC4]/40 px-2.5 py-1 rounded text-xs font-bold whitespace-nowrap shrink-0">
                      Supplement
                    </span>
                  </td>
                  <td className="px-2.5 py-3 border-r border-[#0c264d]/10 align-top break-words">
                    Daily stool regularity and gentle maintenance
                  </td>
                  <td className="px-2.5 py-3 border-r border-[#0c264d]/10 align-top break-words">
                    Mild gas if started too quickly; requires steady hydration and should not replace laxatives during an active impaction
                  </td>
                  <td className="px-2.5 py-3 align-top break-words">
                    Dissolves completely clear and tasteless without thickening drinks—far easier than gritty fibers for sensory-sensitive eaters
                  </td>
                </tr>
                <tr className="bg-[#f4f4f4]/60 border-b border-[#0c264d]/15">
                  <td className="px-2.5 py-3 border-r border-[#0c264d]/10 align-top break-words text-[#0c264d]">
                    <strong className="text-sm font-bold block leading-tight">Senna</strong>
                    <span className="block text-xs text-slate-600 mt-0.5">(Senokot, Ex-Lax)</span>
                    <span className="block text-xs font-medium text-[#0c264d]/80 mt-1">
                      Stimulant Laxative
                    </span>
                    <span className="inline-block mt-1.5 bg-[#f4f4f4] text-[#0c264d] border border-[#0c264d]/25 px-2.5 py-1 rounded text-xs font-bold whitespace-nowrap shrink-0">
                      OTC
                    </span>
                  </td>
                  <td className="px-2.5 py-3 border-r border-[#0c264d]/10 align-top break-words">
                    Occasional or rescue constipation support
                  </td>
                  <td className="px-2.5 py-3 border-r border-[#0c264d]/10 align-top break-words">
                    Abdominal cramping or diarrhea; prolonged unmonitored use can irritate the gut
                  </td>
                  <td className="px-2.5 py-3 align-top break-words">
                    Typically used short-term or as a clinician-guided rescue adjunct rather than standalone daily therapy<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3, 8</sup>
                  </td>
                </tr>

                {/* Reflux */}
                <tr className="bg-[#0A9DC4]">
                  <td colSpan={4} className="px-3 py-2 font-bold text-xs uppercase tracking-wider text-white">
                    Reflux &amp; GERD
                  </td>
                </tr>
                <tr className="bg-white">
                  <td className="px-2.5 py-3 border-r border-[#0c264d]/10 align-top break-words text-[#0c264d]">
                    <strong className="text-sm font-bold block leading-tight">Omeprazole</strong>
                    <span className="block text-xs text-slate-600 mt-0.5">(Prilosec)</span>
                    <span className="block text-xs font-medium text-[#0c264d]/80 mt-1">
                      Proton Pump Inhibitor (PPI)
                    </span>
                    <span className="inline-block mt-1.5 bg-[#f4f4f4] text-[#0c264d] border border-[#0c264d]/25 px-2.5 py-1 rounded text-xs font-bold whitespace-nowrap shrink-0">
                      OTC
                    </span>
                  </td>
                  <td className="px-2.5 py-3 border-r border-[#0c264d]/10 align-top break-words">
                    GERD, acid reflux, heartburn
                  </td>
                  <td className="px-2.5 py-3 border-r border-[#0c264d]/10 align-top break-words">
                    Long-term use may lower calcium, iron, magnesium, and vitamin B12 absorption
                  </td>
                  <td className="px-2.5 py-3 align-top break-words">
                    Effective acid suppression; pair long-term use with periodic nutrient reviews<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION 3: GENTLE GI TRICKS OF THE TRADE (Dark Cyan #0A9DC4 — Architectural Bento)
      ========================================== */}
      <section className="bg-[#0A9DC4]/15 border-2 border-[#0A9DC4] rounded-xl p-4 sm:p-6 shadow-sm flow-root w-full max-w-full min-w-0 overflow-hidden">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Gentle GI Strategies &amp; Sensory-Friendly Toileting
        </h2>

        <p className="text-sm text-slate-700 leading-relaxed text-center mb-6 max-w-3xl mx-auto">
          Medication works best when everyday food, body mechanics, and bathroom comfort work with the nervous system instead of against it. These practical GI &ldquo;tricks of the trade&rdquo; reduce straining, lower sensory distress, and support natural motility.
        </p>

        <div className="max-w-5xl mx-auto space-y-4">
          {/* High-Contrast Navy Spotlight Band */}
          <div className="bg-[#0c264d] text-white rounded-xl px-5 py-3.5 shadow-sm flex flex-wrap items-center justify-between gap-3">
            <h3 className="font-bold text-base text-white">
              Everyday Motility &amp; Bathroom Comfort Toolkit
            </h3>
            <span className="bg-[#0A9DC4] text-white text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
              Practical Supports
            </span>
          </div>

          {/* Architectural Bento 2-Column Tiles with #f4f4f4 Header Drawers */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Tile 1: Food & Fluid Tweaks */}
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex flex-col">
              <div className="bg-[#f4f4f4] px-5 py-3 border-b border-gray-200 flex items-center justify-between gap-2">
                <span className="text-xs uppercase tracking-wider font-bold text-[#0c264d]">
                  Nutrition
                </span>
                <span className="bg-[#0c264d] text-white text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                  Food &amp; Fluids
                </span>
              </div>
              <div className="p-5 flex-1">
                <h3 className="text-[#0c264d] font-bold text-base mb-2">
                  Sensory-Friendly Food &amp; Fluid Tweaks
                </h3>
                <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2.5 leading-relaxed">
                  <li>
                    <strong className="text-[#0c264d]">Green Kiwifruit &amp; &ldquo;P&rdquo; Fruits:</strong> A 2023 multicenter randomized controlled trial found that two green kiwifruits daily increased complete bowel movements and improved GI comfort with less bloating than psyllium.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">17</sup> Prunes, pears, peaches, and plums also provide natural sorbitol and can be blended smoothly into preferred pouches, smoothies, or popsicles.
                  </li>
                  <li>
                    <strong className="text-[#0c264d]">Healthy Lubricating Fats:</strong> Stirring a small amount of olive oil, avocado oil, butter, or nut/seed butter into familiar safe foods helps soften stool naturally without altering trusted textures.
                  </li>
                  <li>
                    <strong className="text-[#0c264d]">Warm Morning Liquids:</strong> Offering warm water, mild herbal tea, or warm diluted pear juice shortly after waking helps gently wake up the digestive tract&apos;s natural wave of movement.
                  </li>
                </ul>
              </div>
            </div>

            {/* Tile 2: Mechanical Posture & Breath */}
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex flex-col">
              <div className="bg-[#f4f4f4] px-5 py-3 border-b border-gray-200 flex items-center justify-between gap-2">
                <span className="text-xs uppercase tracking-wider font-bold text-[#0c264d]">
                  Body Mechanics
                </span>
                <span className="bg-[#0A9DC4] text-white text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                  Posture
                </span>
              </div>
              <div className="p-5 flex-1">
                <h3 className="text-[#0c264d] font-bold text-base mb-2">
                  Squat Alignment &amp; Breath Relaxation
                </h3>
                <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2.5 leading-relaxed">
                  <li>
                    <strong className="text-[#0c264d]">Footstool / Squat Posture:</strong> Placing a sturdy stool under the feet so the knees sit slightly above the hips straightens the lower digestive tract and relaxes the pelvic floor. Firm foot support also provides calming proprioceptive grounding instead of the unstable sensation of dangling legs.
                  </li>
                  <li>
                    <strong className="text-[#0c264d]">Blowing Bubbles or Through a Straw:</strong> Gently blowing bubbles, spinning a pinwheel, or exhaling slowly through a straw while seated engages abdominal pressure while keeping the pelvic floor open—preventing painful breath-holding and straining.
                  </li>
                </ul>
              </div>
            </div>

            {/* Tile 3: Reflex Timing & Massage */}
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex flex-col">
              <div className="bg-[#f4f4f4] px-5 py-3 border-b border-gray-200 flex items-center justify-between gap-2">
                <span className="text-xs uppercase tracking-wider font-bold text-[#0c264d]">
                  Daily Rhythm
                </span>
                <span className="bg-[#0A9DC4] text-white text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                  Motility
                </span>
              </div>
              <div className="p-5 flex-1">
                <h3 className="text-[#0c264d] font-bold text-base mb-2">
                  Reflex Timing &amp; Abdominal Massage
                </h3>
                <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2.5 leading-relaxed">
                  <li>
                    <strong className="text-[#0c264d]">Harnessing the Gastrocolic Reflex:</strong> Clinical guidelines recommend calm, pressure-free 5-to-10-minute toilet sits about 15–20 minutes after meals, working with the body&apos;s automatic post-eating colon reflex rather than waiting for muted interoceptive urges.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">8</sup>
                  </li>
                  <li>
                    <strong className="text-[#0c264d]">Clockwise &ldquo;I Love You&rdquo; (ILU) Massage:</strong> Gentle clockwise abdominal strokes tracing the path of the colon—up the right side, across under the ribs, and down the left side—can help ease trapped gas and encourage sluggish movement when touch feels comfortable.
                  </li>
                </ul>
              </div>
            </div>

            {/* Tile 4: Lowering Bathroom Sensory Load */}
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex flex-col">
              <div className="bg-[#f4f4f4] px-5 py-3 border-b border-gray-200 flex items-center justify-between gap-2">
                <span className="text-xs uppercase tracking-wider font-bold text-[#0c264d]">
                  Environment
                </span>
                <span className="bg-[#0c264d] text-white text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                  Sensory Load
                </span>
              </div>
              <div className="p-5 flex-1">
                <h3 className="text-[#0c264d] font-bold text-base mb-2">
                  Lowering Bathroom Sensory Stress
                </h3>
                <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2.5 leading-relaxed">
                  <li>
                    <strong className="text-[#0c264d]">Temperature &amp; Tactile Comfort:</strong> Use a soft cushioned seat or reducer ring to eliminate the shock of cold, hard plastic and reduce fear of falling in.
                  </li>
                  <li>
                    <strong className="text-[#0c264d]">Sound, Light &amp; Smell Controls:</strong> Dim harsh overhead bulbs, place a sticky note over unpredictable public auto-flush sensors, keep noise-canceling headphones handy for loud echoes or hand dryers, and swap intense chemical air fresheners for unscented ventilation.
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Full-Width Foundation Tile — Bare Open High-Contrast Icon */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <Compass
              className="w-6 h-6 text-[#0c264d] shrink-0 mt-0.5 ml-2"
              color="#0c264d"
              strokeWidth={2.25}
            />
            <div className="pr-2 flex-1 min-w-0">
              <h3 className="text-[#0c264d] font-bold text-base mb-1">
                Pairing Gentle Habits With Medical Clearance
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed">
                Dietary tweaks, footstools, and sensory accommodations make a major difference for daily comfort and prevention, yet guidelines note they rarely clear an established fecal impaction on their own.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">8</sup> If someone has gone several days without passing stool, experiences overflow soiling, or shows sudden pain-driven distress, partner with a clinician to clear the backup gently before maintaining with everyday habits.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION 4: DRUG-INDUCED NUTRIENT DEPLETION (Navy — Icon-Free 3D Card + Chart 3)
      ========================================== */}
      <section className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-4 sm:p-6 shadow-sm flow-root w-full max-w-full min-w-0 overflow-hidden">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          The Physiological Cost: Nutrient Depletion
        </h2>

        {/* Why This Matters — Icon-Free 3D Accent Border Card (Strict Navy Outer Card Rule) */}
        <div className="max-w-5xl mx-auto mb-6 bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
          <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
          <div className="pl-2">
            <h3 className="text-[#0c264d] font-bold text-base mb-1 border-b border-gray-100 pb-1">
              Why This Matters
            </h3>
            <p className="text-sm text-slate-700 leading-relaxed">
              Psychiatric and gastrointestinal medications commonly deplete essential micronutrients and alter metabolic pathways. For an autistic individual with a sensitive nervous system or narrow food variety, these chemical depletions can inadvertently worsen sensory vulnerabilities, fatigue, and emotional dysregulation.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup>
            </p>
          </div>
        </div>

        {/* CHART 3: DRUG-INDUCED NUTRIENT DEPLETION (Locked Full-Width Plate) */}
        <div className="w-full max-w-full min-w-0">
          <div className="text-center mb-4 space-y-2">
            <span className="inline-block text-xs uppercase tracking-wider font-bold px-4 py-1.5 rounded-full bg-[#0A9DC4] text-white whitespace-nowrap shrink-0">
              Side-by-Side Reference
            </span>
            <h3 className="text-[#0c264d] font-bold text-xl">
              Drug-Induced Nutrient Depletion
            </h3>
          </div>

          <div className="w-full max-w-full min-w-0 overflow-x-auto bg-white p-2 sm:p-4 rounded-xl border border-[#0c264d]/15 shadow-sm">
            <table className="w-full max-w-full table-fixed border-collapse text-[13px] bg-white rounded-lg overflow-hidden">
              <thead>
                <tr className="bg-[#0c264d] text-white text-xs">
                  <th className="px-2.5 py-3 text-left font-bold border-r border-white/15 w-[25%] align-bottom">
                    Medication Class
                  </th>
                  <th className="px-2.5 py-3 text-left font-bold border-r border-white/15 w-[23%] align-bottom">
                    Primary Depletions
                  </th>
                  <th className="px-2.5 py-3 text-left font-bold w-[52%] align-bottom">
                    Physiological Impact on the Autistic Profile
                  </th>
                </tr>
              </thead>
              <tbody className="text-slate-700 leading-snug">
                <tr className="bg-white border-b border-[#0c264d]/15">
                  <td className="px-2.5 py-3 border-r border-[#0c264d]/10 align-top break-words text-[#0c264d]">
                    <strong className="text-sm font-bold block leading-tight">Atypical Antipsychotics</strong>
                    <span className="block text-xs text-slate-600 mt-0.5">(Risperidone, Abilify)</span>
                  </td>
                  <td className="px-2.5 py-3 border-r border-[#0c264d]/10 align-top break-words text-[#0A9DC4] font-bold">
                    CoQ10, B-Vitamins
                  </td>
                  <td className="px-2.5 py-3 align-top break-words text-slate-700">
                    Can significantly alter glucose metabolism and elevate prolactin, affecting endocrine balance. Metabolic shifts may also alter the gut microbiome and worsen existing gastrointestinal discomfort.
                  </td>
                </tr>
                <tr className="bg-[#f4f4f4]/60 border-b border-[#0c264d]/15">
                  <td className="px-2.5 py-3 border-r border-[#0c264d]/10 align-top break-words text-[#0c264d]">
                    <strong className="text-sm font-bold block leading-tight">Stimulants</strong>
                    <span className="block text-xs text-slate-600 mt-0.5">(Ritalin, Adderall)</span>
                  </td>
                  <td className="px-2.5 py-3 border-r border-[#0c264d]/10 align-top break-words text-[#0c264d] font-bold">
                    Magnesium, Zinc
                  </td>
                  <td className="px-2.5 py-3 align-top break-words text-slate-700">
                    Magnesium supports nervous-system calm; low levels can heighten sensory overload, muscle tension, and anxiety. Appetite suppression can also narrow overall calorie and micronutrient intake.
                  </td>
                </tr>
                <tr className="bg-white border-b border-[#0c264d]/15">
                  <td className="px-2.5 py-3 border-r border-[#0c264d]/10 align-top break-words text-[#0c264d]">
                    <strong className="text-sm font-bold block leading-tight">SSRIs</strong>
                    <span className="block text-xs text-slate-600 mt-0.5">(Sertraline, Prozac)</span>
                  </td>
                  <td className="px-2.5 py-3 border-r border-[#0c264d]/10 align-top break-words text-[#0A9DC4] font-bold">
                    Melatonin, Sodium
                  </td>
                  <td className="px-2.5 py-3 align-top break-words text-slate-700">
                    Lower melatonin availability can worsen sleep-onset insomnia. Because most of the body&apos;s serotonin operates in the gut, SSRIs frequently alter motility—triggering diarrhea, nausea, or constipation.
                  </td>
                </tr>
                <tr className="bg-[#f4f4f4]/60 border-b border-[#0c264d]/15">
                  <td className="px-2.5 py-3 border-r border-[#0c264d]/10 align-top break-words text-[#0c264d]">
                    <strong className="text-sm font-bold block leading-tight">Anticonvulsants</strong>
                    <span className="block text-xs text-slate-600 mt-0.5">(Keppra)</span>
                  </td>
                  <td className="px-2.5 py-3 border-r border-[#0c264d]/10 align-top break-words text-[#0c264d] font-bold">
                    Vitamin B6, Folate (B9), Vitamin D
                  </td>
                  <td className="px-2.5 py-3 align-top break-words text-slate-700">
                    Vitamin B6 status is closely watched by neurologists because deficiency is linked to the irritability and mood shifts (sometimes called &ldquo;Kepprage&rdquo;) reported by some patients.
                  </td>
                </tr>
                <tr className="bg-white border-b border-[#0c264d]/15">
                  <td className="px-2.5 py-3 border-r border-[#0c264d]/10 align-top break-words text-[#0c264d]">
                    <strong className="text-sm font-bold block leading-tight">Proton Pump Inhibitors</strong>
                    <span className="block text-xs text-slate-600 mt-0.5">(Omeprazole)</span>
                  </td>
                  <td className="px-2.5 py-3 border-r border-[#0c264d]/10 align-top break-words text-[#0A9DC4] font-bold">
                    Vitamin B12, Magnesium, Iron, Zinc
                  </td>
                  <td className="px-2.5 py-3 align-top break-words text-slate-700">
                    Low B12 and iron can worsen fatigue and cognitive fog, while low zinc affects taste and smell—potentially intensifying selective eating. Reduced stomach acid may also raise risk for Small Intestinal Bacterial Overgrowth (SIBO).
                  </td>
                </tr>
                <tr className="bg-[#f4f4f4]/60">
                  <td className="px-2.5 py-3 border-r border-[#0c264d]/10 align-top break-words text-[#0c264d]">
                    <strong className="text-sm font-bold block leading-tight">Laxatives</strong>
                    <span className="block text-xs text-slate-600 mt-0.5">(MiraLAX, Senna)</span>
                    <span className="block text-xs font-medium text-[#0c264d]/80 mt-0.5">
                      Osmotic / Stimulant
                    </span>
                  </td>
                  <td className="px-2.5 py-3 border-r border-[#0c264d]/10 align-top break-words text-[#0c264d] font-bold">
                    Potassium, Magnesium, Gut Flora
                  </td>
                  <td className="px-2.5 py-3 align-top break-words text-slate-700">
                    Heavy or prolonged laxative use can flush electrolytes. Low potassium or magnesium may trigger cramping or heart palpitations, which someone with interoception differences may experience as sudden panic or acute distress.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION 5: BEYOND THE GUT (Dark Cyan #0A9DC4 — Wide Horizontal Feature Blocks)
      ========================================== */}
      <section className="bg-[#0A9DC4]/15 border-2 border-[#0A9DC4] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Beyond the Gut: Other Medical Realities
        </h2>

        {/* Wide Horizontal Feature Blocks — Alternating Clean Rounded-Square Badges */}
        <div className="max-w-5xl mx-auto space-y-4">
          {/* Standard Clean Rounded-Square Badge (Navy) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="w-10 h-10 rounded-lg bg-[#0c264d] text-white flex items-center justify-center shrink-0 shadow-sm mt-0.5">
              <Moon className="w-5 h-5 text-white" color="#ffffff" strokeWidth={2.25} />
            </div>
            <div className="pr-2 flex-1 min-w-0">
              <h3 className="text-[#0c264d] font-bold text-base mb-1">
                Sleep Disorders
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed">
                Insomnia, night waking, and shifted sleep-wake cycles are widespread across the lifespan. Consistent sensory-friendly sleep hygiene, screening for sleep apnea or low iron (ferritin), and clinician-guided melatonin are front-line supports.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">11</sup>
              </p>
            </div>
          </div>

          {/* Inverted Clean Rounded-Square Badge (Dark Cyan) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
            <div className="w-10 h-10 rounded-lg bg-[#0A9DC4] text-white flex items-center justify-center shrink-0 shadow-sm mt-0.5">
              <Zap className="w-5 h-5 text-white" color="#ffffff" strokeWidth={2.25} />
            </div>
            <div className="pr-2 flex-1 min-w-0">
              <h3 className="text-[#0c264d] font-bold text-base mb-1">
                Seizure Disorders
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed">
                Epilepsy occurs at significantly higher rates in autistic populations, with onset peaks in both early childhood and adolescence. Prompt neurology follow-ups and EEGs are important whenever unexplained staring spells, sudden regressions, or nocturnal stiffening appear.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup>
              </p>
            </div>
          </div>

          {/* Standard Clean Rounded-Square Badge (Navy) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="w-10 h-10 rounded-lg bg-[#0c264d] text-white flex items-center justify-center shrink-0 shadow-sm mt-0.5">
              <ShieldCheck className="w-5 h-5 text-white" color="#ffffff" strokeWidth={2.25} />
            </div>
            <div className="pr-2 flex-1 min-w-0">
              <h3 className="text-[#0c264d] font-bold text-base mb-1">
                Immune Dysregulation
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed">
                Research points to elevated rates of immune differences, allergies, and inflammatory conditions, underscoring the need for thorough allergy and autoimmune care rather than dismissing physical flare-ups.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">14</sup>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION 6: THE CLINIC TOOLKIT (Navy — Icon-Free 3D Accent Cards)
      ========================================== */}
      <section className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          The Clinic Toolkit: Healthcare Access
        </h2>

        {/* 4 Icon-Free 3D Accent Border Cards (Strict Navy Outer Card Rule — Zero Inner Icons/Dots) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-5xl mx-auto">
          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="pl-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-1 border-b border-gray-100 pb-1">
                Communication Access
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                Keep AAC devices, written one-page health summaries, and visual pain scales ready for every appointment, and request written dosing instructions before leaving.
              </p>
            </div>
          </div>

          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
            <div className="pl-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-1 border-b border-gray-100 pb-1">
                Sensory Shields
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                Bring weighted lap pads, sunglasses, or noise-canceling headphones, and ask clinics for car check-in or dimmed exam-room lighting to cut waiting-room overwhelm.
              </p>
            </div>
          </div>

          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
            <div className="pl-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-1 border-b border-gray-100 pb-1">
                Routine Preventive Care
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                Sensory barriers frequently delay routine dental, vision, and preventive screenings; gradual desensitization visits and autism-informed clinics help keep routine care accessible.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">7</sup>
              </p>
            </div>
          </div>

          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="pl-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-1 border-b border-gray-100 pb-1">
                Adult Transition
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                Start planning the transition from pediatric specialists to adult primary and specialty providers well before age 18 to avoid gaps in prescriptions and monitoring.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">10</sup>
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
            <p>1. Pelton, R., LaValle, J. B., Hawkins, E. B., &amp; Krinsky, D. L. (2001). <i>Drug-Induced Nutrient Depletion Handbook</i>. Lexi-Comp.</p>
            <p>2. Tuchman, R., &amp; Rapin, I. (2002). Epilepsy in autism. <i>The Lancet Neurology</i>.</p>
            <p>3. Buie, T., et al. (2010). Evaluation, diagnosis, and treatment of gastrointestinal disorders in individuals with ASDs: a consensus report. <i>Pediatrics</i>.</p>
            <p>4. Rossignol, D. A., &amp; Frye, R. E. (2011). Melatonin in autism spectrum disorders: a systematic review and meta-analysis. <i>Developmental Medicine &amp; Child Neurology</i>.</p>
            <p>5. Williams, K., et al. (2013). Selective serotonin reuptake inhibitors (SSRIs) for autism spectrum disorders (ASD). <i>Cochrane Database of Systematic Reviews</i>.</p>
            <p>6. McElhanon, B. O., et al. (2014). Gastrointestinal symptoms in autism spectrum disorder: a meta-analysis. <i>Pediatrics</i>.</p>
            <p>7. Nicolaidis, C., et al. (2014). Healthcare experiences of autistic adults. <i>Journal of General Internal Medicine</i>.</p>
            <p>8. Tabbers, M. M., DiLorenzo, C., Berger, M. Y., et al. (2014). Evaluation and treatment of functional constipation in infants and children: evidence-based recommendations from ESPGHAN and NASPGHAN. <i>Journal of Pediatric Gastroenterology and Nutrition</i>, 58(2), 258–274.</p>
            <p>9. Volkmar, F., et al. (2014). Practice parameter for the assessment and treatment of children and adolescents with autism spectrum disorder. <i>Journal of the American Academy of Child &amp; Adolescent Psychiatry</i>.</p>
            <p>10. Cheak-Zamora, N. C., et al. (2015). Health care transition in youth with autism spectrum disorder. <i>Pediatrics</i>.</p>
            <p>11. Devnani, P. A., &amp; Hegde, A. U. (2015). Autism and sleep disorders. <i>Journal of Pediatric Neurosciences</i>.</p>
            <p>12. Fung, L. K., et al. (2016). Pharmacologic treatment of severe irritability and problem behaviors in autism: A systematic review and meta-analysis. <i>Pediatrics</i>.</p>
            <p>13. Besag, F. M. C. (2018). Epilepsy in patients with autism: links, risks and treatment challenges. <i>Neuropsychiatric Disease and Treatment</i>.</p>
            <p>14. Hughes, H. K., et al. (2018). Immune dysfunction and autoimmunity as pathological mechanisms in autism spectrum disorders. <i>Frontiers in Cellular Neuroscience</i>.</p>
            <p>15. Lai, M. C., et al. (2019). Evidence-based support for autistic people across the lifespan. <i>The Lancet</i>.</p>
            <p>16. Cortese, S., et al. (2020). Pharmacological treatment of attention deficit hyperactivity disorder in children and adolescents with autism spectrum disorder: A systematic review. <i>Autism</i>.</p>
            <p>17. Gearry, R., Fukudo, S., Barbara, G., et al. (2023). Consumption of 2 Green Kiwifruits Daily Improves Constipation and Abdominal Comfort—Results of an International Multicenter Randomized Controlled Trial. <i>The American Journal of Gastroenterology</i>, 118(6), 1058–1068.</p>
          </div>
        </div>

        {/* BACKGROUND SOURCES: CYAN */}
        <div>
          <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
            Background Sources
          </h4>
          <ul className="list-none text-xs space-y-3 text-slate-600 leading-relaxed p-0 m-0" style={{ textIndent: 0 }}>
            <li>Academic Autism Spectrum Partnership in Research and Education (AASPIRE). Healthcare Toolkit for Patients and Providers.</li>
            <li>Autistic Self Advocacy Network (ASAN). Navigating Healthcare: A Guide for Autistic Adults.</li>
            <li>North American Society for Pediatric Gastroenterology, Hepatology and Nutrition (NASPGHAN). Constipation Resources for Families.</li>
          </ul>
        </div>
      </div>
    </article>
  );
}