import { ImageWithFallback } from '../../figma/ImageWithFallback';

interface ADHDEpigeneticsProps {
  setCurrentArticle?: (article: string) => void;
}

export function ADHDEpigenetics({
  setCurrentArticle,
}: ADHDEpigeneticsProps = {}) {
  return (
    <article className="max-w-6xl mx-auto space-y-8 text-[#0c264d] font-spartan w-full min-w-0 animate-fadeIn">
      {/* HEADER */}
      <div className="pb-6 border-b-4 border-[#0c264d] mb-10 mt-6 flex flex-col md:flex-row md:items-start justify-between gap-6">
        <h1 className="text-3xl font-normal text-[#0c264d]">
          Epigenetics and ADHD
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

      {/* ==========================================
          SECTION 1: THE MOLECULAR BRIDGE & KEY CONNECTIONS (Dark Cyan #0A9DC4 + Navy #0c264d)
      ========================================== */}
      <section className="bg-[#0A9DC4]/15 border-2 border-[#0A9DC4] rounded-xl p-6 shadow-sm flow-root">
        <p className="text-xs uppercase tracking-wider text-[#0c264d] font-bold text-center mb-1">
          Genetics & Environment
        </p>
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          The Molecular Bridge: Genetics & Environment
        </h2>

        <ImageWithFallback
          src="/images/adhd/adhd-epigenetics-main-brain-dna.webp"
          alt="Epigenetic mechanisms in ADHD"
          className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#0A9DC4] bg-white"
        />

        <div className="max-w-5xl mx-auto space-y-5">
          {/* Editorial Intro Sheet */}
          <div className="bg-white rounded-xl p-6 border border-[#0c264d]/15 shadow-sm space-y-3">
            <span className="inline-block text-xs uppercase tracking-wider font-bold px-4 py-1.5 rounded-full bg-[#0c264d] text-white">
              Overview · Molecular Switchboard
            </span>
            <p className="text-sm text-slate-700 leading-relaxed">
              Epigenetics—the study of how environmental factors alter the way our genes work without changing the underlying DNA sequence—is revolutionizing our understanding of ADHD. While ADHD is highly heritable, genetics alone do not tell the whole story. Epigenetic mechanisms act as a molecular switchboard, turning specific genes "on" or "off" in response to environmental exposures during early development. This helps explain the wide variability in ADHD symptoms and why certain environmental factors can increase the likelihood of ADHD traits expressing themselves.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1, 2</sup>
            </p>
          </div>

          {/* 3-Column Key Connections Hairline Ledger */}
          <div className="bg-white rounded-xl border border-[#0c264d]/15 shadow-sm overflow-hidden">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-[#0c264d]/15">
              <div className="bg-white p-6 space-y-3">
                <span className="inline-block text-xs uppercase tracking-wider font-bold px-4 py-1.5 rounded-full bg-[#0A9DC4] text-white">
                  01 · Signaling
                </span>
                <h3 className="font-bold text-[#0c264d] text-base">
                  Dopamine Pathways
                </h3>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Epigenetic marks frequently target genes responsible for dopamine regulation (like DAT1 and DRD4), directly influencing executive function and reward processing networks.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup>
                </p>
              </div>

              <div className="bg-white p-6 space-y-3">
                <span className="inline-block text-xs uppercase tracking-wider font-bold px-4 py-1.5 rounded-full bg-[#0c264d] text-white">
                  02 · Adaptability
                </span>
                <h3 className="font-bold text-[#0c264d] text-base">
                  Plasticity & Reversibility
                </h3>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Unlike fixed DNA, epigenetic modifications are fluid. Positive environmental factors, lifestyle interventions, and certain medications can potentially reverse adverse epigenetic marks over time.
                </p>
              </div>

              <div className="bg-white p-6 space-y-3">
                <span className="inline-block text-xs uppercase tracking-wider font-bold px-4 py-1.5 rounded-full bg-[#0A9DC4]/15 text-[#0c264d]">
                  03 · Early Growth
                </span>
                <h3 className="font-bold text-[#0c264d] text-base">
                  Neurodevelopment
                </h3>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Crucial epigenetic changes occur during fetal and early childhood development, guiding the formation of neural circuits in the prefrontal cortex and basal ganglia.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION 2: MECHANISMS & ENVIRONMENTAL INTERACTORS (Navy #0c264d + Dark Cyan #0A9DC4)
      ========================================== */}
      <section className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Biological Mechanisms & Environmental Interactors
        </h2>

        {/* 2-Column Swiss Hairline Split Sheet */}
        <div className="max-w-5xl mx-auto bg-white rounded-xl border border-[#0c264d]/15 shadow-sm overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-[#0c264d]/15">
            {/* Column 1: Biological Mechanisms */}
            <div className="bg-white p-6 space-y-4">
              <div className="pb-3 border-b border-[#0c264d]/10 space-y-2.5">
                <span className="inline-block text-xs uppercase tracking-wider font-bold px-4 py-1.5 rounded-full bg-[#0c264d] text-white">
                  01 · Cellular Level
                </span>
                <h3 className="font-bold text-lg text-[#0c264d]">
                  Biological Mechanisms
                </h3>
              </div>
              <ul className="list-disc ml-5 space-y-3 text-xs text-slate-700 leading-relaxed">
                <li>
                  <strong className="text-[#0c264d]">DNA Methylation:</strong> The most studied mechanism in ADHD. Research shows distinct methylation patterns in genes related to neurotransmitter signaling, which can reduce the production of essential proteins needed for sustained attention.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">4</sup>
                </li>
                <li>
                  <strong className="text-[#0c264d]">Histone Modification:</strong> Changes in how tightly DNA is spooled around histone proteins can limit the brain's ability to express genes necessary for rapid neural adaptability and learning.
                </li>
              </ul>
            </div>

            {/* Column 2: Environmental Interactors */}
            <div className="bg-white p-6 space-y-4">
              <div className="pb-3 border-b border-[#0c264d]/10 space-y-2.5">
                <span className="inline-block text-xs uppercase tracking-wider font-bold px-4 py-1.5 rounded-full bg-[#0A9DC4] text-white">
                  02 · External Factors
                </span>
                <h3 className="font-bold text-lg text-[#0c264d]">
                  Environmental Interactors
                </h3>
              </div>
              <ul className="list-disc ml-5 space-y-3 text-xs text-slate-700 leading-relaxed">
                <li>
                  <strong className="text-[#0c264d]">Prenatal Exposures:</strong> Exposure to maternal stress, tobacco smoke, or heavy metals (like lead) during pregnancy has been shown to alter DNA methylation at specific ADHD-risk gene sites.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">5</sup>
                </li>
                <li>
                  <strong className="text-[#0c264d]">Early Life Stress:</strong> Significant psychosocial adversity in early childhood can induce epigenetic changes that alter the reactivity of the HPA axis (the body's stress response system), compounding ADHD symptoms.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION 3: FEATURED RESOURCE & FUTURE HORIZONS (Dark Cyan #0A9DC4 + Navy #0c264d)
      ========================================== */}
      <section className="bg-[#0A9DC4]/15 border-2 border-[#0A9DC4] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Featured Resource & Future Horizons
        </h2>

        <div className="max-w-5xl mx-auto space-y-6">
          {/* V4 YouTube Video Embed (Style A) */}
          <div className="bg-white p-6 rounded-xl border border-[#0c264d]/15 shadow-sm max-w-2xl mx-auto w-full space-y-4">
            <div className="space-y-2 text-center">
              <span className="inline-block text-xs uppercase tracking-wider font-bold px-4 py-1.5 rounded-full bg-[#0A9DC4]/15 text-[#0c264d]">
                Featured Resource
              </span>
              <h3 className="text-[#0c264d] font-bold text-base font-spartan">
                How Environment Shapes the Brain
              </h3>
            </div>

            <div className="relative w-full overflow-hidden pt-[56.25%] rounded-lg shadow-inner border border-[#0c264d] border-opacity-10 bg-slate-50">
              <iframe
                className="absolute top-0 left-0 w-full h-full rounded-lg"
                src="https://www.youtube.com/embed/g12kIu9jrIk?rel=0"
                title="Epigenetics: How Environment Shapes the Brain"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>

            <p className="text-xs text-slate-600 leading-relaxed">
              <strong className="text-[#0c264d]">Video:</strong> Understanding the physical changes that occur at the molecular level when genetic risk meets environmental exposure.
            </p>
          </div>

          {/* Future Horizons Editorial Plate */}
          <div className="bg-white rounded-xl p-6 border border-[#0c264d]/15 shadow-sm space-y-3">
            <span className="inline-block text-xs uppercase tracking-wider font-bold px-4 py-1.5 rounded-full bg-[#0c264d] text-white">
              Future Horizons · Targeted Therapies
            </span>
            <h3 className="font-bold text-xl text-[#0c264d]">
              Diagnosis & Targeted Therapies
            </h3>
            <p className="text-sm leading-relaxed text-slate-700">
              The future of ADHD treatment may lie in the epigenome. Researchers are actively mapping epigenetic "signatures" in peripheral blood that could serve as objective biomarkers for ADHD subtypes. Furthermore, because epigenetic changes are reversible, nutritional interventions (like specific methyl-donor diets) and novel behavioral therapies are being studied for their ability to positively re-regulate epigenetic markers associated with ADHD.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">6</sup>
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
              1. Nigg, J. T., et al. (2020). DNA methylation and attention-deficit/hyperactivity disorder. <i>Journal of Child Psychology and Psychiatry</i>.
            </p>
            <p>
              2. Heinrich, H., et al. (2017). Epigenetic mechanisms in ADHD: A current perspective. <i>Translational Psychiatry</i>.
            </p>
            <p>
              3. Walton, E., et al. (2017). Epigenetic profiling of ADHD symptoms trajectories: A prospective, methylome-wide study. <i>Molecular Psychiatry</i>.
            </p>
            <p>
              4. Mooney, M. A., et al. (2020). Epigenome-wide association study of ADHD symptom severity. <i>American Journal of Medical Genetics Part B: Neuropsychiatric Genetics</i>.
            </p>
            <p>
              5. Cecil, C. A., et al. (2014). Environmental risk, Oxytocin Receptor Gene (OXTR) methylation and youth callous-unemotional traits. <i>Development and Psychopathology</i>.
            </p>
            <p>
              6. Mill, J., & Heijmans, B. T. (2013). From promises to practical strategies in epigenetic epidemiology. <i>Nature Reviews Genetics</i>.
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
              Barkley, R. A. (2015). <i>Attention-Deficit Hyperactivity Disorder: A Handbook for Diagnosis and Treatment</i> (4th ed.). Guilford Press.
            </li>
            <li>
              Faraone, S. V., & Larsson, H. (2019). Genetics of attention deficit hyperactivity disorder. <i>Molecular Psychiatry</i>.
            </li>
            <li>
              Thapar, A., et al. (2013). Gene-environment interplay in attention-deficit hyperactivity disorder and the importance of a developmental perspective. <i>British Journal of Psychiatry</i>.
            </li>
          </ul>
        </div>
      </div>
    </article>
  );
}