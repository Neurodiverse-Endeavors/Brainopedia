import type { MouseEvent } from 'react';
import { InfoBox } from '../InfoBox';
import { TableOfContents } from '../TableOfContents';
import { ImageWithFallback } from '../figma/ImageWithFallback';

interface ArticleAPDProps {
  setCurrentArticle?: (article: string) => void;
}

export function ArticleAPD({ setCurrentArticle }: ArticleAPDProps) {
  const sections = [
    {
      id: 'overview',
      title: 'Overview',
      onClick: (e: MouseEvent) => {
        e.preventDefault();
        setCurrentArticle?.('apd-overview');
      }
    },
    {
      id: 'characteristics',
      title: 'Symptoms & Characteristics',
      onClick: (e: MouseEvent) => {
        e.preventDefault();
        setCurrentArticle?.('apd-symptoms');
      }
    },
    {
      id: 'causes',
      title: 'Causes & Origins',
      onClick: (e: MouseEvent) => {
        e.preventDefault();
        setCurrentArticle?.('apd-causes');
      }
    },
    {
      id: 'diagnosis',
      title: 'Testing & Diagnosing',
      onClick: (e: MouseEvent) => {
        e.preventDefault();
        setCurrentArticle?.('apd-diagnosis');
      }
    },
    {
      id: 'support',
      title: 'Support & Management',
      onClick: (e: MouseEvent) => {
        e.preventDefault();
        setCurrentArticle?.('apd-support');
      }
    },
    {
      id: 'living',
      title: 'Living with APD',
      onClick: (e: MouseEvent) => {
        e.preventDefault();
        setCurrentArticle?.('apd-living');
      }
    },
  ];

  return (
    <article className="max-w-6xl mx-auto font-spartan animate-in fade-in duration-300 w-full min-w-0">
      <h1 className="pb-2 border-b-2 border-[#0c264d] mb-6 text-3xl text-[#0c264d] font-normal">
        Auditory Processing Disorder (APD)
      </h1>

      {/* INFOBOX FIRST (Top on Mobile, Left on Desktop), INTRO + QUICK LINKS SECOND */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6 items-start">
        <div className="w-full">
          <InfoBox
            title="Auditory Processing Disorder"
            image="/images/apd/apd-main-infobox.webp"
            data={[
              { label: 'Other names', value: 'APD, CAPD, Central Auditory Processing Disorder' },
              { label: 'Specialty', value: 'Audiology, Speech-Language Pathology' },
              { label: 'Characteristics', value: 'Differences in filtering, analyzing, and interpreting sound' },
              { label: 'Key distinction', value: 'Not hearing loss, but a central brain processing difference' },
              { label: 'Frequency', value: 'Approximately 5% of school-aged children' },
              { label: 'Related to', value: 'Often co-occurs with ADHD, dyslexia, autism (∞)' },
            ]}
          />
        </div>

        <div className="space-y-6">
          <p className="text-sm text-slate-700 leading-relaxed">
            <strong className="text-[#0c264d]">Auditory Processing Disorder (APD)</strong>, also known as Central Auditory Processing Disorder (CAPD), is a neurological profile in which the brain processes and interprets auditory information differently despite typical hearing sensitivity. While the ears detect sound accurately, the central auditory system handles speech clarity, timing, and background noise in its own distinct way—often alongside strong visual or written processing abilities.
          </p>

          <TableOfContents sections={sections} subtitle="QUICK LINKS" variant="navy" />
        </div>
      </div>

      <div className="space-y-8 mt-20 clear-both">
        {/* SECTION: OVERVIEW */}
        <section id="overview" className="bg-white border-2 border-[#2abcd4] rounded-lg p-6 shadow-sm flow-root">
          <ImageWithFallback
            src="/images/apd/apd-overview-intro.webp"
            alt="Overview of APD"
            className="w-56 max-w-full h-auto block mx-auto float-none md:float-right md:ml-6 mb-6 md:mb-4 mt-1 rounded-lg shadow-sm border border-[#2abcd4]"
          />
          <h2 className="text-[#0c264d] font-bold mb-4 text-2xl">Overview</h2>
          <p className="mb-4 text-sm text-slate-700 leading-relaxed">
            Affecting an estimated 5% of school-aged children, auditory processing disorder (APD) shapes how the central auditory nervous system filters, analyzes, and interprets sound despite typical hearing sensitivity.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup> This distinct auditory neurotype influences how a person separates speech from background noise and follows spoken directions, and it frequently co-occurs alongside profiles such as ADHD, dyslexia, or autism (∞).
          </p>
          <button
            onClick={(e) => {
              e.preventDefault();
              setCurrentArticle?.('apd-overview');
            }}
            className="mt-2 px-4 py-2 bg-[#ffd166] text-[#0c264d] rounded hover:bg-[#0c264d] hover:text-white transition-colors font-bold"
          >
            Read more →
          </button>
        </section>

        {/* SECTION: CHARACTERISTICS */}
        <section id="characteristics" className="bg-white border-2 border-[#2abcd4] rounded-lg p-6 shadow-sm flow-root">
          <ImageWithFallback
            src="/images/apd/apd-symptoms-intro.webp"
            alt="Symptoms of APD"
            className="w-56 max-w-full h-auto block mx-auto float-none md:float-right md:ml-6 mb-6 md:mb-4 mt-1 rounded-lg shadow-sm border border-[#2abcd4]"
          />
          <h2 className="text-[#0c264d] font-bold mb-4 text-2xl">Symptoms &amp; Characteristics</h2>
          <p className="mb-4 text-sm text-slate-700 leading-relaxed">
            Individuals with APD commonly experience differences in auditory discrimination, auditory working memory, and processing speed—especially when listening to speech in echoing or noisy spaces. In everyday life, these traits can appear as needing extra time to process spoken instructions, mixing up similar-sounding words, or feeling fatigued in loud environments, often alongside strong visual or written comprehension.
          </p>
          <button
            onClick={(e) => {
              e.preventDefault();
              setCurrentArticle?.('apd-symptoms');
            }}
            className="mt-2 px-4 py-2 bg-[#ffd166] text-[#0c264d] rounded hover:bg-[#0c264d] hover:text-white transition-colors font-bold"
          >
            Read more →
          </button>
        </section>

        {/* SECTION: CAUSES */}
        <section id="causes" className="bg-white border-2 border-[#2abcd4] rounded-lg p-6 shadow-sm flow-root">
          <ImageWithFallback
            src="/images/apd/apd-causes-intro.webp"
            alt="Causes of APD"
            className="w-56 max-w-full h-auto block mx-auto float-none md:float-right md:ml-6 mb-6 md:mb-4 mt-1 rounded-lg shadow-sm border border-[#2abcd4]"
          />
          <h2 className="text-[#0c264d] font-bold mb-4 text-2xl">Causes &amp; Origins</h2>
          <p className="mb-4 text-sm text-slate-700 leading-relaxed">
            Neurophysiological and brainstem research demonstrates that APD stems from distinct differences in how the central auditory nervous system encodes, filters, and integrates sound signals.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup> Although specific genetic and developmental contributors are still being mapped, APD reflects a brain-based variation in auditory processing pathways rather than peripheral hearing loss.
          </p>
          <button
            onClick={(e) => {
              e.preventDefault();
              setCurrentArticle?.('apd-causes');
            }}
            className="mt-2 px-4 py-2 bg-[#ffd166] text-[#0c264d] rounded hover:bg-[#0c264d] hover:text-white transition-colors font-bold"
          >
            Read more →
          </button>
        </section>

        {/* SECTION: DIAGNOSIS */}
        <section id="diagnosis" className="bg-white border-2 border-[#2abcd4] rounded-lg p-6 shadow-sm flow-root">
          <ImageWithFallback
            src="/images/apd/apd-diagnosis-intro.webp"
            alt="Diagnosing APD"
            className="w-56 max-w-full h-auto block mx-auto float-none md:float-right md:ml-6 mb-6 md:mb-4 mt-1 rounded-lg shadow-sm border border-[#2abcd4]"
          />
          <h2 className="text-[#0c264d] font-bold mb-4 text-2xl">Testing &amp; Diagnosing</h2>
          <p className="mb-4 text-sm text-slate-700 leading-relaxed">
            Formal diagnosis requires a specialized central auditory test battery administered by an audiologist—typically from age seven onward once auditory pathways mature—to evaluate how the brain interprets speech in noise and complex acoustic patterns. This comprehensive evaluation confirms peripheral hearing health while carefully distinguishing APD from overlapping neurodivergent traits such as ADHD or language differences.
          </p>
          <button
            onClick={(e) => {
              e.preventDefault();
              setCurrentArticle?.('apd-diagnosis');
            }}
            className="mt-2 px-4 py-2 bg-[#ffd166] text-[#0c264d] rounded hover:bg-[#0c264d] hover:text-white transition-colors font-bold"
          >
            Read more →
          </button>
        </section>

        {/* SECTION: SUPPORT */}
        <section id="support" className="bg-white border-2 border-[#2abcd4] rounded-lg p-6 shadow-sm flow-root">
          <ImageWithFallback
            src="/images/apd/apd-support-intro.webp"
            alt="Support for APD"
            className="w-56 max-w-full h-auto block mx-auto float-none md:float-right md:ml-6 mb-6 md:mb-4 mt-1 rounded-lg shadow-sm border border-[#2abcd4]"
          />
          <h2 className="text-[#0c264d] font-bold mb-4 text-2xl">Support &amp; Management</h2>
          <p className="mb-4 text-sm text-slate-700 leading-relaxed">
            Practical management centers on acoustic and environmental accommodations, including reducing background noise, pairing spoken directions with written or visual cues, and using personal FM or remote-microphone systems. Everyday tools such as live captions, noise-filtering headphones, and targeted auditory training therapies help lower listening fatigue and support confident communication.
          </p>
          <button
            onClick={(e) => {
              e.preventDefault();
              setCurrentArticle?.('apd-support');
            }}
            className="mt-2 px-4 py-2 bg-[#ffd166] text-[#0c264d] rounded hover:bg-[#0c264d] hover:text-white transition-colors font-bold"
          >
            Read more →
          </button>
        </section>

        {/* SECTION: LIVING */}
        <section id="living" className="bg-white border-2 border-[#2abcd4] rounded-lg p-6 shadow-sm flow-root">
          <ImageWithFallback
            src="/images/apd/apd-living-intro.webp"
            alt="Living with APD"
            className="w-56 max-w-full h-auto block mx-auto float-none md:float-right md:ml-6 mb-6 md:mb-4 mt-1 rounded-lg shadow-sm border border-[#2abcd4]"
          />
          <h2 className="text-[#0c264d] font-bold mb-4 text-2xl">Living with APD</h2>
          <p className="mb-4 text-sm text-slate-700 leading-relaxed">
            With self-understanding and accessible listening environments, people with APD navigate daily life smoothly and excel across a wide range of academic and professional fields. Thriving over the long term involves building on visual, written, or hands-on strengths, using practical captioning and acoustic tools, and advocating clearly for communication-friendly spaces.
          </p>
          <button
            onClick={(e) => {
              e.preventDefault();
              setCurrentArticle?.('apd-living');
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
            <p>1. Chermak, G. D., Tucker, E., &amp; Seikel, J. A. (2002). Behavioral characteristics of auditory processing disorder and attention-deficit hyperactivity disorder: Predominantly inattentive type. <i>Journal of the American Academy of Audiology</i>.</p>
            <p>2. Banai, K., &amp; Kraus, N. (2008). The dynamic brainstem: Implications for auditory processing disorder. In D. B. McFarland &amp; A. T. Cacace (Eds.), <i>Current Controversies in Central Auditory Processing Disorder</i>. Plural Publishing.</p>
          </div>
        </div>

        {/* BACKGROUND SOURCES: CYAN */}
        <div>
          <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
            Background Sources
          </h4>
          <ul className="list-none text-xs space-y-3 text-slate-600 leading-relaxed p-0 m-0" style={{ textIndent: 0 }}>
            <li>American Speech-Language-Hearing Association. (2005). <i>(Central) Auditory Processing Disorders—The Role of the Audiologist: Technical Report</i>.</li>
            <li>Bellis, T. J. (2003). <i>Assessment and Management of Central Auditory Processing Disorders in the Educational Setting: From Science to Practice</i> (2nd ed.). Thomson Delmar Learning.</li>
            <li>Moore, D. R. (2007). Auditory processing disorders: Acquisition and treatment. <i>Journal of Communication Disorders</i>.</li>
          </ul>
        </div>
      </div>
    </article>
  );
}