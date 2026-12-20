import { useSearchParams } from 'react-router-dom';
import {
  Activity,
  Clock,
  Ear,
  Eye,
  HeartPulse,
  Repeat,
  Utensils,
  Volume2,
  Wind,
} from 'lucide-react';
import { ImageWithFallback } from '../../figma/ImageWithFallback';

type TabId = 'definition' | 'triggers' | 'brain';

interface MisophoniaOverviewProps {
  setCurrentArticle?: (article: string) => void;
  initialTab?: TabId;
}

const tabs: { id: TabId; label: string }[] = [
  { id: 'definition', label: 'Definition & Prevalence' },
  { id: 'triggers', label: 'Common Triggers' },
  { id: 'brain', label: "The Brain's Response" },
];

export function MisophoniaOverview({
  setCurrentArticle,
  initialTab = 'definition',
}: MisophoniaOverviewProps) {
  const [searchParams, setSearchParams] = useSearchParams();
  const rawTab = searchParams.get('tab');
  const activeTab: TabId =
    rawTab === 'definition' || rawTab === 'triggers' || rawTab === 'brain'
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
          Misophonia: Overview
        </h1>

        <button
          type="button"
          onClick={() => setCurrentArticle?.('misophonia')}
          className="bg-[#ffd166] hover:bg-[#0c264d] text-[#0c264d] hover:text-white font-normal py-3 px-6 rounded-lg transition-colors duration-200 flex items-center gap-2 whitespace-nowrap shrink-0 shadow-sm self-start text-sm"
        >
          <span className="text-xl">←</span>
          Back to All About Misophonia
        </button>
      </div>

      {/* ===== TAB SUB-NAVIGATION (FULL-WIDTH 3-COLUMN CENTERED GRID) ===== */}
      <div
        role="tablist"
        aria-label="Misophonia overview sections"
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
          Misophonia is a distinct decreased sound tolerance condition in which specific, often quiet everyday sounds—and closely linked visual movements—provoke an immediate surge of anger, irritation, or disgust alongside measurable autonomic arousal.
        </p>
      </div>

      {/* =====================================================================
          TAB 1: DEFINITION & PREVALENCE (Cyan #2abcd4 + Navy #0c264d)
      ===================================================================== */}
      {activeTab === 'definition' && (
        <div className="space-y-8">
          {/* SECTION 1: WHAT IS MISOPHONIA? (Cyan Outer Card) */}
          <section className="bg-[#2abcd4]/20 border-2 border-[#2abcd4] rounded-xl p-6 shadow-sm flow-root">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              What Is Misophonia?
            </h2>

            <ImageWithFallback
              src="/images/misophonia/misophonia-overview-definition.webp"
              alt="Person visibly tensing in a normal environment"
              className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#2abcd4]"
            />

            <p className="text-sm text-slate-700 leading-relaxed text-left mb-8 max-w-3xl mx-auto">
              Misophonia, literally translating to &ldquo;hatred of sound,&rdquo; is a neurosensory condition characterized by intense negative emotional, physiological, and behavioral reactions to specific, everyday sounds.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">4</sup>
            </p>

            <div className="space-y-4 max-w-5xl mx-auto">
              {/* Wide Block 1: Standard Double-Ring Badge (Navy + Cyan) */}
              <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
                <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
                <div className="w-10 h-10 rounded-full bg-[#0c264d] text-[#2abcd4] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#2abcd4] mt-0.5">
                  <Clock className="w-5 h-5 text-[#2abcd4]" color="#2abcd4" strokeWidth={2.25} />
                </div>
                <div className="pr-2 flex-1 min-w-0">
                  <h3 className="text-[#0c264d] font-bold text-base mb-1">
                    Prevalence &amp; Typical Onset
                  </h3>
                  <p className="text-sm text-slate-700 leading-relaxed text-left">
                    Population and student surveys estimate that roughly 6% to 20% of people experience clinically meaningful misophonia symptoms to some degree.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup> Symptoms usually first emerge in late childhood or early adolescence—commonly around ages 9 to 13—and tend to follow a persistent course without tailored support.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1, 3</sup>
                  </p>
                </div>
              </div>

              {/* Wide Block 2: Inverted Twin Double-Ring Badge (Cyan + Navy) */}
              <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
                <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]"></div>
                <div className="w-10 h-10 rounded-full bg-[#2abcd4] text-[#0c264d] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0c264d] mt-0.5">
                  <Volume2 className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
                </div>
                <div className="pr-2 flex-1 min-w-0">
                  <h3 className="text-[#0c264d] font-bold text-base mb-1">
                    Pattern &amp; Context, Not Volume
                  </h3>
                  <p className="text-sm text-slate-700 leading-relaxed text-left">
                    Unlike hyperacusis (where loud decibels cause physical pain) or phonophobia (a fear of sound), misophonia is driven by the specific pattern, source, and context of a sound—even at whisper-quiet levels.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">4</sup>
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* SECTION 2: CO-OCCURRING NEURODIVERGENT PROFILES (Navy Outer Card — Strictly Icon-Free 3D Accent Cards) */}
          <section className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              Co-Occurring Neurodivergent Profiles
            </h2>

            <p className="text-sm text-slate-700 leading-relaxed text-left mb-8 max-w-3xl mx-auto">
              Misophonia frequently overlaps with other neurodivergent and psychiatric profiles, though research reveals an important directional nuance: neurodivergent people—especially autistic individuals—report elevated rates of misophonia, yet misophonia also occurs independently in many people without another diagnosis.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3, 5, 7</sup>
            </p>

            <div className="space-y-4 max-w-5xl mx-auto">
              <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
                <div className="pl-2 space-y-1.5">
                  <h3 className="text-[#0c264d] font-bold text-base border-b border-gray-100 pb-1">
                    Autism &amp; Decreased Sound Tolerance
                  </h3>
                  <p className="text-sm text-slate-700 leading-relaxed text-left">
                    Studies of autistic adults consistently report markedly elevated rates of clinically significant misophonia—ranging from 25.3% scoring moderate-to-extreme in a cohort of 1,050 clinically assessed autistic adults<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">7</sup> to 35.5% in large community samples (compared with 7.8% in general-population peers).<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">5</sup> Mediation analyses show that heightened auditory and visual sensory sensitivity accounts for much of this overlap—aligning closely with misophonia&apos;s pairing with visual triggers (misokinesia).<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">7</sup>
                  </p>
                </div>
              </div>

              <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]"></div>
                <div className="pl-2 space-y-1.5">
                  <h3 className="text-[#0c264d] font-bold text-base border-b border-gray-100 pb-1">
                    The Bidirectional Nuance: Separate Conditions That Can Co-Occur
                  </h3>
                  <p className="text-sm text-slate-700 leading-relaxed text-left">
                    Looking from the opposite direction, large adult misophonia clinic studies typically find diagnosed autism in roughly 2.4% to 3.6% of patients (for example, 3% in a cohort of 575 clinically diagnosed adults).<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3, 7</sup> Having misophonia does not automatically mean someone is autistic, and autistic people who experience misophonia benefit when clinicians recognize both profiles rather than lumping selective sound rage into general sensory overload.
                  </p>
                </div>
              </div>

              <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
                <div className="pl-2 space-y-1.5">
                  <h3 className="text-[#0c264d] font-bold text-base border-b border-gray-100 pb-1">
                    ADHD &amp; Tic Disorders (Including Tourette Syndrome)
                  </h3>
                  <p className="text-sm text-slate-700 leading-relaxed text-left">
                    In a clinical cohort of 102 children and adolescents with misophonia, 21% also had ADHD and 13% had tic disorders alongside elevated autistic traits relative to population norms.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">6</sup> Adult clinic cohorts report lower but notable ADHD co-occurrence (around 5%).<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup> Because ADHD involves attentional gating and emotional regulation differences, sudden trigger noises can derail focus and heighten irritability even more rapidly.
                  </p>
                </div>
              </div>

              <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]"></div>
                <div className="pl-2 space-y-1.5">
                  <h3 className="text-[#0c264d] font-bold text-base border-b border-gray-100 pb-1">
                    OCD, OCPD Traits &amp; Mood/Anxiety Overlap
                  </h3>
                  <p className="text-sm text-slate-700 leading-relaxed text-left">
                    In the largest clinical phenotyping study of 575 adults with misophonia, 72% had no co-occurring Axis I psychiatric disorder—underscoring misophonia&apos;s distinct identity—while the most common co-occurring patterns were obsessive-compulsive personality traits (26%) and mood disorders (10%).<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup> Youth samples likewise show elevated anxiety and mood overlap, making careful evaluation essential to separate true co-occurrence from misdiagnosis.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">6</sup>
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
              Back to All About Misophonia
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
                <p>1. Edelstein, M., Brang, D., Rouw, R., &amp; Ramachandran, V. S. (2013). Misophonia: Physiological investigations and case descriptions. <i>Frontiers in Human Neuroscience</i>.</p>
                <p>2. Wu, M. S., Lewin, A. B., Murphy, T. K., &amp; Storch, E. A. (2014). Misophonia: Incidence, phenomenology, and clinical correlates in an undergraduate student sample. <i>Journal of Clinical Psychology</i>.</p>
                <p>3. Jager, I., de Koning, P., Bost, T., Denys, D., &amp; Vulink, N. (2020). Misophonia: Phenomenology, comorbidity and demographics in a large sample. <i>PLOS ONE</i>.</p>
                <p>4. Swedo, S. E., Baguley, D. M., Denys, D., et al. (2022). Consensus definition of misophonia: A Delphi study. <i>Frontiers in Neuroscience</i>.</p>
                <p>5. Williams, Z. J., Cascio, C. J., &amp; Woynaroski, T. G. (2022). Psychometric validation of a brief self-report measure of misophonia symptoms and functional impairment: The Duke-Vanderbilt Misophonia Screening Questionnaire. <i>Frontiers in Psychology</i>.</p>
                <p>6. Guzick, A. G., Cervin, M., Smith, E. E. A., et al. (2023). Clinical characteristics, impairment, and psychiatric morbidity in 102 youth with misophonia. <i>Journal of Affective Disorders</i>.</p>
                <p>7. Smit, D. J. A., Koyuncu, Z., Vulink, N., &amp; Begeer, S. (2026). Misophonia symptoms in autistic adults. <i>Journal of Autism and Developmental Disorders</i>.</p>
              </div>
            </div>

            {/* BACKGROUND SOURCES: CYAN */}
            <div>
              <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
                Background Sources
              </h4>
              <ul className="list-none text-xs space-y-3 text-slate-600 leading-relaxed text-left p-0 m-0" style={{ textIndent: 0 }}>
                <li>American Psychiatric Association. (2022). <i>Diagnostic and Statistical Manual of Mental Disorders</i> (5th ed., text rev.). American Psychiatric Publishing.</li>
                <li>Brout, J. J., Edelstein, M., Erfanian, M., et al. (2018). Investigating misophonia: A review of the empirical literature, clinical implications, and a research agenda. <i>Frontiers in Neuroscience</i>.</li>
                <li>Williams, Z. J., He, J. L., Cascio, C. J., &amp; Woynaroski, T. G. (2021). A review of decreased sound tolerance in autism: Definitions, phenomenology, and potential mechanisms. <i>Neuroscience &amp; Biobehavioral Reviews</i>.</li>
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* =====================================================================
          TAB 2: COMMON TRIGGERS (Navy #0c264d + Gold #ffd166)
      ===================================================================== */}
      {activeTab === 'triggers' && (
        <div className="space-y-8">
          {/* SECTION 1: THE TRIGGER PROFILE (Gold Outer Card — Clean Rounded Squares) */}
          <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              The Trigger Profile
            </h2>

            <ImageWithFallback
              src="/images/misophonia/misophonia-overview-triggers.webp"
              alt="Collage of common trigger sources like a tapping pen"
              className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#ffd166]"
            />

            <p className="text-sm text-slate-700 leading-relaxed text-left mb-8 max-w-3xl mx-auto">
              The misophonic response is not about the loudness of a noise, but rather its specific pattern, rhythm, and context. Triggers are most often repetitive sounds or motions produced by other people.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2, 3</sup>
            </p>

            {/* 2x2 Grid — Checkerboard Navy+Gold & Inverted Gold+Navy Clean Rounded Squares */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-5xl mx-auto">
              {/* Card 1: Standard Rounded Square (Navy + Gold) */}
              <div className="p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden flex flex-col min-w-0">
                <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
                <div className="flex items-center gap-3.5 mb-3 pr-2">
                  <div className="w-10 h-10 rounded-lg bg-[#0c264d] text-[#ffd166] flex items-center justify-center shrink-0 shadow-sm">
                    <Utensils className="w-5 h-5 text-[#ffd166]" color="#ffd166" strokeWidth={2.25} />
                  </div>
                  <h3 className="text-[#0c264d] font-bold text-base leading-snug">
                    Eating &amp; Oral Sounds
                  </h3>
                </div>
                <p className="text-xs text-slate-700 leading-relaxed text-left pr-2">
                  The most widely reported trigger category—endorsed by roughly 96% of participants in large clinical cohorts—including chewing, crunching, slurping, swallowing, and lip-smacking.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup>
                </p>
              </div>

              {/* Card 2: Inverted Twin Rounded Square (Gold + Explicit Navy Icon + Border) */}
              <div className="p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden flex flex-col min-w-0">
                <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
                <div className="flex items-center gap-3.5 mb-3 pr-2">
                  <div className="w-10 h-10 rounded-lg bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 flex items-center justify-center shrink-0 shadow-sm">
                    <Wind className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
                  </div>
                  <h3 className="text-[#0c264d] font-bold text-base leading-snug">
                    Breathing &amp; Nasal Sounds
                  </h3>
                </div>
                <p className="text-xs text-slate-700 leading-relaxed text-left pr-2">
                  Reported by approximately 85% of clinical cohorts, covering heavy breathing, repeated sniffing, snoring, loud yawning, coughing, and frequent throat clearing.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup>
                </p>
              </div>

              {/* Card 3: Inverted Twin Rounded Square (Gold + Explicit Navy Icon + Border) */}
              <div className="p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden flex flex-col min-w-0">
                <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
                <div className="flex items-center gap-3.5 mb-3 pr-2">
                  <div className="w-10 h-10 rounded-lg bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 flex items-center justify-center shrink-0 shadow-sm">
                    <Repeat className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
                  </div>
                  <h3 className="text-[#0c264d] font-bold text-base leading-snug">
                    Repetitive Environmental Noises
                  </h3>
                </div>
                <p className="text-xs text-slate-700 leading-relaxed text-left pr-2">
                  Sharp, rhythmic actions such as pen clicking, rapid keyboard typing, finger or foot tapping, utensil scraping, rustling wrappers, and clock ticking.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1, 3</sup>
                </p>
              </div>

              {/* Card 4: Standard Rounded Square (Navy + Gold) */}
              <div className="p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden flex flex-col min-w-0">
                <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
                <div className="flex items-center gap-3.5 mb-3 pr-2">
                  <div className="w-10 h-10 rounded-lg bg-[#0c264d] text-[#ffd166] flex items-center justify-center shrink-0 shadow-sm">
                    <Eye className="w-5 h-5 text-[#ffd166]" color="#ffd166" strokeWidth={2.25} />
                  </div>
                  <h3 className="text-[#0c264d] font-bold text-base leading-snug">
                    Visual Triggers (Misokinesia)
                  </h3>
                </div>
                <p className="text-xs text-slate-700 leading-relaxed text-left pr-2">
                  Many individuals also experience <strong>misokinesia</strong>—where purely visual repetitive movements, such as watching someone bounce a leg, fidget, or silently chew gum, spark the same intense distress.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup>
                </p>
              </div>
            </div>
          </section>

          {/* SECTION 2: CONTEXT & SOURCE SENSITIVITY (Navy Outer Card — Strictly Icon-Free 3D Accent Cards) */}
          <section className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              Why Context &amp; Sound Source Matter
            </h2>

            <div className="space-y-4 max-w-5xl mx-auto">
              <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
                <div className="pl-2 space-y-1.5">
                  <h3 className="text-[#0c264d] font-bold text-base border-b border-gray-100 pb-1">
                    Who Makes the Sound Changes the Intensity
                  </h3>
                  <p className="text-sm text-slate-700 leading-relaxed text-left">
                    Misophonic reactions are strongly shaped by social context: identical chewing or tapping noises often provoke far stronger reactions when produced by parents, partners, or close family members than by strangers, infants, or pets.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1, 3</sup>
                  </p>
                </div>
              </div>

              <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
                <div className="pl-2 space-y-1.5">
                  <h3 className="text-[#0c264d] font-bold text-base border-b border-gray-100 pb-1">
                    Perceived Control &amp; Anticipatory Tension
                  </h3>
                  <p className="text-sm text-slate-700 leading-relaxed text-left">
                    A person&apos;s own chewing or tapping rarely triggers the reaction because the brain predicts self-generated movement. Conversely, feeling trapped in a quiet classroom, car, or dining room where escape feels socially difficult sharply amplifies both anticipatory stress and trigger intensity.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2, 3</sup>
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
              Back to All About Misophonia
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
                <p>1. Rouw, R., &amp; Erfanian, M. (2018). A large-scale study of misophonia. <i>Journal of Clinical Psychology</i>.</p>
                <p>2. Jager, I., de Koning, P., Bost, T., Denys, D., &amp; Vulink, N. (2020). Misophonia: Phenomenology, comorbidity and demographics in a large sample. <i>PLOS ONE</i>.</p>
                <p>3. Swedo, S. E., Baguley, D. M., Denys, D., et al. (2022). Consensus definition of misophonia: A Delphi study. <i>Frontiers in Neuroscience</i>.</p>
              </div>
            </div>

            {/* BACKGROUND SOURCES: CYAN */}
            <div>
              <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
                Background Sources
              </h4>
              <ul className="list-none text-xs space-y-3 text-slate-600 leading-relaxed text-left p-0 m-0" style={{ textIndent: 0 }}>
                <li>Brout, J. J., Edelstein, M., Erfanian, M., et al. (2018). Investigating misophonia: A review of the empirical literature, clinical implications, and a research agenda. <i>Frontiers in Neuroscience</i>.</li>
                <li>Edelstein, M., Brang, D., Rouw, R., &amp; Ramachandran, V. S. (2013). Misophonia: Physiological investigations and case descriptions. <i>Frontiers in Human Neuroscience</i>.</li>
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* =====================================================================
          TAB 3: THE BRAIN'S RESPONSE (Gold #ffd166 + Dark Cyan #0A9DC4)
      ===================================================================== */}
      {activeTab === 'brain' && (
        <div className="space-y-8">
          {/* SECTION 1: THE MISOPHONIA RESPONSE (Dark Cyan Outer Card — Wide Horizontal Blocks) */}
          <section className="bg-[#0A9DC4]/15 border-2 border-[#0A9DC4] rounded-xl p-6 shadow-sm flow-root">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              The Misophonia Response
            </h2>

            <ImageWithFallback
              src="/images/misophonia/misophonia-overview-brain.webp"
              alt="Stylized brain highlighting the salience network"
              className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#0A9DC4]"
            />

            <p className="text-sm text-slate-700 leading-relaxed text-left mb-8 max-w-3xl mx-auto">
              For someone with misophonia, a trigger sound is never merely &ldquo;annoying.&rdquo; Brain-imaging and autonomic studies confirm that trigger sounds activate an involuntary, rapid threat-and-salience cascade.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1, 2</sup>
            </p>

            <div className="space-y-4 max-w-5xl mx-auto">
              {/* Wide Block 1: Standard Double-Ring Badge (Dark Cyan + Gold Ring) */}
              <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
                <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
                <div className="w-10 h-10 rounded-full bg-[#0A9DC4] text-white flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166] mt-0.5">
                  <HeartPulse className="w-5 h-5 text-white" color="#ffffff" strokeWidth={2.25} />
                </div>
                <div className="pr-2 flex-1 min-w-0">
                  <h3 className="text-[#0c264d] font-bold text-base mb-1">
                    Immediate Autonomic Fight-or-Flight Surge
                  </h3>
                  <p className="text-sm text-slate-700 leading-relaxed text-left">
                    Upon hearing a trigger, the sympathetic nervous system fires within seconds—measurably elevating heart rate and skin conductance (sweating), tightening muscles, and flooding the individual with acute anger, revulsion, or an urgent drive to escape.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup>
                  </p>
                </div>
              </div>

              {/* Wide Block 2: Inverted Twin Double-Ring Badge (Gold + Dark Cyan Ring, Explicit Navy Icon) */}
              <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
                <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
                <div className="w-10 h-10 rounded-full bg-[#ffd166] text-[#0c264d] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0A9DC4] mt-0.5">
                  <Activity className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
                </div>
                <div className="pr-2 flex-1 min-w-0">
                  <h3 className="text-[#0c264d] font-bold text-base mb-1">
                    Salience Network &amp; Anterior Insular Cortex Hyper-Activation
                  </h3>
                  <p className="text-sm text-slate-700 leading-relaxed text-left">
                    Functional MRI studies show heightened activation of the <strong>anterior insular cortex (AIC)</strong>—a core hub of the brain&apos;s salience network that weighs interoceptive body states and emotional priority—locking attention onto trigger noises before top-down calming circuits can intervene.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1, 2</sup>
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* SECTION 2: NETWORK COUPLING (Gold Outer Card — Broadsheet Monograph + Bare Open Icon) */}
          <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              Auditory, Emotional &amp; Motor Network Coupling
            </h2>

            <div className="max-w-5xl mx-auto space-y-4">
              <div className="bg-white rounded-xl border border-gray-200 border-t-2 border-t-[#0A9DC4] shadow-sm p-5 sm:p-6 w-full min-w-0 space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-gray-100">
                  <h3 className="text-[#0c264d] font-bold text-base">
                    Auditory-to-Limbic Cross-Talk
                  </h3>
                  <span className="inline-block max-w-full bg-[#0A9DC4] text-white text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded">
                    Salience Wiring
                  </span>
                </div>
                <p className="text-sm text-slate-700 leading-relaxed text-left">
                  During trigger exposure, the anterior insula exhibits abnormally strong functional connectivity with emotional memory and autonomic hubs—including the amygdala, hippocampus, and ventromedial prefrontal cortex—explaining why the body responds as though facing an urgent threat.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1, 2</sup>
                </p>
              </div>

              <div className="bg-white rounded-xl border border-gray-200 border-t-2 border-t-[#ffd166] shadow-sm p-5 sm:p-6 w-full min-w-0 space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-gray-100">
                  <h3 className="text-[#0c264d] font-bold text-base">
                    Motor Mirroring in Orofacial Cortex
                  </h3>
                  <span className="inline-block max-w-full bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded">
                    Sensory-Motor Link
                  </span>
                </div>
                <p className="text-sm text-slate-700 leading-relaxed text-left">
                  Neuroimaging also reveals elevated resting and trigger-evoked connectivity between auditory/visual cortices and the orofacial ventral premotor cortex—supporting a &ldquo;hyper-mirroring&rdquo; model in which hearing or seeing another person chew or click strongly activates the listener&apos;s own motor representation.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup>
                </p>
              </div>

              {/* Bare Open High-Contrast Icon Callout */}
              <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm relative overflow-hidden w-full min-w-0">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
                <div className="pl-2 flex items-center gap-3 mb-2">
                  <Ear
                    className="w-6 h-6 text-[#0A9DC4] shrink-0"
                    color="#0A9DC4"
                    strokeWidth={2.25}
                  />
                  <h3 className="text-[#0c264d] font-bold text-base leading-snug">
                    Why &ldquo;Just Ignore It&rdquo; Does Not Work
                  </h3>
                </div>
                <p className="pl-2 text-xs text-slate-700 leading-relaxed text-left">
                  Because salience and premotor circuits fire automatically before deliberate reasoning catches up, willpower alone cannot switch off a misophonic trigger response. Practical environmental buffers, nervous-system regulation, and neurodiversity-affirming boundaries work with the brain&apos;s wiring instead of against it.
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
              Back to All About Misophonia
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
                <p>1. Kumar, S., Tansley-Hancock, O., Sedley, W., et al. (2017). The brain basis for misophonia. <i>Current Biology</i>.</p>
                <p>2. Schröder, A., van Wingen, G., Eijsker, N., et al. (2019). Misophonia is associated with altered brain activity in the auditory cortex and salience network. <i>Scientific Reports</i>.</p>
                <p>3. Kumar, S., Dheerendra, P., Erfanian, M., et al. (2021). The motor basis for misophonia. <i>Journal of Neuroscience</i>.</p>
              </div>
            </div>

            {/* BACKGROUND SOURCES: CYAN */}
            <div>
              <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
                Background Sources
              </h4>
              <ul className="list-none text-xs space-y-3 text-slate-600 leading-relaxed text-left p-0 m-0" style={{ textIndent: 0 }}>
                <li>Brout, J. J., Edelstein, M., Erfanian, M., et al. (2018). Investigating misophonia: A review of the empirical literature, clinical implications, and a research agenda. <i>Frontiers in Neuroscience</i>.</li>
                <li>Swedo, S. E., Baguley, D. M., Denys, D., et al. (2022). Consensus definition of misophonia: A Delphi study. <i>Frontiers in Neuroscience</i>.</li>
              </ul>
            </div>
          </div>
        </div>
      )}
    </article>
  );
}