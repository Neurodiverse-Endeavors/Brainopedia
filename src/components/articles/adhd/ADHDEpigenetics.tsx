import { Brain, Globe, Layers, RefreshCw, Target, Zap } from 'lucide-react';
import { ImageWithFallback } from '../../figma/ImageWithFallback';

interface ADHDEpigeneticsProps {
  setCurrentArticle?: (article: string) => void;
}

export function ADHDEpigenetics({
  setCurrentArticle,
}: ADHDEpigeneticsProps = {}) {
  return (
    <article className="max-w-6xl mx-auto text-[#0c264d] font-spartan w-full min-w-0 animate-fadeIn">
      {/* ===== HEADER WRAPPER (H1 + SINGLE RESPONSIVE COMPACT BACK BUTTON ONLY) ===== */}
      <div className="pb-6 border-b-4 border-[#0c264d] mb-8 mt-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <h1 className="text-2xl lg:text-3xl font-normal text-[#0c264d] leading-tight min-w-0">
          Epigenetics and ADHD
        </h1>

        <button
          type="button"
          onClick={() => setCurrentArticle?.('adhd')}
          className="bg-[#ffd166] hover:bg-[#0c264d] text-[#0c264d] hover:text-white font-normal py-2.5 px-4 rounded-lg transition-colors duration-200 flex items-center gap-1.5 whitespace-nowrap shrink-0 shadow-sm self-start md:self-center text-sm"
        >
          <span className="text-lg leading-none">←</span>
          All About ADHD
        </button>
      </div>

      <div className="space-y-8">
        {/* ==========================================
            SECTION 1: THE MOLECULAR BRIDGE & KEY CONNECTIONS (Dark Cyan #0A9DC4 + Gold #ffd166)
            Treatment: Full-Width Top Header Bar Intro + Wide Horizontal Double-Ring Feature Blocks
        ========================================== */}
        <section className="bg-[#0A9DC4]/15 border-2 border-[#0A9DC4] rounded-xl p-6 shadow-sm flow-root">
          <p className="text-xs uppercase tracking-wider text-[#0c264d] font-bold text-center mb-1">
            Genetics &amp; Environment
          </p>
          <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
            The Molecular Bridge: Genetics &amp; Environment
          </h2>

          <ImageWithFallback
            src="/images/adhd/adhd-epigenetics-main-brain-dna.webp"
            alt="Epigenetic mechanisms in ADHD"
            className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#0A9DC4] bg-white"
          />

          <div className="max-w-5xl mx-auto space-y-4">
            {/* Standalone Overview Card with Full-Width Top Header Bar */}
            <div className="bg-white rounded-xl border border-[#0c264d]/20 shadow-sm overflow-hidden">
              <div className="bg-[#0A9DC4] text-white px-6 py-3 min-h-[46px] flex items-center">
                <span className="block text-sm uppercase tracking-wider font-bold leading-tight">
                  Overview · Molecular Switchboard
                </span>
              </div>
              <div className="p-6">
                <p className="text-sm text-slate-700 leading-relaxed text-left">
                  Epigenetics—the study of how environmental factors alter the way our genes work without changing the underlying DNA sequence—is revolutionizing our understanding of ADHD. While ADHD is highly heritable, genetics alone do not tell the whole story. Epigenetic mechanisms act as a molecular switchboard, turning specific genes &ldquo;on&rdquo; or &ldquo;off&rdquo; in response to environmental exposures during early development. This helps explain the wide variability in ADHD symptoms and why certain environmental factors can increase the likelihood of ADHD traits expressing themselves.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3, 6</sup>
                </p>
              </div>
            </div>

            {/* Key Connection 1: Standard Double-Ring Badge (Dark Cyan + Gold Ring) */}
            <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-[#0c264d]/20 shadow-sm relative overflow-hidden">
              <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]" />
              <div className="w-10 h-10 rounded-full bg-[#0A9DC4] text-white flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166] mt-0.5">
                <Zap
                  className="w-5 h-5 text-white"
                  color="#ffffff"
                  strokeWidth={2.25}
                />
              </div>
              <div className="pr-2 flex-1 space-y-1.5">
                <div className="flex flex-wrap items-center gap-2.5">
                  <h3 className="font-bold text-[#0c264d] text-base">
                    Dopamine Pathways
                  </h3>
                  <span className="inline-block text-xs uppercase tracking-wider font-bold px-2.5 py-0.5 rounded bg-[#0A9DC4]/15 text-[#0c264d]">
                    Signaling
                  </span>
                </div>
                <p className="text-sm text-slate-700 leading-relaxed text-left">
                  Epigenetic marks frequently target genes responsible for dopamine regulation (like DAT1 and DRD4), directly influencing executive function and reward processing networks.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">4</sup>
                </p>
              </div>
            </div>

            {/* Key Connection 2: Inverted Twin Double-Ring Badge (Gold + Dark Cyan Ring, Explicit Navy Icon) */}
            <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-[#0c264d]/20 shadow-sm relative overflow-hidden">
              <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#ffd166]" />
              <div className="w-10 h-10 rounded-full bg-[#ffd166] text-[#0c264d] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0A9DC4] mt-0.5">
                <RefreshCw
                  className="w-5 h-5 text-[#0c264d]"
                  color="#0c264d"
                  strokeWidth={2.25}
                />
              </div>
              <div className="pr-2 flex-1 space-y-1.5">
                <div className="flex flex-wrap items-center gap-2.5">
                  <h3 className="font-bold text-[#0c264d] text-base">
                    Plasticity &amp; Reversibility
                  </h3>
                  <span className="inline-block text-xs uppercase tracking-wider font-bold px-2.5 py-0.5 rounded bg-[#ffd166]/40 text-[#0c264d]">
                    Adaptability
                  </span>
                </div>
                <p className="text-sm text-slate-700 leading-relaxed text-left">
                  Unlike fixed DNA, epigenetic modifications are fluid. Positive environmental factors, lifestyle interventions, and certain medications can potentially reverse adverse epigenetic marks over time.
                </p>
              </div>
            </div>

            {/* Key Connection 3: Standard Double-Ring Badge (Dark Cyan + Gold Ring) */}
            <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-[#0c264d]/20 shadow-sm relative overflow-hidden">
              <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]" />
              <div className="w-10 h-10 rounded-full bg-[#0A9DC4] text-white flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166] mt-0.5">
                <Brain
                  className="w-5 h-5 text-white"
                  color="#ffffff"
                  strokeWidth={2.25}
                />
              </div>
              <div className="pr-2 flex-1 space-y-1.5">
                <div className="flex flex-wrap items-center gap-2.5">
                  <h3 className="font-bold text-[#0c264d] text-base">
                    Neurodevelopment
                  </h3>
                  <span className="inline-block text-xs uppercase tracking-wider font-bold px-2.5 py-0.5 rounded bg-[#0A9DC4]/15 text-[#0c264d]">
                    Early Growth
                  </span>
                </div>
                <p className="text-sm text-slate-700 leading-relaxed text-left">
                  Crucial epigenetic changes occur during fetal and early childhood development, guiding the formation of neural circuits in the prefrontal cortex and basal ganglia.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ==========================================
            SECTION 2: MECHANISMS & ENVIRONMENTAL INTERACTORS (Gold #ffd166 + Dark Cyan #0A9DC4)
            Treatment: 2-Column Top-Rule Cards with Flat Unringed Rounded-Square Badges + 2-Color CSS Diamonds
        ========================================== */}
        <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
          <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
            Biological Mechanisms &amp; Environmental Interactors
          </h2>

          <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Column 1: Flat Dark Cyan Rounded-Square Badge + 2-Color CSS Diamonds */}
            <div className="bg-white rounded-xl border border-[#0c264d]/20 border-t-4 border-t-[#0A9DC4] p-6 shadow-sm space-y-4 flex flex-col">
              <div className="flex items-center gap-3.5 pb-3 border-b border-[#0c264d]/10">
                <div className="w-10 h-10 rounded-lg bg-[#0A9DC4] text-white flex items-center justify-center shrink-0 shadow-sm">
                  <Layers
                    className="w-5 h-5 text-white"
                    color="#ffffff"
                    strokeWidth={2.25}
                  />
                </div>
                <div>
                  <span className="block text-xs uppercase tracking-wider font-bold text-[#0A9DC4]">
                    Cellular Level
                  </span>
                  <h3 className="font-bold text-lg text-[#0c264d] leading-snug">
                    Biological Mechanisms
                  </h3>
                </div>
              </div>

              <div className="space-y-4 pt-1">
                <div className="flex items-start gap-3">
                  <div className="w-2.5 h-2.5 rotate-45 bg-[#0A9DC4] mt-1.5 shrink-0" />
                  <div>
                    <h4 className="text-[#0c264d] font-bold text-sm mb-0.5">
                      DNA Methylation
                    </h4>
                    <p className="text-xs text-slate-700 leading-relaxed text-left">
                      The most studied mechanism in ADHD. Research shows distinct methylation patterns in genes related to neurotransmitter signaling, which can reduce the production of essential proteins needed for sustained attention.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">5</sup>
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-2.5 h-2.5 rotate-45 bg-[#ffd166] border border-[#0c264d]/25 mt-1.5 shrink-0" />
                  <div>
                    <h4 className="text-[#0c264d] font-bold text-sm mb-0.5">
                      Histone Modification
                    </h4>
                    <p className="text-xs text-slate-700 leading-relaxed text-left">
                      Changes in how tightly DNA is spooled around histone proteins can limit the brain&apos;s ability to express genes necessary for rapid neural adaptability and learning.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Column 2: Inverted Flat Gold Rounded-Square Badge + 2-Color CSS Diamonds */}
            <div className="bg-white rounded-xl border border-[#0c264d]/20 border-t-4 border-t-[#ffd166] p-6 shadow-sm space-y-4 flex flex-col">
              <div className="flex items-center gap-3.5 pb-3 border-b border-[#0c264d]/10">
                <div className="w-10 h-10 rounded-lg bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 flex items-center justify-center shrink-0 shadow-sm">
                  <Globe
                    className="w-5 h-5 text-[#0c264d]"
                    color="#0c264d"
                    strokeWidth={2.25}
                  />
                </div>
                <div>
                  <span className="block text-xs uppercase tracking-wider font-bold text-[#0c264d]/75">
                    External Factors
                  </span>
                  <h3 className="font-bold text-lg text-[#0c264d] leading-snug">
                    Environmental Interactors
                  </h3>
                </div>
              </div>

              <div className="space-y-4 pt-1">
                <div className="flex items-start gap-3">
                  <div className="w-2.5 h-2.5 rotate-45 bg-[#ffd166] border border-[#0c264d]/25 mt-1.5 shrink-0" />
                  <div>
                    <h4 className="text-[#0c264d] font-bold text-sm mb-0.5">
                      Prenatal Exposures
                    </h4>
                    <p className="text-xs text-slate-700 leading-relaxed text-left">
                      Exposure to maternal stress, tobacco smoke, or heavy metals (like lead) during pregnancy has been shown to alter DNA methylation at specific ADHD-risk gene sites.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup>
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-2.5 h-2.5 rotate-45 bg-[#0A9DC4] mt-1.5 shrink-0" />
                  <div>
                    <h4 className="text-[#0c264d] font-bold text-sm mb-0.5">
                      Early Life Stress
                    </h4>
                    <p className="text-xs text-slate-700 leading-relaxed text-left">
                      Significant psychosocial adversity in early childhood can induce epigenetic changes that alter the reactivity of the HPA axis (the body&apos;s stress response system), compounding ADHD symptoms.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ==========================================
            SECTION 3: FEATURED RESOURCE & FUTURE HORIZONS (Dark Cyan #0A9DC4 + Gold #ffd166)
            Treatment: Full-Width Gold Bar Video Card + Ringed Rounded-Square Feature Block
        ========================================== */}
        <section className="bg-[#0A9DC4]/15 border-2 border-[#0A9DC4] rounded-xl p-6 shadow-sm flow-root">
          <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
            Featured Resource &amp; Future Horizons
          </h2>

          <div className="max-w-5xl mx-auto space-y-6">
            {/* YouTube Video Embed Card (Full-Width Gold Header Bar + Two-Div 16:9 Wrapper) */}
            <div className="bg-white rounded-xl border border-[#0c264d]/20 shadow-sm max-w-2xl mx-auto w-full overflow-hidden">
              <div className="bg-[#ffd166] text-[#0c264d] border-b border-[#0c264d]/15 px-6 py-3 min-h-[46px] flex items-center justify-center">
                <span className="block text-sm uppercase tracking-wider font-bold leading-tight">
                  Featured Resource
                </span>
              </div>

              <div className="p-6 space-y-4">
                <h3 className="text-[#0c264d] font-bold text-lg text-center font-spartan">
                  How Environment Shapes the Brain
                </h3>

                <div className="max-w-2xl mx-auto w-full">
                  <div className="relative w-full overflow-hidden pt-[56.25%] rounded-lg shadow-inner border border-[#0c264d] border-opacity-10 bg-slate-50">
                    <iframe
                      className="absolute top-0 left-0 w-full h-full rounded-lg"
                      src="https://www.youtube.com/embed/g12kIu9jrIk?rel=0"
                      title="Epigenetics: How Environment Shapes the Brain"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  </div>
                </div>

                <p className="text-xs text-slate-600 leading-relaxed text-left">
                  <strong className="text-[#0c264d]">Video:</strong> Understanding the physical changes that occur at the molecular level when genetic risk meets environmental exposure.
                </p>
              </div>
            </div>

            {/* Future Horizons Wide Feature Block (Ringed Rounded-Square Badge + Left Gold Stripe) */}
            <div className="flex flex-col sm:flex-row items-start gap-4 p-6 bg-white rounded-xl border border-[#0c264d]/20 shadow-sm relative overflow-hidden">
              <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd166]" />
              <div className="w-10 h-10 rounded-lg bg-[#0A9DC4] text-white flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166] mt-0.5 ml-1">
                <Target
                  className="w-5 h-5 text-white"
                  color="#ffffff"
                  strokeWidth={2.25}
                />
              </div>
              <div className="flex-1 space-y-2">
                <div className="flex flex-wrap items-center gap-2.5">
                  <h3 className="font-bold text-xl text-[#0c264d]">
                    Diagnosis &amp; Targeted Therapies
                  </h3>
                  <span className="inline-block text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded bg-[#ffd166]/40 text-[#0c264d]">
                    Future Horizons
                  </span>
                </div>
                <p className="text-sm leading-relaxed text-slate-700 text-left">
                  The future of ADHD treatment may lie in the epigenome. Researchers are actively mapping epigenetic &ldquo;signatures&rdquo; in peripheral blood that could serve as objective biomarkers for ADHD subtypes. Furthermore, because epigenetic changes are reversible, nutritional interventions (like specific methyl-donor diets) and novel behavioral therapies are being studied for their ability to positively re-regulate epigenetic markers associated with ADHD.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup>
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* BOTTOM BACK BUTTON (Immediately Before References) */}
      <div className="mt-8 mb-12 flex justify-end w-full clear-both">
        <button
          type="button"
          onClick={() => setCurrentArticle?.('adhd')}
          className="bg-[#ffd166] hover:bg-[#0c264d] text-[#0c264d] hover:text-white font-normal py-3 px-6 rounded-lg transition-colors duration-200 flex items-center gap-2 whitespace-nowrap shrink-0 shadow-sm text-sm"
        >
          <span className="text-xl">←</span>
          All About ADHD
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
          <div
            className="text-xs space-y-3 text-slate-600 leading-relaxed text-left"
            style={{ textIndent: 0 }}
          >
            <p>
              1. Mill, J., &amp; Heijmans, B. T. (2013). From promises to practical strategies in epigenetic epidemiology. <i>Nature Reviews Genetics</i>.
            </p>
            <p>
              2. Cecil, C. A., et al. (2014). Environmental risk, Oxytocin Receptor Gene (OXTR) methylation and youth callous-unemotional traits. <i>Development and Psychopathology</i>.
            </p>
            <p>
              3. Heinrich, H., et al. (2017). Epigenetic mechanisms in ADHD: A current perspective. <i>Translational Psychiatry</i>.
            </p>
            <p>
              4. Walton, E., et al. (2017). Epigenetic profiling of ADHD symptoms trajectories: A prospective, methylome-wide study. <i>Molecular Psychiatry</i>.
            </p>
            <p>
              5. Mooney, M. A., et al. (2020). Epigenome-wide association study of ADHD symptom severity. <i>American Journal of Medical Genetics Part B: Neuropsychiatric Genetics</i>.
            </p>
            <p>
              6. Nigg, J. T., et al. (2020). DNA methylation and attention-deficit/hyperactivity disorder. <i>Journal of Child Psychology and Psychiatry</i>.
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
              Barkley, R. A. (2015). <i>Attention-Deficit Hyperactivity Disorder: A Handbook for Diagnosis and Treatment</i> (4th ed.). Guilford Press.
            </li>
            <li>
              Faraone, S. V., &amp; Larsson, H. (2019). Genetics of attention deficit hyperactivity disorder. <i>Molecular Psychiatry</i>.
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