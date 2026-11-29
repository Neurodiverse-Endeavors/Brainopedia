import type { MouseEvent } from 'react';
import { InfoBox } from '../InfoBox';
import { TableOfContents } from '../TableOfContents';
import { ImageWithFallback } from '../figma/ImageWithFallback';

interface ArticleIntellectualDisabilityProps {
  setCurrentArticle?: (article: string) => void;
}

export function ArticleIntellectualDisability({ setCurrentArticle }: ArticleIntellectualDisabilityProps) {
  const sections = [
    {
      id: 'overview',
      title: 'Overview',
      onClick: (e: MouseEvent) => {
        e.preventDefault();
        setCurrentArticle?.('intellectual-disability-overview');
      }
    },
    {
      id: 'characteristics',
      title: 'Symptoms & Characteristics',
      onClick: (e: MouseEvent) => {
        e.preventDefault();
        setCurrentArticle?.('intellectual-disability-symptoms');
      }
    },
    {
      id: 'causes',
      title: 'Causes & Origins',
      onClick: (e: MouseEvent) => {
        e.preventDefault();
        setCurrentArticle?.('intellectual-disability-causes');
      }
    },
    {
      id: 'diagnosis',
      title: 'Testing & Diagnosing',
      onClick: (e: MouseEvent) => {
        e.preventDefault();
        setCurrentArticle?.('intellectual-disability-diagnosis');
      }
    },
    {
      id: 'support',
      title: 'Support & Management',
      onClick: (e: MouseEvent) => {
        e.preventDefault();
        setCurrentArticle?.('intellectual-disability-support');
      }
    },
    {
      id: 'living',
      title: 'Living with Intellectual Disability',
      onClick: (e: MouseEvent) => {
        e.preventDefault();
        setCurrentArticle?.('intellectual-disability-living');
      }
    },
  ];

  return (
    <article className="max-w-6xl mx-auto font-spartan animate-in fade-in duration-300 w-full min-w-0">
      <h1 className="pb-2 border-b-2 border-[#0c264d] mb-6 text-3xl text-[#0c264d] font-normal">
        Intellectual Disability (ID)
      </h1>

      {/* INFOBOX FIRST (Top on Mobile, Left on Desktop), INTRO + QUICK LINKS SECOND */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6 items-start">
        <div className="w-full">
          <InfoBox
            title="Intellectual Disability"
            image="/images/intellectual-disability/intellectual-disability-main-infobox.webp"
            data={[
              { label: 'Other names', value: 'ID, Intellectual developmental disorder' },
              { label: 'Specialty', value: 'Developmental Medicine, Psychology' },
              { label: 'Characteristics', value: 'Individualized cognitive and adaptive support needs' },
              { label: 'Onset', value: 'During developmental period (before age 18)' },
              { label: 'Duration', value: 'Lifelong' },
              { label: 'Frequency', value: 'Approximately 1–3% of global population' },
            ]}
          />
        </div>

        <div className="space-y-6">
          <p className="text-sm text-slate-700 leading-relaxed">
            <strong className="text-[#0c264d]">Intellectual Disability (ID)</strong>, also known as intellectual developmental disorder, is a neurodevelopmental profile characterized by distinct differences in intellectual reasoning and adaptive everyday skills (conceptual, social, and practical). Encompassing a wide spectrum of cognitive functioning, ID represents a neurotype with individualized support needs paired with meaningful personal strengths and community contributions.
          </p>

          <TableOfContents sections={sections} subtitle="QUICK LINKS" variant="navy" />
        </div>
      </div>

      <div className="space-y-8 mt-20 clear-both">
        {/* SECTION: OVERVIEW */}
        <section id="overview" className="bg-white border-2 border-[#2abcd4] rounded-lg p-6 shadow-sm flow-root">
          <ImageWithFallback
            src="/images/intellectual-disability/intellectual-disability-overview-intro.webp"
            alt="Learning and cognitive development - understanding intellectual disability"
            className="w-56 max-w-full h-auto block mx-auto float-none md:float-right md:ml-6 mb-6 md:mb-4 mt-1 rounded-lg shadow-sm border border-[#2abcd4]"
          />
          <h2 className="text-[#0c264d] font-bold mb-4 text-2xl">Overview</h2>
          <p className="mb-4 text-sm text-slate-700 leading-relaxed">
            Intellectual disability (ID) affects an estimated 1–3% of the global population and encompasses a wide, diverse spectrum of cognitive and adaptive profiles.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup> With person-centered supports and accessible environments, people with ID lead fulfilling, self-determined lives and contribute meaningfully across their communities.
          </p>
          <button
            onClick={(e) => {
              e.preventDefault();
              setCurrentArticle?.('intellectual-disability-overview');
            }}
            className="mt-2 px-4 py-2 bg-[#ffd166] text-[#0c264d] rounded hover:bg-[#0c264d] hover:text-white transition-colors font-bold"
          >
            Read more →
          </button>
        </section>

        {/* SECTION: CHARACTERISTICS */}
        <section id="characteristics" className="bg-white border-2 border-[#2abcd4] rounded-lg p-6 shadow-sm flow-root">
          <ImageWithFallback
            src="/images/intellectual-disability/intellectual-disability-symptoms-intro.webp"
            alt="Adaptive skills and daily living - characteristics of ID"
            className="w-56 max-w-full h-auto block mx-auto float-none md:float-right md:ml-6 mb-6 md:mb-4 mt-1 rounded-lg shadow-sm border border-[#2abcd4]"
          />
          <h2 className="text-[#0c264d] font-bold mb-4 text-2xl">Symptoms &amp; Characteristics</h2>
          <p className="mb-4 text-sm text-slate-700 leading-relaxed">
            ID involves individualized support needs across conceptual, social, and practical adaptive skills, ranging from intermittent assistance to comprehensive daily care. Alongside these needs, individuals frequently bring notable strengths in emotional warmth, deep loyalty, hands-on learning, and authentic social connection.
          </p>
          <button
            onClick={(e) => {
              e.preventDefault();
              setCurrentArticle?.('intellectual-disability-symptoms');
            }}
            className="mt-2 px-4 py-2 bg-[#ffd166] text-[#0c264d] rounded hover:bg-[#0c264d] hover:text-white transition-colors font-bold"
          >
            Read more →
          </button>
        </section>

        {/* SECTION: CAUSES */}
        <section id="causes" className="bg-white border-2 border-[#2abcd4] rounded-lg p-6 shadow-sm flow-root">
          <ImageWithFallback
            src="/images/intellectual-disability/intellectual-disability-causes-intro.webp"
            alt="Brain development - neurological basis of intellectual disability"
            className="w-56 max-w-full h-auto block mx-auto float-none md:float-right md:ml-6 mb-6 md:mb-4 mt-1 rounded-lg shadow-sm border border-[#2abcd4]"
          />
          <h2 className="text-[#0c264d] font-bold mb-4 text-2xl">Causes &amp; Origins</h2>
          <p className="mb-4 text-sm text-slate-700 leading-relaxed">
            ID arises from diverse genetic, prenatal, or early developmental factors that shape brain growth, including chromosomal variations such as Down syndrome and early medical events. While modern genetic and clinical evaluations identify many biological origins, no single cause is pinpointed in up to 40% of cases—underscoring the complexity of human neurodevelopment.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup>
          </p>
          <button
            onClick={(e) => {
              e.preventDefault();
              setCurrentArticle?.('intellectual-disability-causes');
            }}
            className="mt-2 px-4 py-2 bg-[#ffd166] text-[#0c264d] rounded hover:bg-[#0c264d] hover:text-white transition-colors font-bold"
          >
            Read more →
          </button>
        </section>

        {/* SECTION: DIAGNOSIS */}
        <section id="diagnosis" className="bg-white border-2 border-[#2abcd4] rounded-lg p-6 shadow-sm flow-root">
          <ImageWithFallback
            src="/images/intellectual-disability/intellectual-disability-diagnosis-intro.webp"
            alt="Psychological assessment - diagnosing intellectual disability"
            className="w-56 max-w-full h-auto block mx-auto float-none md:float-right md:ml-6 mb-6 md:mb-4 mt-1 rounded-lg shadow-sm border border-[#2abcd4]"
          />
          <h2 className="text-[#0c264d] font-bold mb-4 text-2xl">Testing &amp; Diagnosing</h2>
          <p className="mb-4 text-sm text-slate-700 leading-relaxed">
            Developmental specialists identify ID through comprehensive evaluations of intellectual reasoning and adaptive functioning guided by clinical frameworks such as the DSM-5-TR.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup> Contemporary assessment looks beyond test scores to map personal strengths and environmental needs, ensuring every individual receives empowering, tailored supports.
          </p>
          <button
            onClick={(e) => {
              e.preventDefault();
              setCurrentArticle?.('intellectual-disability-diagnosis');
            }}
            className="mt-2 px-4 py-2 bg-[#ffd166] text-[#0c264d] rounded hover:bg-[#0c264d] hover:text-white transition-colors font-bold"
          >
            Read more →
          </button>
        </section>

        {/* SECTION: SUPPORT */}
        <section id="support" className="bg-white border-2 border-[#2abcd4] rounded-lg p-6 shadow-sm flow-root">
          <ImageWithFallback
            src="/images/intellectual-disability/intellectual-disability-support-intro.webp"
            alt="Supported employment and training - supporting individuals with ID"
            className="w-56 max-w-full h-auto block mx-auto float-none md:float-right md:ml-6 mb-6 md:mb-4 mt-1 rounded-lg shadow-sm border border-[#2abcd4]"
          />
          <h2 className="text-[#0c264d] font-bold mb-4 text-2xl">Support &amp; Management</h2>
          <p className="mb-4 text-sm text-slate-700 leading-relaxed">
            Affirming support prioritizes inclusion, autonomy, and skill growth through Individualized Education Programs (IEPs), practical life-skills coaching, and supported employment opportunities. Strong self-advocacy networks increasingly champion supported decision-making over restrictive guardianship, protecting civil rights while honoring each person's voice and choices.
          </p>
          <button
            onClick={(e) => {
              e.preventDefault();
              setCurrentArticle?.('intellectual-disability-support');
            }}
            className="mt-2 px-4 py-2 bg-[#ffd166] text-[#0c264d] rounded hover:bg-[#0c264d] hover:text-white transition-colors font-bold"
          >
            Read more →
          </button>
        </section>

        {/* SECTION: LIVING */}
        <section id="living" className="bg-white border-2 border-[#2abcd4] rounded-lg p-6 shadow-sm flow-root">
          <ImageWithFallback
            src="/images/intellectual-disability/intellectual-disability-living-intro.webp"
            alt="Community inclusion - living with intellectual disability"
            className="w-56 max-w-full h-auto block mx-auto float-none md:float-right md:ml-6 mb-6 md:mb-4 mt-1 rounded-lg shadow-sm border border-[#2abcd4]"
          />
          <h2 className="text-[#0c264d] font-bold mb-4 text-2xl">Living with Intellectual Disability</h2>
          <p className="mb-4 text-sm text-slate-700 leading-relaxed">
            When communities prioritize accessibility and genuine inclusion, people with intellectual disabilities thrive across friendships, creative pursuits, civic life, and meaningful work. Guided by self-advocates, the global disability rights movement continues expanding workplace inclusion, independent living options, and unconditional recognition of full personhood.
          </p>
          <button
            onClick={(e) => {
              e.preventDefault();
              setCurrentArticle?.('intellectual-disability-living');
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
            <p>1. Maulik, P. K., Mascarenhas, M. N., Mathers, C. D., Dua, T., &amp; Saxena, S. (2011). Prevalence of intellectual disability: A meta-analysis of population-based studies. <i>Research in Developmental Disabilities</i>.</p>
            <p>2. Daily, D. K., Ardinger, H. H., &amp; Holmes, G. E. (2000). Identification and evaluation of mental retardation. <i>American Family Physician</i>.</p>
            <p>3. American Psychiatric Association. (2022). <i>Diagnostic and Statistical Manual of Mental Disorders</i> (5th ed., text rev.). American Psychiatric Publishing.</p>
          </div>
        </div>

        {/* BACKGROUND SOURCES: CYAN */}
        <div>
          <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
            Background Sources
          </h4>
          <ul className="list-none text-xs space-y-3 text-slate-600 leading-relaxed p-0 m-0" style={{ textIndent: 0 }}>
            <li>Schalock, R. L., et al. (2007). The renaming of mental retardation: Understanding the change to the term intellectual disability. <i>Intellectual and Developmental Disabilities</i>.</li>
            <li>Schalock, R. L., et al. (2010). <i>Intellectual Disability: Definition, Classification, and Systems of Supports</i> (11th ed.). American Association on Intellectual and Developmental Disabilities.</li>
            <li>Shakespeare, T. (2006). The social model of disability. In <i>The Disability Studies Reader</i> (2nd ed.). Routledge.</li>
            <li>Tassé, M. J., et al. (2012). The construct of adaptive behavior: Its conceptualization, measurement, and use in the field of intellectual disability. <i>American Journal on Intellectual and Developmental Disabilities</i>.</li>
            <li>Wehmeyer, M. L., &amp; Abery, B. H. (2013). Self-determination and choice. <i>Intellectual and Developmental Disabilities</i>.</li>
            <li>World Health Organization. (2019). <i>International Statistical Classification of Diseases and Related Health Problems</i> (11th ed.). World Health Organization.</li>
          </ul>
        </div>
      </div>
    </article>
  );
}