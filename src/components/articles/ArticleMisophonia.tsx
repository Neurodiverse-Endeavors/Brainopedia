import type { MouseEvent } from 'react';
import { InfoBox } from '../InfoBox';
import { TableOfContents } from '../TableOfContents';
import { ImageWithFallback } from '../figma/ImageWithFallback';

interface ArticleMisophoniaProps {
  setCurrentArticle?: (article: string) => void;
}

export function ArticleMisophonia({ setCurrentArticle }: ArticleMisophoniaProps) {
  const sections = [
    {
      id: 'overview',
      title: 'Overview',
      onClick: (e: MouseEvent) => {
        e.preventDefault();
        setCurrentArticle?.('misophonia-overview');
      }
    },
    {
      id: 'characteristics',
      title: 'Symptoms & Characteristics',
      onClick: (e: MouseEvent) => {
        e.preventDefault();
        setCurrentArticle?.('misophonia-symptoms');
      }
    },
    {
      id: 'causes',
      title: 'Causes & Origins',
      onClick: (e: MouseEvent) => {
        e.preventDefault();
        setCurrentArticle?.('misophonia-causes');
      }
    },
    {
      id: 'diagnosis',
      title: 'Testing & Diagnosing',
      onClick: (e: MouseEvent) => {
        e.preventDefault();
        setCurrentArticle?.('misophonia-diagnosis');
      }
    },
    {
      id: 'support',
      title: 'Support & Management',
      onClick: (e: MouseEvent) => {
        e.preventDefault();
        setCurrentArticle?.('misophonia-support');
      }
    },
    {
      id: 'living',
      title: 'Living with Misophonia',
      onClick: (e: MouseEvent) => {
        e.preventDefault();
        setCurrentArticle?.('misophonia-living');
      }
    },
  ];

  return (
    <article className="max-w-6xl mx-auto font-spartan animate-in fade-in duration-300 w-full min-w-0">
      <h1 className="pb-2 border-b-2 border-[#0c264d] mb-6 text-3xl text-[#0c264d] font-normal">
        Misophonia
      </h1>

      {/* INFOBOX FIRST (Top on Mobile, Left on Desktop), INTRO + QUICK LINKS SECOND */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6 items-start">
        <div className="w-full">
          <InfoBox
            title="Misophonia"
            image="/images/misophonia/misophonia-main-infobox.webp"
            data={[
              { label: 'Other names', value: 'Selective Sound Sensitivity Syndrome (4S)' },
              { label: 'Specialty', value: 'Audiology, Psychology, Psychiatry' },
              { label: 'Characteristics', value: 'Intense involuntary responses to specific trigger sounds' },
              { label: 'Usual onset', value: 'Late childhood to early adolescence (ages 9–13)' },
              { label: 'Duration', value: 'Lifelong, responsive to accommodations and support' },
              { label: 'Frequency', value: '6–20% of population' },
            ]}
          />
        </div>

        <div className="space-y-6">
          <p className="text-sm text-slate-700 leading-relaxed">
            <strong className="text-[#0c264d]">Misophonia</strong> is a neurosensory profile characterized by strong, involuntary emotional and physiological reactions to specific everyday sounds, most often patterns produced by other people. Rather than simple annoyance, these trigger sounds—frequently related to eating, breathing, or repetitive movements—activate rapid fight-or-flight responses that benefit from understanding and sensory accommodations.
          </p>

          <TableOfContents sections={sections} subtitle="QUICK LINKS" variant="navy" />
        </div>
      </div>

      <div className="space-y-8 mt-20 clear-both">
        {/* SECTION: OVERVIEW */}
        <section id="overview" className="bg-white border-2 border-[#2abcd4] rounded-lg p-6 shadow-sm flow-root">
          <ImageWithFallback
            src="/images/misophonia/misophonia-overview-intro.webp"
            alt="Overview of Misophonia"
            className="w-56 max-w-full h-auto block mx-auto float-none md:float-right md:ml-6 mb-6 md:mb-4 mt-1 rounded-lg shadow-sm border border-[#2abcd4]"
          />
          <h2 className="text-[#0c264d] font-bold mb-4 text-2xl">Overview</h2>
          <p className="mb-4 text-sm text-slate-700 leading-relaxed">
            Misophonia is estimated to affect approximately 6–20% of the population to varying degrees, most commonly emerging in late childhood or early adolescence.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup> Unlike general loudness sensitivity (hyperacusis), misophonia involves involuntary emotional and autonomic reactions to specific patterned sounds—such as chewing, breathing, or pen clicking—regardless of their volume.
          </p>
          <button
            onClick={(e) => {
              e.preventDefault();
              setCurrentArticle?.('misophonia-overview');
            }}
            className="mt-2 px-4 py-2 bg-[#ffd166] text-[#0c264d] rounded hover:bg-[#0c264d] hover:text-white transition-colors font-bold"
          >
            Read more →
          </button>
        </section>

        {/* SECTION: CHARACTERISTICS */}
        <section id="characteristics" className="bg-white border-2 border-[#2abcd4] rounded-lg p-6 shadow-sm flow-root">
          <ImageWithFallback
            src="/images/misophonia/misophonia-symptoms-intro.webp"
            alt="Symptoms of Misophonia"
            className="w-56 max-w-full h-auto block mx-auto float-none md:float-right md:ml-6 mb-6 md:mb-4 mt-1 rounded-lg shadow-sm border border-[#2abcd4]"
          />
          <h2 className="text-[#0c264d] font-bold mb-4 text-2xl">Symptoms &amp; Characteristics</h2>
          <p className="mb-4 text-sm text-slate-700 leading-relaxed">
            When exposed to trigger sounds, individuals experience an immediate involuntary surge of emotional distress—such as agitation, anxiety, or anger—paired with autonomic fight-or-flight cues like muscle tension and a faster heart rate. Because triggers often arise from everyday human sounds, understanding these sensory boundaries helps protect relationships across shared meals, classrooms, and workspaces.
          </p>
          <button
            onClick={(e) => {
              e.preventDefault();
              setCurrentArticle?.('misophonia-symptoms');
            }}
            className="mt-2 px-4 py-2 bg-[#ffd166] text-[#0c264d] rounded hover:bg-[#0c264d] hover:text-white transition-colors font-bold"
          >
            Read more →
          </button>
        </section>

        {/* SECTION: CAUSES */}
        <section id="causes" className="bg-white border-2 border-[#2abcd4] rounded-lg p-6 shadow-sm flow-root">
          <ImageWithFallback
            src="/images/misophonia/misophonia-causes-intro.webp"
            alt="Causes of Misophonia"
            className="w-56 max-w-full h-auto block mx-auto float-none md:float-right md:ml-6 mb-6 md:mb-4 mt-1 rounded-lg shadow-sm border border-[#2abcd4]"
          />
          <h2 className="text-[#0c264d] font-bold mb-4 text-2xl">Causes &amp; Origins</h2>
          <p className="mb-4 text-sm text-slate-700 leading-relaxed">
            Functional neuroimaging research shows that misophonia involves heightened activation and connectivity between the auditory cortex and the brain's salience network, including the anterior insular cortex.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup> While researchers continue investigating genetic and developmental influences, misophonia is increasingly understood as a distinct neurobiological difference in sensory salience rather than a personal choice.
          </p>
          <button
            onClick={(e) => {
              e.preventDefault();
              setCurrentArticle?.('misophonia-causes');
            }}
            className="mt-2 px-4 py-2 bg-[#ffd166] text-[#0c264d] rounded hover:bg-[#0c264d] hover:text-white transition-colors font-bold"
          >
            Read more →
          </button>
        </section>

        {/* SECTION: DIAGNOSIS */}
        <section id="diagnosis" className="bg-white border-2 border-[#2abcd4] rounded-lg p-6 shadow-sm flow-root">
          <ImageWithFallback
            src="/images/misophonia/misophonia-diagnosis-intro.webp"
            alt="Diagnosing Misophonia"
            className="w-56 max-w-full h-auto block mx-auto float-none md:float-right md:ml-6 mb-6 md:mb-4 mt-1 rounded-lg shadow-sm border border-[#2abcd4]"
          />
          <h2 className="text-[#0c264d] font-bold mb-4 text-2xl">Testing &amp; Diagnosing</h2>
          <p className="mb-4 text-sm text-slate-700 leading-relaxed">
            Because misophonia is not yet listed as a standalone diagnosis in standard manuals like the DSM-5-TR, identification relies on knowledgeable audiologists or psychologists familiar with sound-sensitivity profiles. Evaluations typically combine clinical interviews, audiological screenings to rule out other hearing conditions, and structured tools such as the Misophonia Questionnaire (MQ).
          </p>
          <button
            onClick={(e) => {
              e.preventDefault();
              setCurrentArticle?.('misophonia-diagnosis');
            }}
            className="mt-2 px-4 py-2 bg-[#ffd166] text-[#0c264d] rounded hover:bg-[#0c264d] hover:text-white transition-colors font-bold"
          >
            Read more →
          </button>
        </section>

        {/* SECTION: SUPPORT */}
        <section id="support" className="bg-white border-2 border-[#2abcd4] rounded-lg p-6 shadow-sm flow-root">
          <ImageWithFallback
            src="/images/misophonia/misophonia-support-intro.webp"
            alt="Support for Misophonia"
            className="w-56 max-w-full h-auto block mx-auto float-none md:float-right md:ml-6 mb-6 md:mb-4 mt-1 rounded-lg shadow-sm border border-[#2abcd4]"
          />
          <h2 className="text-[#0c264d] font-bold mb-4 text-2xl">Support &amp; Management</h2>
          <p className="mb-4 text-sm text-slate-700 leading-relaxed">
            Practical support blends tailored Cognitive Behavioral Therapy (CBT), nervous-system regulation strategies, and sound-enrichment techniques to lower overall sensory load. Everyday accommodations—such as noise-filtering headphones, background ambient sound, flexible seating, and clear communication with family or colleagues—empower individuals to participate comfortably in daily life.
          </p>
          <button
            onClick={(e) => {
              e.preventDefault();
              setCurrentArticle?.('misophonia-support');
            }}
            className="mt-2 px-4 py-2 bg-[#ffd166] text-[#0c264d] rounded hover:bg-[#0c264d] hover:text-white transition-colors font-bold"
          >
            Read more →
          </button>
        </section>

        {/* SECTION: LIVING */}
        <section id="living" className="bg-white border-2 border-[#2abcd4] rounded-lg p-6 shadow-sm flow-root">
          <ImageWithFallback
            src="/images/misophonia/misophonia-living-intro.webp"
            alt="Living with Misophonia"
            className="w-56 max-w-full h-auto block mx-auto float-none md:float-right md:ml-6 mb-6 md:mb-4 mt-1 rounded-lg shadow-sm border border-[#2abcd4]"
          />
          <h2 className="text-[#0c264d] font-bold mb-4 text-2xl">Living with Misophonia</h2>
          <p className="mb-4 text-sm text-slate-700 leading-relaxed">
            With self-understanding, supportive relationships, and reliable acoustic toolkits, people with misophonia navigate trigger environments smoothly and maintain rich personal and professional lives. Thriving long-term centers on balancing practical sensory boundaries with meaningful social connection while recognizing these reactions as rooted in neurobiology rather than willpower.
          </p>
          <button
            onClick={(e) => {
              e.preventDefault();
              setCurrentArticle?.('misophonia-living');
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
            <p>1. Zhou, X., Wu, M. S., &amp; Storch, E. A. (2017). Misophonia symptoms among Chinese university students: Incidence, associated impairment, and clinical correlates. <i>Journal of Obsessive-Compulsive and Related Disorders</i>.</p>
            <p>2. Schröder, A., van Wingen, G., Eijsker, N., et al. (2019). Misophonia is associated with altered brain activity in the auditory cortex and salience network. <i>Scientific Reports</i>.</p>
          </div>
        </div>

        {/* BACKGROUND SOURCES: CYAN */}
        <div>
          <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
            Background Sources
          </h4>
          <ul className="list-none text-xs space-y-3 text-slate-600 leading-relaxed p-0 m-0" style={{ textIndent: 0 }}>
            <li>Brout, J. J., Edelstein, M., Erfanian, M., et al. (2018). Investigating misophonia: A review of the empirical literature, clinical implications, and a research agenda. <i>Frontiers in Neuroscience</i>.</li>
            <li>Swedo, S. E., Baguley, D. M., Denys, D., et al. (2022). Consensus definition of misophonia: A Delphi study. <i>Frontiers in Neuroscience</i>.</li>
          </ul>
        </div>
      </div>
    </article>
  );
}