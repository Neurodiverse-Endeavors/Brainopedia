import type { MouseEvent } from 'react';
import { InfoBox } from '../InfoBox';
import { TableOfContents } from '../TableOfContents';
import { ImageWithFallback } from '../figma/ImageWithFallback';

interface ArticleEpilepsyProps {
  setCurrentArticle?: (article: string) => void;
}

export function ArticleEpilepsy({ setCurrentArticle }: ArticleEpilepsyProps) {
  const sections = [
    {
      id: 'overview',
      title: 'Overview',
      onClick: (e: MouseEvent) => {
        e.preventDefault();
        setCurrentArticle?.('epilepsy-overview');
      }
    },
    {
      id: 'characteristics',
      title: 'Symptoms & Characteristics',
      onClick: (e: MouseEvent) => {
        e.preventDefault();
        setCurrentArticle?.('epilepsy-symptoms');
      }
    },
    {
      id: 'causes',
      title: 'Causes & Origins',
      onClick: (e: MouseEvent) => {
        e.preventDefault();
        setCurrentArticle?.('epilepsy-causes');
      }
    },
    {
      id: 'diagnosis',
      title: 'Testing & Diagnosing',
      onClick: (e: MouseEvent) => {
        e.preventDefault();
        setCurrentArticle?.('epilepsy-diagnosis');
      }
    },
    {
      id: 'support',
      title: 'Support & Management',
      onClick: (e: MouseEvent) => {
        e.preventDefault();
        setCurrentArticle?.('epilepsy-support');
      }
    },
    {
      id: 'living',
      title: 'Living with Epilepsy',
      onClick: (e: MouseEvent) => {
        e.preventDefault();
        setCurrentArticle?.('epilepsy-living');
      }
    },
  ];

  return (
    <article className="max-w-6xl mx-auto font-spartan animate-in fade-in duration-300 w-full min-w-0">
      <h1 className="pb-2 border-b-2 border-[#0c264d] mb-6 text-3xl text-[#0c264d] font-normal">
        Epilepsy
      </h1>

      {/* INFOBOX FIRST (Top on Mobile, Left on Desktop), INTRO + QUICK LINKS SECOND */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6 items-start">
        <div className="w-full">
          <InfoBox
            title="Epilepsy"
            image="/images/epilepsy/epilepsy-main-infobox.webp"
            data={[
              { label: 'Other names', value: 'Seizure disorder' },
              { label: 'Specialty', value: 'Neurology' },
              { label: 'Characteristics', value: 'Recurrent seizures, distinct sensory & perceptual experiences' },
              { label: 'Causes', value: 'Diverse (genetic, structural, infectious, autoimmune, unknown)' },
              { label: 'Duration', value: 'Often lifelong; manageable for many' },
              { label: 'Frequency', value: '1 in 26 people develop epilepsy' },
            ]}
          />
        </div>

        <div className="space-y-6">
          <p className="text-sm text-slate-700 leading-relaxed">
            <strong className="text-[#0c264d]">Epilepsy</strong> is a neurological condition characterized by recurrent seizures arising from bursts of synchronized electrical activity in the brain. Viewed holistically as a form of neurodivergence, epilepsy reflects a distinct pattern of neural excitability that shapes memory, sensory perception, and lived experience well beyond seizures alone.
          </p>

          <TableOfContents sections={sections} subtitle="QUICK LINKS" variant="navy" />
        </div>
      </div>

      <div className="space-y-8 mt-20 clear-both">
        {/* SECTION: OVERVIEW */}
        <section id="overview" className="bg-white border-2 border-[#2abcd4] rounded-lg p-6 shadow-sm flow-root">
          <ImageWithFallback
            src="/images/epilepsy/epilepsy-overview-intro.webp"
            alt="Brain neurons and electrical activity - understanding epilepsy"
            className="w-56 max-w-full h-auto block mx-auto float-none md:float-right md:ml-6 mb-6 md:mb-4 mt-1 rounded-lg shadow-sm border border-[#2abcd4]"
          />
          <h2 className="text-[#0c264d] font-bold mb-4 text-2xl">Overview</h2>
          <p className="mb-4 text-sm text-slate-700 leading-relaxed">
            Epilepsy is a neurological condition involving recurrent seizures caused by sudden bursts of electrical activity in the brain, affecting approximately 1 in 26 people over their lifetime.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup> Beyond physical seizure events, it shapes sensory perception, memory, and emotional processing—creating a distinct neurological profile supported by proactive care and community understanding.
          </p>
          <button
            onClick={(e) => {
              e.preventDefault();
              setCurrentArticle?.('epilepsy-overview');
            }}
            className="mt-2 px-4 py-2 bg-[#ffd166] text-[#0c264d] rounded hover:bg-[#0c264d] hover:text-white transition-colors font-bold"
          >
            Read more →
          </button>
        </section>

        {/* SECTION: CHARACTERISTICS */}
        <section id="characteristics" className="bg-white border-2 border-[#2abcd4] rounded-lg p-6 shadow-sm flow-root">
          <ImageWithFallback
            src="/images/epilepsy/epilepsy-symptoms-intro.webp"
            alt="Consciousness and perception - characteristics of epilepsy"
            className="w-56 max-w-full h-auto block mx-auto float-none md:float-right md:ml-6 mb-6 md:mb-4 mt-1 rounded-lg shadow-sm border border-[#2abcd4]"
          />
          <h2 className="text-[#0c264d] font-bold mb-4 text-2xl">Symptoms &amp; Characteristics</h2>
          <p className="mb-4 text-sm text-slate-700 leading-relaxed">
            Seizures vary widely across individuals, ranging from brief focal sensations or absence staring spells to generalized tonic-clonic episodes involving temporary loss of consciousness. Many people also experience vivid sensory auras, déjà vu, and heightened perceptual awareness that reflect the brain's distinct electrical rhythm and require individualized recognition.
          </p>
          <button
            onClick={(e) => {
              e.preventDefault();
              setCurrentArticle?.('epilepsy-symptoms');
            }}
            className="mt-2 px-4 py-2 bg-[#ffd166] text-[#0c264d] rounded hover:bg-[#0c264d] hover:text-white transition-colors font-bold"
          >
            Read more →
          </button>
        </section>

        {/* SECTION: CAUSES */}
        <section id="causes" className="bg-white border-2 border-[#2abcd4] rounded-lg p-6 shadow-sm flow-root">
          <ImageWithFallback
            src="/images/epilepsy/epilepsy-causes-intro.webp"
            alt="Neurological imaging - understanding the causes of epilepsy"
            className="w-56 max-w-full h-auto block mx-auto float-none md:float-right md:ml-6 mb-6 md:mb-4 mt-1 rounded-lg shadow-sm border border-[#2abcd4]"
          />
          <h2 className="text-[#0c264d] font-bold mb-4 text-2xl">Causes &amp; Origins</h2>
          <p className="mb-4 text-sm text-slate-700 leading-relaxed">
            Epilepsy develops when neural networks become predisposed to synchronized electrical surges due to genetic factors, structural brain differences, prior head injury, infections, autoimmune responses, or unknown causes. In daily life, seizures can also be influenced by individualized triggers such as sleep disruption, acute stress, hormonal shifts, or specific visual patterns.
          </p>
          <button
            onClick={(e) => {
              e.preventDefault();
              setCurrentArticle?.('epilepsy-causes');
            }}
            className="mt-2 px-4 py-2 bg-[#ffd166] text-[#0c264d] rounded hover:bg-[#0c264d] hover:text-white transition-colors font-bold"
          >
            Read more →
          </button>
        </section>

        {/* SECTION: DIAGNOSIS */}
        <section id="diagnosis" className="bg-white border-2 border-[#2abcd4] rounded-lg p-6 shadow-sm flow-root">
          <ImageWithFallback
            src="/images/epilepsy/epilepsy-diagnosis-intro.webp"
            alt="EEG and neurological testing - diagnosing epilepsy"
            className="w-56 max-w-full h-auto block mx-auto float-none md:float-right md:ml-6 mb-6 md:mb-4 mt-1 rounded-lg shadow-sm border border-[#2abcd4]"
          />
          <h2 className="text-[#0c264d] font-bold mb-4 text-2xl">Testing &amp; Diagnosing</h2>
          <p className="mb-4 text-sm text-slate-700 leading-relaxed">
            Under the International League Against Epilepsy (ILAE) clinical definition, neurologists diagnose epilepsy following at least two unprovoked seizures (or one with high recurrence risk), supported by electroencephalograms (EEG) and brain MRI.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup> Identifying the exact seizure type and syndrome guides targeted treatment while carefully distinguishing epilepsy from conditions such as complex migraines or syncope.
          </p>
          <button
            onClick={(e) => {
              e.preventDefault();
              setCurrentArticle?.('epilepsy-diagnosis');
            }}
            className="mt-2 px-4 py-2 bg-[#ffd166] text-[#0c264d] rounded hover:bg-[#0c264d] hover:text-white transition-colors font-bold"
          >
            Read more →
          </button>
        </section>

        {/* SECTION: SUPPORT */}
        <section id="support" className="bg-white border-2 border-[#2abcd4] rounded-lg p-6 shadow-sm flow-root">
          <ImageWithFallback
            src="/images/epilepsy/epilepsy-support-intro.webp"
            alt="Medication and treatment - managing epilepsy"
            className="w-56 max-w-full h-auto block mx-auto float-none md:float-right md:ml-6 mb-6 md:mb-4 mt-1 rounded-lg shadow-sm border border-[#2abcd4]"
          />
          <h2 className="text-[#0c264d] font-bold mb-4 text-2xl">Support &amp; Management</h2>
          <p className="mb-4 text-sm text-slate-700 leading-relaxed">
            Tailored anti-seizure medications achieve seizure control for roughly 70% of people with epilepsy,<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup> while dietary therapies, targeted surgery, or neurostimulation devices offer effective options for drug-resistant profiles. Proactive daily routines—including consistent sleep, stress management, seizure tracking, and educating loved ones in seizure first aid—further strengthen safety and independence.
          </p>
          <button
            onClick={(e) => {
              e.preventDefault();
              setCurrentArticle?.('epilepsy-support');
            }}
            className="mt-2 px-4 py-2 bg-[#ffd166] text-[#0c264d] rounded hover:bg-[#0c264d] hover:text-white transition-colors font-bold"
          >
            Read more →
          </button>
        </section>

        {/* SECTION: LIVING */}
        <section id="living" className="bg-white border-2 border-[#2abcd4] rounded-lg p-6 shadow-sm flow-root">
          <ImageWithFallback
            src="/images/epilepsy/epilepsy-living-intro.webp"
            alt="Living well with epilepsy - quality of life and wellness"
            className="w-56 max-w-full h-auto block mx-auto float-none md:float-right md:ml-6 mb-6 md:mb-4 mt-1 rounded-lg shadow-sm border border-[#2abcd4]"
          />
          <h2 className="text-[#0c264d] font-bold mb-4 text-2xl">Living with Epilepsy</h2>
          <p className="mb-4 text-sm text-slate-700 leading-relaxed">
            People with epilepsy build vibrant, accomplished lives across careers, creative fields, and communities while balancing practical safety planning with personal autonomy. Thriving over the long term centers on informed self-advocacy, supportive workplace and educational accommodations, and dismantling outdated myths through open education.
          </p>
          <button
            onClick={(e) => {
              e.preventDefault();
              setCurrentArticle?.('epilepsy-living');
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
            <p>1. England, M. J., Liverman, C. T., Schultz, A. M., &amp; Strawbridge, L. M. (Eds.). (2012). <i>Epilepsy Across the Spectrum: Promoting Health and Understanding</i>. National Academies Press.</p>
            <p>2. Fisher, R. S., Acevedo, C., Arzimanoglou, A., et al. (2014). ILAE official report: A practical clinical definition of epilepsy. <i>Epilepsia</i>.</p>
            <p>3. Kwan, P., &amp; Brodie, M. J. (2000). Early identification of refractory epilepsy. <i>New England Journal of Medicine</i>.</p>
          </div>
        </div>

        {/* BACKGROUND SOURCES: CYAN */}
        <div>
          <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
            Background Sources
          </h4>
          <ul className="list-none text-xs space-y-3 text-slate-600 leading-relaxed p-0 m-0" style={{ textIndent: 0 }}>
            <li>Fisher, R. S., Cross, J. H., French, J. A., et al. (2017). Operational classification of seizure types by the International League Against Epilepsy. <i>Epilepsia</i>.</li>
            <li>Fisher, R. S., van Emde Boas, W., Blume, W., et al. (2005). Epileptic seizures and epilepsy: Definitions proposed by the International League Against Epilepsy (ILAE) and the International Bureau for Epilepsy (IBE). <i>Epilepsia</i>.</li>
            <li>Helmstaedter, C., &amp; Witt, J. A. (2017). Epilepsy and cognition—A bidirectional relationship? <i>Seizure</i>.</li>
            <li>Jacoby, A., &amp; Austin, J. K. (2007). Social stigma for adults and children with epilepsy. <i>Epilepsia</i>.</li>
            <li>Rayner, G., Jackson, G. D., &amp; Wilson, S. J. (2016). Mechanisms of memory impairment in epilepsy depend on age at disease onset. <i>Neurology</i>.</li>
            <li>Stafstrom, C. E., &amp; Carmant, L. (2015). Seizures and epilepsy: An overview for neuroscientists. <i>Cold Spring Harbor Perspectives in Medicine</i>.</li>
            <li>World Health Organization. (2019). <i>Epilepsy: A Public Health Imperative</i>. World Health Organization.</li>
          </ul>
        </div>
      </div>
    </article>
  );
}