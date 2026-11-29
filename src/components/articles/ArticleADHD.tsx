import type { MouseEvent } from 'react';
import { TableOfContents } from '../TableOfContents';
import { InfoBox } from '../InfoBox';
import { ImageWithFallback } from '../figma/ImageWithFallback';

interface ArticleADHDProps {
  setCurrentArticle?: (article: string) => void;
}

export function ArticleADHD({ setCurrentArticle }: ArticleADHDProps) {
  const sections = [
    {
      id: 'overview',
      title: 'Overview',
      onClick: (e: MouseEvent) => {
        e.preventDefault();
        setCurrentArticle?.('adhd-overview');
      }
    },
    {
      id: 'characteristics',
      title: 'Symptoms & Characteristics',
      onClick: (e: MouseEvent) => {
        e.preventDefault();
        setCurrentArticle?.('adhd-symptoms');
      }
    },
    {
      id: 'causes',
      title: 'Causes & Origins',
      onClick: (e: MouseEvent) => {
        e.preventDefault();
        setCurrentArticle?.('adhd-causes');
      }
    },
    {
      id: 'diagnosis',
      title: 'Testing & Diagnosing',
      onClick: (e: MouseEvent) => {
        e.preventDefault();
        setCurrentArticle?.('adhd-diagnosis');
      }
    },
    {
      id: 'support',
      title: 'Support & Management',
      onClick: (e: MouseEvent) => {
        e.preventDefault();
        setCurrentArticle?.('adhd-support');
      }
    },
    {
      id: 'living',
      title: 'Living with ADHD',
      onClick: (e: MouseEvent) => {
        e.preventDefault();
        setCurrentArticle?.('adhd-living');
      }
    },
  ];

  return (
    <article className="max-w-6xl mx-auto font-spartan animate-in fade-in duration-300 w-full min-w-0">
      <h1 className="pb-2 border-b-2 border-[#0c264d] mb-6 text-3xl font-normal text-[#0c264d]">
        <span className="md:hidden">ADHD</span>
        <span className="hidden md:block">Attention-Deficit/Hyperactivity Disorder (ADHD)</span>
      </h1>

      {/* INFOBOX FIRST (Top on Mobile, Left on Desktop), INTRO + QUICK LINKS SECOND */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6 items-start">
        <div className="w-full">
          <InfoBox
            title="ADHD"
            image="/images/adhd/adhd-main-infobox.webp"
            data={[
              { label: 'Other names', value: 'Attention deficit disorder (ADD), Hyperkinetic disorder' },
              { label: 'Specialty', value: 'Psychiatry, Pediatrics' },
              { label: 'Symptoms', value: 'Inattention, hyperactivity, impulsivity' },
              { label: 'Usual onset', value: 'Before age 12' },
              { label: 'Duration', value: 'Often lifelong' },
              { label: 'Frequency', value: '11.3% of children (ages 5-17, US), 3.1% of adults (US)' },
            ]}
          />
        </div>

        <div className="space-y-6">
          <p className="text-sm text-slate-700 leading-relaxed">
            <strong>Attention-deficit/hyperactivity disorder (ADHD)</strong> is a neurodevelopmental condition
            characterized by persistent patterns of inattention, hyperactivity, and impulsivity that shape daily
            functioning and development. It is a common neurodevelopmental profile in childhood that often
            continues into adulthood with evolving strengths and support needs.
          </p>

          <TableOfContents sections={sections} subtitle="QUICK LINKS" variant="navy" />
        </div>
      </div>

      <div className="space-y-8 mt-20 clear-both">
        {/* SECTION: OVERVIEW */}
        <section id="overview" className="bg-white border-2 border-[#2abcd4] rounded-lg p-6 shadow-sm flow-root">
          <ImageWithFallback
            src="/images/adhd/adhd-main-overview.webp"
            alt="ADHD Overview"
            className="w-56 max-w-full h-auto block mx-auto float-none md:float-right md:ml-6 mb-6 md:mb-4 mt-1 rounded-lg shadow-sm border border-[#2abcd4]"
          />
          <h2 className="text-[#0c264d] font-bold mb-4 text-2xl">Overview</h2>

          <p className="mb-4 text-sm text-slate-700 leading-relaxed">
            ADHD is a lifelong neurodevelopmental condition involving differences in attention, activity regulation, and impulsivity that can shape daily life. It is diagnosed in 11.3% of U.S. children (14.5% of boys and 8.0% of girls)<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup> and an estimated 3.1% of adults.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup> Understanding ADHD as a brain-based difference helps reduce stigma and supports meaningful accommodations.
          </p>

          <button
            onClick={(e) => {
              e.preventDefault();
              setCurrentArticle?.('adhd-overview');
            }}
            className="mt-2 px-4 py-2 bg-[#ffd166] text-[#0c264d] rounded hover:bg-[#0c264d] hover:text-white transition-colors font-bold"
          >
            Read more →
          </button>
        </section>

        {/* SECTION: CHARACTERISTICS */}
        <section id="characteristics" className="bg-white border-2 border-[#2abcd4] rounded-lg p-6 shadow-sm flow-root">
          <ImageWithFallback
            src="/images/adhd/adhd-main-symptoms.webp"
            alt="ADHD Symptoms"
            className="w-56 max-w-full h-auto block mx-auto float-none md:float-right md:ml-6 mb-6 md:mb-4 mt-1 rounded-lg shadow-sm border border-[#2abcd4]"
          />
          <h2 className="text-[#0c264d] font-bold mb-4 text-2xl">Symptoms &amp; Characteristics</h2>

          <p className="mb-4 text-sm text-slate-700 leading-relaxed">
            ADHD commonly presents across inattentive, hyperactive-impulsive, or combined patterns. Executive functioning differences—such as working memory, emotional regulation, and task initiation—often play a central role and shift as a person grows from childhood into adulthood.
          </p>
          <button
            onClick={(e) => {
              e.preventDefault();
              setCurrentArticle?.('adhd-symptoms');
            }}
            className="mt-2 px-4 py-2 bg-[#ffd166] text-[#0c264d] rounded hover:bg-[#0c264d] hover:text-white transition-colors font-bold"
          >
            Read more →
          </button>
        </section>

        {/* SECTION: CAUSES */}
        <section id="causes" className="bg-white border-2 border-[#2abcd4] rounded-lg p-6 shadow-sm flow-root">
          <ImageWithFallback
            src="/images/adhd/adhd-main-causes.webp"
            alt="ADHD Causes"
            className="w-56 max-w-full h-auto block mx-auto float-none md:float-right md:ml-6 mb-6 md:mb-4 mt-1 rounded-lg shadow-sm border border-[#2abcd4]"
          />
          <h2 className="text-[#0c264d] font-bold mb-4 text-2xl">Causes &amp; Origins</h2>

          <p className="mb-4 text-sm text-slate-700 leading-relaxed">
            ADHD arises from an interplay of genetic, neurological, and environmental factors, with high heritability estimated around 70–80%.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup> Brain imaging and neurobiology research point to differences in attention and self-regulation networks alongside dopamine and norepinephrine pathways.
          </p>
          <button
            onClick={(e) => {
              e.preventDefault();
              setCurrentArticle?.('adhd-causes');
            }}
            className="mt-2 px-4 py-2 bg-[#ffd166] text-[#0c264d] rounded hover:bg-[#0c264d] hover:text-white transition-colors font-bold"
          >
            Read more →
          </button>
        </section>

        {/* SECTION: DIAGNOSIS */}
        <section id="diagnosis" className="bg-white border-2 border-[#2abcd4] rounded-lg p-6 shadow-sm flow-root">
          <ImageWithFallback
            src="/images/adhd/adhd-main-diagnosis.webp"
            alt="ADHD Diagnosis"
            className="w-56 max-w-full h-auto block mx-auto float-none md:float-right md:ml-6 mb-6 md:mb-4 mt-1 rounded-lg shadow-sm border border-[#2abcd4]"
          />
          <h2 className="text-[#0c264d] font-bold mb-4 text-2xl">Testing &amp; Diagnosing</h2>

          <p className="mb-4 text-sm text-slate-700 leading-relaxed">
            A formal evaluation can happen at any age and involves gathering developmental history, rating scales, and clinical context across settings. Criteria include traits present before age 12, impact across environments, and thoughtful differential consideration of overlapping experiences such as anxiety or sleep differences.
          </p>
          <button
            onClick={(e) => {
              e.preventDefault();
              setCurrentArticle?.('adhd-diagnosis');
            }}
            className="mt-2 px-4 py-2 bg-[#ffd166] text-[#0c264d] rounded hover:bg-[#0c264d] hover:text-white transition-colors font-bold"
          >
            Read more →
          </button>
        </section>

        {/* SECTION: SUPPORT */}
        <section id="support" className="bg-white border-2 border-[#2abcd4] rounded-lg p-6 shadow-sm flow-root">
          <ImageWithFallback
            src="/images/adhd/adhd-main-support.webp"
            alt="ADHD Support"
            className="w-56 max-w-full h-auto block mx-auto float-none md:float-right md:ml-6 mb-6 md:mb-4 mt-1 rounded-lg shadow-sm border border-[#2abcd4]"
          />
          <h2 className="text-[#0c264d] font-bold mb-4 text-2xl">Support &amp; Management</h2>

          <p className="mb-4 text-sm text-slate-700 leading-relaxed">
            Effective support combines individualized accommodations, skill-building strategies, and—when chosen—medication options. Research indicates stimulants help roughly 70–80% of people,<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">4</sup> while non-stimulants benefit around 50–60%,<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">5</sup> working best alongside environments tailored to how the ADHD brain operates.
          </p>
          <button
            onClick={(e) => {
              e.preventDefault();
              setCurrentArticle?.('adhd-support');
            }}
            className="mt-2 px-4 py-2 bg-[#ffd166] text-[#0c264d] rounded hover:bg-[#0c264d] hover:text-white transition-colors font-bold"
          >
            Read more →
          </button>
        </section>

        {/* SECTION: LIVING */}
        <section id="living" className="bg-white border-2 border-[#2abcd4] rounded-lg p-6 shadow-sm flow-root">
          <ImageWithFallback
            src="/images/adhd/adhd-main-living.webp"
            alt="Living with ADHD"
            className="w-56 max-w-full h-auto block mx-auto float-none md:float-right md:ml-6 mb-6 md:mb-4 mt-1 rounded-lg shadow-sm border border-[#2abcd4]"
          />
          <h2 className="text-[#0c264d] font-bold mb-4 text-2xl">Living with ADHD</h2>

          <p className="mb-4 text-sm text-slate-700 leading-relaxed">
            With supportive environments and self-understanding, people with ADHD build rich, creative lives. Traits such as deep interest-driven focus, adaptability, energy, and inventive problem-solving can shine when paired with practical scaffolding, self-advocacy, and community connection.
          </p>
          <button
            onClick={(e) => {
              e.preventDefault();
              setCurrentArticle?.('adhd-living');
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
            <p>1. Centers for Disease Control and Prevention. (2022). Data and statistics about ADHD. U.S. Department of Health and Human Services.</p>
            <p>2. Kessler, R. C., Adler, L., Barkley, R., et al. (2006). The prevalence and correlates of adult ADHD in the United States: Results from the National Comorbidity Survey Replication. <i>American Journal of Psychiatry</i>.</p>
            <p>3. Faraone, S. V., &amp; Larsson, H. (2019). Genetics of attention deficit hyperactivity disorder. <i>Molecular Psychiatry</i>.</p>
            <p>4. Cortese, S., Adamo, N., Del Giovane, C., et al. (2018). Comparative efficacy and tolerability of medications for attention-deficit hyperactivity disorder in children, adolescents, and adults: A systematic review and network meta-analysis. <i>The Lancet Psychiatry</i>.</p>
            <p>5. Michelkoetter, U., &amp; Brams, M. (2010). Atomoxetine in the treatment of children and adolescents with ADHD. <i>Neuropsychiatric Disease and Treatment</i>.</p>
          </div>
        </div>

        {/* BACKGROUND SOURCES: CYAN */}
        <div>
          <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
            Background Sources
          </h4>
          <ul className="list-none text-xs space-y-3 text-slate-600 leading-relaxed p-0 m-0" style={{ textIndent: 0 }}>
            <li>American Psychiatric Association. (2013). <i>Diagnostic and statistical manual of mental disorders</i> (5th ed.). American Psychiatric Publishing.</li>
            <li>Children and Adults with Attention-Deficit/Hyperactivity Disorder (CHADD). (n.d.). About ADHD. National Resource Center on ADHD.</li>
            <li>Barkley, R. A. (2015). <i>Attention-deficit hyperactivity disorder: A handbook for diagnosis and treatment</i> (4th ed.). Guilford Press.</li>
          </ul>
        </div>
      </div>
    </article>
  );
}