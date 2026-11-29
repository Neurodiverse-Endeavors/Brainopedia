import type { MouseEvent } from 'react';
import { InfoBox } from '../InfoBox';
import { TableOfContents } from '../TableOfContents';
import { ImageWithFallback } from '../figma/ImageWithFallback';

interface ArticlePANDASProps {
  setCurrentArticle?: (article: string) => void;
}

export function ArticlePANDAS({ setCurrentArticle }: ArticlePANDASProps) {
  const sections = [
    {
      id: 'overview',
      title: 'Overview',
      onClick: (e: MouseEvent) => {
        e.preventDefault();
        setCurrentArticle?.('pandas-overview');
      }
    },
    {
      id: 'characteristics',
      title: 'Symptoms & Characteristics',
      onClick: (e: MouseEvent) => {
        e.preventDefault();
        setCurrentArticle?.('pandas-symptoms');
      }
    },
    {
      id: 'causes',
      title: 'Causes & Origins',
      onClick: (e: MouseEvent) => {
        e.preventDefault();
        setCurrentArticle?.('pandas-causes');
      }
    },
    {
      id: 'diagnosis',
      title: 'Testing & Diagnosing',
      onClick: (e: MouseEvent) => {
        e.preventDefault();
        setCurrentArticle?.('pandas-diagnosis');
      }
    },
    {
      id: 'support',
      title: 'Support & Management',
      onClick: (e: MouseEvent) => {
        e.preventDefault();
        setCurrentArticle?.('pandas-support');
      }
    },
    {
      id: 'living',
      title: 'Living with PANDAS/PANS',
      onClick: (e: MouseEvent) => {
        e.preventDefault();
        setCurrentArticle?.('pandas-living');
      }
    },
  ];

  return (
    <article className="max-w-6xl mx-auto font-spartan animate-in fade-in duration-300 w-full min-w-0">
      <h1 className="pb-2 border-b-2 border-[#0c264d] mb-6 text-3xl text-[#0c264d] font-normal">
        PANDAS &amp; PANS
      </h1>

      {/* INFOBOX FIRST (Top on Mobile, Left on Desktop), INTRO + QUICK LINKS SECOND */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6 items-start">
        <div className="w-full">
          <InfoBox
            title="PANDAS & PANS"
            image="/images/pandas/pandas-main-infobox.webp"
            data={[
              { label: 'Full names', value: 'Pediatric Autoimmune Neuropsychiatric Disorders Associated with Streptococcal Infections (PANDAS) & Pediatric Acute-onset Neuropsychiatric Syndrome (PANS)' },
              { label: 'Specialty', value: 'Pediatric Neurology, Immunology, Psychiatry' },
              { label: 'Cause', value: 'Autoimmune neuroinflammatory response to infections or environmental triggers' },
              { label: 'Age of onset', value: 'Prepubertal (typically ages 3 to puberty)' },
              { label: 'Duration', value: 'Variable (episodic, manageable, or resolves with treatment)' },
              { label: 'Primary features', value: 'Sudden-onset OCD, restricted eating, and/or tics' },
            ]}
          />
        </div>

        <div className="space-y-6">
          <p className="text-sm text-slate-700 leading-relaxed">
            <strong className="text-[#0c264d]">PANDAS and PANS</strong> are neuroimmune conditions in which an infection or environmental trigger sparks an autoimmune response affecting the brain, leading to a sudden onset of neuropsychiatric symptoms in children. Understanding these acquired conditions as treatable, biologically driven shifts in brain inflammation helps families pursue timely medical care and compassionate support.
          </p>

          <TableOfContents sections={sections} subtitle="QUICK LINKS" variant="navy" />
        </div>
      </div>

      <div className="space-y-8 mt-20 clear-both">
        {/* SECTION: OVERVIEW */}
        <section id="overview" className="bg-white border-2 border-[#2abcd4] rounded-lg p-6 shadow-sm flow-root">
          <ImageWithFallback
            src="/images/pandas/pandas-overview-intro.webp"
            alt="Immune system and autoimmune brain inflammation"
            className="w-56 max-w-full h-auto block mx-auto float-none md:float-right md:ml-6 mb-6 md:mb-4 mt-1 rounded-lg shadow-sm border border-[#2abcd4]"
          />
          <h2 className="text-[#0c264d] font-bold mb-4 text-2xl">Overview</h2>
          <p className="mb-4 text-sm text-slate-700 leading-relaxed">
            PANDAS and PANS occur when an infection or immune trigger prompts misdirected antibodies to cross the blood-brain barrier and inflame the basal ganglia, first defined through the PANDAS clinical criteria in 1998.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup> This acute neuroinflammation causes a sudden onset of obsessive-compulsive symptoms or motor tics, yet with timely recognition and compassionate medical care, many children stabilize and regain their baseline functioning.
          </p>
          <button
            onClick={(e) => {
              e.preventDefault();
              setCurrentArticle?.('pandas-overview');
            }}
            className="mt-2 px-4 py-2 bg-[#ffd166] text-[#0c264d] rounded hover:bg-[#0c264d] hover:text-white transition-colors font-bold"
          >
            Read more →
          </button>
        </section>

        {/* SECTION: CHARACTERISTICS */}
        <section id="characteristics" className="bg-white border-2 border-[#2abcd4] rounded-lg p-6 shadow-sm flow-root">
          <ImageWithFallback
            src="/images/pandas/pandas-symptoms-intro.webp"
            alt="Child anxiety and behavioral changes in PANDAS"
            className="w-56 max-w-full h-auto block mx-auto float-none md:float-right md:ml-6 mb-6 md:mb-4 mt-1 rounded-lg shadow-sm border border-[#2abcd4]"
          />
          <h2 className="text-[#0c264d] font-bold mb-4 text-2xl">Symptoms &amp; Characteristics</h2>
          <p className="mb-4 text-sm text-slate-700 leading-relaxed">
            The defining hallmark of both PANDAS and PANS is an abrupt, dramatic onset of obsessive-compulsive behaviors, restrictive eating, or motor and vocal tics following an immune trigger. Alongside these core features, children often experience sudden separation anxiety, emotional lability, sensory sensitivity, temporary skill regression, and sleep disruption—reflecting treatable brain inflammation rather than intentional behavior.
          </p>
          <button
            onClick={(e) => {
              e.preventDefault();
              setCurrentArticle?.('pandas-symptoms');
            }}
            className="mt-2 px-4 py-2 bg-[#ffd166] text-[#0c264d] rounded hover:bg-[#0c264d] hover:text-white transition-colors font-bold"
          >
            Read more →
          </button>
        </section>

        {/* SECTION: CAUSES */}
        <section id="causes" className="bg-white border-2 border-[#2abcd4] rounded-lg p-6 shadow-sm flow-root">
          <ImageWithFallback
            src="/images/pandas/pandas-causes-intro.webp"
            alt="Streptococcal infection triggering PANDAS"
            className="w-56 max-w-full h-auto block mx-auto float-none md:float-right md:ml-6 mb-6 md:mb-4 mt-1 rounded-lg shadow-sm border border-[#2abcd4]"
          />
          <h2 className="text-[#0c264d] font-bold mb-4 text-2xl">Causes &amp; Origins</h2>
          <p className="mb-4 text-sm text-slate-700 leading-relaxed">
            While both share an underlying neuroimmune inflammatory pathway, PANDAS is a specific subset linked to Group A Streptococcal infections, whereas the broader PANS clinical criteria encompass additional triggers such as mycoplasma, influenza, Lyme disease, or environmental stressors.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup> Regardless of the initial trigger, the misdirected immune response targets basal ganglia circuits involved in movement and habit regulation, sparking rapid shifts in cognition, emotion, and motor control.
          </p>
          <button
            onClick={(e) => {
              e.preventDefault();
              setCurrentArticle?.('pandas-causes');
            }}
            className="mt-2 px-4 py-2 bg-[#ffd166] text-[#0c264d] rounded hover:bg-[#0c264d] hover:text-white transition-colors font-bold"
          >
            Read more →
          </button>
        </section>

        {/* SECTION: DIAGNOSIS */}
        <section id="diagnosis" className="bg-white border-2 border-[#2abcd4] rounded-lg p-6 shadow-sm flow-root">
          <ImageWithFallback
            src="/images/pandas/pandas-diagnosis-intro.webp"
            alt="Medical testing and diagnosis for PANDAS"
            className="w-56 max-w-full h-auto block mx-auto float-none md:float-right md:ml-6 mb-6 md:mb-4 mt-1 rounded-lg shadow-sm border border-[#2abcd4]"
          />
          <h2 className="text-[#0c264d] font-bold mb-4 text-2xl">Testing &amp; Diagnosing</h2>
          <p className="mb-4 text-sm text-slate-700 leading-relaxed">
            Because no single lab test confirms PANDAS or PANS, diagnosis relies on a thorough clinical evaluation documenting acute, prepubertal onset of OCD, restricted eating, or tics alongside ruling out other medical or neurological explanations. Clinicians commonly use throat swabs, blood antibody panels, and multidisciplinary neuropsychiatric assessments to clarify the immune trigger and guide timely, individualized care.
          </p>
          <button
            onClick={(e) => {
              e.preventDefault();
              setCurrentArticle?.('pandas-diagnosis');
            }}
            className="mt-2 px-4 py-2 bg-[#ffd166] text-[#0c264d] rounded hover:bg-[#0c264d] hover:text-white transition-colors font-bold"
          >
            Read more →
          </button>
        </section>

        {/* SECTION: SUPPORT */}
        <section id="support" className="bg-white border-2 border-[#2abcd4] rounded-lg p-6 shadow-sm flow-root">
          <ImageWithFallback
            src="/images/pandas/pandas-support-intro.webp"
            alt="Treatment and therapy for children with PANDAS"
            className="w-56 max-w-full h-auto block mx-auto float-none md:float-right md:ml-6 mb-6 md:mb-4 mt-1 rounded-lg shadow-sm border border-[#2abcd4]"
          />
          <h2 className="text-[#0c264d] font-bold mb-4 text-2xl">Support &amp; Management</h2>
          <p className="mb-4 text-sm text-slate-700 leading-relaxed">
            Comprehensive care addresses both the underlying trigger and brain inflammation—combining targeted antimicrobials when infection is present with anti-inflammatory or immunomodulatory options such as NSAIDs, corticosteroids, or intravenous immunoglobulin (IVIG) for severe flares. Pairing medical care with neuro-affirming Cognitive Behavioral Therapy (CBT), symptom-targeted support, and flexible school accommodations helps children feel safe and supported during recovery.
          </p>
          <button
            onClick={(e) => {
              e.preventDefault();
              setCurrentArticle?.('pandas-support');
            }}
            className="mt-2 px-4 py-2 bg-[#ffd166] text-[#0c264d] rounded hover:bg-[#0c264d] hover:text-white transition-colors font-bold"
          >
            Read more →
          </button>
        </section>

        {/* SECTION: LIVING */}
        <section id="living" className="bg-white border-2 border-[#2abcd4] rounded-lg p-6 shadow-sm flow-root">
          <ImageWithFallback
            src="/images/pandas/pandas-living-intro.webp"
            alt="Family support and child recovery from PANDAS"
            className="w-56 max-w-full h-auto block mx-auto float-none md:float-right md:ml-6 mb-6 md:mb-4 mt-1 rounded-lg shadow-sm border border-[#2abcd4]"
          />
          <h2 className="text-[#0c264d] font-bold mb-4 text-2xl">Living with PANDAS/PANS</h2>
          <p className="mb-4 text-sm text-slate-700 leading-relaxed">
            Because PANDAS and PANS can follow an episodic course—with many children recovering fully while others experience flares after new illnesses—proactive infection prevention and collaborative care plans make a meaningful difference. With informed medical teams, responsive educational accommodations, and strong family advocacy, children and young adults navigate flares more smoothly and return to their full curiosity, talents, and daily joy.
          </p>
          <button
            onClick={(e) => {
              e.preventDefault();
              setCurrentArticle?.('pandas-living');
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
            <p>1. Swedo, S. E., Leonard, H. L., Garvey, M., et al. (1998). Pediatric autoimmune neuropsychiatric disorders associated with streptococcal infections: Clinical description of the first 50 cases. <i>American Journal of Psychiatry</i>.</p>
            <p>2. Swedo, S. E., Leckman, J. F., &amp; Rose, N. R. (2012). From research subgroup to clinical syndrome: Modifying the PANDAS criteria to describe PANS (pediatric acute-onset neuropsychiatric syndrome). <i>Pediatrics &amp; Therapeutics</i>.</p>
          </div>
        </div>

        {/* BACKGROUND SOURCES: CYAN */}
        <div>
          <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
            Background Sources
          </h4>
          <ul className="list-none text-xs space-y-3 text-slate-600 leading-relaxed p-0 m-0" style={{ textIndent: 0 }}>
            <li>Frankovich, J., Thienemann, M., Pearlstein, J., Crable, A., Brown, K., &amp; Chang, K. (2015). Multidisciplinary clinic dedicated to treating youth with pediatric acute-onset neuropsychiatric syndrome: Presenting characteristics of the first 47 consecutive patients. <i>Journal of Child and Adolescent Psychopharmacology</i>.</li>
            <li>Murphy, T. K., Storch, E. A., Turner, A., Reid, J. M., Tan, J., &amp; Lewin, A. B. (2010). Maternal history of autoimmune disease in children presenting with tics and/or obsessive-compulsive disorder. <i>Journal of Neuroimmunology</i>.</li>
            <li>Williams, K. A., &amp; Swedo, S. E. (2015). Post-infectious autoimmune disorders: Sydenham's chorea, PANDAS and beyond. <i>Brain Research</i>.</li>
          </ul>
        </div>
      </div>
    </article>
  );
}