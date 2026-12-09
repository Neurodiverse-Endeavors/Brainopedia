import { useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ImageWithFallback } from '../../figma/ImageWithFallback';
import { MessageSquare, Ear, BookOpen, Headphones } from 'lucide-react';

interface NVLDOverviewProps {
  setCurrentArticle?: (article: string) => void;
  initialTab?: string;
}

export function NVLDOverview({ setCurrentArticle, initialTab }: NVLDOverviewProps) {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeTab = searchParams.get('tab') || initialTab || 'definition';

  const handleTabChange = (newTab: string) => {
    setSearchParams({ tab: newTab });
  };

  useEffect(() => {
    if (initialTab) {
      handleTabChange(initialTab);
    }
  }, [initialTab]);

  const tabs = [
    { id: 'definition', label: 'Definition & Core Features' },
    { id: 'comparisons', label: 'Prevalence & Comparisons' },
    { id: 'lifespan', label: 'Lifespan & Outlook' },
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
          NVLD: Overview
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
      {/* TAB 1: DEFINITION & CORE FEATURES (2-Color: Cyan + Navy)     */}
      {/* ============================================================ */}
      {activeTab === 'definition' && (
        <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-500">
          {/* SECTION 1: DEFINITION & DISCREPANCY (Cyan Card + Centered w-96 Graphic) */}
          <section className="bg-[#2abcd4]/20 border-2 border-[#2abcd4] rounded-xl p-6 shadow-sm flow-root">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              Definition &amp; The Discrepancy
            </h2>

            <ImageWithFallback
              src="/images/nvld/nvld-overview-discrepancy.webp"
              alt="Chart showing the gap between verbal IQ and performance IQ"
              className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#2abcd4]"
            />

            <div className="max-w-3xl mx-auto space-y-4 mb-8 text-center">
              <p className="text-sm text-slate-700 leading-relaxed">
                Nonverbal Learning Disability (NVLD) is a neurodevelopmental profile characterized by a distinct cognitive contrast: exceptional strengths in verbal and language abilities paired with significant challenges in visual-spatial processing, motor coordination, and nonverbal social perception.
              </p>
              <p className="text-sm text-slate-700 leading-relaxed">
                First comprehensively described by Byron Rourke in the 1980s, a core hallmark of NVLD is a pronounced gap between verbal reasoning and nonverbal visual-spatial reasoning. Clinical evaluations frequently identify a 10-point or greater split between Verbal IQ and Performance IQ, creating a highly uneven learning profile.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup>
              </p>
            </div>

            <div className="bg-white border-l-4 border-[#0c264d] p-5 rounded-lg shadow-sm max-w-4xl mx-auto">
              <h3 className="text-[#0c264d] font-bold mb-2 text-sm border-b border-gray-100 pb-2">
                Diagnostic Status &amp; Clinical Recognition
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                NVLD is not currently listed as a standalone diagnosis in the DSM-5-TR or ICD-11.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup> However, clinical neuropsychologists, educators, and developmental specialists widely use the NVLD framework to recognize this specific pattern of cognitive strengths and support needs.
              </p>
            </div>
          </section>

          {/* SECTION 2: PRIMARY AREAS OF CHALLENGE (Navy Card + Centered w-96 Graphic + Icon-Free 3D Accent Cards) */}
          <section className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              Primary Areas of Challenge
            </h2>

            <ImageWithFallback
              src="/images/nvld/nvld-overview-challenges-hero.webp"
              alt="Abstract representation of verbal strengths and spatial challenges"
              className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#0c264d]"
            />

            <p className="text-sm text-slate-700 leading-relaxed text-center mb-8 max-w-3xl mx-auto">
              According to established neuropsychological models, the NVLD profile consistently shapes three primary domains of daily functioning and learning:<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup>
            </p>

            {/* Wide Horizontal Icon-Free 3D Accent Cards (Strict Navy Outer Card Rule — Zero Inner Icons/Dots) */}
            <div className="max-w-5xl mx-auto space-y-4">
              <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]"></div>
                <div className="pl-2">
                  <h3 className="text-[#0c264d] font-bold text-base mb-2 border-b border-gray-100 pb-1">
                    Visual-Spatial Processing
                  </h3>
                  <ul className="list-disc ml-5 text-xs text-slate-700 space-y-1.5 leading-relaxed">
                    <li>Significant difficulty with spatial perception, mental rotation, and geometric reasoning.</li>
                    <li>Focusing closely on isolated visual details rather than grasping the overarching visual &ldquo;big picture.&rdquo;</li>
                    <li>Challenges organizing visual information cleanly on a page, such as aligning multi-digit math columns or reading maps and charts.</li>
                  </ul>
                </div>
              </div>

              <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
                <div className="pl-2">
                  <h3 className="text-[#0c264d] font-bold text-base mb-2 border-b border-gray-100 pb-1">
                    Motor Coordination
                  </h3>
                  <ul className="list-disc ml-5 text-xs text-slate-700 space-y-1.5 leading-relaxed">
                    <li>Later acquisition of fine and gross motor milestones such as tying shoelaces, using scissors, or riding a bicycle.</li>
                    <li>Noticeable physical clumsiness, balance friction, or difficulty with bilateral coordination in sports and movement.</li>
                    <li>High physical effort and fatigue around the mechanics of handwriting (graphomotor strain).</li>
                  </ul>
                </div>
              </div>

              <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]"></div>
                <div className="pl-2">
                  <h3 className="text-[#0c264d] font-bold text-base mb-2 border-b border-gray-100 pb-1">
                    Nonverbal Social Perception
                  </h3>
                  <ul className="list-disc ml-5 text-xs text-slate-700 space-y-1.5 leading-relaxed">
                    <li>Difficulty intuitively interpreting facial expressions, posture, tone shifts, and body language.</li>
                    <li>Missing unspoken social rules, subtle environmental context, and indirect hints.</li>
                    <li>A tendency toward literal, precise interpretation of spoken language, idioms, and sarcasm.</li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* SECTION 3: UNIQUE COGNITIVE STRENGTHS (Cyan Card + Inverted Navy/Cyan Double-Ring Badges) */}
          <section className="bg-[#2abcd4]/20 border-2 border-[#2abcd4] rounded-xl p-6 shadow-sm flow-root">
            <h2 className="text-[#0c264d] font-bold mb-4 text-2xl text-center">
              Unique Cognitive Strengths
            </h2>

            <p className="text-sm text-slate-700 leading-relaxed text-center mb-8 max-w-3xl mx-auto">
              Focusing solely on visual-spatial challenges often overlooks the remarkable capabilities of individuals with NVLD. Strong auditory and language-based processing skills frequently serve as powerful anchors for academic and career success:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-5xl mx-auto">
              {/* Standard Badge: Navy fill + Cyan icon/ring */}
              <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
                <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
                <div className="w-10 h-10 rounded-full bg-[#0c264d] text-[#2abcd4] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#2abcd4] mt-0.5">
                  <MessageSquare className="w-5 h-5 text-[#2abcd4]" color="#2abcd4" strokeWidth={2.25} />
                </div>
                <div className="pr-2 flex-1 min-w-0">
                  <h3 className="text-[#0c264d] font-bold text-sm mb-1">Advanced Vocabulary</h3>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    Developing a rich, expressive, and articulate command of spoken language early in childhood.
                  </p>
                </div>
              </div>

              {/* Inverted Twin Badge: Cyan fill + Navy icon/ring */}
              <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
                <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]"></div>
                <div className="w-10 h-10 rounded-full bg-[#2abcd4] text-[#0c264d] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0c264d] mt-0.5">
                  <Ear className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
                </div>
                <div className="pr-2 flex-1 min-w-0">
                  <h3 className="text-[#0c264d] font-bold text-sm mb-1">Auditory Rote Memory</h3>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    Demonstrating strong recall for spoken details, structured facts, stories, and verbal sequences.
                  </p>
                </div>
              </div>

              {/* Inverted Twin Badge: Cyan fill + Navy icon/ring */}
              <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
                <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]"></div>
                <div className="w-10 h-10 rounded-full bg-[#2abcd4] text-[#0c264d] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0c264d] mt-0.5">
                  <BookOpen className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
                </div>
                <div className="pr-2 flex-1 min-w-0">
                  <h3 className="text-[#0c264d] font-bold text-sm mb-1">Early Word Decoding</h3>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    Frequently learning to read and decode complex words ahead of peers, sometimes resembling early hyperlexia.
                  </p>
                </div>
              </div>

              {/* Standard Badge: Navy fill + Cyan icon/ring */}
              <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
                <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
                <div className="w-10 h-10 rounded-full bg-[#0c264d] text-[#2abcd4] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#2abcd4] mt-0.5">
                  <Headphones className="w-5 h-5 text-[#2abcd4]" color="#2abcd4" strokeWidth={2.25} />
                </div>
                <div className="pr-2 flex-1 min-w-0">
                  <h3 className="text-[#0c264d] font-bold text-sm mb-1">Auditory Learning Strength</h3>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    Absorbing concepts efficiently through verbal explanation, discussion, and spoken instruction rather than visual diagrams.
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

            {/* CITED STUDIES: GREEN (Chronological Order) */}
            <div className="mb-6">
              <h4 className="text-sm uppercase tracking-wider text-[#10b981] font-bold mb-3 border-b border-[#10b981] border-opacity-20 pb-1">
                Cited Studies &amp; Statistics
              </h4>
              <div className="text-xs space-y-3 text-slate-600 leading-relaxed" style={{ textIndent: 0 }}>
                <p>1. Rourke, B. P. (1989). <i>Nonverbal learning disabilities: The syndrome and the model</i>. Guilford Press.</p>
                <p>2. Mammarella, I. C., &amp; Cornoldi, C. (2014). An analysis of the criteria used to diagnose children with nonverbal learning disability (NLD). <i>Child Neuropsychology</i>.</p>
              </div>
            </div>

            {/* BACKGROUND SOURCES: CYAN */}
            <div>
              <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
                Background Sources
              </h4>
              <ul className="list-none text-xs space-y-3 text-slate-600 leading-relaxed p-0 m-0" style={{ textIndent: 0 }}>
                <li>American Psychiatric Association. (2022). <i>Diagnostic and Statistical Manual of Mental Disorders</i> (5th ed., text rev.). American Psychiatric Publishing.</li>
                <li>Tanguay, P. B. (2002). <i>Nonverbal learning disabilities at school: Educating students with NLD, Asperger syndrome, and related conditions</i>. Jessica Kingsley Publishers.</li>
                <li>Thompson, S. (1997). <i>The source for nonverbal learning disorders</i>. LinguiSystems.</li>
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* ============================================================ */}
      {/* TAB 2: PREVALENCE & COMPARISONS (2-Color: Navy + Gold)       */}
      {/* ============================================================ */}
      {activeTab === 'comparisons' && (
        <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-500">
          {/* SECTION 1: PREVALENCE & DEMOGRAPHICS (Gold Card + Centered w-96 Graphic) */}
          <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              Prevalence &amp; Demographics
            </h2>

            <ImageWithFallback
              src="/images/nvld/nvld-overview-demographics.webp"
              alt="Icon group representing diverse student population"
              className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#ffd166]"
            />

            <p className="text-sm text-slate-700 leading-relaxed text-center max-w-3xl mx-auto mb-8">
              Because NVLD centers on internal visual-spatial processing differences rather than outward behavioral markers—and lacks a dedicated diagnostic code in major medical manuals—it is frequently overlooked or misidentified as another neurodevelopmental profile.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-5xl mx-auto">
              <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
                <div className="pl-2">
                  <h3 className="text-[#0c264d] font-bold text-base mb-1 border-b border-gray-100 pb-1">
                    Estimated Prevalence (1%–3%)
                  </h3>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    Population-based analyses of North American children and adolescents estimate that NVLD affects approximately <strong className="text-[#0c264d]">1% to 3%</strong> of youth.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup>
                  </p>
                </div>
              </div>

              <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
                <div className="pl-2">
                  <h3 className="text-[#0c264d] font-bold text-base mb-1 border-b border-gray-100 pb-1">
                    Balanced Sex &amp; Gender Distribution
                  </h3>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    Unlike several neurodevelopmental diagnoses that historically skew toward males, research indicates NVLD occurs at roughly equal rates across males and females.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup>
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* SECTION 2: NVLD VS. AUTISM (Navy Card + Preserved Oversized Diagram + Icon-Free Broadsheet Monograph Ledger) */}
          <section className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              NVLD vs. Autism Spectrum Disorder
            </h2>

            <ImageWithFallback
              src="/images/nvld/nvld-overview-autism-hero.webp"
              alt="Venn diagram showing the overlap between NVLD, Autism, and ADHD"
              className="block mx-auto w-full max-w-2xl h-auto mb-6 rounded-lg shadow-sm border border-[#0c264d]"
            />

            <p className="text-sm text-slate-700 leading-relaxed text-center mb-8 max-w-3xl mx-auto">
              Diagnostic overlap occurs most frequently between NVLD and Autism Spectrum Disorder (particularly profiles formerly labeled Asperger&rsquo;s syndrome), because both can involve visible social communication friction and strong verbal fluency.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup>
            </p>

            {/* Icon-Free Broadsheet Monograph 2-Column Hairline Ledger (Strict Navy Outer Card Rule — Zero Inner Icons/Dots) */}
            <div className="max-w-5xl mx-auto bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
              <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-gray-200">
                <div className="p-6 border-t-2 border-[#0c264d] min-w-0">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-4 pb-2 border-b border-gray-100">
                    <h3 className="text-[#0c264d] font-bold text-base">
                      Shared Characteristics
                    </h3>
                    <span className="bg-[#0c264d] text-[#ffd166] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                      Overlap
                    </span>
                  </div>
                  <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed">
                    <li>Difficulty intuitively reading nonverbal social cues, facial expressions, and body language.</li>
                    <li>A tendency toward literal language interpretation and missing subtle sarcasm or implied meaning.</li>
                    <li>Friction navigating unstructured group dynamics and shifting peer expectations.</li>
                    <li>A comforting preference for clear verbal routines and predictable environments.</li>
                  </ul>
                </div>

                <div className="p-6 border-t-2 border-[#ffd166] min-w-0">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-4 pb-2 border-b border-gray-100">
                    <h3 className="text-[#0c264d] font-bold text-base">
                      Key Distinguishing Features
                    </h3>
                    <span className="bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                      Distinctions
                    </span>
                  </div>
                  <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed">
                    <li>
                      <strong className="text-[#0c264d]">Visual-spatial reasoning:</strong> Visual-spatial processing deficits are the defining core of NVLD, whereas many autistic individuals demonstrate strong visual-spatial pattern skills.
                    </li>
                    <li>
                      <strong className="text-[#0c264d]">Focused interests:</strong> Individuals with NVLD generally do not show the intense, deeply absorbed monotropic interests characteristic of autism.
                    </li>
                    <li>
                      <strong className="text-[#0c264d]">Self-regulatory stimming:</strong> NVLD does not inherently involve the repetitive motor movements (stimming) or sensory-seeking patterns central to autism.
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* SECTION 3: NVLD VS. DYSLEXIA & ADHD (Gold Card + Split-Rail Dossier 4 / 8 Layout) */}
          <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              NVLD vs. Dyslexia &amp; ADHD
            </h2>

            <div className="max-w-5xl mx-auto space-y-4">
              {/* Row 1: Dyslexia */}
              <div className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-gray-200">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
                <div className="lg:col-span-4 min-w-0 bg-[#f4f4f4]/70 p-5 pl-6 flex flex-col justify-center gap-2">
                  <span className="bg-[#0c264d] text-[#ffd166] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0 self-start">
                    Mirror Profile
                  </span>
                  <h3 className="text-[#0c264d] font-bold text-base">
                    NVLD vs. Dyslexia
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Inverse Verbal &amp; Visual-Spatial Strengths
                  </p>
                </div>
                <div className="lg:col-span-8 min-w-0 p-5 flex items-center">
                  <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed">
                    <li>
                      <strong className="text-[#0c264d]">Dyslexia:</strong> Involves phonological and word-decoding challenges alongside frequent strengths in three-dimensional, visual-spatial, and big-picture reasoning.
                    </li>
                    <li>
                      <strong className="text-[#0c264d]">NVLD:</strong> Features strong phonological decoding and verbal fluency paired with significant visual-spatial and mechanical writing challenges.
                    </li>
                  </ul>
                </div>
              </div>

              {/* Row 2: ADHD */}
              <div className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-gray-200">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
                <div className="lg:col-span-4 min-w-0 bg-[#f4f4f4]/70 p-5 pl-6 flex flex-col justify-center gap-2">
                  <span className="bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0 self-start">
                    Frequent Overlap
                  </span>
                  <h3 className="text-[#0c264d] font-bold text-base">
                    NVLD vs. ADHD
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Executive Function vs. Spatial Processing
                  </p>
                </div>
                <div className="lg:col-span-8 min-w-0 p-5 flex items-center">
                  <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed">
                    <li>
                      <strong className="text-[#0c264d]">Core distinction:</strong> While both profiles can involve executive-function, attention, and organizational friction, ADHD alone does not cause the marked visual-spatial processing deficits seen in NVLD.
                    </li>
                    <li>
                      <strong className="text-[#0c264d]">Co-occurrence:</strong> NVLD and ADHD frequently co-occur, making comprehensive neuropsychological assessment valuable when both attention and spatial barriers appear.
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

          {/* ===== TAB 2 REFERENCES SECTION ===== */}
          <div className="clear-both mt-16 font-spartan">
            <h3 className="font-bold mb-5 text-xl text-[#0c264d]">References</h3>

            {/* CITED STUDIES: GREEN (Chronological Order) */}
            <div className="mb-6">
              <h4 className="text-sm uppercase tracking-wider text-[#10b981] font-bold mb-3 border-b border-[#10b981] border-opacity-20 pb-1">
                Cited Studies &amp; Statistics
              </h4>
              <div className="text-xs space-y-3 text-slate-600 leading-relaxed" style={{ textIndent: 0 }}>
                <p>1. Klin, A., Volkmar, F. R., Sparrow, S. S., Cicchetti, D. V., &amp; Rourke, B. P. (1995). Validity and neuropsychological characterization of Asperger syndrome: Convergence with nonverbal learning disabilities syndrome. <i>Journal of Child Psychology and Psychiatry</i>.</p>
                <p>2. Margolis, A. E., Broitman, J., Davis, J. M., Alexander, L., Hamilton, A., Ray, Z., &amp; Davis, N. (2020). Estimated prevalence of nonverbal learning disability among North American children and adolescents. <i>JAMA Network Open</i>.</p>
              </div>
            </div>

            {/* BACKGROUND SOURCES: CYAN */}
            <div>
              <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
                Background Sources
              </h4>
              <ul className="list-none text-xs space-y-3 text-slate-600 leading-relaxed p-0 m-0" style={{ textIndent: 0 }}>
                <li>Rourke, B. P. (1989). <i>Nonverbal learning disabilities: The syndrome and the model</i>. Guilford Press.</li>
                <li>Tanguay, P. B. (2002). <i>Nonverbal learning disabilities at school: Educating students with NLD, Asperger syndrome, and related conditions</i>. Jessica Kingsley Publishers.</li>
                <li>Thompson, S. (1997). <i>The source for nonverbal learning disorders</i>. LinguiSystems.</li>
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* ============================================================ */}
      {/* TAB 3: LIFESPAN & OUTLOOK (2-Color: Gold + Canva Slate)      */}
      {/* ============================================================ */}
      {activeTab === 'lifespan' && (
        <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-500">
          {/* SECTION 1: DEVELOPMENTAL TIMELINE (Gold Card + Preserved Oversized Diagram + Split-Rail Dossier 4 / 8 Layout) */}
          <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              Developmental Timeline
            </h2>

            <ImageWithFallback
              src="/images/nvld/nvld-overview-lifespan-hero.webp"
              alt="Timeline showing the progression of NVLD traits from childhood to adulthood"
              className="block mx-auto w-full max-w-2xl h-auto mb-6 rounded-lg shadow-sm border border-[#ffd166]"
            />

            <p className="text-slate-700 leading-relaxed text-sm text-center max-w-3xl mx-auto mb-8">
              Because children with NVLD are often highly articulate and read early, their underlying visual-spatial and social-perception challenges are frequently misunderstood as behavioral stubbornness or anxiety. Recognizing how NVLD shifts across life stages enables timely, affirming support.
            </p>

            {/* Split-Rail Dossier (4 / 8 Layout — Chronological Life Stages) */}
            <div className="max-w-5xl mx-auto space-y-4">
              {/* Stage 1: Early Childhood */}
              <div className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-gray-200">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#576d8e]"></div>
                <div className="lg:col-span-4 min-w-0 bg-[#f4f4f4]/70 p-5 pl-6 flex flex-col justify-center gap-2">
                  <span className="bg-[#576d8e] text-[#ffd166] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0 self-start">
                    Ages 2–6
                  </span>
                  <h3 className="text-[#0c264d] font-bold text-base">
                    Early Childhood
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Strong Speech Masking Motor &amp; Spatial Friction
                  </p>
                </div>
                <div className="lg:col-span-8 min-w-0 p-5 flex items-center">
                  <ul className="list-disc ml-5 text-xs text-slate-700 space-y-1.5 leading-relaxed">
                    <li>Advanced, adult-like vocabulary often masks underlying developmental gaps from adults.</li>
                    <li>Later acquisition of motor coordination milestones such as riding a bike, catching a ball, or tying shoes.</li>
                    <li>Avoiding spatial construction toys such as puzzles, blocks, or complex building sets in favor of verbal play.</li>
                  </ul>
                </div>
              </div>

              {/* Stage 2: School Years */}
              <div className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-gray-200">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
                <div className="lg:col-span-4 min-w-0 bg-[#f4f4f4]/70 p-5 pl-6 flex flex-col justify-center gap-2">
                  <span className="bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0 self-start">
                    Ages 7–13
                  </span>
                  <h3 className="text-[#0c264d] font-bold text-base">
                    School Years
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Growing Math, Handwriting &amp; Peer Nuance Demands
                  </p>
                </div>
                <div className="lg:col-span-8 min-w-0 p-5 flex items-center">
                  <ul className="list-disc ml-5 text-xs text-slate-700 space-y-1.5 leading-relaxed">
                    <li>Unexpected friction with geometry, multi-step spatial math alignment, fractions, and graph interpretation.</li>
                    <li>Physical strain with handwriting speed and organizing backpacks, desks, or lockers.</li>
                    <li>Increasing social fatigue as peer interactions rely more heavily on subtle body language and unspoken rules.</li>
                  </ul>
                </div>
              </div>

              {/* Stage 3: Adolescence & Adulthood */}
              <div className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-gray-200">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#576d8e]"></div>
                <div className="lg:col-span-4 min-w-0 bg-[#f4f4f4]/70 p-5 pl-6 flex flex-col justify-center gap-2">
                  <span className="bg-[#576d8e] text-[#ffd166] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0 self-start">
                    Ages 14+
                  </span>
                  <h3 className="text-[#0c264d] font-bold text-base">
                    Adolescence &amp; Adulthood
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Navigation Independence &amp; Verbal Career Alignment
                  </p>
                </div>
                <div className="lg:col-span-8 min-w-0 p-5 flex items-center">
                  <ul className="list-disc ml-5 text-xs text-slate-700 space-y-1.5 leading-relaxed">
                    <li>Extra support needed for spatial independent-living tasks such as driving, parking, and unfamiliar geographic navigation.</li>
                    <li>Heightened vulnerability to anxiety or mood strain when social misunderstandings go unaddressed.</li>
                    <li>Strong flourishing when academic and career paths center on verbal, analytical, and interpersonal strengths.</li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* SECTION 2: CO-OCCURRING CONDITIONS (Canva Slate Card + Preserved Oversized Diagram + 2-Color CSS Dots) */}
          <section className="bg-[#576d8e]/15 border-2 border-[#576d8e] rounded-xl p-6 shadow-sm flow-root">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              Co-occurring Conditions
            </h2>

            <ImageWithFallback
              src="/images/nvld/nvld-overview-co-occurring-hero.webp"
              alt="Venn diagram showing the overlap between NVLD, Autism, and ADHD"
              className="block mx-auto w-full max-w-2xl h-auto mb-6 rounded-lg shadow-sm border border-[#576d8e]"
            />

            <p className="text-sm text-slate-700 leading-relaxed text-center mb-8 max-w-3xl mx-auto">
              NVLD rarely exists in isolation. Navigating a visually demanding and socially nuanced world with spatial processing differences can contribute to overlapping learning and emotional needs:<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup>
            </p>

            <div className="bg-white p-6 rounded-xl shadow-sm border border-[#576d8e]/40 max-w-4xl mx-auto space-y-3.5">
              <div className="flex items-start gap-3">
                <div className="w-2.5 h-2.5 rounded-full bg-[#576d8e] mt-1.5 shrink-0"></div>
                <p className="text-sm text-slate-700 leading-relaxed">
                  <strong className="text-[#0c264d]">Anxiety Disorders:</strong> Chronic social anxiety frequently develops from worrying about missing unspoken cues or misreading group dynamics.
                </p>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-2.5 h-2.5 rounded-full bg-[#ffd166] mt-1.5 shrink-0"></div>
                <p className="text-sm text-slate-700 leading-relaxed">
                  <strong className="text-[#0c264d]">Depression:</strong> Can emerge in adolescence or adulthood when social isolation and unsupported math or spatial hurdles compound.
                </p>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-2.5 h-2.5 rounded-full bg-[#576d8e] mt-1.5 shrink-0"></div>
                <p className="text-sm text-slate-700 leading-relaxed">
                  <strong className="text-[#0c264d]">ADHD:</strong> Commonly co-occurs, sharing overlapping executive-function, working-memory, and organizational support needs.
                </p>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-2.5 h-2.5 rounded-full bg-[#ffd166] mt-1.5 shrink-0"></div>
                <p className="text-sm text-slate-700 leading-relaxed">
                  <strong className="text-[#0c264d]">Dyscalculia:</strong> Math learning differences frequently accompany NVLD as a direct extension of visual-spatial and geometric processing challenges.
                </p>
              </div>
            </div>
          </section>

          {/* SECTION 3: PROGNOSIS AND HOPE (Gold Card + 2-Color CSS Diamonds) */}
          <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              Prognosis and Hope
            </h2>

            <div className="bg-white rounded-xl border-t-4 border-[#576d8e] shadow-sm p-6 max-w-4xl mx-auto">
              <p className="text-sm text-slate-700 leading-relaxed mb-5">
                The strongest asset for an individual with NVLD is their voice. With accurate identification, explicitly taught social frameworks, and practical accommodations, long-term outcomes are deeply encouraging:
              </p>

              <div className="space-y-3.5">
                <div className="flex items-start gap-3">
                  <div className="w-2.5 h-2.5 rotate-45 bg-[#576d8e] mt-1.5 shrink-0"></div>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    Exceptional verbal reasoning and communication skills align naturally with fulfilling careers in law, writing, psychology, journalism, broadcasting, and education.
                  </p>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-2.5 h-2.5 rotate-45 bg-[#ffd166] mt-1.5 shrink-0"></div>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    Social nuances and nonverbal cues can be learned logically and explicitly through verbal frameworks rather than relying on unspoken intuition.
                  </p>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-2.5 h-2.5 rotate-45 bg-[#576d8e] mt-1.5 shrink-0"></div>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    Assistive technology—such as speech-to-text, digital calendars, turn-by-turn GPS navigation, and grid-based math tools—effectively bypasses fine-motor and spatial barriers.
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

            {/* CITED STUDIES: GREEN (Chronological Order) */}
            <div className="mb-6">
              <h4 className="text-sm uppercase tracking-wider text-[#10b981] font-bold mb-3 border-b border-[#10b981] border-opacity-20 pb-1">
                Cited Studies &amp; Statistics
              </h4>
              <div className="text-xs space-y-3 text-slate-600 leading-relaxed" style={{ textIndent: 0 }}>
                <p>1. Semrud-Clikeman, M., &amp; Hynd, G. W. (1990). Right hemispheric dysfunction in nonverbal learning disabilities: Social, academic, and adaptive functioning in adults and children. <i>Psychological Bulletin</i>.</p>
              </div>
            </div>

            {/* BACKGROUND SOURCES: CYAN */}
            <div>
              <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
                Background Sources
              </h4>
              <ul className="list-none text-xs space-y-3 text-slate-600 leading-relaxed p-0 m-0" style={{ textIndent: 0 }}>
                <li>Rourke, B. P. (1989). <i>Nonverbal learning disabilities: The syndrome and the model</i>. Guilford Press.</li>
                <li>Tanguay, P. B. (2002). <i>Nonverbal learning disabilities at school: Educating students with NLD, Asperger syndrome, and related conditions</i>. Jessica Kingsley Publishers.</li>
                <li>Thompson, S. (1997). <i>The source for nonverbal learning disorders</i>. LinguiSystems.</li>
              </ul>
            </div>
          </div>
        </div>
      )}
    </article>
  );
}