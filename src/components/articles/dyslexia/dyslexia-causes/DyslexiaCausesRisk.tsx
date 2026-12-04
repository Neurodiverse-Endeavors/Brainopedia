import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../../ui/tabs';
import { ImageWithFallback } from '../../../figma/ImageWithFallback';

interface DyslexiaCausesRiskProps {
  setCurrentArticle?: (article: string) => void;
}

export function DyslexiaCausesRisk({ setCurrentArticle }: DyslexiaCausesRiskProps) {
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
      <Tabs defaultValue="risk" className="w-full">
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
            onClick={() => setCurrentArticle?.('dyslexia-causes-genetics')}
            className="bg-[#ffd166] text-[#0c264d] hover:bg-[#0c264d] hover:text-white data-[state=active]:bg-[#0A9DC4] data-[state=active]:text-white data-[state=active]:shadow-md font-normal text-sm transition-all duration-200 shadow-sm rounded-lg !px-6 !py-3 !h-auto"
          >
            Genetics
          </TabsTrigger>
          <TabsTrigger
            value="risk"
            className="bg-[#ffd166] text-[#0c264d] hover:bg-[#0c264d] hover:text-white data-[state=active]:bg-[#0A9DC4] data-[state=active]:text-white data-[state=active]:shadow-md font-normal text-sm transition-all duration-200 shadow-sm rounded-lg !px-6 !py-3 !h-auto"
          >
            Risk Factors
          </TabsTrigger>
        </TabsList>

        <TabsContent value="risk" className="space-y-8 animate-fadeIn">
          {/* ==========================================
              SECTION 1: RISK FACTORS & ENVIRONMENT (Gold #ffd166 + Canva Slate #576d8e)
          ========================================== */}
          <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              Risk Factors & Environment
            </h2>

            {/* Preserved Oversized Diagram (> w-96) */}
            <ImageWithFallback
              src="/images/dyslexia/dyslexia-causes-Risk-TAB-chart.webp"
              alt="Structural differences and risk factors in the dyslexic brain"
              className="block mx-auto w-full max-w-3xl h-auto mb-6 rounded-lg shadow-sm border border-[#ffd166]"
            />

            <div className="max-w-4xl mx-auto bg-white rounded-xl px-6 py-6 sm:px-8 border border-[#576d8e]/20 shadow-sm">
              <div className="border-t-2 border-[#576d8e] pt-4">
                <p className="text-sm text-slate-700 leading-relaxed">
                  While the biological markers for dyslexia exist from birth, environmental variables actively shape the brain's microstructures. A genetic predisposition combined with specific early life factors dictates the ultimate severity of the reading challenge.
                </p>
              </div>
            </div>
          </section>

          {/* ==========================================
              SECTION 2: ENVIRONMENTAL & LIFESTYLE INFLUENCES (Canva Slate #576d8e)
          ========================================== */}
          <section className="bg-[#576d8e]/20 border-2 border-[#576d8e] rounded-xl p-6 shadow-sm flow-root">
            <h2 className="text-[#0c264d] font-bold mb-3 text-2xl text-center">
              Environmental & Lifestyle Influences
            </h2>
            <p className="mb-8 text-sm text-slate-700 leading-relaxed text-center max-w-3xl mx-auto">
              Research heavily emphasizes the interplay of gene-environment interactions. Early exposure, educational resources, and even the language you are born speaking act as compounding variables.
            </p>

            {/* Broadsheet 3-Column Ruled Monograph Canvas */}
            <div className="max-w-5xl mx-auto bg-white rounded-xl border border-[#576d8e]/25 shadow-sm p-6 sm:p-8">
              <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#576d8e]/20">
                {/* 01: Early Environmental Impact */}
                <div className="pb-6 md:pb-0 md:pr-6">
                  <div className="border-t-2 border-[#ffd166] pt-4">
                    <div className="text-3xl font-normal text-[#576d8e]/45 leading-none mb-2 tracking-tight">
                      01
                    </div>
                    <h3 className="text-[#0c264d] font-bold text-base mb-3">
                      Early Environmental Impact
                    </h3>
                    <ul className="list-disc ml-4 text-xs text-slate-700 space-y-2.5 leading-relaxed">
                      <li>
                        Home literacy habits and how frequently a young child is read to significantly alter early white matter development.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup>
                      </li>
                      <li>
                        Socioeconomic status influences access to early, explicit phonological instruction.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup>
                      </li>
                      <li>
                        High-quality intervention can structurally compensate for underlying genetic risk.
                      </li>
                    </ul>
                  </div>
                </div>

                {/* 02: Language Orthography */}
                <div className="py-6 md:py-0 md:px-6">
                  <div className="border-t-2 border-[#576d8e] pt-4">
                    <div className="text-3xl font-normal text-[#576d8e]/45 leading-none mb-2 tracking-tight">
                      02
                    </div>
                    <h3 className="text-[#0c264d] font-bold text-base mb-3">
                      Language Orthography
                    </h3>
                    <ul className="list-disc ml-4 text-xs text-slate-700 space-y-2.5 leading-relaxed">
                      <li>
                        <strong>Deep vs. Shallow:</strong> Dyslexia manifests very differently depending on the writing system's structure.
                      </li>
                      <li>
                        <strong>English Complexity:</strong> English has highly irregular letter-sound rules, exacerbating genetic risk.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup>
                      </li>
                      <li>
                        <strong>Transparent Languages:</strong> Dyslexia in Italian or Finnish is often much less severe due to clear phonetics.
                      </li>
                    </ul>
                  </div>
                </div>

                {/* 03: Pre- & Perinatal Factors */}
                <div className="pt-6 md:pt-0 md:pl-6">
                  <div className="border-t-2 border-[#ffd166] pt-4">
                    <div className="text-3xl font-normal text-[#576d8e]/45 leading-none mb-2 tracking-tight">
                      03
                    </div>
                    <h3 className="text-[#0c264d] font-bold text-base mb-3">
                      Pre- & Perinatal Factors
                    </h3>
                    <ul className="list-disc ml-4 text-xs text-slate-700 space-y-2.5 leading-relaxed">
                      <li>
                        Premature birth and extremely low birth weight show modest associations with reading difficulties later in life.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">4</sup>
                      </li>
                      <li>
                        These early factors act as compounding variables, interacting with genetic vulnerabilities rather than causing dyslexia independently.
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* ==========================================
              SECTION 3: WHAT DOES NOT CAUSE DYSLEXIA (Gold #ffd166 — High-Contrast Slate Band)
          ========================================== */}
          <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              What Does NOT Cause Dyslexia
            </h2>

            {/* Broadsheet Dark Horizontal Band (Zero Red / Zero Icons) */}
            <div className="max-w-5xl mx-auto bg-[#576d8e] text-white rounded-xl p-6 sm:p-8 shadow-sm">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
                <div className="border-t border-white/25 pt-4 space-y-1.5">
                  <div className="flex items-center gap-2.5">
                    <span className="inline-block bg-[#ffd166] text-[#0c264d] text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded">
                      Myth
                    </span>
                    <h3 className="font-bold text-sm text-white">Vision problems</h3>
                  </div>
                  <p className="text-xs text-white/90 leading-relaxed">
                    Dyslexia is not caused by visual deficits or eye problems.
                  </p>
                </div>

                <div className="border-t border-white/25 pt-4 space-y-1.5">
                  <div className="flex items-center gap-2.5">
                    <span className="inline-block bg-[#ffd166] text-[#0c264d] text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded">
                      Myth
                    </span>
                    <h3 className="font-bold text-sm text-white">Seeing backwards</h3>
                  </div>
                  <p className="text-xs text-white/90 leading-relaxed">
                    This is an outdated myth; dyslexia is a language-based decoding issue.
                  </p>
                </div>

                <div className="border-t border-white/25 pt-4 space-y-1.5">
                  <div className="flex items-center gap-2.5">
                    <span className="inline-block bg-[#ffd166] text-[#0c264d] text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded">
                      Myth
                    </span>
                    <h3 className="font-bold text-sm text-white">Low intelligence</h3>
                  </div>
                  <p className="text-xs text-white/90 leading-relaxed">
                    Dyslexia occurs completely independently of IQ levels.
                  </p>
                </div>

                <div className="border-t border-white/25 pt-4 space-y-1.5">
                  <div className="flex items-center gap-2.5">
                    <span className="inline-block bg-[#ffd166] text-[#0c264d] text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded">
                      Myth
                    </span>
                    <h3 className="font-bold text-sm text-white">Lack of effort</h3>
                  </div>
                  <p className="text-xs text-white/90 leading-relaxed">
                    The dyslexic brain works significantly harder during reading tasks.
                  </p>
                </div>

                <div className="border-t border-white/25 pt-4 space-y-1.5">
                  <div className="flex items-center gap-2.5">
                    <span className="inline-block bg-[#ffd166] text-[#0c264d] text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded">
                      Myth
                    </span>
                    <h3 className="font-bold text-sm text-white">Poor parenting</h3>
                  </div>
                  <p className="text-xs text-white/90 leading-relaxed">
                    While instruction quality matters, it does not rewrite genetic structure.
                  </p>
                </div>

                <div className="border-t border-white/25 pt-4 space-y-1.5">
                  <div className="flex items-center gap-2.5">
                    <span className="inline-block bg-[#ffd166] text-[#0c264d] text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded">
                      Myth
                    </span>
                    <h3 className="font-bold text-sm text-white">Too much screen time</h3>
                  </div>
                  <p className="text-xs text-white/90 leading-relaxed">
                    There is absolutely zero evidence linking technology to dyslexia onset.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* ==========================================
              SECTION 4: INTEGRATIVE UNDERSTANDING (Canva Slate #576d8e — 5-Row Ruled Ledger)
          ========================================== */}
          <section className="bg-[#576d8e]/20 border-2 border-[#576d8e] rounded-xl p-6 shadow-sm flow-root">
            <h2 className="text-[#0c264d] font-bold mb-3 text-2xl text-center">
              Integrative Understanding
            </h2>
            <p className="mb-8 text-sm text-slate-700 leading-relaxed text-center max-w-3xl mx-auto">
              The current scientific consensus views dyslexia as a dynamic, multifactorial condition:<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">5</sup>
            </p>

            {/* Stacked Horizontal Broadsheet Ledger */}
            <div className="max-w-5xl mx-auto bg-white rounded-xl border border-[#576d8e]/25 shadow-sm p-6 sm:p-8">
              <div className="pb-4 mb-2 border-b-2 border-[#ffd166] flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-[#0c264d] font-bold text-lg">
                  Multiple Levels of Causation
                </h3>
                <span className="text-[11px] uppercase tracking-wider font-bold text-[#576d8e]">
                  Five-Tier Scientific Model
                </span>
              </div>

              <div className="divide-y divide-[#576d8e]/20">
                <div className="py-4 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-6 items-baseline">
                  <div className="md:col-span-4 flex items-baseline gap-3">
                    <span className="text-xs font-bold text-[#576d8e]">01</span>
                    <span className="text-xs uppercase tracking-wider font-bold text-[#0c264d]">
                      Genetic Level
                    </span>
                  </div>
                  <p className="md:col-span-8 text-sm text-slate-700 leading-relaxed">
                    Multiple genes affecting early brain development and network function.
                  </p>
                </div>

                <div className="py-4 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-6 items-baseline">
                  <div className="md:col-span-4 flex items-baseline gap-3">
                    <span className="text-xs font-bold text-[#576d8e]">02</span>
                    <span className="text-xs uppercase tracking-wider font-bold text-[#0c264d]">
                      Neurobiological Level
                    </span>
                  </div>
                  <p className="md:col-span-8 text-sm text-slate-700 leading-relaxed">
                    Differences in brain structure, white matter connectivity, and activation.
                  </p>
                </div>

                <div className="py-4 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-6 items-baseline">
                  <div className="md:col-span-4 flex items-baseline gap-3">
                    <span className="text-xs font-bold text-[#576d8e]">03</span>
                    <span className="text-xs uppercase tracking-wider font-bold text-[#0c264d]">
                      Cognitive Level
                    </span>
                  </div>
                  <p className="md:col-span-8 text-sm text-slate-700 leading-relaxed">
                    Phonological processing deficits and naming speed as the primary mechanism.
                  </p>
                </div>

                <div className="py-4 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-6 items-baseline">
                  <div className="md:col-span-4 flex items-baseline gap-3">
                    <span className="text-xs font-bold text-[#576d8e]">04</span>
                    <span className="text-xs uppercase tracking-wider font-bold text-[#0c264d]">
                      Behavioral Level
                    </span>
                  </div>
                  <p className="md:col-span-8 text-sm text-slate-700 leading-relaxed">
                    Real-world reading, spelling, decoding, and writing difficulties.
                  </p>
                </div>

                <div className="pt-4 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-6 items-baseline">
                  <div className="md:col-span-4 flex items-baseline gap-3">
                    <span className="text-xs font-bold text-[#576d8e]">05</span>
                    <span className="text-xs uppercase tracking-wider font-bold text-[#0c264d]">
                      Environmental Level
                    </span>
                  </div>
                  <p className="md:col-span-8 text-sm text-slate-700 leading-relaxed">
                    Instruction quality, literacy exposure, and language structure influence severity.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* ==========================================
              SECTION 5: IMPLICATIONS & ONGOING RESEARCH (Gold #ffd166 — Facing Editorial Columns)
          ========================================== */}
          <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              Implications & Ongoing Research
            </h2>

            {/* Two Facing Broadsheet Columns Divided by Vertical Hairline */}
            <div className="max-w-5xl mx-auto bg-white rounded-xl border border-[#576d8e]/20 shadow-sm p-6 sm:p-8">
              <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[#576d8e]/20">
                {/* Implications for Intervention */}
                <div className="pb-6 md:pb-0 md:pr-8">
                  <div className="border-t-2 border-[#ffd166] pt-4">
                    <div className="text-[11px] uppercase tracking-wider font-bold text-[#576d8e] mb-1">
                      Clinical Application
                    </div>
                    <h3 className="text-[#0c264d] font-bold text-lg mb-3">
                      Implications for Intervention
                    </h3>
                    <p className="text-sm text-slate-700 leading-relaxed mb-4">
                      Understanding the biological roots heavily informs modern treatment:<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">6</sup>
                    </p>
                    <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2.5 leading-relaxed">
                      <li>
                        Targeted phonological training specifically addresses the core neuro-cognitive deficit.
                      </li>
                      <li>
                        Early intervention safely capitalizes on natural childhood brain plasticity.
                      </li>
                      <li>
                        Explicit instruction physically compensates for inefficient neural processing.
                      </li>
                      <li>
                        Understanding the biological basis dramatically reduces stigma and shame.
                      </li>
                    </ul>
                  </div>
                </div>

                {/* Ongoing Research */}
                <div className="pt-6 md:pt-0 md:pl-8">
                  <div className="border-t-2 border-[#576d8e] pt-4">
                    <div className="text-[11px] uppercase tracking-wider font-bold text-[#576d8e] mb-1">
                      Emerging Science
                    </div>
                    <h3 className="text-[#0c264d] font-bold text-lg mb-3">
                      Ongoing Research
                    </h3>
                    <p className="text-sm text-slate-700 leading-relaxed mb-4">
                      Dyslexia research continues to rapidly evolve across the globe:
                    </p>
                    <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2.5 leading-relaxed">
                      <li>
                        Identifying additional polygenic variants and their exact prenatal functions.
                      </li>
                      <li>
                        Understanding the precise interaction between genetics and classroom environment.
                      </li>
                      <li>
                        Mapping the structural networks involved in reading with greater fMRI detail.
                      </li>
                      <li>
                        Developing physical and cognitive biomarkers for much earlier clinical identification.
                      </li>
                    </ul>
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
                  1. Noble, K. G., et al. (2015). Family income, parental education and brain structure in children and adolescents. <i>Nature Neuroscience</i>.
                </p>
                <p>
                  2. Ozernov-Palchik, O., et al. (2019). The relationship between socioeconomic status and white matter microstructure in children with reading disability. <i>NeuroImage: Clinical</i>.
                </p>
                <p>
                  3. Share, D. L. (2008). On the Anglocentricities of current reading research and practice: The perils of overreliance on an outlier orthography. <i>Psychological Bulletin</i>.
                </p>
                <p>
                  4. Litt, J., et al. (2005). Learning disabilities in children with very low birthweight: Prevalence, neuropsychological correlates, and educational interventions. <i>Journal of Learning Disabilities</i>.
                </p>
                <p>
                  5. Peterson, R. L., & Pennington, B. F. (2015). Developmental dyslexia. <i>Annual Review of Clinical Psychology</i>.
                </p>
                <p>
                  6. Snowling, M. J., & Hulme, C. (2011). Evidence-based interventions for reading and language difficulties: Creating a virtuous circle. <i>British Journal of Educational Psychology</i>.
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
                  Ziegler, J. C., & Goswami, U. (2005). Reading acquisition, developmental dyslexia, and skilled reading across languages. <i>Psychological Bulletin</i>.
                </li>
                <li>
                  Fletcher, J. M., et al. (2018). <i>Learning disabilities: From identification to intervention</i> (2nd ed.). Guilford Publications.
                </li>
              </ul>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </article>
  );
}