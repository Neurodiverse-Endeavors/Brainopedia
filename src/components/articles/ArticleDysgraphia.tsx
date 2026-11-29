import type { MouseEvent } from 'react';
import { InfoBox } from '../InfoBox';
import { TableOfContents } from '../TableOfContents';
import { ImageWithFallback } from '../figma/ImageWithFallback';

interface ArticleDysgraphiaProps {
  setCurrentArticle?: (article: string) => void;
}

export function ArticleDysgraphia({ setCurrentArticle }: ArticleDysgraphiaProps) {
  const sections = [
    {
      id: 'overview',
      title: 'Overview',
      onClick: (e: MouseEvent) => {
        e.preventDefault();
        setCurrentArticle?.('dysgraphia-overview');
      }
    },
    {
      id: 'characteristics',
      title: 'Symptoms & Characteristics',
      onClick: (e: MouseEvent) => {
        e.preventDefault();
        setCurrentArticle?.('dysgraphia-symptoms');
      }
    },
    {
      id: 'causes',
      title: 'Causes & Origins',
      onClick: (e: MouseEvent) => {
        e.preventDefault();
        setCurrentArticle?.('dysgraphia-causes');
      }
    },
    {
      id: 'diagnosis',
      title: 'Testing & Diagnosing',
      onClick: (e: MouseEvent) => {
        e.preventDefault();
        setCurrentArticle?.('dysgraphia-diagnosis');
      }
    },
    {
      id: 'support',
      title: 'Support & Management',
      onClick: (e: MouseEvent) => {
        e.preventDefault();
        setCurrentArticle?.('dysgraphia-support');
      }
    },
    {
      id: 'living',
      title: 'Living with Dysgraphia',
      onClick: (e: MouseEvent) => {
        e.preventDefault();
        setCurrentArticle?.('dysgraphia-living');
      }
    },
  ];

  return (
    <article className="max-w-6xl mx-auto font-spartan animate-in fade-in duration-300 w-full min-w-0">
      <h1 className="pb-2 border-b-2 border-[#0c264d] mb-6 text-3xl font-normal text-[#0c264d]">
        Dysgraphia
      </h1>

      {/* INFOBOX FIRST (Top on Mobile, Left on Desktop), INTRO + QUICK LINKS SECOND */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6 items-start">
        <div className="w-full">
          <InfoBox
            title="Dysgraphia"
            image="/images/dysgraphia/dysgraphia-main-infobox.webp"
            data={[
              { label: 'Other names', value: 'Writing Learning Disorder, Disorder of Written Expression' },
              { label: 'Specialty', value: 'Educational psychology, Occupational therapy' },
              { label: 'Characteristics', value: 'Handwriting mechanics, spelling & written expression differences' },
              { label: 'Usual onset', value: 'Early childhood (often noticed in school)' },
              { label: 'Duration', value: 'Lifelong' },
              { label: 'Frequency', value: '5–20% of population' },
            ]}
          />
        </div>

        <div className="space-y-6">
          <p className="text-sm text-slate-700 leading-relaxed">
            <strong className="text-[#0c264d]">Dysgraphia</strong> is a specific learning difference that affects the physical mechanics of writing and translating thoughts onto paper. It can influence handwriting legibility, writing fluency, spelling, and written organization even when oral language and conceptual reasoning are strong.
          </p>

          <TableOfContents sections={sections} subtitle="QUICK LINKS" variant="navy" />
        </div>
      </div>

      <div className="space-y-8 mt-20 clear-both">
        {/* SECTION: OVERVIEW */}
        <section id="overview" className="bg-white border-2 border-[#2abcd4] rounded-lg p-6 shadow-sm flow-root">
          <ImageWithFallback
            src="/images/dysgraphia/dysgraphia-overview-intro.webp"
            alt="Overview of dysgraphia"
            className="w-56 max-w-full h-auto block mx-auto float-none md:float-right md:ml-6 mb-6 md:mb-4 mt-1 rounded-lg shadow-sm border border-[#2abcd4]"
          />
          <h2 className="text-[#0c264d] font-bold mb-4 text-2xl">Overview</h2>
          <p className="mb-4 text-sm text-slate-700 leading-relaxed">
            Dysgraphia is a neurological learning difference affecting an estimated 5–20% of the population that impacts fine motor handwriting coordination and orthographic coding (holding written letters and words in working memory).<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup> Entirely independent of intelligence, people with dysgraphia often shine in oral storytelling, big-picture reasoning, and creative communication when freed from handwriting bottlenecks.
          </p>
          <button
            onClick={(e) => {
              e.preventDefault();
              setCurrentArticle?.('dysgraphia-overview');
            }}
            className="mt-2 px-4 py-2 bg-[#ffd166] text-[#0c264d] rounded hover:bg-[#0c264d] hover:text-white transition-colors font-bold"
          >
            Read more →
          </button>
        </section>

        {/* SECTION: CHARACTERISTICS */}
        <section id="characteristics" className="bg-white border-2 border-[#2abcd4] rounded-lg p-6 shadow-sm flow-root">
          <ImageWithFallback
            src="/images/dysgraphia/dysgraphia-symptoms-intro.webp"
            alt="Symptoms of dysgraphia"
            className="w-56 max-w-full h-auto block mx-auto float-none md:float-right md:ml-6 mb-6 md:mb-4 mt-1 rounded-lg shadow-sm border border-[#2abcd4]"
          />
          <h2 className="text-[#0c264d] font-bold mb-4 text-2xl">Symptoms &amp; Characteristics</h2>
          <p className="mb-4 text-sm text-slate-700 leading-relaxed">
            Common traits include effortful or inconsistent handwriting, awkward pencil grip, hand fatigue, and slow written output even when spoken ideas flow clearly. Because coordinating physical letter formation consumes heavy cognitive energy, organizing ideas on paper, spelling, and punctuation can feel far more demanding than expressing the exact same thoughts aloud.
          </p>
          <button
            onClick={(e) => {
              e.preventDefault();
              setCurrentArticle?.('dysgraphia-symptoms');
            }}
            className="mt-2 px-4 py-2 bg-[#ffd166] text-[#0c264d] rounded hover:bg-[#0c264d] hover:text-white transition-colors font-bold"
          >
            Read more →
          </button>
        </section>

        {/* SECTION: CAUSES */}
        <section id="causes" className="bg-white border-2 border-[#2abcd4] rounded-lg p-6 shadow-sm flow-root">
          <ImageWithFallback
            src="/images/dysgraphia/dysgraphia-causes-intro.webp"
            alt="Causes of dysgraphia"
            className="w-56 max-w-full h-auto block mx-auto float-none md:float-right md:ml-6 mb-6 md:mb-4 mt-1 rounded-lg shadow-sm border border-[#2abcd4]"
          />
          <h2 className="text-[#0c264d] font-bold mb-4 text-2xl">Causes &amp; Origins</h2>
          <p className="mb-4 text-sm text-slate-700 leading-relaxed">
            Research links dysgraphia to differences in brain networks coordinating language processing, working memory, and fine motor planning—including cerebellar pathways.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup> These neurobiological variations shape how seamlessly the brain translates spoken thoughts into automatic letter-formation movements on the page.
          </p>
          <button
            onClick={(e) => {
              e.preventDefault();
              setCurrentArticle?.('dysgraphia-causes');
            }}
            className="mt-2 px-4 py-2 bg-[#ffd166] text-[#0c264d] rounded hover:bg-[#0c264d] hover:text-white transition-colors font-bold"
          >
            Read more →
          </button>
        </section>

        {/* SECTION: DIAGNOSIS */}
        <section id="diagnosis" className="bg-white border-2 border-[#2abcd4] rounded-lg p-6 shadow-sm flow-root">
          <ImageWithFallback
            src="/images/dysgraphia/dysgraphia-diagnosis-intro.webp"
            alt="Diagnosing dysgraphia"
            className="w-56 max-w-full h-auto block mx-auto float-none md:float-right md:ml-6 mb-6 md:mb-4 mt-1 rounded-lg shadow-sm border border-[#2abcd4]"
          />
          <h2 className="text-[#0c264d] font-bold mb-4 text-2xl">Testing &amp; Diagnosing</h2>
          <p className="mb-4 text-sm text-slate-700 leading-relaxed">
            Dysgraphia is identified through a comprehensive evaluation by an educational psychologist or occupational therapist assessing written expression, fine motor coordination, visual-motor integration, and spelling. Timely identification clarifies the gap between verbal insight and written output, opening the door to supportive interventions before writing fatigue undermines confidence.
          </p>
          <button
            onClick={(e) => {
              e.preventDefault();
              setCurrentArticle?.('dysgraphia-diagnosis');
            }}
            className="mt-2 px-4 py-2 bg-[#ffd166] text-[#0c264d] rounded hover:bg-[#0c264d] hover:text-white transition-colors font-bold"
          >
            Read more →
          </button>
        </section>

        {/* SECTION: SUPPORT */}
        <section id="support" className="bg-white border-2 border-[#2abcd4] rounded-lg p-6 shadow-sm flow-root">
          <ImageWithFallback
            src="/images/dysgraphia/dysgraphia-support-intro.webp"
            alt="Support for dysgraphia"
            className="w-56 max-w-full h-auto block mx-auto float-none md:float-right md:ml-6 mb-6 md:mb-4 mt-1 rounded-lg shadow-sm border border-[#2abcd4]"
          />
          <h2 className="text-[#0c264d] font-bold mb-4 text-2xl">Support &amp; Management</h2>
          <p className="mb-4 text-sm text-slate-700 leading-relaxed">
            Occupational therapy and targeted keyboarding instruction help strengthen motor coordination while reducing physical strain during writing tasks. Accommodations such as extended time, note-taking support, graphic organizers, and speech-to-text software allow learners to express their full knowledge without handwriting acting as a barrier.
          </p>
          <button
            onClick={(e) => {
              e.preventDefault();
              setCurrentArticle?.('dysgraphia-support');
            }}
            className="mt-2 px-4 py-2 bg-[#ffd166] text-[#0c264d] rounded hover:bg-[#0c264d] hover:text-white transition-colors font-bold"
          >
            Read more →
          </button>
        </section>

        {/* SECTION: LIVING */}
        <section id="living" className="bg-white border-2 border-[#2abcd4] rounded-lg p-6 shadow-sm flow-root">
          <ImageWithFallback
            src="/images/dysgraphia/dysgraphia-living-intro.webp"
            alt="Living with dysgraphia"
            className="w-56 max-w-full h-auto block mx-auto float-none md:float-right md:ml-6 mb-6 md:mb-4 mt-1 rounded-lg shadow-sm border border-[#2abcd4]"
          />
          <h2 className="text-[#0c264d] font-bold mb-4 text-2xl">Living with Dysgraphia</h2>
          <p className="mb-4 text-sm text-slate-700 leading-relaxed">
            Modern digital tools have transformed daily life for people with dysgraphia, making it easier than ever to capture complex ideas accurately without physical writing fatigue. Thriving across school and career involves leaning into strong verbal and conceptual abilities, choosing accessible workflows, and practicing confident self-advocacy.
          </p>
          <button
            onClick={(e) => {
              e.preventDefault();
              setCurrentArticle?.('dysgraphia-living');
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
            <p>1. Chung, P. J., Patel, D. R., &amp; Nizami, I. (2020). Disorder of written expression and dysgraphia: Definition, diagnosis, and management. <i>Translational Pediatrics</i>.</p>
            <p>2. Berninger, V. W., &amp; Richards, T. L. (2010). Inter-relationships among behavioral markers, genes, brain, and treatment in dyslexia and dysgraphia. <i>Future Neurology</i>.</p>
          </div>
        </div>

        {/* BACKGROUND SOURCES: CYAN */}
        <div>
          <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
            Background Sources
          </h4>
          <ul className="list-none text-xs space-y-3 text-slate-600 leading-relaxed p-0 m-0" style={{ textIndent: 0 }}>
            <li>Berninger, V. W. (2004). Understanding the 'graphia' in developmental dysgraphia: A developmental neuropsychological perspective for disorders in producing written language. <i>The Handbook of Learning Disabilities</i>.</li>
            <li>Graham, S., &amp; Weintraub, N. (1996). A review of handwriting research: Progress and prospects from 1980 to 1994. <i>Educational Psychology Review</i>.</li>
            <li>MacArthur, C. A. (2009). Reflections on research on writing and technology for struggling writers. <i>Learning Disabilities Research &amp; Practice</i>.</li>
            <li>Rosenblum, S., Weiss, P. L., &amp; Parush, S. (2003). Product and process evaluation of handwriting difficulties. <i>Educational Psychology Review</i>.</li>
          </ul>
        </div>
      </div>
    </article>
  );
}