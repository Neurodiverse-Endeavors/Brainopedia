import {
  Activity,
  CloudRain,
  Zap,
  RefreshCw,
  Moon,
  MessageSquare,
  SlidersHorizontal,
  BatteryCharging,
  LifeBuoy,
  HeartHandshake,
  Sparkles,
  Users,
} from 'lucide-react';
import { ASDComorbidities } from '../../../infographics/ASDComorbidities';
import { ImageWithFallback } from '../../../figma/ImageWithFallback';

interface MentalHealthContentProps {
  setCurrentArticle?: (article: string) => void;
}

const therapyAdaptations = [
  {
    name: 'Adapted Cognitive Behavioral Therapy (CBT)',
    tag: 'Anxiety & Mood',
    subtitle: 'Concrete Language, Visuals & Validating Real Barriers',
    citation: '7',
    stripe: 'bg-[#0A9DC4]',
    tagClass: 'bg-[#0A9DC4] text-white',
    whatToAskFor:
      'Standard CBT asks clients to challenge "irrational thoughts," which can feel invalidating when anxiety stems from very real sensory pain or past social rejection. Ask for an autism-adapted approach that separates genuine environmental stressors from anxious predictions, swaps vague metaphors for clear visual charts, incorporates favorite interests, and sends brief written takeaways after sessions.',
  },
  {
    name: 'Adapted Dialectical Behavior Therapy (DBT)',
    tag: 'Emotion Regulation',
    subtitle: 'Structured Distress Tolerance & Paced Skills',
    citation: '8, 9',
    stripe: 'bg-[#ffd166]',
    tagClass: 'bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25',
    whatToAskFor:
      'A 2025 randomized controlled trial found DBT significantly reduced emotion dysregulation and depressive symptoms in autistic adults—largely by helping participants recognize and label internal emotions more clearly. Because standard DBT can be mentally demanding, clinical reviews recommend sensory-friendly distress tolerance tools, clear written skill cards, and shorter or gentler pacing to prevent session fatigue.',
  },
  {
    name: 'ACT & Trauma-Informed Approaches',
    tag: 'Values & Safety',
    subtitle: 'Living Authentically & Healing Chronic Invalidation',
    stripe: 'bg-[#0A9DC4]',
    tagClass: 'bg-[#0A9DC4] text-white',
    whatToAskFor:
      'Acceptance and Commitment Therapy (ACT) helps autistic people build lives around personal values and self-compassion rather than fighting their own neurotype. If you carry trauma from bullying, masking pressure, or invalidating care, look for trauma-informed clinicians (including autism-adapted EMDR or somatic pacing) who go slowly, check consent often, and never require closed-eye stillness if it feels unsafe.',
  },
  {
    name: 'Scaffolding Alexithymia & Interoception',
    tag: 'Naming Feelings',
    subtitle: 'Tools When "How Do You Feel?" Draws a Blank',
    citation: '10',
    stripe: 'bg-[#ffd166]',
    tagClass: 'bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25',
    whatToAskFor:
      'Meta-analytic research shows roughly half of autistic people experience alexithymia—difficulty identifying or describing emotions in the moment. If open-ended feeling questions leave you frozen, ask your therapist to start with concrete physical clues (tight chest, hot face, heavy limbs), use visual emotion wheels or 1–10 intensity scales, and welcome emailed or written thoughts between visits.',
  },
];

export function MentalHealthContent({ setCurrentArticle }: MentalHealthContentProps) {
  const handleBackToTherapies = () => {
    if (typeof window !== 'undefined') {
      sessionStorage.setItem('asdSupportPendingTab', 'therapies');
    }
    setCurrentArticle?.('autism-support-therapies');
  };

  return (
    <article className="space-y-8 text-[#0c264d] font-spartan max-w-6xl mx-auto w-full min-w-0 animate-fadeIn">
      {/* ===== PAGE HEADER (H1 + SINGLE RESPONSIVE COMPACT BACK BUTTON) ===== */}
      <div className="pb-6 border-b-4 border-[#0c264d] mb-8 mt-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <h1 className="text-2xl lg:text-3xl font-normal text-[#0c264d] leading-tight min-w-0">
          Mental Health &amp; Wellbeing
        </h1>
        <button
          type="button"
          onClick={handleBackToTherapies}
          className="bg-[#ffd166] hover:bg-[#0c264d] text-[#0c264d] hover:text-white font-normal py-2.5 px-4 rounded-lg transition-colors duration-200 flex items-center gap-1.5 whitespace-nowrap shrink-0 shadow-sm self-start md:self-center text-sm"
        >
          <span className="text-lg leading-none">←</span>
          Therapies
        </button>
      </div>

      {/* ==========================================
          SECTION 1: CO-OCCURRING CONDITIONS (Dark Cyan #0A9DC4 Outer Card — Consistent Smaller Double-Ring Circle Badges)
      ========================================== */}
      <section className="bg-[#0A9DC4]/15 border-2 border-[#0A9DC4] rounded-xl p-6 shadow-sm flow-root">
        <p className="text-xs uppercase tracking-wider text-[#0c264d] font-bold text-center mb-1">
          Wellbeing &amp; Whole-Person Health
        </p>
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Co-Occurring Health, Neurodevelopmental &amp; Sleep Conditions
        </h2>

        <p className="w-full text-sm text-slate-700 leading-relaxed text-left mb-8">
          Autistic individuals experience notably higher rates of co-occurring conditions—spanning neurodevelopmental overlap (such as ADHD), physiological and circadian sleep differences, and mental health conditions like anxiety, depression, and OCD. While shared neurobiology plays a role, emotional distress is often amplified by the chronic strain of living in environments not built for neurodivergent needs. Below this prevalence overview, you&apos;ll find practical guidance on adapting therapy for autistic minds, telling burnout apart from depression, and making appointments work in real life.
        </p>

        {/* Infographic Container (Preserved max-w-xl Oversized Diagram Rule) */}
        <div className="w-full max-w-xl mx-auto min-w-0 mb-8 bg-white p-5 sm:p-6 rounded-xl shadow-sm border border-[#0A9DC4]/30">
          <ASDComorbidities />
        </div>

        {/* 5 Uniform Cards — Consistent Smaller Double-Ring Circle Badges (No Dots or Diamonds) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
          {/* Standard Double-Ring Circle Badge (Dark Cyan + Gold) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
            <div className="w-10 h-10 rounded-full bg-[#0A9DC4] text-white flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166] mt-0.5">
              <Activity className="w-5 h-5 text-white" color="#ffffff" strokeWidth={2.25} />
            </div>
            <div className="pr-2 flex-1 min-w-0">
              <h3 className="text-[#0c264d] font-bold text-base mb-1">
                Anxiety (20–42% prevalence)
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed text-left">
                Often tied to sensory overload, unannounced transitions, and social unpredictability.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1, 2</sup>
              </p>
            </div>
          </div>

          {/* Inverted Twin Double-Ring Circle Badge (Gold + Dark Cyan) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
            <div className="w-10 h-10 rounded-full bg-[#ffd166] text-[#0c264d] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0A9DC4] mt-0.5">
              <CloudRain className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
            </div>
            <div className="pr-2 flex-1 min-w-0">
              <h3 className="text-[#0c264d] font-bold text-base mb-1">
                Depression (11–37% prevalence)
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed text-left">
                Frequently linked to social isolation, chronic invalidation, and the exhaustion of masking.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1, 3</sup>
              </p>
            </div>
          </div>

          {/* Inverted Twin Double-Ring Circle Badge (Gold + Dark Cyan) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
            <div className="w-10 h-10 rounded-full bg-[#ffd166] text-[#0c264d] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0A9DC4] mt-0.5">
              <Zap className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
            </div>
            <div className="pr-2 flex-1 min-w-0">
              <h3 className="text-[#0c264d] font-bold text-base mb-1">
                ADHD (28–40% prevalence)
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed text-left">
                A co-occurring neurodevelopmental profile sharing executive function, attention, and sensory traits.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1, 4</sup>
              </p>
            </div>
          </div>

          {/* Standard Double-Ring Circle Badge (Dark Cyan + Gold) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
            <div className="w-10 h-10 rounded-full bg-[#0A9DC4] text-white flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166] mt-0.5">
              <RefreshCw className="w-5 h-5 text-white" color="#ffffff" strokeWidth={2.25} />
            </div>
            <div className="pr-2 flex-1 min-w-0">
              <h3 className="text-[#0c264d] font-bold text-base mb-1">
                OCD (9–24% prevalence)
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed text-left">
                Driven by intrusive, distressing thoughts—distinct from comforting autistic routines or stimming.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1, 5</sup>
              </p>
            </div>
          </div>

          {/* Wide Full-Width Card — Matching Inverted Double-Ring Circle Badge (Gold + Dark Cyan) */}
          <div className="md:col-span-2 flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
            <div className="w-10 h-10 rounded-full bg-[#ffd166] text-[#0c264d] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0A9DC4] mt-0.5">
              <Moon className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
            </div>
            <div className="pr-2 flex-1 min-w-0">
              <h3 className="text-[#0c264d] font-bold text-base mb-1">
                Sleep Disorders (40–80% prevalence)
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed text-left">
                Physiological and circadian sleep differences—including delayed melatonin onset and sensory arousal—directly shape daytime energy, focus, and emotional regulation.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">6</sup>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION 2: ADAPTING THERAPY FOR AUTISTIC MINDS (Gold #ffd166 Outer Card — Icon-Free Split-Rail Dossier)
      ========================================== */}
      <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
        <p className="text-xs uppercase tracking-wider text-[#0c264d] font-bold text-center mb-1">
          Practical Care Advice
        </p>
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          What Actually Helps: Adapting Therapy for Autistic Minds
        </h2>

        <p className="w-full text-sm text-slate-700 leading-relaxed text-left mb-6">
          Many autistic children, teens, and adults leave standard talk therapy feeling misunderstood—not because therapy cannot help, but because off-the-shelf protocols are rarely designed for literal processing, sensory load, or alexithymia.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">7</sup> Knowing what concrete adaptations to ask for turns therapy into a genuinely useful partnership:
        </p>

        {/* Icon-Free Split-Rail Dossier (4 / 8 Layout — Zero Icons, Dots, or Diamonds) */}
        <div className="w-full space-y-4">
          {therapyAdaptations.map((item) => (
            <div
              key={item.name}
              className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-gray-200"
            >
              <div className={`absolute left-0 top-0 bottom-0 w-1.5 ${item.stripe}`}></div>
              <div className="lg:col-span-4 min-w-0 bg-[#f4f4f4]/70 p-5 pl-6 flex flex-col justify-center gap-2">
                <span
                  className={`${item.tagClass} text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded inline-block max-w-full whitespace-nowrap shrink-0 self-start`}
                >
                  {item.tag}
                </span>
                <h3 className="text-[#0c264d] font-bold text-base">
                  {item.name}
                  {item.citation && (
                    <sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">
                      {item.citation}
                    </sup>
                  )}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed text-left">
                  {item.subtitle}
                </p>
              </div>
              <div className="lg:col-span-8 min-w-0 p-5 flex items-center">
                <p className="text-sm text-slate-700 leading-relaxed text-left">
                  {item.whatToAskFor}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ==========================================
          SECTION 3: THREATS TO WELLBEING & BURNOUT VS. DEPRESSION (Dark Cyan #0A9DC4 Outer Card — Icon-Free 3D Blocks + Broadsheet Ledger)
      ========================================== */}
      <section className="bg-[#0A9DC4]/15 border-2 border-[#0A9DC4] rounded-xl p-6 shadow-sm flow-root">
        <p className="text-xs uppercase tracking-wider text-[#0c264d] font-bold text-center mb-1">
          Recognizing Root Drivers
        </p>
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Threats to Wellbeing &amp; Autistic Burnout
        </h2>

        <ImageWithFallback
          src="/images/autism/autism-living-MHandWtab-head-sideview.webp"
          alt="Side profile of a head representing threats to autistic wellbeing"
          className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#0A9DC4]"
        />

        <p className="w-full text-sm text-slate-700 leading-relaxed text-left mb-6">
          Before assuming mental health distress is purely chemical, it helps to look at the daily load placed on the nervous system. Three recurring environmental pressures drive a huge share of autistic anxiety, shutdowns, and exhaustion:
        </p>

        {/* Wide Horizontal 3D Accent Blocks (Icon-Free) */}
        <div className="w-full space-y-4 mb-6">
          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
            <div className="pl-2">
              <h3 className="text-[#0c264d] font-bold text-base mb-1 border-b border-gray-100 pb-1">
                Masking &amp; Camouflaging
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed text-left">
                Consciously or unconsciously suppressing natural stims, sensory needs, and communication styles to appear neurotypical—a primary driver of chronic exhaustion and autistic burnout.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">11</sup>
              </p>
            </div>
          </div>

          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
            <div className="pl-2">
              <h3 className="text-[#0c264d] font-bold text-base mb-1 border-b border-gray-100 pb-1">
                Chronic Invalidation
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed text-left">
                Repeatedly being told that painful sensory overload, executive exhaustion, or social fatigue &ldquo;aren&apos;t real,&rdquo; which erodes self-trust and makes asking for help feel unsafe.
              </p>
            </div>
          </div>

          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
            <div className="pl-2">
              <h3 className="text-[#0c264d] font-bold text-base mb-1 border-b border-gray-100 pb-1">
                Lack of Autonomy
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed text-left">
                Having little say over daily schedules, sensory environments, body boundaries, or support goals at school, work, or in clinical settings.
              </p>
            </div>
          </div>
        </div>

        {/* Broadsheet Monograph Comparison: Autistic Burnout vs. Clinical Depression */}
        <div className="w-full bg-white rounded-xl border border-[#0c264d]/20 shadow-sm overflow-hidden">
          <div className="bg-[#0c264d] text-white px-6 py-3.5 flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-bold text-base text-white">
              Why the Distinction Matters: Autistic Burnout vs. Clinical Depression<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">11</sup>
            </h3>
            <span className="inline-block max-w-full bg-[#ffd166] text-[#0c264d] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
              Key Difference
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-gray-200">
            <div className="p-6 border-t-4 border-[#0A9DC4] space-y-2.5">
              <h4 className="text-[#0c264d] font-bold text-sm pb-1.5 border-b border-gray-100">
                Autistic Burnout (Chronic Resource Depletion)
              </h4>
              <p className="text-xs text-slate-700 leading-relaxed text-left">
                Defined by lasting exhaustion, temporary loss of everyday skills (speech, cooking, executive function), and sharply lower sensory tolerance when life demands outpace support.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">11</sup>
              </p>
              <p className="text-xs text-slate-700 leading-relaxed text-left">
                <strong className="text-[#0c264d]">What helps most:</strong> Lowering non-essential demands, deep sensory rest, unmasking in safe spaces, and time off from socializing. Standard &ldquo;push yourself to get out more&rdquo; depression advice often makes burnout much worse.
              </p>
            </div>

            <div className="p-6 border-t-4 border-[#ffd166] bg-[#f4f4f4]/50 space-y-2.5">
              <h4 className="text-[#0c264d] font-bold text-sm pb-1.5 border-b border-gray-200">
                Clinical Depression (or Overlapping Burnout + Depression)
              </h4>
              <p className="text-xs text-slate-700 leading-relaxed text-left">
                Marked by persistent low mood, hopelessness, or losing pleasure even in deeply loved special interests—and can occur alongside prolonged burnout.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3, 11</sup>
              </p>
              <p className="text-xs text-slate-700 leading-relaxed text-left">
                <strong className="text-[#0c264d]">What helps most:</strong> Autism-informed therapy, medical screening (checking sleep, iron, thyroid, or medication options with an autism-knowledgeable prescriber), and gentle reconnection paced around your energy limits.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION 4: PRACTICAL PLAYBOOK — FINDING SUPPORT & EVERYDAY STRATEGIES (Gold #ffd166 Outer Card — Consistent Bare Open High-Contrast Icons)
      ========================================== */}
      <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
        <p className="text-xs uppercase tracking-wider text-[#0c264d] font-bold text-center mb-1">
          Step-by-Step Support Tools
        </p>
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Practical Advice: Finding Care &amp; Protecting Your Energy
        </h2>

        <p className="w-full text-sm text-slate-700 leading-relaxed text-left mb-6">
          Whether you are looking for a therapist for yourself, supporting an autistic child or teen, or trying to stay steady between appointments, small practical adjustments make mental health care far more accessible:
        </p>

        {/* Wide Horizontal Feature Blocks — Consistent Bare Open High-Contrast Icons + w-1.5 Left Stripes (No Badges, Dots, or Diamonds) */}
        <div className="w-full space-y-4">
          <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
            <div className="pl-2 flex flex-col sm:flex-row items-start gap-4">
              <MessageSquare
                className="w-6 h-6 text-[#0c264d] shrink-0 mt-0.5"
                color="#0c264d"
                strokeWidth={2.25}
              />
              <div className="flex-1 min-w-0 space-y-2">
                <h3 className="text-[#0c264d] font-bold text-base">
                  Questions to Ask Before Booking a Therapist
                </h3>
                <ul className="list-disc ml-5 text-xs text-slate-700 space-y-1.5 leading-relaxed text-left">
                  <li>
                    &ldquo;Have you worked with autistic clients before, and how do you usually adapt sessions for sensory or literal-processing needs?&rdquo;
                  </li>
                  <li>
                    &ldquo;How do you tell the difference between autistic burnout and clinical depression?&rdquo;
                  </li>
                  <li>
                    &ldquo;Are you comfortable if I stim, skip eye contact, keep my camera off, or send notes ahead of time?&rdquo;
                  </li>
                  <li>
                    &ldquo;Will our goals focus on reducing distress and building tools—not helping me mask harder?&rdquo;
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
            <div className="pl-2 flex flex-col sm:flex-row items-start gap-4">
              <SlidersHorizontal
                className="w-6 h-6 text-[#0c264d] shrink-0 mt-0.5"
                color="#0c264d"
                strokeWidth={2.25}
              />
              <div className="flex-1 min-w-0 space-y-1.5">
                <h3 className="text-[#0c264d] font-bold text-base">
                  Make Therapy Sessions Sensory- &amp; Communication-Friendly
                </h3>
                <p className="text-sm text-slate-700 leading-relaxed text-left">
                  You are allowed to customize the therapy room or telehealth setup on day one. Ask to dim overhead lights, sit on the floor or bring a fidget, use text chat when tough topics make talking hard, receive a simple agenda before sessions, or pause 10 minutes early for a quiet decompression wrap-up so you do not walk out dysregulated.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
            <div className="pl-2 flex flex-col sm:flex-row items-start gap-4">
              <BatteryCharging
                className="w-6 h-6 text-[#0c264d] shrink-0 mt-0.5"
                color="#0c264d"
                strokeWidth={2.25}
              />
              <div className="flex-1 min-w-0 space-y-1.5">
                <h3 className="text-[#0c264d] font-bold text-base">
                  Everyday Habits Between Appointments
                </h3>
                <p className="text-sm text-slate-700 leading-relaxed text-left">
                  Mental health does not happen only in a 50-minute session. Protect 20–30 demand-free decompression minutes after school, work, or errands; budget energy ahead of busy social days; rule out physical drains like chronic sleep loss or stomach pain; and check whether reducing one recurring sensory stressor frees up more calm than pushing through it.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
            <div className="pl-2 flex flex-col sm:flex-row items-start gap-4">
              <LifeBuoy
                className="w-6 h-6 text-[#0c264d] shrink-0 mt-0.5"
                color="#0c264d"
                strokeWidth={2.25}
              />
              <div className="flex-1 min-w-0 space-y-1.5">
                <h3 className="text-[#0c264d] font-bold text-base">
                  Crisis Plans When Speaking Goes Offline
                </h3>
                <p className="text-sm text-slate-700 leading-relaxed text-left">
                  During severe overwhelm, meltdown, or suicidal distress, phone calls can feel impossible. Build a short written reset plan while you are calm—listing sensory grounding steps, safe contacts, and non-voice crisis options (in the U.S., you can <strong>text or chat 988</strong> anytime without speaking out loud, or text <strong>HOME to 741741</strong>).
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION 5: PROTECTIVE FACTORS (Dark Cyan #0A9DC4 Outer Card — Clean Flat Rounded-Square Badges ONLY, Zero Dots/Diamonds)
      ========================================== */}
      <section className="bg-[#0A9DC4]/15 border-2 border-[#0A9DC4] rounded-xl p-6 shadow-sm flow-root">
        <p className="text-xs uppercase tracking-wider text-[#0c264d] font-bold text-center mb-1">
          Sustaining Long-Term Wellbeing
        </p>
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Protective Factors
        </h2>

        {/* Centered Looping MP4/WebP Video (Preserved Verbatim Asset Path) */}
        <div className="mx-auto w-96 max-w-full mb-6">
          <video
            poster="/images/autism/autism-living-MHandWtab-female-motion.webp"
            className="w-full h-auto rounded-lg shadow-sm border border-[#0A9DC4]"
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
              className="block mx-auto w-96 max-w-full h-auto rounded-lg shadow-sm border border-[#0A9DC4]"
            />
          </video>
        </div>

        <p className="w-full text-sm text-slate-700 leading-relaxed text-left mb-6">
          Good mental health care isn&apos;t only about putting out fires—it is also about building daily anchors that refill your internal battery over the long run:
        </p>

        {/* 3 Uniform Cards — Clean Flat Rounded-Square Badges ONLY (No Dots, No Diamonds) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
          {/* Standard Flat Rounded-Square Badge (Dark Cyan) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
            <div className="w-10 h-10 rounded-lg bg-[#0A9DC4] text-white flex items-center justify-center shrink-0 shadow-sm mt-0.5">
              <HeartHandshake className="w-5 h-5 text-white" color="#ffffff" strokeWidth={2.25} />
            </div>
            <div className="pr-2 flex-1 min-w-0">
              <h3 className="text-[#0c264d] font-bold text-base mb-1">
                Neuro-Affirming Support
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed text-left">
                Healthcare, accommodations, and relationships that respect autistic communication and sensory needs without demanding conformity—and treat your boundaries as valid from the start.
              </p>
            </div>
          </div>

          {/* Inverted Twin Flat Rounded-Square Badge (Gold + Explicit Navy Icon + Border) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
            <div className="w-10 h-10 rounded-lg bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 flex items-center justify-center shrink-0 shadow-sm mt-0.5">
              <Sparkles className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
            </div>
            <div className="pr-2 flex-1 min-w-0">
              <h3 className="text-[#0c264d] font-bold text-base mb-1">
                Special Interests &amp; Flow
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed text-left">
                Making guilt-free, unhurried time for deep passions, hobbies, and sensory joy—which naturally calm the nervous system and restore resilience far better than forced relaxation.
              </p>
            </div>
          </div>

          {/* Full-Width Card — Matching Standard Flat Rounded-Square Badge (Dark Cyan) */}
          <div className="md:col-span-2 flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
            <div className="w-10 h-10 rounded-lg bg-[#0A9DC4] text-white flex items-center justify-center shrink-0 shadow-sm mt-0.5">
              <Users className="w-5 h-5 text-white" color="#ffffff" strokeWidth={2.25} />
            </div>
            <div className="pr-2 flex-1 min-w-0">
              <h3 className="text-[#0c264d] font-bold text-base mb-1">
                Autistic &amp; Neurodivergent Community
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed text-left">
                Connecting with fellow autistic peers—online or in local interest groups—where direct communication, natural body language, and shared lived experiences are immediately understood without exhausting translation.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== BOTTOM BACK BUTTON ===== */}
      <div className="mt-8 mb-12 flex justify-end w-full clear-both">
        <button
          type="button"
          onClick={handleBackToTherapies}
          className="bg-[#ffd166] hover:bg-[#0c264d] text-[#0c264d] hover:text-white font-normal py-3 px-6 rounded-lg transition-colors duration-200 flex items-center gap-2 whitespace-nowrap shrink-0 shadow-sm text-sm"
        >
          <span className="text-xl">←</span>
          Therapies
        </button>
      </div>

      {/* ===== REFERENCES SECTION (FLUSH, SELF-CONTAINED, CLEAN CITATION FORMAT) ===== */}
      <div className="clear-both mt-16 font-spartan">
        <h3 className="font-bold mb-5 text-xl text-[#0c264d]">References</h3>

        {/* CITED STUDIES: GREEN (Order of First Appearance) */}
        <div className="mb-6">
          <h4 className="text-sm uppercase tracking-wider text-[#10b981] font-bold mb-3 border-b border-[#10b981] border-opacity-20 pb-1">
            Cited Studies &amp; Statistics
          </h4>
          <div
            className="text-xs space-y-3 text-slate-600 leading-relaxed text-left"
            style={{ textIndent: 0 }}
          >
            <p>
              1. Lai, M.-C., et al. (2019). Prevalence of co-occurring mental health diagnoses in the autism population: a systematic review and meta-analysis. <i>The Lancet Psychiatry</i>.
            </p>
            <p>
              2. Hollocks, M. J., et al. (2019). Anxiety and depression in adults with autism spectrum disorder: a systematic review and meta-analysis. <i>Psychological Medicine</i>.
            </p>
            <p>
              3. Hudson, C. C., Hall, L., &amp; Harkness, K. L. (2019). Prevalence of depressive disorders in individuals with autism spectrum disorder: a meta-analysis. <i>Journal of Abnormal Child Psychology</i>.
            </p>
            <p>
              4. Rong, Y., Yang, C.-J., Jin, Y., &amp; Wang, Y. (2021). Prevalence of attention-deficit/hyperactivity disorder in individuals with autism spectrum disorder: A meta-analysis. <i>Research in Autism Spectrum Disorders</i>.
            </p>
            <p>
              5. Mutluer, T., et al. (2022). Population-based psychiatric comorbidity in children and adolescents with autism spectrum disorder: A meta-analysis. <i>Frontiers in Psychiatry</i>.
            </p>
            <p>
              6. Carmassi, C., et al. (2019). Systematic review of sleep disturbances and circadian sleep desynchronization in autism spectrum disorder: Toward an integrative and comprehensive model. <i>Frontiers in Psychiatry</i>.
            </p>
            <p>
              7. Cooper, K., Loades, M. E., &amp; Russell, A. J. (2018). Adapting psychological therapies for autism – therapist experience, skills and confidence. <i>Research in Autism Spectrum Disorders</i>.
            </p>
            <p>
              8. Bemmouna, D., Rabot, E., Coutelle, R., et al. (2025). Dialectical Behaviour Therapy to Treat Emotion Dysregulation in Autistic Adults without Intellectual Disability: A Randomised Controlled Trial. <i>Psychotherapy and Psychosomatics</i>.
            </p>
            <p>
              9. Weiner, L., Bemmouna, D., Costache, M. E., &amp; Martz, E. (2025). Dialectical Behavior Therapy in Autism. <i>Current Psychiatry Reports</i>.
            </p>
            <p>
              10. Kinnaird, E., Stewart, C., &amp; Tchanturia, K. (2019). Investigating alexithymia in autism: A systematic review and meta-analysis. <i>European Psychiatry</i>.
            </p>
            <p>
              11. Raymaker, D. M., Teo, A. R., Steckler, N. A., et al. (2020). &ldquo;Having all of your internal resources exhausted beyond measure and being left with no clean-up crew&rdquo;: Defining autistic burnout. <i>Autism in Adulthood</i>.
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
              Academic Autism Spectrum Partnership in Research and Education (AASPIRE). <i>Healthcare Toolkit for Autistic Adults and Primary Care Providers</i>.
            </li>
            <li>
              Autistic Women &amp; Nonbinary Network (AWN). <i>Mental Health and Wellbeing Resources</i>.
            </li>
            <li>
              National Institute for Health and Care Excellence (NICE). <i>Autism Spectrum Disorder in Adults: Diagnosis and Management (Adapted Psychological Interventions)</i>.
            </li>
            <li>
              Weiner, L., &amp; Bemmouna, D. (2025). &lsquo;I live with my emotions much better now&rsquo;: A qualitative study of autistic adults&apos; subjective experience of dialectical behaviour therapy. <i>Autism</i>.
            </li>
          </ul>
        </div>
      </div>
    </article>
  );
}