import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../../ui/tabs';
import { ImageWithFallback } from '../../../figma/ImageWithFallback';

interface DyslexiaCausesGeneticsProps {
  setCurrentArticle?: (article: string) => void;
}

export function DyslexiaCausesGenetics({ setCurrentArticle }: DyslexiaCausesGeneticsProps) {
  return (
    <article className="max-w-full w-full min-w-0 font-spartan text-[#0c264d]">
      {/* HEADER */}
      <div className="pb-6 border-b-4 border-[#0c264d] mb-10 mt-6 flex flex-col md:flex-row md:items-start justify-between gap-6">
        <h1 className="text-3xl font-normal text-[#0c264d]">
          Dyslexia: Causes & Origins
        </h1>

        <button
          type="button"
          onClick={() => setCurrentArticle?.('dyslexia')}
          className="bg-[#ffd166] hover:bg-[#0c264d] text-[#0c264d] hover:text-white font-normal py-3 px-6 rounded-lg transition-colors duration-200 flex items-center gap-2 whitespace-nowrap shrink-0 shadow-sm self-start"
        >
          <span className="text-xl">←</span>
          All About Dyslexia
        </button>
      </div>

      {/* TAB NAVIGATION */}
      <Tabs defaultValue="genetics" className="w-full">
        <TabsList className="grid w-full grid-cols-1 sm:grid-cols-3 gap-3 mb-10 bg-transparent h-auto p-0">
          <TabsTrigger
            value="brain"
            onClick={() => setCurrentArticle?.('dyslexia-causes-brain')}
            className="bg-[#ffd166] text-[#0c264d] hover:bg-[#0c264d] hover:text-white data-[state=active]:bg-[#0A9DC4] data-[state=active]:text-white data-[state=active]:shadow-md font-normal text-sm transition-all duration-200 shadow-sm rounded-lg !px-6 !py-3 !h-auto"
          >
            Brain & Neurobiology
          </TabsTrigger>
          <TabsTrigger
            value="genetics"
            className="bg-[#ffd166] text-[#0c264d] hover:bg-[#0c264d] hover:text-white data-[state=active]:bg-[#0A9DC4] data-[state=active]:text-white data-[state=active]:shadow-md font-normal text-sm transition-all duration-200 shadow-sm rounded-lg !px-6 !py-3 !h-auto"
          >
            Genetics
          </TabsTrigger>
          <TabsTrigger
            value="risk"
            onClick={() => setCurrentArticle?.('dyslexia-causes-risk')}
            className="bg-[#ffd166] text-[#0c264d] hover:bg-[#0c264d] hover:text-white data-[state=active]:bg-[#0A9DC4] data-[state=active]:text-white data-[state=active]:shadow-md font-normal text-sm transition-all duration-200 shadow-sm rounded-lg !px-6 !py-3 !h-auto"
          >
            Risk Factors
          </TabsTrigger>
        </TabsList>

        <TabsContent value="genetics" className="space-y-8 animate-fadeIn">
          {/* ==========================================
              SECTION 1: MODERN GENETIC DISCOVERIES (Navy #0c264d + Gold #ffd166)
          ========================================== */}
          <section className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              Modern Genetic Discoveries
            </h2>

            <ImageWithFallback
              src="/images/dyslexia/dyslexia-causes-geneticsTAB-Intro-gen.webp"
              alt="Child Reading under Genetics tab"
              className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#0c264d]"
            />

            {/* Split-Rail Intro Strip (Icon-Free 3D Left Stripe inside Navy Outer Card) */}
            <div className="max-w-5xl mx-auto bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
              <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 p-5 sm:p-6 pl-6 sm:pl-7 items-center">
                <div className="lg:col-span-4 lg:border-r lg:border-gray-200 lg:pr-5">
                  <span className="inline-block text-xs uppercase tracking-wider font-bold text-[#0c264d] bg-[#ffd166] px-2.5 py-1 rounded mb-2">
                    Core Takeaway
                  </span>
                  <h3 className="text-[#0c264d] font-bold text-base">
                    Polygenic Trait Model
                  </h3>
                </div>
                <div className="lg:col-span-8">
                  <p className="text-sm text-slate-700 leading-relaxed">
                    Recent large-scale genomic studies have completely revolutionized our understanding of dyslexia. It is not caused by a single "broken" gene, but is instead a complex neurodevelopmental condition driven by polygenic traits that interact with early brain network development.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup>
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* ==========================================
              SECTION 2: THE POLYGENIC NETWORK (Gold #ffd166 — Split-Rail 4 / 8 Dossier)
          ========================================== */}
          <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
            <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Left Anchor Rail */}
              <div className="lg:col-span-4 bg-white rounded-xl border border-[#0c264d]/15 p-5 sm:p-6 shadow-sm space-y-3">
                <span className="inline-block text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded bg-[#0c264d] text-[#ffd166]">
                  Big Picture
                </span>
                <h2 className="text-[#0c264d] font-bold text-2xl leading-snug">
                  The Polygenic Network
                </h2>
                <p className="text-sm text-slate-700 leading-relaxed">
                  Dyslexia's genetics are deeply complex and multifactorial, representing natural variations in human cognitive architecture rather than a single defect:
                </p>
              </div>

              {/* Right Content Rail: 3 Full-Width Stacked Strips */}
              <div className="lg:col-span-8 space-y-4">
                <div className="bg-white rounded-xl border border-[#0c264d]/15 p-5 shadow-sm space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-gray-100">
                    <h3 className="text-[#0c264d] font-bold text-base">
                      Polygenic Architecture
                    </h3>
                    <span className="text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded bg-[#ffd166] text-[#0c264d] whitespace-nowrap shrink-0">
                      Genome-Wide Continuum
                    </span>
                  </div>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    Large-scale genome-wide studies have identified dozens of genetic risk loci. These exist on a continuum with general reading skills rather than stemming from a single faulty gene.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup>
                  </p>
                </div>

                <div className="bg-[#0c264d] text-white rounded-xl p-5 shadow-sm space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-white/20">
                    <h3 className="text-white font-bold text-base">
                      Neurodevelopmental Overlap
                    </h3>
                    <span className="text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded bg-[#ffd166] text-[#0c264d] whitespace-nowrap shrink-0">
                      ~49 Shared Loci
                    </span>
                  </div>
                  <p className="text-sm text-white/90 leading-relaxed">
                    Recent genetic mapping shows massive overlap between the markers for dyslexia and ADHD. With nearly 49 shared genetic loci, this explains exactly why the two conditions so frequently co-occur.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup>
                  </p>
                </div>

                <div className="bg-white rounded-xl border border-[#0c264d]/15 p-5 shadow-sm space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-gray-100">
                    <h3 className="text-[#0c264d] font-bold text-base">
                      Prenatal Development
                    </h3>
                    <span className="text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded bg-[#f4f4f4] text-[#0c264d] border border-[#0c264d]/15 whitespace-nowrap shrink-0">
                      Early Wiring
                    </span>
                  </div>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    The implicated gene networks heavily influence early prenatal processes—specifically neuronal migration, axon guidance, and brain lateralization—long before a child ever attempts to read.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">4</sup>
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* ==========================================
              SECTION 3: KEY GENETIC MARKERS (Navy #0c264d — Split-Rail 4 / 8 with Icon-Free 3D Stripes)
          ========================================== */}
          <section className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root">
            <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Left Anchor Rail (Icon-Free 3D Stripe) */}
              <div className="lg:col-span-4 bg-white rounded-xl border border-gray-200 p-5 sm:p-6 shadow-sm relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
                <div className="pl-2 space-y-3">
                  <h2 className="text-[#0c264d] font-bold text-2xl leading-snug">
                    Key Genetic Markers
                  </h2>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    While we know dyslexia is polygenic, researchers have identified several highly specific genes that govern the actual brain wiring differences seen in dyslexia:
                  </p>
                </div>
              </div>

              {/* Right Content Rail: 4 Stark White 3D Left-Stripe Gene Rows + Additional Genes Band */}
              <div className="lg:col-span-8 space-y-3">
                <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
                  <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
                  <div className="pl-2 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4 items-baseline">
                    <div className="sm:col-span-4">
                      <h3 className="text-[#0c264d] font-bold text-base tracking-wide">
                        DYX1C1
                      </h3>
                      <div className="text-xs uppercase tracking-wider font-bold text-[#0c264d]/70 mt-0.5">
                        Cortical Layers
                      </div>
                    </div>
                    <p className="sm:col-span-8 text-xs text-slate-700 leading-relaxed">
                      Heavily involved in neuronal migration during early brain development, ensuring neurons travel to the correct cortical layers.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">5</sup>
                    </p>
                  </div>
                </div>

                <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
                  <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
                  <div className="pl-2 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4 items-baseline">
                    <div className="sm:col-span-4">
                      <h3 className="text-[#0c264d] font-bold text-base tracking-wide">
                        DCDC2
                      </h3>
                      <div className="text-xs uppercase tracking-wider font-bold text-[#0c264d]/70 mt-0.5">
                        White Matter
                      </div>
                    </div>
                    <p className="sm:col-span-8 text-xs text-slate-700 leading-relaxed">
                      Affects neuronal migration and structural white matter; variations here are highly associated with reading and spelling outcomes.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">6</sup>
                    </p>
                  </div>
                </div>

                <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
                  <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
                  <div className="pl-2 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4 items-baseline">
                    <div className="sm:col-span-4">
                      <h3 className="text-[#0c264d] font-bold text-base tracking-wide">
                        KIAA0319
                      </h3>
                      <div className="text-xs uppercase tracking-wider font-bold text-[#0c264d]/70 mt-0.5">
                        Reading Centers
                      </div>
                    </div>
                    <p className="sm:col-span-8 text-xs text-slate-700 leading-relaxed">
                      Plays a critical role in neuronal migration and directly influences how the brain organizes functional reading centers.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">7</sup>
                    </p>
                  </div>
                </div>

                <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
                  <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
                  <div className="pl-2 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4 items-baseline">
                    <div className="sm:col-span-4">
                      <h3 className="text-[#0c264d] font-bold text-base tracking-wide">
                        ROBO1
                      </h3>
                      <div className="text-xs uppercase tracking-wider font-bold text-[#0c264d]/70 mt-0.5">
                        Axon Guidance
                      </div>
                    </div>
                    <p className="sm:col-span-8 text-xs text-slate-700 leading-relaxed">
                      Involved in axon guidance, dictating the overarching white matter connectivity pathways across the brain.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">8</sup>
                    </p>
                  </div>
                </div>

                {/* High-Contrast Additional Genes Band */}
                <div className="bg-[#0c264d] text-white p-5 rounded-xl shadow-sm relative overflow-hidden">
                  <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
                  <div className="pl-2 space-y-1.5">
                    <h3 className="text-[#ffd166] font-bold text-xs uppercase tracking-wider">
                      Additional Genes
                    </h3>
                    <p className="text-xs text-white/95 leading-relaxed">
                      Many other genes (such as <i>PPP2R3A</i>) have been actively implicated, including those specifically affecting phonological processing, working memory, and rapid naming speeds.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">9</sup>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* ==========================================
              SECTION 4: HERITABILITY EVIDENCE (Gold #ffd166 — Split-Rail 4 / 8 Metric Ladder)
          ========================================== */}
          <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
            <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Left Anchor Rail */}
              <div className="lg:col-span-4 bg-white rounded-xl border border-[#0c264d]/15 p-5 sm:p-6 shadow-sm space-y-3">
                <span className="inline-block text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded bg-[#ffd166] text-[#0c264d]">
                  Family & Twin Data
                </span>
                <h2 className="text-[#0c264d] font-bold text-2xl leading-snug">
                  Heritability Evidence
                </h2>
                <p className="text-sm text-slate-700 leading-relaxed">
                  Decades of family, twin, and population studies consistently confirm how strongly dyslexia traits pass across generations.
                </p>
              </div>

              {/* Right Content Rail: 4 Horizontal Metric-Anchored Dossier Rows */}
              <div className="lg:col-span-8 space-y-3">
                {/* Family Aggregation */}
                <div className="bg-white rounded-xl border border-[#0c264d]/15 shadow-sm overflow-hidden grid grid-cols-1 sm:grid-cols-12">
                  <div className="sm:col-span-4 bg-[#0c264d] text-white p-4 flex flex-col justify-center items-center text-center">
                    <div className="text-2xl font-bold text-[#ffd166] leading-none">
                      40–60%
                    </div>
                    <div className="text-xs font-bold text-white/85 mt-1.5">
                      Parent-to-Child Risk
                    </div>
                  </div>
                  <div className="sm:col-span-8 p-5 flex flex-col justify-center">
                    <h3 className="text-[#0c264d] font-bold text-sm mb-1.5">
                      Family Aggregation
                    </h3>
                    <p className="text-xs text-slate-700 leading-relaxed">
                      Dyslexia runs strongly in families. Children who have a parent with dyslexia have a 40-60% chance of having dyslexia themselves.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">10</sup>
                    </p>
                  </div>
                </div>

                {/* Twin Studies */}
                <div className="bg-white rounded-xl border border-[#0c264d]/15 shadow-sm overflow-hidden grid grid-cols-1 sm:grid-cols-12">
                  <div className="sm:col-span-4 bg-[#f4f4f4] p-4 border-b sm:border-b-0 sm:border-r border-[#0c264d]/10 flex flex-col justify-center items-center text-center">
                    <div className="text-xl font-bold text-[#0c264d] leading-none">
                      68% <span className="text-xs font-normal text-slate-600">vs.</span> 38%
                    </div>
                    <div className="text-xs font-bold text-[#0c264d]/75 mt-1.5">
                      Identical vs. Fraternal
                    </div>
                  </div>
                  <div className="sm:col-span-8 p-5 flex flex-col justify-center">
                    <h3 className="text-[#0c264d] font-bold text-sm mb-1.5">
                      Twin Studies
                    </h3>
                    <p className="text-xs text-slate-700 leading-relaxed">
                      Identical twins show a 68% concordance rate for reading disability, compared to 38% for fraternal twins, proving a strong genetic link.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">11</sup>
                    </p>
                  </div>
                </div>

                {/* Heritability Estimates */}
                <div className="bg-white rounded-xl border border-[#0c264d]/15 shadow-sm overflow-hidden grid grid-cols-1 sm:grid-cols-12">
                  <div className="sm:col-span-4 bg-[#0c264d] text-white p-4 flex flex-col justify-center items-center text-center">
                    <div className="text-2xl font-bold text-[#ffd166] leading-none">
                      40–70%
                    </div>
                    <div className="text-xs font-bold text-white/85 mt-1.5">
                      Population Variance
                    </div>
                  </div>
                  <div className="sm:col-span-8 p-5 flex flex-col justify-center">
                    <h3 className="text-[#0c264d] font-bold text-sm mb-1.5">
                      Heritability Estimates
                    </h3>
                    <p className="text-xs text-slate-700 leading-relaxed">
                      Genetic factors account for 40-70% of the individual differences seen in reading ability across the general population.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">12</sup>
                    </p>
                  </div>
                </div>

                {/* Multigenerational Patterns */}
                <div className="bg-white rounded-xl border border-[#0c264d]/15 shadow-sm overflow-hidden grid grid-cols-1 sm:grid-cols-12">
                  <div className="sm:col-span-4 bg-[#f4f4f4] p-4 border-b sm:border-b-0 sm:border-r border-[#0c264d]/10 flex flex-col justify-center items-center text-center">
                    <span className="inline-block bg-[#ffd166] text-[#0c264d] text-xs uppercase tracking-wider font-bold px-3 py-1 rounded">
                      Family Trees
                    </span>
                    <div className="text-xs font-bold text-[#0c264d]/75 mt-1.5">
                      Across Generations
                    </div>
                  </div>
                  <div className="sm:col-span-8 p-5 flex flex-col justify-center">
                    <h3 className="text-[#0c264d] font-bold text-sm mb-1.5">
                      Multigenerational Patterns
                    </h3>
                    <p className="text-xs text-slate-700 leading-relaxed">
                      Reading difficulties, delayed speech, and spelling challenges consistently span multiple generations within families, creating recognizable neurodivergent family trees.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* BOTTOM BACK BUTTON (Immediately Before References) */}
          <div className="mt-8 mb-12 flex justify-end w-full clear-both">
            <button
              type="button"
              onClick={() => setCurrentArticle?.('dyslexia')}
              className="bg-[#ffd166] hover:bg-[#0c264d] text-[#0c264d] hover:text-white font-normal py-3 px-6 rounded-lg transition-colors duration-200 flex items-center gap-2 whitespace-nowrap shrink-0 shadow-sm"
            >
              <span className="text-xl">←</span>
              All About Dyslexia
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
                  1. Gialluisi, A., et al. (2021). Genome-wide association study reveals new insights into the heritability and genetic correlates of developmental dyslexia. <i>Molecular Psychiatry</i>.
                </p>
                <p>
                  2. Doust, C., et al. (2022). Discovery of 42 genome-wide significant loci associated with dyslexia. <i>Nature Genetics</i>.
                </p>
                <p>
                  3. Demontis, D., et al. (2019). Discovery of the first genome-wide significant risk loci for attention deficit/hyperactivity disorder. <i>Nature Genetics</i>.
                </p>
                <p>
                  4. Eicher, J. D., & Gruen, J. R. (2013). Imaging-genetics in dyslexia: connecting risk genetic variants to brain neuroimaging. <i>Molecular Genetics and Metabolism</i>.
                </p>
                <p>
                  5. Taipale, M., et al. (2003). A candidate gene for developmental dyslexia encodes a nuclear tetratricopeptide repeat domain protein. <i>Proceedings of the National Academy of Sciences</i>.
                </p>
                <p>
                  6. Meng, H., et al. (2005). DCDC2 is associated with reading disability and modulates neuronal development. <i>Proceedings of the National Academy of Sciences</i>.
                </p>
                <p>
                  7. Paracchini, S., et al. (2008). Association of the KIAA0319 dyslexia susceptibility gene with reading skills. <i>American Journal of Psychiatry</i>.
                </p>
                <p>
                  8. Hannula-Jouppi, K., et al. (2005). The axon guidance receptor gene ROBO1 is a candidate gene for developmental dyslexia. <i>PLoS Genetics</i>.
                </p>
                <p>
                  9. Carrion-Castillo, A., et al. (2013). Molecular genetics of dyslexia: An overview. <i>Dyslexia</i>.
                </p>
                <p>
                  10. Pennington, B. F., & Lefly, D. L. (2001). Early reading development in children at family risk for dyslexia. <i>Child Development</i>.
                </p>
                <p>
                  11. DeFries, J. C., & Alarcón, M. (1996). Genetics of specific reading disability. <i>Mental Retardation and Developmental Disabilities Research Reviews</i>.
                </p>
                <p>
                  12. Scerri, T. S., & Schulte-Körne, G. (2010). Genetics of developmental dyslexia. <i>European Child & Adolescent Psychiatry</i>.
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
              </ul>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </article>
  );
}