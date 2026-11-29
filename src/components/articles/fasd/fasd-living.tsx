import { useSearchParams } from 'react-router-dom';
import { ImageWithFallback } from '../../figma/ImageWithFallback';
import {
  Brain,
  Heart,
  Clock,
  MessageSquare,
  Compass,
  ShieldAlert,
  Users,
  Activity,
  Anchor
} from 'lucide-react';

interface FASDLivingProps {
  setCurrentArticle?: (article: string) => void;
  initialTab?: string;
}

export function FASDLiving({ setCurrentArticle, initialTab }: FASDLivingProps) {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeTab = searchParams.get('tab') || initialTab || 'perspective';

  const handleTabChange = (newTab: string) => {
    setSearchParams({ tab: newTab });
  };

  return (
    <article className="space-y-6 text-[#0c264d] font-spartan max-w-full w-full min-w-0 animate-in fade-in duration-300">
      
      {/* HEADER */}
      <div className="pb-6 border-b-4 border-[#0c264d] mb-10 mt-6 flex flex-col md:flex-row md:items-start justify-between gap-6">
        <h1 className="text-3xl text-[#0c264d] font-normal">
          Living with FASD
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
          onClick={() => handleTabChange('perspective')}
          className={`px-6 py-3 rounded-md transition-colors font-normal text-sm shadow-sm ${
            activeTab === 'perspective'
              ? 'bg-[#0A9DC4] text-white'
              : 'bg-[#ffd166] text-[#0c264d] hover:bg-[#0c264d] hover:text-white'
          }`}
        >
          The FASD Perspective
        </button>
        <button
          onClick={() => handleTabChange('strategies')}
          className={`px-6 py-3 rounded-md transition-colors font-normal text-sm shadow-sm ${
            activeTab === 'strategies'
              ? 'bg-[#0A9DC4] text-white'
              : 'bg-[#ffd166] text-[#0c264d] hover:bg-[#0c264d] hover:text-white'
          }`}
        >
          Daily Strategies & Social
        </button>
        <button
          onClick={() => handleTabChange('resilience')}
          className={`px-6 py-3 rounded-md transition-colors font-normal text-sm shadow-sm ${
            activeTab === 'resilience'
              ? 'bg-[#0A9DC4] text-white'
              : 'bg-[#ffd166] text-[#0c264d] hover:bg-[#0c264d] hover:text-white'
          }`}
        >
          Strengths & Resilience
        </button>
      </div>

      {/* ==========================================
          TAB 1: THE FASD PERSPECTIVE (CYAN)
      ========================================== */}
      {activeTab === 'perspective' && (
        <div className="space-y-8 animate-fadeIn">

          {/* Primary Card (Tab 1 Default: Cyan with Multi-Color Rounded Squares) */}
          <div className="bg-[#2abcd4]/20 border-2 border-[#2abcd4] rounded-xl p-6 shadow-sm">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">Reframing the "Hidden Disability"</h2>
            
            <ImageWithFallback 
              src="/images/fasd/fasd-living-perspective-1.webp"
              alt="Visual demonstrating a brain-based reframing of behavior"
              className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#2abcd4]"
            />
            
            <p className="text-sm text-slate-700 leading-relaxed mb-8 text-center max-w-3xl mx-auto">
              Living with FASD is a lifelong journey shaped by understanding one's unique neurocognitive profile. Because FASD primarily affects brain processing rather than physical appearance, the most important foundation for thriving is reframing daily challenges as brain-based rather than intentional or behavioral.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 max-w-5xl mx-auto">
              <div className="bg-white p-5 rounded-xl shadow-sm border border-[#2abcd4]/40 flex flex-col items-center text-center">
                <div className="w-12 h-12 rounded-lg bg-[#0c264d] text-[#ffd166] flex items-center justify-center shrink-0 shadow-sm mb-3">
                  <Brain className="w-6 h-6" />
                </div>
                <h3 className="text-[#0c264d] font-bold text-sm mb-2 w-full border-b border-[#2abcd4]/20 pb-2">
                  "Can't vs. Won't"
                </h3>
                <p className="text-xs text-slate-700 leading-relaxed">
                  When an individual struggles with a task, it is almost always because their brain cannot access that skill in the moment—not because they are choosing defiance.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup>
                </p>
              </div>

              <div className="bg-white p-5 rounded-xl shadow-sm border border-[#2abcd4]/40 flex flex-col items-center text-center">
                <div className="w-12 h-12 rounded-lg bg-[#576d8e] text-white flex items-center justify-center shrink-0 shadow-sm mb-3">
                  <Activity className="w-6 h-6" />
                </div>
                <h3 className="text-[#0c264d] font-bold text-sm mb-2 w-full border-b border-[#2abcd4]/20 pb-2">
                  Inconsistency Is a Symptom
                </h3>
                <p className="text-xs text-slate-700 leading-relaxed">
                  A person may complete a task smoothly one day and need full support for the same task the next. This reflects the inconsistent memory retrieval of the FASD brain rather than a lack of effort.
                </p>
              </div>

              <div className="bg-white p-5 rounded-xl shadow-sm border border-[#2abcd4]/40 flex flex-col items-center text-center">
                <div className="w-12 h-12 rounded-lg bg-[#e0f2fe] text-[#0A9DC4] flex items-center justify-center shrink-0 shadow-sm border border-[#bae6fd] mb-3">
                  <Compass className="w-6 h-6" />
                </div>
                <h3 className="text-[#0c264d] font-bold text-sm mb-2 w-full border-b border-[#2abcd4]/20 pb-2">
                  The Social Age Gap
                </h3>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Many individuals have a functional "social age" that is roughly half of their chronological age.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup> Recognizing this developmental gap immediately reduces frustration and sets realistic, supportive expectations.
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

          {/* ===== TAB 1 REFERENCES SECTION ===== */}
          <div className="clear-both mt-16 font-spartan">
            <h3 className="font-bold mb-5 text-xl text-[#0c264d]">References</h3>

            {/* CITED STUDIES: GREEN */}
            <div className="mb-6">
              <h4 className="text-sm uppercase tracking-wider text-[#10b981] font-bold mb-3 border-b border-[#10b981] border-opacity-20 pb-1">
                Cited Studies & Statistics
              </h4>
              <div className="text-xs space-y-3 text-slate-600 leading-relaxed break-words" style={{ textIndent: 0 }}>
                <p>1. Malbin, D. (2002). <i>Trying Differently Rather Than Harder</i>. FASCETS.</p>
                <p>2. Streissguth, A. P., et al. (2004). Risk factors for adverse life outcomes in fetal alcohol syndrome and fetal alcohol effects. <i>Journal of Developmental &amp; Behavioral Pediatrics</i>.</p>
              </div>
            </div>

            {/* BACKGROUND SOURCES: CYAN */}
            <div>
              <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
                Background Sources
              </h4>
              <ul className="list-none text-xs space-y-3 text-slate-600 leading-relaxed p-0 m-0 break-words" style={{ textIndent: 0 }}>
                <li>Chudley, A. E., et al. (2005). Fetal alcohol spectrum disorder: Canadian guidelines for diagnosis. <i>CMAJ</i>.</li>
                <li>Kulp, J. (2013). <i>The Best I Can Be: Living with Fetal Alcohol Syndrome-Effects</i>. Better Endings New Beginnings.</li>
                <li>Paley, B., &amp; O'Connor, M. J. (2011). Behavioral interventions for children and adolescents with FASD. <i>Alcohol Research &amp; Health</i>.</li>
                <li>Streissguth, A. P., &amp; O'Malley, K. (2000). <i>Fetal Alcohol Spectrum Disorders: A Guide for Families and Communities</i>. Paul H. Brookes.</li>
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* ==========================================
          TAB 2: DAILY STRATEGIES & SOCIAL (NAVY + YELLOW)
      ========================================== */}
      {activeTab === 'strategies' && (
        <div className="space-y-8 animate-fadeIn">

          {/* Primary Card (Tab 2 Default: Navy with 3D Accent Borders, No Icons/Bullets) */}
          <div className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">Daily Strategies & The "External Brain"</h2>
            
            <ImageWithFallback 
              src="/images/fasd/fasd-living-strategies-1.webp"
              alt="Visual demonstrating environmental scaffolding and daily routine supports"
              className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#0c264d]"
            />
            
            <p className="text-sm text-slate-700 leading-relaxed text-center mb-8 max-w-3xl mx-auto">
              Thriving with FASD often involves building an "external brain"—practical environmental and structural supports that reliably compensate for internal executive functioning differences.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup>
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-5xl mx-auto">
              <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
                <div className="pl-2">
                  <h3 className="text-[#0c264d] font-bold text-sm mb-2 border-b border-gray-100 pb-1">
                    Structure &amp; Predictability
                  </h3>
                  <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2">
                    <li>Use clear visual schedules and checklists for daily routines.</li>
                    <li>Keep living and work spaces organized to reduce sensory clutter.</li>
                    <li>Preview transitions well in advance to prevent sudden overwhelm.</li>
                    <li>Maintain consistent wake, meal, and sleep routines.</li>
                  </ul>
                </div>
              </div>

              <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]"></div>
                <div className="pl-2">
                  <h3 className="text-[#0c264d] font-bold text-sm mb-2 border-b border-gray-100 pb-1">
                    Memory &amp; Processing
                  </h3>
                  <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2">
                    <li>Set alarms and digital reminders for time-sensitive tasks.</li>
                    <li>Break instructions into one or two clear steps at a time.</li>
                    <li>Write down key information rather than relying on working memory.</li>
                    <li>Place visual cues—like checklists or sticky notes—directly where tasks happen.</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Secondary Card (Yellow with Horizontal Side-Badge Multi-Color Double Rings) */}
          <div className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm">
            <h2 className="text-[#0c264d] font-bold mb-4 text-2xl text-center">Social Connections &amp; Safety</h2>
            
            <p className="text-sm text-slate-700 leading-relaxed text-center mb-8 max-w-3xl mx-auto">
              Social connection is often both a major strength and an area that benefits from thoughtful support. Many people with FASD are warm, outgoing, and deeply empathetic, while needing explicit guidance to read subtle social cues or recognize hidden motives.
            </p>

            <div className="space-y-4 max-w-4xl mx-auto">
              <div className="flex flex-col sm:flex-row gap-5 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
                <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#2abcd4] opacity-60"></div>
                <div className="w-12 h-12 rounded-full bg-[#0c264d] text-[#ffd166] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#2abcd4] mt-1 ml-1">
                  <ShieldAlert className="w-6 h-6" />
                </div>
                <div className="pr-4">
                  <h3 className="text-[#0c264d] font-bold text-sm mb-1 uppercase tracking-wide">Safety Awareness</h3>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    Because individuals with FASD are frequently open-hearted and trusting, they can be vulnerable to peer pressure or exploitation. Having a trusted "safe person" to check in with about new friendships or requests is a powerful protective habit.
                  </p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-5 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
                <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d] opacity-60"></div>
                <div className="w-12 h-12 rounded-full bg-[#2abcd4] text-white flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0c264d] mt-1 ml-1">
                  <Users className="w-6 h-6" />
                </div>
                <div className="pr-4">
                  <h3 className="text-[#0c264d] font-bold text-sm mb-1 uppercase tracking-wide">Explicit Skills &amp; Community</h3>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    Unspoken social rules that neurotypical peers absorb implicitly work best when taught concretely and practiced together. Connecting with FASD-informed communities reduces isolation and builds genuine belonging.
                  </p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-5 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
                <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#576d8e] opacity-60"></div>
                <div className="w-12 h-12 rounded-full bg-[#576d8e] text-white flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166] mt-1 ml-1">
                  <Clock className="w-6 h-6" />
                </div>
                <div className="pr-4">
                  <h3 className="text-[#0c264d] font-bold text-sm mb-1 uppercase tracking-wide">The "Ten-Second Rule"</h3>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    Processing speed is often slower than spoken conversation. Pausing for ten full seconds after asking a question—before repeating or rephrasing—gives the brain space to respond and prevents unnecessary shutdown.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup>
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
                Cited Studies &amp; Statistics
              </h4>
              <div className="text-xs space-y-3 text-slate-600 leading-relaxed break-words" style={{ textIndent: 0 }}>
                <p>1. Dubovsky, D. (2015). FASD: A brain-based disability. <i>National Organization on Fetal Alcohol Syndrome</i>.</p>
                <p>2. Graefe, S. (2003). <i>Parenting Children with FASD</i>. Adoption Council of BC.</p>
              </div>
            </div>

            {/* BACKGROUND SOURCES: CYAN */}
            <div>
              <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
                Background Sources
              </h4>
              <ul className="list-none text-xs space-y-3 text-slate-600 leading-relaxed p-0 m-0 break-words" style={{ textIndent: 0 }}>
                <li>Fast, D. K., &amp; Conry, J. (2004). Fetal alcohol syndrome and the criminal justice system. <i>Developmental Disabilities Research Reviews</i>.</li>
                <li>Jirikowic, T., et al. (2008). Children with FASD: Problem behaviors and sensory processing. <i>American Journal of Occupational Therapy</i>.</li>
                <li>Kalberg, W. O., &amp; Buckley, D. (2007). FASD: What types of intervention are useful? <i>Neuroscience &amp; Biobehavioral Reviews</i>.</li>
                <li>Keil, V., et al. (2010). A randomized controlled trial of a social skills intervention for children with FASD. <i>Child Neuropsychology</i>.</li>
                <li>Kully-Martens, K., et al. (2012). A review of social skills deficits in individuals with FASD. <i>Alcoholism: Clinical &amp; Experimental Research</i>.</li>
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* ==========================================
          TAB 3: STRENGTHS & RESILIENCE (YELLOW + CYAN)
      ========================================== */}
      {activeTab === 'resilience' && (
        <div className="space-y-8 animate-fadeIn">

          {/* Primary Card (Tab 3 Default: Yellow with Multi-Colored CSS Diamonds) */}
          <div className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">Strengths &amp; Advocacy</h2>
            
            <ImageWithFallback 
              src="/images/fasd/fasd-living-strengths-1.webp"
              alt="Visual demonstrating resilience, creativity, and self-advocacy"
              className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#ffd166]"
            />
            
            <p className="text-sm text-slate-700 leading-relaxed text-center mb-8 max-w-3xl mx-auto">
              Alongside real neurological hurdles, individuals with FASD bring remarkable character strengths and talents that form the foundation for a fulfilling, self-determined life.
            </p>

            <div className="bg-white p-6 rounded-xl shadow-sm border border-[#ffd166]/60 max-w-4xl mx-auto mb-6">
              <div className="grid md:grid-cols-2 gap-5">
                <div className="flex items-start gap-3">
                  <div className="w-2.5 h-2.5 rotate-45 bg-[#0c264d] mt-1.5 shrink-0"></div>
                  <div>
                    <h3 className="text-[#0c264d] font-bold text-sm mb-1">Creativity</h3>
                    <p className="text-xs text-slate-700 leading-relaxed">
                      Many individuals shine in visual arts, music, athletics, and hands-on mechanical or creative problem-solving.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-2.5 h-2.5 rotate-45 bg-[#2abcd4] mt-1.5 shrink-0"></div>
                  <div>
                    <h3 className="text-[#0c264d] font-bold text-sm mb-1">Profound Persistence</h3>
                    <p className="text-xs text-slate-700 leading-relaxed">
                      A remarkable determination to keep showing up and pushing forward even when everyday environments are not designed for their brain.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-2.5 h-2.5 rotate-45 bg-[#ffd166] mt-1.5 shrink-0"></div>
                  <div>
                    <h3 className="text-[#0c264d] font-bold text-sm mb-1">Deep Empathy</h3>
                    <p className="text-xs text-slate-700 leading-relaxed">
                      Genuine warmth, sensitivity to others' feelings, and fierce loyalty toward friends, family, and animals.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-2.5 h-2.5 rotate-45 bg-[#576d8e] mt-1.5 shrink-0"></div>
                  <div>
                    <h3 className="text-[#0c264d] font-bold text-sm mb-1">Verbal Engagement</h3>
                    <p className="text-xs text-slate-700 leading-relaxed">
                      Many are engaging storytellers and enthusiastic conversationalists who thrive in interactive, welcoming settings.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white border-l-4 border-[#2abcd4] p-5 rounded-r-xl shadow-sm max-w-4xl mx-auto">
              <h3 className="text-[#0c264d] font-bold text-sm mb-2 flex items-center gap-2">
                <MessageSquare className="w-4 h-4 text-[#0A9DC4]" /> 
                The Power of Self-Advocacy
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                Self-advocacy means learning to name one's processing needs with confidence. Simple scripts like <em>"My brain needs a few extra seconds to process that"</em> or <em>"Could you put those steps in writing for me?"</em> are practical tools for everyday independence.
              </p>
            </div>
          </div>

          {/* Secondary Card (Cyan with Horizontal Side-Badge Multi-Color Double Rings) */}
          <div className="bg-[#2abcd4]/20 border-2 border-[#2abcd4] rounded-xl p-6 shadow-sm">
            <h2 className="text-[#0c264d] font-bold mb-4 text-2xl text-center">Mental Health &amp; Resilience</h2>
            
            <p className="text-sm text-slate-700 leading-relaxed text-center mb-8 max-w-3xl mx-auto">
              Anxiety and depression are common in FASD, often stemming from the chronic stress of navigating environments that expect neurotypical executive functioning without offering accommodations.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-4xl mx-auto">
              <div className="bg-white p-5 rounded-xl shadow-sm border border-[#2abcd4]/40 flex items-start gap-4 relative overflow-hidden">
                <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#576d8e] opacity-60"></div>
                <div className="w-12 h-12 rounded-full bg-[#576d8e] text-white flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166] mt-1 ml-1">
                  <Anchor className="w-6 h-6" />
                </div>
                <div className="pr-4">
                  <h3 className="text-[#0c264d] font-bold text-sm mb-1">Building the Scaffold</h3>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    Resilience grows through a reliable support team—family, trusted friends, and FASD-informed therapists who adapt strategies to fit the person rather than forcing rigid compliance.
                  </p>
                </div>
              </div>

              <div className="bg-white p-5 rounded-xl shadow-sm border border-[#2abcd4]/40 flex items-start gap-4 relative overflow-hidden">
                <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d] opacity-60"></div>
                <div className="w-12 h-12 rounded-full bg-[#0c264d] text-[#ffd166] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#2abcd4] mt-1 ml-1">
                  <Heart className="w-6 h-6" />
                </div>
                <div className="pr-4">
                  <h3 className="text-[#0c264d] font-bold text-sm mb-1">Self-Compassion</h3>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    Long-term resilience is anchored in self-compassion—recognizing that neurological differences are not personal failings, and celebrating everyday wins and strengths.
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
            <div>
              <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
                Background Sources
              </h4>
              <ul className="list-none text-xs space-y-3 text-slate-600 leading-relaxed p-0 m-0 break-words" style={{ textIndent: 0 }}>
                <li>Brown, J., et al. (2018). Living with FASD: A qualitative study of the experiences of young adults. <i>Global Journal of Health Science</i>.</li>
                <li>Coggins, T. E., et al. (2007). Examining the social communicative abilities of school-age children with FASD. <i>Topics in Language Disorders</i>.</li>
                <li>NOFASD Australia. (2020). <i>Self-Advocacy for Individuals with FASD</i>.</li>
                <li>O'Connor, M. J., &amp; Paley, B. (2009). Psychiatric conditions associated with prenatal alcohol exposure. <i>Developmental Disabilities Research Reviews</i>.</li>
                <li>Olson, H. C., et al. (2009). "Family matters:" FASD and the family. <i>Developmental Disabilities Research Reviews</i>.</li>
                <li>Petrenko, C. L. (2015). Positive psychopathology: Building resilience in individuals with FASD. <i>Psychology in the Schools</i>.</li>
              </ul>
            </div>
          </div>
        </div>
      )}

    </article>
  );
}