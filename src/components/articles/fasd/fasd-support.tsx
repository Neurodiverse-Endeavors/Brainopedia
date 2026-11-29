import { useSearchParams } from 'react-router-dom';
import { ImageWithFallback } from '../../figma/ImageWithFallback';
import {
  Brain,
  Heart,
  GraduationCap,
  Building,
  ShieldAlert,
  Target,
  Compass,
  Briefcase,
  Users
} from 'lucide-react';

interface FASDSupportProps {
  setCurrentArticle?: (article: string) => void;
  initialTab?: string;
}

export function FASDSupport({ setCurrentArticle, initialTab }: FASDSupportProps) {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeTab = searchParams.get('tab') || initialTab || 'principles';

  const handleTabChange = (newTab: string) => {
    setSearchParams({ tab: newTab });
  };

  return (
    <article className="space-y-6 text-[#0c264d] font-spartan max-w-full w-full min-w-0 animate-in fade-in duration-300">
      
      {/* HEADER */}
      <div className="pb-6 border-b-4 border-[#0c264d] mb-10 mt-6 flex flex-col md:flex-row md:items-start justify-between gap-6">
        <h1 className="text-3xl text-[#0c264d] font-normal">
          FASD: Support & Intervention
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
          onClick={() => handleTabChange('principles')}
          className={`px-6 py-3 rounded-md transition-colors font-normal text-sm shadow-sm ${
            activeTab === 'principles'
              ? 'bg-[#0A9DC4] text-white'
              : 'bg-[#ffd166] text-[#0c264d] hover:bg-[#0c264d] hover:text-white'
          }`}
        >
          Core Principles
        </button>
        <button
          onClick={() => handleTabChange('interventions')}
          className={`px-6 py-3 rounded-md transition-colors font-normal text-sm shadow-sm ${
            activeTab === 'interventions'
              ? 'bg-[#0A9DC4] text-white'
              : 'bg-[#ffd166] text-[#0c264d] hover:bg-[#0c264d] hover:text-white'
          }`}
        >
          Interventions & Meds
        </button>
        <button
          onClick={() => handleTabChange('caregivers')}
          className={`px-6 py-3 rounded-md transition-colors font-normal text-sm shadow-sm ${
            activeTab === 'caregivers'
              ? 'bg-[#0A9DC4] text-white'
              : 'bg-[#ffd166] text-[#0c264d] hover:bg-[#0c264d] hover:text-white'
          }`}
        >
          Caregivers & Transitions
        </button>
      </div>

      {/* ==========================================
          TAB 1: CORE PRINCIPLES (CYAN + YELLOW)
      ========================================== */}
      {activeTab === 'principles' && (
        <div className="space-y-8 animate-fadeIn">

          {/* Primary Card (Tab 1 Default: Cyan with Multi-Color Rounded Square Badges) */}
          <div className="bg-[#2abcd4]/20 border-2 border-[#2abcd4] rounded-xl p-6 shadow-sm">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">Core Support Philosophy</h2>
            
            <ImageWithFallback 
              src="/images/fasd/fasd-support-principles-1.webp"
              alt="Visual demonstrating a neurodivergent-affirming framework for brain-based support"
              className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#2abcd4]"
            />
            
            <p className="text-sm text-slate-700 leading-relaxed mb-8 text-center max-w-3xl mx-auto">
              While the neurological differences of FASD are lifelong, long-term outcomes are profoundly shaped by the quality of environmental support. Informed, brain-based accommodations dramatically reduce preventable secondary conditions and help individuals build on their natural strengths.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup>
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-4xl mx-auto">
              <div className="bg-white p-5 rounded-xl shadow-sm border border-[#2abcd4]/40 flex flex-col items-center text-center">
                <div className="w-12 h-12 rounded-lg bg-[#576d8e] text-white flex items-center justify-center shrink-0 shadow-sm mb-3">
                  <Brain className="w-6 h-6" />
                </div>
                <h3 className="text-[#0c264d] font-bold text-sm mb-2 w-full border-b border-[#2abcd4]/20 pb-2">
                  Brain-Based Understanding
                </h3>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Challenging behaviors are not willful defiance—they reflect genuine neurological differences in regulation, memory, and judgment. Distinguishing between "cannot" and "will not" shifts support from ineffective punishment toward trying differently rather than harder.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup>
                </p>
              </div>

              <div className="bg-white p-5 rounded-xl shadow-sm border border-[#2abcd4]/40 flex flex-col items-center text-center">
                <div className="w-12 h-12 rounded-lg bg-[#0c264d] text-[#ffd166] flex items-center justify-center shrink-0 shadow-sm mb-3">
                  <Building className="w-6 h-6" />
                </div>
                <h3 className="text-[#0c264d] font-bold text-sm mb-2 w-full border-b border-[#2abcd4]/20 pb-2">
                  External Scaffolding
                </h3>
                <p className="text-xs text-slate-700 leading-relaxed">
                  The FASD brain thrives with consistent external structure that compensates for executive functioning gaps. Predictable routines, visual cues, and steady environmental scaffolding lower anxiety and expand daily independence.
                </p>
              </div>
            </div>
          </div>

          {/* Secondary Card (Yellow with Horizontal Side-Badge Double Rings) */}
          <div className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">Educational Accommodations</h2>

            <div className="space-y-5 max-w-4xl mx-auto">
              <div className="flex flex-col sm:flex-row gap-5 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
                <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d] opacity-60"></div>
                <div className="w-12 h-12 rounded-full bg-[#0c264d] text-[#ffd166] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#2abcd4] mt-1 ml-1">
                  <GraduationCap className="w-6 h-6" />
                </div>
                <div className="pr-4">
                  <h3 className="text-[#0c264d] font-bold text-sm mb-1 uppercase tracking-wide">Academic Structure</h3>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    Students benefit from concrete, visual learning environments—including posted visual schedules, preferential seating, and chunked instructions delivered one step at a time. Because working memory can fluctuate, new skills require patient repetition and reduced written output demands.
                  </p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-5 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
                <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#576d8e] opacity-60"></div>
                <div className="w-12 h-12 rounded-full bg-[#576d8e] text-white flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166] mt-1 ml-1">
                  <ShieldAlert className="w-6 h-6" />
                </div>
                <div className="pr-4">
                  <h3 className="text-[#0c264d] font-bold text-sm mb-1 uppercase tracking-wide">Behavioral Philosophy</h3>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    School support plans work best when they are proactive rather than reactive—focusing on skill-building instead of punitive consequences. Clear, literal language (avoiding sarcasm or idioms), quiet calming spaces, and scheduled movement breaks help prevent sensory and emotional overload.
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
                <p>1. Streissguth, A. P., et al. (2004). Risk factors for adverse life outcomes in fetal alcohol syndrome and fetal alcohol effects. <i>Journal of Developmental and Behavioral Pediatrics</i>.</p>
                <p>2. Malbin, D. V. (2002). <i>Trying Differently Rather Than Harder: Fetal Alcohol Spectrum Disorders</i>. FASCETS.</p>
              </div>
            </div>

            {/* BACKGROUND SOURCES: CYAN */}
            <div>
              <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
                Background Sources
              </h4>
              <ul className="list-none text-xs space-y-3 text-slate-600 leading-relaxed p-0 m-0 break-words" style={{ textIndent: 0 }}>
                <li>Clarren, S. K., & Lutke, J. (2008). Building clinical capacity for fetal alcohol spectrum disorder diagnoses in Western and Northern Canada. <i>Canadian Journal of Clinical Pharmacology</i>.</li>
                <li>Conry, J. L., & Fast, D. K. (2000). <i>Fetal Alcohol Syndrome and the Criminal Justice System</i>. Fetal Alcohol Syndrome Resource Society.</li>
                <li>Koren, G., Nulman, I., Chudley, A. E., & Loocke, C. (2003). Fetal alcohol spectrum disorder. <i>CMAJ</i>.</li>
                <li>Olson, H. C., Jirikowic, T., Kartin, D., & Astley, S. (2007). Responding to the challenge of early intervention for fetal alcohol spectrum disorders. <i>Infants and Young Children</i>.</li>
                <li>Riley, E. P., Infante, M. A., & Warren, K. R. (2011). Fetal alcohol spectrum disorders: An overview. <i>Neuropsychology Review</i>.</li>
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* ==========================================
          TAB 2: INTERVENTIONS & MEDS (NAVY + YELLOW)
      ========================================== */}
      {activeTab === 'interventions' && (
        <div className="space-y-8 animate-fadeIn">

          {/* Primary Card (Tab 2 Default: Navy with 3D Accent Borders, No Icons/Bullets) */}
          <div className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">Evidence-Based Interventions</h2>
            
            <ImageWithFallback 
              src="/images/fasd/fasd-support-interventions-1.webp"
              alt="Visual demonstrating active therapeutic intervention and skill-building"
              className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#0c264d]"
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-5xl mx-auto">
              <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
                <div className="pl-2">
                  <h3 className="text-[#0c264d] font-bold text-sm mb-1 border-b border-gray-100 pb-1">
                    GoFAR
                  </h3>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    Game On! Fostering Awareness and Resilience is a family-based intervention combining parent coaching and child skills training, demonstrating measurable improvements in attention and adaptive behavior.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup>
                  </p>
                </div>
              </div>

              <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
                <div className="pl-2">
                  <h3 className="text-[#0c264d] font-bold text-sm mb-1 border-b border-gray-100 pb-1">
                    Neurocognitive Habilitation
                  </h3>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    A manualized caregiver coaching program teaching families to apply brain-based, strengths-oriented strategies—standing as one of the most extensively studied FASD support models.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup>
                  </p>
                </div>
              </div>

              <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#576d8e]"></div>
                <div className="pl-2">
                  <h3 className="text-[#0c264d] font-bold text-sm mb-1 border-b border-gray-100 pb-1">
                    Social Skills Training
                  </h3>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    Programs targeting social cognition—such as Children's Friendship Training—show encouraging gains, though generalizing skills to unscripted everyday settings benefits from ongoing coaching.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup>
                  </p>
                </div>
              </div>

              <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
                <div className="pl-2">
                  <h3 className="text-[#0c264d] font-bold text-sm mb-1 border-b border-gray-100 pb-1">
                    MILE
                  </h3>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    The Math Interactive Learning Experience is a math curriculum designed specifically for children with FASD using concrete, repetitive, multi-sensory teaching methods.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">4</sup>
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Secondary Card (Yellow with Multi-Colored CSS Diamonds) */}
          <div className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm">
            <h2 className="text-[#0c264d] font-bold mb-4 text-2xl text-center">Medication Management</h2>
            
            <p className="text-sm text-slate-700 leading-relaxed text-center mb-6 max-w-3xl mx-auto">
              No medication treats FASD itself, but targeted pharmacological support is often considered for co-occurring conditions. Because medication responses in FASD can differ from neurotypical or idiopathic profiles, careful monitoring by a specialist is essential.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">5</sup>
            </p>

            <div className="bg-white p-6 rounded-xl shadow-sm border border-[#ffd166]/60 max-w-4xl mx-auto">
              <div className="grid md:grid-cols-2 gap-5">
                <div className="flex items-start gap-3">
                  <div className="w-2.5 h-2.5 rotate-45 bg-[#0c264d] mt-1.5 shrink-0"></div>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    <strong>Stimulants:</strong> May support attention, though FASD responses often differ from idiopathic ADHD and frequently require lower starting doses and close follow-up.
                  </p>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-2.5 h-2.5 rotate-45 bg-[#2abcd4] mt-1.5 shrink-0"></div>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    <strong>Sleep Supports:</strong> Melatonin is commonly used to help with sleep onset differences, which are widespread across the FASD spectrum.
                  </p>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-2.5 h-2.5 rotate-45 bg-[#ffd166] mt-1.5 shrink-0"></div>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    <strong>Antidepressants & Anxiolytics:</strong> Frequently considered when co-occurring depression or persistent anxiety interferes with daily well-being.
                  </p>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-2.5 h-2.5 rotate-45 bg-[#576d8e] mt-1.5 shrink-0"></div>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    <strong>Mood Stabilizers:</strong> Occasionally used for severe emotional dysregulation when environmental scaffolding and therapy alone are not enough.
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

          {/* ===== TAB 2 REFERENCES SECTION ===== */}
          <div className="clear-both mt-16 font-spartan">
            <h3 className="font-bold mb-5 text-xl text-[#0c264d]">References</h3>

            {/* CITED STUDIES: GREEN */}
            <div className="mb-6">
              <h4 className="text-sm uppercase tracking-wider text-[#10b981] font-bold mb-3 border-b border-[#10b981] border-opacity-20 pb-1">
                Cited Studies & Statistics
              </h4>
              <div className="text-xs space-y-3 text-slate-600 leading-relaxed break-words" style={{ textIndent: 0 }}>
                <p>1. Kable, J. A., et al. (2012). Comparing the effectiveness of on-line versus in-person caregiver education and training for FASD. <i>International Journal of Mental Health and Addiction</i>.</p>
                <p>2. Bertrand, J. (2009). Interventions for children with fetal alcohol spectrum disorders (FASDs): Overview of findings. <i>Research in Developmental Disabilities</i>.</p>
                <p>3. O'Connor, M. J., et al. (2006). A controlled social skills training for children with fetal alcohol spectrum disorders. <i>Journal of Consulting and Clinical Psychology</i>.</p>
                <p>4. Coles, C. D., et al. (2009). Math performance and behavior problems in children affected by prenatal alcohol exposure. <i>Alcoholism: Clinical and Experimental Research</i>.</p>
                <p>5. Doig, J., et al. (2008). Medication effects on symptoms of attention-deficit/hyperactivity disorder in children with fetal alcohol spectrum disorder. <i>Journal of Child and Adolescent Psychopharmacology</i>.</p>
              </div>
            </div>

            {/* BACKGROUND SOURCES: CYAN */}
            <div>
              <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
                Background Sources
              </h4>
              <ul className="list-none text-xs space-y-3 text-slate-600 leading-relaxed p-0 m-0 break-words" style={{ textIndent: 0 }}>
                <li>Frankel, F., et al. (2006). Stimulants, neuroleptics, and children's friendship training for children with fetal alcohol spectrum disorders. <i>Journal of Child and Adolescent Psychopharmacology</i>.</li>
                <li>Paley, B., & O'Connor, M. J. (2011). Behavioral interventions for children and adolescents with fetal alcohol spectrum disorders. <i>Alcohol Research and Health</i>.</li>
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* ==========================================
          TAB 3: CAREGIVERS & TRANSITIONS (YELLOW + CYAN)
      ========================================== */}
      {activeTab === 'caregivers' && (
        <div className="space-y-8 animate-fadeIn">

          {/* Primary Card (Tab 3 Default: Yellow with Varied Multi-Color Double Rings) */}
          <div className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">Caregiver Support</h2>
            
            <ImageWithFallback 
              src="/images/fasd/fasd-support-caregiver-1.webp"
              alt="Caregiver participating in a supportive group therapy session"
              className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#ffd166]"
            />
            
            <p className="text-sm text-slate-700 leading-relaxed text-center mb-8 max-w-3xl mx-auto">
              Caregivers—whether biological, foster, or adoptive—are central to long-term well-being. Supporting a child with FASD requires sustained energy and advocacy, making structured caregiver support essential for the whole family.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 max-w-5xl mx-auto">
              <div className="bg-white p-5 rounded-xl shadow-sm border border-[#ffd166]/60 flex flex-col items-center text-center">
                <div className="w-12 h-12 rounded-full bg-[#0c264d] text-[#ffd166] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#2abcd4] mb-4">
                  <Target className="w-6 h-6" />
                </div>
                <h3 className="text-[#0c264d] font-bold text-sm mb-2 w-full border-b border-[#ffd166]/50 pb-2">
                  Training Programs
                </h3>
                <p className="text-xs text-slate-700 leading-relaxed">
                  FASD-specific coaching programs—such as Families Moving Forward—significantly reduce caregiver stress and equip families with brain-based strategies linked to stronger long-term outcomes.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup>
                </p>
              </div>

              <div className="bg-white p-5 rounded-xl shadow-sm border border-[#ffd166]/60 flex flex-col items-center text-center">
                <div className="w-12 h-12 rounded-full bg-[#576d8e] text-white flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166] mb-4">
                  <Heart className="w-6 h-6" />
                </div>
                <h3 className="text-[#0c264d] font-bold text-sm mb-2 w-full border-b border-[#ffd166]/50 pb-2">
                  Respite Care
                </h3>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Because providing continuous external scaffolding is demanding, caregiver burnout is common. Accessible, reliable respite care is a practical necessity that sustains family stability.
                </p>
              </div>

              <div className="bg-white p-5 rounded-xl shadow-sm border border-[#ffd166]/60 flex flex-col items-center text-center">
                <div className="w-12 h-12 rounded-full bg-[#2abcd4] text-white flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0c264d] mb-4">
                  <Users className="w-6 h-6" />
                </div>
                <h3 className="text-[#0c264d] font-bold text-sm mb-2 w-full border-b border-[#ffd166]/50 pb-2">
                  Support Groups
                </h3>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Parenting a child with an invisible disability can feel isolating. Connecting with FASD-informed caregiver communities reduces isolation and creates a trusted network for sharing everyday strategies.
                </p>
              </div>
            </div>
          </div>

          {/* Secondary Card (Cyan with Horizontal Side-Badge Rounded Squares) */}
          <div className="bg-[#2abcd4]/20 border-2 border-[#2abcd4] rounded-xl p-6 shadow-sm">
            <h2 className="text-[#0c264d] font-bold mb-4 text-2xl text-center">Transitioning to Adulthood</h2>
            
            <p className="text-sm text-slate-700 leading-relaxed text-center mb-8 max-w-3xl mx-auto">
              Transition planning for adolescents with FASD works best when it starts early—ideally by age 14. With tailored scaffolding and realistic, strengths-based goals, adults with FASD build meaningful, connected lives.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-4xl mx-auto">
              <div className="bg-white p-5 rounded-xl shadow-sm border border-[#2abcd4]/40 flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-[#576d8e] text-white flex items-center justify-center shrink-0 shadow-sm mt-0.5">
                  <Briefcase className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-[#0c264d] font-bold text-sm mb-1">Vocational & Life Skills</h3>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    Supported employment and job coaching help match individuals with roles that fit their strengths. Independent living skills—such as budgeting, cooking, transit, and routines—benefit from explicit, hands-on practice.
                  </p>
                </div>
              </div>

              <div className="bg-white p-5 rounded-xl shadow-sm border border-[#2abcd4]/40 flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-[#0c264d] text-[#ffd166] flex items-center justify-center shrink-0 shadow-sm mt-0.5">
                  <Compass className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-[#0c264d] font-bold text-sm mb-1">Safety & Legal Navigation</h3>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    Navigating benefits (such as SSI/SSDI or supported housing) and exploring Supported Decision-Making frameworks early helps protect autonomy while maintaining safety and healthy relationship boundaries.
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

          {/* ===== TAB 3 REFERENCES SECTION ===== */}
          <div className="clear-both mt-16 font-spartan">
            <h3 className="font-bold mb-5 text-xl text-[#0c264d]">References</h3>

            {/* CITED STUDIES: GREEN */}
            <div className="mb-6">
              <h4 className="text-sm uppercase tracking-wider text-[#10b981] font-bold mb-3 border-b border-[#10b981] border-opacity-20 pb-1">
                Cited Studies & Statistics
              </h4>
              <div className="text-xs space-y-3 text-slate-600 leading-relaxed break-words" style={{ textIndent: 0 }}>
                <p>1. Families Moving Forward Program. (2012). <i>Supporting Families of Children with FASD</i>. University of Washington.</p>
              </div>
            </div>

            {/* BACKGROUND SOURCES: CYAN */}
            <div>
              <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
                Background Sources
              </h4>
              <ul className="list-none text-xs space-y-3 text-slate-600 leading-relaxed p-0 m-0 break-words" style={{ textIndent: 0 }}>
                <li>Brown, J., et al. (2014). Does stepping stones triple P plus a FASD module improve caregiver and child outcomes? <i>Research in Developmental Disabilities</i>.</li>
                <li>Conry, J. L., & Fast, D. K. (2000). <i>Fetal Alcohol Syndrome and the Criminal Justice System</i>. Fetal Alcohol Syndrome Resource Society.</li>
                <li>Olson, H. C., & Montague, R. A. (2011). An innovative look at early intervention for children affected by prenatal alcohol exposure. In <i>Prenatal Alcohol Use and Fetal Alcohol Spectrum Disorders</i>. Bentham Science.</li>
              </ul>
            </div>
          </div>
        </div>
      )}

    </article>
  );
}