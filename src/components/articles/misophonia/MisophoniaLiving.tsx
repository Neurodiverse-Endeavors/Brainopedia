import { useSearchParams } from 'react-router-dom';
import { ImageWithFallback } from '../../figma/ImageWithFallback';
import {
  Brain,
  Heart,
  ShieldCheck,
  Users,
  MessageCircle,
  VolumeX,
  Headphones,
  BatteryCharging,
} from 'lucide-react';

interface MisophoniaLivingProps {
  setCurrentArticle?: (article: string) => void;
  initialTab?: string;
}

export function MisophoniaLiving({ setCurrentArticle, initialTab }: MisophoniaLivingProps) {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeTab = searchParams.get('tab') || initialTab || 'mindset';

  const handleTabChange = (newTab: string) => {
    setSearchParams({ tab: newTab });
  };

  return (
    <article className="max-w-6xl mx-auto font-spartan animate-in fade-in duration-300 w-full min-w-0">
      {/* HEADER */}
      <div className="pb-6 border-b-4 border-[#0c264d] mb-10 mt-6 flex flex-col md:flex-row md:items-start justify-between gap-6">
        <h1 className="text-3xl text-[#0c264d] font-normal">
          Living with Misophonia
        </h1>

        <button
          onClick={() => setCurrentArticle?.('misophonia')}
          className="bg-[#ffd166] hover:bg-[#0c264d] text-[#0c264d] hover:text-white font-normal py-3 px-6 rounded-lg transition-colors duration-200 flex items-center gap-2 whitespace-nowrap shrink-0 shadow-sm"
        >
          <span className="text-xl">←</span>
          All About Misophonia
        </button>
      </div>

      {/* TAB NAVIGATION */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-8 clear-both">
        <button
          onClick={() => handleTabChange('mindset')}
          className={`px-6 py-3 rounded-md transition-colors font-normal text-sm shadow-sm ${
            activeTab === 'mindset'
              ? 'bg-[#0A9DC4] text-white'
              : 'bg-[#ffd166] text-[#0c264d] hover:bg-[#0c264d] hover:text-white'
          }`}
        >
          Self-Compassion & Mindset
        </button>
        <button
          onClick={() => handleTabChange('social')}
          className={`px-6 py-3 rounded-md transition-colors font-normal text-sm shadow-sm ${
            activeTab === 'social'
              ? 'bg-[#0A9DC4] text-white'
              : 'bg-[#ffd166] text-[#0c264d] hover:bg-[#0c264d] hover:text-white'
          }`}
        >
          Social & Advocacy
        </button>
        <button
          onClick={() => handleTabChange('strategies')}
          className={`px-6 py-3 rounded-md transition-colors font-normal text-sm shadow-sm ${
            activeTab === 'strategies'
              ? 'bg-[#0A9DC4] text-white'
              : 'bg-[#ffd166] text-[#0c264d] hover:bg-[#0c264d] hover:text-white'
          }`}
        >
          Daily Strategies
        </button>
      </div>

      {/* ==========================================
          TAB 1: MINDSET (Cyan #2abcd4 + Navy #0c264d)
      ========================================== */}
      {activeTab === 'mindset' && (
        <div className="space-y-8 animate-fadeIn">
          <p className="text-sm text-slate-700 leading-relaxed">
            Living with misophonia requires constant, exhausting navigation of the auditory environment. While it can be a deeply isolating condition, building a self-affirming perspective and a practical toolkit allows many individuals to lead rich, connected lives.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup>
          </p>

          {/* Self-Compassion Card (Cyan) */}
          <div className="bg-[#2abcd4]/20 border-2 border-[#2abcd4] rounded-xl p-6 shadow-sm flow-root">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              Self-Compassion & Reframing
            </h2>

            <ImageWithFallback
              src="/images/misophonia/misophonia-living-mindset.webp"
              alt="Person reflecting in deep self-compassion, with vibrant, neural-like colors visualising inner thought"
              className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#2abcd4]"
            />

            <p className="text-sm text-slate-700 leading-relaxed text-center mb-8 max-w-3xl mx-auto">
              The most significant internal hurdle in misophonia is often the shame that follows an intense reaction. Living well involves reframing how you view your own nervous system:
            </p>

            <div className="space-y-4 max-w-4xl mx-auto">
              {/* Standard Badge (Navy + Cyan) */}
              <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
                <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
                <div className="w-12 h-12 rounded-full bg-[#0c264d] text-[#2abcd4] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#2abcd4]">
                  <Brain className="w-6 h-6" />
                </div>
                <div className="pr-2">
                  <h3 className="text-[#0c264d] font-bold text-sm mb-1">
                    "It's My Brain, Not My Character"
                  </h3>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    Recognize that the intense rage or disgust is a neurological "glitch" in the brain's salience network, not a reflection of your actual feelings toward a person.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup>
                  </p>
                </div>
              </div>

              {/* Inverted Twin Badge (Cyan + Navy) */}
              <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
                <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]"></div>
                <div className="w-12 h-12 rounded-full bg-[#2abcd4] text-[#0c264d] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0c264d]">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <div className="pr-2">
                  <h3 className="text-[#0c264d] font-bold text-sm mb-1">
                    Accepting Limitations
                  </h3>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    Understand that on some days, your sensory tolerance will simply be lower due to stress or fatigue. It is completely acceptable to step away or prioritize a quiet environment without guilt.
                  </p>
                </div>
              </div>

              {/* Standard Badge (Navy + Cyan) */}
              <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
                <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
                <div className="w-12 h-12 rounded-full bg-[#0c264d] text-[#2abcd4] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#2abcd4]">
                  <Heart className="w-6 h-6" />
                </div>
                <div className="pr-2">
                  <h3 className="text-[#0c264d] font-bold text-sm mb-1">
                    Differentiating "Annoyance" from "Trigger"
                  </h3>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    Learn to identify the physical sensations that separate when a sound is merely annoying versus when it is actively triggering a severe "fight-or-flight" survival response.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* BOTTOM BACK BUTTON */}
          <div className="mt-8 mb-12 flex justify-end w-full clear-both">
            <button
              onClick={() => setCurrentArticle?.('misophonia')}
              className="bg-[#ffd166] hover:bg-[#0c264d] text-[#0c264d] hover:text-white font-normal py-3 px-6 rounded-lg transition-colors duration-200 flex items-center gap-2 whitespace-nowrap shrink-0 shadow-sm"
            >
              <span className="text-xl">←</span>
              All About Misophonia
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
              <div className="text-xs space-y-3 text-slate-600 leading-relaxed" style={{ textIndent: 0 }}>
                <p>1. Rouw, R., & Erfanian, M. (2018). A large-scale study of misophonia. <i>Journal of Clinical Psychology</i>.</p>
                <p>2. Kumar, S., et al. (2017). The brain basis for misophonia. <i>Current Biology</i>.</p>
              </div>
            </div>

            {/* BACKGROUND SOURCES: CYAN */}
            <div>
              <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
                Background Sources
              </h4>
              <ul className="list-none text-xs space-y-3 text-slate-600 leading-relaxed p-0 m-0" style={{ textIndent: 0 }}>
                <li>Germer, C. K. (2009). <i>The Mindful Path to Self-Compassion</i>. Guilford Press.</li>
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* ==========================================
          TAB 2: SOCIAL & ADVOCACY (Navy #0c264d + Gold #ffd166)
      ========================================== */}
      {activeTab === 'social' && (
        <div className="space-y-8 animate-fadeIn">
          {/* Social Navigation Card (Gold) */}
          <div className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              Social Navigation
            </h2>

            <ImageWithFallback
              src="/images/misophonia/misophonia-living-social.webp"
              alt="Artistic representation of people conversing in a shared environment, showcasing vibrant social connectivity"
              className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#ffd166]"
            />

            <p className="text-sm text-slate-700 leading-relaxed text-center mb-8 max-w-3xl mx-auto">
              Socializing with misophonia requires proactive planning and clear, unapologetic communication to protect your nervous system from unexpected triggers.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup>
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-5xl mx-auto">
              {/* Standard Badge (Navy + Gold) */}
              <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
                <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
                <div className="w-12 h-12 rounded-full bg-[#0c264d] text-[#ffd166] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166]">
                  <Users className="w-6 h-6" />
                </div>
                <div className="pr-2">
                  <h3 className="text-[#0c264d] font-bold text-sm mb-1">
                    The "Dine-and-Dash" Alternative
                  </h3>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    Choose social activities that don't center around food, or eat a meal beforehand so you can focus on the conversation rather than the terrifying anticipation of chewing noises.
                  </p>
                </div>
              </div>

              {/* Inverted Twin Badge (Gold + Navy) */}
              <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
                <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
                <div className="w-12 h-12 rounded-full bg-[#ffd166] text-[#0c264d] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0c264d]">
                  <MessageCircle className="w-6 h-6" />
                </div>
                <div className="pr-2">
                  <h3 className="text-[#0c264d] font-bold text-sm mb-1">
                    Transparent Communication
                  </h3>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    Tell friends upfront: "I have a sensory condition that makes certain sounds very physically distressing; I might need to step away or use headphones sometimes."
                  </p>
                </div>
              </div>

              {/* Standard Badge (Navy + Gold) */}
              <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm md:col-span-2 max-w-2xl mx-auto w-full relative overflow-hidden">
                <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
                <div className="w-12 h-12 rounded-full bg-[#0c264d] text-[#ffd166] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166]">
                  <Heart className="w-6 h-6" />
                </div>
                <div className="pr-2">
                  <h3 className="text-[#0c264d] font-bold text-sm mb-1">
                    Identifying "Safe" People
                  </h3>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    Prioritize relationships with individuals who understand your neurological boundaries and do not take it personally when you need to abruptly leave a triggering situation.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Advocacy Card (Navy Outer Card — Icon-Free 3D Accent) */}
          <div className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root">
            <h2 className="text-[#0c264d] font-bold mb-4 text-2xl text-center">
              The Power of Advocacy
            </h2>
            <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden max-w-3xl mx-auto">
              <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
              <div className="pl-2">
                <p className="text-sm text-slate-700 leading-relaxed text-center">
                  Connecting with dedicated organizations like the <strong>Misophonia Association</strong> or <strong>soquiet.org</strong> provides invaluable resources and a profound sense of community. Actively advocating for misophonia awareness helps dismantle the stigma and the exhausting "invisible" nature of the condition.
                </p>
              </div>
            </div>
          </div>

          {/* BOTTOM BACK BUTTON */}
          <div className="mt-8 mb-12 flex justify-end w-full clear-both">
            <button
              onClick={() => setCurrentArticle?.('misophonia')}
              className="bg-[#ffd166] hover:bg-[#0c264d] text-[#0c264d] hover:text-white font-normal py-3 px-6 rounded-lg transition-colors duration-200 flex items-center gap-2 whitespace-nowrap shrink-0 shadow-sm"
            >
              <span className="text-xl">←</span>
              All About Misophonia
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
              <div className="text-xs space-y-3 text-slate-600 leading-relaxed" style={{ textIndent: 0 }}>
                <p>1. Edelstein, M., et al. (2013). Misophonia: Physiological investigations and case descriptions. <i>Frontiers in Human Neuroscience</i>.</p>
              </div>
            </div>

            {/* BACKGROUND SOURCES: CYAN */}
            <div>
              <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
                Background Sources
              </h4>
              <ul className="list-none text-xs space-y-3 text-slate-600 leading-relaxed p-0 m-0" style={{ textIndent: 0 }}>
                <li>Resources provided by soquiet.org and the Misophonia Association on peer support, communication boundary mapping, and public advocacy.</li>
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* ==========================================
          TAB 3: DAILY STRATEGIES (Gold #ffd166 + Canva Slate #576d8e)
      ========================================== */}
      {activeTab === 'strategies' && (
        <div className="space-y-8 animate-fadeIn">
          {/* Layered Approach Card (Canva Slate) */}
          <div className="bg-[#576d8e]/20 border-2 border-[#576d8e] rounded-xl p-6 shadow-sm flow-root">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              Daily Strategy: The Layered Approach
            </h2>

            <ImageWithFallback
              src="/images/misophonia/misophonia-living-strategies.webp"
              alt="Detailed visualization of headphones and barrier strategies to manage triggers, showcasing a protective sensory response"
              className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#576d8e]"
            />

            <p className="text-sm text-slate-700 leading-relaxed text-center mb-8 max-w-3xl mx-auto">
              Many successful individuals use multiple, overlapping layers of auditory protection to maintain their focus and prevent panic in public or shared spaces.
            </p>
<div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
              {/* Standard Badge (Navy + Cyan) */}
              <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
                <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
                <div className="w-12 h-12 rounded-full bg-[#0c264d] text-[#2abcd4] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#2abcd4]">
                  <VolumeX className="w-6 h-6" />
                </div>
                <div className="pr-2">
                  <h3 className="text-[#0c264d] font-bold text-sm mb-1">
                    Passive Protection
                  </h3>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    Using high-fidelity earplugs (like Loop or Flare Audio) that slightly lower the overall decibel volume and soften sharp frequencies without completely blocking out human speech.
                  </p>
                </div>
              </div>

              {/* Inverted Twin Badge (Cyan + Navy) */}
              <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
                <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]"></div>
                <div className="w-12 h-12 rounded-full bg-[#2abcd4] text-[#0c264d] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0c264d]">
                  <Headphones className="w-6 h-6" />
                </div>
                <div className="pr-2">
                  <h3 className="text-[#0c264d] font-bold text-sm mb-1">
                    Active Protection
                  </h3>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    Deploying premium active noise-canceling (ANC) headphones, usually paired with a favorite highly predictable playlist, white noise, or heavy brown noise to entirely mask the environment.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Quiet Reserve Card (Gold) */}
          <div className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
            <div className="flex flex-col items-center mb-4">
              <div className="w-12 h-12 rounded-full bg-[#0c264d] text-[#2abcd4] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#2abcd4] mb-3">
                <BatteryCharging className="w-6 h-6" />
              </div>
              <h2 className="text-[#0c264d] font-bold text-2xl text-center">
                Building a "Quiet Reserve"
              </h2>
            </div>
            <p className="text-sm text-slate-700 leading-relaxed text-center max-w-3xl mx-auto">
              Living with misophonia is mentally and physically exhausting because the brain's salience network is constantly scanning the environment for threats. Creating a "quiet reserve"—dedicated, scheduled times of the day with absolutely zero trigger sounds—is essential for lowering the nervous system's baseline irritability and preventing burnout.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup>
            </p>
          </div>

          {/* BOTTOM BACK BUTTON */}
          <div className="mt-8 mb-12 flex justify-end w-full clear-both">
            <button
              onClick={() => setCurrentArticle?.('misophonia')}
              className="bg-[#ffd166] hover:bg-[#0c264d] text-[#0c264d] hover:text-white font-normal py-3 px-6 rounded-lg transition-colors duration-200 flex items-center gap-2 whitespace-nowrap shrink-0 shadow-sm"
            >
              <span className="text-xl">←</span>
              All About Misophonia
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
              <div className="text-xs space-y-3 text-slate-600 leading-relaxed" style={{ textIndent: 0 }}>
                <p>1. Potgieter, I., et al. (2019). Misophonia: A scoping review of research. <i>Journal of Clinical Psychology</i>.</p>
              </div>
            </div>

            {/* BACKGROUND SOURCES: CYAN */}
            <div>
              <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
                Background Sources
              </h4>
              <ul className="list-none text-xs space-y-3 text-slate-600 leading-relaxed p-0 m-0" style={{ textIndent: 0 }}>
                <li>Schröder, A., et al. (2013). Misophonia: Diagnostic criteria for a new psychiatric disorder. <i>PLOS ONE</i>.</li>
                <li>Brout, J. J. (2018). <i>The Misophonia Provider Network</i>.</li>
              </ul>
            </div>
          </div>
        </div>
      )}
    </article>
  );
}