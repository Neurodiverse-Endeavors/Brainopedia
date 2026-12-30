import { useEffect, useState } from 'react';
import { ImageWithFallback } from '../../../figma/ImageWithFallback';
import { Layers, Activity, Feather, Compass } from 'lucide-react';

interface TherapiesContentProps {
  setCurrentArticle?: (article: string) => void;
}

interface PriorityGuide {
  id: string;
  label: string;
  headline: string;
  summary: string;
  firstCallQuestion: string;
  links: { label: string; route: string }[];
}

const priorityGuides: PriorityGuide[] = [
  {
    id: 'communication',
    label: 'Communication & AAC',
    headline: 'Start With Accessible Expression & Everyday Connection',
    summary:
      'Prioritize tools that lower daily frustration immediately—pairing a neurodiversity-affirming Speech-Language Pathologist (SLP) for spoken, Gestalt, or Augmentative and Alternative Communication (AAC) access with caregiver coaching or expressive arts for low-pressure communication.',
    firstCallQuestion:
      '“How do you support multimodal communication—including AAC, typing, or scripting—without withholding access until spoken words appear?”',
    links: [
      { label: 'Speech & Language Therapy', route: 'autism-speech-therapy' },
      { label: 'Parent-Mediated Coaching', route: 'autism-parent-mediated' },
      { label: 'Expressive Arts Therapies', route: 'autism-expressive-arts' },
    ],
  },
  {
    id: 'sensory',
    label: 'Sensory & Daily Living',
    headline: 'Focus on Sensory Safety, Pacing & Self-Care Routines',
    summary:
      'An autism-informed Occupational Therapist (OT) can map sensory triggers, identify practical tools, and adapt exhausting daily routines (grooming, transitions, chores), while developmental play models or service-animal supports can help steady regulation across community spaces.',
    firstCallQuestion:
      '“Will we focus on adapting the environment and sensory tools first rather than desensitizing or forcing tolerance of painful sensations?”',
    links: [
      { label: 'Occupational Therapy (OT)', route: 'autism-occupational-therapy' },
      { label: 'Developmental Therapies', route: 'autism-developmental-therapies' },
      { label: 'Animal-Assisted Support', route: 'autism-animal-support' },
    ],
  },
  {
    id: 'mental-health',
    label: 'Anxiety, Trauma & Burnout',
    headline: 'Protect Emotional Safety & Nervous-System Recovery',
    summary:
      'Look for trauma-informed therapists who adapt Cognitive Behavioral Therapy (CBT), Acceptance and Commitment Therapy (ACT), or Dialectical Behavior Therapy (DBT) for autistic literal processing and sensory needs—paired with medical review when chronic insomnia, severe anxiety, or depression interfere with daily life.',
    firstCallQuestion:
      '“How do you distinguish autistic sensory overload or burnout from standard anxiety, and how do you adapt talk therapy for autistic communication?”',
    links: [
      { label: 'Mental Health Support', route: 'autism-mental-health' },
      { label: 'Medication & Medical Care', route: 'autism-medical-management' },
      { label: 'Emerging Neuromodulation', route: 'autism-neuromodulation' },
    ],
  },
  {
    id: 'body-feeding',
    label: 'Eating, Motor & Body Comfort',
    headline: 'Rule Out Physical Discomfort & Build Low-Stress Capacity',
    summary:
      'Selective eating, chewing fatigue, low muscle tone, or clumsy balance often reflect sensory-motor differences rather than stubbornness. Pair affirming feeding teams and Physical Therapy (PT) with medical screening for hidden digestive or sleep discomfort.',
    firstCallQuestion:
      '“Do your feeding or motor sessions avoid forced bites, bribery, or pushing through physical pain, and how do you respect sensory limits?”',
    links: [
      { label: 'Feeding & Nutritional Therapy', route: 'autism-feeding-therapy' },
      { label: 'Physical Therapy (PT)', route: 'autism-physical-therapy' },
      { label: 'Occupational Therapy (OT)', route: 'autism-occupational-therapy' },
    ],
  },
  {
    id: 'social-play',
    label: 'Play & Peer Connection',
    headline: 'Build Shared Joy Around Real Interests',
    summary:
      'Skip scripted small-talk drills in favor of relationship-based play models, parent-coaching frameworks, and interest-based peer groups that honor the Double Empathy Problem and build genuine belonging.',
    firstCallQuestion:
      '“Do your social goals protect my child’s authentic communication style and shared interests instead of teaching neurotypical masking?”',
    links: [
      { label: 'Developmental Therapies', route: 'autism-developmental-therapies' },
      { label: 'Social Skills Support', route: 'autism-social-skills' },
      { label: 'Parent-Mediated Coaching', route: 'autism-parent-mediated' },
    ],
  },
  {
    id: 'teen-adult',
    label: 'Teen & Adult Independence',
    headline: 'Design Sustainable Systems for School, Work & Home',
    summary:
      'Beyond pediatric clinics, practical partnership matters most: executive-function coaching, vocational support, workplace accommodation planning, and energy pacing help teens and adults thrive without burning out.',
    firstCallQuestion:
      '“How do we co-design goals around my real-life priorities—like energy pacing, routines, or workplace access—so I lead the pace?”',
    links: [
      { label: 'Coaching & Lifespan Supports', route: 'autism-lifespan-coaching' },
      { label: 'Mental Health Support', route: 'autism-mental-health' },
      { label: 'Occupational Therapy (OT)', route: 'autism-occupational-therapy' },
    ],
  },
];

const decisionTiles = [
  {
    category: 'Step One · Focus',
    badge: 'Quality of Life',
    title: 'Start With Meaningful Priorities',
    body: 'Choose one or two goals that will tangibly ease daily stress or open new independence right now—such as reliable communication, comfortable sleep, or safer community outings—rather than chasing a long list of conformity goals.',
    prompt: 'Would reaching this goal make life genuinely better for the autistic person, or only more convenient for observers?',
    inverted: false,
  },
  {
    category: 'Autonomy · Assent',
    badge: 'Lived Voice',
    title: 'Center the Autistic Person’s Input',
    body: 'Whenever someone can share their preferences—through speech, AAC, writing, or body language—treat their consent and ongoing assent as essential. Even very young or nonspeaking individuals show clearly what feels safe versus overwhelming.',
    prompt: 'How will this provider check for ongoing comfort and honor a “no” or a request for a break during sessions?',
    inverted: true,
  },
  {
    category: 'Pacing · Energy',
    badge: 'Burnout Guard',
    title: 'Right-Size Intensity & Rest',
    body: 'More therapy hours do not automatically produce better outcomes. Overscheduling leaves no room for unstructured play, deep interests, family connection, or nervous-system recovery—accelerating fatigue and shutdowns.',
    prompt: 'After therapy days, does the person still have enough energy for joy, rest, and favorite activities?',
    inverted: true,
  },
  {
    category: 'Fit · Philosophy',
    badge: 'Affirming Lens',
    title: 'Vet for Neurodiversity-Affirming Practice',
    body: 'Credentials alone do not reveal a clinician’s philosophy. Seek providers who view autism as a valid neurotype, welcome harmless stimming and special interests, and invite caregivers into the room as equal partners.',
    prompt: 'Does the provider talk about building tools and accommodations, or about eliminating autistic traits?',
    inverted: false,
  },
  {
    category: 'Safety · Tracking',
    badge: 'Ongoing Audit',
    title: 'Monitor for Hidden Strain or Harm',
    body: 'Look beyond neat data sheets to real-world wellbeing at home. Rising anxiety, sleep disruption, sudden dread before appointments, increased shutdowns, or loss of previously comfortable skills signal a mismatch.',
    prompt: 'Are comfort, trust, and spontaneous communication growing at home—or is distress quietly climbing?',
    inverted: false,
  },
  {
    category: 'Flexibility · Growth',
    badge: 'Permission to Pivot',
    title: 'Give Yourself Permission to Change Course',
    body: 'Starting a therapy never locks you into it permanently. Needs shift across childhood, adolescence, and adulthood—pausing, switching providers, or taking a restorative break is a smart, proactive care decision.',
    prompt: 'What exact milestone or comfort check will tell us in 90 days whether to continue, adjust, or stop?',
    inverted: true,
  },
];

const redFlagContrasts = [
  {
    domain: 'Masking & Conformity',
    redFlag:
      'Goals aimed at making someone appear “less autistic” or “indistinguishable from peers,” targeting harmless stimming (“quiet hands”), or treating deep passions as behaviors to curb.',
    affirming:
      'Goals focused on safety, self-advocacy, functional communication, and daily comfort—welcoming harmless stimming as healthy regulation and using deep interests as bridges for learning.',
  },
  {
    domain: 'Sensory & Bodily Boundaries',
    redFlag:
      'Forcing eye contact, hand-over-hand physical compliance without consent, demanding hugs or touch, or ignoring visible pain from loud rooms, bright lights, or aversive textures.',
    affirming:
      'Honoring bodily autonomy and sensory boundaries—allowing gaze aversion while listening, narrating before any needed physical assistance, and offering headphones, breaks, or lighting adjustments.',
  },
  {
    domain: 'Punishment & Withholding',
    redFlag:
      'Using aversives, planned ignoring of prolonged crying or panic, removing comfort items, or withholding food, favorite toys, or AAC access until spoken words are performed on command.',
    affirming:
      'Using warm co-regulation, environmental problem-solving, and unconditional access to comfort items and all communication tools so learning happens in a calm, trusting state.',
  },
  {
    domain: 'Secrecy & Dismissing Distress',
    redFlag:
      'Barring parents from observing sessions, dismissing meltdowns or sudden refusal as “attention-seeking behavior,” or excluding the autistic person and family from choosing goals.',
    affirming:
      'Maintaining full transparency—welcoming family collaboration, investigating physical pain or sensory overload behind sudden distress, and co-creating goals transparently with the individual and family.',
  },
];

const providerVettingQuestions = [
  '“Is it okay if I sit in on sessions, and how do we pick goals together?”',
  '“What do you usually do when things get overwhelming—like if there are tears, a shutdown, or a clear ‘no’?”',
  '“How do you feel about stimming, skipping eye contact, or weaving favorite interests into sessions?”',
  '“When talking is hard or shuts down under stress, how do you bring in things like AAC, typing, or gestures?”',
  '“How often do we check in on how things are actually going at home, and how do we pivot if something isn’t helping or is adding stress?”',
];

export function TherapiesContent({ setCurrentArticle }: TherapiesContentProps) {
  const [selectedPriorityId, setSelectedPriorityId] = useState<string>(() => {
    if (typeof window !== 'undefined') {
      const savedPriority = sessionStorage.getItem('asdTherapiesSelectedPriority');
      if (savedPriority && priorityGuides.some((guide) => guide.id === savedPriority)) {
        return savedPriority;
      }
    }
    return 'communication';
  });

  const activePriority =
    priorityGuides.find((item) => item.id === selectedPriorityId) ?? priorityGuides[0];

  const handleOpenTherapy = (route: string, returnAnchorId: string) => {
    if (typeof window !== 'undefined') {
      sessionStorage.setItem('asdTherapiesReturnAnchor', returnAnchorId);
      sessionStorage.setItem('asdTherapiesSelectedPriority', selectedPriorityId);
    }
    setCurrentArticle?.(route);
  };

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const returnAnchorId = sessionStorage.getItem('asdTherapiesReturnAnchor');
    if (!returnAnchorId) return;

    sessionStorage.removeItem('asdTherapiesReturnAnchor');

    const timer = window.setTimeout(() => {
      const target = document.getElementById(returnAnchorId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 120);

    return () => window.clearTimeout(timer);
  }, []);

  return (
    <article className="space-y-8 text-[#0c264d] font-spartan max-w-full w-full min-w-0 animate-fadeIn">
      {/* ==========================================
          SECTION 1: START HERE — QUICK PRIORITY MATCHER (Gold #ffd166 + Navy #0c264d)
      ========================================== */}
      <section
        id="therapies-priority-matcher"
        className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root scroll-mt-6"
      >
        <p className="text-xs uppercase tracking-wider text-[#0c264d] font-bold text-center mb-1">
          Build Your Own Support Mix
        </p>
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Start Here: Choosing the Right Approach
        </h2>

        {/* Centered Decisions Graphic at the Top */}
        <ImageWithFallback
          src="/images/autism/autism-support-TTtab-decisions.webp"
          alt="decisions arrows pic - different directions"
          className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#ffd166]"
        />

        <p className="w-full text-sm text-slate-700 leading-relaxed text-left mb-6">
          No autistic person needs every therapy on this page. Stacking too many appointments at once drains energy and leaves little room for rest, play, and real life.{' '}
          <strong className="text-[#0c264d]">
            You can use the quick matcher below to pick the one or two areas that matter most right now for a practical starting combination, or scroll down to browse all 14 therapy options.
          </strong>{' '}
          Further down the page, you&apos;ll also find a full decision-making guide, red-flag audit, and everyday vetting questions.
        </p>

        {/* INTERACTIVE PRIORITY MATCHER (Navy Spotlight Header + Selector Grid + Dynamic Starter Card) */}
        <div className="w-full bg-white rounded-xl border border-[#0c264d]/20 shadow-sm overflow-hidden">
          <div className="bg-[#0c264d] text-white px-5 py-3.5 flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-bold text-base text-white">
              Quick Matcher: What Matters Most Right Now?
            </h3>
            <span className="inline-block max-w-full bg-[#ffd166] text-[#0c264d] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
              Select a Goal
            </span>
          </div>

          <div className="p-5 space-y-5">
            <div
              role="group"
              aria-label="Filter therapy starting points by priority"
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5"
            >
              {priorityGuides.map((guide) => {
                const isSelected = guide.id === activePriority.id;
                return (
                  <button
                    key={guide.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setSelectedPriorityId(guide.id)}
                    className={`w-full px-4 py-2.5 rounded-lg text-xs sm:text-sm font-normal transition-colors duration-200 text-center shadow-sm ${
                      isSelected
                        ? 'bg-[#0c264d] text-[#ffd166]'
                        : 'bg-[#ffd166] text-[#0c264d] hover:bg-[#0c264d] hover:text-white'
                    }`}
                  >
                    {guide.label}
                  </button>
                );
              })}
            </div>

            {/* Active Recommendation Panel */}
            <div className="bg-[#f4f4f4]/70 rounded-xl border border-[#0c264d]/15 p-5 relative overflow-hidden">
              <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
              <div className="pl-2 space-y-3">
                <h4 className="text-[#0c264d] font-bold text-base">
                  {activePriority.headline}
                </h4>
                <p className="text-sm text-slate-700 leading-relaxed text-left">
                  {activePriority.summary}
                </p>
                <p className="text-xs text-[#0c264d] bg-white border border-[#0c264d]/15 rounded-lg p-3 leading-relaxed text-left">
                  <strong className="uppercase tracking-wider">First-Call Question:</strong>{' '}
                  {activePriority.firstCallQuestion}
                </p>
                <div className="pt-1 flex flex-wrap gap-2">
                  {activePriority.links.map((link) => (
                    <button
                      key={link.route}
                      type="button"
                      onClick={() =>
                        handleOpenTherapy(link.route, 'therapies-priority-matcher')
                      }
                      className="px-3.5 py-2 bg-[#ffd166] text-[#0c264d] hover:bg-[#0c264d] hover:text-white rounded-lg transition-colors duration-200 font-normal text-xs shadow-sm"
                    >
                      Explore {link.label} →
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION 2: THERAPEUTIC INTERVENTIONS (Navy — Icon-Free 3D Accent Cards)
      ========================================== */}
      <section className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Therapeutic Interventions
        </h2>

        {/* Centered Collage Graphic Right Before the Actual Therapies (w-96) */}
        <ImageWithFallback
          src="/images/autism/autism-support-TTtab-collage.webp"
          alt="4 examples of therapies with acronyms"
          className="block mx-auto w-full max-w-lg h-auto mb-6 rounded-lg shadow-sm border border-[#0c264d]"
        />

        <p className="w-full mb-8 text-sm leading-relaxed text-slate-700 text-left">
          Various therapeutic interventions can support autistic individuals across the lifespan. The most beneficial approach is highly individualized and should be based on the person&apos;s specific strengths, challenges, and goals—not on trying to make someone appear less autistic. Once you browse the options below, scroll past the list for practical tips on approaching any type of therapy, weighing clinic charts against daily life at home, spotting red flags, and asking everyday vetting questions.
        </p>

        <div className="space-y-4 w-full">
          {/* 1. SPEECH THERAPY (Navy Stripe) */}
          <div
            id="therapy-card-autism-speech-therapy"
            className="bg-white rounded-xl border border-gray-200 py-4 pl-6 pr-3 shadow-sm relative overflow-hidden scroll-mt-6"
          >
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="flex flex-col sm:flex-row-reverse gap-4 items-center">
              <div className="w-52 max-w-full shrink-0">
                <ImageWithFallback
                  src="/images/autism/autism-support-TTtab-SLP.webp"
                  alt="Speech and Language Therapy graphic"
                  className="w-full max-w-full h-auto rounded-lg shadow-sm border border-[#0c264d]/20"
                />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-[#0c264d] font-bold mb-2.5 text-lg border-b border-gray-100 pb-1">
                  Speech and Language Therapy
                </h3>
                <p className="mb-3 text-sm leading-relaxed text-slate-700 text-left">
                  Speech-language pathologists (SLPs) help with all forms of communication—verbal, nonverbal, and alternative. They work on expressive and receptive language, pragmatic (social) language skills, and may provide Augmentative and Alternative Communication (AAC) systems for nonspeaking individuals or address feeding difficulties related to sensory processing.
                </p>
                <button
                  type="button"
                  onClick={() =>
                    handleOpenTherapy(
                      'autism-speech-therapy',
                      'therapy-card-autism-speech-therapy'
                    )
                  }
                  className="mt-1 px-4 py-2 bg-[#ffd166] text-[#0c264d] rounded-lg hover:bg-[#0c264d] hover:text-white transition-colors font-bold text-sm inline-block shadow-sm"
                >
                  Read more →
                </button>
              </div>
            </div>
          </div>

          {/* 2. OCCUPATIONAL THERAPY (Gold Stripe) */}
          <div
            id="therapy-card-autism-occupational-therapy"
            className="bg-white rounded-xl border border-gray-200 py-4 pl-6 pr-3 shadow-sm relative overflow-hidden scroll-mt-6"
          >
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
            <div className="flex flex-col sm:flex-row-reverse gap-4 items-center">
              <div className="w-52 max-w-full shrink-0">
                <ImageWithFallback
                  src="/images/autism/autism-support-TTtab-OT.webp"
                  alt="Occupational Therapy graphic"
                  className="w-full max-w-full h-auto rounded-lg shadow-sm border border-[#0c264d]/20"
                />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-[#0c264d] font-bold mb-2.5 text-lg border-b border-gray-100 pb-1">
                  Occupational Therapy (OT)
                </h3>
                <p className="mb-3 text-sm leading-relaxed text-slate-700 text-left">
                  Occupational therapists help with sensory processing, motor coordination, self-care skills, and participation in daily activities. They may work on sensory integration, fine and gross motor skills, executive functioning strategies, and identifying helpful accommodations like sensory tools or environmental modifications.
                </p>
                <button
                  type="button"
                  onClick={() =>
                    handleOpenTherapy(
                      'autism-occupational-therapy',
                      'therapy-card-autism-occupational-therapy'
                    )
                  }
                  className="mt-1 px-4 py-2 bg-[#ffd166] text-[#0c264d] rounded-lg hover:bg-[#0c264d] hover:text-white transition-colors font-bold text-sm inline-block shadow-sm"
                >
                  Read more →
                </button>
              </div>
            </div>
          </div>

          {/* 3. ABA THERAPY (Navy Stripe) */}
          <div
            id="therapy-card-autism-aba-therapy"
            className="bg-white rounded-xl border border-gray-200 py-4 pl-6 pr-3 shadow-sm relative overflow-hidden scroll-mt-6"
          >
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="flex flex-col sm:flex-row-reverse gap-4 items-center">
              <div className="w-52 max-w-full shrink-0">
                <ImageWithFallback
                  src="/images/autism/autism-support-TTtab-ABA.webp"
                  alt="Applied Behavior Analysis graphic"
                  className="w-full max-w-full h-auto rounded-lg shadow-sm border border-[#0c264d]/20"
                />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-[#0c264d] font-bold mb-2.5 text-lg border-b border-gray-100 pb-1">
                  Applied Behavior Analysis (ABA)
                </h3>
                <p className="mb-3 text-sm text-slate-700 leading-relaxed text-left">
                  Applied Behavior Analysis (ABA) is a widely researched behavioral framework, though traditional compliance-driven methods remain deeply controversial due to trauma reported by autistic adults and efforts to suppress harmless traits like stimming.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup> Today, many providers have shifted toward Naturalistic Developmental Behavioral Interventions (NDBIs)—including PRT, ESDM, and NET—which use child-led, play-based approaches prioritizing autonomy and relationship-building over forced compliance.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup>
                </p>
                <button
                  type="button"
                  onClick={() =>
                    handleOpenTherapy(
                      'autism-aba-therapy',
                      'therapy-card-autism-aba-therapy'
                    )
                  }
                  className="mt-1 px-4 py-2 bg-[#ffd166] text-[#0c264d] rounded-lg hover:bg-[#0c264d] hover:text-white transition-colors font-bold text-sm inline-block shadow-sm"
                >
                  Read more →
                </button>
              </div>
            </div>
          </div>

          {/* 4. DEVELOPMENTAL & RELATIONSHIP-BASED THERAPIES (Gold Stripe) */}
          <div
            id="therapy-card-autism-developmental-therapies"
            className="bg-white rounded-xl border border-gray-200 py-4 pl-6 pr-3 shadow-sm relative overflow-hidden scroll-mt-6"
          >
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
            <div className="flex flex-col sm:flex-row-reverse gap-4 items-center">
              <div className="w-52 max-w-full shrink-0">
                <ImageWithFallback
                  src="/images/autism/autism-support-tttab-developmental.webp"
                  alt="Developmental and Relationship-Based Therapies graphic"
                  className="w-full max-w-full h-auto rounded-lg shadow-sm border border-[#0c264d]/20"
                />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-[#0c264d] font-bold mb-2.5 text-lg border-b border-gray-100 pb-1">
                  Developmental &amp; Relationship-Based Therapies
                </h3>
                <p className="mb-3 text-sm leading-relaxed text-slate-700 text-left">
                  Developmental, child-led models—such as DIR/Floortime, Relationship Development Intervention (RDI), SCERTS, and affirming play therapy—center on emotional co-regulation, shared joy, and authentic connection rather than behavioral compliance.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup> By following the individual&apos;s lead and natural interests, these frameworks support communication, sensory regulation, and flexible problem-solving at the person&apos;s own developmental pace.
                </p>
                <button
                  type="button"
                  onClick={() =>
                    handleOpenTherapy(
                      'autism-developmental-therapies',
                      'therapy-card-autism-developmental-therapies'
                    )
                  }
                  className="mt-1 px-4 py-2 bg-[#ffd166] text-[#0c264d] rounded-lg hover:bg-[#0c264d] hover:text-white transition-colors font-bold text-sm inline-block shadow-sm"
                >
                  Read more →
                </button>
              </div>
            </div>
          </div>

          {/* 5. PARENT-MEDIATED & CAREGIVER-COACHING INTERVENTIONS (Navy Stripe) */}
          <div
            id="therapy-card-autism-parent-mediated"
            className="bg-white rounded-xl border border-gray-200 py-4 pl-6 pr-3 shadow-sm relative overflow-hidden scroll-mt-6"
          >
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="flex flex-col sm:flex-row-reverse gap-4 items-center">
              <div className="w-52 max-w-full shrink-0">
                <ImageWithFallback
                  src="/images/autism/autism-support-tttab-parent-mediated.webp"
                  alt="Parent-Mediated and Caregiver-Coaching Interventions graphic"
                  className="w-full max-w-full h-auto rounded-lg shadow-sm border border-[#0c264d]/20"
                />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-[#0c264d] font-bold mb-2.5 text-lg border-b border-gray-100 pb-1">
                  Parent-Mediated &amp; Caregiver-Coaching Interventions
                </h3>
                <p className="mb-3 text-sm leading-relaxed text-slate-700 text-left">
                  Structured caregiver-coaching programs—including PACT (Preschool Autism Communication Trial), JASPER, and Hanen&apos;s More Than Words—equip parents and family members to recognize subtle communication cues and weave co-regulation into everyday routines.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">4</sup> Rather than relying solely on clinic hours, these approaches empower caregivers to build responsive, low-pressure environments at home.
                </p>
                <button
                  type="button"
                  onClick={() =>
                    handleOpenTherapy(
                      'autism-parent-mediated',
                      'therapy-card-autism-parent-mediated'
                    )
                  }
                  className="mt-1 px-4 py-2 bg-[#ffd166] text-[#0c264d] rounded-lg hover:bg-[#0c264d] hover:text-white transition-colors font-bold text-sm inline-block shadow-sm"
                >
                  Read more →
                </button>
              </div>
            </div>
          </div>

          {/* 6. SOCIAL SKILLS SUPPORT (Gold Stripe) */}
          <div
            id="therapy-card-autism-social-skills"
            className="bg-white rounded-xl border border-gray-200 py-4 pl-6 pr-3 shadow-sm relative overflow-hidden scroll-mt-6"
          >
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
            <div className="flex flex-col sm:flex-row-reverse gap-4 items-center">
              <div className="w-52 max-w-full shrink-0">
                <ImageWithFallback
                  src="/images/autism/autism-support-TTtab-SS.webp"
                  alt="Social Skills Support graphic"
                  className="w-full max-w-full h-auto rounded-lg shadow-sm border border-[#0c264d]/20"
                />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-[#0c264d] font-bold mb-2.5 text-lg border-b border-gray-100 pb-1">
                  Social Skills Support
                </h3>
                <p className="mb-3 text-sm leading-relaxed text-slate-700 text-left">
                  Social skills interventions teach interaction strategies while respecting autistic communication styles. This includes social skills groups, peer-mediated interventions, social stories, and video modeling. Neurodiversity-informed approaches recognize the &ldquo;double empathy problem&rdquo;—that social challenges are bidirectional between autistic and non-autistic people.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">5</sup>
                </p>
                <button
                  type="button"
                  onClick={() =>
                    handleOpenTherapy(
                      'autism-social-skills',
                      'therapy-card-autism-social-skills'
                    )
                  }
                  className="mt-1 px-4 py-2 bg-[#ffd166] text-[#0c264d] rounded-lg hover:bg-[#0c264d] hover:text-white transition-colors font-bold text-sm inline-block shadow-sm"
                >
                  Read more →
                </button>
              </div>
            </div>
          </div>

          {/* 7. MENTAL HEALTH SUPPORT (Navy Stripe) */}
          <div
            id="therapy-card-autism-mental-health"
            className="bg-white rounded-xl border border-gray-200 py-4 pl-6 pr-3 shadow-sm relative overflow-hidden scroll-mt-6"
          >
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="flex flex-col sm:flex-row-reverse gap-4 items-center">
              <div className="w-52 max-w-full shrink-0">
                <ImageWithFallback
                  src="/images/autism/autism-support-TTtab-MH.webp"
                  alt="Mental Health Support graphic"
                  className="w-full max-w-full h-auto rounded-lg shadow-sm border border-[#0c264d]/20"
                />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-[#0c264d] font-bold mb-2.5 text-lg border-b border-gray-100 pb-1">
                  Mental Health Support
                </h3>
                <p className="mb-3 text-sm leading-relaxed text-slate-700 text-left">
                  Autistic individuals have elevated rates of anxiety, depression, and other mental health conditions. Autism-informed therapists adapt evidence-based approaches like CBT, ACT, and DBT for autistic thinking styles and sensory needs.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">6</sup> Trauma-informed care is especially important, as many autistic people have experienced bullying, abuse, or invalidating experiences.
                </p>
                <button
                  type="button"
                  onClick={() =>
                    handleOpenTherapy(
                      'autism-mental-health',
                      'therapy-card-autism-mental-health'
                    )
                  }
                  className="mt-1 px-4 py-2 bg-[#ffd166] text-[#0c264d] rounded-lg hover:bg-[#0c264d] hover:text-white transition-colors font-bold text-sm inline-block shadow-sm"
                >
                  Read more →
                </button>
              </div>
            </div>
          </div>

          {/* 8. PHYSICAL THERAPY (Gold Stripe) */}
          <div
            id="therapy-card-autism-physical-therapy"
            className="bg-white rounded-xl border border-gray-200 py-4 pl-6 pr-3 shadow-sm relative overflow-hidden scroll-mt-6"
          >
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
            <div className="flex flex-col sm:flex-row-reverse gap-4 items-center">
              <div className="w-52 max-w-full shrink-0">
                <ImageWithFallback
                  src="/images/autism/autism-support-TTtab-PT.webp"
                  alt="Physical Therapy graphic"
                  className="w-full max-w-full h-auto rounded-lg shadow-sm border border-[#0c264d]/20"
                />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-[#0c264d] font-bold mb-2.5 text-lg border-b border-gray-100 pb-1">
                  Physical Therapy
                </h3>
                <p className="mb-3 text-sm leading-relaxed text-slate-700 text-left">
                  Physical therapy (PT) can be a valuable support for autistic individuals across all ages. Many autistic people experience differences in gross motor skills, muscle tone, balance, and gait—areas where a physical therapist specializes. Sessions are tailored to the individual&apos;s needs, with therapists mindful of sensory sensitivities during hands-on work. While PT is often most impactful when started early in childhood, it can be beneficial at any age.
                </p>
                <button
                  type="button"
                  onClick={() =>
                    handleOpenTherapy(
                      'autism-physical-therapy',
                      'therapy-card-autism-physical-therapy'
                    )
                  }
                  className="mt-1 px-4 py-2 bg-[#ffd166] text-[#0c264d] rounded-lg hover:bg-[#0c264d] hover:text-white transition-colors font-bold text-sm inline-block shadow-sm"
                >
                  Read more →
                </button>
              </div>
            </div>
          </div>

          {/* 9. FEEDING & NUTRITIONAL THERAPY (Navy Stripe) */}
          <div
            id="therapy-card-autism-feeding-therapy"
            className="bg-white rounded-xl border border-gray-200 py-4 pl-6 pr-3 shadow-sm relative overflow-hidden scroll-mt-6"
          >
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="flex flex-col sm:flex-row-reverse gap-4 items-center">
              <div className="w-52 max-w-full shrink-0">
                <ImageWithFallback
                  src="/images/autism/autism-support-tttab-feeding.webp"
                  alt="Feeding and Nutritional Therapy graphic"
                  className="w-full max-w-full h-auto rounded-lg shadow-sm border border-[#0c264d]/20"
                />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-[#0c264d] font-bold mb-2.5 text-lg border-b border-gray-100 pb-1">
                  Feeding &amp; Nutritional Therapy
                </h3>
                <p className="mb-3 text-sm leading-relaxed text-slate-700 text-left">
                  Multidisciplinary feeding teams—typically uniting registered dietitians, OTs, and SLPs—address intense sensory food aversions, oral-motor differences, and Avoidant/Restrictive Food Intake Disorder (ARFID). Neurodiversity-affirming models such as the SOS Approach to Feeding avoid pressure or bribery, focusing instead on medical comfort, nutritional safety, and low-stress sensory exploration around food.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">7</sup>
                </p>
                <button
                  type="button"
                  onClick={() =>
                    handleOpenTherapy(
                      'autism-feeding-therapy',
                      'therapy-card-autism-feeding-therapy'
                    )
                  }
                  className="mt-1 px-4 py-2 bg-[#ffd166] text-[#0c264d] rounded-lg hover:bg-[#0c264d] hover:text-white transition-colors font-bold text-sm inline-block shadow-sm"
                >
                  Read more →
                </button>
              </div>
            </div>
          </div>

          {/* 10. EXPRESSIVE ARTS THERAPIES (Gold Stripe) */}
          <div
            id="therapy-card-autism-expressive-arts"
            className="bg-white rounded-xl border border-gray-200 py-4 pl-6 pr-3 shadow-sm relative overflow-hidden scroll-mt-6"
          >
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
            <div className="flex flex-col sm:flex-row-reverse gap-4 items-center">
              <div className="w-52 max-w-full shrink-0">
                <ImageWithFallback
                  src="/images/autism/autism-support-tttab-expressive-arts.webp"
                  alt="Expressive Arts Therapies graphic"
                  className="w-full max-w-full h-auto rounded-lg shadow-sm border border-[#0c264d]/20"
                />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-[#0c264d] font-bold mb-2.5 text-lg border-b border-gray-100 pb-1">
                  Expressive Arts Therapies
                </h3>
                <p className="mb-3 text-sm leading-relaxed text-slate-700 text-left">
                  Music therapy, art therapy, and drama or dance/movement therapy offer non-verbal pathways for emotional expression, sensory regulation, and joyful connection.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">8</sup> These creative modalities are often especially supportive for minimally speaking or nonspeaking individuals, or anyone who processes feelings more comfortably through rhythm, visual media, and movement than through talk-heavy sessions.
                </p>
                <button
                  type="button"
                  onClick={() =>
                    handleOpenTherapy(
                      'autism-expressive-arts',
                      'therapy-card-autism-expressive-arts'
                    )
                  }
                  className="mt-1 px-4 py-2 bg-[#ffd166] text-[#0c264d] rounded-lg hover:bg-[#0c264d] hover:text-white transition-colors font-bold text-sm inline-block shadow-sm"
                >
                  Read more →
                </button>
              </div>
            </div>
          </div>

          {/* 11. ANIMAL-ASSISTED THERAPIES & SERVICE ANIMALS (Navy Stripe) */}
          <div
            id="therapy-card-autism-animal-support"
            className="bg-white rounded-xl border border-gray-200 py-4 pl-6 pr-3 shadow-sm relative overflow-hidden scroll-mt-6"
          >
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="flex flex-col sm:flex-row-reverse gap-4 items-center">
              <div className="w-52 max-w-full shrink-0">
                <ImageWithFallback
                  src="/images/autism/autism-support-tttab-animal-support.webp"
                  alt="Animal-Assisted Therapies and Service Animals graphic"
                  className="w-full max-w-full h-auto rounded-lg shadow-sm border border-[#0c264d]/20"
                />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-[#0c264d] font-bold mb-2.5 text-lg border-b border-gray-100 pb-1">
                  Animal-Assisted Therapies &amp; Service Animals
                </h3>
                <p className="mb-3 text-sm leading-relaxed text-slate-700 text-left">
                  Task-trained autism service dogs, equine-assisted interventions (hippotherapy and therapeutic horseback riding), and certified therapy animals support wandering safety, deep pressure calming, motor regulation, and calmer community outings.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">9</sup> Because legal access, training standards, and family responsibilities differ widely between service dogs, therapy animals, and emotional support animals, understanding each role helps families choose the right fit.
                </p>
                <button
                  type="button"
                  onClick={() =>
                    handleOpenTherapy(
                      'autism-animal-support',
                      'therapy-card-autism-animal-support'
                    )
                  }
                  className="mt-1 px-4 py-2 bg-[#ffd166] text-[#0c264d] rounded-lg hover:bg-[#0c264d] hover:text-white transition-colors font-bold text-sm inline-block shadow-sm"
                >
                  Read more →
                </button>
              </div>
            </div>
          </div>

          {/* 12. COACHING & LIFESPAN SUPPORTS (Gold Stripe) */}
          <div
            id="therapy-card-autism-lifespan-coaching"
            className="bg-white rounded-xl border border-gray-200 py-4 pl-6 pr-3 shadow-sm relative overflow-hidden scroll-mt-6"
          >
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
            <div className="flex flex-col sm:flex-row-reverse gap-4 items-center">
              <div className="w-52 max-w-full shrink-0">
                <ImageWithFallback
                  src="/images/autism/autism-support-tttab-lifespan-coaching.webp"
                  alt="Coaching and Lifespan Supports graphic"
                  className="w-full max-w-full h-auto rounded-lg shadow-sm border border-[#0c264d]/20"
                />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-[#0c264d] font-bold mb-2.5 text-lg border-b border-gray-100 pb-1">
                  Coaching &amp; Lifespan Supports
                </h3>
                <p className="mb-3 text-sm leading-relaxed text-slate-700 text-left">
                  For autistic teens and adults navigating life beyond pediatric clinics, neurodiversity-affirming coaching, executive function coaching, vocational rehabilitation, and recreational therapy provide practical, goal-driven partnership. Support centers on sustainable routines, workplace accommodations, independent living systems, energy pacing, and community participation tailored to the individual&apos;s priorities.
                </p>
                <button
                  type="button"
                  onClick={() =>
                    handleOpenTherapy(
                      'autism-lifespan-coaching',
                      'therapy-card-autism-lifespan-coaching'
                    )
                  }
                  className="mt-1 px-4 py-2 bg-[#ffd166] text-[#0c264d] rounded-lg hover:bg-[#0c264d] hover:text-white transition-colors font-bold text-sm inline-block shadow-sm"
                >
                  Read more →
                </button>
              </div>
            </div>
          </div>

          {/* 13. MEDICATION & CO-OCCURRING MEDICAL MANAGEMENT (Navy Stripe) */}
          <div
            id="therapy-card-autism-medical-management"
            className="bg-white rounded-xl border border-gray-200 py-4 pl-6 pr-3 shadow-sm relative overflow-hidden scroll-mt-6"
          >
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="flex flex-col sm:flex-row-reverse gap-4 items-center">
              <div className="w-52 max-w-full shrink-0">
                <ImageWithFallback
                  src="/images/autism/autism-support-tttab-medical-management.webp"
                  alt="Medication and Co-Occurring Medical Management graphic"
                  className="w-full max-w-full h-auto rounded-lg shadow-sm border border-[#0c264d]/20"
                />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-[#0c264d] font-bold mb-2.5 text-lg border-b border-gray-100 pb-1">
                  Medication &amp; Co-Occurring Medical Management
                </h3>
                <p className="mb-3 text-sm leading-relaxed text-slate-700 text-left">
                  While no medication treats autism itself, careful medical care plays a vital role in addressing co-occurring conditions that significantly affect comfort and daily functioning—including ADHD, anxiety, depression, sleep disorders, gastrointestinal pain, and epilepsy. Collaborative physicians monitor dosing closely, respecting that autistic nervous systems can show heightened sensitivity to standard medications.
                </p>
                <button
                  type="button"
                  onClick={() =>
                    handleOpenTherapy(
                      'autism-medical-management',
                      'therapy-card-autism-medical-management'
                    )
                  }
                  className="mt-1 px-4 py-2 bg-[#ffd166] text-[#0c264d] rounded-lg hover:bg-[#0c264d] hover:text-white transition-colors font-bold text-sm inline-block shadow-sm"
                >
                  Read more →
                </button>
              </div>
            </div>
          </div>

          {/* 14. EMERGING NEUROMODULATION (Gold Stripe) */}
          <div
            id="therapy-card-autism-neuromodulation"
            className="bg-white rounded-xl border border-gray-200 py-4 pl-6 pr-3 shadow-sm relative overflow-hidden scroll-mt-6"
          >
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
            <div className="flex flex-col sm:flex-row-reverse gap-4 items-center">
              <div className="w-52 max-w-full shrink-0">
                <ImageWithFallback
                  src="/images/autism/autism-support-TTtab-neuromodulation.webp"
                  alt="Neuromodulation and neurotech graphic"
                  className="w-full max-w-full h-auto rounded-lg shadow-sm border border-[#0c264d]/20"
                />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-[#0c264d] font-bold mb-2.5 text-lg border-b border-gray-100 pb-1">
                  Emerging Neuromodulation
                </h3>
                <p className="mb-3 text-sm leading-relaxed text-slate-700 text-left">
                  Neuromodulation is an investigational field using targeted electrical or magnetic signals (like rTMS or vagus nerve stimulation) to balance overactive or underactive nervous system networks. For autistic individuals, this technology is not used to &ldquo;treat&rdquo; autism, but rather to alleviate severe co-occurring physiological distress—specifically balancing the autonomic nervous system and easing the chronic anxiety that stems from sensory overload.
                </p>
                <button
                  type="button"
                  onClick={() =>
                    handleOpenTherapy(
                      'autism-neuromodulation',
                      'therapy-card-autism-neuromodulation'
                    )
                  }
                  className="mt-1 px-4 py-2 bg-[#ffd166] text-[#0c264d] rounded-lg hover:bg-[#0c264d] hover:text-white transition-colors font-bold text-sm inline-block shadow-sm"
                >
                  Read more →
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION 3: DECISION-MAKING FRAMEWORK & REALITY CHECK (Gold — Architectural Bento)
      ========================================== */}
      <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
        <p className="text-xs uppercase tracking-wider text-[#0c264d] font-bold text-center mb-1">
          How to Evaluate Any Support Plan
        </p>
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Decision-Making Framework
        </h2>

        <p className="w-full text-sm text-slate-700 leading-relaxed text-left mb-6">
          Use these six check-ins before starting—and every few months while continuing—any therapeutic support to keep autonomy, energy, and quality of life at the center:
        </p>

        {/* ARCHITECTURAL BENTO — 6 Balanced Tiles With #f4f4f4 Header Drawers + Actionable Check-In Prompts */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full mb-8">
          {decisionTiles.map((tile) => (
            <div
              key={tile.title}
              className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex flex-col"
            >
              <div className="bg-[#f4f4f4] px-5 py-3 border-b border-gray-200 flex items-center justify-between gap-2">
                <span className="text-xs uppercase tracking-wider font-bold text-[#0c264d]">
                  {tile.category}
                </span>
                <span
                  className={`text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded inline-block max-w-full whitespace-nowrap shrink-0 ${
                    tile.inverted
                      ? 'bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/20'
                      : 'bg-[#0c264d] text-[#ffd166]'
                  }`}
                >
                  {tile.badge}
                </span>
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                <div className="space-y-1.5">
                  <h3 className="text-[#0c264d] font-bold text-base">{tile.title}</h3>
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    {tile.body}
                  </p>
                </div>
                <p className="text-xs text-[#0c264d] bg-[#ffd166]/20 border-l-2 border-[#0c264d] rounded-r-md px-3 py-2 leading-relaxed text-left">
                  <strong>Check-In Prompt:</strong> {tile.prompt}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* REALITY CHECK MODULE: TRUSTING YOUR GUT — CLINIC CHARTS VS. REAL LIFE AT HOME */}
        <div className="w-full space-y-4">
          <div className="bg-[#0c264d] text-white rounded-xl px-5 py-3.5 shadow-sm flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-bold text-base text-white">
              Trust Your Gut: Clinic Charts vs. Real Life at Home
            </h3>
            <span className="inline-block max-w-full bg-[#ffd166] text-[#0c264d] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
              Reality Check
            </span>
          </div>

          <p className="w-full text-sm text-slate-700 leading-relaxed text-left">
            You don&apos;t need a therapist to tell you whether everyday life at home is getting easier or harder—you feel that yourself. What matters is checking early that a provider&apos;s definition of &ldquo;working&rdquo; matches yours, and knowing they will genuinely listen when you say something isn&apos;t helping.
          </p>

          {/* Two Common Traps (2-Column Architectural Bento Tiles) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex flex-col">
              <div className="bg-[#f4f4f4] px-5 py-3 border-b border-gray-200 flex items-center justify-between gap-2">
                <span className="text-xs uppercase tracking-wider font-bold text-[#0c264d]">
                  Common Trap · Data vs. Daily Life
                </span>
                <span className="inline-block max-w-full bg-[#0c264d] text-[#ffd166] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                  Chart Clash
                </span>
              </div>
              <div className="p-5 flex-1">
                <h4 className="text-[#0c264d] font-bold text-base mb-1.5">
                  The &ldquo;Chart vs. Reality&rdquo; Clash
                </h4>
                <p className="text-xs text-slate-700 leading-relaxed text-left">
                  It is surprisingly common for someone to hit impressive numbers on a progress report—like scoring 85% on flashcards or prompted table tasks in a quiet clinic—while home life stays just as stressful or gets harder from after-session exhaustion. A rigid clinic may wave a progress chart and insist therapy is working; an affirming provider treats your lived reality at home as the deciding vote.
                </p>
              </div>
            </div>

            <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex flex-col">
              <div className="bg-[#f4f4f4] px-5 py-3 border-b border-gray-200 flex items-center justify-between gap-2">
                <span className="text-xs uppercase tracking-wider font-bold text-[#0c264d]">
                  Common Trap · Sunk-Cost Pressure
                </span>
                <span className="inline-block max-w-full bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/20 text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                  Waitlist Guilt
                </span>
              </div>
              <div className="p-5 flex-1">
                <h4 className="text-[#0c264d] font-bold text-base mb-1.5">
                  The Waitlist-Guilt Trap
                </h4>
                <p className="text-xs text-slate-700 leading-relaxed text-left">
                  After waiting months for an opening, it is easy to second-guess your gut and stick around far too long hoping things will eventually click. Setting a clear check-in rhythm from the start builds a natural, guilt-free checkpoint to adjust goals, pause, or move on if the fit isn&apos;t right.
                </p>
              </div>
            </div>
          </div>

          {/* Full-Width 2-Column Comparison Ledger: Real-World Progress vs. Pause & Pivot Signs */}
          <div className="w-full bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
            <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-gray-200">
              <div className="p-5 border-t-4 border-[#ffd166] space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-gray-100">
                  <h4 className="text-[#0c264d] font-bold text-sm">
                    Real-World Signs It&apos;s Helping
                  </h4>
                  <span className="inline-block max-w-full bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/20 text-xs uppercase tracking-wider font-bold px-2.5 py-0.5 rounded whitespace-nowrap shrink-0">
                    Good Fit
                  </span>
                </div>
                <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed text-left">
                  <li>
                    <strong className="text-[#0c264d]">Real-life wins over percentages:</strong> Success is defined by moments that ease your week—like asking for a break before overwhelm peaks, using AAC at the table, calmer bedtimes, or feeling less drained after school or work.
                  </li>
                  <li>
                    <strong className="text-[#0c264d]">Carry-over into daily routines:</strong> The therapist asks how skills show up outside a quiet office and coaches practical ways to weave them into real life.
                  </li>
                  <li>
                    <strong className="text-[#0c264d]">Tracking emotional side effects:</strong> They care how the person feels <em>after</em> sessions and treat rising meltdowns, sleep trouble, or dread as a signal to slow down or pivot.
                  </li>
                  <li>
                    <strong className="text-[#0c264d]">Regular two-way check-ins:</strong> You have an agreed rhythm (such as a quick chat every few weeks or a 90-day review) to check whether daily life genuinely feels more manageable.
                  </li>
                </ul>
              </div>

              <div className="p-5 border-t-4 border-[#0c264d] bg-[#f4f4f4]/50 space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-gray-200">
                  <h4 className="text-[#0c264d] font-bold text-sm">
                    Signs It May Be Time to Pivot
                  </h4>
                  <span className="inline-block max-w-full bg-[#0c264d] text-[#ffd166] text-xs uppercase tracking-wider font-bold px-2.5 py-0.5 rounded whitespace-nowrap shrink-0">
                    Reassess
                  </span>
                </div>
                <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed text-left">
                  <li>
                    <strong className="text-[#0c264d]">Pointing only to clinic graphs:</strong> Updates focus strictly on trial percentages and mastery charts without connecting them to comfort, autonomy, or real-life ease.
                  </li>
                  <li>
                    <strong className="text-[#0c264d]">Blaming home for lack of carry-over:</strong> Hearing &ldquo;they do it just fine for me here&rdquo; instead of recognizing that a quiet therapy office is very different from everyday life.
                  </li>
                  <li>
                    <strong className="text-[#0c264d]">Brushing off after-session fallout:</strong> Treating post-therapy exhaustion, shutdowns, or rising anxiety at home as unrelated rather than important feedback about the therapy itself.
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION 4: RED FLAGS TO WATCH FOR (Navy — Strictly Icon-Free Broadsheet Contrast Ledger + Vetting Card)
      ========================================== */}
      <section className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root">
        <p className="text-xs uppercase tracking-wider text-[#0c264d] font-bold text-center mb-1">
          Spotting Harm vs. Affirming Care
        </p>
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Red Flags to Watch For
        </h2>

        <ImageWithFallback
          src="/images/autism/autism-support-TTtab-redflags.webp"
          alt="red flags flying outside symbolizing the idea of be wary when needed"
          className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#0c264d]"
        />

        <p className="w-full text-sm text-slate-700 leading-relaxed text-left mb-8">
          Good intentions do not guarantee safe methods. Approaches that prioritize outward compliance over internal wellbeing—or teach autistic people to ignore their own distress—have been linked to lasting anxiety and trauma.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup> Comparing common red flags side by side with affirming care makes problematic practices much easier to spot early:
        </p>

        {/* Icon-Free Broadsheet Contrast Ledger (Strict Navy Outer Card Rule — Zero Inner Icons/Dots/Diamonds) */}
        <div className="w-full bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden mb-5">
          <div className="bg-[#0c264d] text-white px-6 py-3.5 flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-bold text-base text-white">
              Therapy Audit: Red Flags vs. What Affirming Care Looks Like
            </h3>
            <span className="inline-block max-w-full bg-[#ffd166] text-[#0c264d] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
              Side-by-Side
            </span>
          </div>

          <div className="divide-y divide-gray-200">
            {redFlagContrasts.map((row) => (
              <div
                key={row.domain}
                className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-gray-200"
              >
                <div className="p-5 bg-[#f4f4f4]/60 space-y-2 relative overflow-hidden">
                  <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
                  <div className="pl-2 space-y-1.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h4 className="text-[#0c264d] font-bold text-sm">{row.domain}</h4>
                      <span className="inline-block max-w-full bg-[#0c264d] text-[#ffd166] text-xs uppercase tracking-wider font-bold px-2.5 py-0.5 rounded whitespace-nowrap shrink-0">
                        Red Flag
                      </span>
                    </div>
                    <p className="text-xs text-slate-700 leading-relaxed text-left">
                      {row.redFlag}
                    </p>
                  </div>
                </div>

                <div className="p-5 bg-white space-y-2 relative overflow-hidden">
                  <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
                  <div className="pl-2 space-y-1.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h4 className="text-[#0c264d] font-bold text-sm">Look For Instead</h4>
                      <span className="inline-block max-w-full bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/20 text-xs uppercase tracking-wider font-bold px-2.5 py-0.5 rounded whitespace-nowrap shrink-0">
                        Affirming Care
                      </span>
                    </div>
                    <p className="text-xs text-slate-700 leading-relaxed text-left">
                      {row.affirming}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Full-Width Icon-Free 3D Accent Card: 5 Everyday Questions */}
        <div className="w-full bg-white p-6 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
          <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
          <div className="pl-2 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-gray-100 pb-2">
              <h3 className="text-[#0c264d] font-bold text-base">
                Five Everyday Questions That Tell You a Lot Fast
              </h3>
              <span className="inline-block max-w-full bg-[#0c264d] text-[#ffd166] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                First-Call Questions
              </span>
            </div>
            <p className="text-xs text-slate-700 leading-relaxed text-left">
              Keep these five questions handy for any first phone call or meet-and-greet. Open, straightforward answers are a great sign—and it&apos;s always smart to cross-check a provider&apos;s recommendations against this site, your doctor, your IEP team, or anyone qualified you trust. If your questions get brushed off, rushed, or met with pushback, it&apos;s completely okay to move on:
            </p>
            <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed text-left">
              {providerVettingQuestions.map((question) => (
                <li key={question}>{question}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION 5: MORE APPROACHES TO CONSIDER (Gold — Consistent Bare Open High-Contrast Navy Icons)
      ========================================== */}
      <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
        <p className="text-xs uppercase tracking-wider text-[#0c264d] font-bold text-center mb-1">
          Beyond Standalone Appointments
        </p>
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          More Approaches to Consider
        </h2>

        <p className="w-full text-sm text-slate-700 leading-relaxed text-left mb-6">
          Not every high-impact support needs its own weekly clinic slot. Several influential frameworks weave directly into classrooms, home routines, and the therapies above—often lowering daily friction without adding another item to an already full schedule:
        </p>

        <div className="w-full space-y-4">
          {/* Card 1: TEACCH (Bare Navy Icon + Navy Left Stripe) */}
          <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="pl-2 flex flex-col sm:flex-row items-start gap-4">
              <Layers
                className="w-6 h-6 text-[#0c264d] shrink-0 mt-0.5"
                color="#0c264d"
                strokeWidth={2.25}
              />
              <div className="flex-1 min-w-0 space-y-1.5">
                <div className="flex flex-wrap items-center gap-2.5">
                  <h3 className="text-[#0c264d] font-bold text-base">
                    Structured Teaching (TEACCH)
                  </h3>
                  <span className="inline-block max-w-full bg-[#0c264d] text-[#ffd166] text-xs uppercase tracking-wider font-bold px-2.5 py-0.5 rounded whitespace-nowrap shrink-0">
                    Home &amp; Classroom
                  </span>
                </div>
                <p className="text-sm text-slate-700 leading-relaxed text-left">
                  Rather than functioning as a separate therapy appointment, Structured Teaching embeds visual schedules, clearly defined physical work zones, and step-by-step visual work systems directly into classrooms, IEP accommodations, and home spaces—making expectations clear at a glance and reducing transition anxiety.
                </p>
              </div>
            </div>
          </div>

          {/* Card 2: Interoception & Somatic Regulation (Bare Navy Icon + Gold Left Stripe) */}
          <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
            <div className="pl-2 flex flex-col sm:flex-row items-start gap-4">
              <Activity
                className="w-6 h-6 text-[#0c264d] shrink-0 mt-0.5"
                color="#0c264d"
                strokeWidth={2.25}
              />
              <div className="flex-1 min-w-0 space-y-1.5">
                <div className="flex flex-wrap items-center gap-2.5">
                  <h3 className="text-[#0c264d] font-bold text-base">
                    Interoception &amp; Somatic Regulation
                  </h3>
                  <span className="inline-block max-w-full bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/20 text-xs uppercase tracking-wider font-bold px-2.5 py-0.5 rounded whitespace-nowrap shrink-0">
                    Body-Signal Literacy
                  </span>
                </div>
                <p className="text-sm text-slate-700 leading-relaxed text-left">
                  Interoception-focused and somatic methods help autistic children and adults notice subtle internal body cues—such as hunger, thirst, pain, fatigue, or rising nervous-system tension—earlier in the cycle. They fold naturally into Occupational Therapy and trauma-informed mental health sessions to strengthen everyday self-regulation.
                </p>
              </div>
            </div>
          </div>

          {/* Card 3: Low-Demand & Co-Regulation Approaches (Bare Navy Icon + Navy Left Stripe) */}
          <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="pl-2 flex flex-col sm:flex-row items-start gap-4">
              <Feather
                className="w-6 h-6 text-[#0c264d] shrink-0 mt-0.5"
                color="#0c264d"
                strokeWidth={2.25}
              />
              <div className="flex-1 min-w-0 space-y-1.5">
                <div className="flex flex-wrap items-center gap-2.5">
                  <h3 className="text-[#0c264d] font-bold text-base">
                    Low-Demand &amp; Co-Regulation Frameworks
                  </h3>
                  <span className="inline-block max-w-full bg-[#0c264d] text-[#ffd166] text-xs uppercase tracking-wider font-bold px-2.5 py-0.5 rounded whitespace-nowrap shrink-0">
                    Burnout Recovery
                  </span>
                </div>
                <p className="text-sm text-slate-700 leading-relaxed text-left">
                  When an autistic child or adult is in burnout, demand-avoidant distress, or chronic sensory exhaustion, temporarily dropping non-essential expectations and prioritizing calm co-regulation restores nervous-system safety—creating the steady foundation required for any other therapy or skill-building to actually stick.
                </p>
              </div>
            </div>
          </div>

          {/* Closing Foundation Tile (Bare Navy Icon + Gold Left Stripe) */}
          <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
            <div className="pl-2 flex flex-col sm:flex-row items-start gap-4">
              <Compass
                className="w-6 h-6 text-[#0c264d] shrink-0 mt-0.5"
                color="#0c264d"
                strokeWidth={2.25}
              />
              <div className="flex-1 min-w-0 space-y-1">
                <h3 className="text-[#0c264d] font-bold text-base">
                  Remember: Therapies Work Best Inside a Supportive Whole-Life Ecosystem
                </h3>
                <p className="text-sm text-slate-700 leading-relaxed text-left">
                  Even the strongest therapy cannot outwork chronic sleep deprivation, untreated stomach pain, or an overwhelming school or home environment. Pairing targeted therapies with the environmental, educational, sleep, and nutrition supports in the tabs above makes progress gentler and far more sustainable.
                </p>
              </div>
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

        {/* CITED STUDIES: GREEN (Order of First Appearance) */}
        <div className="mb-6">
          <h4 className="text-sm uppercase tracking-wider text-[#10b981] font-bold mb-3 border-b border-[#10b981] border-opacity-20 pb-1">
            Cited Studies &amp; Statistics
          </h4>
          <div className="text-xs space-y-3 text-slate-600 leading-relaxed text-left" style={{ textIndent: 0 }}>
            <p>1. Kupferstein, H. (2018). Evidence of increased PTSD symptoms in autistics exposed to applied behavior analysis. <i>Advances in Autism</i>.</p>
            <p>2. Schreibman, L., et al. (2015). Naturalistic Developmental Behavioral Interventions: Empirically Validated Treatments for Autism Spectrum Disorder. <i>Journal of Autism and Developmental Disorders</i>.</p>
            <p>3. Sandbank, M., et al. (2020). Project AIM: Autism intervention meta-analysis for studies of young children. <i>Psychological Bulletin</i>.</p>
            <p>4. Pickles, A., et al. (2016). Parent-mediated social communication therapy for young children with autism (PACT): long-term follow-up of a randomised controlled trial. <i>The Lancet</i>.</p>
            <p>5. Milton, D. E. (2012). On the ontological status of autism: the &apos;double empathy problem&apos;. <i>Disability &amp; Society</i>.</p>
            <p>6. Wood, J. J., et al. (2009). Cognitive behavioral therapy for anxiety in children with autism spectrum disorders: a randomized, controlled trial. <i>Journal of Child Psychology and Psychiatry</i>.</p>
            <p>7. Toomey, K. A., &amp; Ross, E. S. (2011). SOS Approach to Feeding. <i>Perspectives on Swallowing and Swallowing Disorders (Dysphagia)</i>.</p>
            <p>8. Geretsegger, M., Fusar-Poli, L., Elefant, C., et al. (2022). Music therapy for autistic people. <i>Cochrane Database of Systematic Reviews</i>.</p>
            <p>9. Mixed-Methods Systematic Review of Assistance Dogs for Autism. (2025). Quantitative and qualitative synthesis of assistance dog outcomes across 27 studies. <i>Neuroscience &amp; Biobehavioral Reviews</i>.</p>
          </div>
        </div>

        {/* BACKGROUND SOURCES: CYAN */}
        <div>
          <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
            Background Sources
          </h4>
          <ul className="list-none text-xs space-y-3 text-slate-600 leading-relaxed text-left p-0 m-0" style={{ textIndent: 0 }}>
            <li>American Speech-Language-Hearing Association (ASHA). <i>Augmentative and Alternative Communication (AAC) Practice Portal</i>.</li>
            <li>Autistic Self Advocacy Network (ASAN). <i>Navigating Healthcare and Therapy Options</i>.</li>
            <li>Kapp, S. K. (Ed.). (2020). <i>Autistic Community and the Neurodiversity Movement: Stories from the Frontline</i>. Palgrave Macmillan.</li>
            <li>Pellicano, E., &amp; den Houting, J. (2022). Annual research review: Shifting from &apos;normal science&apos; to neurodiversity in autism science. <i>Journal of Child Psychology and Psychiatry</i>.</li>
          </ul>
        </div>
      </div>
    </article>
  );
}