import { ImageWithFallback } from '../../../figma/ImageWithFallback';
import {
  Sparkles,
  CheckCircle,
  Heart,
  TrendingUp,
  Shield,
  MessageCircle,
  Compass,
  Scale,
  SlidersHorizontal,
  HeartHandshake,
} from 'lucide-react';

interface OverviewContentProps {
  setCurrentArticle?: (article: string) => void;
}

const corePrinciples = [
  {
    title: 'Presume Competence',
    desc: 'Assume internal understanding, thought, and capacity to learn even when spoken output, motor coordination, or outward expression looks different.',
    citation: '3',
    inverted: false,
    Icon: Sparkles,
  },
  {
    title: 'Respect Autonomy & Choice',
    desc: 'Support meaningful self-determination, bodily autonomy, and everyday consent across all ages and support levels—finding ways for every person to express preferences.',
    citation: '4',
    inverted: true,
    Icon: CheckCircle,
  },
  {
    title: 'Prioritize Quality of Life',
    desc: 'Measure meaningful progress by daily comfort, emotional safety, and genuine joy rather than superficial compliance or appearing non-autistic.',
    citation: '1',
    inverted: true,
    Icon: Heart,
  },
  {
    title: 'Build on Authentic Strengths',
    desc: 'Treat deep passions, focused interests, and natural talents as valuable sources of identity, calm, and motivation—never as leverage to withhold.',
    inverted: false,
    Icon: TrendingUp,
  },
  {
    title: 'Accept Harmless Autistic Regulation',
    desc: 'Distinguish between genuinely unsafe actions and benign self-regulatory behaviors (such as stimming or atypical eye contact) that help soothe and steady the nervous system.',
    citation: '5',
    inverted: false,
    Icon: Shield,
  },
  {
    title: 'Center Autistic Perspectives',
    desc: 'Pair clinical and family insight with lived autistic experience when defining goals, evaluating outcomes, and deciding what helpful support actually looks like.',
    citation: '6',
    inverted: true,
    Icon: MessageCircle,
  },
];

const guidingQuestions = [
  {
    title: 'Does this support improve daily comfort, safety, or genuine joy?',
    desc: 'Helpful supports address real distress, protect physical safety, or expand what a person can enjoy and participate in—rather than making others more comfortable at the autistic person’s expense.',
    inverted: false,
    Icon: HeartHandshake,
  },
  {
    title: 'Does it protect dignity, consent, and bodily autonomy?',
    desc: 'Every age and support level deserves respectful communication, clear boundaries, and adult partners who listen to both spoken and unspoken signs of distress.',
    inverted: true,
    Icon: Scale,
  },
  {
    title: 'Does it adapt to changing needs over time?',
    desc: 'Support needs are not static—they fluctuate with stress, health, environment, and life transitions. Good plans flex alongside the individual rather than locking them into a rigid template.',
    inverted: false,
    Icon: SlidersHorizontal,
  },
  {
    title: 'Is it grounded in transparent evidence rather than fear or cure promises?',
    desc: 'Ethical practitioners welcome questions, explain clear goals and stopping rules, and never use guilt, urgency, or promises to “erase” autism.',
    inverted: true,
    Icon: Compass,
  },
];

export function OverviewContent({ setCurrentArticle }: OverviewContentProps) {
  return (
    <article className="space-y-8 text-[#0c264d] font-spartan max-w-full w-full min-w-0 animate-fadeIn">
      {/* ==========================================
          SECTION 1: SUPPORT PHILOSOPHY & APPROACH (Cyan #2abcd4 + Navy #0c264d)
          Treatment: Centered Graphic + 2-Column Split Dossier + 6 Core Principles with Smaller Double-Ring Badges
      ========================================== */}
      <section className="bg-[#2abcd4]/20 border-2 border-[#2abcd4] rounded-xl p-6 shadow-sm flow-root">
        <p className="text-xs uppercase tracking-wider text-[#0c264d] font-bold text-center mb-1">
          Foundation &amp; Mindset
        </p>
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Support Philosophy &amp; Approach
        </h2>

        {/* --- CENTERED GRAPHIC SECTION 1 (Preserved Verbatim) --- */}
        <ImageWithFallback
          src="/images/autism/autism-support-Overvtab-philosph.webp"
          alt="abstract painting of philosophy and support"
          className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#2abcd4]"
        />

        <p className="w-full text-sm text-slate-700 leading-relaxed text-left mb-6">
          Before sorting through individual plans, accommodations, or care options in the tabs ahead, it helps to ground every decision in a clear philosophy. Modern autism support moves away from trying to reshape someone into a neurotypical mold and toward a balanced approach that affirms autistic identity while taking real disability and support needs seriously.
        </p>

        {/* 2-Column Split Dossier with Matched Full-Width Top Header Bars */}
        <div className="w-full bg-white rounded-xl border border-[#0c264d]/20 shadow-sm overflow-hidden mb-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-[#0c264d]/15">
            {/* Left Column: Thriving, Not Conforming */}
            <div className="bg-white flex flex-col">
              <div className="bg-[#0c264d] text-[#2abcd4] px-5 py-2.5 min-h-[46px] md:h-12 flex items-center">
                <span className="block text-xs sm:text-[13px] uppercase tracking-wider font-bold leading-tight">
                  Thriving, Not Conforming
                </span>
              </div>
              <div className="p-6 space-y-3 flex-1">
                <p className="text-sm text-slate-700 leading-relaxed text-left">
                  Support for autistic individuals should be individualized, strengths-based, and centered on improving quality of life rather than simply reducing autistic traits.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup>
                </p>
                <p className="text-sm text-slate-700 leading-relaxed text-left">
                  The goal is to help autistic people thrive authentically as themselves—not to make them appear &ldquo;indistinguishable from their peers.&rdquo;<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup> Affirming support respects neurodiversity while offering practical tools to navigate a largely neurotypical world.
                </p>
              </div>
            </div>

            {/* Right Column: Honoring High & Profound Support Needs */}
            <div className="bg-white flex flex-col">
              <div className="bg-[#2abcd4] text-[#0c264d] border-b border-[#0c264d]/15 px-5 py-2.5 min-h-[46px] md:h-12 flex items-center">
                <span className="block text-xs sm:text-[13px] uppercase tracking-wider font-bold leading-tight">
                  Honoring High &amp; Profound Support Needs
                </span>
              </div>
              <div className="p-6 space-y-3 flex-1">
                <p className="text-sm text-slate-700 leading-relaxed text-left">
                  Embracing neurodiversity never means minimizing severe disability. Autism spans a wide spectrum of lifelong abilities and needs—including individuals with profound or Level 3 support needs who require substantial daily care.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup>
                </p>
                <p className="text-sm text-slate-700 leading-relaxed text-left">
                  For individuals with intensive needs, &ldquo;thriving&rdquo; often requires dependable 24/7 support to protect physical safety, calm severe distress (such as self-injury or bolting), and investigate underlying medical pain that cannot be verbally described. Validating the autistic neurotype includes validating the full daily realities of profound disability.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* CORE SUPPORT PRINCIPLES — 6 Focused Philosophical Pillars (Consistent Smaller Double-Ring Circle Badges) */}
        <div className="w-full bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
          <h3 className="text-[#0c264d] font-bold mb-5 text-xl border-b border-gray-100 pb-2">
            Core Support Principles
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {corePrinciples.map((item) => {
              const IconComponent = item.Icon;
              return (
                <div
                  key={item.title}
                  className="flex items-start gap-4 p-4 bg-[#f4f4f4]/70 rounded-xl border border-gray-200"
                >
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 shadow-sm ring-2 ring-offset-2 mt-0.5 ${
                      item.inverted
                        ? 'bg-[#2abcd4] text-[#0c264d] ring-[#0c264d]'
                        : 'bg-[#0c264d] text-[#2abcd4] ring-[#2abcd4]'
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
                  <div className="flex-1 min-w-0">
                    <h4 className="text-[#0c264d] font-bold text-sm mb-1">
                      {item.title}
                    </h4>
                    <p className="text-xs text-slate-700 leading-relaxed text-left">
                      {item.desc}
                      {item.citation && (
                        <sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">
                          {item.citation}
                        </sup>
                      )}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION 2: RED FLAGS — APPROACHES TO AVOID (Navy #0c264d — Strictly Icon-Free 3D Accent Cards)
      ========================================== */}
      <section className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root">
        <p className="text-xs uppercase tracking-wider text-[#0c264d] font-bold text-center mb-1">
          Protecting Well-Being &amp; Dignity
        </p>
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Red Flags: Approaches to Avoid
        </h2>

        {/* --- CENTERED GRAPHIC SECTION 2 (Preserved Verbatim) --- */}
        <ImageWithFallback
          src="/images/autism/autism-support-Overvtab-harmful.webp"
          alt="doctor explaining approaches photo"
          className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#0c264d]"
        />

        <p className="w-full text-sm text-slate-700 leading-relaxed text-left mb-6">
          Families and autistic adults are frequently targeted by high-pressure marketing and outdated compliance models. Recognizing overarching philosophical red flags helps you step back early before investing time, trust, or resources in harmful approaches:
        </p>

        {/* Strictly Icon-Free 3D Accent Border Cards (Zero Inner Icons/Dots/Diamonds inside Navy Outer Card) */}
        <div className="w-full space-y-4">
          {/* High-Contrast Navy Band Header */}
          <div className="bg-[#0c264d] text-white rounded-xl px-5 py-3.5 shadow-sm flex flex-wrap items-center justify-between gap-3">
            <h3 className="font-bold text-lg text-white">
              Unsupported &amp; High-Risk Practices
            </h3>
            <span className="bg-[#2abcd4] text-[#0c264d] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded inline-block max-w-full whitespace-nowrap shrink-0">
              Avoid · High Risk
            </span>
          </div>

          {/* 3D Accent Card 1: Navy Stripe */}
          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="pl-2 space-y-1.5">
              <h4 className="text-[#0c264d] font-bold text-base border-b border-gray-100 pb-1">
                Compliance- &amp; Masking-First Practices
              </h4>
              <p className="text-sm text-slate-700 leading-relaxed text-left">
                Approaches that prioritize making someone appear &ldquo;indistinguishable from peers&rdquo;—such as training away harmless stimming, enforcing uncomfortable eye contact, or overriding distress for external obedience—undermine internal regulation.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup> Qualitative and clinical research on sustained social camouflaging consistently links prolonged masking pressure to exhaustion, anxiety, depression, and threats to identity.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">7</sup>
              </p>
            </div>
          </div>

          {/* 3D Accent Card 2: Cyan Stripe */}
          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]"></div>
            <div className="pl-2 space-y-1.5">
              <h4 className="text-[#0c264d] font-bold text-base border-b border-gray-100 pb-1">
                One-Size-Fits-All &amp; Fear-Based Pressure
              </h4>
              <p className="text-sm text-slate-700 leading-relaxed text-left">
                Be cautious of any program or advisor claiming there is only one &ldquo;right&rdquo; path for every autistic person, discouraging second opinions, or using panic about a permanently closing window to push exhausting schedules. Because autism is deeply heterogeneous across the lifespan, ethical support stays individualized, collaborative, and transparent.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup>
              </p>
            </div>
          </div>

          {/* 3D Accent Card 3: Pointer to Biomedical Tiers (Navy Stripe) */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="pl-2 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2.5 mb-2">
                  <h3 className="text-[#0c264d] font-bold text-lg">
                    Beware of Medical &ldquo;Cures&rdquo;
                  </h3>
                  <span className="bg-[#0c264d] text-[#2abcd4] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded inline-block max-w-full whitespace-nowrap shrink-0">
                    Evidence Check
                  </span>
                </div>
                <p className="text-sm text-slate-700 leading-relaxed text-left">
                  Autism is a neurodevelopmental difference, not a disease to eradicate. Stay skeptical of clinics or products promising to &ldquo;cure&rdquo; or &ldquo;recover&rdquo; someone through unproven or dangerous protocols.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setCurrentArticle?.('autism-biomedical-tiers')}
                className="bg-[#ffd166] hover:bg-[#0c264d] text-[#0c264d] hover:text-white font-normal py-3 px-6 rounded-lg transition-colors duration-200 whitespace-nowrap text-sm shadow-sm shrink-0"
              >
                View Evidence Tiers
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION 3: GUIDING QUESTIONS FOR ANY SUPPORT DECISION (Cyan #2abcd4 + Navy #0c264d)
          Treatment: Consistent Bare Open High-Contrast Icons + w-1.5 Left Stripes
      ========================================== */}
      <section className="bg-[#2abcd4]/20 border-2 border-[#2abcd4] rounded-xl p-6 shadow-sm flow-root">
        <p className="text-xs uppercase tracking-wider text-[#0c264d] font-bold text-center mb-1">
          A Practical Decision Compass
        </p>
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Four Questions to Guide Any Support Decision
        </h2>

        <p className="w-full text-sm text-slate-700 leading-relaxed text-left mb-6">
          As you explore the dedicated tabs in this section—from everyday health and home life to school, safety, and clinical options—keep these four questions handy to evaluate whether a recommendation truly fits the person in front of you:
        </p>

        <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-4">
          {guidingQuestions.map((item) => {
            const IconComponent = item.Icon;
            return (
              <div
                key={item.title}
                className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm relative overflow-hidden"
              >
                <div
                  className={`absolute left-0 top-0 bottom-0 w-1.5 ${
                    item.inverted ? 'bg-[#2abcd4]' : 'bg-[#0c264d]'
                  }`}
                />
                <div className="pl-2 flex items-start gap-3.5">
                  <IconComponent
                    className="w-6 h-6 text-[#0c264d] shrink-0 mt-0.5"
                    color="#0c264d"
                    strokeWidth={2.25}
                  />
                  <div className="space-y-1.5 flex-1 min-w-0">
                    <h3 className="text-[#0c264d] font-bold text-sm leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-xs text-slate-700 leading-relaxed text-left">
                      {item.desc}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* --- BOTTOM BACK BUTTON --- */}
      <div className="flex justify-end mt-8 mb-12 clear-both w-full">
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
              1. Leadbitter, K., Buckle, K. L., Ellis, C., &amp; Dekker, M. (2021). Autistic self-advocacy and the neurodiversity movement: Implications for autism early intervention research and practice. <i>Frontiers in Psychology</i>.
            </p>
            <p>
              2. Lord, C., Charman, T., Havdahl, A., et al. (2022). The Lancet Commission on the future of care and clinical research in autism. <i>The Lancet</i>.
            </p>
            <p>
              3. Biklen, D., &amp; Burke, J. (2006). Presuming competence. <i>Equity &amp; Excellence in Education</i>.
            </p>
            <p>
              4. Wehmeyer, M. L. (2005). Self-determination and individuals with severe disabilities: Re-examining meanings and misinterpretations. <i>Research and Practice for Persons with Severe Disabilities</i>.
            </p>
            <p>
              5. Kapp, S. K., Steward, R., Crane, L., et al. (2019). &ldquo;People should be allowed to do what they like&rdquo;: Autistic adults&apos; views and experiences of stimming. <i>Autism</i>.
            </p>
            <p>
              6. Fletcher-Watson, S., Adams, J., Brook, K., et al. (2019). Making the future together: Shaping autism research through meaningful participation. <i>Autism</i>.
            </p>
            <p>
              7. Hull, L., Petrides, K. V., Allison, C., et al. (2017). &ldquo;Putting on my best normal&rdquo;: Social camouflaging in adults with autism spectrum conditions. <i>Journal of Autism and Developmental Disorders</i>.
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
              AANE (Association for Autism and Neurodiversity). <i>Navigating Autism Support and Neurodiversity-Affirming Care</i>.
            </li>
            <li>
              Autistic Self Advocacy Network (ASAN). <i>Position Statements on Support, Autonomy, and Inclusion</i>.
            </li>
          </ul>
        </div>
      </div>
    </article>
  );
}