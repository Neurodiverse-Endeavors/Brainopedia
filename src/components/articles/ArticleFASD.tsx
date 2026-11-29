import type { MouseEvent } from 'react';
import { InfoBox } from '../InfoBox';
import { TableOfContents } from '../TableOfContents';
import { ImageWithFallback } from '../figma/ImageWithFallback';

interface ArticleFASDProps {
  setCurrentArticle?: (article: string) => void;
}

export function ArticleFASD({ setCurrentArticle }: ArticleFASDProps) {
  const sections = [
    {
      id: 'overview',
      title: 'Overview',
      onClick: (e: MouseEvent) => {
        e.preventDefault();
        setCurrentArticle?.('fasd-overview');
      }
    },
    {
      id: 'characteristics',
      title: 'Symptoms & Characteristics',
      onClick: (e: MouseEvent) => {
        e.preventDefault();
        setCurrentArticle?.('fasd-symptoms');
      }
    },
    {
      id: 'causes',
      title: 'Causes & Origins',
      onClick: (e: MouseEvent) => {
        e.preventDefault();
        setCurrentArticle?.('fasd-causes');
      }
    },
    {
      id: 'diagnosis',
      title: 'Testing & Diagnosing',
      onClick: (e: MouseEvent) => {
        e.preventDefault();
        setCurrentArticle?.('fasd-diagnosis');
      }
    },
    {
      id: 'support',
      title: 'Support & Management',
      onClick: (e: MouseEvent) => {
        e.preventDefault();
        setCurrentArticle?.('fasd-support');
      }
    },
    {
      id: 'living',
      title: 'Living with FASD',
      onClick: (e: MouseEvent) => {
        e.preventDefault();
        setCurrentArticle?.('fasd-living');
      }
    },
  ];

  return (
    <article className="max-w-6xl mx-auto font-spartan animate-in fade-in duration-300 w-full min-w-0">
      <h1 className="pb-2 border-b-2 border-[#0c264d] mb-6 text-3xl text-[#0c264d] font-normal">
        Fetal Alcohol Spectrum Disorder (FASD)
      </h1>

      {/* INFOBOX FIRST (Top on Mobile, Left on Desktop), INTRO + QUICK LINKS SECOND */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6 items-start">
        <div className="w-full">
          <InfoBox
            title="Fetal Alcohol Spectrum Disorder"
            image="/images/fasd/fasd-main-infobox.webp"
            data={[
              { label: 'Other names', value: 'FASD (includes FAS, pFAS, ARND, ARBD)' },
              { label: 'Specialty', value: 'Developmental Medicine, Neuropsychology' },
              { label: 'Cause', value: 'Prenatal alcohol exposure' },
              { label: 'Nature', value: 'Lifelong brain- and body-based neurodevelopmental condition' },
              { label: 'Duration', value: 'Lifelong' },
              { label: 'Frequency', value: 'Estimated 2–5% of US school-aged children' },
            ]}
          />
        </div>

        <div className="space-y-6">
          <p className="text-sm text-slate-700 leading-relaxed">
            <strong className="text-[#0c264d]">Fetal Alcohol Spectrum Disorder (FASD)</strong> is a lifelong, brain-based neurodevelopmental condition resulting from prenatal alcohol exposure. Although it remains widely misunderstood and under-recognized, viewing FASD through a compassionate, brain-informed lens reveals both distinct cognitive support needs and genuine personal strengths in warmth, creativity, and hands-on learning.
          </p>

          <TableOfContents sections={sections} subtitle="QUICK LINKS" variant="navy" />
        </div>
      </div>

      <div className="space-y-8 mt-20 clear-both">
        {/* SECTION: OVERVIEW */}
        <section id="overview" className="bg-white border-2 border-[#2abcd4] rounded-lg p-6 shadow-sm flow-root">
          <ImageWithFallback
            src="/images/fasd/fasd-overview-intro.webp"
            alt="Prenatal health and fetal development - understanding FASD"
            className="w-56 max-w-full h-auto block mx-auto float-none md:float-right md:ml-6 mb-6 md:mb-4 mt-1 rounded-lg shadow-sm border border-[#2abcd4]"
          />
          <h2 className="text-[#0c264d] font-bold mb-4 text-2xl">Overview</h2>
          <p className="mb-4 text-sm text-slate-700 leading-relaxed">
            Fetal Alcohol Spectrum Disorder (FASD) is a lifelong neurodevelopmental condition resulting from prenatal alcohol exposure, estimated to affect approximately 2–5% of school-aged children in the United States.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup> While its neurological differences are permanent, individuals with FASD flourish when surrounded by early understanding, stable environments, and strengths-based accommodations.
          </p>
          <button
            onClick={(e) => {
              e.preventDefault();
              setCurrentArticle?.('fasd-overview');
            }}
            className="mt-2 px-4 py-2 bg-[#ffd166] text-[#0c264d] rounded hover:bg-[#0c264d] hover:text-white transition-colors font-bold"
          >
            Read more →
          </button>
        </section>

        {/* SECTION: CHARACTERISTICS */}
        <section id="characteristics" className="bg-white border-2 border-[#2abcd4] rounded-lg p-6 shadow-sm flow-root">
          <ImageWithFallback
            src="/images/fasd/fasd-symptoms-intro.webp"
            alt="Cognitive and executive function challenges in FASD"
            className="w-56 max-w-full h-auto block mx-auto float-none md:float-right md:ml-6 mb-6 md:mb-4 mt-1 rounded-lg shadow-sm border border-[#2abcd4]"
          />
          <h2 className="text-[#0c264d] font-bold mb-4 text-2xl">Symptoms &amp; Characteristics</h2>
          <p className="mb-4 text-sm text-slate-700 leading-relaxed">
            FASD commonly shapes executive functioning, impulse regulation, working memory, and linking abstract cause and effect, often paired with standout warmth, artistic creativity, and hands-on persistence. Because most individuals do not have distinct facial features and present as verbally engaging, FASD frequently goes unrecognized as an invisible disability or is mistaken for isolated ADHD.
          </p>
          <button
            onClick={(e) => {
              e.preventDefault();
              setCurrentArticle?.('fasd-symptoms');
            }}
            className="mt-2 px-4 py-2 bg-[#ffd166] text-[#0c264d] rounded hover:bg-[#0c264d] hover:text-white transition-colors font-bold"
          >
            Read more →
          </button>
        </section>

        {/* SECTION: CAUSES */}
        <section id="causes" className="bg-white border-2 border-[#2abcd4] rounded-lg p-6 shadow-sm flow-root">
          <ImageWithFallback
            src="/images/fasd/fasd-causes-intro.webp"
            alt="Fetal brain development - neurological basis of FASD"
            className="w-56 max-w-full h-auto block mx-auto float-none md:float-right md:ml-6 mb-6 md:mb-4 mt-1 rounded-lg shadow-sm border border-[#2abcd4]"
          />
          <h2 className="text-[#0c264d] font-bold mb-4 text-2xl">Causes &amp; Origins</h2>
          <p className="mb-4 text-sm text-slate-700 leading-relaxed">
            FASD arises from prenatal alcohol exposure crossing the placenta, where alcohol acts as a teratogen that alters fetal cell growth, neural migration, and white-matter connectivity during critical developmental windows. Understanding these lasting biological differences helps families and clinicians focus on compassionate prevention and informed, brain-based support rather than blame.
          </p>
          <button
            onClick={(e) => {
              e.preventDefault();
              setCurrentArticle?.('fasd-causes');
            }}
            className="mt-2 px-4 py-2 bg-[#ffd166] text-[#0c264d] rounded hover:bg-[#0c264d] hover:text-white transition-colors font-bold"
          >
            Read more →
          </button>
        </section>

        {/* SECTION: DIAGNOSIS */}
        <section id="diagnosis" className="bg-white border-2 border-[#2abcd4] rounded-lg p-6 shadow-sm flow-root">
          <ImageWithFallback
            src="/images/fasd/fasd-diagnosis-intro.webp"
            alt="Clinical evaluation - diagnosing FASD"
            className="w-56 max-w-full h-auto block mx-auto float-none md:float-right md:ml-6 mb-6 md:mb-4 mt-1 rounded-lg shadow-sm border border-[#2abcd4]"
          />
          <h2 className="text-[#0c264d] font-bold mb-4 text-2xl">Testing &amp; Diagnosing</h2>
          <p className="mb-4 text-sm text-slate-700 leading-relaxed">
            Diagnosis is carried out by a multidisciplinary team following updated clinical guidelines that combine developmental history, physical assessment, and comprehensive neuropsychological testing.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup> Timely, accurate identification serves as a major protective factor, unlocking tailored school and community supports that help prevent avoidable secondary challenges later in life.
          </p>
          <button
            onClick={(e) => {
              e.preventDefault();
              setCurrentArticle?.('fasd-diagnosis');
            }}
            className="mt-2 px-4 py-2 bg-[#ffd166] text-[#0c264d] rounded hover:bg-[#0c264d] hover:text-white transition-colors font-bold"
          >
            Read more →
          </button>
        </section>

        {/* SECTION: SUPPORT */}
        <section id="support" className="bg-white border-2 border-[#2abcd4] rounded-lg p-6 shadow-sm flow-root">
          <ImageWithFallback
            src="/images/fasd/fasd-support-intro.webp"
            alt="Supportive care and therapy - supporting individuals with FASD"
            className="w-56 max-w-full h-auto block mx-auto float-none md:float-right md:ml-6 mb-6 md:mb-4 mt-1 rounded-lg shadow-sm border border-[#2abcd4]"
          />
          <h2 className="text-[#0c264d] font-bold mb-4 text-2xl">Support &amp; Management</h2>
          <p className="mb-4 text-sm text-slate-700 leading-relaxed">
            Affirming FASD care uses a brain-based lens—adapting the environment to fit how the individual processes information rather than misinterpreting memory or regulation hurdles as willful defiance. Practical strategies such as concrete visual routines, predictable schedules, sensory supports, and job coaching build confidence and day-to-day independence.
          </p>
          <button
            onClick={(e) => {
              e.preventDefault();
              setCurrentArticle?.('fasd-support');
            }}
            className="mt-2 px-4 py-2 bg-[#ffd166] text-[#0c264d] rounded hover:bg-[#0c264d] hover:text-white transition-colors font-bold"
          >
            Read more →
          </button>
        </section>

        {/* SECTION: LIVING */}
        <section id="living" className="bg-white border-2 border-[#2abcd4] rounded-lg p-6 shadow-sm flow-root">
          <ImageWithFallback
            src="/images/fasd/fasd-living-intro.webp"
            alt="Stability and meaningful life - living with FASD"
            className="w-56 max-w-full h-auto block mx-auto float-none md:float-right md:ml-6 mb-6 md:mb-4 mt-1 rounded-lg shadow-sm border border-[#2abcd4]"
          />
          <h2 className="text-[#0c264d] font-bold mb-4 text-2xl">Living with FASD</h2>
          <p className="mb-4 text-sm text-slate-700 leading-relaxed">
            People with FASD build meaningful friendships, creative outlets, and purposeful adult lives when their neurocognitive profile is genuinely understood and supported. Long-term flourishing grows from honoring FASD as a lifelong physical disability, leaning into individual talents, and maintaining developmentally matched interdependence across every stage of life.
          </p>
          <button
            onClick={(e) => {
              e.preventDefault();
              setCurrentArticle?.('fasd-living');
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
            <p>1. May, P. A., Chambers, C. D., Kalberg, W. O., et al. (2018). Prevalence of fetal alcohol spectrum disorders in 4 US communities. <i>JAMA</i>.</p>
            <p>2. Hoyme, H. E., Kalberg, W. O., Elliott, A. J., et al. (2016). Updated clinical guidelines for diagnosing fetal alcohol spectrum disorders. <i>Pediatrics</i>.</p>
          </div>
        </div>

        {/* BACKGROUND SOURCES: CYAN */}
        <div>
          <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
            Background Sources
          </h4>
          <ul className="list-none text-xs space-y-3 text-slate-600 leading-relaxed p-0 m-0" style={{ textIndent: 0 }}>
            <li>American Academy of Pediatrics. (2015). Fetal alcohol spectrum disorders. <i>Pediatrics</i>.</li>
            <li>Burd, L., Roberts, D., Olson, M., &amp; Odendaal, H. (2007). Ethanol and the placenta: A review. <i>The Journal of Maternal-Fetal &amp; Neonatal Medicine</i>.</li>
            <li>Chudley, A. E., Conry, J., Cook, J. L., et al. (2005). Fetal alcohol spectrum disorder: Canadian guidelines for diagnosis. <i>CMAJ</i>.</li>
            <li>Jones, K. L., &amp; Smith, D. W. (1973). Recognition of the fetal alcohol syndrome in early infancy. <i>The Lancet</i>.</li>
            <li>Mattson, S. N., Crocker, N., &amp; Nguyen, T. T. (2011). Fetal alcohol spectrum disorders: Neuropsychological and behavioral features. <i>Neuropsychology Review</i>.</li>
            <li>Petrenko, C. L. M. (2015). Positive behavioral interventions and family support for fetal alcohol spectrum disorders. <i>Current Developmental Disorders Reports</i>.</li>
            <li>Riley, E. P., Infante, M. A., &amp; Warren, K. R. (2011). Fetal alcohol spectrum disorders: An overview. <i>Neuropsychology Review</i>.</li>
            <li>Streissguth, A. P., Bookstein, F. L., Barr, H. M., et al. (2004). Risk factors for adverse life outcomes in fetal alcohol syndrome and fetal alcohol effects. <i>Journal of Developmental and Behavioral Pediatrics</i>.</li>
          </ul>
        </div>
      </div>
    </article>
  );
}