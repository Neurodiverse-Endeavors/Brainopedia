import type { MouseEvent } from 'react';
import { InfoBox } from '../InfoBox';
import { TableOfContents } from '../TableOfContents';
import { ImageWithFallback } from '../figma/ImageWithFallback';

interface ArticleDLDProps {
  setCurrentArticle?: (article: string) => void;
}

export function ArticleDLD({ setCurrentArticle }: ArticleDLDProps) {
  const sections = [
    {
      id: 'overview',
      title: 'Overview',
      onClick: (e: MouseEvent) => {
        e.preventDefault();
        setCurrentArticle?.('dld-overview');
      }
    },
    {
      id: 'characteristics',
      title: 'Symptoms & Characteristics',
      onClick: (e: MouseEvent) => {
        e.preventDefault();
        setCurrentArticle?.('dld-symptoms');
      }
    },
    {
      id: 'causes',
      title: 'Causes & Origins',
      onClick: (e: MouseEvent) => {
        e.preventDefault();
        setCurrentArticle?.('dld-causes');
      }
    },
    {
      id: 'diagnosis',
      title: 'Testing & Diagnosing',
      onClick: (e: MouseEvent) => {
        e.preventDefault();
        setCurrentArticle?.('dld-diagnosis');
      }
    },
    {
      id: 'support',
      title: 'Support & Management',
      onClick: (e: MouseEvent) => {
        e.preventDefault();
        setCurrentArticle?.('dld-support');
      }
    },
    {
      id: 'living',
      title: 'Living with DLD',
      onClick: (e: MouseEvent) => {
        e.preventDefault();
        setCurrentArticle?.('dld-living');
      }
    },
  ];

  return (
    <article className="max-w-6xl mx-auto font-spartan animate-in fade-in duration-300 w-full min-w-0">
      <h1 className="pb-2 border-b-2 border-[#0c264d] mb-6 text-3xl text-[#0c264d] font-normal">
        Developmental Language Disorder (DLD)
      </h1>

      {/* INFOBOX FIRST (Top on Mobile, Left on Desktop), INTRO + QUICK LINKS SECOND */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6 items-start">
        <div className="w-full">
          <InfoBox
            title="Developmental Language Disorder"
            image="/images/dld/dld-main-infobox.webp"
            data={[
              { label: 'Other names', value: 'DLD, formerly Specific Language Impairment (SLI)' },
              { label: 'Specialty', value: 'Speech-Language Pathology' },
              { label: 'Characteristics', value: 'Persistent spoken and written language-processing differences' },
              { label: 'Not caused by', value: 'Hearing loss, autism (∞), intellectual disability' },
              { label: 'Frequency', value: 'Approximately 7–10% of children' },
              { label: 'Duration', value: 'Lifelong, though presentations evolve' },
            ]}
          />
        </div>

        <div className="space-y-6">
          <p className="text-sm text-slate-700 leading-relaxed">
            <strong className="text-[#0c264d]">Developmental Language Disorder (DLD)</strong> is a lifelong neurodevelopmental profile characterized by persistent differences in learning, understanding, and using spoken or written language. Occurring independently of hearing loss or overall intelligence, DLD represents a distinct language-processing neurotype often paired with strong non-verbal, visual, and practical reasoning abilities.
          </p>

          <TableOfContents sections={sections} subtitle="QUICK LINKS" variant="navy" />
        </div>
      </div>

      <div className="space-y-8 mt-20 clear-both">
        {/* SECTION: OVERVIEW */}
        <section id="overview" className="bg-white border-2 border-[#2abcd4] rounded-lg p-6 shadow-sm flow-root">
          <ImageWithFallback
            src="/images/dld/dld-overview-intro.webp"
            alt="Overview of DLD"
            className="w-56 max-w-full h-auto block mx-auto float-none md:float-right md:ml-6 mb-6 md:mb-4 mt-1 rounded-lg shadow-sm border border-[#2abcd4]"
          />
          <h2 className="text-[#0c264d] font-bold mb-4 text-2xl">Overview</h2>
          <p className="mb-4 text-sm text-slate-700 leading-relaxed">
            DLD affects an estimated 7–10% of children, making it one of the most common yet under-recognized neurodevelopmental profiles.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1, 2</sup> Unlike temporary language delays, DLD is a lifelong language-processing neurotype—not caused by hearing loss, autism (∞), or intellectual disability—that shapes how the brain organizes grammar, vocabulary, and conversation.
          </p>
          <button
            onClick={(e) => {
              e.preventDefault();
              setCurrentArticle?.('dld-overview');
            }}
            className="mt-2 px-4 py-2 bg-[#ffd166] text-[#0c264d] rounded hover:bg-[#0c264d] hover:text-white transition-colors font-bold"
          >
            Read more →
          </button>
        </section>

        {/* SECTION: CHARACTERISTICS */}
        <section id="characteristics" className="bg-white border-2 border-[#2abcd4] rounded-lg p-6 shadow-sm flow-root">
          <ImageWithFallback
            src="/images/dld/dld-symptoms-intro.webp"
            alt="Symptoms of DLD"
            className="w-56 max-w-full h-auto block mx-auto float-none md:float-right md:ml-6 mb-6 md:mb-4 mt-1 rounded-lg shadow-sm border border-[#2abcd4]"
          />
          <h2 className="text-[#0c264d] font-bold mb-4 text-2xl">Symptoms &amp; Characteristics</h2>
          <p className="mb-4 text-sm text-slate-700 leading-relaxed">
            DLD shapes expressive and receptive language in individualized ways, often affecting vocabulary retrieval, grammatical structure, and processing multi-step spoken or written directions. Conversational pragmatics—such as turn-taking, reading implied meaning, or organizing narratives—frequently appear alongside distinctive non-verbal and visual problem-solving strengths.
          </p>
          <button
            onClick={(e) => {
              e.preventDefault();
              setCurrentArticle?.('dld-symptoms');
            }}
            className="mt-2 px-4 py-2 bg-[#ffd166] text-[#0c264d] rounded hover:bg-[#0c264d] hover:text-white transition-colors font-bold"
          >
            Read more →
          </button>
        </section>

        {/* SECTION: CAUSES */}
        <section id="causes" className="bg-white border-2 border-[#2abcd4] rounded-lg p-6 shadow-sm flow-root">
          <ImageWithFallback
            src="/images/dld/dld-causes-intro.webp"
            alt="Causes of DLD"
            className="w-56 max-w-full h-auto block mx-auto float-none md:float-right md:ml-6 mb-6 md:mb-4 mt-1 rounded-lg shadow-sm border border-[#2abcd4]"
          />
          <h2 className="text-[#0c264d] font-bold mb-4 text-2xl">Causes &amp; Origins</h2>
          <p className="mb-4 text-sm text-slate-700 leading-relaxed">
            DLD has a strong heritable foundation and reflects neurobiological differences in how the brain develops and organizes language networks. Neuroimaging research has identified structural and functional differences in brain regions involved in phonological processing, grammar, and semantics.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup>
          </p>
          <button
            onClick={(e) => {
              e.preventDefault();
              setCurrentArticle?.('dld-causes');
            }}
            className="mt-2 px-4 py-2 bg-[#ffd166] text-[#0c264d] rounded hover:bg-[#0c264d] hover:text-white transition-colors font-bold"
          >
            Read more →
          </button>
        </section>

        {/* SECTION: DIAGNOSIS */}
        <section id="diagnosis" className="bg-white border-2 border-[#2abcd4] rounded-lg p-6 shadow-sm flow-root">
          <ImageWithFallback
            src="/images/dld/dld-diagnosis-intro.webp"
            alt="Diagnosing DLD"
            className="w-56 max-w-full h-auto block mx-auto float-none md:float-right md:ml-6 mb-6 md:mb-4 mt-1 rounded-lg shadow-sm border border-[#2abcd4]"
          />
          <h2 className="text-[#0c264d] font-bold mb-4 text-2xl">Testing &amp; Diagnosing</h2>
          <p className="mb-4 text-sm text-slate-700 leading-relaxed">
            Identification involves a comprehensive evaluation by a speech-language pathologist combining standardized language assessments, functional communication observations, and hearing screenings. DLD is recognized when persistent language-processing differences meaningfully affect everyday communication or learning and are not better explained by another condition.
          </p>
          <button
            onClick={(e) => {
              e.preventDefault();
              setCurrentArticle?.('dld-diagnosis');
            }}
            className="mt-2 px-4 py-2 bg-[#ffd166] text-[#0c264d] rounded hover:bg-[#0c264d] hover:text-white transition-colors font-bold"
          >
            Read more →
          </button>
        </section>

        {/* SECTION: SUPPORT */}
        <section id="support" className="bg-white border-2 border-[#2abcd4] rounded-lg p-6 shadow-sm flow-root">
          <ImageWithFallback
            src="/images/dld/dld-support-intro.webp"
            alt="Support for DLD"
            className="w-56 max-w-full h-auto block mx-auto float-none md:float-right md:ml-6 mb-6 md:mb-4 mt-1 rounded-lg shadow-sm border border-[#2abcd4]"
          />
          <h2 className="text-[#0c264d] font-bold mb-4 text-2xl">Support &amp; Management</h2>
          <p className="mb-4 text-sm text-slate-700 leading-relaxed">
            Effective support pairs individualized speech-language therapy focused on real-world communication with classroom and workplace accommodations like visual supports, clear phrasing, and extended time. Practical strategies such as chunking instructions, allowing extra processing time, and building on hands-on or visual strengths help learners thrive.
          </p>
          <button
            onClick={(e) => {
              e.preventDefault();
              setCurrentArticle?.('dld-support');
            }}
            className="mt-2 px-4 py-2 bg-[#ffd166] text-[#0c264d] rounded hover:bg-[#0c264d] hover:text-white transition-colors font-bold"
          >
            Read more →
          </button>
        </section>

        {/* SECTION: LIVING */}
        <section id="living" className="bg-white border-2 border-[#2abcd4] rounded-lg p-6 shadow-sm flow-root">
          <ImageWithFallback
            src="/images/dld/dld-living-intro.webp"
            alt="Living with DLD"
            className="w-56 max-w-full h-auto block mx-auto float-none md:float-right md:ml-6 mb-6 md:mb-4 mt-1 rounded-lg shadow-sm border border-[#2abcd4]"
          />
          <h2 className="text-[#0c264d] font-bold mb-4 text-2xl">Living with DLD</h2>
          <p className="mb-4 text-sm text-slate-700 leading-relaxed">
            With informed support and self-understanding, people with DLD lead fulfilling lives and frequently excel in careers that draw on visual, technical, creative, or hands-on abilities. Thriving across the lifespan involves knowing one's communication profile, using practical assistive tools, and embracing DLD as a natural neurological difference rather than a personal flaw.
          </p>
          <button
            onClick={(e) => {
              e.preventDefault();
              setCurrentArticle?.('dld-living');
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
            <p>1. Tomblin, J. B., Records, N. L., Buckwalter, P., Zhang, X., Smith, E., &amp; O'Brien, M. (1997). Prevalence of specific language impairment in kindergarten children. <i>Journal of Speech, Language, and Hearing Research</i>.</p>
            <p>2. Norbury, C. F., Gooch, D., Wray, C., et al. (2016). The impact of nonverbal ability on prevalence and clinical presentation of language disorder: Evidence from a population study. <i>Journal of Child Psychology and Psychiatry</i>.</p>
            <p>3. Badcock, N. A., Bishop, D. V. M., Hardiman, M. J., Barry, J. G., &amp; Watkins, K. E. (2012). Co-localisation of abnormal brain structure and function in specific language impairment. <i>Brain and Language</i>.</p>
          </div>
        </div>

        {/* BACKGROUND SOURCES: CYAN */}
        <div>
          <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
            Background Sources
          </h4>
          <ul className="list-none text-xs space-y-3 text-slate-600 leading-relaxed p-0 m-0" style={{ textIndent: 0 }}>
            <li>Bishop, D. V. M., Snowling, M. J., Thompson, P. A., Greenhalgh, T., &amp; CATALISE Consortium. (2016). CATALISE: A multinational and multidisciplinary Delphi consensus study. Identifying language impairments in children. <i>PLOS ONE</i>.</li>
            <li>Ebbels, S. H., McCartney, E., Slonims, V., Dockrell, J. E., &amp; Norbury, C. F. (2019). Evidence-based pathways to intervention for children with language disorders. <i>International Journal of Language &amp; Communication Disorders</i>.</li>
            <li>Leonard, L. B. (2014). <i>Children with Specific Language Impairment</i> (2nd ed.). MIT Press.</li>
            <li>Paul, R., &amp; Norbury, C. F. (2012). <i>Language Disorders from Infancy Through Adolescence: Listening, Speaking, Reading, Writing, and Communicating</i> (4th ed.). Elsevier.</li>
          </ul>
        </div>
      </div>
    </article>
  );
}