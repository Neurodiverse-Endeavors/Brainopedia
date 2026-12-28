import { ImageWithFallback } from '../../../figma/ImageWithFallback';
import {
  Landmark,
  ClipboardList,
  Home,
  Users,
  MessageSquare,
  Activity,
  Ear,
  Compass,
} from 'lucide-react';

interface EarlyInterventionContentProps {
  setCurrentArticle?: (article: string) => void;
}

const partCTimeline = [
  {
    step: 'Step 1 · Referral',
    title: 'Self-Refer Directly—No Formal Diagnosis Needed',
    detail:
      'Parents, pediatricians, or daycare teachers can call your state or county Early Intervention (Part C) intake line directly as soon as you notice developmental, sensory, or communication differences. You do not have to wait for a formal medical autism diagnosis or a physician referral to start the process.',
  },
  {
    step: 'Step 2 · Evaluation',
    title: 'Free Multidisciplinary Evaluation & Eligibility Check',
    detail:
      'Within 45 calendar days of referral, the program assigns a Service Coordinator and conducts a free, play-based evaluation across five domains (communication, motor, cognitive, social-emotional, and adaptive skills) in your family’s native language—at no cost regardless of household income.',
  },
  {
    step: 'Step 3 · IFSP Meeting',
    title: 'Build Your Individualized Family Service Plan (IFSP)',
    detail:
      'If your child qualifies, you co-create an IFSP—a legally binding plan built around your child’s strengths and your family’s daily priorities (mealtime, play, sleep, communication, or outings). Services must begin promptly after you sign written consent and are reviewed every 6 months.',
  },
  {
    step: 'Step 4 · Age 3 Transition',
    title: 'Transition Smoothly to School-District Services (Part B)',
    detail:
      'Because Part C ends on a child’s 3rd birthday (with extended-option exceptions in a few states), your Service Coordinator must hold a transition conference with your local school district at least 90 days—and up to 9 months—before age 3 so Part B preschool IEP evaluations finish without a gap in support.',
  },
];

const barrierCategories = [
  {
    category: 'System Delays',
    tag: 'Waitlists & Eligibility',
    tagClass: 'bg-[#0c264d] text-[#2abcd4]',
    stripe: 'bg-[#0c264d]',
    title: 'Diagnostic & Referral Bottlenecks',
    points: [
      {
        lead: 'Long specialist waitlists:',
        text: 'Families often wait 6 to 18 months—or longer—for a formal evaluation from a developmental pediatrician, child psychologist, or multidisciplinary clinic.',
      },
      {
        lead: 'The "wait and see" approach:',
        text: 'Primary care providers or relatives sometimes reassure parents that a toddler will "catch up" or "talk when ready," delaying referrals during key early windows.',
      },
      {
        lead: 'Diagnosis vs. eligibility confusion:',
        text: 'Many families do not realize that under IDEA Part C, U.S. children under age 3 can typically be self-referred for free public evaluations without a doctor’s referral or formal diagnosis.',
        citation: '3',
      },
      {
        lead: 'The "age-3 transition cliff":',
        text: 'Shifting from home-based Part C services into school-district preschool (Part B) frequently brings stricter eligibility rules, paperwork gaps, or sudden drops in therapy hours.',
      },
    ],
  },
  {
    category: 'Cost & Coverage',
    tag: 'Financial Hurdles',
    tagClass: 'bg-[#2abcd4] text-[#0c264d]',
    stripe: 'bg-[#2abcd4]',
    title: 'Financial & Insurance Hurdles',
    points: [
      {
        lead: 'High out-of-pocket costs:',
        text: 'Deductibles, co-pays, and annual visit limits can make private speech, occupational, physical, or developmental therapies unaffordable even for insured households.',
      },
      {
        lead: 'Insurance red tape:',
        text: 'Prior authorizations, strict "medical necessity" documentation, narrow provider networks, and rules requiring a formal medical diagnosis before covering therapy routinely stall care.',
      },
      {
        lead: 'Patchwork public funding:',
        text: 'Medicaid waiver waitlists, income cutoffs, and sliding-scale family fees vary widely by state and county—often leaving middle-income families caught between qualifying for aid and affording private pay.',
      },
    ],
  },
  {
    category: 'Access & Location',
    tag: 'Workforce Gaps',
    tagClass: 'bg-[#2abcd4] text-[#0c264d]',
    stripe: 'bg-[#2abcd4]',
    title: 'Geographic & Workforce Shortages',
    points: [
      {
        lead: 'Rural and underserved "therapy deserts":',
        text: 'Many rural areas and smaller towns face ongoing shortages of pediatric speech-language pathologists (SLPs), occupational therapists (OTs), physical therapists (PTs), and autism-informed clinicians.',
      },
      {
        lead: 'Transportation and connectivity gaps:',
        text: 'Long drives to specialty clinics create major hurdles for families without reliable vehicles or public transit, while limited broadband access can restrict telehealth coaching.',
      },
    ],
  },
  {
    category: 'Equity & Bias',
    tag: 'Systemic Gaps',
    tagClass: 'bg-[#0c264d] text-[#2abcd4]',
    stripe: 'bg-[#0c264d]',
    title: 'Presentation, Demographic & Cultural Disparities',
    points: [
      {
        lead: 'Gender and masking bias:',
        text: 'Children who present less stereotypically—frequently girls, gender-diverse kids, or toddlers with strong early vocabulary or quieter sensory traits—are often missed by checklists modeled on traditional male presentations.',
      },
      {
        lead: 'Racial and socioeconomic inequities:',
        text: 'Black, Hispanic/Latino, Indigenous, and lower-income children have historically experienced longer delays in identification, higher rates of behavioral mislabeling, and reduced access to specialty clinics.',
      },
      {
        lead: 'Language and cultural barriers:',
        text: 'Shortages of bilingual evaluators and therapists, poorly translated intake packets, and culturally mismatched screening tools make navigating systems much harder for non-English-speaking families.',
      },
    ],
  },
  {
    category: 'Daily Realities',
    tag: 'Caregiver Load',
    tagClass: 'bg-[#0c264d] text-[#2abcd4]',
    stripe: 'bg-[#0c264d]',
    title: 'Family Logistics & Navigation Overload',
    points: [
      {
        lead: 'System fragmentation:',
        text: 'Parents are frequently expected to act as full-time care coordinators—juggling separate intakes, records, and referrals across pediatricians, state agencies, school districts, and private clinics.',
      },
      {
        lead: 'Work and childcare conflicts:',
        text: 'Most therapies operate during standard weekday business hours, creating difficult barriers for caregivers without flexible jobs, paid leave, or childcare for siblings.',
      },
      {
        lead: 'Caregiver burnout:',
        text: 'Trying to decode an unfamiliar system while managing daily meltdowns, sleep disruption, or financial stress can leave families exhausted before services even begin.',
      },
    ],
  },
  {
    category: 'Emotional Barriers',
    tag: 'Trust & Fit',
    tagClass: 'bg-[#2abcd4] text-[#0c264d]',
    stripe: 'bg-[#2abcd4]',
    title: 'Stigma, Misinformation & Trust Concerns',
    points: [
      {
        lead: 'Fear of labeling:',
        text: 'Some families delay evaluations out of worry that a formal label will follow their child negatively in school or invite judgment from extended family and community members.',
      },
      {
        lead: 'Medical mistrust:',
        text: 'Communities with a history of dismissal or mistreatment by healthcare institutions may be understandably cautious about engaging with clinics or state agencies.',
      },
      {
        lead: 'Difficulty finding affirming care:',
        text: 'Parents seeking neurodiversity-affirming, play-based, or communication-first support (rather than rigid compliance-focused programs) often face extra wait time locating aligned providers.',
      },
    ],
  },
];

const earlyModels = [
  {
    name: 'Naturalistic Developmental Behavioral Interventions (NDBIs)',
    tag: 'Core Framework',
    subtitle: 'Play-Based Learning Woven Into Everyday Routines',
    citation: '2, 5, 6',
    stripe: 'bg-[#0c264d]',
    tagClass: 'bg-[#0c264d] text-[#2abcd4]',
    whatItLooksLike:
      'Instead of drilling flashcards at a table for external rewards, NDBIs follow your toddler’s genuine interests—using favorite toys, peekaboo, bubbles, snack time, and bath routines to build shared attention, imitation, and natural communication. Meta-analyses show NDBIs have some of the strongest evidence for improving social communication and language in young autistic children.',
  },
  {
    name: 'Early Start Denver Model (ESDM)',
    tag: 'Ages 12–48 Mo.',
    subtitle: 'Relationship-Rich Play & Developmental Scaffolding',
    citation: '7',
    stripe: 'bg-[#2abcd4]',
    tagClass: 'bg-[#2abcd4] text-[#0c264d]',
    whatItLooksLike:
      'Designed specifically for toddlers and preschoolers, ESDM pairs developmental play with structured learning goals inside warm, back-and-forth shared routines. Clinicians and coached parents turn everyday sensory-social games (songs, chase, building blocks) into natural opportunities for gesturing, vocalizing, and joint engagement.',
  },
  {
    name: 'Parent-Mediated & Pre-Emptive Coaching (PACT, Project ImPACT, iBASIS-VIPP)',
    tag: 'Family-Led',
    subtitle: 'Empowering Caregivers Across Every Waking Hour',
    citation: '1, 4, 8, 9',
    stripe: 'bg-[#0c264d]',
    tagClass: 'bg-[#0c264d] text-[#2abcd4]',
    whatItLooksLike:
      'Because parents spend far more time with a toddler than any visiting clinician, parent-mediated models coach caregivers—often using short video playback—to spot subtle baby cues, pause patiently for responses, and join their child’s play. Randomized trials (including pre-emptive infant coaching starting around 9–14 months) show lasting gains in parent-child communication and caregiver confidence.',
  },
  {
    name: 'Early Communication Access & Multimodal Support (AAC)',
    tag: 'Communication First',
    subtitle: 'Gestures, Signs, Picture Boards & Speech Apps',
    citation: '2, 5',
    stripe: 'bg-[#2abcd4]',
    tagClass: 'bg-[#2abcd4] text-[#0c264d]',
    whatItLooksLike:
      'When spoken words come slowly or inconsistently, introducing simple signs, picture cards, or tablet-based Augmentative and Alternative Communication (AAC) early lowers daily frustration immediately. Research confirms that early AAC supports language comprehension and spoken speech development rather than holding it back.',
  },
];

const lifespanStages = [
  {
    stage: 'Stage 1',
    ages: 'Ages 0–3',
    title: 'Early Intervention (IDEA Part C)',
    citation: '3',
    stripe: 'bg-[#0c264d]',
    tagClass: 'bg-[#0c264d] text-[#2abcd4]',
    details:
      'Developmental screening, free Part C intake and evaluation, Individualized Family Service Plan (IFSP) development, home- and daycare-based coaching, early communication and sensory supports, and age-3 transition planning to local school districts.',
  },
  {
    stage: 'Stage 2',
    ages: 'Ages 3–21',
    title: 'Preschool & School Years (IDEA Part B / Section 504)',
    citation: '10',
    stripe: 'bg-[#2abcd4]',
    tagClass: 'bg-[#2abcd4] text-[#0c264d]',
    details:
      'Individualized Education Program (IEP) or Section 504 plans, inclusive classroom accommodations, assistive technology, affirming academic and executive-function goals, peer affinity spaces, and proactive sensory support across elementary, middle, and high school.',
  },
  {
    stage: 'Stage 3',
    ages: 'Ages 14–21',
    title: 'Transition Years & Self-Advocacy',
    citation: '10',
    stripe: 'bg-[#0c264d]',
    tagClass: 'bg-[#0c264d] text-[#2abcd4]',
    details:
      'Legally mandated IEP postsecondary transition planning, student-led IEP participation, Vocational Rehabilitation (VR) Pre-Employment Transition Services, daily living routines, and preparing documentation for the shift from IDEA to ADA/504 in college or work.',
  },
  {
    stage: 'Stage 4',
    ages: 'Ages 18–30',
    title: 'Young Adulthood & Community Launch',
    stripe: 'bg-[#2abcd4]',
    tagClass: 'bg-[#2abcd4] text-[#0c264d]',
    details:
      'Navigating college disability offices, workplace accommodations, financial and housing independence or supported living, adult friendships and relationships, burnout prevention, and establishing autism-affirming adult primary healthcare.',
  },
  {
    stage: 'Stage 5',
    ages: 'Ages 30+',
    title: 'Adulthood & Healthy Aging',
    stripe: 'bg-[#0c264d]',
    tagClass: 'bg-[#0c264d] text-[#2abcd4]',
    details:
      'Sustainable career pacing, family or community roles, preventative physical and mental healthcare, late-identification self-understanding for adults diagnosed later in life, and long-term support planning as needs evolve with age.',
  },
];

const earlySymptomCards = [
  {
    title: 'Reframing Behaviors as Communication',
    body: 'When a toddler cannot yet say “my ears hurt,” “that transition was too fast,” or “my belly aches,” distress often comes out as throwing, bolting, head-banging, or crying. Viewing intense behavior as nervous-system dysregulation or an unmet need—rather than defiance—leads to safer, faster problem-solving.',
    inverted: false,
    Icon: MessageSquare,
  },
  {
    title: 'Sensory Overload & Everyday Triggers',
    body: 'Sudden meltdowns during hair washing, grocery store aisles, blender noise, or car-seat buckling often trace back to sensory pain or overwhelm. Mapping what soothes your child (deep pressure, dim rooms, water, swinging, quiet music) helps prevent overload before it peaks.',
    inverted: true,
    Icon: Activity,
  },
  {
    title: 'Communication Differences & Early Signals',
    body: 'Early autistic communication frequently looks different from textbook milestones: leading a parent’s hand to a snack, echoing favorite song or movie phrases (echolalia / Gestalt Language Processing), or pointing with gaze rather than words. Honoring every signal as real communication encourages far more back-and-forth interaction.',
    inverted: true,
    Icon: Ear,
  },
  {
    title: 'Attention, Play & Deep Interests',
    body: 'Lining up cars, sorting blocks by color, or watching wheels spin is meaningful, organizing play—not “wrong” play. Joining right alongside your child’s focus (copying their play gently before adding a small playful turn) builds joint attention far more naturally than pulling them away from what they love.',
    inverted: false,
    Icon: Compass,
  },
];

export function EarlyInterventionContent({ setCurrentArticle }: EarlyInterventionContentProps) {
  return (
    <article className="space-y-8 text-[#0c264d] font-spartan max-w-full w-full min-w-0 animate-fadeIn">
      {/* ==========================================
          SECTION 1: EARLY INTERVENTION OVERVIEW, PART C RIGHTS & 45-DAY TIMELINE (Cyan #2abcd4 + Navy #0c264d)
          Treatment: Preserved Looping Video + Consistent Smaller Double-Ring Circle Badges + Chronological 4-Step Sequence
      ========================================== */}
      <section className="bg-[#2abcd4]/20 border-2 border-[#2abcd4] rounded-xl p-6 shadow-sm flow-root">
        <p className="text-xs uppercase tracking-wider text-[#0c264d] font-bold text-center mb-1">
          Birth to Age Three · IDEA Part C
        </p>
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Early Intervention (Ages 0-3)
        </h2>

        {/* Centered Looping MP4/WebP Video (Preserved Verbatim) */}
        <div className="mx-auto w-96 max-w-full mb-6">
          <video
            poster="/images/autism/autism-support-EarlyIntervtab-ages0to3.webp"
            className="w-full h-auto rounded-lg shadow-sm border border-[#2abcd4]"
            autoPlay
            loop
            muted
            playsInline
            aria-label="arrows surrounding brain symbolizing early intervention"
          >
            <source src="/images/autism/autism-support-EarlyIntervtab-ages0to3.mp4" type="video/mp4" />
            <ImageWithFallback
              src="/images/autism/autism-support-EarlyIntervtab-ages0to3.webp"
              alt="arrows surrounding brain symbolizing early intervention"
              className="block mx-auto w-96 max-w-full h-auto rounded-lg shadow-sm border border-[#2abcd4]"
            />
          </video>
        </div>

        <p className="w-full text-sm text-slate-700 leading-relaxed text-left mb-8">
          Early intervention supports infants and toddlers during a period of rapid brain development—not by trying to &ldquo;cure&rdquo; autism, but by giving very young children communication tools, sensory comfort, and joyful back-and-forth connection while equipping families with everyday strategies.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1, 2</sup> In the United States, federal law guarantees every state a public Early Intervention system for children from birth to age 3—and parents can request a free evaluation directly without waiting for a formal medical diagnosis.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup>
        </p>

        <h3 className="text-[#0c264d] font-bold mb-5 text-lg text-center">
          How Public Early Intervention Services Work
        </h3>

        {/* 2-Column Feature Cards — Consistent Smaller Double-Ring Circle Badges (Navy + Cyan Inverted Twins) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full mb-6">
          {/* Standard Circle Badge (Navy + Cyan Ring) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="w-10 h-10 rounded-full bg-[#0c264d] text-[#2abcd4] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#2abcd4] mt-0.5">
              <Landmark className="w-5 h-5 text-[#2abcd4]" color="#2abcd4" strokeWidth={2.25} />
            </div>
            <div className="pr-2 flex-1 min-w-0">
              <h4 className="text-[#0c264d] font-bold text-sm mb-1">
                Federal Program: IDEA Part C<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup>
              </h4>
              <p className="text-xs text-slate-700 leading-relaxed text-left">
                Part C of the <strong>Individuals with Disabilities Education Act (IDEA)</strong> funds state-run early intervention systems for infants and toddlers (ages 0–3) showing developmental delays or diagnosed conditions likely to result in delay. Eligibility is based on developmental need—not family income—and a few states even offer an extended Part C option past age 3.
              </p>
            </div>
          </div>

          {/* Inverted Twin Circle Badge (Cyan + Navy Ring) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]"></div>
            <div className="w-10 h-10 rounded-full bg-[#2abcd4] text-[#0c264d] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0c264d] mt-0.5">
              <ClipboardList className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
            </div>
            <div className="pr-2 flex-1 min-w-0">
              <h4 className="text-[#0c264d] font-bold text-sm mb-1">
                Service Coordination &amp; The IFSP<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup>
              </h4>
              <p className="text-xs text-slate-700 leading-relaxed text-left">
                Every family receives a dedicated <strong>Service Coordinator</strong> at no cost to help schedule evaluations, explain parental rights, and write an <strong>Individualized Family Service Plan (IFSP)</strong>. Unlike a school IEP (which focuses mainly on classroom access), an IFSP centers on the whole family&apos;s daily goals and routines.
              </p>
            </div>
          </div>

          {/* Inverted Twin Circle Badge (Cyan + Navy Ring) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]"></div>
            <div className="w-10 h-10 rounded-full bg-[#2abcd4] text-[#0c264d] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0c264d] mt-0.5">
              <Home className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
            </div>
            <div className="pr-2 flex-1 min-w-0">
              <h4 className="text-[#0c264d] font-bold text-sm mb-1">
                Natural Environments (Home &amp; Community)<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup>
              </h4>
              <p className="text-xs text-slate-700 leading-relaxed text-left">
                Federal regulations require Part C services to happen in the child&apos;s <strong>natural environment</strong>—your home, a grandparent&apos;s house, daycare, or neighborhood park—to the maximum extent appropriate, so toddlers learn skills where they actually live and play rather than only inside sterile clinics.
              </p>
            </div>
          </div>

          {/* Standard Circle Badge (Navy + Cyan Ring) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="w-10 h-10 rounded-full bg-[#0c264d] text-[#2abcd4] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#2abcd4] mt-0.5">
              <Users className="w-5 h-5 text-[#2abcd4]" color="#2abcd4" strokeWidth={2.25} />
            </div>
            <div className="pr-2 flex-1 min-w-0">
              <h4 className="text-[#0c264d] font-bold text-sm mb-1">
                Parent Coaching &amp; Everyday Routines<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">4</sup>
              </h4>
              <p className="text-xs text-slate-700 leading-relaxed text-left">
                High-quality early intervention uses a coaching model—partnering with parents and caregivers during snacks, diaper changes, storytime, and play—because a toddler learns far more from warm, responsive interactions across 100+ hours a week with family than from one isolated hour with a therapist.
              </p>
            </div>
          </div>
        </div>

        {/* Chronological 4-Step Legal Sequence: Referral to Age-3 Transition */}
        <div className="w-full bg-white rounded-xl border border-gray-200 shadow-sm p-6">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-4 border-b border-gray-200">
            <h3 className="text-[#0c264d] font-bold text-base">
              The IDEA Part C Timeline: From First Call to Age-3 Transition<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup>
            </h3>
            <span className="inline-block max-w-full bg-[#0c264d] text-[#2abcd4] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
              45-Day Federal Rule
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {partCTimeline.map((item, idx) => (
              <div
                key={item.step}
                className="bg-[#f4f4f4]/70 p-4 rounded-xl border border-gray-200 relative overflow-hidden"
              >
                <div
                  className={`absolute left-0 top-0 bottom-0 w-1.5 ${
                    idx % 2 === 0 ? 'bg-[#0c264d]' : 'bg-[#2abcd4]'
                  }`}
                />
                <div className="pl-2 space-y-1.5">
                  <span
                    className={`inline-block max-w-full text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded ${
                      idx % 2 === 0
                        ? 'bg-[#0c264d] text-[#2abcd4]'
                        : 'bg-[#2abcd4] text-[#0c264d]'
                    }`}
                  >
                    {item.step}
                  </span>
                  <h4 className="text-[#0c264d] font-bold text-sm">{item.title}</h4>
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    {item.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

     {/* ==========================================
          SECTION 2: THE REALITY — COMMON BARRIERS TO EARLY INTERVENTION (Navy #0c264d — Strictly Icon-Free Wide Horizontal Blocks)
      ========================================== */}
      <section className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root">
        <p className="text-xs uppercase tracking-wider text-[#0c264d] font-bold text-center mb-1">
          The Reality · What Families Actually Run Into
        </p>
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          The Reality: Barriers to Early Intervention
        </h2>

        <ImageWithFallback
          src="/images/autism/autism-support-early-intervention-barriers.webp"
          alt="Editorial illustration showing a caregiver navigating winding paths past calendar waitlists, paperwork hurdles, and distance markers toward welcoming early childhood support"
          className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#0c264d]"
        />

        <p className="w-full text-sm text-slate-700 leading-relaxed text-left mb-6">
          On paper, early intervention sounds straightforward—call an intake line, finish an evaluation in 45 days, and start supportive coaching at home. In practice, families regularly run into frustrating systemic roadblocks that have nothing to do with how hard they are advocating. Naming these six common barriers upfront helps caregivers prepare for delays without blaming themselves:
        </p>

        <div className="w-full space-y-4">
          {/* High-Contrast Navy Spotlight Band */}
          <div className="bg-[#0c264d] text-white rounded-xl px-5 py-3.5 shadow-sm flex flex-wrap items-center justify-between gap-3">
            <h3 className="font-bold text-base text-white">
              Six Real-World Roadblocks Between Concern &amp; Support
            </h3>
            <span className="inline-block max-w-full bg-[#2abcd4] text-[#0c264d] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
              Know Ahead of Time
            </span>
          </div>

          {/* Full-Width Horizontal Barrier Blocks (Strictly Icon-Free inside Navy Outer Card) */}
          <div className="space-y-4 w-full">
            {barrierCategories.map((barrier) => (
              <div
                key={barrier.title}
                className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden"
              >
                <div className={`absolute left-0 top-0 bottom-0 w-1.5 ${barrier.stripe}`}></div>
                <div className="bg-[#f4f4f4] pl-6 pr-5 py-3 border-b border-gray-200 flex flex-wrap items-center justify-between gap-2">
                  <div className="space-y-0.5 min-w-0">
                    <span className="block text-xs uppercase tracking-wider font-bold text-[#0c264d]/75">
                      {barrier.category}
                    </span>
                    <h3 className="text-[#0c264d] font-bold text-base">
                      {barrier.title}
                    </h3>
                  </div>
                  <span
                    className={`${barrier.tagClass} text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded inline-block max-w-full whitespace-nowrap shrink-0`}
                  >
                    {barrier.tag}
                  </span>
                </div>
                <div className="pl-6 pr-5 py-4">
                  <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed text-left">
                    {barrier.points.map((point) => (
                      <li key={point.lead}>
                        <strong className="text-[#0c264d]">{point.lead}</strong>{' '}
                        {point.text}
                        {point.citation && (
                          <sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">
                            {point.citation}
                          </sup>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>

          {/* Full-Width Icon-Free Foundation Bridge Tile */}
          <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="pl-2 space-y-1.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-[#0c264d] font-bold text-base">
                  Systemic Hurdles Are Not a Parental Failure—and You Still Have Leverage
                </h3>
                <span className="inline-block max-w-full bg-[#0c264d] text-[#2abcd4] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                  Next Steps Below
                </span>
              </div>
              <p className="text-sm text-slate-700 leading-relaxed text-left">
                Hitting waitlists, insurance denials, or dismissed concerns does <em>not</em> mean your child missed a closing window. You can start with a free Part C self-referral today while joining private evaluation lists in parallel—and use the free legal rights, language-access protections, Medicaid waiver options, and waitlist workarounds detailed in <strong>Provider Options, Rights &amp; Workarounds</strong> below.
              </p>
            </div>
          </div>
        </div>
      </section>
      {/* ==========================================
          SECTION 3: EVIDENCE-BASED EARLY MODELS & ESSENTIAL US RESOURCES (Cyan #2abcd4 — Clean Icon-Free Split-Rail Dossier & 3D Resource Cards)
      ========================================== */}
      <section className="bg-[#2abcd4]/20 border-2 border-[#2abcd4] rounded-xl p-6 shadow-sm flow-root">
        <p className="text-xs uppercase tracking-wider text-[#0c264d] font-bold text-center mb-1">
          What Early Support Looks Like &amp; Official Laws
        </p>
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Evidence-Based Early Models &amp; Essential US Resources
        </h2>

        <p className="w-full text-sm text-slate-700 leading-relaxed text-left mb-6">
          Early intervention for babies and toddlers looks very different from classroom instruction—it happens on the floor through shared play, sensory comfort, and responsive parent-child moments. Below is what the leading research-backed early approaches look like in practice, followed by authoritative U.S. resources explaining the exact legal rules:
        </p>

        {/* Split-Rail Dossier (4 / 8 Layout) */}
        <div className="w-full space-y-4 mb-8">
          {earlyModels.map((model) => (
            <div
              key={model.name}
              className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-gray-200"
            >
              <div className={`absolute left-0 top-0 bottom-0 w-1.5 ${model.stripe}`}></div>
              <div className="lg:col-span-4 min-w-0 bg-[#f4f4f4]/70 p-5 pl-6 flex flex-col justify-center gap-2">
                <span
                  className={`${model.tagClass} text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded inline-block max-w-full whitespace-nowrap shrink-0 self-start`}
                >
                  {model.tag}
                </span>
                <h3 className="text-[#0c264d] font-bold text-base">
                  {model.name}
                  <sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">
                    {model.citation}
                  </sup>
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed text-left">
                  {model.subtitle}
                </p>
              </div>
              <div className="lg:col-span-8 min-w-0 p-5 flex items-center">
                <p className="text-sm text-slate-700 leading-relaxed text-left">
                  {model.whatItLooksLike}
                </p>
              </div>
            </div>
          ))}
        </div>

        <h3 className="text-[#0c264d] font-bold mb-4 text-lg text-center">
          Essential US Early Intervention Resources
        </h3>

        {/* Clean 3D Accent Cards for Authoritative External Resources */}
        <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="pl-2 space-y-1.5">
              <h4 className="text-[#0c264d] font-bold text-sm border-b border-gray-100 pb-1">
                <a
                  href="https://www.zerotothree.org/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#0c264d] underline hover:text-[#2abcd4] transition-colors"
                >
                  Zero to Three
                </a>
              </h4>
              <p className="text-xs text-slate-700 leading-relaxed text-left">
                While not autism-specific, this premier national organization lays out early childhood brain development, practical toddler milestones, and how the U.S. Early Intervention system works in plain English.
              </p>
            </div>
          </div>

          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]"></div>
            <div className="pl-2 space-y-1.5">
              <h4 className="text-[#0c264d] font-bold text-sm border-b border-gray-100 pb-1">
                <a
                  href="https://www.ecfr.gov/current/title-34/subtitle-B/chapter-III/part-303"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#0c264d] underline hover:text-[#2abcd4] transition-colors"
                >
                  eCFR Part 303: Early Intervention Federal Regulations
                </a>
              </h4>
              <p className="text-xs text-slate-700 leading-relaxed text-left">
                The official Electronic Code of Federal Regulations detailing IDEA Part C—including the 45-day evaluation timeline, natural-environment rules, native-language rights, and procedural safeguards.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup>
              </p>
            </div>
          </div>

          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]"></div>
            <div className="pl-2 space-y-1.5">
              <h4 className="text-[#0c264d] font-bold text-sm border-b border-gray-100 pb-1">
                <a
                  href="https://www.cdc.gov/act-early/index.html"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#0c264d] underline hover:text-[#2abcd4] transition-colors"
                >
                  CDC &ldquo;Learn the Signs. Act Early.&rdquo; &amp; State Contact Lists
                </a>
              </h4>
              <p className="text-xs text-slate-700 leading-relaxed text-left">
                Offers free milestone checklists (in English, Spanish, and additional languages) alongside a state-by-state directory of direct Early Intervention phone numbers so parents can self-refer immediately.
              </p>
            </div>
          </div>

          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="pl-2 space-y-1.5">
              <h4 className="text-[#0c264d] font-bold text-sm border-b border-gray-100 pb-1">
                <a
                  href="https://ectacenter.org/contact/ptccoord.asp"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#0c264d] underline hover:text-[#2abcd4] transition-colors"
                >
                  ECTA Center: State Part C Coordinator Directory
                </a>
              </h4>
              <p className="text-xs text-slate-700 leading-relaxed text-left">
                Maintained by the federally funded Early Childhood Technical Assistance Center to help families verify their state&apos;s lead agency, eligibility criteria, and extended Part C options.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION 4: RESEARCHING STRATEGIES & VETTING PROGRAMS (Navy #0c264d — Strictly Icon-Free 3D Accent Cards & Broadsheet Ledger)
      ========================================== */}
      <section className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root">
        <p className="text-xs uppercase tracking-wider text-[#0c264d] font-bold text-center mb-1">
          Blending Supports &amp; Quality Vetting
        </p>
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Researching Strategies
        </h2>

        {/* Preserved Oversized Graphic (max-w-lg) */}
        <div className="mx-auto w-full max-w-lg mb-6">
          <ImageWithFallback
            src="/images/autism/autism-support-EarlyIntervtab-ResStartegies.webp"
            alt="Brainopedia roadmap showing path of EI"
            className="block mx-auto w-full max-w-full h-auto rounded-lg shadow-sm border border-[#0c264d]"
          />
        </div>

        <p className="w-full text-sm text-slate-700 leading-relaxed text-left mb-8">
          An early flag or diagnosis often leaves parents sorting through dozens of conflicting recommendations at once. Most families combine elements from more than one lane—matching clinical tools, developmental community supports, and home-life comfort—while keeping communication open across the whole care team:
        </p>

        {/* 3 Wide Icon-Free 3D Accent Cards (Strict Navy Outer Card Rule — Zero Inner Icons/Dots/Diamonds) */}
        <div className="w-full space-y-4 mb-6">
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="bg-[#f4f4f4] pl-6 pr-5 py-3 border-b border-gray-200 flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-[#0c264d] font-bold text-base">
                Medically &amp; Clinically Driven
              </h3>
              <span className="inline-block max-w-full bg-[#0c264d] text-[#2abcd4] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                Clinical Lane
              </span>
            </div>
            <div className="pl-6 pr-5 py-5">
              <ul className="list-disc ml-5 grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2.5 text-xs text-slate-700 leading-relaxed text-left">
                <li>
                  <strong className="text-[#0c264d]">Baseline medical rule-outs:</strong> Hearing and vision screening (essential whenever speech is delayed), plus checking sleep, feeding, iron/ferritin, or digestive comfort.
                </li>
                <li>
                  <strong className="text-[#0c264d]">Evidence-based developmental models:</strong> Play-based NDBIs, speech-language and AAC evaluation, and occupational or physical therapy tailored to the child&apos;s sensory-motor profile.
                </li>
                <li>
                  <strong className="text-[#0c264d]">Structured goal tracking:</strong> Clear, measurable goals reviewed with parents regularly—measuring real-life communication and comfort rather than robotic compliance.
                </li>
                <li>
                  <strong className="text-[#0c264d]">Licensed oversight:</strong> Credentialed specialists who coordinate with your pediatrician and explain <em>why</em> each strategy is chosen.
                </li>
              </ul>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]"></div>
            <div className="bg-[#f4f4f4] pl-6 pr-5 py-3 border-b border-gray-200 flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-[#0c264d] font-bold text-base">
                Educational, Developmental &amp; Community
              </h3>
              <span className="inline-block max-w-full bg-[#2abcd4] text-[#0c264d] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                Community Lane
              </span>
            </div>
            <div className="pl-6 pr-5 py-5">
              <ul className="list-disc ml-5 grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2.5 text-xs text-slate-700 leading-relaxed text-left">
                <li>
                  <strong className="text-[#0c264d]">Inclusive childcare &amp; preschool prep:</strong> Coaching daycare staff on visual schedules, quiet corners, and smooth transitions before kindergarten.
                </li>
                <li>
                  <strong className="text-[#0c264d]">Community playgroups &amp; storytimes:</strong> Low-pressure sensory library hours, adaptive swim or gymnastics classes, and parallel-play spaces.
                </li>
                <li>
                  <strong className="text-[#0c264d]">Peer &amp; parent networks:</strong> Connecting with local parent support groups and autistic-led family communities who share practical regional tips.
                </li>
                <li>
                  <strong className="text-[#0c264d]">Part C-to-Part B coordination:</strong> Preparing school-district teams early so supports carry seamlessly into preschool at age 3.
                </li>
              </ul>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="bg-[#f4f4f4] pl-6 pr-5 py-3 border-b border-gray-200 flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-[#0c264d] font-bold text-base">
                Family &amp; Needs-Guided
              </h3>
              <span className="inline-block max-w-full bg-[#0c264d] text-[#2abcd4] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                Home-First Lane
              </span>
            </div>
            <div className="pl-6 pr-5 py-5">
              <ul className="list-disc ml-5 grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2.5 text-xs text-slate-700 leading-relaxed text-left">
                <li>
                  <strong className="text-[#0c264d]">Sustainable weekly schedule:</strong> Protecting naps, unstructured free play, and family downtime—more clinic hours are not automatically better if a toddler is exhausted.
                </li>
                <li>
                  <strong className="text-[#0c264d]">Child-led joy &amp; interests:</strong> Using favorite vehicles, water play, spinning objects, or music as bridges for connection rather than taking them away to &ldquo;earn&rdquo; compliance.
                </li>
                <li>
                  <strong className="text-[#0c264d]">Cultural &amp; linguistic alignment:</strong> Supporting bilingual households (speaking two languages at home does <em>not</em> confuse autistic toddlers or delay speech).
                </li>
                <li>
                  <strong className="text-[#0c264d]">Flexible pacing:</strong> Adjusting goals whenever a child&apos;s sleep, sensory needs, or family circumstances shift.
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Broadsheet Monograph 2-Column Vetting Ledger: Green Flags vs. Red Flags (Icon-Free) */}
        <div className="w-full bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
          <div className="bg-[#0c264d] text-white px-6 py-3.5 flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-bold text-base text-white">
              Vetting Early Intervention Providers: What to Look For
            </h3>
            <span className="inline-block max-w-full bg-[#2abcd4] text-[#0c264d] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
              Quality Checklist
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-gray-200">
            <div className="p-5 space-y-2.5">
              <span className="inline-block max-w-full bg-[#2abcd4]/25 text-[#0c264d] text-xs uppercase tracking-wider font-bold px-2.5 py-0.5 rounded">
                Affirming Signs (Green Flags)
              </span>
              <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed text-left">
                <li>Welcomes parents to watch, participate in, and ask questions during every session.</li>
                <li>Honors the child&apos;s bodily autonomy, sensory boundaries, and early &ldquo;no&rdquo; or break signals.</li>
                <li>Prioritizes functional communication (speech, signs, gestures, or AAC) and shared joy over compliance drills.</li>
                <li>Welcomes harmless stimming (hand flapping, rocking, jumping) as healthy regulation.</li>
              </ul>
            </div>
            <div className="p-5 space-y-2.5 bg-[#f4f4f4]/50">
              <span className="inline-block max-w-full bg-[#0c264d] text-[#2abcd4] text-xs uppercase tracking-wider font-bold px-2.5 py-0.5 rounded">
                Caution Signs (Red Flags)
              </span>
              <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed text-left">
                <li>Bars parents from observing sessions or discourages family questions about methods.</li>
                <li>Promises a &ldquo;cure&rdquo; or pressures families into a rigid one-size-fits-all 40-hour schedule regardless of toddler fatigue.</li>
                <li>Focuses goals on forced eye contact, &ldquo;quiet hands,&rdquo; or ignoring prolonged crying and distress.</li>
                <li>Withholds favorite comfort items, food, or AAC access until the child performs spoken words on command.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION 5: NAVIGATING ROADMAPS (Cyan #2abcd4 — Clean Split-Rail Dossier)
      ========================================== */}
      <section className="bg-[#2abcd4]/20 border-2 border-[#2abcd4] rounded-xl p-6 shadow-sm flow-root">
        <p className="text-xs uppercase tracking-wider text-[#0c264d] font-bold text-center mb-1">
          The Big-Picture Lifespan View
        </p>
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Navigating Roadmaps
        </h2>
        <p className="w-full text-sm text-slate-700 leading-relaxed text-left mb-8">
          Early intervention is the opening chapter of a lifelong journey—not a race against a closing door. Seeing how legal frameworks and support priorities evolve across all five life stages helps families focus on today&apos;s step without getting overwhelmed by the years ahead:
        </p>

        {/* 5 Chronological Lifespan Rows — 4/8 Split-Rail Dossier */}
        <div className="space-y-4 w-full">
          {lifespanStages.map((item) => (
            <div
              key={item.stage}
              className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-gray-200"
            >
              <div className={`absolute left-0 top-0 bottom-0 w-1.5 ${item.stripe}`}></div>
              <div className="lg:col-span-4 min-w-0 bg-[#f4f4f4]/70 p-5 pl-6 flex flex-col justify-center gap-1.5">
                <span
                  className={`${item.tagClass} text-xs uppercase tracking-wider font-bold px-2.5 py-0.5 rounded inline-block max-w-full whitespace-nowrap shrink-0 self-start`}
                >
                  {item.stage} · {item.ages}
                </span>
                <h3 className="text-[#0c264d] font-bold text-base">
                  {item.title}
                  {item.citation && (
                    <sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">
                      {item.citation}
                    </sup>
                  )}
                </h3>
              </div>
              <div className="lg:col-span-8 min-w-0 p-5 flex items-center">
                <p className="text-sm text-slate-700 leading-relaxed text-left">
                  {item.details}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ==========================================
          SECTION 6: PROVIDER OPTIONS, RIGHTS & PRACTICAL WORKAROUNDS (Navy #0c264d — Strictly Icon-Free 3D Cards & Bento Ledger)
      ========================================== */}
      <section className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root">
        <p className="text-xs uppercase tracking-wider text-[#0c264d] font-bold text-center mb-1">
          Your Team &amp; Practical Workarounds
        </p>
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Provider Options, Rights &amp; Workarounds
        </h2>
        <p className="w-full text-sm text-slate-700 leading-relaxed text-left mb-8">
          Early intervention involves a mix of developmental specialists, public agencies, and community organizations. Knowing each professional&apos;s role—and how to use your legal rights to push past waitlists, language gaps, and insurance hurdles—puts families in the driver&apos;s seat:
        </p>

        {/* 2-Column Icon-Free 3D Accent Cards (Strict Navy Outer Card Rule) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full mb-5">
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="bg-[#f4f4f4] pl-6 pr-5 py-3 border-b border-gray-200 flex items-center justify-between gap-2">
              <h3 className="text-[#0c264d] font-bold text-base">Who Offers Support</h3>
              <span className="inline-block max-w-full bg-[#0c264d] text-[#2abcd4] text-xs uppercase tracking-wider font-bold px-2.5 py-0.5 rounded whitespace-nowrap shrink-0">
                Care Team
              </span>
            </div>
            <div className="pl-6 pr-5 py-5">
              <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed text-left">
                <li>
                  <strong className="text-[#0c264d]">Service Coordinator:</strong> Your main point of contact in Part C who organizes evaluations, drafts the IFSP, connects you to agencies, and guides the age-3 transition.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup>
                </li>
                <li>
                  <strong className="text-[#0c264d]">Speech-Language Pathologist (SLP):</strong> Supports early communication, joint attention, Gestalt or analytic language growth, AAC tools, and oral-motor feeding.
                </li>
                <li>
                  <strong className="text-[#0c264d]">Occupational Therapist (OT):</strong> Addresses sensory processing, fine-motor play, self-regulation, dressing, and toddler mealtime comfort.
                </li>
                <li>
                  <strong className="text-[#0c264d]">Early Childhood Special Educator / Developmental Specialist:</strong> Coaches families on play routines, imitation, and everyday developmental milestones.
                </li>
                <li>
                  <strong className="text-[#0c264d]">Developmental Pediatrician / Neurologist:</strong> Evaluates medical and developmental profiles, rules out hearing/sleep/GI issues, and provides formal diagnostic documentation.
                </li>
                <li>
                  <strong className="text-[#0c264d]">Physical Therapist (PT) &amp; Behavior Analyst (BCBA):</strong> PTs build gross-motor strength, tone, and balance; affirming BCBAs trained in naturalistic play (NDBIs) can help decode communication barriers.
                </li>
              </ul>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]"></div>
            <div className="bg-[#f4f4f4] pl-6 pr-5 py-3 border-b border-gray-200 flex items-center justify-between gap-2">
              <h3 className="text-[#0c264d] font-bold text-base">Organizations &amp; Support Hubs</h3>
              <span className="inline-block max-w-full bg-[#2abcd4] text-[#0c264d] text-xs uppercase tracking-wider font-bold px-2.5 py-0.5 rounded whitespace-nowrap shrink-0">
                Free Help
              </span>
            </div>
            <div className="pl-6 pr-5 py-5">
              <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed text-left">
                <li>
                  <strong className="text-[#0c264d]">State Part C Lead Agencies:</strong> Public state/county programs (often called Early Start, First Steps, Birth to Three, or Infant &amp; Toddler Connection) delivering IFSP services.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup>
                </li>
                <li>
                  <strong className="text-[#0c264d]">Regional Centers &amp; Developmental Disabilities Agencies:</strong> Coordinate local early services, respite, and long-term state developmental supports in states like California and others.
                </li>
                <li>
                  <strong className="text-[#0c264d]">Parent Training and Information (PTI) Centers:</strong> Federally funded centers in every state offering free one-on-one help navigating IFSPs, IEPs, and family rights.
                </li>
                <li>
                  <strong className="text-[#0c264d]">Family-to-Family (F2F) Health Information Centers:</strong> Parent-staffed state centers helping families navigate Medicaid, private insurance appeals, and medical waivers.
                </li>
                <li>
                  <strong className="text-[#0c264d]">University &amp; Teaching-Hospital Clinics:</strong> Often run sliding-scale developmental evaluations, parent-coaching workshops, and family-friendly research programs.
                </li>
                <li>
                  <strong className="text-[#0c264d]">Local Autism &amp; Neurodivergent Family Groups:</strong> Connect caregivers with practical neighborhood tips, sensory-friendly events, and peer encouragement.
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Turning Barriers Into Action — Strictly Icon-Free 2x2 Grid inside Navy Outer Card */}
        <div className="w-full bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
          <div className="bg-[#0c264d] text-white px-6 py-3.5 flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-bold text-base text-white">
              Turning Barriers Into Action: Your Rights &amp; Workarounds
            </h3>
            <span className="inline-block max-w-full bg-[#2abcd4] text-[#0c264d] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
              Practical Steps
            </span>
          </div>
          <div className="p-5 grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-[#f4f4f4]/70 rounded-xl p-4 border border-gray-200 relative overflow-hidden">
              <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
              <div className="pl-2 space-y-1">
                <h4 className="font-bold text-[#0c264d] text-sm">Language Access Rights</h4>
                <p className="text-xs text-slate-700 leading-relaxed text-left">
                  Under IDEA Part C, evaluations, IFSP meetings, and written notices must be provided in your family&apos;s native language—with a qualified interpreter at no cost whenever needed.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup> Never feel pressured to rely on a friend or older child to translate medical or legal meetings.
                </p>
              </div>
            </div>

            <div className="bg-[#f4f4f4]/70 rounded-xl p-4 border border-gray-200 relative overflow-hidden">
              <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]"></div>
              <div className="pl-2 space-y-1">
                <h4 className="font-bold text-[#0c264d] text-sm">Finances &amp; Free Services</h4>
                <p className="text-xs text-slate-700 leading-relaxed text-left">
                  Part C referrals, evaluations, service coordination, and IFSP development are free nationwide. Ongoing therapies are free in many states or offered on an income-based sliding scale—and under federal rules, no family can be denied Part C services because of inability to pay.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup>
                </p>
              </div>
            </div>

            <div className="bg-[#f4f4f4]/70 rounded-xl p-4 border border-gray-200 relative overflow-hidden">
              <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]"></div>
              <div className="pl-2 space-y-1">
                <h4 className="font-bold text-[#0c264d] text-sm">Insurance &amp; Medicaid Waivers</h4>
                <p className="text-xs text-slate-700 leading-relaxed text-left">
                  Ask your Service Coordinator whether your state offers a Medicaid waiver (such as a Katie Beckett / TEFRA option) that covers children based on disability need rather than parent income. Part C programs generally require written parental consent before billing private insurance if billing could affect your coverage caps or premiums.
                </p>
              </div>
            </div>

            <div className="bg-[#f4f4f4]/70 rounded-xl p-4 border border-gray-200 relative overflow-hidden">
              <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
              <div className="pl-2 space-y-1">
                <h4 className="font-bold text-[#0c264d] text-sm">Where to Start &amp; Waitlists</h4>
                <p className="text-xs text-slate-700 leading-relaxed text-left">
                  Call your state Part C intake line <em>and</em> join private developmental evaluation waitlists at the same time—do not wait for one to finish before starting the other. While waiting, you can immediately start hearing/vision checks, simple home visual routines, and free caregiver-coaching videos or library groups.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION 7: UNDERSTANDING SYMPTOMS DURING EARLY INTERVENTION (Cyan #2abcd4 — Centered Flat Rounded-Square Badges Over Info)
      ========================================== */}
      <section className="bg-[#2abcd4]/20 border-2 border-[#2abcd4] rounded-xl p-6 shadow-sm flow-root">
        <p className="text-xs uppercase tracking-wider text-[#0c264d] font-bold text-center mb-1">
          Reading Toddler Cues With Compassion
        </p>
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Understanding Symptoms During the Early Intervention Period
        </h2>

        <ImageWithFallback
          src="/images/autism/autism-support-EarlyIntervtab-road-thru-the-years.webp"
          alt="road symbolizing autism journey"
          className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#2abcd4]"
        />

        <p className="w-full text-sm text-slate-700 leading-relaxed text-left mb-6">
          During the toddler years, understanding how autistic traits show up in everyday moments helps caregivers respond with calm curiosity rather than fear. Seeing a child&apos;s actions through a neurodiversity-affirming lens turns baffling moments into clear information about comfort, play, and connection:
        </p>

        {/* Wide 3D Callout Card — Direct Link to Symptoms & Characteristics */}
        <div className="w-full bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden mb-5">
          <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
          <div className="pl-2">
            <p className="text-xs text-slate-700 leading-relaxed text-left">
              <strong className="text-[#0c264d]">For Complete Symptom Information:</strong> See the{' '}
              <a
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  setCurrentArticle?.('autism-symptoms');
                }}
                className="text-[#0c264d] underline font-bold hover:text-[#2abcd4] transition-colors"
              >
                Symptoms &amp; Characteristics page
              </a>{' '}
              which includes a comprehensive Symptoms Wheel visual guide to understanding autistic experiences across all areas.
            </p>
          </div>
        </div>

        {/* 4 Stacked-Icon Cards — Centered Clean Flat Rounded-Square Badges Over Info (No Outer Rings) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
          {earlySymptomCards.map((item) => {
            const IconComponent = item.Icon;
            return (
              <div
                key={item.title}
                className="flex flex-col p-6 pt-7 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden"
              >
                <div
                  className={`absolute top-0 left-0 right-0 h-1.5 ${
                    item.inverted ? 'bg-[#2abcd4]' : 'bg-[#0c264d]'
                  }`}
                ></div>
                <div
                  className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 shadow-sm mx-auto mb-3.5 ${
                    item.inverted
                      ? 'bg-[#2abcd4] text-[#0c264d]'
                      : 'bg-[#0c264d] text-[#2abcd4]'
                  }`}
                >
                  <IconComponent
                    className={`w-5 h-5 ${
                      item.inverted ? 'text-[#0c264d]' : 'text-[#2abcd4]'
                    }`}
                    color={item.inverted ? '#0c264d' : '#2abcd4'}
                    strokeWidth={2.25}
                  />
                </div>
                <h3 className="text-[#0c264d] font-bold text-base text-center mb-2">
                  {item.title}
                </h3>
                <p className="text-xs text-slate-700 leading-relaxed text-left">
                  {item.body}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* ==========================================
          SECTION 8: RESEARCH & GUIDING PRINCIPLES (Navy #0c264d — Strictly Icon-Free 3D Accent Cards)
      ========================================== */}
      <section className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root">
        <p className="text-xs uppercase tracking-wider text-[#0c264d] font-bold text-center mb-1">
          Evidence Without Panic
        </p>
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Research &amp; Guiding Principles
        </h2>

        <div className="space-y-4 w-full">
          {/* Icon-Free 3D Card 1 (Navy Stripe) */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="bg-[#f4f4f4] pl-6 pr-5 py-3 border-b border-gray-200 flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-[#0c264d] font-bold text-base">
                What Early Intervention Research Actually Shows<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2, 6</sup>
              </h3>
              <span className="inline-block max-w-full bg-[#0c264d] text-[#2abcd4] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                Research Summary
              </span>
            </div>
            <div className="pl-6 pr-5 py-5">
              <p className="text-sm text-slate-700 leading-relaxed text-left">
                Large meta-analyses—most notably the <strong>Project AIM</strong> reviews pooling hundreds of early childhood studies—show that developmental and naturalistic play-based approaches (NDBIs) produce meaningful improvements in social communication, language, and daily living skills, while also noting that higher-intensity hours alone do not automatically guarantee better outcomes.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2, 6</sup> Equally important: while early childhood is a helpful window for building communication and caregiver confidence, there is no &ldquo;missed window&rdquo; where learning stops—autistic brains continue developing skills and thriving throughout life.
              </p>
            </div>
          </div>

          {/* Icon-Free 3D Card 2 (Cyan Stripe) */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]"></div>
            <div className="bg-[#f4f4f4] pl-6 pr-5 py-3 border-b border-gray-200 flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-[#0c264d] font-bold text-base">Remember</h3>
              <span className="inline-block max-w-full bg-[#2abcd4] text-[#0c264d] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                Guiding Principle
              </span>
            </div>
            <div className="pl-6 pr-5 py-5">
              <p className="text-sm text-slate-700 leading-relaxed text-left">
                Early intervention is never about &ldquo;fixing&rdquo; autism or making a toddler appear non-autistic—it is about opening doors to communication, easing sensory distress, celebrating your child&apos;s strengths, and helping your whole family feel supported and connected. The goal is a happier, more autonomous life on your child&apos;s own terms.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== BOTTOM BACK BUTTON (IMMEDIATELY BEFORE REFERENCES) ===== */}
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

      {/* ===== REFERENCES SECTION (FLUSH, SELF-CONTAINED, CLEAN CITATION FORMAT — ORDERED BY FIRST APPEARANCE) ===== */}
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
              1. Whitehouse, A. J. O., Varcin, K. J., Pillar, S., et al. (2021). Effect of preemptive intervention on developmental outcomes among infants showing early signs of autism: A randomized clinical trial of outcomes to diagnosis. <i>JAMA Pediatrics</i>.
            </p>
            <p>
              2. Sandbank, M., Bottema-Beutel, K., Crowley LaPoint, S., et al. (2023). Autism intervention meta-analysis of early childhood studies (Project AIM): Updated systematic review and secondary analysis. <i>BMJ</i>.
            </p>
            <p>
              3. U.S. Department of Education. (2023). Individuals with Disabilities Education Act (IDEA) Part C: Infants and Toddlers with Disabilities. <i>ED.gov</i>.
            </p>
            <p>
              4. Oono, I. P., Honey, E. J., &amp; McConachie, H. (2013). Parent-mediated early intervention for young children with autism spectrum disorders (ASD). <i>Cochrane Database of Systematic Reviews</i>.
            </p>
            <p>
              5. Schreibman, L., Dawson, G., Stahmer, A. C., et al. (2015). Naturalistic Developmental Behavioral Interventions: Empirically validated treatments for autism spectrum disorder. <i>Journal of Autism and Developmental Disorders</i>.
            </p>
            <p>
              6. Sandbank, M., Bottema-Beutel, K., Crowley, S., et al. (2020). Project AIM: Autism intervention meta-analysis for studies of young children. <i>Psychological Bulletin</i>.
            </p>
            <p>
              7. Dawson, G., Rogers, S., Munson, J., et al. (2010). Randomized, controlled trial of an intervention for toddlers with autism: The Early Start Denver Model. <i>Pediatrics</i>.
            </p>
            <p>
              8. Ingersoll, B., &amp; Wainer, A. (2013). Initial efficacy of Project ImPACT: A parent-mediated social communication intervention for young children with ASD. <i>Journal of Autism and Developmental Disorders</i>.
            </p>
            <p>
              9. Pickles, A., Le Couteur, A., Leadbitter, K., et al. (2016). Parent-mediated social communication therapy for young children with autism (PACT): Long-term follow-up of a randomised controlled trial. <i>The Lancet</i>.
            </p>
            <p>
              10. U.S. Department of Education. (2023). Individuals with Disabilities Education Act (IDEA) Part B: Assistance for All Children with Disabilities. <i>ED.gov</i>.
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
              American Academy of Pediatrics (AAP). (2020). Identification, Evaluation, and Management of Children With Autism Spectrum Disorder. <i>Pediatrics</i>.
            </li>
            <li>
              Centers for Disease Control and Prevention (CDC). <i>Learn the Signs. Act Early. Milestone Checklists &amp; Early Intervention Contacts</i>.
            </li>
            <li>
              Early Childhood Technical Assistance (ECTA) Center. <i>State Part C Early Intervention Coordinator Directory &amp; Family Guides</i>.
            </li>
            <li>
              Zero to Three. <i>Early Intervention for Infants and Toddlers</i>.
            </li>
          </ul>
        </div>
      </div>
    </article>
  );
}