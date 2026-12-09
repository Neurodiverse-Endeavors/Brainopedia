import { useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ImageWithFallback } from '../../figma/ImageWithFallback';
import { Brain, Stethoscope, Users, GraduationCap, ClipboardList, Scale } from 'lucide-react';

interface NVLDDiagnosisProps {
  setCurrentArticle?: (article: string) => void;
  initialTab?: string;
}

export function NVLDDiagnosis({ setCurrentArticle, initialTab }: NVLDDiagnosisProps) {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeTab = searchParams.get('tab') || initialTab || 'process';

  const handleTabChange = (newTab: string) => {
    setSearchParams({ tab: newTab });
  };

  useEffect(() => {
    if (initialTab) {
      handleTabChange(initialTab);
    }
  }, [initialTab]);

  const tabs = [
    { id: 'process', label: 'Evaluation Process' },
    { id: 'testing', label: 'Core Testing Areas' },
    { id: 'criteria', label: 'Criteria & Outcomes' },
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
          NVLD: Testing &amp; Diagnosing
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
      {/* TAB 1: EVALUATION PROCESS (2-Color: Cyan + Navy)             */}
      {/* ============================================================ */}
      {activeTab === 'process' && (
        <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-500">
          {/* SECTION 1: DIAGNOSTIC CHALLENGES & PROFESSIONALS (Cyan Card + Centered w-96 Graphic + Rounded-Square Badges) */}
          <section className="bg-[#2abcd4]/20 border-2 border-[#2abcd4] rounded-xl p-6 shadow-sm flow-root">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              Diagnostic Challenges &amp; Professionals
            </h2>

            <ImageWithFallback
              src="/images/nvld/nvld-diagnosis-challenges.webp"
              alt="Representation of the diagnostic classification challenge and evaluation specialists"
              className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#2abcd4]"
            />

            <p className="text-sm text-slate-700 leading-relaxed text-center mb-8 max-w-3xl mx-auto">
              Identifying Nonverbal Learning Disability can feel complex because NVLD does not yet have a standalone diagnostic code in the DSM-5-TR or ICD-11.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup> In 2025, an international work group published consensus criteria reconceptualizing NVLD as Developmental Visual-Spatial Disorder (DVSD) for proposal to the DSM as a condition for further study, with clinical field trials underway to support wider recognition.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup> Because no single checklist captures the profile on its own, families typically work with trained evaluators who examine both verbal strengths and visual-spatial processing needs.
            </p>

            {/* Wide Horizontal Feature Blocks (Standard Navy + Inverted Cyan Rounded-Square Badges) */}
            <div className="max-w-5xl mx-auto space-y-4">
              <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
                <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
                <div className="w-10 h-10 rounded-lg bg-[#0c264d] text-[#2abcd4] flex items-center justify-center shrink-0 shadow-sm mt-0.5">
                  <Brain className="w-5 h-5 text-[#2abcd4]" color="#2abcd4" strokeWidth={2.25} />
                </div>
                <div className="pr-2 flex-1 min-w-0">
                  <h3 className="text-[#0c264d] font-bold text-base mb-1">
                    Pediatric &amp; Adult Neuropsychologists
                  </h3>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    Specialists in brain-behavior relationships who administer in-depth cognitive, visual-spatial, visual-motor, executive functioning, and academic batteries to map an individual&rsquo;s full pattern of strengths and support needs.
                  </p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
                <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]"></div>
                <div className="w-10 h-10 rounded-lg bg-[#2abcd4] text-[#0c264d] flex items-center justify-center shrink-0 shadow-sm mt-0.5">
                  <Stethoscope className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
                </div>
                <div className="pr-2 flex-1 min-w-0">
                  <h3 className="text-[#0c264d] font-bold text-base mb-1">
                    Clinical &amp; School Psychologists
                  </h3>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    Clinicians experienced with neurodevelopmental and learning profiles can administer standardized Wechsler cognitive and achievement batteries, evaluate co-occurring ADHD or anxiety, and translate findings into classroom plans.
                  </p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
                <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
                <div className="w-10 h-10 rounded-lg bg-[#0c264d] text-[#2abcd4] flex items-center justify-center shrink-0 shadow-sm mt-0.5">
                  <Users className="w-5 h-5 text-[#2abcd4]" color="#2abcd4" strokeWidth={2.25} />
                </div>
                <div className="pr-2 flex-1 min-w-0">
                  <h3 className="text-[#0c264d] font-bold text-base mb-1">
                    Allied Evaluators (OT &amp; Speech-Language)
                  </h3>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    Occupational therapists assess fine-motor dexterity, visual-motor integration, and handwriting stamina, while speech-language pathologists evaluate pragmatic language, inference, and conversational cueing to round out the picture.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* SECTION 2: THE EVALUATION PROCESS (Navy Card + Preserved Oversized Graphic + Icon-Free 3D Accent Cards) */}
          <section className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              The Evaluation Process
            </h2>

            <ImageWithFallback
              src="/images/nvld/nvld-diagnosis-process.webp"
              alt="Diagram outlining the components of a comprehensive NVLD and visual-spatial evaluation"
              className="block mx-auto w-full max-w-2xl h-auto mb-6 rounded-lg shadow-sm border border-[#0c264d]"
            />

            <p className="text-sm text-slate-700 leading-relaxed text-center mb-8 max-w-3xl mx-auto">
              Because visual-spatial differences frequently overlap or co-occur with Autism, ADHD, Dyspraxia, and anxiety, a thorough evaluation looks beyond a single test score to integrate developmental history, real-world observations, and standardized assessment.
            </p>

            {/* Wide Horizontal Icon-Free 3D Accent Cards (Strict Navy Outer Card Rule — Zero Inner Icons/Dots) */}
            <div className="max-w-5xl mx-auto space-y-4">
              <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]"></div>
                <div className="pl-2">
                  <h3 className="text-[#0c264d] font-bold text-base mb-2 border-b border-gray-100 pb-1">
                    Developmental, Medical &amp; Academic History
                  </h3>
                  <ul className="list-disc ml-5 text-xs text-slate-700 space-y-1.5 leading-relaxed">
                    <li>
                      <strong className="text-[#0c264d]">Developmental timeline:</strong> Reviewing early speech and reading milestones alongside motor milestones such as puzzles, bike riding, shoelaces, and analog clock reading.
                    </li>
                    <li>
                      <strong className="text-[#0c264d]">Medical &amp; sensory rule-outs:</strong> Checking vision, hearing, prematurity, and neurological history to ensure visual-spatial struggles are not caused by uncorrected eyesight or acquired injury.
                    </li>
                    <li>
                      <strong className="text-[#0c264d]">School record review:</strong> Tracing work samples and report cards for patterns such as fluent early decoding paired with growing bottlenecks in geometry, diagrams, handwriting, or organization.
                    </li>
                  </ul>
                </div>
              </div>

              <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
                <div className="pl-2">
                  <h3 className="text-[#0c264d] font-bold text-base mb-2 border-b border-gray-100 pb-1">
                    Multi-Informant Interviews &amp; Rating Scales
                  </h3>
                  <ul className="list-disc ml-5 text-xs text-slate-700 space-y-1.5 leading-relaxed">
                    <li>
                      <strong className="text-[#0c264d]">Home &amp; daily living insights:</strong> Gathering examples from caregivers—or self-reports from teens and adults—about wayfinding, room organization, sports, driving, and routine transitions.
                    </li>
                    <li>
                      <strong className="text-[#0c264d]">Classroom &amp; social observations:</strong> Reviewing teacher feedback on unstructured periods (recess, lunchrooms, hallways), group work, and visual-spatial note-taking demands.
                    </li>
                  </ul>
                </div>
              </div>

              <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]"></div>
                <div className="pl-2">
                  <h3 className="text-[#0c264d] font-bold text-base mb-2 border-b border-gray-100 pb-1">
                    Direct Testing &amp; Access Considerations
                  </h3>
                  <ul className="list-disc ml-5 text-xs text-slate-700 space-y-1.5 leading-relaxed">
                    <li>
                      <strong className="text-[#0c264d]">Standardized testing when available:</strong> Comprehensive neuropsychological testing helps verify that everyday challenges stem from underlying visual-spatial processing rather than attention or language alone.
                    </li>
                    <li>
                      <strong className="text-[#0c264d]">Broadening equitable access:</strong> The 2025 DVSD work group noted that while formal testing is desirable whenever accessible, structured clinical history and behavioral criteria are designed so identification does not remain locked exclusively behind costly private evaluations.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup>
                    </li>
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
                <p>1. American Psychiatric Association. (2022). <i>Diagnostic and statistical manual of mental disorders</i> (5th ed., text rev.). American Psychiatric Association.</p>
                <p>2. Fisher, P. W., Litwin, H. D., Riddle, M. A., &amp; Margolis, A. E. (2025). Report of a Work Group on Nonverbal Learning Disability: Consensus criteria for Developmental Visual-Spatial Disorder, a reconceptualization of Nonverbal Learning Disability for DSM consideration. <i>Journal of the American Academy of Child &amp; Adolescent Psychiatry</i>.</p>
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
                <li>Thompson, S. (1997). <i>The source for nonverbal learning disorders</i>. LinguiSystems.</li>
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* ============================================================ */}
      {/* TAB 2: CORE TESTING AREAS (2-Color: Navy + Gold)             */}
      {/* ============================================================ */}
      {activeTab === 'testing' && (
        <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-500">
          {/* SECTION 1: COGNITIVE & INTELLIGENCE TESTING (Navy Card + Centered w-96 Graphic + Icon-Free Broadsheet Monograph Ledger) */}
          <section className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              Cognitive &amp; Intelligence Testing
            </h2>

            <ImageWithFallback
              src="/images/nvld/nvld-diagnosis-iq.webp"
              alt="Profile chart showing how index-level scores reveal verbal and visual-spatial differences that Full Scale IQ can mask"
              className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#0c264d]"
            />

            <p className="text-sm text-slate-700 leading-relaxed text-center mb-8 max-w-3xl mx-auto">
              Standardized cognitive batteries—most commonly the WISC-V for children and the updated WAIS-5 (released in 2024) for older teens and adults—separate the Visual Spatial Index (Block Design and Visual Puzzles) from Fluid Reasoning.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup> Because a single Full-Scale IQ score averages highs and lows together, clinicians examine individual index scores and subtest patterns closely.
            </p>

            {/* Icon-Free Broadsheet Monograph 2-Column Hairline Ledger (Strict Navy Outer Card Rule — Zero Inner Icons/Dots) */}
            <div className="max-w-5xl mx-auto bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
              <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-gray-200">
                <div className="p-6 border-t-2 border-[#0c264d] min-w-0">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-4 pb-2 border-b border-gray-100">
                    <h3 className="text-[#0c264d] font-bold text-base">
                      Verbal Comprehension (VCI)
                    </h3>
                    <span className="bg-[#0c264d] text-[#ffd166] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                      Verbal Reasoning
                    </span>
                  </div>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    Measures vocabulary depth, verbal concept formation, and acquired verbal knowledge. In classic NVLD presentations, VCI scores fall in the average, high-average, or gifted range—creating a sharp contrast with hands-on visual-spatial tasks.
                  </p>
                </div>

                <div className="p-6 border-t-2 border-[#ffd166] min-w-0">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-4 pb-2 border-b border-gray-100">
                    <h3 className="text-[#0c264d] font-bold text-base">
                      Visual-Spatial (VSI) &amp; Fluid Reasoning (FRI)
                    </h3>
                    <span className="bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                      Profile Shape
                    </span>
                  </div>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    A 2025 <i>JAMA Network Open</i> study of youth meeting NVLD criteria identified distinct visual-spatial profiles—some showing isolated VSI dips, some showing FRI dips, and others showing both—each linked to different math, reading, and anxiety patterns.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup>
                  </p>
                </div>
              </div>

              <div className="p-5 bg-[#f4f4f4]/70 border-t border-gray-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="min-w-0">
                  <h3 className="text-[#0c264d] font-bold text-sm mb-1">
                    Beyond One Gap: Working Memory, Processing Speed &amp; Untimed Process Scores
                  </h3>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    A 2026 study of 366 clinically referred children (135 meeting NVLD criteria) found that 51.9% of youth in the NVLD group also scored at least 15 points lower than VCI on both Working Memory and Processing Speed, compared with 13.4% of non-NVLD peers.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup> Evaluators also inspect untimed or motor-reduced scores—such as Block Design No Time Bonus and WAIS-5 Nonmotor Index options—so fine-motor speed does not get mistaken for reasoning ability.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup>
                  </p>
                </div>
                <span className="bg-[#0c264d] text-[#ffd166] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0 self-start sm:self-center">
                  2024–2026 Testing
                </span>
              </div>
            </div>
          </section>

          {/* SECTION 2: SPECIALIZED ASSESSMENTS (Gold Card + Preserved Oversized Graphic + 2x2 Architectural Bento) */}
          <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              Specialized Assessments
            </h2>

            <ImageWithFallback
              src="/images/nvld/nvld-diagnosis-assessments.webp"
              alt="Diagram illustrating specialized neuropsychological testing domains across spatial construction, academics, social cognition, and executive function"
              className="block mx-auto w-full max-w-2xl h-auto mb-6 rounded-lg shadow-sm border border-[#ffd166]"
            />

            <p className="text-sm text-slate-700 leading-relaxed text-center mb-8 max-w-3xl mx-auto">
              Because IQ index scores alone cannot explain every classroom or daily-living bottleneck, evaluators pair cognitive testing with targeted measures of visual-motor precision, academic skills, executive functioning, and emotional wellbeing.
            </p>

            {/* Architectural Bento (Even 2x2 Grid with #f4f4f4 Top Header Drawers & 12px+ Pills) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-5xl mx-auto">
              {/* Tile 1: Visual-Spatial & Motor */}
              <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex flex-col">
                <div className="bg-[#f4f4f4] px-5 py-3.5 border-b border-gray-200 flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-[#0c264d] font-bold text-base">Visual-Spatial &amp; Motor</h3>
                  <span className="bg-[#0c264d] text-[#ffd166] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                    Construction
                  </span>
                </div>
                <div className="p-5 flex-1">
                  <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed">
                    <li><strong className="text-[#0c264d]">Rey-Osterrieth Complex Figure:</strong> Evaluates part-to-whole visual planning, copying accuracy, and visual-spatial recall of a geometric drawing.</li>
                    <li><strong className="text-[#0c264d]">Beery VMI &amp; Block Design:</strong> Separates visual perception from hand-eye construction and 3D spatial synthesis.</li>
                    <li><strong className="text-[#0c264d]">Grooved Pegboard &amp; finger tapping:</strong> Assesses fine-motor dexterity, tactile speed, and bilateral coordination.</li>
                  </ul>
                </div>
              </div>

              {/* Tile 2: Academic Achievement */}
              <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex flex-col">
                <div className="bg-[#f4f4f4] px-5 py-3.5 border-b border-gray-200 flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-[#0c264d] font-bold text-base">Academic Achievement</h3>
                  <span className="bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                    School Skills
                  </span>
                </div>
                <div className="p-5 flex-1">
                  <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed">
                    <li><strong className="text-[#0c264d]">Reading profile:</strong> Compares word decoding and spelling against inferential reading comprehension and visual text tracking.</li>
                    <li><strong className="text-[#0c264d]">Mathematics:</strong> Evaluates column alignment, fractions, geometry, estimation, and multi-step spatial word problems.</li>
                    <li><strong className="text-[#0c264d]">Written expression:</strong> Separates handwriting mechanics and spacing fatigue from verbal ideation and essay organization.</li>
                  </ul>
                </div>
              </div>

              {/* Tile 3: Social-Emotional & Anxiety Screening */}
              <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex flex-col">
                <div className="bg-[#f4f4f4] px-5 py-3.5 border-b border-gray-200 flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-[#0c264d] font-bold text-base">Social-Emotional &amp; Anxiety</h3>
                  <span className="bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                    Wellbeing
                  </span>
                </div>
                <div className="p-5 flex-1">
                  <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed">
                    <li>Assesses pragmatic language, conversational pacing, and real-time reading of facial expressions and contextual social cues.</li>
                    <li>Screens systematically for co-occurring anxiety and internalizing mood symptoms, which 2025 clinical profile research showed occur at elevated rates—especially in youth with isolated visual-spatial deficits.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup></li>
                  </ul>
                </div>
              </div>

              {/* Tile 4: Executive Function & Attention */}
              <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex flex-col">
                <div className="bg-[#f4f4f4] px-5 py-3.5 border-b border-gray-200 flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-[#0c264d] font-bold text-base">Executive Function &amp; Attention</h3>
                  <span className="bg-[#0c264d] text-[#ffd166] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                    Organization
                  </span>
                </div>
                <div className="p-5 flex-1">
                  <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed">
                    <li>Examines visuospatial working memory, planning, time estimation, and physical organization across school and home routines.</li>
                    <li>Helps distinguish spatial disorganization from primary ADHD—or document when both conditions co-occur and warrant combined support.</li>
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
                <p>1. Wechsler, D. (2024). <i>Wechsler Adult Intelligence Scale—Fifth Edition (WAIS-5)</i>. Pearson.</p>
                <p>2. Margolis, A. E., DeRosa, J., Kang, M., Fisher, P. W., Thomas, L., Southwick, C., Broitman, J., Davis, J. M., Nikolaidis, A., &amp; Milham, M. P. (2025). Profiles in nonverbal learning disability, academic skills, and psychiatric diagnoses in children. <i>JAMA Network Open</i>.</p>
                <p>3. Joffroy-Frixons, A., Longcamp, M., &amp; Habib, M. (2026). Revisiting nonverbal learning disability (NVLD): Classical criteria, verbal–nonverbal discrepancy, and multidomain nonverbal vulnerabilities. <i>Applied Neuropsychology: Child</i>.</p>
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
                <li>Mammarella, I. C., &amp; Cornoldi, C. (2014). An analysis of the criteria used to diagnose children with nonverbal learning disability (NLD). <i>Child Neuropsychology</i>.</li>
                <li>Rourke, B. P. (1989). <i>Nonverbal learning disabilities: The syndrome and the model</i>. Guilford Press.</li>
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* ============================================================ */}
      {/* TAB 3: CRITERIA & OUTCOMES (2-Color: Gold + Canva Slate)     */}
      {/* ============================================================ */}
      {activeTab === 'criteria' && (
        <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-500">
          {/* SECTION 1: EVOLVING DIAGNOSTIC CRITERIA (Gold Card + Centered w-96 Graphic + Scientific Cascade + 8 DVSD Domains) */}
          <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              Evolving Diagnostic Criteria
            </h2>

            <ImageWithFallback
              src="/images/nvld/nvld-diagnosis-criteria.webp"
              alt="Diagram tracing the evolution from classic NVLD syndrome checklists to the 2025 DVSD eight-domain consensus framework"
              className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#ffd166]"
            />

            <p className="text-sm text-slate-700 leading-relaxed text-center mb-8 max-w-3xl mx-auto">
              For decades, clinicians lacked a single agreed-upon checklist for NVLD.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup> Between 2025 and 2026, diagnostic thinking shifted significantly—anchoring clinical identification around persistent visual-spatial processing differences while recognizing diverse individual profiles.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3, 4</sup>
            </p>

            {/* Scientific Cascade: Historical Shift (No Misleading Step Numbers) */}
            <div className="max-w-5xl mx-auto relative pl-5 border-l-2 border-[#576d8e]/40 space-y-4 mb-8">
              <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm">
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <span className="bg-[#576d8e] text-[#ffd166] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                    Then · Classic Frameworks
                  </span>
                  <h3 className="text-[#0c264d] font-bold text-base">
                    Syndrome &amp; Discrepancy Models (Rourke &amp; Early Reviews)
                  </h3>
                </div>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Early frameworks required a broad cluster of tactile, motor, visual-spatial, social, and math challenges paired with high rote verbal memory and a wide Verbal–Performance IQ gap—which often excluded youth who also had reading or language vulnerabilities.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup>
                </p>
              </div>

              <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm">
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <span className="bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                    Why It Evolved · Research Evidence
                  </span>
                  <h3 className="text-[#0c264d] font-bold text-base">
                    Moving Beyond a Mandatory Verbal-IQ Threshold
                  </h3>
                </div>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Recent clinical studies show that while a verbal–nonverbal discrepancy remains a helpful psychometric clue,<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">4</sup> the unifying core across individuals is persistent difficulty processing visual-spatial information—not a requirement that spoken language be gifted or free of co-occurring conditions.
                </p>
              </div>

              <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm">
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <span className="bg-[#576d8e] text-[#ffd166] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                    Now · 2025 Consensus Proposal
                  </span>
                  <h3 className="text-[#0c264d] font-bold text-base">
                    Developmental Visual-Spatial Disorder (DVSD)
                  </h3>
                </div>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Proposed in 2025 for DSM consideration, DVSD requires persistent deficits across at least 4 of 8 visual-spatial domains that begin in development, affect real-world academic, social, or daily functioning, and are not better explained by intellectual disability, uncorrected vision, or acquired brain injury—while permitting co-occurrence with ADHD, ASD, or Specific Learning Disorders.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup>
                </p>
              </div>
            </div>

            {/* 8 Proposed DVSD Visual-Spatial Domains (2-Color CSS Diamonds) */}
            <div className="max-w-5xl mx-auto bg-white p-6 rounded-xl border-t-4 border-[#576d8e] shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4 pb-2 border-b border-gray-100">
                <h3 className="text-[#0c264d] font-bold text-base">
                  The 8 Proposed DVSD Visual-Spatial Domains (At Least 4 of 8)
                </h3>
                <span className="bg-[#576d8e] text-[#ffd166] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                  2025 Consensus Criteria
                </span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-3">
                <div className="flex items-start gap-3">
                  <div className="w-2.5 h-2.5 rotate-45 bg-[#576d8e] mt-1.5 shrink-0"></div>
                  <p className="text-xs text-slate-700 leading-relaxed"><strong className="text-[#0c264d]">Visual-spatial construction:</strong> Building with blocks, copying shapes, assembling puzzles, or putting clothes on accurately.</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2.5 h-2.5 rotate-45 bg-[#ffd166] mt-1.5 shrink-0"></div>
                  <p className="text-xs text-slate-700 leading-relaxed"><strong className="text-[#0c264d]">Three-dimensional thinking:</strong> Mentally rotating objects, picturing scenes described in text, or making a bed neatly.</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2.5 h-2.5 rotate-45 bg-[#576d8e] mt-1.5 shrink-0"></div>
                  <p className="text-xs text-slate-700 leading-relaxed"><strong className="text-[#0c264d]">Visual-spatial memory:</strong> Remembering building layouts, neighborhood routes, or where everyday possessions were left.</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2.5 h-2.5 rotate-45 bg-[#ffd166] mt-1.5 shrink-0"></div>
                  <p className="text-xs text-slate-700 leading-relaxed"><strong className="text-[#0c264d]">Visual-spatial estimation &amp; reasoning:</strong> Judging distances, math quantities, or fitting handwriting evenly on a worksheet.</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2.5 h-2.5 rotate-45 bg-[#576d8e] mt-1.5 shrink-0"></div>
                  <p className="text-xs text-slate-700 leading-relaxed"><strong className="text-[#0c264d]">Interpreting pictorial information:</strong> Extracting meaning from maps, charts, diagrams, or analog clocks.</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2.5 h-2.5 rotate-45 bg-[#ffd166] mt-1.5 shrink-0"></div>
                  <p className="text-xs text-slate-700 leading-relaxed"><strong className="text-[#0c264d]">Visual-spatial scanning &amp; tracking:</strong> Keeping one&rsquo;s place in dense text, searching crowded pages, or cutting along lines.</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2.5 h-2.5 rotate-45 bg-[#576d8e] mt-1.5 shrink-0"></div>
                  <p className="text-xs text-slate-700 leading-relaxed"><strong className="text-[#0c264d]">Self-orientation in space:</strong> Maintaining directional bearings and judging personal space relative to people and objects.</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2.5 h-2.5 rotate-45 bg-[#ffd166] mt-1.5 shrink-0"></div>
                  <p className="text-xs text-slate-700 leading-relaxed"><strong className="text-[#0c264d]">Noticing physical attributes:</strong> Catching subtle visual details such as a raised eyebrow, a crooked picture, or mismatched items.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup></p>
                </div>
              </div>
            </div>
          </section>

          {/* SECTION 2: DIFFERENTIAL DIAGNOSIS & SCHOOL SUPPORT (Canva Slate Card + Preserved Oversized Graphic + Split-Rail Dossier & Double-Ring Blocks) */}
          <section className="bg-[#576d8e]/15 border-2 border-[#576d8e] rounded-xl p-6 shadow-sm flow-root">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              Differential Diagnosis &amp; School Support
            </h2>

            <ImageWithFallback
              src="/images/nvld/nvld-diagnosis-outcomes.webp"
              alt="Diagram mapping differential diagnosis distinctions and pathways to IEP and 504 educational accommodations"
              className="block mx-auto w-full max-w-2xl h-auto mb-6 rounded-lg shadow-sm border border-[#576d8e]"
            />

            <p className="text-sm text-slate-700 leading-relaxed text-center mb-8 max-w-3xl mx-auto">
              A clear evaluation report serves two practical goals: differentiating visual-spatial processing from overlapping neurodevelopmental profiles, and translating clinical findings into legally protected school or workplace accommodations.
            </p>

            {/* Part A: Split-Rail Dossier (4 / 8 Layout) — Distinguishing & Co-Occurring Profiles */}
            <div className="max-w-5xl mx-auto space-y-4 mb-8">
              <div className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-gray-200">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#576d8e]"></div>
                <div className="lg:col-span-4 min-w-0 bg-[#f4f4f4]/70 p-5 pl-6 flex flex-col justify-center gap-2">
                  <span className="bg-[#576d8e] text-[#ffd166] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0 self-start">
                    Differential Check
                  </span>
                  <h3 className="text-[#0c264d] font-bold text-base">
                    Autism Spectrum Disorder (ASD)
                  </h3>
                </div>
                <div className="lg:col-span-8 min-w-0 p-5 flex items-center">
                  <p className="text-xs text-slate-700 leading-relaxed">
                    Both profiles can affect reading unspoken social cues, but DVSD centers on visual-spatial perception and generally lacks the restricted interests and repetitive behaviors characteristic of ASD—though an individual can meet criteria for both conditions.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup>
                  </p>
                </div>
              </div>

              <div className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-gray-200">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
                <div className="lg:col-span-4 min-w-0 bg-[#f4f4f4]/70 p-5 pl-6 flex flex-col justify-center gap-2">
                  <span className="bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0 self-start">
                    Differential Check
                  </span>
                  <h3 className="text-[#0c264d] font-bold text-base">
                    Developmental Coordination Disorder (DCD)
                  </h3>
                </div>
                <div className="lg:col-span-8 min-w-0 p-5 flex items-center">
                  <p className="text-xs text-slate-700 leading-relaxed">
                    Both involve fine-motor and handwriting friction, yet 2025 cross-condition research showed that balance and motor aiming discriminate more strongly toward DCD while mental rotation and visuospatial working memory point more distinctly toward NVLD/DVSD.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup>
                  </p>
                </div>
              </div>

              <div className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-gray-200">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#576d8e]"></div>
                <div className="lg:col-span-4 min-w-0 bg-[#f4f4f4]/70 p-5 pl-6 flex flex-col justify-center gap-2">
                  <span className="bg-[#576d8e] text-[#ffd166] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0 self-start">
                    Differential Check
                  </span>
                  <h3 className="text-[#0c264d] font-bold text-base">
                    ADHD &amp; Dyslexia
                  </h3>
                </div>
                <div className="lg:col-span-8 min-w-0 p-5 flex items-center">
                  <p className="text-xs text-slate-700 leading-relaxed">
                    ADHD centers on attention regulation and impulse control rather than core spatial construction, while dyslexia primarily affects phonological reading and spelling rather than visual-spatial processing—yet either condition can co-occur alongside NVLD/DVSD and should be screened directly.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup>
                  </p>
                </div>
              </div>
            </div>

            {/* Part B: Wide Horizontal Feature Blocks (Standard Slate + Inverted Gold Smaller Double-Ring Badges) */}
            <div className="max-w-5xl mx-auto space-y-4">
              <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
                <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#576d8e]"></div>
                <div className="w-10 h-10 rounded-full bg-[#576d8e] text-[#ffd166] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166] mt-0.5">
                  <GraduationCap className="w-5 h-5 text-[#ffd166]" color="#ffd166" strokeWidth={2.25} />
                </div>
                <div className="pr-2 flex-1 min-w-0">
                  <h3 className="text-[#0c264d] font-bold text-base mb-1">
                    IEP Eligibility: Specific Learning Disability (SLD)
                  </h3>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    Because U.S. public schools classify special education under IDEA categories rather than NVLD by name, evaluation reports often bridge clinical visual-spatial findings to SLD eligibility in mathematics, written expression, or reading comprehension when specialized instruction is needed.
                  </p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
                <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
                <div className="w-10 h-10 rounded-full bg-[#ffd166] text-[#0c264d] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#576d8e] mt-0.5">
                  <ClipboardList className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
                </div>
                <div className="pr-2 flex-1 min-w-0">
                  <h3 className="text-[#0c264d] font-bold text-base mb-1">
                    IEP Eligibility: Other Health Impairment (OHI) &amp; Related Services
                  </h3>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    When co-occurring ADHD, executive-function overload, or chronic anxiety substantially limits classroom alertness or participation, students may qualify under OHI—and can request related services such as occupational therapy for graphomotor skills or social-pragmatic coaching.
                  </p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
                <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#576d8e]"></div>
                <div className="w-10 h-10 rounded-full bg-[#576d8e] text-[#ffd166] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166] mt-0.5">
                  <Scale className="w-5 h-5 text-[#ffd166]" color="#ffd166" strokeWidth={2.25} />
                </div>
                <div className="pr-2 flex-1 min-w-0">
                  <h3 className="text-[#0c264d] font-bold text-base mb-1">
                    Section 504 Plans &amp; Higher-Education Accommodations
                  </h3>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    Even when a student does not require specialized IEP instruction, a documented neuropsychological report supports legally enforceable 504 or college/workplace accommodations—such as typed notes, verbalized visual diagrams, graph paper for math, advance transition previews, and extended testing time.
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
                <p>2. Cardillo, R., Orefice, C., Leanza, N., &amp; Mammarella, I. C. (2025). Motor and visuospatial processing profile in a cross-conditions study: A comparison between developmental coordination disorder and nonverbal learning disability. <i>Research in Developmental Disabilities</i>.</p>
                <p>3. Fisher, P. W., Litwin, H. D., Riddle, M. A., &amp; Margolis, A. E. (2025). Report of a Work Group on Nonverbal Learning Disability: Consensus criteria for Developmental Visual-Spatial Disorder, a reconceptualization of Nonverbal Learning Disability for DSM consideration. <i>Journal of the American Academy of Child &amp; Adolescent Psychiatry</i>.</p>
                <p>4. Joffroy-Frixons, A., Longcamp, M., &amp; Habib, M. (2026). Revisiting nonverbal learning disability (NVLD): Classical criteria, verbal–nonverbal discrepancy, and multidomain nonverbal vulnerabilities. <i>Applied Neuropsychology: Child</i>.</p>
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