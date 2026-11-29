import type { MouseEvent } from 'react';
import { InfoBox } from '../InfoBox';
import { TableOfContents } from '../TableOfContents';
import { ImageWithFallback } from '../figma/ImageWithFallback';

interface ArticleSynesthesiaProps {
  setCurrentArticle?: (article: string) => void;
}

export function ArticleSynesthesia({ setCurrentArticle }: ArticleSynesthesiaProps) {
  const sections = [
    {
      id: 'overview',
      title: 'Overview',
      onClick: (e: MouseEvent) => {
        e.preventDefault();
        setCurrentArticle?.('synesthesia-overview');
      }
    },
    {
      id: 'characteristics',
      title: 'Symptoms & Characteristics',
      onClick: (e: MouseEvent) => {
        e.preventDefault();
        setCurrentArticle?.('synesthesia-symptoms');
      }
    },
    {
      id: 'causes',
      title: 'Causes & Origins',
      onClick: (e: MouseEvent) => {
        e.preventDefault();
        setCurrentArticle?.('synesthesia-causes');
      }
    },
    {
      id: 'diagnosis',
      title: 'Testing & Diagnosing',
      onClick: (e: MouseEvent) => {
        e.preventDefault();
        setCurrentArticle?.('synesthesia-diagnosis');
      }
    },
    {
      id: 'support',
      title: 'Support & Management',
      onClick: (e: MouseEvent) => {
        e.preventDefault();
        setCurrentArticle?.('synesthesia-support');
      }
    },
    {
      id: 'living',
      title: 'Living with Synesthesia',
      onClick: (e: MouseEvent) => {
        e.preventDefault();
        setCurrentArticle?.('synesthesia-living');
      }
    },
  ];

  return (
    <article className="max-w-6xl mx-auto font-spartan animate-in fade-in duration-300 w-full min-w-0">
      <h1 className="pb-2 border-b-2 border-[#0c264d] mb-6 text-3xl text-[#0c264d] font-normal">
        Synesthesia
      </h1>

      {/* INFOBOX FIRST (Top on Mobile, Left on Desktop), INTRO + QUICK LINKS SECOND */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6 items-start">
        <div className="w-full">
          <InfoBox
            title="Synesthesia"
            image="/images/synesthesia/synesthesia-main-infobox.webp"
            data={[
              { label: 'Other names', value: 'Synaesthesia' },
              { label: 'Specialty', value: 'Neurology, Psychology' },
              { label: 'Characteristics', value: 'Involuntary joining of sensory or cognitive experiences' },
              { label: 'Usual onset', value: 'Present from early life, often recognized later' },
              { label: 'Duration', value: 'Lifelong' },
              { label: 'Frequency', value: '2–4% of population (estimated)' },
            ]}
          />
        </div>

        <div className="space-y-6">
          <p className="text-sm text-slate-700 leading-relaxed">
            <strong className="text-[#0c264d]">Synesthesia</strong> is a neurological phenomenon in which stimulation of one sensory or cognitive pathway automatically evokes an involuntary experience in a second pathway. For example, a synesthete might see distinct colors when listening to music, experience flavors when reading words, or perceive numbers arranged along vivid spatial maps.
          </p>

          <TableOfContents sections={sections} subtitle="QUICK LINKS" variant="navy" />
        </div>
      </div>

      <div className="space-y-8 mt-20 clear-both">
        {/* SECTION: OVERVIEW */}
        <section id="overview" className="bg-white border-2 border-[#2abcd4] rounded-lg p-6 shadow-sm flow-root">
          <ImageWithFallback
            src="/images/synesthesia/synesthesia-overview-intro.webp"
            alt="Overview of Synesthesia"
            className="w-56 max-w-full h-auto block mx-auto float-none md:float-right md:ml-6 mb-6 md:mb-4 mt-1 rounded-lg shadow-sm border border-[#2abcd4]"
          />
          <h2 className="text-[#0c264d] font-bold mb-4 text-2xl">Overview</h2>
          <p className="mb-4 text-sm text-slate-700 leading-relaxed">
            Synesthesia is a lifelong neurological phenomenon in which stimulation of one sensory or cognitive pathway leads to automatic, involuntary experiences in a second pathway. Estimated to occur in roughly 2–4% of the population,<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup> it may be even more common because many synesthetes grow up assuming everyone experiences the world through blended senses.
          </p>
          <button
            onClick={(e) => {
              e.preventDefault();
              setCurrentArticle?.('synesthesia-overview');
            }}
            className="mt-2 px-4 py-2 bg-[#ffd166] text-[#0c264d] rounded hover:bg-[#0c264d] hover:text-white transition-colors font-bold"
          >
            Read more →
          </button>
        </section>

        {/* SECTION: CHARACTERISTICS */}
        <section id="characteristics" className="bg-white border-2 border-[#2abcd4] rounded-lg p-6 shadow-sm flow-root">
          <ImageWithFallback
            src="/images/synesthesia/synesthesia-symptoms-intro.webp"
            alt="Symptoms of Synesthesia"
            className="w-56 max-w-full h-auto block mx-auto float-none md:float-right md:ml-6 mb-6 md:mb-4 mt-1 rounded-lg shadow-sm border border-[#2abcd4]"
          />
          <h2 className="text-[#0c264d] font-bold mb-4 text-2xl">Symptoms &amp; Characteristics</h2>
          <p className="mb-4 text-sm text-slate-700 leading-relaxed">
            Synesthesia appears in many distinctive forms, such as grapheme-color synesthesia (perceiving letters or numbers in consistent hues) and chromesthesia (experiencing vivid colors or shapes when hearing music). These sensory pairings remain remarkably consistent across a person's entire lifespan, unfolding effortlessly and automatically without conscious control.
          </p>
          <button
            onClick={(e) => {
              e.preventDefault();
              setCurrentArticle?.('synesthesia-symptoms');
            }}
            className="mt-2 px-4 py-2 bg-[#ffd166] text-[#0c264d] rounded hover:bg-[#0c264d] hover:text-white transition-colors font-bold"
          >
            Read more →
          </button>
        </section>

        {/* SECTION: CAUSES */}
        <section id="causes" className="bg-white border-2 border-[#2abcd4] rounded-lg p-6 shadow-sm flow-root">
          <ImageWithFallback
            src="/images/synesthesia/synesthesia-causes-intro.webp"
            alt="Causes of Synesthesia"
            className="w-56 max-w-full h-auto block mx-auto float-none md:float-right md:ml-6 mb-6 md:mb-4 mt-1 rounded-lg shadow-sm border border-[#2abcd4]"
          />
          <h2 className="text-[#0c264d] font-bold mb-4 text-2xl">Causes &amp; Origins</h2>
          <p className="mb-4 text-sm text-slate-700 leading-relaxed">
            Neuroimaging research shows that synesthesia is linked to increased structural connectivity and cross-activation between neighboring brain regions that typically process separate senses.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup> Strongly familial and present from early development, this neurotype reflects natural variations in how sensory pathways organize and prune during infancy.
          </p>
          <button
            onClick={(e) => {
              e.preventDefault();
              setCurrentArticle?.('synesthesia-causes');
            }}
            className="mt-2 px-4 py-2 bg-[#ffd166] text-[#0c264d] rounded hover:bg-[#0c264d] hover:text-white transition-colors font-bold"
          >
            Read more →
          </button>
        </section>

        {/* SECTION: DIAGNOSIS */}
        <section id="diagnosis" className="bg-white border-2 border-[#2abcd4] rounded-lg p-6 shadow-sm flow-root">
          <ImageWithFallback
            src="/images/synesthesia/synesthesia-diagnosis-intro.webp"
            alt="Diagnosing Synesthesia"
            className="w-56 max-w-full h-auto block mx-auto float-none md:float-right md:ml-6 mb-6 md:mb-4 mt-1 rounded-lg shadow-sm border border-[#2abcd4]"
          />
          <h2 className="text-[#0c264d] font-bold mb-4 text-2xl">Testing &amp; Diagnosing</h2>
          <p className="mb-4 text-sm text-slate-700 leading-relaxed">
            Because synesthesia is an internal perceptual experience, identification relies on structured questionnaires and consistency tests that measure whether a person's sensory pairings remain stable over time. This specialized assessment clearly distinguishes genuine synesthesia from active imagination, metaphor, or other sensory processing experiences.
          </p>
          <button
            onClick={(e) => {
              e.preventDefault();
              setCurrentArticle?.('synesthesia-diagnosis');
            }}
            className="mt-2 px-4 py-2 bg-[#ffd166] text-[#0c264d] rounded hover:bg-[#0c264d] hover:text-white transition-colors font-bold"
          >
            Read more →
          </button>
        </section>

        {/* SECTION: SUPPORT */}
        <section id="support" className="bg-white border-2 border-[#2abcd4] rounded-lg p-6 shadow-sm flow-root">
          <ImageWithFallback
            src="/images/synesthesia/synesthesia-support-intro.webp"
            alt="Support for Synesthesia"
            className="w-56 max-w-full h-auto block mx-auto float-none md:float-right md:ml-6 mb-6 md:mb-4 mt-1 rounded-lg shadow-sm border border-[#2abcd4]"
          />
          <h2 className="text-[#0c264d] font-bold mb-4 text-2xl">Support &amp; Management</h2>
          <p className="mb-4 text-sm text-slate-700 leading-relaxed">
            Synesthesia is not a disorder requiring medical treatment, but a distinct perceptual variation that frequently enriches memory, creative expression, and associative problem-solving. Practical support focuses on self-understanding, managing occasional sensory overload in intensely stimulating spaces, and connecting with broader synesthete communities.
          </p>
          <button
            onClick={(e) => {
              e.preventDefault();
              setCurrentArticle?.('synesthesia-support');
            }}
            className="mt-2 px-4 py-2 bg-[#ffd166] text-[#0c264d] rounded hover:bg-[#0c264d] hover:text-white transition-colors font-bold"
          >
            Read more →
          </button>
        </section>

        {/* SECTION: LIVING */}
        <section id="living" className="bg-white border-2 border-[#2abcd4] rounded-lg p-6 shadow-sm flow-root">
          <ImageWithFallback
            src="/images/synesthesia/synesthesia-living-intro.webp"
            alt="Living with Synesthesia"
            className="w-56 max-w-full h-auto block mx-auto float-none md:float-right md:ml-6 mb-6 md:mb-4 mt-1 rounded-lg shadow-sm border border-[#2abcd4]"
          />
          <h2 className="text-[#0c264d] font-bold mb-4 text-2xl">Living with Synesthesia</h2>
          <p className="mb-4 text-sm text-slate-700 leading-relaxed">
            Many synesthetes draw on their rich, multi-sensory perception to thrive in music, visual arts, writing, mathematics, and memory-intensive fields. Living well involves celebrating these blended perceptual abilities as a valued part of one's neurotype while pacing sensory input whenever intersecting impressions become overwhelming.
          </p>
          <button
            onClick={(e) => {
              e.preventDefault();
              setCurrentArticle?.('synesthesia-living');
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
            <p>1. Simner, J., Mulvenna, C., Sagiv, N., et al. (2006). Synaesthesia: The prevalence of atypical cross-modal experiences. <i>Perception</i>.</p>
            <p>2. Rouw, R., &amp; Scholte, H. S. (2007). Increased structural connectivity in grapheme-color synesthesia. <i>Nature Neuroscience</i>.</p>
          </div>
        </div>

        {/* BACKGROUND SOURCES: CYAN */}
        <div>
          <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
            Background Sources
          </h4>
          <ul className="list-none text-xs space-y-3 text-slate-600 leading-relaxed p-0 m-0" style={{ textIndent: 0 }}>
            <li>Cytowic, R. E., &amp; Eagleman, D. M. (2009). <i>Wednesday Is Indigo Blue: Discovering the Brain of Synesthesia</i>. MIT Press.</li>
            <li>Ward, J. (2013). Synesthesia. <i>Annual Review of Psychology</i>.</li>
          </ul>
        </div>
      </div>
    </article>
  );
}