import { ImageWithFallback } from '../../../figma/ImageWithFallback';
import {
  GraduationCap,
  BatteryCharging,
  Users,
  Heart,
  Brain,
  Wallet,
  Compass,
} from 'lucide-react';

interface FamilyPrinciplesContentProps {
  setCurrentArticle?: (article: string) => void;
}

const corePrinciples = [
  {
    label: 'Presume Competence',
    sup: '6',
    desc: 'Assume understanding, curiosity, and potential to learn—even when reliable speech or motor control is not immediately visible.',
  },
  {
    label: 'Respect Autonomy',
    sup: '6',
    desc: 'Honor meaningful daily choices, bodily boundaries, and a person’s right to say "no" across therapy, school, and home routines.',
  },
  {
    label: 'Focus on Quality of Life',
    sup: '',
    desc: 'Measure progress by emotional safety, comfort, and daily fulfillment rather than outward compliance or neurotypical appearance.',
  },
  {
    label: 'Build on Strengths',
    sup: '',
    desc: 'Use passionate special interests and natural pattern-recognition strengths as bridges for connection, learning, and confidence.',
  },
  {
    label: 'Accept Autistic Ways of Being',
    sup: '',
    desc: 'Welcome harmless self-regulatory stimming, comfort objects, and natural eye-contact differences rather than trying to extinguish them.',
  },
  {
    label: 'Listen to Autistic Voices',
    sup: '6',
    desc: 'Center the lived expertise of autistic youth and adults when selecting goals, accommodations, and support models.',
  },
  {
    label: 'Teach to the Individual',
    sup: '',
    desc: 'Tailor pacing, visuals, and instruction to each person’s unique sensory and cognitive profile instead of applying one-size-fits-all scripts.',
  },
  {
    label: 'Support Multimodal Communication',
    sup: '',
    desc: 'Treat speech, AAC devices, typing, sign, pictures, and scripting as equally valid ways to share thoughts and needs.',
  },
  {
    label: 'Create Sensory-Friendly Environments',
    sup: '',
    desc: 'Modify harsh lighting, noise, and unpredictable transitions rather than expecting the autistic person to absorb constant sensory strain.',
  },
  {
    label: 'Promote Authentic Inclusion',
    sup: '6',
    desc: 'Support welcoming participation in classrooms, recreation, and community life without requiring masking as the price of admission.',
  },
];

export function FamilyPrinciplesContent({ setCurrentArticle }: FamilyPrinciplesContentProps) {
  return (
    <article className="space-y-8 text-[#0c264d] font-spartan max-w-full w-full min-w-0">
      {/* ==========================================
          SECTION 1: FAMILY SUPPORT & PRACTICAL RESOURCES (Dark Cyan #0A9DC4 + Navy #0c264d)
      ========================================== */}
      <section className="bg-[#0A9DC4]/15 border-2 border-[#0A9DC4] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Family Support &amp; Practical Resources
        </h2>

        <ImageWithFallback
          src="/images/autism/autism-support-FPtab-3shoulders.webp"
          alt="Three family members with arms around shoulders showing family support"
          className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#0A9DC4]"
        />

        <p className="text-sm text-slate-700 leading-relaxed text-left mb-8 max-w-3xl mx-auto">
          Supporting an autistic loved one shapes daily rhythms across the entire household. Research shows that caregiver strain rarely comes from neurodivergence alone—it builds when families are left to navigate fragmented school, medical, and insurance systems without practical backing.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup> Building a sustainable support network helps parents, caregivers, and siblings thrive alongside their autistic family member.
        </p>

        <h3 className="text-[#0c264d] font-bold mb-5 text-lg text-center">
          Core Family Support Pillars
        </h3>

        {/* 6 Feature Cards — Mixing Smaller Double-Ring Circles & Clean Rounded Squares (Alternating Standard & Inverted Twins) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-5xl mx-auto">
          {/* Card 1: Standard Double-Ring Circle (Navy + Dark Cyan Ring) */}
          <div className="p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden flex flex-col">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="flex items-center gap-3.5 mb-3 pr-2">
              <div className="w-10 h-10 rounded-full bg-[#0c264d] text-white flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0A9DC4]">
                <GraduationCap className="w-5 h-5 text-white" color="#ffffff" strokeWidth={2.25} />
              </div>
              <h4 className="text-[#0c264d] font-bold text-base leading-snug">
                Responsive Caregiver Coaching
              </h4>
            </div>
            <p className="text-xs text-slate-700 leading-relaxed text-left pr-2">
              Evidence-based parent-mediated programs—including structured caregiver training and synchrony-focused models such as <strong>PACT</strong>—help families read sensory cues, adapt adult communication pacing, and co-regulate through daily transitions.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3, 4</sup>
            </p>
          </div>

          {/* Card 2: Inverted Twin Double-Ring Circle (Dark Cyan + Navy Ring) */}
          <div className="p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden flex flex-col">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
            <div className="flex items-center gap-3.5 mb-3 pr-2">
              <div className="w-10 h-10 rounded-full bg-[#0A9DC4] text-white flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0c264d]">
                <BatteryCharging className="w-5 h-5 text-white" color="#ffffff" strokeWidth={2.25} />
              </div>
              <h4 className="text-[#0c264d] font-bold text-base leading-snug">
                Respite Care &amp; Caregiver Renewal
              </h4>
            </div>
            <p className="text-xs text-slate-700 leading-relaxed text-left pr-2">
              Planned, short-term relief care—accessed through state <strong>Medicaid Home and Community-Based Services (HCBS) waivers</strong>, <strong>Lifespan Respite</strong> vouchers, or the <strong>ARCH National Respite Locator</strong>—gives caregivers essential time to rest before burnout sets in.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">5</sup>
            </p>
          </div>

          {/* Card 3: Inverted Twin Clean Rounded Square (Dark Cyan Fill, No Ring) */}
          <div className="p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden flex flex-col">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
            <div className="flex items-center gap-3.5 mb-3 pr-2">
              <div className="w-10 h-10 rounded-lg bg-[#0A9DC4] text-white flex items-center justify-center shrink-0 shadow-sm">
                <Users className="w-5 h-5 text-white" color="#ffffff" strokeWidth={2.25} />
              </div>
              <h4 className="text-[#0c264d] font-bold text-base leading-snug">
                Family &amp; Autistic-Led Peer Networks
              </h4>
            </div>
            <p className="text-xs text-slate-700 leading-relaxed text-left pr-2">
              Connecting through programs like <strong>Parent to Parent USA</strong>, local disability coalitions, and autistic-led family workshops pairs practical local tips (which dentists, camps, or evaluators truly accommodate) with lived neurodivergent insight.
            </p>
          </div>

          {/* Card 4: Standard Clean Rounded Square (Navy Fill, No Ring) */}
          <div className="p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden flex flex-col">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="flex items-center gap-3.5 mb-3 pr-2">
              <div className="w-10 h-10 rounded-lg bg-[#0c264d] text-white flex items-center justify-center shrink-0 shadow-sm">
                <Heart className="w-5 h-5 text-white" color="#ffffff" strokeWidth={2.25} />
              </div>
              <h4 className="text-[#0c264d] font-bold text-base leading-snug">
                Dedicated Sibling Support
              </h4>
            </div>
            <p className="text-xs text-slate-700 leading-relaxed text-left pr-2">
              Peer programs such as <strong>Sibshops</strong> (Sibling Support Project) give brothers and sisters a welcoming space to share honest feelings, understand sensory differences, and build pride without being pushed into an early caregiving role.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup>
            </p>
          </div>

          {/* Card 5: Standard Double-Ring Circle (Navy + Dark Cyan Ring) */}
          <div className="p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden flex flex-col">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="flex items-center gap-3.5 mb-3 pr-2">
              <div className="w-10 h-10 rounded-full bg-[#0c264d] text-white flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0A9DC4]">
                <Brain className="w-5 h-5 text-white" color="#ffffff" strokeWidth={2.25} />
              </div>
              <h4 className="text-[#0c264d] font-bold text-base leading-snug">
                Neurodiversity-Informed Counseling
              </h4>
            </div>
            <p className="text-xs text-slate-700 leading-relaxed text-left pr-2">
              Individual, couples, or family therapy with clinicians familiar with neurodivergent households helps caregivers process chronic advocacy fatigue, anxiety, or late-realized family neurodivergence without pathologizing their child.
            </p>
          </div>

          {/* Card 6: Inverted Twin Double-Ring Circle (Dark Cyan + Navy Ring) */}
          <div className="p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden flex flex-col">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
            <div className="flex items-center gap-3.5 mb-3 pr-2">
              <div className="w-10 h-10 rounded-full bg-[#0A9DC4] text-white flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0c264d]">
                <Wallet className="w-5 h-5 text-white" color="#ffffff" strokeWidth={2.25} />
              </div>
              <h4 className="text-[#0c264d] font-bold text-base leading-snug">
                Benefits &amp; Tax-Advantaged Planning
              </h4>
            </div>
            <p className="text-xs text-slate-700 leading-relaxed text-left pr-2">
              Key financial supports often include state developmental disability waivers (which frequently carry waitlists, making early application helpful), <strong>Supplemental Security Income (SSI)</strong>, tax-advantaged <strong>ABLE (529A) savings accounts</strong>, and medical/dependent-care tax deductions.
            </p>
          </div>
        </div>

        {/* Starter Navigation Strip — Bare Open High-Contrast Icon */}
        <div className="mt-5 max-w-5xl mx-auto bg-white p-5 rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
          <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
          <div className="pl-2 flex items-center gap-3 mb-2">
            <Compass
              className="w-6 h-6 text-[#0c264d] shrink-0"
              color="#0c264d"
              strokeWidth={2.25}
            />
            <h4 className="text-[#0c264d] font-bold text-base leading-snug">
              Where to Start Free in Every U.S. State: Parent Training &amp; Information Centers (PTIs)
            </h4>
          </div>
          <p className="pl-2 text-xs text-slate-700 leading-relaxed text-left">
            Every U.S. state and territory funds at least one free <strong>Parent Training and Information Center (PTI)</strong> under IDEA. Staffed largely by parents of children with disabilities, PTIs translate state-specific IEP rules, Medicaid waiver steps, and transition rights at no cost to families.
          </p>
        </div>
      </section>

      {/* ==========================================
          SECTION 2: SYSTEMS NAVIGATION & FAMILY ADVOCACY (Navy #0c264d — Strictly Icon-Free Architectural Bento)
      ========================================== */}
      <section className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Systems Navigation &amp; Family Advocacy
        </h2>

        <ImageWithFallback
          src="/images/autism/autism-support-family-advocacy-systems.webp"
          alt="Diagram showing four connected family advocacy arenas across school accommodations, medical care, community access, and adulthood transition planning"
          className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#0c264d]"
        />

        <p className="text-sm text-slate-700 leading-relaxed text-left mb-6 max-w-3xl mx-auto">
          Effective advocacy turns vague promises into clear, written accommodations across daily environments—and gradually evolves from speaking on a young child&apos;s behalf to partnering alongside an adolescent or adult&apos;s own self-advocacy.
        </p>

        <div className="max-w-5xl mx-auto space-y-4">
          {/* High-Contrast Navy Spotlight Band */}
          <div className="bg-[#0c264d] text-white rounded-xl px-5 py-3.5 shadow-sm flex flex-wrap items-center justify-between gap-3">
            <h3 className="font-bold text-base text-white">
              Four Key Advocacy Arenas Across the Lifespan
            </h3>
            <span className="bg-[#0A9DC4] text-white text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
              Practical Playbook
            </span>
          </div>

          {/* Icon-Free 2x2 Architectural Bento Tiles (Zero Inner Icons/Dots/Bullets) */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {/* Tile 1: School Advocacy (Navy Stripe) */}
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden flex flex-col">
              <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
              <div className="bg-[#f4f4f4] pl-6 pr-5 py-3 border-b border-gray-200 flex items-center justify-between gap-2">
                <span className="text-xs uppercase tracking-wider font-bold text-[#0c264d]">
                  School Advocacy
                </span>
                <span className="bg-[#0c264d] text-white text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                  IDEA &amp; Section 504
                </span>
              </div>
              <div className="pl-6 pr-5 py-5 flex-1">
                <h3 className="text-[#0c264d] font-bold text-base mb-2.5">
                  Educational Rights &amp; Written Accommodations
                </h3>
                <div className="space-y-2.5 text-xs text-slate-700 leading-relaxed text-left">
                  <p className="border-b border-gray-100 pb-2">
                    <strong className="text-[#0c264d]">Written Evaluation Requests:</strong> Submitting evaluation requests in writing (covering assistive communication/AAC, sensory/OT, and academic supports) starts formal statutory response timelines.
                  </p>
                  <p className="border-b border-gray-100 pb-2">
                    <strong className="text-[#0c264d]">Affirming IEP &amp; 504 Goals:</strong> Anchor plans in sensory breaks, visual schedules, executive scaffolding, and multimodal communication rather than forced eye contact or stim suppression.
                  </p>
                  <p>
                    <strong className="text-[#0c264d]">Documentation &amp; Backup:</strong> Maintain a dated log of emails and meeting notes, and reach out to state <strong>PTI</strong> or <strong>Protection &amp; Advocacy (P&amp;A)</strong> offices if agreed services stall.
                  </p>
                </div>
              </div>
            </div>

            {/* Tile 2: Medical Advocacy (Dark Cyan Stripe) */}
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden flex flex-col">
              <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
              <div className="bg-[#f4f4f4] pl-6 pr-5 py-3 border-b border-gray-200 flex items-center justify-between gap-2">
                <span className="text-xs uppercase tracking-wider font-bold text-[#0c264d]">
                  Medical Advocacy
                </span>
                <span className="bg-[#0A9DC4] text-white text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                  Clinical Access
                </span>
              </div>
              <div className="pl-6 pr-5 py-5 flex-1">
                <h3 className="text-[#0c264d] font-bold text-base mb-2.5">
                  Healthcare Visits &amp; Insurance Navigation
                </h3>
                <div className="space-y-2.5 text-xs text-slate-700 leading-relaxed text-left">
                  <p className="border-b border-gray-100 pb-2">
                    <strong className="text-[#0c264d]">Sensory Care Plans:</strong> Request first-morning appointments, quiet exam-room check-in instead of crowded lobbies, plain-language previews before touch, and written visit summaries.
                  </p>
                  <p className="border-b border-gray-100 pb-2">
                    <strong className="text-[#0c264d]">Guarding Against Diagnostic Overshadowing:</strong> Advocate so sudden behavior shifts, sleep loss, or irritability are checked for treatable GI, dental, ear, or sensory pain rather than dismissed.
                  </p>
                  <p>
                    <strong className="text-[#0c264d]">Insurance Case Management:</strong> Ask health plans for a dedicated complex-care or disability case manager and keep copies of medical-necessity letters tied to daily functional needs.
                  </p>
                </div>
              </div>
            </div>

            {/* Tile 3: Community Advocacy (Dark Cyan Stripe) */}
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden flex flex-col">
              <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
              <div className="bg-[#f4f4f4] pl-6 pr-5 py-3 border-b border-gray-200 flex items-center justify-between gap-2">
                <span className="text-xs uppercase tracking-wider font-bold text-[#0c264d]">
                  Community Advocacy
                </span>
                <span className="bg-[#0A9DC4] text-white text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                  ADA &amp; Inclusion
                </span>
              </div>
              <div className="pl-6 pr-5 py-5 flex-1">
                <h3 className="text-[#0c264d] font-bold text-base mb-2.5">
                  Recreation, Safety &amp; Public Spaces
                </h3>
                <div className="space-y-2.5 text-xs text-slate-700 leading-relaxed text-left">
                  <p className="border-b border-gray-100 pb-2">
                    <strong className="text-[#0c264d]">Reasonable Program Modifications:</strong> Under the <strong>Americans with Disabilities Act (ADA)</strong>, camps, libraries, and public recreation programs generally provide reasonable accommodations for sensory and communication access.
                  </p>
                  <p className="border-b border-gray-100 pb-2">
                    <strong className="text-[#0c264d]">One-Page Support Snapshots:</strong> Share a brief, strengths-first profile with coaches or program leaders outlining communication preferences, calming tools, and sensory triggers—co-written with the autistic person whenever possible.
                  </p>
                  <p>
                    <strong className="text-[#0c264d]">Affinity &amp; Low-Demand Spaces:</strong> Seek hobby clubs, sensory-friendly museum or theater hours, and neurodivergent peer activities where unmasked participation feels natural.
                  </p>
                </div>
              </div>
            </div>

            {/* Tile 4: Transition & Legal Planning (Navy Stripe) */}
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden flex flex-col">
              <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
              <div className="bg-[#f4f4f4] pl-6 pr-5 py-3 border-b border-gray-200 flex items-center justify-between gap-2">
                <span className="text-xs uppercase tracking-wider font-bold text-[#0c264d]">
                  Transition &amp; Legal
                </span>
                <span className="bg-[#0c264d] text-white text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                  Future Planning
                </span>
              </div>
              <div className="pl-6 pr-5 py-5 flex-1">
                <h3 className="text-[#0c264d] font-bold text-base mb-2.5">
                  Adulthood Transition &amp; Supported Decision-Making
                </h3>
                <div className="space-y-2.5 text-xs text-slate-700 leading-relaxed text-left">
                  <p className="border-b border-gray-100 pb-2">
                    <strong className="text-[#0c264d]">Early Transition Bridges:</strong> Begin formal school transition planning by age 14–16 (varying by state) and connect early with state <strong>Vocational Rehabilitation (VR)</strong> and college disability offices.
                  </p>
                  <p className="border-b border-gray-100 pb-2">
                    <strong className="text-[#0c264d]">Supported Decision-Making (SDM):</strong> Before age 18, explore formal SDM agreements, HIPAA releases, and powers of attorney that let trusted advisors assist with complex choices without stripping legal rights through unnecessary full guardianship.
                  </p>
                  <p>
                    <strong className="text-[#0c264d]">Benefit-Safe Savings:</strong> Coordinate <strong>ABLE accounts</strong> or <strong>Special Needs Trusts</strong> so family savings or gifts do not unintentionally disrupt Medicaid or SSI thresholds.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION 3: PRINCIPLES OF EFFECTIVE, RESPECTFUL SUPPORT (Dark Cyan #0A9DC4 — 2-Color Diamonds + Broadsheet Monograph Filter)
      ========================================== */}
      <section className="bg-[#0A9DC4]/15 border-2 border-[#0A9DC4] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Principles of Effective, Respectful Support
        </h2>

        <ImageWithFallback
          src="/images/autism/autism-support-family-affirming-principles.webp"
          alt="Conceptual illustration representing neurodiversity-affirming support pillars including presumed competence, autonomy, multimodal communication, and sensory-friendly environments"
          className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#0A9DC4]"
        />

        <p className="text-sm text-slate-700 leading-relaxed text-left mb-8 max-w-3xl mx-auto">
          Quality autism support is grounded in neurodiversity-affirming principles that respect autistic identity and bodily autonomy while providing concrete, practical assistance for daily challenges.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">6</sup>
        </p>

        <h3 className="text-[#0c264d] font-bold mb-5 text-lg text-center">
          Core Principles
        </h3>

        {/* 10 Enriched Principle Cards — Alternating 2-Color CSS Diamonds (Navy & Dark Cyan) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-5xl mx-auto mb-8">
          {corePrinciples.map((item, idx) => {
            const isDarkCyan =
              Math.floor(idx / 2) % 2 === 0 ? idx % 2 === 1 : idx % 2 === 0;
            return (
              <div
                key={item.label}
                className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm flex items-start gap-3"
              >
                <div
                  className={`w-2.5 h-2.5 rotate-45 mt-1.5 shrink-0 ${
                    isDarkCyan ? 'bg-[#0A9DC4]' : 'bg-[#0c264d]'
                  }`}
                ></div>
                <div className="min-w-0">
                  <h4 className="text-[#0c264d] font-bold text-sm mb-1 leading-snug">
                    {item.label}
                    {item.sup && (
                      <sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">
                        {item.sup}
                      </sup>
                    )}
                  </h4>
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Broadsheet Monograph Provider Vetting Sheet (High-Contrast Navy + Dark Cyan Framing) */}
        <div className="max-w-5xl mx-auto space-y-4">
          <div className="bg-[#0c264d] text-white rounded-xl px-5 py-3.5 shadow-sm flex flex-wrap items-center justify-between gap-3">
            <h3 className="font-bold text-base text-white">
              How to Vet a Support Provider or Program
            </h3>
            <span className="bg-[#0A9DC4] text-white text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
              Family Checklist
            </span>
          </div>

          <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-gray-200">
            <div className="p-6 border-t-2 border-[#0c264d] min-w-0 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-gray-100">
                <h4 className="text-[#0c264d] font-bold text-base">
                  Affirming Green Flags
                </h4>
                <span className="bg-[#0c264d] text-white text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                  Collaborative Care
                </span>
              </div>
              <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed text-left">
                <li>Welcomes transparent caregiver observation and explains the purpose behind every goal.</li>
                <li>Honors dissent, sensory breaks, and bodily consent—pausing when a child or adult signals overwhelm.</li>
                <li>Provides immediate access to AAC, visuals, and comfort tools without requiring the person to &ldquo;earn&rdquo; them.</li>
                <li>Tracks outcomes that matter to the individual: lower distress, self-advocacy, functional skills, and joy.</li>
              </ul>
            </div>

            <div className="p-6 border-t-2 border-[#0A9DC4] min-w-0 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-gray-100">
                <h4 className="text-[#0c264d] font-bold text-base">
                  Caution Signs to Question
                </h4>
                <span className="bg-[#0A9DC4] text-white text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                  Ask Deeper Questions
                </span>
              </div>
              <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed text-left">
                <li>Closed-door policies that discourage parents from observing sessions or reviewing written data.</li>
                <li>Goals aimed at eliminating harmless hand-flapping, rocking, scripting, or passionate special interests.</li>
                <li>Withholding a person&apos;s communication device, favorite comfort item, or rest break as behavioral leverage.</li>
                <li>Marketing promises focused on making an autistic person &ldquo;indistinguishable from neurotypical peers.&rdquo;</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION 4: REMEMBER (Navy #0c264d — Strictly Icon-Free 3D Accent Card)
      ========================================== */}
      <section className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Remember
        </h2>

        <div className="max-w-4xl mx-auto bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
          <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
          <div className="pl-2">
            <p className="text-sm text-slate-700 leading-relaxed text-left">
              &ldquo;Nothing about us without us&rdquo; — autistic individuals belong at the center of decisions about their own support, services, and daily lives.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">6</sup> The strongest family advocacy protects autonomy, builds on natural strengths, and honors the autistic person&apos;s own definition of a meaningful, connected life.
            </p>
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
          Back to All About Autism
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
          <div className="text-xs space-y-3 text-slate-600 leading-relaxed text-left" style={{ textIndent: 0 }}>
            <p>1. Mead, J., et al. (2011). A systematic review of the psychosocial needs of siblings of children with autism spectrum disorders. <i>Journal of Autism and Developmental Disorders</i>.</p>
            <p>2. Karst, J. S., &amp; Van Hecke, A. V. (2012). Parent and family impact of autism spectrum disorders: A review and proposed model for intervention evaluation. <i>Clinical Child and Family Psychology Review</i>.</p>
            <p>3. Bearss, K., et al. (2015). Effect of parent training vs parent education on behavioral problems in children with autism spectrum disorder: A randomized clinical trial. <i>JAMA</i>.</p>
            <p>4. Pickles, A., Green, J., et al. (2016). Parent-mediated social communication therapy for young children with autism (PACT): Long-term follow-up of a randomised controlled trial. <i>The Lancet</i>.</p>
            <p>5. Whitmore, K. E. (2016). Respite care and stress among caregivers of children with autism spectrum disorder: An integrative review. <i>Journal of Pediatric Nursing</i>.</p>
            <p>6. Leadbitter, K., et al. (2021). Autistic self-advocacy and the neurodiversity movement: Implications for autism early intervention and childhood education. <i>Frontiers in Psychology</i>.</p>
          </div>
        </div>

        {/* BACKGROUND SOURCES: CYAN */}
        <div>
          <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
            Background Sources
          </h4>
          <ul className="list-none text-xs space-y-3 text-slate-600 leading-relaxed text-left p-0 m-0" style={{ textIndent: 0 }}>
            <li>Administration for Community Living. <i>Lifespan Respite Care Program and National Family Caregiver Support Resources</i>. U.S. Department of Health and Human Services.</li>
            <li>American Psychiatric Association. (2022). <i>Diagnostic and Statistical Manual of Mental Disorders</i> (5th ed., text rev.). American Psychiatric Publishing.</li>
            <li>Autistic Self Advocacy Network. (2021). <i>Start Here: A Guide for Parents of Autistic Kids</i>. Autistic Press.</li>
            <li>Center for Parent Information and Resources. <i>Parent Training and Information Centers (PTIs) and Community Parent Resource Centers under IDEA</i>.</li>
            <li>Hyman, S. L., Levy, S. E., &amp; Myers, S. M. (2020). Identification, evaluation, and management of children with autism spectrum disorder. <i>Pediatrics</i>.</li>
            <li>Milton, D. E. (2012). On the ontological status of autism: The &lsquo;double empathy problem&rsquo;. <i>Disability &amp; Society</i>.</li>
          </ul>
        </div>
      </div>
    </article>
  );
}