import { useSearchParams } from 'react-router-dom';
import { ImageWithFallback } from '../../figma/ImageWithFallback';
import { Lightbulb, Brain, BookOpen, MessageCircle, Layers, Star } from 'lucide-react';

interface IDSymptomsProps {
  setCurrentArticle?: (article: string) => void;
  initialTab?: string;
}

export function IDSymptoms({ setCurrentArticle, initialTab }: IDSymptomsProps) {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeTab = searchParams.get('tab') || initialTab || 'intellectual';

  const handleTabChange = (newTab: string) => {
    setSearchParams({ tab: newTab });
  };

  return (
    <article className="space-y-6 text-[#0c264d] font-spartan max-w-full w-full min-w-0 animate-in fade-in duration-300">
      
      {/* HEADER */}
      <div className="pb-6 border-b-4 border-[#0c264d] mb-10 mt-6 flex flex-col md:flex-row md:items-start justify-between gap-6">
        <h1 className="text-3xl font-normal text-[#0c264d]">
          Intellectual Disability: Symptoms & Characteristics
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
          onClick={() => handleTabChange('intellectual')}
          className={`px-6 py-3 rounded-md transition-colors font-normal text-sm shadow-sm ${
            activeTab === 'intellectual'
              ? 'bg-[#0A9DC4] text-white'
              : 'bg-[#ffd166] text-[#0c264d] hover:bg-[#0c264d] hover:text-white'
          }`}
        >
          Intellectual Functioning
        </button>
        <button
          onClick={() => handleTabChange('adaptive')}
          className={`px-6 py-3 rounded-md transition-colors font-normal text-sm shadow-sm ${
            activeTab === 'adaptive'
              ? 'bg-[#0A9DC4] text-white'
              : 'bg-[#ffd166] text-[#0c264d] hover:bg-[#0c264d] hover:text-white'
          }`}
        >
          Adaptive Behavior
        </button>
        <button
          onClick={() => handleTabChange('support')}
          className={`px-6 py-3 rounded-md transition-colors font-normal text-sm shadow-sm ${
            activeTab === 'support'
              ? 'bg-[#0A9DC4] text-white'
              : 'bg-[#ffd166] text-[#0c264d] hover:bg-[#0c264d] hover:text-white'
          }`}
        >
          Support & Strengths
        </button>
      </div>

      {/* ==========================================
          TAB 1: INTELLECTUAL FUNCTIONING (CYAN)
      ========================================== */}
      {activeTab === 'intellectual' && (
        <div className="space-y-8 animate-fadeIn">

          <div className="bg-[#2abcd4]/20 border-2 border-[#2abcd4] rounded-xl p-6 shadow-sm">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">Intellectual Functioning</h2>
            
            <ImageWithFallback 
              src="/images/intellectual-disability/intellectual-disability-symptoms-tab1-intellectual.webp"
              alt="Conceptual representation of cognitive reasoning and learning"
              className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#2abcd4]"
            />
            
            <p className="text-sm text-slate-700 leading-relaxed mb-8 text-center max-w-3xl mx-auto">
              In day-to-day life, intellectual functioning shapes how a person processes new information, holds details in working memory, and applies learned concepts to unfamiliar situations.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-4xl mx-auto">
              <div className="bg-white p-5 rounded-xl shadow-sm border border-[#2abcd4]/40 flex flex-col items-center text-center">
                <Lightbulb className="w-7 h-7 text-[#0A9DC4] mb-3" />
                <h3 className="text-[#0c264d] font-bold text-sm mb-2">Reasoning & Planning</h3>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Experiencing difficulty with multi-step logical sequencing, abstract planning, and connecting complex cause-and-effect relationships without visual or concrete cues.
                </p>
              </div>

              <div className="bg-white p-5 rounded-xl shadow-sm border border-[#2abcd4]/40 flex flex-col items-center text-center">
                <Brain className="w-7 h-7 text-[#0A9DC4] mb-3" />
                <h3 className="text-[#0c264d] font-bold text-sm mb-2">Problem-Solving & Generalization</h3>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Finding it challenging to adapt to sudden routine changes, troubleshoot unexpected everyday obstacles, or transfer a skill learned in one setting to a brand-new environment.
                </p>
              </div>

              <div className="bg-white p-5 rounded-xl shadow-sm border border-[#2abcd4]/40 flex flex-col items-center text-center">
                <BookOpen className="w-7 h-7 text-[#0A9DC4] mb-3" />
                <h3 className="text-[#0c264d] font-bold text-sm mb-2">Learning Pace & Working Memory</h3>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Benefiting from extra processing time, repetition, and hands-on practice to absorb, organize, and retain new academic or practical information.
                </p>
              </div>

              <div className="bg-white p-5 rounded-xl shadow-sm border border-[#2abcd4]/40 flex flex-col items-center text-center">
                <MessageCircle className="w-7 h-7 text-[#0A9DC4] mb-3" />
                <h3 className="text-[#0c264d] font-bold text-sm mb-2">Concrete & Literal Thinking</h3>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Processing language in a direct, literal way—which can make metaphors, idioms, sarcasm, or implied social cues harder to interpret without clear communication.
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
            <div>
              <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
                Background Sources
              </h4>
              <ul className="list-none text-xs space-y-3 text-slate-600 leading-relaxed p-0 m-0 break-words" style={{ textIndent: 0 }}>
                <li>American Psychiatric Association. (2022). <i>Diagnostic and Statistical Manual of Mental Disorders</i> (5th ed., text rev.). American Psychiatric Publishing.</li>
                <li>Greenspan, S., & Woods, G. W. (2014). Intellectual disability as a disorder of reasoning and judgement: The gradual move away from intelligence quotient-ceilings. <i>Current Opinion in Psychiatry</i>.</li>
                <li>Lifshitz, H., Kilberg, E., & Vakil, E. (2016). Working memory studies among individuals with intellectual disability: An integrative research review. <i>Research in Developmental Disabilities</i>.</li>
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* ==========================================
          TAB 2: ADAPTIVE BEHAVIOR (NAVY)
      ========================================== */}
      {activeTab === 'adaptive' && (
        <div className="space-y-8 animate-fadeIn">

          <div className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">Adaptive Behavior Domains</h2>
            
            <ImageWithFallback 
              src="/images/intellectual-disability/intellectual-disability-symptoms-tab2-adaptive.webp"
              alt="Adaptive skills and everyday living across conceptual, social, and practical domains"
              className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#0c264d]"
            />
            
            <p className="text-sm text-slate-700 leading-relaxed mb-8 text-center max-w-3xl mx-auto">
              Adaptive behavior reflects the everyday skills needed to navigate home, school, work, and community life safely and independently. Clinicians evaluate adaptive functioning across three core domains to build an accurate support profile.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-5xl mx-auto">
              <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
                <div className="pl-2">
                  <h3 className="text-[#0c264d] font-bold text-sm mb-1 border-b border-gray-100 pb-1">
                    Conceptual Skills
                  </h3>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    Involves language comprehension, functional reading and writing, number and money concepts, time management, and self-direction in daily tasks.
                  </p>
                </div>
              </div>

              <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
                <div className="pl-2">
                  <h3 className="text-[#0c264d] font-bold text-sm mb-1 border-b border-gray-100 pb-1">
                    Social Skills
                  </h3>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    Encompasses interpersonal communication, empathy, social judgment, navigating friendships, recognizing social boundaries, and following unspoken group rules.
                  </p>
                </div>
              </div>

              <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#576d8e]"></div>
                <div className="pl-2">
                  <h3 className="text-[#0c264d] font-bold text-sm mb-1 border-b border-gray-100 pb-1">
                    Practical Skills
                  </h3>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    Covers personal care routines, healthcare safety, occupational responsibilities, budgeting, public transit navigation, and organizing daily schedules.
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
            <div>
              <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
                Background Sources
              </h4>
              <ul className="list-none text-xs space-y-3 text-slate-600 leading-relaxed p-0 m-0 break-words" style={{ textIndent: 0 }}>
                <li>Harrison, P. L., & Oakland, T. (2015). <i>Adaptive Behavior Assessment System</i> (3rd ed.). Western Psychological Services.</li>
                <li>Leffert, J. S., Siperstein, G. N., & Widaman, K. F. (2010). Social perception in children with intellectual disabilities: The interpretation of benign and hostile intentions. <i>Journal of Intellectual Disability Research</i>.</li>
                <li>Sparrow, S. S., Saulnier, C. A., Cicchetti, D. V., & Doll, E. A. (2016). <i>Vineland Adaptive Behavior Scales</i> (3rd ed.). Pearson.</li>
                <li>Tassé, M. J., et al. (2012). The construct of adaptive behavior: Its conceptualization, measurement, and use in the field of intellectual disability. <i>American Journal on Intellectual and Developmental Disabilities</i>.</li>
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* ==========================================
          TAB 3: SUPPORT & STRENGTHS (YELLOW)
      ========================================== */}
      {activeTab === 'support' && (
        <div className="space-y-8 animate-fadeIn">

          <div className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">Support Levels & Inherent Strengths</h2>
            
            <ImageWithFallback 
              src="/images/intellectual-disability/intellectual-disability-symptoms-tab3-support.webp"
              alt="Individual with an intellectual disability succeeding in a community setting"
              className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#ffd166]"
            />
            
            <p className="text-sm text-slate-700 leading-relaxed mb-8 text-center max-w-3xl mx-auto">
              Modern clinical frameworks describe intellectual disability by the intensity of daily support a person needs to thrive rather than by IQ ceilings alone. Equally vital is recognizing and cultivating the character strengths and talents inherent in every neurodivergent profile.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-4xl mx-auto">
              <div className="bg-white p-5 rounded-xl shadow-sm border border-[#ffd166]/60 flex flex-col items-center text-center">
                <div className="w-10 h-10 rounded-full bg-[#0c264d] text-[#ffd166] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0c264d] mb-4">
                  <Layers className="w-5 h-5" />
                </div>
                <h3 className="text-[#0c264d] font-bold text-sm mb-2">Mild & Moderate Support</h3>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Mild ID is the most common presentation, accounting for roughly 85% of individuals.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup> With intermittent or limited supports, many live independently or semi-independently. Moderate support needs typically involve structured vocational training and routine assistance with complex daily tasks.
                </p>
              </div>

              <div className="bg-white p-5 rounded-xl shadow-sm border border-[#ffd166]/60 flex flex-col items-center text-center">
                <div className="w-10 h-10 rounded-full bg-[#0c264d] text-[#ffd166] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0c264d] mb-4">
                  <Layers className="w-5 h-5" />
                </div>
                <h3 className="text-[#0c264d] font-bold text-sm mb-2">Severe & Profound Support</h3>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Individuals requiring severe support benefit from consistent daily guidance for communication, routines, and personal safety. Those with profound support needs generally require pervasive, lifelong assistance and dedicated 24-hour care.
                </p>
              </div>

              <div className="bg-white p-5 rounded-xl shadow-sm border border-[#ffd166]/60 flex flex-col items-center text-center md:col-span-2">
                <div className="w-10 h-10 rounded-full bg-[#0c264d] text-[#ffd166] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0c264d] mb-4">
                  <Star className="w-5 h-5" />
                </div>
                <h3 className="text-[#0c264d] font-bold text-sm mb-2">Inherent Strengths & Talents</h3>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Individuals with ID bring a wide range of strengths that standardized tests often miss—including deep emotional intuition, authentic and direct communication, loyalty in relationships, remarkable persistence, and distinct talents in art, music, routine-building, and athletics.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup>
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
                <p>1. Salvador-Carulla, L., et al. (2011). Intellectual developmental disorders: Towards a new name, definition and framework for "mental retardation/intellectual disability" in ICD-11. <i>World Psychiatry</i>.</p>
                <p>2. Carter, E. W., et al. (2015). Character strengths among youth with intellectual and developmental disabilities. <i>Journal of Positive Psychology</i>.</p>
              </div>
            </div>

            {/* BACKGROUND SOURCES: CYAN */}
            <div>
              <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
                Background Sources
              </h4>
              <ul className="list-none text-xs space-y-3 text-slate-600 leading-relaxed p-0 m-0 break-words" style={{ textIndent: 0 }}>
                <li>Gilmore, L., Campbell, J., & Cuskelly, M. (2003). Developmental expectations, personality stereotypes, and attitudes towards inclusive education: Community and teacher views of Down syndrome. <i>International Journal of Disability, Development and Education</i>.</li>
                <li>World Health Organization (WHO). (2019). <i>International Statistical Classification of Diseases and Related Health Problems</i> (11th ed.).</li>
              </ul>
            </div>
          </div>
        </div>
      )}

    </article>
  );
}