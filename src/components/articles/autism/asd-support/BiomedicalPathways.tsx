import { ImageWithFallback } from '../../../figma/ImageWithFallback';
import {
  AlertTriangle,
  Compass,
  Layers,
  ShieldCheck,
  Sparkles,
  Pill,
  Droplets,
  PackageCheck,
  Award,
  HeartHandshake,
} from 'lucide-react';

interface BiomedicalPathwaysProps {
  setCurrentArticle?: (article: string) => void;
}

interface CellularPathway {
  name: string;
  forms?: string;
  tag: string;
  subtitle: string;
  citation: string;
  topBar: string;
  tagClass: string;
  plainEnglish: string;
  mechanism: string;
  target: string;
  evidence: string;
}

const cellularPathways: CellularPathway[] = [
  {
    name: 'N-Acetylcysteine (NAC)',
    tag: 'Antioxidant · Glutamate',
    subtitle: 'Glutathione Precursor & Cystine-Glutamate Antiporter',
    citation: '2, 4, 12',
    topBar: 'border-t-4 border-[#0c264d]',
    tagClass: 'bg-[#0c264d] text-[#ffd166]',
    plainEnglish:
      'Helps cool down cellular "stress" and turn down the volume on an overloaded brain signaling system linked to intense irritability or repetitive distress.',
    mechanism:
      'Supplies a bioavailable precursor to glutathione (the brain’s primary antioxidant) to buffer oxidative stress while modulating the cystine-glutamate antiporter to regulate excess excitatory glutamate signaling.',
    target:
      'Irritability, self-injurious behavior, and moderate-to-severe restricted and repetitive behaviors (RRBs).',
    evidence:
      'Stanford University is conducting Phase 2 and Phase 3 randomized controlled trials (NCT05664789 and NCT04278898) pairing MRI and EEG neuroimaging to test how NAC shifts glutamate neurobiology and RRBs in prepubescent autistic children. Showing that response depends closely on underlying neurobiology, a July 2026 double-blind pilot trial in Pediatric Neurology found NAC was well tolerated in youth with Neurofibromatosis Type 1 (NF1) but did not improve secondary ADHD or executive function at 8 weeks. Pediatric psychiatry reviews note clinical benefits typically emerge at divided doses between 600 mg and 2,700 mg daily, with GI upset as the most common side effect.',
  },
  {
    name: 'Folate Pathway',
    forms: 'L-Methylfolate & Folinic Acid (Leucovorin)',
    tag: 'Methylation · Folate',
    subtitle: 'Active Folate Transport & Cerebral Folate Deficiency',
    citation: '3, 10, 11',
    topBar: 'border-t-4 border-[#ffd166]',
    tagClass: 'bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25',
    plainEnglish:
      'Delivers a brain-ready form of Vitamin B9 when a person’s body has trouble converting standard folate or moving it past blocked cellular gates into the brain.',
    mechanism:
      'L-methylfolate provides already-active folate that bypasses MTHFR gene variants to support dopamine, serotonin, and norepinephrine synthesis, while prescription folinic acid (leucovorin) uses alternate cellular transporters when folate receptor autoantibodies (FRAA) block standard folate entry into the brain.',
    target:
      'Verified cerebral folate deficiency (CFD), language and verbal communication delays, and mood dysregulation.',
    evidence:
      'This pathway drew intense scrutiny in 2025–2026. In February 2026, the European Journal of Pediatrics retracted the largest randomized trial favoring leucovorin for autism traits due to data inconsistencies and statistical flaws. Following a September 2025 federal push and a March 2026 FDA label update approving leucovorin specifically for the rare genetic condition of cerebral folate deficiency—not for autism broadly—U.S. pediatric prescriptions surged by 700% to 2,000%. Both the American Academy of Pediatrics (AAP) and the Coalition of Autism Scientists caution that robust large-scale trials are still lacking; the ongoing 24-week FOLIN-A trial (NCT07630506; 184 children, 2 mg/kg/day) is currently testing language, eye-tracking gaze, and FRAA status to close that gap.',
  },
  {
    name: 'Magnesium + Vitamin B6',
    tag: 'NMDA · GABA',
    subtitle: 'Excitatory Braking & Calming Neurotransmitter Synthesis',
    citation: '1, 6, 9',
    topBar: 'border-t-4 border-[#0c264d]',
    tagClass: 'bg-[#0c264d] text-[#ffd166]',
    plainEnglish:
      'Works like a gentle brake pedal for an overstimulated nervous system, helping the brain convert stressed, racing chemical signals into calmer ones.',
    mechanism:
      'Magnesium acts as a physiological "brake pedal" on excitatory NMDA (glutamate) receptors, while Vitamin B6 serves as a required enzymatic cofactor converting glutamate into calming GABA.',
    target:
      'Sensory hyperreactivity, anxiety, hyperactivity, muscle tension, and sleep/regulation support.',
    evidence:
      'An August 2025 double-blind, placebo-controlled trial in the Journal of Ideas in Health found that 120 days of Vitamin B6 plus magnesium significantly improved social skills, nonverbal communication, and speech in children with ASD and well-controlled epilepsy. At the University of Reading, trial NCT06234501 is testing 100 mg daily active B6 (P5P) for sensory hyperreactivity and GABAergic visual processing in autistic adults. Biomarker research in 2025 also linked lower red blood cell (RBC) magnesium to higher ADHD traits and found genetically higher serum magnesium associated with a 16% lower autism risk via Mendelian randomization. Clinical guidance warns against unsupervised B6 mega-dosing due to peripheral sensory neuropathy risk.',
  },
  {
    name: 'Omega-3 Fatty Acids (EPA & DHA)',
    tag: 'Membrane · Immune',
    subtitle: 'Neural Membrane Flexibility & Anti-Inflammatory Signaling',
    citation: '5, 7, 8, 13',
    topBar: 'border-t-4 border-[#ffd166]',
    tagClass: 'bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25',
    plainEnglish:
      'Healthy fats that soothe low-grade brain inflammation and keep brain cell walls flexible so signals travel smoothly.',
    mechanism:
      'Supplies structural polyunsaturated lipids for flexible neural membranes and splits into complementary roles: EPA primarily lowers neuroinflammation, impulsivity, and emotional dysregulation, while DHA supports prefrontal cortex and hippocampal structure for memory and cognitive flexibility.',
    target:
      'Executive dysfunction, co-occurring ADHD attention traits, emotional dysregulation, and inflammatory signaling.',
    evidence:
      'An October 2026 analysis of seven randomized controlled trials (654 children) confirmed small overall improvements in ADHD symptoms from omega-3s while flagging publication bias across existing literature. A 2025 PRISMA systematic review in Cureus reinforced the EPA-versus-DHA functional split in autistic youth. At the cellular level, a 2025 Journal of Psychiatric Research stem-cell study showed EPA and DHA modulate dysregulated Wnt/β-catenin signaling—including distinct cellular responses in methylphenidate non-responders—while trial NCT07365553 is pairing behavioral measures with heart-rate variability (HRV) and inflammatory biomarkers to identify likely responders.',
  },
];

export function BiomedicalPathways({
  setCurrentArticle,
}: BiomedicalPathwaysProps) {
  return (
    <article className="space-y-8 text-[#0c264d] font-spartan max-w-6xl mx-auto w-full min-w-0 animate-fadeIn">
      {/* ===== PAGE HEADER ===== */}
      <div className="pb-6 border-b-4 border-[#0c264d] mb-8 mt-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <h1 className="text-2xl lg:text-3xl font-normal text-[#0c264d] leading-tight min-w-0">
          Biological Pathways &amp; OTC Support
        </h1>

        <button
          type="button"
          onClick={() => setCurrentArticle?.('autism-support-biomedical')}
          className="bg-[#ffd166] hover:bg-[#0c264d] text-[#0c264d] hover:text-white font-normal py-2.5 px-4 rounded-lg transition-colors duration-200 flex items-center gap-1.5 whitespace-nowrap shrink-0 shadow-sm self-start md:self-center text-sm"
        >
          <span className="text-lg leading-none">←</span>
          Biomedical &amp; Alternative
        </button>
      </div>

      {/* ==========================================
          SECTION 1: START HERE — THE BIG PICTURE (Gold Outer Card — Wide Horizontal Feature Blocks)
      ========================================== */}
      <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Start Here: The Big Picture
        </h2>

        <p className="w-full text-sm text-slate-700 leading-relaxed text-left mb-6">
          Plain-English takeaways alongside 2025–2026 clinical trial updates, cellular mechanisms, and safety boundaries for targeted over-the-counter supports in neurodivergence.
        </p>

        <ImageWithFallback
          src="/images/autism/autism-support-biomed-pathways-big-picture.webp"
          alt="Accessible diagram illustrating four targeted cellular maintenance pathways: calming cellular stress, brain-ready Vitamin B9, nervous-system braking, and soothing healthy fats"
          className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#ffd166]"
        />

        <p className="w-full text-sm text-slate-700 leading-relaxed text-left mb-8">
          Supplement science can sound intimidating, packed with biochemistry terms and conflicting headlines. At its core, the idea is simple: none of these over-the-counter (OTC) supports &ldquo;cure&rdquo; or erase autism. Instead, clinicians use them like targeted maintenance for specific bottlenecks in the body—cooling down cellular stress, filling a missing nutritional building block, or helping an overworked nervous system settle. Every card on this page opens with an <strong>In Plain English</strong> summary before diving into the deeper science.
        </p>

        {/* Wide Horizontal Feature Blocks — Alternating Navy & Gold Smaller Double-Ring Badges */}
        <div className="w-full space-y-4">
          {/* Standard Badge (Navy + Gold Ring) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="w-10 h-10 rounded-full bg-[#0c264d] text-[#ffd166] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166] mt-0.5">
              <Compass className="w-5 h-5 text-[#ffd166]" color="#ffd166" strokeWidth={2.25} />
            </div>
            <div className="pr-2 flex-1 min-w-0">
              <h3 className="text-[#0c264d] font-bold text-base mb-1">
                One Size Rarely Fits All
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed text-left">
                A supplement that noticeably helps one autistic child or adult may do very little for the next person because every body has different nutritional gaps, genetics, and stress triggers.
              </p>
            </div>
          </div>

          {/* Inverted Twin Badge (Gold + Navy Ring) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
            <div className="w-10 h-10 rounded-full bg-[#ffd166] text-[#0c264d] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0c264d] mt-0.5">
              <Layers className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
            </div>
            <div className="pr-2 flex-1 min-w-0">
              <h3 className="text-[#0c264d] font-bold text-base mb-1">
                Test When You Can &amp; Change One Thing at a Time
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed text-left">
                Starting four new bottles at once makes it impossible to tell what is helping and what is causing stomach upset or restless sleep. Lab checks when appropriate and slow, single-item trials take out the guesswork.
              </p>
            </div>
          </div>

          {/* Standard Badge (Navy + Gold Ring) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="w-10 h-10 rounded-full bg-[#0c264d] text-[#ffd166] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166] mt-0.5">
              <ShieldCheck className="w-5 h-5 text-[#ffd166]" color="#ffd166" strokeWidth={2.25} />
            </div>
            <div className="pr-2 flex-1 min-w-0">
              <h3 className="text-[#0c264d] font-bold text-base mb-1">
                &ldquo;Natural&rdquo; Still Acts Like Medicine
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed text-left">
                Over-the-counter vitamins and amino acids directly affect brain chemistry and can clash with prescriptions or trigger temporary jitteriness, so keeping a doctor or pharmacist in the loop protects safety.
              </p>
            </div>
          </div>

          {/* Inverted Twin Badge (Gold + Navy Ring) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
            <div className="w-10 h-10 rounded-full bg-[#ffd166] text-[#0c264d] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0c264d] mt-0.5">
              <Sparkles className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
            </div>
            <div className="pr-2 flex-1 min-w-0">
              <h3 className="text-[#0c264d] font-bold text-base mb-1">
                Ingredient Form &amp; Purity Make a Major Difference
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed text-left">
                Two bottles with the same word on the front label can behave very differently in the body depending on how well the ingredient absorbs and whether an independent lab verified its purity.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== CRITICAL PHARMACOLOGICAL SAFETY ALERT (High-Contrast Navy + Gold Framing per V5.29 Palette Rules) ===== */}
      <div
        role="alert"
        className="bg-white border-l-4 border-[#0c264d] border-y border-r border-gray-200 rounded-r-xl shadow-sm overflow-hidden"
      >
        <div className="bg-[#0c264d] px-5 py-3 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <AlertTriangle
              className="text-[#ffd166] w-5 h-5 shrink-0"
              color="#ffd166"
              strokeWidth={2.25}
            />
            <h2 className="font-bold text-white uppercase tracking-wider text-xs sm:text-sm text-left">
              Critical Pharmacological Alert: <br />OTC &amp; Prescription Interactions
            </h2>
          </div>
          <span className="bg-[#ffd166] text-[#0c264d] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded inline-block max-w-full whitespace-nowrap shrink-0">
            Safety Check
          </span>
        </div>

        <div className="p-5 space-y-2.5">
          <p className="w-full text-sm text-slate-700 leading-relaxed text-left">
            &ldquo;Over-the-counter&rdquo; does not mean biologically mild. Targeted supplements actively shift brain chemistry, liver-enzyme metabolism, and blood flow—so avoid stacking them with prescription medications (such as SSRIs, stimulants, blood thinners, or NMDA antagonists like memantine) without prescriber oversight.
          </p>
          <ul className="list-disc ml-5 text-xs text-slate-700 space-y-1.5 leading-relaxed text-left">
            <li>
              <strong className="text-[#0c264d]">Example — L-Methylfolate + SSRIs/SNRIs:</strong> Active folate boosts serotonin and dopamine production; combining high doses with serotonergic prescriptions can intensify agitation, trigger manic switches in vulnerable individuals, or heighten <strong>Serotonin Syndrome</strong> risk.
            </li>
            <li>
              <strong className="text-[#0c264d]">Example — NAC or High-Dose EPA + Vascular/Anticoagulant Meds:</strong> NAC widens blood vessels and can cause sharp drops in blood pressure or severe headaches alongside nitrates or antihypertensives, while high-dose EPA omega-3s carry mild blood-thinning effects that compound with anticoagulants.
            </li>
          </ul>
        </div>
      </div>

      {/* ==========================================
          SECTION 2: RESPONDER SUBGROUPS & BIOMARKERS (Navy Outer Card — Strictly Icon-Free 3D Accent Cards)
      ========================================== */}
      <section className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Precision Over Generalization: <br />Why Responses Vary Widely
        </h2>

        <ImageWithFallback
          src="/images/autism/autism-support-biomed-pathways-subgroups.webp"
          alt="Visual diagram showing why a 20 to 30 percent biological responder subgroup reacts differently based on FRAA folate transport, red blood cell magnesium, and Omega-3 Index markers"
          className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#0c264d]"
        />

        <p className="w-full text-sm text-slate-700 leading-relaxed text-left mb-8">
          Autism and ADHD are biologically heterogeneous rather than a single metabolic profile. Understanding responder subgroups, biomarker testing, and placebo rates helps families read supplement claims with calm, realistic expectations.
        </p>

        {/* Icon-Free 3D Accent Border Cards (Strict Navy Outer Card Rule — Zero Inner Icons/Dots) */}
        <div className="w-full space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Card 1: Responder Subgroups (Navy Stripe) */}
            <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
              <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
              <div className="pl-2 space-y-2">
                <h3 className="text-[#0c264d] font-bold text-base border-b border-gray-100 pb-1">
                  The &ldquo;Responder Subgroup&rdquo; Reality
                </h3>
                <p className="text-xs text-[#0c264d] bg-[#f4f4f4] p-2.5 rounded-lg leading-relaxed text-left">
                  <strong>In Plain English:</strong> A supplement usually only helps if it fixes a problem your specific body actually has—like adding air only to a tire that is low.
                </p>
                <p className="text-xs text-slate-700 leading-relaxed text-left">
                  Biomedical interventions target specific metabolic bottlenecks rather than neurodivergence as a whole. Large unselected clinical trials often report modest average effects because a targeted compound may noticeably help a distinct 20%–30% biological subgroup while offering little benefit to the remaining majority.
                </p>
              </div>
            </div>

            {/* Card 2: Placebo Rate (Gold Stripe) */}
            <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
              <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
              <div className="pl-2 space-y-2">
                <h3 className="text-[#0c264d] font-bold text-base border-b border-gray-100 pb-1">
                  Why Double-Blind Replication Matters
                </h3>
                <p className="text-xs text-[#0c264d] bg-[#f4f4f4] p-2.5 rounded-lg leading-relaxed text-left">
                  <strong>In Plain English:</strong> When families hope something will work—or when a child naturally has a good month—things can look better even from a sugar pill, which is why blinded studies matter.
                </p>
                <p className="text-xs text-slate-700 leading-relaxed text-left">
                  Caregiver-reported outcomes in neurodevelopmental trials routinely show 25%–40% placebo response rates. Because expectation, natural developmental growth, and routine shifts can temporarily move rating scales, open-label anecdotes cannot replace double-blind, placebo-controlled replication.
                </p>
              </div>
            </div>
          </div>

          {/* Card 3: Biomarkers (Full-Width Navy Stripe — Zero Inner Dots/Bullets) */}
          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="pl-2 space-y-2.5">
              <h3 className="text-[#0c264d] font-bold text-base border-b border-gray-100 pb-1">
                Clinically Discussed Baseline Biomarkers
              </h3>
              <p className="text-xs text-[#0c264d] bg-[#f4f4f4] p-2.5 rounded-lg leading-relaxed text-left">
                <strong>In Plain English:</strong> Instead of guessing which supplement might help, doctors can sometimes run targeted blood tests to look for specific hidden shortages first.
              </p>
              <div className="space-y-2 text-xs text-slate-700 leading-relaxed text-left">
                <p className="border-b border-gray-100 pb-2 text-left">
                  <strong className="text-[#0c264d]">Folate Receptor Autoantibodies (FRAA):</strong> Investigated to help identify individuals with impaired cerebral folate transport who may be evaluated for folinic acid rather than broad empiric use.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup>
                </p>
                <p className="border-b border-gray-100 pb-2 text-left">
                  <strong className="text-[#0c264d]">Red Blood Cell (RBC) Magnesium:</strong> Standard serum blood tests capture only about 1% of the body&apos;s magnesium and often miss intracellular depletion linked to hyperactivity and sensory tension.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">9</sup>
                </p>
                <p className="text-left">
                  <strong className="text-[#0c264d]">Omega-3 Index &amp; Inflammatory Markers:</strong> Baseline blood EPA/DHA percentages and inflammatory profiles help clarify whether attention or mood challenges overlap with low essential fatty acid status.
                </p>
              </div>
            </div>
          </div>

          {/* Card 4: One Variable at a Time (Full-Width Gold Stripe) */}
          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
            <div className="pl-2 space-y-2">
              <h3 className="text-[#0c264d] font-bold text-base border-b border-gray-100 pb-1">
                One Variable at a Time
              </h3>
              <p className="text-xs text-[#0c264d] bg-[#f4f4f4] p-2.5 rounded-lg leading-relaxed text-left">
                <strong>In Plain English:</strong> Add only one new item at a time and keep brief notes for a couple of weeks so you actually know what caused any good or bad change.
              </p>
              <p className="text-sm text-slate-700 leading-relaxed text-left">
                Introducing multiple supplements simultaneously makes it nearly impossible to tell which compound is helping and which is causing insomnia, stomach pain, or agitation. Slow, single-variable titration paired with a brief symptom log gives families and physicians clear data.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION 3: CORE PATHWAYS & 2025–2026 EVIDENCE (Gold Outer Card — Centered Top Header Drawer + Full-Width Stacked Details)
      ========================================== */}
      <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Core Cellular Pathways: <br />2025–2026 Clinical Evidence
        </h2>

        <ImageWithFallback
          src="/images/autism/autism-support-biomed-pathways-mechanisms.webp"
          alt="Four-part labeled science diagram showing how NAC supports glutathione and glutamate balance, active folate bypasses blocked transport, magnesium and B6 calm NMDA signaling into GABA, and EPA and DHA build flexible brain cell membranes"
          className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#ffd166]"
        />

        <p className="w-full text-sm text-slate-700 leading-relaxed text-left mb-8">
          Each intervention below targets a distinct cellular mechanism. Every card opens with the supplement name centered at the top, followed by a plain-English summary, the underlying biology, clinical target, and latest 2025–2026 randomized trials, retractions, and regulatory boundaries.
        </p>

        {/* Full-Width Pathway Cards — Centered Top Header Drawer + Stacked Details Below */}
        <div className="w-full space-y-5">
          {cellularPathways.map((item) => (
            <div
              key={item.name}
              className={`bg-white rounded-xl border border-gray-200 ${item.topBar} shadow-sm overflow-hidden`}
            >
              {/* Centered Top Title Banner */}
              <div className="bg-[#f4f4f4]/80 px-6 py-4 border-b border-gray-200 text-center space-y-1.5">
                <span
                  className={`${item.tagClass} inline-block max-w-full text-xs uppercase tracking-wider font-bold px-3 py-1 rounded whitespace-nowrap`}
                >
                  {item.tag}
                </span>
                <h3 className="text-[#0c264d] font-bold text-base sm:text-lg leading-snug">
                  {item.name}
                  <sup className="text-[#10b981] font-bold ml-[2px] text-[10px] whitespace-nowrap leading-none">
                    {item.citation}
                  </sup>
                </h3>
                {item.forms && (
                  <p className="text-sm font-bold text-[#0c264d] leading-snug">
                    {item.forms}
                  </p>
                )}
                <p className="text-xs text-slate-600 leading-relaxed">
                  {item.subtitle}
                </p>
              </div>

              {/* Stacked Pathway Details */}
              <div className="p-6 space-y-3">
                <p className="text-sm text-[#0c264d] bg-[#ffd166]/20 border border-[#ffd166] p-3 rounded-lg leading-relaxed text-left">
                  <strong>In Plain English:</strong> {item.plainEnglish}
                </p>
                <p className="text-sm text-slate-700 leading-relaxed text-left">
                  <strong className="text-[#0c264d]">Mechanism:</strong> {item.mechanism}
                </p>
                <p className="text-xs text-slate-700 leading-relaxed text-left bg-[#f4f4f4]/70 p-3 rounded-lg border border-gray-200">
                  <strong className="text-[#0c264d]">Clinical Target:</strong> {item.target}
                </p>
                <p className="text-xs text-slate-700 leading-relaxed text-left">
                  <strong className="text-[#0c264d]">2025–2026 Research &amp; Clinical Context:</strong> {item.evidence}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ==========================================
          SECTION 4: PARADOXES & STACKING RISKS (Navy Outer Card — Strictly Icon-Free Broadsheet Monograph)
      ========================================== */}
      <section className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Neurotransmitter Paradoxes &amp; <br />Prescription Stacking Risks
        </h2>

        <p className="w-full text-sm text-slate-700 leading-relaxed text-left mb-8">
          Autistic nervous systems often react more strongly to small biochemical shifts. Recognizing unexpected &ldquo;opposite&rdquo; reactions—and knowing which prescription combinations carry real clinical risk—prevents avoidable distress.
        </p>

        {/* Icon-Free Broadsheet Monograph 2-Column Ledger (Strict Navy Outer Card Rule — Zero Inner Icons/Dots) */}
        <div className="w-full space-y-4">
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-gray-200 pl-1.5">
              {/* Left Column: Biochemical Paradoxes */}
              <div className="p-6 border-t-2 border-[#0c264d] min-w-0 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-gray-100">
                  <h3 className="text-[#0c264d] font-bold text-base">
                    Neurotransmitter Paradoxes
                  </h3>
                  <span className="bg-[#0c264d] text-[#ffd166] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded inline-block max-w-full whitespace-nowrap shrink-0">
                    Titration Watch
                  </span>
                </div>
                <p className="text-xs text-[#0c264d] bg-[#f4f4f4] p-2.5 rounded-lg leading-relaxed text-left">
                  <strong>In Plain English:</strong> Sometimes a calming vitamin does the exact opposite at first—making a sensitive person wired, cranky, or wide awake if the dose jumps up too fast.
                </p>
                <div className="space-y-2.5 text-xs text-slate-700 leading-relaxed text-left">
                  <p className="border-b border-gray-100 pb-2.5 text-left">
                    <strong className="text-[#0c264d]">The &ldquo;Over-Methylation&rdquo; Paradox:</strong> Although L-methylfolate is frequently recommended for <i>MTHFR</i> variants, flooding the methylation cycle too quickly in sensitive individuals can trigger acute irritability, insomnia, anxiety, and heightened sensory overload through rapid surges in dopamine and norepinephrine synthesis.
                  </p>
                  <p className="text-left">
                    <strong className="text-[#0c264d]">Glutamate–GABA Paradoxical Excitability:</strong> Even though NAC and Magnesium + B6 are used to calm excitatory signaling, abrupt shifts in glutamate or GABA balance can occasionally cause temporary agitation, emotional lability, or disrupted sleep during the first 1–2 weeks of titration.
                  </p>
                </div>
              </div>

              {/* Right Column: Prescription Stacking Risks */}
              <div className="p-6 border-t-2 border-[#ffd166] min-w-0 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-gray-100">
                  <h3 className="text-[#0c264d] font-bold text-base">
                    Key Prescription Stacking Risks
                  </h3>
                  <span className="bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded inline-block max-w-full whitespace-nowrap shrink-0">
                    Drug Interactions
                  </span>
                </div>
                <p className="text-xs text-[#0c264d] bg-[#f4f4f4] p-2.5 rounded-lg leading-relaxed text-left">
                  <strong>In Plain English:</strong> Supplements and prescriptions share the same body pathways, so combining them can accidentally double a drug&apos;s effect or drop blood pressure too low.
                </p>
                <div className="space-y-2.5 text-xs text-slate-700 leading-relaxed text-left">
                  <p className="border-b border-gray-100 pb-2.5 text-left">
                    <strong className="text-[#0c264d]">L-Methylfolate + SSRIs / SNRIs:</strong> Because active folate serves as a cofactor for monoamine synthesis, combining high doses with serotonergic medications increases risks of Serotonin Syndrome or manic activation in individuals with mood vulnerability.
                  </p>
                  <p className="border-b border-gray-100 pb-2.5 text-left">
                    <strong className="text-[#0c264d]">High-Dose Omega-3s + Blood Thinners / Stimulants:</strong> High-EPA formulas exert mild antiplatelet effects alongside anticoagulants and can alter membrane fluidity, occasionally shifting how sensitive individuals respond to stimulants.
                  </p>
                  <p className="text-left">
                    <strong className="text-[#0c264d]">NAC + Nitroglycerin / Antihypertensives:</strong> NAC promotes vasodilation and can trigger pronounced drops in blood pressure or throbbing headaches when paired with nitrates or certain blood-pressure medications.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Full-Width Clinic Visit Card (Icon-Free Gold Left Stripe inside Navy Outer Card) */}
          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
            <div className="pl-2 space-y-2">
              <h3 className="text-[#0c264d] font-bold text-base border-b border-gray-100 pb-1">
                Bring Your Full Supplement List to Every Clinic Visit
              </h3>
              <p className="text-xs text-[#0c264d] bg-[#f4f4f4] p-2.5 rounded-lg leading-relaxed text-left">
                <strong>In Plain English:</strong> Take photos of the backs of your supplement bottles so your doctor or pharmacist can check exact ingredients against any prescriptions in seconds.
              </p>
              <p className="text-sm text-slate-700 leading-relaxed text-left">
                Share exact brand names, doses, and forms (such as P5P versus pyridoxine HCl, or L-methylfolate versus folinic acid) with your pediatrician, psychiatrist, or pharmacist—especially before starting, raising, or stopping any prescription medication.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION 5: FORMULATION TRAPS & QUALITY SAFEGUARDS (Gold Outer Card — Clean Rounded-Square Badges)
      ========================================== */}
      <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Formulation Traps, <br />Bioavailability &amp; Quality Oversight
        </h2>

        <ImageWithFallback
          src="/images/autism/autism-support-biomed-pathways-formulations.webp"
          alt="Side-by-side label comparison showing active P5P versus pyridoxine HCl, low-absorption magnesium oxide versus glycinate and L-threonate, sealed NAC blister packs, and USP, NSF, and IFOS quality seals"
          className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#ffd166]"
        />

        <p className="w-full text-sm text-slate-700 leading-relaxed text-left mb-8">
          Two bottles with the same front label can behave completely differently in the body depending on chemical form, storage stability, and independent purity testing.
        </p>

        {/* 4 Compact Cards — Icon + Title Top Row with Full-Width Copy Underneath + Bare Icon Closing Tile */}
        <div className="w-full space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Card 1: Standard Rounded-Square Badge (Navy) */}
            <div className="p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden flex flex-col">
              <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
              <div className="flex items-center gap-3.5 mb-3 pr-2">
                <div className="w-10 h-10 rounded-lg bg-[#0c264d] text-[#ffd166] flex items-center justify-center shrink-0 shadow-sm">
                  <Pill className="w-5 h-5 text-[#ffd166]" color="#ffd166" strokeWidth={2.25} />
                </div>
                <h3 className="text-[#0c264d] font-bold text-base leading-snug">
                  Vitamin B6 Toxicity: Pyridoxine HCl vs. P5P
                </h3>
              </div>
              <div className="pr-2 space-y-2.5">
                <p className="text-xs text-[#0c264d] bg-[#f4f4f4] p-2.5 rounded-lg leading-relaxed text-left">
                  <strong>In Plain English:</strong> Cheap B6 can build up and irritate nerves (causing tingling in hands or feet), so doctors typically prefer the active &ldquo;P5P&rdquo; form at modest doses.
                </p>
                <p className="text-xs text-slate-700 leading-relaxed text-left">
                  Many commercial &ldquo;Mag + B6&rdquo; blends rely on inexpensive <strong>pyridoxine hydrochloride</strong>, which at high doses can paradoxically inhibit active B6 enzymes and cause peripheral sensory neuropathy. Clinician-guided protocols generally favor the active coenzyme form, <strong>Pyridoxal-5&apos;-Phosphate (P5P)</strong>, at conservative doses with periodic review.
                </p>
              </div>
            </div>

            {/* Card 2: Inverted Rounded-Square Badge (Gold + Explicit Navy Icon + Border) */}
            <div className="p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden flex flex-col">
              <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
              <div className="flex items-center gap-3.5 mb-3 pr-2">
                <div className="w-10 h-10 rounded-lg bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 flex items-center justify-center shrink-0 shadow-sm">
                  <Droplets className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
                </div>
                <h3 className="text-[#0c264d] font-bold text-base leading-snug">
                  Magnesium Salt Bioavailability
                </h3>
              </div>
              <div className="pr-2 space-y-2.5">
                <p className="text-xs text-[#0c264d] bg-[#f4f4f4] p-2.5 rounded-lg leading-relaxed text-left">
                  <strong>In Plain English:</strong> Store-brand magnesium oxide mostly just triggers trips to the bathroom; calmer brain support usually needs better-absorbed types like glycinate.
                </p>
                <p className="text-xs text-slate-700 leading-relaxed text-left">
                  Common retail forms like <strong>magnesium oxide</strong> have roughly 4% bioavailability and act primarily as osmotic laxatives, causing loose stools or cramping without meaningfully reaching neural pathways. Neurological and calming targets typically use <strong>magnesium glycinate, taurate, or L-threonate</strong>.
                </p>
              </div>
            </div>

            {/* Card 3: Inverted Rounded-Square Badge (Gold + Explicit Navy Icon + Border) */}
            <div className="p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden flex flex-col">
              <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
              <div className="flex items-center gap-3.5 mb-3 pr-2">
                <div className="w-10 h-10 rounded-lg bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 flex items-center justify-center shrink-0 shadow-sm">
                  <PackageCheck className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
                </div>
                <h3 className="text-[#0c264d] font-bold text-base leading-snug">
                  NAC Oxidation &amp; Storage Stability
                </h3>
              </div>
              <div className="pr-2 space-y-2.5">
                <p className="text-xs text-[#0c264d] bg-[#f4f4f4] p-2.5 rounded-lg leading-relaxed text-left">
                  <strong>In Plain English:</strong> NAC spoils quickly once air hits it—losing strength and smelling like rotten eggs—so tightly sealed blister packs work far better.
                </p>
                <p className="text-xs text-slate-700 leading-relaxed text-left">
                  N-acetylcysteine degrades quickly when exposed to air and humidity, losing potency and developing a strong sulfur odor that triggers sensory refusal. Pharmaceutical-grade blister packs or tightly sealed bottles with intact desiccants help preserve stability.
                </p>
              </div>
            </div>

            {/* Card 4: Standard Rounded-Square Badge (Navy) */}
            <div className="p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden flex flex-col">
              <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
              <div className="flex items-center gap-3.5 mb-3 pr-2">
                <div className="w-10 h-10 rounded-lg bg-[#0c264d] text-[#ffd166] flex items-center justify-center shrink-0 shadow-sm">
                  <Award className="w-5 h-5 text-[#ffd166]" color="#ffd166" strokeWidth={2.25} />
                </div>
                <h3 className="text-[#0c264d] font-bold text-base leading-snug">
                  DSHEA Oversight &amp; Third-Party Seals
                </h3>
              </div>
              <div className="pr-2 space-y-2.5">
                <p className="text-xs text-[#0c264d] bg-[#f4f4f4] p-2.5 rounded-lg leading-relaxed text-left">
                  <strong>In Plain English:</strong> The FDA does not test supplements before they hit shelves, so look for an independent safety stamp (USP, NSF, or IFOS) right on the bottle.
                </p>
                <p className="text-xs text-slate-700 leading-relaxed text-left">
                  In the U.S., OTC supplements are regulated as foods rather than pre-approved drugs under DSHEA, and independent lab audits periodically uncover inaccurate dosing, oxidized fish oils, or heavy metal contamination. Independent verification—such as <strong>USP, NSF, or IFOS</strong> (for omega-3 purity and oxidation)—adds an essential safety layer.
                </p>
              </div>
            </div>
          </div>

          {/* Full-Width Closing Takeaway — Bare Open High-Contrast Icon + Full-Width Copy Underneath */}
          <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="pl-2 flex items-center gap-3 mb-3">
              <HeartHandshake
                className="w-6 h-6 text-[#0c264d] shrink-0"
                color="#0c264d"
                strokeWidth={2.25}
              />
              <h3 className="text-[#0c264d] font-bold text-base leading-snug">
                Clinical Takeaway: Targeted Support, Not Blanket Stacks
              </h3>
            </div>
            <div className="pl-2 space-y-2.5">
              <p className="text-xs text-[#0c264d] bg-[#f4f4f4] p-2.5 rounded-lg leading-relaxed text-left">
                <strong>In Plain English:</strong> Fewer, better-matched supplements chosen with a clinician almost always beat a cabinet full of guesswork.
              </p>
              <p className="text-sm text-slate-700 leading-relaxed text-left">
                Biomedical pathways work best when matched to documented individual bottlenecks—such as confirmed intracellular magnesium depletion, oxidative stress, or clinician-evaluated folate transport issues—rather than broad multi-bottle stacks. Third-party quality testing, conservative dosing, and medical supervision keep safety firmly ahead of hype.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== BOTTOM BACK BUTTON (Right-Aligned) ===== */}
      <div className="mt-8 mb-12 flex justify-end w-full clear-both">
        <button
          type="button"
          onClick={() => setCurrentArticle?.('autism-support-biomedical')}
          className="bg-[#ffd166] hover:bg-[#0c264d] text-[#0c264d] hover:text-white font-normal py-3 px-6 rounded-lg transition-colors duration-200 flex items-center gap-2 whitespace-nowrap shrink-0 shadow-sm text-sm"
        >
          <span className="text-xl">←</span>
          Biomedical &amp; Alternative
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
            <p>1. Mousain-Bosc, M., et al. (2006). Improvement of neurobehavioral disorders in children supplemented with magnesium-vitamin B6. <i>Magnesium Research</i>.</p>
            <p>2. Hardan, A. Y., et al. (2012). A randomized controlled pilot trial of oral N-acetylcysteine in children with autism. <i>Biological Psychiatry</i>.</p>
            <p>3. Frye, R. E., et al. (2013). Cerebral folate receptor autoantibodies in autism spectrum disorder. <i>Molecular Psychiatry</i>.</p>
            <p>4. Deepmala, et al. (2015). Clinical trials of N-acetylcysteine in psychiatry and neurology: A systematic review. <i>Neuroscience &amp; Biobehavioral Reviews</i>.</p>
            <p>5. Chang, J. P., et al. (2018). Omega-3 Polyunsaturated Fatty Acids in Youths with Attention Deficit Hyperactivity Disorder. <i>Neuropsychopharmacology</i>.</p>
            <p>6. Double-Blind Placebo-Controlled Vitamin B6 + Magnesium Trial (August 2025). 120-day outcomes on social skills, nonverbal communication, and speech in children with ASD and well-controlled epilepsy. <i>Journal of Ideas in Health</i>.</p>
            <p>7. Impact of Omega-3 Fatty Acids on Cognitive Outcomes in Children With Autism Spectrum Disorder: A PRISMA Systematic Review (2025). Functional differentiation of EPA and DHA. <i>Cureus</i>.</p>
            <p>8. Neural Stem-Cell Omega-3 Modeling Study (2025). EPA and DHA modulation of dysregulated Wnt/β-catenin signaling in ADHD neural stem cells, including methylphenidate non-responders. <i>Journal of Psychiatric Research</i>.</p>
            <p>9. Red Blood Cell Magnesium &amp; Mendelian Randomization Studies (2025). Intracellular RBC magnesium links to ADHD traits and genetically higher serum magnesium associated with 16% lower autism risk (summarized via ParaMotion).</p>
            <p>10. Retraction Notice for Largest Leucovorin Autism Randomized Clinical Trial (February 2026). Retracted due to data inconsistencies and statistical flaws. <i>European Journal of Pediatrics</i>.</p>
            <p>11. FDA Leucovorin Label Update &amp; U.S. Prescribing Analyses (March 2026). Approval restricted to rare genetic cerebral folate deficiency; 700%–2,000% pediatric prescribing surge and AAP / Coalition of Autism Scientists clinical guidance. <i>The BMJ</i> / UC San Diego / American Academy of Pediatrics.</p>
            <p>12. Double-Blind Placebo-Controlled NAC Pilot Trial in Youth With Neurofibromatosis Type 1 (July 2026). 8-week tolerability and secondary ADHD/executive outcomes. <i>Pediatric Neurology</i>.</p>
            <p>13. Pooled Analysis of Seven Omega-3 Randomized Controlled Trials (October 2026). Small ADHD symptom improvements across 654 children and publication bias assessment. <i>ADHD Evidence</i>.</p>
          </div>
        </div>

        {/* BACKGROUND SOURCES: CYAN */}
        <div>
          <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
            Background Sources
          </h4>
          <ul className="list-none text-xs space-y-3 text-slate-600 leading-relaxed text-left p-0 m-0" style={{ textIndent: 0 }}>
            <li>ClinicalTrials.gov Active 2025–2026 Pathway Trials: Stanford NAC MRI/EEG RRB Trials, FOLIN-A Folinic Acid Trial, University of Reading Adult P5P Sensory Hyperreactivity Trial, and Omega-3 HRV &amp; Inflammatory Biomarker Trial.</li>
            <li>Raising Children Network. <i>Vitamin B6 and Magnesium: Autism Therapies Guide &amp; Safety Guidance</i>.</li>
            <li>Rossignol, D. A., &amp; Frye, R. E. (2012). A review of research trends in physiological abnormalities in autism spectrum disorders.</li>
            <li>Stahl, S. M. <i>Stahl&apos;s Essential Psychopharmacology: Neuroscientific Basis and Practical Applications</i>. Cambridge University Press.</li>
          </ul>
        </div>
      </div>
    </article>
  );
}