import type { MouseEvent } from 'react';
import { InfoBox } from '../InfoBox';
import { TableOfContents } from '../TableOfContents';
import { ImageWithFallback } from '../figma/ImageWithFallback';

interface ArticleSPDProps {
  setCurrentArticle?: (article: string) => void;
}

export function ArticleSPD({ setCurrentArticle }: ArticleSPDProps) {
  const sections = [
    {
      id: 'overview',
      title: 'Overview',
      onClick: (e: MouseEvent) => {
        e.preventDefault();
        setCurrentArticle?.('spd-overview');
      }
    },
    {
      id: 'characteristics',
      title: 'Symptoms & Characteristics',
      onClick: (e: MouseEvent) => {
        e.preventDefault();
        setCurrentArticle?.('spd-symptoms');
      }
    },
    {
      id: 'causes',
      title: 'Causes & Origins',
      onClick: (e: MouseEvent) => {
        e.preventDefault();
        setCurrentArticle?.('spd-causes');
      }
    },
    {
      id: 'diagnosis',
      title: 'Testing & Diagnosing',
      onClick: (e: MouseEvent) => {
        e.preventDefault();
        setCurrentArticle?.('spd-diagnosis');
      }
    },
    {
      id: 'support',
      title: 'Support & Management',
      onClick: (e: MouseEvent) => {
        e.preventDefault();
        setCurrentArticle?.('spd-support');
      }
    },
    {
      id: 'living',
      title: 'Living with SPD',
      onClick: (e: MouseEvent) => {
        e.preventDefault();
        setCurrentArticle?.('spd-living');
      }
    },
  ];

  return (
    <article className="max-w-6xl mx-auto font-spartan animate-in fade-in duration-300 w-full min-w-0">
      <h1 className="pb-2 border-b-2 border-[#0c264d] mb-6 text-3xl text-[#0c264d] font-normal">
        Sensory Processing Disorder (SPD)
      </h1>

      {/* INFOBOX FIRST (Top on Mobile, Left on Desktop), INTRO + QUICK LINKS SECOND */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6 items-start">
        <div className="w-full">
          <InfoBox
            title="Sensory Processing Disorder"
            image="/images/spd/spd-main-infobox.webp"
            data={[
              { label: 'Other names', value: 'SPD, Sensory Integration Dysfunction' },
              { label: 'Specialty', value: 'Occupational Therapy, Neurology' },
              { label: 'Characteristics', value: 'Heightened or reduced sensory responsivity and integration differences' },
              { label: 'Related to', value: 'Often co-occurs with autism (∞), ADHD' },
              { label: 'Frequency', value: 'Approximately 5% of children' },
              { label: 'Sensory systems', value: 'All 8 sensory systems can be involved' },
            ]}
          />
        </div>

        <div className="space-y-6">
          <p className="text-sm text-slate-700 leading-relaxed">
            <strong className="text-[#0c264d]">Sensory Processing Disorder (SPD)</strong> is a neurodevelopmental profile in which the nervous system receives, filters, and integrates sensory signals from the body and environment differently. People with SPD experience the world through heightened, reduced, or deeply textured sensory perception—shaping both their everyday environmental needs and their keen awareness of detail.
          </p>

          <TableOfContents sections={sections} subtitle="QUICK LINKS" variant="navy" />
        </div>
      </div>

      <div className="space-y-8 mt-20 clear-both">
        {/* SECTION: OVERVIEW */}
        <section id="overview" className="bg-white border-2 border-[#2abcd4] rounded-lg p-6 shadow-sm flow-root">
          <ImageWithFallback
            src="/images/spd/spd-overview-intro.webp"
            alt="Overview of SPD"
            className="w-56 max-w-full h-auto block mx-auto float-none md:float-right md:ml-6 mb-6 md:mb-4 mt-1 rounded-lg shadow-sm border border-[#2abcd4]"
          />
          <h2 className="text-[#0c264d] font-bold mb-4 text-2xl">Overview</h2>
          <p className="mb-4 text-sm text-slate-700 leading-relaxed">
            Research estimates that at least 1 in 20 children experience sensory processing differences substantial enough to shape everyday routines.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup> SPD influences how the nervous system detects, modulates, and coordinates input across all eight sensory systems, tuning the brain's internal filters to process environmental cues in a distinctive way.
          </p>
          <button
            onClick={(e) => {
              e.preventDefault();
              setCurrentArticle?.('spd-overview');
            }}
            className="mt-2 px-4 py-2 bg-[#ffd166] text-[#0c264d] rounded hover:bg-[#0c264d] hover:text-white transition-colors font-bold"
          >
            Read more →
          </button>
        </section>

        {/* SECTION: CHARACTERISTICS */}
        <section id="characteristics" className="bg-white border-2 border-[#2abcd4] rounded-lg p-6 shadow-sm flow-root">
          <ImageWithFallback
            src="/images/spd/spd-symptoms-intro.webp"
            alt="Symptoms of SPD"
            className="w-56 max-w-full h-auto block mx-auto float-none md:float-right md:ml-6 mb-6 md:mb-4 mt-1 rounded-lg shadow-sm border border-[#2abcd4]"
          />
          <h2 className="text-[#0c264d] font-bold mb-4 text-2xl">Symptoms &amp; Characteristics</h2>
          <p className="mb-4 text-sm text-slate-700 leading-relaxed">
            SPD commonly appears across three primary patterns: sensory over-responsivity (heightened sensitivity to textures, lighting, or sound), sensory under-responsivity (needing stronger input to register sensation), and sensory discrimination differences. Understanding these individualized sensory thresholds illuminates everyday patterns across clothing comfort, sleep, movement, focus, and emotional regulation.
          </p>
          <button
            onClick={(e) => {
              e.preventDefault();
              setCurrentArticle?.('spd-symptoms');
            }}
            className="mt-2 px-4 py-2 bg-[#ffd166] text-[#0c264d] rounded hover:bg-[#0c264d] hover:text-white transition-colors font-bold"
          >
            Read more →
          </button>
        </section>

        {/* SECTION: CAUSES */}
        <section id="causes" className="bg-white border-2 border-[#2abcd4] rounded-lg p-6 shadow-sm flow-root">
          <ImageWithFallback
            src="/images/spd/spd-causes-intro.webp"
            alt="Causes of SPD"
            className="w-56 max-w-full h-auto block mx-auto float-none md:float-right md:ml-6 mb-6 md:mb-4 mt-1 rounded-lg shadow-sm border border-[#2abcd4]"
          />
          <h2 className="text-[#0c264d] font-bold mb-4 text-2xl">Causes &amp; Origins</h2>
          <p className="mb-4 text-sm text-slate-700 leading-relaxed">
            Diffusion tensor imaging (DTI) research reveals measurable differences in posterior white-matter microstructure and sensory-pathway connectivity in children with SPD.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup> While researchers continue exploring genetic and developmental pathways, SPD is recognized as a brain-based variation in nervous-system wiring that frequently runs in families.
          </p>
          <button
            onClick={(e) => {
              e.preventDefault();
              setCurrentArticle?.('spd-causes');
            }}
            className="mt-2 px-4 py-2 bg-[#ffd166] text-[#0c264d] rounded hover:bg-[#0c264d] hover:text-white transition-colors font-bold"
          >
            Read more →
          </button>
        </section>

        {/* SECTION: DIAGNOSIS */}
        <section id="diagnosis" className="bg-white border-2 border-[#2abcd4] rounded-lg p-6 shadow-sm flow-root">
          <ImageWithFallback
            src="/images/spd/spd-diagnosis-intro.webp"
            alt="Diagnosing SPD"
            className="w-56 max-w-full h-auto block mx-auto float-none md:float-right md:ml-6 mb-6 md:mb-4 mt-1 rounded-lg shadow-sm border border-[#2abcd4]"
          />
          <h2 className="text-[#0c264d] font-bold mb-4 text-2xl">Testing &amp; Diagnosing</h2>
          <p className="mb-4 text-sm text-slate-700 leading-relaxed">
            Identification involves a comprehensive evaluation by an occupational therapist trained in sensory integration, combining standardized sensory profiles, developmental histories, and structured clinical observation. This collaborative assessment maps responsivity across all eight sensory systems to pinpoint practical supports tailored to home, school, or work.
          </p>
          <button
            onClick={(e) => {
              e.preventDefault();
              setCurrentArticle?.('spd-diagnosis');
            }}
            className="mt-2 px-4 py-2 bg-[#ffd166] text-[#0c264d] rounded hover:bg-[#0c264d] hover:text-white transition-colors font-bold"
          >
            Read more →
          </button>
        </section>

        {/* SECTION: SUPPORT */}
        <section id="support" className="bg-white border-2 border-[#2abcd4] rounded-lg p-6 shadow-sm flow-root">
          <ImageWithFallback
            src="/images/spd/spd-support-intro.webp"
            alt="Support for SPD"
            className="w-56 max-w-full h-auto block mx-auto float-none md:float-right md:ml-6 mb-6 md:mb-4 mt-1 rounded-lg shadow-sm border border-[#2abcd4]"
          />
          <h2 className="text-[#0c264d] font-bold mb-4 text-2xl">Support &amp; Management</h2>
          <p className="mb-4 text-sm text-slate-700 leading-relaxed">
            Affirming support pairs sensory-integration occupational therapy with a personalized "sensory diet" of movement, deep pressure, and calming routines that help the nervous system stay regulated. Everyday adaptations—such as noise-reducing headphones, soft lighting, seamless clothing, and weighted tools—work alongside self-advocacy skills to keep daily spaces comfortable.
          </p>
          <button
            onClick={(e) => {
              e.preventDefault();
              setCurrentArticle?.('spd-support');
            }}
            className="mt-2 px-4 py-2 bg-[#ffd166] text-[#0c264d] rounded hover:bg-[#0c264d] hover:text-white transition-colors font-bold"
          >
            Read more →
          </button>
        </section>

        {/* SECTION: LIVING */}
        <section id="living" className="bg-white border-2 border-[#2abcd4] rounded-lg p-6 shadow-sm flow-root">
          <ImageWithFallback
            src="/images/spd/spd-living-intro.webp"
            alt="Living with SPD"
            className="w-56 max-w-full h-auto block mx-auto float-none md:float-right md:ml-6 mb-6 md:mb-4 mt-1 rounded-lg shadow-sm border border-[#2abcd4]"
          />
          <h2 className="text-[#0c264d] font-bold mb-4 text-2xl">Living with SPD</h2>
          <p className="mb-4 text-sm text-slate-700 leading-relaxed">
            With self-awareness and supportive sensory environments, individuals with SPD build effective regulation strategies and thrive across creative, analytical, and hands-on paths. Long-term flourishing centers on honoring one's unique sensory profile, designing comfortable spaces, and recognizing sensory differences as a valid neurological experience rather than a behavioral flaw.
          </p>
          <button
            onClick={(e) => {
              e.preventDefault();
              setCurrentArticle?.('spd-living');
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
            <p>1. Ahn, R. R., Miller, L. J., Milberger, S., &amp; McIntosh, D. N. (2004). Prevalence of parents' perceptions of sensory processing disorders among kindergarten children. <i>American Journal of Occupational Therapy</i>.</p>
            <p>2. Owen, J. P., Marco, E. J., Desai, S., et al. (2013). Abnormal white matter microstructure in children with sensory processing disorders. <i>NeuroImage: Clinical</i>.</p>
          </div>
        </div>

        {/* BACKGROUND SOURCES: CYAN */}
        <div>
          <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
            Background Sources
          </h4>
          <ul className="list-none text-xs space-y-3 text-slate-600 leading-relaxed p-0 m-0" style={{ textIndent: 0 }}>
            <li>Ayres, A. J. (1972). <i>Sensory Integration and Learning Disorders</i>. Western Psychological Services.</li>
            <li>Kranowitz, C. S. (2005). <i>The Out-of-Sync Child: Recognizing and Coping with Sensory Processing Disorder</i> (Rev. ed.). Penguin.</li>
          </ul>
        </div>
      </div>
    </article>
  );
}