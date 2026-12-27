import { useEffect, useState } from 'react';
import { ImageWithFallback } from '../../../figma/ImageWithFallback';
import { ShieldCheck, Headphones, Layers, Compass } from 'lucide-react';

interface SafetyContentProps {
  setCurrentArticle?: (article: string) => void;
}

interface SafetyPriorityGuide {
  id: string;
  label: string;
  headline: string;
  summary: string;
  practicalStep: string;
  links: { label: string; route: string }[];
}

const safetyPriorityGuides: SafetyPriorityGuide[] = [
  {
    id: 'home-water-wandering',
    label: 'Home, Water & Wandering',
    headline: 'Layer Physical Barriers, Water Skills & Fast Response Plans',
    summary:
      'Start by pairing fire-safe door and window alerts with adaptive swim lessons, ID or GPS options that fit sensory needs, and a written "Check Water First" plan shared with trusted neighbors and local first responders. While most common in childhood, wandering and water plans also apply to high-support-needs teens and adults.',
    practicalStep:
      'Walk through your home and yard from a sensory-seeking point of view today: spot the nearest bodies of water, check exit doors, and save a current photo and comfort-cue sheet on your phone.',
    links: [
      { label: 'Childhood Dangers Guide', route: 'autism-safety-childhood' },
      { label: 'Wandering Tech & Tracking Guide', route: 'autism-safety-wandering' },
    ],
  },
  {
    id: 'abuse-boundaries',
    label: 'Abuse Prevention & Boundaries',
    headline: 'Build Bodily Autonomy & Clear Safety Networks Early',
    summary:
      'Because compliance-focused expectations and communication barriers raise vulnerability across the lifespan, real protection starts with teaching the right to say "no," naming body parts accurately, vetting caregivers and settings transparently, and knowing nonverbal signs of distress or mistreatment.',
    practicalStep:
      'Make a short list of three trusted adults or allies the autistic person can go to anytime—and practice honoring small "no" boundaries at home so saying "no" feels safe in bigger moments.',
    links: [
      { label: 'Childhood Dangers Guide', route: 'autism-safety-childhood' },
      { label: 'Adolescent Risks Guide', route: 'autism-safety-adolescence' },
    ],
  },
  {
    id: 'bullying-online',
    label: 'Bullying & Online Safety',
    headline: 'Create Clear Digital Guardrails Without Isolating Social Spaces',
    summary:
      'Online communities and gaming spaces can be wonderful lifelines for autistic youth, so safety works best as concrete coaching—not blanket bans. Focus on spotting fake friendship tactics, locking down location and personal details, recognizing grooming scripts, and knowing how to screenshot, block, and loop in a trusted adult without fear of losing devices.',
    practicalStep:
      'Agree on a "no-punishment check-in rule": if something online feels weird, pushy, or confusing, bringing it to a parent or trusted ally gets problem-solving help—never automatic device confiscation.',
    links: [
      { label: 'Adolescent Risks Guide', route: 'autism-safety-adolescence' },
    ],
  },
  {
    id: 'dating-driving-police',
    label: 'Dating, Driving & Police Stops',
    headline: 'Prepare Concrete Scripts & Visual Kits Before High-Stress Moments',
    summary:
      'Teen and young-adult independence brings fast-moving situations where literal processing or sensory overload can create real danger. Pair direct, respectful consent and dating conversations with sensory-aware driver prep—and keep a simple traffic-stop communication card ready so autistic traits like averted gaze or delayed speech are not misread by officers.',
    practicalStep:
      'Place registration, insurance, and an optional communication notice card in a single easy-to-reach spot (like a visor sleeve) and rehearse traffic-stop steps calmly in a parked car.',
    links: [
      { label: 'Adolescent Risks Guide', route: 'autism-safety-adolescence' },
    ],
  },
  {
    id: 'relationships-workplace',
    label: 'Relationships & Workplace',
    headline: 'Protect Emotional Boundaries, Disclosure Choices & Job Rights',
    summary:
      'Adult social safety centers on recognizing healthy mutual friendships versus "mate crime" (exploitation disguised as friendship), knowing when and how to request workplace accommodations, and understanding that disclosing an autism diagnosis at work is a strategic choice—not a legal obligation.',
    practicalStep:
      'Write down the two or three workplace adjustments that make your day sustainable (such as written instructions or noise-reducing headphones) before deciding whether to request formal accommodations.',
    links: [
      { label: 'Adulthood Concerns Guide', route: 'autism-safety-adulthood' },
    ],
  },
  {
    id: 'living-meds-scams',
    label: 'Independent Living, Meds & Scams',
    headline: 'Set Up Low-Friction Home, Medical & Financial Safeguards',
    summary:
      'Sustainable independence relies on systems that stay reliable even on exhausted days: auto-shutoff kitchen tools, pill organizers or double-dose reminders, hospital communication passports for ER visits, trusted-contact banking alerts, and clear "pause-and-verify" rules that shut down urgency-based phone or online scams.',
    practicalStep:
      'Adopt one universal anti-scam rule: never send money, gift cards, crypto, or login codes on the spot—hang up and verify every urgent request through an official number or trusted person first.',
    links: [
      { label: 'Adulthood Concerns Guide', route: 'autism-safety-adulthood' },
    ],
  },
];

const lifespanGuides = [
  {
    id: 'safety-card-childhood',
    route: 'autism-safety-childhood',
    stageLabel: 'Lifespan Guide · Early & Elementary Years',
    badge: 'Childhood Dangers',
    stripe: 'bg-[#0c264d]',
    badgeClass: 'bg-[#0c264d] text-[#ffd166]',
    title: 'Childhood Dangers: Home, Water, Wandering & Early Protection',
    prismBeams: 'Prism Beams: Household · Abduction · Outdoors · Environment · Abuse · Wandering',
    summary:
      'In childhood—and for high-support-needs individuals of any age—safety depends on proactive layers around the home, outdoors, and care teams. Research indicates nearly half (49%) of autistic children attempt to wander or elope at least once after age four, making water safety, layered exits, and calm response plans top priorities alongside early bodily-autonomy education.',
    citation: '1',
    highlights: [
      'Layered door/window security that still protects fast fire escape, plus pica and household hazard checks',
      'Wandering and water safety ("Check Water First" plans, adaptive swimming, sensory-friendly ID/GPS, and responder alerts)',
      'Fire alarms, severe weather drills, abduction awareness, and early bodily autonomy and caregiver vetting',
    ],
    secondaryLink: {
      label: 'Compare Tracking Tech & Home Alarms →',
      route: 'autism-safety-wandering',
    },
  },
  {
    id: 'safety-card-adolescence',
    route: 'autism-safety-adolescence',
    stageLabel: 'Lifespan Guide · Tweens, Teens & Young Adults',
    badge: 'Adolescent Risks',
    stripe: 'bg-[#ffd166]',
    badgeClass: 'bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25',
    title: 'Adolescent Risks: Bullying, Digital Spaces, Dating & Driving',
    prismBeams: 'Prism Beams: Bullying · Internet & Social Media · Sexual Health · Dating · Driving',
    summary:
      'As independence widens into middle school, high school, and online spaces, safety shifts from physical barriers to direct, judgment-free coaching. Meta-analyses estimate roughly 44% of autistic youth experience school bullying, while social media, early dating, driving, and law-enforcement encounters all benefit from explicit scripts practiced well before pressure hits.',
    citation: '2',
    highlights: [
      'Practical responses for bullying, peer pressure, and social manipulation—plus school documentation steps',
      'Internet, gaming, and social-media guardrails covering oversharing, online grooming, and privacy',
      'Direct sexual-health and consent literacy, healthy dating checklists, sensory driving prep, and traffic-stop communication kits',
    ],
  },
  {
    id: 'safety-card-adulthood',
    route: 'autism-safety-adulthood',
    stageLabel: 'Lifespan Guide · Adult Independence & Care',
    badge: 'Adulthood Concerns',
    stripe: 'bg-[#0c264d]',
    badgeClass: 'bg-[#0c264d] text-[#ffd166]',
    title: 'Adulthood Concerns: Relationships, Work, Meds, Living & Scams',
    prismBeams: 'Prism Beams: Relationships · Workplace Skills · Medication Management · Independent Living · Scams',
    summary:
      'Autistic adults face elevated lifetime vulnerability to financial exploitation, interpersonal manipulation, and barriers in healthcare—yet practical systems dramatically increase everyday freedom. This guide covers sustainable home and medical routines, workplace boundaries, adult relationship red flags, and modern scam defenses.',
    citation: '3',
    highlights: [
      'Navigating adult friendships and partners, spotting "mate crime," and protecting workplace accommodation and disclosure rights',
      'Independent medication systems, double-dose prevention, ER communication passports, and non-voice crisis planning',
      'Independent home/appliance safety, scam-spotting scripts, banking safeguards, and supported decision-making options',
    ],
  },
];

const universalFoundations = [
  {
    title: 'Lead With Autonomy, Not Blind Compliance',
    body: 'Teaching autistic people that they must always obey adults or ignore uncomfortable physical sensations increases vulnerability to abuse and manipulation. Clear rules that explain the "why"—paired with daily respect for body boundaries and the right to say "no"—build far stronger lifelong protection.',
    inverted: false,
    Icon: ShieldCheck,
  },
  {
    title: 'Plan for Sensory Overload & Lost Speech',
    body: 'Searing fire alarms, flashing police lights, crowded emergency rooms, and sudden crises can cause speech to go offline even for fluent speakers. Written care cards, AAC backup batteries, noise-reducing headphones, and non-voice crisis options (like texting or chatting 988 in the U.S.) keep communication working under stress.',
    inverted: true,
    Icon: Headphones,
  },
  {
    title: 'Mix Guides Freely—Risks Cross Age Lines',
    body: 'Safety needs follow the person, not just a birthday. Wandering, water safety, and caregiver vetting remain critical for many high-support-needs teens and adults, while medication safety and digital literacy often begin well before adolescence. Pull tools from whichever guide fits your household right now.',
    inverted: true,
    Icon: Layers,
  },
  {
    title: 'Rehearse Calmly Before Stress Hits',
    body: 'In an emergency, unfamiliar verbal directions are hard to process. Practicing a fire-alarm exit with headphones on, rehearsing a traffic-stop handoff in a parked car, or walking through a sample scam call during a calm afternoon turns safety plans into steady, automatic habits.',
    inverted: false,
    Icon: Compass,
  },
];

export function SafetyContent({ setCurrentArticle }: SafetyContentProps) {
  const [selectedPriorityId, setSelectedPriorityId] = useState<string>(() => {
    if (typeof window !== 'undefined') {
      const savedPriority = sessionStorage.getItem('asdSafetySelectedPriority');
      if (
        savedPriority &&
        safetyPriorityGuides.some((guide) => guide.id === savedPriority)
      ) {
        return savedPriority;
      }
    }
    return 'home-water-wandering';
  });

  const activePriority =
    safetyPriorityGuides.find((item) => item.id === selectedPriorityId) ??
    safetyPriorityGuides[0];

  const handleOpenSafetyGuide = (route: string, returnAnchorId: string) => {
    if (typeof window !== 'undefined') {
      sessionStorage.setItem('asdSafetyReturnAnchor', returnAnchorId);
      sessionStorage.setItem('asdSafetySelectedPriority', selectedPriorityId);
      if (route === 'autism-safety-wandering') {
        sessionStorage.setItem('asdWanderingReturnSource', 'safety');
      }
    }
    setCurrentArticle?.(route);
  };

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const returnAnchorId = sessionStorage.getItem('asdSafetyReturnAnchor');
    if (!returnAnchorId) return;

    sessionStorage.removeItem('asdSafetyReturnAnchor');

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
          SECTION 1: AUTISM SAFETY PRISM & QUICK MATCHER (Gold #ffd166)
      ========================================== */}
      <section
        id="safety-priority-matcher"
        className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root scroll-mt-6"
      >
        <p className="text-xs uppercase tracking-wider text-[#0c264d] font-bold text-center mb-1">
          Proactive &amp; Empowering Protection
        </p>
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Autism Safety: Across the Lifespan
        </h2>

        {/* Preserved Oversized Looping Prism Video (max-w-2xl) */}
        <div className="mx-auto w-full max-w-2xl mb-6">
          <video
            poster="/images/autism/autism-support-safetytab-prism.webp"
            className="w-full h-auto rounded-lg shadow-sm border border-[#ffd166]"
            autoPlay
            loop
            muted
            playsInline
            aria-label="Autism Safety Prism diagram showing risks across childhood, adolescence, and adulthood"
          >
            <source src="/images/autism/autism-support-safetytab-prism.mp4" type="video/mp4" />
            <ImageWithFallback
              src="/images/autism/autism-support-safetytab-prism.webp"
              alt="Autism Safety Prism diagram showing risks across childhood, adolescence, and adulthood"
              className="block mx-auto w-full max-w-2xl h-auto rounded-lg shadow-sm border border-[#ffd166]"
            />
          </video>
        </div>

        <p className="w-full text-sm text-slate-700 leading-relaxed text-left mb-6">
          Safety matters to everyone, but staying safe on the spectrum often looks different in environments not built for neurodivergent communication, sensory processing, or social cues. Good safety planning is never about locking someone away from life—it is about putting clear, practical supports in place so autistic children, teens, and adults can explore the world with more confidence and independence. Use the Quick Matcher below to jump straight to what you are planning for today, or explore all three Autism Safety Prism lifespan guides beneath it.
        </p>

        {/* INTERACTIVE SAFETY QUICK MATCHER (Navy Spotlight Header + 6-Goal Selector + Dynamic Action Card) */}
        <div className="w-full bg-white rounded-xl border border-[#0c264d]/20 shadow-sm overflow-hidden">
          <div className="bg-[#0c264d] text-white px-5 py-3.5 flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-bold text-base text-white">
              Safety Quick Matcher: What Are You Planning For Right Now?
            </h3>
            <span className="inline-block max-w-full bg-[#ffd166] text-[#0c264d] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
              Select a Topic
            </span>
          </div>

          <div className="p-5 space-y-5">
            <div
              role="group"
              aria-label="Filter autism safety starting points by priority"
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5"
            >
              {safetyPriorityGuides.map((guide) => {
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
                  <strong className="uppercase tracking-wider">First Step Today:</strong>{' '}
                  {activePriority.practicalStep}
                </p>
                <div className="pt-1 flex flex-wrap gap-2">
                  {activePriority.links.map((link) => (
                    <button
                      key={link.route}
                      type="button"
                      onClick={() =>
                        handleOpenSafetyGuide(link.route, 'safety-priority-matcher')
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
          SECTION 2: THREE LIFESPAN SAFETY GUIDES (Navy #0c264d — Strictly Icon-Free Architectural Bento Cards)
      ========================================== */}
      <section className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root">
        <p className="text-xs uppercase tracking-wider text-[#0c264d] font-bold text-center mb-1">
          Following the Autism Safety Prism
        </p>
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Explore Safety by Life Stage
        </h2>

        <p className="w-full text-sm text-slate-700 leading-relaxed text-left mb-6">
          Each deep-dive guide below expands one of the three lifespan stages on the Autism Safety Prism—covering every beam in practical detail with checklists, sensory-friendly adaptations, everyday scripts, and emergency planning tools.
        </p>

        {/* 3 Full-Width Icon-Free Architectural Cards (Strict Navy Outer Card Rule — Zero Inner Icons/Dots/Diamonds) */}
        <div className="w-full space-y-4">
          {lifespanGuides.map((guide) => {
            const titleColon = guide.title.indexOf(':');
            const titleLine1 =
              titleColon !== -1 ? guide.title.slice(0, titleColon + 1) : guide.title;
            const titleLine2 =
              titleColon !== -1 ? guide.title.slice(titleColon + 1).trim() : '';

            const beamsColon = guide.prismBeams.indexOf(':');
            const beamsLine1 =
              beamsColon !== -1
                ? guide.prismBeams.slice(0, beamsColon + 1)
                : guide.prismBeams;
            const beamsLine2 =
              beamsColon !== -1 ? guide.prismBeams.slice(beamsColon + 1).trim() : '';

            return (
              <div
                key={guide.id}
                id={guide.id}
                className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden scroll-mt-6"
              >
                <div className={`absolute left-0 top-0 bottom-0 w-1.5 ${guide.stripe}`}></div>

                {/* #f4f4f4 Top Header Drawer */}
                <div className="bg-[#f4f4f4] pl-6 pr-5 py-3 border-b border-gray-200 flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs uppercase tracking-wider font-bold text-[#0c264d]">
                    {guide.stageLabel}
                  </span>
                  <span
                    className={`${guide.badgeClass} text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded inline-block max-w-full whitespace-nowrap shrink-0`}
                  >
                    {guide.badge}
                  </span>
                </div>

                {/* Card Body */}
                <div className="pl-6 pr-5 py-5 space-y-3">
                  <div className="space-y-2 text-center">
                    <h3 className="text-[#0c264d] font-bold text-lg text-center leading-snug">
                      {titleLine1}
                      {titleLine2 && (
                        <>
                          <br />
                          {titleLine2}
                        </>
                      )}
                      <sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">
                        {guide.citation}
                      </sup>
                    </h3>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#0c264d]/75 text-center leading-relaxed">
                      {beamsLine1}
                      {beamsLine2 && (
                        <>
                          <br />
                          {beamsLine2}
                        </>
                      )}
                    </p>
                  </div>

                  {guide.id === 'safety-card-childhood' && (
                    <ImageWithFallback
                      src="/images/autism/autism-support-safety-stage-childhood.webp"
                      alt="Editorial illustration representing childhood autism safety with a secured backyard gate, fenced water barrier, door chime, and supportive caregiver"
                      className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#0c264d]"
                    />
                  )}
                  {guide.id === 'safety-card-adolescence' && (
                    <ImageWithFallback
                      src="/images/autism/autism-support-safety-stage-adolescence.webp"
                      alt="Editorial illustration representing adolescent autism safety with a confident teen navigating digital privacy, healthy friendships, and safe driving preparation"
                      className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#0c264d]"
                    />
                  )}
                  {guide.id === 'safety-card-adulthood' && (
                    <ImageWithFallback
                      src="/images/autism/autism-support-safety-stage-adulthood.webp"
                      alt="Editorial illustration representing adult autism safety with an independent adult managing home safety, healthcare passports, workplace boundaries, and financial security"
                      className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#0c264d]"
                    />
                  )}

                  <p className="text-sm text-slate-700 leading-relaxed text-left">
                    {guide.summary}
                  </p>

                  <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed text-left">
                    {guide.highlights.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>

                  <div className="pt-1 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => handleOpenSafetyGuide(guide.route, guide.id)}
                      className="px-4 py-2 bg-[#ffd166] text-[#0c264d] rounded-lg hover:bg-[#0c264d] hover:text-white transition-colors duration-200 font-bold text-sm inline-block shadow-sm"
                    >
                      Read more →
                    </button>
                    {guide.secondaryLink && (
                      <button
                        type="button"
                        onClick={() =>
                          handleOpenSafetyGuide(guide.secondaryLink.route, guide.id)
                        }
                        className="px-4 py-2 bg-[#ffd166] text-[#0c264d] rounded-lg hover:bg-[#0c264d] hover:text-white transition-colors duration-200 font-normal text-sm inline-block shadow-sm"
                      >
                        {guide.secondaryLink.label}
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
{/* ==========================================
          SECTION 3: UNIVERSAL SAFETY FOUNDATIONS (Gold #ffd166 — Centered Double-Ring Icon Over Info)
      ========================================== */}
      <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
        <p className="text-xs uppercase tracking-wider text-[#0c264d] font-bold text-center mb-1">
          Across Every Age &amp; Support Level
        </p>
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Four Foundations That Protect Every Autistic Person
        </h2>

        <ImageWithFallback
          src="/images/autism/autism-support-safety-foundations.webp"
          alt="Editorial illustration representing four core autism safety foundations: personal autonomy, sensory and communication planning, cross-age flexibility, and calm emergency rehearsal"
          className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#ffd166]"
        />

        <p className="w-full text-sm text-slate-700 leading-relaxed text-left mb-6">
          No matter which life stage you are focusing on right now, four core principles make every safety plan calmer, more dignified, and far more likely to hold up in real life:
        </p>

        {/* 4 Stacked-Icon Cards — Centered Smaller Double-Ring Circle Badges Over Info (Alternating Navy & Gold) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
          {universalFoundations.map((item) => {
            const IconComponent = item.Icon;
            return (
              <div
                key={item.title}
                className="flex flex-col p-6 pt-7 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden"
              >
                <div
                  className={`absolute top-0 left-0 right-0 h-1.5 ${
                    item.inverted ? 'bg-[#ffd166]' : 'bg-[#0c264d]'
                  }`}
                ></div>
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 mx-auto mb-3.5 ${
                    item.inverted
                      ? 'bg-[#ffd166] text-[#0c264d] ring-[#0c264d]'
                      : 'bg-[#0c264d] text-[#ffd166] ring-[#ffd166]'
                  }`}
                >
                  <IconComponent
                    className={`w-5 h-5 ${
                      item.inverted ? 'text-[#0c264d]' : 'text-[#ffd166]'
                    }`}
                    color={item.inverted ? '#0c264d' : '#ffd166'}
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
          SECTION 4: EVERYDAY SAFETY TOOLKIT AT A GLANCE (Navy #0c264d — Strictly Icon-Free Broadsheet Ledger with Canva Slate Band)
      ========================================== */}
      <section className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root">
        <p className="text-xs uppercase tracking-wider text-[#0c264d] font-bold text-center mb-1">
          Ready When Seconds Count
        </p>
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Everyday Emergency &amp; Communication Readiness
        </h2>

        <ImageWithFallback
          src="/images/autism/autism-support-safety-readiness.webp"
          alt="Editorial illustration of an autism sensory evacuation go-bag holding noise-reducing ear defenders, a portable battery bank, a laminated communication card, and safe snacks"
          className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#0c264d]"
        />

        <p className="w-full text-sm text-slate-700 leading-relaxed text-left mb-6">
          Emergencies are loud, unpredictable, and fast—exactly the conditions that make autistic sensory processing and spoken communication hardest. Keeping two simple kits ready ahead of time protects both children and independent adults:
        </p>

        {/* Icon-Free Broadsheet 2-Column Ledger (Strict Navy Outer Card Rule — Zero Inner Icons/Dots/Diamonds) */}
        <div className="w-full bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
          <div className="bg-[#576d8e] text-white px-6 py-3.5 flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-bold text-base text-white">
              Two High-Impact Safety Kits Worth Setting Up Once
            </h3>
            <span className="inline-block max-w-full bg-[#ffd166] text-[#0c264d] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
              All Ages
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-gray-200">
            <div className="p-6 border-t-4 border-[#0c264d] space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-gray-100">
                <h4 className="text-[#0c264d] font-bold text-sm">
                  Sensory &amp; Evacuation Go-Bag
                </h4>
                <span className="inline-block max-w-full bg-[#0c264d] text-[#ffd166] text-xs uppercase tracking-wider font-bold px-2.5 py-0.5 rounded whitespace-nowrap shrink-0">
                  Home &amp; Travel
                </span>
              </div>
              <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed text-left">
                <li>
                  <strong className="text-[#0c264d]">Sensory protection:</strong> Backup noise-canceling headphones or ear defenders, sunglasses, and a small comfort or stim item for loud alarms or shelters.
                </li>
                <li>
                  <strong className="text-[#0c264d]">Communication backup:</strong> Portable power bank and cable for phones or AAC tablets, plus a laminated communication card if batteries die.
                </li>
                <li>
                  <strong className="text-[#0c264d]">Medical &amp; safe-food essentials:</strong> Printed medication list, allergy notes, emergency contacts, and shelf-stable safe snacks.
                </li>
              </ul>
            </div>

            <div className="p-6 border-t-4 border-[#ffd166] bg-[#f4f4f4]/50 space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-gray-200">
                <h4 className="text-[#0c264d] font-bold text-sm">
                  When Speech Goes Offline
                </h4>
                <span className="inline-block max-w-full bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 text-xs uppercase tracking-wider font-bold px-2.5 py-0.5 rounded whitespace-nowrap shrink-0">
                  Crisis Access
                </span>
              </div>
              <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed text-left">
                <li>
                  <strong className="text-[#0c264d]">Wallet or phone lock-screen card:</strong> State briefly &ldquo;I am autistic. Under stress I may not be able to speak or make eye contact. Please give me extra time and let me write or type.&rdquo;
                </li>
                <li>
                  <strong className="text-[#0c264d]">Non-voice crisis options:</strong> In the U.S., anyone can <strong>text or chat 988</strong> for mental health emergencies without speaking out loud, or text <strong>HOME to 741741</strong>.
                </li>
                <li>
                  <strong className="text-[#0c264d]">Local dispatch profiles:</strong> Many communities offer voluntary services (such as Smart911) to note communication needs, wandering risks, or calming cues for local responders ahead of time.
                </li>
              </ul>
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
              1. Anderson, C., Law, J. K., Daniels, A., et al. (2012). Occurrence and Family Impact of Elopement in Children With Autism Spectrum Disorders. <i>Pediatrics</i>.
            </p>
            <p>
              2. Maïano, C., Normand, C. L., Salvas, M.-C., Moullec, G., &amp; Aimé, A. (2016). Prevalence of School Bullying Among Youth with Autism Spectrum Disorders: A Systematic Review and Meta-Analysis. <i>Autism Research</i>.
            </p>
            <p>
              3. Griffiths, S., Allison, C., Kenny, R., et al. (2019). The Vulnerability Experiences Quotient (VEQ): A Study of Vulnerability, Mental Health and Life Satisfaction in Autistic Adults. <i>Autism Research</i>.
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
              Autism Society. <i>Safety in the Community</i>.
            </li>
            <li>
              Autistic Self Advocacy Network (ASAN). <i>Safety and Crisis Resources for Autistic People</i>.
            </li>
            <li>
              National Autism Association. <i>Autism &amp; Wandering: Big Red Safety Toolkit</i>.
            </li>
          </ul>
        </div>
      </div>
    </article>
  );
}