import {
  Activity,
  Moon,
  Utensils,
  AlertCircle,
  ClipboardList,
  Stethoscope,
  Compass,
} from 'lucide-react';
import { ImageWithFallback } from '../../../figma/ImageWithFallback';

interface AutismGutSymptomsProps {
  setCurrentArticle?: (article: string) => void;
}

const commonGiPatterns = [
  {
    name: 'Constipation & "Hidden" (Occult) Constipation',
    tag: 'Most Common',
    subtitle: 'Slowed Motility, Hard Stools & Overflow Diarrhea',
    citation: '3, 4',
    stripe: 'bg-[#576d8e]',
    tagClass: 'bg-[#576d8e] text-[#ffd166]',
    summary:
      'Constipation is one of the most frequent physical complaints across the autism spectrum, yet it is easily missed. Even when someone passes small pellets—or watery liquid stool leaking around a blockage (overflow diarrhea)—hard stool can still be backed up high in the colon, stretching the bowel wall and causing persistent cramping, nausea, and appetite loss.',
  },
  {
    name: 'Acid Reflux (GERD) & Esophageal Inflammation (EoE)',
    tag: 'Upper GI',
    subtitle: 'Heartburn, Sour Burps & Painful Swallowing',
    citation: '3, 4',
    stripe: 'bg-[#ffd166]',
    tagClass: 'bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25',
    summary:
      'Gastroesophageal reflux disease (GERD) occurs when stomach acid irritates the food pipe, while Eosinophilic Esophagitis (EoE) is an allergic inflammation of the esophagus that makes swallowing genuinely painful. Both can trigger frequent throat clearing, sour breath, gagging, coughing when lying down, or needing large gulps of water to wash down dry foods.',
  },
  {
    name: 'Abdominal Pain, Bloating & IBS-Type Patterns',
    tag: 'Gut Sensitivity',
    subtitle: 'Cramping, Trapped Gas & Stress-Linked Flares',
    citation: '1',
    stripe: 'bg-[#576d8e]',
    tagClass: 'bg-[#576d8e] text-[#ffd166]',
    summary:
      'Many autistic children, teens, and adults experience heightened visceral sensitivity—meaning normal gas movement or stretching in the digestive tract registers as sharp pain. Visible bloating, post-meal cramping, or swinging between loose and hard stools often intensifies during high-stress transitions, school starts, or prolonged sensory overload.',
  },
  {
    name: 'Food Intolerances, Celiac Disease & IBD',
    tag: 'Medical Rule-Outs',
    subtitle: 'Separating Sensory Nausea From Immune or Enzyme Causes',
    citation: '3',
    stripe: 'bg-[#ffd166]',
    tagClass: 'bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25',
    summary:
      'Lactose intolerance, IgE-mediated food allergies, celiac disease (an autoimmune reaction to gluten), and inflammatory bowel disease (IBD) all require standard medical testing rather than guesswork. Notably, celiac blood screening only works accurately while someone is still eating gluten regularly—making medical evaluation before cutting food groups especially important.',
  },
];

const hiddenPainCues = [
  {
    title: 'Body & Posture Clues',
    desc: 'Pressing the belly firmly over couch arms, table edges, pillows, or a caregiver’s knee; hunching forward after meals; pacing restlessly; tapping or pressing the chest, jaw, or stomach; or sudden unexplained facial grimacing.',
    inverted: false,
    Icon: Activity,
  },
  {
    title: 'Sleep Disruption Clues',
    desc: 'Waking abruptly 1 to 2 hours after falling asleep (a classic window for acid reflux or trapped gas), restless thrashing, arching the back, needing to be propped upright, or suddenly refusing to lie flat at bedtime.',
    inverted: true,
    Icon: Moon,
  },
  {
    title: 'Mealtime Shift Clues',
    desc: 'Abruptly dropping a longtime favorite safe food, chewing food and spitting it out, gagging at previously tolerated smells, pushing plates away after just two bites, or drinking excessive liquid between every mouthful.',
    inverted: false,
    Icon: Utensils,
  },
  {
    title: 'Regulation & Behavior Clues',
    desc: 'Sudden spikes in irritability, tearfulness, meltdowns, or self-injury (such as hitting the jaw, chest, or belly) that appear out of nowhere when nothing in the external sensory environment or daily routine changed.',
    inverted: true,
    Icon: AlertCircle,
  },
];

export function AutismGutSymptoms({ setCurrentArticle }: AutismGutSymptomsProps) {
  const handleBackToSymptoms = () => {
    if (typeof window !== 'undefined') {
      sessionStorage.setItem('asdSymptomsPendingTab', 'additional');
    }
    setCurrentArticle?.('autism-symptoms');
  };

  return (
    <article className="space-y-8 text-[#0c264d] font-spartan max-w-6xl mx-auto w-full min-w-0 animate-fadeIn">
      {/* ===== PAGE HEADER (H1 + SINGLE RESPONSIVE COMPACT BACK BUTTON ONLY) ===== */}
      <div className="pb-6 border-b-4 border-[#0c264d] mb-8 mt-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <h1 className="text-2xl lg:text-3xl font-normal text-[#0c264d] leading-tight min-w-0">
          Autism &amp; Gut Symptoms
        </h1>
        <button
          type="button"
          onClick={handleBackToSymptoms}
          className="bg-[#ffd166] hover:bg-[#0c264d] text-[#0c264d] hover:text-white font-normal py-2.5 px-4 rounded-lg transition-colors duration-200 flex items-center gap-1.5 whitespace-nowrap shrink-0 shadow-sm self-start md:self-center text-sm"
        >
          <span className="text-lg leading-none">←</span>
          Autism Symptoms
        </button>
      </div>

      {/* ==========================================
          SECTION 1: WHY GUT SYMPTOMS HAPPEN SO OFTEN (Canva Slate #576d8e — Architectural Bento)
      ========================================== */}
      <section className="bg-[#576d8e]/20 border-2 border-[#576d8e] rounded-xl p-6 shadow-sm flow-root">
        <p className="text-xs uppercase tracking-wider text-[#0c264d] font-bold text-center mb-1">
          Physical Health Across the Spectrum
        </p>
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Why Gut Symptoms Happen So Often in Autism
        </h2>

        <ImageWithFallback
          src="/images/autism/autism-symptoms-gut-overview.webp"
          alt="Illustration showing the connection between digestive comfort, sensory routines, and nervous system signaling"
          className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#576d8e]"
        />

        <p className="w-full text-sm text-slate-700 leading-relaxed text-left mb-6">
          Digestive symptoms are among the most common co-occurring physical health realities for autistic people. A global meta-analysis of 126 studies estimated that roughly 48.7% of autistic individuals experience at least one gastrointestinal symptom—most often constipation, abdominal pain, diarrhea, or acid reflux.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup> Recognizing these symptoms is never about blaming autism itself; it is about spotting real, treatable physical discomfort that too often goes unnoticed.
        </p>

        {/* Architectural Bento: 2-Column Top Row + Full-Width Base Tile (Icon-Free) */}
        <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex flex-col">
            <div className="bg-[#f4f4f4] px-5 py-3 border-b border-gray-200 flex items-center justify-between gap-2">
              <span className="text-xs uppercase tracking-wider font-bold text-[#0c264d]">
                Nervous System
              </span>
              <span className="inline-block max-w-full bg-[#576d8e] text-[#ffd166] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                Two-Way Loop
              </span>
            </div>
            <div className="p-5 flex-1">
              <h3 className="text-[#0c264d] font-bold text-base mb-1.5">
                The Gut-Brain Signaling Loop
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed text-left">
                Nearly 80% of vagus nerve fibers carry sensory messages upward from the digestive tract to the brain.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup> Chronic sensory stress or anxiety can slow or speed gut motility, while ongoing stomach pain feeds continuous alarm signals back to the nervous system.
              </p>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex flex-col">
            <div className="bg-[#f4f4f4] px-5 py-3 border-b border-gray-200 flex items-center justify-between gap-2">
              <span className="text-xs uppercase tracking-wider font-bold text-[#0c264d]">
                Eating &amp; Hydration
              </span>
              <span className="inline-block max-w-full bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                Sensory Cycle
              </span>
            </div>
            <div className="p-5 flex-1">
              <h3 className="text-[#0c264d] font-bold text-base mb-1.5">
                The Sensory-Diet &amp; Motility Cycle
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed text-left">
                Sensory food aversions, ARFID, or muted thirst cues can reduce daily fiber and fluid intake. Slower digestion then creates fullness, cramping, or nausea—which naturally makes trying foods or eating regular meals feel even harder.
              </p>
            </div>
          </div>

          <div className="md:col-span-2 bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex flex-col">
            <div className="bg-[#f4f4f4] px-5 py-3 border-b border-gray-200 flex items-center justify-between gap-2">
              <span className="text-xs uppercase tracking-wider font-bold text-[#0c264d]">
                Whole-Body Context
              </span>
              <span className="inline-block max-w-full bg-[#0c264d] text-[#ffd166] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                Everyday Factors
              </span>
            </div>
            <div className="p-5">
              <h3 className="text-[#0c264d] font-bold text-base mb-1.5">
                Medications, Sleep &amp; Autonomic Load
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed text-left">
                Common prescriptions used for co-occurring ADHD, anxiety, reflux, or sleep—alongside chronic sleep disruption and lower baseline muscle tone—can also shift appetite, slow bowel transit, or heighten stomach sensitivity. Looking at the full picture helps clinicians spot simple, practical fixes.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION 2: COMMON GI PATTERNS (Gold #ffd166 — Icon-Free Split-Rail Dossier)
      ========================================== */}
      <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
        <p className="text-xs uppercase tracking-wider text-[#0c264d] font-bold text-center mb-1">
          Recognizing Patterns to Discuss With a Doctor
        </p>
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Common GI Patterns Across the Spectrum
        </h2>

        <p className="w-full text-sm text-slate-700 leading-relaxed text-left mb-6">
          This overview is designed to help you notice recurring digestive patterns so you can bring clear observations to a physician—not to self-diagnose. Many of these conditions look different on the outside than people expect:
        </p>

        {/* Icon-Free Split-Rail Dossier (4 / 8 Layout) */}
        <div className="w-full space-y-4">
          {commonGiPatterns.map((item) => (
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
                  <sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">
                    {item.citation}
                  </sup>
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed text-left">
                  {item.subtitle}
                </p>
              </div>
              <div className="lg:col-span-8 min-w-0 p-5 flex items-center">
                <p className="text-sm text-slate-700 leading-relaxed text-left">
                  {item.summary}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ==========================================
          SECTION 3: HOW GUT PAIN HIDES IN PLAIN SIGHT (Canva Slate #576d8e — Consistent Smaller Double-Ring Circle Badges)
      ========================================== */}
      <section className="bg-[#576d8e]/20 border-2 border-[#576d8e] rounded-xl p-6 shadow-sm flow-root">
        <p className="text-xs uppercase tracking-wider text-[#0c264d] font-bold text-center mb-1">
          Nonverbal &amp; Atypical Pain Clues
        </p>
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          How Gut Pain Hides in Plain Sight
        </h2>

        <ImageWithFallback
          src="/images/autism/autism-symptoms-gut-hidden-cues.webp"
          alt="Editorial illustration depicting subtle nonverbal cues of digestive discomfort including sleep disruption, belly posturing, and mealtime shifts"
          className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#576d8e]"
        />

        <p className="w-full text-sm text-slate-700 leading-relaxed text-left mb-6">
          Because of communication differences, alexithymia, or different internal pain processing, autistic children and adults frequently do not say &ldquo;my stomach hurts.&rdquo; Pediatric gastroenterology guidance—including the 2026 AGA–NASPGHAN and Rome V pathways—stresses watching for physical and behavioral shifts as meaningful clues worth investigating:<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">4</sup>
        </p>

        {/* 4 Wide Horizontal Feature Blocks — Consistent Smaller Double-Ring Circle Badges (Standard Slate + Inverted Gold) */}
        <div className="w-full space-y-4">
          {hiddenPainCues.map((cue) => {
            const IconComponent = cue.Icon;
            return (
              <div
                key={cue.title}
                className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden"
              >
                <div
                  className={`absolute right-0 top-0 bottom-0 w-1.5 ${
                    cue.inverted ? 'bg-[#ffd166]' : 'bg-[#576d8e]'
                  }`}
                ></div>
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 mt-0.5 ${
                    cue.inverted
                      ? 'bg-[#ffd166] text-[#0c264d] ring-[#576d8e]'
                      : 'bg-[#576d8e] text-[#ffd166] ring-[#ffd166]'
                  }`}
                >
                  <IconComponent
                    className={`w-5 h-5 ${
                      cue.inverted ? 'text-[#0c264d]' : 'text-[#ffd166]'
                    }`}
                    color={cue.inverted ? '#0c264d' : '#ffd166'}
                    strokeWidth={2.25}
                  />
                </div>
                <div className="pr-2 flex-1 min-w-0">
                  <h3 className="text-[#0c264d] font-bold text-base mb-1">
                    {cue.title}
                  </h3>
                  <p className="text-sm text-slate-700 leading-relaxed text-left">
                    {cue.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ==========================================
          SECTION 4: INTEROCEPTION & SENSORY BATHROOM BARRIERS (Gold #ffd166 — Broadsheet Monograph 2-Column Ledger)
      ========================================== */}
      <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
        <p className="text-xs uppercase tracking-wider text-[#0c264d] font-bold text-center mb-1">
          The Sensory Side of Digestion
        </p>
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Interoception &amp; Sensory Bathroom Barriers
        </h2>

        <p className="w-full text-sm text-slate-700 leading-relaxed text-left mb-6">
          Generic digestive guides often overlook two everyday neurodivergent realities that directly fuel chronic stomach trouble: how the brain reads internal body signals and how overwhelming bathroom environments can feel.
        </p>

        {/* Broadsheet Monograph 2-Column Ledger (Icon-Free) */}
        <div className="w-full bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-gray-200">
            <div className="p-6 border-t-4 border-[#576d8e] space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-gray-100">
                <h3 className="text-[#0c264d] font-bold text-base">
                  Interoception Differences<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">5</sup>
                </h3>
                <span className="inline-block max-w-full bg-[#576d8e] text-[#ffd166] text-xs uppercase tracking-wider font-bold px-2.5 py-0.5 rounded whitespace-nowrap shrink-0">
                  Internal Cues
                </span>
              </div>
              <p className="text-sm text-slate-700 leading-relaxed text-left">
                Interoception is the internal sensory system that tells us when we feel hungry, thirsty, full, nauseated, or need to use the restroom. Research shows autistic people frequently experience differences in noticing or interpreting these signals.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">5</sup>
              </p>
              <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed text-left">
                <li>
                  <strong className="text-[#0c264d]">Muted cues:</strong> Missing early thirst, fullness, or &ldquo;time to go&rdquo; signals until discomfort becomes sudden, urgent, or painful.
                </li>
                <li>
                  <strong className="text-[#0c264d]">Amplified or fuzzy cues:</strong> Experiencing normal digestive movement as distressing, or feeling a vague &ldquo;bad&rdquo; sensation without knowing whether it is hunger, anxiety, or a stomachache.
                </li>
              </ul>
            </div>

            <div className="p-6 border-t-4 border-[#ffd166] bg-[#f4f4f4]/50 space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-gray-200">
                <h3 className="text-[#0c264d] font-bold text-base">
                  Sensory-Driven Stool Withholding
                </h3>
                <span className="inline-block max-w-full bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 text-xs uppercase tracking-wider font-bold px-2.5 py-0.5 rounded whitespace-nowrap shrink-0">
                  Environment
                </span>
              </div>
              <p className="text-sm text-slate-700 leading-relaxed text-left">
                Many restrooms—especially at school, work, or public venues—are sensory minefields. Loud automatic flushers, echoing tile, harsh fluorescent lights, cold seats, strong fragrances, or fear of splashing water can trigger automatic avoidance.
              </p>
              <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed text-left">
                <li>
                  <strong className="text-[#0c264d]">The holding cycle:</strong> Holding stool all day dries it out and makes passing it painful, teaching the body to resist going even more strongly next time.
                </li>
                <li>
                  <strong className="text-[#0c264d]">Simple sensory accommodations:</strong> Footstools for knee support, noise-reducing headphones, softer lighting at home, or a private school restroom pass can make a major difference alongside medical care.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION 5: MEDICAL RED FLAGS (Canva Slate #576d8e — High-Contrast Navy Band + Icon-Free 3D Accent Cards)
      ========================================== */}
      <section className="bg-[#576d8e]/20 border-2 border-[#576d8e] rounded-xl p-6 shadow-sm flow-root">
        <p className="text-xs uppercase tracking-wider text-[#0c264d] font-bold text-center mb-1">
          Safety &amp; Timely Evaluation
        </p>
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Medical Red Flags: When Not to Wait
        </h2>

        <p className="w-full text-sm text-slate-700 leading-relaxed text-left mb-6">
          While many digestive complaints can be worked through calmly at a routine doctor visit, certain physical signs warrant prompt medical evaluation rather than watchful waiting or home diet trials:<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup>
        </p>

        <div className="w-full space-y-4">
          {/* High-Contrast Navy Spotlight Band (Zero Banned Red/Pink/Maroon Colors) */}
          <div className="bg-[#0c264d] text-white rounded-xl px-5 py-3.5 shadow-sm flex flex-wrap items-center justify-between gap-3">
            <h3 className="font-bold text-base text-white">
              Signs That Warrant Prompt Medical Care
            </h3>
            <span className="inline-block max-w-full bg-[#ffd166] text-[#0c264d] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
              See a Doctor Promptly
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
              <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#576d8e]"></div>
              <div className="pl-2">
                <h3 className="text-[#0c264d] font-bold text-base mb-2 border-b border-gray-100 pb-1">
                  Urgent Physical Warning Signs
                </h3>
                <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed text-left">
                  <li>Blood in stool or vomit, or dark, tarry stools</li>
                  <li>Persistent vomiting or greenish-yellow (bilious) vomit</li>
                  <li>Unexplained fever paired with belly pain or diarrhea</li>
                  <li>Severe, sudden, or steadily worsening abdominal pain</li>
                </ul>
              </div>
            </div>

            <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
              <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
              <div className="pl-2">
                <h3 className="text-[#0c264d] font-bold text-base mb-2 border-b border-gray-100 pb-1">
                  Growth, Swallowing &amp; Sleep Flags
                </h3>
                <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed text-left">
                  <li>Unintended weight loss or stalled growth in children</li>
                  <li>Food feeling stuck in the chest or painful swallowing</li>
                  <li>Digestive pain that regularly wakes someone from sleep</li>
                  <li>Chronic diarrhea lasting longer than two weeks or signs of dehydration</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION 6: TRACKING FOR A DOCTOR VISIT & NEXT STEPS (Gold #ffd166 — Consistent Bare Open High-Contrast Icons)
      ========================================== */}
      <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
        <p className="text-xs uppercase tracking-wider text-[#0c264d] font-bold text-center mb-1">
          Turning Observations Into Action
        </p>
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Tracking Symptoms for a Doctor Visit &amp; Next Steps
        </h2>

        <p className="w-full text-sm text-slate-700 leading-relaxed text-left mb-6">
          Bringing concrete patterns to a pediatric or adult medical appointment helps clinicians take physical pain seriously right away and prevents digestive distress from being dismissed as &ldquo;just behavior.&rdquo;
        </p>

        {/* Wide Horizontal Feature Blocks — Consistent Bare Open High-Contrast Navy Icons + w-1.5 Left Stripes */}
        <div className="w-full space-y-4">
          <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#576d8e]"></div>
            <div className="pl-2 flex flex-col sm:flex-row items-start gap-4">
              <ClipboardList
                className="w-6 h-6 text-[#0c264d] shrink-0 mt-0.5"
                color="#0c264d"
                strokeWidth={2.25}
              />
              <div className="flex-1 min-w-0 space-y-2">
                <h3 className="text-[#0c264d] font-bold text-base">
                  What to Track for 7 Days Before an Appointment
                </h3>
                <ul className="list-disc ml-5 text-xs text-slate-700 space-y-1.5 leading-relaxed text-left">
                  <li>
                    <strong className="text-[#0c264d]">Stool pattern &amp; form:</strong> Frequency, straining, accidents, and stool consistency using the 1–7 Bristol Stool Chart (from hard pellets to watery stools).<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">6</sup>
                  </li>
                  <li>
                    <strong className="text-[#0c264d]">Meals &amp; fluids:</strong> Rough daily fluid intake, safe foods eaten, and any sudden refusal, gagging, or excessive drinking during meals.
                  </li>
                  <li>
                    <strong className="text-[#0c264d]">Timing of nonverbal clues:</strong> Note when belly posturing, nighttime waking, throat clearing, or sudden distress spikes happen relative to eating or bowel movements.
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
            <div className="pl-2 flex flex-col sm:flex-row items-start gap-4">
              <Stethoscope
                className="w-6 h-6 text-[#0c264d] shrink-0 mt-0.5"
                color="#0c264d"
                strokeWidth={2.25}
              />
              <div className="flex-1 min-w-0 space-y-1.5">
                <h3 className="text-[#0c264d] font-bold text-base">
                  Why a Short Log Changes the Conversation
                </h3>
                <p className="text-sm text-slate-700 leading-relaxed text-left">
                  A one-week log makes hidden constipation visible (for example, showing tiny smears followed by a large stool days later), connects nighttime wake-ups to dinner timing for reflux screening, and gives your care team a clear baseline before testing any medication, fiber, or dietary change.
                </p>
              </div>
            </div>
          </div>

          {/* Bridge Card to Support & Biomedical Gut-Brain Guide */}
          <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#576d8e]"></div>
            <div className="pl-2 flex flex-col sm:flex-row items-start gap-4">
              <Compass
                className="w-6 h-6 text-[#0c264d] shrink-0 mt-0.5"
                color="#0c264d"
                strokeWidth={2.25}
              />
              <div className="flex-1 min-w-0 space-y-2.5">
                <h3 className="text-[#0c264d] font-bold text-base">
                  Ready for Clinic Questions, Diet Trade-Offs &amp; Gut-Brain Research?
                </h3>
                <p className="text-sm text-slate-700 leading-relaxed text-left">
                  Once you have a clearer picture of the symptoms you are seeing, visit our <strong>Gut-Brain Axis &amp; Diets</strong> guide for a practical decision matcher, pediatric gastroenterologist and dietitian checklists, GFCF and ARFID guardrails, and the latest microbiome trial evidence.
                </p>
                <div className="pt-1">
                  <button
                    type="button"
                    onClick={() => setCurrentArticle?.('autism-biomedical-gut')}
                    className="px-4 py-2 bg-[#ffd166] text-[#0c264d] rounded-lg hover:bg-[#0c264d] hover:text-white transition-colors duration-200 font-bold text-sm inline-block shadow-sm"
                  >
                    Read more →
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== BOTTOM BACK BUTTON ===== */}
      <div className="mt-8 mb-12 flex justify-end w-full clear-both">
        <button
          type="button"
          onClick={handleBackToSymptoms}
          className="bg-[#ffd166] hover:bg-[#0c264d] text-[#0c264d] hover:text-white font-normal py-3 px-6 rounded-lg transition-colors duration-200 flex items-center gap-2 whitespace-nowrap shrink-0 shadow-sm text-sm"
        >
          <span className="text-xl">←</span>
          Autism Symptoms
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
              1. Wang, J., Ma, B., Wang, J., Zhang, Z., &amp; Chen, O. (2022). Global prevalence of autism spectrum disorder and its gastrointestinal symptoms: A systematic review and meta-analysis. <i>Frontiers in Psychiatry</i>.
            </p>
            <p>
              2. Mayer, E. A. (2011). Gut feelings: the emerging biology of gut-brain communication. <i>Nature Reviews Neuroscience</i>.
            </p>
            <p>
              3. Buie, T., Campbell, D. B., Fuchs, G. J., et al. (2010). Evaluation, diagnosis, and treatment of gastrointestinal disorders in individuals with ASDs: a consensus report. <i>Pediatrics</i>.
            </p>
            <p>
              4. AGA–NASPGHAN &amp; Rome V Pediatric GI Guidelines (2026). Pediatric Functional Constipation Clinical Care Pathway (<i>Clinical Gastroenterology and Hepatology</i>) &amp; Rome V Pediatric Upper GI Criteria (<i>Gastroenterology</i>).
            </p>
            <p>
              5. DuBois, D., Ameis, S. H., Lai, M.-C., Casanova, M. F., &amp; Desarkar, P. (2016). Interoception in Autism Spectrum Disorder: A review. <i>International Journal of Developmental Neuroscience</i>.
            </p>
            <p>
              6. Lewis, S. J., &amp; Heaton, K. W. (1997). Stool form scale as a useful guide to intestinal transit time. <i>Scandinavian Journal of Gastroenterology</i>.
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
              American Academy of Pediatrics (AAP). (2020). Identification, Evaluation, and Management of Children With Autism Spectrum Disorder. <i>Pediatrics</i>.
            </li>
            <li>
              Mahler, K. (2015). <i>Interoception: The Eighth Sensory System</i>. AAPC Publishing.
            </li>
            <li>
              North American Society for Pediatric Gastroenterology, Hepatology and Nutrition (NASPGHAN). <i>Constipation and GI Comfort Resources for Families</i>.
            </li>
          </ul>
        </div>
      </div>
    </article>
  );
}