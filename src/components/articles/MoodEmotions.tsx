import { useSearchParams } from 'react-router-dom';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import {
  BatteryLow,
  Sparkles,
  HeartHandshake,
  Sun,
  Zap,
  Compass,
  Activity,
  ShieldCheck
} from 'lucide-react';

interface MoodEmotionsProps {
  setCurrentArticle?: (article: string) => void;
  initialTab?: string;
}

export function MoodEmotions({ setCurrentArticle, initialTab }: MoodEmotionsProps) {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeTab = searchParams.get('tab') || initialTab || 'depression';

  const handleTabChange = (newTab: string) => {
    setSearchParams({ tab: newTab });
  };

  return (
    <article className="space-y-6 text-[#0c264d] font-spartan max-w-full w-full min-w-0 animate-in fade-in duration-300">
      
      {/* HEADER */}
      <div className="pb-6 border-b-4 border-[#0c264d] mb-10 mt-6 flex flex-col md:flex-row md:items-start justify-between gap-6">
        <h1 className="text-3xl text-[#0c264d] font-normal">
          Mood &amp; Emotions Crossovers
        </h1>

        <button 
          onClick={() => setCurrentArticle?.('home')}
          className="bg-[#ffd166] hover:bg-[#0c264d] text-[#0c264d] hover:text-white font-normal py-3 px-6 rounded-lg transition-colors duration-200 flex items-center gap-2 whitespace-nowrap shrink-0 shadow-sm"
        >
          <span className="text-xl">←</span>
          Back to Home
        </button>
      </div>

      {/* TAB NAVIGATION */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-8 clear-both">
        <button
          onClick={() => handleTabChange('depression')}
          className={`px-4 py-3 rounded-md transition-colors font-normal text-sm shadow-sm ${
            activeTab === 'depression'
              ? 'bg-[#0A9DC4] text-white'
              : 'bg-[#ffd166] text-[#0c264d] hover:bg-[#0c264d] hover:text-white'
          }`}
        >
          Depression
        </button>
        <button
          onClick={() => handleTabChange('rsd')}
          className={`px-4 py-3 rounded-md transition-colors font-normal text-sm shadow-sm ${
            activeTab === 'rsd'
              ? 'bg-[#0A9DC4] text-white'
              : 'bg-[#ffd166] text-[#0c264d] hover:bg-[#0c264d] hover:text-white'
          }`}
        >
          Rejection Sensitive Dysphoria
        </button>
        <button
          onClick={() => handleTabChange('bipolar')}
          className={`px-4 py-3 rounded-md transition-colors font-normal text-sm shadow-sm ${
            activeTab === 'bipolar'
              ? 'bg-[#0A9DC4] text-white'
              : 'bg-[#ffd166] text-[#0c264d] hover:bg-[#0c264d] hover:text-white'
          }`}
        >
          Bipolar Disorder
        </button>
        <button
          onClick={() => handleTabChange('dysregulation')}
          className={`px-4 py-3 rounded-md transition-colors font-normal text-sm shadow-sm ${
            activeTab === 'dysregulation'
              ? 'bg-[#0A9DC4] text-white'
              : 'bg-[#ffd166] text-[#0c264d] hover:bg-[#0c264d] hover:text-white'
          }`}
        >
          Dysregulation
        </button>
      </div>

      {/* ==========================================
          TAB 1: DEPRESSION (CYAN + YELLOW)
      ========================================== */}
      {activeTab === 'depression' && (
        <div className="space-y-8 animate-fadeIn">
          
          {/* Shared Intro Graphic */}
          <div className="w-full mb-6">
            <ImageWithFallback 
              src="/images/mental-health/all-about-mood-emotions.webp"
              alt="All About Mood & Emotions"
              className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#2abcd4]"
            />
            <div className="max-w-3xl mx-auto text-center">
              <p className="text-slate-700 leading-relaxed text-sm">
                Depression in neurodivergent individuals is frequently a secondary reaction to chronic burnout, systemic lack of support, and the lifelong exhaustion of masking natural traits. Recognizing this environmental root cause is essential, as treating the depression without accommodating the underlying neurodivergence often leads to therapeutic failure.
              </p>
            </div>
          </div>

          {/* Primary Card: The Masking Toll Card (Cyan + Multi-Color Rounded Squares) */}
          <div className="bg-[#2abcd4]/20 border-2 border-[#2abcd4] rounded-xl p-6 shadow-sm">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              The Toll of Masking
            </h2>
            
            <ImageWithFallback 
              src="/images/mental-health/mood-depression-masking.webp"
              alt="Visual representation of the emotional toll of masking"
              className="block mx-auto w-64 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#2abcd4]"
            />

            <div className="mb-8 max-w-3xl mx-auto text-center">
              <p className="text-sm text-slate-700 leading-relaxed">
                For many autistic (∞) and ADHD individuals, existing in neurotypical spaces requires actively suppressing who they are to appear "normal" and avoid rejection. Over time, this chronic suppression erodes self-esteem and leads to a profound sense of isolation, which can catalyze depressive episodes.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-4xl mx-auto">
              <div className="bg-white p-5 rounded-xl shadow-sm border border-[#2abcd4]/40 flex flex-col items-center text-center">
                <div className="w-12 h-12 rounded-lg bg-[#0c264d] text-[#ffd166] flex items-center justify-center shrink-0 shadow-sm mb-3">
                  <BatteryLow className="w-6 h-6" />
                </div>
                <h3 className="text-[#0c264d] font-bold mb-3 text-sm w-full border-b border-[#2abcd4]/20 pb-2">
                  The Exhaustion Cycle
                </h3>
                <div className="space-y-2.5 text-left w-full">
                  <div className="flex items-start gap-3">
                    <div className="w-2.5 h-2.5 rounded-full bg-[#0c264d] mt-1.5 shrink-0"></div>
                    <p className="text-xs text-slate-700 leading-relaxed"><strong>Sensory depression:</strong> Lethargy and flat affect caused by sensory overload shutting the nervous system down.</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-2.5 h-2.5 rounded-full bg-[#ffd166] mt-1.5 shrink-0"></div>
                    <p className="text-xs text-slate-700 leading-relaxed"><strong>Social isolation:</strong> Withdrawing from peers not from a lack of desire to connect, but because masking is physically draining.</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-2.5 h-2.5 rounded-full bg-[#576d8e] mt-1.5 shrink-0"></div>
                    <p className="text-xs text-slate-700 leading-relaxed"><strong>Loss of identity:</strong> Masking for so long that the individual loses touch with their genuine interests and needs.</p>
                  </div>
                </div>
              </div>

              <div className="bg-white p-5 rounded-xl shadow-sm border border-[#2abcd4]/40 flex flex-col items-center text-center">
                <div className="w-12 h-12 rounded-lg bg-[#576d8e] text-white flex items-center justify-center shrink-0 shadow-sm mb-3">
                  <Sparkles className="w-6 h-6" />
                </div>
                <h3 className="text-[#0c264d] font-bold mb-3 text-sm w-full border-b border-[#2abcd4]/20 pb-2">
                  Atypical Presentation
                </h3>
                <div className="space-y-2.5 text-left w-full">
                  <div className="flex items-start gap-3">
                    <div className="w-2.5 h-2.5 rounded-full bg-[#2abcd4] mt-1.5 shrink-0"></div>
                    <p className="text-xs text-slate-700 leading-relaxed"><strong>Skill regression:</strong> A sudden loss of previously reliable executive functioning skills rather than classic "sadness" alone.</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-2.5 h-2.5 rounded-full bg-[#0c264d] mt-1.5 shrink-0"></div>
                    <p className="text-xs text-slate-700 leading-relaxed"><strong>Increased stimming:</strong> A sharp rise in repetitive self-regulatory movement as the nervous system works to self-soothe.</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-2.5 h-2.5 rounded-full bg-[#ffd166] mt-1.5 shrink-0"></div>
                    <p className="text-xs text-slate-700 leading-relaxed"><strong>Alexithymia:</strong> Difficulty naming internal low mood, presenting instead as physical exhaustion or heightened irritability.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Secondary Card: Affirming Support Card (Yellow + Multi-Color Double Rings) */}
          <div className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              Affirming Support Strategies
            </h2>
            
            <ImageWithFallback 
              src="/images/mental-health/mood-depression-support.webp"
              alt="Therapist providing neuro-affirming care"
              className="block mx-auto w-80 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#ffd166]"
            />

            <div className="mb-8 max-w-3xl mx-auto text-center">
              <p className="text-sm text-slate-700 leading-relaxed">
                Standard Cognitive Behavioral Therapy (CBT) can unintentionally invalidate neurodivergent individuals if it treats accurate reactions to an unaccommodating environment as "cognitive distortions."<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup> Affirming care shifts focus toward environmental accommodation and burnout recovery.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-4xl mx-auto">
              <div className="bg-white p-5 rounded-xl shadow-sm border border-[#ffd166]/60 flex flex-col items-center text-center">
                <div className="w-12 h-12 rounded-full bg-[#0c264d] text-[#ffd166] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#2abcd4] mb-3">
                  <HeartHandshake className="w-6 h-6" />
                </div>
                <h3 className="text-[#0c264d] font-bold mb-2 text-sm w-full border-b border-[#ffd166]/50 pb-2">
                  Therapeutic Shifts
                </h3>
                <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 text-left">
                  <li><strong>Neuro-affirming therapy:</strong> Working with clinicians who recognize that autism (∞) or ADHD are not defects, and prioritize practical accommodations.</li>
                  <li><strong>Special interest engagement:</strong> Using deep passions as a restorative bridge back to energy and joy rather than framing them as "obsessions."</li>
                </ul>
              </div>

              <div className="bg-white p-5 rounded-xl shadow-sm border border-[#ffd166]/60 flex flex-col items-center text-center">
                <div className="w-12 h-12 rounded-full bg-[#576d8e] text-white flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166] mb-3">
                  <Sun className="w-6 h-6" />
                </div>
                <h3 className="text-[#0c264d] font-bold mb-2 text-sm w-full border-b border-[#ffd166]/50 pb-2">
                  Environmental Rest
                </h3>
                <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 text-left">
                  <li><strong>Radical downtime:</strong> Scheduling protected, low-demand rest periods with zero social or sensory expectations.</li>
                  <li><strong>Reducing load:</strong> Temporarily scaling back non-essential academic, workplace, or household demands so the nervous system can recover.</li>
                </ul>
              </div>
            </div>
          </div>

          {/* BOTTOM BACK BUTTON */}
          <div className="mt-8 mb-12 flex justify-end w-full">
            <button 
              onClick={() => setCurrentArticle?.('home')}
              className="bg-[#ffd166] hover:bg-[#0c264d] text-[#0c264d] hover:text-white font-normal py-3 px-6 rounded-lg transition-colors duration-200 flex items-center gap-2 whitespace-nowrap shrink-0 shadow-sm"
            >
              <span className="text-xl">←</span>
              Back to Home
            </button>
          </div>

          {/* TAB 1 REFERENCES */}
          <div className="clear-both mt-16 font-spartan">
            <h3 className="font-bold mb-5 text-xl text-[#0c264d]">References</h3>

            <div className="mb-6">
              <h4 className="text-sm uppercase tracking-wider text-[#10b981] font-bold mb-3 border-b border-[#10b981] border-opacity-20 pb-1">
                Cited Studies &amp; Statistics
              </h4>
              <div className="text-xs space-y-3 text-slate-600 leading-relaxed break-words" style={{ textIndent: 0 }}>
                <p>1. Spain, D., Sin, J., Linder, K. B., McMahon, J., &amp; Happé, F. (2018). Social anxiety in autism spectrum disorder: A systematic review. <i>Research in Autism Spectrum Disorders</i>.</p>
              </div>
            </div>

            <div>
              <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
                Background Sources
              </h4>
              <ul className="list-none text-xs space-y-3 text-slate-600 leading-relaxed p-0 m-0 break-words" style={{ textIndent: 0 }}>
                <li>Cage, E., Di Monaco, J., &amp; Newell, V. (2018). Experiences of autism acceptance and mental health in autistic adults. <i>Journal of Autism and Developmental Disorders</i>.</li>
                <li>Hirvikoski, T., et al. (2016). Premature mortality in autism spectrum disorder. <i>The British Journal of Psychiatry</i>.</li>
                <li>Raymaker, D. M., et al. (2020). "Having all of your internal resources exhausted beyond measure and being left with no clean-up crew": Defining autistic burnout. <i>Autism in Adulthood</i>.</li>
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* ==========================================
          TAB 2: RSD (NAVY + CYAN)
      ========================================== */}
      {activeTab === 'rsd' && (
        <div className="space-y-8 animate-fadeIn">

          {/* Shared Intro Graphic */}
          <div className="w-full mb-6">
            <ImageWithFallback 
              src="/images/mental-health/all-about-mood-emotions.webp"
              alt="All About Mood & Emotions"
              className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#0c264d]"
            />
            <div className="max-w-3xl mx-auto text-center">
              <p className="text-slate-700 leading-relaxed text-sm">
                Rejection Sensitive Dysphoria (RSD) is characterized by intense emotional pain triggered by the perception of being rejected, teased, or criticized by important people in one's life.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup> While not a standalone DSM-5-TR diagnosis, it is a widely recognized, visceral experience for many individuals with ADHD and autism (∞).
              </p>
            </div>
          </div>

          {/* Primary Card: The Neurological Impact Card (Navy + 3D Accent Stripes, No Icons/Bullets) */}
          <div className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              The Neurological Impact
            </h2>
            
            <ImageWithFallback
              src="/images/mental-health/mood-rsd-brain.webp"
              alt="Woman calming self in response to RSD response"
              className="block mx-auto w-full max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#0c264d]"
            />

            <div className="mb-8 max-w-3xl mx-auto text-center">
              <p className="text-sm text-slate-700 leading-relaxed">
                RSD is not a sign of weakness or fragility; it reflects fast-acting nervous-system threat processing in which perceived social rejection registers with intense physical urgency. Because executive emotion regulation networks take longer to brake the signal, even a minor perceived slight can flood the body before analytical thought catches up.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-4xl mx-auto">
              <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
                <div className="pl-2">
                  <h3 className="text-[#0c264d] font-bold text-sm mb-1 border-b border-gray-100 pb-1">
                    Sudden Physiological Onset
                  </h3>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    The emotional drop happens in seconds and often feels physical—described like a sharp blow to the chest, stomach drop, or sudden depletion of energy triggered by perceived disapproval.
                  </p>
                </div>
              </div>

              <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
                <div className="pl-2">
                  <h3 className="text-[#0c264d] font-bold text-sm mb-1 border-b border-gray-100 pb-1">
                    Internalized vs. Externalized Responses
                  </h3>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    Internalized RSD can trigger sudden withdrawal and self-criticism, while externalized RSD can surface as instant defensiveness—often followed over time by exhausting people-pleasing to avoid future criticism.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Secondary Card: Management Strategies Card (Cyan + Multi-Colored Diamonds) */}
          <div className="bg-[#2abcd4]/20 border-2 border-[#2abcd4] rounded-xl p-6 shadow-sm">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              Management Strategies
            </h2>
            
            {/* Centered Video with WebP Backup */}
            <div className="w-full mb-6">
              <div className="mx-auto w-96 max-w-full">
                <video 
                  poster="/images/mental-health/mood-rsd-management.webp"
                  className="w-full h-auto rounded-lg shadow-sm border border-[#2abcd4]"
                  autoPlay 
                  loop
                  muted 
                  playsInline
                  aria-label="Individual using grounding techniques"
                >
                  <source src="/images/mental-health/mood-rsd-management.mp4" type="video/mp4" />
                  <ImageWithFallback 
                    src="/images/mental-health/mood-rsd-management.webp"
                    alt="Individual using grounding techniques"
                    className="block mx-auto w-96 max-w-full h-auto rounded-lg shadow-sm border border-[#2abcd4]"
                  />
                </video>
              </div>
            </div>

            <div className="mb-8 max-w-3xl mx-auto text-center">
              <p className="text-sm text-slate-700 leading-relaxed">
                Because RSD spikes rapidly, logic-based reflection works best after the initial physiological wave settles. Effective support creates space between the trigger and the response so adrenaline can clear first.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-4xl mx-auto">
              <div className="bg-white p-5 rounded-xl shadow-sm border border-[#2abcd4]/40 space-y-3">
                <h3 className="text-[#0c264d] font-bold text-sm border-b border-[#2abcd4]/20 pb-2">
                  Cognitive &amp; Social Tools
                </h3>
                <div className="flex items-start gap-3">
                  <div className="w-2.5 h-2.5 rotate-45 bg-[#0c264d] mt-1.5 shrink-0"></div>
                  <p className="text-xs text-slate-700 leading-relaxed"><strong>Name it to tame it:</strong> Labeling the surge ("I'm having an RSD spike right now") separates identity from the temporary wave.</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2.5 h-2.5 rotate-45 bg-[#ffd166] mt-1.5 shrink-0"></div>
                  <p className="text-xs text-slate-700 leading-relaxed"><strong>The 24-hour pause:</strong> Waiting until the nervous system settles before replying to an ambiguous text or email.</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2.5 h-2.5 rotate-45 bg-[#2abcd4] mt-1.5 shrink-0"></div>
                  <p className="text-xs text-slate-700 leading-relaxed"><strong>Reality checks:</strong> Asking a trusted person directly, "Are you upset with me, or is my brain misreading tone?"</p>
                </div>
              </div>

              <div className="bg-white p-5 rounded-xl shadow-sm border border-[#2abcd4]/40 space-y-3">
                <h3 className="text-[#0c264d] font-bold text-sm border-b border-[#2abcd4]/20 pb-2">
                  Medical &amp; Somatic Supports
                </h3>
                <div className="flex items-start gap-3">
                  <div className="w-2.5 h-2.5 rotate-45 bg-[#576d8e] mt-1.5 shrink-0"></div>
                  <p className="text-xs text-slate-700 leading-relaxed"><strong>Alpha-2 agonists:</strong> Clinicians sometimes prescribe medications such as guanfacine or clonidine to soften baseline autonomic reactivity.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup></p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2.5 h-2.5 rotate-45 bg-[#0A9DC4] mt-1.5 shrink-0"></div>
                  <p className="text-xs text-slate-700 leading-relaxed"><strong>Somatic reset:</strong> Using cold water, temperature shifts, or brisk movement to help discharge acute adrenaline.</p>
                </div>
              </div>
            </div>
            
            <div className="w-full text-center mt-6">
              <button 
                onClick={() => setCurrentArticle?.('rsd-deep-dive')}
                className="mt-2 px-4 py-2 bg-[#ffd166] text-[#0c264d] rounded hover:bg-[#0c264d] hover:text-white transition-colors font-bold"
              >
                Read the Full RSD Deep-Dive (specific to ADHD) →
              </button>
            </div>
          </div>

          {/* BOTTOM BACK BUTTON */}
          <div className="mt-8 mb-12 flex justify-end w-full">
            <button 
              onClick={() => setCurrentArticle?.('home')}
              className="bg-[#ffd166] hover:bg-[#0c264d] text-[#0c264d] hover:text-white font-normal py-3 px-6 rounded-lg transition-colors duration-200 flex items-center gap-2 whitespace-nowrap shrink-0 shadow-sm"
            >
              <span className="text-xl">←</span>
              Back to Home
            </button>
          </div>

          {/* TAB 2 REFERENCES */}
          <div className="clear-both mt-16 font-spartan">
            <h3 className="font-bold mb-5 text-xl text-[#0c264d]">References</h3>

            <div className="mb-6">
              <h4 className="text-sm uppercase tracking-wider text-[#10b981] font-bold mb-3 border-b border-[#10b981] border-opacity-20 pb-1">
                Cited Studies &amp; Statistics
              </h4>
              <div className="text-xs space-y-3 text-slate-600 leading-relaxed break-words" style={{ textIndent: 0 }}>
                <p>1. Dodson, W. W. (2016). Emotional regulation and rejection sensitivity in ADHD. <i>Journal of Attention Disorders / Clinical Practice</i>.</p>
              </div>
            </div>

            <div>
              <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
                Background Sources
              </h4>
              <ul className="list-none text-xs space-y-3 text-slate-600 leading-relaxed p-0 m-0 break-words" style={{ textIndent: 0 }}>
                <li>Barkley, R. A. (2015). <i>Attention-Deficit Hyperactivity Disorder: A Handbook for Diagnosis and Treatment</i> (4th ed.). Guilford Press.</li>
                <li>Ginapp, C. M., et al. (2023). Dysregulated not deficit: A qualitative study on symptomatology of ADHD in young adults. <i>PLOS One</i>.</li>
                <li>Shaw, P., et al. (2014). Emotion dysregulation in attention deficit hyperactivity disorder. <i>The American Journal of Psychiatry</i>.</li>
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* ==========================================
          TAB 3: BIPOLAR DISORDER (YELLOW)
      ========================================== */}
      {activeTab === 'bipolar' && (
        <div className="space-y-8 animate-fadeIn">

          {/* Shared Intro Graphic */}
          <div className="w-full mb-6">
            <ImageWithFallback 
              src="/images/mental-health/all-about-mood-emotions.webp"
              alt="All About Mood & Emotions"
              className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#ffd166]"
            />
            <div className="max-w-3xl mx-auto text-center">
              <p className="text-slate-700 leading-relaxed text-sm">
                Bipolar Disorder involves distinct periods of sustained elevated mood and depressive episodes, which can sometimes look similar on the surface to neurodivergent hyperfocus and burnout cycles. Carefully distinguishing everyday situational reactivity from autonomous clinical mood episodes ensures accurate, effective care.
              </p>
            </div>
          </div>

          {/* Primary Card: Untangling the Overlap Card (Yellow + Multi-Color Double Rings) */}
          <div className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              Untangling the Overlap
            </h2>
            
            <ImageWithFallback 
              src="/images/mental-health/mood-bipolar-cycles.webp"
              alt="Chart distinguishing neurodivergent energy cycles from bipolar cycles"
              className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#ffd166]"
            />

            <div className="mb-8 max-w-3xl mx-auto text-center">
              <p className="text-sm text-slate-700 leading-relaxed">
                Neurodivergent individuals are sometimes misdiagnosed with Bipolar Disorder—or have true co-occurring Bipolar Disorder overlooked—because of overlapping shifts in energy and emotion.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup> Clinicians look closely at triggers and duration: neurodivergent shifts usually respond to immediate context and resolve within hours, whereas Bipolar episodes persist across days or weeks.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup>
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-4xl mx-auto">
              <div className="bg-white p-5 rounded-xl shadow-sm border border-[#ffd166]/60 flex flex-col items-center text-center">
                <div className="w-12 h-12 rounded-full bg-[#0c264d] text-[#ffd166] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#2abcd4] mb-3">
                  <Zap className="w-6 h-6" />
                </div>
                <h3 className="text-[#0c264d] font-bold mb-2 text-sm w-full border-b border-[#ffd166]/50 pb-2">
                  ADHD vs. Bipolar
                </h3>
                <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 text-left">
                  <li><strong>Hyperfocus vs. Mania:</strong> ADHD hyperfocus centers on an engaging interest, whereas mania involves a global shift in mood, grandiosity, and a markedly reduced need for sleep.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup></li>
                  <li><strong>Speed of shift:</strong> ADHD moods can shift several times in a single day around real-time events; Bipolar mood episodes unfold over multi-day or multi-week cycles.</li>
                </ul>
              </div>

              <div className="bg-white p-5 rounded-xl shadow-sm border border-[#ffd166]/60 flex flex-col items-center text-center">
                <div className="w-12 h-12 rounded-full bg-[#2abcd4] text-white flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0c264d] mb-3">
                  <Compass className="w-6 h-6" />
                </div>
                <h3 className="text-[#0c264d] font-bold mb-2 text-sm w-full border-b border-[#ffd166]/50 pb-2">
                  Autism (∞) vs. Bipolar
                </h3>
                <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 text-left">
                  <li><strong>Burnout vs. Depression:</strong> Autistic burnout stems directly from cumulative sensory and masking overload and responds first to rest and reduced demands.</li>
                  <li><strong>Contextual triggers:</strong> Autistic agitation is typically tied to sensory overwhelm or sudden routine disruption rather than an untethered manic state.</li>
                </ul>
              </div>
            </div>
          </div>

          {/* BOTTOM BACK BUTTON */}
          <div className="mt-8 mb-12 flex justify-end w-full">
            <button 
              onClick={() => setCurrentArticle?.('home')}
              className="bg-[#ffd166] hover:bg-[#0c264d] text-[#0c264d] hover:text-white font-normal py-3 px-6 rounded-lg transition-colors duration-200 flex items-center gap-2 whitespace-nowrap shrink-0 shadow-sm"
            >
              <span className="text-xl">←</span>
              Back to Home
            </button>
          </div>

          {/* TAB 3 REFERENCES */}
          <div className="clear-both mt-16 font-spartan">
            <h3 className="font-bold mb-5 text-xl text-[#0c264d]">References</h3>

            <div className="mb-6">
              <h4 className="text-sm uppercase tracking-wider text-[#10b981] font-bold mb-3 border-b border-[#10b981] border-opacity-20 pb-1">
                Cited Studies &amp; Statistics
              </h4>
              <div className="text-xs space-y-3 text-slate-600 leading-relaxed break-words" style={{ textIndent: 0 }}>
                <p>1. Schiweck, C., et al. (2021). Comorbidity of ADHD and adult bipolar disorder: A systematic review and meta-analysis. <i>Neuroscience &amp; Biobehavioral Reviews</i>.</p>
                <p>2. American Psychiatric Association. (2022). <i>Diagnostic and Statistical Manual of Mental Disorders</i> (5th ed., text rev.). American Psychiatric Publishing.</p>
              </div>
            </div>

            <div>
              <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
                Background Sources
              </h4>
              <ul className="list-none text-xs space-y-3 text-slate-600 leading-relaxed p-0 m-0 break-words" style={{ textIndent: 0 }}>
                <li>Skirrow, C., et al. (2012). Everyday emotional experience of adults with attention deficit hyperactivity disorder. <i>Journal of Affective Disorders</i>.</li>
                <li>Vannucchi, G., et al. (2014). Bipolar disorder in adults with Asperger's syndrome: A systematic review. <i>Journal of Affective Disorders</i>.</li>
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* ==========================================
          TAB 4: DYSREGULATION (NAVY + CYAN)
      ========================================== */}
      {activeTab === 'dysregulation' && (
        <div className="space-y-8 animate-fadeIn">

          {/* Shared Intro Graphic */}
          <div className="w-full mb-6">
            <ImageWithFallback 
              src="/images/mental-health/all-about-mood-emotions.webp"
              alt="All About Mood & Emotions"
              className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#0c264d]"
            />
            <div className="max-w-3xl mx-auto text-center">
              <p className="text-slate-700 leading-relaxed text-sm">
                Emotional dysregulation—difficulty modulating the speed, intensity, and recovery time of emotional responses—cuts across many neurodivergent profiles, from ADHD and autism (∞) to trauma and sensory processing differences. Understanding it as a nervous-system stress response shifts support from control to safety.
              </p>
            </div>
          </div>

          {/* Primary Card: Managing General Dysregulation (Navy + 3D Accent Stripes) */}
          <div className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              Managing General Dysregulation
            </h2>
            
            <ImageWithFallback 
              src="/images/mental-health/mood-dysregulation-tools.webp"
              alt="Tools for managing big emotions and dysregulation"
              className="block mx-auto w-full max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#0c264d]"
            />

            <div className="mb-8 max-w-3xl mx-auto text-center">
              <p className="text-sm text-slate-700 leading-relaxed">
                Validating intense emotions while offering structured physical and sensory outlets helps prevent overload from escalating into exhausting meltdowns or shutdowns.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-5xl mx-auto">
              <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
                <div className="pl-2">
                  <h3 className="text-[#0c264d] font-bold text-sm mb-2 border-b border-gray-100 pb-1">
                    Stabilization Techniques
                  </h3>
                  <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2">
                    <li><strong>Interoceptive awareness:</strong> Learning early bodily cues of rising stress (tight chest, warm face, clenched jaw) before reaching overload.</li>
                    <li><strong>Safe decompression spaces:</strong> Designating a low-sensory space where pacing, rocking, or quiet rest is welcomed without judgment.</li>
                    <li><strong>Co-regulation:</strong> A grounded, steady partner whose calm nervous system serves as an external anchor rather than matching rising panic.</li>
                  </ul>
                </div>
              </div>

              <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
                <div className="pl-2">
                  <h3 className="text-[#0c264d] font-bold text-sm mb-2 border-b border-gray-100 pb-1">
                    Hidden Physiological Triggers
                  </h3>
                  <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2">
                    <li><strong>Unmet bodily needs:</strong> Blood-sugar dips, dehydration, sleep debt, or unaddressed pain often surface as sudden emotional volatility before hunger or discomfort registers consciously.</li>
                    <li><strong>Sensory &amp; cognitive stacking:</strong> Background noise, bright lights, and rapid task-switching can push the nervous system past capacity.</li>
                    <li><strong>Communication bottlenecks:</strong> Losing easy access to spoken words under stress can heighten fight-or-flight urgency.</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Secondary Card: Co-Regulation & De-Escalation Card (Cyan + Rounded Squares) */}
          <div className="bg-[#2abcd4]/20 border-2 border-[#2abcd4] rounded-xl p-6 shadow-sm">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              Co-Regulation &amp; De-Escalation
            </h2>

            <div className="mb-8 max-w-3xl mx-auto text-center">
              <p className="text-sm text-slate-700 leading-relaxed">
                Because human nervous systems naturally mirror one another, neurodiversity-affirming de-escalation steps away from demands for instant compliance and lowers physiological threat until executive reasoning comes back online.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup>
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-6 max-w-5xl mx-auto">
              <div className="bg-white p-5 rounded-xl shadow-sm border border-[#2abcd4]/40 flex flex-col items-center text-center">
                <div className="w-12 h-12 rounded-lg bg-[#0c264d] text-[#ffd166] flex items-center justify-center shrink-0 shadow-sm mb-3">
                  <Activity className="w-6 h-6" />
                </div>
                <h3 className="text-[#0c264d] font-bold mb-3 text-sm w-full border-b border-[#2abcd4]/20 pb-2">
                  In the Moment
                </h3>
                <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 text-left">
                  <li><strong>Reduce verbal &amp; visual load:</strong> Keep phrases short, soften tone, relax posture, and pause complex problem-solving mid-crisis.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup></li>
                  <li><strong>Protect privacy:</strong> Stepping away from onlookers reduces shame and defensive escalation.</li>
                  <li><strong>Offer physical anchors:</strong> Provide dim lighting, cold water, deep pressure, or space for movement without forcing eye contact.</li>
                </ul>
              </div>

              <div className="bg-white p-5 rounded-xl shadow-sm border border-[#2abcd4]/40 flex flex-col items-center text-center">
                <div className="w-12 h-12 rounded-lg bg-[#576d8e] text-white flex items-center justify-center shrink-0 shadow-sm mb-3">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <h3 className="text-[#0c264d] font-bold mb-3 text-sm w-full border-b border-[#2abcd4]/20 pb-2">
                  After the Storm
                </h3>
                <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 text-left">
                  <li><strong>Allow recovery time:</strong> Adrenaline surges leave the body fatigued; build in quiet decompression before resuming demands.</li>
                  <li><strong>Repair without shame:</strong> Once regulated, explore triggers collaboratively rather than assigning blame.</li>
                  <li><strong>Support the supporter:</strong> Caregivers and partners benefit from rest and debriefing too so co-regulation stays sustainable.</li>
                </ul>
              </div>
            </div>

            {/* Clinical Context Callout */}
            <div className="bg-[#ffd166]/30 p-4 rounded-lg border border-[#0c264d]/20 max-w-4xl mx-auto mb-6">
              <p className="text-xs text-slate-700 leading-relaxed text-center">
                <strong>Clinical Context:</strong> Psychiatrist Daniel Stern introduced the concept of "affective attunement" in 1985 to describe non-verbal emotional resonance.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup> In neurodiversity-affirming care, steady, non-judgmental nervous-system presence helps anchor a dysregulated person back to safety.
              </p>
            </div>

            {/* Autism Dysregulation Guide Button */}
            <div className="flex justify-end w-full">
              <button 
                onClick={() => setCurrentArticle?.('autism-dysregulation')}
                className="mt-2 px-4 py-2 bg-[#ffd166] text-[#0c264d] rounded hover:bg-[#0c264d] hover:text-white transition-colors font-bold shadow-sm"
              >
                Autism (∞) Dysregulation Guide →
              </button>
            </div>
          </div>

          {/* BOTTOM BACK BUTTON */}
          <div className="mt-8 mb-12 flex justify-end w-full">
            <button 
              onClick={() => setCurrentArticle?.('home')}
              className="bg-[#ffd166] hover:bg-[#0c264d] text-[#0c264d] hover:text-white font-normal py-3 px-6 rounded-lg transition-colors duration-200 flex items-center gap-2 whitespace-nowrap shrink-0 shadow-sm"
            >
              <span className="text-xl">←</span>
              Back to Home
            </button>
          </div>

          {/* TAB 4 REFERENCES */}
          <div className="clear-both mt-16 font-spartan">
            <h3 className="font-bold mb-5 text-xl text-[#0c264d]">References</h3>

            <div className="mb-6">
              <h4 className="text-sm uppercase tracking-wider text-[#10b981] font-bold mb-3 border-b border-[#10b981] border-opacity-20 pb-1">
                Cited Studies &amp; Statistics
              </h4>
              <div className="text-xs space-y-3 text-slate-600 leading-relaxed break-words" style={{ textIndent: 0 }}>
                <p>1. Richmond, J. S., et al. (2012). Verbal de-escalation of the agitated patient: Consensus statement of the American Association for Emergency Psychiatry Project BETA De-escalation Workgroup. <i>Western Journal of Emergency Medicine</i>.</p>
                <p>2. Stern, D. N. (1985). <i>The Interpersonal World of the Infant: A View from Psychoanalysis and Developmental Psychology</i>. Basic Books.</p>
              </div>
            </div>

            <div>
              <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
                Background Sources
              </h4>
              <ul className="list-none text-xs space-y-3 text-slate-600 leading-relaxed p-0 m-0 break-words" style={{ textIndent: 0 }}>
                <li>Mazefsky, C. A., et al. (2013). The role of emotion regulation in autism spectrum disorder. <i>Journal of the American Academy of Child &amp; Adolescent Psychiatry</i>.</li>
                <li>Porges, S. W. (2011). <i>The Polyvagal Theory: Neurophysiological Foundations of Emotions, Attachment, Communication, and Self-Regulation</i>. W. W. Norton &amp; Company.</li>
                <li>Shaw, P., et al. (2014). Emotion dysregulation in attention deficit hyperactivity disorder. <i>The American Journal of Psychiatry</i>.</li>
              </ul>
            </div>
          </div>
        </div>
      )}

    </article>
  );
}