import { useSearchParams } from 'react-router-dom';
import { ImageWithFallback } from '../../figma/ImageWithFallback';
import { Brain, Activity, Clock, Target, Star } from 'lucide-react';

interface IDDiagnosisProps {
  setCurrentArticle?: (article: string) => void;
  initialTab?: string;
}

export function IDDiagnosis({ setCurrentArticle, initialTab }: IDDiagnosisProps) {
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
          Intellectual Disability: Testing & Diagnosing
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
          The Evaluation Process
        </button>
        <button
          onClick={() => handleTabChange('earlyid')}
          className={`px-6 py-3 rounded-md transition-colors font-normal text-sm shadow-sm ${
            activeTab === 'earlyid'
              ? 'bg-[#0A9DC4] text-white'
              : 'bg-[#ffd166] text-[#0c264d] hover:bg-[#0c264d] hover:text-white'
          }`}
        >
          Early ID & Strengths
        </button>
      </div>

      {/* ==========================================
          TAB 1: DIAGNOSTIC CRITERIA (CYAN)
      ========================================== */}
      {activeTab === 'criteria' && (
        <div className="space-y-8 animate-fadeIn">

          <div className="bg-[#2abcd4]/20 border-2 border-[#2abcd4] rounded-xl p-6 shadow-sm">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">Diagnostic Criteria</h2>
            
            <ImageWithFallback 
              src="/images/intellectual-disability/intellectual-disability-diagnosis-tab1-criteria.webp"
              alt="Medical and psychological diagnostic criteria checklist"
              className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#2abcd4]"
            />
            
            <p className="text-sm text-slate-700 leading-relaxed mb-8 text-center max-w-3xl mx-auto">
              Diagnosing an intellectual disability involves a comprehensive clinical evaluation of both cognitive abilities and everyday adaptive skills. Under the DSM-5-TR and ICD-11, three specific criteria must be met for a formal diagnosis.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1, 2</sup>
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-5xl mx-auto">
              <div className="bg-white p-5 rounded-xl shadow-sm border border-[#2abcd4]/40 flex flex-col items-center text-center">
                <Brain className="w-7 h-7 text-[#0A9DC4] mb-3" />
                <h3 className="text-[#0c264d] font-bold text-sm mb-2">Intellectual Functioning</h3>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Confirmed by clinical assessment and individualized standardized intelligence testing, typically reflected by an IQ score of approximately 70 or below (accounting for a standard margin of error).<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup>
                </p>
              </div>

              <div className="bg-white p-5 rounded-xl shadow-sm border border-[#2abcd4]/40 flex flex-col items-center text-center">
                <Activity className="w-7 h-7 text-[#0A9DC4] mb-3" />
                <h3 className="text-[#0c264d] font-bold text-sm mb-2">Adaptive Functioning</h3>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Significant differences in conceptual, social, or practical skills that limit personal independence and daily participation without ongoing tailored support.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup>
                </p>
              </div>

              <div className="bg-white p-5 rounded-xl shadow-sm border border-[#2abcd4]/40 flex flex-col items-center text-center">
                <Clock className="w-7 h-7 text-[#0A9DC4] mb-3" />
                <h3 className="text-[#0c264d] font-bold text-sm mb-2">Developmental Onset</h3>
                <p className="text-xs text-slate-700 leading-relaxed">
                  The onset of both intellectual and adaptive differences must occur during the developmental period (prior to adulthood).<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup>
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
                <p>2. World Health Organization (WHO). (2019). <i>International Statistical Classification of Diseases and Related Health Problems</i> (11th ed.).</p>
              </div>
            </div>

            {/* BACKGROUND SOURCES: CYAN */}
            <div>
              <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
                Background Sources
              </h4>
              <ul className="list-none text-xs space-y-3 text-slate-600 leading-relaxed p-0 m-0 break-words" style={{ textIndent: 0 }}>
                <li>Salvador-Carulla, L., et al. (2011). Intellectual developmental disorders: Towards a new name, definition and framework for "mental retardation/intellectual disability" in ICD-11. <i>World Psychiatry</i>.</li>
                <li>Schalock, R. L., Luckasson, R., & Tassé, M. J. (2021). <i>Intellectual Disability: Definition, Diagnosis, Classification, and Systems of Supports</i> (12th ed.). AAIDD.</li>
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* ==========================================
          TAB 2: THE EVALUATION PROCESS (NAVY)
      ========================================== */}
      {activeTab === 'process' && (
        <div className="space-y-8 animate-fadeIn">

          <div className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">The Evaluation Process</h2>
            
            <ImageWithFallback 
              src="/images/intellectual-disability/intellectual-disability-diagnosis-tab2-evaluation.webp"
              alt="Psychological assessment and testing"
              className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#0c264d]"
            />
            
            <p className="text-sm text-slate-700 leading-relaxed mb-8 text-center max-w-3xl mx-auto">
              Clinicians utilize a variety of standardized tools alongside real-world observations to assess an individual's cognitive and functional profile. Gathering input across home, school, and community settings ensures a holistic understanding of the person's true capabilities.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-4xl mx-auto">
              <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
                <div className="pl-2">
                  <h3 className="text-[#0c264d] font-bold text-sm mb-1 border-b border-gray-100 pb-1">
                    Intellectual Testing
                  </h3>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    Standardized tests (such as the WISC-V, WAIS-IV, or Stanford-Binet) measure verbal comprehension, perceptual reasoning, working memory, and processing speed.
                  </p>
                </div>
              </div>

              <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
                <div className="pl-2">
                  <h3 className="text-[#0c264d] font-bold text-sm mb-1 border-b border-gray-100 pb-1">
                    Adaptive Assessment
                  </h3>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    Scales such as the Vineland-3 or ABAS-3 collect vital information from parents, caregivers, and educators about the person's functional skills in everyday settings.
                  </p>
                </div>
              </div>

              <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#576d8e]"></div>
                <div className="pl-2">
                  <h3 className="text-[#0c264d] font-bold text-sm mb-1 border-b border-gray-100 pb-1">
                    Medical & Developmental History
                  </h3>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    Reviewing prenatal records, birth history, developmental milestones, and optional genetic evaluations helps identify potential origins or co-occurring health needs.
                  </p>
                </div>
              </div>

              <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
                <div className="pl-2">
                  <h3 className="text-[#0c264d] font-bold text-sm mb-1 border-b border-gray-100 pb-1">
                    Co-occurring Autism (∞) & Testing Nuance
                  </h3>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    While surveillance estimates suggest roughly 30–40% of autistic individuals meet criteria for ID (39.6% in U.S. CDC data; ~30–33% globally), these figures remain debated.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1, 2</sup> Because traditional IQ tests rely heavily on spoken language and timed responses, evaluators increasingly use nonverbal tools—such as Raven's Progressive Matrices—so communication style is not mistaken for cognitive limitation.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup>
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
                <p>1. Shaw, K. A., et al. (2025). Prevalence and early identification of autism spectrum disorder among children aged 4 and 8 years — Autism and Developmental Disabilities Monitoring Network, 16 sites, United States, 2022. <i>MMWR Surveillance Summaries</i>.</p>
                <p>2. Zeidan, J., et al. (2022). Global prevalence of autism: A systematic review update. <i>Autism Research</i>.</p>
                <p>3. Dawson, M., Soulières, I., Gernsbacher, M. A., & Mottron, L. (2007). The level and nature of autistic intelligence. <i>Psychological Science</i>.</p>
              </div>
            </div>

            {/* BACKGROUND SOURCES: CYAN */}
            <div>
              <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
                Background Sources
              </h4>
              <ul className="list-none text-xs space-y-3 text-slate-600 leading-relaxed p-0 m-0 break-words" style={{ textIndent: 0 }}>
                <li>Harrison, P. L., & Oakland, T. (2015). <i>Adaptive Behavior Assessment System</i> (3rd ed.). Western Psychological Services.</li>
                <li>Sattler, J. M. (2018). <i>Assessment of Children: Cognitive Foundations and Applications</i> (6th ed.). Jerome M. Sattler, Publisher.</li>
                <li>Shevell, M., et al. (2003). Practice parameter: Evaluation of the child with global developmental delay. <i>Neurology</i>.</li>
                <li>Sparrow, S. S., Saulnier, C. A., Cicchetti, D. V., & Doll, E. A. (2016). <i>Vineland Adaptive Behavior Scales</i> (3rd ed.). Pearson.</li>
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* ==========================================
          TAB 3: EARLY ID & STRENGTHS (YELLOW)
      ========================================== */}
      {activeTab === 'earlyid' && (
        <div className="space-y-8 animate-fadeIn">

          <div className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">Early ID & Strengths</h2>
            
            <ImageWithFallback 
              src="/images/intellectual-disability/intellectual-disability-diagnosis-tab3-strengths.webp"
              alt="A strengths-based approach to early intervention"
              className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#ffd166]"
            />
            
            <p className="text-sm text-slate-700 leading-relaxed mb-8 text-center max-w-3xl mx-auto">
              Early identification is crucial for accessing foundational supports that significantly improve long-term outcomes. Modern evaluation focuses on understanding the person's unique profile of strengths rather than solely cataloging limitations.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-4xl mx-auto">
              <div className="bg-white p-5 rounded-xl shadow-sm border border-[#ffd166]/60 flex flex-col items-center text-center">
                <div className="w-10 h-10 rounded-full bg-[#0c264d] text-[#ffd166] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0c264d] mb-4">
                  <Target className="w-5 h-5" />
                </div>
                <h3 className="text-[#0c264d] font-bold text-sm mb-2">Early Identification</h3>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Developmental screening at well-child visits helps identify early delays in language, motor skills, or social interaction—often noted as Global Developmental Delay in children under age 5—allowing families to access early intervention services right away.
                </p>
              </div>

              <div className="bg-white p-5 rounded-xl shadow-sm border border-[#ffd166]/60 flex flex-col items-center text-center">
                <div className="w-10 h-10 rounded-full bg-[#0c264d] text-[#ffd166] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0c264d] mb-4">
                  <Star className="w-5 h-5" />
                </div>
                <h3 className="text-[#0c264d] font-bold text-sm mb-2">A Strengths-Based Approach</h3>
                <p className="text-xs text-slate-700 leading-relaxed">
                  The ultimate goal of an evaluation is to build an empowering roadmap for services, accommodations, and community inclusion by determining exactly what supports help the individual thrive.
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
            <div>
              <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
                Background Sources
              </h4>
              <ul className="list-none text-xs space-y-3 text-slate-600 leading-relaxed p-0 m-0 break-words" style={{ textIndent: 0 }}>
                <li>Centers for Disease Control and Prevention (CDC). (2022). <i>Developmental Monitoring and Screening</i>.</li>
                <li>Shogren, K. A., Wehmeyer, M. L., Buchanan, C. L., & Lopez, S. J. (2006). The application of positive psychology and self-determination to research in intellectual disability: A content analysis of 30 years of literature. <i>Research and Practice for Persons with Severe Disabilities</i>.</li>
              </ul>
            </div>
          </div>
        </div>
      )}

    </article>
  );
}