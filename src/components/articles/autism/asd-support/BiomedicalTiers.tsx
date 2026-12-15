import { ImageWithFallback } from '../../../figma/ImageWithFallback';
import {
  Moon,
  Activity,
  Stethoscope,
  AlertTriangle,
  Ban,
  ShieldAlert,
} from 'lucide-react';

interface BiomedicalTiersProps {
  setCurrentArticle?: (article: string) => void;
}

const tier2Interventions = [
  {
    name: 'Leucovorin (Folinic Acid)',
    tag: 'Prescription · Emerging',
    subtitle: 'Cerebral Folate Transport & Language Research',
    citation: '21, 22, 23',
    stripe: 'bg-[#0c264d]',
    tagClass: 'bg-[#0c264d] text-[#ffd166]',
    summary:
      'Prescribed to bypass impaired folate transport into the brain. While earlier small trials suggested expressive language improvements in subsets of children, the largest randomized trial supporting leucovorin for autism traits was retracted by the European Journal of Pediatrics in February 2026 due to data inconsistencies and statistical flaws. In 2026, the FDA clarified that leucovorin is approved specifically for rare, confirmed genetic Cerebral Folate Transport Deficiency (CFD-FOLR1)—not autism broadly—and the American Academy of Pediatrics advises against routine prescribing given limited trial sizes and potential side effects such as marked irritability and stomach upset. Larger controlled trials (including FOLIN-A) remain underway.',
  },
  {
    name: 'Microbiota Transfer Therapy (MTT / FMT)',
    tag: 'Investigational',
    subtitle: 'Donor Microbiota Transplantation Studies',
    citation: '15',
    stripe: 'bg-[#ffd166]',
    tagClass: 'bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25',
    summary:
      'Specialized fecal microbiota transfer protocols have reported sustained reductions in severe GI symptoms alongside behavioral rating improvements in small open-label follow-up studies. However, large-scale double-blind randomized trials are still needed to establish efficacy. FMT is not FDA-approved for autism and carries serious risks of pathogen transmission outside regulated, donor-screened clinical trials.',
  },
  {
    name: 'Methyl-B12 Injections',
    tag: 'Subgroup Signal',
    subtitle: 'Methylation & Oxidative Stress Support',
    citation: '8',
    stripe: 'bg-[#0c264d]',
    tagClass: 'bg-[#0c264d] text-[#ffd166]',
    summary:
      'Administered subcutaneously to support impaired methylation and antioxidant pathways. Controlled clinical trial evidence indicates that a small subgroup of children show measurable improvements in clinical ratings and reduced oxidative stress markers, while many participants show little or no response.',
  },
  {
    name: 'Hyperbaric Oxygen Therapy (HBOT)',
    tag: 'Mixed Evidence',
    subtitle: 'Pressurized Oxygen Delivery Chambers',
    citation: '10',
    stripe: 'bg-[#ffd166]',
    tagClass: 'bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25',
    summary:
      'Used in integrative clinics with the goal of lowering neuroinflammation by delivering concentrated oxygen in a pressurized chamber. Although some families report perceived benefits, systematic clinical reviews remain heavily mixed, and sessions are costly, time-intensive, and carry ear-pressure or sensory discomfort risks.',
  },
  {
    name: 'Botanical Antimicrobials',
    tag: 'Limited Data',
    subtitle: 'Oil of Oregano, Berberine & Herbal Extracts',
    citation: '7',
    stripe: 'bg-[#0c264d]',
    tagClass: 'bg-[#0c264d] text-[#ffd166]',
    summary:
      'Concentrated plant extracts such as oil of oregano or berberine are sometimes recommended by integrative practitioners for suspected gut yeast or bacterial overgrowth. Controlled pediatric trial data are very limited; prolonged or aggressive use without documented infection can irritate the stomach lining, deplete beneficial gut bacteria, and worsen constipation.',
  },
];

const supplementTableRows = [
  {
    name: 'Sulforaphane',
    sublabel: 'Broccoli Sprout Extract',
    citation: '4',
    pros: 'Small clinical trials suggest potential reductions in irritability and hyperactivity by activating cellular defense and antioxidant pathways.',
    cons: 'Can cause stomach pain, gas, and diarrhea; clinical trials typically exclude children with seizure histories due to reported seizure concerns.',
  },
  {
    name: 'N-Acetylcysteine (NAC)',
    sublabel: 'Glutathione Precursor',
    citation: '9',
    pros: 'Supports glutathione synthesis and showed modest reductions in irritability in small pilot trials; larger neuroimaging trials targeting repetitive behaviors are ongoing.',
    cons: 'Larger studies have not shown clear gains in social communication; common side effects include GI upset, constipation, fatigue, or nervousness, and it can interact with certain blood-pressure or nitrate medications.',
  },
  {
    name: 'Herbal Formulations',
    sublabel: 'Bacopa, Curcumin, Ginkgo',
    citation: '11, 20',
    pros: 'Early narrative and clinical reviews suggest mild potential support for anxiety, hyperactivity, or inflammation when paired with standard behavioral and supportive therapies.',
    cons: 'Lack of pre-market FDA oversight raises risks of heavy metal contamination, liver strain, unstandardized pediatric dosing, and prescription drug interactions.',
  },
  {
    name: 'Calming Herbs',
    sublabel: 'Passionflower, Valerian, Ashwagandha',
    citation: '20',
    pros: 'Interact with calming neurotransmitter pathways (such as GABA receptors) and may help ease situational anxiety or difficulty settling for sleep in some individuals.',
    cons: 'Can trigger daytime drowsiness, paradoxical agitation (worsening hyperactivity or irritability), or rare liver toxicity with concentrated extracts.',
  },
];

const pediatricianQuestions = [
  {
    topic: 'Hidden Pain',
    title: 'Screening for Hidden Physical Pain',
    stripe: 'bg-[#0c264d]',
    tagClass: 'bg-[#0c264d] text-[#ffd166]',
    question:
      '“Could my child’s sleep issues, irritability, or self-injury be linked to hidden GI pain, silent reflux, or chronic constipation?”',
  },
  {
    topic: 'Baseline Labs',
    title: 'Checking for Verified Deficiencies First',
    stripe: 'bg-[#ffd166]',
    tagClass: 'bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25',
    question:
      '“Before we try any over-the-counter vitamins or supplements, can we run blood work to check for actual deficiencies in iron (ferritin), vitamin D, zinc, or vitamin B12?”',
  },
  {
    topic: 'Interactions',
    title: 'Reviewing Medication & Organ Safety',
    stripe: 'bg-[#0c264d]',
    tagClass: 'bg-[#0c264d] text-[#ffd166]',
    question:
      '“I am considering trying [insert supplement or herb]. Could this interact with my child’s current prescription medications or affect their liver or kidneys?”',
  },
  {
    topic: 'Purity Seals',
    title: 'Choosing Third-Party Tested Brands',
    stripe: 'bg-[#ffd166]',
    tagClass: 'bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25',
    question:
      '“If we decide to try a supplement, which brands do you trust that carry independent third-party purity seals such as USP, NSF, IFOS, or ConsumerLab?”',
  },
  {
    topic: 'Tracking Results',
    title: 'Setting a Clear Trial Window & Stopping Rule',
    stripe: 'bg-[#0c264d]',
    tagClass: 'bg-[#0c264d] text-[#ffd166]',
    question:
      '“If we trial a safe Tier 1 or Tier 2 option, how long should we test it, and what specific physical or behavioral changes should I track to know whether it is helping?”',
  },
];

export function BiomedicalTiers({ setCurrentArticle }: BiomedicalTiersProps) {
  return (
    <article className="space-y-8 text-[#0c264d] font-spartan max-w-6xl mx-auto w-full min-w-0">
      {/* ===== PAGE HEADER ===== */}
      <div className="pb-6 border-b-4 border-[#0c264d] mb-10 mt-6 flex flex-col md:flex-row md:items-start justify-between gap-6">
        <h1 className="text-3xl font-normal text-[#0c264d]">
          Biomedical: Evidence Tiers
        </h1>
        <button
          type="button"
          onClick={() => setCurrentArticle?.('autism-support-biomedical')}
          className="bg-[#ffd166] hover:bg-[#0c264d] text-[#0c264d] hover:text-white font-normal py-3 px-6 rounded-lg transition-colors duration-200 flex items-center gap-2 whitespace-nowrap shrink-0 shadow-sm self-start text-sm"
        >
          <span className="text-xl">←</span>
          Back to Biomedical &amp; Alternative
        </button>
      </div>

      {/* ==========================================
          SECTION 1: TRAFFIC-LIGHT PHILOSOPHY (Navy Outer Card — Strictly Icon-Free 3D Cards + Single Centered Graphic)
      ========================================== */}
      <section className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Healing the Body, Not &ldquo;Curing&rdquo; the Neurotype
        </h2>

        <ImageWithFallback
          src="/images/autism/autism-support-biomed-tiers-traffic-light.webp"
          alt="Traffic-light guide illustrating Tier 1 Green standard medical care, Tier 2 Gold emerging integrative options, and Tier 3 Maroon dangerous or disproven practices"
          className="block mx-auto w-full max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#0c264d]"
        />

        <div className="max-w-3xl mx-auto text-left space-y-4 mb-8">
          <p className="text-sm text-slate-700 leading-relaxed">
            It is critical to state clearly: none of the interventions below &ldquo;cure&rdquo; autism. Autism is a lifelong neurodevelopmental difference. However, autistic individuals experience significantly higher rates of co-occurring physical conditions—such as gastrointestinal disorders, immune dysregulation, sleep disturbances, and nutritional deficiencies.
          </p>
          <p className="text-sm text-slate-700 leading-relaxed">
            When a person lives with ongoing physical pain, their nervous system naturally dysregulates. The medical supports organized below focus on identifying and treating underlying bodily health issues rather than trying to erase who a person is. When pain, inflammation, and verified deficiencies are addressed, daily comfort, regulation, and quality of life often improve meaningfully.
          </p>
        </div>

        {/* 3 Icon-Free 3D Accent Cards Summarizing the Traffic-Light Tiers (Navy Outer Card Rule — Zero Inner Icons/Dots) */}
        <div className="max-w-5xl mx-auto space-y-4">
          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#10b981]"></div>
            <div className="pl-2">
              <h3 className="text-[#0c264d] font-bold text-base mb-1 border-b border-gray-100 pb-1">
                Tier 1 (Green) — Standard &amp; Targeted Care
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed">
                Evidence-backed medical care supported by broad clinical consensus for verified co-occurring conditions such as sleep disorders, lab-confirmed nutrient deficiencies, constipation, and acid reflux.
              </p>
            </div>
          </div>

          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
            <div className="pl-2">
              <h3 className="text-[#0c264d] font-bold text-base mb-1 border-b border-gray-100 pb-1">
                Tier 2 (Gold) — Emerging &amp; Integrative Medicine
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed">
                Options with biological plausibility or early trial signals in specific subgroups (such as leucovorin, MTT, methyl-B12, HBOT, targeted supplements, and herbs) that lack broad standard-of-care consensus and require physician oversight.
              </p>
            </div>
          </div>

          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#be185d]"></div>
            <div className="pl-2">
              <h3 className="text-[#831843] font-bold text-base mb-1 border-b border-gray-100 pb-1">
                Tier 3 (Maroon) — Dangerous &amp; Disproven Practices
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed">
                Unproven or debunked &ldquo;miracle cure&rdquo; regimens (including MMS/chlorine dioxide bleaching agents, unregulated stem cells, industrial clay binders, chelation, Lupron, and secretin) that carry severe physical risks or lack clinical benefit. Consult a licensed physician before starting, stopping, or combining any medical treatment or supplement.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION 2: TIER 1 — STANDARD & TARGETED (Green #10b981 Traffic-Light Override — Wide Horizontal Blocks)
      ========================================== */}
      <section className="bg-[#10b981]/15 border-2 border-[#10b981] rounded-xl p-6 shadow-sm flow-root">
        <div className="text-center mb-2">
          <span className="inline-block bg-[#10b981] text-white text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
            Tier 1 · Evidence-Backed
          </span>
        </div>
        <h2 className="text-[#0c264d] font-bold mb-4 text-2xl text-center">
          Tier 1: Standard &amp; Targeted Medical Care
        </h2>

        <p className="text-sm text-slate-700 leading-relaxed text-center mb-8 max-w-3xl mx-auto">
          These interventions address specific, clinically verified physical conditions. They carry strong pediatric consensus and frequently lead to meaningful gains in daily comfort, rest, and emotional regulation.
        </p>

        {/* Wide Horizontal Feature Blocks — Alternating Green & Navy Smaller Double-Ring Badges */}
        <div className="max-w-5xl mx-auto space-y-4">
          {/* Standard Badge (Green + Navy Ring) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#10b981]"></div>
            <div className="w-10 h-10 rounded-full bg-[#10b981] text-white flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0c264d] mt-0.5">
              <Moon className="w-5 h-5 text-white" color="#ffffff" strokeWidth={2.25} />
            </div>
            <div className="pr-2 flex-1 min-w-0">
              <h3 className="text-[#0c264d] font-bold text-base mb-1">
                Melatonin &amp; Sleep Protocols
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed">
                Meta-analyses indicate that melatonin consistently improves sleep onset and total sleep duration for the circadian rhythm disruption common in autism, especially when paired with sensory-friendly bedtime routines.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">12</sup>
              </p>
            </div>
          </div>

          {/* Inverted Twin Badge (Navy + Green Ring) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="w-10 h-10 rounded-full bg-[#0c264d] text-white flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#10b981] mt-0.5">
              <Activity className="w-5 h-5 text-white" color="#ffffff" strokeWidth={2.25} />
            </div>
            <div className="pr-2 flex-1 min-w-0">
              <h3 className="text-[#0c264d] font-bold text-base mb-1">
                Targeted Nutritional Repletion
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed">
                Correcting <i>lab-verified</i> shortfalls in vitamin D, iron (ferritin), zinc, vitamin B12, or essential omega-3 fatty acids supports baseline energy, growth, and cellular function.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup> Taking high doses without a confirmed deficiency typically offers no added benefit and can cause toxicity; targeted biochemical pathway dosing (such as magnesium with B6 or active folate) is discussed separately under integrative care.
              </p>
            </div>
          </div>

          {/* Standard Badge (Green + Navy Ring) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#10b981]"></div>
            <div className="w-10 h-10 rounded-full bg-[#10b981] text-white flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0c264d] mt-0.5">
              <Stethoscope className="w-5 h-5 text-white" color="#ffffff" strokeWidth={2.25} />
            </div>
            <div className="pr-2 flex-1 min-w-0">
              <h3 className="text-[#0c264d] font-bold text-base mb-1">
                Standard Gastrointestinal Management
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed">
                Identifying and treating chronic constipation, acid reflux, celiac disease, or abdominal pain often eases severe irritability, self-injury, and night waking by resolving overlooked physical discomfort.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup>
              </p>
            </div>
          </div>
        </div>
      </section>

   {/* ==========================================
          SECTION 3: TIER 2 — THE "GRAY AREA" (Gold #ffd166 Outer Card — Centered Top Header Drawer + Locked-Width Table)
      ========================================== */}
      <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-4 sm:p-6 shadow-sm flow-root w-full max-w-full min-w-0 overflow-hidden">
        <div className="text-center mb-2">
          <span className="inline-block bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
            Tier 2 · Caution &amp; Oversight
          </span>
        </div>
        <h2 className="text-[#0c264d] font-bold mb-4 text-2xl text-center">
          Tier 2: The &ldquo;Gray Area&rdquo; (Integrative &amp; Emerging Medicine)
        </h2>

        <p className="text-sm text-slate-700 leading-relaxed text-center mb-8 max-w-3xl mx-auto">
          These interventions carry biological plausibility or early trial signals for specific subgroups of autistic individuals, yet they lack the large-scale, long-term clinical consensus required for routine pediatric care. Any trial warrants careful physician supervision.
        </p>

        {/* Full-Width Intervention Cards — Centered Top Header Drawer + Stacked Summary Below */}
        <div className="max-w-5xl mx-auto space-y-5 mb-10">
          {tier2Interventions.map((item) => (
            <div
              key={item.name}
              className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden"
            >
              {/* Top 4px Brand Accent Bar (Uses existing item.stripe bg class) */}
              <div className={`h-1 w-full ${item.stripe}`}></div>

              {/* Centered Top Title Banner */}
              <div className="bg-[#f4f4f4]/80 px-6 py-4 border-b border-gray-200 text-center space-y-1.5">
                <span
                  className={`${item.tagClass} inline-block max-w-full text-xs uppercase tracking-wider font-bold px-3 py-1 rounded leading-snug`}
                >
                  {item.tag}
                </span>
                <h3 className="text-[#0c264d] font-bold text-base sm:text-lg leading-snug">
                  {item.name}
                  <sup className="text-[#10b981] font-bold ml-[2px] text-[10px] whitespace-nowrap leading-none">
                    {item.citation}
                  </sup>
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed max-w-2xl mx-auto">
                  {item.subtitle}
                </p>
              </div>

              {/* Full-Width Summary Below */}
              <div className="p-5 sm:p-6">
                <p className="text-sm text-slate-700 leading-relaxed">
                  {item.summary}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* TIER 2 SUPPLEMENT & HERBAL QUICK-REFERENCE PLATE (Locked Full-Width — Zero Blowout) */}
        <div className="max-w-5xl mx-auto w-full min-w-0">
          <div className="text-center mb-4 space-y-2">
            <span className="inline-block text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded bg-[#0c264d] text-[#ffd166] whitespace-nowrap shrink-0">
              Side-by-Side Reference
            </span>
            <h3 className="text-[#0c264d] font-bold text-xl">
              Tier 2 Supplement &amp; Herbal Quick-Reference Guide
            </h3>
            <p className="text-xs text-slate-700 max-w-3xl mx-auto leading-relaxed">
              Systematic reviews note that over-the-counter supplements typically help most when correcting a verified deficiency, whereas herbal products carry distinct safety risks due to limited pre-market FDA regulation.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px] whitespace-nowrap leading-none">19</sup>
            </p>
          </div>

          <div className="w-full max-w-full min-w-0 overflow-x-auto bg-white p-2 sm:p-4 rounded-xl border border-[#0c264d]/15 shadow-sm">
            <table className="w-full max-w-full table-fixed border-collapse text-[13px] bg-white rounded-lg overflow-hidden">
              <thead>
                <tr className="bg-[#0c264d] text-white text-xs">
                  <th className="px-2.5 py-3 text-left font-bold border-r border-white/15 w-[26%] align-bottom">
                    Supplement / Herb
                  </th>
                  <th className="px-2.5 py-3 text-left font-bold border-r border-white/15 w-[37%] align-bottom">
                    Potential Benefits (Pros)
                  </th>
                  <th className="px-2.5 py-3 text-left font-bold w-[37%] align-bottom">
                    Risks &amp; Limitations (Cons)
                  </th>
                </tr>
              </thead>
              <tbody className="text-slate-700 leading-snug">
                {supplementTableRows.map((row, idx) => (
                  <tr
                    key={row.name}
                    className={`${
                      idx % 2 === 0 ? 'bg-white' : 'bg-[#f4f4f4]/60'
                    } ${idx < supplementTableRows.length - 1 ? 'border-b border-[#0c264d]/15' : ''}`}
                  >
                    <td className="px-2.5 py-3 border-r border-[#0c264d]/10 align-top break-words text-[#0c264d]">
                      <strong className="text-sm font-bold block leading-snug">
                        {row.name}
                        <sup className="text-[#10b981] font-bold ml-[2px] text-[10px] whitespace-nowrap leading-none">
                          {row.citation}
                        </sup>
                      </strong>
                      <span className="block text-xs text-slate-600 mt-0.5">
                        ({row.sublabel})
                      </span>
                    </td>
                    <td className="px-2.5 py-3 border-r border-[#0c264d]/10 align-top break-words">
                      {row.pros}
                    </td>
                    <td className="px-2.5 py-3 align-top break-words">
                      {row.cons}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION 4: TIER 3 — DANGEROUS & DISPROVEN (Maroon #be185d Traffic-Light Override — Clean Borderless Debunking + Broadsheet Monograph)
      ========================================== */}
      <section className="bg-[#fdf2f8] border-2 border-[#be185d] rounded-xl p-6 shadow-sm flow-root">
        <div className="text-center mb-2">
          <span className="inline-block bg-[#be185d] text-white text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
            Tier 3 · Stop &amp; Avoid
          </span>
        </div>
        <h2 className="text-[#831843] font-bold mb-4 text-2xl text-center">
          Tier 3: Dangerous &amp; Disproven (The &ldquo;Miracle Cure&rdquo; Trap)
        </h2>

        <p className="text-sm text-[#831843] font-bold leading-relaxed text-center mb-8 max-w-3xl mx-auto">
          Medical toxicologists, international health regulators, and major autism organizations warn directly against these practices. They offer no proven clinical benefit for autism and carry severe—and in several cases life-threatening—physical harms.
        </p>

        <div className="max-w-5xl mx-auto space-y-5">
          {/* DEDICATED BLEACHING AGENT DEBUNKING — Open Clean Layout with Small Size-3 Circle-Slash Icons (No Nested Borders) */}
          <div className="bg-white rounded-xl border border-[#be185d]/30 shadow-sm overflow-hidden">
            <div className="bg-[#831843] text-white px-5 py-4 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <AlertTriangle
                  className="w-5 h-5 text-[#ffd166] shrink-0"
                  color="#ffd166"
                  strokeWidth={2.25}
                />
                <h3 className="font-bold text-base text-white">
                  Debunking Bleaching Agents: MMS, &ldquo;CD Protocols&rdquo; &amp; &ldquo;Parasite Cleanses&rdquo;
                </h3>
              </div>
              <span className="bg-[#be185d] border border-white/30 text-white text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                Toxic Bleach
              </span>
            </div>

            <div className="p-5 sm:p-6 space-y-5">
              <p className="text-sm text-slate-700 leading-relaxed">
                Sold online as &ldquo;Miracle Mineral Solution&rdquo; (MMS), &ldquo;Master Mineral Solution,&rdquo; &ldquo;Chlorine Dioxide (CD) Protocol,&rdquo; or disguised as &ldquo;water purification drops&rdquo; and &ldquo;parasite cleanses,&rdquo; these regimens involve giving children or adults an industrial bleaching chemical by mouth or by enema. Because online sellers rely on deceptive chemistry claims to reassure hesitant parents, understanding each myth is critical:
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-5 pt-1">
                {/* Item 1 */}
                <div className="flex items-start gap-2.5">
                  <Ban
                    className="w-3 h-3 text-[#be185d] shrink-0 mt-1"
                    color="#be185d"
                    strokeWidth={2.75}
                  />
                  <div className="space-y-1 min-w-0">
                    <h4 className="text-[#831843] font-bold text-sm leading-snug">
                      The &ldquo;28% Sodium Chlorite / Water Purifier&rdquo; Rebrand
                    </h4>
                    <p className="text-xs text-slate-700 leading-relaxed">
                      Sellers often avoid the word &ldquo;bleach&rdquo; and market 28% sodium chlorite drops as a mineral supplement or water purifier. When mixed (&ldquo;activated&rdquo;) with an acid such as citric acid or lemon juice as instructed, the chemical reaction produces <strong>chlorine dioxide</strong>—an industrial textile and paper-pulp bleaching agent—at concentrations dramatically exceeding the U.S. EPA safe drinking-water limit of 0.8 mg/L.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">13, 14, 17</sup>
                    </p>
                  </div>
                </div>

                {/* Item 2 */}
                <div className="flex items-start gap-2.5">
                  <Ban
                    className="w-3 h-3 text-[#be185d] shrink-0 mt-1"
                    color="#be185d"
                    strokeWidth={2.75}
                  />
                  <div className="space-y-1 min-w-0">
                    <h4 className="text-[#831843] font-bold text-sm leading-snug">
                      The &ldquo;Rope Worm&rdquo; &amp; &ldquo;Parasite Cleanse&rdquo; Illusion
                    </h4>
                    <p className="text-xs text-slate-700 leading-relaxed">
                      Online protocols frequently point to stringy, mucous-like strands passed after chlorine dioxide enemas as proof that &ldquo;autism parasites&rdquo; are leaving the body. Laboratory analyses and clinicians—including the Autism Research Institute—confirm these strands are <strong>not parasites</strong>; they are shed intestinal mucus and chemically injured gut lining sloughing off from severe oxidative stress.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">5</sup>
                    </p>
                  </div>
                </div>

                {/* Item 3 */}
                <div className="flex items-start gap-2.5">
                  <Ban
                    className="w-3 h-3 text-[#be185d] shrink-0 mt-1"
                    color="#be185d"
                    strokeWidth={2.75}
                  />
                  <div className="space-y-1 min-w-0">
                    <h4 className="text-[#831843] font-bold text-sm leading-snug">
                      The &ldquo;Detox Means It&apos;s Working&rdquo; Manipulation
                    </h4>
                    <p className="text-xs text-slate-700 leading-relaxed">
                      Promoters routinely warn parents to keep dosing secret from pediatricians and reframe vomiting, stomach cramps, diarrhea, or sudden lethargy as signs of &ldquo;healing detox.&rdquo; Poison-control data make clear these reactions are symptoms of acute corrosive chemical toxicity, not recovery.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">14</sup>
                    </p>
                  </div>
                </div>

                {/* Item 4 */}
                <div className="flex items-start gap-2.5">
                  <Ban
                    className="w-3 h-3 text-[#be185d] shrink-0 mt-1"
                    color="#be185d"
                    strokeWidth={2.75}
                  />
                  <div className="space-y-1 min-w-0">
                    <h4 className="text-[#831843] font-bold text-sm leading-snug">
                      Documented Medical Harms &amp; Global Warnings
                    </h4>
                    <p className="text-xs text-slate-700 leading-relaxed">
                      Clinical toxicology reports and pediatric poison-control summaries document esophageal and intestinal burns, intestinal perforation, severe vomiting and dehydration, red blood cell destruction (methemoglobinemia and hemolysis), life-threatening low blood pressure, and acute kidney or liver failure.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">13, 14, 17</sup> Although the U.S. FDA removed its 2019 consumer autism webpage during a late-2025 site cleanup, chlorine dioxide remains unapproved for medical use and is strictly warned against by international regulators (including Health Canada, the UK Food Standards Agency, and Australia&apos;s TGA) and major autism organizations.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">5, 13</sup>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Broadsheet Monograph 2-Column Hairline Ledger: Other Dangerous Scams vs. Historical Harms */}
          <div className="bg-white rounded-xl border border-[#be185d]/30 shadow-sm overflow-hidden">
            <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[#be185d]/20">
              {/* Left Column: Other Current Scams */}
              <div className="p-6 border-t-2 border-[#be185d] min-w-0">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4 pb-2 border-b border-gray-100">
                  <h3 className="text-[#831843] font-bold text-base">
                    Other Dangerous Online Scams
                  </h3>
                  <span className="bg-[#be185d] text-white text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                    Do Not Use
                  </span>
                </div>
                <ul className="list-disc ml-5 text-xs text-slate-700 space-y-3 leading-relaxed">
                  <li>
                    <strong className="text-[#831843]">Unregulated Stem Cell Infusions:</strong> Offshore or unapproved clinics charge tens of thousands of dollars for intravenous or spinal stem cell injections. The FDA warns these unapproved products have no proven benefit for autism and have been linked to serious harms including blindness, tumors, and fatal infections.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">18</sup>
                  </li>
                  <li>
                    <strong className="text-[#831843]">Industrial &ldquo;Detox&rdquo; Binders (Zeolite &amp; Bentonite Clay):</strong> Marketed on social media to pull supposed heavy metals from the body. Unregulated clay products frequently contain elevated lead and aluminum themselves and can cause severe bowel blockages or impair nutrient absorption.
                  </li>
                </ul>
              </div>

              {/* Right Column: Historical Harms */}
              <div className="p-6 border-t-2 border-[#831843] min-w-0">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4 pb-2 border-b border-gray-100">
                  <h3 className="text-[#831843] font-bold text-base">
                    Historical Harms
                  </h3>
                  <span className="bg-[#831843] text-white text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                    Debunked
                  </span>
                </div>
                <ul className="list-disc ml-5 text-xs text-slate-700 space-y-3 leading-relaxed">
                  <li>
                    <strong className="text-[#831843]">Heavy Metal Chelation:</strong> Administering chelating drugs to remove supposed heavy metals. Cochrane systematic reviews conclude chelation does not improve autism symptoms, strips essential minerals, and carries risks of severe kidney injury and fatal hypocalcemia.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">6</sup>
                  </li>
                  <li>
                    <strong className="text-[#831843]">The Lupron Protocol:</strong> Off-label injections of puberty-suppressing drugs promoted under a debunked theory linking testosterone to mercury. Pediatric clinical guidelines advise strongly against it due to lasting hormonal and bone-density risks.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">16</sup>
                  </li>
                  <li>
                    <strong className="text-[#831843]">Secretin Injections:</strong> Widely promoted in the 1990s as a breakthrough treatment; multiple well-controlled double-blind clinical trials reviewed by Cochrane subsequently found no meaningful improvement over placebo.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Bare High-Contrast Warning Footer Strip */}
          <div className="bg-white p-5 rounded-xl border border-[#be185d]/30 shadow-sm relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#be185d]"></div>
            <div className="pl-2 flex flex-col sm:flex-row items-start gap-4">
              <ShieldAlert
                className="w-6 h-6 text-[#be185d] shrink-0 mt-0.5"
                color="#be185d"
                strokeWidth={2.25}
              />
              <p className="text-xs text-slate-700 leading-relaxed min-w-0">
                <strong className="text-[#831843]">Red Flags &amp; Emergency Safety:</strong> Any product, private social-media group, or clinic promising to &ldquo;recover,&rdquo; &ldquo;detox,&rdquo; or &ldquo;cure&rdquo; autism—especially when urging secrecy from pediatricians or dismissing vomiting and diarrhea as &ldquo;detox&rdquo;—belongs in Tier 3.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">5, 13</sup> If anyone has ingested chlorine dioxide or another bleaching solution, contact Poison Control (1-800-222-1222 in the U.S.) or emergency medical services immediately.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION 5: QUESTIONS TO ASK YOUR PEDIATRICIAN (Navy Outer Card — Strictly Icon-Free 3D Accent Cards)
      ========================================== */}
      <section className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Questions to Ask Your Pediatrician
        </h2>

        <p className="text-sm text-slate-700 leading-relaxed text-center mb-8 max-w-3xl mx-auto">
          Bring these conversation starters to your next medical visit to explore underlying physical health concerns safely and systematically.
        </p>

        {/* Icon-Free 3D Accent Border Cards with Semantic Topic Pills (No Misleading Step Numbers; Zero Inner Icons/Dots) */}
        <div className="max-w-5xl mx-auto space-y-4">
          {pediatricianQuestions.map((item) => (
            <div
              key={item.topic}
              className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden"
            >
              <div className={`absolute left-0 top-0 bottom-0 w-1.5 ${item.stripe}`}></div>
              <div className="pl-2 space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-gray-100 pb-2">
                  <h3 className="text-[#0c264d] font-bold text-base">{item.title}</h3>
                  <span
                    className={`${item.tagClass} text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0`}
                  >
                    {item.topic}
                  </span>
                </div>
                <p className="text-sm text-slate-700 italic leading-relaxed">
                  {item.question}
                </p>
              </div>
            </div>
          ))}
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
          Back to Biomedical &amp; Alternative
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
            <p>1. Buie, T., et al. (2010). Evaluation, diagnosis, and treatment of gastrointestinal disorders in individuals with ASDs: a consensus report. <i>Pediatrics</i>, 125(Suppl 1), S1–S18.</p>
            <p>2. Adams, J. B., et al. (2011). Nutritional and metabolic status of children with autism vs. neurotypical children, and the association with autism severity. <i>Nutrition &amp; Metabolism</i>, 8(1), 34.</p>
            <p>3. Williams, K., et al. (2012). Intravenous secretin for autism spectrum disorder (ASD). <i>Cochrane Database of Systematic Reviews</i>, (4).</p>
            <p>4. Singh, K., et al. (2014). Sulforaphane treatment of autism spectrum disorder (ASD). <i>Proceedings of the National Academy of Sciences (PNAS)</i>, 111(43), 15550–15555.</p>
            <p>5. Autism Research Institute (ARI). (2015). <i>Warning Against Chlorine Dioxide Use (Miracle Mineral Solution)</i>.</p>
            <p>6. James, S., et al. (2015). Chelation for autism spectrum disorder (ASD). <i>Cochrane Database of Systematic Reviews</i>, (5).</p>
            <p>7. Levy, S. E., &amp; Hyman, S. L. (2015). Complementary and Alternative Medicine Treatments for Children with Autism Spectrum Disorders. <i>Child and Adolescent Psychiatric Clinics of North America</i>, 24(1), 117–143.</p>
            <p>8. Hendren, R. L., et al. (2016). Randomized, Placebo-Controlled Trial of Methyl B12 for Children with Autism. <i>Journal of Child and Adolescent Psychopharmacology</i>, 26(9), 774–783.</p>
            <p>9. Wink, L. K., et al. (2016). A randomized placebo-controlled pilot study of N-acetylcysteine in youth with autism spectrum disorder. <i>Molecular Autism</i>, 7(1), 26.</p>
            <p>10. Xiong, T., et al. (2016). Hyperbaric oxygen therapy for people with autism spectrum disorder (ASD). <i>Cochrane Database of Systematic Reviews</i>, (10).</p>
            <p>11. Bang, M., et al. (2017). Herbal Medicine Treatment for Children with Autism Spectrum Disorder: A Systematic Review. <i>Evidence-Based Complementary and Alternative Medicine</i>.</p>
            <p>12. Cuomo, B. M., et al. (2017). Effectiveness of melatonin for sleep problems in children with autism spectrum disorder: a meta-analysis. <i>Journal of Autism and Developmental Disorders</i>, 47(10), 3233–3246.</p>
            <p>13. Health Canada. (2018). <i>Health Canada Reminds Canadians of Dangers of Miracle Mineral Solution (Sodium Chlorite)</i>. Information Update RA-68516.</p>
            <p>14. Children&apos;s Hospital of Philadelphia (CHOP) Poison Control Center. (2019). <i>Bleach Toxicity, With a Focus on Miracle Mineral Solution (MMS)</i>.</p>
            <p>15. Kang, D. W., et al. (2019). Long-term benefit of Microbiota Transfer Therapy on autism symptoms and gut microbiota. <i>Scientific Reports</i>, 9(1), 5821.</p>
            <p>16. Hyman, S. L., et al. (2020). Identification, Evaluation, and Management of Children With Autism Spectrum Disorder. <i>Pediatrics</i>, 145(1).</p>
            <p>17. Arellano-Gutiérrez, G., Aldana-Zaragoza, E. H., &amp; Pérez-Fabián, A. (2021). Intestinal perforation associated with chlorine dioxide ingestion: an adult chronic consumer during COVID-19 pandemic. <i>Clinical Journal of Gastroenterology</i>, 14(6), 1655–1660.</p>
            <p>18. U.S. Food and Drug Administration (FDA). (2021). <i>Consumer Alert on Regenerative Medicine Products Including Stem Cells and Exosomes</i>.</p>
            <p>19. Höfer, J., et al. (2024). Complementary and Alternative Medicine for Autism Spectrum Disorder: A Systematic Review. <i>Journal of Autism and Developmental Disorders</i>.</p>
            <p>20. Al-Harbi, M., et al. (2025). Herbal Medicines in Autism Spectrum Disorder: A Narrative Review of Mechanisms and Clinical Evidence. <i>Journal of Integrative and Complementary Medicine</i>.</p>
            <p>21. American Academy of Pediatrics (AAP). (2026). <i>Use of Leucovorin in Autistic Pediatric Patients: Frequently Asked Questions for Pediatricians and Other Prescribing Pediatric Clinicians</i>.</p>
            <p>22. Retraction Notice for Largest Leucovorin Autism Randomized Clinical Trial (February 2026). Retracted due to data inconsistencies and statistical flaws. <i>European Journal of Pediatrics</i>.</p>
            <p>23. U.S. Food and Drug Administration (FDA). (2026). <i>FDA Approves First Treatment for Patients with Cerebral Folate Transport Deficiency</i>. FDA Press Announcements.</p>
          </div>
        </div>

        {/* BACKGROUND SOURCES: CYAN */}
        <div>
          <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
            Background Sources
          </h4>
          <ul className="list-none text-xs space-y-3 text-slate-600 leading-relaxed p-0 m-0" style={{ textIndent: 0 }}>
            <li>Association for Science in Autism Treatment (ASAT). <i>A Treatment Summary of Bleach Therapy</i>.</li>
            <li>Autistic Self Advocacy Network (ASAN). <i>Navigating Healthcare and Therapy Options</i>.</li>
            <li>ClinicalTrials.gov Active Investigational Protocols: FOLIN-A Folinic Acid Trial (NCT07630506), Stanford NAC MRI/EEG Trials (NCT05664789; NCT04278898), and Phase II FMT/MTT Studies (NCT06290258; NCT06503978; NCT07105267).</li>
            <li>National Center for Complementary and Integrative Health (NCCIH). <i>Dietary and Herbal Supplements: What You Need to Know</i>.</li>
            <li>UK Food Standards Agency (FSA) &amp; Therapeutic Goods Administration (TGA, Australia). <i>Public Safety Advisories on Miracle Mineral Solution (MMS) and Sodium Chlorite Products</i>.</li>
          </ul>
        </div>
      </div>
    </article>
  );
}