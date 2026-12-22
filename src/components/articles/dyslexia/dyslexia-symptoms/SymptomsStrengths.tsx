import { Compass, Shield, Users } from 'lucide-react';
import { ImageWithFallback } from '../../../figma/ImageWithFallback';

interface DyslexiaSymptomsStrengthsProps {
  setCurrentArticle?: (article: string) => void;
}

export function DyslexiaSymptomsStrengths({
  setCurrentArticle,
}: DyslexiaSymptomsStrengthsProps) {
  const tabs = [
    {
      id: 'core',
      label: 'Core Characteristics',
      isActive: false,
      route: 'dyslexia-symptoms-core',
    },
    { id: 'strengths', label: 'Strengths', isActive: true },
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
            SECTION 1: STRENGTHS & ADVANTAGES (Gold #ffd166 + Navy #0c264d)
            Treatment: Preserved w-64 Graphic + 2-Column Split Dossier with Matched Full-Width Header Bars
        ========================================== */}
        <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root clear-both">
          <p className="text-xs uppercase tracking-wider text-[#0c264d] font-bold text-center mb-1">
            Cognitive &amp; Adaptive Capabilities
          </p>
          <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
            Strengths &amp; Advantages
          </h2>

          <ImageWithFallback
            src="/images/dyslexia/dyslexia-symptoms-strengths-TAB-intro.webp"
            alt="Strengths and advantages of dyslexia"
            className="block mx-auto w-64 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#ffd166] bg-white"
          />

          <p className="mb-6 text-sm text-slate-700 leading-relaxed text-left max-w-3xl mx-auto">
            Dyslexia is not defined solely by word-reading challenges. Many individuals with dyslexia demonstrate distinctive strengths in spatial reasoning, creative synthesis, and adaptive problem-solving that reflect both underlying perceptual differences and lived experience.
          </p>

          <div className="max-w-5xl mx-auto bg-white rounded-xl border border-[#0c264d]/20 shadow-sm overflow-hidden">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-[#0c264d]/15">
              <div className="bg-white flex flex-col">
                <div className="bg-[#0c264d] text-[#ffd166] px-5 py-2.5 min-h-[46px] md:h-12 flex items-center">
                  <span className="block text-xs sm:text-[13px] uppercase tracking-wider font-bold leading-tight">
                    Complementary Cognition Framework
                  </span>
                </div>
                <div className="p-6 flex-1">
                  <p className="text-sm text-slate-700 leading-relaxed text-left">
                    Evolutionary and cognitive research increasingly examines dyslexia through the <strong>Complementary Cognition</strong> framework, which proposes that cognitive traits associated with dyslexia reflect a specialization in explorative, global search—scanning broad patterns, generating novel connections, and adapting to shifting environments—rather than narrow local exploitation.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">5</sup>
                  </p>
                </div>
              </div>

              <div className="bg-white flex flex-col">
                <div className="bg-[#ffd166] text-[#0c264d] border-b border-[#0c264d]/15 px-5 py-2.5 min-h-[46px] md:h-12 flex items-center">
                  <span className="block text-xs sm:text-[13px] uppercase tracking-wider font-bold leading-tight">
                    Individual Variation &amp; Lived Context
                  </span>
                </div>
                <div className="p-6 flex-1">
                  <p className="text-sm text-slate-700 leading-relaxed text-left">
                    Cognitive strengths vary across individuals rather than appearing identically in every dyslexic learner. Some capabilities emerge directly from holistic visual-spatial and conceptual processing styles, while others develop over time as learners build creative workarounds and self-advocacy in print-heavy settings.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ==========================================
            SECTION 2: COGNITIVE & PERCEPTUAL STRENGTHS (Navy #0c264d + Gold #ffd166)
            Treatment: Icon-Free 3D Left-Accent-Stripe Cards (Mandatory Navy Outer Card Rule)
        ========================================== */}
        <section className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root clear-both">
          <h2 className="text-[#0c264d] font-bold mb-3 text-2xl text-center">
            Cognitive &amp; Perceptual Strengths
          </h2>
          <p className="mb-6 text-sm text-slate-700 leading-relaxed text-left max-w-3xl mx-auto">
            Empirical studies and clinical observations highlight several perceptual and reasoning domains where individuals with dyslexia frequently excel:
          </p>

          <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* 3D Card 1 */}
            <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
              <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]" />
              <div className="pl-2">
                <h3 className="text-[#0c264d] font-bold text-base mb-1.5 border-b border-gray-100 pb-1">
                  Visual-Spatial &amp; 3D Processing
                </h3>
                <p className="text-sm text-slate-700 leading-relaxed text-left">
                  Enhanced capacity to mentally visualize, rotate, and inspect complex 3D structures and wide visual scenes. Experimental studies have documented faster recognition of impossible 3D figures and broader peripheral visual-context learning in participants with dyslexia,<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2, 4</sup> supporting work in architecture, engineering, astrophysics, and visual design.
                </p>
              </div>
            </div>

            {/* 3D Card 2 */}
            <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
              <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd166]" />
              <div className="pl-2">
                <h3 className="text-[#0c264d] font-bold text-base mb-1.5 border-b border-gray-100 pb-1">
                  Creative &amp; Big-Picture Thinking
                </h3>
                <p className="text-sm text-slate-700 leading-relaxed text-left">
                  A tendency to prioritize holistic, conceptual &ldquo;big-picture&rdquo; understanding over rote memorization of isolated details. Comparative assessments of creative cognition have found higher originality on divergent-thinking and nonverbal insight tasks among dyslexic adults,<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup> promoting unexpected connections across disparate fields.
                </p>
              </div>
            </div>

            {/* 3D Card 3 */}
            <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
              <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd166]" />
              <div className="pl-2">
                <h3 className="text-[#0c264d] font-bold text-base mb-1.5 border-b border-gray-100 pb-1">
                  Non-Linear Problem-Solving &amp; Reasoning
                </h3>
                <p className="text-sm text-slate-700 leading-relaxed text-left">
                  Strong aptitude for diagnosing dynamic systems and troubleshooting unfamiliar challenges that call for novel lateral approaches rather than rigid, step-by-step algorithmic routines.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">5</sup>
                </p>
              </div>
            </div>

            {/* 3D Card 4 */}
            <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
              <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]" />
              <div className="pl-2">
                <h3 className="text-[#0c264d] font-bold text-base mb-1.5 border-b border-gray-100 pb-1">
                  Narrative &amp; Interconnected Synthesis
                </h3>
                <p className="text-sm text-slate-700 leading-relaxed text-left">
                  Skill in anchoring abstract concepts within concrete stories, analogies, and real-world scenarios—helping translate technical ideas clearly in teaching, entrepreneurship, oral advocacy, and creative direction.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ==========================================
            SECTION 3: ADAPTIVE STRENGTHS & LONGITUDINAL SUCCESS FACTORS (Gold #ffd166 + Navy #0c264d)
            Treatment: Wide Horizontal Feature Blocks with Smaller Double-Ring Badges (Standard & Inverted Twin)
        ========================================== */}
        <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root clear-both">
          <h2 className="text-[#0c264d] font-bold mb-3 text-2xl text-center">
            Adaptive Strengths &amp; Career Trajectories
          </h2>
          <p className="mb-6 text-sm text-slate-700 leading-relaxed text-left max-w-3xl mx-auto">
            Long-term research indicates that personal agency, interpersonal skills, and strategic role alignment play a central role in translating dyslexic strengths into adult thriving:
          </p>

          <div className="max-w-5xl mx-auto space-y-4">
            {/* Block 1: Standard Double-Ring Badge (Navy + Gold Ring) */}
            <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-[#0c264d]/20 shadow-sm relative overflow-hidden">
              <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]" />
              <div className="w-10 h-10 rounded-full bg-[#0c264d] text-[#ffd166] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166] mt-0.5">
                <Shield
                  className="w-5 h-5 text-[#ffd166]"
                  color="#ffd166"
                  strokeWidth={2.25}
                />
              </div>
              <div className="pr-2 flex-1 space-y-1.5">
                <div className="flex flex-wrap items-center gap-2.5">
                  <h3 className="text-[#0c264d] font-bold text-base">
                    Resilience, Perseverance &amp; Self-Advocacy
                  </h3>
                  <span className="inline-block text-xs uppercase tracking-wider font-bold px-2.5 py-0.5 rounded bg-[#0c264d] text-[#ffd166]">
                    20-Year Longitudinal Finding
                  </span>
                </div>
                <p className="text-sm text-slate-700 leading-relaxed text-left">
                  Navigating learning differences requires building durable compensatory strategies and persistence. In a 20-year longitudinal study tracking individuals with learning disabilities into adulthood, self-awareness, proactivity, perseverance, and concrete goal-setting predicted adult success more strongly than childhood IQ or reading test scores.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup>
                </p>
              </div>
            </div>

            {/* Block 2: Inverted Twin Double-Ring Badge (Gold + Navy Ring, Explicit Navy Icon) */}
            <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-[#0c264d]/20 shadow-sm relative overflow-hidden">
              <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#ffd166]" />
              <div className="w-10 h-10 rounded-full bg-[#ffd166] text-[#0c264d] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0c264d] mt-0.5">
                <Users
                  className="w-5 h-5 text-[#0c264d]"
                  color="#0c264d"
                  strokeWidth={2.25}
                />
              </div>
              <div className="pr-2 flex-1 space-y-1.5">
                <div className="flex flex-wrap items-center gap-2.5">
                  <h3 className="text-[#0c264d] font-bold text-base">
                    Collaborative Communication &amp; Delegation
                  </h3>
                  <span className="inline-block text-xs uppercase tracking-wider font-bold px-2.5 py-0.5 rounded bg-[#ffd166]/40 text-[#0c264d]">
                    Team Leadership
                  </span>
                </div>
                <p className="text-sm text-slate-700 leading-relaxed text-left">
                  Relying less on solo clerical processing frequently fosters strong verbal communication, empathy, and collaborative leadership—enabling individuals to guide high-level strategy while partnering with teammates or assistive technology for heavy text editing.
                </p>
              </div>
            </div>

            {/* Block 3: Standard Double-Ring Badge (Navy + Gold Ring) */}
            <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-[#0c264d]/20 shadow-sm relative overflow-hidden">
              <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]" />
              <div className="w-10 h-10 rounded-full bg-[#0c264d] text-[#ffd166] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166] mt-0.5">
                <Compass
                  className="w-5 h-5 text-[#ffd166]"
                  color="#ffd166"
                  strokeWidth={2.25}
                />
              </div>
              <div className="pr-2 flex-1 space-y-1.5">
                <div className="flex flex-wrap items-center gap-2.5">
                  <h3 className="text-[#0c264d] font-bold text-base">
                    Strategic Niche Selection
                  </h3>
                  <span className="inline-block text-xs uppercase tracking-wider font-bold px-2.5 py-0.5 rounded bg-[#0c264d] text-[#ffd166]">
                    Strengths Alignment
                  </span>
                </div>
                <p className="text-sm text-slate-700 leading-relaxed text-left">
                  Successful adults with dyslexia commonly practice active &ldquo;niche picking&rdquo;—selecting educational pathways and careers that reward spatial design, entrepreneurship, scientific discovery, hands-on craftsmanship, or interpersonal leadership rather than routine clerical speed.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup>
                </p>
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
              1. Everatt, J., et al. (1999). Dyslexia, spatial ability, and creative thinking. <i>Dyslexia</i>.
            </p>
            <p>
              2. Von Karolyi, C. (2001). Visual-spatial strength in dyslexia: Rapid discrimination of impossible figures. <i>Journal of Learning Disabilities</i>.
            </p>
            <p>
              3. Goldberg, R. J., et al. (2003). Predictors of success in individuals with learning disabilities: A qualitative analysis of a 20-year longitudinal study. <i>Learning Disabilities Research &amp; Practice</i>.
            </p>
            <p>
              4. Schneps, M. H., et al. (2012). Dyslexia favors visual thinking. <i>Psychological Science</i>.
            </p>
            <p>
              5. Taylor, H., &amp; Vestergaard, M. (2022). Developmental dyslexia: Disorder or specialization in exploration? <i>Frontiers in Psychology</i>.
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
              Eide, B. L., &amp; Eide, F. F. (2011). <i>The Dyslexic Advantage: Unlocking the Hidden Potential of the Dyslexic Brain</i>. Hudson Street Press.
            </li>
            <li>
              Shaywitz, S. (2003). <i>Overcoming Dyslexia</i>. Knopf.
            </li>
            <li>
              West, T. G. (2009). <i>In the Mind&apos;s Eye: Creative Visual Thinkers, Gifted Dyslexics, and the Rise of Visual Technologies</i>. Prometheus Books.
            </li>
          </ul>
        </div>
      </div>
    </article>
  );
}