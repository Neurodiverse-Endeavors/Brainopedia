import type { MouseEvent } from 'react';
import { InfoBox } from '../InfoBox';
import { TableOfContents } from '../TableOfContents';
import { ImageWithFallback } from '../figma/ImageWithFallback';

interface ArticleHyperlexiaProps {
  setCurrentArticle?: (article: string) => void;
}

export function ArticleHyperlexia({ setCurrentArticle }: ArticleHyperlexiaProps) {
  const sections = [
    {
      id: 'overview',
      title: 'Overview',
      onClick: (e: MouseEvent) => {
        e.preventDefault();
        setCurrentArticle?.('hyperlexia-overview');
      }
    },
    {
      id: 'characteristics',
      title: 'Symptoms & Characteristics',
      onClick: (e: MouseEvent) => {
        e.preventDefault();
        setCurrentArticle?.('hyperlexia-symptoms');
      }
    },
    {
      id: 'causes',
      title: 'Causes & Origins',
      onClick: (e: MouseEvent) => {
        e.preventDefault();
        setCurrentArticle?.('hyperlexia-causes');
      }
    },
    {
      id: 'diagnosis',
      title: 'Testing & Diagnosing',
      onClick: (e: MouseEvent) => {
        e.preventDefault();
        setCurrentArticle?.('hyperlexia-diagnosis');
      }
    },
    {
      id: 'support',
      title: 'Support & Management',
      onClick: (e: MouseEvent) => {
        e.preventDefault();
        setCurrentArticle?.('hyperlexia-support');
      }
    },
    {
      id: 'living',
      title: 'Living with Hyperlexia',
      onClick: (e: MouseEvent) => {
        e.preventDefault();
        setCurrentArticle?.('hyperlexia-living');
      }
    },
  ];

  return (
    <article className="max-w-6xl mx-auto font-spartan animate-in fade-in duration-300 w-full min-w-0">
      <h1 className="pb-2 border-b-2 border-[#0c264d] mb-6 text-3xl text-[#0c264d] font-normal">
        Hyperlexia
      </h1>

      {/* INFOBOX FIRST (Top on Mobile, Left on Desktop), INTRO + QUICK LINKS SECOND */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6 items-start">
        <div className="w-full">
          <InfoBox
            title="Hyperlexia"
            image="/images/hyperlexia/hyperlexia-main-infobox.webp"
            data={[
              { label: 'Other names', value: 'Precocious Reading Syndrome' },
              { label: 'Specialty', value: 'Developmental Pediatrics, Speech-Language Pathology' },
              { label: 'Characteristics', value: 'Precocious reading & decoding paired with language comprehension differences' },
              { label: 'Usual onset', value: 'Ages 2–5' },
              { label: 'Duration', value: 'Lifelong, though profiles evolve over time' },
              { label: 'Frequency', value: 'Less than 1% of population' },
            ]}
          />
        </div>

        <div className="space-y-6">
          <p className="text-sm text-slate-700 leading-relaxed">
            <strong className="text-[#0c264d]">Hyperlexia</strong> is a neurodevelopmental profile characterized by spontaneous, advanced reading ability at an unusually early age—often far beyond age-level expectations. This remarkable visual decoding and word-recognition strength is typically paired with distinct support needs in spoken language comprehension and social communication.
          </p>

          <TableOfContents sections={sections} subtitle="QUICK LINKS" variant="navy" />
        </div>
      </div>

      <div className="space-y-8 mt-20 clear-both">
        {/* SECTION: OVERVIEW */}
        <section id="overview" className="bg-white border-2 border-[#2abcd4] rounded-lg p-6 shadow-sm flow-root">
          <ImageWithFallback
            src="/images/hyperlexia/hyperlexia-overview-intro.webp"
            alt="Overview of hyperlexia"
            className="w-56 max-w-full h-auto block mx-auto float-none md:float-right md:ml-6 mb-6 md:mb-4 mt-1 rounded-lg shadow-sm border border-[#2abcd4]"
          />
          <h2 className="text-[#0c264d] font-bold mb-4 text-2xl">Overview</h2>
          <p className="mb-4 text-sm text-slate-700 leading-relaxed">
            Hyperlexia is a relatively rare neurodevelopmental profile—estimated to occur in fewer than 1% of the population—in which children often begin reading spontaneously before age five.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup> Alongside exceptional early decoding and visual pattern memory, hyperlexic learners benefit from intentional support to connect written words with deeper spoken and reading comprehension.
          </p>
          <button
            onClick={(e) => {
              e.preventDefault();
              setCurrentArticle?.('hyperlexia-overview');
            }}
            className="mt-2 px-4 py-2 bg-[#ffd166] text-[#0c264d] rounded hover:bg-[#0c264d] hover:text-white transition-colors font-bold"
          >
            Read more →
          </button>
        </section>

        {/* SECTION: CHARACTERISTICS */}
        <section id="characteristics" className="bg-white border-2 border-[#2abcd4] rounded-lg p-6 shadow-sm flow-root">
          <ImageWithFallback
            src="/images/hyperlexia/hyperlexia-symptoms-intro.webp"
            alt="Symptoms of hyperlexia"
            className="w-56 max-w-full h-auto block mx-auto float-none md:float-right md:ml-6 mb-6 md:mb-4 mt-1 rounded-lg shadow-sm border border-[#2abcd4]"
          />
          <h2 className="text-[#0c264d] font-bold mb-4 text-2xl">Symptoms &amp; Characteristics</h2>
          <p className="mb-4 text-sm text-slate-700 leading-relaxed">
            Hyperlexia is marked by an early, enthusiastic fascination with letters, numbers, and printed patterns that sparks self-taught word recognition. This standout decoding ability typically coexists with differences in processing spoken language, interpreting abstract or figurative meaning, and navigating back-and-forth social conversation.
          </p>
          <button
            onClick={(e) => {
              e.preventDefault();
              setCurrentArticle?.('hyperlexia-symptoms');
            }}
            className="mt-2 px-4 py-2 bg-[#ffd166] text-[#0c264d] rounded hover:bg-[#0c264d] hover:text-white transition-colors font-bold"
          >
            Read more →
          </button>
        </section>

        {/* SECTION: CAUSES */}
        <section id="causes" className="bg-white border-2 border-[#2abcd4] rounded-lg p-6 shadow-sm flow-root">
          <ImageWithFallback
            src="/images/hyperlexia/hyperlexia-causes-intro.webp"
            alt="Causes of hyperlexia"
            className="w-56 max-w-full h-auto block mx-auto float-none md:float-right md:ml-6 mb-6 md:mb-4 mt-1 rounded-lg shadow-sm border border-[#2abcd4]"
          />
          <h2 className="text-[#0c264d] font-bold mb-4 text-2xl">Causes &amp; Origins</h2>
          <p className="mb-4 text-sm text-slate-700 leading-relaxed">
            Functional neuroimaging research indicates that hyperlexia reflects a distinctive brain organization in which visual word-recognition and phonological decoding networks activate exceptionally early.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup> Although hyperlexia frequently co-occurs with autism spectrum disorder (∞), researchers recognize it as a distinct neurodevelopmental phenomenon in its own right.
          </p>
          <button
            onClick={(e) => {
              e.preventDefault();
              setCurrentArticle?.('hyperlexia-causes');
            }}
            className="mt-2 px-4 py-2 bg-[#ffd166] text-[#0c264d] rounded hover:bg-[#0c264d] hover:text-white transition-colors font-bold"
          >
            Read more →
          </button>
        </section>

        {/* SECTION: DIAGNOSIS */}
        <section id="diagnosis" className="bg-white border-2 border-[#2abcd4] rounded-lg p-6 shadow-sm flow-root">
          <ImageWithFallback
            src="/images/hyperlexia/hyperlexia-diagnosis-intro.webp"
            alt="Diagnosing hyperlexia"
            className="w-56 max-w-full h-auto block mx-auto float-none md:float-right md:ml-6 mb-6 md:mb-4 mt-1 rounded-lg shadow-sm border border-[#2abcd4]"
          />
          <h2 className="text-[#0c264d] font-bold mb-4 text-2xl">Testing &amp; Diagnosing</h2>
          <p className="mb-4 text-sm text-slate-700 leading-relaxed">
            Identification is usually carried out by developmental pediatricians or speech-language pathologists between ages two and five when the contrast between early reading and spoken comprehension becomes clear. A thorough assessment maps decoding alongside comprehension skills while screening for co-occurring neurodevelopmental profiles to guide individualized support.
          </p>
          <button
            onClick={(e) => {
              e.preventDefault();
              setCurrentArticle?.('hyperlexia-diagnosis');
            }}
            className="mt-2 px-4 py-2 bg-[#ffd166] text-[#0c264d] rounded hover:bg-[#0c264d] hover:text-white transition-colors font-bold"
          >
            Read more →
          </button>
        </section>

        {/* SECTION: SUPPORT */}
        <section id="support" className="bg-white border-2 border-[#2abcd4] rounded-lg p-6 shadow-sm flow-root">
          <ImageWithFallback
            src="/images/hyperlexia/hyperlexia-support-intro.webp"
            alt="Support for hyperlexia"
            className="w-56 max-w-full h-auto block mx-auto float-none md:float-right md:ml-6 mb-6 md:mb-4 mt-1 rounded-lg shadow-sm border border-[#2abcd4]"
          />
          <h2 className="text-[#0c264d] font-bold mb-4 text-2xl">Support &amp; Management</h2>
          <p className="mb-4 text-sm text-slate-700 leading-relaxed">
            Strengths-based support uses the learner's natural love of written text as a bridge to build spoken vocabulary, comprehension, and social understanding. Effective approaches pair written scripts and visual organizers with explicit comprehension strategies and practical pragmatic-language coaching.
          </p>
          <button
            onClick={(e) => {
              e.preventDefault();
              setCurrentArticle?.('hyperlexia-support');
            }}
            className="mt-2 px-4 py-2 bg-[#ffd166] text-[#0c264d] rounded hover:bg-[#0c264d] hover:text-white transition-colors font-bold"
          >
            Read more →
          </button>
        </section>

        {/* SECTION: LIVING */}
        <section id="living" className="bg-white border-2 border-[#2abcd4] rounded-lg p-6 shadow-sm flow-root">
          <ImageWithFallback
            src="/images/hyperlexia/hyperlexia-living-intro.webp"
            alt="Living with hyperlexia"
            className="w-56 max-w-full h-auto block mx-auto float-none md:float-right md:ml-6 mb-6 md:mb-4 mt-1 rounded-lg shadow-sm border border-[#2abcd4]"
          />
          <h2 className="text-[#0c264d] font-bold mb-4 text-2xl">Living with Hyperlexia</h2>
          <p className="mb-4 text-sm text-slate-700 leading-relaxed">
            With affirming early support and tailored scaffolding, hyperlexic children and adults grow into confident, capable communicators and lifelong learners. Thriving centers on celebrating strong visual memory and print fluency while putting practical comprehension tools and accommodations in place across school and daily life.
          </p>
          <button
            onClick={(e) => {
              e.preventDefault();
              setCurrentArticle?.('hyperlexia-living');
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
            <p>1. Burd, L., &amp; Kerbeshian, J. (1985). Hyperlexia and a variant of hypergraphia. <i>Perceptual and Motor Skills</i>.</p>
            <p>2. Turkeltaub, P. E., Flowers, D. L., Verbalis, A., Miranda, M., Gareau, L., &amp; Eden, G. F. (2004). The neural basis of hyperlexic reading: An fMRI case study. <i>Neuron</i>.</p>
          </div>
        </div>

        {/* BACKGROUND SOURCES: CYAN */}
        <div>
          <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
            Background Sources
          </h4>
          <ul className="list-none text-xs space-y-3 text-slate-600 leading-relaxed p-0 m-0" style={{ textIndent: 0 }}>
            <li>Grigorenko, E. L., Klin, A., &amp; Volkmar, F. (2003). Annotation: Hyperlexia: Disability or superability? <i>Journal of Child Psychology and Psychiatry</i>.</li>
            <li>Nation, K. (1999). Reading skills in hyperlexia: A developmental perspective. <i>Psychological Bulletin</i>.</li>
            <li>Newman, T. M., Macomber, D., Naples, A. J., Babitz, T., Volkmar, F., &amp; Grigorenko, E. L. (2007). Hyperlexia in children with autism spectrum disorders. <i>Journal of Autism and Developmental Disorders</i>.</li>
            <li>Ostrolenk, A., Bao, V. A., Mottron, L., Collignon, O., &amp; Bertone, A. (2019). Hyperlexia: Systematic review, neurocognitive modelling, and outcome. <i>Neuroscience &amp; Biobehavioral Reviews</i>.</li>
          </ul>
        </div>
      </div>
    </article>
  );
}