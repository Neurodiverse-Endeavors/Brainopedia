import { ImageWithFallback } from '../../../figma/ImageWithFallback';
import { Sprout, BookOpen, Compass, Briefcase } from 'lucide-react';

interface LifespanContentProps {
  setCurrentArticle?: (article: string) => void;
}

export function LifespanContent({ setCurrentArticle }: LifespanContentProps) {
  return (
    <article className="space-y-8 text-[#0c264d] font-spartan max-w-full w-full min-w-0 animate-fadeIn">
      {/* INTRODUCTORY OVERVIEW */}
      <section className="space-y-4">
        <p className="text-sm text-slate-700 leading-relaxed">
          Living with autism means experiencing the world differently—processing information, communicating, and interacting in ways that diverge from neurotypical patterns. <strong>The autistic experience varies tremendously:</strong> some individuals develop effective coping strategies or master the art of masking, allowing them to perform at their highest capacity while still facing internal struggles, while others with the highest support needs require comprehensive assistance across their entire lifespan in areas such as communication, daily living, and safety.
        </p>
        <p className="text-sm text-slate-700 leading-relaxed">
          While autism presents challenges, many autistic individuals lead fulfilling, meaningful lives and contribute uniquely to their communities. Quality of life for autistic people depends not just on the characteristics of autism itself, but on access to support, acceptance, and accommodation.
        </p>
      </section>

      {/* ==========================================
          SECTION 1: AUTISM ACROSS THE LIFESPAN (Cyan #2abcd4 + Navy #0c264d)
      ========================================== */}
      <section className="bg-[#2abcd4]/20 border-2 border-[#2abcd4] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Autism Across the Lifespan
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {/* Early Childhood — Standard Double-Ring Circle Badge (Navy + Cyan) + 2-Color Diamonds */}
          <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm relative overflow-hidden flex flex-col">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>

            <div className="flex items-center gap-4 mb-5 pr-2">
              <div className="w-12 h-12 rounded-full bg-[#0c264d] text-[#2abcd4] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#2abcd4]">
                <Sprout className="w-6 h-6 text-[#2abcd4]" color="#2abcd4" strokeWidth={2.25} />
              </div>
              <h3 className="text-[#0c264d] font-bold text-lg">Early Childhood</h3>
            </div>

            <ImageWithFallback
              src="/images/autism/autism-living-Acrosstab-early-childhood.webp"
              alt="Graphic representing early childhood stage"
              className="block mx-auto w-96 max-w-full h-auto mb-5 rounded-lg shadow-sm border border-[#2abcd4]"
            />

            <p className="mb-4 text-xs text-slate-700 leading-relaxed pr-2">
              Early signs often appear before age 2, though diagnosis may come later.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">5</sup>
            </p>

            <div className="space-y-2.5 pr-2">
              <div className="flex items-start gap-2.5">
                <div className="w-2.5 h-2.5 rotate-45 bg-[#0c264d] mt-1 shrink-0"></div>
                <span className="text-xs text-slate-700 leading-relaxed">
                  Focus on early intervention and developmental therapies
                </span>
              </div>
              <div className="flex items-start gap-2.5">
                <div className="w-2.5 h-2.5 rotate-45 bg-[#2abcd4] mt-1 shrink-0"></div>
                <span className="text-xs text-slate-700 leading-relaxed">
                  Navigating initial diagnosis and understanding the child&apos;s unique profile
                </span>
              </div>
              <div className="flex items-start gap-2.5">
                <div className="w-2.5 h-2.5 rotate-45 bg-[#0c264d] mt-1 shrink-0"></div>
                <span className="text-xs text-slate-700 leading-relaxed">
                  Developing communication systems (verbal or AAC)
                </span>
              </div>
            </div>
          </div>

          {/* School Age — Inverted Twin Double-Ring Circle Badge (Cyan + Navy) + 2-Color Diamonds */}
          <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm relative overflow-hidden flex flex-col">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]"></div>

            <div className="flex items-center gap-4 mb-5 pr-2">
              <div className="w-12 h-12 rounded-full bg-[#2abcd4] text-[#0c264d] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0c264d]">
                <BookOpen className="w-6 h-6 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
              </div>
              <h3 className="text-[#0c264d] font-bold text-lg">School Age</h3>
            </div>

            <ImageWithFallback
              src="/images/autism/autism-living-Acrosstab-school-years.webp"
              alt="Graphic representing school years stage"
              className="block mx-auto w-96 max-w-full h-auto mb-5 rounded-lg shadow-sm border border-[#2abcd4]"
            />

            <p className="mb-4 text-xs text-slate-700 leading-relaxed pr-2">
              Increasing social demands and structured environments present new challenges.
            </p>

            <div className="space-y-2.5 pr-2">
              <div className="flex items-start gap-2.5">
                <div className="w-2.5 h-2.5 rotate-45 bg-[#2abcd4] mt-1 shrink-0"></div>
                <span className="text-xs text-slate-700 leading-relaxed">
                  Navigating Special Education (IEPs/504 Plans)
                </span>
              </div>
              <div className="flex items-start gap-2.5">
                <div className="w-2.5 h-2.5 rotate-45 bg-[#0c264d] mt-1 shrink-0"></div>
                <span className="text-xs text-slate-700 leading-relaxed">
                  Social difficulties often become more apparent
                </span>
              </div>
              <div className="flex items-start gap-2.5">
                <div className="w-2.5 h-2.5 rotate-45 bg-[#2abcd4] mt-1 shrink-0"></div>
                <span className="text-xs text-slate-700 leading-relaxed">
                  Many develop coping mechanisms, leading to masking and autistic burnout<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup>
                </span>
              </div>
            </div>
          </div>

          {/* Adolescence & Transition — Inverted Twin Double-Ring Square Badge (Cyan + Navy) + 2-Color Dots */}
          <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm relative overflow-hidden flex flex-col">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]"></div>

            <div className="flex items-center gap-4 mb-5 pr-2">
              <div className="w-12 h-12 rounded-lg bg-[#2abcd4] text-[#0c264d] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0c264d]">
                <Compass className="w-6 h-6 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
              </div>
              <h3 className="text-[#0c264d] font-bold text-lg">
                Adolescence &amp; Transition
              </h3>
            </div>

            <ImageWithFallback
              src="/images/autism/autism-living-Acrosstab-adolescence.webp"
              alt="Graphic representing adolescence and transition stage"
              className="block mx-auto w-96 max-w-full h-auto mb-5 rounded-lg shadow-sm border border-[#2abcd4]"
            />

            <p className="mb-4 text-xs text-slate-700 leading-relaxed pr-2">
              A complex period combining puberty with changing social landscapes.
            </p>

            <div className="space-y-2.5 pr-2">
              <div className="flex items-start gap-2.5">
                <div className="w-2 h-2 rounded-full bg-[#2abcd4] mt-1.5 shrink-0"></div>
                <span className="text-xs text-slate-700 leading-relaxed">
                  High rates of co-occurring anxiety and depression emerge<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup>
                </span>
              </div>
              <div className="flex items-start gap-2.5">
                <div className="w-2 h-2 rounded-full bg-[#0c264d] mt-1.5 shrink-0"></div>
                <span className="text-xs text-slate-700 leading-relaxed">
                  Executive functioning demands increase significantly
                </span>
              </div>
              <div className="flex items-start gap-2.5">
                <div className="w-2 h-2 rounded-full bg-[#2abcd4] mt-1.5 shrink-0"></div>
                <span className="text-xs text-slate-700 leading-relaxed">
                  Critical period for transition planning toward adulthood
                </span>
              </div>
            </div>
          </div>

          {/* Adulthood — Standard Double-Ring Square Badge (Navy + Cyan) + 2-Color Dots */}
          <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm relative overflow-hidden flex flex-col">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>

            <div className="flex items-center gap-4 mb-5 pr-2">
              <div className="w-12 h-12 rounded-lg bg-[#0c264d] text-[#2abcd4] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#2abcd4]">
                <Briefcase className="w-6 h-6 text-[#2abcd4]" color="#2abcd4" strokeWidth={2.25} />
              </div>
              <h3 className="text-[#0c264d] font-bold text-lg">Adulthood</h3>
            </div>

            <ImageWithFallback
              src="/images/autism/autism-living-Acrosstab-adulthood.webp"
              alt="Graphic representing adulthood stage"
              className="block mx-auto w-96 max-w-full h-auto mb-5 rounded-lg shadow-sm border border-[#2abcd4]"
            />

            <p className="mb-4 text-xs text-slate-700 leading-relaxed pr-2">
              Autism is a lifelong condition; autistic children become autistic adults.
            </p>

            <div className="space-y-2.5 pr-2">
              <div className="flex items-start gap-2.5">
                <div className="w-2 h-2 rounded-full bg-[#0c264d] mt-1.5 shrink-0"></div>
                <span className="text-xs text-slate-700 leading-relaxed">
                  Navigating higher education and employment<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">4</sup>
                </span>
              </div>
              <div className="flex items-start gap-2.5">
                <div className="w-2 h-2 rounded-full bg-[#2abcd4] mt-1.5 shrink-0"></div>
                <span className="text-xs text-slate-700 leading-relaxed">
                  Relationships: Friendships, romantic partnerships, and family dynamics
                </span>
              </div>
              <div className="flex items-start gap-2.5">
                <div className="w-2 h-2 rounded-full bg-[#0c264d] mt-1.5 shrink-0"></div>
                <span className="text-xs text-slate-700 leading-relaxed">
                  Self-understanding: Late diagnosis often leads to profound self-discovery
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION 2: AGING (Navy #0c264d — Icon-Free 3D Accent Card, Zero Inner Icons/Dots)
      ========================================== */}
      <section className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-4 text-2xl text-center">
          Aging
        </h2>

            <ImageWithFallback
              src="/images/autism/autism-living-Acrosstab-aging.webp"
              alt="Graphic representing aging stage"
              className="block mx-auto w-96 max-w-full h-auto mb-5 rounded-lg shadow-sm border border-[#2abcd4]"
            />
        <p className="text-sm text-slate-700 leading-relaxed text-center mb-6 max-w-3xl mx-auto">
          Research on aging autistic adults is limited but growing:<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup>
        </p>

        {/* Icon-Free 3D Accent Border Card */}
        <div className="max-w-4xl mx-auto bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
          <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]"></div>
          <div className="pl-2 space-y-2.5 text-xs text-slate-700 leading-relaxed">
            <p className="border-b border-gray-100 pb-2">
              Autism doesn&apos;t disappear; core characteristics persist throughout life.
            </p>
            <p className="border-b border-gray-100 pb-2">
              Acceptance and reduced pressure to conform often come with age.
            </p>
            <p>
              Need for autism-informed elder care and support systems across physical, cognitive, and social domains.
            </p>
          </div>
        </div>
      </section>

      {/* BOTTOM BACK BUTTON */}
      <div className="mt-8 mb-12 flex justify-end w-full clear-both">
        <button
          type="button"
          onClick={() => setCurrentArticle?.('autism')}
          className="bg-[#ffd166] hover:bg-[#0c264d] text-[#0c264d] hover:text-white font-normal py-3 px-6 rounded-lg transition-colors duration-200 flex items-center gap-2 whitespace-nowrap shrink-0 shadow-sm"
        >
          <span className="text-xl">←</span>
          All About Autism
        </button>
      </div>

      {/* ===== REFERENCES SECTION ===== */}
      <div className="clear-both mt-16 font-spartan">
        <h3 className="font-bold mb-5 text-xl text-[#0c264d]">References</h3>

        {/* CITED STUDIES: GREEN */}
        <div className="mb-6">
          <h4 className="text-sm uppercase tracking-wider text-[#10b981] font-bold mb-3 border-b border-[#10b981] border-opacity-20 pb-1">
            Cited Studies &amp; Statistics
          </h4>
          <div className="text-xs space-y-3 text-slate-600 leading-relaxed" style={{ textIndent: 0 }}>
            <p>1. Greenberg, R. L., Guzick, A. G., Schneider, S. C., et al. (2023). Depressive symptoms in autistic youth with anxiety disorders. <i>Journal of Developmental &amp; Behavioral Pediatrics</i>.</p>
            <p>2. Khudiakova, V., Russell, E., Sowden-Carvalho, S., &amp; Surtees, A. D. R. (2024). A systematic review and meta-analysis of mental health outcomes associated with camouflaging in autistic people. <i>Research in Autism Spectrum Disorders</i>.</p>
            <p>3. Stringfellow, M. K., Fields, N. L., Lee, K., Anderson, K. A., &amp; Brokaw, E. (2024). Healthy aging and older adults with autism: A scoping review. <i>The Gerontologist</i>.</p>
            <p>4. Koops, I., Duckett, P., &amp; Gerace, A. (2025). Investigating the outcomes and quality of support programs for autistic young adults in higher education: A systematic review. <i>Autism in Adulthood</i>.</p>
            <p>5. Shaw, K. A., Williams, S., Patrick, M. E., et al. (2025). Prevalence and early identification of autism spectrum disorder among children aged 4 and 8 years — Autism and Developmental Disabilities Monitoring Network, 16 sites, United States, 2022. <i>MMWR Surveillance Summaries</i>.</p>
          </div>
        </div>

        {/* BACKGROUND SOURCES: CYAN */}
        <div>
          <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
            Background Sources
          </h4>
          <ul className="list-none text-xs space-y-3 text-slate-600 leading-relaxed p-0 m-0" style={{ textIndent: 0 }}>
            <li>American Psychiatric Association. (2022). <i>Diagnostic and Statistical Manual of Mental Disorders</i> (5th ed., text rev.). American Psychiatric Publishing.</li>
            <li>Conde-Pumpido Zubizarreta, S., Isaksson, J., Faresjö, Å., et al. (2025). The impact of camouflaging autistic traits on psychological and physiological stress: A co-twin control study. <i>Molecular Autism</i>.</li>
            <li>National Institute of Mental Health. (2024). <i>Autism Spectrum Disorder</i>.</li>
          </ul>
        </div>
      </div>
    </article>
  );
}