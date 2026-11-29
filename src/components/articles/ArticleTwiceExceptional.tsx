import type { MouseEvent } from 'react';
import { InfoBox } from '../InfoBox';
import { TableOfContents } from '../TableOfContents';
import { ImageWithFallback } from '../figma/ImageWithFallback';

interface ArticleTwiceExceptionalProps {
  setCurrentArticle?: (article: string) => void;
}

export function ArticleTwiceExceptional({ setCurrentArticle }: ArticleTwiceExceptionalProps) {
  const sections = [
    {
      id: 'overview',
      title: 'Overview',
      onClick: (e: MouseEvent) => {
        e.preventDefault();
        setCurrentArticle?.('twice-exceptional-overview');
      }
    },
    {
      id: 'characteristics',
      title: 'Symptoms & Characteristics',
      onClick: (e: MouseEvent) => {
        e.preventDefault();
        setCurrentArticle?.('twice-exceptional-symptoms');
      }
    },
    {
      id: 'causes',
      title: 'Causes & Origins',
      onClick: (e: MouseEvent) => {
        e.preventDefault();
        setCurrentArticle?.('twice-exceptional-causes');
      }
    },
    {
      id: 'diagnosis',
      title: 'Testing & Diagnosing',
      onClick: (e: MouseEvent) => {
        e.preventDefault();
        setCurrentArticle?.('twice-exceptional-diagnosis');
      }
    },
    {
      id: 'support',
      title: 'Support & Management',
      onClick: (e: MouseEvent) => {
        e.preventDefault();
        setCurrentArticle?.('twice-exceptional-support');
      }
    },
    {
      id: 'living',
      title: 'Living with Twice Exceptionality',
      onClick: (e: MouseEvent) => {
        e.preventDefault();
        setCurrentArticle?.('twice-exceptional-living');
      }
    },
  ];

  return (
    <article className="max-w-6xl mx-auto font-spartan animate-in fade-in duration-300 w-full min-w-0">
      <h1 className="pb-2 border-b-2 border-[#0c264d] mb-6 text-3xl text-[#0c264d] font-normal">
        Twice Exceptional (2e)
      </h1>

      {/* INFOBOX FIRST (Top on Mobile, Left on Desktop), INTRO + QUICK LINKS SECOND */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6 items-start">
        <div className="w-full">
          <InfoBox
            title="Twice Exceptional (2e)"
            image="/images/twice-exceptional/twice-exceptional-main-infobox.webp"
            data={[
              { label: 'Other names', value: 'Gifted with Learning Disabilities, Gifted/LD, 2e' },
              { label: 'Specialty', value: 'Gifted Education, Educational Psychology' },
              { label: 'Characteristics', value: 'Coexistence of high cognitive ability and specific learning differences' },
              { label: 'First described', value: '1970s–1980s in gifted education literature' },
              { label: 'Duration', value: 'Lifelong profile' },
              { label: 'Frequency', value: '2–5% of student population' },
            ]}
          />
        </div>

        <div className="space-y-6">
          <p className="text-sm text-slate-700 leading-relaxed">
            <strong className="text-[#0c264d]">Twice Exceptional</strong> (often abbreviated as 2e) describes individuals who pair high cognitive ability or giftedness with one or more learning differences, disabilities, or neurodivergent profiles. This combination creates a distinct, dynamic profile of remarkable strengths alongside specific support needs that benefit from intentional, strengths-based scaffolding.
          </p>

          <TableOfContents sections={sections} subtitle="QUICK LINKS" variant="navy" />
        </div>
      </div>

      <div className="space-y-8 mt-20 clear-both">
        {/* SECTION: OVERVIEW */}
        <section id="overview" className="bg-white border-2 border-[#2abcd4] rounded-lg p-6 shadow-sm flow-root">
          <ImageWithFallback
            src="/images/twice-exceptional/twice-exceptional-overview-intro.webp"
            alt="Overview of Twice Exceptionality"
            className="w-56 max-w-full h-auto block mx-auto float-none md:float-right md:ml-6 mb-6 md:mb-4 mt-1 rounded-lg shadow-sm border border-[#2abcd4]"
          />
          <h2 className="text-[#0c264d] font-bold mb-4 text-2xl">Overview</h2>
          <p className="mb-4 text-sm text-slate-700 leading-relaxed">
            Twice exceptional (2e) learners represent an estimated 2–5% of the student population, combining high cognitive potential with specific learning or neurodivergent profiles.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup> Because advanced strengths and learning hurdles can mask one another, recognizing both sides of the 2e profile is essential for helping individuals flourish.
          </p>
          <button
            onClick={(e) => {
              e.preventDefault();
              setCurrentArticle?.('twice-exceptional-overview');
            }}
            className="mt-2 px-4 py-2 bg-[#ffd166] text-[#0c264d] rounded hover:bg-[#0c264d] hover:text-white transition-colors font-bold"
          >
            Read more →
          </button>
        </section>

        {/* SECTION: CHARACTERISTICS */}
        <section id="characteristics" className="bg-white border-2 border-[#2abcd4] rounded-lg p-6 shadow-sm flow-root">
          <ImageWithFallback
            src="/images/twice-exceptional/twice-exceptional-symptoms-intro.webp"
            alt="Symptoms of Twice Exceptionality"
            className="w-56 max-w-full h-auto block mx-auto float-none md:float-right md:ml-6 mb-6 md:mb-4 mt-1 rounded-lg shadow-sm border border-[#2abcd4]"
          />
          <h2 className="text-[#0c264d] font-bold mb-4 text-2xl">Symptoms &amp; Characteristics</h2>
          <p className="mb-4 text-sm text-slate-700 leading-relaxed">
            Twice exceptional individuals often combine advanced abstract reasoning, curiosity, and creative problem-solving with distinct support needs in areas such as reading, writing, executive functioning, or emotional regulation. This asynchronous development creates a signature profile of pronounced strengths and localized challenges that can fuel perfectionism if misunderstood.
          </p>
          <button
            onClick={(e) => {
              e.preventDefault();
              setCurrentArticle?.('twice-exceptional-symptoms');
            }}
            className="mt-2 px-4 py-2 bg-[#ffd166] text-[#0c264d] rounded hover:bg-[#0c264d] hover:text-white transition-colors font-bold"
          >
            Read more →
          </button>
        </section>

        {/* SECTION: CAUSES */}
        <section id="causes" className="bg-white border-2 border-[#2abcd4] rounded-lg p-6 shadow-sm flow-root">
          <ImageWithFallback
            src="/images/twice-exceptional/twice-exceptional-causes-intro.webp"
            alt="Causes of Twice Exceptionality"
            className="w-56 max-w-full h-auto block mx-auto float-none md:float-right md:ml-6 mb-6 md:mb-4 mt-1 rounded-lg shadow-sm border border-[#2abcd4]"
          />
          <h2 className="text-[#0c264d] font-bold mb-4 text-2xl">Causes &amp; Origins</h2>
          <p className="mb-4 text-sm text-slate-700 leading-relaxed">
            Twice exceptionality reflects the natural co-occurrence of neurological giftedness alongside one or more neurodevelopmental or learning differences. Both giftedness and specific learning differences carry strong heritable and neurobiological roots, resulting in a complex, distinctive pattern of brain organization.
          </p>
          <button
            onClick={(e) => {
              e.preventDefault();
              setCurrentArticle?.('twice-exceptional-causes');
            }}
            className="mt-2 px-4 py-2 bg-[#ffd166] text-[#0c264d] rounded hover:bg-[#0c264d] hover:text-white transition-colors font-bold"
          >
            Read more →
          </button>
        </section>

        {/* SECTION: DIAGNOSIS */}
        <section id="diagnosis" className="bg-white border-2 border-[#2abcd4] rounded-lg p-6 shadow-sm flow-root">
          <ImageWithFallback
            src="/images/twice-exceptional/twice-exceptional-diagnosis-intro.webp"
            alt="Diagnosing Twice Exceptionality"
            className="w-56 max-w-full h-auto block mx-auto float-none md:float-right md:ml-6 mb-6 md:mb-4 mt-1 rounded-lg shadow-sm border border-[#2abcd4]"
          />
          <h2 className="text-[#0c264d] font-bold mb-4 text-2xl">Testing &amp; Diagnosing</h2>
          <p className="mb-4 text-sm text-slate-700 leading-relaxed">
            Accurate identification relies on a comprehensive psychoeducational evaluation that assesses both high cognitive potential and specific processing or academic needs. Clinicians examine subtest scatter and discrepancies between strong reasoning ability and day-to-day output so neither giftedness nor co-occurring learning differences go overlooked.
          </p>
          <button
            onClick={(e) => {
              e.preventDefault();
              setCurrentArticle?.('twice-exceptional-diagnosis');
            }}
            className="mt-2 px-4 py-2 bg-[#ffd166] text-[#0c264d] rounded hover:bg-[#0c264d] hover:text-white transition-colors font-bold"
          >
            Read more →
          </button>
        </section>

        {/* SECTION: SUPPORT */}
        <section id="support" className="bg-white border-2 border-[#2abcd4] rounded-lg p-6 shadow-sm flow-root">
          <ImageWithFallback
            src="/images/twice-exceptional/twice-exceptional-support-intro.webp"
            alt="Support for Twice Exceptionality"
            className="w-56 max-w-full h-auto block mx-auto float-none md:float-right md:ml-6 mb-6 md:mb-4 mt-1 rounded-lg shadow-sm border border-[#2abcd4]"
          />
          <h2 className="text-[#0c264d] font-bold mb-4 text-2xl">Support &amp; Management</h2>
          <p className="mb-4 text-sm text-slate-700 leading-relaxed">
            Effective support takes a strengths-first approach, offering intellectually rich, advanced learning opportunities to nurture talent while providing explicit accommodations and skill scaffolding for areas of challenge. Affirming social-emotional guidance is equally vital, helping 2e learners navigate perfectionism, anxiety, and the everyday friction of asynchronous development.
          </p>
          <button
            onClick={(e) => {
              e.preventDefault();
              setCurrentArticle?.('twice-exceptional-support');
            }}
            className="mt-2 px-4 py-2 bg-[#ffd166] text-[#0c264d] rounded hover:bg-[#0c264d] hover:text-white transition-colors font-bold"
          >
            Read more →
          </button>
        </section>

        {/* SECTION: LIVING */}
        <section id="living" className="bg-white border-2 border-[#2abcd4] rounded-lg p-6 shadow-sm flow-root">
          <ImageWithFallback
            src="/images/twice-exceptional/twice-exceptional-living-intro.webp"
            alt="Living with Twice Exceptionality"
            className="w-56 max-w-full h-auto block mx-auto float-none md:float-right md:ml-6 mb-6 md:mb-4 mt-1 rounded-lg shadow-sm border border-[#2abcd4]"
          />
          <h2 className="text-[#0c264d] font-bold mb-4 text-2xl">Living with Twice Exceptionality</h2>
          <p className="mb-4 text-sm text-slate-700 leading-relaxed">
            With tailored accommodations and self-understanding, twice exceptional individuals build fulfilling lives and frequently thrive in creative, entrepreneurial, research, and specialized technical fields. Flourishing across the lifespan centers on embracing one's whole profile, building confident self-advocacy skills, and connecting with communities that celebrate strengths while respecting real support needs.
          </p>
          <button
            onClick={(e) => {
              e.preventDefault();
              setCurrentArticle?.('twice-exceptional-living');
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
            <p>1. Foley Nicpon, M., Allmon, A., Sieck, B., &amp; Stinson, R. D. (2011). Empirical investigation of twice-exceptionality: Where have we been and where are we going? <i>Gifted Child Quarterly</i>.</p>
          </div>
        </div>

        {/* BACKGROUND SOURCES: CYAN */}
        <div>
          <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
            Background Sources
          </h4>
          <ul className="list-none text-xs space-y-3 text-slate-600 leading-relaxed p-0 m-0" style={{ textIndent: 0 }}>
            <li>Baum, S. M., Schader, R. M., &amp; Owen, S. V. (2017). <i>To be gifted and learning disabled: Strength-based strategies for helping twice-exceptional students with LD, ADHD, ASD, and more</i>. Prufrock Press.</li>
            <li>Plomin, R., &amp; Deary, I. J. (2015). Genetics and intelligence differences: Five special findings. <i>Molecular Psychiatry</i>.</li>
            <li>Trail, B. A. (2011). <i>Twice-exceptional gifted children: Understanding, teaching, and counseling gifted students</i>. Prufrock Press.</li>
            <li>Webb, J. T., Amend, E. R., Webb, N. E., Goerss, J., Beljan, P., &amp; Olenchak, F. R. (2005). <i>Misdiagnosis and dual diagnoses of gifted children and adults: ADHD, bipolar, OCD, Asperger's, depression, and other disorders</i>. Great Potential Press.</li>
          </ul>
        </div>
      </div>
    </article>
  );
}