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
  HeartHandshake,
} from 'lucide-react';

interface BiomedicalGutProps {
  setCurrentArticle?: (article: string) => void;
}

const ecosystemAndPathways = [
  {
    name: 'Bacterial Cohorts & Family Patterns',
    tag: 'Bacteria',
    subtitle: 'Age-Specific Shifts & Shared Household Signatures',
    citation: '15, 24',
    stripe: 'bg-[#0c264d]',
    tagClass: 'bg-[#0c264d] text-[#2abcd4]',
    summary:
      'Large multi-country datasets highlight nuanced bacterial patterns shaped by age and family environment. A 2024 metagenomic analysis of 1,627 children identified multikingdom microbial markers alongside reduced antioxidant and vitamin synthesis pathways (including ubiquinol-7 and thiamine diphosphate). A 2025 Bulgarian cohort of 302 children and young adults (ages 2–19) reported lower Actinobacteria and higher Proteobacteria, with dysbiosis most pronounced between ages 0 and 4. Family studies further underscore shared genetics and household influences: a 2025 study of 19 families found lower Bifidobacterium and higher Bacteroides and Clostridium in autistic children compared to siblings, while a 2026 Mexican family study observed closer microbiome similarity between autistic children and their mothers than their fathers.',
  },
  {
    name: 'Gut Fungi (The Mycobiome)',
    tag: 'Fungi',
    subtitle: 'Candida Signals vs. Family Dietary Controls',
    citation: '25',
    stripe: 'bg-[#2abcd4]',
    tagClass: 'bg-[#2abcd4] text-[#0c264d]',
    summary:
      'A 2026 systematic review in Frontiers in Microbiology synthesized human fungal data (254 ASD cases vs. 161 controls) and reported elevated Candida-related detection and antibody positivity in autistic children. Crucially, the authors emphasized that most studies are cross-sectional, mix fecal fungal DNA with blood antibody endpoints, and cannot prove whether fungal shifts cause symptoms or follow diet, antibiotic exposure, or GI issues. Supporting that caution, a 2025 observational family study (Di Benedetto et al.) pairing fungal sequencing with 7-day dietary logs across autistic children, siblings, and parents found no significant differences in overall fungal diversity across family members—noting that dietary patterns tracked more closely with behavioral challenges.',
  },
  {
    name: 'Gut Viruses (The Virome & Bacteriophages)',
    tag: 'Virome',
    subtitle: 'Lower Viral Diversity & Shifts in Bacterial-Targeting Phages',
    citation: '18',
    stripe: 'bg-[#0c264d]',
    tagClass: 'bg-[#0c264d] text-[#2abcd4]',
    summary:
      'Moving beyond bacteria and yeast, an October 2025 viral metagenomics case-control study in Frontiers in Cellular and Infection Microbiology reported lower overall viral alpha diversity and distinct viral community structures in autistic children compared to neurotypical peers. Bacteriophages—viruses that infect gut bacteria and help regulate bacterial populations—accounted for the largest differences, including higher proportions of Podoviridae and altered levels of Microviridae targeting Bacteroides and Prevotella. As with bacterial studies, the authors cautioned that unmeasured diet and environmental variables may contribute to these viral differences.',
  },
  {
    name: 'Tryptophan, Kynurenate & Brain Imaging',
    tag: 'Metabolites',
    subtitle: 'Neuroprotective Signaling Linked to Task-Based Brain Activity',
    citation: '17',
    stripe: 'bg-[#2abcd4]',
    tagClass: 'bg-[#2abcd4] text-[#0c264d]',
    summary:
      'Gut microbes help direct whether dietary tryptophan converts into serotonin or enters the kynurenine pathway—producing neuroprotective kynurenic acid (kynurenate) or potentially excitotoxic quinolinic acid. In June 2025, a collaborative UCLA and USC study published in Nature Communications combined stool metabolomics, functional MRI brain scans, and behavioral assessments in 84 children and teens (ages 8–17, half with ASD). Autistic youth showed significantly lower gut-derived metabolites—particularly kynurenate—which correlated with differences in task-based brain activity and symptom severity, aligning with 2026 scoping reviews noting altered peripheral serotonin and heightened stress-hormone (HPA-axis) reactivity.',
  },
  {
    name: 'GABA, Glutamate & Excitatory/Inhibitory Balance',
    tag: 'Signaling',
    subtitle: 'Microbial Neurotransmitter Pathways & Realistic Effect Sizes',
    citation: '33',
    stripe: 'bg-[#0c264d]',
    tagClass: 'bg-[#0c264d] text-[#2abcd4]',
    summary:
      'Certain gut bacteria synthesize or metabolize GABA (the brain’s primary calming neurotransmitter) and glutamate, with 2026 reviews exploring how shifts in GABA-producing pathways may influence vagus nerve signaling and sensory-processing circuits. A November 2026 metagenomic analysis of 720 children with ASD and 151 controls found lower levels of the SCFA-producing bacterium Lachnospiraceae AM48_27BH alongside altered GABA synthesis and putrescine degradation pathways in children with higher clinical severity—yet also offered an important reality check: clinical traits explained less than 1% of overall microbiome variance.',
  },
  {
    name: 'Short-Chain Fatty Acids (SCFAs) & Neuroinflammation',
    tag: 'SCFAs',
    subtitle: 'Barrier Tightening, Microglia & Conflicting Cohort Findings',
    citation: '32',
    stripe: 'bg-[#2abcd4]',
    tagClass: 'bg-[#2abcd4] text-[#0c264d]',
    summary:
      'Beneficial bacteria ferment dietary fiber into SCFAs—primarily butyrate, acetate, and propionate. Butyrate fuels colon cells, tightens the intestinal barrier via GPR41 and GPR43 receptors, and helps calm brain immune cells (microglia); when butyrate drops or barrier integrity weakens, bacterial byproducts and inflammatory cytokines (such as IL-1β and IL-6) can enter circulation. A 2026 systematic review and meta-analysis found that individual studies often conflict on acetate, propionate, and butyrate levels, while pooled data showed elevated valeric and hexanoic acids and a more consistent signal for isobutyric acid—with substantial variation driven by age, diet, and lab methods.',
  },
];

const dietaryProtocols = [
  {
    name: 'Gluten-Free / Casein-Free (GFCF)',
    tag: 'Most Studied',
    subtitle: 'Why Meta-Analyses Disagree & Fiber Trade-Offs',
    citation: '9, 11, 23',
    stripe: 'bg-[#0c264d]',
    tagClass: 'bg-[#0c264d] text-[#2abcd4]',
    summary:
      'Originally proposed under the "opioid excess" hypothesis (suggesting partially digested gluten and casein peptides cross a permeable gut wall), GFCF yields different research conclusions largely depending on trial blinding. A 2021 meta-analysis pooling 6 randomized trials (143 children) found no statistically significant effect on clinician-rated core autism traits and rated certainty as low to very low, whereas a 2022 meta-analysis of 8 mostly single-blind trials (297 children) noted modest reductions in stereotypical behaviors and cognition without social or communication changes. Recent nutritional reviews also warn that cutting grains often lowers fermentable fiber intake, which can deplete Bifidobacterium and worsen chronic constipation.',
    pros: 'Provides clear, meaningful GI relief when an individual has confirmed celiac disease (always test before removing gluten), wheat or dairy allergy, or clinically observed lactose/casein intolerance.',
    cons: 'Eliminating dairy and fortified grains without careful dietitian-guided replacements raises risks for calcium, vitamin D, protein, and B-vitamin shortfalls—and can lower bone mineral density or worsen constipation.',
  },
  {
    name: 'Low-FODMAP, SCD & GAPS Diets',
    tag: 'Highly Restrictive',
    subtitle: 'Restricting Fermentable Carbohydrates & Complex Sugars',
    citation: '23',
    stripe: 'bg-[#2abcd4]',
    tagClass: 'bg-[#2abcd4] text-[#0c264d]',
    summary:
      'Low-FODMAP diets temporarily restrict specific fermentable carbohydrates to calm bloating or IBS-like pain, while the Specific Carbohydrate Diet (SCD) and GAPS eliminate grains, starches, and complex sugars to reduce microbial fermentation and emphasize broths and fermented foods. Neither SCD nor GAPS has large randomized controlled trials supporting routine autism use, and 2025 nutritional reviews caution that staying on low-FODMAP or grain-free diets long-term cuts prebiotic fuel for beneficial Bifidobacterium.',
    pros: 'Short-term, dietitian-guided low-FODMAP trials may help identify specific carbohydrate triggers in older youth or adults with painful IBS-type bloating.',
    cons: 'Extended restriction is hard to sustain alongside sensory food selectivity, raising risks of calorie deficits, weight loss, micronutrient gaps, reduced microbial diversity, and family mealtime burnout.',
  },
  {
    name: 'Emulsifiers & Targeted Elimination Trials',
    tag: 'Symptom-Guided',
    subtitle: 'Food Additives, Dyes & Structured Reintroduction',
    citation: '21',
    stripe: 'bg-[#0c264d]',
    tagClass: 'bg-[#0c264d] text-[#2abcd4]',
    summary:
      'Rather than banning whole food groups indefinitely, emerging data point toward practical, narrower checks. The December 2025 Nature Communications study of 818 children noted heightened microbial sensitivity to synthetic emulsifiers (such as polysorbate-80 and carrageenan) in autistic participants compared to peers. Short-term, symptom-logged trials pausing synthetic dyes, specific emulsifiers, or suspected allergens—followed by planned reintroduction—help families test triggers without shrinking safe foods unnecessarily.',
    pros: 'Keeps the overall diet broader and less stressful while testing whether specific ultra-processed additives or food triggers worsen bloating, stools, or irritability.',
    cons: 'Multi-trigger or low-oxalate protocols have limited autism-specific trial evidence; stacking restrictions without systematic reintroduction often narrows an already small food repertoire.',
  },
  {
    name: 'Sensory Selectivity, ARFID & Breaking the Cycle',
    tag: 'Critical Guardrail',
    subtitle: 'Protecting Safe Foods, Fiber & Micronutrients',
    stripe: 'bg-[#2abcd4]',
    tagClass: 'bg-[#2abcd4] text-[#0c264d]',
    summary:
      'Many autistic children and adults experience intense sensory food aversions or co-occurring Avoidant/Restrictive Food Intake Disorder (ARFID), relying on a small set of predictable safe foods. Current nutrition guidance highlights a self-reinforcing loop: sensory restriction lowers dietary fiber and micronutrient intake, which narrows microbial diversity and worsens constipation and abdominal pain. Removing a person’s few accepted foods without sensory-acceptable replacements can rapidly backfire.',
    pros: 'Gradual, pressure-free food expansion paired with clinician-guided, clear dissolvable prebiotic fibers (such as partially hydrolyzed guar gum or GOS) supports regularity while honoring sensory limits.',
    cons: 'Unmonitored elimination diets deepen mealtime anxiety, heighten food refusal, and increase risks of iron, zinc, calcium, vitamin D, and B12 deficiencies.',
  },
];

export function BiomedicalGut({ setCurrentArticle }: BiomedicalGutProps) {
  return (
    <article className="space-y-8 text-[#0c264d] font-spartan max-w-6xl mx-auto w-full min-w-0">
      {/* ===== PAGE HEADER ===== */}
      <div className="pb-6 border-b-4 border-[#0c264d] mb-10 mt-6 flex flex-col md:flex-row md:items-start justify-between gap-6">
        <h1 className="text-3xl font-normal text-[#0c264d]">
          Biomedical: The Gut-Brain Axis &amp; Diets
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
          SECTION 1: THE GUT-BRAIN AXIS & CAUSE-VS-DIET DEBATE (Cyan Outer Card — Scientific Cascade)
      ========================================== */}
      <section className="bg-[#2abcd4]/20 border-2 border-[#2abcd4] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          The Gut-Brain Axis &amp; The Cause-vs-Diet Debate
        </h2>

        <ImageWithFallback
          src="/images/autism/autism-support-biomed-gut-girl.webp"
          alt="Illustration showing the bidirectional gut-brain axis connecting digestive health and the nervous system"
          className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#2abcd4]"
        />

        <p className="text-sm text-slate-700 leading-relaxed text-center mb-8 max-w-3xl mx-auto">
          The gastrointestinal tract and the brain communicate continuously via the vagus nerve, immune pathways, and microbial metabolites—a bidirectional network known as the gut-brain axis. A global meta-analysis of 126 studies estimated that roughly 48.7% of autistic individuals experience at least one gastrointestinal symptom (most often constipation, abdominal pain, diarrhea, or reflux), far higher than non-autistic peers.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">13</sup> Addressing physical GI discomfort is never about &ldquo;curing autism&rdquo;—it is about relieving real bodily pain while understanding what 2025–2026 research actually shows about cause versus effect.
        </p>

        {/* Scientific Cascade: How the Evidence Evolved (No Misleading Numbers) */}
        <div className="max-w-5xl mx-auto relative pl-6 sm:pl-8 space-y-5 mb-8">
          <div className="absolute left-2 sm:left-3 top-4 bottom-4 w-0.5 bg-[#0c264d]/30"></div>

          {/* Stage 1: Then */}
          <div className="relative bg-white p-5 rounded-xl border border-gray-200 shadow-sm">
            <div className="absolute -left-[22px] sm:-left-[26px] top-6 w-3 h-3 rounded-full bg-[#0c264d] ring-4 ring-white"></div>
            <div className="flex flex-col sm:flex-row items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-[#0c264d] text-[#2abcd4] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#2abcd4] mt-0.5">
                <Clock className="w-5 h-5 text-[#2abcd4]" color="#2abcd4" strokeWidth={2.25} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2.5 mb-2">
                  <span className="bg-[#0c264d] text-[#2abcd4] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                    Then · Early Hypotheses
                  </span>
                  <h3 className="text-[#0c264d] font-bold text-base">
                    Small Snapshots &amp; Preclinical Mouse Models
                  </h3>
                </div>
                <p className="text-sm text-slate-700 leading-relaxed">
                  Early gut-autism studies relied heavily on small cross-sectional stool comparisons in older children and influential rodent experiments—such as Dr. Derrick MacFabe&apos;s research on propionic acid (PPA) and Dr. Elaine Hsiao&apos;s maternal immune activation mouse models showing that microbial metabolites and gut barrier shifts could alter rodent behavior.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">5, 6</sup> While hypothesis-generating, snapshots of older children could not distinguish whether gut microbes shaped brain development or simply reflected years of selective eating and medication use.
                </p>
              </div>
            </div>
          </div>

          {/* Stage 2: Why It Shifted */}
          <div className="relative bg-white p-5 rounded-xl border border-gray-200 shadow-sm">
            <div className="absolute -left-[22px] sm:-left-[26px] top-6 w-3 h-3 rounded-full bg-[#2abcd4] ring-4 ring-white"></div>
            <div className="flex flex-col sm:flex-row items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-[#2abcd4] text-[#0c264d] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0c264d] mt-0.5">
                <Scale className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2.5 mb-2">
                  <span className="bg-[#2abcd4] text-[#0c264d] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                    Why It Shifted · Rigorous Critique
                  </span>
                  <h3 className="text-[#0c264d] font-bold text-base">
                    Diet Confounding &amp; The 2025 Scientific Pushback
                  </h3>
                </div>
                <p className="text-sm text-slate-700 leading-relaxed">
                  A landmark 2021 study in <i>Cell</i> showed that autism-related food selectivity largely mediated gut microbiome differences and looser stool consistency.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">10</sup> Echoing that pattern, a November 2025 observational family study in <i>Nutrients</i> found similar gut microbial diversity across autistic children and their non-autistic relatives even while eating habits differed sharply (fewer vegetables and more sweets).<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">20</sup> That same month, a high-profile critique in <i>Neuron</i> (covered by <i>Science</i>) argued that much older gut-autism literature suffered from small samples, inconsistent results, and over-reliance on mouse models—urging far stricter statistical standards.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">19</sup>
                </p>
              </div>
            </div>
          </div>

          {/* Stage 3: Now */}
          <div className="relative bg-white p-5 rounded-xl border border-gray-200 shadow-sm">
            <div className="absolute -left-[22px] sm:-left-[26px] top-6 w-3 h-3 rounded-full bg-[#0c264d] ring-4 ring-white"></div>
            <div className="flex flex-col sm:flex-row items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-[#0c264d] text-[#2abcd4] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#2abcd4] mt-0.5">
                <Sparkles className="w-5 h-5 text-[#2abcd4]" color="#2abcd4" strokeWidth={2.25} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2.5 mb-2">
                  <span className="bg-[#0c264d] text-[#2abcd4] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                    Now · 2025–2026 Breakthroughs
                  </span>
                  <h3 className="text-[#0c264d] font-bold text-base">
                    Diet-Sensitive Biology &amp; The GEMMA Birth Cohort
                  </h3>
                </div>
                <p className="text-sm text-slate-700 leading-relaxed">
                  Newer human studies suggest a nuanced two-way interaction rather than an either/or answer. Building on 2023–2024 multi-omic findings,<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">14, 15</sup> a December 2025 <i>Nature Communications</i> cohort of 818 children (462 ASD, 356 controls) confirmed that poorer diet quality tracked with selective eating and GI symptoms while also uncovering ASD-specific diet-microbiome links—including heightened microbial sensitivity to synthetic emulsifiers like polysorbate-80 and carrageenan.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">21</sup> Even more notably, the 10-year international <strong>GEMMA birth cohort</strong> (~300 families with an older autistic sibling tracked from birth through age 3) reported at its April 2026 final conference that early microbiome shifts and elevated zonulin (a gut permeability and inflammation marker) preceded behavioral signs of autism by several months—though independent validation in broader populations is still underway.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">28</sup>
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* How Researchers Separate Diet From Biology (4-Method Summary Strip) */}
        <div className="max-w-5xl mx-auto bg-white p-5 rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
          <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
          <div className="pl-2 flex flex-col sm:flex-row items-start gap-4">
            <Microscope
              className="w-6 h-6 text-[#0c264d] shrink-0 mt-0.5"
              color="#0c264d"
              strokeWidth={2.25}
            />
            <div className="flex-1 min-w-0">
              <h3 className="text-[#0c264d] font-bold text-base mb-2">
                How 2025–2026 Studies Untangle Selective Eating From Biology
              </h3>
              <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed">
                <li>
                  <strong className="text-[#0c264d]">Granular Diet &amp; Additive Tracking:</strong> Cohorts like the 818-child metagenomics study pair stool sequencing with detailed nutrient and emulsifier logs to test whether autistic microbiomes react differently to the same dietary inputs.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">21</sup>
                </li>
                <li>
                  <strong className="text-[#0c264d]">Prospective Birth Cohorts:</strong> Studies such as GEMMA collect monthly blood, stool, urine, saliva, and feeding logs from infancy—months before solid-food selectivity or behavioral signs emerge.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">28</sup>
                </li>
                <li>
                  <strong className="text-[#0c264d]">Mendelian Randomization:</strong> Using large genomic biobanks (such as UK Biobank and MiBioGen), researchers apply human genetic variants tied to microbial abundance as instrumental variables to test causal direction without dietary confounding.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">31</sup>
                </li>
                <li>
                  <strong className="text-[#0c264d]">Multi-Omics Mediation Modeling:</strong> Modern analyses adjust simultaneously for age, sex, medications, stool consistency, and fiber/calorie intake before linking microbial pathways to brain imaging or clinical scores, reducing false-positive correlations.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION 2: BEYOND BACTERIA & METABOLITE PATHWAYS (Navy Outer Card — Strictly Icon-Free Split-Rail Dossier)
      ========================================== */}
      <section className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Beyond Bacteria: Fungi, Viruses &amp; Gut-Brain Metabolites
        </h2>

        <p className="text-sm text-slate-700 leading-relaxed text-center mb-8 max-w-3xl mx-auto">
          Research in 2025 and 2026 looks well past single bacterial counts—mapping the full gut ecosystem (fungi and bacteriophages) alongside the biochemical messengers that link gut microbes to brain circuits and immune tone.
        </p>

        {/* Icon-Free Split-Rail Dossier (4 / 8 Layout inside Navy Outer Card — Zero Inner Icons/Dots) */}
        <div className="max-w-5xl mx-auto space-y-4">
          {ecosystemAndPathways.map((item) => (
            <div
              key={item.name}
              className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-gray-200"
            >
              <div className={`absolute left-0 top-0 bottom-0 w-1.5 ${item.stripe}`}></div>
              <div className="lg:col-span-4 min-w-0 bg-[#f4f4f4]/70 p-5 pl-6 flex flex-col justify-center gap-2">
                <span
                  className={`${item.tagClass} text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0 self-start`}
                >
                  {item.tag}
                </span>
                <h3 className="text-[#0c264d] font-bold text-base">
                  {item.name}
                  <sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">
                    {item.citation}
                  </sup>
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">{item.subtitle}</p>
              </div>
              <div className="lg:col-span-8 min-w-0 p-5 flex items-center">
                <p className="text-sm text-slate-700 leading-relaxed">{item.summary}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ==========================================
          SECTION 3: HIDDEN GI PAIN, VAGAL SIGNALING & PERMEABILITY (Cyan Outer Card — Wide Horizontal Feature Blocks)
      ========================================== */}
      <section className="bg-[#2abcd4]/20 border-2 border-[#2abcd4] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Hidden Pain, The Vagal Superhighway &amp; Gut Permeability
        </h2>

        <ImageWithFallback
          src="/images/autism/autism-support-biomed-gut-vagus.webp"
          alt="Body systems diagram showing vagal nerve signaling between the gut and the brain"
          className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#2abcd4]"
        />

        <p className="text-sm text-slate-700 leading-relaxed text-center mb-8 max-w-3xl mx-auto">
          Regardless of ongoing microbiome debates, clinical gastroenterologists agree on one urgent reality: untreated physical GI pain frequently masquerades as behavioral distress in autistic children and adults, and deserves prompt, standard medical evaluation.
        </p>

        {/* Wide Horizontal Feature Blocks — Alternating Navy & Cyan Smaller Double-Ring Badges */}
        <div className="max-w-5xl mx-auto space-y-4">
          {/* Standard Badge (Navy + Cyan Ring) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="w-10 h-10 rounded-full bg-[#0c264d] text-[#2abcd4] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#2abcd4] mt-0.5">
              <Activity className="w-5 h-5 text-[#2abcd4]" color="#2abcd4" strokeWidth={2.25} />
            </div>
            <div className="pr-2 flex-1 min-w-0">
              <h3 className="text-[#0c264d] font-bold text-base mb-1">
                The Vagal Superhighway &amp; Autonomic Threat Signaling
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed">
                Gut-brain neurobiology shows that nearly 80% of vagus nerve fibers are afferent—sending continuous sensory information <i>upward</i> from the digestive tract to the brain.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup> Within autonomic frameworks such as Dr. Stephen Porges&apos; Polyvagal Theory, healthy vagal tone anchors parasympathetic &ldquo;rest and digest&rdquo; calm.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup> Chronic visceral pain from impaction, reflux, or esophageal inflammation floods those upward fibers with alarm signals, pushing a sensitive nervous system into fight-or-flight distress.
              </p>
            </div>
          </div>

          {/* Inverted Twin Badge (Cyan + Navy Ring) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]"></div>
            <div className="w-10 h-10 rounded-full bg-[#2abcd4] text-[#0c264d] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0c264d] mt-0.5">
              <Stethoscope className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
            </div>
            <div className="pr-2 flex-1 min-w-0">
              <h3 className="text-[#0c264d] font-bold text-base mb-1">
                Treatable Medical Conditions Often Dismissed as &ldquo;Behavior&rdquo;
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed mb-2">
                Foundational consensus guidelines emphasize ruling out physical pathology before attributing sudden distress to autism.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup> Common culprits include:
              </p>
              <ul className="list-disc ml-5 text-xs text-slate-700 space-y-1.5 leading-relaxed">
                <li>
                  <strong className="text-[#0c264d]">Eosinophilic Esophagitis (EoE):</strong> An allergic inflammatory condition of the esophagus diagnosed via endoscopy that can make swallowing severely painful and drive sudden food refusal.
                </li>
                <li>
                  <strong className="text-[#0c264d]">Severe Acid Reflux (GERD) &amp; Occult Constipation:</strong> Even individuals who pass daily small or loose stools can carry hidden fecal impaction stretching the bowel wall and triggering continuous pain.
                </li>
                <li>
                  <strong className="text-[#0c264d]">Celiac Disease &amp; Inflammatory Bowel Disease (IBD):</strong> Standard blood screenings, stool inflammatory markers (calprotectin), and specialist scopes remain essential whenever GI pain persists.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup>
                </li>
              </ul>
            </div>
          </div>

          {/* Standard Badge (Navy + Cyan Ring) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="w-10 h-10 rounded-full bg-[#0c264d] text-[#2abcd4] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#2abcd4] mt-0.5">
              <ClipboardList className="w-5 h-5 text-[#2abcd4]" color="#2abcd4" strokeWidth={2.25} />
            </div>
            <div className="pr-2 flex-1 min-w-0">
              <h3 className="text-[#0c264d] font-bold text-base mb-1">
                2026 Pediatric GI Pathways &amp; Atypical Pain Cues
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed">
                Updated clinical guidance—including the April 2026 AGA–NASPGHAN Pediatric Functional Constipation Clinical Care Pathway and the 2026 Rome V Pediatric Upper GI Criteria—reaffirms that GI discomfort in autistic youth frequently shows up through nonverbal cues rather than verbal complaints.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">27</sup> Key signs to track before a clinic visit include sudden spikes in irritability or aggression, nighttime waking, posturing (pressing the belly over furniture), grimacing, frequent throat clearing, and abrupt refusal of previously accepted safe foods.
              </p>
            </div>
          </div>

          {/* Inverted Twin Badge (Cyan + Navy Ring) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]"></div>
            <div className="w-10 h-10 rounded-full bg-[#2abcd4] text-[#0c264d] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0c264d] mt-0.5">
              <FlaskConical className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
            </div>
            <div className="pr-2 flex-1 min-w-0">
              <h3 className="text-[#0c264d] font-bold text-base mb-1">
                Zonulin Biology vs. Commercial &ldquo;Leaky Gut&rdquo; Lab Tests
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed">
                Dr. Alessio Fasano&apos;s research identified <i>zonulin</i> (pre-haptoglobin-2) as a regulator of intestinal tight junctions,<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">4</sup> and the 2026 GEMMA birth cohort reported elevated zonulin months ahead of behavioral autism signs in at-risk infants.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">28</sup> However, parents should separate academic research assays from cash-pay clinics: a critical laboratory validation study demonstrated that widely marketed commercial zonulin ELISA kits frequently fail to detect true pre-haptoglobin-2 and cross-react with structurally similar proteins like properdin.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">7</sup> Standard medical gastroenterology workups should always precede unvalidated direct-to-consumer stool or permeability panels.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION 4: EMERGING DIAGNOSTICS (Navy Outer Card — Strictly Icon-Free 3D Accent Cards)
      ========================================== */}
      <section className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Emerging Diagnostics: The 2026 Urine Metabolite Screening Study
        </h2>

        <p className="text-sm text-slate-700 leading-relaxed text-center mb-8 max-w-3xl mx-auto">
          Headlines in 2026 drew wide attention to a new urine-based screening test measuring gut-derived microbial metabolites. Understanding exactly what the test measures—and its important current limitations—helps parents interpret commercial lab marketing realistically.
        </p>

        {/* Icon-Free 3D Accent Border Cards (Strict Navy Outer Card Rule — Zero Inner Icons/Dots) */}
        <div className="max-w-5xl mx-auto space-y-4">
          {/* Full-Width Overview Card */}
          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="pl-2">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2 border-b border-gray-100 pb-2">
                <h3 className="text-[#0c264d] font-bold text-base">
                  The Microbially-Derived Metabolite (MDM) System (May 2026)<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">29</sup>
                </h3>
                <span className="bg-[#0c264d] text-[#2abcd4] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                  Early Validation
                </span>
              </div>
              <p className="text-sm text-slate-700 leading-relaxed">
                In May 2026, researchers at Arizona State University and Harvard Medical School published results in <i>Molecular Psychiatry</i> describing a liquid chromatography–mass spectrometry (LC-MS) panel that quantifies <strong>17 small molecules produced by gut bacteria and yeast</strong> in a morning urine sample rather than human genetics.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">29</sup>
              </p>
            </div>
          </div>

          {/* 2-Column 3D Accent Breakdown */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
              <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]"></div>
              <div className="pl-2">
                <h3 className="text-[#0c264d] font-bold text-base mb-2 border-b border-gray-100 pb-1">
                  What It Measures &amp; Initial Trial Scoring
                </h3>
                <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed">
                  <li>
                    <strong className="text-[#0c264d]">Biochemical Groups:</strong> Measures aromatic amino acid derivatives from tyrosine, tryptophan, and phenylalanine—such as phenolic and indolic microbial byproducts (including <i>p</i>-cresol and indole derivatives)—alongside fungal/yeast-derived markers associated with gastrointestinal <i>Candida</i>.
                  </li>
                  <li>
                    <strong className="text-[#0c264d]">99-Child Pilot Findings:</strong> Across 52 autistic and 47 neurotypical children (ages 2–11), autistic participants averaged three metabolites elevated above the highest neurotypical reference levels (sometimes 100 to 1,000 times higher). Having one or more elevated metabolites identified a proposed &ldquo;ASD-MDM&rdquo; metabolic subgroup with 90% sensitivity and 100% specificity.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">29</sup>
                  </li>
                </ul>
              </div>
            </div>

            <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
              <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
              <div className="pl-2">
                <h3 className="text-[#0c264d] font-bold text-base mb-2 border-b border-gray-100 pb-1">
                  Critical Limitations Parents Should Know
                </h3>
                <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed">
                  <li>
                    <strong className="text-[#0c264d]">Uncontrolled Confounders:</strong> The 99-child sample is small, excluded single-gene syndromes (such as Fragile X), and <strong>did not control for diet, body mass index (BMI), or medications</strong>—all of which heavily influence urinary microbial metabolites.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">29</sup>
                  </li>
                  <li>
                    <strong className="text-[#0c264d]">Not a Standalone Diagnostic:</strong> Although commercial testing has begun through partner laboratories, both the authors and independent clinicians emphasize that the test cannot replace a comprehensive developmental evaluation and requires large multi-site trials to verify whether these metabolites represent a causal subtype or downstream diet and GI effects.
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION 5: MICROBIOME THERAPIES, ACTIVE TRIALS & VIDEO (Cyan Outer Card — Broadsheet Monograph + Style B Video)
      ========================================== */}
      <section className="bg-[#2abcd4]/20 border-2 border-[#2abcd4] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Microbiome Therapies, Active 2025–2026 Trials &amp; Expert Context
        </h2>

        <p className="text-sm text-slate-700 leading-relaxed text-center mb-8 max-w-3xl mx-auto">
          Clinical research on probiotics, prebiotics, and fecal microbiota transplantation (FMT) accelerated sharply in 2025 and 2026. Comparing completed trial data against active Phase II protocols clarifies what is safe today versus what remains strictly experimental.
        </p>

        {/* Broadsheet Monograph 2-Column Comparison Ledger */}
        <div className="max-w-5xl mx-auto bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden mb-6">
          <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-gray-200">
            {/* Left Column: Probiotics, Prebiotics & Active Strain Trials */}
            <div className="p-6 border-t-2 border-[#0c264d] min-w-0">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4 pb-2 border-b border-gray-100">
                <h3 className="text-[#0c264d] font-bold text-base">
                  Probiotics, Prebiotics &amp; Defined-Strain RCTs
                </h3>
                <span className="bg-[#0c264d] text-[#2abcd4] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                  GI-Focused
                </span>
              </div>
              <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2.5 leading-relaxed">
                <li>
                  <strong className="text-[#0c264d]">What Pooled Evidence Shows:</strong> Whereas an earlier 2022 meta-analysis found no statistically significant pooled change from small studies,<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">12</sup> a March 2025 randomized trial of 180 autistic children (90 probiotics, 90 placebo) in <i>BMJ Paediatrics Open</i> reported greater reductions in SRS-2 behavioral severity scores.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">16</sup> A September 2026 systematic review pooling 15 trials (1,015 participants) concluded that prebiotics and probiotics are generally safe and more consistently helpful for relieving GI symptoms (constipation and abdominal discomfort) than altering core autism traits—noting that prebiotic galactooligosaccharides (GOS) and fructooligosaccharides (FOS) reliably boost beneficial <i>Bifidobacterium</i>.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">30</sup> GEMMA also evaluated a 6-month synbiotic arm with modest symptom signals.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">28</sup>
                </li>
                <li>
                  <strong className="text-[#0c264d]">Active 2025–2026 Strain-Specific Trials:</strong> Rather than generic store blends, current RCTs test defined strains and doses: <i>Limosilactobacillus reuteri</i> oil drops (6-month double-blind trial, NCT07845253, tracking ADOS-2 and 6-GSI); <i>Lactobacillus rhamnosus</i> GG (2026 PASD trial, NCT07345585, for functional pain and barrier integrity); a 50-billion-CFU three-strain <i>Lactobacillus</i> formula (Bio-K+ <i>L. acidophilus</i> CL1285, <i>L. casei</i> LBC80R, <i>L. rhamnosus</i> CLR2; 14-week PROBI-O-TISM trial, NCT06906068); and an 8-strain multispecies blend (PROBAUT, NCT06448767, tracking symptoms and urinary <i>p</i>-cresol).
                </li>
                <li>
                  <strong className="text-[#0c264d]">Practical Reality:</strong> Results vary widely by strain, dose, and baseline diet, so no single probiotic is an established standard of care. OTC supplements are not pre-approved by the FDA for purity and require physician clearance for anyone who is immunocompromised or has a central line.
                </li>
              </ul>
            </div>

            {/* Right Column: FMT / MTT Trials, Criteria & Safety */}
            <div className="p-6 border-t-2 border-[#2abcd4] min-w-0">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4 pb-2 border-b border-gray-100">
                <h3 className="text-[#0c264d] font-bold text-base">
                  FMT / MTT Trials, Eligibility &amp; Safety
                </h3>
                <span className="bg-[#2abcd4] text-[#0c264d] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                  Experimental
                </span>
              </div>
              <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2.5 leading-relaxed">
                <li>
                  <strong className="text-[#0c264d]">From Open-Label to Phase II Trials:</strong> Building on an open-label 2-year follow-up of 18 children reporting sustained GI and behavioral improvements after Microbiota Transfer Therapy,<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">8</sup> multiple Phase II trials ran through 2025–2026 in France (EU CT 2025-520539-17-00), Taiwan (NCT06290258), and additional centers (NCT06503978, NCT07105267). A March 2026 <i>Frontiers in Pediatrics</i> study also tested a gentler hydrogen-nanobubble FMT preparation without pre-treatment antibiotics, including children without GI symptoms.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">26</sup>
                </li>
                <li>
                  <strong className="text-[#0c264d]">Typical Clinical Trial Criteria &amp; Regimens:</strong> Regulated trials generally require a standardized diagnosis (ADOS-2, ADI-R, or CARS-2), persistent chronic GI symptoms lasting 6 to 12+ months (in most protocols), and baseline stability (no medication, supplement, diet, or therapy changes for at least 2 months and no recent antibiotics). Traditional MTT pairs 4–14 days of oral vancomycin, a PEG bowel cleanse, and stomach-acid suppression with encapsulated or liquid donor microbiota; newer protocols investigate enema, nasojejunal, or nanobubble methods to minimize antibiotic exposure.
                </li>
                <li>
                  <strong className="text-[#0c264d]">Safety &amp; Regulatory Status:</strong> A 2025 review in <i>Gut Microbes</i> noted that rigorously screened trial donor preparations caused mostly mild, temporary side effects (transient abdominal discomfort, loose stools, or nausea).<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">22</sup> However, because most published studies lacked placebo controls, <strong>FMT is not FDA-approved for autism</strong> and carries serious risks of multidrug-resistant pathogen transmission if pursued via DIY methods or unregulated private clinics.
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* V5 Style B: Dark Slate YouTube Feature Card */}
        <div className="bg-slate-900 p-6 rounded-lg shadow-lg max-w-2xl mx-auto w-full my-6">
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
          <p className="text-xs text-slate-300 leading-relaxed text-center mt-4">
            University of Minnesota Mini Medical School lecture examining how clinicians view the gut-brain axis, microbiome science, and investigational microbiota therapies in autism care.
          </p>
        </div>

        {/* Bare Open High-Contrast Icon Safety Callout */}
        <div className="max-w-5xl mx-auto bg-white p-5 rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
          <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
          <div className="pl-2 flex flex-col sm:flex-row items-start gap-4">
            <ShieldAlert
              className="w-6 h-6 text-[#0c264d] shrink-0 mt-0.5"
              color="#0c264d"
              strokeWidth={2.25}
            />
            <div className="flex-1 min-w-0">
              <h3 className="text-[#0c264d] font-bold text-base mb-1">
                Avoid Unproven &ldquo;Gut Reset&rdquo; Antimicrobials &amp; Unregulated FMT
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed">
                Long courses of harsh botanical antimicrobials, unverified anti-yeast cleanses, or repeat broad-spectrum antibiotics without documented infection can strip protective gut bacteria, irritate the intestinal lining, and worsen constipation or abdominal pain. Any experimental FMT participation should remain strictly inside IRB-approved, donor-screened clinical trials.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION 6: SPECIALIZED DIETARY PROTOCOLS (Navy Outer Card — Strictly Icon-Free Split-Rail Dossier)
      ========================================== */}
      <section className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Dietary Protocols: Evidence, Trade-Offs &amp; Guardrails
        </h2>

        <p className="text-sm text-slate-700 leading-relaxed text-center mb-8 max-w-3xl mx-auto">
          Dietary changes are among the most common gut strategies families explore—yet also one of the easiest ways to unintentionally trigger constipation or nutrient shortfalls when sensory selectivity is present. Weighing both sides protects growth and mealtime peace.
        </p>

        {/* Icon-Free Split-Rail Dossier (4 / 8 Layout inside Navy Outer Card — Zero Inner Icons/Dots) */}
        <div className="max-w-5xl mx-auto space-y-4">
          {dietaryProtocols.map((protocol) => (
            <div
              key={protocol.name}
              className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-gray-200"
            >
              <div className={`absolute left-0 top-0 bottom-0 w-1.5 ${protocol.stripe}`}></div>
              <div className="lg:col-span-4 min-w-0 bg-[#f4f4f4]/70 p-5 pl-6 flex flex-col justify-center gap-2">
                <span
                  className={`${protocol.tagClass} text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0 self-start`}
                >
                  {protocol.tag}
                </span>
                <h3 className="text-[#0c264d] font-bold text-base">
                  {protocol.name}
                  {protocol.citation && (
                    <sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">
                      {protocol.citation}
                    </sup>
                  )}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">{protocol.subtitle}</p>
              </div>
              <div className="lg:col-span-8 min-w-0 p-5 space-y-3">
                <p className="text-sm text-slate-700 leading-relaxed">{protocol.summary}</p>
                <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed">
                  <li>
                    <strong className="text-[#0c264d]">Potential Upside:</strong> {protocol.pros}
                  </li>
                  <li>
                    <strong className="text-[#0c264d]">Key Downside / Risk:</strong> {protocol.cons}
                  </li>
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ==========================================
          SECTION 7: PROS, CONS & SPECIALIST VISIT PREP (Cyan Outer Card — Architectural Bento)
      ========================================== */}
      <section className="bg-[#2abcd4]/20 border-2 border-[#2abcd4] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Weighing the Pros &amp; Cons: Parent Action Plan
        </h2>

        <p className="text-sm text-slate-700 leading-relaxed text-center mb-6 max-w-3xl mx-auto">
          Supporting gut balance does not mean choosing between ignoring real digestive pain and chasing unproven &ldquo;cure&rdquo; regimens. Use this balanced roadmap to prepare for specialist visits and protect whole-person wellbeing.
        </p>

        <div className="max-w-5xl mx-auto space-y-4">
          {/* High-Contrast Navy Spotlight Band */}
          <div className="bg-[#0c264d] text-white rounded-xl px-5 py-3.5 shadow-sm flex flex-wrap items-center justify-between gap-3">
            <h3 className="font-bold text-base text-white">
              Balanced Gut-Health &amp; Clinic Prep Framework
            </h3>
            <span className="bg-[#2abcd4] text-[#0c264d] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
              Parent Checklist
            </span>
          </div>

          {/* Architectural Bento 2-Column Tiles with #f4f4f4 Header Drawers */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Tile 1: Pros */}
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex flex-col">
              <div className="bg-[#f4f4f4] px-5 py-3 border-b border-gray-200 flex items-center justify-between gap-2">
                <span className="text-xs uppercase tracking-wider font-bold text-[#0c264d]">
                  Benefits
                </span>
                <span className="bg-[#0c264d] text-[#2abcd4] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                  Pros
                </span>
              </div>
              <div className="p-5 flex-1">
                <h3 className="text-[#0c264d] font-bold text-base mb-2">
                  Where Gut Support Truly Shines
                </h3>
                <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed">
                  <li>Uncovers and relieves painful, overlooked conditions like chronic constipation, GERD, EoE, celiac disease, or food allergies<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1, 27</sup></li>
                  <li>Frequently improves sleep, daytime comfort, and emotional regulation simply because persistent visceral pain is finally resolved</li>
                  <li>Encourages practical hydration, gentle prebiotic fibers (such as PHGG or GOS),<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">30</sup> and nutrient-gap screening (iron, vitamin D, calcium, zinc, B12)</li>
                </ul>
              </div>
            </div>

            {/* Tile 2: Cons */}
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex flex-col">
              <div className="bg-[#f4f4f4] px-5 py-3 border-b border-gray-200 flex items-center justify-between gap-2">
                <span className="text-xs uppercase tracking-wider font-bold text-[#0c264d]">
                  Risks
                </span>
                <span className="bg-[#2abcd4] text-[#0c264d] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                  Cons
                </span>
              </div>
              <div className="p-5 flex-1">
                <h3 className="text-[#0c264d] font-bold text-base mb-2">
                  Real Pitfalls to Guard Against
                </h3>
                <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed">
                  <li>Broad elimination diets in selective eaters can lower fiber and <i>Bifidobacterium</i>, worsen constipation, deplete key nutrients, and heighten mealtime anxiety<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">23</sup></li>
                  <li>Expensive, unvalidated cash-pay stool, IgG food-sensitivity, zonulin, or early-stage urine panels can drain finances and trigger unnecessary food cuts<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">7, 29</sup></li>
                  <li>Marketing promising to &ldquo;reverse autism&rdquo; through gut resets creates unfair parent guilt and diverts energy from affirming communication and sensory supports</li>
                </ul>
              </div>
            </div>

            {/* Tile 3: Pediatric GI Visit Prep */}
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex flex-col">
              <div className="bg-[#f4f4f4] px-5 py-3 border-b border-gray-200 flex items-center justify-between gap-2">
                <span className="text-xs uppercase tracking-wider font-bold text-[#0c264d]">
                  Medical Visit
                </span>
                <span className="bg-[#2abcd4] text-[#0c264d] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                  Pediatric GI
                </span>
              </div>
              <div className="p-5 flex-1">
                <h3 className="text-[#0c264d] font-bold text-base mb-2">
                  Questions for a Gastroenterologist
                </h3>
                <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed">
                  <li>
                    <strong className="text-[#0c264d]">Bring Data:</strong> Track stool frequency and consistency (Bristol Stool Chart), nighttime waking, abdominal posturing, and a 3- to 7-day food and fluid log.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">27</sup>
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
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex flex-col">
              <div className="bg-[#f4f4f4] px-5 py-3 border-b border-gray-200 flex items-center justify-between gap-2">
                <span className="text-xs uppercase tracking-wider font-bold text-[#0c264d]">
                  Nutrition &amp; Vetting
                </span>
                <span className="bg-[#0c264d] text-[#2abcd4] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                  Dietitian (RD)
                </span>
              </div>
              <div className="p-5 flex-1">
                <h3 className="text-[#0c264d] font-bold text-base mb-2">
                  Questions for a Registered Dietitian (RD)
                </h3>
                <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed">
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

          {/* Full-Width Foundation Tile — Clean Rounded-Square Badge (Navy + Cyan) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="w-10 h-10 rounded-lg bg-[#0c264d] text-[#2abcd4] flex items-center justify-center shrink-0 shadow-sm mt-0.5">
              <HeartHandshake className="w-5 h-5 text-[#2abcd4]" color="#2abcd4" strokeWidth={2.25} />
            </div>
            <div className="pr-2 flex-1 min-w-0">
              <h3 className="text-[#0c264d] font-bold text-base mb-1">
                Comfort First, Evidence Always
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed">
                Treating physical GI pain is one of the highest-impact steps a family can take when digestive symptoms are present. Grounding gut care in validated gastroenterology, autism-informed dietitian guidance, and sensory respect—while staying patient as rigorous 2025–2026 clinical trials mature—protects both bodily comfort and a peaceful relationship with food.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* --- BOTTOM BACK BUTTON --- */}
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
            <p>1. Buie, T., Campbell, D. B., Fuchs, G. J., et al. (2010). Evaluation, diagnosis, and treatment of gastrointestinal disorders in individuals with ASDs: a consensus report. <i>Pediatrics</i>, 125(Suppl 1), S1–S18.</p>
            <p>2. Mayer, E. A. (2011). Gut feelings: the emerging biology of gut-brain communication. <i>Nature Reviews Neuroscience</i>, 12(8), 453–466.</p>
            <p>3. Porges, S. W. (2011). <i>The Polyvagal Theory: Neurophysiological Foundations of Emotions, Attachment, Communication, and Self-regulation</i>. W. W. Norton &amp; Company.</p>
            <p>4. Fasano, A. (2012). Zonulin, regulation of tight junctions, and autoimmune diseases. <i>Annals of the New York Academy of Sciences</i>, 1258(1), 25–33.</p>
            <p>5. MacFabe, D. F. (2012). Short-chain fatty acid fermentation products of the gut microbiome: implications in autism spectrum disorders. <i>Microbial Ecology in Health and Disease</i>, 23, 19260.</p>
            <p>6. Hsiao, E. Y., McBride, S. W., Hsien, S., et al. (2013). Microbiota modulate behavioral and physiological abnormalities associated with neurodevelopmental disorders. <i>Cell</i>, 155(7), 1451–1463.</p>
            <p>7. Scheffler, L., Crane, A., Heyne, H., et al. (2018). Widely Used Commercial ELISA Does Not Detect Precursor of Haptoglobin2, but Recognizes Properdin as a Potential Second Member of the Zonulin Family. <i>Frontiers in Endocrinology</i>, 9, 22.</p>
            <p>8. Kang, D.-W., Adams, J. B., Coleman, D. M., et al. (2019). Long-term benefit of Microbiota Transfer Therapy on autism symptoms and gut microbiota. <i>Scientific Reports</i>, 9(1), 5821.</p>
            <p>9. Keller, A., Rimestad, M. L., Friis Rohde, J., et al. (2021). The Effect of a Combined Gluten- and Casein-Free Diet on Children and Adolescents with Autism Spectrum Disorders: A Systematic Review and Meta-Analysis. <i>Nutrients</i>, 13(2), 470.</p>
            <p>10. Yap, C. X., Henders, A. K., Alvares, G. A., et al. (2021). Autism-related dietary preferences mediate autism-gut microbiome associations. <i>Cell</i>, 184(24), 5916–5931.e17.</p>
            <p>11. Quan, L., Xu, X., Cui, Y., et al. (2022). A systematic review and meta-analysis of the benefits of a gluten-free diet and/or casein-free diet for children with autism spectrum disorder. <i>Nutrition Reviews</i>, 80(5), 1237–1246.</p>
            <p>12. Song, W., Zhang, M., Teng, L., Wang, Y., &amp; Zhu, L. (2022). Prebiotics and probiotics for autism spectrum disorder: a systematic review and meta-analysis of controlled clinical trials. <i>Journal of Medical Microbiology</i>, 71(4).</p>
            <p>13. Wang, J., Ma, B., Wang, J., Zhang, Z., &amp; Chen, O. (2022). Global prevalence of autism spectrum disorder and its gastrointestinal symptoms: A systematic review and meta-analysis. <i>Frontiers in Psychiatry</i>, 13, 963102.</p>
            <p>14. Morton, J. T., Jin, D. M., Mills, R. H., et al. (2023). Multi-level analysis of the gut–brain axis shows autism spectrum disorder-associated molecular and microbial profiles. <i>Nature Neuroscience</i>, 26(7), 1208–1217.</p>
            <p>15. Su, Q., Wong, O. W. H., Lu, W., et al. (2024). Multikingdom and functional gut microbiota markers for autism spectrum disorder. <i>Nature Microbiology</i>, 9(9), 2344–2355.</p>
            <p>16. Randomized Placebo-Controlled Probiotic Trial in Children With ASD (March 2025). Behavioral severity (SRS-2) outcomes in 180 children. <i>BMJ Paediatrics Open</i>, 9(1), e003045.</p>
            <p>17. UCLA Health &amp; USC Collaborative Study (June 2025). Gut microbiome-derived tryptophan/kynurenine metabolites, task-based brain activity, and symptom severity in youth with ASD. <i>Nature Communications</i>.</p>
            <p>18. Viral Metagenomics Case-Control Study (October 2025). Fecal viral diversity and bacteriophage (<i>Podoviridae</i> / <i>Microviridae</i>) shifts in children with ASD. <i>Frontiers in Cellular and Infection Microbiology</i>, 15, 1660970.</p>
            <p>19. Methodological Critique of Gut Microbiome–Autism Research (November 2025). Critical evaluation of sample sizes, replication, and preclinical models (covered in <i>Science</i>). <i>Neuron</i>.</p>
            <p>20. Observational Family Diet &amp; Microbiome Study (November 2025). Family gut microbial diversity vs. selective dietary patterns in children with ASD. <i>Nutrients</i>.</p>
            <p>21. Diet–Microbiome Metagenomics Cohort (December 2025). Diet quality, selective eating, and emulsifier sensitivity across 818 children with and without ASD. <i>Nature Communications</i> (s41467-025-67711-7; PMID 41476057).</p>
            <p>22. Fecal Microbiota Transplantation Safety &amp; Protocol Review (2025). Donor screening, adverse events, and investigational status of FMT/MTT in ASD. <i>Gut Microbes</i>, 17(1), 2499580.</p>
            <p>23. Comprehensive Nutritional &amp; Elimination Diet Review (2025). Fiber intake, <i>Bifidobacterium</i> depletion, and constipation caveats in GF/CF and low-FODMAP diets. <i>PubMed Central</i> (PMC12289859).</p>
            <p>24. Gut Microbiota, Bulgarian Cohort &amp; Family Transmission Reviews (January–2026). Bulgarian 302-youth cohort (PMC12813034), 19-family sibling study, and 2026 Mexican family study. <i>Frontiers in Neuroscience</i> (1873864).</p>
            <p>25. Gut Fungi (Mycobiome) Systematic Review &amp; Di Benedetto et al. (2025–2026). <i>Candida</i> signals across 254 ASD cases vs. 161 controls and family fungal diversity. <i>Frontiers in Microbiology</i> (fmicb.2026.1915848).</p>
            <p>26. Antibiotic-Sparing Hydrogen-Nanobubble FMT Study (March 2026). Gentler microbiota transfer preparation in children with ASD. <i>Frontiers in Pediatrics</i> (PMC13013415).</p>
            <p>27. AGA–NASPGHAN &amp; Rome V Pediatric GI Guidelines (April 2026). Pediatric Functional Constipation Clinical Care Pathway (<i>Clinical Gastroenterology and Hepatology</i>) &amp; Rome V Pediatric Upper GI Criteria (<i>Gastroenterology</i>).</p>
            <p>28. GEMMA Longitudinal Birth Cohort Final Conference Report (April 2026). Genome, Environment, Microbiome, and Metabolome in Autism (~300 at-risk sibling families; MassGeneral Brigham / EU CORDIS; NCT04271774).</p>
            <p>29. Arizona State University &amp; Harvard Medical School (May 2026). Microbially-Derived Metabolite (MDM) 17-metabolite urine screening system in 99 children. <i>Molecular Psychiatry</i> (s41380-026-03620-5).</p>
            <p>30. Prebiotics &amp; Probiotics Systematic Review (September 2026). Safety, GOS/FOS fiber effects, and GI vs. behavioral outcomes across 15 trials (1,015 participants; PMID 42682264).</p>
            <p>31. Mendelian Randomization &amp; Gut Microbiota Causality Study (2026). Genetic instrumental variable analysis separating diet and host factors. <i>Cell Reports Medicine</i> (S2666-3791(26)00072-8).</p>
            <p>32. Short-Chain Fatty Acids Systematic Review &amp; Meta-Analysis (2026). Pooled SCFA profiles (valeric, hexanoic, and isobutyric acids) across ASD cohorts. <i>PubMed Central</i> (PMC12925314).</p>
            <p>33. Large-Scale Metagenomic Pathway Analysis (November 2026). <i>Lachnospiraceae</i> AM48_27BH, GABA synthesis, and putrescine degradation pathways in 720 children with ASD and 151 controls. <i>Global Microbiome Congress</i>.</p>
          </div>
        </div>

        {/* BACKGROUND SOURCES: CYAN */}
        <div>
          <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
            Background Sources
          </h4>
          <ul className="list-none text-xs space-y-3 text-slate-600 leading-relaxed p-0 m-0" style={{ textIndent: 0 }}>
            <li>American Academy of Pediatrics (AAP). (2020). Identification, Evaluation, and Management of Children With Autism Spectrum Disorder. <i>Pediatrics</i>.</li>
            <li>Autism Research Institute (ARI). <i>Autism Health and Nutrition: Selective Eating, Fiber, and GI Support</i>.</li>
            <li>Autistic Self Advocacy Network (ASAN). <i>Navigating Healthcare and Therapy Options</i>.</li>
            <li>ClinicalTrials.gov Active 2025–2026 Microbiome Protocols: <i>L. reuteri</i> (NCT07845253), LGG PASD (NCT07345585), Bio-K+ PROBI-O-TISM (NCT06906068), PROBAUT 8-Strain (NCT06448767), and Phase II FMT/MTT (EU CT 2025-520539-17-00; NCT06290258; NCT06503978; NCT07105267).</li>
            <li>Navarro, F., et al. (2016). Research review: the role of diets in the treatment of autism spectrum disorder. <i>Child and Adolescent Psychiatric Clinics of North America</i>.</li>
            <li>2026 Gut-Brain Metabolite Pathway Reviews: Tryptophan/Kynurenine &amp; HPA-Axis Scoping Review (PMID 42859514), GABA &amp; Excitatory/Inhibitory Signaling Review (PMID 42458949), and SCFAs/Microglia Neuroinflammation Review (<i>Translational Psychiatry</i>, s41398-026-04158-4).</li>
          </ul>
        </div>
      </div>
    </article>
  );
}