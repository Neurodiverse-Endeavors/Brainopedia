import { useSearchParams } from 'react-router-dom';
import {
  Hand,
  Headphones,
  Home,
  MessageCircle,
  ShieldCheck,
  Stethoscope,
  Users,
  Volume2,
} from 'lucide-react';
import { ImageWithFallback } from '../../figma/ImageWithFallback';

type TabId = 'environment' | 'therapy' | 'communication';

interface MisophoniaSupportProps {
  setCurrentArticle?: (article: string) => void;
  initialTab?: TabId;
}

const tabs: { id: TabId; label: string }[] = [
  { id: 'environment', label: 'Environment & Advocacy' },
  { id: 'therapy', label: 'Therapies & Regulation' },
  { id: 'communication', label: 'Communication & Boundaries' },
];

export function MisophoniaSupport({
  setCurrentArticle,
  initialTab = 'environment',
}: MisophoniaSupportProps) {
  const [searchParams, setSearchParams] = useSearchParams();
  const rawTab = searchParams.get('tab');
  const activeTab: TabId =
    rawTab === 'environment' || rawTab === 'therapy' || rawTab === 'communication'
      ? rawTab
      : initialTab;

  const handleTabChange = (newTab: TabId) => {
    setSearchParams({ tab: newTab }, { replace: true });
  };

  return (
    <article className="max-w-6xl mx-auto text-[#0c264d] font-spartan animate-in fade-in duration-300 w-full min-w-0">
      {/* ===== HEADER WRAPPER (H1 + SINGLE RESPONSIVE BACK BUTTON ONLY) ===== */}
      <div className="pb-6 border-b-4 border-[#0c264d] mb-8 mt-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <h1 className="text-2xl lg:text-3xl font-normal text-[#0c264d] leading-tight min-w-0">
          Support &amp; Management of Misophonia
        </h1>

        <button
          type="button"
          onClick={() => setCurrentArticle?.('misophonia')}
          className="bg-[#ffd166] hover:bg-[#0c264d] text-[#0c264d] hover:text-white font-normal py-2.5 px-4 rounded-lg transition-colors duration-200 flex items-center gap-1.5 whitespace-nowrap shrink-0 shadow-sm self-start md:self-center text-sm"
        >
          <span className="text-lg leading-none">←</span>
          All About Misophonia
        </button>
      </div>

      {/* ===== TAB SUB-NAVIGATION (FULL-WIDTH 3-COLUMN CENTERED GRID) ===== */}
      <div
        role="tablist"
        aria-label="Support and management of misophonia sections"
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

      {/* ===== LEFT-ALIGNED INTRO BELOW TABS (V5.28+ STANDARD) ===== */}
      <div className="mb-8 text-left">
        <p className="text-sm text-slate-700 leading-relaxed text-left">
          While no single treatment removes trigger sensitivity completely, multimodal care—combining calibrated acoustic buffering, specialized cognitive-behavioral and emotion-regulation therapies, and collaborative family or school accommodations—can substantially reduce daily distress and restore participation.
        </p>
      </div>

      {/* =====================================================================
          TAB 1: ENVIRONMENT & ADVOCACY (Cyan #2abcd4 + Navy #0c264d)
      ===================================================================== */}
      {activeTab === 'environment' && (
        <div className="space-y-8">
          {/* SECTION 1: ENVIRONMENTAL & ACOUSTIC MANAGEMENT (Cyan Outer Card — Wide Horizontal Blocks) */}
          <section className="bg-[#2abcd4]/20 border-2 border-[#2abcd4] rounded-xl p-6 shadow-sm flow-root">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              Environmental &amp; Acoustic Management
            </h2>

            <ImageWithFallback
              src="/images/misophonia/misophonia-support-environment-accommodations.webp"
              alt="Editorial illustration of acoustic sound enrichment, calibrated headphones, and quiet room layout for misophonia support"
              className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#2abcd4]"
            />

            <p className="text-sm text-slate-700 leading-relaxed text-left mb-8 max-w-3xl mx-auto">
              Thoughtful environmental design is typically the fastest first line of relief in misophonia.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1, 3</sup> Rather than pursuing total silence around the clock, audiological frameworks aim to soften sharp acoustic contrast while giving individuals predictable agency over their sensory surroundings.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup>
            </p>

            <div className="space-y-4 max-w-5xl mx-auto">
              {/* Wide Block 1: Standard Double-Ring Badge (Navy + Cyan) */}
              <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
                <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
                <div className="w-10 h-10 rounded-full bg-[#0c264d] text-[#2abcd4] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#2abcd4] mt-0.5">
                  <Volume2 className="w-5 h-5 text-[#2abcd4]" color="#2abcd4" strokeWidth={2.25} />
                </div>
                <div className="pr-2 flex-1 min-w-0">
                  <h3 className="text-[#0c264d] font-bold text-base mb-1">
                    Layered Sound Enrichment &amp; Broadband Masking
                  </h3>
                  <p className="text-sm text-slate-700 leading-relaxed text-left">
                    Trigger sounds pop out most starkly in dead-quiet rooms. Running low-level pink noise, brown noise, fans, nature audio, or open-fit ear-level sound generators raises the ambient sound floor—reducing the signal-to-noise spike of chewing, sniffing, or pen clicking without cutting off spoken conversation.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup>
                  </p>
                </div>
              </div>

              {/* Wide Block 2: Inverted Twin Clean Rounded Square (Cyan + Navy) */}
              <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
                <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]"></div>
                <div className="w-10 h-10 rounded-lg bg-[#2abcd4] text-[#0c264d] flex items-center justify-center shrink-0 shadow-sm mt-0.5">
                  <Headphones className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
                </div>
                <div className="pr-2 flex-1 min-w-0">
                  <h3 className="text-[#0c264d] font-bold text-base mb-1">
                    Calibrated Earplugs &amp; ANC Gear Without Over-Occlusion
                  </h3>
                  <p className="text-sm text-slate-700 leading-relaxed text-left">
                    Active noise-canceling (ANC) headphones and acoustic-filter earplugs serve as vital short-term tools during high-density travel, cafeteria meals, or exams.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2, 3</sup> At the same time, audiologists generally advise against wearing deep foam plugs continuously in already quiet environments, as chronic total sound deprivation can turn up central auditory gain and heighten loudness sensitivity.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1, 5</sup>
                  </p>
                </div>
              </div>

              {/* Wide Block 3: Standard Double-Ring Badge (Navy + Cyan) */}
              <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
                <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
                <div className="w-10 h-10 rounded-full bg-[#0c264d] text-[#2abcd4] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#2abcd4] mt-0.5">
                  <Home className="w-5 h-5 text-[#2abcd4]" color="#2abcd4" strokeWidth={2.25} />
                </div>
                <div className="pr-2 flex-1 min-w-0">
                  <h3 className="text-[#0c264d] font-bold text-base mb-1">
                    Predictable Recovery Zones &amp; Visual Sightline Buffering
                  </h3>
                  <p className="text-sm text-slate-700 leading-relaxed text-left">
                    Designating a reliable, low-trigger decompression room at home—and angling desks or seating away from peripheral foot-bouncing, gum-chewing, or snack areas to buffer visual misokinesia cues—allows the sympathetic nervous system to downshift between demanding social blocks.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup>
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* SECTION 2: SCHOOL & WORKPLACE ACCOMMODATIONS (Navy Outer Card — Strictly Icon-Free 3D Accent Cards) */}
          <section className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              Formal Advocacy in School, University &amp; Work
            </h2>

            <p className="text-sm text-slate-700 leading-relaxed text-left mb-8 max-w-3xl mx-auto">
              Even without a standalone DSM-5-TR entry, documented functional impairment from decreased sound tolerance—or co-occurring conditions such as anxiety, ADHD, OCD, or autism—commonly qualifies students and employees for formal sensory accommodations under Section 504, IEPs, university disability services, or the Americans with Disabilities Act (ADA).<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3, 4</sup>
            </p>

            <div className="space-y-4 max-w-5xl mx-auto">
              <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
                <div className="pl-2 space-y-1.5">
                  <h3 className="text-[#0c264d] font-bold text-base border-b border-gray-100 pb-1">
                    K–12 &amp; University Classroom Accommodations (504 / IEP)
                  </h3>
                  <p className="text-sm text-slate-700 leading-relaxed text-left">
                    University decreased-sound-tolerance studies confirm that unaccommodated trigger exposure disrupts lecture focus, exam performance, and campus belonging.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">4</sup> High-yield academic supports include separate or small-group quiet testing rooms, written permission to use filtered earplugs or non-internet brown-noise players during seatwork, preferential perimeter seating near an exit, brief regulation passes without penalty, and snack-free classroom agreements during exams.
                  </p>
                </div>
              </div>

              <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]"></div>
                <div className="pl-2 space-y-1.5">
                  <h3 className="text-[#0c264d] font-bold text-base border-b border-gray-100 pb-1">
                    Workplace Ergonomics &amp; Hybrid Scheduling (ADA Interactive Process)
                  </h3>
                  <p className="text-sm text-slate-700 leading-relaxed text-left">
                    Practical workplace modifications typically carry minimal employer cost: relocating desks away from breakrooms, microwaves, or high-traffic corridors; normalizing ANC headphones during open-office focus hours; permitting camera-framing or muted-mic etiquette during virtual meetings; offering non-meal alternatives to working lunches; and utilizing hybrid or remote schedules for deep concentration tasks.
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
                <p>1. Jastreboff, P. J., &amp; Jastreboff, M. M. (2014). Treatments for decreased sound tolerance (hyperacusis and misophonia). <i>Seminars in Hearing</i>.</p>
                <p>2. Brout, J. J., Edelstein, M., Erfanian, M., et al. (2018). Investigating misophonia: A review of the empirical literature, clinical implications, and a research agenda. <i>Frontiers in Neuroscience</i>.</p>
                <p>3. Potgieter, I., MacDonald, C., Partridge, L., Cima, R., Sheldrake, J., &amp; Hoare, D. J. (2019). Misophonia: A scoping review of research. <i>Journal of Clinical Psychology</i>.</p>
                <p>4. Manning, S., Van Esch, N., &amp; Scheerer, N. E. (2025). Decreased sound tolerance in a Canadian university context. <i>PLOS ONE</i>.</p>
                <p>5. Woolley, M. G., Johnson, H. E., Bowers, E. M., et al. (2025). Psychosocial and audiological characteristics in misophonia: An interdisciplinary comparison study of adults with misophonia to healthy controls. <i>Journal of Otology</i>.</p>
              </div>
            </div>

            {/* BACKGROUND SOURCES: CYAN */}
            <div>
              <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
                Background Sources
              </h4>
              <ul className="list-none text-xs space-y-3 text-slate-600 leading-relaxed text-left p-0 m-0" style={{ textIndent: 0 }}>
                <li>Dozier, T. H. (2015). Counterconditioning treatment for misophonia. <i>Clinical Case Studies</i>.</li>
                <li>Swedo, S. E., Baguley, D. M., Denys, D., et al. (2022). Consensus definition of misophonia: A Delphi study. <i>Frontiers in Neuroscience</i>.</li>
                <li>U.S. Equal Employment Opportunity Commission. (2002). <i>Enforcement Guidance on Reasonable Accommodation and Undue Hardship Under the ADA</i>.</li>
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* =====================================================================
          TAB 2: THERAPIES & REGULATION (Navy #0c264d + Gold #ffd166)
      ===================================================================== */}
      {activeTab === 'therapy' && (
        <div className="space-y-8">
          {/* SECTION 1: EVIDENCE-BASED PSYCHOTHERAPIES (Navy Outer Card — Strictly Icon-Free 3D Accent Cards) */}
          <section className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              Evidence-Based Therapies &amp; Clinical Trials
            </h2>

            <ImageWithFallback
              src="/images/misophonia/misophonia-support-therapy-regulation.webp"
              alt="Diagram showing specialized CBT, transdiagnostic emotion regulation, DBT distress tolerance, and audiological sound counseling for misophonia"
              className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#0c264d]"
            />

            <p className="text-sm text-slate-700 leading-relaxed text-left mb-8 max-w-3xl mx-auto">
              Clinical interventions for misophonia rarely erase underlying trigger detection completely; instead, validated behavioral and audiological protocols retrain attentional locking, soften conditioned muscle-autonomic reflexes, and interrupt secondary anger or shame spirals.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">5, 7</sup>
            </p>

            <div className="space-y-4 max-w-5xl mx-auto">
              <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
                <div className="pl-2 space-y-1.5">
                  <h3 className="text-[#0c264d] font-bold text-base border-b border-gray-100 pb-1">
                    Specialized Misophonia CBT (Amsterdam Protocol &amp; RCT Evidence)
                  </h3>
                  <p className="text-sm text-slate-700 leading-relaxed text-left">
                    Rather than generic talk therapy, the Amsterdam UMC cognitive-behavioral protocol targets core misophonia mechanisms through <strong>task concentration exercises</strong> (shifting hyper-focus off triggers), <strong>counterconditioning and positive affect labeling</strong>, <strong>patient-led stimulus manipulation</strong> (editing or mixing trigger clips to restore agency), and <strong>physiological relaxation</strong>.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3, 5</sup> After an open trial of 90 adults found significant improvement in 48% of patients,<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup> the first evaluator-blinded randomized clinical trial (54 adults) demonstrated marked clinical improvement in 37% of the active CBT group versus 0% on the waitlist, with gains sustained at 1-year follow-up.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">5</sup>
                  </p>
                </div>
              </div>

              <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
                <div className="pl-2 space-y-1.5">
                  <h3 className="text-[#0c264d] font-bold text-base border-b border-gray-100 pb-1">
                    Transdiagnostic Unified Protocol (UP) for Adults &amp; Youth
                  </h3>
                  <p className="text-sm text-slate-700 leading-relaxed text-left">
                    Because misophonia spans intense anger, disgust, anticipatory anxiety, and co-occurring mood symptoms, researchers adapted the <strong>Unified Protocol for Transdiagnostic Treatment of Emotional Disorders (UP)</strong>.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">8, 9</sup> A two-phase adult trial showed strong acceptability and improvements in emotional and behavioral reactivity across 16 weeks,<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">8</sup> and a pediatric randomized controlled trial evaluated transdiagnostic CBT against psychoeducation and relaxation training in children and adolescents.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">9</sup>
                  </p>
                </div>
              </div>

              <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
                <div className="pl-2 space-y-1.5">
                  <h3 className="text-[#0c264d] font-bold text-base border-b border-gray-100 pb-1">
                    Dialectical Behavior Therapy (DBT) &amp; Acceptance-Based Skills
                  </h3>
                  <p className="text-sm text-slate-700 leading-relaxed text-left">
                    Systematic treatment reviews highlight <strong>DBT distress-tolerance and emotion-regulation skills</strong>—such as paced exhale breathing, cold-temperature vagal downshifting, opposite action, and mindfulness of current emotion—alongside Acceptance and Commitment Therapy (ACT) to help individuals ride out sudden fight-or-flight surges without self-blame or verbal outbursts.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2, 7</sup>
                  </p>
                </div>
              </div>

              <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
                <div className="pl-2 space-y-1.5">
                  <h3 className="text-[#0c264d] font-bold text-base border-b border-gray-100 pb-1">
                    Audiological Sound Counseling &amp; Tinnitus Retraining Adaptations
                  </h3>
                  <p className="text-sm text-slate-700 leading-relaxed text-left">
                    Audiologists experienced in decreased sound tolerance often adapt <strong>Tinnitus Retraining Therapy (TRT)</strong> protocols—pairing neurophysiological counseling with enriched background soundscapes or positive acoustic pairings to gradually weaken conditioned autonomic reflex links.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1, 7</sup>
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* SECTION 2: EXPOSURE CAUTION & NEURODIVERGENT-ADAPTED CARE (Gold Outer Card — Centered-Drawer Cards + Bare Open Icon) */}
          <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              Exposure Cautions &amp; Neurodivergent-Adapted Care
            </h2>

            <p className="text-sm text-slate-700 leading-relaxed text-left mb-6 max-w-3xl mx-auto">
              Selecting the right therapeutic fit requires distinguishing misophonia from fear-based phobias and accounting for co-occurring autistic, hyperacusis, or ADHD sensory profiles.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">4, 6, 10</sup>
            </p>

            <div className="max-w-5xl mx-auto space-y-5">
              {/* Card 1: Why Phobia-Style Exposure Backfires (Navy Top Bar) */}
              <div className="bg-white rounded-xl border border-gray-200 border-t-4 border-[#0c264d] shadow-sm overflow-hidden w-full min-w-0">
                <div className="bg-[#f4f4f4]/80 px-5 sm:px-6 py-4 border-b border-gray-200 text-center space-y-1.5">
                  <span className="inline-block max-w-full bg-[#0c264d] text-[#ffd166] text-xs uppercase tracking-wider font-bold px-3 py-1 rounded leading-snug">
                    Clinical Caution
                  </span>
                  <h3 className="text-[#0c264d] font-bold text-base sm:text-lg leading-snug">
                    Why Traditional Habituation Exposure Frequently Backfires
                  </h3>
                </div>
                <div className="p-5 sm:p-6">
                  <p className="text-sm text-slate-700 leading-relaxed text-left">
                    Standard prolonged exposure therapy was built for fear-based phobias, where sitting with a feared cue gradually extinguishes panic. Because misophonia is driven by anger, disgust, and sensory-motor hyper-mirroring rather than fear, unadapted &ldquo;flooding&rdquo; or forced listening rarely produces habituation—and frequently sensitizes the reflex further while eroding trust in therapy.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3, 4</sup> When modern protocols use sound exercises, they rely on collaborative <strong>inhibitory learning</strong>, counterconditioning, and client-controlled stimulus manipulation rather than forced endurance.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">4, 5</sup>
                  </p>
                </div>
              </div>

              {/* Card 2: Neurodivergent-Adapted Care (Gold Top Bar) */}
              <div className="bg-white rounded-xl border border-gray-200 border-t-4 border-[#ffd166] shadow-sm overflow-hidden w-full min-w-0">
                <div className="bg-[#f4f4f4]/80 px-5 sm:px-6 py-4 border-b border-gray-200 text-center space-y-1.5">
                  <span className="inline-block max-w-full bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 text-xs uppercase tracking-wider font-bold px-3 py-1 rounded leading-snug">
                    Autism · Hyperacusis · ADHD
                  </span>
                  <h3 className="text-[#0c264d] font-bold text-base sm:text-lg leading-snug">
                    Tailoring Support for Neurodivergent Sensory Profiles
                  </h3>
                </div>
                <div className="p-5 sm:p-6">
                  <p className="text-sm text-slate-700 leading-relaxed text-left">
                    Because roughly one-quarter to one-third of autistic adults experience clinically elevated misophonia—mediated strongly by heightened auditory and visual sensory sensitivity—clinicians recommend screening for co-occurring loudness pain (hyperacusis) before introducing sound-enrichment devices.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">6, 10</sup> Neurodiversity-affirming therapists also recognize that headphones and quiet breaks often protect against cumulative autistic or ADHD sensory burnout rather than representing &ldquo;maladaptive avoidance,&rdquo; pacing skill practice around daily executive bandwidth.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">6, 10</sup>
                  </p>
                </div>
              </div>

              {/* Bare Open High-Contrast Icon Callout — Medication Context */}
              <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm relative overflow-hidden w-full min-w-0">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
                <div className="pl-2 flex items-center gap-3 mb-2">
                  <Stethoscope
                    className="w-6 h-6 text-[#0c264d] shrink-0"
                    color="#0c264d"
                    strokeWidth={2.25}
                  />
                  <h3 className="text-[#0c264d] font-bold text-base leading-snug">
                    Where Medication Fits in Multimodal Care
                  </h3>
                </div>
                <p className="pl-2 text-xs text-slate-700 leading-relaxed text-left">
                  No medication is currently approved specifically for misophonia, and controlled pharmacological trials remain limited.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">7</sup> When prescribers incorporate medication, they generally target co-occurring anxiety, depression, OCD, or ADHD to lower baseline nervous-system arousal alongside behavioral and environmental supports.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">7</sup>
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
                <p>1. Jastreboff, P. J., &amp; Jastreboff, M. M. (2014). Treatments for decreased sound tolerance (hyperacusis and misophonia). <i>Seminars in Hearing</i>.</p>
                <p>2. Linehan, M. M. (2014). <i>DBT Skills Training Manual</i> (2nd ed.). Guilford Publications.</p>
                <p>3. Schröder, A. E., Vulink, N. C., van Loon, A. J., &amp; Denys, D. A. (2017). Cognitive behavioral therapy is effective in misophonia: An open trial. <i>Journal of Affective Disorders</i>.</p>
                <p>4. Frank, B., &amp; McKay, D. (2019). The suitability of an inhibitory learning approach in exposure when habituation fails: A clinical application to misophonia. <i>Cognitive and Behavioral Practice</i>.</p>
                <p>5. Jager, I. J., Vulink, N. C. C., Bergfeld, I. O., van Loon, A. J. J. M., &amp; Denys, D. A. J. P. (2020). Cognitive behavioral therapy for misophonia: A randomized clinical trial. <i>Depression and Anxiety</i>.</p>
                <p>6. Williams, Z. J., He, J. L., Cascio, C. J., &amp; Woynaroski, T. G. (2021). A review of decreased sound tolerance in autism: Definitions, phenomenology, and potential mechanisms. <i>Neuroscience &amp; Biobehavioral Reviews</i>.</p>
                <p>7. Mattson, S. A., D&apos;Souza, J., Wojcik, K. D., Guzick, A. G., Goodman, W. K., &amp; Storch, E. A. (2023). A systematic review of treatments for misophonia. <i>Personalized Medicine in Psychiatry</i>.</p>
                <p>8. McMahon, K., Cassiello-Robbins, C., Greenleaf, A., Guetta, R., Frazer-Abel, E., Kelley, L., &amp; Rosenthal, M. Z. (2024). The unified protocol for transdiagnostic treatment of emotional disorders for misophonia: A pilot trial exploring acceptability and efficacy. <i>Frontiers in Psychology</i>.</p>
                <p>9. Lewin, A. B., Milgram, L., Cepeda, S. L., et al. (2026). Treatment of youth misophonia: A randomized controlled trial comparing transdiagnostic cognitive-behavioral therapy to psychoeducation and relaxation training. <i>Behavior Therapy</i>.</p>
                <p>10. Smit, D. J. A., Koyuncu, Z., Vulink, N., &amp; Begeer, S. (2026). Misophonia symptoms in autistic adults. <i>Journal of Autism and Developmental Disorders</i>.</p>
              </div>
            </div>

            {/* BACKGROUND SOURCES: CYAN */}
            <div>
              <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
                Background Sources
              </h4>
              <ul className="list-none text-xs space-y-3 text-slate-600 leading-relaxed text-left p-0 m-0" style={{ textIndent: 0 }}>
                <li>Aazh, H., Landgrebe, M., Danesh, A. A., &amp; Moore, B. C. J. (2019). Cognitive behavioral therapy for alleviating the distress caused by tinnitus, hyperacusis, and misophonia: Current perspectives. <i>Psychology Research and Behavior Management</i>.</li>
                <li>Neacsiu, A. D., Beynel, L., Gerlus, N., LaBar, K. S., Bukhari-Parlakturk, N., &amp; Rosenthal, M. Z. (2024). An experimental examination of neurostimulation and cognitive restructuring as potential components for misophonia interventions. <i>Journal of Affective Disorders</i>.</li>
                <li>Reid, A. M., Guzick, A. G., Gernand, A., &amp; Olsen, B. (2016). Intensive cognitive-behavioral therapy for comorbid misophonic and obsessive-compulsive symptoms: A systematic case study. <i>Journal of Obsessive-Compulsive and Related Disorders</i>.</li>
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* =====================================================================
          TAB 3: COMMUNICATION & BOUNDARIES (Gold #ffd166 + Dark Cyan #0A9DC4)
      ===================================================================== */}
      {activeTab === 'communication' && (
        <div className="space-y-8">
          {/* SECTION 1: COMMUNICATION & BOUNDARIES (Gold Outer Card — Wide Horizontal Blocks) */}
          <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              Relational Communication &amp; Boundaries
            </h2>

            <ImageWithFallback
              src="/images/misophonia/misophonia-support-communication-boundaries.webp"
              alt="Supportive family conversation illustrating clear non-verbal cues and flexible mealtime boundaries for misophonia"
              className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#ffd166]"
            />

            <p className="text-sm text-slate-700 leading-relaxed text-left mb-8 max-w-3xl mx-auto">
              Because misophonic reactions tend to be strongest around close family members, roommates, and partners, daily relationship friction is common. Healthy boundaries work best when everyone separates involuntary neurological reflexes from personal blame.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1, 3</sup>
            </p>

            <div className="space-y-4 max-w-5xl mx-auto">
              {/* Wide Block 1: Standard Double-Ring Badge (Dark Cyan + Gold Ring) */}
              <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
                <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
                <div className="w-10 h-10 rounded-full bg-[#0A9DC4] text-white flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166] mt-0.5">
                  <MessageCircle className="w-5 h-5 text-white" color="#ffffff" strokeWidth={2.25} />
                </div>
                <div className="pr-2 flex-1 min-w-0">
                  <h3 className="text-[#0c264d] font-bold text-base mb-1">
                    Neurobiological Externalization (&ldquo;My Reflex, Not Your Fault&rdquo;)
                  </h3>
                  <p className="text-sm text-slate-700 leading-relaxed text-left">
                    Explaining during a calm moment that specific sound patterns trigger an automatic salience and fight-or-flight surge helps loved ones understand that stepping away or wearing earbuds is sensory self-care—not criticism of how they eat or breathe.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1, 3</sup>
                  </p>
                </div>
              </div>

              {/* Wide Block 2: Inverted Twin Clean Rounded Square (Gold + Explicit Navy Icon + Border) */}
              <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
                <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
                <div className="w-10 h-10 rounded-lg bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 flex items-center justify-center shrink-0 shadow-sm mt-0.5">
                  <Hand className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
                </div>
                <div className="pr-2 flex-1 min-w-0">
                  <h3 className="text-[#0c264d] font-bold text-base mb-1">
                    Calm-Weather Scripts &amp; Discreet Safety Signals
                  </h3>
                  <p className="text-sm text-slate-700 leading-relaxed text-left">
                    Attempting to explain misophonia mid-trigger—while heart rate and anger are spiking—often leads to sharp words. Pre-agreed hand signals or brief neutral phrases (&ldquo;taking a two-minute audio reset&rdquo;) allow an immediate, drama-free exit before overload peaks.
                  </p>
                </div>
              </div>

              {/* Wide Block 3: Standard Double-Ring Badge (Dark Cyan + Gold Ring) */}
              <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
                <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
                <div className="w-10 h-10 rounded-full bg-[#0A9DC4] text-white flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166] mt-0.5">
                  <ShieldCheck className="w-5 h-5 text-white" color="#ffffff" strokeWidth={2.25} />
                </div>
                <div className="pr-2 flex-1 min-w-0">
                  <h3 className="text-[#0c264d] font-bold text-base mb-1">
                    Redesigned Shared Rituals &amp; Mealtime Flexibility
                  </h3>
                  <p className="text-sm text-slate-700 leading-relaxed text-left">
                    Adding background music or conversation podcasts during meals, choosing softer or non-crunchy shared snacks, sitting at wider angles, or connecting over board games and walks instead of silent formal dinners preserves family closeness without forced distress.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2, 4</sup>
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* SECTION 2: FAMILY ACCOMMODATION RESEARCH (Dark Cyan Outer Card — Broadsheet Monograph + Bare Open Icon) */}
          <section className="bg-[#0A9DC4]/15 border-2 border-[#0A9DC4] rounded-xl p-6 shadow-sm flow-root">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              Balancing Supportive Scaffolding &amp; Family Accommodation
            </h2>

            <p className="text-sm text-slate-700 leading-relaxed text-left mb-6 max-w-3xl mx-auto">
              Pediatric clinical research highlights a delicate household balance: compassionate accommodations lower daily friction, yet reorganizing all family life around complete trigger avoidance can inadvertently deepen isolation and tension.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">4, 5</sup>
            </p>

            <div className="max-w-5xl mx-auto space-y-4">
              {/* Monograph Sheet 1: Pediatric Family Accommodation Study */}
              <div className="bg-white rounded-xl border border-gray-200 border-t-2 border-t-[#0A9DC4] shadow-sm p-5 sm:p-6 w-full min-w-0 space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-gray-100">
                  <h3 className="text-[#0c264d] font-bold text-base">
                    What Pediatric Family Accommodation Studies Show
                  </h3>
                  <span className="inline-block max-w-full bg-[#0A9DC4] text-white text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded">
                    Clinical Cohort Data
                  </span>
                </div>
                <p className="text-sm text-slate-700 leading-relaxed text-left">
                  In a comparative study of youth ages 8 to 17 with misophonia versus anxiety disorders, 98% of misophonia families reported weekly routine modifications or avoidance assistance—significantly higher than anxiety peers—and higher overall family accommodation scores independently predicted greater youth misophonia severity and externalizing outbursts.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">5</sup>
                </p>
              </div>

              {/* Monograph Sheet 2: Adaptive Scaffolding vs. Eggshell Traps */}
              <div className="bg-white rounded-xl border border-gray-200 border-t-2 border-t-[#ffd166] shadow-sm p-5 sm:p-6 w-full min-w-0 space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-gray-100">
                  <h3 className="text-[#0c264d] font-bold text-base">
                    Adaptive Scaffolding vs. Household &ldquo;Walking on Eggshells&rdquo;
                  </h3>
                  <span className="inline-block max-w-full bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded">
                    Family Balance
                  </span>
                </div>
                <p className="text-sm text-slate-700 leading-relaxed text-left">
                  Family-based CBT encourages <strong>adaptive scaffolding</strong>—such as background mealtime audio, filtered earbuds, and brief regulation breaks that keep a child or partner connected to daily life—while gradually stepping back from patterns that leave siblings or partners policing normal breathing or eating in separate rooms permanently.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">4, 5</sup>
                </p>
              </div>

              {/* Bare Open High-Contrast Icon Callout — Post-Trigger Repair */}
              <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm relative overflow-hidden w-full min-w-0">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
                <div className="pl-2 flex items-center gap-3 mb-2">
                  <Users
                    className="w-6 h-6 text-[#0A9DC4] shrink-0"
                    color="#0A9DC4"
                    strokeWidth={2.25}
                  />
                  <h3 className="text-[#0c264d] font-bold text-base leading-snug">
                    Practicing Brief, Shame-Free Post-Trigger Repair
                  </h3>
                </div>
                <p className="pl-2 text-xs text-slate-700 leading-relaxed text-left">
                  When an unexpected trigger sparks an abrupt glare, snappy remark, or sudden exit, waiting until physiological arousal cools before offering a concise repair (&ldquo;My sound reflex spiked hard—thank you for giving me a minute to reset&rdquo;) protects both the person&apos;s dignity and household warmth.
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
                <p>1. Cavanna, A. E., &amp; Seri, S. (2015). Misophonia: Current perspectives. <i>Neuropsychiatric Disease and Treatment</i>.</p>
                <p>2. Muller, D., Khemlani-Patel, S., &amp; Neziroglu, F. (2018). Cognitive-behavioral therapy for an adolescent female presenting with misophonia: A case example. <i>Clinical Case Studies</i>.</p>
                <p>3. Swedo, S. E., Baguley, D. M., Denys, D., et al. (2022). Consensus definition of misophonia: A Delphi study. <i>Frontiers in Neuroscience</i>.</p>
                <p>4. Dover, N., &amp; McGuire, J. F. (2023). Family-based cognitive behavioral therapy for youth with misophonia: A case report. <i>Cognitive and Behavioral Practice</i>.</p>
                <p>5. Storch, E. A., Guzick, A. G., D&apos;Souza, J., et al. (2024). Family accommodation in children and adolescents with misophonia. <i>Behavior Therapy</i>.</p>
              </div>
            </div>

            {/* BACKGROUND SOURCES: CYAN */}
            <div>
              <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
                Background Sources
              </h4>
              <ul className="list-none text-xs space-y-3 text-slate-600 leading-relaxed text-left p-0 m-0" style={{ textIndent: 0 }}>
                <li>Edelstein, M., Brang, D., Rouw, R., &amp; Ramachandran, V. S. (2013). Misophonia: Physiological investigations and case descriptions. <i>Frontiers in Human Neuroscience</i>.</li>
                <li>Guzick, A. G., Cervin, M., Smith, E. E. A., et al. (2023). Clinical characteristics, impairment, and psychiatric morbidity in 102 youth with misophonia. <i>Journal of Affective Disorders</i>.</li>
                <li>Jager, I., de Koning, P., Bost, T., Denys, D., &amp; Vulink, N. (2020). Misophonia: Phenomenology, comorbidity and demographics in a large sample. <i>PLOS ONE</i>.</li>
              </ul>
            </div>
          </div>
        </div>
      )}
    </article>
  );
}