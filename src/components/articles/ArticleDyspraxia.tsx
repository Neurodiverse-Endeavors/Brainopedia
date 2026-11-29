import type { MouseEvent } from 'react';
import { InfoBox } from '../InfoBox';
import { TableOfContents } from '../TableOfContents';
import { ImageWithFallback } from '../figma/ImageWithFallback';

interface ArticleDyspraxiaProps {
  setCurrentArticle?: (article: string) => void;
}

export function ArticleDyspraxia({ setCurrentArticle }: ArticleDyspraxiaProps) {
  const sections = [
    {
      id: 'overview',
      title: 'Overview',
      onClick: (e: MouseEvent) => {
        e.preventDefault();
        setCurrentArticle?.('dyspraxia-overview');
      }
    },
    {
      id: 'characteristics',
      title: 'Symptoms & Characteristics',
      onClick: (e: MouseEvent) => {
        e.preventDefault();
        setCurrentArticle?.('dyspraxia-symptoms');
      }
    },
    {
      id: 'causes',
      title: 'Causes & Origins',
      onClick: (e: MouseEvent) => {
        e.preventDefault();
        setCurrentArticle?.('dyspraxia-causes');
      }
    },
    {
      id: 'diagnosis',
      title: 'Testing & Diagnosing',
      onClick: (e: MouseEvent) => {
        e.preventDefault();
        setCurrentArticle?.('dyspraxia-diagnosis');
      }
    },
    {
      id: 'support',
      title: 'Support & Management',
      onClick: (e: MouseEvent) => {
        e.preventDefault();
        setCurrentArticle?.('dyspraxia-support');
      }
    },
    {
      id: 'living',
      title: 'Living with Dyspraxia',
      onClick: (e: MouseEvent) => {
        e.preventDefault();
        setCurrentArticle?.('dyspraxia-living');
      }
    },
  ];

  return (
    <article className="max-w-6xl mx-auto font-spartan animate-in fade-in duration-300 w-full min-w-0">
      <h1 className="pb-2 border-b-2 border-[#0c264d] mb-6 text-3xl text-[#0c264d] font-normal">
        Dyspraxia (Developmental Coordination Disorder)
      </h1>

      {/* INFOBOX FIRST (Top on Mobile, Left on Desktop), INTRO + QUICK LINKS SECOND */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6 items-start">
        <div className="w-full">
          <InfoBox
            title="Dyspraxia (Developmental Coordination Disorder)"
            image="/images/dyspraxia/dyspraxia-main-infobox.webp"
            data={[
              { label: 'Other names', value: 'Developmental Coordination Disorder (DCD), Motor Learning Differences' },
              { label: 'Specialty', value: 'Occupational Therapy, Neurology, Pediatrics' },
              { label: 'Characteristics', value: 'Motor planning, balance, and fine/gross coordination differences' },
              { label: 'Usual onset', value: 'Present from early life, noticed in early childhood' },
              { label: 'Duration', value: 'Lifelong' },
              { label: 'Frequency', value: '5–6% of school-aged children' },
            ]}
          />
        </div>

        <div className="space-y-6">
          <p className="text-sm text-slate-700 leading-relaxed">
            <strong className="text-[#0c264d]">Dyspraxia</strong>, also known as <strong className="text-[#0c264d]">Developmental Coordination Disorder (DCD)</strong>, is a neurodevelopmental profile that shapes how the brain plans, sequences, and coordinates physical movement. Representing a distinct neurological variation unrelated to intelligence or effort, dyspraxia often pairs motor-planning differences with strong verbal reasoning, empathy, and creative problem-solving.
          </p>

          <TableOfContents sections={sections} subtitle="QUICK LINKS" variant="navy" />
        </div>
      </div>

      <div className="space-y-8 mt-20 clear-both">
        {/* SECTION: OVERVIEW */}
        <section id="overview" className="bg-white border-2 border-[#2abcd4] rounded-lg p-6 shadow-sm flow-root">
          <ImageWithFallback
            src="/images/dyspraxia/dyspraxia-overview-intro.webp"
            alt="Overview of Dyspraxia"
            className="w-56 max-w-full h-auto block mx-auto float-none md:float-right md:ml-6 mb-6 md:mb-4 mt-1 rounded-lg shadow-sm border border-[#2abcd4]"
          />
          <h2 className="text-[#0c264d] font-bold mb-4 text-2xl">Overview</h2>
          <p className="mb-4 text-sm text-slate-700 leading-relaxed">
            Affecting an estimated 5–6% of school-aged children, dyspraxia (DCD) is a lifelong neurodevelopmental profile that shapes how the brain plans, sequences, and coordinates physical movements.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup> Although it frequently co-occurs with neurodivergent profiles such as ADHD or dyslexia, dyspraxia is a distinct neurological variation that often pairs motor-planning differences with strong verbal reasoning, empathy, and creative problem-solving.
          </p>
          <button
            onClick={(e) => {
              e.preventDefault();
              setCurrentArticle?.('dyspraxia-overview');
            }}
            className="mt-2 px-4 py-2 bg-[#ffd166] text-[#0c264d] rounded hover:bg-[#0c264d] hover:text-white transition-colors font-bold"
          >
            Read more →
          </button>
        </section>

        {/* SECTION: CHARACTERISTICS */}
        <section id="characteristics" className="bg-white border-2 border-[#2abcd4] rounded-lg p-6 shadow-sm flow-root">
          <ImageWithFallback
            src="/images/dyspraxia/dyspraxia-symptoms-intro.webp"
            alt="Symptoms of Dyspraxia"
            className="w-56 max-w-full h-auto block mx-auto float-none md:float-right md:ml-6 mb-6 md:mb-4 mt-1 rounded-lg shadow-sm border border-[#2abcd4]"
          />
          <h2 className="text-[#0c264d] font-bold mb-4 text-2xl">Symptoms &amp; Characteristics</h2>
          <p className="mb-4 text-sm text-slate-700 leading-relaxed">
            People with dyspraxia commonly navigate differences in balance, spatial awareness, and fine or gross motor coordination—making tasks like handwriting, tying laces, or learning complex physical routines more effortful. Beyond movement, dyspraxia can also shape working memory, time estimation, and multi-step planning while often coexisting with deep creativity, determination, and big-picture thinking.
          </p>
          <button
            onClick={(e) => {
              e.preventDefault();
              setCurrentArticle?.('dyspraxia-symptoms');
            }}
            className="mt-2 px-4 py-2 bg-[#ffd166] text-[#0c264d] rounded hover:bg-[#0c264d] hover:text-white transition-colors font-bold"
          >
            Read more →
          </button>
        </section>

        {/* SECTION: CAUSES */}
        <section id="causes" className="bg-white border-2 border-[#2abcd4] rounded-lg p-6 shadow-sm flow-root">
          <ImageWithFallback
            src="/images/dyspraxia/dyspraxia-causes-intro.webp"
            alt="Causes of Dyspraxia"
            className="w-56 max-w-full h-auto block mx-auto float-none md:float-right md:ml-6 mb-6 md:mb-4 mt-1 rounded-lg shadow-sm border border-[#2abcd4]"
          />
          <h2 className="text-[#0c264d] font-bold mb-4 text-2xl">Causes &amp; Origins</h2>
          <p className="mb-4 text-sm text-slate-700 leading-relaxed">
            Neuroimaging research shows that dyspraxia involves distinct activation and connectivity across brain networks coordinating movement planning, including the motor cortex, cerebellum, and parietal pathways.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup> Present from early development and often seen across families, it reflects a natural neurobiological variation in motor-control wiring rather than a lack of intelligence or practice.
          </p>
          <button
            onClick={(e) => {
              e.preventDefault();
              setCurrentArticle?.('dyspraxia-causes');
            }}
            className="mt-2 px-4 py-2 bg-[#ffd166] text-[#0c264d] rounded hover:bg-[#0c264d] hover:text-white transition-colors font-bold"
          >
            Read more →
          </button>
        </section>

        {/* SECTION: DIAGNOSIS */}
        <section id="diagnosis" className="bg-white border-2 border-[#2abcd4] rounded-lg p-6 shadow-sm flow-root">
          <ImageWithFallback
            src="/images/dyspraxia/dyspraxia-diagnosis-intro.webp"
            alt="Diagnosing Dyspraxia"
            className="w-56 max-w-full h-auto block mx-auto float-none md:float-right md:ml-6 mb-6 md:mb-4 mt-1 rounded-lg shadow-sm border border-[#2abcd4]"
          />
          <h2 className="text-[#0c264d] font-bold mb-4 text-2xl">Testing &amp; Diagnosing</h2>
          <p className="mb-4 text-sm text-slate-700 leading-relaxed">
            Identification relies on a comprehensive evaluation by specialists such as occupational therapists or developmental pediatricians assessing fine motor precision, gross motor coordination, and daily functional impact. This thorough assessment rules out other medical or neurological conditions and unlocks targeted therapies and practical accommodations across school, home, and work.
          </p>
          <button
            onClick={(e) => {
              e.preventDefault();
              setCurrentArticle?.('dyspraxia-diagnosis');
            }}
            className="mt-2 px-4 py-2 bg-[#ffd166] text-[#0c264d] rounded hover:bg-[#0c264d] hover:text-white transition-colors font-bold"
          >
            Read more →
          </button>
        </section>

        {/* SECTION: SUPPORT */}
        <section id="support" className="bg-white border-2 border-[#2abcd4] rounded-lg p-6 shadow-sm flow-root">
          <ImageWithFallback
            src="/images/dyspraxia/dyspraxia-support-intro.webp"
            alt="Support for Dyspraxia"
            className="w-56 max-w-full h-auto block mx-auto float-none md:float-right md:ml-6 mb-6 md:mb-4 mt-1 rounded-lg shadow-sm border border-[#2abcd4]"
          />
          <h2 className="text-[#0c264d] font-bold mb-4 text-2xl">Support &amp; Management</h2>
          <p className="mb-4 text-sm text-slate-700 leading-relaxed">
            Effective support combines task-oriented occupational and physical therapy with practical accommodations such as speech-to-text tools, keyboarding, visual checklists, and flexible physical activities. Breaking multi-step routines into clear, manageable stages reduces motor fatigue and allows learners to showcase their full conceptual abilities.
          </p>
          <button
            onClick={(e) => {
              e.preventDefault();
              setCurrentArticle?.('dyspraxia-support');
            }}
            className="mt-2 px-4 py-2 bg-[#ffd166] text-[#0c264d] rounded hover:bg-[#0c264d] hover:text-white transition-colors font-bold"
          >
            Read more →
          </button>
        </section>

        {/* SECTION: LIVING */}
        <section id="living" className="bg-white border-2 border-[#2abcd4] rounded-lg p-6 shadow-sm flow-root">
          <ImageWithFallback
            src="/images/dyspraxia/dyspraxia-living-intro.webp"
            alt="Living with Dyspraxia"
            className="w-56 max-w-full h-auto block mx-auto float-none md:float-right md:ml-6 mb-6 md:mb-4 mt-1 rounded-lg shadow-sm border border-[#2abcd4]"
          />
          <h2 className="text-[#0c264d] font-bold mb-4 text-2xl">Living with Dyspraxia</h2>
          <p className="mb-4 text-sm text-slate-700 leading-relaxed">
            With self-understanding and tailored environmental scaffolding, people with dyspraxia build rewarding lives and frequently shine in fields that draw on verbal communication, strategic thinking, empathy, and creative problem-solving. Thriving across the lifespan centers on confident self-advocacy, accessible digital tools, and personalized daily strategies that work with the brain's unique motor-planning style.
          </p>
          <button
            onClick={(e) => {
              e.preventDefault();
              setCurrentArticle?.('dyspraxia-living');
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
            <p>1. Blank, R., Barnett, A. L., Cairney, J., et al. (2019). International clinical practice recommendations on the definition, diagnosis, assessment, intervention, and psychosocial aspects of developmental coordination disorder. <i>Developmental Medicine &amp; Child Neurology</i>.</p>
            <p>2. Zwicker, J. G., Missiuna, C., Harris, S. R., &amp; Boyd, L. A. (2011). Brain activation of children with developmental coordination disorder is different than peers. <i>Pediatrics</i>.</p>
          </div>
        </div>

        {/* BACKGROUND SOURCES: CYAN */}
        <div>
          <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
            Background Sources
          </h4>
          <ul className="list-none text-xs space-y-3 text-slate-600 leading-relaxed p-0 m-0" style={{ textIndent: 0 }}>
            <li>American Psychiatric Association. (2022). <i>Diagnostic and Statistical Manual of Mental Disorders</i> (5th ed., text rev.). American Psychiatric Publishing.</li>
            <li>Lingam, R., Hunt, L., Golding, J., Jongmans, M., &amp; Emond, A. (2009). Prevalence of developmental coordination disorder using the DSM-IV at 7 years of age: A UK population-based study. <i>Pediatrics</i>.</li>
          </ul>
        </div>
      </div>
    </article>
  );
}