import { ImageWithFallback } from '../../../figma/ImageWithFallback';
import { BookOpen, Users, Archive, ShieldCheck } from 'lucide-react';

interface BiomedicalHistoryProps {
  setCurrentArticle?: (article: string) => void;
}

const scientificVanguard = [
  {
    name: 'Dr. Martha Herbert',
    tag: 'Systems Biology',
    subtitle: 'Pediatric Neurologist · Harvard Medical School',
    citation: '5, 6, 7, 8',
    stripe: 'bg-[#0c264d]',
    tagClass: 'bg-[#0c264d] text-white',
    summary:
      'Dr. Herbert challenged the older view of autism as a static, purely brain-bound condition. In her foundational 2005 papers in Clinical Neuropsychiatry and The Neuroscientist and her 2012 book The Autism Revolution, she outlined a whole-body systems-biology model examining how systemic inflammation, immune activation, and gastrointestinal distress can affect brain signaling and daily regulation—a framework she also explained for general audiences in an extended 2011 PBS NewsHour interview.',
  },
  {
    name: 'Dr. S. Jill James',
    tag: 'Oxidative Stress',
    subtitle: 'Metabolic Biomarker Researcher · Arkansas Children’s Hospital',
    citation: '4',
    stripe: 'bg-[#0A9DC4]',
    tagClass: 'bg-[#0A9DC4] text-white',
    summary:
      'Working at Arkansas Children’s Hospital, Dr. James published landmark 2004 research in The American Journal of Clinical Nutrition demonstrating that subsets of autistic children show measurable cellular oxidative stress, impaired methylation capacity, and depleted glutathione (the body’s primary cellular antioxidant). Her work helped anchor biomedical investigation in testable laboratory biomarkers rather than guesswork.',
  },
  {
    name: 'Dr. Richard Frye',
    tag: 'Targeted Metabolics',
    subtitle: 'Pediatric Neurologist · Clinical Trials & 2026 Context',
    citation: '10, 13, 14, 15',
    stripe: 'bg-[#0c264d]',
    tagClass: 'bg-[#0c264d] text-white',
    summary:
      'Building on metabolic biomarker research, Dr. Frye studied mitochondrial dysfunction and cerebral folate transport, including a 2018 randomized, double-blind, placebo-controlled trial in Molecular Psychiatry reporting expressive language gains with high-dose folinic acid (leucovorin) in children with folate receptor-alpha autoantibodies (FRAAs). As the field has matured, scrutiny has also intensified: in February 2026 the European Journal of Pediatrics retracted the largest leucovorin autism trial over data and statistical flaws, the FDA’s 2026 approval remained restricted specifically to rare genetic cerebral folate transport deficiency (CFD-FOLR1) rather than autism broadly, and the American Academy of Pediatrics advises against routine off-label prescribing while larger controlled trials continue.',
  },
];

export function BiomedicalHistory({
  setCurrentArticle,
}: BiomedicalHistoryProps) {
  return (
    <article className="space-y-8 text-[#0c264d] font-spartan max-w-6xl mx-auto w-full min-w-0">
      {/* ===== PAGE HEADER ===== */}
      <div className="pb-6 border-b-4 border-[#0c264d] mb-10 mt-6 flex flex-col md:flex-row md:items-start justify-between gap-6">
        <h1 className="text-3xl font-normal text-[#0c264d]">
          Biomedical: Origins &amp; History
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
          SECTION 1: EARLY PIONEERS & THE FALL OF DAN! (Dark Cyan #0A9DC4 — Scientific Cascade)
      ========================================== */}
      <section className="bg-[#0A9DC4]/15 border-2 border-[#0A9DC4] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          The Early Pioneers &amp; The Fall of DAN!
        </h2>

        <ImageWithFallback
          src="/images/autism/autism-support-biomed-history-evolution.webp"
          alt="Historical timeline graphic showing the evolution of autism biomedical care from 1960s biological research through the 1995 DAN! network and its 2011 retirement into modern academic medicine"
          className="block mx-auto w-full max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#0A9DC4]"
        />

        <p className="text-sm text-slate-700 leading-relaxed text-left mb-8 max-w-3xl mx-auto">
          The biomedical approach to autism focuses on underlying systemic medical conditions—such as immune dysfunction, metabolic differences, and gastrointestinal distress. Over the past six decades, the field has shifted from early grassroots parent advocacy into peer-reviewed academic medicine, gradually moving away from 1990s language aimed at &ldquo;defeating&rdquo; autism toward relieving treatable physical pain while respecting the autistic neurotype.
        </p>

        {/* Scientific Cascade — Subtle Vertical Rail + Alternating Navy & Dark Cyan Smaller Double-Ring Badges */}
        <div className="max-w-5xl mx-auto relative pl-6 sm:pl-8 space-y-5">
          <div className="absolute left-2 sm:left-3 top-4 bottom-4 w-0.5 bg-[#0c264d]/30"></div>

          {/* Era 1: 1964 */}
          <div className="relative bg-white p-5 rounded-xl border border-gray-200 shadow-sm">
            <div className="absolute -left-[22px] sm:-left-[26px] top-6 w-3 h-3 rounded-full bg-[#0c264d] ring-4 ring-white"></div>
            <div className="flex items-center gap-3.5 mb-3">
              <div className="w-10 h-10 rounded-full bg-[#0c264d] text-white flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0A9DC4]">
                <BookOpen className="w-5 h-5 text-white" color="#ffffff" strokeWidth={2.25} />
              </div>
              <div className="flex flex-wrap items-center gap-2.5 min-w-0">
                <span className="bg-[#0c264d] text-white text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                  1964 · Dismantling Blame
                </span>
                <h3 className="text-[#0c264d] font-bold text-base leading-snug">
                  Dismantling the &ldquo;Refrigerator Mother&rdquo; Theory
                </h3>
              </div>
            </div>
            <p className="text-sm text-slate-700 leading-relaxed text-left">
              During the 1950s and 1960s, psychoanalysts such as Bruno Bettelheim popularized the deeply damaging claim that autism resulted from emotionally cold parenting. Psychologist Dr. Bernard Rimland dismantled this theory in his landmark 1964 book, <i>Infantile Autism: The Syndrome and Its Implications for a Neural Theory of Behavior</i>, marshaling neurological and twin-study evidence that autism is a biological neurodevelopmental condition.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup> The trauma inflicted on families during that era of psychiatric blame is chronicled in the 2002 PBS documentary <i>Refrigerator Mothers</i>.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup>
            </p>
          </div>

          {/* Era 2: 1995 */}
          <div className="relative bg-white p-5 rounded-xl border border-gray-200 shadow-sm">
            <div className="absolute -left-[22px] sm:-left-[26px] top-6 w-3 h-3 rounded-full bg-[#0A9DC4] ring-4 ring-white"></div>
            <div className="flex items-center gap-3.5 mb-3">
              <div className="w-10 h-10 rounded-full bg-[#0A9DC4] text-white flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0c264d]">
                <Users className="w-5 h-5 text-white" color="#ffffff" strokeWidth={2.25} />
              </div>
              <div className="flex flex-wrap items-center gap-2.5 min-w-0">
                <span className="bg-[#0A9DC4] text-white text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                  1995 · Grassroots Network
                </span>
                <h3 className="text-[#0c264d] font-bold text-base leading-snug">
                  The Launch of Defeat Autism Now! (DAN!)
                </h3>
              </div>
            </div>
            <p className="text-sm text-slate-700 leading-relaxed text-left">
              After founding the Autism Research Institute (ARI) in 1967, Rimland launched the Defeat Autism Now! (DAN!) network in the mid-1990s.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">12</sup> It was the first organized effort to connect physicians and researchers around co-occurring nutritional deficiencies, food allergies, and gastrointestinal inflammation—though its name reflected a pre-neurodiversity era before clinicians more clearly separated relieving physical distress from trying to erase autism.
            </p>
          </div>

          {/* Era 3: 2011 */}
          <div className="relative bg-white p-5 rounded-xl border border-gray-200 shadow-sm">
            <div className="absolute -left-[22px] sm:-left-[26px] top-6 w-3 h-3 rounded-full bg-[#0c264d] ring-4 ring-white"></div>
            <div className="flex items-center gap-3.5 mb-3">
              <div className="w-10 h-10 rounded-full bg-[#0c264d] text-white flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0A9DC4]">
                <Archive className="w-5 h-5 text-white" color="#ffffff" strokeWidth={2.25} />
              </div>
              <div className="flex flex-wrap items-center gap-2.5 min-w-0">
                <span className="bg-[#0c264d] text-white text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                  2011 · Clinical Accountability
                </span>
                <h3 className="text-[#0c264d] font-bold text-base leading-snug">
                  Unregulated Expansion &amp; Official Retirement
                </h3>
              </div>
            </div>
            <p className="text-sm text-slate-700 leading-relaxed text-left">
              As the DAN! registry expanded rapidly, it lacked strict clinical oversight, allowing fringe practitioners to market costly, unvalidated, and sometimes unsafe interventions under the DAN! banner. To protect patient safety and preserve scientific credibility, ARI officially retired the DAN! protocol and doctor registry in 2011, closing the era of the &ldquo;DAN! Doctor.&rdquo;<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">12</sup>
            </p>
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION 2: THE MODERN SCIENTIFIC VANGUARD (Navy #0c264d — Centered Top Header Drawer + 3D Left Accent Stripe)
      ========================================== */}
      <section className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          The Modern Scientific Vanguard
        </h2>

        <p className="text-sm text-slate-700 leading-relaxed text-left mb-8 max-w-3xl mx-auto">
          Following the retirement of early grassroots networks, credible biomedical research moved primarily into academic medical centers publishing in peer-reviewed journals and testing specific biological hypotheses under controlled trial standards.
        </p>

        {/* Full-Width Researcher Cards — Centered Top Header Drawer + Left-Aligned Summary Below (Zero Inner Icons/Dots) */}
        <div className="max-w-5xl mx-auto space-y-5">
          {scientificVanguard.map((researcher) => (
            <div
              key={researcher.name}
              className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden"
            >
              <div className={`absolute left-0 top-0 bottom-0 w-1.5 ${researcher.stripe}`}></div>

              {/* Centered Top Title Banner */}
              <div className="bg-[#f4f4f4]/80 pl-7 pr-6 py-4 border-b border-gray-200 text-center space-y-1.5">
                <span
                  className={`${researcher.tagClass} inline-block max-w-full text-xs uppercase tracking-wider font-bold px-3 py-1 rounded leading-snug`}
                >
                  {researcher.tag}
                </span>
                <h3 className="text-[#0c264d] font-bold text-base sm:text-lg leading-snug">
                  {researcher.name}
                  <sup className="text-[#10b981] font-bold ml-[2px] text-[10px] whitespace-nowrap leading-none">
                    {researcher.citation}
                  </sup>
                </h3>
                <div className="text-xs text-slate-600 leading-relaxed max-w-2xl mx-auto">
                  {researcher.subtitle}
                </div>
              </div>

              {/* Full-Width Left-Aligned Summary */}
              <div className="pl-7 pr-6 py-5">
                <p className="text-sm text-slate-700 leading-relaxed text-left">
                  {researcher.summary}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ==========================================
          SECTION 3: THE VACCINE CONTROVERSY & EPIDEMIOLOGY (Dark Cyan #0A9DC4 — Broadsheet Monograph)
      ========================================== */}
      <section className="bg-[#0A9DC4]/15 border-2 border-[#0A9DC4] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          The Vaccine Controversy &amp; Epidemiological Consensus
        </h2>

        <p className="text-sm text-slate-700 leading-relaxed text-left mb-8 max-w-3xl mx-auto">
          Because immune signaling plays a role in autism biology, the early 2000s saw intense public debate over whether childhood vaccines triggered the condition—sparked by a now-retracted 1998 <i>Lancet</i> paper and amplified by celebrity campaigns and alternative clinics. Massive international epidemiological cohorts have repeatedly settled this question.
        </p>

        <div className="max-w-5xl mx-auto space-y-4">
          {/* High-Contrast Navy Consensus Band */}
          <div className="bg-[#0c264d] text-white rounded-xl px-5 py-3.5 shadow-sm flex flex-wrap items-center justify-between gap-3">
            <h3 className="font-bold text-base text-white">
              Landmark Global Epidemiology: No Link Between Vaccines &amp; Autism
            </h3>
            <span className="bg-[#0A9DC4] text-white text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
              Settled Science
            </span>
          </div>

          {/* Broadsheet Monograph White Sheet with Hairline Dividers */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
            <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-gray-200 border-b border-gray-200">
              <div className="p-6 border-t-2 border-[#0c264d] min-w-0 space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-gray-100">
                  <h3 className="text-[#0c264d] font-bold text-base">
                    2002 Danish Cohort Study<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup>
                  </h3>
                  <span className="bg-[#0c264d] text-white text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                    537,303 Children
                  </span>
                </div>
                <p className="text-sm text-slate-700 leading-relaxed text-left">
                  Published in <i>The New England Journal of Medicine</i>, Madsen et al. tracked 537,303 children and found no increased risk of autism among MMR-vaccinated children compared with unvaccinated peers.
                </p>
              </div>

              <div className="p-6 border-t-2 border-[#0A9DC4] min-w-0 space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-gray-100">
                  <h3 className="text-[#0c264d] font-bold text-base">
                    2014 Global Meta-Analysis<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">9</sup>
                  </h3>
                  <span className="bg-[#0A9DC4] text-white text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                    1.25M+ Children
                  </span>
                </div>
                <p className="text-sm text-slate-700 leading-relaxed text-left">
                  Published in <i>Vaccine</i>, Taylor et al. pooled data from over 1.25 million children across five cohort studies and five case-control studies, confirming no association between autism and the MMR vaccine, thimerosal, or mercury.
                </p>
              </div>
            </div>

            <div className="p-6 border-t-2 border-[#0c264d] min-w-0 space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-gray-100">
                <h3 className="text-[#0c264d] font-bold text-base">
                  2019 Nationwide Follow-Up Cohort<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">11</sup>
                </h3>
                <span className="bg-[#0c264d] text-white text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                  657,461 Children
                </span>
              </div>
              <p className="text-sm text-slate-700 leading-relaxed text-left">
                Published in <i>Annals of Internal Medicine</i>, Hviid et al. followed 657,461 Danish children for more than a decade and consistently found that MMR vaccination did not increase autism risk—either overall or in higher-risk subgroups such as children with an older autistic sibling.
              </p>
            </div>
          </div>

          {/* Bare Open High-Contrast Icon Takeaway */}
          <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="pl-2 flex items-center gap-3 mb-2">
              <ShieldCheck
                className="w-6 h-6 text-[#0c264d] shrink-0"
                color="#0c264d"
                strokeWidth={2.25}
              />
              <h3 className="text-[#0c264d] font-bold text-base leading-snug">
                Why Separating History Matters
              </h3>
            </div>
            <p className="pl-2 text-sm text-slate-700 leading-relaxed text-left">
              Distinguishing settled vaccine epidemiology from genuine gastrointestinal, sleep, and metabolic science frees families from debunked fear so attention stays on validated medical care.
            </p>
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION 4: THE MODERN CLINICAL DIVIDE (Navy #0c264d — Strictly Icon-Free Architectural Bento)
      ========================================== */}
      <section className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          The Modern Clinical Divide
        </h2>

        <ImageWithFallback
          src="/images/autism/autism-support-biomed-history-clinical-divide.webp"
          alt="Side-by-side comparison diagram contrasting board-certified academic biomedical care with unregulated cash-only integrative clinics"
          className="block mx-auto w-full max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#0c264d]"
        />

        <p className="text-sm text-slate-700 leading-relaxed text-left mb-6 max-w-3xl mx-auto">
          While early parent advocacy brought overdue attention to physical pain in autistic children, the promotion of false triggers also spawned a lucrative, largely unregulated private market. Today&apos;s landscape remains a &ldquo;buyer beware&rdquo; environment where families benefit from knowing how grounded clinical care differs from commercial extremes.
        </p>

        <div className="max-w-5xl mx-auto space-y-4">
          {/* High-Contrast Navy Spotlight Band */}
          <div className="bg-[#0c264d] text-white rounded-xl px-5 py-3.5 shadow-sm flex flex-wrap items-center justify-between gap-3">
            <h3 className="font-bold text-base text-white">
              Spotting Grounded Care vs. Commercial Extremes
            </h3>
            <span className="bg-[#0A9DC4] text-white text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
              Family Filter
            </span>
          </div>

          {/* Icon-Free Architectural Bento 2-Column Tiles with #f4f4f4 Header Drawers & w-1.5 Left Accent Stripes (Zero Inner Dots/Bullets) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Tile 1: Navy Stripe */}
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden flex flex-col">
              <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
              <div className="bg-[#f4f4f4] pl-6 pr-5 py-3 border-b border-gray-200 flex items-center justify-between gap-2">
                <span className="text-xs uppercase tracking-wider font-bold text-[#0c264d]">
                  Evidence-Based
                </span>
                <span className="bg-[#0c264d] text-white text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                  Academic Care
                </span>
              </div>
              <div className="pl-6 pr-5 py-5 flex-1">
                <h3 className="text-[#0c264d] font-bold text-base mb-2.5">
                  Board-Certified &amp; Peer-Reviewed Standards
                </h3>
                <div className="space-y-2.5 text-xs text-slate-700 leading-relaxed">
                  <p className="border-b border-gray-100 pb-2 text-left">
                    Anchored by board-certified specialists in pediatric gastroenterology, neurology, sleep medicine, and registered dietetics.
                  </p>
                  <p className="border-b border-gray-100 pb-2 text-left">
                    Starts with validated diagnostics (celiac screening, ferritin/iron, vitamin D, B12, standard GI evaluation) before layering supplements.
                  </p>
                  <p className="text-left">
                    Relies on peer-reviewed clinical trials, transparent discussion of side effects, and clear stopping rules if an intervention does not help.
                  </p>
                </div>
              </div>
            </div>

            {/* Tile 2: Dark Cyan Stripe */}
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden flex flex-col">
              <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
              <div className="bg-[#f4f4f4] pl-6 pr-5 py-3 border-b border-gray-200 flex items-center justify-between gap-2">
                <span className="text-xs uppercase tracking-wider font-bold text-[#0c264d]">
                  Buyer Beware
                </span>
                <span className="bg-[#0A9DC4] text-white text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                  Unregulated Market
                </span>
              </div>
              <div className="pl-6 pr-5 py-5 flex-1">
                <h3 className="text-[#0c264d] font-bold text-base mb-2.5">
                  Hallmarks of Unvalidated Cash-Pay Clinics
                </h3>
                <div className="space-y-2.5 text-xs text-slate-700 leading-relaxed">
                  <p className="border-b border-gray-100 pb-2 text-left">
                    Cash-only practices charging thousands of dollars for non-standardized lab panels (such as unvalidated stool, permeability, or IgG food-sensitivity tests).
                  </p>
                  <p className="border-b border-gray-100 pb-2 text-left">
                    Aggressive multi-bottle supplement stacks or unproven &ldquo;detox&rdquo; protocols sold directly through clinic storefronts.
                  </p>
                  <p className="text-left">
                    Marketing language promising &ldquo;recovery&rdquo; or &ldquo;miracle cures&rdquo;—an area where federal agencies have repeatedly stepped in to warn against dangerous compounds.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Full-Width Foundation Card — Icon-Free 3D Accent Card (Strict Navy Outer Card Rule) */}
          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="pl-2">
              <h3 className="text-[#0c264d] font-bold text-base mb-1 border-b border-gray-100 pb-1">
                Grounded Biomedical Care Moving Forward
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed text-left">
                Responsible biomedical care avoids medical extremes and false promises. By focusing on standard gastroenterology, verified metabolic and nutritional screening, and peer-reviewed trials, families and clinicians can relieve genuine physical distress while honoring autistic identity and wellbeing.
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
          <div className="text-xs space-y-3 text-slate-600 leading-relaxed text-left" style={{ textIndent: 0 }}>
            <p>1. Rimland, B. (1964). <i>Infantile autism: The syndrome and its implications for a neural theory of behavior</i>. Appleton-Century-Crofts.</p>
            <p>2. Madsen, K. M., Hviid, A., Vestergaard, M., Schendel, D., Wohlfahrt, J., Thorsen, P., Olsen, J., &amp; Melbye, M. (2002). A population-based study of measles, mumps, and rubella vaccination and autism. <i>The New England Journal of Medicine</i>.</p>
            <p>3. Simpson, D. E., Hanley, J., &amp; Quinn, G. (Directors). (2002). <i>Refrigerator mothers</i> [Film]. Kartemquin Films; PBS.</p>
            <p>4. James, S. J., Cutler, P., Melnyk, S., Jernigan, S., Janak, L., Gaylor, D. W., &amp; Neubrander, J. A. (2004). Metabolic biomarkers of increased oxidative stress and impaired methylation capacity in children with autism. <i>The American Journal of Clinical Nutrition</i>.</p>
            <p>5. Herbert, M. R. (2005). Autism: A brain disorder or a disorder that affects the brain? <i>Clinical Neuropsychiatry</i>.</p>
            <p>6. Herbert, M. R. (2005). Large brains in autism: The challenge of pervasive abnormality. <i>The Neuroscientist</i>.</p>
            <p>7. PBS NewsHour. (2011, April 20). Autism now: Dr. Martha Herbert extended interview [Video]. PBS.</p>
            <p>8. Herbert, M. R., &amp; Weintraub, K. (2012). <i>The autism revolution: Whole-body strategies for making life all it can be</i>. Ballantine Books; Harvard Health Publications.</p>
            <p>9. Taylor, L. E., Swerdfeger, A. L., &amp; Eslick, G. D. (2014). Vaccines are not associated with autism: An evidence-based meta-analysis of case-control and cohort studies. <i>Vaccine</i>.</p>
            <p>10. Frye, R. E., Slattery, J., Delhey, L., Furgerson, B., Strickland, T., Tippett, M., Sailey, A., Wynne, R., Rose, S., Melnyk, S., James, S. J., Sequeira, J. M., &amp; Quadros, E. V. (2018). Folinic acid improves verbal communication in children with autism and language impairment: A randomized double-blind placebo-controlled trial. <i>Molecular Psychiatry</i>.</p>
            <p>11. Hviid, A., Hansen, J. V., Frisch, M., &amp; Melbye, M. (2019). Measles, mumps, rubella vaccination and autism: A nationwide cohort study. <i>Annals of Internal Medicine</i>.</p>
            <p>12. Autism Research Institute. (2024). Sixty years since <i>Infantile Autism</i>: The history of ARI.</p>
            <p>13. American Academy of Pediatrics (AAP). (2026). <i>Use of Leucovorin in Autistic Pediatric Patients: Frequently Asked Questions for Pediatricians and Other Prescribing Pediatric Clinicians</i>.</p>
            <p>14. Retraction Notice for Largest Leucovorin Autism Randomized Clinical Trial (2026). Retracted due to data inconsistencies and statistical flaws. <i>European Journal of Pediatrics</i>.</p>
            <p>15. U.S. Food and Drug Administration (FDA). (2026). <i>FDA Approves First Treatment for Patients with Cerebral Folate Transport Deficiency</i>. FDA Press Announcements.</p>
          </div>
        </div>

        {/* BACKGROUND SOURCES: CYAN */}
        <div>
          <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
            Background Sources
          </h4>
          <ul className="list-none text-xs space-y-3 text-slate-600 leading-relaxed text-left p-0 m-0" style={{ textIndent: 0 }}>
            <li>Edelson, S. M. (2020). The Autism Research Institute: 50+ Years of Advancing Research and Supporting Families. <i>Autism Research Institute</i>.</li>
            <li>Frye, R. E., &amp; Rossignol, D. A. (2014). Treatments for biomedical abnormalities associated with autism spectrum disorder. <i>Frontiers in Pediatrics</i>.</li>
            <li>Hyman, S. L., et al. (2020). Identification, Evaluation, and Management of Children With Autism Spectrum Disorder. <i>Pediatrics</i>.</li>
            <li>U.S. Food and Drug Administration (FDA). (2019). <i>Be Aware of Potentially Dangerous Products and Therapies that Claim to Treat Autism</i>. Consumer Updates.</li>
          </ul>
        </div>
      </div>
    </article>
  );
}