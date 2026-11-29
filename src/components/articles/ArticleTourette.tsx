import type { MouseEvent } from 'react';
import { InfoBox } from '../InfoBox';
import { TableOfContents } from '../TableOfContents';
import { ImageWithFallback } from '../figma/ImageWithFallback';

interface ArticleTouretteProps {
  setCurrentArticle?: (article: string) => void;
}

export function ArticleTourette({ setCurrentArticle }: ArticleTouretteProps) {
  const sections = [
    {
      id: 'overview',
      title: 'Overview',
      onClick: (e: MouseEvent) => {
        e.preventDefault();
        setCurrentArticle?.('tourette-overview');
      }
    },
    {
      id: 'characteristics',
      title: 'Symptoms & Characteristics',
      onClick: (e: MouseEvent) => {
        e.preventDefault();
        setCurrentArticle?.('tourette-symptoms');
      }
    },
    {
      id: 'causes',
      title: 'Causes & Origins',
      onClick: (e: MouseEvent) => {
        e.preventDefault();
        setCurrentArticle?.('tourette-causes');
      }
    },
    {
      id: 'diagnosis',
      title: 'Testing & Diagnosing',
      onClick: (e: MouseEvent) => {
        e.preventDefault();
        setCurrentArticle?.('tourette-diagnosis');
      }
    },
    {
      id: 'support',
      title: 'Support & Management',
      onClick: (e: MouseEvent) => {
        e.preventDefault();
        setCurrentArticle?.('tourette-support');
      }
    },
    {
      id: 'living',
      title: 'Living with Tourette Syndrome',
      onClick: (e: MouseEvent) => {
        e.preventDefault();
        setCurrentArticle?.('tourette-living');
      }
    },
  ];

  return (
    <article className="max-w-6xl mx-auto font-spartan animate-in fade-in duration-300 w-full min-w-0">
      <h1 className="pb-2 border-b-2 border-[#0c264d] mb-6 text-3xl text-[#0c264d] font-normal">
        Tourette Syndrome
      </h1>

      {/* INFOBOX FIRST (Top on Mobile, Left on Desktop), INTRO + QUICK LINKS SECOND */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6 items-start">
        <div className="w-full">
          <InfoBox
            title="Tourette Syndrome"
            image="/images/tourette/tourette-main-infobox.webp"
            data={[
              { label: 'Other names', value: 'Tourette disorder, TS, Gilles de la Tourette syndrome' },
              { label: 'Specialty', value: 'Neurology, Psychiatry' },
              { label: 'Characteristics', value: 'Recurrent, involuntary motor and vocal tics' },
              { label: 'Usual onset', value: 'Ages 5–10' },
              { label: 'Duration', value: 'Often lifelong; frequently eases in adulthood' },
              { label: 'Frequency', value: 'Approximately 1 in 162 children' },
            ]}
          />
        </div>

        <div className="space-y-6">
          <p className="text-sm text-slate-700 leading-relaxed">
            <strong className="text-[#0c264d]">Tourette syndrome (TS)</strong> is a neurodevelopmental profile characterized by repetitive, involuntary movements and vocalizations known as tics. First described by French physician Georges Gilles de la Tourette in 1885, it typically emerges in childhood, varies widely from person to person, and has no bearing on a person's intellect, creativity, or potential.
          </p>

          <TableOfContents sections={sections} subtitle="QUICK LINKS" variant="navy" />
        </div>
      </div>

      <div className="space-y-8 mt-20 clear-both">
        {/* SECTION: OVERVIEW */}
        <section id="overview" className="bg-white border-2 border-[#2abcd4] rounded-lg p-6 shadow-sm flow-root">
          <ImageWithFallback
            src="/images/tourette/tourette-main-overview.webp"
            alt="Overview of Tourette syndrome"
            className="w-56 max-w-full h-auto block mx-auto float-none md:float-right md:ml-6 mb-6 md:mb-4 mt-1 rounded-lg shadow-sm border border-[#2abcd4]"
          />
          <h2 className="text-[#0c264d] font-bold mb-4 text-2xl">Overview</h2>
          <p className="mb-4 text-sm text-slate-700 leading-relaxed">
            Tourette syndrome affects roughly 1 in 162 children, with boys diagnosed approximately three to four times more frequently than girls.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup> Typically emerging between ages 5 and 10, this lifelong neurodevelopmental profile involves sudden, recurrent movements or vocalizations called tics that fluctuate naturally over time and are entirely unrelated to intelligence or character.
          </p>
          <button
            onClick={(e) => {
              e.preventDefault();
              setCurrentArticle?.('tourette-overview');
            }}
            className="mt-2 px-4 py-2 bg-[#ffd166] text-[#0c264d] rounded hover:bg-[#0c264d] hover:text-white transition-colors font-bold"
          >
            Read more →
          </button>
        </section>

        {/* SECTION: CHARACTERISTICS */}
        <section id="characteristics" className="bg-white border-2 border-[#2abcd4] rounded-lg p-6 shadow-sm flow-root">
          <ImageWithFallback
            src="/images/tourette/tourette-main-characteristics.webp"
            alt="Tourette Symptoms and Characteristics"
            className="w-56 max-w-full h-auto block mx-auto float-none md:float-right md:ml-6 mb-6 md:mb-4 mt-1 rounded-lg shadow-sm border border-[#2abcd4]"
          />
          <h2 className="text-[#0c264d] font-bold mb-4 text-2xl">Symptoms &amp; Characteristics</h2>
          <p className="mb-4 text-sm text-slate-700 leading-relaxed">
            Tourette syndrome involves both motor and vocal tics that wax and wane in intensity, spanning simple motions or sounds like blinking and throat clearing to complex movements and repeated phrases. Many people experience a physical buildup called a premonitory urge before a tic, and tics often shift in pattern over time—increasing with stress or excitement and easing during deep, absorbing focus or sleep.
          </p>
          <button
            onClick={(e) => {
              e.preventDefault();
              setCurrentArticle?.('tourette-symptoms');
            }}
            className="mt-2 px-4 py-2 bg-[#ffd166] text-[#0c264d] rounded hover:bg-[#0c264d] hover:text-white transition-colors font-bold"
          >
            Read more →
          </button>
        </section>

        {/* SECTION: CAUSES */}
        <section id="causes" className="bg-white border-2 border-[#2abcd4] rounded-lg p-6 shadow-sm flow-root">
          <ImageWithFallback
            src="/images/tourette/tourette-main-causes.webp"
            alt="Tourette Causes and Origins"
            className="w-56 max-w-full h-auto block mx-auto float-none md:float-right md:ml-6 mb-6 md:mb-4 mt-1 rounded-lg shadow-sm border border-[#2abcd4]"
          />
          <h2 className="text-[#0c264d] font-bold mb-4 text-2xl">Causes &amp; Origins</h2>
          <p className="mb-4 text-sm text-slate-700 leading-relaxed">
            Tourette syndrome arises from a complex interplay of inherited genetic factors and early neurodevelopment affecting brain circuits connecting the basal ganglia, thalamus, and frontal cortex. Research highlights variations in neurotransmitter signaling—particularly dopamine and serotonin pathways—that shape motor inhibition and explain why tics are involuntary neurological events rather than deliberate habits.
          </p>
          <button
            onClick={(e) => {
              e.preventDefault();
              setCurrentArticle?.('tourette-causes');
            }}
            className="mt-2 px-4 py-2 bg-[#ffd166] text-[#0c264d] rounded hover:bg-[#0c264d] hover:text-white transition-colors font-bold"
          >
            Read more →
          </button>
        </section>

        {/* SECTION: DIAGNOSIS */}
        <section id="diagnosis" className="bg-white border-2 border-[#2abcd4] rounded-lg p-6 shadow-sm flow-root">
          <ImageWithFallback
            src="/images/tourette/tourette-main-diagnosis.webp"
            alt="Tourette Testing and Diagnosis"
            className="w-56 max-w-full h-auto block mx-auto float-none md:float-right md:ml-6 mb-6 md:mb-4 mt-1 rounded-lg shadow-sm border border-[#2abcd4]"
          />
          <h2 className="text-[#0c264d] font-bold mb-4 text-2xl">Testing &amp; Diagnosing</h2>
          <p className="mb-4 text-sm text-slate-700 leading-relaxed">
            Under DSM-5-TR clinical criteria, Tourette syndrome is diagnosed when a person has experienced multiple motor tics and at least one vocal tic for more than a year, with onset before age 18.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup> Because no blood test or brain scan detects Tourette syndrome, specialists rely on a detailed developmental history and clinical evaluation that also screens for common co-occurring profiles such as ADHD or OCD.
          </p>
          <button
            onClick={(e) => {
              e.preventDefault();
              setCurrentArticle?.('tourette-diagnosis');
            }}
            className="mt-2 px-4 py-2 bg-[#ffd166] text-[#0c264d] rounded hover:bg-[#0c264d] hover:text-white transition-colors font-bold"
          >
            Read more →
          </button>
        </section>

        {/* SECTION: SUPPORT */}
        <section id="support" className="bg-white border-2 border-[#2abcd4] rounded-lg p-6 shadow-sm flow-root">
          <ImageWithFallback
            src="/images/tourette/tourette-main-support.webp"
            alt="Tourette Support and Management"
            className="w-56 max-w-full h-auto block mx-auto float-none md:float-right md:ml-6 mb-6 md:mb-4 mt-1 rounded-lg shadow-sm border border-[#2abcd4]"
          />
          <h2 className="text-[#0c264d] font-bold mb-4 text-2xl">Support &amp; Management</h2>
          <p className="mb-4 text-sm text-slate-700 leading-relaxed">
            While mild tics often need no clinical intervention, Comprehensive Behavioral Intervention for Tics (CBIT) is widely recommended as a first-line behavioral approach for building practical urge-management tools.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup> When helpful, individualized care may also incorporate medication alongside supportive classroom or workplace accommodations and peer education that foster understanding and reduce stigma.
          </p>
          <button
            onClick={(e) => {
              e.preventDefault();
              setCurrentArticle?.('tourette-support');
            }}
            className="mt-2 px-4 py-2 bg-[#ffd166] text-[#0c264d] rounded hover:bg-[#0c264d] hover:text-white transition-colors font-bold"
          >
            Read more →
          </button>
        </section>

        {/* SECTION: LIVING */}
        <section id="living" className="bg-white border-2 border-[#2abcd4] rounded-lg p-6 shadow-sm flow-root">
          <ImageWithFallback
            src="/images/tourette/tourette-main-living.webp"
            alt="Living with Tourette Syndrome"
            className="w-56 max-w-full h-auto block mx-auto float-none md:float-right md:ml-6 mb-6 md:mb-4 mt-1 rounded-lg shadow-sm border border-[#2abcd4]"
          />
          <h2 className="text-[#0c264d] font-bold mb-4 text-2xl">Living with Tourette Syndrome</h2>
          <p className="mb-4 text-sm text-slate-700 leading-relaxed">
            People with Tourette syndrome lead rich, accomplished lives across every profession and creative field, and for many, tics noticeably lessen during late adolescence or adulthood. Thriving long-term grows from self-acceptance, practical accommodations, confident self-advocacy, and supportive communities that look past misconceptions to recognize the whole person.
          </p>
          <button
            onClick={(e) => {
              e.preventDefault();
              setCurrentArticle?.('tourette-living');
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
            <p>1. Knight, T., et al. (2012). Prevalence of tic disorders: A systematic review and meta-analysis. <i>Pediatric Neurology</i>.</p>
            <p>2. American Psychiatric Association. (2022). <i>Diagnostic and Statistical Manual of Mental Disorders</i> (5th ed., text rev.). American Psychiatric Publishing.</p>
            <p>3. Pringsheim, T., et al. (2019). Practice guideline recommendations summary: Treatment of tics in people with Tourette syndrome and chronic tic disorders. <i>Neurology</i>.</p>
          </div>
        </div>

        {/* BACKGROUND SOURCES: CYAN */}
        <div>
          <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
            Background Sources
          </h4>
          <ul className="list-none text-xs space-y-3 text-slate-600 leading-relaxed p-0 m-0" style={{ textIndent: 0 }}>
            <li>Centers for Disease Control and Prevention. (2024). <i>Data and Statistics on Tourette Syndrome</i>. U.S. Department of Health and Human Services.</li>
            <li>Freeman, R. D., et al. (2000). An international perspective on Tourette syndrome: Selected findings from 3,500 individuals in 22 countries. <i>Developmental Medicine &amp; Child Neurology</i>.</li>
            <li>Hirschtritt, M. E., et al. (2015). Lifetime prevalence, age of risk, and genetic relationships of comorbid psychiatric disorders in Tourette syndrome. <i>JAMA Psychiatry</i>.</li>
            <li>Jankovic, J. (2001). Tourette's syndrome. <i>New England Journal of Medicine</i>.</li>
            <li>Leckman, J. F. (2002). Tourette's syndrome. <i>The Lancet</i>.</li>
            <li>Mink, J. W. (2001). Basal ganglia dysfunction in Tourette's syndrome: A new hypothesis. <i>Pediatric Neurology</i>.</li>
            <li>Robertson, M. M., et al. (2009). The international prevalence, epidemiology, and clinical phenomenology of Tourette syndrome: A cross-cultural perspective. <i>Journal of Psychosomatic Research</i>.</li>
            <li>Roessner, V., et al. (2011). European clinical guidelines for Tourette syndrome and other tic disorders. Part II: Pharmacological treatment. <i>European Child &amp; Adolescent Psychiatry</i>.</li>
            <li>Singer, H. S. (2005). Tourette's syndrome: From behaviour to biology. <i>The Lancet Neurology</i>.</li>
            <li>World Health Organization. (2018). <i>International Classification of Diseases for Mortality and Morbidity Statistics</i> (11th ed.). WHO.</li>
          </ul>
        </div>
      </div>
    </article>
  );
}