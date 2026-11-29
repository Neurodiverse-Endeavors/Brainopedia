import type { MouseEvent } from 'react';
import { InfoBox } from '../InfoBox';
import { TableOfContents } from '../TableOfContents';
import { ImageWithFallback } from '../figma/ImageWithFallback';

interface ArticleDyscalculiaProps {
  setCurrentArticle?: (article: string) => void;
}

export function ArticleDyscalculia({ setCurrentArticle }: ArticleDyscalculiaProps) {
  const sections = [
    {
      id: 'overview',
      title: 'Overview',
      onClick: (e: MouseEvent) => {
        e.preventDefault();
        setCurrentArticle?.('dyscalculia-overview');
      }
    },
    {
      id: 'characteristics',
      title: 'Symptoms & Characteristics',
      onClick: (e: MouseEvent) => {
        e.preventDefault();
        setCurrentArticle?.('dyscalculia-symptoms');
      }
    },
    {
      id: 'causes',
      title: 'Causes & Origins',
      onClick: (e: MouseEvent) => {
        e.preventDefault();
        setCurrentArticle?.('dyscalculia-causes');
      }
    },
    {
      id: 'diagnosis',
      title: 'Testing & Diagnosing',
      onClick: (e: MouseEvent) => {
        e.preventDefault();
        setCurrentArticle?.('dyscalculia-diagnosis');
      }
    },
    {
      id: 'support',
      title: 'Support & Management',
      onClick: (e: MouseEvent) => {
        e.preventDefault();
        setCurrentArticle?.('dyscalculia-support');
      }
    },
    {
      id: 'living',
      title: 'Living with Dyscalculia',
      onClick: (e: MouseEvent) => {
        e.preventDefault();
        setCurrentArticle?.('dyscalculia-living');
      }
    },
  ];

  return (
    <article className="max-w-6xl mx-auto font-spartan animate-in fade-in duration-300 w-full min-w-0">
      <h1 className="pb-2 border-b-2 border-[#0c264d] mb-6 text-3xl font-normal text-[#0c264d]">
        Dyscalculia
      </h1>

      {/* INFOBOX FIRST (Top on Mobile, Left on Desktop), INTRO + QUICK LINKS SECOND */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6 items-start">
        <div className="w-full">
          <InfoBox
            title="Dyscalculia"
            image="/images/dyscalculia/dyscalculia-main-infobox.webp"
            data={[
              { label: 'Other names', value: 'Math learning disability, number blindness' },
              { label: 'Specialty', value: 'Educational psychology, Neurology' },
              { label: 'Characteristics', value: 'Number sense differences, calculation & estimation hurdles' },
              { label: 'Usual onset', value: 'Early childhood' },
              { label: 'Duration', value: 'Lifelong' },
              { label: 'Frequency', value: '3–7% of population' },
            ]}
          />
        </div>

        <div className="space-y-6">
          <p className="text-sm text-slate-700 leading-relaxed">
            <strong className="text-[#0c264d]">Dyscalculia</strong> is a specific learning difference that shapes how a person perceives, estimates, and works with numbers and mathematical concepts. Often called "math dyslexia," it reflects distinct differences in number sense and calculation that occur completely independently of overall intelligence or creativity.
          </p>

          <TableOfContents sections={sections} subtitle="QUICK LINKS" variant="navy" />
        </div>
      </div>

      <div className="space-y-8 mt-20 clear-both">
        {/* SECTION: OVERVIEW */}
        <section id="overview" className="bg-white border-2 border-[#2abcd4] rounded-lg p-6 shadow-sm flow-root">
          <ImageWithFallback
            src="/images/dyscalculia/dyscalculia-overview-intro.webp"
            alt="Overview of dyscalculia"
            className="w-56 max-w-full h-auto block mx-auto float-none md:float-right md:ml-6 mb-6 md:mb-4 mt-1 rounded-lg shadow-sm border border-[#2abcd4]"
          />
          <h2 className="text-[#0c264d] font-bold mb-4 text-2xl">Overview</h2>
          <p className="mb-4 text-sm text-slate-700 leading-relaxed">
            Dyscalculia is a brain-based learning difference affecting an estimated 3–7% of the population that specifically shapes how numerical quantities, symbols, and mathematical relationships are processed.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup> Completely unrelated to intelligence, people with dyscalculia frequently bring strong verbal, creative, strategic, or artistic capabilities alongside their distinct math profile.
          </p>
          <button
            onClick={(e) => {
              e.preventDefault();
              setCurrentArticle?.('dyscalculia-overview');
            }}
            className="mt-2 px-4 py-2 bg-[#ffd166] text-[#0c264d] rounded hover:bg-[#0c264d] hover:text-white transition-colors font-bold"
          >
            Read more →
          </button>
        </section>

        {/* SECTION: CHARACTERISTICS */}
        <section id="characteristics" className="bg-white border-2 border-[#2abcd4] rounded-lg p-6 shadow-sm flow-root">
          <ImageWithFallback
            src="/images/dyscalculia/dyscalculia-symptoms-intro.webp"
            alt="Symptoms of dyscalculia"
            className="w-56 max-w-full h-auto block mx-auto float-none md:float-right md:ml-6 mb-6 md:mb-4 mt-1 rounded-lg shadow-sm border border-[#2abcd4]"
          />
          <h2 className="text-[#0c264d] font-bold mb-4 text-2xl">Symptoms &amp; Characteristics</h2>
          <p className="mb-4 text-sm text-slate-700 leading-relaxed">
            Beyond classroom equations, dyscalculia centers on differences in intuitive "number sense"—including estimating quantities, recalling math facts, and working with numerical sequences. In everyday life, these traits can show up when budgeting, measuring recipes, reading analog clocks, or gauging travel time and directions.
          </p>
          <button
            onClick={(e) => {
              e.preventDefault();
              setCurrentArticle?.('dyscalculia-symptoms');
            }}
            className="mt-2 px-4 py-2 bg-[#ffd166] text-[#0c264d] rounded hover:bg-[#0c264d] hover:text-white transition-colors font-bold"
          >
            Read more →
          </button>
        </section>

        {/* SECTION: CAUSES */}
        <section id="causes" className="bg-white border-2 border-[#2abcd4] rounded-lg p-6 shadow-sm flow-root">
          <ImageWithFallback
            src="/images/dyscalculia/dyscalculia-causes-intro.webp"
            alt="Causes of dyscalculia"
            className="w-56 max-w-full h-auto block mx-auto float-none md:float-right md:ml-6 mb-6 md:mb-4 mt-1 rounded-lg shadow-sm border border-[#2abcd4]"
          />
          <h2 className="text-[#0c264d] font-bold mb-4 text-2xl">Causes &amp; Origins</h2>
          <p className="mb-4 text-sm text-slate-700 leading-relaxed">
            Neuroimaging research shows that dyscalculia involves distinct activity and connectivity in numerical-processing regions of the brain, especially the intraparietal sulcus in the parietal lobe.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup> Because these neurological patterns frequently run in families, genetics play a strong role in how the brain intuitively maps and connects quantities.
          </p>
          <button
            onClick={(e) => {
              e.preventDefault();
              setCurrentArticle?.('dyscalculia-causes');
            }}
            className="mt-2 px-4 py-2 bg-[#ffd166] text-[#0c264d] rounded hover:bg-[#0c264d] hover:text-white transition-colors font-bold"
          >
            Read more →
          </button>
        </section>

        {/* SECTION: DIAGNOSIS */}
        <section id="diagnosis" className="bg-white border-2 border-[#2abcd4] rounded-lg p-6 shadow-sm flow-root">
          <ImageWithFallback
            src="/images/dyscalculia/dyscalculia-diagnosis-intro.webp"
            alt="Diagnosing dyscalculia"
            className="w-56 max-w-full h-auto block mx-auto float-none md:float-right md:ml-6 mb-6 md:mb-4 mt-1 rounded-lg shadow-sm border border-[#2abcd4]"
          />
          <h2 className="text-[#0c264d] font-bold mb-4 text-2xl">Testing &amp; Diagnosing</h2>
          <p className="mb-4 text-sm text-slate-700 leading-relaxed">
            Formal identification involves a comprehensive psychoeducational or neuropsychological evaluation measuring number sense, mathematical reasoning, and working memory while ruling out instructional or sensory factors. Because dyscalculia is still less widely recognized than dyslexia, many individuals first gain clarity in adolescence or adulthood when financial or workplace math demands increase.
          </p>
          <button
            onClick={(e) => {
              e.preventDefault();
              setCurrentArticle?.('dyscalculia-diagnosis');
            }}
            className="mt-2 px-4 py-2 bg-[#ffd166] text-[#0c264d] rounded hover:bg-[#0c264d] hover:text-white transition-colors font-bold"
          >
            Read more →
          </button>
        </section>

        {/* SECTION: SUPPORT */}
        <section id="support" className="bg-white border-2 border-[#2abcd4] rounded-lg p-6 shadow-sm flow-root">
          <ImageWithFallback
            src="/images/dyscalculia/dyscalculia-support-intro.webp"
            alt="Support for dyscalculia"
            className="w-56 max-w-full h-auto block mx-auto float-none md:float-right md:ml-6 mb-6 md:mb-4 mt-1 rounded-lg shadow-sm border border-[#2abcd4]"
          />
          <h2 className="text-[#0c264d] font-bold mb-4 text-2xl">Support &amp; Management</h2>
          <p className="mb-4 text-sm text-slate-700 leading-relaxed">
            Effective support pairs explicit, multi-sensory instruction and concrete visual manipulatives with step-by-step problem breakdowns that make abstract quantities tangible. Practical accommodations—such as calculators, formula sheets, extended testing time, and digital budgeting tools—empower learners and adults to focus on higher-level reasoning rather than rote calculation.
          </p>
          <button
            onClick={(e) => {
              e.preventDefault();
              setCurrentArticle?.('dyscalculia-support');
            }}
            className="mt-2 px-4 py-2 bg-[#ffd166] text-[#0c264d] rounded hover:bg-[#0c264d] hover:text-white transition-colors font-bold"
          >
            Read more →
          </button>
        </section>

        {/* SECTION: LIVING */}
        <section id="living" className="bg-white border-2 border-[#2abcd4] rounded-lg p-6 shadow-sm flow-root">
          <ImageWithFallback
            src="/images/dyscalculia/dyscalculia-living-intro.webp"
            alt="Living with dyscalculia"
            className="w-56 max-w-full h-auto block mx-auto float-none md:float-right md:ml-6 mb-6 md:mb-4 mt-1 rounded-lg shadow-sm border border-[#2abcd4]"
          />
          <h2 className="text-[#0c264d] font-bold mb-4 text-2xl">Living with Dyscalculia</h2>
          <p className="mb-4 text-sm text-slate-700 leading-relaxed">
            With self-understanding and modern assistive tools, people with dyscalculia build thriving academic lives and fulfilling careers across diverse fields. Flourishing long-term centers on leaning into personal strengths, using technology to streamline everyday math, and confidently advocating for school or workplace accommodations.
          </p>
          <button
            onClick={(e) => {
              e.preventDefault();
              setCurrentArticle?.('dyscalculia-living');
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
            <p>1. Gross-Tsur, V., Manor, O., &amp; Shalev, R. S. (1996). Developmental dyscalculia: Prevalence and demographic features. <i>Developmental Medicine &amp; Child Neurology</i>.</p>
            <p>2. Butterworth, B., Varma, S., &amp; Laurillard, D. (2011). Dyscalculia: From brain to education. <i>Science</i>.</p>
          </div>
        </div>

        {/* BACKGROUND SOURCES: CYAN */}
        <div>
          <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
            Background Sources
          </h4>
          <ul className="list-none text-xs space-y-3 text-slate-600 leading-relaxed p-0 m-0" style={{ textIndent: 0 }}>
            <li>Dehaene, S. (1997). <i>The Number Sense: How the Mind Creates Mathematics</i>. Oxford University Press.</li>
            <li>Geary, D. C. (2004). Mathematics and learning disabilities. <i>Journal of Learning Disabilities</i>.</li>
            <li>Kaufmann, L., &amp; von Aster, M. (2012). The diagnosis and management of dyscalculia. <i>Deutsches Ärzteblatt International</i>.</li>
            <li>Shalev, R. S. (2004). Developmental dyscalculia. <i>Journal of Child Neurology</i>.</li>
          </ul>
        </div>
      </div>
    </article>
  );
}