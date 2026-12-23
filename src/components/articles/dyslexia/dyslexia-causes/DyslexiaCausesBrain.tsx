import {
  Activity,
  Brain,
  Compass,
  Eye,
  GitBranch,
  Layers,
  Radio,
  RefreshCw,
  Sparkles,
  Zap,
} from 'lucide-react';
import { ImageWithFallback } from '../../../figma/ImageWithFallback';

interface DyslexiaCausesBrainProps {
  setCurrentArticle?: (article: string) => void;
}

export function DyslexiaCausesBrain({
  setCurrentArticle,
}: DyslexiaCausesBrainProps) {
  const tabs = [
    { id: 'brain', label: 'Brain & Neurobiology', isActive: true },
    {
      id: 'genetics',
      label: 'Genetics',
      isActive: false,
      route: 'dyslexia-causes-genetics',
    },
    {
      id: 'risk',
      label: 'Risk Factors',
      isActive: false,
      route: 'dyslexia-causes-risk',
    },
  ];

  return (
    <article className="max-w-6xl mx-auto w-full min-w-0 font-spartan text-[#0c264d] animate-fadeIn">
      {/* ===== 1. HEADER WRAPPER (H1 + SINGLE RESPONSIVE COMPACT BACK BUTTON ONLY) ===== */}
      <div className="pb-6 border-b-4 border-[#0c264d] mb-8 mt-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <h1 className="text-2xl lg:text-3xl font-normal text-[#0c264d] leading-tight min-w-0">
          Dyslexia: Causes &amp; Origins
        </h1>

        <button
          type="button"
          onClick={() => setCurrentArticle?.('dyslexia')}
          className="bg-[#ffd166] hover:bg-[#0c264d] text-[#0c264d] hover:text-white font-normal py-2.5 px-4 rounded-lg transition-colors duration-200 flex items-center gap-1.5 whitespace-nowrap shrink-0 shadow-sm self-start md:self-center text-sm"
        >
          <span className="text-lg leading-none">←</span>
          All About Dyslexia
        </button>
      </div>

      {/* ===== 2. FULL-WIDTH 3-COLUMN CENTERED TAB SUB-NAVIGATION ===== */}
      <div
        role="tablist"
        aria-label="Dyslexia causes and origins sections"
        className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-8 clear-both"
      >
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={tab.isActive}
            onClick={() => {
              if (tab.route) {
                setCurrentArticle?.(tab.route);
              }
            }}
            className={`w-full px-6 py-3 rounded-md transition-colors duration-200 font-normal text-sm shadow-sm text-center flex items-center justify-center ${
              tab.isActive
                ? 'bg-[#0A9DC4] text-white'
                : 'bg-[#ffd166] text-[#0c264d] hover:bg-[#0c264d] hover:text-white'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* ===== ACTIVE TAB CONTENT ===== */}
      <div className="space-y-8">
        {/* ==========================================
            SECTION 1: BRAIN STRUCTURE & FUNCTION (Cyan #2abcd4 + Navy #0c264d)
            Treatment: Full-Width Navy Header Bar Overview + 2x2 Smaller Double-Ring Circle Badges
        ========================================== */}
        <section className="bg-[#2abcd4]/20 border-2 border-[#2abcd4] rounded-xl p-6 shadow-sm flow-root clear-both">
          <p className="text-xs uppercase tracking-wider text-[#0c264d] font-bold text-center mb-1">
            Neurobiology &amp; Connectivity
          </p>
          <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
            Brain Structure &amp; Function
          </h2>

          {/* Preserved Oversized Diagram (> w-96) */}
          <ImageWithFallback
            src="/images/dyslexia/dyslexia-causes-BrainNeuroTAB-Functional Diff.webp"
            alt="Functional differences in the dyslexic brain"
            className="block mx-auto w-full max-w-3xl h-auto mb-6 rounded-lg shadow-sm border border-[#2abcd4] bg-white"
          />

          {/* Standalone Overview Card with Full-Width Top Header Bar */}
          <div className="max-w-5xl mx-auto bg-white rounded-xl border border-[#0c264d]/20 shadow-sm overflow-hidden mb-8">
            <div className="bg-[#0c264d] text-[#2abcd4] px-6 py-3 min-h-[46px] flex flex-wrap items-center justify-between gap-2">
              <span className="text-sm uppercase tracking-wider font-bold leading-tight">
                Neurobiology Overview
              </span>
              <span className="text-xs uppercase tracking-wider font-bold text-white/90">
                Alternative Neural Pathways
              </span>
            </div>
            <div className="p-6">
              <p className="text-sm text-slate-700 leading-relaxed text-left">
                Brain imaging studies have revealed consistent differences in structural networks and functional volume, particularly in regions involved in language processing. However, the dyslexic brain is not &ldquo;broken&rdquo;—it simply prioritizes different neural pathways, leading to remarkable compensatory strengths.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">6</sup>
              </p>
            </div>
          </div>

          <h3 className="text-[#0c264d] font-bold mb-6 text-xl text-center">
            Atypical Connectivity &amp; Strengths
          </h3>

          {/* 2x2 Grid with Smaller Double-Ring Badges (Standard & Inverted Twin, No Numbers) */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 max-w-5xl mx-auto">
            {/* Card 1: Standard Double-Ring Badge (Navy + Cyan Ring) */}
            <div className="flex items-start gap-4 p-6 bg-white rounded-xl border border-[#0c264d]/20 shadow-sm relative overflow-hidden">
              <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]" />
              <div className="w-10 h-10 rounded-full bg-[#0c264d] text-[#2abcd4] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#2abcd4] mt-0.5">
                <Brain
                  className="w-5 h-5 text-[#2abcd4]"
                  color="#2abcd4"
                  strokeWidth={2.25}
                />
              </div>
              <div className="pr-2 flex-1 space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <h4 className="font-bold text-[#0c264d] text-base">
                    Phonological Hypoactivation
                  </h4>
                  <span className="inline-block text-xs uppercase tracking-wider font-bold px-2.5 py-0.5 rounded bg-[#0c264d] text-[#2abcd4]">
                    Decoding Pathways
                  </span>
                </div>
                <p className="text-sm text-slate-700 leading-relaxed text-left">
                  Advanced neuroimaging reveals reduced white matter integrity in the left hemisphere&apos;s temporo-parietal and occipito-temporal regions, making decoding and sounding out words significantly more taxing.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">8</sup>
                </p>
              </div>
            </div>

            {/* Card 2: Inverted Twin Double-Ring Badge (Cyan + Navy Ring, Explicit Navy Icon) */}
            <div className="flex items-start gap-4 p-6 bg-white rounded-xl border border-[#0c264d]/20 shadow-sm relative overflow-hidden">
              <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]" />
              <div className="w-10 h-10 rounded-full bg-[#2abcd4] text-[#0c264d] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0c264d] mt-0.5">
                <Sparkles
                  className="w-5 h-5 text-[#0c264d]"
                  color="#0c264d"
                  strokeWidth={2.25}
                />
              </div>
              <div className="pr-2 flex-1 space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <h4 className="font-bold text-[#0c264d] text-base">
                    Compensatory Strengths
                  </h4>
                  <span className="inline-block text-xs uppercase tracking-wider font-bold px-2.5 py-0.5 rounded bg-[#2abcd4]/25 text-[#0c264d]">
                    Hyper-Connectivity
                  </span>
                </div>
                <p className="text-sm text-slate-700 leading-relaxed text-left">
                  While phonological areas show hypoactivation, regions linked to visuospatial reasoning, pattern recognition, and big-picture thinking demonstrate vastly heightened efficiency and hyper-connectivity.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">6</sup>
                </p>
              </div>
            </div>

            {/* Card 3: Inverted Twin Double-Ring Badge (Cyan + Navy Ring, Explicit Navy Icon) */}
            <div className="flex items-start gap-4 p-6 bg-white rounded-xl border border-[#0c264d]/20 shadow-sm relative overflow-hidden">
              <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]" />
              <div className="w-10 h-10 rounded-full bg-[#2abcd4] text-[#0c264d] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0c264d] mt-0.5">
                <Radio
                  className="w-5 h-5 text-[#0c264d]"
                  color="#0c264d"
                  strokeWidth={2.25}
                />
              </div>
              <div className="pr-2 flex-1 space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <h4 className="font-bold text-[#0c264d] text-base">
                    Cerebellar &amp; Sensory
                  </h4>
                  <span className="inline-block text-xs uppercase tracking-wider font-bold px-2.5 py-0.5 rounded bg-[#2abcd4]/25 text-[#0c264d]">
                    Auditory Sync
                  </span>
                </div>
                <p className="text-sm text-slate-700 leading-relaxed text-left">
                  Emerging findings point to subtle cerebellar differences affecting working memory and automatic language processing, alongside atypical auditory neural synchronization.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">7</sup>
                </p>
              </div>
            </div>

            {/* Card 4: Standard Double-Ring Badge (Navy + Cyan Ring) */}
            <div className="flex items-start gap-4 p-6 bg-white rounded-xl border border-[#0c264d]/20 shadow-sm relative overflow-hidden">
              <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]" />
              <div className="w-10 h-10 rounded-full bg-[#0c264d] text-[#2abcd4] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#2abcd4] mt-0.5">
                <Eye
                  className="w-5 h-5 text-[#2abcd4]"
                  color="#2abcd4"
                  strokeWidth={2.25}
                />
              </div>
              <div className="pr-2 flex-1 space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <h4 className="font-bold text-[#0c264d] text-base">
                    Visual Word Form Area
                  </h4>
                  <span className="inline-block text-xs uppercase tracking-wider font-bold px-2.5 py-0.5 rounded bg-[#0c264d] text-[#2abcd4]">
                    Word Recognition
                  </span>
                </div>
                <p className="text-sm text-slate-700 leading-relaxed text-left">
                  Reduced activation in the occipito-temporal region forces the right hemisphere and frontal lobe to work overtime to recognize written words, making reading slower and highly exhausting.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ==========================================
            SECTION 2: STRUCTURAL NETWORK VARIANCES (Navy #0c264d + Cyan #2abcd4)
            Treatment: Icon-Free 3D Left-Accent-Stripe Cards (Mandatory V5.29 Navy Outer Rule)
        ========================================== */}
        <section className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root clear-both">
          <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
            Structural Network Variances
          </h2>

          {/* Preserved Oversized Diagram (> w-96) */}
          <ImageWithFallback
            src="/images/dyslexia/dyslexia-causes-BrainNeuroTAB-Structural.webp"
            alt="Structural differences in the dyslexic brain"
            className="block mx-auto w-full max-w-3xl h-auto mb-6 rounded-lg shadow-sm border border-[#0c264d] bg-white"
          />

          {/* 2 Stark White 3D Left-Stripe Cards (Zero Inner Icons/Dots per V5.29 Navy Rule) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-5xl mx-auto">
            <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
              <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]" />
              <div className="pl-2">
                <h3 className="text-[#0c264d] font-bold text-base mb-2 border-b border-gray-100 pb-1.5">
                  Gray Matter Volume
                </h3>
                <p className="text-sm text-slate-700 leading-relaxed text-left">
                  Specific variations in cortical thickness and volume in reading-related functional hubs.
                </p>
              </div>
            </div>

            <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
              <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]" />
              <div className="pl-2">
                <h3 className="text-[#0c264d] font-bold text-base mb-2 border-b border-gray-100 pb-1.5">
                  White Matter Integrity
                </h3>
                <p className="text-sm text-slate-700 leading-relaxed text-left">
                  Reduced density in the physical pathways connecting the brain&apos;s language and reading centers.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ==========================================
            SECTION 3: NEURAL MIGRATION & DEVELOPMENT (Cyan #2abcd4 + Navy #0c264d)
            Treatment: 2x2 Top-Rule Cards with Flat Unringed Rounded-Square Badges (No Numbers)
        ========================================== */}
        <section className="bg-[#2abcd4]/20 border-2 border-[#2abcd4] rounded-xl p-6 shadow-sm flow-root clear-both">
          <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
            Brain Cell Movement & Growth 
          </h2>

          {/* Preserved Oversized Diagram (> w-96) */}
          <ImageWithFallback
            src="/images/dyslexia/dyslexia-causes-BrainNeuroTAB-Neural-Mig.webp"
            alt="Neural migration and development differences in dyslexia"
            className="block mx-auto w-full max-w-3xl h-auto mb-6 rounded-lg shadow-sm border border-[#2abcd4] bg-white"
          />

          <p className="mb-8 text-sm text-slate-700 leading-relaxed text-left max-w-3xl mx-auto">
            These structural differences begin forming in utero during early brain development:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-5xl mx-auto">
            {/* Migration Card 1: Flat Navy Rounded-Square Badge */}
            <div className="bg-white rounded-xl border border-[#0c264d]/20 border-t-4 border-t-[#0c264d] p-5 shadow-sm space-y-3 flex flex-col">
              <div className="flex items-center gap-3.5 pb-2.5 border-b border-[#0c264d]/10">
                <div className="w-10 h-10 rounded-lg bg-[#0c264d] text-[#2abcd4] flex items-center justify-center shrink-0 shadow-sm">
                  <GitBranch
                    className="w-5 h-5 text-[#2abcd4]"
                    color="#2abcd4"
                    strokeWidth={2.25}
                  />
                </div>
                <div>
                  <span className="block text-xs uppercase tracking-wider font-bold text-[#0c264d]/70">
                    In Utero
                  </span>
                  <h3 className="text-[#0c264d] font-bold text-base leading-snug">
                    Fetal Pathways
                  </h3>
                </div>
              </div>
              <p className="text-sm text-slate-700 leading-relaxed text-left">
                Atypical neuronal migration pathways during fetal development.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup>
              </p>
            </div>

            {/* Migration Card 2: Inverted Flat Cyan Rounded-Square Badge */}
            <div className="bg-white rounded-xl border border-[#0c264d]/20 border-t-4 border-t-[#2abcd4] p-5 shadow-sm space-y-3 flex flex-col">
              <div className="flex items-center gap-3.5 pb-2.5 border-b border-[#0c264d]/10">
                <div className="w-10 h-10 rounded-lg bg-[#2abcd4] text-[#0c264d] border border-[#0c264d]/20 flex items-center justify-center shrink-0 shadow-sm">
                  <Compass
                    className="w-5 h-5 text-[#0c264d]"
                    color="#0c264d"
                    strokeWidth={2.25}
                  />
                </div>
                <div>
                  <span className="block text-xs uppercase tracking-wider font-bold text-[#0c264d]/70">
                    Ectopias
                  </span>
                  <h3 className="text-[#0c264d] font-bold text-base leading-snug">
                    Neural Clusters
                  </h3>
                </div>
              </div>
              <p className="text-sm text-slate-700 leading-relaxed text-left">
                Ectopias (clusters of neurons functioning in non-standard locations).
              </p>
            </div>

            {/* Migration Card 3: Inverted Flat Cyan Rounded-Square Badge */}
            <div className="bg-white rounded-xl border border-[#0c264d]/20 border-t-4 border-t-[#2abcd4] p-5 shadow-sm space-y-3 flex flex-col">
              <div className="flex items-center gap-3.5 pb-2.5 border-b border-[#0c264d]/10">
                <div className="w-10 h-10 rounded-lg bg-[#2abcd4] text-[#0c264d] border border-[#0c264d]/20 flex items-center justify-center shrink-0 shadow-sm">
                  <Layers
                    className="w-5 h-5 text-[#0c264d]"
                    color="#0c264d"
                    strokeWidth={2.25}
                  />
                </div>
                <div>
                  <span className="block text-xs uppercase tracking-wider font-bold text-[#0c264d]/70">
                    Architecture
                  </span>
                  <h3 className="text-[#0c264d] font-bold text-base leading-snug">
                    Cortical Layering
                  </h3>
                </div>
              </div>
              <p className="text-sm text-slate-700 leading-relaxed text-left">
                Unique differences in cortical organization and surface layering.
              </p>
            </div>

            {/* Migration Card 4: Flat Navy Rounded-Square Badge */}
            <div className="bg-white rounded-xl border border-[#0c264d]/20 border-t-4 border-t-[#0c264d] p-5 shadow-sm space-y-3 flex flex-col">
              <div className="flex items-center gap-3.5 pb-2.5 border-b border-[#0c264d]/10">
                <div className="w-10 h-10 rounded-lg bg-[#0c264d] text-[#2abcd4] flex items-center justify-center shrink-0 shadow-sm">
                  <Zap
                    className="w-5 h-5 text-[#2abcd4]"
                    color="#2abcd4"
                    strokeWidth={2.25}
                  />
                </div>
                <div>
                  <span className="block text-xs uppercase tracking-wider font-bold text-[#0c264d]/70">
                    Reading Hubs
                  </span>
                  <h3 className="text-[#0c264d] font-bold text-base leading-snug">
                    Circuit Formation
                  </h3>
                </div>
              </div>
              <p className="text-sm text-slate-700 leading-relaxed text-left">
                Altered physical development of reading-specialized brain circuits.
              </p>
            </div>
          </div>
        </section>

        {/* ==========================================
            SECTION 4: THE PHONOLOGICAL DEFICIT HYPOTHESIS (Navy #0c264d + Cyan #2abcd4)
            Treatment: New Centered Graphic + Full-Width Header Bar Anchor + Icon-Free 3D Left-Stripe Cards
        ========================================== */}
        <section className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root clear-both">
          <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
            Sound-Processing Difficulty &
Speech-Sound Decoding Deficit
          </h2>

          {/* Added Graphic (Strict Lowercase Hyphenated .webp) */}
          <ImageWithFallback
            src="/images/dyslexia/dyslexia-causes-brain-phonological-deficit.webp"
            alt="Diagram of the Phonological Deficit Hypothesis linking speech-sound representations, phoneme awareness, and phonological memory"
            className="block mx-auto w-full max-w-2xl h-auto mb-6 rounded-lg shadow-sm border border-[#0c264d] bg-white"
          />

          <p className="mb-8 text-sm text-slate-700 leading-relaxed text-left max-w-3xl mx-auto">
            The most widely accepted explanation for dyslexia is the phonological deficit theory, which links these structural changes to specific cognitive struggles:<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">5</sup>
          </p>

          {/* Asymmetric 4 / 8 Split-Rail (Full-Bleed Header Bar Anchor + Icon-Free 3D Left-Stripe Cards) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 max-w-5xl mx-auto items-stretch">
            {/* Left Anchor Card with Full-Width Navy Header Bar */}
            <div className="lg:col-span-4 bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden flex flex-col">
              <div className="bg-[#0c264d] text-[#2abcd4] px-5 py-3 min-h-[46px] flex items-center">
                <span className="block text-xs sm:text-[13px] uppercase tracking-wider font-bold leading-tight">
                  Primary Framework
                </span>
              </div>
              <div className="p-6 flex-1 flex flex-col justify-center space-y-2.5">
                <h3 className="text-[#0c264d] font-bold text-xl border-b border-gray-100 pb-2">
                  Core Mechanism
                </h3>
                <p className="text-xs text-slate-700 leading-relaxed text-left">
                  Three interconnected speech-sound processing components explain how brain structure translates into reading effort.
                </p>
              </div>
            </div>

            {/* Right Stacked Icon-Free 3D Accent Cards */}
            <div className="lg:col-span-8 space-y-3 flex flex-col justify-between">
              <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]" />
                <div className="pl-2">
                  <h3 className="text-[#0c264d] font-bold text-sm mb-1 border-b border-gray-100 pb-1">
                    Phonological Representations
                  </h3>
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    Difficulty creating, storing, or accessing mental representations of speech sounds.
                  </p>
                </div>
              </div>

              <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]" />
                <div className="pl-2">
                  <h3 className="text-[#0c264d] font-bold text-sm mb-1 border-b border-gray-100 pb-1">
                    Phoneme Awareness
                  </h3>
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    Challenges identifying and manipulating individual sounds in words.
                  </p>
                </div>
              </div>

              <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]" />
                <div className="pl-2">
                  <h3 className="text-[#0c264d] font-bold text-sm mb-1 border-b border-gray-100 pb-1">
                    Phonological Memory
                  </h3>
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    Reduced capacity to hold sound-based information in working memory.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ==========================================
            SECTION 5: ADDITIONAL THEORIES (Cyan #2abcd4 + Navy #0c264d)
            Treatment: New Centered Graphic + Matched Full-Width Colored Bars + Bare Open Icons + 2-Color CSS Diamonds
        ========================================== */}
        <section className="bg-[#2abcd4]/20 border-2 border-[#2abcd4] rounded-xl p-6 shadow-sm flow-root clear-both">
          <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
            Competing Hypotheses
          </h2>

          {/* Added Graphic (Strict Lowercase Hyphenated .webp) */}
          <ImageWithFallback
            src="/images/dyslexia/dyslexia-causes-brain-additional-theories.webp"
            alt="Comparison of Double-Deficit, Magnocellular, and Cerebellar theories of dyslexia"
            className="block mx-auto w-full max-w-2xl h-auto mb-6 rounded-lg shadow-sm border border-[#2abcd4] bg-white"
          />

          <p className="mb-8 text-sm text-slate-700 leading-relaxed text-left max-w-3xl mx-auto">
            While phonological deficits are central, other well-established theories propose additional mechanisms that compound reading struggles:
          </p>

          {/* Balanced 2-over-1 Architectural Layout (Matched Colored Top Bars + Bare Icons + 2-Color CSS Diamonds, No Numbers) */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 max-w-5xl mx-auto">
            {/* Double-Deficit Card */}
            <div className="bg-white rounded-xl border border-[#0c264d]/20 shadow-sm overflow-hidden flex flex-col min-w-0">
              <div className="bg-[#0c264d] text-[#2abcd4] px-5 py-2.5 min-h-[46px] lg:h-12 flex items-center justify-between gap-2">
                <span className="text-xs sm:text-[13px] uppercase tracking-wider font-bold leading-tight">
                  Phonological + RAN
                </span>
                <span className="text-xs uppercase tracking-wider font-bold text-white whitespace-nowrap shrink-0">
                  Dual Mechanism
                </span>
              </div>
              <div className="p-6 flex-1 space-y-4">
                <div className="flex items-center gap-2.5 pb-2.5 border-b border-[#0c264d]/10">
                  <Activity
                    className="w-6 h-6 text-[#0c264d] shrink-0"
                    color="#0c264d"
                    strokeWidth={2.25}
                  />
                  <h3 className="font-bold text-[#0c264d] text-lg">
                    Double-Deficit
                  </h3>
                </div>

                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 rotate-45 bg-[#0c264d] mt-1.5 shrink-0" />
                    <p className="text-xs text-slate-700 leading-relaxed text-left">
                      Proposes two independent deficits: phonological awareness AND rapid automatized naming (RAN).<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup>
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 rotate-45 bg-[#2abcd4] mt-1.5 shrink-0" />
                    <p className="text-xs text-slate-700 leading-relaxed text-left">
                      Individuals with both deficits have substantially more severe reading difficulties.
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 rotate-45 bg-[#0c264d] mt-1.5 shrink-0" />
                    <p className="text-xs text-slate-700 leading-relaxed text-left">
                      Explains why some individuals respond very differently to traditional interventions.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Magnocellular Card */}
            <div className="bg-white rounded-xl border border-[#0c264d]/20 shadow-sm overflow-hidden flex flex-col min-w-0">
              <div className="bg-[#2abcd4] text-[#0c264d] border-b border-[#0c264d]/15 px-5 py-2.5 min-h-[46px] lg:h-12 flex items-center justify-between gap-2">
                <span className="text-xs sm:text-[13px] uppercase tracking-wider font-bold leading-tight">
                  Visual Processing
                </span>
                <span className="text-xs uppercase tracking-wider font-bold text-[#0c264d] whitespace-nowrap shrink-0">
                  Sensory Pathway
                </span>
              </div>
              <div className="p-6 flex-1 space-y-4">
                <div className="flex items-center gap-2.5 pb-2.5 border-b border-[#0c264d]/10">
                  <Eye
                    className="w-6 h-6 text-[#0c264d] shrink-0"
                    color="#0c264d"
                    strokeWidth={2.25}
                  />
                  <h3 className="font-bold text-[#0c264d] text-lg">
                    Magnocellular
                  </h3>
                </div>

                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 rotate-45 bg-[#2abcd4] mt-1.5 shrink-0" />
                    <p className="text-xs text-slate-700 leading-relaxed text-left">
                      Dysfunction in visual magnocellular pathways affects visual processing specifically during reading.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup>
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 rotate-45 bg-[#0c264d] mt-1.5 shrink-0" />
                    <p className="text-xs text-slate-700 leading-relaxed text-left">
                      Results in a reduced capacity to process multiple letters simultaneously across the page.
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 rotate-45 bg-[#2abcd4] mt-1.5 shrink-0" />
                    <p className="text-xs text-slate-700 leading-relaxed text-left">
                      Explains the visual-distortion symptoms that impact some (but not all) dyslexic readers.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Cerebellar Theory (Full-Width Horizontal Base Card) */}
            <div className="lg:col-span-2 bg-white rounded-xl border border-[#0c264d]/20 shadow-sm overflow-hidden min-w-0">
              <div className="bg-[#0c264d] text-[#2abcd4] px-6 py-3 min-h-[46px] flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs sm:text-[13px] uppercase tracking-wider font-bold leading-tight">
                  Skill Automatization
                </span>
                <span className="text-xs uppercase tracking-wider font-bold text-white whitespace-nowrap shrink-0">
                  Motor &amp; Cognitive Sync
                </span>
              </div>
              <div className="p-6 space-y-4">
                <div className="flex items-center gap-2.5 pb-2.5 border-b border-[#0c264d]/10">
                  <RefreshCw
                    className="w-6 h-6 text-[#0c264d] shrink-0"
                    color="#0c264d"
                    strokeWidth={2.25}
                  />
                  <h3 className="font-bold text-[#0c264d] text-lg">
                    Cerebellar Theory
                  </h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 rotate-45 bg-[#0c264d] mt-1.5 shrink-0" />
                    <p className="text-xs text-slate-700 leading-relaxed text-left">
                      Proposes cerebellar dysfunction impairs the crucial process of skill automatization.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">4</sup>
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 rotate-45 bg-[#2abcd4] mt-1.5 shrink-0" />
                    <p className="text-xs text-slate-700 leading-relaxed text-left">
                      Reading requires the seamless, unconscious automatization of many distinct cognitive sub-skills.
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 rotate-45 bg-[#0c264d] mt-1.5 shrink-0" />
                    <p className="text-xs text-slate-700 leading-relaxed text-left">
                      Accounts for the frequent crossover of dyslexia with dysgraphia and subtle motor coordination differences.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* ===== BOTTOM BACK BUTTON (IMMEDIATELY BEFORE REFERENCES) ===== */}
      <div className="mt-8 mb-12 flex justify-end w-full clear-both">
        <button
          type="button"
          onClick={() => setCurrentArticle?.('dyslexia')}
          className="bg-[#ffd166] hover:bg-[#0c264d] text-[#0c264d] hover:text-white font-normal py-3 px-6 rounded-lg transition-colors duration-200 flex items-center gap-2 whitespace-nowrap shrink-0 shadow-sm text-sm"
        >
          <span className="text-xl">←</span>
          All About Dyslexia
        </button>
      </div>

      {/* ===== REFERENCES SECTION (FLUSH, SELF-CONTAINED, CHRONOLOGICAL CLEAN CITATIONS) ===== */}
      <div className="clear-both mt-16 font-spartan">
        <h3 className="font-bold mb-5 text-xl text-[#0c264d]">References</h3>

        {/* CITED STUDIES: GREEN (Chronological Order) */}
        <div className="mb-6">
          <h4 className="text-sm uppercase tracking-wider text-[#10b981] font-bold mb-3 border-b border-[#10b981] border-opacity-20 pb-1">
            Cited Studies &amp; Statistics
          </h4>
          <div
            className="text-xs space-y-3 text-slate-600 leading-relaxed text-left"
            style={{ textIndent: 0 }}
          >
            <p>
              1. Galaburda, A. M., et al. (1985). Developmental dyslexia: Four consecutive patients with cortical anomalies. <i>Annals of Neurology</i>.
            </p>
            <p>
              2. Stein, J., &amp; Walsh, V. (1997). To see but not to read: The magnocellular theory of dyslexia. <i>Trends in Neurosciences</i>.
            </p>
            <p>
              3. Wolf, M., &amp; Bowers, P. G. (1999). The double-deficit hypothesis for the developmental dyslexias. <i>Journal of Educational Psychology</i>.
            </p>
            <p>
              4. Nicolson, R. I., et al. (2001). Developmental dyslexia: The cerebellar deficit hypothesis. <i>Trends in Neurosciences</i>.
            </p>
            <p>
              5. Ramus, F. (2003). Developmental dyslexia: Specific phonological deficit or general sensorimotor dysfunction? <i>Current Opinion in Neurobiology</i>.
            </p>
            <p>
              6. Eide, B. L., &amp; Eide, F. F. (2011). <i>The Dyslexic Advantage: Unlocking the Hidden Potential of the Dyslexic Brain</i>. Penguin.
            </p>
            <p>
              7. Goswami, U. (2011). A temporal sampling framework for developmental dyslexia. <i>Trends in Cognitive Sciences</i>.
            </p>
            <p>
              8. Richlan, F., et al. (2011). Meta-analyzing brain dysfunctions in dyslexic children and adults. <i>NeuroImage</i>.
            </p>
          </div>
        </div>

        {/* BACKGROUND SOURCES: CYAN */}
        <div>
          <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
            Background Sources
          </h4>
          <ul
            className="list-none text-xs space-y-3 text-slate-600 leading-relaxed text-left p-0 m-0"
            style={{ textIndent: 0 }}
          >
            <li>
              Hancock, R., et al. (2017). Atypical cerebellar structure and function in developmental dyslexia. <i>NeuroImage: Clinical</i>.
            </li>
            <li>
              Norton, E. S., et al. (2015). Neurobiology of dyslexia. <i>Current Opinion in Neurobiology</i>.
            </li>
            <li>
              Vandermosten, M., et al. (2012). A qualitative and quantitative review of diffusion tensor imaging studies in reading and dyslexia. <i>Neuroscience &amp; Biobehavioral Reviews</i>.
            </li>
          </ul>
        </div>
      </div>
    </article>
  );
}