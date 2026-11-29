import type { MouseEvent } from 'react';
import { InfoBox } from '../InfoBox';
import { TableOfContents } from '../TableOfContents';
import { ImageWithFallback } from '../figma/ImageWithFallback';

interface ArticleGiftednessProps {
  setCurrentArticle?: (article: string) => void;
}

export function ArticleGiftedness({ setCurrentArticle }: ArticleGiftednessProps) {
  const sections = [
    {
      id: 'overview',
      title: 'Overview',
      onClick: (e: MouseEvent) => {
        e.preventDefault();
        setCurrentArticle?.('giftedness-overview');
      }
    },
    {
      id: 'characteristics',
      title: 'Symptoms & Characteristics',
      onClick: (e: MouseEvent) => {
        e.preventDefault();
        setCurrentArticle?.('giftedness-symptoms');
      }
    },
    {
      id: 'causes',
      title: 'Causes & Origins',
      onClick: (e: MouseEvent) => {
        e.preventDefault();
        setCurrentArticle?.('giftedness-causes');
      }
    },
    {
      id: 'diagnosis',
      title: 'Testing & Diagnosing',
      onClick: (e: MouseEvent) => {
        e.preventDefault();
        setCurrentArticle?.('giftedness-diagnosis');
      }
    },
    {
      id: 'support',
      title: 'Support & Management',
      onClick: (e: MouseEvent) => {
        e.preventDefault();
        setCurrentArticle?.('giftedness-support');
      }
    },
    {
      id: 'living',
      title: 'Living with Giftedness',
      onClick: (e: MouseEvent) => {
        e.preventDefault();
        setCurrentArticle?.('giftedness-living');
      }
    },
  ];

  return (
    <article className="max-w-6xl mx-auto font-spartan animate-in fade-in duration-300 w-full min-w-0">
      <h1 className="pb-2 border-b-2 border-[#0c264d] mb-6 text-3xl text-[#0c264d] font-normal">
        Giftedness
      </h1>

      {/* INFOBOX FIRST (Top on Mobile, Left on Desktop), INTRO + QUICK LINKS SECOND */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6 items-start">
        <div className="w-full">
          <InfoBox
            title="Giftedness"
            image="/images/giftedness/giftedness-main-infobox.webp"
            data={[
              { label: 'Other names', value: 'Intellectually gifted, high ability' },
              { label: 'Specialty', value: 'Gifted Education, Psychology' },
              { label: 'Characteristics', value: 'Advanced cognition, heightened intensity, asynchronous development' },
              { label: 'Not the same as', value: 'High achievement or academic compliance' },
              { label: 'Frequency', value: 'Approximately 2–10% depending on definition' },
              { label: 'Identified through', value: 'Cognitive testing, creativity, performance, potential' },
            ]}
          />
        </div>

        <div className="space-y-6">
          <p className="text-sm text-slate-700 leading-relaxed">
            <strong className="text-[#0c264d]">Giftedness</strong> is a distinct neurodevelopmental profile marked by advanced cognitive reasoning, heightened depth of experience, and asynchronous development across domains. Far more than earning high grades, it reflects differences in processing speed, pattern recognition, and emotional intensity that shape how a person experiences and engages with the world.
          </p>

          <TableOfContents sections={sections} subtitle="QUICK LINKS" variant="navy" />
        </div>
      </div>

      <div className="space-y-8 mt-20 clear-both">
        {/* SECTION: OVERVIEW */}
        <section id="overview" className="bg-white border-2 border-[#2abcd4] rounded-lg p-6 shadow-sm flow-root">
          <ImageWithFallback
            src="/images/giftedness/giftedness-overview-intro.webp"
            alt="Overview of giftedness"
            className="w-56 max-w-full h-auto block mx-auto float-none md:float-right md:ml-6 mb-6 md:mb-4 mt-1 rounded-lg shadow-sm border border-[#2abcd4]"
          />
          <h2 className="text-[#0c264d] font-bold mb-4 text-2xl">Overview</h2>
          <p className="mb-4 text-sm text-slate-700 leading-relaxed">
            Giftedness encompasses an estimated 2–10% of the population depending on identification criteria,<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup> with neuroimaging research revealing enhanced neural connectivity and distinct cortical development patterns.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2, 3</sup> Far beyond academic achievement alone, it represents a whole-person neurotype with distinctive cognitive, emotional, social, and existential needs.
          </p>
          <button
            onClick={(e) => {
              e.preventDefault();
              setCurrentArticle?.('giftedness-overview');
            }}
            className="mt-2 px-4 py-2 bg-[#ffd166] text-[#0c264d] rounded hover:bg-[#0c264d] hover:text-white transition-colors font-bold"
          >
            Read more →
          </button>
        </section>

        {/* SECTION: CHARACTERISTICS */}
        <section id="characteristics" className="bg-white border-2 border-[#2abcd4] rounded-lg p-6 shadow-sm flow-root">
          <ImageWithFallback
            src="/images/giftedness/giftedness-symptoms-intro.webp"
            alt="Symptoms of giftedness"
            className="w-56 max-w-full h-auto block mx-auto float-none md:float-right md:ml-6 mb-6 md:mb-4 mt-1 rounded-lg shadow-sm border border-[#2abcd4]"
          />
          <h2 className="text-[#0c264d] font-bold mb-4 text-2xl">Symptoms &amp; Characteristics</h2>
          <p className="mb-4 text-sm text-slate-700 leading-relaxed">
            Gifted thinkers often demonstrate rapid conceptual learning, early abstract reasoning, rich memory, and a deep appetite for complexity. A defining trait is asynchronous development—where intellectual reasoning outpaces chronological age—frequently paired with the heightened sensory, intellectual, and emotional "overexcitabilities" described in Kazimierz Dąbrowski's theory of Positive Disintegration.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">4</sup>
          </p>
          <button
            onClick={(e) => {
              e.preventDefault();
              setCurrentArticle?.('giftedness-symptoms');
            }}
            className="mt-2 px-4 py-2 bg-[#ffd166] text-[#0c264d] rounded hover:bg-[#0c264d] hover:text-white transition-colors font-bold"
          >
            Read more →
          </button>
        </section>

        {/* SECTION: CAUSES */}
        <section id="causes" className="bg-white border-2 border-[#2abcd4] rounded-lg p-6 shadow-sm flow-root">
          <ImageWithFallback
            src="/images/giftedness/giftedness-causes-intro.webp"
            alt="Causes of giftedness"
            className="w-56 max-w-full h-auto block mx-auto float-none md:float-right md:ml-6 mb-6 md:mb-4 mt-1 rounded-lg shadow-sm border border-[#2abcd4]"
          />
          <h2 className="text-[#0c264d] font-bold mb-4 text-2xl">Causes &amp; Origins</h2>
          <p className="mb-4 text-sm text-slate-700 leading-relaxed">
            Giftedness reflects a strongly heritable, natural variation in human neurology present from early life that shapes how the brain integrates complex information and environmental stimuli. Its hallmark cognitive speed and heightened intensities stem from differences in white-matter organization and the neural efficiency hypothesis rather than simple personality traits or behavioral choices.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">5</sup>
          </p>
          <button
            onClick={(e) => {
              e.preventDefault();
              setCurrentArticle?.('giftedness-causes');
            }}
            className="mt-2 px-4 py-2 bg-[#ffd166] text-[#0c264d] rounded hover:bg-[#0c264d] hover:text-white transition-colors font-bold"
          >
            Read more →
          </button>
        </section>

        {/* SECTION: DIAGNOSIS */}
        <section id="diagnosis" className="bg-white border-2 border-[#2abcd4] rounded-lg p-6 shadow-sm flow-root">
          <ImageWithFallback
            src="/images/giftedness/giftedness-diagnosis-intro.webp"
            alt="Diagnosing giftedness"
            className="w-56 max-w-full h-auto block mx-auto float-none md:float-right md:ml-6 mb-6 md:mb-4 mt-1 rounded-lg shadow-sm border border-[#2abcd4]"
          />
          <h2 className="text-[#0c264d] font-bold mb-4 text-2xl">Testing &amp; Diagnosing</h2>
          <p className="mb-4 text-sm text-slate-700 leading-relaxed">
            Identification combines cognitive assessments, domain-specific performance, and creativity measures to recognize underlying reasoning potential rather than classroom grades alone. Culturally responsive, holistic screening is essential because girls, students of color, and twice-exceptional learners are historically overlooked or misidentified by narrow testing criteria.
          </p>
          <button
            onClick={(e) => {
              e.preventDefault();
              setCurrentArticle?.('giftedness-diagnosis');
            }}
            className="mt-2 px-4 py-2 bg-[#ffd166] text-[#0c264d] rounded hover:bg-[#0c264d] hover:text-white transition-colors font-bold"
          >
            Read more →
          </button>
        </section>

        {/* SECTION: SUPPORT */}
        <section id="support" className="bg-white border-2 border-[#2abcd4] rounded-lg p-6 shadow-sm flow-root">
          <ImageWithFallback
            src="/images/giftedness/giftedness-support-intro.webp"
            alt="Support for giftedness"
            className="w-56 max-w-full h-auto block mx-auto float-none md:float-right md:ml-6 mb-6 md:mb-4 mt-1 rounded-lg shadow-sm border border-[#2abcd4]"
          />
          <h2 className="text-[#0c264d] font-bold mb-4 text-2xl">Support &amp; Management</h2>
          <p className="mb-4 text-sm text-slate-700 leading-relaxed">
            Meaningful educational support offers genuine intellectual challenge—such as curriculum compacting, deep inquiry projects, and grouping with intellectual peers—to prevent boredom and disengagement. Equally important is social-emotional guidance that validates intense feelings, fosters healthy perfectionism habits, and nurtures authentic peer belonging.
          </p>
          <button
            onClick={(e) => {
              e.preventDefault();
              setCurrentArticle?.('giftedness-support');
            }}
            className="mt-2 px-4 py-2 bg-[#ffd166] text-[#0c264d] rounded hover:bg-[#0c264d] hover:text-white transition-colors font-bold"
          >
            Read more →
          </button>
        </section>

        {/* SECTION: LIVING */}
        <section id="living" className="bg-white border-2 border-[#2abcd4] rounded-lg p-6 shadow-sm flow-root">
          <ImageWithFallback
            src="/images/giftedness/giftedness-living-intro.webp"
            alt="Living with giftedness"
            className="w-56 max-w-full h-auto block mx-auto float-none md:float-right md:ml-6 mb-6 md:mb-4 mt-1 rounded-lg shadow-sm border border-[#2abcd4]"
          />
          <h2 className="text-[#0c264d] font-bold mb-4 text-2xl">Living with Giftedness</h2>
          <p className="mb-4 text-sm text-slate-700 leading-relaxed">
            Gifted children and adults flourish when they understand their asynchronous profile, embrace their curiosity, and connect with like-minded intellectual communities. With affirming self-awareness, experiences such as multipotentiality, deep empathy, and big-picture questioning become enduring assets across work, creativity, and relationships.
          </p>
          <button
            onClick={(e) => {
              e.preventDefault();
              setCurrentArticle?.('giftedness-living');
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
            <p>1. National Association for Gifted Children. (2019). <i>What Is Giftedness?</i></p>
            <p>2. Geake, J. G., &amp; Hansen, P. C. (2005). Neural correlates of intelligence as revealed by fMRI of fluid analogies. <i>NeuroImage</i>.</p>
            <p>3. Shaw, P., Greenstein, D., Lerch, J., et al. (2006). Intellectual ability and cortical development in children and adolescents. <i>Nature</i>.</p>
            <p>4. Dąbrowski, K. (1964). <i>Positive Disintegration</i>. Little, Brown.</p>
            <p>5. Neubauer, A. C., &amp; Fink, A. (2009). Intelligence and neural efficiency. <i>Neuroscience &amp; Biobehavioral Reviews</i>.</p>
          </div>
        </div>

        {/* BACKGROUND SOURCES: CYAN */}
        <div>
          <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
            Background Sources
          </h4>
          <ul className="list-none text-xs space-y-3 text-slate-600 leading-relaxed p-0 m-0" style={{ textIndent: 0 }}>
            <li>Ford, D. Y. (2013). <i>Recruiting and Retaining Culturally Different Students in Gifted Education</i>. Prufrock Press.</li>
            <li>Neihart, M., Reis, S. M., Robinson, N. M., &amp; Moon, S. M. (Eds.). (2002). <i>The Social and Emotional Development of Gifted Children</i>. Prufrock Press.</li>
            <li>Pfeiffer, S. I. (2015). <i>Essentials of Gifted Assessment</i>. John Wiley &amp; Sons.</li>
            <li>Silverman, L. K. (2013). <i>Giftedness 101</i>. Springer Publishing Company.</li>
            <li>Subotnik, R. F., Olszewski-Kubilius, P., &amp; Worrell, F. C. (2011). Rethinking giftedness and gifted education. <i>Psychological Science in the Public Interest</i>.</li>
            <li>Webb, J. T., Amend, E. R., Webb, N. E., Goerss, J., Beljan, P., &amp; Olenchak, F. R. (2005). <i>Misdiagnosis and Dual Diagnoses of Gifted Children and Adults</i>. Great Potential Press.</li>
            <li>Winner, E. (1996). <i>Gifted Children: Myths and Realities</i>. Basic Books.</li>
          </ul>
        </div>
      </div>
    </article>
  );
}