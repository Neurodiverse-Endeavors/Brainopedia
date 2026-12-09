import { useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ImageWithFallback } from '../../figma/ImageWithFallback';
import { Brain, Network, Activity, Microscope, Search, Layers } from 'lucide-react';

interface NVLDCausesProps {
  setCurrentArticle?: (article: string) => void;
  initialTab?: string;
}

export function NVLDCauses({ setCurrentArticle, initialTab }: NVLDCausesProps) {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeTab = searchParams.get('tab') || initialTab || 'biology';

  const handleTabChange = (newTab: string) => {
    setSearchParams({ tab: newTab });
  };

  useEffect(() => {
    if (initialTab) {
      handleTabChange(initialTab);
    }
  }, [initialTab]);

  const tabs = [
    { id: 'biology', label: 'Biology & Brain' },
    { id: 'development', label: 'Development & Overlap' },
    { id: 'myths', label: 'Myths & Research' },
  ];

  const BackButton = () => (
    <button
      type="button"
      onClick={() => setCurrentArticle?.('nvld')}
      className="bg-[#ffd166] hover:bg-[#0c264d] text-[#0c264d] hover:text-white font-normal py-3 px-6 rounded-lg transition-colors duration-200 flex items-center gap-2 whitespace-nowrap shrink-0 shadow-sm self-start text-sm"
    >
      <span className="text-xl">←</span>
      Back to NVLD
    </button>
  );

  return (
    <article className="max-w-6xl mx-auto font-spartan text-[#0c264d] animate-in fade-in duration-300 w-full min-w-0">
      {/* HEADER & SINGLE RESPONSIVE BACK BUTTON */}
      <div className="pb-6 border-b-4 border-[#0c264d] mb-10 mt-6 flex flex-col md:flex-row md:items-start justify-between gap-6">
        <h1 className="text-3xl font-normal text-[#0c264d]">
          NVLD: Causes &amp; Origins
        </h1>
        <BackButton />
      </div>

      {/* TAB NAVIGATION */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-8 clear-both">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => handleTabChange(tab.id)}
            className={`px-6 py-3 rounded-md text-sm transition-colors font-normal shadow-sm ${
              activeTab === tab.id
                ? 'bg-[#0A9DC4] text-white'
                : 'bg-[#ffd166] text-[#0c264d] hover:bg-[#0c264d] hover:text-white'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* ============================================================ */}
      {/* TAB 1: BIOLOGY & BRAIN (2-Color: Cyan + Navy)                */}
      {/* ============================================================ */}
      {activeTab === 'biology' && (
        <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-500">
          {/* SECTION 1: NEUROLOGICAL BASIS (Cyan Card + Centered w-96 Graphic + Wide Horizontal Rounded-Square Badges) */}
          <section className="bg-[#2abcd4]/20 border-2 border-[#2abcd4] rounded-xl p-6 shadow-sm flow-root">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              Neurological Basis
            </h2>

            <ImageWithFallback
              src="/images/nvld/nvld-causes-neurology.webp"
              alt="Diagram highlighting spatial brain networks, white-matter tracts, and cerebellar connectivity"
              className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#2abcd4]"
            />

            <p className="text-sm text-slate-700 leading-relaxed text-center mb-8 max-w-3xl mx-auto">
              Nonverbal Learning Disability—reconceptualized in recent clinical proposals as Developmental Visual-Spatial Disorder (DVSD)—has distinct neurobiological underpinnings. Rather than reflecting instruction or effort, decades of neuropsychology and modern brain imaging point to differences in how spatial, hippocampal, and cerebellar networks develop and communicate across the brain.
            </p>

            {/* Wide Horizontal Feature Blocks (Standard Navy + Inverted Twin Cyan Rounded-Square Badges) */}
            <div className="max-w-5xl mx-auto space-y-4">
              <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
                <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
                <div className="w-10 h-10 rounded-lg bg-[#0c264d] text-[#2abcd4] flex items-center justify-center shrink-0 shadow-sm mt-0.5">
                  <Brain className="w-5 h-5 text-[#2abcd4]" color="#2abcd4" strokeWidth={2.25} />
                </div>
                <div className="pr-2 flex-1 min-w-0">
                  <h3 className="text-[#0c264d] font-bold text-base mb-1">
                    Right Hemisphere &amp; Dedicated Spatial Networks
                  </h3>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    Early clinical models focused on right-hemisphere visual-spatial specialization alongside preserved left-hemisphere language circuits. Modern resting-state fMRI research examining 75 children extended this view, identifying altered functional connectivity within a dedicated 12-region spatial processing network—including reduced connectivity between the left posterior cingulate cortex and right retrosplenial cortex—that tracked with both spatial reasoning and socioemotional functioning.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup>
                  </p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
                <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]"></div>
                <div className="w-10 h-10 rounded-lg bg-[#2abcd4] text-[#0c264d] flex items-center justify-center shrink-0 shadow-sm mt-0.5">
                  <Network className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
                </div>
                <div className="pr-2 flex-1 min-w-0">
                  <h3 className="text-[#0c264d] font-bold text-base mb-1">
                    White Matter Pathways &amp; Cerebellar Circuitry
                  </h3>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    Rourke&rsquo;s foundational white-matter hypothesis proposed that NVLD arises from differences in cerebral white-matter tracts—the long-range cabling linking brain regions—making rapid visual-spatial integration more effortful.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup> Supporting a circuit-level account, diffusion tensor imaging (DTI) research later identified distinct microstructural differences in the inferior cerebellar peduncles that mediated social cognition challenges in youth with NVLD.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">4</sup>
                  </p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
                <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
                <div className="w-10 h-10 rounded-lg bg-[#0c264d] text-[#2abcd4] flex items-center justify-center shrink-0 shadow-sm mt-0.5">
                  <Activity className="w-5 h-5 text-[#2abcd4]" color="#2abcd4" strokeWidth={2.25} />
                </div>
                <div className="pr-2 flex-1 min-w-0">
                  <h3 className="text-[#0c264d] font-bold text-base mb-1">
                    Hippocampal &amp; Inter-Hemispheric Connectivity
                  </h3>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    Structural and functional MRI studies also point to differences in white-matter volume, corpus callosum connections bridging both hemispheres, and hippocampal structure and connectivity—circuits associated with spatial navigation, mathematical problem-solving, and social context processing in children with NVLD.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup>
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* SECTION 2: GENETICS & MEDICAL RISK FACTORS (Navy Card + Preserved Oversized Graphic + Icon-Free 3D Accent Cards) */}
          <section className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              Genetics &amp; Medical Risk Factors
            </h2>

            <ImageWithFallback
              src="/images/nvld/nvld-causes-genetics.webp"
              alt="Diagram illustrating genetic predispositions, acquired neurological factors, and perinatal risk factors"
              className="block mx-auto w-full max-w-2xl h-auto mb-6 rounded-lg shadow-sm border border-[#0c264d]"
            />

            <p className="text-sm text-slate-700 leading-relaxed text-center mb-8 max-w-3xl mx-auto">
              While many individuals with NVLD have no single identifiable medical cause, research indicates that visual-spatial processing differences can emerge from inherited neurodevelopmental patterns, specific genetic syndromes, or early medical events affecting developing white-matter circuits.
            </p>

            {/* Wide Horizontal Icon-Free 3D Accent Cards (Strict Navy Outer Card Rule — Zero Inner Icons/Dots) */}
            <div className="max-w-5xl mx-auto space-y-4">
              <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]"></div>
                <div className="pl-2">
                  <h3 className="text-[#0c264d] font-bold text-base mb-2 border-b border-gray-100 pb-1">
                    Familial Patterns &amp; Syndromic Links
                  </h3>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    NVLD often clusters within families alongside other learning or neurodevelopmental differences, suggesting heritable polygenic influences that are still being mapped. Altered activity in the same spatial brain network has also been documented in well-characterized genetic conditions associated with visual-spatial challenges, including 22q11.2 deletion syndrome, Turner syndrome, and neurofibromatosis type 1.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup>
                  </p>
                </div>
              </div>

              <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
                <div className="pl-2">
                  <h3 className="text-[#0c264d] font-bold text-base mb-2 border-b border-gray-100 pb-1">
                    Acquired Neurological Conditions
                  </h3>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    NVLD-like visual-spatial profiles can appear secondarily following medical conditions that affect cerebral white matter or early right-hemisphere pathways—such as hydrocephalus, pediatric brain tumors, cranial radiation, or early traumatic brain injury.
                  </p>
                </div>
              </div>

              <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]"></div>
                <div className="pl-2">
                  <h3 className="text-[#0c264d] font-bold text-base mb-2 border-b border-gray-100 pb-1">
                    Perinatal &amp; Early Developmental Vulnerability
                  </h3>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    Very preterm birth, extremely low birth weight, complex congenital heart conditions, and early oxygen-flow disruptions carry elevated risk for visual-spatial and mathematical learning challenges because developing white-matter tracts are particularly sensitive during the perinatal window.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* BOTTOM BACK BUTTON */}
          <div className="mt-8 mb-12 flex justify-end w-full clear-both">
            <BackButton />
          </div>

          {/* ===== TAB 1 REFERENCES SECTION ===== */}
          <div className="clear-both mt-16 font-spartan">
            <h3 className="font-bold mb-5 text-xl text-[#0c264d]">References</h3>

            {/* CITED STUDIES: GREEN (Chronological Order — No Volume, Issue, Article ID, or Page Numbers) */}
            <div className="mb-6">
              <h4 className="text-sm uppercase tracking-wider text-[#10b981] font-bold mb-3 border-b border-[#10b981] border-opacity-20 pb-1">
                Cited Studies &amp; Statistics
              </h4>
              <div className="text-xs space-y-3 text-slate-600 leading-relaxed" style={{ textIndent: 0 }}>
                <p>1. Rourke, B. P. (1987). Syndrome of nonverbal learning disabilities: The final common pathway of white-matter disease/dysfunction? <i>The Clinical Neuropsychologist</i>.</p>
                <p>2. Banker, S. M., Ramphal, B., Pagliaccio, D., Thomas, L., Rosen, E., Sigel, A. N., Zeffiro, T., Marsh, R., &amp; Margolis, A. E. (2020). Spatial network connectivity and spatial reasoning ability in children with nonverbal learning disability. <i>Scientific Reports</i>.</p>
                <p>3. Banker, S. M., Pagliaccio, D., Ramphal, B., Thomas, L., Dranovsky, A., &amp; Margolis, A. E. (2021). Altered structure and functional connectivity of the hippocampus are associated with social and mathematical difficulties in nonverbal learning disability. <i>Hippocampus</i>.</p>
                <p>4. Ramphal, B., Pagliaccio, D., Thomas, L. V., He, X., &amp; Margolis, A. E. (2021). Contributions of cerebellar white matter microstructure to social difficulty in nonverbal learning disability. <i>The Cerebellum</i>.</p>
              </div>
            </div>

            {/* BACKGROUND SOURCES: CYAN (No Volume, Issue, Article ID, or Page Numbers) */}
            <div>
              <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
                Background Sources
              </h4>
              <ul className="list-none text-xs space-y-3 text-slate-600 leading-relaxed p-0 m-0" style={{ textIndent: 0 }}>
                <li>Child Mind Institute. (2026). <i>A new take on nonverbal learning disorder (NVLD)</i>.</li>
                <li>Fine, J. G., Semrud-Clikeman, M., Bledsoe, J. C., &amp; Musielak, K. A. (2013). A critical review of the literature on NLD as a developmental disorder. <i>Child Neuropsychology</i>.</li>
                <li>Rourke, B. P. (1989). <i>Nonverbal learning disabilities: The syndrome and the model</i>. Guilford Press.</li>
                <li>Semrud-Clikeman, M., &amp; Hynd, G. W. (1990). Right hemispheric dysfunction in nonverbal learning disabilities: Social, academic, and adaptive functioning in adults and children. <i>Psychological Bulletin</i>.</li>
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* ============================================================ */}
      {/* TAB 2: DEVELOPMENT & OVERLAP (2-Color: Navy + Gold)          */}
      {/* ============================================================ */}
      {activeTab === 'development' && (
        <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-500">
          {/* SECTION 1: DEVELOPMENTAL TRAJECTORY (Navy Card + Centered w-96 Graphic + Icon-Free Broadsheet Monograph Ledger) */}
          <section className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              Developmental Trajectory
            </h2>

            <ImageWithFallback
              src="/images/nvld/nvld-causes-development.webp"
              alt="Conceptual timeline showing how early verbal strengths can mask visual-spatial differences until later grades"
              className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#0c264d]"
            />

            <p className="text-sm text-slate-700 leading-relaxed text-center mb-8 max-w-3xl mx-auto">
              NVLD is neurodevelopmental—present from early life—with North American population analyses estimating that roughly 3% to 4% of children and adolescents (an estimated 2.2 to 2.9 million youth in the United States) meet criteria for the profile.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup> Yet many students go unrecognized until upper elementary or middle school because everyday visual-spatial expectations intensify sharply with age.
            </p>

            {/* Icon-Free Broadsheet Monograph Ledger (Strict Navy Outer Card Rule — Zero Inner Icons/Dots) */}
            <div className="max-w-5xl mx-auto bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
              <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-gray-200">
                <div className="p-6 border-t-2 border-[#0c264d] min-w-0">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-4 pb-2 border-b border-gray-100">
                    <h3 className="text-[#0c264d] font-bold text-base">
                      The Early Masking Effect
                    </h3>
                    <span className="bg-[#0c264d] text-[#ffd166] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                      Early Childhood
                    </span>
                  </div>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    Early schooling emphasizes phonics, vocabulary, rote facts, and spoken participation—domains where many children with NVLD shine. Strong verbal fluency often masks quieter difficulties with puzzles, block construction, analog clocks, or physical navigation during preschool and early elementary years.
                  </p>
                </div>

                <div className="p-6 border-t-2 border-[#ffd166] min-w-0">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-4 pb-2 border-b border-gray-100">
                    <h3 className="text-[#0c264d] font-bold text-base">
                      Rising Spatial &amp; Social Demands
                    </h3>
                    <span className="bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                      Grades 3 &amp; Up
                    </span>
                  </div>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    As coursework transitions toward geometry, coordinate graphs, uncaptioned science diagrams, multi-class locker transitions, and subtle peer group norms, environmental demands outpace verbal compensation—bringing long-standing visual-spatial processing differences into sharper focus.
                  </p>
                </div>
              </div>

              <div className="p-5 bg-[#f4f4f4]/70 border-t border-gray-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="min-w-0">
                  <h3 className="text-[#0c264d] font-bold text-sm mb-1">
                    Why Timing Matters
                  </h3>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    When visual-spatial needs surface later than reading or speech delays, students can mistakenly be viewed as suddenly losing motivation—even though the underlying brain difference was present all along.
                  </p>
                </div>
                <span className="bg-[#0c264d] text-[#ffd166] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0 self-start sm:self-center">
                  Lifespan Context
                </span>
              </div>
            </div>
          </section>

          {/* SECTION 2: RELATIONSHIP TO OTHER CONDITIONS (Gold Card + Preserved Oversized Graphic + Architectural Bento) */}
          <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              Relationship to Other Conditions
            </h2>

            <ImageWithFallback
              src="/images/nvld/nvld-causes-overlap.webp"
              alt="Diagram mapping shared traits and distinct clinical markers across NVLD/DVSD, ASD, DCD, and ADHD"
              className="block mx-auto w-full max-w-2xl h-auto mb-6 rounded-lg shadow-sm border border-[#ffd166]"
            />

            <p className="text-sm text-slate-700 leading-relaxed text-center mb-8 max-w-3xl mx-auto">
              Because neurodevelopmental circuits interact closely during brain growth, NVLD shares surface traits with several recognized conditions. Recent neuroimaging and clinical consensus work helps clarify where profiles overlap, where they diverge, and when two conditions genuinely co-occur.
            </p>

            {/* Architectural Bento (Even Top Row + Full-Width Base Tile — Zero Orphan Tiles) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-5xl mx-auto">
              {/* Tile 1: Autism Spectrum Disorder */}
              <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex flex-col">
                <div className="bg-[#f4f4f4] px-5 py-3.5 border-b border-gray-200 flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-[#0c264d] font-bold text-base">Autism Spectrum Disorder (ASD)</h3>
                  <span className="bg-[#0c264d] text-[#ffd166] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                    Distinct Circuits
                  </span>
                </div>
                <div className="p-5 flex-1">
                  <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed">
                    <li>Both profiles can involve difficulty interpreting subtle nonverbal cues, which historically led to frequent diagnostic confusion.</li>
                    <li>Functional MRI research comparing youth with NVLD and ASD found disorder-specific patterns of salience-network connectivity tied to social processing, pointing to distinct neurobiological pathways.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup></li>
                    <li>Under 2025 DVSD consensus criteria, social challenges in DVSD reflect visual-spatial cue processing without core autistic restricted interests or repetitive behaviors—though both conditions can co-occur.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">5</sup></li>
                  </ul>
                </div>
              </div>

              {/* Tile 2: Developmental Coordination Disorder */}
              <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex flex-col">
                <div className="bg-[#f4f4f4] px-5 py-3.5 border-b border-gray-200 flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-[#0c264d] font-bold text-base">Developmental Coordination Disorder (DCD)</h3>
                  <span className="bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                    Motor vs. Spatial
                  </span>
                </div>
                <div className="p-5 flex-1">
                  <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed">
                    <li>Both NVLD/DVSD and DCD (dyspraxia) frequently involve fine-motor, handwriting, and coordination friction, leading some researchers to examine how closely the two overlap.</li>
                    <li>Cross-condition studies in 2024 and 2025 found meaningful differentiation: balance and aiming/catching impairments discriminated more strongly toward DCD, while mental rotation, spatial perspective-taking, and visual-spatial working memory stood out as core hallmarks of NVLD/DVSD.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3, 4</sup></li>
                  </ul>
                </div>
              </div>

              {/* Tile 3: Full-Width Foundation Tile (ADHD, Learning Disorders & Co-Occurrence) */}
              <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex flex-col md:col-span-2">
                <div className="bg-[#f4f4f4] px-5 py-3.5 border-b border-gray-200 flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-[#0c264d] font-bold text-base">ADHD, Learning Disorders &amp; Co-Occurring Profiles</h3>
                  <span className="bg-[#0c264d] text-[#ffd166] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                    Co-Occurrence
                  </span>
                </div>
                <div className="p-5 flex-1">
                  <p className="text-xs text-slate-700 leading-relaxed">
                    Earlier definitions often treated NVLD as mutually exclusive from reading disabilities or attention disorders. Both the 2025 DVSD consensus criteria<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">5</sup> and a 2025 <i>JAMA Network Open</i> clustering analysis<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">6</sup> emphasize that visual-spatial processing differences frequently co-occur with ADHD, specific learning disorders in math or reading, and anxiety—making individualized profiling essential for accurate support.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* BOTTOM BACK BUTTON */}
          <div className="mt-8 mb-12 flex justify-end w-full clear-both">
            <BackButton />
          </div>

          {/* ===== TAB 2 REFERENCES SECTION ===== */}
          <div className="clear-both mt-16 font-spartan">
            <h3 className="font-bold mb-5 text-xl text-[#0c264d]">References</h3>

            {/* CITED STUDIES: GREEN (Chronological Order — No Volume, Issue, Article ID, or Page Numbers) */}
            <div className="mb-6">
              <h4 className="text-sm uppercase tracking-wider text-[#10b981] font-bold mb-3 border-b border-[#10b981] border-opacity-20 pb-1">
                Cited Studies &amp; Statistics
              </h4>
              <div className="text-xs space-y-3 text-slate-600 leading-relaxed" style={{ textIndent: 0 }}>
                <p>1. Margolis, A. E., Pagliaccio, D., Thomas, L., Banker, S., &amp; Marsh, R. (2019). Salience network connectivity and social processing in children with nonverbal learning disability or autism spectrum disorder. <i>Neuropsychology</i>.</p>
                <p>2. Margolis, A. E., Broitman, J., Davis, J. M., Alexander, L., Hamilton, A., Liao, Z., et al. (2020). Estimated prevalence of nonverbal learning disability among North American children and adolescents. <i>JAMA Network Open</i>.</p>
                <p>3. Orefice, C., Cardillo, R., Lonciari, I., Zoccante, L., &amp; Mammarella, I. C. (2024). &ldquo;Picture this from there&rdquo;: Spatial perspective-taking in developmental visuospatial disorder and developmental coordination disorder. <i>Frontiers in Psychology</i>.</p>
                <p>4. Cardillo, R., Orefice, C., Leanza, N., &amp; Mammarella, I. C. (2025). Motor and visuospatial processing profile in a cross-conditions study: A comparison between developmental coordination disorder and nonverbal learning disability. <i>Research in Developmental Disabilities</i>.</p>
                <p>5. Fisher, P. W., Litwin, H. D., Riddle, M. A., &amp; Margolis, A. E. (2025). Report of a Work Group on Nonverbal Learning Disability: Consensus criteria for Developmental Visual-Spatial Disorder: Reconceptualizing Nonverbal Learning Disability for DSM consideration. <i>Journal of the American Academy of Child &amp; Adolescent Psychiatry</i>.</p>
                <p>6. Margolis, A. E., DeRosa, J., Kang, M., Fisher, P. W., Thomas, L., Southwick, C., Broitman, J., Davis, J. M., Nikolaidis, A., &amp; Milham, M. P. (2025). Profiles in nonverbal learning disability, academic skills, and psychiatric diagnoses in children. <i>JAMA Network Open</i>.</p>
              </div>
            </div>

            {/* BACKGROUND SOURCES: CYAN (No Volume, Issue, Article ID, or Page Numbers) */}
            <div>
              <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
                Background Sources
              </h4>
              <ul className="list-none text-xs space-y-3 text-slate-600 leading-relaxed p-0 m-0" style={{ textIndent: 0 }}>
                <li>Child Mind Institute. (2026). <i>A new take on nonverbal learning disorder (NVLD)</i>.</li>
                <li>Klin, A., Volkmar, F. R., Sparrow, S. S., Cicchetti, D. V., &amp; Rourke, B. P. (1995). Validity and neuropsychological characterization of Asperger syndrome: Convergence with nonverbal learning disabilities syndrome. <i>Journal of Child Psychology and Psychiatry</i>.</li>
                <li>Mammarella, I. C., &amp; Cornoldi, C. (2014). An analysis of the criteria used to diagnose children with nonverbal learning disability (NLD). <i>Child Neuropsychology</i>.</li>
                <li>Thompson, S. (1997). <i>The source for nonverbal learning disorders</i>. LinguiSystems.</li>
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* ============================================================ */}
      {/* TAB 3: MYTHS & RESEARCH (2-Color: Gold + Canva Slate)        */}
      {/* ============================================================ */}
      {activeTab === 'myths' && (
        <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-500">
          {/* SECTION 1: WHAT NVLD IS NOT CAUSED BY (Gold Card + Centered w-96 Graphic + High-Contrast Slate/Gold Myth Bands) */}
          <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              What NVLD Is NOT Caused By
            </h2>

            <ImageWithFallback
              src="/images/nvld/nvld-causes-myths.webp"
              alt="Conceptual illustration separating neurodevelopmental reality from common misconceptions about NVLD"
              className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#ffd166]"
            />

            <p className="text-sm text-slate-700 leading-relaxed text-center mb-8 max-w-3xl mx-auto">
              Because many individuals with NVLD speak articulately and read early, sudden struggles with spatial math, organization, or unspoken social norms are frequently misread as behavioral choices. Recognizing NVLD as a neurodevelopmental difference helps replace blame with targeted support.
            </p>

            {/* High-Contrast Split-Rail Myth vs. Reality Bands (Strict Gold + Canva Slate — Zero Red/Pink) */}
            <div className="max-w-5xl mx-auto space-y-4">
              <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden grid grid-cols-1 lg:grid-cols-12">
                <div className="lg:col-span-5 bg-[#576d8e] text-white p-5 flex flex-col justify-center gap-2 min-w-0">
                  <span className="bg-[#ffd166] text-[#0c264d] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0 self-start">
                    Not a Cause
                  </span>
                  <h3 className="font-bold text-sm leading-snug">
                    Poor Parenting or Home Environment
                  </h3>
                </div>
                <div className="lg:col-span-7 p-5 flex flex-col justify-center gap-1.5 min-w-0">
                  <span className="bg-[#576d8e]/15 text-[#0c264d] border border-[#576d8e]/30 text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0 self-start">
                    Evidence-Based Reality
                  </span>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    NVLD originates in brain network development—not parenting style, discipline, or family structure—though supportive routines and explicit verbal communication make daily life much easier.
                  </p>
                </div>
              </div>

              <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden grid grid-cols-1 lg:grid-cols-12">
                <div className="lg:col-span-5 bg-[#576d8e] text-white p-5 flex flex-col justify-center gap-2 min-w-0">
                  <span className="bg-[#ffd166] text-[#0c264d] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0 self-start">
                    Not a Cause
                  </span>
                  <h3 className="font-bold text-sm leading-snug">
                    Laziness, Defiance, or Lack of Effort
                  </h3>
                </div>
                <div className="lg:col-span-7 p-5 flex flex-col justify-center gap-1.5 min-w-0">
                  <span className="bg-[#576d8e]/15 text-[#0c264d] border border-[#576d8e]/30 text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0 self-start">
                    Evidence-Based Reality
                  </span>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    Avoidance of messy worksheets, diagrams, or crowded social spaces typically reflects genuine visual-spatial overload and fatigue rather than unwillingness to try.
                  </p>
                </div>
              </div>

              <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden grid grid-cols-1 lg:grid-cols-12">
                <div className="lg:col-span-5 bg-[#576d8e] text-white p-5 flex flex-col justify-center gap-2 min-w-0">
                  <span className="bg-[#ffd166] text-[#0c264d] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0 self-start">
                    Not a Cause
                  </span>
                  <h3 className="font-bold text-sm leading-snug">
                    Low Overall Intelligence
                  </h3>
                </div>
                <div className="lg:col-span-7 p-5 flex flex-col justify-center gap-1.5 min-w-0">
                  <span className="bg-[#576d8e]/15 text-[#0c264d] border border-[#576d8e]/30 text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0 self-start">
                    Evidence-Based Reality
                  </span>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    NVLD reflects an uneven cognitive profile—specifically in visual-spatial processing—and frequently occurs alongside average, high, or gifted verbal comprehension and reasoning.
                  </p>
                </div>
              </div>

              <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden grid grid-cols-1 lg:grid-cols-12">
                <div className="lg:col-span-5 bg-[#576d8e] text-white p-5 flex flex-col justify-center gap-2 min-w-0">
                  <span className="bg-[#ffd166] text-[#0c264d] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0 self-start">
                    Not a Cause
                  </span>
                  <h3 className="font-bold text-sm leading-snug">
                    Inadequate Schooling or Bad Teaching
                  </h3>
                </div>
                <div className="lg:col-span-7 p-5 flex flex-col justify-center gap-1.5 min-w-0">
                  <span className="bg-[#576d8e]/15 text-[#0c264d] border border-[#576d8e]/30 text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0 self-start">
                    Evidence-Based Reality
                  </span>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    Even in well-resourced classrooms, instruction that leans heavily on silent visual modeling or uncaptioned graphics creates barriers until educators add clear verbal steps and spatial scaffolds.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* SECTION 2: CURRENT RESEARCH & FUTURE DIRECTIONS (Canva Slate Card + Preserved Oversized Graphic + Smaller Double-Ring Feature Blocks) */}
          <section className="bg-[#576d8e]/15 border-2 border-[#576d8e] rounded-xl p-6 shadow-sm flow-root">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              Current Research &amp; Future Directions
            </h2>

            <ImageWithFallback
              src="/images/nvld/nvld-causes-research.webp"
              alt="Diagram illustrating 2025-2026 DVSD diagnostic field trials, profile clustering, and brain-network research"
              className="block mx-auto w-full max-w-2xl h-auto mb-6 rounded-lg shadow-sm border border-[#576d8e]"
            />

            <p className="text-sm text-slate-700 leading-relaxed text-center mb-8 max-w-3xl mx-auto">
              NVLD research has accelerated rapidly in recent years, shifting from decades of competing definitions toward unified diagnostic criteria, brain-network biomarkers, and data-driven subtyping designed to unlock consistent school and clinical support.
            </p>

            {/* Wide Horizontal Feature Blocks (Alternating Slate + Gold Smaller Double-Ring Badges) */}
            <div className="max-w-5xl mx-auto space-y-4">
              <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
                <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#576d8e]"></div>
                <div className="w-10 h-10 rounded-full bg-[#576d8e] text-[#ffd166] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166] mt-0.5">
                  <Search className="w-5 h-5 text-[#ffd166]" color="#ffd166" strokeWidth={2.25} />
                </div>
                <div className="pr-2 flex-1 min-w-0">
                  <h3 className="text-[#0c264d] font-bold text-base mb-1">
                    DSM Field Trials &amp; DVSD Consensus Criteria
                  </h3>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    In 2025, an international work group published consensus criteria reconceptualizing NVLD as Developmental Visual-Spatial Disorder (DVSD) for DSM consideration—anchoring diagnosis in persistent deficits across at least four of eight visual-spatial domains without requiring unusually high verbal scores.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup> Ongoing clinical field trials are testing real-world reliability and clinician usability to support formal inclusion and broader access to accommodations.
                  </p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
                <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
                <div className="w-10 h-10 rounded-full bg-[#ffd166] text-[#0c264d] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#576d8e] mt-0.5">
                  <Layers className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
                </div>
                <div className="pr-2 flex-1 min-w-0">
                  <h3 className="text-[#0c264d] font-bold text-base mb-1">
                    Parsing Clinical Heterogeneity &amp; Dimensional Profiles
                  </h3>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    A 2025 community-detection study in <i>JAMA Network Open</i> parsed NVLD into three distinct visual-spatial profiles linked to different math, reading, and anxiety outcomes,<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">4</sup> while a 2026 retrospective analysis of 366 referred children (135 meeting NVLD criteria) reinforced a dimensional view of uneven verbal–nonverbal neurodevelopment.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">5</sup> Together, these studies are refining how clinicians tailor interventions instead of applying a one-size-fits-all label.
                  </p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
                <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#576d8e]"></div>
                <div className="w-10 h-10 rounded-full bg-[#576d8e] text-[#ffd166] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166] mt-0.5">
                  <Microscope className="w-5 h-5 text-[#ffd166]" color="#ffd166" strokeWidth={2.25} />
                </div>
                <div className="pr-2 flex-1 min-w-0">
                  <h3 className="text-[#0c264d] font-bold text-base mb-1">
                    Brain-Network Biomarkers &amp; Targeted Interventions
                  </h3>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    Neuroimaging findings across spatial processing networks<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup> and cerebellar white-matter pathways<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup> are laying the foundation for earlier identification and evidence-based interventions—including verbally scaffolded spatial-reasoning training and adapted anxiety therapies designed specifically for visual-spatial learners.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* BOTTOM BACK BUTTON */}
          <div className="mt-8 mb-12 flex justify-end w-full clear-both">
            <BackButton />
          </div>

          {/* ===== TAB 3 REFERENCES SECTION ===== */}
          <div className="clear-both mt-16 font-spartan">
            <h3 className="font-bold mb-5 text-xl text-[#0c264d]">References</h3>

            {/* CITED STUDIES: GREEN (Chronological Order — No Volume, Issue, Article ID, or Page Numbers) */}
            <div className="mb-6">
              <h4 className="text-sm uppercase tracking-wider text-[#10b981] font-bold mb-3 border-b border-[#10b981] border-opacity-20 pb-1">
                Cited Studies &amp; Statistics
              </h4>
              <div className="text-xs space-y-3 text-slate-600 leading-relaxed" style={{ textIndent: 0 }}>
                <p>1. Banker, S. M., Ramphal, B., Pagliaccio, D., Thomas, L., Rosen, E., Sigel, A. N., Zeffiro, T., Marsh, R., &amp; Margolis, A. E. (2020). Spatial network connectivity and spatial reasoning ability in children with nonverbal learning disability. <i>Scientific Reports</i>.</p>
                <p>2. Ramphal, B., Pagliaccio, D., Thomas, L. V., He, X., &amp; Margolis, A. E. (2021). Contributions of cerebellar white matter microstructure to social difficulty in nonverbal learning disability. <i>The Cerebellum</i>.</p>
                <p>3. Fisher, P. W., Litwin, H. D., Riddle, M. A., &amp; Margolis, A. E. (2025). Report of a Work Group on Nonverbal Learning Disability: Consensus criteria for Developmental Visual-Spatial Disorder: Reconceptualizing Nonverbal Learning Disability for DSM consideration. <i>Journal of the American Academy of Child &amp; Adolescent Psychiatry</i>.</p>
                <p>4. Margolis, A. E., DeRosa, J., Kang, M., Fisher, P. W., Thomas, L., Southwick, C., Broitman, J., Davis, J. M., Nikolaidis, A., &amp; Milham, M. P. (2025). Profiles in nonverbal learning disability, academic skills, and psychiatric diagnoses in children. <i>JAMA Network Open</i>.</p>
                <p>5. Joffroy-Frixons, A., et al. (2026). Revisiting nonverbal learning disability (NVLD): Classical criteria, verbal–nonverbal discrepancy, and multidomain nonverbal vulnerabilities. <i>Applied Neuropsychology: Child</i>.</p>
              </div>
            </div>

            {/* BACKGROUND SOURCES: CYAN (No Volume, Issue, Article ID, or Page Numbers) */}
            <div>
              <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
                Background Sources
              </h4>
              <ul className="list-none text-xs space-y-3 text-slate-600 leading-relaxed p-0 m-0" style={{ textIndent: 0 }}>
                <li>Child Mind Institute. (2026). <i>A new take on nonverbal learning disorder (NVLD)</i>.</li>
                <li>Mammarella, I. C., &amp; Cornoldi, C. (2014). An analysis of the criteria used to diagnose children with nonverbal learning disability (NLD). <i>Child Neuropsychology</i>.</li>
                <li>Rourke, B. P. (1989). <i>Nonverbal learning disabilities: The syndrome and the model</i>. Guilford Press.</li>
                <li>Thompson, S. (1997). <i>The source for nonverbal learning disorders</i>. LinguiSystems.</li>
              </ul>
            </div>
          </div>
        </div>
      )}
    </article>
  );
}