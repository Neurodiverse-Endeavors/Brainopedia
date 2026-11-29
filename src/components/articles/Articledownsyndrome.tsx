import type { MouseEvent } from 'react';
import { InfoBox } from '../InfoBox';
import { TableOfContents } from '../TableOfContents';
import { ImageWithFallback } from '../figma/ImageWithFallback';

interface ArticledownsyndromeProps {
  setCurrentArticle?: (article: string) => void;
}

export function Articledownsyndrome({ setCurrentArticle }: ArticledownsyndromeProps) {
  const sections = [
    {
      id: 'overview',
      title: 'Overview',
      onClick: (e: MouseEvent) => {
        e.preventDefault();
        setCurrentArticle?.('downsyndrome-overview');
      }
    },
    {
      id: 'characteristics',
      title: 'Symptoms & Characteristics',
      onClick: (e: MouseEvent) => {
        e.preventDefault();
        setCurrentArticle?.('downsyndrome-symptoms');
      }
    },
    {
      id: 'causes',
      title: 'Causes & Origins',
      onClick: (e: MouseEvent) => {
        e.preventDefault();
        setCurrentArticle?.('downsyndrome-causes');
      }
    },
    {
      id: 'diagnosis',
      title: 'Testing & Diagnosing',
      onClick: (e: MouseEvent) => {
        e.preventDefault();
        setCurrentArticle?.('downsyndrome-diagnosis');
      }
    },
    {
      id: 'support',
      title: 'Support & Management',
      onClick: (e: MouseEvent) => {
        e.preventDefault();
        setCurrentArticle?.('downsyndrome-support');
      }
    },
    {
      id: 'living',
      title: 'Living with Down Syndrome',
      onClick: (e: MouseEvent) => {
        e.preventDefault();
        setCurrentArticle?.('downsyndrome-living');
      }
    },
  ];

  return (
    <article className="max-w-6xl mx-auto font-spartan animate-in fade-in duration-300 w-full min-w-0">
      <h1 className="pb-2 border-b-2 border-[#0c264d] mb-6 text-3xl text-[#0c264d] font-normal">
        Down Syndrome
      </h1>

      {/* INFOBOX FIRST (Top on Mobile, Left on Desktop), INTRO + QUICK LINKS SECOND */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6 items-start">
        <div className="w-full">
          <InfoBox
            title="Down Syndrome"
            image="/images/downsyndrome/downsyndrome-main-infobox.webp"
            data={[
              { label: 'Other names', value: 'Trisomy 21' },
              { label: 'Specialty', value: 'Medical Genetics, Developmental Medicine' },
              { label: 'Cause', value: 'Extra copy of chromosome 21' },
              { label: 'Identified', value: 'Prenatal screening/testing or at birth' },
              { label: 'Duration', value: 'Lifelong' },
              { label: 'Frequency', value: 'Approximately 1 in 640 births (US)' },
            ]}
          />
        </div>

        <div className="space-y-6">
          <p className="text-sm text-slate-700 leading-relaxed">
            <strong className="text-[#0c264d]">Down syndrome</strong> (also known as Trisomy 21) is a naturally occurring chromosomal variation caused by the presence of an extra copy of chromosome 21. Occurring across all racial, cultural, and socioeconomic groups, it shapes a distinctive neurocognitive profile—often highlighted by visual learning strengths and deep social warmth—alongside specific preventative healthcare considerations.
          </p>

          <TableOfContents sections={sections} subtitle="QUICK LINKS" variant="navy" />
        </div>
      </div>

      <div className="space-y-8 mt-20 clear-both">
        {/* SECTION: OVERVIEW */}
        <section id="overview" className="bg-white border-2 border-[#2abcd4] rounded-lg p-6 shadow-sm flow-root">
          <ImageWithFallback
            src="/images/downsyndrome/downsyndrome-overview-intro.webp"
            alt="Chromosomes and genetics - understanding Down syndrome"
            className="w-56 max-w-full h-auto block mx-auto float-none md:float-right md:ml-6 mb-6 md:mb-4 mt-1 rounded-lg shadow-sm border border-[#2abcd4]"
          />
          <h2 className="text-[#0c264d] font-bold mb-4 text-2xl">Overview</h2>
          <p className="mb-4 text-sm text-slate-700 leading-relaxed">
            Down syndrome is a naturally occurring chromosomal variation affecting approximately 1 in 640 babies born in the United States, shaping a distinctive neurocognitive profile and characteristic physical features.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup> With advances in proactive healthcare and community inclusion, people with Down syndrome now enjoy an average life expectancy exceeding 60 years and participate actively across schools, workplaces, and civic life.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup>
          </p>
          <button
            onClick={(e) => {
              e.preventDefault();
              setCurrentArticle?.('downsyndrome-overview');
            }}
            className="mt-2 px-4 py-2 bg-[#ffd166] text-[#0c264d] rounded hover:bg-[#0c264d] hover:text-white transition-colors font-bold"
          >
            Read more →
          </button>
        </section>

        {/* SECTION: CHARACTERISTICS */}
        <section id="characteristics" className="bg-white border-2 border-[#2abcd4] rounded-lg p-6 shadow-sm flow-root">
          <ImageWithFallback
            src="/images/downsyndrome/downsyndrome-symptoms-intro.webp"
            alt="Visual learning and education - cognitive strengths in Down syndrome"
            className="w-56 max-w-full h-auto block mx-auto float-none md:float-right md:ml-6 mb-6 md:mb-4 mt-1 rounded-lg shadow-sm border border-[#2abcd4]"
          />
          <h2 className="text-[#0c264d] font-bold mb-4 text-2xl">Symptoms &amp; Characteristics</h2>
          <p className="mb-4 text-sm text-slate-700 leading-relaxed">
            Many people with Down syndrome bring standout strengths in visual-spatial learning, imitation, long-term memory for faces, and warm social-emotional awareness. While low muscle tone and expressive speech delays are common early on, tailored therapies and visual communication tools help individuals share their ideas clearly and confidently.
          </p>
          <button
            onClick={(e) => {
              e.preventDefault();
              setCurrentArticle?.('downsyndrome-symptoms');
            }}
            className="mt-2 px-4 py-2 bg-[#ffd166] text-[#0c264d] rounded hover:bg-[#0c264d] hover:text-white transition-colors font-bold"
          >
            Read more →
          </button>
        </section>

        {/* SECTION: CAUSES */}
        <section id="causes" className="bg-white border-2 border-[#2abcd4] rounded-lg p-6 shadow-sm flow-root">
          <ImageWithFallback
            src="/images/downsyndrome/downsyndrome-causes-intro.webp"
            alt="Chromosome 21 - genetic basis of Down syndrome"
            className="w-56 max-w-full h-auto block mx-auto float-none md:float-right md:ml-6 mb-6 md:mb-4 mt-1 rounded-lg shadow-sm border border-[#2abcd4]"
          />
          <h2 className="text-[#0c264d] font-bold mb-4 text-2xl">Causes &amp; Origins</h2>
          <p className="mb-4 text-sm text-slate-700 leading-relaxed">
            Down syndrome occurs when an extra copy of chromosome 21 is present, with approximately 95% of cases arising from spontaneous Trisomy 21 during early cell division rather than inherited genetic traits.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1, 3</sup> This additional genetic material shapes physical and neurological development across the lifespan, producing a wide spectrum of individual personalities, abilities, and health profiles.
          </p>
          <button
            onClick={(e) => {
              e.preventDefault();
              setCurrentArticle?.('downsyndrome-causes');
            }}
            className="mt-2 px-4 py-2 bg-[#ffd166] text-[#0c264d] rounded hover:bg-[#0c264d] hover:text-white transition-colors font-bold"
          >
            Read more →
          </button>
        </section>

        {/* SECTION: DIAGNOSIS */}
        <section id="diagnosis" className="bg-white border-2 border-[#2abcd4] rounded-lg p-6 shadow-sm flow-root">
          <ImageWithFallback
            src="/images/downsyndrome/downsyndrome-diagnosis-intro.webp"
            alt="Genetic testing - diagnosing Down syndrome"
            className="w-56 max-w-full h-auto block mx-auto float-none md:float-right md:ml-6 mb-6 md:mb-4 mt-1 rounded-lg shadow-sm border border-[#2abcd4]"
          />
          <h2 className="text-[#0c264d] font-bold mb-4 text-2xl">Testing &amp; Diagnosing</h2>
          <p className="mb-4 text-sm text-slate-700 leading-relaxed">
            Down syndrome may be identified prenatally through non-invasive screening blood tests followed by diagnostic procedures such as amniocentesis, or confirmed shortly after birth through chromosomal karyotype testing. Early, compassionate identification connects families promptly with early intervention therapies, specialized pediatric care guidelines, and welcoming peer support communities.
          </p>
          <button
            onClick={(e) => {
              e.preventDefault();
              setCurrentArticle?.('downsyndrome-diagnosis');
            }}
            className="mt-2 px-4 py-2 bg-[#ffd166] text-[#0c264d] rounded hover:bg-[#0c264d] hover:text-white transition-colors font-bold"
          >
            Read more →
          </button>
        </section>

        {/* SECTION: SUPPORT */}
        <section id="support" className="bg-white border-2 border-[#2abcd4] rounded-lg p-6 shadow-sm flow-root">
          <ImageWithFallback
            src="/images/downsyndrome/downsyndrome-support-intro.webp"
            alt="Healthcare and wellness - supporting individuals with Down syndrome"
            className="w-56 max-w-full h-auto block mx-auto float-none md:float-right md:ml-6 mb-6 md:mb-4 mt-1 rounded-lg shadow-sm border border-[#2abcd4]"
          />
          <h2 className="text-[#0c264d] font-bold mb-4 text-2xl">Support &amp; Management</h2>
          <p className="mb-4 text-sm text-slate-700 leading-relaxed">
            Effective support builds directly on visual learning strengths through inclusive classrooms, early speech and physical therapies, and targeted literacy instruction. Holistic lifelong care pairs proactive medical screening with competitive integrated employment pathways and supported decision-making frameworks that protect personal autonomy.
          </p>
          <button
            onClick={(e) => {
              e.preventDefault();
              setCurrentArticle?.('downsyndrome-support');
            }}
            className="mt-2 px-4 py-2 bg-[#ffd166] text-[#0c264d] rounded hover:bg-[#0c264d] hover:text-white transition-colors font-bold"
          >
            Read more →
          </button>
        </section>

        {/* SECTION: LIVING */}
        <section id="living" className="bg-white border-2 border-[#2abcd4] rounded-lg p-6 shadow-sm flow-root">
          <ImageWithFallback
            src="/images/downsyndrome/downsyndrome-living-intro.webp"
            alt="Community inclusion - living with Down syndrome"
            className="w-56 max-w-full h-auto block mx-auto float-none md:float-right md:ml-6 mb-6 md:mb-4 mt-1 rounded-lg shadow-sm border border-[#2abcd4]"
          />
          <h2 className="text-[#0c264d] font-bold mb-4 text-2xl">Living with Down Syndrome</h2>
          <p className="mb-4 text-sm text-slate-700 leading-relaxed">
            People with Down syndrome lead rich, purposeful lives—pursuing higher education, creative arts, competitive careers, semi-independent living, and lasting friendships and romantic partnerships. Self-advocates and families continue dismantling outdated stereotypes, demonstrating that every individual is defined by their aspirations, talents, and relationships rather than a chromosome count.
          </p>
          <button
            onClick={(e) => {
              e.preventDefault();
              setCurrentArticle?.('downsyndrome-living');
            }}
            className="mt-2 px-4 py-2 bg-[#ffd166] text-[#0c264d] rounded hover:bg-[#0c264d] hover:text-white transition-colors font-bold"
          >
            Read more →
          </button>
        </section>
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
            <p>1. Centers for Disease Control and Prevention. (2024). <i>About Down Syndrome &amp; Living with Down Syndrome</i>. U.S. Department of Health and Human Services.</p>
            <p>2. Bull, M. J., &amp; Committee on Genetics. (2011). Health supervision for children with Down syndrome. <i>Pediatrics</i>.</p>
            <p>3. Sherman, S. L., Allen, E. G., Bean, L. H., &amp; Freeman, S. B. (2007). Epidemiology of Down syndrome. <i>Mental Retardation and Developmental Disabilities Research Reviews</i>.</p>
          </div>
        </div>

        {/* BACKGROUND SOURCES: CYAN */}
        <div>
          <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
            Background Sources
          </h4>
          <ul className="list-none text-xs space-y-3 text-slate-600 leading-relaxed p-0 m-0" style={{ textIndent: 0 }}>
            <li>Antonarakis, S. E., Lyle, R., Dermitzakis, E. T., Reymond, A., &amp; Deutsch, S. (2004). Chromosome 21 and Down syndrome: From genomics to pathophysiology. <i>Nature Reviews Genetics</i>.</li>
            <li>Burgoyne, K., Duff, F. J., Clarke, P. J., Smith, G., Buckley, S. J., Snowling, M. J., &amp; Hulme, C. (2012). Efficacy of a reading and language intervention for children with Down syndrome: A randomized controlled trial. <i>Journal of Child Psychology and Psychiatry</i>.</li>
            <li>Chapman, R. S., &amp; Hesketh, L. J. (2000). Behavioral phenotype of individuals with Down syndrome. <i>Mental Retardation and Developmental Disabilities Research Reviews</i>.</li>
            <li>Down, J. L. (1866). Observations on an ethnic classification of idiots. <i>London Hospital Reports</i>.</li>
            <li>Lejeune, J., Gautier, M., &amp; Turpin, R. (1959). Study of somatic chromosomes from 9 mongoloid children. <i>Comptes Rendus Hebdomadaires des Séances de l'Académie des Sciences</i>.</li>
            <li>Mai, C. T., Isenburg, J. L., Canfield, M. A., et al. (2019). National population-based estimates for major birth defects, 2010–2014. <i>Birth Defects Research</i>.</li>
            <li>National Down Syndrome Society (NDSS). (n.d.). <i>Down Syndrome Fact Sheet</i>.</li>
            <li>Parker, S. E., Mai, C. T., Canfield, M. A., et al. (2010). Updated national birth prevalence estimates for selected birth defects in the United States, 2004–2006. <i>Birth Defects Research Part A: Clinical and Molecular Teratology</i>.</li>
            <li>Skotko, B. G., Levine, S. P., &amp; Goldstein, R. (2011). Having a son or daughter with Down syndrome: Perspectives from mothers and fathers. <i>American Journal of Medical Genetics Part A</i>.</li>
          </ul>
        </div>
      </div>
    </article>
  );
}