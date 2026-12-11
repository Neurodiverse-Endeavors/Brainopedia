import { ImageWithFallback } from '../../../figma/ImageWithFallback';
import {
  Users,
  Home,
  MessageCircle,
  Sparkles,
  Video,
  Clock,
  CheckCircle,
} from 'lucide-react';

interface AutismParentMediatedProps {
  setCurrentArticle?: (article: string) => void;
}

const coachingPrograms = [
  {
    name: 'PACT (Preschool Autism Communication Trial)',
    tag: 'Video-Coached',
    subtitle: 'Communication-Focused Caregiver Coaching',
    citation: '3',
    stripe: 'bg-[#0c264d]',
    tagClass: 'bg-[#0c264d] text-[#ffd166]',
    summary:
      'PACT uses brief video-recorded play sessions between a parent and child so a trained therapist can help caregivers spot subtle, easily missed communication bids—such as glances, vocalizations, shifts in posture, or quiet pauses. Rather than teaching parents to direct play, coaching helps adults slow down, mirror the child’s focus, and respond warmly in ways that expand shared back-and-forth communication.',
    highlights: [
      'Clinically evaluated in large randomized controlled trials with multi-year follow-up',
      'Focuses on caregiver responsiveness and pacing rather than child compliance drills',
      'Requires relatively modest clinic hours (often biweekly coaching plus brief daily play at home)',
    ],
  },
  {
    name: 'JASPER',
    tag: 'Play-Routine',
    subtitle: 'Joint Attention, Symbolic Play, Engagement & Regulation',
    citation: '1',
    stripe: 'bg-[#ffd166]',
    tagClass: 'bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25',
    summary:
      'Developed by Connie Kasari and colleagues, JASPER is a naturalistic developmental behavioral framework that coaches parents, teachers, and paraprofessionals to build sustained shared engagement during play. Caregivers learn how to arrange motivating play spaces, support sensory and emotional regulation, and gently expand gestures, AAC use, or spoken language right inside the child’s preferred activities.',
    highlights: [
      'Targets joint engagement and regulation as the foundation for social communication',
      'Adapts smoothly for minimally speaking children and AAC users',
      'Widely studied in both parent-mediated home coaching and preschool classrooms',
    ],
  },
  {
    name: 'Hanen: More Than Words',
    tag: 'Group · Home',
    subtitle: 'Speech-Language Pathologist–Led Parent Program',
    citation: '2',
    stripe: 'bg-[#0c264d]',
    tagClass: 'bg-[#0c264d] text-[#ffd166]',
    summary:
      'Created by The Hanen Centre and led by certified Speech-Language Pathologists (SLPs), More Than Words blends small parent workshops with individualized one-on-one video feedback sessions. Caregivers learn practical ways to map their child’s communication stage, sensory preferences, and special interests into daily moments like bath time, meals, and reading.',
    highlights: [
      'Offers built-in peer connection with other parents alongside tailored SLP feedback',
      'Emphasizes following the child’s lead and honoring all communication methods',
      'Translates visual supports and structured routines into accessible everyday family language',
    ],
  },
  {
    name: 'Project ImPACT',
    tag: 'Flexible Blend',
    subtitle: 'Improving Parents As Communication Teachers',
    citation: '4, 5',
    stripe: 'bg-[#ffd166]',
    tagClass: 'bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25',
    summary:
      'Project ImPACT trains parents in a flexible blend of developmental relationship-building and naturalistic communication strategies tailored to everyday family priorities. Coaches partner with caregivers to select realistic daily routines—such as getting dressed, snack time, or outdoor play—so support fits naturally into family life without turning parents into rigid drill instructors.',
    highlights: [
      'A 2024 randomized controlled trial found live telehealth coaching improved parent strategy use far more than self-directed online lessons alone, indirectly boosting child intentional communication and expressive language',
      'Centers on family-chosen goals across social engagement, communication, and daily play',
      'Frequently delivered by SLPs, OTs, early interventionists, and family specialists',
    ],
  },
  {
    name: 'WHO Caregiver Skills Training (CST)',
    tag: 'Global Access',
    subtitle: 'Open-Access, Community-Adapted Caregiver Program',
    citation: '7',
    stripe: 'bg-[#0c264d]',
    tagClass: 'bg-[#0c264d] text-[#ffd166]',
    summary:
      'Developed by the World Health Organization for families of children with autism or developmental delays, CST combines group sessions with individualized home visits focused on shared engagement, everyday routines, communication, and caregiver self-care. Designed to be delivered by trained local facilitators—even without a formal diagnosis—it has been adapted in more than 40 countries.',
    highlights: [
      'Built for low-resource and multilingual communities where specialist waitlists are long',
      'Pairs practical play and routine strategies with dedicated caregiver coping and peer support',
      'A 2026 scoping review underscores the value of cultural adaptation, plain language, and telehealth or community-based flexibility',
    ],
  },
];

export function AutismParentMediated({
  setCurrentArticle,
}: AutismParentMediatedProps) {
  return (
    <article className="space-y-8 text-[#0c264d] font-spartan max-w-full w-full min-w-0">
      {/* ===== PAGE HEADER ===== */}
      <div className="pb-6 border-b-4 border-[#0c264d] mb-10 mt-6 flex flex-col md:flex-row md:items-start justify-between gap-6">
        <h1 className="text-3xl font-normal text-[#0c264d]">
          Parent-Mediated &amp; Caregiver-Coaching Interventions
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
          SECTION 1: CORE PHILOSOPHY (Gold Outer Card — Wide Horizontal Blocks with Navy & Gold Badges)
      ========================================== */}
      <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          What Are Parent-Mediated &amp; Caregiver-Coaching Interventions?
        </h2>

        <ImageWithFallback
          src="/images/autism/autism-support-parent-mediated-overview.webp"
          alt="Illustration of a caregiver and child connecting calmly during an everyday home routine"
          className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#ffd166]"
        />

        <p className="text-sm text-slate-700 leading-relaxed text-center mb-8 max-w-3xl mx-auto">
          Structured caregiver-coaching programs—including PACT (Preschool Autism Communication Trial), JASPER, Hanen&apos;s More Than Words, Project ImPACT, and the WHO Caregiver Skills Training program—equip parents and family members to recognize subtle communication cues and weave co-regulation into everyday routines. Rather than relying solely on clinic hours, these approaches empower caregivers to build responsive, low-pressure environments at home.
        </p>

        {/* Wide Horizontal Feature Blocks — Alternating Navy & Gold Smaller Double-Ring Badges */}
        <div className="max-w-5xl mx-auto space-y-4">
          {/* Pillar 1: Standard Badge (Navy + Gold) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="w-10 h-10 rounded-full bg-[#0c264d] text-[#ffd166] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166] mt-0.5">
              <Users className="w-5 h-5 text-[#ffd166]" color="#ffd166" strokeWidth={2.25} />
            </div>
            <div className="pr-2 flex-1">
              <h3 className="text-[#0c264d] font-bold text-base mb-1">
                Changing the Environment, Not Forcing the Child
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed">
                Caregiver coaching shifts the focus of change onto adult communication style, sensory pacing, and home predictability. When parents adapt how they wait, listen, and invite connection, children experience far less pressure to mask or perform.
              </p>
            </div>
          </div>

          {/* Pillar 2: Inverted Twin Badge (Gold + Navy) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
            <div className="w-10 h-10 rounded-full bg-[#ffd166] text-[#0c264d] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0c264d] mt-0.5">
              <Home className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
            </div>
            <div className="pr-2 flex-1">
              <h3 className="text-[#0c264d] font-bold text-base mb-1">
                Built Into Natural Family Routines
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed">
                Skills practiced in a clinic room often struggle to carry over into real life. Weaving brief, joyful moments into meals, car rides, bath time, and favorite play means support happens in the exact places where safety and trust already live.
              </p>
            </div>
          </div>

          {/* Pillar 3: Standard Badge (Navy + Gold) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="w-10 h-10 rounded-full bg-[#0c264d] text-[#ffd166] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166] mt-0.5">
              <MessageCircle className="w-5 h-5 text-[#ffd166]" color="#ffd166" strokeWidth={2.25} />
            </div>
            <div className="pr-2 flex-1">
              <h3 className="text-[#0c264d] font-bold text-base mb-1">
                Recognizing Subtle &amp; Multimodal Cues
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed">
                Many autistic children communicate through gestures, leading a parent&apos;s hand, echolalia, AAC devices, movement, or shifts in attention. Coaching helps caregivers tune in to these signals so every bid for connection is noticed and honored.
              </p>
            </div>
          </div>

          {/* Pillar 4: Inverted Twin Badge (Gold + Navy) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
            <div className="w-10 h-10 rounded-full bg-[#ffd166] text-[#0c264d] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0c264d] mt-0.5">
              <Sparkles className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
            </div>
            <div className="pr-2 flex-1">
              <h3 className="text-[#0c264d] font-bold text-base mb-1">
                Lower Clinic Fatigue &amp; Stronger Confidence
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed">
                Heavy weekly clinic schedules can exhaust both children and parents. Parent-mediated models typically use fewer total therapy hours while giving caregivers clear, reassuring tools that continue working long after formal coaching ends.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION 2: EVIDENCE-BASED PROGRAMS (Navy Outer Card — Icon-Free Split-Rail Dossier)
      ========================================== */}
      <section className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Widely Used Caregiver-Coaching Programs
        </h2>

        <ImageWithFallback
          src="/images/autism/autism-support-parent-mediated-programs.webp"
          alt="Editorial illustration representing structured parent-coaching models and family support tools"
          className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#0c264d]"
        />

        <p className="text-sm text-slate-700 leading-relaxed text-center mb-8 max-w-3xl mx-auto">
          Parent-mediated interventions span several well-studied frameworks. While each differs in format—from video-guided reflection to community workshops—all position caregivers as trusted communication partners rather than bystanders in the waiting room.
        </p>

        {/* Icon-Free Split-Rail Dossier (4 / 8 Layout inside Navy Outer Card — Zero Icons or Dots) */}
        <div className="max-w-5xl mx-auto space-y-4">
          {coachingPrograms.map((program) => (
            <div
              key={program.name}
              className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-gray-200"
            >
              <div className={`absolute left-0 top-0 bottom-0 w-1.5 ${program.stripe}`}></div>
              <div className="lg:col-span-4 min-w-0 bg-[#f4f4f4]/70 p-5 pl-6 flex flex-col justify-center gap-2">
                <span
                  className={`${program.tagClass} inline-block max-w-full text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded leading-snug self-start`}
                >
                  {program.tag}
                </span>
                <h3 className="text-[#0c264d] font-bold text-base">
                  {program.name}
                  <sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">
                    {program.citation}
                  </sup>
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">{program.subtitle}</p>
              </div>
              <div className="lg:col-span-8 min-w-0 p-5 space-y-3">
                <p className="text-sm text-slate-700 leading-relaxed">{program.summary}</p>
                <ul className="list-disc ml-5 text-xs text-slate-700 space-y-1.5 leading-relaxed">
                  {program.highlights.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ==========================================
          SECTION 3: HOW COACHING WORKS IN PRACTICE (Gold Outer Card — Scientific Cascade)
      ========================================== */}
      <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          What Coaching Looks Like in Everyday Life
        </h2>

        <ImageWithFallback
          src="/images/autism/autism-support-parent-mediated-process.webp"
          alt="Illustration of a parent and specialist reviewing play cues together and carrying ideas into daily life"
          className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#ffd166]"
        />

        <p className="text-sm text-slate-700 leading-relaxed text-center mb-8 max-w-3xl mx-auto">
          Unlike traditional clinic sessions where a therapist works one-on-one behind a closed door, parent-mediated coaching follows a collaborative rhythm designed to build caregiver confidence without judgment or perfectionism.
        </p>

        {/* Scientific Cascade — Subtle Navy Vertical Rail + Clean Rounded-Square Badges (No Misleading Numbers) */}
        <div className="max-w-5xl mx-auto relative pl-6 sm:pl-8 space-y-5">
          <div className="absolute left-2 sm:left-3 top-4 bottom-4 w-0.5 bg-[#0c264d]/30"></div>

          {/* Stage A: Observation & Reflection */}
          <div className="relative bg-white p-5 rounded-xl border border-gray-200 shadow-sm">
            <div className="absolute -left-[22px] sm:-left-[26px] top-6 w-3 h-3 rounded-full bg-[#0c264d] ring-4 ring-white"></div>
            <div className="flex flex-col sm:flex-row items-start gap-4">
              <div className="w-10 h-10 rounded-lg bg-[#0c264d] text-[#ffd166] flex items-center justify-center shrink-0 shadow-sm mt-0.5">
                <Video className="w-5 h-5 text-[#ffd166]" color="#ffd166" strokeWidth={2.25} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2.5 mb-2">
                  <span className="bg-[#0c264d] text-[#ffd166] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                    Observe &amp; Reflect
                  </span>
                  <h3 className="text-[#0c264d] font-bold text-base">
                    Spotting What Already Works
                  </h3>
                </div>
                <p className="text-sm text-slate-700 leading-relaxed">
                  Sessions often begin by observing a short, relaxed moment of play or reviewing a brief home video clip together. Coaches highlight existing caregiver strengths first—pointing out moments when the child leaned in, smiled, or felt understood—before suggesting one gentle adjustment to test next.
                </p>
              </div>
            </div>
          </div>

          {/* Stage B: Small Daily Moments */}
          <div className="relative bg-white p-5 rounded-xl border border-gray-200 shadow-sm">
            <div className="absolute -left-[22px] sm:-left-[26px] top-6 w-3 h-3 rounded-full bg-[#ffd166] ring-4 ring-white border border-[#0c264d]/30"></div>
            <div className="flex flex-col sm:flex-row items-start gap-4">
              <div className="w-10 h-10 rounded-lg bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 flex items-center justify-center shrink-0 shadow-sm mt-0.5">
                <Clock className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2.5 mb-2">
                  <span className="bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                    Daily Micro-Practice
                  </span>
                  <h3 className="text-[#0c264d] font-bold text-base">
                    Brief, Low-Pressure Connection at Home
                  </h3>
                </div>
                <p className="text-sm text-slate-700 leading-relaxed">
                  Rather than demanding hours of structured homework, effective programs focus on short pockets of calm engagement—often 15 to 30 minutes of child-led play or simple shifts in how caregivers pause, narrate, and offer AAC during daily transitions.
                </p>
              </div>
            </div>
          </div>

          {/* Stage C: Real-World Adaptation */}
          <div className="relative bg-white p-5 rounded-xl border border-gray-200 shadow-sm">
            <div className="absolute -left-[22px] sm:-left-[26px] top-6 w-3 h-3 rounded-full bg-[#0c264d] ring-4 ring-white"></div>
            <div className="flex flex-col sm:flex-row items-start gap-4">
              <div className="w-10 h-10 rounded-lg bg-[#0c264d] text-[#ffd166] flex items-center justify-center shrink-0 shadow-sm mt-0.5">
                <CheckCircle className="w-5 h-5 text-[#ffd166]" color="#ffd166" strokeWidth={2.25} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2.5 mb-2">
                  <span className="bg-[#0c264d] text-[#ffd166] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                    Ongoing Evolution
                  </span>
                  <h3 className="text-[#0c264d] font-bold text-base">
                    Adapting as Needs &amp; Interests Grow
                  </h3>
                </div>
                <p className="text-sm text-slate-700 leading-relaxed">
                  At each follow-up, parents and coaches troubleshoot what felt awkward, celebrate moments of shared joy, and adjust goals as sensory needs, energy levels, or favorite interests evolve. Grandparents, siblings, and babysitters can often learn the same calm communication habits.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION 4: WHAT RECENT RESEARCH HIGHLIGHTS (Navy Outer Card — Icon-Free 3D Accent Cards)
      ========================================== */}
      <section className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          What Recent Research Highlights (2024–2026)
        </h2>

        <p className="text-sm text-slate-700 leading-relaxed text-center mb-8 max-w-3xl mx-auto">
          Recent clinical trials and reviews have expanded caregiver coaching beyond traditional clinic walls—highlighting how live telehealth guidance, pre-diagnostic infant support, caregiver mental health care, and cultural adaptation shape real-world outcomes.
        </p>

        {/* 4 Icon-Free 3D Accent Cards (Strict V5.26 Navy Outer Card Rule — Zero Inner Icons or Dots) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-5xl mx-auto">
          {/* Card 1: Navy Stripe */}
          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="pl-2">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2 pb-1.5 border-b border-gray-100">
                <h3 className="text-[#0c264d] font-bold text-base">
                  Active Telehealth Coaching Matters
                </h3>
                <span className="bg-[#0c264d] text-[#ffd166] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                  2024 RCT
                </span>
              </div>
              <p className="text-xs text-slate-700 leading-relaxed">
                In a randomized trial of 64 young autistic children and caregivers using telehealth Project ImPACT, parents who received live therapist coaching applied strategies significantly more effectively than families given self-directed online lessons alone—creating a cascade that supported stronger child intentional communication and follow-up expressive language.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">5</sup>
              </p>
            </div>
          </div>

          {/* Card 2: Gold Stripe */}
          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
            <div className="pl-2">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2 pb-1.5 border-b border-gray-100">
                <h3 className="text-[#0c264d] font-bold text-base">
                  Supporting Caregiver Wellbeing With ACT
                </h3>
                <span className="bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                  2026 RCT
                </span>
              </div>
              <p className="text-xs text-slate-700 leading-relaxed">
                A 2026 randomized clinical trial of 154 caregivers of autistic children (aged 3–9) found that integrating Acceptance and Commitment Therapy (ACT) into an 8-week group parenting program reduced parenting stress and child emotional and behavioral distress at 6-month follow-up while improving psychological flexibility and confidence.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">6</sup>
              </p>
            </div>
          </div>

          {/* Card 3: Gold Stripe */}
          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
            <div className="pl-2">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2 pb-1.5 border-b border-gray-100">
                <h3 className="text-[#0c264d] font-bold text-base">
                  Pre-Diagnostic Infant &amp; Toddler Coaching
                </h3>
                <span className="bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                  2026 Review
                </span>
              </div>
              <p className="text-xs text-slate-700 leading-relaxed">
                A 2026 systematic review of randomized trials enrolling infants and toddlers (mean age 18 months or younger) at elevated likelihood for autism found that early video-feedback and responsiveness coaching can strengthen parent-infant interaction quality, social attention, and receptive language—though results vary across trials and developmental measures.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">8</sup>
              </p>
            </div>
          </div>

          {/* Card 4: Navy Stripe */}
          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="pl-2">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2 pb-1.5 border-b border-gray-100">
                <h3 className="text-[#0c264d] font-bold text-base">
                  Cultural Adaptation &amp; Real-World Access
                </h3>
                <span className="bg-[#0c264d] text-[#ffd166] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                  2026 Review
                </span>
              </div>
              <p className="text-xs text-slate-700 leading-relaxed">
                A 2026 global scoping review of WHO Caregiver Skills Training across more than 40 countries showed that equitable participation depends on plain everyday language, community-partnered cultural adaptations, local facilitators, and practical scheduling or telehealth options that respect work and childcare realities.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">7</sup>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION 5: EVALUATING FIT & CAREGIVER SUSTAINABILITY (Gold Outer Card — Architectural Bento)
      ========================================== */}
      <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Choosing Affirming Coaching &amp; Protecting Family Bandwidth
        </h2>

        <ImageWithFallback
          src="/images/autism/autism-support-parent-mediated-fit.webp"
          alt="Balanced illustration showing caregiver wellbeing, supportive coaching, and family partnership"
          className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#ffd166]"
        />

        <p className="text-sm text-slate-700 leading-relaxed text-center mb-6 max-w-3xl mx-auto">
          Great caregiver coaching should leave parents feeling steadier and more connected—never blamed, exhausted, or pressured to act like a full-time clinician. Keep these realities in mind when selecting a program.
        </p>

        <div className="max-w-5xl mx-auto space-y-4">
          {/* High-Contrast Navy Spotlight Band */}
          <div className="bg-[#0c264d] text-white rounded-xl px-5 py-3.5 shadow-sm flex flex-wrap items-center justify-between gap-3">
            <h3 className="font-bold text-base text-white">
              Family-Centered Coaching Checkpoints
            </h3>
            <span className="bg-[#ffd166] text-[#0c264d] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
              Caregiver Guide
            </span>
          </div>

          {/* Architectural Bento 2-Column Tiles with w-1.5 Left Accent Borders */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Tile 1: Navy Stripe */}
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden flex flex-col">
              <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
              <div className="bg-[#f4f4f4] pl-6 pr-5 py-3 border-b border-gray-200 flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs uppercase tracking-wider font-bold text-[#0c264d]">
                  Green Flags
                </span>
                <span className="bg-[#0c264d] text-[#ffd166] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                  Affirming
                </span>
              </div>
              <div className="pl-6 pr-5 py-5 flex-1">
                <h3 className="text-[#0c264d] font-bold text-base mb-2">
                  What Supportive Coaching Feels Like
                </h3>
                <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed">
                  <li>Builds on your family&apos;s culture, language, and existing warmth rather than criticizing your parenting</li>
                  <li>Celebrates AAC, gestures, echolalia, and quiet shared focus as meaningful communication</li>
                  <li>Adapts flexibly when caregivers themselves are neurodivergent, working multiple jobs, or low on energy</li>
                </ul>
              </div>
            </div>

            {/* Tile 2: Gold Stripe */}
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden flex flex-col">
              <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
              <div className="bg-[#f4f4f4] pl-6 pr-5 py-3 border-b border-gray-200 flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs uppercase tracking-wider font-bold text-[#0c264d]">
                  Watch Carefully
                </span>
                <span className="bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                  Red Flags
                </span>
              </div>
              <div className="pl-6 pr-5 py-5 flex-1">
                <h3 className="text-[#0c264d] font-bold text-base mb-2">
                  Coaching Practices to Avoid
                </h3>
                <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed">
                  <li>Coaching parents to withhold favorite toys, snacks, or comfort until a child speaks or makes eye contact</li>
                  <li>Using &ldquo;planned ignoring&rdquo; during meltdowns or treating sensory distress as manipulation</li>
                  <li>Implying that a child&apos;s developmental timeline depends on parents logging exhausting daily drill hours</li>
                </ul>
              </div>
            </div>

            {/* Tile 3: Gold Stripe */}
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden flex flex-col">
              <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
              <div className="bg-[#f4f4f4] pl-6 pr-5 py-3 border-b border-gray-200 flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs uppercase tracking-wider font-bold text-[#0c264d]">
                  Ask First
                </span>
                <span className="bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                  Vetting
                </span>
              </div>
              <div className="pl-6 pr-5 py-5 flex-1">
                <h3 className="text-[#0c264d] font-bold text-base mb-2">
                  Questions for a Potential Coach
                </h3>
                <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed">
                  <li>How do you tailor coaching when a child is tired, dysregulated, or non-speaking?</li>
                  <li>Can telehealth sessions or flexible scheduling accommodate our family&apos;s workday and siblings?</li>
                  <li>How do you coordinate strategies with our Early Intervention team, SLP, OT, or preschool?</li>
                </ul>
              </div>
            </div>

            {/* Tile 4: Navy Stripe */}
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden flex flex-col">
              <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
              <div className="bg-[#f4f4f4] pl-6 pr-5 py-3 border-b border-gray-200 flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs uppercase tracking-wider font-bold text-[#0c264d]">
                  Practical Access
                </span>
                <span className="bg-[#0c264d] text-[#ffd166] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                  Logistics
                </span>
              </div>
              <div className="pl-6 pr-5 py-5 flex-1">
                <h3 className="text-[#0c264d] font-bold text-base mb-2">
                  Access &amp; Funding Pathways
                </h3>
                <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed">
                  <li>In many regions, parent coaching is offered through public Early Intervention (Part C in the U.S.) or billed under licensed SLP and OT visits</li>
                  <li>Telehealth parent-mediated coaching often expands access for rural families and reduces stressful clinic commutes</li>
                  <li>Programs can stand alone for young children or complement direct sensory OT and AAC support</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Full-Width Foundation Tile */}
          <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="pl-2">
              <h3 className="text-[#0c264d] font-bold text-base mb-1 border-b border-gray-100 pb-1">
                You Are a Parent First, Never Just a Therapist
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed">
                Caregiver coaching works best when it protects your bond and your energy. If a program starts making home feel like a clinical checklist—or if caregiving bandwidth is already stretched thin by work, health, or high support needs—it is appropriate to scale back, pause, or lean more on direct respite and community support.
              </p>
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

        {/* CITED STUDIES: GREEN (Chronological Order) */}
        <div className="mb-6">
          <h4 className="text-sm uppercase tracking-wider text-[#10b981] font-bold mb-3 border-b border-[#10b981] border-opacity-20 pb-1">
            Cited Studies &amp; Statistics
          </h4>
          <div className="text-xs space-y-3 text-slate-600 leading-relaxed" style={{ textIndent: 0 }}>
            <p>1. Kasari, C., et al. (2010). Randomized controlled caregiver mediated joint engagement intervention for toddlers with autism. <i>Journal of Autism and Developmental Disorders</i>.</p>
            <p>2. Sussman, F. (2012). <i>More Than Words: A Parent&apos;s Guide to Building Interaction and Language Skills for Children with Autism Spectrum Disorder or Social Communication Difficulties</i>. The Hanen Centre.</p>
            <p>3. Pickles, A., et al. (2016). Parent-mediated social communication therapy for young children with autism (PACT): long-term follow-up of a randomised controlled trial. <i>The Lancet</i>.</p>
            <p>4. Ingersoll, B., &amp; Dvortcsak, A. (2019). <i>Teaching Social Communication to Children with Autism and Other Developmental Delays: The Project ImPACT Guide to Coaching Parents</i>. Guilford Press.</p>
            <p>5. Ingersoll, B., et al. (2024). Telehealth coaching in Project ImPACT indirectly affects children&apos;s expressive language ability through parent intervention strategy use and child intentional communication: An RCT. <i>Autism Research</i>.</p>
            <p>6. Li, S. N., et al. (2026). Acceptance and Commitment Training for Parents of Children With Autism Spectrum Disorder: A Randomized Clinical Trial. <i>JAMA Network Open</i>.</p>
            <p>7. Montiel-Nava, C., et al. (2026). Scoping review: Facilitators, barriers, and cultural adaptations in the caregiver skills training program for children with developmental concerns. <i>Autism</i>.</p>
            <p>8. Conti, E., et al. (2026). Parent-mediated early intervention in infants and toddlers at elevated likelihood for autism: a systematic review of randomized controlled trials. <i>Frontiers in Psychiatry</i>.</p>
          </div>
        </div>

        {/* BACKGROUND SOURCES: CYAN */}
        <div>
          <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
            Background Sources
          </h4>
          <ul className="list-none text-xs space-y-3 text-slate-600 leading-relaxed p-0 m-0" style={{ textIndent: 0 }}>
            <li>Autistic Self Advocacy Network (ASAN). <i>Navigating Healthcare and Therapy Options</i>.</li>
            <li>Leadbitter, K., et al. (2021). Autistic Self-Advocacy and the Neurodiversity Movement: Implications for Autism Early Intervention Research and Practice. <i>Frontiers in Psychology</i>.</li>
            <li>World Health Organization (WHO). <i>Caregiver Skills Training Programme for Families of Children with Developmental Delays or Disabilities</i>.</li>
          </ul>
        </div>
      </div>
    </article>
  );
}