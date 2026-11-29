import type { MouseEvent } from 'react';
import { InfoBox } from '../InfoBox';
import { TableOfContents } from '../TableOfContents';
import { ImageWithFallback } from '../figma/ImageWithFallback';

interface ArticleNVLDProps {
  setCurrentArticle?: (article: string) => void;
}

export function ArticleNVLD({ setCurrentArticle }: ArticleNVLDProps) {
  const sections = [
    {
      id: 'overview',
      title: 'Overview',
      onClick: (e: MouseEvent) => {
        e.preventDefault();
        setCurrentArticle?.('nvld-overview');
      }
    },
    {
      id: 'characteristics',
      title: 'Symptoms & Characteristics',
      onClick: (e: MouseEvent) => {
        e.preventDefault();
        setCurrentArticle?.('nvld-symptoms');
      }
    },
    {
      id: 'causes',
      title: 'Causes & Origins',
      onClick: (e: MouseEvent) => {
        e.preventDefault();
        setCurrentArticle?.('nvld-causes');
      }
    },
    {
      id: 'diagnosis',
      title: 'Testing & Diagnosing',
      onClick: (e: MouseEvent) => {
        e.preventDefault();
        setCurrentArticle?.('nvld-diagnosis');
      }
    },
    {
      id: 'support',
      title: 'Support & Management',
      onClick: (e: MouseEvent) => {
        e.preventDefault();
        setCurrentArticle?.('nvld-support');
      }
    },
    {
      id: 'living',
      title: 'Living with NVLD',
      onClick: (e: MouseEvent) => {
        e.preventDefault();
        setCurrentArticle?.('nvld-living');
      }
    },
  ];

  return (
    <article className="max-w-6xl mx-auto font-spartan animate-in fade-in duration-300 w-full min-w-0">
      <h1 className="pb-2 border-b-2 border-[#0c264d] mb-6 text-3xl text-[#0c264d] font-normal">
        Non-Verbal Learning Disability (NVLD)
      </h1>

      {/* INFOBOX FIRST (Top on Mobile, Left on Desktop), INTRO + QUICK LINKS SECOND */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6 items-start">
        <div className="w-full">
          <InfoBox
            title="Non-Verbal Learning Disability"
            image="/images/nvld/nvld-main-infobox.webp"
            data={[
              { label: 'Other names', value: 'NVLD, NLD' },
              { label: 'Specialty', value: 'Neuropsychology, Educational Psychology' },
              { label: 'Characteristics', value: 'Strong verbal abilities alongside visual-spatial and motor differences' },
              { label: 'Key pattern', value: 'Verbal strengths paired with visual-spatial processing differences' },
              { label: 'Frequency', value: 'Approximately 3–4% of population' },
              { label: 'Often confused with', value: 'Autism spectrum (∞) (distinct profile)' },
            ]}
          />
        </div>

        <div className="space-y-6">
          <p className="text-sm text-slate-700 leading-relaxed">
            <strong className="text-[#0c264d]">Non-Verbal Learning Disability (NVLD)</strong> is a neurological profile characterized by a distinct contrast of strengths and support needs: strong verbal reasoning paired with differences in visual-spatial processing, motor coordination, and non-verbal social perception. This creates a unique learning style in which language-based tasks often come naturally while spatial and visual information benefits from explicit verbal structure.
          </p>

          <TableOfContents sections={sections} subtitle="QUICK LINKS" variant="navy" />
        </div>
      </div>

      <div className="space-y-8 mt-20 clear-both">
        {/* SECTION: OVERVIEW */}
        <section id="overview" className="bg-white border-2 border-[#2abcd4] rounded-lg p-6 shadow-sm flow-root">
          <ImageWithFallback
            src="/images/nvld/nvld-overview-intro.webp"
            alt="Overview of NVLD"
            className="w-56 max-w-full h-auto block mx-auto float-none md:float-right md:ml-6 mb-6 md:mb-4 mt-1 rounded-lg shadow-sm border border-[#2abcd4]"
          />
          <h2 className="text-[#0c264d] font-bold mb-4 text-2xl">Overview</h2>
          <p className="mb-4 text-sm text-slate-700 leading-relaxed">
            NVLD represents a distinct neurocognitive profile—affecting an estimated 3–4% of the population<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup>—in which strong verbal reasoning and language skills coexist with visual-spatial processing differences. Although it shares some social-perception overlap with autism (∞), NVLD is a distinct neurological profile with its own characteristic strengths and support needs.
          </p>
          <button
            onClick={(e) => {
              e.preventDefault();
              setCurrentArticle?.('nvld-overview');
            }}
            className="mt-2 px-4 py-2 bg-[#ffd166] text-[#0c264d] rounded hover:bg-[#0c264d] hover:text-white transition-colors font-bold"
          >
            Read more →
          </button>
        </section>

        {/* SECTION: CHARACTERISTICS */}
        <section id="characteristics" className="bg-white border-2 border-[#2abcd4] rounded-lg p-6 shadow-sm flow-root">
          <ImageWithFallback
            src="/images/nvld/nvld-symptoms-intro.webp"
            alt="Symptoms of NVLD"
            className="w-56 max-w-full h-auto block mx-auto float-none md:float-right md:ml-6 mb-6 md:mb-4 mt-1 rounded-lg shadow-sm border border-[#2abcd4]"
          />
          <h2 className="text-[#0c264d] font-bold mb-4 text-2xl">Symptoms &amp; Characteristics</h2>
          <p className="mb-4 text-sm text-slate-700 leading-relaxed">
            NVLD typically spans three interconnected areas: visual-spatial processing (such as reading maps or judging spatial layouts), motor coordination, and interpreting subtle non-verbal social cues. Alongside these challenges, individuals commonly demonstrate notable strengths in vocabulary, auditory memory, verbal reasoning, and structured storytelling.
          </p>
          <button
            onClick={(e) => {
              e.preventDefault();
              setCurrentArticle?.('nvld-symptoms');
            }}
            className="mt-2 px-4 py-2 bg-[#ffd166] text-[#0c264d] rounded hover:bg-[#0c264d] hover:text-white transition-colors font-bold"
          >
            Read more →
          </button>
        </section>

        {/* SECTION: CAUSES */}
        <section id="causes" className="bg-white border-2 border-[#2abcd4] rounded-lg p-6 shadow-sm flow-root">
          <ImageWithFallback
            src="/images/nvld/nvld-causes-intro.webp"
            alt="Causes of NVLD"
            className="w-56 max-w-full h-auto block mx-auto float-none md:float-right md:ml-6 mb-6 md:mb-4 mt-1 rounded-lg shadow-sm border border-[#2abcd4]"
          />
          <h2 className="text-[#0c264d] font-bold mb-4 text-2xl">Causes &amp; Origins</h2>
          <p className="mb-4 text-sm text-slate-700 leading-relaxed">
            Influential neuropsychological research—including Byron Rourke's white-matter model—links NVLD to differences in right-hemisphere processing and white-matter connectivity affecting holistic pattern integration.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup> While specific genetic pathways are still being researched, this neurodevelopmental profile is present from early life and frequently runs in families.
          </p>
          <button
            onClick={(e) => {
              e.preventDefault();
              setCurrentArticle?.('nvld-causes');
            }}
            className="mt-2 px-4 py-2 bg-[#ffd166] text-[#0c264d] rounded hover:bg-[#0c264d] hover:text-white transition-colors font-bold"
          >
            Read more →
          </button>
        </section>

        {/* SECTION: DIAGNOSIS */}
        <section id="diagnosis" className="bg-white border-2 border-[#2abcd4] rounded-lg p-6 shadow-sm flow-root">
          <ImageWithFallback
            src="/images/nvld/nvld-diagnosis-intro.webp"
            alt="Diagnosing NVLD"
            className="w-56 max-w-full h-auto block mx-auto float-none md:float-right md:ml-6 mb-6 md:mb-4 mt-1 rounded-lg shadow-sm border border-[#2abcd4]"
          />
          <h2 className="text-[#0c264d] font-bold mb-4 text-2xl">Testing &amp; Diagnosing</h2>
          <p className="mb-4 text-sm text-slate-700 leading-relaxed">
            Formal identification relies on a comprehensive neuropsychological evaluation that maps the characteristic contrast between strong verbal comprehension and lower visual-spatial or motor-integration scores. Although differences often emerge in elementary school as spatial and social demands grow, many people first discover their NVLD profile in adolescence or adulthood.
          </p>
          <button
            onClick={(e) => {
              e.preventDefault();
              setCurrentArticle?.('nvld-diagnosis');
            }}
            className="mt-2 px-4 py-2 bg-[#ffd166] text-[#0c264d] rounded hover:bg-[#0c264d] hover:text-white transition-colors font-bold"
          >
            Read more →
          </button>
        </section>

        {/* SECTION: SUPPORT */}
        <section id="support" className="bg-white border-2 border-[#2abcd4] rounded-lg p-6 shadow-sm flow-root">
          <ImageWithFallback
            src="/images/nvld/nvld-support-intro.webp"
            alt="Support for NVLD"
            className="w-56 max-w-full h-auto block mx-auto float-none md:float-right md:ml-6 mb-6 md:mb-4 mt-1 rounded-lg shadow-sm border border-[#2abcd4]"
          />
          <h2 className="text-[#0c264d] font-bold mb-4 text-2xl">Support &amp; Management</h2>
          <p className="mb-4 text-sm text-slate-700 leading-relaxed">
            Effective support builds directly on verbal strengths by translating visual layouts into spoken steps, using explicit checklists, and narrating complex spatial tasks. Occupational therapy alongside everyday tools such as GPS navigation, digital calendars, and visual-organization apps makes navigating spatial demands far smoother.
          </p>
          <button
            onClick={(e) => {
              e.preventDefault();
              setCurrentArticle?.('nvld-support');
            }}
            className="mt-2 px-4 py-2 bg-[#ffd166] text-[#0c264d] rounded hover:bg-[#0c264d] hover:text-white transition-colors font-bold"
          >
            Read more →
          </button>
        </section>

        {/* SECTION: LIVING */}
        <section id="living" className="bg-white border-2 border-[#2abcd4] rounded-lg p-6 shadow-sm flow-root">
          <ImageWithFallback
            src="/images/nvld/nvld-living-intro.webp"
            alt="Living with NVLD"
            className="w-56 max-w-full h-auto block mx-auto float-none md:float-right md:ml-6 mb-6 md:mb-4 mt-1 rounded-lg shadow-sm border border-[#2abcd4]"
          />
          <h2 className="text-[#0c264d] font-bold mb-4 text-2xl">Living with NVLD</h2>
          <p className="mb-4 text-sm text-slate-700 leading-relaxed">
            With affirming scaffolding, people with NVLD build rewarding lives and frequently shine in language-rich fields such as writing, law, education, research, and counseling. Thriving long-term centers on leveraging exceptional verbal abilities, using practical technology for spatial tasks, and practicing clear, confident self-advocacy.
          </p>
          <button
            onClick={(e) => {
              e.preventDefault();
              setCurrentArticle?.('nvld-living');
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
            <p>1. Pelletier, P. M., Ahmad, S. A., &amp; Rourke, B. P. (2001). Classification rules for basic phonological processing disabilities and nonverbal learning disabilities: Formulation and external validity. <i>Child Neuropsychology</i>.</p>
            <p>2. Rourke, B. P. (1989). <i>Nonverbal Learning Disabilities: The Syndrome and the Model</i>. Guilford Press.</p>
          </div>
        </div>

        {/* BACKGROUND SOURCES: CYAN */}
        <div>
          <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
            Background Sources
          </h4>
          <ul className="list-none text-xs space-y-3 text-slate-600 leading-relaxed p-0 m-0" style={{ textIndent: 0 }}>
            <li>Davis, J. M., &amp; Broitman, J. (2011). <i>Nonverbal Learning Disabilities in Children: Bridging the Gap Between Science and Practice</i>. Springer Science &amp; Business Media.</li>
            <li>Fine, J. G., Semrud-Clikeman, M., Bledsoe, J. C., &amp; Musielak, K. A. (2013). A critical review of the literature on NLD as a developmental disorder. <i>Child Neuropsychology</i>.</li>
            <li>Semrud-Clikeman, M., &amp; Hynd, G. W. (1990). Right hemispheric dysfunction in nonverbal learning disabilities: Social, academic, and adaptive functioning in adults and children. <i>Psychological Bulletin</i>.</li>
          </ul>
        </div>
      </div>
    </article>
  );
}