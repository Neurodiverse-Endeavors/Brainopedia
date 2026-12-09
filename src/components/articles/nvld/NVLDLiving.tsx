import { useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ImageWithFallback } from '../../figma/ImageWithFallback';
import { MapPin, Activity, Home, Lightbulb, MessageSquare, CheckCircle } from 'lucide-react';

interface NVLDLivingProps {
  setCurrentArticle?: (article: string) => void;
  initialTab?: string;
}

export function NVLDLiving({ setCurrentArticle, initialTab }: NVLDLivingProps) {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeTab = searchParams.get('tab') || initialTab || 'daily';

  const handleTabChange = (newTab: string) => {
    setSearchParams({ tab: newTab });
  };

  useEffect(() => {
    if (initialTab) {
      handleTabChange(initialTab);
    }
  }, [initialTab]);

  const tabs = [
    { id: 'daily', label: 'Daily Life & Relationships' },
    { id: 'career', label: 'Education & Career' },
    { id: 'wellbeing', label: 'Well-being & Advocacy' },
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
          Living with NVLD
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
      {/* TAB 1: DAILY LIFE & RELATIONSHIPS (2-Color: Cyan + Navy)     */}
      {/* ============================================================ */}
      {activeTab === 'daily' && (
        <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-500">
          {/* SECTION 1: NAVIGATING DAILY CHALLENGES (Cyan Card + Centered w-96 Graphic + Wide Horizontal Rounded-Square Badges) */}
          <section className="bg-[#2abcd4]/20 border-2 border-[#2abcd4] rounded-xl p-6 shadow-sm flow-root">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              Navigating Daily Challenges
            </h2>

            <ImageWithFallback
              src="/images/nvld/nvld-living-daily.webp"
              alt="Person using spoken GPS navigation, digital clocks, and written checklists to organize daily routines"
              className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#2abcd4]"
            />

            <p className="text-sm text-slate-700 leading-relaxed text-center mb-8 max-w-3xl mx-auto">
              Living with Nonverbal Learning Disability—reconceptualized in 2025 consensus criteria as Developmental Visual-Spatial Disorder (DVSD)—means everyday tasks involving spatial mapping, self-orientation, or visual estimation often take conscious effort.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup> Translating visual routines into clear verbal steps, digital tools, and predictable environments makes independent daily living highly achievable.
            </p>

            {/* Wide Horizontal Feature Blocks (Standard Navy + Inverted Twin Cyan Rounded-Square Badges) */}
            <div className="max-w-5xl mx-auto space-y-4">
              <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
                <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
                <div className="w-10 h-10 rounded-lg bg-[#0c264d] text-[#2abcd4] flex items-center justify-center shrink-0 shadow-sm mt-0.5">
                  <MapPin className="w-5 h-5 text-[#2abcd4]" color="#2abcd4" strokeWidth={2.25} />
                </div>
                <div className="pr-2 flex-1 min-w-0">
                  <h3 className="text-[#0c264d] font-bold text-base mb-1">
                    Navigation &amp; Transportation
                  </h3>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    Losing directional bearings in unfamiliar neighborhoods, campuses, or parking structures is common. Many teens and adults lean on spoken turn-by-turn GPS apps, memorized verbal landmarks, pre-planned transit schedules, or rideshare options—and when choosing to drive, often benefit from patient instruction and camera-assisted parking tools.
                  </p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
                <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]"></div>
                <div className="w-10 h-10 rounded-lg bg-[#2abcd4] text-[#0c264d] flex items-center justify-center shrink-0 shadow-sm mt-0.5">
                  <Activity className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
                </div>
                <div className="pr-2 flex-1 min-w-0">
                  <h3 className="text-[#0c264d] font-bold text-base mb-1">
                    Movement &amp; Everyday Motor Tasks
                  </h3>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    Fine-motor precision and quick spatial clearance (such as chopping produce, wrapping packages, or tracking fast-moving balls) can feel tiring. Low-pressure, rhythmic movement—such as walking, swimming, stationary cycling, or guided fitness classes—supports health and enjoyment without competitive spatial strain.
                  </p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
                <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
                <div className="w-10 h-10 rounded-lg bg-[#0c264d] text-[#2abcd4] flex items-center justify-center shrink-0 shadow-sm mt-0.5">
                  <Home className="w-5 h-5 text-[#2abcd4]" color="#2abcd4" strokeWidth={2.25} />
                </div>
                <div className="pr-2 flex-1 min-w-0">
                  <h3 className="text-[#0c264d] font-bold text-base mb-1">
                    Independent Living Systems
                  </h3>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    Managing a household runs more smoothly when spatial memory is externalized: following numbered written recipes, keeping labeled storage zones for everyday items, relying on digital clocks and calendar reminders over analog displays, and using automated budgeting apps to track recurring bills.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* SECTION 2: RELATIONSHIPS & SOCIAL LIFE (Navy Card + Preserved Oversized Graphic + Icon-Free 3D Accent Cards) */}
          <section className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              Relationships &amp; Social Life
            </h2>

            <ImageWithFallback
              src="/images/nvld/nvld-living-relationships.webp"
              alt="Diagram highlighting direct verbal communication across friendships, romantic partnerships, and family life"
              className="block mx-auto w-full max-w-2xl h-auto mb-6 rounded-lg shadow-sm border border-[#0c264d]"
            />

            <p className="text-sm text-slate-700 leading-relaxed text-center mb-8 max-w-3xl mx-auto">
              Under the 2025 DVSD consensus framework, social misunderstandings typically stem from missing fleeting visual-spatial cues—such as subtle facial expressions, posture shifts, or personal-space boundaries—rather than a lack of desire for connection.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup> Relationships flourish when people replace guesswork with direct, warm verbal communication.
            </p>

            {/* Wide Horizontal Icon-Free 3D Accent Cards (Strict Navy Outer Card Rule — Zero Inner Icons/Dots) */}
            <div className="max-w-5xl mx-auto space-y-4">
              <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]"></div>
                <div className="pl-2">
                  <h3 className="text-[#0c264d] font-bold text-base mb-2 border-b border-gray-100 pb-1">
                    Friendships &amp; Shared-Interest Communities
                  </h3>
                  <ul className="list-disc ml-5 text-xs text-slate-700 space-y-1.5 leading-relaxed">
                    <li>
                      <strong className="text-[#0c264d]">Depth over crowd size:</strong> Cultivating a few close friendships built on honesty and clear conversation is often far more rewarding than navigating noisy, unstructured group gatherings.
                    </li>
                    <li>
                      <strong className="text-[#0c264d]">Verbal-friendly hobbies:</strong> Book clubs, trivia nights, podcast groups, writing circles, tabletop roleplaying, and volunteer advocacy create natural structure where rich verbal curiosity shines.
                    </li>
                  </ul>
                </div>
              </div>

              <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
                <div className="pl-2">
                  <h3 className="text-[#0c264d] font-bold text-base mb-2 border-b border-gray-100 pb-1">
                    Romantic Partnerships
                  </h3>
                  <ul className="list-disc ml-5 text-xs text-slate-700 space-y-1.5 leading-relaxed">
                    <li>
                      <strong className="text-[#0c264d]">Saying expectations aloud:</strong> Healthy partnerships thrive when both people state feelings and needs explicitly instead of relying on silent hints, sarcasm, or &ldquo;reading the room.&rdquo;
                    </li>
                    <li>
                      <strong className="text-[#0c264d]">Dividing strengths fairly:</strong> Open conversations about spatial tasks (such as furniture assembly, packing, or route navigation) let partners divide household roles collaboratively without resentment.
                    </li>
                  </ul>
                </div>
              </div>

              <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]"></div>
                <div className="pl-2">
                  <h3 className="text-[#0c264d] font-bold text-base mb-2 border-b border-gray-100 pb-1">
                    Family Dynamics
                  </h3>
                  <ul className="list-disc ml-5 text-xs text-slate-700 space-y-1.5 leading-relaxed">
                    <li>
                      <strong className="text-[#0c264d]">Shared understanding:</strong> Helping relatives understand how visual-spatial processing differs from motivation or intelligence shifts family interactions from frustration to practical teamwork.
                    </li>
                    <li>
                      <strong className="text-[#0c264d]">Asking clearly for support:</strong> Giving verbal heads-ups before schedule changes or asking directly for a second pair of hands during spatially demanding chores keeps everyday stress low.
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
                <p>1. Fisher, P. W., Litwin, H. D., Riddle, M. A., &amp; Margolis, A. E. (2025). Report of a Work Group on Nonverbal Learning Disability: Consensus criteria for Developmental Visual-Spatial Disorder, a reconceptualization of Nonverbal Learning Disability for DSM consideration. <i>Journal of the American Academy of Child &amp; Adolescent Psychiatry</i>.</p>
              </div>
            </div>

            {/* BACKGROUND SOURCES: CYAN (No Volume, Issue, Article ID, or Page Numbers) */}
            <div>
              <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
                Background Sources
              </h4>
              <ul className="list-none text-xs space-y-3 text-slate-600 leading-relaxed p-0 m-0" style={{ textIndent: 0 }}>
                <li>Child Mind Institute. (2026). <i>Signs of NVLD at different ages</i>.</li>
                <li>Mammarella, I. C., Cardillo, R., &amp; Broitman, J. (2021). <i>Understanding nonverbal learning disability: A guide to symptoms, management and treatment</i>. Routledge.</li>
                <li>Rourke, B. P. (1989). <i>Nonverbal learning disabilities: The syndrome and the model</i>. Guilford Press.</li>
                <li>Semrud-Clikeman, M. (2007). <i>Social competence in children</i>. Springer.</li>
                <li>Tanguay, P. B. (2002). <i>Nonverbal learning disabilities at school: Educating students with NLD, Asperger syndrome, and related conditions</i>. Jessica Kingsley Publishers.</li>
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* ============================================================ */}
      {/* TAB 2: EDUCATION & CAREER (2-Color: Navy + Gold)             */}
      {/* ============================================================ */}
      {activeTab === 'career' && (
        <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-500">
          {/* SECTION 1: THE EDUCATION JOURNEY (Navy Card + Centered w-96 Graphic + Icon-Free Broadsheet Monograph Ledger) */}
          <section className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              The Education Journey
            </h2>

            <ImageWithFallback
              src="/images/nvld/nvld-living-education.webp"
              alt="Student navigating middle school through higher education with verbal strengths and tailored accommodations"
              className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#0c264d]"
            />

            <p className="text-sm text-slate-700 leading-relaxed text-center mb-8 max-w-3xl mx-auto">
              North American population estimates suggest roughly 3% to 4% of youth meet NVLD criteria,<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup> and 2025 profile research confirmed that students show distinct patterns across mathematics, reading comprehension, and attention.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup> Many learners experience a bumpy middle-school transition before gaining momentum in high school and college once coursework can align with their verbal strengths.
            </p>

            {/* Icon-Free Broadsheet Monograph 2-Column Hairline Ledger (Strict Navy Outer Card Rule — Zero Inner Icons/Dots) */}
            <div className="max-w-5xl mx-auto bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
              <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-gray-200">
                <div className="p-6 border-t-2 border-[#0c264d] min-w-0">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-4 pb-2 border-b border-gray-100">
                    <h3 className="text-[#0c264d] font-bold text-base">
                      Primary &amp; Secondary School
                    </h3>
                    <span className="bg-[#0c264d] text-[#ffd166] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                      K–12 Years
                    </span>
                  </div>
                  <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed">
                    <li>
                      <strong className="text-[#0c264d]">Middle school inflection point:</strong> Multi-classroom locker transitions, geometry, lab setups, and subtler peer norms often make visual-spatial needs newly visible.
                    </li>
                    <li>
                      <strong className="text-[#0c264d]">High school momentum:</strong> Pairing IEP or Section 504 accommodations (printed notes, graph paper, typing, extended time) with language-rich electives helps students regain academic confidence.
                    </li>
                  </ul>
                </div>

                <div className="p-6 border-t-2 border-[#ffd166] min-w-0">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-4 pb-2 border-b border-gray-100">
                    <h3 className="text-[#0c264d] font-bold text-base">
                      Higher Education &amp; Training
                    </h3>
                    <span className="bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                      College &amp; Trade
                    </span>
                  </div>
                  <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed">
                    <li>
                      <strong className="text-[#0c264d]">Strategic course selection:</strong> Greater control over majors and seminars lets students lean into reading, writing, debate, research, and discussion-heavy fields while balancing visual-spatial prerequisites carefully.
                    </li>
                    <li>
                      <strong className="text-[#0c264d]">Campus disability services:</strong> Registering an updated evaluation early unlocks note-taking audio tools, digital texts, distraction-reduced testing, and campus orientation walk-throughs before classes begin.
                    </li>
                  </ul>
                </div>
              </div>

              <div className="p-5 bg-[#f4f4f4]/70 border-t border-gray-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="min-w-0">
                  <h3 className="text-[#0c264d] font-bold text-sm mb-1">
                    Tailoring Support to Individual Profiles
                  </h3>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    Because 2025 clinical data showed that reading comprehension, math skills, and attention vary meaningfully across NVLD subgroups, academic plans work best when customized to a student&rsquo;s actual testing and classroom patterns rather than stereotypes.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup>
                  </p>
                </div>
                <span className="bg-[#0c264d] text-[#ffd166] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0 self-start sm:self-center">
                  Individualized Fit
                </span>
              </div>
            </div>
          </section>

          {/* SECTION 2: CAREER & EMPLOYMENT (Gold Card + Preserved Oversized Graphic + 2x2 Architectural Bento) */}
          <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              Career &amp; Employment
            </h2>

            <ImageWithFallback
              src="/images/nvld/nvld-living-career.webp"
              alt="Diagram illustrating career pathways, workplace scaffolds, and disclosure choices for adults with NVLD"
              className="block mx-auto w-full max-w-2xl h-auto mb-6 rounded-lg shadow-sm border border-[#ffd166]"
            />

            <p className="text-sm text-slate-700 leading-relaxed text-center mb-8 max-w-3xl mx-auto">
              Adults with NVLD bring strong verbal reasoning, loyalty, factual depth, and clear written or spoken expression to the workplace. Long-term career satisfaction typically centers on environmental fit—choosing roles that reward language and analysis while setting up clean workflows for spatial or organizational demands.
            </p>

            {/* Architectural Bento (Even 2x2 Grid with #f4f4f4 Top Header Drawers & 12px+ Pills) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-5xl mx-auto">
              {/* Tile 1: Suitable Pathways */}
              <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex flex-col">
                <div className="bg-[#f4f4f4] px-5 py-3.5 border-b border-gray-200 flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-[#0c264d] font-bold text-base">Language-Centered Pathways</h3>
                  <span className="bg-[#0c264d] text-[#ffd166] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                    Career Fit
                  </span>
                </div>
                <div className="p-5 flex-1">
                  <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed">
                    <li><strong className="text-[#0c264d]">Writing, media &amp; communications:</strong> Journalism, editing, technical or grant writing, research, and podcasting.</li>
                    <li><strong className="text-[#0c264d]">Law, policy &amp; academia:</strong> Legal research, advocacy, history, library science, and university teaching.</li>
                    <li><strong className="text-[#0c264d]">Human services:</strong> Counseling, speech or educational coaching, and client advocacy built on clear dialogue.</li>
                  </ul>
                </div>
              </div>

              {/* Tile 2: Practical Workplace Support */}
              <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex flex-col">
                <div className="bg-[#f4f4f4] px-5 py-3.5 border-b border-gray-200 flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-[#0c264d] font-bold text-base">Workplace Scaffolds</h3>
                  <span className="bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                    Workflows
                  </span>
                </div>
                <div className="p-5 flex-1">
                  <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed">
                    <li>Request written standard operating procedures and numbered action items rather than uncaptioned flowcharts.</li>
                    <li>Use digital project-management trackers, color-coded folders, and calendar alerts to keep multi-step milestones visible.</li>
                    <li>Ask for a brief verbal summary or text recap following visually dense slide decks and data dashboards.</li>
                  </ul>
                </div>
              </div>

              {/* Tile 3: Disclosure Decisions */}
              <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex flex-col">
                <div className="bg-[#f4f4f4] px-5 py-3.5 border-b border-gray-200 flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-[#0c264d] font-bold text-base">Disclosure Decisions</h3>
                  <span className="bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                    Your Choice
                  </span>
                </div>
                <div className="p-5 flex-1">
                  <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed">
                    <li>Sharing a diagnosis with an employer is optional, though formal accommodations under laws such as the ADA in the U.S. generally require documenting a functional need with HR.</li>
                    <li>Many professionals start by describing work preferences practically—such as &ldquo;I deliver my sharpest work with written briefs and direct feedback&rdquo;—without needing to over-explain.</li>
                  </ul>
                </div>
              </div>

              {/* Tile 4: Onboarding & Mentorship */}
              <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex flex-col">
                <div className="bg-[#f4f4f4] px-5 py-3.5 border-b border-gray-200 flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-[#0c264d] font-bold text-base">Onboarding &amp; Mentorship</h3>
                  <span className="bg-[#0c264d] text-[#ffd166] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                    Transitions
                  </span>
                </div>
                <div className="p-5 flex-1">
                  <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed">
                    <li>New offices, unwritten workplace norms, and novel software layouts create the steepest early friction.</li>
                    <li>Pairing with an onboarding buddy for the first few months and scheduling brief check-ins helps decode office culture early and builds steady independence.</li>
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
                <p>1. Margolis, A. E., Broitman, J., Davis, J. M., Alexander, L., Hamilton, A., Liao, Z., et al. (2020). Estimated prevalence of nonverbal learning disability among North American children and adolescents. <i>JAMA Network Open</i>.</p>
                <p>2. Margolis, A. E., DeRosa, J., Kang, M., Fisher, P. W., Thomas, L., Southwick, C., Broitman, J., Davis, J. M., Nikolaidis, A., &amp; Milham, M. P. (2025). Profiles in nonverbal learning disability, academic skills, and psychiatric diagnoses in children. <i>JAMA Network Open</i>.</p>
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
                <li>Cornoldi, C., Mammarella, I. C., &amp; Fine, J. G. (2016). <i>Nonverbal learning disabilities</i>. Guilford Press.</li>
                <li>Tanguay, P. B. (2002). <i>Nonverbal learning disabilities at school: Educating students with NLD, Asperger syndrome, and related conditions</i>. Jessica Kingsley Publishers.</li>
                <li>Thompson, S. (1997). <i>The source for nonverbal learning disorders</i>. LinguiSystems.</li>
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* ============================================================ */}
      {/* TAB 3: WELL-BEING & ADVOCACY (2-Color: Gold + Canva Slate)   */}
      {/* ============================================================ */}
      {activeTab === 'wellbeing' && (
        <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-500">
          {/* SECTION 1: EMOTIONAL WELL-BEING (Gold Card + Centered w-96 Graphic + Split-Rail Dossier 4 / 8 Layout) */}
          <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              Emotional Well-being
            </h2>

            <ImageWithFallback
              src="/images/nvld/nvld-living-wellbeing.webp"
              alt="Calming editorial graphic representing emotional resilience, adapted therapy, and self-compassion"
              className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#ffd166]"
            />

            <p className="text-sm text-slate-700 leading-relaxed text-center mb-8 max-w-3xl mx-auto">
              Navigating environments that assume effortless spatial intuition and silent social cue-reading can carry a heavy emotional load. Caring for mental health—and finding clinicians who adapt therapy to a visual-spatial profile—is just as vital as school or workplace accommodations.
            </p>

            {/* Split-Rail Dossier (4 / 8 Layout — Zero Orphan Tiles) */}
            <div className="max-w-5xl mx-auto space-y-4">
              {/* Row 1: Anxiety & Emotional Load */}
              <div className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-gray-200">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#576d8e]"></div>
                <div className="lg:col-span-4 min-w-0 bg-[#f4f4f4]/70 p-5 pl-6 flex flex-col justify-center gap-2">
                  <span className="bg-[#576d8e] text-[#ffd166] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0 self-start">
                    Mental Health
                  </span>
                  <h3 className="text-[#0c264d] font-bold text-base">
                    Anxiety &amp; Internalizing Risk
                  </h3>
                </div>
                <div className="lg:col-span-8 min-w-0 p-5 flex items-center">
                  <p className="text-xs text-slate-700 leading-relaxed">
                    A 2025 <i>JAMA Network Open</i> study of 180 youth meeting NVLD criteria found that children with isolated visual-spatial deficits had more than double the odds of a co-occurring anxiety disorder (odds ratio 2.19).<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup> Without affirming understanding, repeated social misreads or unexpected transitions can also raise vulnerability to low mood and burnout during adolescence and adulthood.
                  </p>
                </div>
              </div>

              {/* Row 2: Verbally Adapted Therapy */}
              <div className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-gray-200">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
                <div className="lg:col-span-4 min-w-0 bg-[#f4f4f4]/70 p-5 pl-6 flex flex-col justify-center gap-2">
                  <span className="bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0 self-start">
                    Adapted Care
                  </span>
                  <h3 className="text-[#0c264d] font-bold text-base">
                    Tailoring CBT &amp; Coping Tools
                  </h3>
                </div>
                <div className="lg:col-span-8 min-w-0 p-5 flex items-center">
                  <p className="text-xs text-slate-700 leading-relaxed">
                    Cognitive-behavioral therapy (CBT) aligns well with verbal logic, yet 2025 DVSD consensus guidance highlights an important nuance: standard anxiety exercises that lean on mental visualization (such as &ldquo;picture a calm beach&rdquo;) often need adaptation toward written reframing, verbal grounding scripts, and structured step-by-step problem solving.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup>
                  </p>
                </div>
              </div>

              {/* Row 3: Self-Compassion & Energy Pacing */}
              <div className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-gray-200">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#576d8e]"></div>
                <div className="lg:col-span-4 min-w-0 bg-[#f4f4f4]/70 p-5 pl-6 flex flex-col justify-center gap-2">
                  <span className="bg-[#576d8e] text-[#ffd166] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0 self-start">
                    Resilience
                  </span>
                  <h3 className="text-[#0c264d] font-bold text-base">
                    Self-Compassion &amp; Pacing
                  </h3>
                </div>
                <div className="lg:col-span-8 min-w-0 p-5 flex items-center">
                  <p className="text-xs text-slate-700 leading-relaxed">
                    Reframing spatial fatigue as a real neurological energy cost—not a character flaw—reduces shame. Building recovery breaks after crowded or unfamiliar outings helps protect emotional bandwidth over the long term.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* SECTION 2: SELF-ADVOCACY & SUCCESS (Canva Slate Card + Preserved Oversized Graphic + Alternating Slate/Gold Double-Ring Feature Blocks) */}
          <section className="bg-[#576d8e]/15 border-2 border-[#576d8e] rounded-xl p-6 shadow-sm flow-root">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              Self-Advocacy &amp; Success
            </h2>

            <ImageWithFallback
              src="/images/nvld/nvld-living-advocacy.webp"
              alt="Diagram illustrating self-advocacy scripts, leveraging verbal assets, and thriving with accommodations"
              className="block mx-auto w-full max-w-2xl h-auto mb-6 rounded-lg shadow-sm border border-[#576d8e]"
            />

            <p className="text-sm text-slate-700 leading-relaxed text-center mb-8 max-w-3xl mx-auto">
              Many people with NVLD build deeply fulfilling personal and professional lives. Understanding your cognitive profile, leaning into your verbal and analytical assets, and advocating clearly for practical tools turns everyday barriers into manageable logistics.
            </p>

            {/* Wide Horizontal Feature Blocks (Alternating Standard Slate + Inverted Gold Smaller Double-Ring Badges) */}
            <div className="max-w-5xl mx-auto space-y-4">
              <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
                <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#576d8e]"></div>
                <div className="w-10 h-10 rounded-full bg-[#576d8e] text-[#ffd166] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166] mt-0.5">
                  <Lightbulb className="w-5 h-5 text-[#ffd166]" color="#ffd166" strokeWidth={2.25} />
                </div>
                <div className="pr-2 flex-1 min-w-0">
                  <h3 className="text-[#0c264d] font-bold text-base mb-1">
                    Leverage Your Verbal Assets
                  </h3>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    Rich vocabulary, auditory recall, and structured verbal reasoning are durable strengths. When a visual layout or unspoken dynamic feels foggy, talking through the steps aloud or writing a quick checklist converts a spatial task into a language task you can master.
                  </p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
                <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
                <div className="w-10 h-10 rounded-full bg-[#ffd166] text-[#0c264d] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#576d8e] mt-0.5">
                  <MessageSquare className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
                </div>
                <div className="pr-2 flex-1 min-w-0">
                  <h3 className="text-[#0c264d] font-bold text-base mb-1">
                    Own Your Narrative
                  </h3>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    Use clear, concise scripts to share what helps you thrive—whether asking a professor for captioned slides, requesting written follow-up instructions from a manager, or letting a partner know you appreciate direct words over subtle hints.
                  </p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
                <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#576d8e]"></div>
                <div className="w-10 h-10 rounded-full bg-[#576d8e] text-[#ffd166] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166] mt-0.5">
                  <CheckCircle className="w-5 h-5 text-[#ffd166]" color="#ffd166" strokeWidth={2.25} />
                </div>
                <div className="pr-2 flex-1 min-w-0">
                  <h3 className="text-[#0c264d] font-bold text-base mb-1">
                    Accommodations as Equity &amp; Broader Recognition
                  </h3>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    Accommodations are tools for equity, not shortcuts—they clear away visual-spatial friction so your real abilities come through. Ongoing advocacy for formal DSM recognition of DVSD aims to make these school, healthcare, and workplace supports easier to access across every stage of life.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup>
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
                <p>1. Fisher, P. W., Litwin, H. D., Riddle, M. A., &amp; Margolis, A. E. (2025). Report of a Work Group on Nonverbal Learning Disability: Consensus criteria for Developmental Visual-Spatial Disorder, a reconceptualization of Nonverbal Learning Disability for DSM consideration. <i>Journal of the American Academy of Child &amp; Adolescent Psychiatry</i>.</p>
                <p>2. Margolis, A. E., DeRosa, J., Kang, M., Fisher, P. W., Thomas, L., Southwick, C., Broitman, J., Davis, J. M., Nikolaidis, A., &amp; Milham, M. P. (2025). Profiles in nonverbal learning disability, academic skills, and psychiatric diagnoses in children. <i>JAMA Network Open</i>.</p>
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
                <li>Semrud-Clikeman, M. (2007). <i>Social competence in children</i>. Springer.</li>
              </ul>
            </div>
          </div>
        </div>
      )}
    </article>
  );
}