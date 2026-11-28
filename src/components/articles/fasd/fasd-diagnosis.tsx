import { useSearchParams } from 'react-router-dom';
import { ImageWithFallback } from '../../figma/ImageWithFallback';
import {
  Activity,
  Search,
  Brain,
  FileText,
  Target,
  BookOpen,
  Dna,
  EyeOff,
  Building,
  ClipboardCheck
} from 'lucide-react';

interface FASDDiagnosisProps {
  setCurrentArticle?: (article: string) => void;
  initialTab?: string;
}

export function FASDDiagnosis({ setCurrentArticle, initialTab }: FASDDiagnosisProps) {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeTab = searchParams.get('tab') || initialTab || 'criteria';

  const handleTabChange = (newTab: string) => {
    setSearchParams({ tab: newTab });
  };

  return (
    <article className="space-y-6 text-[#0c264d] font-spartan max-w-full w-full min-w-0 animate-in fade-in duration-300">
      
      {/* HEADER */}
      <div className="pb-6 border-b-4 border-[#0c264d] mb-10 mt-6 flex flex-col md:flex-row md:items-start justify-between gap-6">
        <h1 className="text-3xl font-normal text-[#0c264d]">
          FASD: Diagnosis & Assessment
        </h1>

        <button 
          onClick={() => setCurrentArticle?.('fasd')}
          className="bg-[#ffd166] hover:bg-[#0c264d] text-[#0c264d] hover:text-white font-normal py-3 px-6 rounded-lg transition-colors duration-200 flex items-center gap-2 whitespace-nowrap shrink-0 shadow-sm"
        >
          <span className="text-xl">←</span>
          All About FASD
        </button>
      </div>

      {/* TAB NAVIGATION */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-8 clear-both">
        <button
          onClick={() => handleTabChange('criteria')}
          className={`px-6 py-3 rounded-md transition-colors font-normal text-sm shadow-sm ${
            activeTab === 'criteria'
              ? 'bg-[#0A9DC4] text-white'
              : 'bg-[#ffd166] text-[#0c264d] hover:bg-[#0c264d] hover:text-white'
          }`}
        >
          Diagnostic Criteria
        </button>
        <button
          onClick={() => handleTabChange('process')}
          className={`px-6 py-3 rounded-md transition-colors font-normal text-sm shadow-sm ${
            activeTab === 'process'
              ? 'bg-[#0A9DC4] text-white'
              : 'bg-[#ffd166] text-[#0c264d] hover:bg-[#0c264d] hover:text-white'
          }`}
        >
          The Assessment Process
        </button>
        <button
          onClick={() => handleTabChange('differential')}
          className={`px-6 py-3 rounded-md transition-colors font-normal text-sm shadow-sm ${
            activeTab === 'differential'
              ? 'bg-[#0A9DC4] text-white'
              : 'bg-[#ffd166] text-[#0c264d] hover:bg-[#0c264d] hover:text-white'
          }`}
        >
          Differential & Barriers
        </button>
      </div>

      {/* ==========================================
          TAB 1: DIAGNOSTIC CRITERIA (CYAN + NAVY)
      ========================================== */}
      {activeTab === 'criteria' && (
        <div className="space-y-8 animate-fadeIn">

          {/* Primary Card (Tab 1 Default: Cyan with Stacked Lucide Icons) */}
          <div className="bg-[#2abcd4]/20 border-2 border-[#2abcd4] rounded-xl p-6 shadow-sm">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">Diagnostic Categories</h2>
            
            <ImageWithFallback 
              src="/images/fasd/fasd-diagnosis-criteria-1.webp"
              alt="Medical chart displaying the spectrum of diagnostic criteria for FASD"
              className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#2abcd4]"
            />
            
            <p className="text-sm text-slate-700 leading-relaxed mb-8 text-center max-w-3xl mx-auto">
              FASD remains widely underdiagnosed. Many individuals accumulate multiple psychiatric labels that describe isolated symptoms while missing the underlying neurodevelopmental picture. Early, accurate diagnosis is one of the strongest protective factors for long-term thriving.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-4xl mx-auto">
              <div className="bg-white p-5 rounded-xl shadow-sm border border-[#2abcd4]/40 flex flex-col items-center text-center">
                <Activity className="w-7 h-7 text-[#0A9DC4] mb-3" />
                <h3 className="text-[#0c264d] font-bold text-sm mb-2">Full FAS</h3>
                <p className="text-xs text-slate-700 leading-relaxed mb-2">
                  Requires all three of the following, with confirmed or unknown prenatal alcohol exposure:<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup>
                </p>
                <ul className="list-disc ml-5 text-xs text-slate-700 space-y-1.5 text-left">
                  <li>All 3 facial features (smooth philtrum, thin upper lip, small palpebral fissures)</li>
                  <li>Growth deficiency (at or below the 10th percentile)</li>
                  <li>Central nervous system (CNS) structural, neurological, or functional differences</li>
                </ul>
              </div>

              <div className="bg-white p-5 rounded-xl shadow-sm border border-[#2abcd4]/40 flex flex-col items-center text-center">
                <Search className="w-7 h-7 text-[#0A9DC4] mb-3" />
                <h3 className="text-[#0c264d] font-bold text-sm mb-2">Partial FAS (pFAS)</h3>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Requires at least two of the three characteristic facial features, plus <em>either</em> growth deficiency or CNS involvement, alongside confirmed prenatal alcohol exposure.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup>
                </p>
              </div>

              <div className="bg-white p-5 rounded-xl shadow-sm border border-[#2abcd4]/40 flex flex-col items-center text-center">
                <Brain className="w-7 h-7 text-[#0A9DC4] mb-3" />
                <h3 className="text-[#0c264d] font-bold text-sm mb-2">ARND</h3>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Alcohol-Related Neurodevelopmental Disorder involves CNS and neurobehavioral differences with confirmed PAE, <em>without</em> facial features or growth deficiency.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup> Because it has no outward physical signs, it is the most commonly missed presentation.
                </p>
              </div>

              <div className="bg-white p-5 rounded-xl shadow-sm border border-[#2abcd4]/40 flex flex-col items-center text-center">
                <FileText className="w-7 h-7 text-[#0A9DC4] mb-3" />
                <h3 className="text-[#0c264d] font-bold text-sm mb-2">ND-PAE (DSM-5-TR)</h3>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Neurobehavioral Disorder Associated with Prenatal Alcohol Exposure focuses on the neurobehavioral profile—requiring confirmed exposure plus differences across neurocognitive, self-regulation, and adaptive functioning domains.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup>
                </p>
              </div>
            </div>
          </div>

          {/* Secondary Card (Navy with 3D Accent Borders, No Icons/Bullets) */}
          <div className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">Diagnostic Guidelines</h2>
            
            <ImageWithFallback 
              src="/images/fasd/fasd-diagnosis-guidelines-1.webp"
              alt="Visual demonstrating different international diagnostic frameworks for FASD"
              className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#0c264d]"
            />

            <p className="text-sm text-slate-700 leading-relaxed text-center mb-8 max-w-3xl mx-auto">
              Several clinical guidelines are used internationally. While all evaluate overlapping neurodevelopmental domains, differences between systems can create inconsistent diagnostic thresholds across regions.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-5xl mx-auto">
              <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
                <div className="pl-2">
                  <h3 className="text-[#0c264d] font-bold text-sm mb-1 border-b border-gray-100 pb-1">
                    Hoyme / CDC Guidelines
                  </h3>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    Updated clinical guidelines (2016) widely used across the United States for pediatric and multidisciplinary evaluation.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup>
                  </p>
                </div>
              </div>

              <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
                <div className="pl-2">
                  <h3 className="text-[#0c264d] font-bold text-sm mb-1 border-b border-gray-100 pb-1">
                    Astley 4-Digit Code
                  </h3>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    A systematic diagnostic framework ranking growth, facial features, CNS involvement, and alcohol exposure on a 4-point scale.
                  </p>
                </div>
              </div>

              <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#576d8e]"></div>
                <div className="pl-2">
                  <h3 className="text-[#0c264d] font-bold text-sm mb-1 border-b border-gray-100 pb-1">
                    Canadian Guidelines
                  </h3>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    A comprehensive lifespan multidisciplinary guideline (Cook et al., 2016) that unifies FASD into a single diagnostic umbrella with or without sentinel facial features.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup>
                  </p>
                </div>
              </div>

              <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
                <div className="pl-2">
                  <h3 className="text-[#0c264d] font-bold text-sm mb-1 border-b border-gray-100 pb-1">
                    Australian Guidelines
                  </h3>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    A population-adapted clinical framework modeled closely on the Canadian approach and tailored to local healthcare access.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* FOOTER BUTTON */}
          <div className="mt-8 mb-12 flex justify-end w-full">
            <button 
              onClick={() => setCurrentArticle?.('fasd')}
              className="bg-[#ffd166] hover:bg-[#0c264d] text-[#0c264d] hover:text-white font-normal py-3 px-6 rounded-lg transition-colors duration-200 flex items-center gap-2 whitespace-nowrap shrink-0 shadow-sm"
            >
              <span className="text-xl">←</span>
              All About FASD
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
                <p>1. Hoyme, H. E., et al. (2016). Updated clinical guidelines for diagnosing fetal alcohol spectrum disorders. <i>Pediatrics</i>.</p>
                <p>2. American Psychiatric Association. (2022). <i>Diagnostic and Statistical Manual of Mental Disorders</i> (5th ed., text rev.). American Psychiatric Publishing.</p>
                <p>3. Cook, J. L., et al. (2016). Fetal alcohol spectrum disorder: A guideline for diagnosis across the lifespan. <i>CMAJ</i>.</p>
              </div>
            </div>

            {/* BACKGROUND SOURCES: CYAN */}
            <div>
              <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
                Background Sources
              </h4>
              <ul className="list-none text-xs space-y-3 text-slate-600 leading-relaxed p-0 m-0 break-words" style={{ textIndent: 0 }}>
                <li>Astley, S. J., et al. (2009). Neuropsychological and behavioral outcomes from a comprehensive magnetic resonance study of children with fetal alcohol spectrum disorders. <i>Canadian Journal of Clinical Pharmacology</i>.</li>
                <li>Bertrand, J., et al. (2004). <i>Fetal Alcohol Syndrome: Guidelines for Referral and Diagnosis</i>. CDC.</li>
                <li>Chasnoff, I. J., et al. (2010). Neurodevelopmental functioning in children with FAS, pFAS, and ARND. <i>Journal of Developmental and Behavioral Pediatrics</i>.</li>
                <li>Chudley, A. E., et al. (2005). Fetal alcohol spectrum disorder: Canadian guidelines for diagnosis. <i>CMAJ</i>.</li>
                <li>Sokol, R. J., Delaney-Black, V., & Nordstrom, B. (2003). Fetal alcohol spectrum disorder. <i>JAMA</i>.</li>
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* ==========================================
          TAB 2: THE ASSESSMENT PROCESS (NAVY + YELLOW + CYAN)
      ========================================== */}
      {activeTab === 'process' && (
        <div className="space-y-8 animate-fadeIn">

          {/* Primary Card (Tab 2 Default: Navy with 3D Accent Borders, No Icons/Bullets) */}
          <div className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">Multidisciplinary Assessment</h2>
            
            <ImageWithFallback 
              src="/images/fasd/fasd-diagnosis-team-1.webp"
              alt="Visual demonstrating a multidisciplinary team collaborating on an assessment"
              className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#0c264d]"
            />
            
            <p className="text-sm text-slate-700 leading-relaxed text-center mb-8 max-w-3xl mx-auto">
              A comprehensive FASD diagnosis cannot be performed by a single clinician alone—it relies on a coordinated, multidisciplinary team evaluating medical, cognitive, communication, and daily-living profiles.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-5xl mx-auto">
              <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
                <div className="pl-2">
                  <h3 className="text-[#0c264d] font-bold text-sm mb-1 border-b border-gray-100 pb-1">
                    Medical & Physical
                  </h3>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    A dysmorphologist or developmental pediatrician conducts the physical exam, formal facial feature measurements, and growth chart review.
                  </p>
                </div>
              </div>

              <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
                <div className="pl-2">
                  <h3 className="text-[#0c264d] font-bold text-sm mb-1 border-b border-gray-100 pb-1">
                    Neuropsychology & Therapy
                  </h3>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    Neuropsychologists evaluate memory and executive function; speech-language pathologists assess pragmatic communication; occupational therapists evaluate sensory processing and motor skills.
                  </p>
                </div>
              </div>

              <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#576d8e]"></div>
                <div className="pl-2">
                  <h3 className="text-[#0c264d] font-bold text-sm mb-1 border-b border-gray-100 pb-1">
                    Mental Health & Social Work
                  </h3>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    Psychologists or psychiatrists assess emotional regulation and co-occurring conditions, while social workers gather family history and connect families with community supports.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Secondary Card (Yellow with Rounded Square Badges) */}
          <div className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">Neuropsychological Testing</h2>
            
            <ImageWithFallback 
              src="/images/fasd/fasd-diagnosis-testing-1.webp"
              alt="Patient engaged in executive function testing"
              className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#ffd166]"
            />
            
            <p className="text-sm text-slate-700 leading-relaxed text-center mb-8 max-w-3xl mx-auto">
              Testing must go well beyond a single IQ score, examining the specific cognitive and functional domains most commonly shaped by prenatal alcohol exposure.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-5xl mx-auto">
              <div className="bg-white p-5 rounded-xl shadow-sm border border-[#ffd166]/60 flex flex-col items-center text-center">
                <div className="w-10 h-10 rounded-lg bg-[#0c264d] text-[#ffd166] flex items-center justify-center shrink-0 shadow-sm mb-3">
                  <Activity className="w-5 h-5" />
                </div>
                <h3 className="text-[#0c264d] font-bold text-sm mb-2">Intelligence & Speed</h3>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Standardized scales (such as the WISC or WAIS) measure overall reasoning alongside processing speed tasks like Coding and Symbol Search, though IQ alone never tells the full story.
                </p>
              </div>

              <div className="bg-white p-5 rounded-xl shadow-sm border border-[#ffd166]/60 flex flex-col items-center text-center">
                <div className="w-10 h-10 rounded-lg bg-[#576d8e] text-white flex items-center justify-center shrink-0 shadow-sm mb-3">
                  <Brain className="w-5 h-5" />
                </div>
                <h3 className="text-[#0c264d] font-bold text-sm mb-2">Executive Function & Memory</h3>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Working memory (Digit Span), executive planning (BRIEF, Wisconsin Card Sorting), and verbal learning and recall (CVLT, WRAML) are evaluated closely.
                </p>
              </div>

              <div className="bg-white p-5 rounded-xl shadow-sm border border-[#ffd166]/60 flex flex-col items-center text-center">
                <div className="w-10 h-10 rounded-lg bg-[#0c264d] text-[#ffd166] flex items-center justify-center shrink-0 shadow-sm mb-3">
                  <ClipboardCheck className="w-5 h-5" />
                </div>
                <h3 className="text-[#0c264d] font-bold text-sm mb-2">Adaptive Behavior Focus</h3>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Tools such as the Vineland Adaptive Behavior Scales are essential because they capture the real-world gap between cognitive test scores and daily independence.
                </p>
              </div>
            </div>
          </div>

          {/* Tertiary Card (Cyan with Custom CSS Dot Bullets) */}
          <div className="bg-[#2abcd4]/20 border-2 border-[#2abcd4] rounded-xl p-6 shadow-sm">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">Confirming PAE</h2>
            
            <ImageWithFallback 
              src="/images/fasd/fasd-diagnosis-pae-1.webp"
              alt="Medical professional reviewing complex patient history files"
              className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#2abcd4]"
            />
            
            <p className="text-sm text-slate-700 leading-relaxed text-center mb-8 max-w-3xl mx-auto">
              Confirming Prenatal Alcohol Exposure (PAE) is often the most complex part of an FASD evaluation, particularly when birth records are incomplete.
            </p>

            <div className="bg-white p-6 rounded-xl shadow-sm border border-[#2abcd4]/40 max-w-4xl mx-auto">
              <div className="grid md:grid-cols-2 gap-5">
                <div className="flex items-start gap-3">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#0c264d] mt-1.5 shrink-0"></div>
                  <div>
                    <h3 className="text-[#0c264d] font-bold text-sm mb-1">Maternal Stigma</h3>
                    <p className="text-xs text-slate-700 leading-relaxed">
                      Biological mothers may hesitate to disclose alcohol use due to intense stigma, guilt, or fear of legal or child-welfare consequences.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#576d8e] mt-1.5 shrink-0"></div>
                  <div>
                    <h3 className="text-[#0c264d] font-bold text-sm mb-1">Systemic Blindspots</h3>
                    <p className="text-xs text-slate-700 leading-relaxed">
                      Adoptees and youth in foster care frequently have missing, incomplete, or sealed prenatal medical histories.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#576d8e] mt-1.5 shrink-0"></div>
                  <div>
                    <h3 className="text-[#0c264d] font-bold text-sm mb-1">Recall Accuracy</h3>
                    <p className="text-xs text-slate-700 leading-relaxed">
                      Retrospective reporting of exact timing and volume of alcohol use months or years later is naturally imprecise.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#0c264d] mt-1.5 shrink-0"></div>
                  <div>
                    <h3 className="text-[#0c264d] font-bold text-sm mb-1">Emerging Biomarkers</h3>
                    <p className="text-xs text-slate-700 leading-relaxed">
                      Ongoing research explores biomarkers such as phosphatidylethanol (PEth) in newborn blood spots to objectively identify exposure without relying solely on self-reporting.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* FOOTER BUTTON */}
          <div className="mt-8 mb-12 flex justify-end w-full">
            <button 
              onClick={() => setCurrentArticle?.('fasd')}
              className="bg-[#ffd166] hover:bg-[#0c264d] text-[#0c264d] hover:text-white font-normal py-3 px-6 rounded-lg transition-colors duration-200 flex items-center gap-2 whitespace-nowrap shrink-0 shadow-sm"
            >
              <span className="text-xl">←</span>
              All About FASD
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
                <p>1. Bearer, C. F., et al. (2003). Validation of a new biomarker of fetal exposure to alcohol. <i>Journal of Pediatrics</i>.</p>
              </div>
            </div>

            {/* BACKGROUND SOURCES: CYAN */}
            <div>
              <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
                Background Sources
              </h4>
              <ul className="list-none text-xs space-y-3 text-slate-600 leading-relaxed p-0 m-0 break-words" style={{ textIndent: 0 }}>
                <li>Chasnoff, I. J., Wells, A. M., & King, L. (2015). Misdiagnosis and missed diagnoses in foster and adopted children with prenatal alcohol exposure. <i>Pediatrics</i>.</li>
                <li>Clarren, S. K., et al. (2000). A child with fetal alcohol syndrome. In M. Guralnick (Ed.), <i>Interdisciplinary Clinical Assessment of Young Children with Developmental Disabilities</i>.</li>
                <li>Crocker, N., et al. (2009). Comparison of adaptive behavior in children with heavy prenatal alcohol exposure or attention-deficit/hyperactivity disorder. <i>Alcoholism: Clinical and Experimental Research</i>.</li>
                <li>Mattson, S. N., Crocker, N., & Nguyen, T. T. (2011). Fetal alcohol spectrum disorders: Neuropsychological and behavioral features. <i>Neuropsychology Review</i>.</li>
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* ==========================================
          TAB 3: DIFFERENTIAL & BARRIERS (YELLOW + CYAN)
      ========================================== */}
      {activeTab === 'differential' && (
        <div className="space-y-8 animate-fadeIn">

          {/* Primary Card (Tab 3 Default: Yellow with High-Contrast Gold/Navy Circular Badges) */}
          <div className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">Differential Diagnosis</h2>
            
            <ImageWithFallback 
              src="/images/fasd/fasd-diagnosis-differential-1.webp"
              alt="Medical magnification examining the overlaps between various neurodevelopmental conditions"
              className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#ffd166]"
            />
            
            <p className="text-sm text-slate-700 leading-relaxed text-center mb-8 max-w-3xl mx-auto">
              FASD overlaps significantly with many other neurodevelopmental profiles. Rather than excluding FASD, these conditions frequently co-occur alongside it, making careful multidisciplinary assessment essential.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-5xl mx-auto">
              <div className="bg-white p-5 rounded-xl shadow-sm border border-[#ffd166]/60 flex flex-col items-center text-center">
                <div className="w-10 h-10 rounded-full bg-[#ffd166]/25 text-[#0c264d] flex items-center justify-center shrink-0 shadow-sm border border-[#ffd166] mb-3">
                  <Target className="w-5 h-5" />
                </div>
                <h3 className="text-[#0c264d] font-bold text-sm mb-2">ADHD & Autism (∞)</h3>
                <p className="text-xs text-slate-700 leading-relaxed">
                  ADHD shares the highest diagnostic overlap with FASD. Social-communication differences and sensory sensitivities can also overlap with autism (∞).
                </p>
              </div>

              <div className="bg-white p-5 rounded-xl shadow-sm border border-[#ffd166]/60 flex flex-col items-center text-center">
                <div className="w-10 h-10 rounded-full bg-[#ffd166]/25 text-[#0c264d] flex items-center justify-center shrink-0 shadow-sm border border-[#ffd166] mb-3">
                  <BookOpen className="w-5 h-5" />
                </div>
                <h3 className="text-[#0c264d] font-bold text-sm mb-2">Learning & Intellect</h3>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Specific learning differences in math or reading are common. Intellectual disability is present in some, though certainly not all, FASD profiles.
                </p>
              </div>

              <div className="bg-white p-5 rounded-xl shadow-sm border border-[#ffd166]/60 flex flex-col items-center text-center">
                <div className="w-10 h-10 rounded-full bg-[#ffd166]/25 text-[#0c264d] flex items-center justify-center shrink-0 shadow-sm border border-[#ffd166] mb-3">
                  <Dna className="w-5 h-5" />
                </div>
                <h3 className="text-[#0c264d] font-bold text-sm mb-2">Genetics & Trauma</h3>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Genetic syndromes such as Williams or Noonan syndrome can share similar facial features, while trauma and attachment histories can overlap closely with behavioral regulation profiles.
                </p>
              </div>
            </div>
          </div>

          {/* Secondary Card (Cyan with Monochromatic Cyan Circular Badges) */}
          <div className="bg-[#2abcd4]/20 border-2 border-[#2abcd4] rounded-xl p-6 shadow-sm">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">Barriers to Diagnosis</h2>
            
            <ImageWithFallback 
              src="/images/fasd/fasd-diagnosis-barriers-1.webp"
              alt="Conceptual visual of systemic roadblocks preventing timely clinical assessment"
              className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#2abcd4]"
            />
            
            <p className="text-sm text-slate-700 leading-relaxed text-center mb-8 max-w-3xl mx-auto">
              Despite its prevalence and lifelong significance, formal FASD diagnosis remains remarkably uncommon relative to the number of individuals affected.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-4xl mx-auto">
              <div className="bg-white p-5 rounded-xl shadow-sm border border-[#2abcd4]/40 flex flex-col items-center text-center">
                <div className="w-10 h-10 rounded-full bg-[#e0f2fe] text-[#0A9DC4] flex items-center justify-center shrink-0 shadow-sm border border-[#bae6fd] mb-3">
                  <EyeOff className="w-5 h-5" />
                </div>
                <h3 className="text-[#0c264d] font-bold text-sm mb-2">The "Invisible" Presentation</h3>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Because the vast majority of individuals with FASD have no characteristic facial features, clinicians often do not think to screen for prenatal alcohol exposure during routine evaluations.
                </p>
              </div>

              <div className="bg-white p-5 rounded-xl shadow-sm border border-[#2abcd4]/40 flex flex-col items-center text-center">
                <div className="w-10 h-10 rounded-full bg-[#e0f2fe] text-[#0A9DC4] flex items-center justify-center shrink-0 shadow-sm border border-[#bae6fd] mb-3">
                  <Building className="w-5 h-5" />
                </div>
                <h3 className="text-[#0c264d] font-bold text-sm mb-2">Systemic Roadblocks</h3>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Social stigma discourages open medical histories, general clinician training in FASD remains limited, and specialized multidisciplinary diagnostic clinics are scarce outside major urban centers.
                </p>
              </div>
            </div>
          </div>

          {/* FOOTER BUTTON */}
          <div className="mt-8 mb-12 flex justify-end w-full">
            <button 
              onClick={() => setCurrentArticle?.('fasd')}
              className="bg-[#ffd166] hover:bg-[#0c264d] text-[#0c264d] hover:text-white font-normal py-3 px-6 rounded-lg transition-colors duration-200 flex items-center gap-2 whitespace-nowrap shrink-0 shadow-sm"
            >
              <span className="text-xl">←</span>
              All About FASD
            </button>
          </div>

          {/* ===== TAB 3 REFERENCES SECTION ===== */}
          <div className="clear-both mt-16 font-spartan">
            <h3 className="font-bold mb-5 text-xl text-[#0c264d]">References</h3>
            <div>
              <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
                Background Sources
              </h4>
              <ul className="list-none text-xs space-y-3 text-slate-600 leading-relaxed p-0 m-0 break-words" style={{ textIndent: 0 }}>
                <li>Burd, L., et al. (2003). Fetal alcohol syndrome: Neuropsychiatric phenomics. <i>Neurotoxicology and Teratology</i>.</li>
                <li>Fryer, S. L., et al. (2007). Evaluation of psychopathological conditions in children with heavy prenatal alcohol exposure. <i>Pediatrics</i>.</li>
                <li>Hagberg, B., & Kyllerman, M. (1983). Epidemiology of mental retardation — A Swedish survey. <i>Brain and Development</i>.</li>
                <li>Mukherjee, R. A., Hollins, S., & Turk, J. (2006). Fetal alcohol spectrum disorder: An overview. <i>Journal of the Royal Society of Medicine</i>.</li>
              </ul>
            </div>
          </div>
        </div>
      )}

    </article>
  );
}