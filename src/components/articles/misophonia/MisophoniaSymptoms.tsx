import { useSearchParams } from 'react-router-dom';
import {
  Activity,
  AlertTriangle,
  BatteryLow,
  Crosshair,
  DoorOpen,
  Eye,
  Flame,
  Headphones,
  HeartPulse,
  Layers,
  Lock,
  ShieldOff,
} from 'lucide-react';
import { ImageWithFallback } from '../../figma/ImageWithFallback';

type TabId = 'emotions' | 'physical' | 'behavior';

interface MisophoniaSymptomsProps {
  setCurrentArticle?: (article: string) => void;
  initialTab?: TabId;
}

const tabs: { id: TabId; label: string }[] = [
  { id: 'emotions', label: 'Emotional Reactions' },
  { id: 'physical', label: 'Physiological Symptoms' },
  { id: 'behavior', label: 'Behavioral Impact' },
];

export function MisophoniaSymptoms({
  setCurrentArticle,
  initialTab = 'emotions',
}: MisophoniaSymptomsProps) {
  const [searchParams, setSearchParams] = useSearchParams();
  const rawTab = searchParams.get('tab');
  const activeTab: TabId =
    rawTab === 'emotions' || rawTab === 'physical' || rawTab === 'behavior'
      ? rawTab
      : initialTab;

  const handleTabChange = (newTab: TabId) => {
    setSearchParams({ tab: newTab }, { replace: true });
  };

  return (
    <article className="max-w-6xl mx-auto text-[#0c264d] font-spartan animate-in fade-in duration-300 w-full min-w-0">
      {/* ===== HEADER WRAPPER (H1 + SINGLE RESPONSIVE BACK BUTTON ONLY) ===== */}
      <div className="pb-6 border-b-4 border-[#0c264d] mb-8 mt-6 flex flex-col md:flex-row md:items-start justify-between gap-6">
        <h1 className="text-3xl font-normal text-[#0c264d]">
          Symptoms &amp; Characteristics of Misophonia
        </h1>

        <button
          type="button"
          onClick={() => setCurrentArticle?.('misophonia')}
          className="bg-[#ffd166] hover:bg-[#0c264d] text-[#0c264d] hover:text-white font-normal py-3 px-6 rounded-lg transition-colors duration-200 flex items-center gap-2 whitespace-nowrap shrink-0 shadow-sm self-start text-sm"
        >
          <span className="text-xl">←</span>
          All About Misophonia
        </button>
      </div>

      {/* ===== TAB SUB-NAVIGATION (FULL-WIDTH 3-COLUMN CENTERED GRID) ===== */}
      <div
        role="tablist"
        aria-label="Symptoms and characteristics of misophonia sections"
        className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-8 clear-both"
      >
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => handleTabChange(tab.id)}
              className={`w-full px-6 py-3 rounded-md transition-colors duration-200 font-normal text-sm shadow-sm text-center flex items-center justify-center ${
                isActive
                  ? 'bg-[#0A9DC4] text-white'
                  : 'bg-[#ffd166] text-[#0c264d] hover:bg-[#0c264d] hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* ===== LEFT-ALIGNED INTRO BELOW TABS (V5.28 STANDARD) ===== */}
      <div className="mb-8 text-left">
        <p className="text-sm text-slate-700 leading-relaxed text-left">
          Misophonia unfolds as a coordinated emotional, physical, and behavioral cascade—starting with an automatic surge of irritation, anger, or disgust and sympathetic nervous-system tension that reshapes daily routines, relationships, and sensory stamina.
        </p>
      </div>

      {/* =====================================================================
          TAB 1: EMOTIONAL REACTIONS (Cyan #2abcd4 + Navy #0c264d)
      ===================================================================== */}
      {activeTab === 'emotions' && (
        <div className="space-y-8">
          {/* SECTION 1: THE EMOTIONAL FLASH (Cyan Outer Card — Clean Rounded Squares) */}
          <section className="bg-[#2abcd4]/20 border-2 border-[#2abcd4] rounded-xl p-6 shadow-sm flow-root">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              The Emotional Flash
            </h2>

            <ImageWithFallback
              src="/images/misophonia/misophonia-symptoms-emotional.webp"
              alt="Person visibly distressed or tense at a dinner table"
              className="block mx-auto w-64 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#2abcd4]"
            />

            <p className="text-sm text-slate-700 leading-relaxed text-left mb-8 max-w-3xl mx-auto">
              When exposed to a trigger sound or paired visual movement, a person with misophonia experiences an immediate, involuntary emotional flash that feels vastly out of proportion to the objective volume of the sound.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2, 3</sup>
            </p>

            {/* 2x2 Grid — Checkerboard Standard (Navy + Cyan) & Inverted Twin (Cyan + Navy) Rounded Squares */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-5xl mx-auto">
              {/* Card 1: Standard Rounded Square (Navy + Cyan) */}
              <div className="p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden flex flex-col min-w-0">
                <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
                <div className="flex items-center gap-3.5 mb-3 pr-2">
                  <div className="w-10 h-10 rounded-lg bg-[#0c264d] text-[#2abcd4] flex items-center justify-center shrink-0 shadow-sm">
                    <Flame className="w-5 h-5 text-[#2abcd4]" color="#2abcd4" strokeWidth={2.25} />
                  </div>
                  <h3 className="text-[#0c264d] font-bold text-base leading-snug">
                    Extreme Irritation, Anger &amp; Rage
                  </h3>
                </div>
                <p className="text-xs text-slate-700 leading-relaxed text-left pr-2">
                  The signature emotional response is a sudden spike of intense irritation or fury directed toward the trigger source—reported as irritation by roughly 94% and anger by 90% of clinically diagnosed adults, and by over 95% of youth with misophonia.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2, 4</sup>
                </p>
              </div>

              {/* Card 2: Inverted Twin Rounded Square (Cyan + Navy) */}
              <div className="p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden flex flex-col min-w-0">
                <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]"></div>
                <div className="flex items-center gap-3.5 mb-3 pr-2">
                  <div className="w-10 h-10 rounded-lg bg-[#2abcd4] text-[#0c264d] flex items-center justify-center shrink-0 shadow-sm">
                    <AlertTriangle className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
                  </div>
                  <h3 className="text-[#0c264d] font-bold text-base leading-snug">
                    Visceral Disgust
                  </h3>
                </div>
                <p className="text-xs text-slate-700 leading-relaxed text-left pr-2">
                  Reported by approximately 64% of clinical adult cohorts, disgust surfaces as an immediate, bodily sense of revulsion toward eating, nasal, or repetitive mouth sounds that resists logical reassurance.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1, 2</sup>
                </p>
              </div>

              {/* Card 3: Inverted Twin Rounded Square (Cyan + Navy) */}
              <div className="p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden flex flex-col min-w-0">
                <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]"></div>
                <div className="flex items-center gap-3.5 mb-3 pr-2">
                  <div className="w-10 h-10 rounded-lg bg-[#2abcd4] text-[#0c264d] flex items-center justify-center shrink-0 shadow-sm">
                    <Lock className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
                  </div>
                  <h3 className="text-[#0c264d] font-bold text-base leading-snug">
                    Feeling Trapped &amp; Powerless
                  </h3>
                </div>
                <p className="text-xs text-slate-700 leading-relaxed text-left pr-2">
                  While pure fear is rarely the primary emotion during a trigger, nearly 89% of adults in clinical phenotyping studies report severe feelings of powerlessness—experienced as an urgent, claustrophobic need to escape the room.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2, 3</sup>
                </p>
              </div>

              {/* Card 4: Standard Rounded Square (Navy + Cyan) */}
              <div className="p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden flex flex-col min-w-0">
                <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
                <div className="flex items-center gap-3.5 mb-3 pr-2">
                  <div className="w-10 h-10 rounded-lg bg-[#0c264d] text-[#2abcd4] flex items-center justify-center shrink-0 shadow-sm">
                    <Crosshair className="w-5 h-5 text-[#2abcd4]" color="#2abcd4" strokeWidth={2.25} />
                  </div>
                  <h3 className="text-[#0c264d] font-bold text-base leading-snug">
                    Attentional Lock &amp; Perceived Loss of Control
                  </h3>
                </div>
                <p className="text-xs text-slate-700 leading-relaxed text-left pr-2">
                  Over 98% of clinically assessed adults describe involuntary hyper-focus on trigger sounds, with roughly 86% rarely or never able to shift attention away and nearly 80% fearing they might lose control or snap verbally if the noise continues.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup>
                </p>
              </div>
            </div>
          </section>

          {/* SECTION 2: THE EMOTIONAL WAVE (Navy Outer Card — Strictly Icon-Free 3D Accent Cards) */}
          <section className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              The Emotional Wave: Before, During &amp; After a Trigger
            </h2>

            <p className="text-sm text-slate-700 leading-relaxed text-left mb-8 max-w-3xl mx-auto">
              The emotional footprint of misophonia rarely ends the second a sound stops. Clinicians observe a repeating three-part emotional cycle that explains why everyday settings feel so draining.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2, 3</sup>
            </p>

            <div className="space-y-4 max-w-5xl mx-auto">
              <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
                <div className="pl-2 space-y-1.5">
                  <h3 className="text-[#0c264d] font-bold text-base border-b border-gray-100 pb-1">
                    Before: Anticipatory Tension &amp; Chronic Irritability
                  </h3>
                  <p className="text-sm text-slate-700 leading-relaxed text-left">
                    Knowing a meal, quiet exam, or car ride is coming often sparks anticipatory anxiety and preoccupation long before a single sound occurs—leaving the nervous system already coiled at a high baseline of tension.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2, 3</sup>
                  </p>
                </div>
              </div>

              <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]"></div>
                <div className="pl-2 space-y-1.5">
                  <h3 className="text-[#0c264d] font-bold text-base border-b border-gray-100 pb-1">
                    During: Instant Fight-or-Flight Overload
                  </h3>
                  <p className="text-sm text-slate-700 leading-relaxed text-left">
                    Once the trigger begins, emotional intensity peaks almost immediately. Thoughts narrow onto stopping or escaping the sound, and conversation, reading, or problem-solving feels momentarily inaccessible.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup>
                  </p>
                </div>
              </div>

              <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
                <div className="pl-2 space-y-1.5">
                  <h3 className="text-[#0c264d] font-bold text-base border-b border-gray-100 pb-1">
                    After: Emotional Hangover, Guilt &amp; Self-Criticism
                  </h3>
                  <p className="text-sm text-slate-700 leading-relaxed text-left">
                    When the noise ends or the person leaves the room, adrenaline lingers alongside heavy guilt or shame—especially when the trigger was made by a loved one. Many individuals replay the moment afterward, frustrated that their body reacted so sharply to an ordinary human sound.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2, 3</sup>
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* BOTTOM BACK BUTTON */}
          <div className="mt-8 mb-12 flex justify-end w-full clear-both">
            <button
              type="button"
              onClick={() => setCurrentArticle?.('misophonia')}
              className="bg-[#ffd166] hover:bg-[#0c264d] text-[#0c264d] hover:text-white font-normal py-3 px-6 rounded-lg transition-colors duration-200 flex items-center gap-2 whitespace-nowrap shrink-0 shadow-sm text-sm"
            >
              <span className="text-xl">←</span>
              All About Misophonia
            </button>
          </div>

          {/* ===== TAB 1 REFERENCES ===== */}
          <div className="clear-both mt-16 font-spartan">
            <h3 className="font-bold mb-5 text-xl text-[#0c264d]">References</h3>

            {/* CITED STUDIES: GREEN (CHRONOLOGICAL) */}
            <div className="mb-6">
              <h4 className="text-sm uppercase tracking-wider text-[#10b981] font-bold mb-3 border-b border-[#10b981] border-opacity-20 pb-1">
                Cited Studies &amp; Statistics
              </h4>
              <div className="text-xs space-y-3 text-slate-600 leading-relaxed text-left" style={{ textIndent: 0 }}>
                <p>1. Dozier, T. H., &amp; Morrison, K. L. (2017). Phenomenology of misophonia: Initial physical and emotional responses. <i>American Journal of Psychology</i>.</p>
                <p>2. Jager, I., de Koning, P., Bost, T., Denys, D., &amp; Vulink, N. (2020). Misophonia: Phenomenology, comorbidity and demographics in a large sample. <i>PLOS ONE</i>.</p>
                <p>3. Swedo, S. E., Baguley, D. M., Denys, D., et al. (2022). Consensus definition of misophonia: A Delphi study. <i>Frontiers in Neuroscience</i>.</p>
                <p>4. Guzick, A. G., Cervin, M., Smith, E. E. A., et al. (2023). Clinical characteristics, impairment, and psychiatric morbidity in 102 youth with misophonia. <i>Journal of Affective Disorders</i>.</p>
              </div>
            </div>

            {/* BACKGROUND SOURCES: CYAN */}
            <div>
              <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
                Background Sources
              </h4>
              <ul className="list-none text-xs space-y-3 text-slate-600 leading-relaxed text-left p-0 m-0" style={{ textIndent: 0 }}>
                <li>Brout, J. J., Edelstein, M., Erfanian, M., et al. (2018). Investigating misophonia: A review of the empirical literature, clinical implications, and a research agenda. <i>Frontiers in Neuroscience</i>.</li>
                <li>Rouw, R., &amp; Erfanian, M. (2018). A large-scale study of misophonia. <i>Journal of Clinical Psychology</i>.</li>
                <li>Schröder, A., Vulink, N., &amp; Denys, D. (2013). Misophonia: Diagnostic criteria for a new psychiatric disorder. <i>PLOS ONE</i>.</li>
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* =====================================================================
          TAB 2: PHYSIOLOGICAL SYMPTOMS (Navy #0c264d + Gold #ffd166)
      ===================================================================== */}
      {activeTab === 'physical' && (
        <div className="space-y-8">
          {/* SECTION 1: AUTONOMIC & PHYSICAL SYMPTOMS (Navy Outer Card — Strictly Icon-Free 3D Accent Cards) */}
          <section className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              Physiological &amp; Autonomic Symptoms
            </h2>

            <ImageWithFallback
              src="/images/misophonia/misophonia-symptoms-physical.webp"
              alt="Close-up emphasizing physical tension, such as clenched fists or a tight jaw"
              className="block mx-auto w-64 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#0c264d]"
            />

            <p className="text-sm text-slate-700 leading-relaxed text-left mb-8 max-w-3xl mx-auto">
              Because misophonia engages the autonomic nervous system directly rather than waiting on conscious thought, measurable physical reactions accompany the emotional distress within seconds of hearing a trigger.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1, 3</sup>
            </p>

            {/* 2x2 Grid — Strictly Icon-Free 3D Accent Cards Inside Navy Container */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-5xl mx-auto">
              <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden min-w-0">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
                <div className="pl-2 space-y-1.5">
                  <h3 className="text-[#0c264d] font-bold text-base border-b border-gray-100 pb-1">
                    Cardiovascular &amp; Skin Conductance Spikes
                  </h3>
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    Laboratory psychophysiology studies confirm rapid spikes in heart rate and electrodermal skin conductance (a marker of sympathetic arousal) beginning seconds after trigger onset—mirroring the body&apos;s physiological response to an immediate threat.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1, 3</sup>
                  </p>
                </div>
              </div>

              <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden min-w-0">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
                <div className="pl-2 space-y-1.5">
                  <h3 className="text-[#0c264d] font-bold text-base border-b border-gray-100 pb-1">
                    Involuntary Muscle Tension
                  </h3>
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    Sudden muscular bracing is one of the most consistent physical signatures—frequently felt in a clenched jaw, tightened neck and shoulders, rigid arms, or balled fists—and was reported by every participant to at least one trigger in structured phenomenological testing.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2, 4</sup>
                  </p>
                </div>
              </div>

              <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden min-w-0">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
                <div className="pl-2 space-y-1.5">
                  <h3 className="text-[#0c264d] font-bold text-base border-b border-gray-100 pb-1">
                    Thermal Flushes &amp; Sweating
                  </h3>
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    Many individuals experience sudden heat rushing into the face, ears, or torso alongside clammy palms or sweating as sympathetic adrenaline surges through peripheral blood vessels.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1, 4</sup>
                  </p>
                </div>
              </div>

              <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden min-w-0">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
                <div className="pl-2 space-y-1.5">
                  <h3 className="text-[#0c264d] font-bold text-base border-b border-gray-100 pb-1">
                    Chest Pressure &amp; Visceral Tightness
                  </h3>
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    A heavy sense of constriction in the chest, throat, or stomach—paired with shallow breathing or a jolting visceral flinch—often drives the urgent physical impulse to get away from the sound.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2, 4</sup>
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* SECTION 2: THE BODY-FIRST REFLEX CHAIN (Gold Outer Card — Scientific Cascade) */}
          <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              The Body-First Reflex Chain
            </h2>

            <p className="text-sm text-slate-700 leading-relaxed text-left mb-8 max-w-3xl mx-auto">
              Experimental interviews testing low-intensity triggers indicate that the physical reaction often starts a split second before the full emotional surge registers—helping explain why purely &ldquo;thinking your way out&rdquo; of a trigger feels nearly impossible.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup>
            </p>

            {/* Scientific Cascade — Alternating Double-Ring Circle Badges (Navy + Gold) */}
            <div className="max-w-5xl mx-auto relative pl-6 sm:pl-8 space-y-5">
              <div className="absolute left-2 sm:left-3 top-4 bottom-4 w-0.5 bg-[#0c264d]/30"></div>

              {/* Stage 1: Standard Double-Ring Badge (Navy + Gold Ring) */}
              <div className="relative bg-white p-5 rounded-xl border border-gray-200 shadow-sm min-w-0">
                <div className="absolute -left-[22px] sm:-left-[26px] top-6 w-3 h-3 rounded-full bg-[#0c264d] ring-4 ring-white"></div>
                <div className="flex items-start sm:items-center gap-3.5 mb-2.5">
                  <div className="w-10 h-10 rounded-full bg-[#0c264d] text-[#ffd166] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166]">
                    <Activity className="w-5 h-5 text-[#ffd166]" color="#ffd166" strokeWidth={2.25} />
                  </div>
                  <div className="flex flex-wrap items-center gap-2.5 min-w-0 flex-1">
                    <span className="inline-block max-w-full bg-[#0c264d] text-[#ffd166] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded">
                      Initial Reflex
                    </span>
                    <h3 className="text-[#0c264d] font-bold text-base leading-snug">
                      Immediate Muscular &amp; Visceral Jolt
                    </h3>
                  </div>
                </div>
                <p className="text-sm text-slate-700 leading-relaxed text-left">
                  When exposed even briefly to faint trigger cues in controlled interviews, participants consistently detected an immediate localized muscle or visceral contraction (such as jaw, neck, shoulder, or abdominal tightening) preceding full-blown anger.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup>
                </p>
              </div>

              {/* Stage 2: Inverted Twin Double-Ring Badge (Gold + Navy Ring, Explicit Navy Icon) */}
              <div className="relative bg-white p-5 rounded-xl border border-gray-200 shadow-sm min-w-0">
                <div className="absolute -left-[22px] sm:-left-[26px] top-6 w-3 h-3 rounded-full bg-[#ffd166] ring-4 ring-white"></div>
                <div className="flex items-start sm:items-center gap-3.5 mb-2.5">
                  <div className="w-10 h-10 rounded-full bg-[#ffd166] text-[#0c264d] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0c264d]">
                    <HeartPulse className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
                  </div>
                  <div className="flex flex-wrap items-center gap-2.5 min-w-0 flex-1">
                    <span className="inline-block max-w-full bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded">
                      Autonomic Loop
                    </span>
                    <h3 className="text-[#0c264d] font-bold text-base leading-snug">
                      Interoceptive Amplification in the Insula
                    </h3>
                  </div>
                </div>
                <p className="text-sm text-slate-700 leading-relaxed text-left">
                  As heart rate and skin conductance climb, the anterior insular cortex reads those heightened internal body signals as confirmation of urgent threat—reinforcing both physical tension and emotional distress as long as the trigger persists.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1, 3</sup>
                </p>
              </div>

              {/* Stage 3: Standard Double-Ring Badge (Navy + Gold Ring) */}
              <div className="relative bg-white p-5 rounded-xl border border-gray-200 shadow-sm min-w-0">
                <div className="absolute -left-[22px] sm:-left-[26px] top-6 w-3 h-3 rounded-full bg-[#0c264d] ring-4 ring-white"></div>
                <div className="flex items-start sm:items-center gap-3.5 mb-2.5">
                  <div className="w-10 h-10 rounded-full bg-[#0c264d] text-[#ffd166] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166]">
                    <BatteryLow className="w-5 h-5 text-[#ffd166]" color="#ffd166" strokeWidth={2.25} />
                  </div>
                  <div className="flex flex-wrap items-center gap-2.5 min-w-0 flex-1">
                    <span className="inline-block max-w-full bg-[#0c264d] text-[#ffd166] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded">
                      After-Effects
                    </span>
                    <h3 className="text-[#0c264d] font-bold text-base leading-snug">
                      Post-Trigger Somatic Exhaustion
                    </h3>
                  </div>
                </div>
                <p className="text-sm text-slate-700 leading-relaxed text-left">
                  Repeated adrenaline spikes across a school or workday leave many people physically drained, with tension headaches, jaw soreness, and low sensory bandwidth long after returning to a quiet space.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">4</sup>
                </p>
              </div>
            </div>
          </section>

          {/* BOTTOM BACK BUTTON */}
          <div className="mt-8 mb-12 flex justify-end w-full clear-both">
            <button
              type="button"
              onClick={() => setCurrentArticle?.('misophonia')}
              className="bg-[#ffd166] hover:bg-[#0c264d] text-[#0c264d] hover:text-white font-normal py-3 px-6 rounded-lg transition-colors duration-200 flex items-center gap-2 whitespace-nowrap shrink-0 shadow-sm text-sm"
            >
              <span className="text-xl">←</span>
              All About Misophonia
            </button>
          </div>

          {/* ===== TAB 2 REFERENCES ===== */}
          <div className="clear-both mt-16 font-spartan">
            <h3 className="font-bold mb-5 text-xl text-[#0c264d]">References</h3>

            {/* CITED STUDIES: GREEN (CHRONOLOGICAL) */}
            <div className="mb-6">
              <h4 className="text-sm uppercase tracking-wider text-[#10b981] font-bold mb-3 border-b border-[#10b981] border-opacity-20 pb-1">
                Cited Studies &amp; Statistics
              </h4>
              <div className="text-xs space-y-3 text-slate-600 leading-relaxed text-left" style={{ textIndent: 0 }}>
                <p>1. Edelstein, M., Brang, D., Rouw, R., &amp; Ramachandran, V. S. (2013). Misophonia: Physiological investigations and case descriptions. <i>Frontiers in Human Neuroscience</i>.</p>
                <p>2. Dozier, T. H., &amp; Morrison, K. L. (2017). Phenomenology of misophonia: Initial physical and emotional responses. <i>American Journal of Psychology</i>.</p>
                <p>3. Kumar, S., Tansley-Hancock, O., Sedley, W., et al. (2017). The brain basis for misophonia. <i>Current Biology</i>.</p>
                <p>4. Brout, J. J., Edelstein, M., Erfanian, M., et al. (2018). Investigating misophonia: A review of the empirical literature, clinical implications, and a research agenda. <i>Frontiers in Neuroscience</i>.</p>
              </div>
            </div>

            {/* BACKGROUND SOURCES: CYAN */}
            <div>
              <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
                Background Sources
              </h4>
              <ul className="list-none text-xs space-y-3 text-slate-600 leading-relaxed text-left p-0 m-0" style={{ textIndent: 0 }}>
                <li>Schröder, A., van Wingen, G., Eijsker, N., et al. (2019). Misophonia is associated with altered brain activity in the auditory cortex and salience network. <i>Scientific Reports</i>.</li>
                <li>Swedo, S. E., Baguley, D. M., Denys, D., et al. (2022). Consensus definition of misophonia: A Delphi study. <i>Frontiers in Neuroscience</i>.</li>
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* =====================================================================
          TAB 3: BEHAVIORAL IMPACT (Dark Cyan #0A9DC4 + Gold #ffd166)
      ===================================================================== */}
      {activeTab === 'behavior' && (
        <div className="space-y-8">
          {/* SECTION 1: BEHAVIORAL PATTERNS (Dark Cyan Outer Card — Varied Badges) */}
          <section className="bg-[#0A9DC4]/15 border-2 border-[#0A9DC4] rounded-xl p-6 shadow-sm flow-root">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              Protective Behavioral Patterns
            </h2>

            <ImageWithFallback
              src="/images/misophonia/misophonia-symptoms-behavior.webp"
              alt="Person proactively wearing noise-canceling headphones in a public space"
              className="block mx-auto w-64 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#0A9DC4]"
            />

            <p className="text-sm text-slate-700 leading-relaxed text-left mb-8 max-w-3xl mx-auto">
              Living with abrupt autonomic and emotional surges reshapes how a person moves through shared spaces—giving rise to protective habits designed to prevent sensory overload before it escalates.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3, 6</sup>
            </p>

            {/* 2x2 Grid — Mixing Double-Ring Circles & Clean Rounded Squares (Dark Cyan + Gold) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-5xl mx-auto">
              {/* Card 1: Standard Double-Ring Circle (Dark Cyan + Gold Ring) */}
              <div className="p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden flex flex-col min-w-0">
                <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
                <div className="flex items-center gap-3.5 mb-3 pr-2">
                  <div className="w-10 h-10 rounded-full bg-[#0A9DC4] text-white flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166]">
                    <ShieldOff className="w-5 h-5 text-white" color="#ffffff" strokeWidth={2.25} />
                  </div>
                  <h3 className="text-[#0c264d] font-bold text-base leading-snug">
                    Systematic Avoidance
                  </h3>
                </div>
                <p className="text-xs text-slate-700 leading-relaxed text-left pr-2">
                  To head off overwhelming distress, individuals frequently skip family dinners, avoid movie theaters or quiet classrooms, and steer clear of specific people or shared workspaces—often narrowing social life over time.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1, 3, 6</sup>
                </p>
              </div>

              {/* Card 2: Inverted Twin Double-Ring Circle (Gold + Dark Cyan Ring, Explicit Navy Icon) */}
              <div className="p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden flex flex-col min-w-0">
                <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
                <div className="flex items-center gap-3.5 mb-3 pr-2">
                  <div className="w-10 h-10 rounded-full bg-[#ffd166] text-[#0c264d] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0A9DC4]">
                    <DoorOpen className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
                  </div>
                  <h3 className="text-[#0c264d] font-bold text-base leading-snug">
                    Rapid Escape &amp; Sound Masking
                  </h3>
                </div>
                <p className="text-xs text-slate-700 leading-relaxed text-left pr-2">
                  In large clinical cohorts, 99% of adults rely on walking away or turning on music as their most frequent immediate coping responses when a trigger starts mid-conversation or at the table.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">4</sup>
                </p>
              </div>

              {/* Card 3: Inverted Twin Clean Rounded Square (Gold + Explicit Navy Icon + Border) */}
              <div className="p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden flex flex-col min-w-0">
                <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
                <div className="flex items-center gap-3.5 mb-3 pr-2">
                  <div className="w-10 h-10 rounded-lg bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 flex items-center justify-center shrink-0 shadow-sm">
                    <Headphones className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
                  </div>
                  <h3 className="text-[#0c264d] font-bold text-base leading-snug">
                    Protective Sensory Buffering
                  </h3>
                </div>
                <p className="text-xs text-slate-700 leading-relaxed text-left pr-2">
                  Many people keep active noise-canceling headphones, discreet filtered earplugs, white-noise apps, or strategic seating choices (such as sitting near an exit or with a visual buffer) ready as everyday sensory gear.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">6</sup>
                </p>
              </div>

              {/* Card 4: Standard Clean Rounded Square (Dark Cyan + White Icon) */}
              <div className="p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden flex flex-col min-w-0">
                <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
                <div className="flex items-center gap-3.5 mb-3 pr-2">
                  <div className="w-10 h-10 rounded-lg bg-[#0A9DC4] text-white flex items-center justify-center shrink-0 shadow-sm">
                    <Eye className="w-5 h-5 text-white" color="#ffffff" strokeWidth={2.25} />
                  </div>
                  <h3 className="text-[#0c264d] font-bold text-base leading-snug">
                    Environmental Hypervigilance
                  </h3>
                </div>
                <p className="text-xs text-slate-700 leading-relaxed text-left pr-2">
                  The nervous system continuously scans rooms for potential triggers—noticing someone unwrapping snacks, reaching for gum, or bouncing a foot—which steadily consumes mental energy even during quiet stretches.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup>
                </p>
              </div>
            </div>
          </section>

          {/* SECTION 2: THE INVISIBLE STRUGGLE (Gold Outer Card — Full-Width Centered-Drawer Cards) */}
          <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              The &ldquo;Invisible&rdquo; Struggle
            </h2>

            <ImageWithFallback
              src="/images/misophonia/misophonia-symptoms-invisible.webp"
              alt="Person sitting alone, looking overwhelmed, representing isolation"
              className="block mx-auto w-64 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#ffd166]"
            />

            <p className="text-sm text-slate-700 leading-relaxed text-left mb-6 max-w-3xl mx-auto">
              Because trigger noises sound harmless to onlookers, the social fallout of misophonia often hurts just as much as the sensory reaction itself.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">4, 6</sup>
            </p>

            <div className="max-w-5xl mx-auto space-y-5">
              {/* Card 1: External Misunderstanding (Dark Cyan Top Bar) */}
              <div className="bg-white rounded-xl border border-gray-200 border-t-4 border-[#0A9DC4] shadow-sm overflow-hidden w-full min-w-0">
                <div className="bg-[#f4f4f4]/80 px-5 sm:px-6 py-4 border-b border-gray-200 text-center space-y-1.5">
                  <span className="inline-block max-w-full bg-[#0A9DC4] text-white text-xs uppercase tracking-wider font-bold px-3 py-1 rounded leading-snug">
                    Social Friction
                  </span>
                  <h3 className="text-[#0c264d] font-bold text-base sm:text-lg leading-snug">
                    External Misunderstanding
                  </h3>
                </div>
                <div className="p-5 sm:p-6">
                  <p className="text-sm text-slate-700 leading-relaxed text-left">
                    To bystanders, flinching, putting on headphones, or leaving the table can look like being rude, controlling, or &ldquo;overreacting.&rdquo; Because sensory pain is invisible, friends, teachers, or relatives frequently dismiss the distress and tell the person to &ldquo;just ignore it.&rdquo;<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">6</sup>
                  </p>
                </div>
              </div>

              {/* Card 2: Internal Shame & Guilt (Gold Top Bar) */}
              <div className="bg-white rounded-xl border border-gray-200 border-t-4 border-[#ffd166] shadow-sm overflow-hidden w-full min-w-0">
                <div className="bg-[#f4f4f4]/80 px-5 sm:px-6 py-4 border-b border-gray-200 text-center space-y-1.5">
                  <span className="inline-block max-w-full bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 text-xs uppercase tracking-wider font-bold px-3 py-1 rounded leading-snug">
                    Hidden Emotional Cost
                  </span>
                  <h3 className="text-[#0c264d] font-bold text-base sm:text-lg leading-snug">
                    Internal Shame &amp; Isolation
                  </h3>
                </div>
                <div className="p-5 sm:p-6">
                  <p className="text-sm text-slate-700 leading-relaxed text-left">
                    Most people with misophonia are painfully aware that their body&apos;s reaction exceeds the social situation—yet they cannot turn it off by willpower. In clinical interviews, that gap routinely breeds persistent guilt, low mood, and withdrawal from family meals and friendships.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">4, 6</sup>
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* SECTION 3: COMPOUNDED SENSORY LOAD & NEURODIVERGENT BURNOUT (Dark Cyan Outer Card — Broadsheet Monograph + Bare Open Icon) */}
          <section className="bg-[#0A9DC4]/15 border-2 border-[#0A9DC4] rounded-xl p-6 shadow-sm flow-root">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              Compounded Sensory Load &amp; Neurodivergent Burnout
            </h2>

            <p className="text-sm text-slate-700 leading-relaxed text-left mb-6 max-w-3xl mx-auto">
              When misophonia co-occurs with autism, ADHD, tic disorders, or obsessive-compulsive traits, overlapping sensory and executive demands can stack throughout the day and lower a person&apos;s trigger threshold.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">4, 5, 6</sup>
            </p>

            <div className="max-w-5xl mx-auto space-y-4">
              {/* Monograph Sheet 1: Autistic Sensory Fatigue */}
              <div className="bg-white rounded-xl border border-gray-200 border-t-2 border-t-[#0A9DC4] shadow-sm p-5 sm:p-6 w-full min-w-0 space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-gray-100">
                  <h3 className="text-[#0c264d] font-bold text-base">
                    Autism &amp; Layered Decreased Sound Tolerance
                  </h3>
                  <span className="inline-block max-w-full bg-[#0A9DC4] text-white text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded">
                    Sensory Stacking
                  </span>
                </div>
                <p className="text-sm text-slate-700 leading-relaxed text-left">
                  Autistic individuals can experience multiple forms of decreased sound tolerance at once—such as painful loudness sensitivity (hyperacusis), general fluorescent or crowd overload, and specific misophonic trigger rage.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">5</sup> Masking through a noisy school or office day drains sensory reserves rapidly, making a minor trigger sound at home feel unbearable and accelerating autistic burnout.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">5</sup>
                </p>
              </div>

              {/* Monograph Sheet 2: ADHD, Tics & OCD Overlap */}
              <div className="bg-white rounded-xl border border-gray-200 border-t-2 border-t-[#ffd166] shadow-sm p-5 sm:p-6 w-full min-w-0 space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-gray-100">
                  <h3 className="text-[#0c264d] font-bold text-base">
                    ADHD Emotional Impulsivity &amp; Obsessive Looping
                  </h3>
                  <span className="inline-block max-w-full bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded">
                    Executive Friction
                  </span>
                </div>
                <p className="text-sm text-slate-700 leading-relaxed text-left">
                  When ADHD co-occurs, weaker auditory filtering and faster emotional reactivity make it even harder to pull focus off a background tap or pause before snapping verbally.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">6</sup> Similarly, co-occurring OCD or perfectionistic OCPD traits can amplify post-trigger rumination and rigid worries about whether a sound is &ldquo;inconsiderate&rdquo; or inescapable.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">4</sup>
                </p>
              </div>

              {/* Bare Open High-Contrast Icon Callout */}
              <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm relative overflow-hidden w-full min-w-0">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
                <div className="pl-2 flex items-center gap-3 mb-2">
                  <Layers
                    className="w-6 h-6 text-[#0A9DC4] shrink-0"
                    color="#0A9DC4"
                    strokeWidth={2.25}
                  />
                  <h3 className="text-[#0c264d] font-bold text-base leading-snug">
                    Why Tolerance Fluctuates From Day to Day
                  </h3>
                </div>
                <p className="pl-2 text-xs text-slate-700 leading-relaxed text-left">
                  A sound that feels manageable after a restful morning can spark an immediate meltdown after poor sleep, prolonged social masking, hunger, or stacked sensory input. Treating fluctuating tolerance as a normal reflection of nervous-system load—rather than inconsistency—helps individuals and families plan proactive quiet recovery.
                </p>
              </div>
            </div>
          </section>

          {/* BOTTOM BACK BUTTON */}
          <div className="mt-8 mb-12 flex justify-end w-full clear-both">
            <button
              type="button"
              onClick={() => setCurrentArticle?.('misophonia')}
              className="bg-[#ffd166] hover:bg-[#0c264d] text-[#0c264d] hover:text-white font-normal py-3 px-6 rounded-lg transition-colors duration-200 flex items-center gap-2 whitespace-nowrap shrink-0 shadow-sm text-sm"
            >
              <span className="text-xl">←</span>
              All About Misophonia
            </button>
          </div>

          {/* ===== TAB 3 REFERENCES ===== */}
          <div className="clear-both mt-16 font-spartan">
            <h3 className="font-bold mb-5 text-xl text-[#0c264d]">References</h3>

            {/* CITED STUDIES: GREEN (CHRONOLOGICAL) */}
            <div className="mb-6">
              <h4 className="text-sm uppercase tracking-wider text-[#10b981] font-bold mb-3 border-b border-[#10b981] border-opacity-20 pb-1">
                Cited Studies &amp; Statistics
              </h4>
              <div className="text-xs space-y-3 text-slate-600 leading-relaxed text-left" style={{ textIndent: 0 }}>
                <p>1. Wu, M. S., Lewin, A. B., Murphy, T. K., &amp; Storch, E. A. (2014). Misophonia: Incidence, phenomenology, and clinical correlates in an undergraduate student sample. <i>Journal of Clinical Psychology</i>.</p>
                <p>2. Palumbo, D. B., Alsalman, O., De Ridder, D., Song, J. J., &amp; Vanneste, S. (2018). Misophonia and potential underlying mechanisms: A perspective. <i>Frontiers in Psychology</i>.</p>
                <p>3. Rouw, R., &amp; Erfanian, M. (2018). A large-scale study of misophonia. <i>Journal of Clinical Psychology</i>.</p>
                <p>4. Jager, I., de Koning, P., Bost, T., Denys, D., &amp; Vulink, N. (2020). Misophonia: Phenomenology, comorbidity and demographics in a large sample. <i>PLOS ONE</i>.</p>
                <p>5. Williams, Z. J., He, J. L., Cascio, C. J., &amp; Woynaroski, T. G. (2021). A review of decreased sound tolerance in autism: Definitions, phenomenology, and potential mechanisms. <i>Neuroscience &amp; Biobehavioral Reviews</i>.</p>
                <p>6. Guzick, A. G., Cervin, M., Smith, E. E. A., et al. (2023). Clinical characteristics, impairment, and psychiatric morbidity in 102 youth with misophonia. <i>Journal of Affective Disorders</i>.</p>
              </div>
            </div>

            {/* BACKGROUND SOURCES: CYAN */}
            <div>
              <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
                Background Sources
              </h4>
              <ul className="list-none text-xs space-y-3 text-slate-600 leading-relaxed text-left p-0 m-0" style={{ textIndent: 0 }}>
                <li>Brout, J. J., Edelstein, M., Erfanian, M., et al. (2018). Investigating misophonia: A review of the empirical literature, clinical implications, and a research agenda. <i>Frontiers in Neuroscience</i>.</li>
                <li>Cavanna, A. E. (2014). What is misophonia and how can we treat it? <i>Expert Review of Neurotherapeutics</i>.</li>
                <li>Swedo, S. E., Baguley, D. M., Denys, D., et al. (2022). Consensus definition of misophonia: A Delphi study. <i>Frontiers in Neuroscience</i>.</li>
              </ul>
            </div>
          </div>
        </div>
      )}
    </article>
  );
}