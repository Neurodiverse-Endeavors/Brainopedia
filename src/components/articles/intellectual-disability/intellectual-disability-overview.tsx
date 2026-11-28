import { useSearchParams } from 'react-router-dom';
import { ImageWithFallback } from '../../figma/ImageWithFallback';
import { BookOpen, Users, History, Globe, Scale, Lightbulb, ShieldCheck } from 'lucide-react';

interface IDOverviewProps {
  setCurrentArticle?: (article: string) => void;
  initialTab?: string;
}

export function IDOverview({ setCurrentArticle, initialTab }: IDOverviewProps) {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeTab = searchParams.get('tab') || initialTab || 'what';

  const handleTabChange = (newTab: string) => {
    setSearchParams({ tab: newTab });
  };

  return (
    <article className="space-y-6 text-[#0c264d] font-spartan max-w-full w-full min-w-0 animate-in fade-in duration-300">
      
      {/* HEADER */}
      <div className="pb-6 border-b-4 border-[#0c264d] mb-10 mt-6 flex flex-col md:flex-row md:items-start justify-between gap-6">
        <h1 className="text-3xl font-normal text-[#0c264d]">
          Intellectual Disability: Overview
        </h1>

        <button 
          onClick={() => setCurrentArticle?.('intellectual-disability')}
          className="bg-[#ffd166] hover:bg-[#0c264d] text-[#0c264d] hover:text-white font-normal py-3 px-6 rounded-lg transition-colors duration-200 flex items-center gap-2 whitespace-nowrap shrink-0 shadow-sm"
        >
          <span className="text-xl">←</span>
          All About ID
        </button>
      </div>

      {/* TAB NAVIGATION */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-8 clear-both">
        <button
          onClick={() => handleTabChange('what')}
          className={`px-6 py-3 rounded-md transition-colors font-normal text-sm shadow-sm ${
            activeTab === 'what'
              ? 'bg-[#0A9DC4] text-white'
              : 'bg-[#ffd166] text-[#0c264d] hover:bg-[#0c264d] hover:text-white'
          }`}
        >
          What is ID?
        </button>
        <button
          onClick={() => handleTabChange('characteristics')}
          className={`px-6 py-3 rounded-md transition-colors font-normal text-sm shadow-sm ${
            activeTab === 'characteristics'
              ? 'bg-[#0A9DC4] text-white'
              : 'bg-[#ffd166] text-[#0c264d] hover:bg-[#0c264d] hover:text-white'
          }`}
        >
          Key Pillars
        </button>
        <button
          onClick={() => handleTabChange('neurodiversity')}
          className={`px-6 py-3 rounded-md transition-colors font-normal text-sm shadow-sm ${
            activeTab === 'neurodiversity'
              ? 'bg-[#0A9DC4] text-white'
              : 'bg-[#ffd166] text-[#0c264d] hover:bg-[#0c264d] hover:text-white'
          }`}
        >
          Prevalence & Neurodiversity
        </button>
      </div>

      {/* ==========================================
          TAB 1: WHAT IS ID? (CYAN)
      ========================================== */}
      {activeTab === 'what' && (
        <div className="space-y-8 animate-fadeIn">

          <div className="bg-[#2abcd4]/20 border-2 border-[#2abcd4] rounded-xl p-6 shadow-sm">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">Understanding the Condition</h2>
            
            <ImageWithFallback 
              src="/images/intellectual-disability/intellectual-disability-overview-tab1-what.webp" 
              alt="Group of individuals engaging in a collaborative learning environment"
              className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#2abcd4]"
            />
            
            <p className="text-sm text-slate-700 leading-relaxed mb-8 text-center max-w-3xl mx-auto">
              Intellectual Disability (ID)—also referred to in clinical manuals as Intellectual Developmental Disorder—is a neurodevelopmental condition representing a diverse spectrum of cognitive functioning. Modern understanding views ID as a distinct neurotype with inherent strengths and tailored support needs, shifting focus toward holistic life contexts rather than purely cognitive deficits.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-5xl mx-auto">
              <div className="bg-white p-5 rounded-xl shadow-sm border border-[#2abcd4]/40 flex flex-col items-center text-center">
                <BookOpen className="w-7 h-7 text-[#0A9DC4] mb-3" />
                <h3 className="text-[#0c264d] font-bold text-sm mb-2">Modern Definition</h3>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Defined by significant differences in both intellectual functioning and everyday adaptive behavior that originate during the developmental period.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1, 2</sup>
                </p>
              </div>

              <div className="bg-white p-5 rounded-xl shadow-sm border border-[#2abcd4]/40 flex flex-col items-center text-center">
                <Users className="w-7 h-7 text-[#0A9DC4] mb-3" />
                <h3 className="text-[#0c264d] font-bold text-sm mb-2">The Social Model</h3>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Contemporary frameworks emphasize that daily barriers arise not solely from individual traits, but from the interaction between a person and inaccessible environments.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup>
                </p>
              </div>

              <div className="bg-white p-5 rounded-xl shadow-sm border border-[#2abcd4]/40 flex flex-col items-center text-center">
                <History className="w-7 h-7 text-[#0A9DC4] mb-3" />
                <h3 className="text-[#0c264d] font-bold text-sm mb-2">Respectful Terminology</h3>
                <p className="text-xs text-slate-700 leading-relaxed">
                  The term "intellectual disability" formally replaced outdated, stigmatizing labels in U.S. federal law under Rosa's Law (2010), reflecting a global commitment to dignity and person-first respect.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">4</sup>
                </p>
              </div>
            </div>
          </div>

          {/* FOOTER BUTTON */}
          <div className="mt-8 mb-12 flex justify-end w-full">
            <button 
              onClick={() => setCurrentArticle?.('intellectual-disability')}
              className="bg-[#ffd166] hover:bg-[#0c264d] text-[#0c264d] hover:text-white font-normal py-3 px-6 rounded-lg transition-colors duration-200 flex items-center gap-2 whitespace-nowrap shrink-0 shadow-sm"
            >
              <span className="text-xl">←</span>
              All About ID
            </button>
          </div>

          {/* ===== TAB 1 REFERENCES SECTION ===== */}
          <div className="clear-both mt-16 font-spartan">
            <h3 className="font-bold mb-5 text-xl text-[#0c264d]">References</h3>

            {/* CITED STUDIES: GREEN */}
            <div className="mb-6">
              <h4 className="text-sm uppercase tracking-wider text-[#10b981] font-bold mb-3 border-b border-[#10b981] border-opacity-20 pb-1">
                Cited Studies & Statistics
              </h4>
              <div className="text-xs space-y-3 text-slate-600 leading-relaxed break-words" style={{ textIndent: 0 }}>
                <p>1. American Psychiatric Association. (2022). <i>Diagnostic and Statistical Manual of Mental Disorders</i> (5th ed., text rev.). American Psychiatric Publishing.</p>
                <p>2. Schalock, R. L., Luckasson, R., & Tassé, M. J. (2021). <i>Intellectual Disability: Definition, Diagnosis, Classification, and Systems of Supports</i> (12th ed.). American Association on Intellectual and Developmental Disabilities (AAIDD).</p>
                <p>3. Shakespeare, T. (2006). The social model of disability. In <i>The Disability Studies Reader</i> (2nd ed.). Routledge.</p>
                <p>4. Schalock, R. L., et al. (2007). The renaming of mental retardation: Understanding the change to the term intellectual disability. <i>Intellectual and Developmental Disabilities</i>.</p>
              </div>
            </div>

            {/* BACKGROUND SOURCES: CYAN */}
            <div>
              <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
                Background Sources
              </h4>
              <ul className="list-none text-xs space-y-3 text-slate-600 leading-relaxed p-0 m-0 break-words" style={{ textIndent: 0 }}>
                <li>American Association on Intellectual and Developmental Disabilities (AAIDD). (2021). <i>Defining Criteria for Intellectual Disability</i>.</li>
                <li>World Health Organization (WHO). (2019). <i>International Statistical Classification of Diseases and Related Health Problems</i> (11th ed.).</li>
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* ==========================================
          TAB 2: KEY PILLARS (NAVY)
      ========================================== */}
      {activeTab === 'characteristics' && (
        <div className="space-y-8 animate-fadeIn">

          <div className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">The Three Foundational Pillars</h2>
            
            <ImageWithFallback 
              src="/images/intellectual-disability/intellectual-disability-overview-tab2-pillars.webp" 
              alt="Visual map showing intellectual functioning, adaptive behavior, and developmental onset"
              className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#0c264d]"
            />
            
            <p className="text-sm text-slate-700 leading-relaxed mb-8 text-center max-w-3xl mx-auto">
              Rather than relying on an IQ score alone, modern clinical frameworks understand intellectual disability through three interconnected pillars that capture how an individual learns, navigates daily life, and grows over time.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup>
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-5xl mx-auto">
              <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
                <div className="pl-2">
                  <h3 className="text-[#0c264d] font-bold text-sm mb-1 border-b border-gray-100 pb-1">
                    Intellectual Functioning
                  </h3>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    Encompasses general mental capacity, including reasoning, learning from experience, and logical problem-solving across academic and everyday contexts.
                  </p>
                </div>
              </div>

              <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
                <div className="pl-2">
                  <h3 className="text-[#0c264d] font-bold text-sm mb-1 border-b border-gray-100 pb-1">
                    Adaptive Behavior
                  </h3>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    Captures the conceptual, social, and practical skills learned and performed in everyday life—which directly guide the types of real-world supports a person needs.
                  </p>
                </div>
              </div>

              <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#576d8e]"></div>
                <div className="pl-2">
                  <h3 className="text-[#0c264d] font-bold text-sm mb-1 border-b border-gray-100 pb-1">
                    Developmental Onset
                  </h3>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    Differences in both cognitive and adaptive functioning originate during the developmental period—traditionally before age 18, and updated to before age 22 in the AAIDD 12th edition.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup>
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* FOOTER BUTTON */}
          <div className="mt-8 mb-12 flex justify-end w-full">
            <button 
              onClick={() => setCurrentArticle?.('intellectual-disability')}
              className="bg-[#ffd166] hover:bg-[#0c264d] text-[#0c264d] hover:text-white font-normal py-3 px-6 rounded-lg transition-colors duration-200 flex items-center gap-2 whitespace-nowrap shrink-0 shadow-sm"
            >
              <span className="text-xl">←</span>
              All About ID
            </button>
          </div>

          {/* ===== TAB 2 REFERENCES SECTION ===== */}
          <div className="clear-both mt-16 font-spartan">
            <h3 className="font-bold mb-5 text-xl text-[#0c264d]">References</h3>

            {/* CITED STUDIES: GREEN */}
            <div className="mb-6">
              <h4 className="text-sm uppercase tracking-wider text-[#10b981] font-bold mb-3 border-b border-[#10b981] border-opacity-20 pb-1">
                Cited Studies & Statistics
              </h4>
              <div className="text-xs space-y-3 text-slate-600 leading-relaxed break-words" style={{ textIndent: 0 }}>
                <p>1. Schalock, R. L., Luckasson, R., & Tassé, M. J. (2021). <i>Intellectual Disability: Definition, Diagnosis, Classification, and Systems of Supports</i> (12th ed.). AAIDD.</p>
              </div>
            </div>

            {/* BACKGROUND SOURCES: CYAN */}
            <div>
              <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
                Background Sources
              </h4>
              <ul className="list-none text-xs space-y-3 text-slate-600 leading-relaxed p-0 m-0 break-words" style={{ textIndent: 0 }}>
                <li>Shogren, K. A., et al. (2014). The definition of 'context' in intellectual disability. <i>Journal of Policy and Practice in Intellectual Disabilities</i>.</li>
                <li>Tassé, M. J., et al. (2012). The construct of adaptive behavior. <i>American Journal on Intellectual and Developmental Disabilities</i>.</li>
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* ==========================================
          TAB 3: PREVALENCE & NEURODIVERSITY (YELLOW)
      ========================================== */}
      {activeTab === 'neurodiversity' && (
        <div className="space-y-8 animate-fadeIn">

          <div className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">Global Impact & New Paradigms</h2>
            
            <ImageWithFallback 
              src="/images/intellectual-disability/intellectual-disability-overview-tab3-neurodiversity.webp" 
              alt="Diverse community emphasizing support and neurodiversity"
              className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#ffd166]"
            />

            <p className="text-sm text-slate-700 leading-relaxed mb-8 text-center max-w-3xl mx-auto">
              Intellectual disability is one of the most common developmental conditions worldwide. Reframing ID through the lens of neurodiversity and human rights is essential for building genuinely inclusive communities.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-4xl mx-auto">
              <div className="bg-white p-5 rounded-xl shadow-sm border border-[#ffd166]/60 flex flex-col items-center text-center">
                <div className="w-10 h-10 rounded-full bg-[#0c264d] text-[#ffd166] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0c264d] mb-4">
                  <Globe className="w-5 h-5" />
                </div>
                <h3 className="text-[#0c264d] font-bold text-sm mb-2">Global Rates</h3>
                <p className="text-xs text-slate-700 leading-relaxed">
                  While estimates vary by region and diagnostic criteria, meta-analyses indicate that approximately 1% to 3% of the global population has an intellectual disability.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup>
                </p>
              </div>

              <div className="bg-white p-5 rounded-xl shadow-sm border border-[#ffd166]/60 flex flex-col items-center text-center">
                <div className="w-10 h-10 rounded-full bg-[#0c264d] text-[#ffd166] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0c264d] mb-4">
                  <Scale className="w-5 h-5" />
                </div>
                <h3 className="text-[#0c264d] font-bold text-sm mb-2">Systemic Factors</h3>
                <p className="text-xs text-slate-700 leading-relaxed">
                  In low- and middle-income countries, prevalence is often higher due to systemic factors such as reduced access to prenatal healthcare, nutrition, and early childhood screening.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup>
                </p>
              </div>

              <div className="bg-white p-5 rounded-xl shadow-sm border border-[#ffd166]/60 flex flex-col items-center text-center">
                <div className="w-10 h-10 rounded-full bg-[#0c264d] text-[#ffd166] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0c264d] mb-4">
                  <Lightbulb className="w-5 h-5" />
                </div>
                <h3 className="text-[#0c264d] font-bold text-sm mb-2">Natural Variation</h3>
                <p className="text-xs text-slate-700 leading-relaxed">
                  The neurodiversity paradigm recognizes intellectual disability as a natural, expected expression of human cognitive diversity rather than a deficit to be hidden or pitied.
                </p>
              </div>

              <div className="bg-white p-5 rounded-xl shadow-sm border border-[#ffd166]/60 flex flex-col items-center text-center">
                <div className="w-10 h-10 rounded-full bg-[#0c264d] text-[#ffd166] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0c264d] mb-4">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <h3 className="text-[#0c264d] font-bold text-sm mb-2">Rights & Self-Determination</h3>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Aligned with the UN Convention on the Rights of Persons with Disabilities (CRPD), this perspective affirms that with tailored supports, individuals with ID lead fulfilling, self-determined lives.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup>
                </p>
              </div>
            </div>
          </div>

          {/* FOOTER BUTTON */}
          <div className="mt-8 mb-12 flex justify-end w-full">
            <button 
              onClick={() => setCurrentArticle?.('intellectual-disability')}
              className="bg-[#ffd166] hover:bg-[#0c264d] text-[#0c264d] hover:text-white font-normal py-3 px-6 rounded-lg transition-colors duration-200 flex items-center gap-2 whitespace-nowrap shrink-0 shadow-sm"
            >
              <span className="text-xl">←</span>
              All About ID
            </button>
          </div>

          {/* ===== TAB 3 REFERENCES SECTION ===== */}
          <div className="clear-both mt-16 font-spartan">
            <h3 className="font-bold mb-5 text-xl text-[#0c264d]">References</h3>
            
            {/* CITED STUDIES: GREEN */}
            <div className="mb-6">
              <h4 className="text-sm uppercase tracking-wider text-[#10b981] font-bold mb-3 border-b border-[#10b981] border-opacity-20 pb-1">
                Cited Studies & Statistics
              </h4>
              <div className="text-xs space-y-3 text-slate-600 leading-relaxed break-words" style={{ textIndent: 0 }}>
                <p>1. Maulik, P. K., et al. (2011). Prevalence of intellectual disability: A meta-analysis of population-based studies. <i>Research in Developmental Disabilities</i>.</p>
                <p>2. United Nations. (2006). <i>Convention on the Rights of Persons with Disabilities (CRPD)</i>. United Nations General Assembly.</p>
              </div>
            </div>

            {/* BACKGROUND SOURCES: CYAN */}
            <div>
              <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
                Background Sources
              </h4>
              <ul className="list-none text-xs space-y-3 text-slate-600 leading-relaxed p-0 m-0 break-words" style={{ textIndent: 0 }}>
                <li>Centers for Disease Control and Prevention (CDC). (2022). <i>Facts about Intellectual Disability</i>.</li>
                <li>Walker, N. (2021). <i>Neuroqueer Heresies: Notes on the Neurodiversity Paradigm</i>. Autonomous Press.</li>
                <li>World Health Organization (WHO). (2023). <i>Disability and Health Fact Sheet</i>.</li>
              </ul>
            </div>
          </div>
        </div>
      )}

    </article>
  );
}