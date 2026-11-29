import type { MouseEvent } from 'react';
import { InfoBox } from '../InfoBox';
import { TableOfContents } from '../TableOfContents';
import { ImageWithFallback } from '../figma/ImageWithFallback';

interface ArticleVisualProcessingProps {
  setCurrentArticle?: (article: string) => void;
}

export function ArticleVisualProcessing({ setCurrentArticle }: ArticleVisualProcessingProps) {
  const sections = [
    {
      id: 'overview',
      title: 'Overview',
      onClick: (e: MouseEvent) => {
        e.preventDefault();
        setCurrentArticle?.('visual-processing-overview');
      }
    },
    {
      id: 'characteristics',
      title: 'Symptoms & Characteristics',
      onClick: (e: MouseEvent) => {
        e.preventDefault();
        setCurrentArticle?.('visual-processing-symptoms');
      }
    },
    {
      id: 'causes',
      title: 'Causes & Origins',
      onClick: (e: MouseEvent) => {
        e.preventDefault();
        setCurrentArticle?.('visual-processing-causes');
      }
    },
    {
      id: 'diagnosis',
      title: 'Testing & Diagnosing',
      onClick: (e: MouseEvent) => {
        e.preventDefault();
        setCurrentArticle?.('visual-processing-diagnosis');
      }
    },
    {
      id: 'support',
      title: 'Support & Management',
      onClick: (e: MouseEvent) => {
        e.preventDefault();
        setCurrentArticle?.('visual-processing-support');
      }
    },
    {
      id: 'living',
      title: 'Living with Visual Processing Disorder',
      onClick: (e: MouseEvent) => {
        e.preventDefault();
        setCurrentArticle?.('visual-processing-living');
      }
    },
  ];

  return (
    <article className="max-w-6xl mx-auto font-spartan animate-in fade-in duration-300 w-full min-w-0">
      <h1 className="pb-2 border-b-2 border-[#0c264d] mb-6 text-3xl text-[#0c264d] font-normal">
        Visual Processing Disorder
      </h1>

      {/* INFOBOX FIRST (Top on Mobile, Left on Desktop), INTRO + QUICK LINKS SECOND */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6 items-start">
        <div className="w-full">
          <InfoBox
            title="Visual Processing Disorder"
            image="/images/vpd/vpd-main-infobox.webp"
            data={[
              { label: 'Other names', value: 'Visual perceptual disorder' },
              { label: 'Specialty', value: 'Developmental Optometry, Occupational Therapy' },
              { label: 'Characteristics', value: 'Differences in interpreting and organizing visual information' },
              { label: 'Key distinction', value: 'Not an eyesight problem, but a brain processing difference' },
              { label: 'Affects', value: 'Reading fluency, spatial skills, visual-motor coordination' },
              { label: 'Related to', value: 'Often co-occurs with dyslexia, ADHD, autism (∞)' },
            ]}
          />
        </div>

        <div className="space-y-6">
          <p className="text-sm text-slate-700 leading-relaxed">
            <strong className="text-[#0c264d]">Visual Processing Disorder (VPD)</strong> is a neurological profile in which the brain interprets and organizes visual information differently despite typical eyesight. While the eyes see clearly, the brain's visual pathways process details, spacing, and patterns in a distinct way that often pairs with strong auditory and verbal reasoning.
          </p>

          <TableOfContents sections={sections} subtitle="QUICK LINKS" variant="navy" />
        </div>
      </div>

      <div className="space-y-8 mt-20 clear-both">
        {/* SECTION: OVERVIEW */}
        <section id="overview" className="bg-white border-2 border-[#2abcd4] rounded-lg p-6 shadow-sm flow-root">
          <ImageWithFallback
            src="/images/vpd/vpd-overview-intro.webp"
            alt="Overview of VPD"
            className="w-56 max-w-full h-auto block mx-auto float-none md:float-right md:ml-6 mb-6 md:mb-4 mt-1 rounded-lg shadow-sm border border-[#2abcd4]"
          />
          <h2 className="text-[#0c264d] font-bold mb-4 text-2xl">Overview</h2>
          <p className="mb-4 text-sm text-slate-700 leading-relaxed">
            Visual processing disorder (VPD) occurs when the brain's visual pathways interpret and organize visual input differently, shaping reading, spatial navigation, and everyday visual tasks despite clear eyesight. Although it frequently co-occurs with neurodivergent profiles such as dyslexia, ADHD, or autism (∞), VPD represents a distinct visual neurotype encompassing skills like visual discrimination, sequencing, and spatial processing.
          </p>
          <button
            onClick={(e) => {
              e.preventDefault();
              setCurrentArticle?.('visual-processing-overview');
            }}
            className="mt-2 px-4 py-2 bg-[#ffd166] text-[#0c264d] rounded hover:bg-[#0c264d] hover:text-white transition-colors font-bold"
          >
            Read more →
          </button>
        </section>

        {/* SECTION: CHARACTERISTICS */}
        <section id="characteristics" className="bg-white border-2 border-[#2abcd4] rounded-lg p-6 shadow-sm flow-root">
          <ImageWithFallback
            src="/images/vpd/vpd-symptoms-intro.webp"
            alt="Symptoms of VPD"
            className="w-56 max-w-full h-auto block mx-auto float-none md:float-right md:ml-6 mb-6 md:mb-4 mt-1 rounded-lg shadow-sm border border-[#2abcd4]"
          />
          <h2 className="text-[#0c264d] font-bold mb-4 text-2xl">Symptoms &amp; Characteristics</h2>
          <p className="mb-4 text-sm text-slate-700 leading-relaxed">
            People with visual processing disorder often navigate differences in visual discrimination, sequencing, and visual memory, which can make distinguishing similar symbols or tracking dense text effortful despite 20/20 eyesight. In daily life, these traits can show up as slower reading fluency, visual fatigue in busy environments, or coordination hurdles, often paired with strong auditory comprehension and verbal reasoning.
          </p>
          <button
            onClick={(e) => {
              e.preventDefault();
              setCurrentArticle?.('visual-processing-symptoms');
            }}
            className="mt-2 px-4 py-2 bg-[#ffd166] text-[#0c264d] rounded hover:bg-[#0c264d] hover:text-white transition-colors font-bold"
          >
            Read more →
          </button>
        </section>

        {/* SECTION: CAUSES */}
        <section id="causes" className="bg-white border-2 border-[#2abcd4] rounded-lg p-6 shadow-sm flow-root">
          <ImageWithFallback
            src="/images/vpd/vpd-causes-intro.webp"
            alt="Causes of VPD"
            className="w-56 max-w-full h-auto block mx-auto float-none md:float-right md:ml-6 mb-6 md:mb-4 mt-1 rounded-lg shadow-sm border border-[#2abcd4]"
          />
          <h2 className="text-[#0c264d] font-bold mb-4 text-2xl">Causes &amp; Origins</h2>
          <p className="mb-4 text-sm text-slate-700 leading-relaxed">
            Functional neuroimaging studies—including research on visual-motion pathways—indicate that visual processing differences stem from distinct activation patterns in the brain's visual networks rather than problems with the eyes themselves.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup> While its exact developmental and genetic origins continue to be studied, VPD reflects a brain-based variation in how visual signals are organized, interpreted, and integrated after reaching the visual cortex.
          </p>
          <button
            onClick={(e) => {
              e.preventDefault();
              setCurrentArticle?.('visual-processing-causes');
            }}
            className="mt-2 px-4 py-2 bg-[#ffd166] text-[#0c264d] rounded hover:bg-[#0c264d] hover:text-white transition-colors font-bold"
          >
            Read more →
          </button>
        </section>

        {/* SECTION: DIAGNOSIS */}
        <section id="diagnosis" className="bg-white border-2 border-[#2abcd4] rounded-lg p-6 shadow-sm flow-root">
          <ImageWithFallback
            src="/images/vpd/vpd-diagnosis-intro.webp"
            alt="Diagnosing VPD"
            className="w-56 max-w-full h-auto block mx-auto float-none md:float-right md:ml-6 mb-6 md:mb-4 mt-1 rounded-lg shadow-sm border border-[#2abcd4]"
          />
          <h2 className="text-[#0c264d] font-bold mb-4 text-2xl">Testing &amp; Diagnosing</h2>
          <p className="mb-4 text-sm text-slate-700 leading-relaxed">
            Accurate identification relies on a comprehensive evaluation by a developmental optometrist, occupational therapist, or neuropsychologist to confirm healthy eyesight and distinguish VPD from overlapping learning differences. Assessors combine standardized visual-perception testing with real-world functional observations across skills like visual discrimination, figure-ground perception, and visual-motor integration.
          </p>
          <button
            onClick={(e) => {
              e.preventDefault();
              setCurrentArticle?.('visual-processing-diagnosis');
            }}
            className="mt-2 px-4 py-2 bg-[#ffd166] text-[#0c264d] rounded hover:bg-[#0c264d] hover:text-white transition-colors font-bold"
          >
            Read more →
          </button>
        </section>

        {/* SECTION: SUPPORT */}
        <section id="support" className="bg-white border-2 border-[#2abcd4] rounded-lg p-6 shadow-sm flow-root">
          <ImageWithFallback
            src="/images/vpd/vpd-support-intro.webp"
            alt="Support for VPD"
            className="w-56 max-w-full h-auto block mx-auto float-none md:float-right md:ml-6 mb-6 md:mb-4 mt-1 rounded-lg shadow-sm border border-[#2abcd4]"
          />
          <h2 className="text-[#0c264d] font-bold mb-4 text-2xl">Support &amp; Management</h2>
          <p className="mb-4 text-sm text-slate-700 leading-relaxed">
            Effective support blends targeted occupational or vision therapy with practical environmental adjustments such as reducing visual clutter, enlarging print spacing, and using colored overlays or reading guides. Multi-sensory learning approaches, chunked visual layouts, and assistive tools like text-to-speech and audiobooks further reduce visual strain and allow learners to showcase their full understanding.
          </p>
          <button
            onClick={(e) => {
              e.preventDefault();
              setCurrentArticle?.('visual-processing-support');
            }}
            className="mt-2 px-4 py-2 bg-[#ffd166] text-[#0c264d] rounded hover:bg-[#0c264d] hover:text-white transition-colors font-bold"
          >
            Read more →
          </button>
        </section>

        {/* SECTION: LIVING */}
        <section id="living" className="bg-white border-2 border-[#2abcd4] rounded-lg p-6 shadow-sm flow-root">
          <ImageWithFallback
            src="/images/vpd/vpd-living-intro.webp"
            alt="Living with VPD"
            className="w-56 max-w-full h-auto block mx-auto float-none md:float-right md:ml-6 mb-6 md:mb-4 mt-1 rounded-lg shadow-sm border border-[#2abcd4]"
          />
          <h2 className="text-[#0c264d] font-bold mb-4 text-2xl">Living with Visual Processing Disorder</h2>
          <p className="mb-4 text-sm text-slate-700 leading-relaxed">
            With affirming accommodations and self-understanding, individuals with visual processing disorder build effective everyday strategies and thrive across academic, creative, and professional paths. Long-term success centers on leaning into auditory, verbal, or hands-on strengths, using accessible technology in visually dense settings, and practicing confident self-advocacy.
          </p>
          <button
            onClick={(e) => {
              e.preventDefault();
              setCurrentArticle?.('visual-processing-living');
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
            <p>1. Eden, G. F., VanMeter, J. W., Rumsey, J. M., Maisog, J. M., Woods, R. P., &amp; Zeffiro, T. A. (1996). Abnormal processing of visual motion in dyslexia revealed by functional brain imaging. <i>Nature</i>.</p>
          </div>
        </div>

        {/* BACKGROUND SOURCES: CYAN */}
        <div>
          <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
            Background Sources
          </h4>
          <ul className="list-none text-xs space-y-3 text-slate-600 leading-relaxed p-0 m-0" style={{ textIndent: 0 }}>
            <li>National Center for Learning Disabilities. (2023). <i>Visual Processing Disorders</i>.</li>
            <li>Schneck, C. M. (2010). Visual perception. In J. Case-Smith &amp; J. C. O'Brien (Eds.), <i>Occupational Therapy for Children</i> (6th ed.). Mosby.</li>
          </ul>
        </div>
      </div>
    </article>
  );
}