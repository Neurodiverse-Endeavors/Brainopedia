import { ImageWithFallback } from '../../../figma/ImageWithFallback';
import {
  Compass,
  Briefcase,
  Home,
  Users,
  BatteryCharging,
  Sparkles,
} from 'lucide-react';

interface AutismLifespanCoachingProps {
  setCurrentArticle?: (article: string) => void;
}

const lifespanSupports = [
  {
    name: 'Neurodiversity-Affirming & Executive Function Coaching',
    tag: 'Goal-Driven',
    subtitle: 'Collaborative Systems for Planning, Initiation & Pacing',
    stripe: 'bg-[#576d8e]',
    tagClass: 'bg-[#576d8e] text-[#ffd166]',
    summary:
      'Affirming coaches partner with autistic teens and adults as equals—not clinical evaluators—to build practical systems around task initiation, time awareness, transitions, and priority setting. Rather than forcing rigid neurotypical planners, coaching experiments with visual anchors, body doubling, low-friction reminders, and realistic weekly rhythms that fit how the person’s brain actually works.',
    highlights: [
      'Breaks overwhelming multi-step projects into concrete, low-friction starting steps',
      'Explores unmasking goals, self-advocacy scripts, and sustainable personal boundaries',
      'Adapts quickly when stress, sleep, or sensory load shifts executive capacity from week to week',
    ],
  },
  {
    name: 'Vocational Rehabilitation & Workplace Support',
    tag: 'Career Access',
    subtitle: 'Job Coaching, Supported Employment & Accommodations',
    citation: '1',
    stripe: 'bg-[#ffd166]',
    tagClass: 'bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25',
    summary:
      'Public vocational rehabilitation (VR) agencies, supported-employment specialists, and transition models such as Project SEARCH help autistic youth and adults prepare for, secure, and sustain meaningful competitive employment. Support can cover resume and interview prep, on-the-job coaching, sensory workspace adjustments, and navigating written communication or schedule accommodations with employers.',
    highlights: [
      'Multi-site randomized clinical trial research on Project SEARCH with ASD supports demonstrates strong competitive employment outcomes for transition-aged youth',
      'Helps identify clear, practical workplace accommodations such as written instructions, noise-canceling headsets, or quiet workspaces',
      'Offers transition services starting in high school as well as career pivoting support for adults',
    ],
  },
  {
    name: 'Independent Living & Energy Pacing',
    tag: 'Daily Systems',
    subtitle: 'Home Routines, Budgeting & Energy Accounting',
    citation: '2',
    stripe: 'bg-[#576d8e]',
    tagClass: 'bg-[#576d8e] text-[#ffd166]',
    summary:
      'Living independently—or semi-independently with tailored supports—involves dozens of hidden executive and sensory demands, from grocery shopping and bill management to meal prep and home maintenance. Independent-living specialists and coaches use practical tools like Energy Accounting (co-created by autistic psychologist Maja Toudal with Tony Attwood) to map which daily activities drain energy and which genuinely restore it.',
    highlights: [
      'Designs sensory-friendly home workflows that reduce decision fatigue around chores, laundry, and meals',
      'Balances daily responsibilities with intentional recovery blocks to prevent chronic exhaustion',
      'Supports self-directed budgeting, healthcare appointment navigation, and transportation planning',
    ],
  },
  {
    name: 'Recreational Therapy & Peer Community',
    tag: 'Belonging',
    subtitle: 'Certified Therapeutic Recreation & Autistic-Led Spaces',
    stripe: 'bg-[#ffd166]',
    tagClass: 'bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25',
    summary:
      'Certified Therapeutic Recreation Specialists (CTRS) and autistic-led peer groups focus on quality of life, joyful leisure, and authentic belonging outside of work or school obligations. Whether exploring adaptive outdoor sports, tabletop gaming clubs, sensory-friendly museum hours, or interest-based community meetups, recreational supports treat rest and social joy as core health needs rather than optional extras.',
    highlights: [
      'Builds genuine friendships centered on shared special interests rather than forced small talk',
      'Reduces adult isolation by identifying accessible, predictable community spaces',
      'Supports physical wellbeing and stress recovery through enjoyable, low-pressure movement and hobbies',
    ],
  },
];

export function AutismLifespanCoaching({
  setCurrentArticle,
}: AutismLifespanCoachingProps) {
  return (
    <article className="space-y-8 text-[#0c264d] font-spartan max-w-full w-full min-w-0">
      {/* ===== PAGE HEADER ===== */}
      <div className="pb-6 border-b-4 border-[#0c264d] mb-10 mt-6 flex flex-col md:flex-row md:items-start justify-between gap-6">
        <h1 className="text-3xl font-normal text-[#0c264d]">
          Coaching &amp; Lifespan Supports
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
          SECTION 1: OVERVIEW & CORE PILLARS (Gold Outer Card — Wide Horizontal Blocks)
      ========================================== */}
      <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          What Are Coaching &amp; Lifespan Supports?
        </h2>

        <ImageWithFallback
          src="/images/autism/autism-support-lifespan-coaching-overview.webp"
          alt="Warm editorial illustration of an autistic adult collaborating with a coach on daily systems and goals"
          className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#ffd166]"
        />

        <p className="text-sm text-slate-700 leading-relaxed text-center mb-8 max-w-3xl mx-auto">
          For autistic teens and adults navigating life beyond pediatric clinics, neurodiversity-affirming coaching, executive function coaching, vocational rehabilitation, and recreational therapy provide practical, goal-driven partnership. Support centers on sustainable routines, workplace accommodations, independent living systems, energy pacing, and community participation tailored to the individual&apos;s priorities.
        </p>

        {/* Wide Horizontal Feature Blocks — Alternating Slate & Gold Smaller Double-Ring Badges */}
        <div className="max-w-5xl mx-auto space-y-4">
          {/* Pillar 1: Standard Badge (Slate + Gold) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#576d8e]"></div>
            <div className="w-10 h-10 rounded-full bg-[#576d8e] text-[#ffd166] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166] mt-0.5">
              <Compass className="w-5 h-5 text-[#ffd166]" color="#ffd166" strokeWidth={2.25} />
            </div>
            <div className="pr-2 flex-1">
              <h3 className="text-[#0c264d] font-bold text-base mb-1">
                Bridging the Post-School Support Gap
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed">
                Many autism services taper off abruptly after high school, even though adulthood introduces higher executive, social, and sensory demands. Lifespan supports meet teens, college students, and late-identified adults right where everyday life happens.
              </p>
            </div>
          </div>

          {/* Pillar 2: Inverted Twin Badge (Gold + Slate) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
            <div className="w-10 h-10 rounded-full bg-[#ffd166] text-[#0c264d] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#576d8e] mt-0.5">
              <Briefcase className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
            </div>
            <div className="pr-2 flex-1">
              <h3 className="text-[#0c264d] font-bold text-base mb-1">
                Practical Systems Over Deficit Fixing
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed">
                Instead of trying to train away autistic neurology, coaches collaborate on external scaffolding—such as visual checklists, sensory workspace adjustments, clear scripts for advocating with managers, and realistic workload pacing.
              </p>
            </div>
          </div>

          {/* Pillar 3: Standard Badge (Slate + Gold) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#576d8e]"></div>
            <div className="w-10 h-10 rounded-full bg-[#576d8e] text-[#ffd166] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166] mt-0.5">
              <Home className="w-5 h-5 text-[#ffd166]" color="#ffd166" strokeWidth={2.25} />
            </div>
            <div className="pr-2 flex-1">
              <h3 className="text-[#0c264d] font-bold text-base mb-1">
                Client-Directed Goals &amp; Full Autonomy
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed">
                The autistic person defines what a fulfilling life looks like—whether that means living solo, sharing housing with supportive peers, thriving in remote work, pursuing higher education, or rebuilding energy after years of masking.
              </p>
            </div>
          </div>

          {/* Pillar 4: Inverted Twin Badge (Gold + Slate) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
            <div className="w-10 h-10 rounded-full bg-[#ffd166] text-[#0c264d] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#576d8e] mt-0.5">
              <Users className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
            </div>
            <div className="pr-2 flex-1">
              <h3 className="text-[#0c264d] font-bold text-base mb-1">
                Adapting Across Support Levels
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed">
                Lifespan supports span a wide range of intensity—from light biweekly executive-function check-ins for independent adults to structured supported-employment job coaches, direct support professionals, and inclusive community recreation for individuals with higher support needs.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION 2: CORE LIFESPAN SUPPORT LANES (Canva Slate Outer Card — Icon-Free Split-Rail Dossier)
      ========================================== */}
      <section className="bg-[#576d8e]/20 border-2 border-[#576d8e] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Key Pillars of Lifespan &amp; Coaching Support
        </h2>

        <ImageWithFallback
          src="/images/autism/autism-support-lifespan-coaching-pillars.webp"
          alt="Illustration depicting executive planning, career access, home routines, and community connection"
          className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#576d8e]"
        />

        <p className="text-sm text-slate-700 leading-relaxed text-center mb-8 max-w-3xl mx-auto">
          Different seasons of teen and adult life call for different tools. Many individuals combine one or two targeted supports during big transitions—such as starting college, entering a new job, or moving out—and scale back once steady routines are in place.
        </p>

        {/* Icon-Free Split-Rail Dossier (4 / 8 Layout — Concise Non-Overflowing Pills) */}
        <div className="max-w-5xl mx-auto space-y-4">
          {lifespanSupports.map((support) => (
            <div
              key={support.name}
              className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-gray-200"
            >
              <div className={`absolute left-0 top-0 bottom-0 w-1.5 ${support.stripe}`}></div>
              <div className="lg:col-span-4 min-w-0 bg-[#f4f4f4]/70 p-5 pl-6 flex flex-col justify-center gap-2">
                <span
                  className={`${support.tagClass} text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0 self-start`}
                >
                  {support.tag}
                </span>
                <h3 className="text-[#0c264d] font-bold text-base">
                  {support.name}
                  {support.citation && (
                    <sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">
                      {support.citation}
                    </sup>
                  )}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">{support.subtitle}</p>
              </div>
              <div className="lg:col-span-8 min-w-0 p-5 space-y-3">
                <p className="text-sm text-slate-700 leading-relaxed">{support.summary}</p>
                <ul className="list-disc ml-5 text-xs text-slate-700 space-y-1.5 leading-relaxed">
                  {support.highlights.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ==========================================
          SECTION 3: COACHING VS. CLINICAL THERAPY & BURNOUT RECOVERY (Gold Outer Card — Broadsheet Monograph)
      ========================================== */}
      <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Coaching vs. Clinical Therapy &amp; Burnout Recovery
        </h2>

        <ImageWithFallback
          src="/images/autism/autism-support-lifespan-coaching-comparison.webp"
          alt="Balanced visual contrasting practical action-focused coaching with clinical mental health therapy"
          className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#ffd166]"
        />

        <p className="text-sm text-slate-700 leading-relaxed text-center mb-8 max-w-3xl mx-auto">
          Coaching and psychotherapy complement each other well, yet they serve distinct scopes of practice. Knowing where each fits ensures you get practical systems for daily life alongside licensed clinical care whenever mental health symptoms need treatment.
        </p>

        {/* Broadsheet Monograph 2-Column Comparison Ledger */}
        <div className="max-w-5xl mx-auto bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden mb-5">
          <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-gray-200">
            {/* Left Column: Neurodiversity-Affirming Coaching */}
            <div className="p-6 border-t-4 border-[#576d8e] min-w-0">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4 pb-2 border-b border-gray-100">
                <h3 className="text-[#0c264d] font-bold text-base">
                  Neurodiversity-Affirming Coaching
                </h3>
                <span className="bg-[#576d8e] text-[#ffd166] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                  Action-Focused
                </span>
              </div>
              <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2.5 leading-relaxed">
                <li>
                  <strong className="text-[#0c264d]">Primary Focus:</strong> Present- and future-oriented problem-solving around routines, executive functioning, career transitions, accommodations, and daily energy pacing.
                </li>
                <li>
                  <strong className="text-[#0c264d]">Credentials &amp; Oversight:</strong> Coaching is generally an unregulated field; reputable coaches hold specialized training (such as ICF or neurodiversity coaching certifications) or lived autistic peer expertise.
                </li>
                <li>
                  <strong className="text-[#0c264d]">What It Does Not Cover:</strong> Does not diagnose conditions, prescribe medication, or provide clinical treatment for severe depression, trauma, or acute crisis.
                </li>
                <li>
                  <strong className="text-[#0c264d]">Typical Format:</strong> Flexible video or in-person sessions with optional between-session accountability check-ins and customizable tools.
                </li>
              </ul>
            </div>

            {/* Right Column: Licensed Clinical Therapy */}
            <div className="p-6 border-t-4 border-[#ffd166] min-w-0">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4 pb-2 border-b border-gray-100">
                <h3 className="text-[#0c264d] font-bold text-base">
                  Licensed Clinical Therapy
                </h3>
                <span className="bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                  Clinical Care
                </span>
              </div>
              <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2.5 leading-relaxed">
                <li>
                  <strong className="text-[#0c264d]">Primary Focus:</strong> Treating co-occurring mental health conditions—including anxiety, depression, PTSD, OCD, and complex trauma—while supporting emotional healing.
                </li>
                <li>
                  <strong className="text-[#0c264d]">Credentials &amp; Oversight:</strong> Delivered by state-licensed clinicians (psychologists, LCSWs, LPCs, LMFTs) bound by professional ethics boards and healthcare privacy laws.
                </li>
                <li>
                  <strong className="text-[#0c264d]">Clinical Documentation:</strong> Licensed providers can often write formal accommodation letters for college disability offices or workplace ADA requests when documentation is needed.
                </li>
                <li>
                  <strong className="text-[#0c264d]">Working Together:</strong> Many adults pair a licensed autism-informed therapist for emotional health with a coach or VR specialist for day-to-day execution.
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bare Open High-Contrast Icon Callout — Autistic Burnout & Pacing */}
        <div className="max-w-5xl mx-auto bg-white p-5 rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
          <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#576d8e]"></div>
          <div className="pl-2 flex flex-col sm:flex-row items-start gap-4">
            <BatteryCharging
              className="w-6 h-6 text-[#576d8e] shrink-0 mt-0.5"
              color="#576d8e"
              strokeWidth={2.25}
            />
            <div className="flex-1">
              <h3 className="text-[#0c264d] font-bold text-base mb-1">
                Preventing &amp; Recovering From Autistic Burnout
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed">
                Community-partnered research defines autistic burnout as chronic, pervasive exhaustion accompanied by loss of skills and heightened sensory sensitivity—typically driven by prolonged masking and life demands that consistently outstrip available supports.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup> Affirming lifespan coaching prioritizes demand reduction, unmasking safety, and intentional sensory recovery rather than pushing productivity habits that deepen exhaustion.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION 4: VETTING COACHES & ACCESS PATHWAYS (Canva Slate Outer Card — Architectural Bento)
      ========================================== */}
      <section className="bg-[#576d8e]/20 border-2 border-[#576d8e] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Choosing an Affirming Coach &amp; Navigating Access
        </h2>

        <ImageWithFallback
          src="/images/autism/autism-support-lifespan-coaching-provider.webp"
          alt="Illustration showing a supportive adult coaching check-in and accessible community funding resources"
          className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#576d8e]"
        />

        <p className="text-sm text-slate-700 leading-relaxed text-center mb-6 max-w-3xl mx-auto">
          Because coaching is not uniformly licensed like medicine or psychotherapy, taking a few minutes to vet training, scope boundaries, and funding options protects both your budget and your wellbeing.
        </p>

        <div className="max-w-5xl mx-auto space-y-4">
          {/* High-Contrast Slate Spotlight Band */}
          <div className="bg-[#576d8e] text-white rounded-xl px-5 py-3.5 shadow-sm flex flex-wrap items-center justify-between gap-3">
            <h3 className="font-bold text-base text-white">
              Vetting Lifespan &amp; Coaching Supports
            </h3>
            <span className="bg-[#ffd166] text-[#0c264d] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
              Adult Checklist
            </span>
          </div>

          {/* Architectural Bento 2-Column Tiles with #f4f4f4 Header Drawers */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Tile 1 */}
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex flex-col">
              <div className="bg-[#f4f4f4] px-5 py-3 border-b border-gray-200 flex items-center justify-between gap-2">
                <span className="text-xs uppercase tracking-wider font-bold text-[#0c264d]">
                  Green Flags
                </span>
                <span className="bg-[#576d8e] text-[#ffd166] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                  Affirming
                </span>
              </div>
              <div className="p-5 flex-1">
                <h3 className="text-[#0c264d] font-bold text-base mb-2">
                  Signs of a Great Coach
                </h3>
                <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed">
                  <li>Respects autistic communication styles—including camera-off video calls, written agendas, or chat-based check-ins</li>
                  <li>Collaborates on realistic, shame-free adjustments whenever a routine stops working</li>
                  <li>Maintains clear ethical boundaries and refers promptly to licensed clinicians when clinical trauma or crisis arises</li>
                </ul>
              </div>
            </div>

            {/* Tile 2 */}
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex flex-col">
              <div className="bg-[#f4f4f4] px-5 py-3 border-b border-gray-200 flex items-center justify-between gap-2">
                <span className="text-xs uppercase tracking-wider font-bold text-[#0c264d]">
                  Watch Carefully
                </span>
                <span className="bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                  Red Flags
                </span>
              </div>
              <div className="p-5 flex-1">
                <h3 className="text-[#0c264d] font-bold text-base mb-2">
                  Warning Signs to Avoid
                </h3>
                <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed">
                  <li>High-pressure sales funnels, rigid multi-thousand-dollar contracts, or claims to &ldquo;fix&rdquo; executive dysfunction permanently</li>
                  <li>Practicing unlicensed trauma therapy or advising clients to stop prescribed medications</li>
                  <li>Pushing hustle-culture productivity or masking norms while dismissing sensory limits as excuses</li>
                </ul>
              </div>
            </div>

            {/* Tile 3 */}
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex flex-col">
              <div className="bg-[#f4f4f4] px-5 py-3 border-b border-gray-200 flex items-center justify-between gap-2">
                <span className="text-xs uppercase tracking-wider font-bold text-[#0c264d]">
                  Ask First
                </span>
                <span className="bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                  Vetting
                </span>
              </div>
              <div className="p-5 flex-1">
                <h3 className="text-[#0c264d] font-bold text-base mb-2">
                  Questions for a Discovery Call
                </h3>
                <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed">
                  <li>What training or lived experience do you have working specifically with autistic or AuDHD clients?</li>
                  <li>How do you structure sessions, written recaps, and cancellation policies if burnout flares up?</li>
                  <li>What happens if a tool or routine we try does not fit my energy or sensory needs?</li>
                </ul>
              </div>
            </div>

            {/* Tile 4 */}
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex flex-col">
              <div className="bg-[#f4f4f4] px-5 py-3 border-b border-gray-200 flex items-center justify-between gap-2">
                <span className="text-xs uppercase tracking-wider font-bold text-[#0c264d]">
                  Funding &amp; Access
                </span>
                <span className="bg-[#576d8e] text-[#ffd166] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                  Pathways
                </span>
              </div>
              <div className="p-5 flex-1">
                <h3 className="text-[#0c264d] font-bold text-base mb-2">
                  Ways People Fund Lifespan Supports
                </h3>
                <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed">
                  <li>State Vocational Rehabilitation (VR) agencies often fund job coaching, career training, and workplace accommodations at little or no cost for eligible individuals</li>
                  <li>College disability offices, regional Centers for Independent Living (CILs), and Medicaid Home and Community-Based Services (HCBS) waivers may cover transition, independent living, or recreation supports</li>
                  <li>Private coaches typically bill out-of-pocket, though some offer sliding-scale fees or group coaching cohorts; employer neurodiversity benefits sometimes reimburse workplace coaching</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Full-Width Foundation Tile — Clean Rounded-Square Gold Badge (Explicit Navy Icon + Framing) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
            <div className="w-10 h-10 rounded-lg bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 flex items-center justify-center shrink-0 shadow-sm mt-0.5">
              <Sparkles className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
            </div>
            <div className="pr-2 flex-1">
              <h3 className="text-[#0c264d] font-bold text-base mb-1">
                Needing Support in Adulthood Is Not Failure
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed">
                Interdependence is normal for every human being. Using a coach, job specialist, visual workflow, or community support system does not diminish independence—it frees up finite nervous-system energy for the work, relationships, and passions that make life deeply worthwhile.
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

        {/* CITED STUDIES: GREEN */}
        <div className="mb-6">
          <h4 className="text-sm uppercase tracking-wider text-[#10b981] font-bold mb-3 border-b border-[#10b981] border-opacity-20 pb-1">
            Cited Studies &amp; Statistics
          </h4>
          <div className="text-xs space-y-3 text-slate-600 leading-relaxed" style={{ textIndent: 0 }}>
            <p>1. Wehman, P., et al. (2020). Competitive Employment for Transition-Aged Youth with Significant Impact from Autism: A Multi-site Randomized Clinical Trial. <i>Journal of Autism and Developmental Disorders</i>, 50, 1882–1897.</p>
            <p>2. Toudal, M. (2024). <i>Energy Accounting: Stress Management and Mental Health Monitoring</i>. Jessica Kingsley Publishers.</p>
            <p>3. Raymaker, D. M., et al. (2020). &ldquo;Having All of Your Internal Resources Exhausted Beyond Measure and Being Left with No Clean-Up Crew&rdquo;: Defining Autistic Burnout. <i>Autism in Adulthood</i>.</p>
          </div>
        </div>

        {/* BACKGROUND SOURCES: CYAN */}
        <div>
          <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
            Background Sources
          </h4>
          <ul className="list-none text-xs space-y-3 text-slate-600 leading-relaxed p-0 m-0" style={{ textIndent: 0 }}>
            <li>Job Accommodation Network (JAN). <i>Accommodation and Compliance Series: Employees with Autism Spectrum Disorder</i>.</li>
            <li>Autistic Self Advocacy Network (ASAN). <i>Navigating Healthcare and Therapy Options</i>.</li>
            <li>American Therapeutic Recreation Association (ATRA). <i>About Recreational Therapy</i>.</li>
          </ul>
        </div>
      </div>
    </article>
  );
}