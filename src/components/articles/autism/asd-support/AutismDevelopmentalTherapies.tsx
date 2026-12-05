import { ImageWithFallback } from '../../../figma/ImageWithFallback';
import {
  HeartHandshake,
  Compass,
  Sparkles,
  Activity,
  Users,
} from 'lucide-react';

interface AutismDevelopmentalTherapiesProps {
  setCurrentArticle?: (article: string) => void;
}

const developmentalModels = [
  {
    name: 'DIR/Floortime',
    tag: 'Play-Led',
    subtitle: 'Developmental, Individual-Differences, Relationship-Based',
    citation: '2',
    stripe: 'bg-[#0A9DC4]',
    tagClass: 'bg-[#0A9DC4] text-white',
    summary:
      'Developed by Stanley Greenspan and Serena Wieder, DIR/Floortime maps six core functional emotional developmental capacities—from shared attention and calm regulation to two-way communication and abstract thinking. Practitioners and caregivers literally get on the floor, join the child’s chosen play, and gently expand back-and-forth "circles of communication" while honoring each individual’s unique sensory and motor profile.',
    highlights: [
      'Prioritizes emotional connection and sensory regulation before higher-level cognitive demands',
      'Uses the individual’s own special interests and play themes as the natural engine for engagement',
      'Heavily involves parents and caregivers so co-regulation carries into everyday family life',
    ],
  },
  {
    name: 'Relationship Development Intervention (RDI)',
    tag: 'Family-Guided',
    subtitle: 'Caregiver-Led Guided Participation',
    citation: '3',
    stripe: 'bg-[#ffd166]',
    tagClass: 'bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/20',
    summary:
      'Created by Steven Gutstein, RDI focuses on building "dynamic intelligence"—the flexible thinking used to navigate uncertainty, share perspectives, and collaborate with others—rather than memorizing rigid social scripts. Certified consultants typically coach parents directly so caregivers become the primary guides in calm, low-pressure daily routines.',
    highlights: [
      'Emphasizes caregiver pacing, slowed communication, and authentic joint problem-solving',
      'Reduces prompt dependency by leaving space for the individual to notice, reflect, and respond',
      'Centers on gradual resilience and shared enjoyment across real-world home activities',
    ],
  },
  {
    name: 'The SCERTS Model',
    tag: 'Team-Based',
    subtitle: 'Social Communication, Emotional Regulation & Transactional Support',
    citation: '4',
    stripe: 'bg-[#0A9DC4]',
    tagClass: 'bg-[#0A9DC4] text-white',
    summary:
      'Developed by Barry Prizant, Amy Wetherby, Emily Rubin, and Amy Laurent, SCERTS is a comprehensive team framework uniting families, teachers, SLPs, and OTs around three interconnected priorities. Crucially, "Transactional Support" places equal responsibility on the environment and communication partners—not just the autistic person—to adapt and provide visual, sensory, and AAC supports.',
    highlights: [
      'Treats emotional regulation as the essential foundation for meaningful communication and learning',
      'Explicitly integrates AAC, echolalia, gestures, and multimodal communication from the start',
      'Coordinates consistent accommodations across home, clinic, and school IEP teams',
    ],
  },
  {
    name: 'Affirming Play Therapy',
    tag: 'Child-Centered',
    subtitle: 'Neurodiversity-Informed & Child-Centered Play Models',
    citation: '5',
    stripe: 'bg-[#ffd166]',
    tagClass: 'bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/20',
    summary:
      'Grounded in frameworks such as Child-Centered Play Therapy (CCPT) and Synergetic Play Therapy, affirming play therapists treat play as a child’s natural language for processing emotions, sensory stress, and trauma. Rather than correcting how an autistic child plays—such as lining up toys, scripting scenes, or repeating favorite sequences—therapists validate autistic play styles as meaningful self-expression.',
    highlights: [
      'Builds deep psychological safety, autonomy, and self-trust without behavioral compliance demands',
      'Supports emotional processing for children who find talk-heavy therapy overwhelming or inaccessible',
      'Respects solitary, parallel, and repetitive play as valid avenues for regulation and connection',
    ],
  },
];

export function AutismDevelopmentalTherapies({
  setCurrentArticle,
}: AutismDevelopmentalTherapiesProps) {
  return (
    <article className="space-y-8 text-[#0c264d] font-spartan max-w-full w-full min-w-0">
      {/* ===== PAGE HEADER ===== */}
      <div className="pb-6 border-b-4 border-[#0c264d] mb-10 mt-6 flex flex-col md:flex-row md:items-start justify-between gap-6">
        <h1 className="text-3xl font-normal text-[#0c264d]">
          Developmental &amp; Relationship-Based Therapies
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
          SECTION 1: CORE PHILOSOPHY & PILLARS (Gold Outer Card)
      ========================================== */}
      <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          What Are Developmental &amp; Relationship-Based Therapies?
        </h2>

        <ImageWithFallback
          src="/images/autism/autism-support-developmental-overview.webp"
          alt="Illustration showing warm shared play and connection between a caregiver and child"
          className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#ffd166]"
        />

        <p className="text-sm text-slate-700 leading-relaxed text-center mb-8 max-w-3xl mx-auto">
          Developmental, child-led models—such as DIR/Floortime, Relationship Development Intervention (RDI), SCERTS, and affirming play therapy—center on emotional co-regulation, shared joy, and authentic connection rather than behavioral compliance. By following the individual&apos;s lead and natural interests, these frameworks support communication, sensory regulation, and flexible problem-solving at the person&apos;s own developmental pace.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup>
        </p>

        {/* Wide Horizontal Feature Blocks — Smaller Double-Ring Badges (Dark Cyan + Gold) */}
        <div className="max-w-5xl mx-auto space-y-4">
          {/* Pillar 1: Standard Badge (Dark Cyan + Gold) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
            <div className="w-10 h-10 rounded-full bg-[#0A9DC4] text-white flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166] mt-0.5">
              <HeartHandshake className="w-5 h-5 text-white" color="#ffffff" strokeWidth={2.25} />
            </div>
            <div className="pr-2 flex-1">
              <h3 className="text-[#0c264d] font-bold text-base mb-1">
                Emotional Co-Regulation First
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed">
                Learning and communication flourish when a nervous system feels safe. Instead of pushing through distress to finish a task, practitioners prioritize calm connection, trusting that a regulated, supported person is far better positioned to explore new skills.
              </p>
            </div>
          </div>

          {/* Pillar 2: Inverted Twin Badge (Gold + Dark Cyan) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
            <div className="w-10 h-10 rounded-full bg-[#ffd166] text-[#0c264d] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0A9DC4] mt-0.5">
              <Compass className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
            </div>
            <div className="pr-2 flex-1">
              <h3 className="text-[#0c264d] font-bold text-base mb-1">
                Following the Individual&apos;s Lead
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed">
                Special interests, favorite textures, repetitive motions, and preferred topics are treated as bridges rather than distractions. Joining what genuinely excites the individual builds intrinsic motivation without relying on external rewards or compliance drills.
              </p>
            </div>
          </div>

          {/* Pillar 3: Standard Badge (Dark Cyan + Gold) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
            <div className="w-10 h-10 rounded-full bg-[#0A9DC4] text-white flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166] mt-0.5">
              <Sparkles className="w-5 h-5 text-white" color="#ffffff" strokeWidth={2.25} />
            </div>
            <div className="pr-2 flex-1">
              <h3 className="text-[#0c264d] font-bold text-base mb-1">
                Shared Joy &amp; Authentic Communication
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed">
                Communication is supported in every form—spoken words, AAC devices, gestures, vocalizations, echolalia, and shared movement. Sessions aim for genuine back-and-forth delight and self-advocacy rather than rehearsed, adult-directed scripts.
              </p>
            </div>
          </div>

          {/* Pillar 4: Inverted Twin Badge (Gold + Dark Cyan) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
            <div className="w-10 h-10 rounded-full bg-[#ffd166] text-[#0c264d] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0A9DC4] mt-0.5">
              <Activity className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
            </div>
            <div className="pr-2 flex-1">
              <h3 className="text-[#0c264d] font-bold text-base mb-1">
                Honoring Sensory &amp; Developmental Pacing
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed">
                Autistic development is often uneven rather than linear. Developmental models account for sensory processing differences, motor planning, and fatigue so growth unfolds sustainably without triggering masking or burnout.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION 2: MAJOR DEVELOPMENTAL FRAMEWORKS (Dark Cyan Outer Card — Split-Rail Dossier)
      ========================================== */}
      <section className="bg-[#0A9DC4]/15 border-2 border-[#0A9DC4] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Major Developmental Frameworks
        </h2>

        <ImageWithFallback
          src="/images/autism/autism-support-developmental-models.webp"
          alt="Diagrammatic illustration representing interconnected developmental therapy frameworks"
          className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#0A9DC4]"
        />

        <p className="text-sm text-slate-700 leading-relaxed text-center mb-8 max-w-3xl mx-auto">
          While these approaches share a commitment to relationships and autonomy, each offers a distinct structure for clinicians, educators, and families. Many affirming teams blend elements from more than one model to match an individual&apos;s goals.
        </p>

        {/* Icon-Free Split-Rail Dossier (4 / 8 Layout with Non-Overflowing Concise Pills) */}
        <div className="max-w-5xl mx-auto space-y-4">
          {developmentalModels.map((model) => (
            <div
              key={model.name}
              className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-gray-200"
            >
              <div className={`absolute left-0 top-0 bottom-0 w-1.5 ${model.stripe}`}></div>
              <div className="lg:col-span-4 min-w-0 bg-[#f4f4f4]/70 p-5 pl-6 flex flex-col justify-center gap-2">
                <span
                  className={`${model.tagClass} text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0 self-start`}
                >
                  {model.tag}
                </span>
                <h3 className="text-[#0c264d] font-bold text-base">
                  {model.name}
                  <sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">
                    {model.citation}
                  </sup>
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">{model.subtitle}</p>
              </div>
              <div className="lg:col-span-8 min-w-0 p-5 space-y-3">
                <p className="text-sm text-slate-700 leading-relaxed">{model.summary}</p>
                <ul className="list-disc ml-5 text-xs text-slate-700 space-y-1.5 leading-relaxed">
                  {model.highlights.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ==========================================
          SECTION 3: CONNECTION OVER COMPLIANCE (Gold Outer Card — Broadsheet Monograph)
      ========================================== */}
      <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Connection Over Compliance: How It Differs
        </h2>

        <ImageWithFallback
          src="/images/autism/autism-support-developmental-comparison.webp"
          alt="Visual contrast between rigid checklist compliance and open collaborative connection"
          className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#ffd166]"
        />

        <p className="text-sm text-slate-700 leading-relaxed text-center mb-8 max-w-3xl mx-auto">
          Families exploring autism therapies often compare pure developmental frameworks with traditional behavioral approaches. Understanding how each defines progress helps clarify which philosophy aligns with your values and day-to-day priorities.
        </p>

        {/* Broadsheet Monograph 2-Column Comparison Ledger */}
        <div className="max-w-5xl mx-auto bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden mb-5">
          <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-gray-200">
            {/* Left Column: Traditional Compliance-Focused */}
            <div className="p-6 border-t-4 border-[#0A9DC4] min-w-0">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4 pb-2 border-b border-gray-100">
                <h3 className="text-[#0c264d] font-bold text-base">
                  Traditional Compliance-Focused Models
                </h3>
                <span className="bg-[#0A9DC4] text-white text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                  Behavior-First
                </span>
              </div>
              <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2.5 leading-relaxed">
                <li>
                  <strong className="text-[#0c264d]">Goal Orientation:</strong> Historically focused on outward observable behaviors, adult-directed tasks, and reducing visible autistic traits.
                </li>
                <li>
                  <strong className="text-[#0c264d]">Motivation:</strong> Often relies on external reinforcers (tokens, edibles, or withheld preferred items) to prompt specific responses.
                </li>
                <li>
                  <strong className="text-[#0c264d]">View of Distress:</strong> May interpret meltdowns, shutdowns, or avoidance primarily as task-escape behavior to be managed or ignored.
                </li>
                <li>
                  <strong className="text-[#0c264d]">Session Structure:</strong> Frequently therapist-led with pre-set trials, though modern NDBIs have moved closer to naturalistic play.
                </li>
              </ul>
            </div>

            {/* Right Column: Developmental & Relationship-Based */}
            <div className="p-6 border-t-4 border-[#ffd166] min-w-0">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4 pb-2 border-b border-gray-100">
                <h3 className="text-[#0c264d] font-bold text-base">
                  Developmental &amp; Relationship-Based Models
                </h3>
                <span className="bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/20 text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                  Connection-First
                </span>
              </div>
              <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2.5 leading-relaxed">
                <li>
                  <strong className="text-[#0c264d]">Goal Orientation:</strong> Focuses on internal emotional safety, self-advocacy, genuine social connection, and functional problem-solving.
                </li>
                <li>
                  <strong className="text-[#0c264d]">Motivation:</strong> Builds on intrinsic curiosity, shared joy, and meaningful relationships rather than contingent external rewards.
                </li>
                <li>
                  <strong className="text-[#0c264d]">View of Distress:</strong> Treats overwhelm or refusal as vital communication signaling sensory overload, pain, fatigue, or mismatched demands.
                </li>
                <li>
                  <strong className="text-[#0c264d]">Session Structure:</strong> Child- or client-led, flexible, and responsive to moment-to-moment energy, sensory needs, and communication cues.
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bare Open High-Contrast Icon Callout — Research Context & Lifespan Fit */}
        <div className="max-w-5xl mx-auto bg-white p-5 rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
          <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
          <div className="pl-2 flex flex-col sm:flex-row items-start gap-4">
            <Users
              className="w-6 h-6 text-[#0A9DC4] shrink-0 mt-0.5"
              color="#0A9DC4"
              strokeWidth={2.25}
            />
            <div className="flex-1">
              <h3 className="text-[#0c264d] font-bold text-base mb-1">
                Evidence Base &amp; Who Benefits Across the Lifespan
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed">
                Large-scale meta-analyses such as Project AIM have found promising evidence supporting developmental interventions—particularly for social communication and caregiver-child engagement—though individual frameworks vary in the size of their formal clinical trial base.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">6</sup> Because developmental models do not require spoken speech or tabletop compliance, they are often well-suited for young children, nonspeaking or minimally speaking individuals using AAC, and children with high sensory or trauma sensitivity; adapted relationship-based principles also support teens and adults rebuilding trust, boundaries, and self-regulation.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION 4: CHOOSING AN AFFIRMING PROVIDER (Dark Cyan Outer Card — 3D Accent Cards)
      ========================================== */}
      <section className="bg-[#0A9DC4]/15 border-2 border-[#0A9DC4] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Finding an Affirming Provider &amp; Practical Considerations
        </h2>

        <ImageWithFallback
          src="/images/autism/autism-support-developmental-provider.webp"
          alt="Illustration of a collaborative meeting between parents and a neurodiversity-affirming therapist"
          className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#0A9DC4]"
        />

        <p className="text-sm text-slate-700 leading-relaxed text-center mb-6 max-w-3xl mx-auto">
          Because developmental models emphasize partnership over rigid manuals, the quality of the relationship with your provider matters tremendously. Use these checkpoints to evaluate fit, plan realistic logistics, and spot affirming care.
        </p>

        <div className="max-w-5xl mx-auto space-y-4">
          {/* High-Contrast Header Band (Dark Cyan + Warm Gold Pill) */}
          <div className="bg-[#0A9DC4] text-white rounded-xl px-5 py-3.5 shadow-sm flex flex-wrap items-center justify-between gap-3">
            <h3 className="font-bold text-base text-white">
              Evaluating Developmental Therapy Fit
            </h3>
            <span className="bg-[#ffd166] text-[#0c264d] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
              Caregiver Checklist
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Card 1: Dark Cyan Stripe */}
            <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
              <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
              <div className="pl-2">
                <h3 className="text-[#0c264d] font-bold text-base mb-2 border-b border-gray-100 pb-1">
                  Signs of Affirming Practice
                </h3>
                <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed">
                  <li>Welcomes caregivers into sessions and coaches them transparently without hidden doors</li>
                  <li>Honors harmless stimming, movement breaks, and all forms of communication including AAC</li>
                  <li>Respects &ldquo;no&rdquo; and bodily autonomy, adjusting play immediately when sensory overload appears</li>
                  <li>Measures progress by joy, trust, self-advocacy, and emotional safety—not just compliance</li>
                </ul>
              </div>
            </div>

            {/* Card 2: Gold Stripe */}
            <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
              <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
              <div className="pl-2">
                <h3 className="text-[#0c264d] font-bold text-base mb-2 border-b border-gray-100 pb-1">
                  Questions to Ask a Provider
                </h3>
                <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed">
                  <li>How do you respond if my child is dysregulated, tired, or refuses an activity?</li>
                  <li>What specific certifications or training do you hold in DIR/Floortime, RDI, SCERTS, or play therapy?</li>
                  <li>How do you collaborate with our OT, speech therapist, or school IEP team?</li>
                  <li>How will you involve our family in setting goals that reflect our child&apos;s strengths and comfort?</li>
                </ul>
              </div>
            </div>

            {/* Card 3: Gold Stripe */}
            <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
              <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
              <div className="pl-2">
                <h3 className="text-[#0c264d] font-bold text-base mb-2 border-b border-gray-100 pb-1">
                  Red Flags to Watch For
                </h3>
                <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed">
                  <li>Marketing &ldquo;play-based&rdquo; therapy while still withholding favorite toys to force eye contact or speech</li>
                  <li>Pressuring children to imitate neurotypical play scripts instead of joining their actual play</li>
                  <li>Excluding parents from observing sessions or dismissing caregiver instincts about distress</li>
                  <li>Promising that intensive hours will make a child &ldquo;indistinguishable from peers&rdquo;</li>
                </ul>
              </div>
            </div>

            {/* Card 4: Dark Cyan Stripe */}
            <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
              <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
              <div className="pl-2">
                <h3 className="text-[#0c264d] font-bold text-base mb-2 border-b border-gray-100 pb-1">
                  Access, Coverage &amp; Blending Supports
                </h3>
                <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed">
                  <li>Insurance coverage varies widely by region and plan; developmental work is often billed through licensed OT, SLP, or mental health providers trained in DIR or SCERTS</li>
                  <li>Caregiver-coaching formats generally require active parent time at home, which can reduce total clinic hours and prevent child burnout</li>
                  <li>Developmental models pair naturally with sensory-informed OT, AAC-focused Speech Therapy, and affirming school accommodations</li>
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
            <p>1. Leadbitter, K., et al. (2021). Autistic Self-Advocacy and the Neurodiversity Movement: Implications for Autism Early Intervention Research and Practice. <i>Frontiers in Psychology</i>.</p>
            <p>2. Greenspan, S. I., &amp; Wieder, S. (2006). <i>Engaging Autism: Using the Floortime Approach to Help Children Relate, Communicate, and Think</i>. Da Capo Lifelong Books.</p>
            <p>3. Gutstein, S. E., &amp; Sheely, R. K. (2002). <i>Relationship Development Intervention with Young Children: Social and Emotional Development Activities for Asperger Syndrome, Autism, PDD and NLD</i>. Jessica Kingsley Publishers.</p>
            <p>4. Prizant, B. M., Wetherby, A. M., Rubin, E., Laurent, A. C., &amp; Rydell, P. J. (2006). <i>The SCERTS Model: A Comprehensive Educational Approach for Children with Autism Spectrum Disorders</i>. Paul H. Brookes Publishing.</p>
            <p>5. Landreth, G. L. (2012). <i>Play Therapy: The Art of the Relationship</i> (3rd ed.). Routledge.</p>
            <p>6. Sandbank, M., et al. (2020). Project AIM: Autism intervention meta-analysis for studies of young children. <i>Psychological Bulletin</i>.</p>
          </div>
        </div>

        {/* BACKGROUND SOURCES: CYAN */}
        <div>
          <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
            Background Sources
          </h4>
          <ul className="list-none text-xs space-y-3 text-slate-600 leading-relaxed p-0 m-0" style={{ textIndent: 0 }}>
            <li>Interdisciplinary Council on Development and Learning (ICDL). <i>DIRFloortime Overview and Core Principles</i>.</li>
            <li>Prizant, B. M., &amp; Fields-Meyer, T. (2015). <i>Uniquely Human: A Different Way of Seeing Autism</i>. Simon &amp; Schuster.</li>
            <li>Autistic Self Advocacy Network (ASAN). <i>Navigating Healthcare and Therapy Options</i>.</li>
          </ul>
        </div>
      </div>
    </article>
  );
}