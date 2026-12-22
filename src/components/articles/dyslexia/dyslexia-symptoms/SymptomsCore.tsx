import { Clock, FileText, PenTool } from 'lucide-react';
import { ImageWithFallback } from '../../../figma/ImageWithFallback';

interface SymptomsCoreProps {
  setCurrentArticle?: (article: string) => void;
}

export function DyslexiaSymptomsCore({ setCurrentArticle }: SymptomsCoreProps) {
  const tabs = [
    { id: 'core', label: 'Core Characteristics', isActive: true },
    {
      id: 'strengths',
      label: 'Strengths',
      isActive: false,
      route: 'dyslexia-symptoms-strengths',
    },
    {
      id: 'impact',
      label: 'Impact',
      isActive: false,
      route: 'dyslexia-symptoms-impact',
    },
  ];

  return (
    <article className="max-w-6xl mx-auto w-full min-w-0 font-spartan text-[#0c264d] animate-fadeIn">
      {/* ===== 1. HEADER WRAPPER (H1 + SINGLE RESPONSIVE COMPACT BACK BUTTON ONLY) ===== */}
      <div className="pb-6 border-b-4 border-[#0c264d] mb-8 mt-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <h1 className="text-2xl lg:text-3xl font-normal text-[#0c264d] leading-tight min-w-0">
          Dyslexia: Symptoms &amp; Characteristics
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
        aria-label="Dyslexia symptoms and characteristics sections"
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
            SECTION 1: CORE CHARACTERISTICS & MODERN CONSENSUS (Cyan #2abcd4 + Navy #0c264d)
            Treatment: Preserved w-64 Graphic + 2-Column Split Dossier with Matched Full-Width Header Bars
        ========================================== */}
        <section className="bg-[#2abcd4]/20 border-2 border-[#2abcd4] rounded-xl p-6 shadow-sm flow-root clear-both">
          <p className="text-xs uppercase tracking-wider text-[#0c264d] font-bold text-center mb-1">
            Word-Level Literacy Profile
          </p>
          <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
            Core Characteristics
          </h2>

          <ImageWithFallback
            src="/images/dyslexia/dyslexia-symptoms-core-TAB-intro.webp"
            alt="Core characteristics of dyslexia"
            className="block mx-auto w-64 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#2abcd4] bg-white"
          />

          <p className="mb-6 text-sm text-slate-700 leading-relaxed text-left max-w-3xl mx-auto">
            Dyslexia is primarily characterized by persistent difficulties in word-level reading accuracy, reading speed, and spelling that stem from interacting neurobiological, genetic, and linguistic differences rather than general intelligence or effort.
          </p>

          <div className="max-w-5xl mx-auto bg-white rounded-xl border border-[#0c264d]/20 shadow-sm overflow-hidden">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-[#0c264d]/15">
              <div className="bg-white flex flex-col">
                <div className="bg-[#0c264d] text-[#2abcd4] px-5 py-2.5 min-h-[46px] md:h-12 flex items-center">
                  <span className="block text-xs sm:text-[13px] uppercase tracking-wider font-bold leading-tight">
                    Continuum &amp; Persistence
                  </span>
                </div>
                <div className="p-6 flex-1">
                  <p className="text-sm text-slate-700 leading-relaxed text-left">
                    Both the 2025 international Delphi consensus study and the 2025 revised International Dyslexia Association (IDA) definition frame dyslexia along a continuum of severity rather than a strict all-or-nothing cutoff.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">7, 8</sup> Across age groups, defining features center on word-reading fluency, decoding accuracy, and spelling difficulties that persist even when learners receive classroom instruction effective for their peers.
                  </p>
                </div>
              </div>

              <div className="bg-white flex flex-col">
                <div className="bg-[#2abcd4] text-[#0c264d] border-b border-[#0c264d]/15 px-5 py-2.5 min-h-[46px] md:h-12 flex items-center">
                  <span className="block text-xs sm:text-[13px] uppercase tracking-wider font-bold leading-tight">
                    Multifactorial Risk Profile
                  </span>
                </div>
                <div className="p-6 flex-1">
                  <p className="text-sm text-slate-700 leading-relaxed text-left">
                    While phonological processing differences remain the most widely documented cognitive marker, contemporary research recognizes that phonological weaknesses are common rather than universal.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">7, 8</sup> Core reading challenges typically emerge from combinations of phonological, orthographic, morphological, naming-speed, and verbal working memory differences.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ==========================================
            SECTION 2: PRIMARY READING & PROCESSING MECHANICS (Navy #0c264d + Cyan #2abcd4)
            Treatment: Icon-Free 3D Left-Accent-Stripe Cards (Mandatory Navy Outer Card Rule)
        ========================================== */}
        <section className="bg-[#ffd166]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root clear-both">
          <h2 className="text-[#0c264d] font-bold mb-3 text-2xl text-center">
            Primary Reading &amp; Processing Challenges
          </h2>
          <p className="mb-6 text-sm text-slate-700 leading-relaxed text-left max-w-3xl mx-auto">
            At the word level, several interacting linguistic and cognitive processes shape how reading difficulties manifest in daily academic and adult tasks:
          </p>

          <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* 3D Card 1 */}
            <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
              <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]" />
              <div className="pl-2">
                <h3 className="text-[#0c264d] font-bold text-base mb-1.5 border-b border-gray-100 pb-1">
                  Phonological Awareness
                </h3>
                <p className="text-sm text-slate-700 leading-relaxed text-left">
                  Persistent difficulty isolating, segmenting, blending, and manipulating individual speech sounds (phonemes) within spoken words, making it harder to anchor spoken language to printed letters.
                </p>
              </div>
            </div>

            {/* 3D Card 2 */}
            <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
              <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]" />
              <div className="pl-2">
                <h3 className="text-[#0c264d] font-bold text-base mb-1.5 border-b border-gray-100 pb-1">
                  Sub-Lexical Decoding Difficulties
                </h3>
                <p className="text-sm text-slate-700 leading-relaxed text-left">
                  Challenges sounding out unfamiliar, multisyllabic, or low-frequency words systematically. When letter-sound mappings feel unstable, readers often guess words from context or initial letters.
                </p>
              </div>
            </div>

            {/* 3D Card 3 */}
            <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
              <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]" />
              <div className="pl-2">
                <h3 className="text-[#0c264d] font-bold text-base mb-1.5 border-b border-gray-100 pb-1">
                  Orthographic Mapping &amp; Recognition
                </h3>
                <p className="text-sm text-slate-700 leading-relaxed text-left">
                  Meta-analytic evidence across 68 studies indicates that deficits in orthographic knowledge—forming durable mental representations of exact word spellings and permissible letter patterns—are comparable in magnitude to phonological deficits.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">6</sup>
                </p>
              </div>
            </div>

            {/* 3D Card 4 */}
            <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
              <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]" />
              <div className="pl-2">
                <h3 className="text-[#0c264d] font-bold text-base mb-1.5 border-b border-gray-100 pb-1">
                  Rapid Naming &amp; Double-Deficit Profile
                </h3>
                <p className="text-sm text-slate-700 leading-relaxed text-left">
                  Slower serial Rapid Automatized Naming (RAN) of familiar letters, digits, or objects is a consistent cross-linguistic marker.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">4</sup> Under the <strong>Double-Deficit Hypothesis</strong>, co-occurring phonological and naming-speed weaknesses typically produce the most persistent fluency challenges.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup>
                </p>
              </div>
            </div>

            {/* 3D Card 5 */}
            <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
              <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]" />
              <div className="pl-2">
                <h3 className="text-[#0c264d] font-bold text-base mb-1.5 border-b border-gray-100 pb-1">
                  Slow, Effortful Reading Speed
                </h3>
                <p className="text-sm text-slate-700 leading-relaxed text-left">
                  Because word recognition requires conscious effort rather than automatic retrieval, heavy cognitive load is spent decoding individual words, leaving reduced working memory capacity for passage comprehension.
                </p>
              </div>
            </div>

            {/* 3D Card 6 */}
            <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
              <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]" />
              <div className="pl-2">
                <h3 className="text-[#0c264d] font-bold text-base mb-1.5 border-b border-gray-100 pb-1">
                  Morphological &amp; Oral Language Markers
                </h3>
                <p className="text-sm text-slate-700 leading-relaxed text-left">
                  Subtle early oral language weaknesses frequently precede school-age reading struggles, and difficulties recognizing meaningful word parts (prefixes, roots, and suffixes) can further slow multisyllabic reading and spelling.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">8</sup>
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ==========================================
            SECTION 3: SPELLING & WRITTEN EXPRESSION (Cyan #2abcd4 + Navy #0c264d)
            Treatment: Preserved w-64 Graphic + Wide Horizontal Blocks with Smaller Double-Ring Badges
        ========================================== */}
        <section className="bg-[#2abcd4]/20 border-2 border-[#2abcd4] rounded-xl p-6 shadow-sm flow-root clear-both">
          <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
            Spelling &amp; Writing
          </h2>

          <ImageWithFallback
            src="/images/dyslexia/dyslexia-symptoms-core-TAB-writing.webp"
            alt="Spelling and writing challenges"
            className="block mx-auto w-64 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#2abcd4] bg-white"
          />

          <div className="max-w-5xl mx-auto space-y-4">
            {/* Block 1: Standard Double-Ring Badge (Navy + Cyan Ring) */}
            <div className="flex flex-col sm:flex-row items-start gap-4 p-6 bg-white rounded-xl border border-[#0c264d]/20 shadow-sm relative overflow-hidden">
              <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]" />
              <div className="w-10 h-10 rounded-full bg-[#0c264d] text-[#2abcd4] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#2abcd4] mt-0.5">
                <PenTool
                  className="w-5 h-5 text-[#2abcd4]"
                  color="#2abcd4"
                  strokeWidth={2.25}
                />
              </div>
              <div className="pr-2 flex-1 space-y-1.5">
                <div className="flex flex-wrap items-center gap-2.5">
                  <h3 className="text-[#0c264d] font-bold text-lg">
                    Persistent Spelling Difficulties
                  </h3>
                  <span className="inline-block text-xs uppercase tracking-wider font-bold px-2.5 py-0.5 rounded bg-[#0c264d] text-[#2abcd4]">
                    Lexical Recall
                  </span>
                </div>
                <p className="text-sm text-slate-700 leading-relaxed text-left">
                  Spelling demands retrieving exact letter sequences from memory rather than recognizing them visually, making it one of the most enduring markers of dyslexia across ages.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">7</sup> Writers may produce phonetic approximations (spelling words strictly as they sound), omit or transpose letters, or spell the same word differently within a single page.
                </p>
              </div>
            </div>

            {/* Block 2: Inverted Twin Double-Ring Badge (Cyan + Navy Ring) */}
            <div className="flex flex-col sm:flex-row items-start gap-4 p-6 bg-white rounded-xl border border-[#0c264d]/20 shadow-sm relative overflow-hidden">
              <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]" />
              <div className="w-10 h-10 rounded-full bg-[#2abcd4] text-[#0c264d] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0c264d] mt-0.5">
                <Clock
                  className="w-5 h-5 text-[#0c264d]"
                  color="#0c264d"
                  strokeWidth={2.25}
                />
              </div>
              <div className="pr-2 flex-1 space-y-1.5">
                <div className="flex flex-wrap items-center gap-2.5">
                  <h3 className="text-[#0c264d] font-bold text-lg">
                    Within-Word Pausing in Transcription
                  </h3>
                  <span className="inline-block text-xs uppercase tracking-wider font-bold px-2.5 py-0.5 rounded bg-[#2abcd4]/25 text-[#0c264d]">
                    Handwriting Pacing
                  </span>
                </div>
                <p className="text-sm text-slate-700 leading-relaxed text-left">
                  Digital writing-tablet studies demonstrate that children with dyslexia generally execute motor pen strokes at speeds similar to peers, but produce fewer words per minute because they pause far more frequently within and between words to resolve spelling uncertainty.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup>
                </p>
              </div>
            </div>

            {/* Block 3: Standard Double-Ring Badge (Navy + Cyan Ring) */}
            <div className="flex flex-col sm:flex-row items-start gap-4 p-6 bg-white rounded-xl border border-[#0c264d]/20 shadow-sm relative overflow-hidden">
              <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]" />
              <div className="w-10 h-10 rounded-full bg-[#0c264d] text-[#2abcd4] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#2abcd4] mt-0.5">
                <FileText
                  className="w-5 h-5 text-[#2abcd4]"
                  color="#2abcd4"
                  strokeWidth={2.25}
                />
              </div>
              <div className="pr-2 flex-1 space-y-1.5">
                <div className="flex flex-wrap items-center gap-2.5">
                  <h3 className="text-[#0c264d] font-bold text-lg">
                    Written Output vs. Oral Expression
                  </h3>
                  <span className="inline-block text-xs uppercase tracking-wider font-bold px-2.5 py-0.5 rounded bg-[#0c264d] text-[#2abcd4]">
                    Cognitive Bottleneck
                  </span>
                </div>
                <p className="text-sm text-slate-700 leading-relaxed text-left">
                  Written expression is frequently constrained compared to an individual&apos;s spoken vocabulary and conceptual reasoning. Meta-analytic research across 53 studies shows that heavy cognitive effort spent managing spelling, punctuation, and transcription conventions often bottlenecks text length, sentence fluency, and essay organization.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup>
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ==========================================
            SECTION 4: ACROSS LANGUAGES & THE LIFESPAN (Navy #0c264d + Cyan #2abcd4)
            Treatment: Icon-Free 4 / 8 Split-Rail Dossier with w-1.5 Left 3D Accent Stripes
        ========================================== */}
        <section className="bg-[#ffd166]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root clear-both">
          <h2 className="text-[#0c264d] font-bold mb-3 text-2xl text-center">
            Variation Across Languages &amp; Adulthood
          </h2>
          <p className="mb-6 text-sm text-slate-700 leading-relaxed text-left max-w-3xl mx-auto">
            Core dyslexia characteristics shift in outward appearance depending on both the consistency of the writing system being learned and the reader&apos;s stage of development:
          </p>

          <div className="max-w-5xl mx-auto space-y-4">
            {/* Split-Rail Row 1 */}
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
              <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]" />
              <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-[#0c264d]/10">
                <div className="lg:col-span-4 p-5 pl-6 bg-[#f4f4f4]/60 flex flex-col justify-center space-y-1">
                  <span className="text-xs uppercase tracking-wider font-bold text-[#0c264d]/70">
                    Writing System Depth
                  </span>
                  <h3 className="text-[#0c264d] font-bold text-base leading-snug">
                    Transparent vs. Opaque Orthographies
                  </h3>
                </div>
                <div className="lg:col-span-8 p-5 flex items-center">
                  <p className="text-sm text-slate-700 leading-relaxed text-left">
                    In consistent, transparent alphabets with predictable letter-sound rules (such as Spanish, Italian, or Finnish), learners often reach relatively high reading accuracy, leaving <strong>slow reading speed and spelling errors</strong> as the clearest signs.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">5, 8</sup> In opaque orthographies with irregular mappings (such as English or French), both reading inaccuracy and slow fluency remain prominent.
                  </p>
                </div>
              </div>
            </div>

            {/* Split-Rail Row 2 */}
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
              <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]" />
              <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-[#0c264d]/10">
                <div className="lg:col-span-4 p-5 pl-6 bg-[#f4f4f4]/60 flex flex-col justify-center space-y-1">
                  <span className="text-xs uppercase tracking-wider font-bold text-[#0c264d]/70">
                    Lifespan Trajectory
                  </span>
                  <h3 className="text-[#0c264d] font-bold text-base leading-snug">
                    Adolescent &amp; Adult Presentation
                  </h3>
                </div>
                <div className="lg:col-span-8 p-5 flex items-center">
                  <p className="text-sm text-slate-700 leading-relaxed text-left">
                    A meta-analysis of 178 adult studies confirms that dyslexia persists into adulthood, though overt decoding errors often decrease with print exposure and morphological compensation.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">5</sup> In older students and adults, core markers typically show up most strongly on <strong>timed reading fluency, unfamiliar pseudoword decoding, and spelling accuracy</strong>.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">5, 7</sup>
                  </p>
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

      {/* ===== REFERENCES SECTION (FLUSH, SELF-CONTAINED, CLEAN CITATION FORMAT) ===== */}
      <div className="clear-both mt-16 font-spartan">
        <h3 className="font-bold mb-5 text-xl text-[#0c264d]">References</h3>

        {/* CITED STUDIES: GREEN */}
        <div className="mb-6">
          <h4 className="text-sm uppercase tracking-wider text-[#10b981] font-bold mb-3 border-b border-[#10b981] border-opacity-20 pb-1">
            Cited Studies &amp; Statistics
          </h4>
          <div
            className="text-xs space-y-3 text-slate-600 leading-relaxed text-left"
            style={{ textIndent: 0 }}
          >
            <p>
              1. Wolf, M., &amp; Bowers, P. G. (1999). The double-deficit hypothesis for the developmental dyslexias. <i>Journal of Educational Psychology</i>.
            </p>
            <p>
              2. Sumner, E., Connelly, V., &amp; Barnett, A. L. (2013). Children with dyslexia are slow writers because they pause more often and not because they are slow at handwriting execution. <i>Reading and Writing</i>.
            </p>
            <p>
              3. Graham, S., Collins, A. A., &amp; Rigby-Wills, H. (2017). Writing characteristics of students with learning disabilities and typically achieving peers: A meta-analysis. <i>Exceptional Children</i>.
            </p>
            <p>
              4. Araújo, S., &amp; Faísca, L. (2019). A meta-analytic review of naming-speed deficits in developmental dyslexia. <i>Scientific Studies of Reading</i>.
            </p>
            <p>
              5. Reis, A., Araújo, S., Morais, I. S., &amp; Faísca, L. (2020). Reading and reading-related skills in adults with dyslexia from different orthographic systems: A review and meta-analysis. <i>Annals of Dyslexia</i>.
            </p>
            <p>
              6. Georgiou, G. K., Martinez, D., Vieira, A. P. A., &amp; Guo, K. (2021). Is orthographic knowledge a strength or a weakness in individuals with dyslexia? Evidence from a meta-analysis. <i>Annals of Dyslexia</i>.
            </p>
            <p>
              7. Carroll, J. M., Holden, C., Kirby, P., Thompson, P. A., &amp; Snowling, M. J. (2025). Toward a consensus on dyslexia: Findings from a Delphi study. <i>Journal of Child Psychology and Psychiatry</i>.
            </p>
            <p>
              8. Catts, H. W., Haynes, C. W., &amp; Joshi, R. M. (2026). Defining dyslexia: 2025 revision. <i>Annals of Dyslexia</i>.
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
              Ehri, L. C. (2000). Learning to read and learning to spell: Two sides of a coin. <i>Topics in Language Disorders</i>.
            </li>
            <li>
              Graham, S., &amp; Harris, K. R. (2009). Almost everything you need to know about writing instruction. <i>Focus on Exceptional Children</i>.
            </li>
            <li>
              Ozernov-Palchik, O., &amp; Gaab, N. (2016). Tackling the &lsquo;dyslexia paradox&rsquo;: Reading intervention and brain plasticity. <i>Trends in Molecular Medicine</i>.
            </li>
            <li>
              Shaywitz, S. E., &amp; Shaywitz, B. A. (2005). Dyslexia (specific reading disability). <i>Biological Psychiatry</i>.
            </li>
            <li>
              Snowling, M. J., Hulme, C., &amp; Nation, K. (2020). Defining and understanding dyslexia: Past, present and future. <i>Oxford Review of Education</i>.
            </li>
            <li>
              Stanovich, K. E. (1988). Explaining the differences between the dyslexic and the garden-variety poor reader. <i>Journal of Learning Disabilities</i>.
            </li>
            <li>
              Wagner, R. K., &amp; Torgesen, J. K. (1987). The nature of phonological processing and its causal role in the acquisition of reading skills. <i>Psychological Bulletin</i>.
            </li>
          </ul>
        </div>
      </div>
    </article>
  );
}