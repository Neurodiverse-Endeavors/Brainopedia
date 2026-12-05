import { ImageWithFallback } from '../../../figma/ImageWithFallback';
import {
  Sparkles,
  Activity,
  Stethoscope,
  ShieldCheck,
  Utensils,
} from 'lucide-react';

interface AutismFeedingTherapyProps {
  setCurrentArticle?: (article: string) => void;
}

const feedingApproaches = [
  {
    name: 'SOS Approach to Feeding',
    tag: 'Sensory-Play',
    subtitle: 'Sequential-Oral-Sensory Feeding Program',
    citation: '2',
    stripe: 'bg-[#0c264d]',
    tagClass: 'bg-[#0c264d] text-[#ffd166]',
    summary:
      'Developed by Kay Toomey and colleagues, the SOS Approach breaks eating into 32 gradual, low-pressure steps—starting simply with tolerating a food in the room, then interacting with it, smelling, touching, and eventually tasting when ready. Sessions use playful sensory exploration to desensitize anxiety around unfamiliar textures, colors, and smells without forcing bites.',
    highlights: [
      'Respects sensory nervous-system limits rather than rewarding forced consumption',
      'Evaluates posture, oral-motor skills, medical comfort, and sensory processing together',
      'Coaches families on calm, predictable family-style meals that keep safe foods on the plate',
    ],
  },
  {
    name: 'The Get Permission Approach',
    tag: 'Trust-First',
    subtitle: 'Responsive, Child-Led Feeding Partnership',
    citation: '3',
    stripe: 'bg-[#ffd166]',
    tagClass: 'bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25',
    summary:
      'Created by occupational therapist Marsha Dunn Klein, the Get Permission Approach centers on consent, emotional safety, and trusting the eater’s internal cues. Adults watch closely for nonverbal signals of readiness or overwhelm, offering gentle invitations and tiny, achievable steps only when the individual feels curious and in control.',
    highlights: [
      'Replaces bribery, hiding ingredients, and "one more bite" bargaining with transparent trust',
      'Centers on joyful, stress-free mealtimes so anxiety does not suppress appetite',
      'Supports children who have experienced prior medical feeding trauma or gagging',
    ],
  },
  {
    name: 'Division of Responsibility (sDOR)',
    tag: 'Mealtime Roles',
    subtitle: 'Structured Caregiver & Eater Boundaries',
    citation: '4',
    stripe: 'bg-[#0c264d]',
    tagClass: 'bg-[#0c264d] text-[#ffd166]',
    summary:
      'Ellyn Satter’s Division of Responsibility gives families clear, calming boundaries around meals: caregivers decide what foods are offered (always including reliable safe foods), when meals happen, and where eating occurs, while the individual decides whether to eat and how much. For autistic eaters, clinicians adapt sDOR to respect sensory needs, interoception differences, and medical nutrition priorities.',
    highlights: [
      'Removes mealtime power struggles by protecting bodily autonomy around hunger and fullness',
      'Pairs predictable meal and snack schedules with zero pressure to clean the plate',
      'Ensures at least one preferred, familiar safe food is always accessible alongside new options',
    ],
  },
  {
    name: 'Multidisciplinary Feeding Team',
    tag: 'Whole-Body Care',
    subtitle: 'Registered Dietitians, OTs, SLPs & Medical Specialists',
    citation: '5',
    stripe: 'bg-[#ffd166]',
    tagClass: 'bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25',
    summary:
      'Complex feeding challenges rarely stem from a single cause, which is why collaborative teams often yield the safest outcomes. Registered dietitians safeguard growth and micronutrients without shame, OTs support sensory regulation and seating stability, SLPs evaluate chewing and swallowing mechanics, and medical clinicians screen for reflux, constipation, allergies, or oral pain.',
    highlights: [
      'Protects physical nutrition first through realistic supplementation or fortified safe foods when needed',
      'Screens for hidden gastrointestinal or dental discomfort before expecting diet expansion',
      'Coordinates sensory-friendly accommodations across home kitchens, school cafeterias, and IEPs',
    ],
  },
];

export function AutismFeedingTherapy({
  setCurrentArticle,
}: AutismFeedingTherapyProps) {
  return (
    <article className="space-y-8 text-[#0c264d] font-spartan max-w-full w-full min-w-0">
      {/* ===== PAGE HEADER ===== */}
      <div className="pb-6 border-b-4 border-[#0c264d] mb-10 mt-6 flex flex-col md:flex-row md:items-start justify-between gap-6">
        <h1 className="text-3xl font-normal text-[#0c264d]">
          Feeding &amp; Nutritional Therapy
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
          SECTION 1: UNDERSTANDING AUTISTIC FEEDING DIFFERENCES (Gold Outer Card)
      ========================================== */}
      <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Understanding Autistic Feeding Differences &amp; ARFID
        </h2>

        <ImageWithFallback
          src="/images/autism/autism-support-feeding-overview.webp"
          alt="Warm editorial illustration showing sensory food exploration and calm mealtime support"
          className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#ffd166]"
        />

        <p className="text-sm text-slate-700 leading-relaxed text-center mb-8 max-w-3xl mx-auto">
          Multidisciplinary feeding teams—typically uniting registered dietitians, OTs, and SLPs—address intense sensory food aversions, oral-motor differences, and Avoidant/Restrictive Food Intake Disorder (ARFID).<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup> Neurodiversity-affirming models such as the SOS Approach to Feeding avoid pressure or bribery, focusing instead on medical comfort, nutritional safety, and low-stress sensory exploration around food.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup>
        </p>

        {/* Wide Horizontal Feature Blocks — Alternating Navy & Gold Smaller Double-Ring Badges */}
        <div className="max-w-5xl mx-auto space-y-4">
          {/* Pillar 1: Standard Badge (Navy + Gold) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="w-10 h-10 rounded-full bg-[#0c264d] text-[#ffd166] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166] mt-0.5">
              <Sparkles className="w-5 h-5 text-[#ffd166]" color="#ffd166" strokeWidth={2.25} />
            </div>
            <div className="pr-2 flex-1">
              <h3 className="text-[#0c264d] font-bold text-base mb-1">
                Sensory Intensity &amp; Need for Predictability
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed">
                Eating engages every sensory system at once—smell, texture, temperature, sound, visual appearance, and taste. Packaged or beige foods often feel safest because a specific cracker or nugget tastes and crunches identically every time, whereas fresh fruit or mixed casseroles vary unpredictably from bite to bite.
              </p>
            </div>
          </div>

          {/* Pillar 2: Inverted Twin Badge (Gold + Navy) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
            <div className="w-10 h-10 rounded-full bg-[#ffd166] text-[#0c264d] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0c264d] mt-0.5">
              <Activity className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
            </div>
            <div className="pr-2 flex-1">
              <h3 className="text-[#0c264d] font-bold text-base mb-1">
                Oral-Motor Skills &amp; Interoception
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed">
                Subtle differences in jaw strength, tongue coordination, or swallowing can make chewy meats or mixed textures tiring or scary to manage. Interoception differences can also muffle internal hunger or fullness signals, making scheduled snacks and visual reminders far more helpful than waiting for someone to say they are hungry.
              </p>
            </div>
          </div>

          {/* Pillar 3: Standard Badge (Navy + Gold) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="w-10 h-10 rounded-full bg-[#0c264d] text-[#ffd166] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166] mt-0.5">
              <Stethoscope className="w-5 h-5 text-[#ffd166]" color="#ffd166" strokeWidth={2.25} />
            </div>
            <div className="pr-2 flex-1">
              <h3 className="text-[#0c264d] font-bold text-base mb-1">
                Ruling Out Hidden Medical Pain First
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed">
                Gastroesophageal reflux, chronic constipation, eosinophilic esophagitis, food allergies, and dental discomfort occur frequently alongside autism and can quietly link eating with physical pain. Affirming teams always investigate medical comfort before asking an individual to try unfamiliar foods.
              </p>
            </div>
          </div>

          {/* Pillar 4: Inverted Twin Badge (Gold + Navy) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
            <div className="w-10 h-10 rounded-full bg-[#ffd166] text-[#0c264d] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0c264d] mt-0.5">
              <ShieldCheck className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
            </div>
            <div className="pr-2 flex-1">
              <h3 className="text-[#0c264d] font-bold text-base mb-1">
                Beyond &ldquo;Picky Eating&rdquo;: Recognizing ARFID
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed">
                Avoidant/Restrictive Food Intake Disorder (ARFID) is a recognized clinical feeding condition—not stubbornness or body-image dieting—characterized by severe sensory aversion, fear of choking or vomiting, or low interest in eating that impacts nutrition, growth, or daily life.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup> An autistic person with ARFID cannot simply &ldquo;eat when they get hungry enough&rdquo; and requires compassionate, specialized support.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION 2: AFFIRMING FEEDING APPROACHES (Navy Outer Card — Icon-Free Split-Rail Dossier)
      ========================================== */}
      <section className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Affirming Feeding Frameworks &amp; Multidisciplinary Teams
        </h2>

        <ImageWithFallback
          src="/images/autism/autism-support-feeding-approaches.webp"
          alt="Diagrammatic illustration showing collaborative feeding specialists and low-pressure food steps"
          className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#0c264d]"
        />

        <p className="text-sm text-slate-700 leading-relaxed text-center mb-8 max-w-3xl mx-auto">
          Modern, neurodiversity-affirming feeding care replaces mealtime battles with collaboration, sensory respect, and medical nutrition safeguards. Clinicians often combine these frameworks to match an individual&apos;s age, sensory profile, and health goals.
        </p>

        {/* Icon-Free Split-Rail Dossier (4 / 8 Layout inside Navy Outer Card — Zero Icons/Dots) */}
        <div className="max-w-5xl mx-auto space-y-4">
          {feedingApproaches.map((approach) => (
            <div
              key={approach.name}
              className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-gray-200"
            >
              <div className={`absolute left-0 top-0 bottom-0 w-1.5 ${approach.stripe}`}></div>
              <div className="lg:col-span-4 min-w-0 bg-[#f4f4f4]/70 p-5 pl-6 flex flex-col justify-center gap-2">
                <span
                  className={`${approach.tagClass} text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0 self-start`}
                >
                  {approach.tag}
                </span>
                <h3 className="text-[#0c264d] font-bold text-base">
                  {approach.name}
                  <sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">
                    {approach.citation}
                  </sup>
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">{approach.subtitle}</p>
              </div>
              <div className="lg:col-span-8 min-w-0 p-5 space-y-3">
                <p className="text-sm text-slate-700 leading-relaxed">{approach.summary}</p>
                <ul className="list-disc ml-5 text-xs text-slate-700 space-y-1.5 leading-relaxed">
                  {approach.highlights.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ==========================================
          SECTION 3: RESPONSIVE VS. COMPLIANCE FEEDING (Gold Outer Card — Broadsheet Monograph)
      ========================================== */}
      <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Responsive Support vs. Compliance-Based Feeding
        </h2>

        <ImageWithFallback
          src="/images/autism/autism-support-feeding-comparison.webp"
          alt="Visual comparison between stressful forced feeding and relaxed autonomy-respecting mealtimes"
          className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#ffd166]"
        />

        <p className="text-sm text-slate-700 leading-relaxed text-center mb-8 max-w-3xl mx-auto">
          Not all feeding clinics share the same philosophy. Knowing how responsive, autonomy-respecting therapy differs from older compliance-driven protocols helps protect both physical nutrition and long-term emotional safety around food.
        </p>

        {/* Broadsheet Monograph 2-Column Comparison Ledger */}
        <div className="max-w-5xl mx-auto bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden mb-5">
          <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-gray-200">
            {/* Left Column: Compliance-Driven Feeding */}
            <div className="p-6 border-t-4 border-[#0c264d] min-w-0">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4 pb-2 border-b border-gray-100">
                <h3 className="text-[#0c264d] font-bold text-base">
                  Compliance-Driven Methods
                </h3>
                <span className="bg-[#0c264d] text-[#ffd166] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                  Pressure-Based
                </span>
              </div>
              <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2.5 leading-relaxed">
                <li>
                  <strong className="text-[#0c264d]">Method:</strong> Relies on &ldquo;escape extinction&rdquo; (keeping a spoon at the mouth until swallowed), timers, or withholding preferred foods and toys until a non-preferred bite is eaten.
                </li>
                <li>
                  <strong className="text-[#0c264d]">View of Gagging or Refusal:</strong> Often treats gagging, crying, or turning away as willful noncompliance rather than genuine sensory or physiological distress.
                </li>
                <li>
                  <strong className="text-[#0c264d]">Hidden Ingredients:</strong> Sometimes encourages sneaking vegetables or supplements into safe foods without telling the eater, which can permanently break trust in previously safe staples.
                </li>
                <li>
                  <strong className="text-[#0c264d]">Long-Term Impact:</strong> May produce short-term bites in clinic while raising severe mealtime anxiety, appetite suppression, and food trauma at home.
                </li>
              </ul>
            </div>

            {/* Right Column: Responsive, Affirming Feeding */}
            <div className="p-6 border-t-4 border-[#ffd166] min-w-0">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4 pb-2 border-b border-gray-100">
                <h3 className="text-[#0c264d] font-bold text-base">
                  Responsive, Affirming Feeding
                </h3>
                <span className="bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                  Trust-Based
                </span>
              </div>
              <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2.5 leading-relaxed">
                <li>
                  <strong className="text-[#0c264d]">Method:</strong> Uses food chaining (bridging from a loved food to a close cousin in crunch, shape, or flavor), sensory play, and zero-pressure exposure alongside reliable safe foods.
                </li>
                <li>
                  <strong className="text-[#0c264d]">View of Gagging or Refusal:</strong> Honors &ldquo;no&rdquo; immediately, offers a learning bowl or napkin for spitting out tastes safely, and adjusts sensory load right away.
                </li>
                <li>
                  <strong className="text-[#0c264d]">Transparent Partnerships:</strong> Always tells the individual honestly what is in their food and invites them to help choose, smell, or prepare items at their own comfort level.
                </li>
                <li>
                  <strong className="text-[#0c264d]">Long-Term Impact:</strong> Protects safe foods, lowers nervous-system fight-or-flight responses, and builds durable confidence with eating across the lifespan.
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bare Open High-Contrast Icon Callout — Safe Foods & Lifespan Care */}
        <div className="max-w-5xl mx-auto bg-white p-5 rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
          <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
          <div className="pl-2 flex flex-col sm:flex-row items-start gap-4">
            <Utensils
              className="w-6 h-6 text-[#0c264d] shrink-0 mt-0.5"
              color="#0c264d"
              strokeWidth={2.25}
            />
            <div className="flex-1">
              <h3 className="text-[#0c264d] font-bold text-base mb-1">
                Honoring Safe Foods &amp; Supporting Teens and Adults
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed">
                Fed is always the first priority—&ldquo;safe foods&rdquo; are not bad habits to eliminate, but dependable anchors that keep blood sugar, energy, and emotional regulation steady. Affirming registered dietitians also work with autistic teens and adults to solve executive-function barriers around grocery shopping and cooking, prevent micronutrient gaps (such as iron, vitamin D, or B12), and build realistic, low-effort meal routines without diet-culture shame.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION 4: PRACTICAL SUPPORTS & VETTING PROVIDERS (Navy Outer Card — Icon-Free 3D Cards)
      ========================================== */}
      <section className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Choosing an Affirming Feeding Team &amp; Everyday Strategies
        </h2>

        <ImageWithFallback
          src="/images/autism/autism-support-feeding-provider.webp"
          alt="Illustration of a family consulting with a supportive dietitian and feeding therapist"
          className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#0c264d]"
        />

        <p className="text-sm text-slate-700 leading-relaxed text-center mb-6 max-w-3xl mx-auto">
          Whether you are supporting a young child whose food list has suddenly shrunk or seeking adult ARFID care, these checkpoints help you identify safe, respectful feeding professionals and lower stress at the table.
        </p>

        <div className="max-w-5xl mx-auto space-y-4">
          {/* High-Contrast Navy Band */}
          <div className="bg-[#0c264d] text-white rounded-xl px-5 py-3.5 shadow-sm flex flex-wrap items-center justify-between gap-3">
            <h3 className="font-bold text-base text-white">
              Feeding Care &amp; Mealtime Checklist
            </h3>
            <span className="bg-[#ffd166] text-[#0c264d] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
              Safety Guide
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Card 1: Navy Stripe */}
            <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
              <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
              <div className="pl-2">
                <h3 className="text-[#0c264d] font-bold text-base mb-2 border-b border-gray-100 pb-1">
                  Signs of Affirming Feeding Care
                </h3>
                <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed">
                  <li>Always keeps familiar, preferred safe foods available without making them a &ldquo;reward&rdquo;</li>
                  <li>Evaluates sensory needs, posture, oral-motor comfort, and GI health alongside food variety</li>
                  <li>Respects body autonomy, honors &ldquo;all done&rdquo; signals, and never forces bites or hides ingredients</li>
                  <li>Measures success by reduced mealtime anxiety and steady nutrition—not an arbitrary list of vegetables</li>
                </ul>
              </div>
            </div>

            {/* Card 2: Gold Stripe */}
            <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
              <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
              <div className="pl-2">
                <h3 className="text-[#0c264d] font-bold text-base mb-2 border-b border-gray-100 pb-1">
                  Red Flags to Avoid
                </h3>
                <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed">
                  <li>Suggesting you withhold safe foods or &ldquo;let them get hungry enough&rdquo; to eat unfamiliar meals</li>
                  <li>Using escape extinction, physical prompting to open the mouth, or locking out preferred activities</li>
                  <li>Promising restrictive &ldquo;autism cure&rdquo; diets (such as unnecessary elimination protocols) without medical indication</li>
                  <li>Ignoring gagging, reflux signs, or severe distress during clinic sessions</li>
                </ul>
              </div>
            </div>

            {/* Card 3: Gold Stripe */}
            <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
              <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
              <div className="pl-2">
                <h3 className="text-[#0c264d] font-bold text-base mb-2 border-b border-gray-100 pb-1">
                  Questions to Ask a Feeding Provider
                </h3>
                <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed">
                  <li>What happens during a session if a client says &ldquo;no,&rdquo; gags, or wants to spit out a bite?</li>
                  <li>Do you work with ARFID, sensory aversions, and neurodiversity-affirming models like SOS or Get Permission?</li>
                  <li>Will you collaborate with our pediatrician or gastroenterologist to rule out reflux, constipation, or deficiencies?</li>
                  <li>How do you protect existing safe foods so we avoid food burnout?</li>
                </ul>
              </div>
            </div>

            {/* Card 4: Navy Stripe */}
            <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
              <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
              <div className="pl-2">
                <h3 className="text-[#0c264d] font-bold text-base mb-2 border-b border-gray-100 pb-1">
                  Low-Stress Mealtime Accommodations
                </h3>
                <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed">
                  <li>Use divided plates, preferred utensils, and stable footrest seating so the body feels grounded while eating</li>
                  <li>Reduce background noise, harsh overhead lights, or overwhelming cooking smells during meals</li>
                  <li>Serve new or exploratory foods in a separate &ldquo;learning bowl&rdquo; rather than touching safe foods on the main plate</li>
                  <li>Ask a doctor or dietitian about blood work and gentle, sensory-friendly multivitamins if food variety is very narrow</li>
                </ul>
              </div>
            </div>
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
            <p>1. American Psychiatric Association. (2022). <i>Diagnostic and Statistical Manual of Mental Disorders</i> (5th ed., text rev.; DSM-5-TR): Avoidant/Restrictive Food Intake Disorder (ARFID).</p>
            <p>2. Toomey, K. A., &amp; Ross, E. S. (2011). SOS Approach to Feeding. <i>Perspectives on Swallowing and Swallowing Disorders (Dysphagia)</i>.</p>
            <p>3. Klein, M. D. (2019). <i>Anxious Eaters, Anxious Mealtimes: Practical and Compassionate Strategies for Mealtime Peace</i>. Archway Publishing.</p>
            <p>4. Satter, E. (2000). <i>Child of Mine: Feeding with Love and Good Sense</i>. Bull Publishing.</p>
            <p>5. Sharp, W. G., et al. (2013). Feeding problems and nutrient intake in children with autism spectrum disorders: A meta-analysis and comprehensive review of the literature. <i>Journal of Autism and Developmental Disorders</i>.</p>
          </div>
        </div>

        {/* BACKGROUND SOURCES: CYAN */}
        <div>
          <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
            Background Sources
          </h4>
          <ul className="list-none text-xs space-y-3 text-slate-600 leading-relaxed p-0 m-0" style={{ textIndent: 0 }}>
            <li>Autistic Self Advocacy Network (ASAN). <i>Navigating Healthcare and Therapy Options</i>.</li>
            <li>Feeding Matters. <i>Pediatric Feeding Disorder: Family Resource Guide</i>.</li>
            <li>Academy of Nutrition and Dietetics. <i>Nutrition Services for Individuals with Intellectual and Developmental Disabilities</i>.</li>
          </ul>
        </div>
      </div>
    </article>
  );
}