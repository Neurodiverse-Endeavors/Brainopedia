import { useEffect, useState } from 'react';
import { ImageWithFallback } from '../../../figma/ImageWithFallback';
import {
  Clock,
  Scale,
  Sparkles,
  Microscope,
  Activity,
  Stethoscope,
  ClipboardList,
  FlaskConical,
  ShieldAlert,
} from 'lucide-react';

interface BiomedicalGutProps {
  setCurrentArticle?: (article: string) => void;
}

interface GutPriorityGuide {
  id: string;
  label: string;
  headline: string;
  summary: string;
  clinicQuestion: string;
  jumps: { label: string; targetId: string }[];
}

const gutPriorityGuides: GutPriorityGuide[] = [
  {
    id: 'constipation-reflux',
    label: 'Constipation, Pain & Reflux',
    headline: 'Start With Standard Medical GI Rule-Outs First',
    summary:
      'Before cutting foods or buying supplements, book a visit with a pediatrician or pediatric gastroenterologist to screen for common, treatable physical causes—including hidden (occult) constipation (even if small or loose stools pass daily), acid reflux (GERD), eosinophilic esophagitis (EoE), celiac disease (always test before removing gluten), and food allergies. Bring a 3- to 7-day food, fluid, and Bristol Stool Chart log.',
    clinicQuestion:
      '“Should we screen for treatable GI conditions—like hidden constipation, reflux, EoE, or celiac disease—first, and what low-volume or tasteless treatments fit sensory sensitivities?”',
    jumps: [
      { label: 'Jump to Clinic Prep Checklist ↓', targetId: 'gut-action-plan' },
      { label: 'Jump to Hidden GI Pain Signs ↓', targetId: 'gut-hidden-pain' },
    ],
  },
  {
    id: 'picky-eating-arfid',
    label: 'Picky Eating, ARFID & Fiber',
    headline: 'Protect Safe Foods & Nourish the Gut Gently',
    summary:
      'When sensory food selectivity or ARFID limits accepted foods, broad restrictive diets often backfire—lowering fiber and beneficial Bifidobacterium, worsening constipation, and deepening mealtime anxiety. Partner with an autism-informed Registered Dietitian (RD) to protect reliable safe foods, check iron, calcium, vitamin D, zinc, and B12, and explore clear, dissolvable prebiotic fibers (like PHGG or GOS) stirred into preferred drinks.',
    clinicQuestion:
      '“Given our current safe foods, how can we check for nutrient gaps and gently support regularity—like a clear, texture-free prebiotic fiber—without risking food refusal?”',
    jumps: [
      { label: 'Jump to ARFID & Diet Guardrails ↓', targetId: 'gut-diet-protocols' },
      { label: 'Jump to Dietitian Questions ↓', targetId: 'gut-action-plan' },
    ],
  },
  {
    id: 'considering-diets',
    label: 'GFCF & Elimination Diets',
    headline: 'Test Medically First, Then Keep Any Trial Narrow & Timed',
    summary:
      'Because blanket GFCF, SCD, GAPS, and long-term low-FODMAP diets carry well-documented nutrient and constipation risks while group-level autism evidence remains uncertain, doctors advise ruling out celiac disease (before stopping gluten) and allergies first. If you still want to test a trigger, run a short, dietitian-guided single-variable pause—such as specific emulsifiers, dyes, or one suspected food—with a comfort log and planned reintroduction.',
    clinicQuestion:
      '“Can we run celiac and allergy screening before changing foods, and if we try a short elimination test, what exact comfort goal and stopping date should we set?”',
    jumps: [
      { label: 'Jump to Dietary Protocols Breakdown ↓', targetId: 'gut-diet-protocols' },
      { label: 'Jump to Pros & Cons Checklist ↓', targetId: 'gut-action-plan' },
    ],
  },
  {
    id: 'probiotics-fmt',
    label: 'Probiotics, Prebiotics & FMT',
    headline: 'Match Supplements to GI Comfort & Skip Unregulated Resets',
    summary:
      'Across 15 clinical trials, prebiotics and probiotics are generally safe and help constipation or belly discomfort more reliably than core autism traits—though exact strains matter and supplements require physician clearance for anyone immunocompromised. Skip harsh herbal antimicrobials or anti-yeast cleanses, and remember that fecal transplants (FMT) are strictly experimental and belong only inside IRB-approved, donor-screened clinical trials.',
    clinicQuestion:
      '“Is there a specific, well-studied prebiotic or probiotic strain worth trialing for GI comfort, and how will we decide after 4–8 weeks whether to keep or stop it?”',
    jumps: [
      { label: 'Jump to Probiotics & FMT Trials ↓', targetId: 'gut-microbiome-therapies' },
      { label: 'Jump to Pros & Cons Checklist ↓', targetId: 'gut-action-plan' },
    ],
  },
  {
    id: 'lab-tests',
    label: 'Stool, Urine & "Leaky Gut" Kits',
    headline: 'Pause Before Buying Cash-Pay Microbiome Panels',
    summary:
      'Direct-to-consumer "leaky gut" zonulin kits frequently miss true zonulin and pick up look-alike proteins instead, unvalidated IgG food-sensitivity panels often trigger unnecessary food cuts, and the 2026 urine metabolite (MDM) pilot did not control for diet, BMI, or medications. Standard gastroenterology workups give far more reliable, actionable answers.',
    clinicQuestion:
      '“Which validated medical tests (such as bloodwork, stool calprotectin, or celiac screening) will actually change our treatment plan, versus cash-pay panels we can skip?”',
    jumps: [
      { label: 'Jump to 2026 Urine Study Limits ↓', targetId: 'gut-emerging-diagnostics' },
      { label: 'Jump to Zonulin Lab Reality Check ↓', targetId: 'gut-hidden-pain' },
    ],
  },
  {
    id: 'sudden-distress',
    label: 'Sudden Meltdowns or Waking',
    headline: 'Screen for Nonverbal Physical Pain Before Calling It "Behavior"',
    summary:
      'Roughly 80% of vagus nerve fibers carry signals upward from the gut to the brain, so untreated reflux, trapped stool, or painful swallowing (EoE) frequently shows up as sudden irritability, nighttime waking, pressing the belly over furniture, frequent throat clearing, or abruptly refusing favorite foods. Tracking these physical clues for a week gives your doctor clear medical leads.',
    clinicQuestion:
      '“Could sudden nighttime waking, irritability, or refusing favorite foods be a physical GI pain signal—and what medical checks should we run first?”',
    jumps: [
      { label: 'Jump to Hidden Pain & Vagal Cues ↓', targetId: 'gut-hidden-pain' },
      { label: 'Jump to Clinic Prep Checklist ↓', targetId: 'gut-action-plan' },
    ],
  },
];

export function BiomedicalGut({ setCurrentArticle }: BiomedicalGutProps) {
  const [returnTab] = useState<'nutrition' | 'sleep' | 'biomedical'>(() => {
    const saved =
      typeof window !== 'undefined'
        ? sessionStorage.getItem('asdGutReturnTab')
        : null;
    if (saved === 'nutrition' || saved === 'sleep') {
      return saved;
    }
    return 'biomedical';
  });

  const [selectedPriorityId, setSelectedPriorityId] = useState<string>(
    'constipation-reflux'
  );

  useEffect(() => {
    sessionStorage.removeItem('asdGutReturnTab');
  }, []);

  const activePriority =
    gutPriorityGuides.find((item) => item.id === selectedPriorityId) ??
    gutPriorityGuides[0];

  const backLabel =
    returnTab === 'nutrition'
      ? 'Nutrition'
      : returnTab === 'sleep'
        ? 'Sleep'
        : 'Biomedical & Alternative';

  const handleBack = () => {
    if (returnTab === 'nutrition' || returnTab === 'sleep') {
      sessionStorage.setItem('asdSupportPendingTab', returnTab);
      setCurrentArticle?.('autism-support');
    } else {
      setCurrentArticle?.('autism-support-biomedical');
    }
  };

  const scrollToSection = (targetId: string) => {
    if (typeof window === 'undefined') return;
    const target = document.getElementById(targetId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <article className="space-y-8 text-[#0c264d] font-spartan max-w-6xl mx-auto w-full min-w-0 animate-fadeIn">
      {/* ===== PAGE HEADER ===== */}
      <div className="pb-6 border-b-4 border-[#0c264d] mb-8 mt-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <h1 className="text-2xl lg:text-3xl font-normal text-[#0c264d] leading-tight min-w-0">
          Biomedical: The Gut-Brain Axis &amp; Diets
        </h1>
        <button
          type="button"
          onClick={handleBack}
          className="bg-[#ffd166] hover:bg-[#0c264d] text-[#0c264d] hover:text-white font-normal py-2.5 px-4 rounded-lg transition-colors duration-200 flex items-center gap-1.5 whitespace-nowrap shrink-0 shadow-sm self-start md:self-center text-sm"
        >
          <span className="text-lg leading-none">←</span>
          {backLabel}
        </button>
      </div>

      {/* ==========================================
          SECTION 1: START HERE — PRACTICAL GUT-HEALTH QUICK MATCHER (Dark Cyan #0A9DC4 Outer Card)
      ========================================== */}
      <section className="bg-[#0A9DC4]/15 border-2 border-[#0A9DC4] rounded-xl p-6 shadow-sm flow-root">
        <p className="text-xs uppercase tracking-wider text-[#0c264d] font-bold text-center mb-1">
          Comfort First, Evidence Always
        </p>
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Start Here: Practical Gut-Health Quick Matcher
        </h2>

        <ImageWithFallback
          src="/images/autism/autism-support-biomed-gut-girl.webp"
          alt="Illustration showing the bidirectional gut-brain axis connecting digestive health and the nervous system"
          className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#0A9DC4]"
        />

        <p className="w-full text-sm text-slate-700 leading-relaxed text-left mb-6">
          A global meta-analysis of 126 studies estimated that roughly 48.7% of autistic individuals experience at least one GI symptom—most often constipation, stomach pain, diarrhea, or reflux—far higher than non-autistic peers.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup> Supporting gut health is never about &ldquo;curing autism&rdquo;—it is about relieving real physical pain without wrecking safe foods or mealtime peace. Pick what feels most urgent right now to get clear starting steps, or scroll down for clinic checklists, diet guardrails, and the full 2025–2026 research archive further below.
        </p>

        {/* INTERACTIVE QUICK MATCHER (Canva Slate Header + Gold/Dark Cyan Selector Grid + Warm Gold Highlight Panel) */}
        <div className="w-full bg-white rounded-xl border border-[#576d8e]/40 shadow-sm relative overflow-hidden">
          <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#576d8e]"></div>
          <div className="bg-[#576d8e] text-white pl-6 pr-5 py-3.5 flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-bold text-base text-white min-w-0 leading-snug">
              Quick Matcher: What&apos;s Going On Right Now?
            </h3>
            <span className="inline-block max-w-full bg-[#ffd166] text-[#0c264d] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded leading-snug">
              Select a Situation
            </span>
          </div>

          <div className="pl-6 pr-5 py-5 space-y-5">
            <div
              role="group"
              aria-label="Filter gut-health starting points by situation"
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5"
            >
              {gutPriorityGuides.map((guide) => {
                const isSelected = guide.id === activePriority.id;
                return (
                  <button
                    key={guide.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setSelectedPriorityId(guide.id)}
                    className={`w-full px-4 py-2.5 rounded-lg text-xs sm:text-sm font-normal transition-colors duration-200 text-center shadow-sm ${
                      isSelected
                        ? 'bg-[#0A9DC4] text-white'
                        : 'bg-[#ffd166] text-[#0c264d] hover:bg-[#0c264d] hover:text-white'
                    }`}
                  >
                    {guide.label}
                  </button>
                );
              })}
            </div>

            {/* Active Recommendation Panel — Warm Gold Tint */}
            <div className="bg-[#ffd166]/15 rounded-xl border border-[#ffd166]/70 p-5 relative overflow-hidden">
              <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
              <div className="pl-2 space-y-3">
                <h4 className="text-[#0c264d] font-bold text-base">
                  {activePriority.headline}
                </h4>
                <p className="text-sm text-slate-700 leading-relaxed text-left">
                  {activePriority.summary}
                </p>
                <p className="text-xs text-[#0c264d] bg-white border border-[#576d8e]/30 rounded-lg p-3 leading-relaxed text-left">
                  <strong className="uppercase tracking-wider text-[#0A9DC4]">
                    Question to Bring to Your Doctor or Dietitian:
                  </strong>{' '}
                  {activePriority.clinicQuestion}
                </p>
                <div className="pt-1 flex flex-wrap gap-2">
                  {activePriority.jumps.map((jump) => (
                    <button
                      key={jump.targetId}
                      type="button"
                      onClick={() => scrollToSection(jump.targetId)}
                      className="px-3.5 py-2 bg-[#ffd166] text-[#0c264d] hover:bg-[#0c264d] hover:text-white rounded-lg transition-colors duration-200 font-normal text-xs shadow-sm"
                    >
                      {jump.label}
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => scrollToSection('gut-history-debate')}
                    className="px-3.5 py-2 bg-[#ffd166] text-[#0c264d] hover:bg-[#0c264d] hover:text-white rounded-lg transition-colors duration-200 font-normal text-xs shadow-sm"
                  >
                    Skip to Research &amp; History ↓
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION 2: PROS, CONS & SPECIALIST VISIT PREP (Gold #ffd166 Outer Card — Canva Slate Header Cards with Snug Next-Line Pills)
      ========================================== */}
      <section
        id="gut-action-plan"
        className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root scroll-mt-6"
      >
        <p className="text-xs uppercase tracking-wider text-[#0c264d] font-bold text-center mb-1">
          Practical Roadmap &amp; Clinic Prep
        </p>
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Weighing the Pros &amp; Cons: Parent Action Plan
        </h2>

        <p className="w-full text-sm text-slate-700 leading-relaxed text-left mb-6">
          Supporting gut balance does not mean choosing between ignoring real digestive pain and chasing unproven &ldquo;cure&rdquo; regimens. Use this balanced roadmap to prepare for specialist visits and protect whole-person wellbeing.
        </p>

        <div className="w-full space-y-4">
          {/* High-Contrast Canva Slate Spotlight Band */}
          <div className="bg-[#576d8e] text-white rounded-xl px-5 py-3.5 shadow-sm flex flex-wrap items-center justify-between gap-2.5">
            <h3 className="font-bold text-base text-white min-w-0 leading-snug">
              Balanced Gut-Health &amp; Clinic Prep Framework
            </h3>
            <span className="bg-[#ffd166] text-[#0c264d] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded inline-block max-w-full leading-snug">
              Parent Checklist
            </span>
          </div>

          {/* Architectural Bento 2-Column Tiles — Canva Slate Header Bars & Side Borders, Snug Next-Line Pills */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Tile 1: Pros */}
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden flex flex-col">
              <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#576d8e]"></div>
              <div className="bg-[#576d8e]/15 pl-6 pr-5 py-3 border-b border-[#576d8e]/25 flex flex-col items-start justify-start gap-1.5 md:min-h-[4.75rem]">
                <h3 className="text-[#0c264d] font-bold text-base leading-snug">
                  Where Gut Support Truly Shines
                </h3>
                <span className="bg-[#0A9DC4] text-white text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded inline-block max-w-full leading-snug">
                  Pros · Benefits
                </span>
              </div>
              <div className="pl-6 pr-5 py-5 flex-1">
                <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed text-left">
                  <li>
                    Uncovers and relieves painful, overlooked conditions like chronic constipation, GERD, EoE, celiac disease, or food allergies<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2, 3</sup>
                  </li>
                  <li>
                    Frequently improves sleep, daytime comfort, and emotional regulation simply because persistent belly pain is finally resolved
                  </li>
                  <li>
                    Encourages practical hydration, gentle prebiotic fibers (such as PHGG or GOS),<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">4</sup> and nutrient-gap screening (iron, vitamin D, calcium, zinc, B12)
                  </li>
                </ul>
              </div>
            </div>

            {/* Tile 2: Cons */}
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden flex flex-col">
              <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#576d8e]"></div>
              <div className="bg-[#576d8e]/15 pl-6 pr-5 py-3 border-b border-[#576d8e]/25 flex flex-col items-start justify-start gap-1.5 md:min-h-[4.75rem]">
                <h3 className="text-[#0c264d] font-bold text-base leading-snug">
                  Real Pitfalls to Guard Against
                </h3>
                <span className="bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded inline-block max-w-full leading-snug">
                  Cons · Risks
                </span>
              </div>
              <div className="pl-6 pr-5 py-5 flex-1">
                <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed text-left">
                  <li>
                    Broad elimination diets in selective eaters can lower fiber and <i>Bifidobacterium</i>, worsen constipation, deplete key nutrients, and heighten mealtime anxiety<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">5</sup>
                  </li>
                  <li>
                    Expensive, unvalidated cash-pay stool, IgG food-sensitivity, zonulin, or early-stage urine panels can drain finances and trigger unnecessary food cuts<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">6, 7</sup>
                  </li>
                  <li>
                    Marketing promising to &ldquo;reverse autism&rdquo; through gut resets creates unfair parent guilt and diverts energy from affirming communication and sensory supports
                  </li>
                </ul>
              </div>
            </div>

            {/* Tile 3: Pediatric GI Visit Prep */}
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden flex flex-col">
              <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#576d8e]"></div>
              <div className="bg-[#576d8e]/15 pl-6 pr-5 py-3 border-b border-[#576d8e]/25 flex flex-col items-start justify-start gap-1.5 md:min-h-[4.75rem]">
                <h3 className="text-[#0c264d] font-bold text-base leading-snug">
                  Questions for a Gastroenterologist
                </h3>
                <span className="bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded inline-block max-w-full leading-snug">
                  Medical Visit · Pediatric GI
                </span>
              </div>
              <div className="pl-6 pr-5 py-5 flex-1">
                <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed text-left">
                  <li>
                    <strong className="text-[#0c264d]">Bring Data:</strong> Track stool frequency and consistency (Bristol Stool Chart), nighttime waking, abdominal posturing, and a 3- to 7-day food and fluid log.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup>
                  </li>
                  <li>
                    <strong className="text-[#0c264d]">Rule-Outs First:</strong> &ldquo;Should we screen for treatable medical causes—celiac disease (before stopping gluten), reflux, lactose intolerance, EoE, or occult constipation—before trying supplements or elimination diets?&rdquo;
                  </li>
                  <li>
                    <strong className="text-[#0c264d]">Sensory-Friendly Plans:</strong> &ldquo;If medication or a bowel cleanout is needed, what low-volume, tasteless, or texture-neutral options best fit sensory sensitivities?&rdquo;
                  </li>
                </ul>
              </div>
            </div>

            {/* Tile 4: Registered Dietitian & Vetting */}
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden flex flex-col">
              <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#576d8e]"></div>
              <div className="bg-[#576d8e]/15 pl-6 pr-5 py-3 border-b border-[#576d8e]/25 flex flex-col items-start justify-start gap-1.5 md:min-h-[4.75rem]">
                <h3 className="text-[#0c264d] font-bold text-base leading-snug">
                  Questions for a Registered Dietitian (RD)
                </h3>
                <span className="bg-[#0A9DC4] text-white text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded inline-block max-w-full leading-snug">
                  Nutrition &amp; Vetting · Dietitian
                </span>
              </div>
              <div className="pl-6 pr-5 py-5 flex-1">
                <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed text-left">
                  <li>
                    <strong className="text-[#0c264d]">Nutrient Protection:</strong> &ldquo;Given current safe foods, are there gaps in fiber, iron, calcium, vitamin D, or B vitamins we should address safely?&rdquo;
                  </li>
                  <li>
                    <strong className="text-[#0c264d]">Gentle Prebiotic Support:</strong> &ldquo;Can we introduce a clear, dissolvable prebiotic fiber (like partially hydrolyzed guar gum or GOS) into preferred drinks without triggering texture aversions?&rdquo;
                  </li>
                  <li>
                    <strong className="text-[#0c264d]">Clear Stopping Rules:</strong> &ldquo;For any diet or supplement trial, what exact comfort goal are we tracking, and when do we stop if there is no clear benefit?&rdquo;
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Full-Width Foundation Tile — Canva Slate Header & Side Border */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#576d8e]"></div>
            <div className="bg-[#576d8e]/15 pl-6 pr-5 py-3 border-b border-[#576d8e]/25 flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-[#0c264d] font-bold text-base min-w-0 leading-snug">
                Comfort First, Evidence Always
              </h3>
              <span className="bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded inline-block max-w-full leading-snug">
                Core Principle
              </span>
            </div>
            <div className="pl-6 pr-5 py-4">
              <p className="text-sm text-slate-700 leading-relaxed text-left">
                Treating physical GI pain is one of the highest-impact steps a family can take when digestive symptoms are present. Grounding gut care in validated gastroenterology, autism-informed dietitian guidance, and sensory respect—while staying patient as rigorous 2025–2026 clinical trials mature—protects both bodily comfort and a peaceful relationship with food.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION 3: HIDDEN GI PAIN, VAGAL SIGNALING & PERMEABILITY (Dark Cyan #0A9DC4 Outer Card — Wide Horizontal Blocks with Dark Cyan & Gold Double-Ring Badges + 4-Color Diamond Study Bullets)
      ========================================== */}
      <section
        id="gut-hidden-pain"
        className="bg-[#0A9DC4]/15 border-2 border-[#0A9DC4] rounded-xl p-6 shadow-sm flow-root scroll-mt-6"
      >
        <p className="text-xs uppercase tracking-wider text-[#0c264d] font-bold text-center mb-1">
          Spotting Physical Discomfort Early
        </p>
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Hidden Pain, The Vagal Superhighway &amp; Gut Permeability
        </h2>

        <ImageWithFallback
          src="/images/autism/autism-support-biomed-gut-vagus.webp"
          alt="Body systems diagram showing vagal nerve signaling between the gut and the brain"
          className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#0A9DC4]"
        />

        <p className="w-full text-sm text-slate-700 leading-relaxed text-left mb-8">
          Regardless of ongoing microbiome debates, clinical gastroenterologists agree on one urgent reality: untreated physical GI pain frequently shows up as sudden distress or behavioral changes in autistic children and adults, and deserves prompt, standard medical care.
        </p>

        {/* Wide Horizontal Feature Blocks — Consistent Smaller Double-Ring Circle Badges (Alternating Dark Cyan & Gold) */}
        <div className="w-full space-y-4">
          {/* Block 1: Vagal Superhighway */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
            <div className="w-10 h-10 rounded-full bg-[#0A9DC4] text-white flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166] mt-0.5">
              <Activity className="w-5 h-5 text-white" color="#ffffff" strokeWidth={2.25} />
            </div>
            <div className="pr-2 flex-1 min-w-0">
              <h3 className="text-[#0c264d] font-bold text-base mb-2">
                The Vagal Superhighway &amp; Autonomic Threat Signaling
              </h3>
              <p className="text-sm font-medium text-[#0c264d] leading-relaxed text-left bg-[#ffd166]/15 border-l-4 border-[#ffd166] rounded-r-lg p-3.5 mb-3">
                <strong className="font-bold">The Big Picture:</strong> Think of the vagus nerve as a major two-way highway linking the digestive tract to the brain, with about 80% of the traffic heading upward from belly to brain. When the stomach feels comfortable, those signals help the body stay in a calm, settled state. When trapped stool, acid reflux, or throat inflammation causes steady pain, those upward nerves send nonstop alarm messages. That background physical alarm can keep a sensitive nervous system stuck in fight-or-flight distress all day.
              </p>
              <p className="text-xs uppercase tracking-wider font-bold text-[#0A9DC4] mb-2 text-left">
                The Deeper Science
              </p>
              <div className="space-y-2">
                <div className="flex items-start gap-2.5">
                  <div className="w-2.5 h-2.5 rotate-45 bg-[#0A9DC4] mt-1.5 shrink-0" />
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    <strong className="text-[#0c264d]">Upward Gut-to-Brain Lines:</strong> Gut-brain neurobiology shows that nearly 80% of vagus nerve fibers are afferent (upward sensory lines), sending continuous updates <i>from</i> the digestive tract <i>to</i> the brain.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">8</sup>
                  </p>
                </div>
                <div className="flex items-start gap-2.5">
                  <div className="w-2.5 h-2.5 rotate-45 bg-[#576d8e] mt-1.5 shrink-0" />
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    <strong className="text-[#0c264d]">Autonomic Calm vs. Alarm:</strong> Within nervous-system models such as Dr. Stephen Porges&apos; Polyvagal Theory, healthy vagal tone anchors parasympathetic &ldquo;rest and digest&rdquo; calm.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">9</sup>
                  </p>
                </div>
                <div className="flex items-start gap-2.5">
                  <div className="w-2.5 h-2.5 rotate-45 bg-[#ffd166] border border-[#0c264d]/30 mt-1.5 shrink-0" />
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    <strong className="text-[#0c264d]">Pain-Driven Dysregulation:</strong> Ongoing physical pain from trapped stool, reflux, or esophageal inflammation floods those upward lines with alarm signals, pushing a sensitive nervous system into fight-or-flight distress.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Block 2: Treatable Medical Conditions */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
            <div className="w-10 h-10 rounded-full bg-[#ffd166] text-[#0c264d] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0A9DC4] mt-0.5">
              <Stethoscope className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
            </div>
            <div className="pr-2 flex-1 min-w-0">
              <h3 className="text-[#0c264d] font-bold text-base mb-2">
                Treatable Medical Conditions Often Dismissed as &ldquo;Behavior&rdquo;
              </h3>
              <p className="text-sm font-medium text-[#0c264d] leading-relaxed text-left bg-[#ffd166]/15 border-l-4 border-[#ffd166] rounded-r-lg p-3.5 mb-3">
                <strong className="font-bold">The Big Picture:</strong> When an autistic child or adult suddenly becomes more irritable, stops sleeping well, or refuses favorite foods, people too often brush it off as &ldquo;just autism.&rdquo; In reality, everyday treatable medical problems—like painful swallowing inflammation, severe acid reflux, hidden constipation, or celiac disease—frequently sit behind sudden distress. Standard medical doctors can test for and treat all of these conditions directly. Checking for physical pain first often brings major relief without needing unproven alternative regimens.
              </p>
              <p className="text-xs uppercase tracking-wider font-bold text-[#0A9DC4] mb-2 text-left">
                The Deeper Science
              </p>
              <div className="space-y-2">
                <div className="flex items-start gap-2.5">
                  <div className="w-2.5 h-2.5 rotate-45 bg-[#0A9DC4] mt-1.5 shrink-0" />
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    <strong className="text-[#0c264d]">Pediatric Consensus Guidelines:</strong> Foundational clinical reports emphasize screening for physical GI illness whenever distress spikes abruptly.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup>
                  </p>
                </div>
                <div className="flex items-start gap-2.5">
                  <div className="w-2.5 h-2.5 rotate-45 bg-[#576d8e] mt-1.5 shrink-0" />
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    <strong className="text-[#0c264d]">Eosinophilic Esophagitis (EoE):</strong> An allergic inflammation of the food pipe (diagnosed via scope) that makes swallowing severely painful and can spark abrupt food refusal.
                  </p>
                </div>
                <div className="flex items-start gap-2.5">
                  <div className="w-2.5 h-2.5 rotate-45 bg-[#ffd166] border border-[#0c264d]/30 mt-1.5 shrink-0" />
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    <strong className="text-[#0c264d]">Severe Acid Reflux (GERD) &amp; Hidden Constipation:</strong> Even someone who passes small or loose stools daily can have backed-up hard stool stretching the bowel wall and causing nonstop pain.
                  </p>
                </div>
                <div className="flex items-start gap-2.5">
                  <div className="w-2.5 h-2.5 rotate-45 bg-[#0c264d] mt-1.5 shrink-0" />
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    <strong className="text-[#0c264d]">Celiac Disease &amp; Inflammatory Bowel Disease (IBD):</strong> Standard blood screenings, stool inflammation tests (calprotectin), and specialist scopes remain essential whenever GI pain persists.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup>
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Block 3: 2026 Pediatric GI Pathways */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
            <div className="w-10 h-10 rounded-full bg-[#0A9DC4] text-white flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166] mt-0.5">
              <ClipboardList className="w-5 h-5 text-white" color="#ffffff" strokeWidth={2.25} />
            </div>
            <div className="pr-2 flex-1 min-w-0">
              <h3 className="text-[#0c264d] font-bold text-base mb-2">
                2026 Pediatric GI Pathways &amp; Atypical Pain Cues
              </h3>
              <p className="text-sm font-medium text-[#0c264d] leading-relaxed text-left bg-[#ffd166]/15 border-l-4 border-[#ffd166] rounded-r-lg p-3.5 mb-3">
                <strong className="font-bold">The Big Picture:</strong> Many autistic kids and teens either cannot describe internal aches in words or sense body signals differently, so stomach pain rarely sounds like &ldquo;my belly hurts.&rdquo; Updated 2026 pediatric care guidelines urge families and doctors to look for physical body-language clues instead. Pressing the belly over a couch arm, waking up distressed at night, frequent throat clearing, or sudden refusal of safe foods are all important warning signs. Jotting down these patterns for a week gives your doctor clear, actionable clues.
              </p>
              <p className="text-xs uppercase tracking-wider font-bold text-[#0A9DC4] mb-2 text-left">
                The Deeper Science
              </p>
              <div className="space-y-2">
                <div className="flex items-start gap-2.5">
                  <div className="w-2.5 h-2.5 rotate-45 bg-[#0A9DC4] mt-1.5 shrink-0" />
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    <strong className="text-[#0c264d]">April 2026 AGA–NASPGHAN &amp; Rome V Guidelines:</strong> Updated pediatric pathways (Pediatric Functional Constipation Clinical Care Pathway and 2026 Rome V Pediatric Upper GI Criteria) reaffirm that GI discomfort in autistic youth frequently appears through nonverbal cues rather than verbal complaints.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup>
                  </p>
                </div>
                <div className="flex items-start gap-2.5">
                  <div className="w-2.5 h-2.5 rotate-45 bg-[#576d8e] mt-1.5 shrink-0" />
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    <strong className="text-[#0c264d]">Key Cues to Log Before a Visit:</strong> Sudden spikes in irritability or aggression, nighttime waking, posturing (pressing the belly over furniture), grimacing, frequent throat clearing, and abrupt refusal of previously accepted safe foods.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Block 4: Zonulin Biology vs. Commercial Tests */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
            <div className="w-10 h-10 rounded-full bg-[#ffd166] text-[#0c264d] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0A9DC4] mt-0.5">
              <FlaskConical className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
            </div>
            <div className="pr-2 flex-1 min-w-0">
              <h3 className="text-[#0c264d] font-bold text-base mb-2">
                Zonulin Biology vs. Commercial &ldquo;Leaky Gut&rdquo; Lab Tests
              </h3>
              <p className="text-sm font-medium text-[#0c264d] leading-relaxed text-left bg-[#ffd166]/15 border-l-4 border-[#ffd166] rounded-r-lg p-3.5 mb-3">
                <strong className="font-bold">The Big Picture:</strong> The intestinal wall uses microscopic seals to control what passes from digested food into the bloodstream, and a natural protein called zonulin helps open and close those gates. University researchers are genuinely studying whether zonulin runs higher early in life, which is legitimate emerging science. However, cash-pay &ldquo;leaky gut&rdquo; stool kits marketed to families are a completely different story: independent lab checks showed that widely sold commercial kits often miss real zonulin and accidentally measure look-alike proteins instead. Families are much better served starting with a standard medical gastroenterology checkup.
              </p>
              <p className="text-xs uppercase tracking-wider font-bold text-[#0A9DC4] mb-2 text-left">
                The Deeper Science
              </p>
              <div className="space-y-2">
                <div className="flex items-start gap-2.5">
                  <div className="w-2.5 h-2.5 rotate-45 bg-[#0A9DC4] mt-1.5 shrink-0" />
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    <strong className="text-[#0c264d]">Foundational Zonulin Biology (Fasano, 2012):</strong> Identified <i>zonulin</i> (pre-haptoglobin-2) as a physiological regulator of the tight-junction seals between intestinal cells.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">10</sup>
                  </p>
                </div>
                <div className="flex items-start gap-2.5">
                  <div className="w-2.5 h-2.5 rotate-45 bg-[#576d8e] mt-1.5 shrink-0" />
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    <strong className="text-[#0c264d]">GEMMA Infant Birth Cohort (2026):</strong> Reported elevated zonulin months ahead of behavioral autism signs in at-risk infants in a university research setting.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">11</sup>
                  </p>
                </div>
                <div className="flex items-start gap-2.5">
                  <div className="w-2.5 h-2.5 rotate-45 bg-[#ffd166] border border-[#0c264d]/30 mt-1.5 shrink-0" />
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    <strong className="text-[#0c264d]">Commercial Kit Validation Warning (Scheffler et al., 2018):</strong> Proved that widely marketed commercial zonulin antibody kits (ELISA kits) frequently miss true zonulin and pick up look-alike proteins like properdin instead—reinforcing that standard GI workups come first.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">6</sup>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION 4: SPECIALIZED DIETARY PROTOCOLS (Gold #ffd166 Outer Card — Unpacked Inline Editable Cards with Canva Slate Headers, Individual w-64 WebPs & 4-Color Diamond Study Bullets)
      ========================================== */}
      <section
        id="gut-diet-protocols"
        className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root scroll-mt-6"
      >
        <p className="text-xs uppercase tracking-wider text-[#0c264d] font-bold text-center mb-1">
          Food Choices &amp; Safe-Food Guardrails
        </p>
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Dietary Protocols: Evidence, Trade-Offs &amp; Guardrails
        </h2>

        <p className="w-full text-sm text-slate-700 leading-relaxed text-left mb-8">
          Dietary changes are among the most common gut strategies families explore—yet also one of the easiest ways to unintentionally trigger constipation or nutrient shortfalls when sensory selectivity is present. Weighing sample-size limits alongside nutritional trade-offs protects growth and mealtime peace.
        </p>

        <div className="w-full space-y-5">
          {/* DIET CARD 1: GLUTEN-FREE / CASEIN-FREE (GFCF) */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#576d8e]"></div>

            <div className="bg-[#576d8e]/15 pl-6 pr-5 py-4 border-b border-[#576d8e]/25 flex flex-col items-center text-center gap-1.5">
              <span className="bg-[#0A9DC4] text-white text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded inline-block max-w-full leading-snug">
                Most Studied
              </span>
              <h3 className="text-[#0c264d] font-bold text-base text-center">
                Gluten-Free / Casein-Free (GFCF)
                <sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">5, 12, 13</sup>
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed text-center max-w-2xl">
                Small Sample Sizes (n), Blinding Trade-Offs &amp; Fiber Risks
              </p>
            </div>

            <div className="pl-6 pr-5 py-5 space-y-3.5">
              <ImageWithFallback
                src="/images/autism/autism-support-biomed-gut-diet-gfcf.webp"
                alt="Editorial illustration showing wheat bread, a milk carton, fortified leafy greens, and a neat clinic folder representing medical-first GFCF evaluation"
                className="block mx-auto w-96 max-w-full h-auto mb-5 rounded-lg shadow-sm border border-[#576d8e] bg-white"
              />

              <p className="text-sm font-medium text-[#0c264d] leading-relaxed text-left bg-[#ffd166]/15 border-l-4 border-[#ffd166] rounded-r-lg p-3.5">
                <strong className="font-bold">The Big Picture:</strong> Going gluten-free and dairy-free is the most talked-about autism diet, yet the science behind it remains surprisingly murky because almost every study has been tiny. When a trial only includes 14 to 20 children, it can easily miss a real benefit in a smaller subgroup—or make a normal developmental leap look like a breakthrough by chance. What we do know with certainty is that cutting dairy and fortified grains brings documented risks for calcium, vitamin D, B12, protein, constipation, and family mealtime stress. Because the downsides are well-known while group benefits remain unproven, doctors advise checking for celiac disease or dairy allergy first rather than starting a blanket GFCF diet.
              </p>

              <p className="text-xs uppercase tracking-wider font-bold text-[#0A9DC4] text-left">
                The Deeper Science
              </p>
              <div className="space-y-2.5">
                <div className="flex items-start gap-2.5">
                  <div className="w-2.5 h-2.5 rotate-45 bg-[#0A9DC4] mt-1.5 shrink-0" />
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    <strong className="text-[#0c264d]">Origin &amp; Study Limits:</strong> Originally proposed under the &ldquo;opioid excess&rdquo; idea (suggesting partly digested wheat and dairy proteins slip across a leaky gut wall), GFCF research is constrained by tiny sample sizes (<i>n</i>), high dropout rates from picky eating, and limited funding for large non-drug trials.
                  </p>
                </div>
                <div className="flex items-start gap-2.5">
                  <div className="w-2.5 h-2.5 rotate-45 bg-[#576d8e] mt-1.5 shrink-0" />
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    <strong className="text-[#0c264d]">Strict Double-Blind Trials (Risk of Missed Responders):</strong> Studies where neither families nor researchers knew who ate real gluten/casein versus identical decoy snacks stayed very small—Hyman et al. (2016, <i>n</i> = 14) and Elder et al. (2006, <i>n</i> = 15)—creating a high risk of false negatives (Type II error) if only a small subgroup reacts.
                  </p>
                </div>
                <div className="flex items-start gap-2.5">
                  <div className="w-2.5 h-2.5 rotate-45 bg-[#ffd166] border border-[#0c264d]/30 mt-1.5 shrink-0" />
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    <strong className="text-[#0c264d]">Larger Single-Blind Trials (Risk of Expectation Bias):</strong> Trials where parents knew what their child ate—Knivsberg et al. (2002, <i>n</i> = 20), Whiteley et al. (2010, <i>n</i> = 72), and Piwowarczyk et al. (2020, <i>n</i> = 66 testing gluten-free)—carry a higher risk of false positives (Type I error) from natural developmental leaps or parent hope.
                  </p>
                </div>
                <div className="flex items-start gap-2.5">
                  <div className="w-2.5 h-2.5 rotate-45 bg-[#0c264d] mt-1.5 shrink-0" />
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    <strong className="text-[#0c264d]">Pooled Meta-Analyses (Low GRADE Certainty):</strong> Keller et al. (2021; 6 trials, <i>N</i> = 143) found no significant change in clinician-rated core traits,<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">12</sup> whereas Quan et al. (2022; 8 mostly single-blind trials, <i>N</i> = 297) noted modest dips in repetitive behaviors and cognition without social or communication changes.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">13</sup>
                  </p>
                </div>
                <div className="flex items-start gap-2.5">
                  <div className="w-2.5 h-2.5 rotate-45 bg-[#0A9DC4] mt-1.5 shrink-0" />
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    <strong className="text-[#0c264d]">2025 Fiber &amp; Microbiome Caveat:</strong> Recent nutrition reviews warn that cutting grains often drops fermentable fiber, lowering beneficial <i>Bifidobacterium</i> and worsening chronic constipation.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">5</sup>
                  </p>
                </div>
              </div>

<ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed text-left pt-2 border-t border-gray-100">
                <li>
                  <strong className="text-[#0c264d]">Potential Upside:</strong> Provides clear, meaningful GI relief when an individual has confirmed celiac disease (always test before removing gluten), wheat or dairy allergy, or clinically observed lactose/casein intolerance.
                </li>
                <li>
                  <strong className="text-[#0c264d]">Key Downside / Risk:</strong> Eliminating dairy and fortified grains without careful dietitian-guided replacements carries well-documented risks for calcium, vitamin D, protein, and B12 shortfalls—alongside lower bone mineral density, worsened constipation, and substantial financial and mealtime burden.
                </li>
                <li>
                  <strong className="text-[#0c264d]">Evidence &amp; Practical Takeaway:</strong> Current evidence shows an absence of proof rather than proof of absence: researchers cannot credibly claim GFCF treats core autism traits, nor rule out benefit in a specific subgroup. Because nutritional downsides are well-documented while group-level benefits remain uncertain, clinicians generally advise medical rule-outs first—especially celiac blood testing <i>before</i> stopping gluten (since removing gluten beforehand can cause false-negative results) and allergy or lactose screening. If someone has already tried a GFCF diet and shows a clear, lasting improvement in comfort, sleep, or overall demeanor, treat that as a valuable medical clue rather than a cure for autism: follow up with a pediatrician or gastroenterologist to evaluate underlying causes such as celiac disease (noting that reintroducing gluten under medical guidance may be needed for accurate testing), lactose intolerance, EoE, or IBS-type sensitivity to wheat fructans. Keep in mind that non-celiac gluten sensitivity has no single reliable lab test—it is typically identified by ruling out medical conditions first and then confirming triggers through a time-limited, dietitian-guided personal elimination and reintroduction trial (<i>n</i>-of-1) with structured comfort logs rather than cash-pay IgG panels.
                </li>
              </ul>
            </div>
          </div>

          {/* DIET CARD 2: LOW-FODMAP, SCD & GAPS DIETS */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#576d8e]"></div>

            <div className="bg-[#576d8e]/15 pl-6 pr-5 py-4 border-b border-[#576d8e]/25 flex flex-col items-center text-center gap-1.5">
              <span className="bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded inline-block max-w-full leading-snug">
                Highly Restrictive
              </span>
              <h3 className="text-[#0c264d] font-bold text-base text-center">
                Low-FODMAP, SCD &amp; GAPS Diets
                <sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">5</sup>
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed text-center max-w-2xl">
                Restricting Fermentable Carbohydrates &amp; Complex Sugars
              </p>
            </div>

            <div className="pl-6 pr-5 py-5 space-y-3.5">
              <ImageWithFallback
                src="/images/autism/autism-support-biomed-gut-diet-fodmap.webp"
                alt="Editorial illustration showing sliced apples, whole-grain oats, warm soup, and a gentle calendar page representing short-term versus overly restrictive carbohydrate diets"
                className="block mx-auto w-96 max-w-full h-auto mb-5 rounded-lg shadow-sm border border-[#576d8e] bg-white"
              />

              <p className="text-sm font-medium text-[#0c264d] leading-relaxed text-left bg-[#ffd166]/15 border-l-4 border-[#ffd166] rounded-r-lg p-3.5">
                <strong className="font-bold">The Big Picture:</strong> These strict diets cut out large families of carbohydrates, grains, starches, and natural sugars in hopes of calming gas, bloating, or unwanted gut bacteria. While a short, dietitian-guided low-FODMAP check can sometimes help older teens or adults pinpoint IBS-type bloating triggers, none of these diets has strong clinical trials supporting routine use for autism. Staying on grain-free or low-FODMAP plans long-term actually starves helpful fiber-loving bacteria. For someone who already eats a narrow list of foods, heavy restrictions can quickly cause weight loss, nutrient gaps, and severe mealtime burnout.
              </p>

              <p className="text-xs uppercase tracking-wider font-bold text-[#0A9DC4] text-left">
                The Deeper Science
              </p>
              <div className="space-y-2.5">
                <div className="flex items-start gap-2.5">
                  <div className="w-2.5 h-2.5 rotate-45 bg-[#0A9DC4] mt-1.5 shrink-0" />
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    <strong className="text-[#0c264d]">Low-FODMAP Mechanism:</strong> Temporarily pauses specific fermentable carbohydrates (sugars that gas easily in the gut) to calm bloating or IBS-like abdominal pain before systematically reintroducing tolerated foods.
                  </p>
                </div>
                <div className="flex items-start gap-2.5">
                  <div className="w-2.5 h-2.5 rotate-45 bg-[#576d8e] mt-1.5 shrink-0" />
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    <strong className="text-[#0c264d]">SCD &amp; GAPS Evidence Gap:</strong> The Specific Carbohydrate Diet (SCD) and GAPS cut grains, starches, and complex sugars in favor of broths and fermented foods, yet neither has large randomized controlled trials supporting routine autism use.
                  </p>
                </div>
                <div className="flex items-start gap-2.5">
                  <div className="w-2.5 h-2.5 rotate-45 bg-[#ffd166] border border-[#0c264d]/30 mt-1.5 shrink-0" />
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    <strong className="text-[#0c264d]">2025 Prebiotic Fuel Warning:</strong> Nutritional reviews caution that staying on low-FODMAP or grain-free diets long-term cuts prebiotic fuel for beneficial <i>Bifidobacterium</i> and reduces microbial diversity.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">5</sup>
                  </p>
                </div>
              </div>

              <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed text-left pt-2 border-t border-gray-100">
                <li>
                  <strong className="text-[#0c264d]">Potential Upside:</strong> Short-term, dietitian-guided low-FODMAP trials may help identify specific carbohydrate triggers in older youth or adults with painful IBS-type bloating.
                </li>
                <li>
                  <strong className="text-[#0c264d]">Key Downside / Risk:</strong> Extended restriction is hard to sustain alongside sensory food selectivity, raising risks of calorie deficits, weight loss, micronutrient gaps, reduced microbial diversity, and family mealtime burnout.
                </li>
              </ul>
            </div>
          </div>

          {/* DIET CARD 3: EMULSIFIERS & TARGETED ELIMINATION TRIALS */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#576d8e]"></div>

            <div className="bg-[#576d8e]/15 pl-6 pr-5 py-4 border-b border-[#576d8e]/25 flex flex-col items-center text-center gap-1.5">
              <span className="bg-[#0A9DC4] text-white text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded inline-block max-w-full leading-snug">
                Symptom-Guided
              </span>
              <h3 className="text-[#0c264d] font-bold text-base text-center">
                Emulsifiers &amp; Targeted Elimination Trials
                <sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">14</sup>
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed text-center max-w-2xl">
                Food Additives, Dyes &amp; Structured Reintroduction
              </p>
            </div>

            <div className="pl-6 pr-5 py-5 space-y-3.5">
              <ImageWithFallback
                src="/images/autism/autism-support-biomed-gut-diet-emulsifiers.webp"
                alt="Editorial illustration showing packaged snack swaps beside fresh whole foods and a daily comfort notebook representing targeted single-variable food trials"
                className="block mx-auto w-96 max-w-full h-auto mb-5 rounded-lg shadow-sm border border-[#576d8e] bg-white"
              />

              <p className="text-sm font-medium text-[#0c264d] leading-relaxed text-left bg-[#ffd166]/15 border-l-4 border-[#ffd166] rounded-r-lg p-3.5">
                <strong className="font-bold">The Big Picture:</strong> Instead of banning entire food groups like all wheat or all dairy indefinitely, newer research points toward smaller, smarter experiments. A major 2025 study found that gut bacteria in autistic children may react more strongly to certain packaged-food stabilizers called emulsifiers. Pausing just one specific additive or suspected trigger food for a short window—keeping a simple comfort log, then reintroducing it to check—lets families test real-life effects cleanly. This narrower approach protects safe foods while keeping family meals far less stressful.
              </p>

              <p className="text-xs uppercase tracking-wider font-bold text-[#0A9DC4] text-left">
                The Deeper Science
              </p>
              <div className="space-y-2.5">
                <div className="flex items-start gap-2.5">
                  <div className="w-2.5 h-2.5 rotate-45 bg-[#0A9DC4] mt-1.5 shrink-0" />
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    <strong className="text-[#0c264d]">818-Child Emulsifier Cohort (December 2025, <i>Nature Communications</i>):</strong> Noted heightened microbial sensitivity to synthetic emulsifiers (packaged-food stabilizers such as polysorbate-80 and carrageenan) in autistic participants compared to peers.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">14</sup>
                  </p>
                </div>
                <div className="flex items-start gap-2.5">
                  <div className="w-2.5 h-2.5 rotate-45 bg-[#576d8e] mt-1.5 shrink-0" />
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    <strong className="text-[#0c264d]">Single-Variable Reintroduction Method:</strong> Short-term, symptom-logged trials pausing synthetic dyes, specific emulsifiers, or one suspected allergen—followed by planned reintroduction—let families test triggers without shrinking safe foods unnecessarily.
                  </p>
                </div>
              </div>

              <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed text-left pt-2 border-t border-gray-100">
                <li>
                  <strong className="text-[#0c264d]">Potential Upside:</strong> Keeps the overall diet broader and less stressful while testing whether specific ultra-processed additives or food triggers worsen bloating, stools, or irritability.
                </li>
                <li>
                  <strong className="text-[#0c264d]">Key Downside / Risk:</strong> Multi-trigger or low-oxalate protocols have limited autism-specific trial evidence; stacking restrictions without systematic reintroduction often narrows an already small food repertoire.
                </li>
              </ul>
            </div>
          </div>

          {/* DIET CARD 4: SENSORY SELECTIVITY, ARFID & BREAKING THE CYCLE */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#576d8e]"></div>

            <div className="bg-[#576d8e]/15 pl-6 pr-5 py-4 border-b border-[#576d8e]/25 flex flex-col items-center text-center gap-1.5">
              <span className="bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded inline-block max-w-full leading-snug">
                Critical Guardrail
              </span>
              <h3 className="text-[#0c264d] font-bold text-base text-center">
                Sensory Selectivity, ARFID &amp; Breaking the Cycle
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed text-center max-w-2xl">
                Protecting Safe Foods, Fiber &amp; Micronutrients
              </p>
            </div>

            <div className="pl-6 pr-5 py-5 space-y-3.5">
              <ImageWithFallback
                src="/images/autism/autism-support-biomed-gut-diet-arfid.webp"
                alt="Editorial illustration showing a calm divided plate with familiar safe foods alongside a clear glass of dissolvable prebiotic fiber representing sensory-respectful nutrition"
                className="block mx-auto w-96 max-w-full h-auto mb-5 rounded-lg shadow-sm border border-[#576d8e] bg-white"
              />

              <p className="text-sm font-medium text-[#0c264d] leading-relaxed text-left bg-[#ffd166]/15 border-l-4 border-[#ffd166] rounded-r-lg p-3.5">
                <strong className="font-bold">The Big Picture:</strong> Many autistic children and adults experience intense sensory aversions to food textures, smells, or flavors—or a clinical feeding condition called ARFID—meaning they depend on a small set of predictable safe foods to stay nourished. This can create a tough loop where low fiber leads to constipation and stomach pain, which in turn makes trying new foods feel even harder. Removing a person&apos;s few accepted foods without sensory-friendly replacements can rapidly backfire, deepening food refusal and anxiety. Protecting reliable nourishment and a calm relationship with eating always comes first.
              </p>

              <p className="text-xs uppercase tracking-wider font-bold text-[#0A9DC4] text-left">
                The Deeper Science
              </p>
              <div className="space-y-2.5">
                <div className="flex items-start gap-2.5">
                  <div className="w-2.5 h-2.5 rotate-45 bg-[#0A9DC4] mt-1.5 shrink-0" />
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    <strong className="text-[#0c264d]">Sensory Selectivity &amp; ARFID Overlap:</strong> Many autistic children and adults experience intense sensory food aversions or co-occurring Avoidant/Restrictive Food Intake Disorder (ARFID), relying on a small set of predictable safe foods.
                  </p>
                </div>
                <div className="flex items-start gap-2.5">
                  <div className="w-2.5 h-2.5 rotate-45 bg-[#576d8e] mt-1.5 shrink-0" />
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    <strong className="text-[#0c264d]">The Fiber–Pain Feedback Loop:</strong> Current nutrition guidance highlights a self-reinforcing cycle where sensory restriction lowers fiber and micronutrient intake, narrowing microbial diversity and worsening constipation and abdominal pain—meaning removing accepted foods without sensory-safe replacements quickly backfires.
                  </p>
                </div>
              </div>

              <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed text-left pt-2 border-t border-gray-100">
                <li>
                  <strong className="text-[#0c264d]">Potential Upside:</strong> Gradual, pressure-free food expansion paired with clinician-guided, clear dissolvable prebiotic fibers (such as partially hydrolyzed guar gum or GOS) supports regularity while honoring sensory limits.
                </li>
                <li>
                  <strong className="text-[#0c264d]">Key Downside / Risk:</strong> Unmonitored elimination diets deepen mealtime anxiety, heighten food refusal, and increase risks of iron, zinc, calcium, vitamin D, and B12 deficiencies.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION 5: MICROBIOME THERAPIES, ACTIVE TRIALS & VIDEO (Dark Cyan #0A9DC4 Outer Card — Aligned Canva Slate 2-Column Header Cards with Snug Next-Line Pills + 4-Color Diamond Study Bullets)
      ========================================== */}
      <section
        id="gut-microbiome-therapies"
        className="bg-[#0A9DC4]/15 border-2 border-[#0A9DC4] rounded-xl p-6 shadow-sm flow-root scroll-mt-6"
      >
        <p className="text-xs uppercase tracking-wider text-[#0c264d] font-bold text-center mb-1">
          Deeper Science &amp; Clinical Trials Archive
        </p>
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Microbiome Therapies, Active 2025–2026 Trials &amp; Expert Context
        </h2>

        <p className="w-full text-sm text-slate-700 leading-relaxed text-left mb-8">
          Clinical research on probiotics, prebiotics, and fecal microbiota transplantation (FMT) accelerated sharply in 2025 and 2026. Comparing completed trial data against active Phase II protocols clarifies what is safe today versus what remains strictly experimental.
        </p>

        {/* 2-Column Comparison Cards — Canva Slate Header Bars & Side Borders, Snug Next-Line Pills */}
        <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          {/* Left Card: Probiotics, Prebiotics & Active Strain Trials */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden flex flex-col min-w-0">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#576d8e]"></div>
            <div className="bg-[#576d8e]/15 pl-6 pr-5 py-3 border-b border-[#576d8e]/25 flex flex-col items-start justify-start gap-1.5 md:min-h-[5.5rem]">
              <h3 className="text-[#0c264d] font-bold text-base leading-snug">
                Probiotics, Prebiotics &amp; Defined-Strain RCTs
              </h3>
              <span className="bg-[#0A9DC4] text-white text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded inline-block max-w-full leading-snug">
                GI-Focused
              </span>
            </div>
            <div className="pl-6 pr-5 py-5 flex-1 space-y-3">
              <p className="text-sm font-medium text-[#0c264d] leading-relaxed text-left bg-[#ffd166]/15 border-l-4 border-[#ffd166] rounded-r-lg p-3.5">
                <strong className="font-bold">The Big Picture:</strong> Probiotics are live helpful bacteria, while prebiotics are gentle fibers that feed the good bacteria already living in your gut. Looking across 15 clinical trials, these supplements are generally safe and help relieve constipation or stomach aches far more reliably than they change core autism traits. Because different bacterial strains do different jobs, researchers now test exact named strains rather than generic store blends. Families should still review any supplement with a doctor first—especially for anyone with a weakened immune system.
              </p>
              <p className="text-xs uppercase tracking-wider font-bold text-[#0A9DC4] text-left">
                The Deeper Science
              </p>
              <div className="space-y-2.5">
                <div className="flex items-start gap-2.5">
                  <div className="w-2.5 h-2.5 rotate-45 bg-[#0A9DC4] mt-1.5 shrink-0" />
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    <strong className="text-[#0c264d]">Earlier Meta-Analysis (Song et al., 2022):</strong> Found no statistically significant pooled change from small earlier trials.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">15</sup>
                  </p>
                </div>
                <div className="flex items-start gap-2.5">
                  <div className="w-2.5 h-2.5 rotate-45 bg-[#576d8e] mt-1.5 shrink-0" />
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    <strong className="text-[#0c264d]">180-Child Placebo-Controlled Trial (March 2025, <i>BMJ Paediatrics Open</i>):</strong> Randomized 90 autistic children to probiotics vs. 90 to placebo and reported greater reductions on a standard social-behavior rating scale (SRS-2).<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">16</sup>
                  </p>
                </div>
                <div className="flex items-start gap-2.5">
                  <div className="w-2.5 h-2.5 rotate-45 bg-[#ffd166] border border-[#0c264d]/30 mt-1.5 shrink-0" />
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    <strong className="text-[#0c264d]">15-Trial Systematic Review (September 2026; 1,015 Participants):</strong> Concluded prebiotics and probiotics are generally safe and more consistently helpful for relieving GI symptoms (constipation and belly discomfort) than altering core traits—noting GOS and FOS fibers reliably boost <i>Bifidobacterium</i>; GEMMA also tested a 6-month synbiotic arm with modest signals.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">4, 11</sup>
                  </p>
                </div>
                <div className="flex items-start gap-2.5">
                  <div className="w-2.5 h-2.5 rotate-45 bg-[#0c264d] mt-1.5 shrink-0" />
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    <strong className="text-[#0c264d]">Active 2025–2026 Strain-Specific Trials:</strong> Testing exact doses—<i>Limosilactobacillus reuteri</i> oil drops (NCT07845253), <i>Lactobacillus rhamnosus</i> GG (PASD, NCT07345585), 50-billion-CFU three-strain <i>Lactobacillus</i> (Bio-K+ PROBI-O-TISM, NCT06906068), and an 8-strain blend (PROBAUT, NCT06448767).
                  </p>
                </div>
                <div className="flex items-start gap-2.5">
                  <div className="w-2.5 h-2.5 rotate-45 bg-[#0A9DC4] mt-1.5 shrink-0" />
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    <strong className="text-[#0c264d]">Practical Reality:</strong> Results vary by strain, dose, and baseline diet, so no single probiotic is standard of care; OTC supplements lack pre-market FDA purity approval and require doctor clearance if immunocompromised or using a central line.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Card: FMT / MTT Trials, Criteria & Safety */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden flex flex-col min-w-0">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#576d8e]"></div>
            <div className="bg-[#576d8e]/15 pl-6 pr-5 py-3 border-b border-[#576d8e]/25 flex flex-col items-start justify-start gap-1.5 md:min-h-[5.5rem]">
              <h3 className="text-[#0c264d] font-bold text-base leading-snug">
                FMT / MTT Trials, Eligibility &amp; Safety
              </h3>
              <span className="bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded inline-block max-w-full leading-snug">
                Experimental
              </span>
            </div>
            <div className="pl-6 pr-5 py-5 flex-1 space-y-3">
              <p className="text-sm font-medium text-[#0c264d] leading-relaxed text-left bg-[#ffd166]/15 border-l-4 border-[#ffd166] rounded-r-lg p-3.5">
                <strong className="font-bold">The Big Picture:</strong> Fecal microbiota transplantation—often called a stool transplant—transfers screened gut microbes from a healthy donor to try to rebalance an unsettled digestive tract. Small early studies without placebo groups sparked excitement, and tightly monitored hospital trials are now testing both standard and gentler methods. Even so, FMT is strictly experimental and is not FDA-approved for autism. Trying unregulated clinics or do-it-yourself versions carries serious infection risks, so this approach belongs only inside approved medical trials.
              </p>
              <p className="text-xs uppercase tracking-wider font-bold text-[#0A9DC4] text-left">
                The Deeper Science
              </p>
              <div className="space-y-2.5">
                <div className="flex items-start gap-2.5">
                  <div className="w-2.5 h-2.5 rotate-45 bg-[#0A9DC4] mt-1.5 shrink-0" />
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    <strong className="text-[#0c264d]">Unblinded Follow-Up (Kang et al., 2019):</strong> An 18-child open-label 2-year follow-up reported sustained GI and behavioral improvements after Microbiota Transfer Therapy.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">17</sup>
                  </p>
                </div>
                <div className="flex items-start gap-2.5">
                  <div className="w-2.5 h-2.5 rotate-45 bg-[#576d8e] mt-1.5 shrink-0" />
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    <strong className="text-[#0c264d]">Active Phase II &amp; Antibiotic-Sparing Trials (2025–2026):</strong> Phase II studies ran in France (EU CT 2025-520539-17-00), Taiwan (NCT06290258), and additional centers (NCT06503978, NCT07105267), alongside a March 2026 <i>Frontiers in Pediatrics</i> study testing a gentler hydrogen-nanobubble FMT preparation without pre-treatment antibiotics.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">18</sup>
                  </p>
                </div>
                <div className="flex items-start gap-2.5">
                  <div className="w-2.5 h-2.5 rotate-45 bg-[#ffd166] border border-[#0c264d]/30 mt-1.5 shrink-0" />
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    <strong className="text-[#0c264d]">Typical Trial Criteria &amp; Regimens:</strong> Regulated protocols usually require a standardized diagnosis (ADOS-2, ADI-R, or CARS-2), chronic GI symptoms lasting 6–12+ months, and 2+ months of stable baseline care; traditional MTT pairs 4–14 days of oral vancomycin, a bowel cleanse, and acid suppression with donor microbiota.
                  </p>
                </div>
                <div className="flex items-start gap-2.5">
                  <div className="w-2.5 h-2.5 rotate-45 bg-[#0c264d] mt-1.5 shrink-0" />
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    <strong className="text-[#0c264d]">Safety &amp; Regulatory Status (2025, <i>Gut Microbes</i>):</strong> Rigorously screened trial preparations caused mostly mild, temporary side effects (loose stools, nausea, mild cramping),<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">19</sup> yet <strong>FMT is not FDA-approved for autism</strong> and carries serious antibiotic-resistant infection risks in DIY or unregulated clinic settings.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* V5 Style B: Dark Slate YouTube Feature Card with Warm Gold Frame */}
        <div className="bg-slate-900 p-6 rounded-lg shadow-lg border-2 border-[#ffd166] max-w-2xl mx-auto w-full my-6">
          <h3 className="text-white font-bold mb-4 text-xl text-center font-spartan">
            Video: The Microbiome, Autism &amp; the Gut-Brain Axis (Dr. Alexander Khoruts)
          </h3>
          <div className="relative w-full overflow-hidden pt-[56.25%] rounded-md shadow-2xl">
            <iframe
              className="absolute top-0 left-0 w-full h-full"
              src="https://www.youtube.com/embed/thXWPuL68EU?rel=0"
              title="Dr. Alexander Khoruts discusses the role of the microbiome in autism and the gut-brain axis"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
          <p className="text-xs text-slate-300 leading-relaxed text-left mt-4">
            University of Minnesota Mini Medical School lecture examining how clinicians view the gut-brain axis, microbiome science, and investigational microbiota therapies in autism care.
          </p>
        </div>

        {/* Bare Open High-Contrast Icon Safety Callout */}
        <div className="w-full bg-white p-5 rounded-xl border border-[#ffd166] shadow-sm relative overflow-hidden">
          <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
          <div className="pl-2 flex flex-col sm:flex-row items-start gap-4">
            <ShieldAlert
              className="w-6 h-6 text-[#0A9DC4] shrink-0 mt-0.5"
              color="#0A9DC4"
              strokeWidth={2.25}
            />
            <div className="flex-1 min-w-0">
              <h3 className="text-[#0c264d] font-bold text-base mb-1">
                Avoid Unproven &ldquo;Gut Reset&rdquo; Antimicrobials &amp; Unregulated FMT
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed text-left">
                Long courses of harsh herbal antimicrobials, unverified anti-yeast cleanses, or repeat broad-spectrum antibiotics without documented infection can strip protective gut bacteria, irritate the intestinal lining, and worsen constipation or abdominal pain. Any experimental FMT participation should remain strictly inside ethics-reviewed (IRB-approved), donor-screened clinical trials.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION 6: EMERGING DIAGNOSTICS (Gold #ffd166 Outer Card — Canva Slate Header Drawers & Side Borders, Snug Next-Line Pills + 4-Color Diamond Study Bullets)
      ========================================== */}
      <section
        id="gut-emerging-diagnostics"
        className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root scroll-mt-6"
      >
        <p className="text-xs uppercase tracking-wider text-[#0c264d] font-bold text-center mb-1">
          Reading Lab Headlines Critically
        </p>
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Emerging Diagnostics: The 2026 Urine Metabolite Screening Study
        </h2>

        <p className="w-full text-sm text-slate-700 leading-relaxed text-left mb-8">
          Headlines in 2026 drew wide attention to a new urine-based screening test measuring chemical byproducts from gut microbes. Understanding exactly what the test measures—and its important current limits—helps parents read lab marketing with clear eyes.
        </p>

        <div className="w-full space-y-4">
          {/* Full-Width Overview Card — Canva Slate Header & Side Border */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#576d8e]"></div>
            <div className="bg-[#576d8e]/15 pl-6 pr-5 py-3.5 border-b border-[#576d8e]/25 flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-[#0c264d] font-bold text-base min-w-0 leading-snug">
                The Microbially-Derived Metabolite (MDM) System (May 2026)<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">7</sup>
              </h3>
              <span className="bg-[#0A9DC4] text-white text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded inline-block max-w-full leading-snug">
                Early Validation
              </span>
            </div>
            <div className="pl-6 pr-5 py-5 space-y-3">
              <p className="text-sm font-medium text-[#0c264d] leading-relaxed text-left bg-[#ffd166]/15 border-l-4 border-[#ffd166] rounded-r-lg p-3.5">
                <strong className="font-bold">The Big Picture:</strong> In 2026, news stories highlighted a new morning urine test developed by university researchers to screen for gut-linked biology in autism. Rather than scanning human DNA, the test looks for 17 tiny chemical leftovers produced by gut bacteria and yeast. The goal is to explore whether a specific subgroup of autistic children shares a recognizable gut-chemistry pattern. While the lab technology itself is very precise, the test is still in early pilot research rather than routine medical care.
              </p>
              <p className="text-xs uppercase tracking-wider font-bold text-[#0A9DC4] text-left">
                The Deeper Science
              </p>
              <div className="space-y-2">
                <div className="flex items-start gap-2.5">
                  <div className="w-2.5 h-2.5 rotate-45 bg-[#0A9DC4] mt-1.5 shrink-0" />
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    <strong className="text-[#0c264d]">ASU &amp; Harvard Medical School Study (May 2026, <i>Molecular Psychiatry</i>):</strong> Described a high-precision liquid chromatography–mass spectrometry (LC-MS) method measuring <strong>17 small molecules produced by gut bacteria and yeast</strong> in a morning urine sample rather than human DNA.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">7</sup>
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* 2-Column Breakdown — Canva Slate Header Bars & Side Borders, Snug Next-Line Pills */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 relative overflow-hidden flex flex-col">
              <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#576d8e]"></div>
              <div className="bg-[#576d8e]/15 pl-6 pr-5 py-3 border-b border-[#576d8e]/25 flex flex-col items-start justify-start gap-1.5 md:min-h-[5.5rem]">
                <h3 className="text-[#0c264d] font-bold text-base leading-snug">
                  What It Measures &amp; Initial Trial Scoring
                </h3>
                <span className="bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded inline-block max-w-full leading-snug">
                  99-Child Pilot
                </span>
              </div>
              <div className="pl-6 pr-5 py-5 flex-1 space-y-3">
                <p className="text-sm font-medium text-[#0c264d] leading-relaxed text-left bg-[#ffd166]/15 border-l-4 border-[#ffd166] rounded-r-lg p-3.5">
                  <strong className="font-bold">The Big Picture:</strong> The test checks for breakdown chemicals that enter urine after gut bacteria and yeast process protein building blocks from food. In its first pilot study of 99 children, most autistic participants had several of these markers running far higher than neurotypical peers. On paper, those initial accuracy scores looked remarkably strong, which explains why the study generated major headlines.
                </p>
                <div className="space-y-2.5">
                  <div className="flex items-start gap-2.5">
                    <div className="w-2.5 h-2.5 rotate-45 bg-[#0A9DC4] mt-1.5 shrink-0" />
                    <p className="text-xs text-slate-700 leading-relaxed text-left">
                      <strong className="text-[#0c264d]">Chemical Groups:</strong> Tracks breakdown products of dietary amino acids (tyrosine, tryptophan, and phenylalanine—such as phenolic and indolic byproducts including <i>p</i>-cresol and indole compounds) alongside yeast markers tied to gut <i>Candida</i>.
                    </p>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <div className="w-2.5 h-2.5 rotate-45 bg-[#576d8e] mt-1.5 shrink-0" />
                    <p className="text-xs text-slate-700 leading-relaxed text-left">
                      <strong className="text-[#0c264d]">99-Child Pilot Findings:</strong> Across 52 autistic and 47 neurotypical children (ages 2–11), autistic participants averaged three metabolites elevated above the highest neurotypical reference levels (sometimes 100 to 1,000 times higher), identifying a proposed &ldquo;ASD-MDM&rdquo; subgroup with 90% sensitivity and 100% specificity.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">7</sup>
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-200 relative overflow-hidden flex flex-col">
              <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#576d8e]"></div>
              <div className="bg-[#576d8e]/15 pl-6 pr-5 py-3 border-b border-[#576d8e]/25 flex flex-col items-start justify-start gap-1.5 md:min-h-[5.5rem]">
                <h3 className="text-[#0c264d] font-bold text-base leading-snug">
                  Critical Limitations Parents Should Know
                </h3>
                <span className="bg-[#0A9DC4] text-white text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded inline-block max-w-full leading-snug">
                  Caveats
                </span>
              </div>
              <div className="pl-6 pr-5 py-5 flex-1 space-y-3">
                <p className="text-sm font-medium text-[#0c264d] leading-relaxed text-left bg-[#ffd166]/15 border-l-4 border-[#ffd166] rounded-r-lg p-3.5">
                  <strong className="font-bold">The Big Picture:</strong> Early results from a small 99-child study often look cleaner than they hold up once tested in everyday clinics. Most importantly, this pilot did not account for what the children ate, their body weight, or what medications they took—all of which strongly change urine chemistry. Even though commercial partner labs have begun selling the test, it cannot diagnose autism on its own and still needs large multi-center trials to prove what those markers really mean.
                </p>
                <div className="space-y-2.5">
                  <div className="flex items-start gap-2.5">
                    <div className="w-2.5 h-2.5 rotate-45 bg-[#ffd166] border border-[#0c264d]/30 mt-1.5 shrink-0" />
                    <p className="text-xs text-slate-700 leading-relaxed text-left">
                      <strong className="text-[#0c264d]">Uncontrolled Factors:</strong> The 99-child sample is small, excluded single-gene syndromes (such as Fragile X), and <strong>did not control for diet, body mass index (BMI), or medications</strong>—all of which heavily shift urine levels of microbial byproducts.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">7</sup>
                    </p>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <div className="w-2.5 h-2.5 rotate-45 bg-[#0c264d] mt-1.5 shrink-0" />
                    <p className="text-xs text-slate-700 leading-relaxed text-left">
                      <strong className="text-[#0c264d]">Not a Standalone Diagnostic:</strong> Although commercial testing has begun through partner labs, both the authors and independent clinicians stress that the test cannot replace a full developmental evaluation and needs large multi-site trials to verify whether markers reflect a true biological subtype or downstream diet and GI effects.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION 7: RESEARCH HISTORY — THE CAUSE-VS-DIET DEBATE (Dark Cyan #0A9DC4 Outer Card — Scientific Cascade with Dark Cyan & Gold Double-Ring Badges + 4-Color Diamond Study Bullets)
      ========================================== */}
      <section
        id="gut-history-debate"
        className="bg-[#0A9DC4]/15 border-2 border-[#0A9DC4] rounded-xl p-6 shadow-sm flow-root scroll-mt-6"
      >
        <p className="text-xs uppercase tracking-wider text-[#0c264d] font-bold text-center mb-1">
          Historical Context &amp; Research Evolution
        </p>
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          The Gut-Brain Axis &amp; The Cause-vs-Diet Debate
        </h2>

        <p className="w-full text-sm text-slate-700 leading-relaxed text-left mb-8">
          The digestive tract and the brain talk to each other nonstop through nerves, immune signals, and chemical messengers made by gut microbes—a two-way network called the gut-brain axis. Here is how scientific thinking on gut microbes and autism evolved from early mouse models to large 2025–2026 human birth cohorts:
        </p>

        {/* Scientific Cascade: How the Evidence Evolved (No Misleading Numbers) */}
        <div className="w-full relative pl-6 sm:pl-8 space-y-5 mb-8">
          <div className="absolute left-2 sm:left-3 top-4 bottom-4 w-0.5 bg-[#0A9DC4]/50"></div>

          {/* Stage 1: Then */}
          <div className="relative bg-white p-5 rounded-xl border border-gray-200 shadow-sm">
            <div className="absolute -left-[22px] sm:-left-[26px] top-6 w-3 h-3 rounded-full bg-[#0A9DC4] ring-4 ring-white"></div>
            <div className="flex flex-col sm:flex-row items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-[#0A9DC4] text-white flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166] mt-0.5">
                <Clock className="w-5 h-5 text-white" color="#ffffff" strokeWidth={2.25} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2.5 mb-2.5">
                  <span className="bg-[#0A9DC4] text-white text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded inline-block max-w-full leading-snug">
                    Then · Early Hypotheses
                  </span>
                  <h3 className="text-[#0c264d] font-bold text-base">
                    Small Snapshots &amp; Preclinical Mouse Models
                  </h3>
                </div>
                <p className="text-sm font-medium text-[#0c264d] leading-relaxed text-left bg-[#ffd166]/15 border-l-4 border-[#ffd166] rounded-r-lg p-3.5 mb-3">
                  <strong className="font-bold">The Big Picture:</strong> Early interest in the gut-autism connection came mostly from small, one-time stool tests in older children and laboratory experiments on mice. Those mouse studies showed that changing gut bacteria could change animal behavior, which sparked big hopes that fixing the gut might reshape autism. The catch was that one-time snapshots of older children could never solve the chicken-and-egg problem: did different gut bacteria influence brain development, or did years of selective eating and medications simply change the gut?
                </p>
                <p className="text-xs uppercase tracking-wider font-bold text-[#0A9DC4] mb-2 text-left">
                  The Deeper Science
                </p>
                <div className="space-y-2">
                  <div className="flex items-start gap-2.5">
                    <div className="w-2.5 h-2.5 rotate-45 bg-[#0A9DC4] mt-1.5 shrink-0" />
                    <p className="text-xs text-slate-700 leading-relaxed text-left">
                      <strong className="text-[#0c264d]">Preclinical Rodent Experiments (MacFabe, 2012; Hsiao et al., 2013):</strong> Research on propionic acid (PPA) and maternal immune activation mouse models showed that microbial byproducts and gut-wall shifts could alter rodent behavior.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">20, 21</sup>
                    </p>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <div className="w-2.5 h-2.5 rotate-45 bg-[#576d8e] mt-1.5 shrink-0" />
                    <p className="text-xs text-slate-700 leading-relaxed text-left">
                      <strong className="text-[#0c264d]">Snapshot Limitation:</strong> Small cross-sectional stool comparisons in older children could not distinguish whether gut microbes shaped brain development or simply reflected years of selective eating and medication use.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Stage 2: Why It Shifted */}
          <div className="relative bg-white p-5 rounded-xl border border-gray-200 shadow-sm">
            <div className="absolute -left-[22px] sm:-left-[26px] top-6 w-3 h-3 rounded-full bg-[#ffd166] ring-4 ring-white"></div>
            <div className="flex flex-col sm:flex-row items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-[#ffd166] text-[#0c264d] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0A9DC4] mt-0.5">
                <Scale className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2.5 mb-2.5">
                  <span className="bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded inline-block max-w-full leading-snug">
                    Why It Shifted · Rigorous Critique
                  </span>
                  <h3 className="text-[#0c264d] font-bold text-base">
                    Diet Confounding &amp; The 2025 Scientific Pushback
                  </h3>
                </div>
                <p className="text-sm font-medium text-[#0c264d] leading-relaxed text-left bg-[#ffd166]/15 border-l-4 border-[#ffd166] rounded-r-lg p-3.5 mb-3">
                  <strong className="font-bold">The Big Picture:</strong> When scientists finally ran larger human studies that tracked what kids actually ate, a much simpler explanation jumped out. Sensory picky eating—such as eating a smaller variety of foods and fewer vegetables—accounted for a large share of the gut differences researchers had been seeing. In late 2025, leading neuroscientists pushed back publicly on older gut-autism headlines, pointing out that tiny sample sizes, contradictory results, and mouse studies had been stretched far beyond what the human evidence proved.
                </p>
                <p className="text-xs uppercase tracking-wider font-bold text-[#0A9DC4] mb-2 text-left">
                  The Deeper Science
                </p>
                <div className="space-y-2">
                  <div className="flex items-start gap-2.5">
                    <div className="w-2.5 h-2.5 rotate-45 bg-[#0A9DC4] mt-1.5 shrink-0" />
                    <p className="text-xs text-slate-700 leading-relaxed text-left">
                      <strong className="text-[#0c264d]">Landmark Diet-Mediation Study (Yap et al., 2021, <i>Cell</i>):</strong> Showed that autism-related food selectivity largely mediated (drove) gut microbiome differences and looser stool consistency.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">22</sup>
                    </p>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <div className="w-2.5 h-2.5 rotate-45 bg-[#576d8e] mt-1.5 shrink-0" />
                    <p className="text-xs text-slate-700 leading-relaxed text-left">
                      <strong className="text-[#0c264d]">Family Comparison Study (November 2025, <i>Nutrients</i>):</strong> Found similar gut microbial diversity across autistic children and their non-autistic relatives even while eating habits differed sharply (fewer vegetables and more sweets).<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">23</sup>
                    </p>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <div className="w-2.5 h-2.5 rotate-45 bg-[#ffd166] border border-[#0c264d]/30 mt-1.5 shrink-0" />
                    <p className="text-xs text-slate-700 leading-relaxed text-left">
                      <strong className="text-[#0c264d]">Methodological Critique (November 2025, <i>Neuron</i> / <i>Science</i>):</strong> Argued that much older gut-autism literature suffered from small samples, inconsistent results, and over-reliance on mouse models—urging far stricter statistical standards.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">24</sup>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Stage 3: Now */}
          <div className="relative bg-white p-5 rounded-xl border border-gray-200 shadow-sm">
            <div className="absolute -left-[22px] sm:-left-[26px] top-6 w-3 h-3 rounded-full bg-[#0A9DC4] ring-4 ring-white"></div>
            <div className="flex flex-col sm:flex-row items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-[#0A9DC4] text-white flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166] mt-0.5">
                <Sparkles className="w-5 h-5 text-white" color="#ffffff" strokeWidth={2.25} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2.5 mb-2.5">
                  <span className="bg-[#0A9DC4] text-white text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded inline-block max-w-full leading-snug">
                    Now · 2025–2026 Breakthroughs
                  </span>
                  <h3 className="text-[#0c264d] font-bold text-base">
                    Diet-Sensitive Biology &amp; The GEMMA Birth Cohort
                  </h3>
                </div>
                <p className="text-sm font-medium text-[#0c264d] leading-relaxed text-left bg-[#ffd166]/15 border-l-4 border-[#ffd166] rounded-r-lg p-3.5 mb-3">
                  <strong className="font-bold">The Big Picture:</strong> Today&apos;s science points to a two-way street rather than an all-or-nothing answer. Selective eating clearly shapes gut bacteria, yet newer large studies also suggest that autistic microbiomes may react differently to certain packaged-food additives. Even more intriguing, a decade-long study tracking babies from birth found subtle gut and inflammation shifts appearing months before autism traits emerged. Researchers are now working to confirm whether those early clues hold up in the broader public.
                </p>
                <p className="text-xs uppercase tracking-wider font-bold text-[#0A9DC4] mb-2 text-left">
                  The Deeper Science
                </p>
                <div className="space-y-2">
                  <div className="flex items-start gap-2.5">
                    <div className="w-2.5 h-2.5 rotate-45 bg-[#0A9DC4] mt-1.5 shrink-0" />
                    <p className="text-xs text-slate-700 leading-relaxed text-left">
                      <strong className="text-[#0c264d]">Multi-Layer Biological Profiles (Morton et al., 2023; Su et al., 2024):</strong> Large multi-omic datasets identified reproducible molecular and multikingdom gut-brain signatures pointing to a nuanced two-way interaction.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">25, 26</sup>
                    </p>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <div className="w-2.5 h-2.5 rotate-45 bg-[#576d8e] mt-1.5 shrink-0" />
                    <p className="text-xs text-slate-700 leading-relaxed text-left">
                      <strong className="text-[#0c264d]">818-Child Cohort (December 2025, <i>Nature Communications</i>):</strong> Across 462 ASD and 356 control children, confirmed poorer diet quality tracked with selective eating and GI symptoms while uncovering heightened microbial sensitivity to synthetic emulsifiers like polysorbate-80 and carrageenan.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">14</sup>
                    </p>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <div className="w-2.5 h-2.5 rotate-45 bg-[#ffd166] border border-[#0c264d]/30 mt-1.5 shrink-0" />
                    <p className="text-xs text-slate-700 leading-relaxed text-left">
                      <strong className="text-[#0c264d]">10-Year GEMMA Birth Cohort (April 2026 Final Report):</strong> Tracking ~300 families with an older autistic sibling from birth through age 3 found early microbiome shifts and elevated zonulin preceded behavioral autism signs by several months—though independent validation in broader populations is still underway.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">11</sup>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* How Researchers Separate Diet From Biology (Matching Smaller Double-Ring Circle Badge + 4-Color Diamonds) */}
        <div className="w-full bg-white p-5 rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
          <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
          <div className="flex flex-col sm:flex-row items-start gap-4 pr-2">
            <div className="w-10 h-10 rounded-full bg-[#ffd166] text-[#0c264d] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0A9DC4] mt-0.5">
              <Microscope className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="text-[#0c264d] font-bold text-base mb-2">
                How 2025–2026 Studies Untangle Selective Eating From Biology
              </h3>
              <p className="text-sm font-medium text-[#0c264d] leading-relaxed text-left bg-[#ffd166]/15 border-l-4 border-[#ffd166] rounded-r-lg p-3.5 mb-3">
                <strong className="font-bold">The Big Picture:</strong> Separating picky eating from underlying biology is tricky because food changes gut bacteria within days. To avoid confusing cause and effect, modern research teams stopped relying on simple one-time stool swabs. Instead, they combine four sharper tools—tracking babies before solid foods begin, logging exact packaged ingredients, checking natural genetic clues, and accounting for medications and stool habits all at once.
              </p>
              <div className="space-y-2.5">
                <div className="flex items-start gap-2.5">
                  <div className="w-2.5 h-2.5 rotate-45 bg-[#0A9DC4] mt-1.5 shrink-0" />
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    <strong className="text-[#0c264d]">Detailed Food &amp; Additive Logs:</strong> Cohorts like the 818-child study pair stool sequencing with nutrient and emulsifier logs to see whether autistic microbiomes react differently to the same foods.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">14</sup>
                  </p>
                </div>
                <div className="flex items-start gap-2.5">
                  <div className="w-2.5 h-2.5 rotate-45 bg-[#576d8e] mt-1.5 shrink-0" />
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    <strong className="text-[#0c264d]">Following Babies From Birth (Birth Cohorts):</strong> Studies such as GEMMA collect monthly blood, stool, urine, saliva, and feeding logs starting in infancy—months before solid-food selectivity or behavioral signs emerge.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">11</sup>
                  </p>
                </div>
                <div className="flex items-start gap-2.5">
                  <div className="w-2.5 h-2.5 rotate-45 bg-[#ffd166] border border-[#0c264d]/30 mt-1.5 shrink-0" />
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    <strong className="text-[#0c264d]">Natural Genetic Sorting (Mendelian Randomization):</strong> Using large DNA databases (such as UK Biobank and MiBioGen), researchers use naturally inherited gene variants linked to gut microbes to test cause and effect without food preferences getting in the way.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">27</sup>
                  </p>
                </div>
                <div className="flex items-start gap-2.5">
                  <div className="w-2.5 h-2.5 rotate-45 bg-[#0c264d] mt-1.5 shrink-0" />
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    <strong className="text-[#0c264d]">Adjusting for Everything at Once (Multi-Omics Modeling):</strong> Modern analyses factor in age, sex, medications, stool texture, and calorie or fiber intake simultaneously before linking gut signals to brain scans or symptom scores, cutting down false-positive clues.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION 8: BEYOND BACTERIA & METABOLITE PATHWAYS (Gold #ffd166 Outer Card — Unpacked Inline Editable Cards with Canva Slate Headers & 4-Color Diamond Study Bullets)
      ========================================== */}
      <section
        id="gut-ecosystem"
        className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root scroll-mt-6"
      >
        <p className="text-xs uppercase tracking-wider text-[#0c264d] font-bold text-center mb-1">
          Deep Microbiome Science Reference
        </p>
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Beyond Bacteria: Fungi, Viruses &amp; Gut-Brain Metabolites
        </h2>

        <p className="w-full text-sm text-slate-700 leading-relaxed text-left mb-8">
          Research in 2025 and 2026 looks well past single bacterial counts—mapping the full gut ecosystem (fungi and harmless gut viruses) alongside the chemical messengers that connect digestion, brain circuits, and immune tone. Read <strong>The Big Picture</strong> first for the plain-English takeaway, or scan <strong>The Deeper Science</strong> beneath it for the full study details.
        </p>

        <div className="w-full space-y-4">
          {/* ECOSYSTEM CARD 1: BACTERIAL COHORTS & FAMILY PATTERNS */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#576d8e]"></div>
            <div className="bg-[#576d8e]/15 pl-6 pr-5 py-3.5 border-b border-[#576d8e]/25 flex flex-wrap items-center justify-between gap-3">
              <div className="min-w-0 flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                <h3 className="text-[#0c264d] font-bold text-base leading-snug">
                  Bacterial Cohorts &amp; Family Patterns
                  <sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">26, 28</sup>
                </h3>
                <span className="text-xs text-slate-700 leading-snug">
                  · Age-Specific Shifts &amp; Shared Household Signatures
                </span>
              </div>
              <span className="bg-[#0A9DC4] text-white text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded inline-block shrink-0 leading-snug">
                Bacteria
              </span>
            </div>
            <div className="pl-6 pr-5 py-5 space-y-3">
              <p className="text-sm font-medium text-[#0c264d] leading-relaxed text-left bg-[#ffd166]/15 border-l-4 border-[#ffd166] rounded-r-lg p-3.5">
                <strong className="font-bold">The Big Picture:</strong> There is no single &ldquo;autism gut bacteria&rdquo; signature that looks the same in every person. Instead, gut bacteria shift naturally as children grow, with the biggest imbalances typically showing up during the toddler and preschool years. Family studies also reveal that autistic children share many gut patterns with their mothers and siblings simply because they share genetics, homes, and everyday meals. What shows up on a stool test reflects age, household habits, and biology working together.
              </p>
              <p className="text-xs uppercase tracking-wider font-bold text-[#0A9DC4] text-left">
                The Deeper Science
              </p>
              <div className="space-y-2.5">
                <div className="flex items-start gap-2.5">
                  <div className="w-2.5 h-2.5 rotate-45 bg-[#0A9DC4] mt-1.5 shrink-0" />
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    <strong className="text-[#0c264d]">1,627-Child Metagenomic Study (Su et al., 2024, <i>Nature Microbiology</i>):</strong> Identified multikingdom microbial markers alongside reduced antioxidant and vitamin-making pathways (including ubiquinol-7 and thiamine diphosphate).<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">26</sup>
                  </p>
                </div>
                <div className="flex items-start gap-2.5">
                  <div className="w-2.5 h-2.5 rotate-45 bg-[#576d8e] mt-1.5 shrink-0" />
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    <strong className="text-[#0c264d]">Bulgarian Youth Cohort (2025; 302 Participants, Ages 2–19):</strong> Reported lower Actinobacteria and higher Proteobacteria, with microbial imbalances most pronounced between ages 0 and 4.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">28</sup>
                  </p>
                </div>
                <div className="flex items-start gap-2.5">
                  <div className="w-2.5 h-2.5 rotate-45 bg-[#ffd166] border border-[#0c264d]/30 mt-1.5 shrink-0" />
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    <strong className="text-[#0c264d]">19-Family Sibling Study (2025):</strong> Found lower <i>Bifidobacterium</i> and higher <i>Bacteroides</i> and <i>Clostridium</i> in autistic children compared to their siblings.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">28</sup>
                  </p>
                </div>
                <div className="flex items-start gap-2.5">
                  <div className="w-2.5 h-2.5 rotate-45 bg-[#0c264d] mt-1.5 shrink-0" />
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    <strong className="text-[#0c264d]">Mexican Family Transmission Study (2026):</strong> Observed closer microbiome similarity between autistic children and their mothers than their fathers, reinforcing shared genetic and household influences.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">28</sup>
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* ECOSYSTEM CARD 2: GUT FUNGI (THE MYCOBIOME) */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#576d8e]"></div>
            <div className="bg-[#576d8e]/15 pl-6 pr-5 py-3.5 border-b border-[#576d8e]/25 flex flex-wrap items-center justify-between gap-3">
              <div className="min-w-0 flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                <h3 className="text-[#0c264d] font-bold text-base leading-snug">
                  Gut Fungi (The Mycobiome)
                  <sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">29</sup>
                </h3>
                <span className="text-xs text-slate-700 leading-snug">
                  · Candida Signals vs. Family Dietary Controls
                </span>
              </div>
              <span className="bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded inline-block shrink-0 leading-snug">
                Fungi
              </span>
            </div>
            <div className="pl-6 pr-5 py-5 space-y-3">
              <p className="text-sm font-medium text-[#0c264d] leading-relaxed text-left bg-[#ffd166]/15 border-l-4 border-[#ffd166] rounded-r-lg p-3.5">
                <strong className="font-bold">The Big Picture:</strong> Bacteria are not the only residents of the digestive tract—healthy guts also contain small amounts of natural yeasts and fungi, including <i>Candida</i>. Some studies have picked up higher <i>Candida</i> signals in autistic children, which is why &ldquo;yeast overgrowth&rdquo; comes up so often in online parent groups. However, most of those studies are one-time snapshots that cannot tell whether yeast caused symptoms or simply grew after antibiotics, constipation, or a sweeter diet. When researchers compared whole families using weekly food logs, overall fungal variety looked much the same across autistic kids, siblings, and parents.
              </p>
              <p className="text-xs uppercase tracking-wider font-bold text-[#0A9DC4] text-left">
                The Deeper Science
              </p>
              <div className="space-y-2.5">
                <div className="flex items-start gap-2.5">
                  <div className="w-2.5 h-2.5 rotate-45 bg-[#0A9DC4] mt-1.5 shrink-0" />
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    <strong className="text-[#0c264d]">Pooled Fungal Review (2026, <i>Frontiers in Microbiology</i>):</strong> Combined human fungal data (254 ASD cases vs. 161 controls) and reported higher <i>Candida</i>-related yeast detection and antibody positivity in autistic children.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">29</sup>
                  </p>
                </div>
                <div className="flex items-start gap-2.5">
                  <div className="w-2.5 h-2.5 rotate-45 bg-[#576d8e] mt-1.5 shrink-0" />
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    <strong className="text-[#0c264d]">Causation Caveats:</strong> Review authors emphasized that most fungal studies are one-time snapshots, mix stool fungal DNA with blood antibody tests, and cannot tell whether fungal shifts cause symptoms or follow diet, antibiotic exposure, or GI issues.
                  </p>
                </div>
                <div className="flex items-start gap-2.5">
                  <div className="w-2.5 h-2.5 rotate-45 bg-[#ffd166] border border-[#0c264d]/30 mt-1.5 shrink-0" />
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    <strong className="text-[#0c264d]">Family Food-Log Study (Di Benedetto et al., 2025):</strong> Paired fungal sequencing with 7-day food logs across autistic children, siblings, and parents and found no significant differences in overall fungal diversity—noting that eating patterns tracked more closely with behavioral challenges.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">29</sup>
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* ECOSYSTEM CARD 3: GUT VIRUSES (THE VIROME & BACTERIOPHAGES) */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#576d8e]"></div>
            <div className="bg-[#576d8e]/15 pl-6 pr-5 py-3.5 border-b border-[#576d8e]/25 flex flex-wrap items-center justify-between gap-3">
              <div className="min-w-0 flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                <h3 className="text-[#0c264d] font-bold text-base leading-snug">
                  Gut Viruses (The Virome &amp; Bacteriophages)
                  <sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">30</sup>
                </h3>
                <span className="text-xs text-slate-700 leading-snug">
                  · Lower Viral Diversity &amp; Shifts in Bacterial-Targeting Phages
                </span>
              </div>
              <span className="bg-[#0A9DC4] text-white text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded inline-block shrink-0 leading-snug">
                Virome
              </span>
            </div>
            <div className="pl-6 pr-5 py-5 space-y-3">
              <p className="text-sm font-medium text-[#0c264d] leading-relaxed text-left bg-[#ffd166]/15 border-l-4 border-[#ffd166] rounded-r-lg p-3.5">
                <strong className="font-bold">The Big Picture:</strong> Hearing about &ldquo;gut viruses&rdquo; can sound alarming, but most viruses living in the digestive tract do not infect human cells or make people sick. Instead, they act like microscopic gardeners—infecting gut bacteria to keep different bacterial populations in healthy balance. Early research found less variety in these helpful bacterial viruses among autistic children compared to non-autistic peers. Still, scientists are cautious because everyday diet and home environments can easily shift viral populations too.
              </p>
              <p className="text-xs uppercase tracking-wider font-bold text-[#0A9DC4] text-left">
                The Deeper Science
              </p>
              <div className="space-y-2.5">
                <div className="flex items-start gap-2.5">
                  <div className="w-2.5 h-2.5 rotate-45 bg-[#0A9DC4] mt-1.5 shrink-0" />
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    <strong className="text-[#0c264d]">Viral Stool-Sequencing Study (October 2025, <i>Frontiers in Cellular and Infection Microbiology</i>):</strong> Reported lower overall viral diversity and distinct viral community structures in autistic children compared to neurotypical peers.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">30</sup>
                  </p>
                </div>
                <div className="flex items-start gap-2.5">
                  <div className="w-2.5 h-2.5 rotate-45 bg-[#576d8e] mt-1.5 shrink-0" />
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    <strong className="text-[#0c264d]">Bacteriophage Shifts:</strong> Specialized viruses that infect gut bacteria rather than human cells accounted for the largest differences—including higher proportions of <i>Podoviridae</i> and altered levels of <i>Microviridae</i> targeting <i>Bacteroides</i> and <i>Prevotella</i>.
                  </p>
                </div>
                <div className="flex items-start gap-2.5">
                  <div className="w-2.5 h-2.5 rotate-45 bg-[#ffd166] border border-[#0c264d]/30 mt-1.5 shrink-0" />
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    <strong className="text-[#0c264d]">Diet &amp; Environment Caution:</strong> As with bacterial cohorts, authors cautioned that unmeasured dietary preferences and household exposures may drive part of these viral differences.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* ECOSYSTEM CARD 4: TRYPTOPHAN, KYNURENATE & BRAIN IMAGING */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#576d8e]"></div>
            <div className="bg-[#576d8e]/15 pl-6 pr-5 py-3.5 border-b border-[#576d8e]/25 flex flex-wrap items-center justify-between gap-3">
              <div className="min-w-0 flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                <h3 className="text-[#0c264d] font-bold text-base leading-snug">
                  Tryptophan, Kynurenate &amp; Brain Imaging
                  <sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">31</sup>
                </h3>
                <span className="text-xs text-slate-700 leading-snug">
                  · Protective Gut Messengers Linked to Brain Activity
                </span>
              </div>
              <span className="bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded inline-block shrink-0 leading-snug">
                Metabolites
              </span>
            </div>
            <div className="pl-6 pr-5 py-5 space-y-3">
              <p className="text-sm font-medium text-[#0c264d] leading-relaxed text-left bg-[#ffd166]/15 border-l-4 border-[#ffd166] rounded-r-lg p-3.5">
                <strong className="font-bold">The Big Picture:</strong> When you eat everyday protein foods, gut microbes help break down an amino acid called tryptophan and steer it down different chemical paths. Depending on which path it takes, it can become either soothing, brain-protective messengers or more irritating ones. In a 2025 brain-scan study of children and teens, autistic youth had lower levels of one key protective gut messenger, and those lower levels lined up with noticeable differences in brain activity. That offers a compelling clue that gut chemistry and brain signaling interact, though it still does not prove one causes the other.
              </p>
              <p className="text-xs uppercase tracking-wider font-bold text-[#0A9DC4] text-left">
                The Deeper Science
              </p>
              <div className="space-y-2.5">
                <div className="flex items-start gap-2.5">
                  <div className="w-2.5 h-2.5 rotate-45 bg-[#0A9DC4] mt-1.5 shrink-0" />
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    <strong className="text-[#0c264d]">Tryptophan Pathway Routing:</strong> Gut microbes help steer whether dietary tryptophan converts into serotonin or enters the kynurenine pathway—producing protective kynurenic acid (kynurenate) or potentially irritating quinolinic acid.
                  </p>
                </div>
                <div className="flex items-start gap-2.5">
                  <div className="w-2.5 h-2.5 rotate-45 bg-[#576d8e] mt-1.5 shrink-0" />
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    <strong className="text-[#0c264d]">UCLA &amp; USC Brain-Imaging Study (June 2025, <i>Nature Communications</i>):</strong> Combined stool chemistry tests, functional MRI scans, and behavioral assessments in 84 children and teens (ages 8–17, half with ASD), finding significantly lower gut-derived metabolites—especially kynurenate—correlated with task-based brain activity and symptom severity.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">31</sup>
                  </p>
                </div>
                <div className="flex items-start gap-2.5">
                  <div className="w-2.5 h-2.5 rotate-45 bg-[#ffd166] border border-[#0c264d]/30 mt-1.5 shrink-0" />
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    <strong className="text-[#0c264d]">2026 Stress-Response Reviews:</strong> Align with scoping reviews noting altered blood serotonin levels and heightened stress-hormone (HPA-axis) reactivity alongside tryptophan pathway shifts.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* ECOSYSTEM CARD 5: GABA, GLUTAMATE & BRAIN SIGNALING BALANCE */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#576d8e]"></div>
            <div className="bg-[#576d8e]/15 pl-6 pr-5 py-3.5 border-b border-[#576d8e]/25 flex flex-wrap items-center justify-between gap-3">
              <div className="min-w-0 flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                <h3 className="text-[#0c264d] font-bold text-base leading-snug">
                  GABA, Glutamate &amp; Brain Signaling Balance
                  <sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">32</sup>
                </h3>
                <span className="text-xs text-slate-700 leading-snug">
                  · Calming vs. Activating Pathways &amp; Realistic Effect Sizes
                </span>
              </div>
              <span className="bg-[#0A9DC4] text-white text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded inline-block shrink-0 leading-snug">
                Signaling
              </span>
            </div>
            <div className="pl-6 pr-5 py-5 space-y-3">
              <p className="text-sm font-medium text-[#0c264d] leading-relaxed text-left bg-[#ffd166]/15 border-l-4 border-[#ffd166] rounded-r-lg p-3.5">
                <strong className="font-bold">The Big Picture:</strong> Your brain relies on a steady balance between calming chemical signals (like GABA) and revving-up signals (like glutamate) to handle sensory input and daily stress. Interestingly, certain gut bacteria also produce and recycle those exact same chemicals, leading scientists to explore how they might talk to the brain along the vagus nerve. While recent studies noticed modest shifts in GABA-making bacteria among children with higher support needs, a massive 2026 study gave a healthy reality check. Across hundreds of children, autism traits themselves explained less than 1% of overall gut microbiome differences.
              </p>
              <p className="text-xs uppercase tracking-wider font-bold text-[#0A9DC4] text-left">
                The Deeper Science
              </p>
              <div className="space-y-2.5">
                <div className="flex items-start gap-2.5">
                  <div className="w-2.5 h-2.5 rotate-45 bg-[#0A9DC4] mt-1.5 shrink-0" />
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    <strong className="text-[#0c264d]">Microbial Neurotransmitter Pathways (2026 Reviews):</strong> Explore how gut bacteria that synthesize or break down GABA (calming messenger) and glutamate (activating messenger) may interact with vagus nerve signaling and sensory processing.
                  </p>
                </div>
                <div className="flex items-start gap-2.5">
                  <div className="w-2.5 h-2.5 rotate-45 bg-[#576d8e] mt-1.5 shrink-0" />
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    <strong className="text-[#0c264d]">871-Child Metagenomic Analysis (November 2026):</strong> Across 720 children with ASD and 151 controls, identified lower levels of fiber-fermenting <i>Lachnospiraceae</i> AM48_27BH alongside altered GABA-making and putrescine-degradation pathways in children with higher clinical severity.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">32</sup>
                  </p>
                </div>
                <div className="flex items-start gap-2.5">
                  <div className="w-2.5 h-2.5 rotate-45 bg-[#ffd166] border border-[#0c264d]/30 mt-1.5 shrink-0" />
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    <strong className="text-[#0c264d]">Crucial Effect-Size Reality Check:</strong> That same 871-child analysis underscored that clinical autism traits explained <strong>less than 1%</strong> of overall gut microbiome variance.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* ECOSYSTEM CARD 6: SHORT-CHAIN FATTY ACIDS (SCFAS) & INFLAMMATION */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#576d8e]"></div>
            <div className="bg-[#576d8e]/15 pl-6 pr-5 py-3.5 border-b border-[#576d8e]/25 flex flex-wrap items-center justify-between gap-3">
              <div className="min-w-0 flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                <h3 className="text-[#0c264d] font-bold text-base leading-snug">
                  Short-Chain Fatty Acids (SCFAs) &amp; Inflammation
                  <sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">33</sup>
                </h3>
                <span className="text-xs text-slate-700 leading-snug">
                  · Gut-Wall Fuel, Brain Immune Cells &amp; Mixed Findings
                </span>
              </div>
              <span className="bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded inline-block shrink-0 leading-snug">
                SCFAs
              </span>
            </div>
            <div className="pl-6 pr-5 py-5 space-y-3">
              <p className="text-sm font-medium text-[#0c264d] leading-relaxed text-left bg-[#ffd166]/15 border-l-4 border-[#ffd166] rounded-r-lg p-3.5">
                <strong className="font-bold">The Big Picture:</strong> When friendly gut bacteria digest fiber from fruits, grains, beans, or vegetables, they produce soothing fuels called short-chain fatty acids. One of the most important, butyrate, feeds the cells lining the colon, keeps the gut barrier tightly sealed, and helps keep brain immune cells calm. If fiber intake runs low or these helpful fuels dip, the digestive wall can become more irritated and reactive. Even so, studies still disagree on which exact acids run high or low in autism because age, daily diet, and lab techniques vary widely.
              </p>
              <p className="text-xs uppercase tracking-wider font-bold text-[#0A9DC4] text-left">
                The Deeper Science
              </p>
              <div className="space-y-2.5">
                <div className="flex items-start gap-2.5">
                  <div className="w-2.5 h-2.5 rotate-45 bg-[#0A9DC4] mt-1.5 shrink-0" />
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    <strong className="text-[#0c264d]">Butyrate &amp; Gut-Wall Protection:</strong> Beneficial bacteria ferment fiber into SCFAs—primarily butyrate, acetate, and propionate. Butyrate fuels colon cells, tightens the intestinal barrier via GPR41 and GPR43 receptors, and helps calm brain immune cells (microglia).
                  </p>
                </div>
                <div className="flex items-start gap-2.5">
                  <div className="w-2.5 h-2.5 rotate-45 bg-[#576d8e] mt-1.5 shrink-0" />
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    <strong className="text-[#0c264d]">Inflammatory Signaling When Fuels Dip:</strong> When butyrate drops or the gut wall weakens, bacterial byproducts and inflammatory immune signals (such as IL-1β and IL-6) can enter circulation.
                  </p>
                </div>
                <div className="flex items-start gap-2.5">
                  <div className="w-2.5 h-2.5 rotate-45 bg-[#ffd166] border border-[#0c264d]/30 mt-1.5 shrink-0" />
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    <strong className="text-[#0c264d]">2026 SCFA Systematic Review &amp; Meta-Analysis:</strong> Found individual studies frequently conflict on acetate, propionate, and butyrate levels, while pooled data showed elevated valeric and hexanoic acids and a more consistent signal for isobutyric acid—with wide variation driven by age, diet, and lab methods.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">33</sup>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- BOTTOM BACK BUTTON --- */}
      <div className="mt-8 mb-12 flex justify-end w-full clear-both">
        <button
          type="button"
          onClick={handleBack}
          className="bg-[#ffd166] hover:bg-[#0c264d] text-[#0c264d] hover:text-white font-normal py-3 px-6 rounded-lg transition-colors duration-200 flex items-center gap-2 whitespace-nowrap shrink-0 shadow-sm text-sm"
        >
          <span className="text-xl">←</span>
          {backLabel}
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
            <p>1. Wang, J., Ma, B., Wang, J., Zhang, Z., &amp; Chen, O. (2022). Global prevalence of autism spectrum disorder and its gastrointestinal symptoms: A systematic review and meta-analysis. <i>Frontiers in Psychiatry</i>.</p>
            <p>2. Buie, T., Campbell, D. B., Fuchs, G. J., et al. (2010). Evaluation, diagnosis, and treatment of gastrointestinal disorders in individuals with ASDs: a consensus report. <i>Pediatrics</i>.</p>
            <p>3. AGA–NASPGHAN &amp; Rome V Pediatric GI Guidelines (April 2026). Pediatric Functional Constipation Clinical Care Pathway (<i>Clinical Gastroenterology and Hepatology</i>) &amp; Rome V Pediatric Upper GI Criteria (<i>Gastroenterology</i>).</p>
            <p>4. Prebiotics &amp; Probiotics Systematic Review (September 2026). Safety, GOS/FOS fiber effects, and GI vs. behavioral outcomes across 15 trials (1,015 participants).</p>
            <p>5. Comprehensive Nutritional &amp; Elimination Diet Review (2025). Fiber intake, <i>Bifidobacterium</i> depletion, and constipation caveats in GF/CF and low-FODMAP diets. <i>PubMed Central</i>.</p>
            <p>6. Scheffler, L., Crane, A., Heyne, H., et al. (2018). Widely Used Commercial ELISA Does Not Detect Precursor of Haptoglobin2, but Recognizes Properdin as a Potential Second Member of the Zonulin Family. <i>Frontiers in Endocrinology</i>.</p>
            <p>7. Arizona State University &amp; Harvard Medical School (May 2026). Microbially-Derived Metabolite (MDM) 17-metabolite urine screening system in 99 children. <i>Molecular Psychiatry</i>.</p>
            <p>8. Mayer, E. A. (2011). Gut feelings: the emerging biology of gut-brain communication. <i>Nature Reviews Neuroscience</i>.</p>
            <p>9. Porges, S. W. (2011). <i>The Polyvagal Theory: Neurophysiological Foundations of Emotions, Attachment, Communication, and Self-regulation</i>. W. W. Norton &amp; Company.</p>
            <p>10. Fasano, A. (2012). Zonulin, regulation of tight junctions, and autoimmune diseases. <i>Annals of the New York Academy of Sciences</i>.</p>
            <p>11. GEMMA Longitudinal Birth Cohort Final Conference Report (April 2026). Genome, Environment, Microbiome, and Metabolome in Autism (~300 at-risk sibling families; MassGeneral Brigham / EU CORDIS).</p>
            <p>12. Keller, A., Rimestad, M. L., Friis Rohde, J., et al. (2021). The Effect of a Combined Gluten- and Casein-Free Diet on Children and Adolescents with Autism Spectrum Disorders: A Systematic Review and Meta-Analysis. <i>Nutrients</i>.</p>
            <p>13. Quan, L., Xu, X., Cui, Y., et al. (2022). A systematic review and meta-analysis of the benefits of a gluten-free diet and/or casein-free diet for children with autism spectrum disorder. <i>Nutrition Reviews</i>.</p>
            <p>14. Diet–Microbiome Metagenomics Cohort (December 2025). Diet quality, selective eating, and emulsifier sensitivity across 818 children with and without ASD. <i>Nature Communications</i>.</p>
            <p>15. Song, W., Zhang, M., Teng, L., Wang, Y., &amp; Zhu, L. (2022). Prebiotics and probiotics for autism spectrum disorder: a systematic review and meta-analysis of controlled clinical trials. <i>Journal of Medical Microbiology</i>.</p>
            <p>16. Randomized Placebo-Controlled Probiotic Trial in Children With ASD (March 2025). Behavioral severity (SRS-2) outcomes in 180 children. <i>BMJ Paediatrics Open</i>.</p>
            <p>17. Kang, D.-W., Adams, J. B., Coleman, D. M., et al. (2019). Long-term benefit of Microbiota Transfer Therapy on autism symptoms and gut microbiota. <i>Scientific Reports</i>.</p>
            <p>18. Antibiotic-Sparing Hydrogen-Nanobubble FMT Study (March 2026). Gentler microbiota transfer preparation in children with ASD. <i>Frontiers in Pediatrics</i>.</p>
            <p>19. Fecal Microbiota Transplantation Safety &amp; Protocol Review (2025). Donor screening, adverse events, and investigational status of FMT/MTT in ASD. <i>Gut Microbes</i>.</p>
            <p>20. MacFabe, D. F. (2012). Short-chain fatty acid fermentation products of the gut microbiome: implications in autism spectrum disorders. <i>Microbial Ecology in Health and Disease</i>.</p>
            <p>21. Hsiao, E. Y., McBride, S. W., Hsien, S., et al. (2013). Microbiota modulate behavioral and physiological abnormalities associated with neurodevelopmental disorders. <i>Cell</i>.</p>
            <p>22. Yap, C. X., Henders, A. K., Alvares, G. A., et al. (2021). Autism-related dietary preferences mediate autism-gut microbiome associations. <i>Cell</i>.</p>
            <p>23. Observational Family Diet &amp; Microbiome Study (November 2025). Family gut microbial diversity vs. selective dietary patterns in children with ASD. <i>Nutrients</i>.</p>
            <p>24. Methodological Critique of Gut Microbiome–Autism Research (November 2025). Critical evaluation of sample sizes, replication, and preclinical models (covered in <i>Science</i>). <i>Neuron</i>.</p>
            <p>25. Morton, J. T., Jin, D. M., Mills, R. H., et al. (2023). Multi-level analysis of the gut–brain axis shows autism spectrum disorder-associated molecular and microbial profiles. <i>Nature Neuroscience</i>.</p>
            <p>26. Su, Q., Wong, O. W. H., Lu, W., et al. (2024). Multikingdom and functional gut microbiota markers for autism spectrum disorder. <i>Nature Microbiology</i>.</p>
            <p>27. Mendelian Randomization &amp; Gut Microbiota Causality Study (2026). Genetic instrumental variable analysis separating diet and host factors. <i>Cell Reports Medicine</i>.</p>
            <p>28. Gut Microbiota, Bulgarian Cohort &amp; Family Transmission Reviews (January–2026). Bulgarian 302-youth cohort, 19-family sibling study, and 2026 Mexican family study. <i>Frontiers in Neuroscience</i>.</p>
            <p>29. Gut Fungi (Mycobiome) Systematic Review &amp; Di Benedetto et al. (2025–2026). <i>Candida</i> signals across 254 ASD cases vs. 161 controls and family fungal diversity. <i>Frontiers in Microbiology</i>.</p>
            <p>30. Viral Metagenomics Case-Control Study (October 2025). Fecal viral diversity and bacteriophage (<i>Podoviridae</i> / <i>Microviridae</i>) shifts in children with ASD. <i>Frontiers in Cellular and Infection Microbiology</i>.</p>
            <p>31. UCLA Health &amp; USC Collaborative Study (June 2025). Gut microbiome-derived tryptophan/kynurenine metabolites, task-based brain activity, and symptom severity in youth with ASD. <i>Nature Communications</i>.</p>
            <p>32. Large-Scale Metagenomic Pathway Analysis (November 2026). <i>Lachnospiraceae</i> AM48_27BH, GABA synthesis, and putrescine degradation pathways in 720 children with ASD and 151 controls. <i>Global Microbiome Congress</i>.</p>
            <p>33. Short-Chain Fatty Acids Systematic Review &amp; Meta-Analysis (2026). Pooled SCFA profiles (valeric, hexanoic, and isobutyric acids) across ASD cohorts. <i>PubMed Central</i>.</p>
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
            <li>American Academy of Pediatrics (AAP). (2020). Identification, Evaluation, and Management of Children With Autism Spectrum Disorder. <i>Pediatrics</i>.</li>
            <li>Autism Research Institute (ARI). <i>Autism Health and Nutrition: Selective Eating, Fiber, and GI Support</i>.</li>
            <li>Autistic Self Advocacy Network (ASAN). <i>Navigating Healthcare and Therapy Options</i>.</li>
            <li>ClinicalTrials.gov Active 2025–2026 Microbiome Protocols: <i>L. reuteri</i>, LGG PASD, Bio-K+ PROBI-O-TISM, PROBAUT 8-Strain, and Phase II FMT/MTT Studies.</li>
            <li>Elder, J. H., Shankar, M., Shuster, J., Theriaque, D., Burns, S., &amp; Sherrill, L. (2006). The gluten-free, casein-free diet in autism: Results of a preliminary double blind clinical trial. <i>Journal of Autism and Developmental Disorders</i>.</li>
            <li>Hyman, S. L., Stewart, P. A., Foley, J., et al. (2016). The gluten-free/casein-free diet: A double-blind challenge trial in children with autism. <i>Journal of Autism and Developmental Disorders</i>.</li>
            <li>Knivsberg, A. M., Reichelt, K. L., Høien, T., &amp; Nødland, M. (2002). A randomised, controlled study of dietary intervention in autistic syndromes. <i>Nutritional Neuroscience</i>.</li>
            <li>Navarro, F., et al. (2016). Research review: the role of diets in the treatment of autism spectrum disorder. <i>Child and Adolescent Psychiatric Clinics of North America</i>.</li>
            <li>Piwowarczyk, A., Horvath, A., Pisula, E., &amp; Kawa, R. (2020). Gluten-free diet in children with autism spectrum disorders: A randomized, controlled, single-blinded trial. <i>Journal of Autism and Developmental Disorders</i>.</li>
            <li>Whiteley, P., Haracopos, D., Knivsberg, A. M., et al. (2010). The ScanBrit randomised, controlled, single-blind study of a gluten- and casein-free dietary intervention for children with autism spectrum disorders. <i>Nutritional Neuroscience</i>.</li>
            <li>2026 Gut-Brain Metabolite Pathway Reviews: Tryptophan/Kynurenine &amp; HPA-Axis Scoping Review, GABA &amp; Excitatory/Inhibitory Signaling Review, and SCFAs/Microglia Neuroinflammation Review (<i>Translational Psychiatry</i>).</li>
          </ul>
        </div>
      </div>
    </article>
  );
}