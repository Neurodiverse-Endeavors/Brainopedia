import { useSearchParams } from 'react-router-dom';
import {
  Headphones,
  Users,
  Zap,
  Moon,
  SlidersHorizontal,
  BatteryLow,
  Pill,
  Scale,
  ShieldCheck,
  Compass,
  MessageSquare,
  CalendarCheck,
  Sparkles,
  LifeBuoy,
} from 'lucide-react';
import { ImageWithFallback } from '../figma/ImageWithFallback';

type TabId = 'self-medication' | 'profiles' | 'recovery';

interface SubstancesSelfMedicationProps {
  setCurrentArticle?: (article: string) => void;
  initialTab?: TabId;
}

const tabs: { id: TabId; label: string }[] = [
  { id: 'self-medication', label: 'Why Self-Medication Happens' },
  { id: 'profiles', label: 'Neurotype Patterns & Medication' },
  { id: 'recovery', label: 'Affirming Recovery & Support' },
];

const neurotypeProfiles = [
  {
    name: 'ADHD & Executive Braking',
    tag: 'Dopamine · Impulse Friction',
    subtitle: 'Stimulation Seeking & Prefrontal Regulation',
    citation: '1',
    topBar: 'border-t-4 border-[#0c264d]',
    tagClass: 'bg-[#0c264d] text-[#ffd166]',
    summary:
      'Longitudinal meta-analyses associate childhood ADHD with roughly two to three times the likelihood of developing a later substance use disorder compared with neurotypical peers. Underactive baseline dopamine signaling can drive subconscious stimulation hunting—through heavy caffeine, nicotine, cannabis to slow racing thoughts, or illicit stimulants—while executive braking friction makes pausing an established habit loop more taxing.',
  },
  {
    name: 'Autism & Co-Occurring AuDHD',
    tag: 'Sensory Relief · Dual Wiring',
    subtitle: 'Lower Casual Social Drinking, Higher Functional Coping',
    citation: '4, 5',
    topBar: 'border-t-4 border-[#ffd166]',
    tagClass: 'bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25',
    summary:
      'Autistic adolescents and adults are generally less likely than non-autistic peers to binge-drink casually at parties, yet mixed-methods research indicates that autistic people who do use substances are nearly nine times as likely to report managing behavioral or sensory overload. Large Swedish population registry cohorts further show that substance-related risks among autistic individuals climb steeply when autism co-occurs with ADHD (AuDHD), combining sensory exhaustion with impulsive relief-seeking.',
  },
  {
    name: 'Learning Differences, Masking & Chronic Shame',
    tag: 'Academic Trauma · Rejection Stress',
    subtitle: 'Secondary Anxiety From Unrecognized Support Needs',
    citation: '',
    topBar: 'border-t-4 border-[#0c264d]',
    tagClass: 'bg-[#0c264d] text-[#ffd166]',
    summary:
      'Growing up with unrecognized dyslexia, dyscalculia, dyspraxia, or sensory processing differences frequently layers years of classroom shame, social rejection, and performance dread onto daily life. When young people internalize the belief that they are simply "not trying hard enough," substances can become a way to numb anticipatory dread or escape chronic feelings of inadequacy.',
  },
];

const recoveryAdaptations = [
  {
    name: 'Group Formats & Sensory Environments',
    tag: 'Sensory Load · Structure',
    subtitle: 'Replacing Unstructured Crowd Demands With Predictable Access',
    citation: '2, 3',
    topBar: 'border-t-4 border-[#576d8e]',
    tagClass: 'bg-[#576d8e] text-[#ffd166]',
    friction:
      'Mandatory, unstructured group circles often take place in bright, echoing rooms with cross-talk, unpredictable turn-taking, and unspoken social rules that rapidly deplete executive and sensory reserves.',
    adaptation:
      'Offer individual neurodiversity-adapted CBT, written agendas ahead of sessions, virtual or camera-optional attendance, and quiet sensory accommodations so energy stays focused on recovery rather than social performance.',
  },
  {
    name: 'Communication & Literal Clarity',
    tag: 'Concrete Planning · Clear Language',
    subtitle: 'Moving Beyond Abstract Slogans & Metaphors',
    citation: '3',
    topBar: 'border-t-4 border-[#ffd166]',
    tagClass: 'bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25',
    friction:
      'Heavy reliance on idioms, abstract recovery slogans, or vague prompts ("just surrender the feeling") can create confusion for literal thinkers rather than offering usable daily tools.',
    adaptation:
      'Build explicit, concrete "if–then" relapse-prevention and harm-reduction plans mapped to specific sensory, social, or executive triggers during the week.',
  },
  {
    name: 'Alexithymia & Interoception',
    tag: 'Body Cues · Processing Time',
    subtitle: 'Preventing Misinterpretation of Flat Affect as "Denial"',
    citation: '1, 3',
    topBar: 'border-t-4 border-[#576d8e]',
    tagClass: 'bg-[#576d8e] text-[#ffd166]',
    friction:
      'Co-occurring alexithymia (difficulty identifying or naming emotions on the spot) and differences in facial expression are sometimes misread by clinicians as resistance, detachment, or lack of motivation.',
    adaptation:
      'Allow extra processing time, welcome written reflections between appointments, and track concrete physical warning signs—such as jaw tension, sound sensitivity, or sleep drops—that precede cravings.',
  },
  {
    name: 'Integrated Dual-Diagnosis Support',
    tag: 'Whole-Person Care · Continuity',
    subtitle: 'Closing the "Sobriety First, Neurotype Later" Gap',
    citation: '2, 3',
    topBar: 'border-t-4 border-[#ffd166]',
    tagClass: 'bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25',
    friction:
      'Siloed programs that require total abstinence before evaluating or accommodating ADHD, autism, or sensory overload remove a person’s primary coping tool while leaving raw neurological distress unaddressed.',
    adaptation:
      'Coordinate addiction care alongside sensory accommodations, sleep support, anxiety care, and carefully monitored neurodevelopmental support from the start.',
  },
];

export function SubstancesSelfMedication({
  setCurrentArticle,
  initialTab = 'self-medication',
}: SubstancesSelfMedicationProps) {
  const [searchParams, setSearchParams] = useSearchParams();
  const rawTab = searchParams.get('tab');
  const activeTab: TabId =
    rawTab === 'self-medication' || rawTab === 'profiles' || rawTab === 'recovery'
      ? rawTab
      : initialTab;

  const handleTabChange = (tabId: TabId) => {
    setSearchParams({ tab: tabId }, { replace: true });
  };

  const introBorderClass =
    activeTab === 'self-medication'
      ? 'border-[#2abcd4]'
      : activeTab === 'profiles'
        ? 'border-[#0c264d]'
        : 'border-[#576d8e]';

  return (
    <article className="max-w-6xl mx-auto text-[#0c264d] font-spartan animate-in fade-in duration-300 w-full min-w-0">
      {/* Header Area */}
      <div className="pb-2 border-b-2 border-[#0c264d] mb-6 flex flex-col md:flex-row md:items-center md:justify-between gap-3">
        <h1 className="text-3xl text-[#0c264d] font-normal">
          Substances &amp; Self-Medication
        </h1>

        <button
          type="button"
          onClick={() => setCurrentArticle?.('home')}
          className="bg-[#ffd166] hover:bg-[#0c264d] text-[#0c264d] hover:text-white font-normal py-3 px-6 rounded-lg transition-colors duration-200 flex items-center gap-2 whitespace-nowrap shrink-0 shadow-sm self-start md:self-center text-sm"
        >
          <span className="text-xl">←</span>
          Back to Home
        </button>
      </div>

      {/* ===== TAB SUB-NAVIGATION (3-Column Full-Width Centered Grid) ===== */}
      <div
        role="tablist"
        aria-label="Substances and Self-Medication sections"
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
              className={`w-full px-6 py-3 rounded-md transition-colors duration-200 font-normal text-center flex items-center justify-center ${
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

      {/* Centered Intro Graphic & Paragraph */}
      <div className="mb-8">
        <ImageWithFallback
          src="/images/mental-health/all-about-substances-self-medication.webp"
          alt="All About Substances & Self-Medication"
          className={`block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border ${introBorderClass}`}
        />
        <p className="text-slate-700 leading-relaxed text-sm max-w-3xl mx-auto text-center">
          Substances and self-medication in neurodivergent individuals often serve as a temporary coping mechanism for managing sensory overload, social anxiety, and emotional dysregulation. Understanding the underlying needs and triggers is crucial for providing affirming, effective support.
        </p>
      </div>

      {/* =====================================================================
          TAB 1: WHY SELF-MEDICATION HAPPENS (Cyan #2abcd4 + Navy #0c264d)
      ===================================================================== */}
      {activeTab === 'self-medication' && (
        <div className="space-y-8">
          {/* SECTION 1: FUNCTIONAL SELF-MEDICATION (Cyan Outer Card) */}
          <section className="bg-[#2abcd4]/20 border-2 border-[#2abcd4] rounded-xl p-6 shadow-sm flow-root">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              Functional Self-Medication: What Job Is the Substance Doing?
            </h2>

            <ImageWithFallback
              src="/images/mental-health/mental-health-substances-tab1-sensory-dimmer.webp"
              alt="Conceptual illustration showing how neurodivergent individuals may reach for substances as a temporary dimmer switch for sensory glare, social masking strain, and racing thoughts"
              className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#2abcd4]"
            />

            <p className="text-sm text-slate-700 leading-relaxed text-left mb-8 max-w-3xl mx-auto">
              Public conversations often assume substance use starts mainly for thrill-seeking or social partying. Under the clinical <strong>Self-Medication Hypothesis</strong>, however, people frequently gravitate toward specific substances to soothe painful, unaddressed internal states.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup> For undiagnosed or under-supported neurodivergent teens and adults, alcohol, cannabis, nicotine, or stimulants often begin as an improvised tool for surviving daily sensory, social, or executive strain.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup>
            </p>

            {/* 2x2 Grid — Double-Ring Circles & Squares (Icon + Title Top Row, Full-Width Text Underneath) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-5xl mx-auto">
              {/* Card 1: Standard Double-Ring Circle (Navy + Cyan) */}
              <div className="p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden flex flex-col">
                <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
                <div className="flex items-center gap-3.5 mb-3 pr-2">
                  <div className="w-10 h-10 rounded-full bg-[#0c264d] text-[#2abcd4] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#2abcd4]">
                    <Headphones className="w-5 h-5 text-[#2abcd4]" color="#2abcd4" strokeWidth={2.25} />
                  </div>
                  <h3 className="text-[#0c264d] font-bold text-base leading-snug">
                    Sensory Quieting &amp; Overload Relief
                  </h3>
                </div>
                <p className="text-xs text-slate-700 leading-relaxed text-left pr-2">
                  Central nervous system depressants or cannabis are often used like a fast-acting dimmer switch when fluorescent lighting, background noise, or cumulative tactile overload push the nervous system past capacity.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup>
                </p>
              </div>

              {/* Card 2: Inverted Twin Double-Ring Circle (Cyan + Navy) */}
              <div className="p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden flex flex-col">
                <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]"></div>
                <div className="flex items-center gap-3.5 mb-3 pr-2">
                  <div className="w-10 h-10 rounded-full bg-[#2abcd4] text-[#0c264d] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0c264d]">
                    <Users className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
                  </div>
                  <h3 className="text-[#0c264d] font-bold text-base leading-snug">
                    &ldquo;Liquid Unmasking&rdquo; &amp; Social Fatigue
                  </h3>
                </div>
                <p className="text-xs text-slate-700 leading-relaxed text-left pr-2">
                  Sustained camouflaging carries measurable psychological and physiological stress.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3, 4</sup> Many adults discover that drinking temporarily dulls self-monitoring during work events, dating, or group gatherings—gradually tying social connection to substance use.
                </p>
              </div>

              {/* Card 3: Inverted Twin Double-Ring Square (Cyan + Navy) */}
              <div className="p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden flex flex-col">
                <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]"></div>
                <div className="flex items-center gap-3.5 mb-3 pr-2">
                  <div className="w-10 h-10 rounded-lg bg-[#2abcd4] text-[#0c264d] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0c264d]">
                    <Zap className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
                  </div>
                  <h3 className="text-[#0c264d] font-bold text-base leading-snug">
                    Dopamine Seeking &amp; Task Initiation
                  </h3>
                </div>
                <p className="text-xs text-slate-700 leading-relaxed text-left pr-2">
                  High-dose caffeine, nicotine, or non-prescribed stimulants may be used to jump-start stalled executive functioning, quiet internal restlessness, or push through looming deadlines during burnout.
                </p>
              </div>

              {/* Card 4: Standard Double-Ring Square (Navy + Cyan) */}
              <div className="p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden flex flex-col">
                <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
                <div className="flex items-center gap-3.5 mb-3 pr-2">
                  <div className="w-10 h-10 rounded-lg bg-[#0c264d] text-[#2abcd4] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#2abcd4]">
                    <Moon className="w-5 h-5 text-[#2abcd4]" color="#2abcd4" strokeWidth={2.25} />
                  </div>
                  <h3 className="text-[#0c264d] font-bold text-base leading-snug">
                    Sleep Onset &amp; Emotional Shutoff
                  </h3>
                </div>
                <p className="text-xs text-slate-700 leading-relaxed text-left pr-2">
                  Delayed circadian rhythms, racing evening thoughts, and co-occurring anxiety lead many neurodivergent adults to rely on nightcaps or sedatives simply to fall asleep.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup>
                </p>
              </div>
            </div>

            {/* Bare Open High-Contrast Icon Note */}
            <div className="mt-5 max-w-5xl mx-auto bg-white p-5 rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
              <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
              <div className="pl-2 flex items-center gap-3 mb-2">
                <SlidersHorizontal
                  className="w-6 h-6 text-[#0c264d] shrink-0"
                  color="#0c264d"
                  strokeWidth={2.25}
                />
                <h3 className="text-[#0c264d] font-bold text-base leading-snug">
                  Understanding Reasons Is Not Excusing Harm
                </h3>
              </div>
              <p className="pl-2 text-xs text-slate-700 leading-relaxed text-left">
                Recognizing the regulatory job a substance performs does not minimize its physical or emotional toll—it reveals which underlying sensory, mental health, or executive needs require safer support so recovery can hold.
              </p>
            </div>
          </section>

          {/* SECTION 2: WHY LANGUAGE SHIFTED (Navy Outer Card — Strictly Icon-Free 3D Accent Cards) */}
          <section className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              Why Clinical Language Moved Beyond &ldquo;Substance Abuse&rdquo;
            </h2>

            <p className="text-sm text-slate-700 leading-relaxed text-left mb-8 max-w-3xl mx-auto">
              Modern diagnostic manuals retired the label &ldquo;substance abuse&rdquo; in favor of <strong>Substance Use Disorder</strong> across a mild-to-severe continuum, recognizing that moralizing terms routinely deter people from asking for help early.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-5xl mx-auto">
              <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
                <div className="pl-2 space-y-2">
                  <h3 className="text-[#0c264d] font-bold text-base border-b border-gray-100 pb-1">
                    Lowering the Shame Barrier
                  </h3>
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    Many neurodivergent people already carry years of criticism over executive struggles, sensory meltdowns, or missed social cues. Framing substance reliance as a treatable health and regulation crossover—rather than a character flaw—makes honest conversations with clinicians far safer.
                  </p>
                </div>
              </div>

              <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]"></div>
                <div className="pl-2 space-y-2">
                  <h3 className="text-[#0c264d] font-bold text-base border-b border-gray-100 pb-1">
                    Catching Grey-Area Coping Early
                  </h3>
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    Self-medication often builds quietly—such as needing alcohol before every social gathering or cannabis every night to sleep—long before it resembles stereotypical crisis tropes. Spectrum-based language encourages practical adjustments before physical dependence deepens.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* SECTION 3: THE REBOUND LOOP (Cyan Outer Card — Scientific Cascade) */}
          <section className="bg-[#2abcd4]/20 border-2 border-[#2abcd4] rounded-xl p-6 shadow-sm flow-root">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              The Rebound Loop: How Short-Term Relief Fuels Burnout
            </h2>

            <ImageWithFallback
              src="/images/mental-health/mental-health-substances-tab1-burnout-cycle.webp"
              alt="Diagram showing the three-part self-medication rebound cycle from brief nervous-system relief to neurochemical rebound sensitivity and deepened neurodivergent burnout"
              className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#2abcd4]"
            />

            <p className="text-sm text-slate-700 leading-relaxed text-left mb-8 max-w-3xl mx-auto">
              Substances that initially soften sensory glare or social dread typically borrow calm from tomorrow&apos;s nervous system, creating a biological feedback loop that accelerates neurodivergent burnout.
            </p>

            {/* Scientific Cascade — Non-Numbered Semantic Stage Pills */}
            <div className="max-w-5xl mx-auto relative pl-6 sm:pl-8 space-y-5">
              <div className="absolute left-2 sm:left-3 top-4 bottom-4 w-0.5 bg-[#0c264d]/30"></div>

              <div className="relative bg-white p-5 rounded-xl border border-gray-200 shadow-sm">
                <div className="absolute -left-[22px] sm:-left-[26px] top-6 w-3 h-3 rounded-full bg-[#0c264d] ring-4 ring-white"></div>
                <div className="flex items-center gap-3.5 mb-2.5">
                  <div className="w-10 h-10 rounded-full bg-[#0c264d] text-[#2abcd4] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#2abcd4]">
                    <SlidersHorizontal className="w-5 h-5 text-[#2abcd4]" color="#2abcd4" strokeWidth={2.25} />
                  </div>
                  <div className="flex flex-wrap items-center gap-2.5 min-w-0">
                    <span className="bg-[#0c264d] text-[#2abcd4] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                      Short-Term Shift
                    </span>
                    <h3 className="text-[#0c264d] font-bold text-base leading-snug">
                      Temporary Nervous-System Dampening
                    </h3>
                  </div>
                </div>
                <p className="text-sm text-slate-700 leading-relaxed text-left">
                  Alcohol, cannabis, or sedatives briefly boost calming neurotransmitters or blunt sensory and social alarm signals, allowing a person to push past genuine exhaustion limits instead of resting or leaving an overwhelming setting.
                </p>
              </div>

              <div className="relative bg-white p-5 rounded-xl border border-gray-200 shadow-sm">
                <div className="absolute -left-[22px] sm:-left-[26px] top-6 w-3 h-3 rounded-full bg-[#2abcd4] ring-4 ring-white"></div>
                <div className="flex items-center gap-3.5 mb-2.5">
                  <div className="w-10 h-10 rounded-full bg-[#2abcd4] text-[#0c264d] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0c264d]">
                    <Zap className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
                  </div>
                  <div className="flex flex-wrap items-center gap-2.5 min-w-0">
                    <span className="bg-[#2abcd4] text-[#0c264d] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                      Next-Day Rebound
                    </span>
                    <h3 className="text-[#0c264d] font-bold text-base leading-snug">
                      Fragmented Sleep &amp; Heightened Sensory Gain
                    </h3>
                  </div>
                </div>
                <p className="text-sm text-slate-700 leading-relaxed text-left">
                  As the substance clears, excitatory signaling rebounds while restorative REM sleep drops—leaving noises sharper, emotions rawer, and executive focus noticeably lower the next day.
                </p>
              </div>

              <div className="relative bg-white p-5 rounded-xl border border-gray-200 shadow-sm">
                <div className="absolute -left-[22px] sm:-left-[26px] top-6 w-3 h-3 rounded-full bg-[#0c264d] ring-4 ring-white"></div>
                <div className="flex items-center gap-3.5 mb-2.5">
                  <div className="w-10 h-10 rounded-full bg-[#0c264d] text-[#2abcd4] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#2abcd4]">
                    <BatteryLow className="w-5 h-5 text-[#2abcd4]" color="#2abcd4" strokeWidth={2.25} />
                  </div>
                  <div className="flex flex-wrap items-center gap-2.5 min-w-0">
                    <span className="bg-[#0c264d] text-[#2abcd4] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                      Cumulative Drain
                    </span>
                    <h3 className="text-[#0c264d] font-bold text-base leading-snug">
                      Shrinking Window of Tolerance &amp; Deeper Burnout
                    </h3>
                  </div>
                </div>
                <p className="text-sm text-slate-700 leading-relaxed text-left">
                  Because baseline sensory tolerance and executive energy shrink further during rebound, everyday demands feel even harder to tolerate without the substance—locking burnout and self-medication together until the underlying load is reduced.
                </p>
              </div>
            </div>
          </section>

          {/* BOTTOM BACK BUTTON */}
          <div className="mt-8 mb-12 flex justify-end w-full clear-both">
            <button
              type="button"
              onClick={() => setCurrentArticle?.('home')}
              className="bg-[#ffd166] hover:bg-[#0c264d] text-[#0c264d] hover:text-white font-normal py-3 px-6 rounded-lg transition-colors duration-200 flex items-center gap-2 whitespace-nowrap shrink-0 shadow-sm text-sm"
            >
              <span className="text-xl">←</span>
              Back to Home
            </button>
          </div>

          {/* ===== REFERENCES SECTION (TAB 1) ===== */}
          <div className="clear-both mt-16 font-spartan">
            <h3 className="font-bold mb-5 text-xl text-[#0c264d]">References</h3>

            {/* CITED STUDIES: GREEN */}
            <div className="mb-6">
              <h4 className="text-sm uppercase tracking-wider text-[#10b981] font-bold mb-3 border-b border-[#10b981] border-opacity-20 pb-1">
                Cited Studies &amp; Statistics
              </h4>
              <div className="text-xs space-y-3 text-slate-600 leading-relaxed text-left" style={{ textIndent: 0 }}>
                <p>1. Khantzian, E. J. (1997). The self-medication hypothesis of substance use disorders: A reconsideration and recent applications. <i>Harvard Review of Psychiatry</i>.</p>
                <p>2. Weir, E., Allison, C., &amp; Baron-Cohen, S. (2021). Understanding the substance use of autistic adolescents and adults: A mixed-methods approach. <i>The Lancet Psychiatry</i>.</p>
                <p>3. Khudiakova, V., Russell, E., Sowden-Carvalho, S., &amp; Surtees, A. D. R. (2024). A systematic review and meta-analysis of mental health outcomes associated with camouflaging in autistic people. <i>Research in Autism Spectrum Disorders</i>.</p>
                <p>4. Conde-Pumpido Zubizarreta, S., Isaksson, J., Faresjö, Å., et al. (2025). The impact of camouflaging autistic traits on psychological and physiological stress: A co-twin control study. <i>Molecular Autism</i>.</p>
              </div>
            </div>

            {/* BACKGROUND SOURCES: CYAN */}
            <div>
              <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
                Background Sources
              </h4>
              <ul className="list-none text-xs space-y-3 text-slate-600 leading-relaxed text-left p-0 m-0" style={{ textIndent: 0 }}>
                <li>American Psychiatric Association. (2022). <i>Diagnostic and Statistical Manual of Mental Disorders</i> (5th ed., text rev.). American Psychiatric Publishing.</li>
                <li>Raymaker, D. M., et al. (2020). &lsquo;Having All of Your Internal Resources Exhausted Beyond Measure&rsquo;: An Exploratory Study of Autistic Burnout. <i>Autism in Adulthood</i>.</li>
                <li>Substance Abuse and Mental Health Services Administration. (2020). <i>Substance Use Disorder Treatment for People With Co-Occurring Disorders</i>. SAMHSA Treatment Improvement Protocol Series.</li>
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* =====================================================================
          TAB 2: NEUROTYPE PATTERNS & MEDICATION (Navy #0c264d + Gold #ffd166)
      ===================================================================== */}
      {activeTab === 'profiles' && (
        <div className="space-y-8">
          {/* SECTION 1: NEUROTYPE PATTERNS (Gold Outer Card — Centered Top Header Drawers) */}
          <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              How Vulnerability Differs Across Neurodivergent Profiles
            </h2>

            <ImageWithFallback
              src="/images/mental-health/mental-health-substances-tab2-neurotype-patterns.webp"
              alt="Diagram comparing distinct self-medication drivers across ADHD dopamine regulation, autistic sensory overload, AuDHD dual wiring, and learning-difference shame"
              className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#ffd166]"
            />

            <p className="text-sm text-slate-700 leading-relaxed text-left mb-8 max-w-3xl mx-auto">
              Different neurodevelopmental profiles interact with substances in distinct ways. Looking at whether a person is seeking dopamine stimulation, sensory quiet, or relief from chronic rejection helps families and clinicians spot risk patterns accurately.
            </p>

            {/* Full-Width Cards With Centered Top Header Drawers */}
            <div className="max-w-5xl mx-auto space-y-5">
              {neurotypeProfiles.map((profile) => (
                <div
                  key={profile.name}
                  className={`bg-white rounded-xl border border-gray-200 ${profile.topBar} shadow-sm overflow-hidden`}
                >
                  <div className="bg-[#f4f4f4]/80 px-6 py-4 border-b border-gray-200 text-center space-y-1.5">
                    <span
                      className={`${profile.tagClass} inline-block max-w-full text-xs uppercase tracking-wider font-bold px-3 py-1 rounded leading-snug`}
                    >
                      {profile.tag}
                    </span>
                    <h3 className="text-[#0c264d] font-bold text-base sm:text-lg leading-snug">
                      {profile.name}
                      {profile.citation && (
                        <sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">
                          {profile.citation}
                        </sup>
                      )}
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed max-w-2xl mx-auto">
                      {profile.subtitle}
                    </p>
                  </div>
                  <div className="p-6">
                    <p className="text-sm text-slate-700 leading-relaxed text-left">
                      {profile.summary}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* SECTION 2: INTERPERSONAL VULNERABILITY (Navy Outer Card — Strictly Icon-Free 3D Accent Cards) */}
          <section className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              Interpersonal Vulnerability &amp; Social Coercion
            </h2>

            <p className="text-sm text-slate-700 leading-relaxed text-left mb-8 max-w-3xl mx-auto">
              Substance-related risk in neurodivergence is social as well as neurochemical. In mixed-methods research, autistic respondents were more than four times as likely as non-autistic peers to report vulnerability around substances—including being pressured, tricked, or coerced into use.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">5</sup>
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-5xl mx-auto">
              <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
                <div className="pl-2 space-y-2">
                  <h3 className="text-[#0c264d] font-bold text-base border-b border-gray-100 pb-1">
                    Camouflaging to Belong
                  </h3>
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    Teens and young adults who have experienced bullying or social exclusion may copy heavy drinking or drug routines to be accepted into a peer group, or struggle to decode subtle exit cues when a gathering turns unsafe.
                  </p>
                </div>
              </div>

              <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
                <div className="pl-2 space-y-2">
                  <h3 className="text-[#0c264d] font-bold text-base border-b border-gray-100 pb-1">
                    Literal Trust &amp; Explicit Safety Scripts
                  </h3>
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    Taking peers at face value (&ldquo;try this, it helps you relax&rdquo;) can expose trusting youth to unfamiliar substances or financial exploitation. Practicing direct refusal scripts and pre-arranged exit texts builds concrete protection without shaming social desire.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* SECTION 3: THE ADHD MEDICATION PARADOX (Gold Outer Card — Clean Rounded-Square Badges) */}
          <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              The ADHD Medication Paradox: Context &amp; Clinical Evidence
            </h2>

            <ImageWithFallback
              src="/images/mental-health/mental-health-substances-tab2-medication-paradox.webp"
              alt="Educational comparison chart illustrating how appropriately prescribed and monitored ADHD medication supports baseline regulation rather than driving substance misuse"
              className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#ffd166]"
            />

            <p className="text-sm text-slate-700 leading-relaxed text-left mb-8 max-w-3xl mx-auto">
              Families and late-diagnosed adults understandably ask whether prescribed stimulant medications heighten addiction risk. Large-scale epidemiological data help separate common fears from clinical reality while highlighting where careful monitoring matters.
            </p>

            <div className="max-w-5xl mx-auto space-y-4">
              {/* Card 1: Standard Rounded Square (Navy + Gold) */}
              <div className="p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
                <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
                <div className="flex items-center gap-3.5 mb-3 pr-2">
                  <div className="w-10 h-10 rounded-lg bg-[#0c264d] text-[#ffd166] flex items-center justify-center shrink-0 shadow-sm">
                    <Pill className="w-5 h-5 text-[#ffd166]" color="#ffd166" strokeWidth={2.25} />
                  </div>
                  <h3 className="text-[#0c264d] font-bold text-base leading-snug">
                    What Population Registry Studies Show
                  </h3>
                </div>
                <p className="text-sm text-slate-700 leading-relaxed text-left pr-2">
                  National Swedish register analyses and multi-million-patient healthcare claims cohorts consistently find no evidence that prescribed ADHD stimulant treatment increases substance use disorder rates—and instead report significantly fewer substance-related episodes during active medicated periods compared with unmedicated periods in the same individuals.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup>
                </p>
              </div>

              {/* Card 2: Inverted Twin Rounded Square (Gold + Explicit Navy Icon + Border) */}
              <div className="p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
                <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
                <div className="flex items-center gap-3.5 mb-3 pr-2">
                  <div className="w-10 h-10 rounded-lg bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 flex items-center justify-center shrink-0 shadow-sm">
                    <Scale className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
                  </div>
                  <h3 className="text-[#0c264d] font-bold text-base leading-snug">
                    Medication Works Best Alongside Practical Scaffolding
                  </h3>
                </div>
                <p className="text-sm text-slate-700 leading-relaxed text-left pr-2">
                  Longitudinal clinical follow-ups such as the Multimodal Treatment Study of ADHD (MTA) found that childhood medication history alone neither caused nor automatically prevented adolescent substance experimentation.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup> Consistent ongoing support, executive accommodations, and mental health care remain essential companions to pharmacology.
                </p>
              </div>

              {/* Card 3: Standard Rounded Square (Navy + Gold) */}
              <div className="p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
                <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
                <div className="flex items-center gap-3.5 mb-3 pr-2">
                  <div className="w-10 h-10 rounded-lg bg-[#0c264d] text-[#ffd166] flex items-center justify-center shrink-0 shadow-sm">
                    <ShieldCheck className="w-5 h-5 text-[#ffd166]" color="#ffd166" strokeWidth={2.25} />
                  </div>
                  <h3 className="text-[#0c264d] font-bold text-base leading-snug">
                    Safe Prescribing When Substance Misuse Is Already Present
                  </h3>
                </div>
                <p className="text-sm text-slate-700 leading-relaxed text-left pr-2">
                  Leaving co-occurring ADHD completely untreated during recovery often leaves executive overwhelm intact and increases dropout. When active misuse or diversion risk is a concern, prescribers commonly consider non-stimulant options (such as atomoxetine, viloxazine, or guanfacine) or closely monitored long-acting formulations.
                </p>
              </div>
            </div>
          </section>

          {/* BOTTOM BACK BUTTON */}
          <div className="mt-8 mb-12 flex justify-end w-full clear-both">
            <button
              type="button"
              onClick={() => setCurrentArticle?.('home')}
              className="bg-[#ffd166] hover:bg-[#0c264d] text-[#0c264d] hover:text-white font-normal py-3 px-6 rounded-lg transition-colors duration-200 flex items-center gap-2 whitespace-nowrap shrink-0 shadow-sm text-sm"
            >
              <span className="text-xl">←</span>
              Back to Home
            </button>
          </div>

          {/* ===== REFERENCES SECTION (TAB 2) ===== */}
          <div className="clear-both mt-16 font-spartan">
            <h3 className="font-bold mb-5 text-xl text-[#0c264d]">References</h3>

            {/* CITED STUDIES: GREEN */}
            <div className="mb-6">
              <h4 className="text-sm uppercase tracking-wider text-[#10b981] font-bold mb-3 border-b border-[#10b981] border-opacity-20 pb-1">
                Cited Studies &amp; Statistics
              </h4>
              <div className="text-xs space-y-3 text-slate-600 leading-relaxed text-left" style={{ textIndent: 0 }}>
                <p>1. Lee, S. S., Humphreys, K. L., Flory, K., Liu, R., &amp; Glass, K. (2011). Prospective association of childhood attention-deficit/hyperactivity disorder (ADHD) and substance use and abuse/dependence: A meta-analytic review. <i>Clinical Psychology Review</i>.</p>
                <p>2. Molina, B. S. G., Hinshaw, S. P., Eugene Arnold, L., et al. (2013). Adolescent substance use in the multimodal treatment study of attention-deficit/hyperactivity disorder (MTA) as a function of childhood medication and subsequent medication use. <i>Journal of the American Academy of Child &amp; Adolescent Psychiatry</i>.</p>
                <p>3. Chang, Z., Lichtenstein, P., Halldner, L., et al. (2014). Stimulant ADHD medication and risk for substance abuse. <i>Journal of Child Psychology and Psychiatry</i>.</p>
                <p>4. Butwicka, A., Långström, N., Larsson, H., et al. (2017). Increased risk for substance use-related problems in autism spectrum disorders: A population-based cohort study. <i>Journal of Autism and Developmental Disorders</i>.</p>
                <p>5. Weir, E., Allison, C., &amp; Baron-Cohen, S. (2021). Understanding the substance use of autistic adolescents and adults: A mixed-methods approach. <i>The Lancet Psychiatry</i>.</p>
              </div>
            </div>

            {/* BACKGROUND SOURCES: CYAN */}
            <div>
              <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
                Background Sources
              </h4>
              <ul className="list-none text-xs space-y-3 text-slate-600 leading-relaxed text-left p-0 m-0" style={{ textIndent: 0 }}>
                <li>American Psychiatric Association. (2022). <i>Diagnostic and Statistical Manual of Mental Disorders</i> (5th ed., text rev.). American Psychiatric Publishing.</li>
                <li>Faraone, S. V., Banaschewski, T., Coghill, D., et al. (2021). The World Federation of ADHD International Consensus Statement: 208 Evidence-based conclusions about the disorder. <i>Neuroscience &amp; Biobehavioral Reviews</i>.</li>
                <li>National Institute on Drug Abuse. (2023). <i>Common Comorbidities with Substance Use Disorders Research Report</i>.</li>
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* =====================================================================
          TAB 3: AFFIRMING RECOVERY & SUPPORT (Gold #ffd166 + Canva Slate #576d8e)
      ===================================================================== */}
      {activeTab === 'recovery' && (
        <div className="space-y-8">
          {/* SECTION 1: ADAPTING RECOVERY MODELS (Canva Slate Outer Card — Centered Top Header Drawers) */}
          <section className="bg-[#576d8e]/15 border-2 border-[#576d8e] rounded-xl p-6 shadow-sm flow-root">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              Why Standard Rehab Models Can Clash With Neurodivergent Wiring
            </h2>

            <ImageWithFallback
              src="/images/mental-health/mental-health-substances-tab3-affirming-care.webp"
              alt="Side-by-side editorial illustration contrasting an overwhelming, noisy group circle with a calm, structured, sensory-friendly therapeutic space"
              className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#576d8e]"
            />

            <p className="text-sm text-slate-700 leading-relaxed text-left mb-8 max-w-3xl mx-auto">
              Conventional addiction programs were largely built around neurotypical group communication, rapid verbal emotion-sharing, and high-sensory meeting halls. Clinical studies on adults with co-occurring autism or ADHD show that adapting the therapeutic environment—rather than penalizing sensory or communication differences—dramatically improves engagement.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2, 3</sup>
            </p>

            {/* Full-Width Cards With Centered Top Header Drawers */}
            <div className="max-w-5xl mx-auto space-y-5">
              {recoveryAdaptations.map((item) => (
                <div
                  key={item.name}
                  className={`bg-white rounded-xl border border-gray-200 ${item.topBar} shadow-sm overflow-hidden`}
                >
                  <div className="bg-[#f4f4f4]/80 px-6 py-4 border-b border-gray-200 text-center space-y-1.5">
                    <span
                      className={`${item.tagClass} inline-block max-w-full text-xs uppercase tracking-wider font-bold px-3 py-1 rounded leading-snug`}
                    >
                      {item.tag}
                    </span>
                    <h3 className="text-[#0c264d] font-bold text-base sm:text-lg leading-snug">
                      {item.name}
                      <sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">
                        {item.citation}
                      </sup>
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed max-w-2xl mx-auto">
                      {item.subtitle}
                    </p>
                  </div>

                  <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="bg-[#f4f4f4]/70 p-4 rounded-lg border border-gray-200 space-y-1.5">
                      <span className="inline-block bg-[#576d8e] text-white text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded">
                        Common Friction
                      </span>
                      <p className="text-xs text-slate-700 leading-relaxed text-left">
                        {item.friction}
                      </p>
                    </div>
                    <div className="bg-[#ffd166]/20 p-4 rounded-lg border border-[#ffd166] space-y-1.5">
                      <span className="inline-block bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded">
                        Affirming Adaptation
                      </span>
                      <p className="text-xs text-slate-700 leading-relaxed text-left">
                        {item.adaptation}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* SECTION 2: REPLACING THE JOB THE SUBSTANCE WAS DOING (Gold Outer Card — Smaller Double-Ring Badges) */}
          <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              Replacing the Job the Substance Was Doing
            </h2>

            <ImageWithFallback
              src="/images/mental-health/mental-health-substances-tab3-replacement-supports.webp"
              alt="Illustration of sustainable replacement supports including sensory decompression tools, neurodivergent peer community, visual routines, and low-barrier harm reduction"
              className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#ffd166]"
            />

            <p className="text-sm text-slate-700 leading-relaxed text-left mb-8 max-w-3xl mx-auto">
              Sustainable recovery rarely succeeds through sheer willpower if daily life remains an unaccommodated sensory and executive obstacle course. Lasting change comes from building safer ways to meet the exact neurological need the substance was filling.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-5xl mx-auto">
              {/* Card 1: Standard Double-Ring Badge (Slate + Gold) */}
              <div className="p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden flex flex-col">
                <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#576d8e]"></div>
                <div className="flex items-center gap-3.5 mb-3 pr-2">
                  <div className="w-10 h-10 rounded-full bg-[#576d8e] text-[#ffd166] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166]">
                    <Compass className="w-5 h-5 text-[#ffd166]" color="#ffd166" strokeWidth={2.25} />
                  </div>
                  <h3 className="text-[#0c264d] font-bold text-base leading-snug">
                    Sensory Decompression Rituals
                  </h3>
                </div>
                <p className="text-xs text-slate-700 leading-relaxed text-left pr-2">
                  Schedule an intentional 30-to-60-minute low-light, low-speech transition buffer right after work or school—using noise-canceling headphones, deep pressure, or calming stims—at the exact hour an evening drink or cannabis habit usually starts.
                </p>
              </div>

              {/* Card 2: Inverted Twin Double-Ring Badge (Gold + Slate) */}
              <div className="p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden flex flex-col">
                <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
                <div className="flex items-center gap-3.5 mb-3 pr-2">
                  <div className="w-10 h-10 rounded-full bg-[#ffd166] text-[#0c264d] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#576d8e]">
                    <MessageSquare className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
                  </div>
                  <h3 className="text-[#0c264d] font-bold text-base leading-snug">
                    Unmasked Peer Affinity Spaces
                  </h3>
                </div>
                <p className="text-xs text-slate-700 leading-relaxed text-left pr-2">
                  Research on the <strong>Double Empathy Problem</strong> demonstrates that neurodivergent-to-neurodivergent connection builds strong rapport without camouflaging.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1, 4</sup> Activity-centered or neurodivergent-led recovery groups remove the pressure for &ldquo;liquid unmasking.&rdquo;
                </p>
              </div>

              {/* Card 3: Inverted Twin Double-Ring Badge (Gold + Slate) */}
              <div className="p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden flex flex-col">
                <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
                <div className="flex items-center gap-3.5 mb-3 pr-2">
                  <div className="w-10 h-10 rounded-full bg-[#ffd166] text-[#0c264d] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#576d8e]">
                    <CalendarCheck className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
                  </div>
                  <h3 className="text-[#0c264d] font-bold text-base leading-snug">
                    Predictable Daily Scaffolding
                  </h3>
                </div>
                <p className="text-xs text-slate-700 leading-relaxed text-left pr-2">
                  Unstructured downtime can feel disorienting during early recovery, especially when substance routines previously marked the end of the workday.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup> External visual schedules, body-doubling, and engaging special interests help anchor open evenings.
                </p>
              </div>

              {/* Card 4: Standard Double-Ring Badge (Slate + Gold) */}
              <div className="p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden flex flex-col">
                <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#576d8e]"></div>
                <div className="flex items-center gap-3.5 mb-3 pr-2">
                  <div className="w-10 h-10 rounded-full bg-[#576d8e] text-[#ffd166] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166]">
                    <Sparkles className="w-5 h-5 text-[#ffd166]" color="#ffd166" strokeWidth={2.25} />
                  </div>
                  <h3 className="text-[#0c264d] font-bold text-base leading-snug">
                    Pragmatic Harm Reduction
                  </h3>
                </div>
                <p className="text-xs text-slate-700 leading-relaxed text-left pr-2">
                  All-or-nothing perfectionism can turn a single slip into full abandonment of care. Tracking patterns neutrally, reducing frequency or dose safely, and consulting a physician before stopping heavy alcohol or sedative use protects physical safety.
                </p>
              </div>
            </div>
          </section>

          {/* SECTION 3: CONFIDENTIAL SUPPORT & SAFETY NOTE (Canva Slate Outer Card — High-Contrast Framing) */}
          <section className="bg-[#576d8e]/15 border-2 border-[#576d8e] rounded-xl p-6 shadow-sm flow-root">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              Low-Barrier Support &amp; Medical Withdrawal Safety
            </h2>

            <div className="max-w-5xl mx-auto space-y-4">
              <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#576d8e]"></div>
                <div className="pl-2 flex items-center gap-3 mb-2.5">
                  <LifeBuoy
                    className="w-6 h-6 text-[#0c264d] shrink-0"
                    color="#0c264d"
                    strokeWidth={2.25}
                  />
                  <h3 className="text-[#0c264d] font-bold text-base leading-snug">
                    Accessible, Phone-Optional &amp; Clinician-Guided Help
                  </h3>
                </div>
                <div className="pl-2 space-y-2.5 text-sm text-slate-700 leading-relaxed text-left">
                  <p>
                    <strong className="text-[#0c264d]">Medical Supervision for Stepping Down:</strong> Stopping heavy, daily alcohol or benzodiazepine use abruptly can trigger medically dangerous withdrawal; a primary-care physician or addiction specialist can design a safe, gradual taper.
                  </p>
                  <p>
                    <strong className="text-[#0c264d]">Text &amp; Low-Sensory Crisis Options:</strong> For individuals in the U.S. who find phone calls overwhelming during distress, the <strong>988 Suicide &amp; Crisis Lifeline</strong> supports confidential SMS texting and online chat 24/7 alongside voice calls for mental health or substance-related crises, and <strong>SAMHSA&apos;s National Helpline</strong> (1-800-662-4357) offers free referrals to co-occurring disorder programs.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* BOTTOM BACK BUTTON */}
          <div className="mt-8 mb-12 flex justify-end w-full clear-both">
            <button
              type="button"
              onClick={() => setCurrentArticle?.('home')}
              className="bg-[#ffd166] hover:bg-[#0c264d] text-[#0c264d] hover:text-white font-normal py-3 px-6 rounded-lg transition-colors duration-200 flex items-center gap-2 whitespace-nowrap shrink-0 shadow-sm text-sm"
            >
              <span className="text-xl">←</span>
              Back to Home
            </button>
          </div>

          {/* ===== REFERENCES SECTION (TAB 3) ===== */}
          <div className="clear-both mt-16 font-spartan">
            <h3 className="font-bold mb-5 text-xl text-[#0c264d]">References</h3>

            {/* CITED STUDIES: GREEN */}
            <div className="mb-6">
              <h4 className="text-sm uppercase tracking-wider text-[#10b981] font-bold mb-3 border-b border-[#10b981] border-opacity-20 pb-1">
                Cited Studies &amp; Statistics
              </h4>
              <div className="text-xs space-y-3 text-slate-600 leading-relaxed text-left" style={{ textIndent: 0 }}>
                <p>1. Milton, D. E. (2012). On the ontological status of autism: The &lsquo;double empathy problem&rsquo;. <i>Disability &amp; Society</i>.</p>
                <p>2. Kronenberg, L. M., Slager-Visscher, K., Goossens, P. J. J., van den Brink, W., &amp; van Achterberg, T. (2014). Everyday life consequences of substance use in adult patients with a substance use disorder (SUD) and co-occurring attention deficit/hyperactivity disorder (ADHD) or autism spectrum disorder (ASD): A patient&apos;s perspective. <i>BMC Psychiatry</i>.</p>
                <p>3. Helverschou, S. B., Brunvold, A. R., &amp; Arnevik, E. A. (2019). Treating patients with co-occurring autism spectrum disorder and substance use disorder: A clinical explorative study. <i>Substance Abuse: Research and Treatment</i>.</p>
                <p>4. Crompton, C. J., et al. (2020). Autistic peer-to-peer information transfer is highly effective. <i>Autism</i>.</p>
              </div>
            </div>

            {/* BACKGROUND SOURCES: CYAN */}
            <div>
              <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
                Background Sources
              </h4>
              <ul className="list-none text-xs space-y-3 text-slate-600 leading-relaxed text-left p-0 m-0" style={{ textIndent: 0 }}>
                <li>American Psychiatric Association. (2022). <i>Diagnostic and Statistical Manual of Mental Disorders</i> (5th ed., text rev.). American Psychiatric Publishing.</li>
                <li>National Institute for Health and Care Excellence. (2016). <i>Coexisting Severe Mental Illness and Substance Misuse: Community Health and Social Care Services</i>. NICE Guideline.</li>
                <li>Substance Abuse and Mental Health Services Administration. (2020). <i>Substance Use Disorder Treatment for People With Co-Occurring Disorders</i>. SAMHSA Treatment Improvement Protocol Series.</li>
              </ul>
            </div>
          </div>
        </div>
      )}
    </article>
  );
}