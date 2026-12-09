import { useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ImageWithFallback } from '../../figma/ImageWithFallback';
import { BookOpen, Calculator, MessageSquare, Briefcase, Lightbulb, Mic, FolderKanban } from 'lucide-react';

interface NVLDSupportProps {
  setCurrentArticle?: (article: string) => void;
  initialTab?: string;
}

export function NVLDSupport({ setCurrentArticle, initialTab }: NVLDSupportProps) {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeTab = searchParams.get('tab') || initialTab || 'academic';

  const handleTabChange = (newTab: string) => {
    setSearchParams({ tab: newTab });
  };

  useEffect(() => {
    if (initialTab) {
      handleTabChange(initialTab);
    }
  }, [initialTab]);

  const tabs = [
    { id: 'academic', label: 'Academic & Classroom' },
    { id: 'therapies', label: 'Therapies & Social' },
    { id: 'lifestyle', label: 'Life Skills & Strengths' },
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
          NVLD: Support &amp; Management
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
      {/* TAB 1: ACADEMIC & CLASSROOM (2-Color: Cyan + Navy)           */}
      {/* ============================================================ */}
      {activeTab === 'academic' && (
        <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-500">
          {/* SECTION 1: EDUCATIONAL INTERVENTIONS (Cyan Card + Centered w-96 Graphic + Wide Horizontal Rounded-Square Badges) */}
          <section className="bg-[#2abcd4]/20 border-2 border-[#2abcd4] rounded-xl p-6 shadow-sm flow-root">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              Educational Interventions
            </h2>

            <ImageWithFallback
              src="/images/nvld/nvld-support-classroom.webp"
              alt="Educator guiding a student with explicit verbal step-by-step instruction"
              className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#2abcd4]"
            />

            <p className="text-sm text-slate-700 leading-relaxed text-center mb-8 max-w-3xl mx-auto">
              Because many students with Nonverbal Learning Disability—proposed in 2025 consensus criteria as Developmental Visual-Spatial Disorder (DVSD)—learn most effectively through language rather than silent visual demonstration, classrooms that rely heavily on uncaptioned diagrams or discovery learning can create unnecessary barriers. A 2025 <i>JAMA Network Open</i> study also identified four distinct NVLD profiles with different reading comprehension and academic patterns, highlighting why educators should tailor verbal scaffolds to each student&rsquo;s exact profile.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup>
            </p>

            {/* Wide Horizontal Feature Blocks (Standard Navy + Inverted Twin Cyan Rounded-Square Badges) */}
            <div className="max-w-5xl mx-auto space-y-4">
              <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
                <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
                <div className="w-10 h-10 rounded-lg bg-[#0c264d] text-[#2abcd4] flex items-center justify-center shrink-0 shadow-sm mt-0.5">
                  <MessageSquare className="w-5 h-5 text-[#2abcd4]" color="#2abcd4" strokeWidth={2.25} />
                </div>
                <div className="pr-2 flex-1 min-w-0">
                  <h3 className="text-[#0c264d] font-bold text-base mb-1">
                    Explicit Verbal Mediation
                  </h3>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    Narrate part-to-whole relationships, charts, maps, and lab setups aloud instead of relying solely on a visual model. Teaching students to &ldquo;talk themselves through&rdquo; multi-step visual tasks lets verbal reasoning anchor spatial problem-solving, while focusing on one or two priority goals at a time prevents cognitive overload.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup>
                  </p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
                <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]"></div>
                <div className="w-10 h-10 rounded-lg bg-[#2abcd4] text-[#0c264d] flex items-center justify-center shrink-0 shadow-sm mt-0.5">
                  <Calculator className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
                </div>
                <div className="pr-2 flex-1 min-w-0">
                  <h3 className="text-[#0c264d] font-bold text-base mb-1">
                    Structured Mathematics Support
                  </h3>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    Use wide-grid graph paper or vertical column guides so place values stay aligned during multi-step calculations.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup> Pair geometric and fraction concepts with clear spoken rules, written formula checklists, and reduced hand-drawing requirements.
                  </p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
                <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
                <div className="w-10 h-10 rounded-lg bg-[#0c264d] text-[#2abcd4] flex items-center justify-center shrink-0 shadow-sm mt-0.5">
                  <BookOpen className="w-5 h-5 text-[#2abcd4]" color="#2abcd4" strokeWidth={2.25} />
                </div>
                <div className="pr-2 flex-1 min-w-0">
                  <h3 className="text-[#0c264d] font-bold text-base mb-1">
                    Reading Comprehension &amp; Structured Writing
                  </h3>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    When word decoding is strong but drawing inferences or synthesizing overarching themes is harder, teach explicit main-idea questioning routines and pair graphic novels or illustrated texts with verbal scene descriptions. Provide numbered linear outlines—rather than sprawling spatial mind maps—to help organize essays cleanly.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* SECTION 2: ACCOMMODATIONS & ASSISTIVE TECH (Navy Card + Preserved Oversized Graphic + Icon-Free 3D Accent Cards) */}
          <section className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              Accommodations &amp; Assistive Tech
            </h2>

            <ImageWithFallback
              src="/images/nvld/nvld-support-tech.webp"
              alt="Diagram showcasing classroom accommodations, writing technology, and digital organization supports"
              className="block mx-auto w-full max-w-2xl h-auto mb-6 rounded-lg shadow-sm border border-[#0c264d]"
            />

            <p className="text-sm text-slate-700 leading-relaxed text-center mb-8 max-w-3xl mx-auto">
              Reducing unnecessary visual clutter, handwriting fatigue, and physical disorganization lets students demonstrate what they truly know. Whether written into an IEP or a Section 504 Plan, practical classroom adjustments and assistive technology should be reviewed regularly as spatial demands grow across grades.
            </p>

            {/* Wide Horizontal Icon-Free 3D Accent Cards (Strict Navy Outer Card Rule — Zero Inner Icons/Dots) */}
            <div className="max-w-5xl mx-auto space-y-4">
              <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]"></div>
                <div className="pl-2">
                  <h3 className="text-[#0c264d] font-bold text-base mb-2 border-b border-gray-100 pb-1">
                    Classroom Layout &amp; Reduced Visual Overload
                  </h3>
                  <ul className="list-disc ml-5 text-xs text-slate-700 space-y-1.5 leading-relaxed">
                    <li>Provide printed teacher notes or slide decks ahead of time to minimize rapid copying from a distant whiteboard.</li>
                    <li>Use uncluttered, consistently formatted worksheets with generous white space and clear numbered prompts instead of crowded multi-column pages.</li>
                    <li>Allow extended time on exams, preferential seating near verbal instruction, and verbal previews before room or schedule changes.</li>
                  </ul>
                </div>
              </div>

              <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
                <div className="pl-2">
                  <h3 className="text-[#0c264d] font-bold text-base mb-2 border-b border-gray-100 pb-1">
                    Keyboarding &amp; Speech-to-Text Tools
                  </h3>
                  <ul className="list-disc ml-5 text-xs text-slate-700 space-y-1.5 leading-relaxed">
                    <li>Permit laptops, tablets, or word processors for extended writing assignments so graphomotor effort does not limit written expression.</li>
                    <li>Introduce speech-to-text dictation software and audio note-taking apps so students can capture nuanced spoken ideas quickly without losing track of spelling or spacing.</li>
                    <li>Pair math work with digital equation editors or approved calculators once conceptual steps are understood.</li>
                  </ul>
                </div>
              </div>

              <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]"></div>
                <div className="pl-2">
                  <h3 className="text-[#0c264d] font-bold text-base mb-2 border-b border-gray-100 pb-1">
                    External Organization &amp; Spatial Templates
                  </h3>
                  <ul className="list-disc ml-5 text-xs text-slate-700 space-y-1.5 leading-relaxed">
                    <li>Replace open-ended paper planners with digital calendars, automated reminders, and digital clocks or timers.</li>
                    <li>Use labeled desk maps, color-coded binder dividers, and locker layout templates so students do not have to solve physical storage spatially from scratch every day.</li>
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
                <p>1. Rourke, B. P., &amp; Conway, J. A. (1997). Disabilities of arithmetic and mathematical reasoning: Perspectives from neurology and neuropsychology. <i>Journal of Learning Disabilities</i>.</p>
                <p>2. Cornoldi, C., Mammarella, I. C., &amp; Fine, J. G. (2016). <i>Nonverbal learning disabilities</i>. Guilford Press.</p>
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
                <li>Mammarella, I. C., Cardillo, R., &amp; Broitman, J. (2021). <i>Understanding nonverbal learning disability: A guide to symptoms, management and treatment</i>. Routledge.</li>
                <li>Tanguay, P. B. (2002). <i>Nonverbal learning disabilities at school: Educating students with NLD, Asperger syndrome, and related conditions</i>. Jessica Kingsley Publishers.</li>
                <li>Thompson, S. (1997). <i>The source for nonverbal learning disorders</i>. LinguiSystems.</li>
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* ============================================================ */}
      {/* TAB 2: THERAPIES & SOCIAL (2-Color: Navy + Gold)             */}
      {/* ============================================================ */}
      {activeTab === 'therapies' && (
        <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-500">
          {/* SECTION 1: OCCUPATIONAL THERAPY & MOTOR SUPPORT (Navy Card + Centered w-96 Graphic + Icon-Free Broadsheet Monograph Ledger) */}
          <section className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              Occupational Therapy &amp; Motor Support
            </h2>

            <ImageWithFallback
              src="/images/nvld/nvld-support-therapy.webp"
              alt="Occupational therapy session supporting fine-motor coordination and spatial body awareness"
              className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#0c264d]"
            />

            <p className="text-sm text-slate-700 leading-relaxed text-center mb-8 max-w-3xl mx-auto">
              Because visual-spatial processing guides how the eyes and hands navigate physical space, occupational therapy (OT) is one of the most practical early supports for building everyday motor confidence, reducing physical fatigue, and introducing assistive tools when needed.
            </p>

            {/* Icon-Free Broadsheet Monograph 2-Column Hairline Ledger (Strict Navy Outer Card Rule — Zero Inner Icons/Dots) */}
            <div className="max-w-5xl mx-auto bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
              <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-gray-200">
                <div className="p-6 border-t-2 border-[#0c264d] min-w-0">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-4 pb-2 border-b border-gray-100">
                    <h3 className="text-[#0c264d] font-bold text-base">
                      Fine Motor &amp; Handwriting Stamina
                    </h3>
                    <span className="bg-[#0c264d] text-[#ffd166] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                      Hand Skills
                    </span>
                  </div>
                  <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed">
                    <li>Builds finger dexterity for everyday fasteners such as zippers, buttons, shoelaces, scissors, and utensils through explicit verbal cueing.</li>
                    <li>Matches ergonomic grips and lined-paper guides—or recommends timely transitions to touch-typing—when handwriting pain or slowness interferes with learning.</li>
                  </ul>
                </div>

                <div className="p-6 border-t-2 border-[#ffd166] min-w-0">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-4 pb-2 border-b border-gray-100">
                    <h3 className="text-[#0c264d] font-bold text-base">
                      Gross Motor &amp; Spatial Orientation
                    </h3>
                    <span className="bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                      Body Awareness
                    </span>
                  </div>
                  <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed">
                    <li>Targets core stability, bilateral coordination, and body-in-space awareness for navigating crowded hallways, stairs, and playgrounds safely.</li>
                    <li>Supports low-pressure physical activities with predictable rhythms—such as swimming, walking, martial arts forms, or individual fitness—alongside or instead of fast-paced ball sports.</li>
                  </ul>
                </div>
              </div>

              <div className="p-5 bg-[#f4f4f4]/70 border-t border-gray-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="min-w-0">
                  <h3 className="text-[#0c264d] font-bold text-sm mb-1">
                    Practical Goal Setting &amp; Access
                  </h3>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    Effective OT balances direct skill building with real-world workarounds—and advocates for the 2025 DVSD consensus criteria note that formal DSM recognition could significantly expand insurance reimbursement and school access for occupational therapy and evaluations.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup>
                  </p>
                </div>
                <span className="bg-[#0c264d] text-[#ffd166] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0 self-start sm:self-center">
                  Care Access
                </span>
              </div>
            </div>
          </section>

          {/* SECTION 2: SOCIAL & PSYCHOLOGICAL SUPPORT (Gold Card + Preserved Oversized Graphic + 2x2 Architectural Bento) */}
          <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              Social &amp; Psychological Support
            </h2>

            <ImageWithFallback
              src="/images/nvld/nvld-support-social.webp"
              alt="Diagram illustrating explicit social-cue coaching, pragmatic language, adapted CBT, and transition preparation"
              className="block mx-auto w-full max-w-2xl h-auto mb-6 rounded-lg shadow-sm border border-[#ffd166]"
            />

            <p className="text-sm text-slate-700 leading-relaxed text-center mb-8 max-w-3xl mx-auto">
              When subtle nonverbal cues are easy to miss visually, social understanding thrives on direct, respectful explanation rather than unspoken guesswork. Equally important is adapting mental health therapy itself so visual-spatial barriers do not quietly undermine anxiety or emotional support.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup>
            </p>

            {/* Architectural Bento (Even 2x2 Grid with #f4f4f4 Top Header Drawers & 12px+ Pills) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-5xl mx-auto">
              {/* Tile 1: Structured Social Groups */}
              <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex flex-col">
                <div className="bg-[#f4f4f4] px-5 py-3.5 border-b border-gray-200 flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-[#0c264d] font-bold text-base">Structured Social Coaching</h3>
                  <span className="bg-[#0c264d] text-[#ffd166] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                    Peer Skills
                  </span>
                </div>
                <div className="p-5 flex-1">
                  <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed">
                    <li>Practices decoding facial expressions, posture shifts, personal-space boundaries, and group entry cues in explicit, logical terms.</li>
                    <li>Clinical reviews emphasize pairing group practice with individualized, real-world coaching—and debriefing confusing peer moments without blame.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup></li>
                  </ul>
                </div>
              </div>

              {/* Tile 2: Pragmatic Language Therapy */}
              <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex flex-col">
                <div className="bg-[#f4f4f4] px-5 py-3.5 border-b border-gray-200 flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-[#0c264d] font-bold text-base">Pragmatic Language</h3>
                  <span className="bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                    Communication
                  </span>
                </div>
                <div className="p-5 flex-1">
                  <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed">
                    <li>Speech-language therapy supports conversational pacing, turn-taking cues, and reading vocal tone alongside literal spoken meaning.</li>
                    <li>Demystifies idioms, dry humor, sarcasm, and indirect hints while affirming a preference for clear, direct dialogue.</li>
                  </ul>
                </div>
              </div>

              {/* Tile 3: Adapted Mental Health & CBT */}
              <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex flex-col">
                <div className="bg-[#f4f4f4] px-5 py-3.5 border-b border-gray-200 flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-[#0c264d] font-bold text-base">Adapted Mental Health &amp; CBT</h3>
                  <span className="bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                    Anxiety Care
                  </span>
                </div>
                <div className="p-5 flex-1">
                  <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed">
                    <li>Addresses elevated anxiety and stress linked to unpredictable visual or social environments—an association highlighted in 2025 clinical profile research.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup></li>
                    <li>Recent 2025–2026 DVSD clinical guidance stresses adapting standard CBT or relaxation protocols that depend heavily on mental visualization, leaning instead on verbal reframing, written scripts, and concrete sensory grounding.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup></li>
                  </ul>
                </div>
              </div>

              {/* Tile 4: Novelty & Transition Previews */}
              <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex flex-col">
                <div className="bg-[#f4f4f4] px-5 py-3.5 border-b border-gray-200 flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-[#0c264d] font-bold text-base">Transition &amp; Novelty Support</h3>
                  <span className="bg-[#0c264d] text-[#ffd166] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                    Predictability
                  </span>
                </div>
                <div className="p-5 flex-1">
                  <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed">
                    <li>Walk through unfamiliar environments, schedule shifts, or new social settings verbally in advance to lower novelty-driven stress.</li>
                    <li>Agree on a simple break or exit signal ahead of time so frustration can be paused calmly before escalation.</li>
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
                <p>1. Cornoldi, C., Mammarella, I. C., &amp; Fine, J. G. (2016). <i>Nonverbal learning disabilities</i>. Guilford Press.</p>
                <p>2. Fisher, P. W., Litwin, H. D., Riddle, M. A., &amp; Margolis, A. E. (2025). Report of a Work Group on Nonverbal Learning Disability: Consensus criteria for Developmental Visual-Spatial Disorder, a reconceptualization of Nonverbal Learning Disability for DSM consideration. <i>Journal of the American Academy of Child &amp; Adolescent Psychiatry</i>.</p>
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
                <li>Mammarella, I. C., Cardillo, R., &amp; Broitman, J. (2021). <i>Understanding nonverbal learning disability: A guide to symptoms, management and treatment</i>. Routledge.</li>
                <li>Semrud-Clikeman, M. (2007). <i>Social competence in children</i>. Springer.</li>
                <li>Tanguay, P. B. (2002). <i>Nonverbal learning disabilities at school: Educating students with NLD, Asperger syndrome, and related conditions</i>. Jessica Kingsley Publishers.</li>
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* ============================================================ */}
      {/* TAB 3: LIFE SKILLS & STRENGTHS (2-Color: Gold + Canva Slate) */}
      {/* ============================================================ */}
      {activeTab === 'lifestyle' && (
        <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-500">
          {/* SECTION 1: DAILY LIVING & SAFETY SKILLS (Gold Card + Centered w-96 Graphic + Split-Rail Dossier 4 / 8 Layout) */}
          <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              Daily Living &amp; Safety Skills
            </h2>

            <ImageWithFallback
              src="/images/nvld/nvld-support-daily.webp"
              alt="Written routine checklists, labeled home spaces, and audio GPS navigation tools"
              className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#ffd166]"
            />

            <p className="text-sm text-slate-700 leading-relaxed text-center mb-8 max-w-3xl mx-auto">
              NVLD is a lifelong neurodevelopmental profile—not something a child outgrows—yet targeted systems make everyday independence thoroughly achievable. Everyday spatial routines that others pick up silently by watching become much easier when translated into written steps, verbal landmarks, and reliable digital tools.
            </p>

            {/* Split-Rail Dossier (4 / 8 Layout — Zero Orphan Tiles) */}
            <div className="max-w-5xl mx-auto space-y-4">
              {/* Row 1: Home & Self-Care Routines */}
              <div className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-gray-200">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#576d8e]"></div>
                <div className="lg:col-span-4 min-w-0 bg-[#f4f4f4]/70 p-5 pl-6 flex flex-col justify-center gap-2">
                  <span className="bg-[#576d8e] text-[#ffd166] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0 self-start">
                    Home &amp; Self-Care
                  </span>
                  <h3 className="text-[#0c264d] font-bold text-base">
                    Explicit Routines &amp; Clutter-Free Zones
                  </h3>
                </div>
                <div className="lg:col-span-8 min-w-0 p-5 flex items-center">
                  <ul className="list-disc ml-5 text-xs text-slate-700 space-y-1.5 leading-relaxed">
                    <li>Break multi-step tasks—such as making a bed, packing a backpack, laundry, or morning hygiene—into numbered written checklists rather than assuming visual imitation will stick.</li>
                    <li>Assign fixed, labeled &ldquo;launch pads&rdquo; for keys, phones, bags, and shoes, and favor digital time displays over analog clocks to cut daily spatial friction.</li>
                  </ul>
                </div>
              </div>

              {/* Row 2: Navigation & Driving */}
              <div className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-gray-200">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
                <div className="lg:col-span-4 min-w-0 bg-[#f4f4f4]/70 p-5 pl-6 flex flex-col justify-center gap-2">
                  <span className="bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0 self-start">
                    Wayfinding
                  </span>
                  <h3 className="text-[#0c264d] font-bold text-base">
                    Navigation, Transit &amp; Driving
                  </h3>
                </div>
                <div className="lg:col-span-8 min-w-0 p-5 flex items-center">
                  <ul className="list-disc ml-5 text-xs text-slate-700 space-y-1.5 leading-relaxed">
                    <li>Use spoken turn-by-turn GPS apps, written landmark cues, and unhurried practice walks before navigating a new school, campus, or workplace.</li>
                    <li>When teens or adults choose to learn to drive, pace lessons gradually with patient instructors, clear verbal distance rules, and driver-assist mirrors or backup cameras—while normalizing public transit or rideshare options when preferred.</li>
                  </ul>
                </div>
              </div>

              {/* Row 3: Personal & Online Safety */}
              <div className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-gray-200">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#576d8e]"></div>
                <div className="lg:col-span-4 min-w-0 bg-[#f4f4f4]/70 p-5 pl-6 flex flex-col justify-center gap-2">
                  <span className="bg-[#576d8e] text-[#ffd166] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0 self-start">
                    Safety
                  </span>
                  <h3 className="text-[#0c264d] font-bold text-base">
                    Explicit Social &amp; Digital Boundaries
                  </h3>
                </div>
                <div className="lg:col-span-8 min-w-0 p-5 flex items-center">
                  <ul className="list-disc ml-5 text-xs text-slate-700 space-y-1.5 leading-relaxed">
                    <li>Teach clear, concrete rules for recognizing manipulation, scams, or unsafe boundary-pushing in person and online so literal trust is never exploited.</li>
                    <li>Maintain a trusted sounding board—a mentor, family member, or close friend—to talk through ambiguous messages or high-stakes decisions.</li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* SECTION 2: LEVERAGING STRENGTHS & WORKPLACE SUCCESS (Canva Slate Card + Preserved Oversized Graphic + Smaller Double-Ring Feature Blocks) */}
          <section className="bg-[#576d8e]/15 border-2 border-[#576d8e] rounded-xl p-6 shadow-sm flow-root">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              Leveraging Strengths &amp; Workplace Success
            </h2>

            <ImageWithFallback
              src="/images/nvld/nvld-support-strengths.webp"
              alt="Diagram highlighting verbal careers, creative expression, self-advocacy, and practical workplace scaffolds"
              className="block mx-auto w-full max-w-2xl h-auto mb-6 rounded-lg shadow-sm border border-[#576d8e]"
            />

            <p className="text-sm text-slate-700 leading-relaxed text-center mb-8 max-w-3xl mx-auto">
              Modern clinical guidance emphasizes building self-understanding and leaning into core strengths rather than trying to force a visual-spatial mind to work like everyone else&rsquo;s.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup> With smart accommodations and language-centered environments, teens and adults with NVLD build deeply fulfilling lives and careers.
            </p>

            {/* Wide Horizontal Feature Blocks (Alternating Standard Slate + Inverted Gold Double-Ring Badges) */}
            <div className="max-w-5xl mx-auto space-y-4">
              <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
                <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#576d8e]"></div>
                <div className="w-10 h-10 rounded-full bg-[#576d8e] text-[#ffd166] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166] mt-0.5">
                  <Briefcase className="w-5 h-5 text-[#ffd166]" color="#ffd166" strokeWidth={2.25} />
                </div>
                <div className="pr-2 flex-1 min-w-0">
                  <h3 className="text-[#0c264d] font-bold text-base mb-1">
                    Language-Rich &amp; Analytical Careers
                  </h3>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    Fields that reward deep vocabulary, verbal memory, structured research, and clear writing—such as law, journalism, policy, history, library science, counseling, education, editing, or broadcasting—allow verbal-reasoning strengths to lead.
                  </p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
                <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
                <div className="w-10 h-10 rounded-full bg-[#ffd166] text-[#0c264d] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#576d8e] mt-0.5">
                  <Lightbulb className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
                </div>
                <div className="pr-2 flex-1 min-w-0">
                  <h3 className="text-[#0c264d] font-bold text-base mb-1">
                    Creative Arts &amp; Storytelling
                  </h3>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    Creative writing, podcasting, voice acting, theater dialogue, debate, and music appreciation offer expressive outlets where rich phrasing and auditory detail shine without heavy visual-construction demands.
                  </p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
                <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#576d8e]"></div>
                <div className="w-10 h-10 rounded-full bg-[#576d8e] text-[#ffd166] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166] mt-0.5">
                  <Mic className="w-5 h-5 text-[#ffd166]" color="#ffd166" strokeWidth={2.25} />
                </div>
                <div className="pr-2 flex-1 min-w-0">
                  <h3 className="text-[#0c264d] font-bold text-base mb-1">
                    Confident Self-Advocacy
                  </h3>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    Practicing concise scripts helps students and adults explain their learning style clearly to professors, HR teams, or managers—for example, asking for written follow-up instructions, direct feedback, or verbalized chart summaries.
                  </p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
                <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
                <div className="w-10 h-10 rounded-full bg-[#ffd166] text-[#0c264d] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#576d8e] mt-0.5">
                  <FolderKanban className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
                </div>
                <div className="pr-2 flex-1 min-w-0">
                  <h3 className="text-[#0c264d] font-bold text-base mb-1">
                    Practical Workplace Scaffolds
                  </h3>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    Simple workplace adjustments—such as color-coded folders and labels, breaking large projects into smaller written milestones, pairing with an onboarding mentor, and using calculators or task-tracking software—turn everyday workflow friction into dependable performance.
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
                <p>1. Cornoldi, C., Mammarella, I. C., &amp; Fine, J. G. (2016). <i>Nonverbal learning disabilities</i>. Guilford Press.</p>
              </div>
            </div>

            {/* BACKGROUND SOURCES: CYAN (No Volume, Issue, Article ID, or Page Numbers) */}
            <div>
              <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
                Background Sources
              </h4>
              <ul className="list-none text-xs space-y-3 text-slate-600 leading-relaxed p-0 m-0" style={{ textIndent: 0 }}>
                <li>Child Mind Institute. (2026). <i>A new take on nonverbal learning disorder (NVLD)</i>.</li>
                <li>Mammarella, I. C., Cardillo, R., &amp; Broitman, J. (2021). <i>Understanding nonverbal learning disability: A guide to symptoms, management and treatment</i>. Routledge.</li>
                <li>Rourke, B. P. (1989). <i>Nonverbal learning disabilities: The syndrome and the model</i>. Guilford Press.</li>
                <li>Tanguay, P. B. (2002). <i>Nonverbal learning disabilities at school: Educating students with NLD, Asperger syndrome, and related conditions</i>. Jessica Kingsley Publishers.</li>
              </ul>
            </div>
          </div>
        </div>
      )}
    </article>
  );
}