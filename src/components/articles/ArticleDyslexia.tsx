import type { MouseEvent } from 'react';
import { InfoBox } from '../InfoBox';
import { TableOfContents } from '../TableOfContents';
import { ImageWithFallback } from '../figma/ImageWithFallback';

interface ArticleDyslexiaProps {
  setCurrentArticle?: (article: string) => void;
}

export function ArticleDyslexia({ setCurrentArticle }: ArticleDyslexiaProps) {
  const sections = [
    {
      id: 'overview',
      title: 'Overview',
      onClick: (e: MouseEvent) => {
        e.preventDefault();
        setCurrentArticle?.('dyslexia-overview');
      }
    },
    {
      id: 'characteristics',
      title: 'Symptoms & Characteristics',
      onClick: (e: MouseEvent) => {
        e.preventDefault();
        setCurrentArticle?.('dyslexia-symptoms-core');
      }
    },
    {
      id: 'causes',
      title: 'Causes & Origins',
      onClick: (e: MouseEvent) => {
        e.preventDefault();
        setCurrentArticle?.('dyslexia-causes-brain');
      }
    },
    {
      id: 'diagnosis',
      title: 'Testing & Diagnosing',
      onClick: (e: MouseEvent) => {
        e.preventDefault();
        setCurrentArticle?.('dyslexia-diagnosis-overview');
      }
    },
    {
      id: 'support',
      title: 'Support & Management',
      onClick: (e: MouseEvent) => {
        e.preventDefault();
        setCurrentArticle?.('dyslexia-support-interventions');
      }
    },
    {
      id: 'living',
      title: 'Living with Dyslexia',
      onClick: (e: MouseEvent) => {
        e.preventDefault();
        setCurrentArticle?.('dyslexia-living');
      }
    },
  ];

  return (
    <article className="max-w-6xl mx-auto font-spartan animate-in fade-in duration-300 w-full min-w-0">
      <h1 className="pb-2 border-b-2 border-[#0c264d] mb-6 text-3xl text-[#0c264d] font-normal">
        Dyslexia
      </h1>

      {/* INFOBOX FIRST (Top on Mobile, Left on Desktop), INTRO + QUICK LINKS SECOND */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6 items-start">
        <div className="w-full">
          <InfoBox
            title="Dyslexia"
            image="/images/dyslexia/dyslexia-main-infobox.webp"
            data={[
              { label: 'Other names', value: 'Reading disorder, specific learning disorder with impairment in reading' },
              { label: 'Specialty', value: 'Educational psychology, Neurology' },
              { label: 'Characteristics', value: 'Decoding & spelling differences, slower reading fluency, big-picture reasoning' },
              { label: 'Usual onset', value: 'Early childhood (often noticed in school)' },
              { label: 'Duration', value: 'Lifelong' },
              { label: 'Frequency', value: '5–20% of population' },
            ]}
          />
        </div>

        <div className="space-y-6">
          <p className="text-sm text-slate-700 leading-relaxed">
            <strong className="text-[#0c264d]">Dyslexia</strong> is a specific learning difference that shapes reading and written language processing, particularly fluent word recognition, decoding, and spelling. These phonological processing differences occur independently of overall intelligence and frequently coexist with strong spatial, narrative, and big-picture reasoning.
          </p>

          <TableOfContents sections={sections} subtitle="QUICK LINKS" variant="navy" />
        </div>
      </div>

      <div className="space-y-8 mt-20 clear-both">
        {/* SECTION: OVERVIEW */}
        <section id="overview" className="bg-white border-2 border-[#2abcd4] rounded-lg p-6 shadow-sm flow-root">
          <ImageWithFallback
            src="/images/dyslexia/dyslexia-main-overview.webp"
            alt="Overview of dyslexia"
            className="w-56 max-w-full h-auto block mx-auto float-none md:float-right md:ml-6 mb-6 md:mb-4 mt-1 rounded-lg shadow-sm border border-[#2abcd4]"
          />
          <h2 className="text-[#0c264d] font-bold mb-4 text-2xl">Overview</h2>
          <p className="mb-4 text-sm text-slate-700 leading-relaxed">
            Dyslexia is the most common specific learning difference, accounting for roughly 80–90% of identified learning disabilities and affecting up to 20% of the population.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup> Because dyslexic thinkers often excel in holistic problem-solving, narrative reasoning, and 3D spatial visualization, this neurotype pairs distinct decoding hurdles with notable cognitive strengths.
          </p>
          <button
            onClick={(e) => {
              e.preventDefault();
              setCurrentArticle?.('dyslexia-overview');
            }}
            className="mt-2 px-4 py-2 bg-[#ffd166] text-[#0c264d] rounded hover:bg-[#0c264d] hover:text-white transition-colors font-bold"
          >
            Read more →
          </button>
        </section>

        {/* SECTION: CHARACTERISTICS */}
        <section id="characteristics" className="bg-white border-2 border-[#2abcd4] rounded-lg p-6 shadow-sm flow-root">
          <ImageWithFallback
            src="/images/dyslexia/dyslexia-main-symptoms.webp"
            alt="Symptoms of dyslexia"
            className="w-56 max-w-full h-auto block mx-auto float-none md:float-right md:ml-6 mb-6 md:mb-4 mt-1 rounded-lg shadow-sm border border-[#2abcd4]"
          />
          <h2 className="text-[#0c264d] font-bold mb-4 text-2xl">Symptoms &amp; Characteristics</h2>
          <p className="mb-4 text-sm text-slate-700 leading-relaxed">
            Core characteristics center on phonological awareness, rapid naming, and verbal working memory, which can make print decoding effortful and spelling inconsistent. The day-to-day visibility of these traits spans a wide spectrum and shifts across age as reading volume, speed expectations, and compensatory strategies evolve.
          </p>
          <button
            onClick={(e) => {
              e.preventDefault();
              setCurrentArticle?.('dyslexia-symptoms-core');
            }}
            className="mt-2 px-4 py-2 bg-[#ffd166] text-[#0c264d] rounded hover:bg-[#0c264d] hover:text-white transition-colors font-bold"
          >
            Read more →
          </button>
        </section>

        {/* SECTION: CAUSES */}
        <section id="causes" className="bg-white border-2 border-[#2abcd4] rounded-lg p-6 shadow-sm flow-root">
          <ImageWithFallback
            src="/images/dyslexia/dyslexia-main-causes.webp"
            alt="Causes of dyslexia"
            className="w-56 max-w-full h-auto block mx-auto float-none md:float-right md:ml-6 mb-6 md:mb-4 mt-1 rounded-lg shadow-sm border border-[#2abcd4]"
          />
          <h2 className="text-[#0c264d] font-bold mb-4 text-2xl">Causes &amp; Origins</h2>
          <p className="mb-4 text-sm text-slate-700 leading-relaxed">
            Dyslexia runs strongly in families, with twin and genetic studies estimating heritability between 40% and 60%.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup> Functional neuroimaging confirms a brain-based difference in left-hemisphere phonological reading networks alongside compensatory activation across right-hemisphere and frontal pathways.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup>
          </p>
          <button
            onClick={(e) => {
              e.preventDefault();
              setCurrentArticle?.('dyslexia-causes-brain');
            }}
            className="mt-2 px-4 py-2 bg-[#ffd166] text-[#0c264d] rounded hover:bg-[#0c264d] hover:text-white transition-colors font-bold"
          >
            Read more →
          </button>
        </section>

        {/* SECTION: DIAGNOSIS */}
        <section id="diagnosis" className="bg-white border-2 border-[#2abcd4] rounded-lg p-6 shadow-sm flow-root">
          <ImageWithFallback
            src="/images/dyslexia/dyslexia-main-diagnosis.webp"
            alt="Diagnosing dyslexia"
            className="w-56 max-w-full h-auto block mx-auto float-none md:float-right md:ml-6 mb-6 md:mb-4 mt-1 rounded-lg shadow-sm border border-[#2abcd4]"
          />
          <h2 className="text-[#0c264d] font-bold mb-4 text-2xl">Testing &amp; Diagnosing</h2>
          <p className="mb-4 text-sm text-slate-700 leading-relaxed">
            Formal identification relies on a comprehensive psychoeducational evaluation assessing phonological processing, decoding accuracy, reading fluency, and oral language comprehension. Accurate assessment rules out sensory or instructional gaps and unlocks targeted literacy instruction and formal school or workplace accommodations.
          </p>
          <button
            onClick={(e) => {
              e.preventDefault();
              setCurrentArticle?.('dyslexia-diagnosis-overview');
            }}
            className="mt-2 px-4 py-2 bg-[#ffd166] text-[#0c264d] rounded hover:bg-[#0c264d] hover:text-white transition-colors font-bold"
          >
            Read more →
          </button>
        </section>

        {/* SECTION: SUPPORT */}
        <section id="support" className="bg-white border-2 border-[#2abcd4] rounded-lg p-6 shadow-sm flow-root">
          <ImageWithFallback
            src="/images/dyslexia/dyslexia-main-support.webp"
            alt="Support for dyslexia"
            className="w-56 max-w-full h-auto block mx-auto float-none md:float-right md:ml-6 mb-6 md:mb-4 mt-1 rounded-lg shadow-sm border border-[#2abcd4]"
          />
          <h2 className="text-[#0c264d] font-bold mb-4 text-2xl">Support &amp; Management</h2>
          <p className="mb-4 text-sm text-slate-700 leading-relaxed">
            Evidence-based Structured Literacy—explicit, systematic, and cumulative instruction in phonology, sound-symbol mapping, and morphology—is the gold-standard reading intervention.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">4</sup> Pairing direct instruction with assistive tools like text-to-speech, audiobooks, and extended time ensures learners can express their full knowledge without being bottlenecked by print speed.
          </p>
          <button
            onClick={(e) => {
              e.preventDefault();
              setCurrentArticle?.('dyslexia-support-interventions');
            }}
            className="mt-2 px-4 py-2 bg-[#ffd166] text-[#0c264d] rounded hover:bg-[#0c264d] hover:text-white transition-colors font-bold"
          >
            Read more →
          </button>
        </section>

        {/* SECTION: LIVING */}
        <section id="living" className="bg-white border-2 border-[#2abcd4] rounded-lg p-6 shadow-sm flow-root">
          <ImageWithFallback
            src="/images/dyslexia/dyslexia-main-living.webp"
            alt="Living with dyslexia"
            className="w-56 max-w-full h-auto block mx-auto float-none md:float-right md:ml-6 mb-6 md:mb-4 mt-1 rounded-lg shadow-sm border border-[#2abcd4]"
          />
          <h2 className="text-[#0c264d] font-bold mb-4 text-2xl">Living with Dyslexia</h2>
          <p className="mb-4 text-sm text-slate-700 leading-relaxed">
            Thriving across school, work, and daily life grows from self-understanding, accessible technology, and confident self-advocacy. Dyslexic thinkers frequently excel in architecture, design, engineering, storytelling, and entrepreneurship, demonstrating the lasting value of interconnected, big-picture reasoning.
          </p>
          <button
            onClick={(e) => {
              e.preventDefault();
              setCurrentArticle?.('dyslexia-living');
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
            <p>1. Shaywitz, S. E. (1998). Dyslexia. <i>New England Journal of Medicine</i>.</p>
            <p>2. Peterson, R. L., &amp; Pennington, B. F. (2015). Developmental dyslexia. <i>The Lancet</i>.</p>
            <p>3. Shaywitz, B. A., Shaywitz, S. E., Pugh, K. R., et al. (2002). Disruption of posterior brain systems for reading in children with developmental dyslexia. <i>Biological Psychiatry</i>.</p>
            <p>4. Moats, L. C. (2020). <i>Speech to Print: Language Essentials for Teachers</i> (3rd ed.). Paul H. Brookes Publishing.</p>
          </div>
        </div>

        {/* BACKGROUND SOURCES: CYAN */}
        <div>
          <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
            Background Sources
          </h4>
          <ul className="list-none text-xs space-y-3 text-slate-600 leading-relaxed p-0 m-0" style={{ textIndent: 0 }}>
            <li>Eide, B. L., &amp; Eide, F. F. (2011). <i>The Dyslexic Advantage: Unlocking the Hidden Potential of the Dyslexic Brain</i>. Hudson Street Press.</li>
            <li>International Dyslexia Association. (2002). <i>Definition of Dyslexia</i>.</li>
            <li>Norton, E. S., Beach, S. D., &amp; Gabrieli, J. D. (2015). Neurobiology of dyslexia. <i>Current Opinion in Neurobiology</i>.</li>
            <li>Wolf, M. (2007). <i>Proust and the Squid: The Story and Science of the Reading Brain</i>. Harper Perennial.</li>
          </ul>
        </div>
      </div>
    </article>
  );
}