import { useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ImageWithFallback } from '../../figma/ImageWithFallback';
import { Ear, MessageSquare, BookOpen, BrainCircuit } from 'lucide-react';

interface NVLDSymptomsProps {
  setCurrentArticle?: (article: string) => void;
  initialTab?: string;
}

export function NVLDSymptoms({ setCurrentArticle, initialTab }: NVLDSymptomsProps) {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeTab = searchParams.get('tab') || initialTab || 'spatial';

  const handleTabChange = (newTab: string) => {
    setSearchParams({ tab: newTab });
  };

  useEffect(() => {
    if (initialTab) {
      handleTabChange(initialTab);
    }
  }, [initialTab]);

  const tabs = [
    { id: 'spatial', label: 'Visual-Spatial & Motor' },
    { id: 'social', label: 'Social & Academic' },
    { id: 'progression', label: 'Progression & Strengths' },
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
          NVLD: Symptoms &amp; Characteristics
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
      {/* TAB 1: VISUAL-SPATIAL & MOTOR (2-Color: Cyan + Navy)         */}
      {/* ============================================================ */}
      {activeTab === 'spatial' && (
        <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-500">
          {/* SECTION 1: VISUAL-SPATIAL PROCESSING (Cyan Card + Centered w-96 Graphic + 2-Color CSS Dots) */}
          <section className="bg-[#2abcd4]/20 border-2 border-[#2abcd4] rounded-xl p-6 shadow-sm flow-root">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              Visual-Spatial Processing Differences
            </h2>

            <ImageWithFallback
              src="/images/nvld/nvld-symptoms-spatial.webp"
              alt="Representation of spatial alignment and visual-spatial processing differences"
              className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#2abcd4]"
            />

            <p className="text-sm text-slate-700 leading-relaxed text-center mb-8 max-w-3xl mx-auto">
              A core feature of Nonverbal Learning Disability—proposed in 2025 consensus criteria for DSM consideration as Developmental Visual-Spatial Disorder (DVSD)—is persistent difficulty interpreting, mentally rotating, and organizing visual-spatial information across at least four of eight core domains.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup> Even when spoken reasoning is remarkably strong, mapping physical space and geometric relationships requires deliberate cognitive effort.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
              <div className="bg-white p-6 rounded-xl border-t-4 border-[#0c264d] shadow-sm">
                <h3 className="text-[#0c264d] font-bold mb-4 text-base border-b border-gray-100 pb-2">
                  Spatial Perception &amp; Navigation
                </h3>
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <div className="w-2.5 h-2.5 rounded-full bg-[#0c264d] mt-1.5 shrink-0"></div>
                    <p className="text-xs text-slate-700 leading-relaxed">
                      <strong className="text-[#0c264d]">Mental rotation &amp; perspective-taking:</strong> Mentally rotating shapes and picturing how layouts look from another physical viewpoint are documented bottlenecks in DVSD—with mental rotation and visuospatial working memory standing out even relative to peers with Developmental Coordination Disorder (DCD).<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup>
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-2.5 h-2.5 rounded-full bg-[#2abcd4] mt-1.5 shrink-0"></div>
                    <p className="text-xs text-slate-700 leading-relaxed">
                      <strong className="text-[#0c264d]">Self-orientation &amp; wayfinding:</strong> Losing bearings in unfamiliar schools, stores, or neighborhoods and relying on memorized verbal landmarks rather than internal mental maps.
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-2.5 h-2.5 rounded-full bg-[#0c264d] mt-1.5 shrink-0"></div>
                    <p className="text-xs text-slate-700 leading-relaxed">
                      <strong className="text-[#0c264d]">Distance &amp; visual detail noticing:</strong> Misjudging oncoming speeds or physical clearances, or overlooking subtle visual details such as a crooked picture, mismatched items, or part-to-whole spatial patterns.
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-xl border-t-4 border-[#2abcd4] shadow-sm">
                <h3 className="text-[#0c264d] font-bold mb-4 text-base border-b border-gray-100 pb-2">
                  Visual-Motor &amp; Pictorial Organization
                </h3>
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <div className="w-2.5 h-2.5 rounded-full bg-[#2abcd4] mt-1.5 shrink-0"></div>
                    <p className="text-xs text-slate-700 leading-relaxed">
                      <strong className="text-[#0c264d]">3D construction &amp; mental imagery:</strong> Marked difficulty copying geometric designs, building from wordless assembly diagrams, making a bed neatly, or picturing physical scenes described in text.
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-2.5 h-2.5 rounded-full bg-[#0c264d] mt-1.5 shrink-0"></div>
                    <p className="text-xs text-slate-700 leading-relaxed">
                      <strong className="text-[#0c264d]">Spatial page &amp; clock layout:</strong> Trouble estimating space on worksheets, aligning multi-digit math columns, or reading time from an analog clock face.
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-2.5 h-2.5 rounded-full bg-[#2abcd4] mt-1.5 shrink-0"></div>
                    <p className="text-xs text-slate-700 leading-relaxed">
                      <strong className="text-[#0c264d]">Visual scanning &amp; pictorial charts:</strong> High cognitive load tracking dense blocks of text, searching crowded pages, or extracting meaning from uncaptioned maps, graphs, and diagrams.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* SECTION 2: MOTOR COORDINATION (Navy Card + Preserved Oversized Graphic + Icon-Free 3D Accent Cards) */}
          <section className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              Motor Coordination Challenges
            </h2>

            <ImageWithFallback
              src="/images/nvld/nvld-symptoms-motor.webp"
              alt="Diagram illustrating gross motor, fine motor, and graphomotor coordination challenges"
              className="block mx-auto w-full max-w-2xl h-auto mb-6 rounded-lg shadow-sm border border-[#0c264d]"
            />

            <p className="text-sm text-slate-700 leading-relaxed text-center mb-8 max-w-3xl mx-auto">
              Because smooth movement relies on continuous spatial feedback between the eyes, brain, and body, individuals with NVLD frequently experience motor coordination friction across gross motor, fine motor, and handwriting tasks. Comparative research examining DVSD alongside Developmental Coordination Disorder (DCD) found that while both groups experience fine-motor and manual dexterity differences relative to typically developing peers, DCD shows more pronounced balance and aiming/catching challenges whereas DVSD shows steeper visual-spatial working memory and mental-rotation differences.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup>
            </p>

            {/* Wide Horizontal Icon-Free 3D Accent Cards (Strict Navy Outer Card Rule — Zero Inner Icons/Dots) */}
            <div className="max-w-5xl mx-auto space-y-4">
              <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]"></div>
                <div className="pl-2">
                  <h3 className="text-[#0c264d] font-bold text-base mb-2 border-b border-gray-100 pb-1">
                    Gross Motor &amp; Body Awareness
                  </h3>
                  <ul className="list-disc ml-5 text-xs text-slate-700 space-y-1.5 leading-relaxed">
                    <li>
                      Frequent tripping, bumping into doorframes or furniture edges, and misjudging physical clearance in busy spaces.
                    </li>
                    <li>
                      Challenges with balance and bilateral coordination, such as riding a bicycle, swimming strokes, or catching a moving ball.
                    </li>
                    <li>
                      High frustration during fast-moving physical education games and team sports that require tracking players and trajectories simultaneously.
                    </li>
                  </ul>
                </div>
              </div>

              <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
                <div className="pl-2">
                  <h3 className="text-[#0c264d] font-bold text-base mb-2 border-b border-gray-100 pb-1">
                    Fine Motor Dexterity
                  </h3>
                  <ul className="list-disc ml-5 text-xs text-slate-700 space-y-1.5 leading-relaxed">
                    <li>Extra time and effort needed for everyday fasteners such as shirt buttons, zippers, clasps, and shoelaces.</li>
                    <li>Difficulty cutting smoothly along lines with scissors, coloring within boundaries, folding paper precisely, or managing utensils cleanly.</li>
                    <li>Slower tactile speed and visual-motor precision when manipulating small tools, craft pieces, or laboratory instruments.</li>
                  </ul>
                </div>
              </div>

              <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]"></div>
                <div className="pl-2">
                  <h3 className="text-[#0c264d] font-bold text-base mb-2 border-b border-gray-100 pb-1">
                    Graphomotor Mechanics (Handwriting)
                  </h3>
                  <ul className="list-disc ml-5 text-xs text-slate-700 space-y-1.5 leading-relaxed">
                    <li>
                      Uneven letter formation and inconsistent word spacing despite strong spelling and expressive vocabulary.
                    </li>
                    <li>Difficulty anchoring letters steadily on ruled lines, scaling character sizes, or copying accurately from a distant classroom board.</li>
                    <li>Slow, physically tiring handwriting that makes keyboarding, speech-to-text, or audio notes valuable tools for sharing complex ideas.</li>
                  </ul>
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
                <p>1. Orefice, C., Cardillo, R., Lonciari, I., Zoccante, L., &amp; Mammarella, I. C. (2024). &ldquo;Picture this from there&rdquo;: Spatial perspective-taking in developmental visuospatial disorder and developmental coordination disorder. <i>Frontiers in Psychology</i>.</p>
                <p>2. Fisher, P. W., Litwin, H. D., Riddle, M. A., &amp; Margolis, A. E. (2025). Report of a Work Group on Nonverbal Learning Disability: Consensus criteria for Developmental Visual-Spatial Disorder: Reconceptualizing Nonverbal Learning Disability for DSM consideration. <i>Journal of the American Academy of Child &amp; Adolescent Psychiatry</i>.</p>
              </div>
            </div>

            {/* BACKGROUND SOURCES: CYAN (No Volume, Issue, Article ID, or Page Numbers) */}
            <div>
              <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
                Background Sources
              </h4>
              <ul className="list-none text-xs space-y-3 text-slate-600 leading-relaxed p-0 m-0" style={{ textIndent: 0 }}>
                <li>Child Mind Institute. (2026). <i>A new take on nonverbal learning disorder (NVLD)</i>.</li>
                <li>Drummond, C. R., Ahmad, S. A., &amp; Rourke, B. P. (2005). Rules for the classification of younger children with nonverbal learning disabilities. <i>Archives of Clinical Neuropsychology</i>.</li>
                <li>Rourke, B. P. (1989). <i>Nonverbal learning disabilities: The syndrome and the model</i>. Guilford Press.</li>
                <li>Thompson, S. (1997). <i>The source for nonverbal learning disorders</i>. LinguiSystems.</li>
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* ============================================================ */}
      {/* TAB 2: SOCIAL & ACADEMIC (2-Color: Navy + Gold)              */}
      {/* ============================================================ */}
      {activeTab === 'social' && (
        <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-500">
          {/* SECTION 1: SOCIAL & EMOTIONAL CHARACTERISTICS (Navy Card + Centered w-96 Graphic + Icon-Free Broadsheet Monograph Ledger) */}
          <section className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              Social &amp; Emotional Characteristics
            </h2>

            <ImageWithFallback
              src="/images/nvld/nvld-symptoms-social.webp"
              alt="Conceptual graphic showing reliance on spoken words alongside subtle nonverbal social cues"
              className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#0c264d]"
            />

            <p className="text-sm text-slate-700 leading-relaxed text-center mb-8 max-w-3xl mx-auto">
              Face-to-face communication relies heavily on fleeting visual cues—a raised eyebrow, posture shifts, eye gaze, and personal space. Under the 2025 Developmental Visual-Spatial Disorder (DVSD) consensus framework, these social-perceptual differences stem from visual-spatial processing rather than core autistic social-communication traits, though the two conditions can also co-occur.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup>
            </p>

            {/* Icon-Free Broadsheet Monograph 2-Column Hairline Ledger (Strict Navy Outer Card Rule — Zero Inner Icons/Dots) */}
            <div className="max-w-5xl mx-auto bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
              <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-gray-200">
                <div className="p-6 border-t-2 border-[#0c264d] min-w-0">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-4 pb-2 border-b border-gray-100">
                    <h3 className="text-[#0c264d] font-bold text-base">
                      Communication &amp; Interaction
                    </h3>
                    <span className="bg-[#0c264d] text-[#ffd166] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                      Social Cueing
                    </span>
                  </div>
                  <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed">
                    <li>
                      <strong className="text-[#0c264d]">Reading subtle visual cues:</strong> Difficulty catching brief facial expressions, body language, or &ldquo;read-the-room&rdquo; group signals in real time.
                    </li>
                    <li>
                      <strong className="text-[#0c264d]">Direct verbal reliance:</strong> Focusing closely on spoken words and valuing clear, explicit communication over sarcasm, indirect hints, or unspoken norms.
                    </li>
                    <li>
                      <strong className="text-[#0c264d]">Conversational pacing:</strong> Talking at length to maintain connection or missing visual turn-taking signals when a listener wants to chime in.
                    </li>
                    <li>
                      <strong className="text-[#0c264d]">Personal space calibration:</strong> Standing closer or farther than peers expect because of underlying spatial-distance judgment differences.
                    </li>
                  </ul>
                </div>

                <div className="p-6 border-t-2 border-[#ffd166] min-w-0">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-4 pb-2 border-b border-gray-100">
                    <h3 className="text-[#0c264d] font-bold text-base">
                      Emotional Regulation &amp; Wellbeing
                    </h3>
                    <span className="bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                      Emotional Load
                    </span>
                  </div>
                  <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed">
                    <li>
                      <strong className="text-[#0c264d]">Elevated anxiety risk:</strong> A 2025 <i>JAMA Network Open</i> study of 180 youth meeting NVLD research criteria found that children with isolated visual-spatial index deficits had more than double the odds of a co-occurring anxiety disorder (odds ratio 2.19).<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup>
                    </li>
                    <li>
                      <strong className="text-[#0c264d]">Transition &amp; novelty stress:</strong> Heightened worry during unstructured periods (such as lunch or hallway transitions) or abrupt routine changes without verbal preview.
                    </li>
                    <li>
                      <strong className="text-[#0c264d]">Adapted emotional support:</strong> Because several standard anxiety interventions rely on mental visualization exercises, verbally structured coping tools and affirming peer spaces make a meaningful difference.
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* SECTION 2: ACADEMIC & EXECUTIVE CHALLENGES (Gold Card + Preserved Oversized Graphic + 2x2 Architectural Bento) */}
          <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              Academic &amp; Executive Challenges
            </h2>

            <ImageWithFallback
              src="/images/nvld/nvld-symptoms-academic.webp"
              alt="Diagram illustrating academic and executive functioning demands across math, reading, science, and organization"
              className="block mx-auto w-full max-w-2xl h-auto mb-6 rounded-lg shadow-sm border border-[#ffd166]"
            />

            <p className="text-sm text-slate-700 leading-relaxed text-center mb-8 max-w-3xl mx-auto">
              Early elementary grades—which reward phonics, vocabulary, and verbal recall—often go smoothly before visual-spatial demands rise in upper elementary and middle school. Research in 2025 identified three distinct NVLD visual-spatial profiles with markedly different academic patterns—meaning a student&rsquo;s math, reading comprehension, and attention support needs should be tailored rather than assumed.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup>
            </p>

            {/* Architectural Bento (Even 2x2 Grid with #f4f4f4 Top Header Drawers & 12px+ Pills) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-5xl mx-auto">
              {/* Tile 1: Mathematics */}
              <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex flex-col">
                <div className="bg-[#f4f4f4] px-5 py-3.5 border-b border-gray-200 flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-[#0c264d] font-bold text-base">Mathematics</h3>
                  <span className="bg-[#0c264d] text-[#ffd166] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                    Spatial Math
                  </span>
                </div>
                <div className="p-5 flex-1">
                  <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed">
                    <li>Difficulty with geometry, coordinate graphing, spatial fraction models, and visual estimation.</li>
                    <li>Drifting place-value columns or misreading operational signs during multi-step written calculations without grid paper.</li>
                    <li>Greater success when spatial word problems are translated into explicit verbal rules and sequenced algebraic steps.</li>
                  </ul>
                </div>
              </div>

              {/* Tile 2: Reading & Written Expression */}
              <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex flex-col">
                <div className="bg-[#f4f4f4] px-5 py-3.5 border-b border-gray-200 flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-[#0c264d] font-bold text-base">Reading &amp; Writing</h3>
                  <span className="bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                    Synthesis
                  </span>
                </div>
                <div className="p-5 flex-1">
                  <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed">
                    <li>Accurate word decoding paired with variable reading comprehension, especially when stories rely on unstated visual context or implied motives.</li>
                    <li>Strong spoken vocabulary and detailed ideas that benefit from explicit paragraph outlines to organize written essays.</li>
                    <li>Preference for direct, structured nonfiction over subtle figurative subtext or dense graphic layouts.</li>
                  </ul>
                </div>
              </div>

              {/* Tile 3: Sciences */}
              <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex flex-col">
                <div className="bg-[#f4f4f4] px-5 py-3.5 border-b border-gray-200 flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-[#0c264d] font-bold text-base">Visual &amp; Lab Sciences</h3>
                  <span className="bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                    Diagrams &amp; Labs
                  </span>
                </div>
                <div className="p-5 flex-1">
                  <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed">
                    <li>High cognitive load interpreting cross-sections, molecular models, maps, and multi-axis graphs without clear verbal captions.</li>
                    <li>Fine-motor and spatial-setup friction during hands-on lab measurements, sequencing apparatus, and recording visual observations.</li>
                  </ul>
                </div>
              </div>

              {/* Tile 4: Executive Function */}
              <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex flex-col">
                <div className="bg-[#f4f4f4] px-5 py-3.5 border-b border-gray-200 flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-[#0c264d] font-bold text-base">Executive Function</h3>
                  <span className="bg-[#0c264d] text-[#ffd166] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                    Organization
                  </span>
                </div>
                <div className="p-5 flex-1">
                  <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed">
                    <li>Cluttered backpacks, lockers, rooms, and binders because organizing physical materials depends on visual-spatial memory and categorization.</li>
                    <li>Challenges initiating open-ended projects, estimating time needed for multi-step tasks, and tracking materials across multiple classrooms.</li>
                  </ul>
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
                <p>1. Fisher, P. W., Litwin, H. D., Riddle, M. A., &amp; Margolis, A. E. (2025). Report of a Work Group on Nonverbal Learning Disability: Consensus criteria for Developmental Visual-Spatial Disorder: Reconceptualizing Nonverbal Learning Disability for DSM consideration. <i>Journal of the American Academy of Child &amp; Adolescent Psychiatry</i>.</p>
                <p>2. Margolis, A. E., DeRosa, J., Kang, M., Fisher, P. W., Thomas, L., Southwick, C., Broitman, J., Davis, J. M., Nikolaidis, A., &amp; Milham, M. P. (2025). Profiles in nonverbal learning disability, academic skills, and psychiatric diagnoses in children. <i>JAMA Network Open</i>.</p>
              </div>
            </div>

            {/* BACKGROUND SOURCES: CYAN (No Volume, Issue, Article ID, or Page Numbers) */}
            <div>
              <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
                Background Sources
              </h4>
              <ul className="list-none text-xs space-y-3 text-slate-600 leading-relaxed p-0 m-0" style={{ textIndent: 0 }}>
                <li>Child Mind Institute. (2026). <i>Signs of NVLD at different ages</i>.</li>
                <li>Rourke, B. P. (1989). <i>Nonverbal learning disabilities: The syndrome and the model</i>. Guilford Press.</li>
                <li>Semrud-Clikeman, M. (2007). <i>Social competence in children</i>. Springer.</li>
                <li>Thompson, S. (1997). <i>The source for nonverbal learning disorders</i>. LinguiSystems.</li>
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* ============================================================ */}
      {/* TAB 3: PROGRESSION & STRENGTHS (2-Color: Gold + Canva Slate) */}
      {/* ============================================================ */}
      {activeTab === 'progression' && (
        <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-500">
          {/* SECTION 1: DEVELOPMENTAL PROGRESSION (Gold Card + Centered w-96 Graphic + Split-Rail Dossier 4 / 8 Layout) */}
          <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              Developmental Progression
            </h2>

            <ImageWithFallback
              src="/images/nvld/nvld-symptoms-progression.webp"
              alt="Visual timeline showing how NVLD characteristics shift from early childhood through adulthood"
              className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#ffd166]"
            />

            <p className="text-sm text-slate-700 leading-relaxed text-center mb-8 max-w-3xl mx-auto">
              NVLD is a lifelong neurodevelopmental profile whose everyday impact shifts as academic, physical, and social environments grow more spatially complex. Because many young children speak articulately and decode words early, spatial and motor friction is often misread at first as shyness, clumsiness, or oppositionality rather than a visual-spatial processing difference.
            </p>

            {/* Split-Rail Dossier (4 / 8 Layout — No Orphan Tiles) */}
            <div className="max-w-5xl mx-auto space-y-4">
              {/* Stage 1: Early Childhood */}
              <div className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-gray-200">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#576d8e]"></div>
                <div className="lg:col-span-4 min-w-0 bg-[#f4f4f4]/70 p-5 pl-6 flex flex-col justify-center gap-2">
                  <span className="bg-[#576d8e] text-[#ffd166] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0 self-start">
                    Early Years
                  </span>
                  <h3 className="text-[#0c264d] font-bold text-base">
                    Early Childhood
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Verbal Fluency Masking Motor &amp; Spatial Gaps
                  </p>
                </div>
                <div className="lg:col-span-8 min-w-0 p-5 flex items-center">
                  <ul className="list-disc ml-5 text-xs text-slate-700 space-y-1.5 leading-relaxed">
                    <li>Early vocabulary, storytelling, and conversational curiosity frequently mask underlying motor or visual-spatial delays.</li>
                    <li>Strong preference for adult conversation and audiobooks over puzzles, building blocks, climbing structures, or learning to tell time on analog clocks.</li>
                  </ul>
                </div>
              </div>

              {/* Stage 2: Upper Elementary & Middle School */}
              <div className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-gray-200">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
                <div className="lg:col-span-4 min-w-0 bg-[#f4f4f4]/70 p-5 pl-6 flex flex-col justify-center gap-2">
                  <span className="bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0 self-start">
                    Grades 3–8
                  </span>
                  <h3 className="text-[#0c264d] font-bold text-base">
                    Upper Elementary &amp; Middle School
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Rising Spatial Coursework &amp; Unspoken Peer Norms
                  </p>
                </div>
                <div className="lg:col-span-8 min-w-0 p-5 flex items-center">
                  <ul className="list-disc ml-5 text-xs text-slate-700 space-y-1.5 leading-relaxed">
                    <li>Fractions, geometry, multi-step lab procedures, textbook graphs, and multi-class locker transitions create sudden academic bottlenecks.</li>
                    <li>Social fatigue grows as peer dynamics shift toward sarcasm, subtle group signals, and unstructured social spaces such as lunchrooms and hallways.</li>
                  </ul>
                </div>
              </div>

              {/* Stage 3: Adolescence & Adulthood */}
              <div className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-gray-200">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#576d8e]"></div>
                <div className="lg:col-span-4 min-w-0 bg-[#f4f4f4]/70 p-5 pl-6 flex flex-col justify-center gap-2">
                  <span className="bg-[#576d8e] text-[#ffd166] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0 self-start">
                    Teens &amp; Adults
                  </span>
                  <h3 className="text-[#0c264d] font-bold text-base">
                    Adolescence &amp; Adulthood
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Spatial Life Skills &amp; Verbal Self-Advocacy
                  </p>
                </div>
                <div className="lg:col-span-8 min-w-0 p-5 flex items-center">
                  <ul className="list-disc ml-5 text-xs text-slate-700 space-y-1.5 leading-relaxed">
                    <li>Real-world spatial tasks—such as learning to drive, parallel parking, merging in traffic, or navigating unfamiliar campuses—often require extra practice and GPS/audio tools.</li>
                    <li>Language-rich academic or career paths, clear workplace expectations, and affirming mental-health support help adults thrive with lasting independence.</li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* SECTION 2: STRENGTHS & KEY INDICATORS (Canva Slate Card + Preserved Oversized Graphic + Inverted Slate/Gold Double-Ring Badges) */}
          <section className="bg-[#576d8e]/15 border-2 border-[#576d8e] rounded-xl p-6 shadow-sm flow-root">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              Strengths &amp; Key Indicators
            </h2>

            <ImageWithFallback
              src="/images/nvld/nvld-symptoms-strengths.webp"
              alt="Diagram highlighting verbal strengths alongside updated visual-spatial diagnostic indicators"
              className="block mx-auto w-full max-w-2xl h-auto mb-6 rounded-lg shadow-sm border border-[#576d8e]"
            />

            <p className="text-sm text-slate-700 leading-relaxed text-center mb-8 max-w-3xl mx-auto">
              Many individuals with NVLD bring standout auditory, verbal, and factual-recall strengths to classrooms and careers. At the same time, modern clinical consensus is moving beyond rigid IQ-gap formulas to focus directly on real-world visual-spatial processing and individualized neurodevelopmental profiles:<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2, 3</sup>
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-5xl mx-auto">
              {/* Card 1: Standard Slate Double-Ring Badge */}
              <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
                <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#576d8e]"></div>
                <div className="w-10 h-10 rounded-full bg-[#576d8e] text-[#ffd166] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166] mt-0.5">
                  <MessageSquare className="w-5 h-5 text-[#ffd166]" color="#ffd166" strokeWidth={2.25} />
                </div>
                <div className="pr-2 flex-1 min-w-0">
                  <h3 className="text-[#0c264d] font-bold text-sm mb-1">
                    Advanced Verbal Expression
                  </h3>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    Rich, precise vocabulary and articulate spoken reasoning—often excelling in debate, writing, interviewing, and verbally structured professions.
                  </p>
                </div>
              </div>

              {/* Card 2: Inverted Twin Gold Double-Ring Badge (Explicit Navy Icon) */}
              <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
                <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
                <div className="w-10 h-10 rounded-full bg-[#ffd166] text-[#0c264d] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#576d8e] mt-0.5">
                  <Ear className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
                </div>
                <div className="pr-2 flex-1 min-w-0">
                  <h3 className="text-[#0c264d] font-bold text-sm mb-1">
                    Auditory &amp; Rote Memory
                  </h3>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    Strong capacity to absorb, retain, and recall spoken lectures, factual details, verbal sequences, and scripted step-by-step instructions.
                  </p>
                </div>
              </div>

              {/* Card 3: Inverted Twin Gold Double-Ring Badge (Explicit Navy Icon) */}
              <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
                <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
                <div className="w-10 h-10 rounded-full bg-[#ffd166] text-[#0c264d] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#576d8e] mt-0.5">
                  <BookOpen className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
                </div>
                <div className="pr-2 flex-1 min-w-0">
                  <h3 className="text-[#0c264d] font-bold text-sm mb-1">
                    Early Word Decoding
                  </h3>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    Frequently decoding and pronouncing complex printed words ahead of grade-level expectations through strong phonological awareness and spelling recall.
                  </p>
                </div>
              </div>

              {/* Card 4: Standard Slate Double-Ring Badge */}
              <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
                <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#576d8e]"></div>
                <div className="w-10 h-10 rounded-full bg-[#576d8e] text-[#ffd166] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166] mt-0.5">
                  <BrainCircuit className="w-5 h-5 text-[#ffd166]" color="#ffd166" strokeWidth={2.25} />
                </div>
                <div className="pr-2 flex-1 min-w-0">
                  <h3 className="text-[#0c264d] font-bold text-sm mb-1">
                    Evolving Diagnostic Indicators
                  </h3>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    Historically identified by a large verbal–spatial IQ discrepancy,<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup> the proposed 2025 DVSD criteria no longer require exceptional verbal scores—focusing instead on persistent functional visual-spatial differences that can co-occur with ADHD, reading disorders, or anxiety.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2, 3</sup>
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
                <p>1. Mammarella, I. C., &amp; Cornoldi, C. (2014). An analysis of the criteria used to diagnose children with nonverbal learning disability (NLD). <i>Child Neuropsychology</i>.</p>
                <p>2. Fisher, P. W., Litwin, H. D., Riddle, M. A., &amp; Margolis, A. E. (2025). Report of a Work Group on Nonverbal Learning Disability: Consensus criteria for Developmental Visual-Spatial Disorder: Reconceptualizing Nonverbal Learning Disability for DSM consideration. <i>Journal of the American Academy of Child &amp; Adolescent Psychiatry</i>.</p>
                <p>3. Margolis, A. E., DeRosa, J., Kang, M., Fisher, P. W., Thomas, L., Southwick, C., Broitman, J., Davis, J. M., Nikolaidis, A., &amp; Milham, M. P. (2025). Profiles in nonverbal learning disability, academic skills, and psychiatric diagnoses in children. <i>JAMA Network Open</i>.</p>
              </div>
            </div>

            {/* BACKGROUND SOURCES: CYAN (No Volume, Issue, Article ID, or Page Numbers) */}
            <div>
              <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
                Background Sources
              </h4>
              <ul className="list-none text-xs space-y-3 text-slate-600 leading-relaxed p-0 m-0" style={{ textIndent: 0 }}>
                <li>Child Mind Institute. (2026). <i>A new take on nonverbal learning disorder (NVLD)</i>.</li>
                <li>Child Mind Institute. (2026). <i>Signs of NVLD at different ages</i>.</li>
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