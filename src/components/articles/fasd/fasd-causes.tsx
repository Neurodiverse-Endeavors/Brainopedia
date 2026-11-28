import { useSearchParams } from 'react-router-dom';
import { ImageWithFallback } from '../../figma/ImageWithFallback';
import {
  Activity,
  Network,
  Zap,
  Dna,
  Wine,
  Heart,
  Calendar,
  ShieldAlert,
  Users
} from 'lucide-react';

interface FASDCausesProps {
  setCurrentArticle?: (article: string) => void;
  initialTab?: string;
}

export function FASDCauses({ setCurrentArticle, initialTab }: FASDCausesProps) {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeTab = searchParams.get('tab') || initialTab || 'mechanisms';

  const handleTabChange = (newTab: string) => {
    setSearchParams({ tab: newTab });
  };

  return (
    <article className="space-y-6 text-[#0c264d] font-spartan max-w-full w-full min-w-0 animate-in fade-in duration-300">
      
      {/* HEADER */}
      <div className="pb-6 border-b-4 border-[#0c264d] mb-10 mt-6 flex flex-col md:flex-row md:items-start justify-between gap-6">
        <h1 className="text-3xl font-normal text-[#0c264d]">
          FASD: Causes & Risk Factors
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
          onClick={() => handleTabChange('mechanisms')}
          className={`px-6 py-3 rounded-md transition-colors font-normal text-sm shadow-sm ${
            activeTab === 'mechanisms'
              ? 'bg-[#0A9DC4] text-white'
              : 'bg-[#ffd166] text-[#0c264d] hover:bg-[#0c264d] hover:text-white'
          }`}
        >
          Brain Mechanisms
        </button>
        <button
          onClick={() => handleTabChange('factors')}
          className={`px-6 py-3 rounded-md transition-colors font-normal text-sm shadow-sm ${
            activeTab === 'factors'
              ? 'bg-[#0A9DC4] text-white'
              : 'bg-[#ffd166] text-[#0c264d] hover:bg-[#0c264d] hover:text-white'
          }`}
        >
          Dose & Maternal
        </button>
        <button
          onClick={() => handleTabChange('environment')}
          className={`px-6 py-3 rounded-md transition-colors font-normal text-sm shadow-sm ${
            activeTab === 'environment'
              ? 'bg-[#0A9DC4] text-white'
              : 'bg-[#ffd166] text-[#0c264d] hover:bg-[#0c264d] hover:text-white'
          }`}
        >
          Genetics & Environment
        </button>
      </div>

      {/* ==========================================
          TAB 1: BRAIN MECHANISMS (CYAN + NAVY)
      ========================================== */}
      {activeTab === 'mechanisms' && (
        <div className="space-y-8 animate-fadeIn">

          {/* Primary Card (Tab 1 Default: Cyan with Stacked Lucide Icons) */}
          <div className="bg-[#2abcd4]/20 border-2 border-[#2abcd4] rounded-xl p-6 shadow-sm">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">How Alcohol Affects the Developing Brain</h2>
            
            <ImageWithFallback 
              src="/images/fasd/fasd-causes-mechanisms-1.webp"
              alt="Microscopic representation of disrupted neuronal pathways and cell activity"
              className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#2abcd4]"
            />
            
            <p className="text-sm text-slate-700 leading-relaxed mb-8 text-center max-w-3xl mx-auto">
              FASD has one necessary cause: prenatal alcohol exposure (PAE). Understanding the specific biological mechanisms involved helps explain why outcomes vary so widely from person to person.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-4xl mx-auto">
              <div className="bg-white p-5 rounded-xl shadow-sm border border-[#2abcd4]/40 flex flex-col items-center text-center">
                <Activity className="w-7 h-7 text-[#0A9DC4] mb-3" />
                <h3 className="text-[#0c264d] font-bold text-sm mb-2">Apoptosis (Cell Death)</h3>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Alcohol triggers excessive programmed cell death in developing neurons.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup> This premature pruning permanently reduces the neural volume available for later cognitive and motor functions.
                </p>
              </div>

              <div className="bg-white p-5 rounded-xl shadow-sm border border-[#2abcd4]/40 flex flex-col items-center text-center">
                <Network className="w-7 h-7 text-[#0A9DC4] mb-3" />
                <h3 className="text-[#0c264d] font-bold text-sm mb-2">Disrupted Migration</h3>
                <p className="text-xs text-slate-700 leading-relaxed">
                  During weeks 6–24 of gestation, newly formed neurons migrate to their final positions in the cortex. Alcohol disrupts this guidance process, producing cortical differences and displaced neuron clusters.
                </p>
              </div>

              <div className="bg-white p-5 rounded-xl shadow-sm border border-[#2abcd4]/40 flex flex-col items-center text-center">
                <Zap className="w-7 h-7 text-[#0A9DC4] mb-3" />
                <h3 className="text-[#0c264d] font-bold text-sm mb-2">Neurotransmitter Disruption</h3>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Alcohol blocks excitatory NMDA receptors during critical developmental windows, interfering with the formation and strengthening of lasting neural connections and synapses.
                </p>
              </div>

              <div className="bg-white p-5 rounded-xl shadow-sm border border-[#2abcd4]/40 flex flex-col items-center text-center">
                <Dna className="w-7 h-7 text-[#0A9DC4] mb-3" />
                <h3 className="text-[#0c264d] font-bold text-sm mb-2">Epigenetic Changes</h3>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Alcohol alters how genes are expressed without changing the underlying DNA sequence itself.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup> These epigenetic shifts can persist throughout life and shape long-term stress and learning pathways.
                </p>
              </div>
            </div>
          </div>

          {/* Secondary Card (Navy with 3D Accent Borders, No Icons/Bullets) */}
          <div className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">The Timeline of Exposure</h2>
            
            <ImageWithFallback 
              src="/images/fasd/fasd-causes-timing-1.webp"
              alt="Visual timeline showing fetal development stages and associated risks"
              className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#0c264d]"
            />

            <p className="text-sm text-slate-700 leading-relaxed text-center mb-8 max-w-3xl mx-auto">
              Different brain structures and physical features are uniquely vulnerable at different gestational stages. Because brain development continues throughout all nine months of pregnancy, there is no "safe window" for alcohol consumption.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-5xl mx-auto">
              <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
                <div className="pl-2">
                  <h3 className="text-[#0c264d] font-bold text-sm mb-1 border-b border-gray-100 pb-1">
                    Weeks 3–4
                  </h3>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    The neural tube is actively forming. Alcohol exposure during this early window can disrupt foundational brain architecture before a pregnancy is even recognized.
                  </p>
                </div>
              </div>

              <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
                <div className="pl-2">
                  <h3 className="text-[#0c264d] font-bold text-sm mb-1 border-b border-gray-100 pb-1">
                    Weeks 6–10
                  </h3>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    This is the specific window when the characteristic facial features of full FAS can form, as early facial and midline brain development are closely linked during this period.
                  </p>
                </div>
              </div>

              <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#576d8e]"></div>
                <div className="pl-2">
                  <h3 className="text-[#0c264d] font-bold text-sm mb-1 border-b border-gray-100 pb-1">
                    Weeks 10–25
                  </h3>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    A period of rapid neuronal proliferation and migration. Disruption during this phase can produce lasting cortical wiring differences.
                  </p>
                </div>
              </div>

              <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
                <div className="pl-2">
                  <h3 className="text-[#0c264d] font-bold text-sm mb-1 border-b border-gray-100 pb-1">
                    Third Trimester
                  </h3>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    Known as the "brain growth spurt," when the cerebellum, hippocampus, and cortex expand rapidly. Exposure late in pregnancy can impact memory, balance, and executive function just as significantly as earlier exposure.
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
                <p>1. Ikonomidou, C., et al. (2000). Ethanol-induced apoptotic neurodegeneration and fetal alcohol syndrome. <i>Science</i>.</p>
                <p>2. Resendiz, M., et al. (2013). Epigenetic medicine and fetal alcohol spectrum disorders. <i>Epigenomics</i>.</p>
              </div>
            </div>

            {/* BACKGROUND SOURCES: CYAN */}
            <div>
              <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
                Background Sources
              </h4>
              <ul className="list-none text-xs space-y-3 text-slate-600 leading-relaxed p-0 m-0 break-words" style={{ textIndent: 0 }}>
                <li>Brocardo, P. S., Gil-Mohapel, J., & Christie, B. R. (2011). The role of oxidative stress in fetal alcohol spectrum disorders. <i>Brain Research Reviews</i>.</li>
                <li>Clarren, S. K., et al. (1978). Brain malformations related to prenatal exposure to ethanol. <i>Journal of Pediatrics</i>.</li>
                <li>Jones, K. L., & Smith, D. W. (1973). Recognition of the fetal alcohol syndrome in early infancy. <i>The Lancet</i>.</li>
                <li>Riley, E. P., Infante, M. A., & Warren, K. R. (2011). Fetal alcohol spectrum disorders: An overview. <i>Neuropsychology Review</i>.</li>
                <li>West, J. R. (1987). <i>Alcohol and Brain Development</i>. Oxford University Press.</li>
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* ==========================================
          TAB 2: DOSE & MATERNAL FACTORS (NAVY + YELLOW)
      ========================================== */}
      {activeTab === 'factors' && (
        <div className="space-y-8 animate-fadeIn">

          {/* Primary Card (Tab 2 Default: Navy with 3D Accent Borders, No Icons/Bullets) */}
          <div className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">Amount & Pattern of Drinking</h2>
            
            <ImageWithFallback 
              src="/images/fasd/fasd-causes-dose-1.webp"
              alt="Visual demonstrating the relationship between alcohol volume, frequency, and risk"
              className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#0c264d]"
            />
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-4xl mx-auto">
              <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
                <div className="pl-2">
                  <h3 className="text-[#0c264d] font-bold text-sm mb-1 border-b border-gray-100 pb-1">
                    Dose-Response Relationship
                  </h3>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    There is a clear dose-response relationship—heavier drinking increases the likelihood of more pronounced neurodevelopmental effects.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup> Binge drinking (4+ drinks per occasion) is particularly impactful because peak blood alcohol concentration directly drives fetal exposure.
                  </p>
                </div>
              </div>

              <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
                <div className="pl-2">
                  <h3 className="text-[#0c264d] font-bold text-sm mb-1 border-b border-gray-100 pb-1">
                    Low-Level Drinking
                  </h3>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    Research on lower levels of alcohol (1–2 drinks per week) remains mixed and inconclusive.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup> Because no safe lower threshold has ever been established, major health organizations worldwide recommend complete abstinence during pregnancy.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Secondary Card (Yellow with Rounded Square Navy/Slate Badges for variety) */}
          <div className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">Maternal Factors</h2>
            
            <ImageWithFallback 
              src="/images/fasd/fasd-causes-maternal-1.webp"
              alt="Medical visual showing maternal health factors influencing fetal outcomes"
              className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#ffd166]"
            />
            
            <p className="text-sm text-slate-700 leading-relaxed text-center mb-8 max-w-3xl mx-auto">
              Not all pregnancies with alcohol exposure result in FASD. A mother's individual biology and overall health significantly modulate how alcohol affects fetal development.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-4xl mx-auto">
              <div className="bg-white p-5 rounded-xl shadow-sm border border-[#ffd166]/60 flex flex-col items-center text-center">
                <div className="w-10 h-10 rounded-lg bg-[#0c264d] text-[#ffd166] flex items-center justify-center shrink-0 shadow-sm mb-3">
                  <Wine className="w-5 h-5" />
                </div>
                <h3 className="text-[#0c264d] font-bold text-sm mb-2">Alcohol Metabolism</h3>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Genetic variation in alcohol-metabolizing enzymes affects how quickly a mother clears alcohol. Slower metabolism means higher, prolonged fetal exposure for the same amount consumed.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup>
                </p>
              </div>

              <div className="bg-white p-5 rounded-xl shadow-sm border border-[#ffd166]/60 flex flex-col items-center text-center">
                <div className="w-10 h-10 rounded-lg bg-[#576d8e] text-white flex items-center justify-center shrink-0 shadow-sm mb-3">
                  <Heart className="w-5 h-5" />
                </div>
                <h3 className="text-[#0c264d] font-bold text-sm mb-2">Nutritional Status</h3>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Nutritional deficiencies—particularly folate, zinc, and vitamins A and E—can amplify alcohol's effects on early cell growth and compound fetal vulnerability.
                </p>
              </div>

              <div className="bg-white p-5 rounded-xl shadow-sm border border-[#ffd166]/60 flex flex-col items-center text-center">
                <div className="w-10 h-10 rounded-lg bg-[#576d8e] text-white flex items-center justify-center shrink-0 shadow-sm mb-3">
                  <Calendar className="w-5 h-5" />
                </div>
                <h3 className="text-[#0c264d] font-bold text-sm mb-2">Age & Parity</h3>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Older maternal age and higher parity (number of previous pregnancies) are associated with elevated FASD risk at equivalent levels of alcohol exposure.
                </p>
              </div>

              <div className="bg-white p-5 rounded-xl shadow-sm border border-[#ffd166]/60 flex flex-col items-center text-center">
                <div className="w-10 h-10 rounded-lg bg-[#0c264d] text-[#ffd166] flex items-center justify-center shrink-0 shadow-sm mb-3">
                  <ShieldAlert className="w-5 h-5" />
                </div>
                <h3 className="text-[#0c264d] font-bold text-sm mb-2">Other Substance Use</h3>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Tobacco, cannabis, or other substance use alongside alcohol increases overall developmental risk and can make it harder to separate specific contributing effects.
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

          {/* ===== TAB 2 REFERENCES SECTION ===== */}
          <div className="clear-both mt-16 font-spartan">
            <h3 className="font-bold mb-5 text-xl text-[#0c264d]">References</h3>

            {/* CITED STUDIES: GREEN */}
            <div className="mb-6">
              <h4 className="text-sm uppercase tracking-wider text-[#10b981] font-bold mb-3 border-b border-[#10b981] border-opacity-20 pb-1">
                Cited Studies & Statistics
              </h4>
              <div className="text-xs space-y-3 text-slate-600 leading-relaxed break-words" style={{ textIndent: 0 }}>
                <p>1. Jacobson, J. L., & Jacobson, S. W. (2002). Effects of prenatal alcohol exposure on child development. <i>Alcohol Research and Health</i>.</p>
                <p>2. Henderson, J., Gray, R., & Brocklehurst, P. (2007). Systematic review of effects of low-moderate prenatal alcohol exposure on pregnancy outcome. <i>BJOG</i>.</p>
                <p>3. McCarver, D. G., et al. (1994). Alcohol dehydrogenase-2*3 allele protects against alcohol-related birth defects. <i>Journal of Pharmacology and Experimental Therapeutics</i>.</p>
              </div>
            </div>

            {/* BACKGROUND SOURCES: CYAN */}
            <div>
              <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
                Background Sources
              </h4>
              <ul className="list-none text-xs space-y-3 text-slate-600 leading-relaxed p-0 m-0 break-words" style={{ textIndent: 0 }}>
                <li>Coles, C. D. (1994). Critical periods for prenatal alcohol exposure: Evidence from animal and human studies. <i>Alcohol Health and Research World</i>.</li>
                <li>May, P. A., et al. (2009). Prevalence and epidemiologic characteristics of FASD from various research methods. <i>Developmental Disabilities Research Reviews</i>.</li>
                <li>National Institute on Alcohol Abuse and Alcoholism. (2020). <i>Alcohol Facts and Statistics</i>.</li>
                <li>Sood, B., et al. (2001). Prenatal alcohol exposure and childhood behavior at age 6 to 7 years. <i>Pediatrics</i>.</li>
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* ==========================================
          TAB 3: GENETICS & ENVIRONMENT (YELLOW + CYAN)
      ========================================== */}
      {activeTab === 'environment' && (
        <div className="space-y-8 animate-fadeIn">

          {/* Primary Card (Tab 3 Default: Yellow with High-Contrast Gold/Navy Circular Badges) */}
          <div className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">Fetal Genetic Factors</h2>
            
            <ImageWithFallback 
              src="/images/fasd/fasd-causes-genetics-1.webp"
              alt="DNA helix representing the fetus's unique genetic susceptibility"
              className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#ffd166]"
            />
            
            <p className="text-sm text-slate-700 leading-relaxed text-center mb-8 max-w-3xl mx-auto">
              A fetus's own genetic makeup plays a meaningful role in susceptibility to alcohol's effects—explaining why siblings with similar prenatal exposure can have noticeably different developmental profiles.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-4xl mx-auto">
              <div className="bg-white p-5 rounded-xl shadow-sm border border-[#ffd166]/60 flex flex-col items-center text-center">
                <div className="w-10 h-10 rounded-full bg-[#ffd166]/25 text-[#0c264d] flex items-center justify-center shrink-0 shadow-sm border border-[#ffd166] mb-3">
                  <Users className="w-5 h-5" />
                </div>
                <h3 className="text-[#0c264d] font-bold text-sm mb-2">Twin Studies</h3>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Twin studies show that when one fraternal twin is affected, the co-twin may be differently affected or unaffected despite sharing the exact same prenatal exposure.
                </p>
              </div>

              <div className="bg-white p-5 rounded-xl shadow-sm border border-[#ffd166]/60 flex flex-col items-center text-center">
                <div className="w-10 h-10 rounded-full bg-[#ffd166]/25 text-[#0c264d] flex items-center justify-center shrink-0 shadow-sm border border-[#ffd166] mb-3">
                  <Dna className="w-5 h-5" />
                </div>
                <h3 className="text-[#0c264d] font-bold text-sm mb-2">Genetic Variants</h3>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Specific genetic variants governing fetal alcohol metabolism, neural repair mechanisms, and early developmental signaling actively modulate individual resilience and risk.
                </p>
              </div>
            </div>
          </div>

          {/* Secondary Card (Cyan with Custom CSS Dot Bullets) */}
          <div className="bg-[#2abcd4]/20 border-2 border-[#2abcd4] rounded-xl p-6 shadow-sm">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">Social & Environmental Context</h2>
            
            <ImageWithFallback 
              src="/images/fasd/fasd-causes-environment-1.webp"
              alt="Visual demonstrating the systemic societal factors surrounding alcohol use"
              className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#2abcd4]"
            />
            
            <p className="text-sm text-slate-700 leading-relaxed text-center mb-8 max-w-3xl mx-auto">
              Prenatal alcohol exposure does not occur in a vacuum—it is embedded in broader social determinants of health. Compassionate, non-stigmatizing prevention addresses the root systemic factors behind alcohol use during pregnancy.
            </p>
            
            <div className="bg-white p-6 rounded-xl shadow-sm border border-[#2abcd4]/40 max-w-4xl mx-auto">
              <div className="grid md:grid-cols-2 gap-5">
                <div className="flex items-start gap-3">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#0c264d] mt-1.5 shrink-0"></div>
                  <div>
                    <h3 className="text-[#0c264d] font-bold text-sm mb-1">Alcohol Use Disorder</h3>
                    <p className="text-xs text-slate-700 leading-relaxed">
                      Many pregnancies affected by heavy PAE involve maternal alcohol use disorder, a medical condition that calls for accessible healthcare and treatment rather than blame or stigma.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#576d8e] mt-1.5 shrink-0"></div>
                  <div>
                    <h3 className="text-[#0c264d] font-bold text-sm mb-1">Trauma & ACEs</h3>
                    <p className="text-xs text-slate-700 leading-relaxed">
                      Adverse childhood experiences strongly predict later substance use; mothers navigating heavy drinking during pregnancy frequently carry significant, unaddressed trauma histories.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#576d8e] mt-1.5 shrink-0"></div>
                  <div>
                    <h3 className="text-[#0c264d] font-bold text-sm mb-1">Poverty & Instability</h3>
                    <p className="text-xs text-slate-700 leading-relaxed">
                      Economic stress, housing instability, and limited access to prenatal care closely correlate with elevated stress and barriers to supportive health services.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#0c264d] mt-1.5 shrink-0"></div>
                  <div>
                    <h3 className="text-[#0c264d] font-bold text-sm mb-1">Cultural Norms</h3>
                    <p className="text-xs text-slate-700 leading-relaxed">
                      In social settings where casual drinking is heavily normalized, unplanned or early-pregnancy exposure often occurs before a person even knows they are pregnant.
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

          {/* ===== TAB 3 REFERENCES SECTION ===== */}
          <div className="clear-both mt-16 font-spartan">
            <h3 className="font-bold mb-5 text-xl text-[#0c264d]">References</h3>
            <div>
              <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
                Background Sources
              </h4>
              <ul className="list-none text-xs space-y-3 text-slate-600 leading-relaxed p-0 m-0 break-words" style={{ textIndent: 0 }}>
                <li>Gemma, S., Vichi, S., & Testai, E. (2007). Metabolic and genetic factors contributing to alcohol induced effects and fetal alcohol syndrome. <i>Neuroscience and Biobehavioral Reviews</i>.</li>
                <li>May, P. A., & Gossage, J. P. (2011). Maternal risk factors for fetal alcohol spectrum disorders. <i>Alcohol Research and Health</i>.</li>
                <li>Popova, S., et al. (2017). Estimation of national, regional, and global prevalence of alcohol use during pregnancy and fetal alcohol syndrome: A systematic review and meta-analysis. <i>The Lancet Global Health</i>.</li>
                <li>Salmon, A. (2011). Aboriginal mothering, FASD prevention and the contested terrain of risk. <i>Canadian Journal of Public Health</i>.</li>
              </ul>
            </div>
          </div>
        </div>
      )}

    </article>
  );
}