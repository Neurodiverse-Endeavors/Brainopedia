import {
  BookOpen,
  Brain,
  ClipboardCheck,
  Clock,
  Compass,
  Ear,
  FileText,
  Gauge,
  GraduationCap,
  Layers,
  MessageSquare,
  Repeat,
  Sparkles,
  Users,
  Zap,
} from 'lucide-react';
import { ImageWithFallback } from '../../../figma/ImageWithFallback';

interface DiagnosisEvaluationProps {
  setCurrentArticle?: (article: string) => void;
}

export function DiagnosisEvaluation({ setCurrentArticle }: DiagnosisEvaluationProps) {
  return (
    <article className="max-w-6xl mx-auto text-[#0c264d] font-spartan animate-in fade-in duration-300 w-full min-w-0">
      {/* ===== HEADER WRAPPER (H1 + SINGLE RESPONSIVE BACK BUTTON ONLY) ===== */}
      <div className="pb-6 border-b-4 border-[#0c264d] mb-8 mt-6 flex flex-col md:flex-row md:items-start justify-between gap-6">
        <h1 className="text-3xl font-normal text-[#0c264d]">
          Dyslexia: Testing &amp; Diagnosing
        </h1>

        <button
          type="button"
          onClick={() => setCurrentArticle?.('dyslexia')}
          className="bg-[#ffd166] hover:bg-[#0c264d] text-[#0c264d] hover:text-white font-normal py-3 px-6 rounded-lg transition-colors duration-200 flex items-center gap-2 whitespace-nowrap shrink-0 shadow-sm self-start text-sm"
        >
          <span className="text-xl">←</span>
          Back to All About Dyslexia
        </button>
      </div>

      {/* ===== TAB SUB-NAVIGATION (FULL-WIDTH 3-COLUMN CENTERED GRID) ===== */}
      <div
        role="tablist"
        aria-label="Dyslexia testing and diagnosing sections"
        className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-8 clear-both"
      >
        <button
          type="button"
          role="tab"
          aria-selected={false}
          onClick={() => setCurrentArticle?.('dyslexia-diagnosis-overview')}
          className="w-full px-6 py-3 rounded-md transition-colors duration-200 font-normal text-sm shadow-sm text-center flex items-center justify-center bg-[#ffd166] text-[#0c264d] hover:bg-[#0c264d] hover:text-white"
        >
          Process &amp; Criteria
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={true}
          className="w-full px-6 py-3 rounded-md transition-colors duration-200 font-normal text-sm shadow-sm text-center flex items-center justify-center bg-[#0A9DC4] text-white"
        >
          Comprehensive Evaluation
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={false}
          onClick={() => setCurrentArticle?.('dyslexia-diagnosis-ages')}
          className="w-full px-6 py-3 rounded-md transition-colors duration-200 font-normal text-sm shadow-sm text-center flex items-center justify-center bg-[#ffd166] text-[#0c264d] hover:bg-[#0c264d] hover:text-white"
        >
          Ages &amp; Next Steps
        </button>
      </div>

      {/* ===== LEFT-ALIGNED INTRO BELOW TABS (V5.28 STANDARD) ===== */}
      <div className="mb-8 max-w-5xl mx-auto">
        <p className="text-sm text-slate-700 leading-relaxed text-left">
          No single screening score can diagnose dyslexia in isolation. A comprehensive evaluation synthesizes developmental history, cognitive reasoning, print decoding, phonological processing, and oral language so clinicians can map strengths alongside specific reading and spelling bottlenecks.
        </p>
      </div>

      <div className="space-y-8">
        {/* =====================================================================
            SECTION 1: COMPREHENSIVE EVALUATION OVERVIEW (Dark Cyan #0A9DC4 + Gold #ffd166)
        ===================================================================== */}
        <section className="bg-[#0A9DC4]/15 border-2 border-[#0A9DC4] rounded-xl p-6 shadow-sm flow-root">
          <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
            What Makes a Dyslexia Evaluation Comprehensive
          </h2>

          <ImageWithFallback
            src="/images/dyslexia/dyslexia-diagnosis-eval-TAB-intro.webp"
            alt="Comprehensive dyslexia evaluation process diagram"
            className="block mx-auto w-full max-w-lg h-auto mb-6 rounded-lg shadow-sm border border-[#0A9DC4] bg-white"
          />

          <p className="text-sm text-slate-700 leading-relaxed text-left mb-8 max-w-3xl mx-auto">
            A thorough diagnostic assessment looks beneath surface reading scores to uncover why word recognition, fluency, or spelling feels effortful. By testing five connected clinical domains, evaluators confirm the underlying cognitive-linguistic profile of dyslexia and translate findings into targeted instruction and accommodations.
          </p>

          {/* 2x2 Grid — Checkerboard Standard & Inverted Double-Ring Circle Badges */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-5xl mx-auto">
            {/* Card 1: Standard Double-Ring Circle (Dark Cyan + Gold Ring) */}
            <div className="p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden flex flex-col">
              <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
              <div className="flex items-center gap-3.5 mb-3 pr-2">
                <div className="w-10 h-10 rounded-full bg-[#0A9DC4] text-white flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166]">
                  <Layers className="w-5 h-5 text-white" color="#ffffff" strokeWidth={2.25} />
                </div>
                <h3 className="text-[#0c264d] font-bold text-base leading-snug">
                  Converging Multi-Domain Evidence
                </h3>
              </div>
              <p className="text-xs text-slate-700 leading-relaxed text-left pr-2">
                Evaluators cross-check untimed decoding, timed fluency, spelling, and sound-processing measures to verify a consistent pattern rather than relying on one isolated subtest.
              </p>
            </div>

            {/* Card 2: Inverted Twin Double-Ring Circle (Gold + Dark Cyan Ring, Explicit Navy Icon) */}
            <div className="p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden flex flex-col">
              <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
              <div className="flex items-center gap-3.5 mb-3 pr-2">
                <div className="w-10 h-10 rounded-full bg-[#ffd166] text-[#0c264d] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0A9DC4]">
                  <Sparkles className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
                </div>
                <h3 className="text-[#0c264d] font-bold text-base leading-snug">
                  Strengths Alongside Bottlenecks
                </h3>
              </div>
              <p className="text-xs text-slate-700 leading-relaxed text-left pr-2">
                Measuring conceptual reasoning, listening comprehension, and vocabulary highlights intact higher-order thinking that print barriers can mask on classroom tests.
              </p>
            </div>

            {/* Card 3: Inverted Twin Double-Ring Circle (Gold + Dark Cyan Ring, Explicit Navy Icon) */}
            <div className="p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden flex flex-col">
              <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
              <div className="flex items-center gap-3.5 mb-3 pr-2">
                <div className="w-10 h-10 rounded-full bg-[#ffd166] text-[#0c264d] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0A9DC4]">
                  <Compass className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
                </div>
                <h3 className="text-[#0c264d] font-bold text-base leading-snug">
                  Differential &amp; Co-Occurring Clarity
                </h3>
              </div>
              <p className="text-xs text-slate-700 leading-relaxed text-left pr-2">
                Broad cognitive and oral-language data help distinguish dyslexia from primary language disorders, attention bottlenecks, or gaps in prior reading instruction—and flag co-occurring ADHD or dysgraphia.
              </p>
            </div>

            {/* Card 4: Standard Double-Ring Circle (Dark Cyan + Gold Ring) */}
            <div className="p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden flex flex-col">
              <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
              <div className="flex items-center gap-3.5 mb-3 pr-2">
                <div className="w-10 h-10 rounded-full bg-[#0A9DC4] text-white flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166]">
                  <ClipboardCheck className="w-5 h-5 text-white" color="#ffffff" strokeWidth={2.25} />
                </div>
                <h3 className="text-[#0c264d] font-bold text-base leading-snug">
                  Targeted Instruction &amp; Accommodations
                </h3>
              </div>
              <p className="text-xs text-slate-700 leading-relaxed text-left pr-2">
                Detailed subtest scores pinpoint whether an individual needs explicit phonemic decoding, fluency building, morphological spelling support, assistive technology, or extended exam time.
              </p>
            </div>
          </div>
        </section>

        {/* =====================================================================
            SECTION 2: DEVELOPMENTAL & EDUCATIONAL HISTORY (Gold #ffd166 + Dark Cyan #0A9DC4)
        ===================================================================== */}
        <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
          <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
            Developmental &amp; Educational History
          </h2>

          <ImageWithFallback
            src="/images/dyslexia/dyslexia-diagnosis-eval-TAB-history.webp"
            alt="Developmental and educational history assessment diagram"
            className="block mx-auto w-full max-w-lg h-auto mb-6 rounded-lg shadow-sm border border-[#ffd166] bg-white"
          />

          <p className="text-sm text-slate-700 leading-relaxed text-left mb-8 max-w-3xl mx-auto">
            Standardized test scores only tell part of the story. Gathering a thorough developmental, family, and instructional history anchors testing data in real-world literacy experiences from early childhood onward.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup>
          </p>

          {/* Wide Horizontal Feature Blocks — Alternating Double-Ring Circle Badges */}
          <div className="space-y-4 max-w-5xl mx-auto">
            {/* Block 1: Standard Double-Ring Badge (Dark Cyan + Gold Ring) */}
            <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
              <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
              <div className="w-10 h-10 rounded-full bg-[#0A9DC4] text-white flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166] mt-0.5">
                <Clock className="w-5 h-5 text-white" color="#ffffff" strokeWidth={2.25} />
              </div>
              <div className="pr-2 flex-1">
                <h3 className="text-[#0c264d] font-bold text-base mb-1">
                  Early Language &amp; Speech Milestones
                </h3>
                <p className="text-sm text-slate-700 leading-relaxed text-left">
                  Clinicians review early spoken-language development, speech-sound clarity, preschool rhyming play, word-finding patterns, and how readily letter names and letter-sound links took hold.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup>
                </p>
              </div>
            </div>

            {/* Block 2: Inverted Twin Double-Ring Badge (Gold + Dark Cyan Ring, Explicit Navy Icon) */}
            <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
              <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
              <div className="w-10 h-10 rounded-full bg-[#ffd166] text-[#0c264d] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0A9DC4] mt-0.5">
                <Users className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
              </div>
              <div className="pr-2 flex-1">
                <h3 className="text-[#0c264d] font-bold text-base mb-1">
                  Heritable &amp; Family Literacy Patterns
                </h3>
                <p className="text-sm text-slate-700 leading-relaxed text-left">
                  Because dyslexia carries strong familial heritability, intake interviews explore whether parents, siblings, or extended relatives experienced formal reading diagnoses or lifelong spelling and reading effort.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup>
                </p>
              </div>
            </div>

            {/* Block 3: Standard Double-Ring Badge (Dark Cyan + Gold Ring) */}
            <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
              <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
              <div className="w-10 h-10 rounded-full bg-[#0A9DC4] text-white flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166] mt-0.5">
                <GraduationCap className="w-5 h-5 text-white" color="#ffffff" strokeWidth={2.25} />
              </div>
              <div className="pr-2 flex-1">
                <h3 className="text-[#0c264d] font-bold text-base mb-1">
                  Academic Context &amp; Response to Instruction
                </h3>
                <p className="text-sm text-slate-700 leading-relaxed text-left">
                  Evaluators examine report cards, writing samples, vision and hearing screenings, prior classroom curricula, and documented progress during structured reading interventions to rule out insufficient instruction and measure current functional impact.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* =====================================================================
            SECTION 3: COGNITIVE ASSESSMENT (Dark Cyan #0A9DC4 + Gold #ffd166)
        ===================================================================== */}
        <section className="bg-[#0A9DC4]/15 border-2 border-[#0A9DC4] rounded-xl p-6 shadow-sm flow-root">
          <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
            Cognitive Assessment
          </h2>

          <ImageWithFallback
            src="/images/dyslexia/dyslexia-diagnosis-eval-TAB-cognitive.webp"
            alt="Cognitive assessment tools diagram"
            className="block mx-auto w-full max-w-lg h-auto mb-6 rounded-lg shadow-sm border border-[#0A9DC4] bg-white"
          />

          <p className="text-sm text-slate-700 leading-relaxed text-left mb-6 max-w-3xl mx-auto">
            Cognitive testing maps how an individual reasons, holds information in active memory, and processes visual-verbal symbols—helping clinicians separate broad conceptual intelligence from narrow print-processing bottlenecks.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2, 9</sup>
          </p>

          {/* Architectural Bento — #f4f4f4 Header Drawers + Bare Open High-Contrast Icon Note */}
          <div className="max-w-5xl mx-auto space-y-4">
            <div className="bg-[#0A9DC4] text-white rounded-xl px-5 py-3.5 shadow-sm flex flex-wrap items-center justify-between gap-3">
              <h3 className="font-bold text-base text-white">
                Core Cognitive Dimensions Evaluated
              </h3>
              <span className="bg-[#ffd166] text-[#0c264d] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                Cognitive Profile
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {/* Tile 1: General Ability & Reasoning */}
              <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex flex-col">
                <div className="bg-[#f4f4f4] px-5 py-3 border-b border-gray-200 flex items-center justify-between gap-2">
                  <span className="text-xs uppercase tracking-wider font-bold text-[#0c264d]">
                    Conceptual Ability
                  </span>
                  <span className="bg-[#0A9DC4] text-white text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                    WISC-V · WAIS-IV
                  </span>
                </div>
                <div className="p-5 flex-1">
                  <h4 className="text-[#0c264d] font-bold text-base mb-1.5">
                    Verbal &amp; Nonverbal Reasoning Strengths
                  </h4>
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    Standardized instruments such as the <strong>WISC-V</strong>, <strong>WAIS-IV</strong>, or <strong>Stanford-Binet</strong> evaluate verbal comprehension, fluid problem-solving, and visual-spatial reasoning to identify cognitive strengths and rule out global intellectual disability.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">9</sup>
                  </p>
                </div>
              </div>

              {/* Tile 2: Working Memory & Processing Speed */}
              <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex flex-col">
                <div className="bg-[#f4f4f4] px-5 py-3 border-b border-gray-200 flex items-center justify-between gap-2">
                  <span className="text-xs uppercase tracking-wider font-bold text-[#0c264d]">
                    Cognitive Efficiency
                  </span>
                  <span className="bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                    Memory &amp; Speed
                  </span>
                </div>
                <div className="p-5 flex-1">
                  <h4 className="text-[#0c264d] font-bold text-base mb-1.5">
                    Working Memory, Retrieval &amp; Processing Rate
                  </h4>
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    Subtests map auditory-verbal working memory, long-term memory retrieval, and symbol-scanning speed—domains that frequently tax multi-syllable decoding, note-taking, and timed test completion in dyslexia.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2, 9</sup>
                  </p>
                </div>
              </div>
            </div>

            {/* Bare Open High-Contrast Icon Note */}
            <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
              <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
              <div className="pl-2 flex items-center gap-3 mb-2">
                <Brain
                  className="w-6 h-6 text-[#0A9DC4] shrink-0"
                  color="#0A9DC4"
                  strokeWidth={2.25}
                />
                <h4 className="text-[#0c264d] font-bold text-base leading-snug">
                  Why Modern Evaluations Look Beyond Rigid IQ-Discrepancy Cutoffs
                </h4>
              </div>
              <p className="pl-2 text-xs text-slate-700 leading-relaxed text-left">
                Contemporary diagnostic standards no longer require a wide statistical gap between full-scale IQ and reading scores to identify dyslexia, recognizing that working-memory and processing-speed subtests can artificially lower composite IQ scores in capable dyslexic thinkers.
              </p>
            </div>
          </div>
        </section>

        {/* =====================================================================
            SECTION 4: READING & ACADEMIC ACHIEVEMENT (Gold #ffd166 + Dark Cyan #0A9DC4)
        ===================================================================== */}
        <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
          <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
            Reading &amp; Academic Achievement
          </h2>

          <ImageWithFallback
            src="/images/dyslexia/dyslexia-diagnosis-eval-TAB-reading.webp"
            alt="Reading and academic achievement testing diagram"
            className="block mx-auto w-full max-w-lg h-auto mb-6 rounded-lg shadow-sm border border-[#ffd166] bg-white"
          />

          <p className="text-sm text-slate-700 leading-relaxed text-left mb-8 max-w-3xl mx-auto">
            Academic achievement batteries—such as the <strong>WIAT-4</strong> or <strong>KTEA-3</strong>—measure how print skills operate across isolated words, unfamiliar phonics patterns, connected passages, and written spelling.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">10</sup>
          </p>

          {/* Wide Horizontal Feature Blocks — Alternating Clean Rounded-Square Badges */}
          <div className="space-y-4 max-w-5xl mx-auto">
            {/* Block 1: Inverted Twin Clean Rounded Square (Gold + Explicit Navy Icon + Border) */}
            <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
              <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
              <div className="w-10 h-10 rounded-lg bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 flex items-center justify-center shrink-0 shadow-sm mt-0.5">
                <BookOpen className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
              </div>
              <div className="pr-2 flex-1">
                <h3 className="text-[#0c264d] font-bold text-base mb-1">
                  Real-Word Accuracy &amp; Pseudoword Decoding
                </h3>
                <p className="text-sm text-slate-700 leading-relaxed text-left">
                  Evaluators pair untimed real-word reading with nonsense-word (pseudoword) decoding.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1, 10</sup> Because pseudowords cannot be guessed from visual memory or context clues, they directly reveal how reliably a reader applies letter-sound phonics rules.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup>
                </p>
              </div>
            </div>

            {/* Block 2: Standard Clean Rounded Square (Dark Cyan + White Icon) */}
            <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
              <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
              <div className="w-10 h-10 rounded-lg bg-[#0A9DC4] text-white flex items-center justify-center shrink-0 shadow-sm mt-0.5">
                <Gauge className="w-5 h-5 text-white" color="#ffffff" strokeWidth={2.25} />
              </div>
              <div className="pr-2 flex-1">
                <h3 className="text-[#0c264d] font-bold text-base mb-1">
                  Oral Reading Fluency &amp; Passage Comprehension
                </h3>
                <p className="text-sm text-slate-700 leading-relaxed text-left">
                  Timed oral reading tasks track accuracy, reading rate, and phrasing across connected text, showing how much cognitive effort decoding consumes and whether comprehension rises when passages are untimed or read aloud.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">5</sup>
                </p>
              </div>
            </div>

            {/* Block 3: Inverted Twin Clean Rounded Square (Gold + Explicit Navy Icon + Border) */}
            <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
              <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
              <div className="w-10 h-10 rounded-lg bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 flex items-center justify-center shrink-0 shadow-sm mt-0.5">
                <FileText className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
              </div>
              <div className="pr-2 flex-1">
                <h3 className="text-[#0c264d] font-bold text-base mb-1">
                  Spelling (Encoding) &amp; Written Expression
                </h3>
                <p className="text-sm text-slate-700 leading-relaxed text-left">
                  Because spelling requires recalling exact letter sequences without visual prompts, encoding and sentence/essay fluency subtests often expose persistent orthographic mapping challenges even in compensated adolescent or adult readers.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">4, 10</sup>
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* =====================================================================
            SECTION 5: PHONOLOGICAL PROCESSING (Dark Cyan #0A9DC4 + Gold #ffd166)
        ===================================================================== */}
        <section className="bg-[#0A9DC4]/15 border-2 border-[#0A9DC4] rounded-xl p-6 shadow-sm flow-root">
          <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
            Phonological Processing &amp; Rapid Naming
          </h2>

          <ImageWithFallback
            src="/images/dyslexia/dyslexia-diagnosis-eval-TAB-phonological.webp"
            alt="Phonological processing evaluation diagram"
            className="block mx-auto w-full max-w-lg h-auto mb-6 rounded-lg shadow-sm border border-[#0A9DC4] bg-white"
          />

          <p className="text-sm text-slate-700 leading-relaxed text-left mb-8 max-w-3xl mx-auto">
            Specialized phonological batteries—most commonly the <strong>CTOPP-2</strong> or <strong>PAT-2</strong>—evaluate three distinct sound-based processes that underpin accurate decoding and automatic word recognition.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">7, 8</sup>
          </p>

          {/* Scientific Cascade — Non-Numbered Semantic Domain Pills */}
          <div className="max-w-5xl mx-auto relative pl-6 sm:pl-8 space-y-5">
            <div className="absolute left-2 sm:left-3 top-4 bottom-4 w-0.5 bg-[#0A9DC4]/40"></div>

            {/* Domain 1: Standard Double-Ring Circle (Dark Cyan + Gold Ring) */}
            <div className="relative bg-white p-5 rounded-xl border border-gray-200 shadow-sm">
              <div className="absolute -left-[22px] sm:-left-[26px] top-6 w-3 h-3 rounded-full bg-[#0A9DC4] ring-4 ring-white"></div>
              <div className="flex items-center gap-3.5 mb-2.5">
                <div className="w-10 h-10 rounded-full bg-[#0A9DC4] text-white flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166]">
                  <Ear className="w-5 h-5 text-white" color="#ffffff" strokeWidth={2.25} />
                </div>
                <div className="flex flex-wrap items-center gap-2.5 min-w-0">
                  <span className="bg-[#0A9DC4] text-white text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                    Sound Structure
                  </span>
                  <h3 className="text-[#0c264d] font-bold text-base leading-snug">
                    Phonological &amp; Phonemic Awareness
                  </h3>
                </div>
              </div>
              <p className="text-sm text-slate-700 leading-relaxed text-left">
                Measures the ability to isolate, blend, segment, and delete or substitute individual speech sounds (phonemes) within spoken words using standardized tasks from the <strong>CTOPP-2</strong> or <strong>PAT-2</strong>.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">8</sup>
              </p>
            </div>

            {/* Domain 2: Inverted Twin Clean Rounded Square (Gold + Explicit Navy Icon + Border) */}
            <div className="relative bg-white p-5 rounded-xl border border-gray-200 shadow-sm">
              <div className="absolute -left-[22px] sm:-left-[26px] top-6 w-3 h-3 rounded-full bg-[#ffd166] ring-4 ring-white"></div>
              <div className="flex items-center gap-3.5 mb-2.5">
                <div className="w-10 h-10 rounded-lg bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 flex items-center justify-center shrink-0 shadow-sm">
                  <Repeat className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
                </div>
                <div className="flex flex-wrap items-center gap-2.5 min-w-0">
                  <span className="bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                    Sound Buffer
                  </span>
                  <h3 className="text-[#0c264d] font-bold text-base leading-snug">
                    Phonological Memory
                  </h3>
                </div>
              </div>
              <p className="text-sm text-slate-700 leading-relaxed text-left">
                Tests how accurately the phonological loop briefly holds unfamiliar sound sequences—such as digit spans and multi-syllable nonword repetition—long enough to blend sounds into complete words.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">8</sup>
              </p>
            </div>

            {/* Domain 3: Standard Double-Ring Circle (Dark Cyan + Gold Ring) */}
            <div className="relative bg-white p-5 rounded-xl border border-gray-200 shadow-sm">
              <div className="absolute -left-[22px] sm:-left-[26px] top-6 w-3 h-3 rounded-full bg-[#0A9DC4] ring-4 ring-white"></div>
              <div className="flex items-center gap-3.5 mb-2.5">
                <div className="w-10 h-10 rounded-full bg-[#0A9DC4] text-white flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166]">
                  <Zap className="w-5 h-5 text-white" color="#ffffff" strokeWidth={2.25} />
                </div>
                <div className="flex flex-wrap items-center gap-2.5 min-w-0">
                  <span className="bg-[#0A9DC4] text-white text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                    Retrieval Speed
                  </span>
                  <h3 className="text-[#0c264d] font-bold text-base leading-snug">
                    Rapid Automatized Naming (RAN)
                  </h3>
                </div>
              </div>
              <p className="text-sm text-slate-700 leading-relaxed text-left">
                Clocks how quickly an individual names rows of familiar visual symbols (letters, digits, colors, or objects), indexing the visual-to-verbal circuit timing vital for fluent reading; under the <strong>Double-Deficit Hypothesis</strong>, combined phonological awareness and RAN bottlenecks produce more persistent fluency challenges than either factor alone.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">7</sup>
              </p>
            </div>
          </div>
        </section>

        {/* =====================================================================
            SECTION 6: ORAL LANGUAGE (Gold #ffd166 + Dark Cyan #0A9DC4)
        ===================================================================== */}
        <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
          <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
            Oral Language &amp; Morphological Foundations
          </h2>

          <ImageWithFallback
            src="/images/dyslexia/dyslexia-diagnosis-eval-TAB-oral.webp"
            alt="Oral language assessment diagram"
            className="block mx-auto w-full max-w-lg h-auto mb-6 rounded-lg shadow-sm border border-[#ffd166] bg-white"
          />

          <p className="text-sm text-slate-700 leading-relaxed text-left mb-6 max-w-3xl mx-auto">
            Reading comprehension rests on spoken-language knowledge as well as print decoding. Under the <strong>Lexical Quality Hypothesis</strong>, rich oral vocabulary, sentence comprehension, and word-structure knowledge anchor meaning-making—and testing oral language clarifies whether reading struggles stem purely from decoding or also involve broader language support needs.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">6</sup>
          </p>

          {/* Broadsheet Monograph Ledger + Bare Open High-Contrast Icon Card */}
          <div className="max-w-5xl mx-auto space-y-4">
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-gray-200">
              <div className="p-6 border-t-2 border-[#0A9DC4] min-w-0 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-gray-100">
                  <h3 className="text-[#0c264d] font-bold text-base">
                    Receptive &amp; Expressive Vocabulary
                  </h3>
                  <span className="bg-[#0A9DC4] text-white text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                    Word Meaning
                  </span>
                </div>
                <p className="text-xs text-slate-700 leading-relaxed text-left">
                  Evaluates both receptive vocabulary (understanding spoken word meanings) and expressive vocabulary (retrieving precise words when speaking), revealing semantic strengths that help readers infer meaning once print barriers are accommodated.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">6</sup>
                </p>
              </div>

              <div className="p-6 border-t-2 border-[#ffd166] min-w-0 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-gray-100">
                  <h3 className="text-[#0c264d] font-bold text-base">
                    Listening Comprehension
                  </h3>
                  <span className="bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                    Spoken Discourse
                  </span>
                </div>
                <p className="text-xs text-slate-700 leading-relaxed text-left">
                  Measures real-time understanding of spoken sentences, grammar, and multi-paragraph stories—demonstrating an individual&apos;s true comprehension level when decoding load is removed and guiding audiobook or text-to-speech accommodations.
                </p>
              </div>
            </div>

            {/* Bare Open High-Contrast Icon Card — Morphological Awareness */}
            <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
              <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
              <div className="pl-2 flex items-center gap-3 mb-2">
                <MessageSquare
                  className="w-6 h-6 text-[#0A9DC4] shrink-0"
                  color="#0A9DC4"
                  strokeWidth={2.25}
                />
                <h3 className="text-[#0c264d] font-bold text-base leading-snug">
                  Morphological Awareness: Roots, Prefixes &amp; Suffixes
                </h3>
              </div>
              <p className="pl-2 text-xs text-slate-700 leading-relaxed text-left">
                Assesses explicit recognition of meaningful word parts (morphemes such as base words, Latin/Greek roots, prefixes, and suffixes)—a major compensatory pathway for decoding, spelling, and vocabulary growth in upper-elementary, secondary, and adult structured literacy.
              </p>
            </div>
          </div>
        </section>
      </div>

      {/* ===== BOTTOM BACK BUTTON ===== */}
      <div className="mt-8 mb-12 flex justify-end w-full clear-both">
        <button
          type="button"
          onClick={() => setCurrentArticle?.('dyslexia')}
          className="bg-[#ffd166] hover:bg-[#0c264d] text-[#0c264d] hover:text-white font-normal py-3 px-6 rounded-lg transition-colors duration-200 flex items-center gap-2 whitespace-nowrap shrink-0 shadow-sm text-sm"
        >
          <span className="text-xl">←</span>
          Back to All About Dyslexia
        </button>
      </div>

      {/* ===== REFERENCES SECTION ===== */}
      <div className="clear-both mt-16 font-spartan">
        <h3 className="font-bold mb-5 text-xl text-[#0c264d]">References</h3>

        {/* CITED STUDIES: GREEN (STRICT CHRONOLOGICAL ORDER) */}
        <div className="mb-6">
          <h4 className="text-sm uppercase tracking-wider text-[#10b981] font-bold mb-3 border-b border-[#10b981] border-opacity-20 pb-1">
            Cited Studies &amp; Statistics
          </h4>
          <div className="text-xs space-y-3 text-slate-600 leading-relaxed text-left" style={{ textIndent: 0 }}>
            <p>1. Rack, J. P., Snowling, M. J., &amp; Olson, R. K. (1992). The nonword reading deficit in developmental dyslexia: A review. <i>Reading Research Quarterly</i>.</p>
            <p>2. Swanson, H. L., &amp; Berninger, V. (1995). The role of working memory in skilled and less skilled readers&apos; comprehension. <i>Intelligence</i>.</p>
            <p>3. Scarborough, H. S. (1998). Early identification of children at risk for reading disabilities. In B. K. Shapiro, P. J. Accardo, &amp; A. J. Capute (Eds.), <i>Specific reading disability: A view of the spectrum</i>. York Press.</p>
            <p>4. Ehri, L. C. (2000). Learning to read and learning to spell: Two sides of a coin. <i>Topics in Language Disorders</i>.</p>
            <p>5. Fuchs, L. S., Fuchs, D., Hosp, M. K., &amp; Jenkins, J. R. (2001). Oral reading fluency as an indicator of reading competence: A theoretical, empirical, and historical analysis. <i>Scientific Studies of Reading</i>.</p>
            <p>6. Perfetti, C. (2007). Reading ability: Lexical quality to comprehension. <i>Scientific Studies of Reading</i>.</p>
            <p>7. Norton, E. S., &amp; Wolf, M. (2012). Rapid automatized naming (RAN) and reading fluency: Implications for understanding and treatment of reading disabilities. <i>Annual Review of Psychology</i>.</p>
            <p>8. Wagner, R. K., Torgesen, J. K., Rashotte, C. A., &amp; Pearson, N. A. (2013). <i>Comprehensive Test of Phonological Processing–Second Edition</i>. Pro-Ed.</p>
            <p>9. Wechsler, D. (2014). <i>Wechsler Intelligence Scale for Children–Fifth Edition</i>. Pearson.</p>
            <p>10. Pearson Education. (2020). <i>Wechsler Individual Achievement Test–Fourth Edition</i>.</p>
          </div>
        </div>

        {/* BACKGROUND SOURCES: CYAN */}
        <div>
          <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
            Background Sources
          </h4>
          <ul className="list-none text-xs space-y-3 text-slate-600 leading-relaxed text-left p-0 m-0" style={{ textIndent: 0 }}>
            <li>American Psychiatric Association. (2022). <i>Diagnostic and Statistical Manual of Mental Disorders</i> (5th ed., text rev.). American Psychiatric Publishing.</li>
            <li>Fletcher, J. M., Lyon, G. R., Fuchs, L. S., &amp; Barnes, M. A. (2018). <i>Learning Disabilities: From Identification to Intervention</i> (2nd ed.). Guilford Publications.</li>
            <li>International Dyslexia Association. (2017). <i>Dyslexia in the Classroom: What Every Teacher Needs to Know</i>.</li>
            <li>Shaywitz, S. E., Morris, R., &amp; Shaywitz, B. A. (2008). The education of dyslexic children from childhood to young adulthood. <i>Annual Review of Psychology</i>.</li>
          </ul>
        </div>
      </div>
    </article>
  );
}