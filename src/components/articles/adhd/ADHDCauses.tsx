import { useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ImageWithFallback } from '../../figma/ImageWithFallback';

interface ADHDCausesProps {
  setCurrentArticle?: (article: string) => void;
  initialTab?: string;
}

export function ADHDCauses({ setCurrentArticle, initialTab }: ADHDCausesProps) {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeTab = searchParams.get('tab') || initialTab || 'overview';

  const handleTabChange = (newTab: string) => {
    setSearchParams({ tab: newTab });
  };

  useEffect(() => {
    if (initialTab) {
      handleTabChange(initialTab);
    }
  }, [initialTab]);

  const tabs = [
    { id: 'overview', label: 'Overview' },
    { id: 'genetics', label: 'Genetics' },
    { id: 'brain', label: 'Brain Structure' },
  ];

  function OverviewContent() {
    return (
      <div className="space-y-8 animate-fadeIn">
        {/* ==========================================
            SECTION 1: UNDERSTANDING ADHD CAUSES (Cyan #2abcd4 + Navy #0c264d)
        ========================================== */}
        <section className="bg-[#2abcd4]/20 border-2 border-[#2abcd4] rounded-xl p-6 shadow-sm flow-root">
          <p className="text-xs uppercase tracking-wider text-[#0c264d] font-bold text-center mb-1">
            Origins & Etiology
          </p>
          <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
            Understanding ADHD Causes
          </h2>

          <ImageWithFallback
            src="/images/adhd/adhd-overview-dna.webp"
            alt="Brain illustration - understanding ADHD causes"
            className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#2abcd4]"
          />

          {/* Editorial Two-Column Hairline Sheet */}
          <div className="max-w-5xl mx-auto bg-white rounded-xl border border-[#0c264d]/15 shadow-sm overflow-hidden">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-[#0c264d]/15">
              <div className="bg-white p-6 space-y-3">
                <span className="inline-block text-[10px] uppercase tracking-widest font-bold px-2.5 py-1 rounded-full bg-[#0c264d] text-[#2abcd4]">
                  01 · Multifactorial Origins
                </span>
                <p className="text-sm text-slate-700 leading-relaxed">
                  The exact cause of ADHD remains under investigation, but research suggests a combination of genetic, neurological, and environmental factors contribute to its development.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1, 2</sup> ADHD is a complex condition with no single cause, and understanding its origins helps reduce stigma and emphasizes that ADHD is a genuine neurobiological condition, not a result of poor parenting, lack of discipline, or personal character flaws.
                </p>
              </div>

              <div className="bg-white p-6 space-y-3">
                <span className="inline-block text-[10px] uppercase tracking-widest font-bold px-2.5 py-1 rounded-full bg-[#2abcd4]/20 text-[#0c264d]">
                  02 · Biological Mechanisms
                </span>
                <p className="text-sm text-slate-700 leading-relaxed">
                  Modern research has identified multiple biological mechanisms and risk factors that contribute to ADHD, including differences in brain structure and function,<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup> genetic variations,<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">4</sup> neurotransmitter imbalances, and certain environmental exposures during critical developmental periods.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ==========================================
            SECTION 2: GENE-ENVIRONMENT INTERACTIONS (Navy #0c264d + Cyan #2abcd4)
        ========================================== */}
        <section className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root">
          <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
            Gene-Environment Interactions
          </h2>

          <ImageWithFallback
            src="/images/adhd/adhd-overview-dna-treetrunk.webp"
            alt="Gene-environment interaction in ADHD"
            className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#0c264d]"
          />

          {/* Unified Editorial Sheet + Inset Takeaway Plate */}
          <div className="max-w-5xl mx-auto bg-white rounded-xl border border-[#0c264d]/15 shadow-sm p-6 space-y-5">
            <p className="text-sm text-slate-700 leading-relaxed">
              Modern research increasingly recognizes that genes and environment interact in complex ways.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">5, 6</sup> Someone with genetic vulnerability to ADHD might not develop significant symptoms in one environment but might in another. Conversely, protective factors (supportive family, appropriate interventions, good education) can significantly improve outcomes even for those with strong genetic predisposition.
            </p>

            <div className="bg-[#f4f4f4] rounded-xl p-5 space-y-2">
              <span className="inline-block text-[10px] uppercase tracking-widest font-bold px-2.5 py-1 rounded-full bg-[#0c264d] text-white">
                Key Implication
              </span>
              <p className="text-sm text-slate-700 leading-relaxed">
                This understanding has important implications: while we can't change genes, we can modify environments and provide supports that help individuals with ADHD thrive. Understanding biological causes doesn't mean fatalism—it means we can develop more effective, targeted interventions.
              </p>
            </div>
          </div>
        </section>

        {/* ==========================================
            SECTION 3: THE GENETIC BLUEPRINT (Cyan #2abcd4 + Navy #0c264d)
        ========================================== */}
        <section className="bg-[#2abcd4]/20 border-2 border-[#2abcd4] rounded-xl p-6 shadow-sm flow-root">
          <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
            The Genetic Blueprint
          </h2>

          {/* Preserved Oversized Diagram (max-w-3xl) */}
          <ImageWithFallback
            src="/images/adhd/adhd-causes-overview-analogies.webp"
            alt="Genetic nesting analogies"
            className="block mx-auto w-full max-w-3xl h-auto mb-6 rounded-lg shadow-sm border border-[#2abcd4] bg-white"
          />

          <p className="text-sm text-slate-700 leading-relaxed text-center max-w-3xl mx-auto mb-8">
            To truly understand how genetics and environment interact, it helps to visualize how our genetic material is structured. You can think of it like a set of microscopic Russian nesting dolls:
          </p>

          {/* Progressive Russian-Doll Scale Stack (No Side Borders, No Icons) */}
          <div className="max-w-4xl mx-auto space-y-3">
            <div className="bg-white rounded-xl p-5 border border-[#0c264d]/15 shadow-sm">
              <div className="flex flex-wrap items-center gap-2.5 mb-1.5">
                <span className="text-[10px] uppercase tracking-widest font-bold px-2.5 py-0.5 rounded-full bg-[#0c264d] text-[#2abcd4]">
                  Scale 01
                </span>
                <h3 className="text-[#0c264d] font-bold text-sm">
                  The Cell & Nucleus
                </h3>
              </div>
              <p className="text-xs text-slate-700 leading-relaxed">
                The cell is the body's microscopic building block. Deep inside is the nucleus, which acts as a protective library for your biological instructions.
              </p>
            </div>

            <div className="sm:ml-6 bg-white rounded-xl p-5 border border-[#0c264d]/15 shadow-sm">
              <div className="flex flex-wrap items-center gap-2.5 mb-1.5">
                <span className="text-[10px] uppercase tracking-widest font-bold px-2.5 py-0.5 rounded-full bg-[#2abcd4]/20 text-[#0c264d]">
                  Scale 02
                </span>
                <h3 className="text-[#0c264d] font-bold text-sm">
                  Chromosomes & Chromatin
                </h3>
              </div>
              <p className="text-xs text-slate-700 leading-relaxed">
                Inside that library, DNA is tightly spooled around structural proteins (chromatin) and organized into distinct, packed volumes called chromosomes.
              </p>
            </div>

            <div className="sm:ml-12 bg-white rounded-xl p-5 border border-[#0c264d]/15 shadow-sm">
              <div className="flex flex-wrap items-center gap-2.5 mb-1.5">
                <span className="text-[10px] uppercase tracking-widest font-bold px-2.5 py-0.5 rounded-full bg-[#0c264d] text-[#2abcd4]">
                  Scale 03
                </span>
                <h3 className="text-[#0c264d] font-bold text-sm">
                  DNA & The Double Helix
                </h3>
              </div>
              <p className="text-xs text-slate-700 leading-relaxed">
                DNA is the long, continuous molecule that holds your genetic code. Its physical shape looks like a twisted ladder, which is called a double helix.
              </p>
            </div>

            <div className="sm:ml-16 bg-white rounded-xl p-5 border border-[#0c264d]/15 shadow-sm">
              <div className="flex flex-wrap items-center gap-2.5 mb-1.5">
                <span className="text-[10px] uppercase tracking-widest font-bold px-2.5 py-0.5 rounded-full bg-[#2abcd4]/20 text-[#0c264d]">
                  Scale 04
                </span>
                <h3 className="text-[#0c264d] font-bold text-sm">The Gene</h3>
              </div>
              <p className="text-xs text-slate-700 leading-relaxed">
                A gene is simply a specific, short segment—or a single paragraph—on that DNA ladder that provides the exact instructions to build a specific trait or protein.
              </p>
            </div>
          </div>
        </section>

        {/* BOTTOM BACK BUTTON (Immediately Before References) */}
        <div className="mt-8 mb-12 flex justify-end w-full clear-both">
          <button
            type="button"
            onClick={() => setCurrentArticle?.('adhd')}
            className="bg-[#ffd166] hover:bg-[#0c264d] text-[#0c264d] hover:text-white font-normal py-3 px-6 rounded-lg transition-colors duration-200 flex items-center gap-2 whitespace-nowrap shrink-0 shadow-sm"
          >
            <span className="text-xl">←</span>
            All About ADHD
          </button>
        </div>

        {/* ===== REFERENCES SECTION ===== */}
        <div className="clear-both mt-16 font-spartan">
          <h3 className="font-bold mb-5 text-xl text-[#0c264d]">References</h3>

          {/* CITED STUDIES: GREEN */}
          <div className="mb-6">
            <h4 className="text-sm uppercase tracking-wider text-[#10b981] font-bold mb-3 border-b border-[#10b981] border-opacity-20 pb-1">
              Cited Studies & Statistics
            </h4>
            <div
              className="text-xs space-y-3 text-slate-600 leading-relaxed"
              style={{ textIndent: 0 }}
            >
              <p>
                1. Thapar, A., & Cooper, M. (2016). Attention deficit hyperactivity disorder. <i>Lancet</i>.
              </p>
              <p>
                2. Faraone, S. V., et al. (2021). The World Federation of ADHD International Consensus Statement: 208 Evidence-based conclusions about the disorder. <i>Neuroscience & Biobehavioral Reviews</i>.
              </p>
              <p>
                3. Cortese, S., et al. (2012). Toward systems neuroscience of ADHD: A meta-analysis of 55 fMRI studies. <i>American Journal of Psychiatry</i>.
              </p>
              <p>
                4. Faraone, S. V., & Larsson, H. (2019). Genetics of attention deficit hyperactivity disorder. <i>Molecular Psychiatry</i>.
              </p>
              <p>
                5. Nigg, J. T., et al. (2010). Gene-environment interactions and ADHD: A review of the literature. <i>Journal of the American Academy of Child & Adolescent Psychiatry</i>.
              </p>
              <p>
                6. Thapar, A., et al. (2013). Gene-environment interplay in attention-deficit hyperactivity disorder and the importance of a developmental perspective. <i>British Journal of Psychiatry</i>.
              </p>
            </div>
          </div>

          {/* BACKGROUND SOURCES: CYAN */}
          <div>
            <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
              Background Sources
            </h4>
            <ul
              className="list-none text-xs space-y-3 text-slate-600 leading-relaxed p-0 m-0"
              style={{ textIndent: 0 }}
            >
              <li>
                American Psychiatric Association. (2022). <i>Diagnostic and Statistical Manual of Mental Disorders</i> (5th ed., text rev.). American Psychiatric Publishing.
              </li>
              <li>
                Barkley, R. A. (2015). <i>Attention-Deficit Hyperactivity Disorder: A Handbook for Diagnosis and Treatment</i> (4th ed.). Guilford Press.
              </li>
              <li>
                National Institute of Mental Health. (2023). Attention-Deficit/Hyperactivity Disorder.
              </li>
              <li>
                Nigg, J. T., et al. (2020). Development of ADHD: etiology, heterogeneity, and early life course. <i>Annual Review of Developmental Psychology</i>.
              </li>
            </ul>
          </div>
        </div>
      </div>
    );
  }

  function GeneticsContent() {
    return (
      <div className="space-y-8 animate-fadeIn">
        {/* ==========================================
            SECTION 1: GENETICS AND HEREDITY (Navy #0c264d + Gold #ffd166)
        ========================================== */}
        <section className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root">
          <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
            Genetics and Heredity
          </h2>

          <ImageWithFallback
            src="/images/adhd/adhd-heredity-tree.webp"
            alt="DNA and genetics - hereditary factors in ADHD"
            className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#0c264d]"
          />

          <p className="text-sm text-slate-700 leading-relaxed text-center max-w-3xl mx-auto mb-6">
            ADHD has a strong genetic component. Family studies consistently show that ADHD runs in families, with children of parents with ADHD having a significantly higher risk of developing the condition themselves.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup>
          </p>

          {/* Typographic Stat Ribbon (Hairline Divided Sheet) */}
          <div className="max-w-5xl mx-auto mb-6 bg-white rounded-xl border border-[#0c264d]/15 shadow-sm overflow-hidden">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-[#0c264d]/15">
              <div className="bg-white p-5 text-center">
                <div className="text-3xl font-bold text-[#0c264d] tracking-tight">
                  70–80%
                </div>
                <div className="text-[11px] uppercase tracking-wider font-bold text-[#0c264d]/70 mt-1">
                  Twin Heritability Estimate
                </div>
              </div>
              <div className="bg-[#ffd166]/20 p-5 text-center">
                <div className="text-3xl font-bold text-[#0c264d] tracking-tight">
                  27 Loci
                </div>
                <div className="text-[11px] uppercase tracking-wider font-bold text-[#0c264d]/70 mt-1">
                  2023 GWAS Risk Loci
                </div>
              </div>
              <div className="bg-white p-5 text-center">
                <div className="text-3xl font-bold text-[#0c264d] tracking-tight">
                  38,000+
                </div>
                <div className="text-[11px] uppercase tracking-wider font-bold text-[#0c264d]/70 mt-1">
                  ADHD Participants Analyzed
                </div>
              </div>
            </div>
          </div>

          {/* Editorial Two-Column Ledger */}
          <div className="max-w-5xl mx-auto bg-white rounded-xl border border-[#0c264d]/15 shadow-sm overflow-hidden">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-[#0c264d]/15">
              <div className="bg-white p-6 space-y-2.5">
                <span className="inline-block text-[10px] uppercase tracking-widest font-bold px-2.5 py-1 rounded-full bg-[#0c264d] text-[#ffd166]">
                  01 · Twin & Lifespan Evidence
                </span>
                <h3 className="text-[#0c264d] font-bold text-base">
                  Heritability Rates
                </h3>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Twin studies reveal that ADHD is highly heritable, with heritability estimates around 70-80%.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2, 3</sup> This means that genetic factors account for a substantial portion of individual differences in ADHD symptoms. If one identical twin has ADHD, there's a high probability the other will as well. Recent large-scale studies confirm these heritability estimates remain consistent across the lifespan, from childhood through adulthood.
                </p>
              </div>

              <div className="bg-white p-6 space-y-2.5">
                <span className="inline-block text-[10px] uppercase tracking-widest font-bold px-2.5 py-1 rounded-full bg-[#ffd166] text-[#0c264d]">
                  02 · Large-Scale Genomics
                </span>
                <h3 className="text-[#0c264d] font-bold text-base">
                  Genome-Wide Association Studies (GWAS)
                </h3>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Major advances in genetic research have come from genome-wide association studies. The largest and most recent GWAS meta-analysis, published in 2023, identified 27 genetic risk loci associated with ADHD by analyzing data from over 38,000 individuals with ADHD and 186,000 controls.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">4</sup> This groundbreaking study refined our understanding of ADHD's genetic architecture and implicated several cognitive domains including executive function, processing speed, and working memory.
                </p>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Earlier GWAS studies, including the 2019 discovery of the first genome-wide significant risk loci,<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">5</sup> paved the way for these findings. Population-based studies analyzing ADHD symptoms in pediatric cohorts have also contributed to identifying genetic variants associated with symptom severity.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">6</sup>
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ==========================================
            SECTION 2: MULTIPLE GENES & GENETIC OVERLAP (Gold #ffd166 + Navy #0c264d)
        ========================================== */}
        <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
          <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
            Multiple Genes Involved
          </h2>

          {/* Preserved Oversized Diagram (max-w-3xl) */}
          <ImageWithFallback
            src="/images/adhd/adhd-causes-genetics-polygenic.webp"
            alt="Multiple genes involved in ADHD"
            className="block mx-auto w-full max-w-3xl h-auto mb-6 rounded-lg shadow-sm border border-[#ffd166] bg-white"
          />

          {/* Unified Editorial Dossier Sheet */}
          <div className="max-w-5xl mx-auto bg-white rounded-xl border border-[#0c264d]/15 shadow-sm overflow-hidden">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-[#0c264d]/15">
              <div className="bg-white p-6 space-y-3">
                <span className="inline-block text-[10px] uppercase tracking-widest font-bold px-2.5 py-1 rounded-full bg-[#0c264d] text-[#ffd166]">
                  Polygenic Architecture
                </span>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Rather than being caused by a single gene, ADHD involves many genes, each contributing a small effect. Research has identified multiple candidate genes,<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">7</sup> particularly those involved in dopamine and norepinephrine regulation. These include genes for dopamine receptors (DRD4, DRD5), dopamine transporter (DAT1),<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">8</sup> and other neurotransmitter-related genes. Polygenic risk scores—which combine effects across many genetic variants—have shown that ADHD genetic risk affects neural activation patterns during cognitive tasks, regardless of whether someone has an ADHD diagnosis.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">9</sup>
                </p>
                <p className="text-xs text-slate-700 leading-relaxed">
                  The genetic architecture of ADHD is complex, and researchers continue to discover new genetic variants associated with the condition. This genetic complexity helps explain why ADHD symptoms vary so widely from person to person. Importantly, research has revealed shared genetic background between childhood and adult ADHD, supporting the understanding that ADHD is a lifelong condition with consistent genetic underpinnings.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">10</sup>
                </p>
              </div>

              <div className="bg-white p-6 space-y-3">
                <span className="inline-block text-[10px] uppercase tracking-widest font-bold px-2.5 py-1 rounded-full bg-[#ffd166] text-[#0c264d]">
                  Shared Genomic Risk
                </span>
                <h3 className="text-[#0c264d] font-bold text-base">
                  Genetic Overlap with Other Conditions
                </h3>
                <p className="text-xs text-slate-700 leading-relaxed">
                  ADHD shares genetic risk factors with several other psychiatric and neurodevelopmental conditions. Large-scale genomic studies have revealed significant genetic correlations between ADHD and conditions such as autism spectrum disorder, depression, anxiety, and bipolar disorder.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">11</sup> This genetic overlap helps explain why comorbidity is so common in ADHD and why individuals with ADHD often experience multiple co-occurring conditions.
                </p>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Genetic research has also investigated sex differences in ADHD prevalence. Studies examining the genetic basis of sex bias have found that while ADHD is more commonly diagnosed in males, the genetic risk factors are largely similar across sexes, suggesting that sex differences may be more related to expression and diagnostic patterns than underlying genetic vulnerability.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">12</sup>
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ==========================================
            SECTION 3: GENE-ENVIRONMENT INTERACTIONS & EPIGENETICS (Navy #0c264d + Gold #ffd166)
        ========================================== */}
        <section className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root">
          <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
            Gene-Environment Interactions
          </h2>

          {/* Preserved Oversized Diagram (max-w-3xl) */}
          <ImageWithFallback
            src="/images/adhd/adhd-causes-genetics-environment.webp"
            alt="Gene-environment interactions"
            className="block mx-auto w-full max-w-3xl h-auto mb-6 rounded-lg shadow-sm border border-[#0c264d] bg-white"
          />

          <div className="max-w-5xl mx-auto space-y-5">
            <div className="bg-white rounded-xl p-6 border border-[#0c264d]/15 shadow-sm">
              <p className="text-sm text-slate-700 leading-relaxed">
                While genetics play a major role, ADHD doesn't develop from genes alone. Environmental factors interact with genetic predisposition to influence whether and how ADHD manifests.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">13, 14</sup> Understanding both genetic and environmental contributions is essential for a complete picture of ADHD's origins. This interplay between nature and nurture helps explain why not everyone with genetic risk factors develops ADHD, and why environmental interventions can be effective even for highly heritable conditions.
              </p>
            </div>

            {/* Pill-Kicker Deep-Dive Strip (No Emoji, No Side Border) */}
            <div className="bg-white rounded-xl p-6 border border-[#0c264d]/15 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="space-y-2">
                <span className="inline-block text-[10px] uppercase tracking-widest font-bold px-2.5 py-1 rounded-full bg-[#ffd166] text-[#0c264d]">
                  Deep Dive · Molecular Bridge
                </span>
                <h3 className="text-[#0c264d] font-bold text-lg">
                  Deep Dive: Epigenetics & ADHD
                </h3>
                <p className="text-xs text-slate-700 leading-relaxed max-w-2xl">
                  Want to understand the molecular bridge? Explore how environmental factors like stress, nutrition, and toxins can physically alter gene expression without changing underlying DNA.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setCurrentArticle?.('adhd-epigenetics')}
                className="bg-[#ffd166] hover:bg-[#0c264d] text-[#0c264d] hover:text-white font-normal py-3 px-6 rounded-lg transition-colors duration-200 flex items-center gap-2 whitespace-nowrap shrink-0 shadow-sm self-start md:self-center text-sm"
              >
                Explore ADHD Epigenetics →
              </button>
            </div>
          </div>
        </section>

        {/* BOTTOM BACK BUTTON (Immediately Before References) */}
        <div className="mt-8 mb-12 flex justify-end w-full clear-both">
          <button
            type="button"
            onClick={() => setCurrentArticle?.('adhd')}
            className="bg-[#ffd166] hover:bg-[#0c264d] text-[#0c264d] hover:text-white font-normal py-3 px-6 rounded-lg transition-colors duration-200 flex items-center gap-2 whitespace-nowrap shrink-0 shadow-sm"
          >
            <span className="text-xl">←</span>
            All About ADHD
          </button>
        </div>

        {/* ===== REFERENCES SECTION ===== */}
        <div className="clear-both mt-16 font-spartan">
          <h3 className="font-bold mb-5 text-xl text-[#0c264d]">References</h3>

          {/* CITED STUDIES: GREEN */}
          <div className="mb-6">
            <h4 className="text-sm uppercase tracking-wider text-[#10b981] font-bold mb-3 border-b border-[#10b981] border-opacity-20 pb-1">
              Cited Studies & Statistics
            </h4>
            <div
              className="text-xs space-y-3 text-slate-600 leading-relaxed"
              style={{ textIndent: 0 }}
            >
              <p>
                1. Faraone, S. V., & Larsson, H. (2019). Genetics of attention deficit hyperactivity disorder. <i>Molecular Psychiatry</i>.
              </p>
              <p>
                2. Brikell, I., et al. (2015). Heritability of attention-deficit hyperactivity disorder in adults. <i>American Journal of Medical Genetics Part B: Neuropsychiatric Genetics</i>.
              </p>
              <p>
                3. Larsson, H., et al. (2014). The heritability of clinically diagnosed attention deficit hyperactivity disorder across the lifespan. <i>Psychological Medicine</i>.
              </p>
              <p>
                4. Demontis, D., et al. (2023). Genome-wide analyses of ADHD identify 27 risk loci, refine the genetic architecture and implicate several cognitive domains. <i>Nature Genetics</i>.
              </p>
              <p>
                5. Demontis, D., et al. (2019). Discovery of the first genome-wide significant risk loci for attention deficit/hyperactivity disorder. <i>Nature Genetics</i>.
              </p>
              <p>
                6. Middeldorp, C. M., et al. (2016). A genome-wide association meta-analysis of attention-deficit/hyperactivity disorder symptoms in population-based pediatric cohorts. <i>Journal of the American Academy of Child & Adolescent Psychiatry</i>.
              </p>
              <p>
                7. Gizer, I. R., et al. (2009). Candidate gene studies of ADHD: a meta-analytic review. <i>Human Genetics</i>.
              </p>
              <p>
                8. Li, D., et al. (2006). Meta-analysis shows significant association between dopamine system genes and attention deficit hyperactivity disorder (ADHD). <i>Human Molecular Genetics</i>.
              </p>
              <p>
                9. Grimm, O., et al. (2020). Polygenic risk for ADHD affects neural activation during response inhibition regardless of ADHD diagnosis. <i>Translational Psychiatry</i>.
              </p>
              <p>
                10. Rovira, P., et al. (2020). Shared genetic background between children and adults with attention deficit/hyperactivity disorder. <i>Neuropsychopharmacology</i>.
              </p>
              <p>
                11. Cross-Disorder Group of the Psychiatric Genomics Consortium. (2019). Genomic relationships, novel loci, and pleiotropic mechanisms across eight psychiatric disorders. <i>Cell</i>.
              </p>
              <p>
                12. Martin, J., et al. (2018). A genetic investigation of sex bias in the prevalence of attention-deficit/hyperactivity disorder. <i>Biological Psychiatry</i>.
              </p>
              <p>
                13. Thapar, A., & Cooper, M. (2016). Attention deficit hyperactivity disorder. <i>Lancet</i>.
              </p>
              <p>
                14. Nigg, J. T., et al. (2020). Development of ADHD: etiology, heterogeneity, and early life course. <i>Annual Review of Developmental Psychology</i>.
              </p>
            </div>
          </div>

          {/* BACKGROUND SOURCES: CYAN */}
          <div>
            <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
              Background Sources
            </h4>
            <ul
              className="list-none text-xs space-y-3 text-slate-600 leading-relaxed p-0 m-0"
              style={{ textIndent: 0 }}
            >
              <li>
                Chang, Z., et al. (2013). Developmental twin study of attention problems: high heritabilities throughout development. <i>JAMA Psychiatry</i>.
              </li>
              <li>
                Faraone, S. V., & Biederman, J. (1998). Neurobiology of attention-deficit hyperactivity disorder. <i>Biological Psychiatry</i>.
              </li>
              <li>
                Franke, B., et al. (2012). The genetics of attention deficit/hyperactivity disorder in adults, a review. <i>Molecular Psychiatry</i>.
              </li>
              <li>
                Kendler, K. S., et al. (2010). The interaction of genetic and environmental risk factors for psychiatric disorders. <i>Annual Review of Clinical Psychology</i>.
              </li>
              <li>
                Nikolas, M. A., & Burt, S. A. (2010). Genetic and environmental influences on ADHD symptom dimensions of inattention and hyperactivity: a meta-analysis. <i>Journal of Abnormal Psychology</i>.
              </li>
            </ul>
          </div>
        </div>
      </div>
    );
  }

  function BrainContent() {
    return (
      <div className="space-y-8 animate-fadeIn">
        {/* ==========================================
            SECTION 1: BRAIN STRUCTURE & KEY REGIONS (Dark Cyan #0A9DC4 + Navy #0c264d)
        ========================================== */}
        <section className="bg-[#0A9DC4]/15 border-2 border-[#0A9DC4] rounded-xl p-6 shadow-sm flow-root">
          <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
            Brain Structure and Function
          </h2>

          <ImageWithFallback
            src="/images/adhd/adhd-causes-brain-structure-main-anatomy.webp"
            alt="Overview of brain regions affected by ADHD"
            className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#0A9DC4] bg-white"
          />

          <p className="text-sm text-slate-700 leading-relaxed text-center max-w-3xl mx-auto mb-8">
            Brain imaging studies have revealed specific differences in how certain regions of the ADHD brain communicate and process neurotransmitters like norepinephrine and dopamine. These structural and functional differences directly connect to the lived experiences of inattention, impulsivity, and executive dysfunction.
          </p>

          <h3 className="text-[#0c264d] font-bold mb-6 text-xl text-center">
            Key Regions & Mechanisms
          </h3>

          {/* Specimen-Stage 2x2 Gallery (No Top/Side Stripes, No Icons) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-5xl mx-auto">
            {/* Frontal Cortex */}
            <div className="bg-white p-5 rounded-xl border border-[#0c264d]/15 shadow-sm flex flex-col h-full">
              <div className="bg-[#f4f4f4]/70 rounded-lg p-3 mb-4">
                <ImageWithFallback
                  src="/images/adhd/adhd-causes-brain-structure-frontal-cortex.webp"
                  alt="Frontal cortex highlighted in neuroanatomy"
                  className="block mx-auto w-80 max-w-full h-auto aspect-square object-contain rounded-md border border-[#0A9DC4]/30 bg-white p-2"
                />
              </div>
              <div className="mb-2">
                <span className="inline-block text-[10px] uppercase tracking-widest font-bold px-2.5 py-0.5 rounded-full bg-[#0c264d] text-white">
                  01 · The Orchestrator
                </span>
              </div>
              <h4 className="font-bold text-[#0c264d] mb-2 text-lg">
                Frontal Cortex
              </h4>
              <p className="text-xs text-slate-700 leading-relaxed flex-grow">
                <strong>The Orchestrator:</strong> This region orchestrates high-level functioning: maintaining attention, organization, and executive function. A deficiency of norepinephrine and dopamine within this brain region might cause inattention, problems with organization, and or impaired executive functioning.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup>
              </p>
            </div>

            {/* Limbic System */}
            <div className="bg-white p-5 rounded-xl border border-[#0c264d]/15 shadow-sm flex flex-col h-full">
              <div className="bg-[#f4f4f4]/70 rounded-lg p-3 mb-4">
                <ImageWithFallback
                  src="/images/adhd/adhd-causes-brain-structure-limbic-system.webp"
                  alt="Limbic system highlighted in neuroanatomy"
                  className="block mx-auto w-80 max-w-full h-auto aspect-square object-contain rounded-md border border-[#0A9DC4]/30 bg-white p-2"
                />
              </div>
              <div className="mb-2">
                <span className="inline-block text-[10px] uppercase tracking-widest font-bold px-2.5 py-0.5 rounded-full bg-[#0A9DC4]/15 text-[#0c264d]">
                  02 · The Emotional Center
                </span>
              </div>
              <h4 className="font-bold text-[#0c264d] mb-2 text-lg">
                Limbic System
              </h4>
              <p className="text-xs text-slate-700 leading-relaxed flex-grow">
                <strong>The Emotional Center:</strong> Located deeper in the brain, this region regulates our emotions. A deficiency in neurotransmitter connectivity within this neural pathway might result in restlessness, inattention, or emotional volatility.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup>
              </p>
            </div>

            {/* Basal Ganglia */}
            <div className="bg-white p-5 rounded-xl border border-[#0c264d]/15 shadow-sm flex flex-col h-full">
              <div className="bg-[#f4f4f4]/70 rounded-lg p-3 mb-4">
                <ImageWithFallback
                  src="/images/adhd/adhd-causes-brain-structure-basal-ganglia.webp"
                  alt="Basal ganglia highlighted in neuroanatomy"
                  className="block mx-auto w-80 max-w-full h-auto aspect-square object-contain rounded-md border border-[#0A9DC4]/30 bg-white p-2"
                />
              </div>
              <div className="mb-2">
                <span className="inline-block text-[10px] uppercase tracking-widest font-bold px-2.5 py-0.5 rounded-full bg-[#0A9DC4]/15 text-[#0c264d]">
                  03 · The Switchboard
                </span>
              </div>
              <h4 className="font-bold text-[#0c264d] mb-2 text-lg">
                Basal Ganglia
              </h4>
              <p className="text-xs text-slate-700 leading-relaxed flex-grow">
                <strong>The Switchboard:</strong> These neural circuits regulate communication within the brain. Information from all regions of the brain enters the basal ganglia, and is then relayed to the correct sites. A deficiency here can cause information to short-circuit, resulting in inattention or impulsivity.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup>
              </p>
            </div>

            {/* Reticular Activating System */}
            <div className="bg-white p-5 rounded-xl border border-[#0c264d]/15 shadow-sm flex flex-col h-full">
              <div className="bg-[#f4f4f4]/70 rounded-lg p-3 mb-4">
                <ImageWithFallback
                  src="/images/adhd/adhd-causes-brain-structure-ras.webp"
                  alt="Reticular activating system highlighted in neuroanatomy"
                  className="block mx-auto w-80 max-w-full h-auto aspect-square object-contain rounded-md border border-[#0A9DC4]/30 bg-white p-2"
                />
              </div>
              <div className="mb-2">
                <span className="inline-block text-[10px] uppercase tracking-widest font-bold px-2.5 py-0.5 rounded-full bg-[#0c264d] text-white">
                  04 · The Relay System
                </span>
              </div>
              <h4 className="font-bold text-[#0c264d] mb-2 text-lg">
                Reticular Activating System (RAS)
              </h4>
              <p className="text-xs text-slate-700 leading-relaxed flex-grow">
                <strong>The Relay System:</strong> This is the major relay system among the many pathways that enter and leave the brain, directly influencing arousal and consciousness. A deficiency in the RAS can cause inattention, impulsivity, or hyperactivity.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">4</sup>
              </p>
            </div>
          </div>
        </section>

        {/* ==========================================
            SECTION 2: LARGE-SCALE NEUROIMAGING FINDINGS (Navy #0c264d + Dark Cyan #0A9DC4)
        ========================================== */}
        <section className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root">
          <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
            Large-Scale Neuroimaging Findings
          </h2>

          {/* Hairline Split Dossier with Big Year/Sample Metrics */}
          <div className="max-w-5xl mx-auto bg-white rounded-xl border border-[#0c264d]/15 shadow-sm overflow-hidden">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-[#0c264d]/15">
              <div className="bg-white p-6 space-y-3">
                <div className="flex items-baseline justify-between gap-3">
                  <span className="text-[10px] uppercase tracking-widest font-bold px-2.5 py-1 rounded-full bg-[#0c264d] text-white">
                    ENIGMA-ADHD · 2017
                  </span>
                  <span className="text-xl font-bold text-[#0A9DC4]">
                    3,200+ Scans
                  </span>
                </div>
                <h3 className="text-[#0c264d] font-bold text-base">
                  2017 ENIGMA-ADHD Study
                </h3>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Analyzed brain scans from over 3,200 participants and found smaller volumes in several subcortical brain regions, including the amygdala, caudate, putamen, nucleus accumbens, and hippocampus.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">5</sup> These differences were most pronounced in children.
                </p>
              </div>

              <div className="bg-white p-6 space-y-3">
                <div className="flex items-baseline justify-between gap-3">
                  <span className="text-[10px] uppercase tracking-widest font-bold px-2.5 py-1 rounded-full bg-[#0A9DC4]/15 text-[#0c264d]">
                    Cortical Analysis · 2019
                  </span>
                  <span className="text-xl font-bold text-[#0c264d]">
                    2,200+ Individuals
                  </span>
                </div>
                <h3 className="text-[#0c264d] font-bold text-base">
                  2019 Follow-Up Study
                </h3>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Examined cortical thickness across more than 2,200 individuals and found subtle but widespread differences in cortical structure, particularly in frontal, temporal, and cingulate regions.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">6</sup>
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ==========================================
            SECTION 3: STRUCTURAL DIFFERENCES (Dark Cyan #0A9DC4 + Navy #0c264d)
        ========================================== */}
        <section className="bg-[#0A9DC4]/15 border-2 border-[#0A9DC4] rounded-xl p-6 shadow-sm flow-root">
          <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
            Structural Differences
          </h2>

          {/* Preserved Oversized Diagram (max-w-3xl) */}
          <ImageWithFallback
            src="/images/adhd/adhd-causes-brain-structure-differences.webp"
            alt="Structural brain differences in ADHD"
            className="block mx-auto w-full max-w-3xl h-auto mb-6 rounded-lg shadow-sm border border-[#0A9DC4] bg-white"
          />

          {/* Swiss Hairline Matrix Sheet */}
          <div className="max-w-5xl mx-auto bg-white rounded-xl border border-[#0c264d]/15 shadow-sm overflow-hidden">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-[#0c264d]/15">
              <div className="bg-white p-5 space-y-2">
                <span className="inline-block text-[10px] uppercase tracking-widest font-bold text-[#0A9DC4]">
                  01 · Volume
                </span>
                <h3 className="text-[#0c264d] font-bold text-sm">
                  Total Brain Volume
                </h3>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Meta-analyses confirm smaller total brain and intracranial volume in children with ADHD, with differences most prominent in childhood.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup>
                </p>
              </div>

              <div className="bg-white p-5 space-y-2">
                <span className="inline-block text-[10px] uppercase tracking-widest font-bold text-[#0c264d]/60">
                  02 · Deep Structures
                </span>
                <h3 className="text-[#0c264d] font-bold text-sm">
                  Subcortical Regions
                </h3>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Reduced volume in the prefrontal cortex, basal ganglia, hippocampus, amygdala, and cerebellum.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">5</sup>
                </p>
              </div>

              <div className="bg-white p-5 space-y-2">
                <span className="inline-block text-[10px] uppercase tracking-widest font-bold text-[#0A9DC4]">
                  03 · Surface Layer
                </span>
                <h3 className="text-[#0c264d] font-bold text-sm">
                  Cortical Thickness
                </h3>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Thinner cortex in multiple regions, particularly in prefrontal and temporal areas, with some normalization in adulthood.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">7</sup>
                </p>
              </div>

              <div className="bg-white p-5 space-y-2">
                <span className="inline-block text-[10px] uppercase tracking-widest font-bold text-[#0c264d]/60">
                  04 · Developmental Pace
                </span>
                <h3 className="text-[#0c264d] font-bold text-sm">
                  Delayed Maturation
                </h3>
                <p className="text-xs text-slate-700 leading-relaxed">
                  The brain develops on a typical trajectory but more slowly, with peak cortical thickness achieved approximately 2 to 3 years later than average.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">8</sup>
                </p>
              </div>

              <div className="bg-white p-5 space-y-2 md:col-span-2 lg:col-span-2">
                <span className="inline-block text-[10px] uppercase tracking-widest font-bold text-[#0A9DC4]">
                  05 · Neural Pathways
                </span>
                <h3 className="text-[#0c264d] font-bold text-sm">
                  White Matter Microstructure
                </h3>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Differences in white matter organization affecting neural connectivity between brain regions, particularly in pathways connecting frontal regions to other areas.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">9, 10</sup>
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ==========================================
            SECTION 4: FUNCTIONAL DIFFERENCES (Navy #0c264d + Dark Cyan #0A9DC4)
        ========================================== */}
        <section className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root">
          <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
            Functional Differences
          </h2>

          {/* Swiss Hairline Matrix Sheet */}
          <div className="max-w-5xl mx-auto bg-white rounded-xl border border-[#0c264d]/15 shadow-sm overflow-hidden">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-[#0c264d]/15">
              <div className="bg-white p-5 space-y-2">
                <span className="inline-block text-[10px] uppercase tracking-widest font-bold text-[#0c264d]/60">
                  01 · Cognitive Load
                </span>
                <h3 className="text-[#0c264d] font-bold text-sm">
                  Task-Based Activation
                </h3>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Underactivity in prefrontal cortex and parietal regions during tasks requiring attention, inhibition, and working memory.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">11, 12</sup>
                </p>
              </div>

              <div className="bg-white p-5 space-y-2">
                <span className="inline-block text-[10px] uppercase tracking-widest font-bold text-[#0A9DC4]">
                  02 · Resting Activity
                </span>
                <h3 className="text-[#0c264d] font-bold text-sm">
                  Default Mode Network (DMN)
                </h3>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Altered activity in the DMN (active during mind-wandering), including insufficient suppression of this network during tasks requiring focus.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">13, 14</sup>
                </p>
              </div>

              <div className="bg-white p-5 space-y-2">
                <span className="inline-block text-[10px] uppercase tracking-widest font-bold text-[#0c264d]/60">
                  03 · Cross-Talk
                </span>
                <h3 className="text-[#0c264d] font-bold text-sm">
                  Functional Connectivity
                </h3>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Widespread alterations in connectivity, particularly involving networks related to attention, executive control, and reward processing.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">12</sup>
                </p>
              </div>

              <div className="bg-white p-5 space-y-2">
                <span className="inline-block text-[10px] uppercase tracking-widest font-bold text-[#0A9DC4]">
                  04 · Motivation & Dopamine
                </span>
                <h3 className="text-[#0c264d] font-bold text-sm">
                  Reward Circuits
                </h3>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Reduced activation in ventral striatum during reward anticipation, which may explain motivation challenges and preference for immediate rewards.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">15</sup>
                </p>
              </div>

              <div className="bg-white p-5 space-y-2 md:col-span-2 lg:col-span-2">
                <span className="inline-block text-[10px] uppercase tracking-widest font-bold text-[#0c264d]/60">
                  05 · Systems Efficiency
                </span>
                <h3 className="text-[#0c264d] font-bold text-sm">
                  Network Organization
                </h3>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Less efficient organization of large-scale brain networks, potentially contributing to the variability often seen in cognitive performance.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">14</sup>
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ==========================================
            SECTION 5: CONTEXT, IMPLICATIONS & EPIGENETICS (Dark Cyan #0A9DC4 + Navy #0c264d)
        ========================================== */}
        <section className="bg-[#0A9DC4]/15 border-2 border-[#0A9DC4] rounded-xl p-6 shadow-sm flow-root">
          <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
            Lifespan Context & Clinical Implications
          </h2>

          <div className="max-w-5xl mx-auto space-y-5">
            {/* 3-Column Hairline Context Ledger */}
            <div className="bg-white rounded-xl border border-[#0c264d]/15 shadow-sm overflow-hidden">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-[#0c264d]/15">
                <div className="bg-white p-5 space-y-2">
                  <span className="inline-block text-[10px] uppercase tracking-widest font-bold px-2.5 py-0.5 rounded-full bg-[#0c264d] text-white">
                    Lifespan
                  </span>
                  <h3 className="text-[#0c264d] font-bold text-base">
                    Adult Brain Differences
                  </h3>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    While some childhood brain differences normalize with age, adults with persistent ADHD continue to show structural and functional differences. This supports the understanding that ADHD is a lifelong neurodevelopmental condition.
                  </p>
                </div>

                <div className="bg-white p-5 space-y-2">
                  <span className="inline-block text-[10px] uppercase tracking-widest font-bold px-2.5 py-0.5 rounded-full bg-[#0A9DC4]/15 text-[#0c264d]">
                    Longitudinal
                  </span>
                  <h3 className="text-[#0c264d] font-bold text-base">
                    Developmental Trajectories
                  </h3>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    Longitudinal studies reveal ADHD involves altered developmental trajectories rather than static abnormalities. Some differences decrease with age, while others emerge or persist into adulthood.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">16, 17</sup>
                  </p>
                </div>

                <div className="bg-white p-5 space-y-2">
                  <span className="inline-block text-[10px] uppercase tracking-widest font-bold px-2.5 py-0.5 rounded-full bg-[#0c264d] text-white">
                    Diagnosis
                  </span>
                  <h3 className="text-[#0c264d] font-bold text-base">
                    Clinical Implications
                  </h3>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    These findings validate ADHD as a neurobiological condition. However, brain imaging is not currently used for clinical diagnosis, as there is too much overlap between individuals with and without ADHD at the individual level.
                  </p>
                </div>
              </div>
            </div>

            {/* Gene-Environment Editorial Plate */}
            <div className="bg-white rounded-xl p-6 border border-[#0c264d]/15 shadow-sm space-y-2">
              <span className="inline-block text-[10px] uppercase tracking-widest font-bold px-2.5 py-0.5 rounded-full bg-[#0A9DC4]/15 text-[#0c264d]">
                Nature & Nurture
              </span>
              <h3 className="text-[#0c264d] font-bold text-lg">
                Gene-Environment Interactions
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed">
                While genetics play a major role, ADHD doesn't develop from genes alone. Environmental factors interact with genetic predisposition to influence whether and how ADHD manifests.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">16, 17</sup> Understanding both genetic and environmental contributions is essential for a complete picture of ADHD's origins, and helps explain why environmental interventions can be highly effective.
              </p>
            </div>

            {/* Pill-Kicker Deep-Dive Strip (No Emoji, No Side Border) */}
            <div className="bg-white rounded-xl p-6 border border-[#0c264d]/15 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="space-y-2">
                <span className="inline-block text-[10px] uppercase tracking-widest font-bold px-2.5 py-1 rounded-full bg-[#0c264d] text-white">
                  Deep Dive · Molecular Bridge
                </span>
                <h3 className="text-[#0c264d] font-bold text-lg">
                  Deep Dive: Epigenetics & ADHD
                </h3>
                <p className="text-xs text-slate-700 leading-relaxed max-w-2xl">
                  Want to understand the molecular bridge? Explore how environmental factors like stress, nutrition, and toxins can physically alter gene expression without changing underlying DNA.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setCurrentArticle?.('adhd-epigenetics')}
                className="bg-[#ffd166] hover:bg-[#0c264d] text-[#0c264d] hover:text-white font-normal py-3 px-6 rounded-lg transition-colors duration-200 flex items-center gap-2 whitespace-nowrap shrink-0 shadow-sm self-start md:self-center text-sm"
              >
                Explore ADHD Epigenetics →
              </button>
            </div>
          </div>
        </section>

        {/* BOTTOM BACK BUTTON (Immediately Before References) */}
        <div className="mt-8 mb-12 flex justify-end w-full clear-both">
          <button
            type="button"
            onClick={() => setCurrentArticle?.('adhd')}
            className="bg-[#ffd166] hover:bg-[#0c264d] text-[#0c264d] hover:text-white font-normal py-3 px-6 rounded-lg transition-colors duration-200 flex items-center gap-2 whitespace-nowrap shrink-0 shadow-sm"
          >
            <span className="text-xl">←</span>
            All About ADHD
          </button>
        </div>

        {/* ===== REFERENCES SECTION ===== */}
        <div className="clear-both mt-16 font-spartan">
          <h3 className="font-bold mb-5 text-xl text-[#0c264d]">References</h3>

          {/* CITED STUDIES: GREEN */}
          <div className="mb-6">
            <h4 className="text-sm uppercase tracking-wider text-[#10b981] font-bold mb-3 border-b border-[#10b981] border-opacity-20 pb-1">
              Cited Studies & Statistics
            </h4>
            <div
              className="text-xs space-y-3 text-slate-600 leading-relaxed"
              style={{ textIndent: 0 }}
            >
              <p>
                1. Arnsten, A. F. T. (2009). Toward a new understanding of attention-deficit hyperactivity disorder pathophysiology: an important role for prefrontal cortex dysfunction. <i>CNS Drugs</i>.
              </p>
              <p>
                2. Shaw, P., et al. (2014). Emotion dysregulation in attention deficit hyperactivity disorder. <i>American Journal of Psychiatry</i>.
              </p>
              <p>
                3. Frodl, T., & Skokauskas, N. (2012). Meta-analysis of structural MRI studies in children and adults with attention deficit hyperactivity disorder indicates treatment effects. <i>Acta Psychiatrica Scandinavica</i>.
              </p>
              <p>
                4. Castellanos, F. X., & Proal, E. (2012). Large-scale brain systems in ADHD: beyond the prefrontal-striatal model. <i>Trends in Cognitive Sciences</i>.
              </p>
              <p>
                5. Hoogman, M., et al. (2017). Subcortical brain volume differences in participants with attention deficit hyperactivity disorder in children and adults: A cross-sectional mega-analysis. <i>The Lancet Psychiatry</i>.
              </p>
              <p>
                6. Hoogman, M., et al. (2019). Brain imaging of the cortex in ADHD: A coordinated analysis of large-scale clinical and population-based samples. <i>American Journal of Psychiatry</i>.
              </p>
              <p>
                7. Narr, K. L., et al. (2009). Widespread cortical thinning is a robust anatomical marker for attention-deficit/hyperactivity disorder. <i>Journal of the American Academy of Child & Adolescent Psychiatry</i>.
              </p>
              <p>
                8. Shaw, P., et al. (2007). Attention-deficit/hyperactivity disorder is characterized by a delay in cortical maturation. <i>Proceedings of the National Academy of Sciences</i>.
              </p>
              <p>
                9. Chen, L., et al. (2016). A systematic review and meta-analysis of tract-based spatial statistics studies regarding attention-deficit/hyperactivity disorder. <i>Neuroscience & Biobehavioral Reviews</i>.
              </p>
              <p>
                10. van Ewijk, H., et al. (2012). Diffusion tensor imaging in attention deficit/hyperactivity disorder: A systematic review and meta-analysis. <i>Neuroscience & Biobehavioral Reviews</i>.
              </p>
              <p>
                11. Hart, H., et al. (2013). Meta-analysis of functional magnetic resonance imaging studies of inhibition and attention in attention-deficit/hyperactivity disorder: Exploring task-specific, stimulant medication, and age effects. <i>JAMA Psychiatry</i>.
              </p>
              <p>
                12. Cortese, S., et al. (2012). Toward systems neuroscience of ADHD: A meta-analysis of 55 fMRI studies. <i>American Journal of Psychiatry</i>.
              </p>
              <p>
                13. Sonuga-Barke, E. J., & Castellanos, F. X. (2007). Spontaneous attentional fluctuations in impaired states and pathological conditions: A neurobiological hypothesis. <i>Neuroscience & Biobehavioral Reviews</i>.
              </p>
              <p>
                14. Sripada, C., et al. (2014). Disrupted network architecture of the resting brain in attention-deficit/hyperactivity disorder. <i>Human Brain Mapping</i>.
              </p>
              <p>
                15. Plichta, M. M., & Scheres, A. (2014). Ventral-striatal responsiveness during reward anticipation in ADHD and its relation to trait impulsivity in the healthy population: A meta-analytic review of the fMRI literature. <i>Neuroscience & Biobehavioral Reviews</i>.
              </p>
              <p>
                16. Francx, W., et al. (2015). White matter microstructure and developmental improvement of hyperactive/impulsive symptoms in attention-deficit/hyperactivity disorder. <i>Journal of Child Psychology and Psychiatry</i>.
              </p>
              <p>
                17. Shaw, P., et al. (2013). Trajectories of cerebral cortical development in childhood and adolescence and adult attention-deficit/hyperactivity disorder. <i>Biological Psychiatry</i>.
              </p>
            </div>
          </div>

          {/* BACKGROUND SOURCES: CYAN */}
          <div>
            <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
              Background Sources
            </h4>
            <ul
              className="list-none text-xs space-y-3 text-slate-600 leading-relaxed p-0 m-0"
              style={{ textIndent: 0 }}
            >
              <li>
                Faraone, S. V., & Biederman, J. (1998). Neurobiology of attention-deficit hyperactivity disorder. <i>Biological Psychiatry</i>.
              </li>
              <li>
                Rubia, K. (2018). Cognitive neuroscience of attention deficit hyperactivity disorder (ADHD) and its clinical translation. <i>Frontiers in Human Neuroscience</i>.
              </li>
            </ul>
          </div>
        </div>
      </div>
    );
  }

  return (
    <article className="max-w-full w-full min-w-0 font-spartan text-[#0c264d]">
      {/* HEADER */}
      <div className="pb-6 border-b-4 border-[#0c264d] mb-10 mt-6 flex flex-col md:flex-row md:items-start justify-between gap-6">
        <h1 className="text-3xl font-normal text-[#0c264d]">
          ADHD: Causes & Origins
        </h1>

        <button
          type="button"
          onClick={() => setCurrentArticle?.('adhd')}
          className="bg-[#ffd166] hover:bg-[#0c264d] text-[#0c264d] hover:text-white font-normal py-3 px-6 rounded-lg transition-colors duration-200 flex items-center gap-2 whitespace-nowrap shrink-0 shadow-sm self-start"
        >
          <span className="text-xl">←</span>
          All About ADHD
        </button>
      </div>

      {/* TAB NAVIGATION */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 mb-10">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => handleTabChange(tab.id)}
            className={`px-4 py-3 rounded-lg text-sm transition-colors font-normal shadow-sm ${
              activeTab === tab.id
                ? 'bg-[#0A9DC4] text-white shadow-md'
                : 'bg-[#ffd166] text-[#0c264d] hover:bg-[#0c264d] hover:text-white'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* ACTIVE TAB CONTENT */}
      <div className="min-h-[400px]">
        {activeTab === 'overview' && OverviewContent()}
        {activeTab === 'genetics' && GeneticsContent()}
        {activeTab === 'brain' && BrainContent()}
      </div>
    </article>
  );
}