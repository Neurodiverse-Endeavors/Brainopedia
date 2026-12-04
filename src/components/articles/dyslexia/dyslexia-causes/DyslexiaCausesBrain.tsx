import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../../ui/tabs';
import { ImageWithFallback } from '../../../figma/ImageWithFallback';

interface DyslexiaCausesBrainProps {
  setCurrentArticle?: (article: string) => void;
}

export function DyslexiaCausesBrain({ setCurrentArticle }: DyslexiaCausesBrainProps) {
  return (
    <article className="max-w-full w-full min-w-0 font-spartan text-[#0c264d]">
      {/* HEADER */}
      <div className="pb-6 border-b-4 border-[#0c264d] mb-10 mt-6 flex flex-col md:flex-row md:items-start justify-between gap-6">
        <h1 className="text-3xl font-normal text-[#0c264d]">
          Dyslexia: Causes & Origins
        </h1>

        <button
          type="button"
          onClick={() => setCurrentArticle?.('dyslexia')}
          className="bg-[#ffd166] hover:bg-[#0c264d] text-[#0c264d] hover:text-white font-normal py-3 px-6 rounded-lg transition-colors duration-200 flex items-center gap-2 whitespace-nowrap shrink-0 shadow-sm self-start"
        >
          <span className="text-xl">←</span>
          All About Dyslexia
        </button>
      </div>

      {/* TAB NAVIGATION */}
      <Tabs defaultValue="brain" className="w-full">
        <TabsList className="grid w-full grid-cols-1 sm:grid-cols-3 gap-3 mb-10 bg-transparent h-auto p-0">
          <TabsTrigger
            value="brain"
            className="bg-[#ffd166] text-[#0c264d] hover:bg-[#0c264d] hover:text-white data-[state=active]:bg-[#0A9DC4] data-[state=active]:text-white data-[state=active]:shadow-md font-normal text-sm transition-all duration-200 shadow-sm rounded-lg !px-6 !py-3 !h-auto"
          >
            Brain & Neurobiology
          </TabsTrigger>
          <TabsTrigger
            value="genetics"
            onClick={() => setCurrentArticle?.('dyslexia-causes-genetics')}
            className="bg-[#ffd166] text-[#0c264d] hover:bg-[#0c264d] hover:text-white data-[state=active]:bg-[#0A9DC4] data-[state=active]:text-white data-[state=active]:shadow-md font-normal text-sm transition-all duration-200 shadow-sm rounded-lg !px-6 !py-3 !h-auto"
          >
            Genetics
          </TabsTrigger>
          <TabsTrigger
            value="risk"
            onClick={() => setCurrentArticle?.('dyslexia-causes-risk')}
            className="bg-[#ffd166] text-[#0c264d] hover:bg-[#0c264d] hover:text-white data-[state=active]:bg-[#0A9DC4] data-[state=active]:text-white data-[state=active]:shadow-md font-normal text-sm transition-all duration-200 shadow-sm rounded-lg !px-6 !py-3 !h-auto"
          >
            Risk Factors
          </TabsTrigger>
        </TabsList>

        <TabsContent value="brain" className="space-y-8 animate-fadeIn">
          {/* ==========================================
              SECTION 1: BRAIN STRUCTURE & FUNCTION + ATYPICAL CONNECTIVITY (Cyan #2abcd4 + Navy #0c264d)
          ========================================== */}
          <section className="bg-[#2abcd4]/20 border-2 border-[#2abcd4] rounded-xl p-6 shadow-sm flow-root">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              Brain Structure & Function
            </h2>

            {/* Preserved Oversized Diagram (> w-96) */}
            <ImageWithFallback
              src="/images/dyslexia/dyslexia-causes-BrainNeuroTAB-Functional Diff.webp"
              alt="Functional differences in the dyslexic brain"
              className="block mx-auto w-full max-w-3xl h-auto mb-6 rounded-lg shadow-sm border border-[#2abcd4]"
            />

            {/* Full-Width Architectural Intro Tile */}
            <div className="max-w-5xl mx-auto bg-white rounded-xl border border-[#0c264d]/15 shadow-sm overflow-hidden mb-8">
              <div className="bg-[#f4f4f4] px-5 py-3 border-b border-[#0c264d]/10 flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs uppercase tracking-wider font-bold text-[#0c264d]">
                  Neurobiology Overview
                </span>
                <span className="text-xs uppercase tracking-wider font-bold text-[#0c264d]/70">
                  Alternative Neural Pathways
                </span>
              </div>
              <div className="p-6">
                <p className="text-sm text-slate-700 leading-relaxed">
                  Brain imaging studies have revealed consistent differences in structural networks and functional volume, particularly in regions involved in language processing. However, the dyslexic brain is not "broken"—it simply prioritizes different neural pathways, leading to remarkable compensatory strengths.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup>
                </p>
              </div>
            </div>

            <h3 className="text-[#0c264d] font-bold mb-6 text-xl text-center">
              Atypical Connectivity & Strengths
            </h3>

            {/* 2x2 Architectural Bento Mosaic (Balanced 50/50 Rows + Dark Navy Spotlight) */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 max-w-5xl mx-auto">
              {/* Tile 01: Phonological Hypoactivation */}
              <div className="bg-white rounded-xl border border-[#0c264d]/15 shadow-sm overflow-hidden flex flex-col min-w-0">
                <div className="bg-[#f4f4f4] px-5 py-3 border-b border-[#0c264d]/10 flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs uppercase tracking-wider font-bold text-[#0c264d]">
                    01 · Left Hemisphere
                  </span>
                  <span className="text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded bg-[#2abcd4] text-[#0c264d] whitespace-nowrap shrink-0">
                    Decoding Pathways
                  </span>
                </div>
                <div className="p-6 flex-1 flex flex-col justify-center">
                  <h4 className="font-bold text-[#0c264d] text-lg mb-2.5">
                    Phonological Hypoactivation
                  </h4>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    Advanced neuroimaging reveals reduced white matter integrity in the left hemisphere's temporo-parietal and occipito-temporal regions, making decoding and sounding out words significantly more taxing.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup>
                  </p>
                </div>
              </div>

              {/* Tile 02: Compensatory Strengths (High-Contrast Navy Spotlight Tile) */}
              <div className="bg-[#0c264d] text-white rounded-xl border border-[#0c264d] shadow-sm overflow-hidden flex flex-col min-w-0">
                <div className="bg-white/10 px-5 py-3 border-b border-white/15 flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs uppercase tracking-wider font-bold text-[#2abcd4]">
                    02 · Visuospatial Systems
                  </span>
                  <span className="text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded bg-[#2abcd4] text-[#0c264d] whitespace-nowrap shrink-0">
                    Hyper-Connectivity
                  </span>
                </div>
                <div className="p-6 flex-1 flex flex-col justify-center">
                  <h4 className="font-bold text-white text-lg mb-2.5">
                    Compensatory Strengths
                  </h4>
                  <p className="text-sm text-white/90 leading-relaxed">
                    While phonological areas show hypoactivation, regions linked to visuospatial reasoning, pattern recognition, and big-picture thinking demonstrate vastly heightened efficiency and hyper-connectivity.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup>
                  </p>
                </div>
              </div>

              {/* Tile 03: Cerebellar & Sensory */}
              <div className="bg-white rounded-xl border border-[#0c264d]/15 shadow-sm overflow-hidden flex flex-col min-w-0">
                <div className="bg-[#f4f4f4] px-5 py-3 border-b border-[#0c264d]/10 flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs uppercase tracking-wider font-bold text-[#0c264d]">
                    03 · Timing & Rhythm
                  </span>
                  <span className="text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded bg-[#0c264d] text-[#2abcd4] whitespace-nowrap shrink-0">
                    Auditory Sync
                  </span>
                </div>
                <div className="p-6 flex-1 flex flex-col justify-center">
                  <h4 className="font-bold text-[#0c264d] text-lg mb-2.5">
                    Cerebellar & Sensory
                  </h4>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    Emerging findings point to subtle cerebellar differences affecting working memory and automatic language processing, alongside atypical auditory neural synchronization.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup>
                  </p>
                </div>
              </div>

              {/* Tile 04: Visual Word Form Area */}
              <div className="bg-white rounded-xl border border-[#0c264d]/15 shadow-sm overflow-hidden flex flex-col min-w-0">
                <div className="bg-[#f4f4f4] px-5 py-3 border-b border-[#0c264d]/10 flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs uppercase tracking-wider font-bold text-[#0c264d]">
                    04 · Occipito-Temporal
                  </span>
                  <span className="text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded bg-[#2abcd4]/20 text-[#0c264d] whitespace-nowrap shrink-0">
                    Word Recognition
                  </span>
                </div>
                <div className="p-6 flex-1 flex flex-col justify-center">
                  <h4 className="font-bold text-[#0c264d] text-lg mb-2.5">
                    Visual Word Form Area
                  </h4>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    Reduced activation in the occipito-temporal region forces the right hemisphere and frontal lobe to work overtime to recognize written words, making reading slower and highly exhausting.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* ==========================================
              SECTION 2: STRUCTURAL NETWORK VARIANCES (Navy #0c264d — Icon-Free 3D Accent Cards)
          ========================================== */}
          <section className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              Structural Network Variances
            </h2>

            {/* Preserved Oversized Diagram (> w-96) */}
            <ImageWithFallback
              src="/images/dyslexia/dyslexia-causes-BrainNeuroTAB-Structural.webp"
              alt="Structural differences in the dyslexic brain"
              className="block mx-auto w-full max-w-3xl h-auto mb-6 rounded-lg shadow-sm border border-[#0c264d]"
            />

            {/* 2 Stark White 3D Left-Stripe Cards (Zero Inner Icons/Dots per V4 Navy Rule) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-5xl mx-auto">
              <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
                <div className="pl-2">
                  <h3 className="text-[#0c264d] font-bold text-base mb-2 border-b border-gray-100 pb-1.5">
                    Gray Matter Volume
                  </h3>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    Specific variations in cortical thickness and volume in reading-related functional hubs.
                  </p>
                </div>
              </div>

              <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]"></div>
                <div className="pl-2">
                  <h3 className="text-[#0c264d] font-bold text-base mb-2 border-b border-gray-100 pb-1.5">
                    White Matter Integrity
                  </h3>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    Reduced density in the physical pathways connecting the brain's language and reading centers.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* ==========================================
              SECTION 3: NEURAL MIGRATION & DEVELOPMENT (Cyan #2abcd4 — 2x2 Indexed Bento)
          ========================================== */}
          <section className="bg-[#2abcd4]/20 border-2 border-[#2abcd4] rounded-xl p-6 shadow-sm flow-root">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              Neural Migration & Development
            </h2>

            {/* Preserved Oversized Diagram (> w-96) */}
            <ImageWithFallback
              src="/images/dyslexia/dyslexia-causes-BrainNeuroTAB-Neural-Mig.webp"
              alt="Neural migration and development differences in dyslexia"
              className="block mx-auto w-full max-w-3xl h-auto mb-6 rounded-lg shadow-sm border border-[#2abcd4]"
            />

            <p className="mb-8 text-sm text-slate-700 leading-relaxed text-center max-w-3xl mx-auto">
              These structural differences begin forming in utero during early brain development:
            </p>

            {/* 2x2 Architectural Bento Tiles with Neutral Header Drawers */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-5xl mx-auto">
              <div className="bg-white rounded-xl border border-[#0c264d]/15 shadow-sm overflow-hidden flex flex-col min-w-0">
                <div className="bg-[#f4f4f4] px-5 py-3 border-b border-[#0c264d]/10 flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs uppercase tracking-wider font-bold text-[#0c264d]">
                    01 · Fetal Pathways
                  </span>
                  <span className="text-xs uppercase tracking-wider font-bold px-2.5 py-0.5 rounded bg-[#0c264d] text-[#2abcd4] whitespace-nowrap shrink-0">
                    In Utero
                  </span>
                </div>
                <div className="p-5 flex-1 flex items-center">
                  <p className="text-sm text-slate-700 leading-relaxed">
                    Atypical neuronal migration pathways during fetal development.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">4</sup>
                  </p>
                </div>
              </div>

              <div className="bg-white rounded-xl border border-[#0c264d]/15 shadow-sm overflow-hidden flex flex-col min-w-0">
                <div className="bg-[#f4f4f4] px-5 py-3 border-b border-[#0c264d]/10 flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs uppercase tracking-wider font-bold text-[#0c264d]">
                    02 · Neural Clusters
                  </span>
                  <span className="text-xs uppercase tracking-wider font-bold px-2.5 py-0.5 rounded bg-[#2abcd4] text-[#0c264d] whitespace-nowrap shrink-0">
                    Ectopias
                  </span>
                </div>
                <div className="p-5 flex-1 flex items-center">
                  <p className="text-sm text-slate-700 leading-relaxed">
                    Ectopias (clusters of neurons functioning in non-standard locations).
                  </p>
                </div>
              </div>

              <div className="bg-white rounded-xl border border-[#0c264d]/15 shadow-sm overflow-hidden flex flex-col min-w-0">
                <div className="bg-[#f4f4f4] px-5 py-3 border-b border-[#0c264d]/10 flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs uppercase tracking-wider font-bold text-[#0c264d]">
                    03 · Cortical Layering
                  </span>
                  <span className="text-xs uppercase tracking-wider font-bold px-2.5 py-0.5 rounded bg-[#2abcd4] text-[#0c264d] whitespace-nowrap shrink-0">
                    Architecture
                  </span>
                </div>
                <div className="p-5 flex-1 flex items-center">
                  <p className="text-sm text-slate-700 leading-relaxed">
                    Unique differences in cortical organization and surface layering.
                  </p>
                </div>
              </div>

              <div className="bg-white rounded-xl border border-[#0c264d]/15 shadow-sm overflow-hidden flex flex-col min-w-0">
                <div className="bg-[#f4f4f4] px-5 py-3 border-b border-[#0c264d]/10 flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs uppercase tracking-wider font-bold text-[#0c264d]">
                    04 · Circuit Formation
                  </span>
                  <span className="text-xs uppercase tracking-wider font-bold px-2.5 py-0.5 rounded bg-[#0c264d] text-[#2abcd4] whitespace-nowrap shrink-0">
                    Reading Hubs
                  </span>
                </div>
                <div className="p-5 flex-1 flex items-center">
                  <p className="text-sm text-slate-700 leading-relaxed">
                    Altered physical development of reading-specialized brain circuits.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* ==========================================
              SECTION 4: THE PHONOLOGICAL DEFICIT HYPOTHESIS (Navy #0c264d — Icon-Free 3D Bento Split)
          ========================================== */}
          <section className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root">
            <h2 className="text-[#0c264d] font-bold mb-3 text-2xl text-center">
              The Phonological Deficit Hypothesis
            </h2>
            <p className="mb-8 text-sm text-slate-700 leading-relaxed text-center max-w-3xl mx-auto">
              The most widely accepted explanation for dyslexia is the phonological deficit theory, which links these structural changes to specific cognitive struggles:<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">5</sup>
            </p>

            {/* Asymmetric 4 / 8 Architectural Bento of Stark White 3D Left-Stripe Cards */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 max-w-5xl mx-auto items-stretch">
              {/* Left Anchor Card */}
              <div className="lg:col-span-4 bg-white p-6 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden flex flex-col justify-center">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
                <div className="pl-2 space-y-2.5">
                  <div className="text-xs uppercase tracking-wider font-bold text-[#2abcd4]">
                    Primary Framework
                  </div>
                  <h3 className="text-[#0c264d] font-bold text-xl border-b border-gray-100 pb-2">
                    Core Mechanism
                  </h3>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    Three interconnected speech-sound processing components explain how brain structure translates into reading effort.
                  </p>
                </div>
              </div>

              {/* Right Stacked 3D Accent Cards */}
              <div className="lg:col-span-8 space-y-3 flex flex-col justify-between">
                <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
                  <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]"></div>
                  <div className="pl-2">
                    <h3 className="text-[#0c264d] font-bold text-sm mb-1 border-b border-gray-100 pb-1">
                      Phonological Representations
                    </h3>
                    <p className="text-xs text-slate-700 leading-relaxed">
                      Difficulty creating, storing, or accessing mental representations of speech sounds.
                    </p>
                  </div>
                </div>

                <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
                  <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
                  <div className="pl-2">
                    <h3 className="text-[#0c264d] font-bold text-sm mb-1 border-b border-gray-100 pb-1">
                      Phoneme Awareness
                    </h3>
                    <p className="text-xs text-slate-700 leading-relaxed">
                      Challenges identifying and manipulating individual sounds in words.
                    </p>
                  </div>
                </div>

                <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
                  <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]"></div>
                  <div className="pl-2">
                    <h3 className="text-[#0c264d] font-bold text-sm mb-1 border-b border-gray-100 pb-1">
                      Phonological Memory
                    </h3>
                    <p className="text-xs text-slate-700 leading-relaxed">
                      Reduced capacity to hold sound-based information in working memory.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* ==========================================
              SECTION 5: ADDITIONAL THEORIES (Cyan #2abcd4 — 2-over-1 Architectural Bento)
          ========================================== */}
          <section className="bg-[#2abcd4]/20 border-2 border-[#2abcd4] rounded-xl p-6 shadow-sm flow-root">
            <h2 className="text-[#0c264d] font-bold mb-3 text-2xl text-center">
              Additional Theories
            </h2>
            <p className="mb-8 text-sm text-slate-700 leading-relaxed text-center max-w-3xl mx-auto">
              While phonological deficits are central, other well-established theories propose additional mechanisms that compound reading struggles:
            </p>

            {/* Balanced 2-over-1 Architectural Bento Mosaic */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 max-w-5xl mx-auto">
              {/* Double-Deficit */}
              <div className="bg-white rounded-xl border border-[#0c264d]/15 shadow-sm overflow-hidden flex flex-col min-w-0">
                <div className="bg-[#f4f4f4] px-5 py-3 border-b border-[#0c264d]/10 flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs uppercase tracking-wider font-bold text-[#0c264d]">
                    01 · Phonological + RAN
                  </span>
                  <span className="text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded bg-[#0c264d] text-[#2abcd4] whitespace-nowrap shrink-0">
                    Dual Mechanism
                  </span>
                </div>
                <div className="p-6 flex-1 space-y-3">
                  <h3 className="font-bold text-[#0c264d] text-lg">
                    Double-Deficit
                  </h3>
                  <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2.5 leading-relaxed">
                    <li>
                      Proposes two independent deficits: phonological awareness AND rapid automatized naming (RAN).<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">6</sup>
                    </li>
                    <li>
                      Individuals with both deficits have substantially more severe reading difficulties.
                    </li>
                    <li>
                      Perfectly explains why some individuals respond very differently to traditional interventions.
                    </li>
                  </ul>
                </div>
              </div>

              {/* Magnocellular */}
              <div className="bg-white rounded-xl border border-[#0c264d]/15 shadow-sm overflow-hidden flex flex-col min-w-0">
                <div className="bg-[#f4f4f4] px-5 py-3 border-b border-[#0c264d]/10 flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs uppercase tracking-wider font-bold text-[#0c264d]">
                    02 · Visual Processing
                  </span>
                  <span className="text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded bg-[#2abcd4] text-[#0c264d] whitespace-nowrap shrink-0">
                    Sensory Pathway
                  </span>
                </div>
                <div className="p-6 flex-1 space-y-3">
                  <h3 className="font-bold text-[#0c264d] text-lg">
                    Magnocellular
                  </h3>
                  <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2.5 leading-relaxed">
                    <li>
                      Dysfunction in visual magnocellular pathways affects visual processing specifically during reading.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">7</sup>
                    </li>
                    <li>
                      Results in a reduced capacity to process multiple letters simultaneously across the page.
                    </li>
                    <li>
                      Explains the visual-distortion symptoms that impact some (but not all) dyslexic readers.
                    </li>
                  </ul>
                </div>
              </div>

              {/* Cerebellar Theory (Full-Width Horizontal Foundation Bento Tile) */}
              <div className="lg:col-span-2 bg-white rounded-xl border border-[#0c264d]/15 shadow-sm overflow-hidden min-w-0">
                <div className="grid grid-cols-1 md:grid-cols-12">
                  <div className="md:col-span-4 bg-[#0c264d] text-white p-6 flex flex-col justify-center space-y-2">
                    <span className="text-xs uppercase tracking-wider font-bold text-[#2abcd4]">
                      03 · Skill Automatization
                    </span>
                    <h3 className="font-bold text-white text-lg">
                      Cerebellar Theory
                    </h3>
                    <span className="inline-block self-start text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded bg-[#2abcd4] text-[#0c264d] mt-1">
                      Motor & Cognitive Sync
                    </span>
                  </div>
                  <div className="md:col-span-8 p-6 flex items-center">
                    <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2.5 leading-relaxed">
                      <li>
                        Proposes cerebellar dysfunction impairs the crucial process of skill automatization.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">8</sup>
                      </li>
                      <li>
                        Reading requires the seamless, unconscious automatization of many distinct cognitive sub-skills.
                      </li>
                      <li>
                        Accounts for the frequent crossover of dyslexia with dysgraphia and subtle motor coordination differences.
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* BOTTOM BACK BUTTON (Immediately Before References) */}
          <div className="mt-8 mb-12 flex justify-end w-full clear-both">
            <button
              type="button"
              onClick={() => setCurrentArticle?.('dyslexia')}
              className="bg-[#ffd166] hover:bg-[#0c264d] text-[#0c264d] hover:text-white font-normal py-3 px-6 rounded-lg transition-colors duration-200 flex items-center gap-2 whitespace-nowrap shrink-0 shadow-sm"
            >
              <span className="text-xl">←</span>
              All About Dyslexia
            </button>
          </div>

          {/* ===== REFERENCES SECTION ===== */}
          <div className="clear-both mt-16 font-spartan">
            <h3 className="font-bold mb-5 text-xl text-[#0c264d]">References</h3>

            {/* CITED STUDIES: GREEN */}
            <div className="mb-6">
              <h4 className="text-sm uppercase tracking-wider text-[#10b981] font-bold mb-3 border-b border-[#10b981] border-opacity-20 pb-1">
                Cited Studies & Statistics
              </h4>
              <div
                className="text-xs space-y-3 text-slate-600 leading-relaxed"
                style={{ textIndent: 0 }}
              >
                <p>
                  1. Eide, B. L., & Eide, F. F. (2011). <i>The Dyslexic Advantage: Unlocking the Hidden Potential of the Dyslexic Brain</i>. Penguin.
                </p>
                <p>
                  2. Richlan, F., et al. (2011). Meta-analyzing brain dysfunctions in dyslexic children and adults. <i>NeuroImage</i>.
                </p>
                <p>
                  3. Goswami, U. (2011). A temporal sampling framework for developmental dyslexia. <i>Trends in Cognitive Sciences</i>.
                </p>
                <p>
                  4. Galaburda, A. M., et al. (1985). Developmental dyslexia: Four consecutive patients with cortical anomalies. <i>Annals of Neurology</i>.
                </p>
                <p>
                  5. Ramus, F. (2003). Developmental dyslexia: Specific phonological deficit or general sensorimotor dysfunction? <i>Current Opinion in Neurobiology</i>.
                </p>
                <p>
                  6. Wolf, M., & Bowers, P. G. (1999). The double-deficit hypothesis for the developmental dyslexias. <i>Journal of Educational Psychology</i>.
                </p>
                <p>
                  7. Stein, J., & Walsh, V. (1997). To see but not to read: the magnocellular theory of dyslexia. <i>Trends in Neurosciences</i>.
                </p>
                <p>
                  8. Nicolson, R. I., et al. (2001). Developmental dyslexia: The cerebellar deficit hypothesis. <i>Trends in Neurosciences</i>.
                </p>
              </div>
            </div>

            {/* BACKGROUND SOURCES: CYAN */}
            <div>
              <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
                Background Sources
              </h4>
              <ul
                className="list-none text-xs space-y-3 text-slate-600 leading-relaxed p-0 m-0"
                style={{ textIndent: 0 }}
              >
                <li>
                  Hancock, R., et al. (2017). Atypical cerebellar structure and function in developmental dyslexia. <i>NeuroImage: Clinical</i>.
                </li>
                <li>
                  Norton, E. S., et al. (2015). Neurobiology of dyslexia. <i>Current Opinion in Neurobiology</i>.
                </li>
                <li>
                  Vandermosten, M., et al. (2012). A qualitative and quantitative review of diffusion tensor imaging studies in reading and dyslexia. <i>Neuroscience & Biobehavioral Reviews</i>.
                </li>
              </ul>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </article>
  );
}