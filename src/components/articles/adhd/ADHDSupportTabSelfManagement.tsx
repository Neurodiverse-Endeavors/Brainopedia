import { ImageWithFallback } from '../../figma/ImageWithFallback';

interface ADHDSupportTabSelfManagementProps {
  setCurrentArticle?: (article: string) => void;
}

export function ADHDSupportTabSelfManagement({
  setCurrentArticle,
}: ADHDSupportTabSelfManagementProps = {}) {
  return (
    <div className="space-y-8 animate-fadeIn w-full max-w-full min-w-0">
      {/* ==========================================
          SECTION 1: SELF-MANAGEMENT & MOTIVATION (Yellow Outer + Gold #ffd166 & Dark Cyan #0A9DC4 Bars)
      ========================================== */}
      <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
        <p className="text-xs uppercase tracking-wider text-[#0c264d] font-bold text-center mb-1">
          External Scaffolding
        </p>
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Self-Management Strategies and Tools
        </h2>

        <ImageWithFallback
          src="/images/adhd/adhd-tools-organizing-at-work.webp"
          alt="Self-management tools and apps for ADHD"
          className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#ffd166]"
        />

        <div className="max-w-5xl mx-auto space-y-5">
          {/* Card 1: Core Approach (Un-Nested Standalone Card) */}
          <div className="bg-white rounded-xl border border-[#0c264d]/20 shadow-sm overflow-hidden">
            <div className="bg-[#0A9DC4] text-white px-6 py-3 min-h-[46px] flex items-center">
              <span className="block text-sm uppercase tracking-wider font-bold leading-tight">
                External Supports &amp; Routines
              </span>
            </div>
            <div className="p-6">
              <p className="text-sm text-slate-700 leading-relaxed text-left">
                Individuals with ADHD benefit from developing personalized systems and tools to compensate for executive function challenges. Effective self-management involves creating external supports to reduce cognitive load and build consistent routines.
              </p>
            </div>
          </div>

          {/* Card 2: Key Insight (Un-Nested Standalone Card) */}
          <div className="bg-white rounded-xl border border-[#0c264d]/20 shadow-sm overflow-hidden">
            <div className="bg-[#ffd166] text-[#0c264d] border-b border-[#0c264d]/15 px-6 py-3 min-h-[46px] flex items-center">
              <span className="block text-sm uppercase tracking-wider font-bold leading-tight">
                Key Insight
              </span>
            </div>
            <div className="p-6">
              <p className="text-sm text-slate-700 leading-relaxed text-left">
                The goal isn&apos;t to work harder, but to work smarter by building systems that compensate for ADHD-related executive function challenges.
              </p>
            </div>
          </div>

          {/* YouTube Video Embed 1 */}
          <div className="bg-white rounded-xl border border-[#0c264d]/20 shadow-sm max-w-2xl mx-auto w-full overflow-hidden">
            <div className="bg-[#0A9DC4] text-white px-6 py-3 min-h-[46px] flex items-center justify-center">
              <span className="block text-sm uppercase tracking-wider font-bold leading-tight">
                Featured Video
              </span>
            </div>
            <div className="p-6 space-y-4">
              <h3 className="text-[#0c264d] font-bold text-lg text-center font-spartan">
                Finding Motivation with ADHD
              </h3>
              <div className="relative w-full overflow-hidden pt-[56.25%] rounded-lg shadow-inner border border-[#0c264d] border-opacity-10 bg-slate-50">
                <iframe
                  className="absolute top-0 left-0 w-full h-full rounded-lg"
                  src="https://www.youtube.com/embed/OM0Xv0eVGtY?rel=0"
                  title="Video about finding motivation for those with ADHD"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION 2: TIME MANAGEMENT STRATEGIES (Yellow Outer + Gold #ffd166 & Dark Cyan #0A9DC4 Bars)
      ========================================== */}
      <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Time Management Strategies
        </h2>

        <div className="max-w-5xl mx-auto space-y-6">
          {/* 4-Cell Time Management Hairline Sheet (Matched md:h-12 Top Bars, No Numbers) */}
          <div className="bg-white rounded-xl border border-[#0c264d]/20 shadow-sm overflow-hidden">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-[#0c264d]/15">
              <div className="bg-white flex flex-col">
                <div className="bg-[#0A9DC4] text-white px-5 py-2.5 min-h-[46px] md:h-12 flex items-center">
                  <span className="block text-sm uppercase tracking-wider font-bold leading-tight">
                    External Cues
                  </span>
                </div>
                <div className="p-6 space-y-2 flex-1">
                  <h3 className="font-bold text-[#0c264d] text-base">
                    Visual Timers and Alarms
                  </h3>
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    External cues help compensate for difficulty with time perception
                  </p>
                </div>
              </div>

              <div className="bg-white flex flex-col">
                <div className="bg-[#ffd166] text-[#0c264d] border-b border-[#0c264d]/15 px-5 py-2.5 min-h-[46px] md:h-12 flex items-center">
                  <span className="block text-sm uppercase tracking-wider font-bold leading-tight">
                    Scheduling
                  </span>
                </div>
                <div className="p-6 space-y-2 flex-1">
                  <h3 className="font-bold text-[#0c264d] text-base">
                    Time Blocking
                  </h3>
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    Scheduling specific activities in dedicated time slots
                  </p>
                </div>
              </div>

              <div className="bg-white flex flex-col">
                <div className="bg-[#ffd166] text-[#0c264d] border-b border-[#0c264d]/15 px-5 py-2.5 min-h-[46px] md:h-12 flex items-center">
                  <span className="block text-sm uppercase tracking-wider font-bold leading-tight">
                    Focus Sprints
                  </span>
                </div>
                <div className="p-6 space-y-2 flex-1">
                  <h3 className="font-bold text-[#0c264d] text-base">
                    The Pomodoro Technique
                  </h3>
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    Working in focused 25-minute intervals with short breaks
                  </p>
                </div>
              </div>

              <div className="bg-white flex flex-col">
                <div className="bg-[#0A9DC4] text-white px-5 py-2.5 min-h-[46px] md:h-12 flex items-center">
                  <span className="block text-sm uppercase tracking-wider font-bold leading-tight">
                    Task Switching
                  </span>
                </div>
                <div className="p-6 space-y-2 flex-1">
                  <h3 className="font-bold text-[#0c264d] text-base">
                    Transition Warnings
                  </h3>
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    Setting alerts 5-10 minutes before activities change
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* YouTube Video Embed 2 */}
          <div className="bg-white rounded-xl border border-[#0c264d]/20 shadow-sm max-w-2xl mx-auto w-full overflow-hidden">
            <div className="bg-[#ffd166] text-[#0c264d] border-b border-[#0c264d]/15 px-6 py-3 min-h-[46px] flex items-center justify-center">
              <span className="block text-sm uppercase tracking-wider font-bold leading-tight">
                Featured Video
              </span>
            </div>
            <div className="p-6 space-y-4">
              <h3 className="text-[#0c264d] font-bold text-lg text-center font-spartan">
                Time Management for ADHD
              </h3>
              <div className="relative w-full overflow-hidden pt-[56.25%] rounded-lg shadow-inner border border-[#0c264d] border-opacity-10 bg-slate-50">
                <iframe
                  className="absolute top-0 left-0 w-full h-full rounded-lg"
                  src="https://www.youtube.com/embed/YLkOZhROvA4?rel=0"
                  title="Time Management Strategies for ADHD"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION 3: ORGANIZATION & TASK MANAGEMENT (Yellow Outer + Gold #ffd166 & Dark Cyan #0A9DC4 Bars)
      ========================================== */}
      <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Organization Systems &amp; Task Management
        </h2>

        {/* 2-Column Split Ledger (Matched md:h-12 Top Bars, No Numbers) */}
        <div className="max-w-5xl mx-auto bg-white rounded-xl border border-[#0c264d]/20 shadow-sm overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-[#0c264d]/15">
            {/* Organization Systems Column */}
            <div className="bg-white flex flex-col">
              <div className="bg-[#0A9DC4] text-white px-6 py-2.5 min-h-[46px] md:h-12 flex items-center">
                <span className="block text-sm uppercase tracking-wider font-bold leading-tight">
                  Spatial &amp; Digital Order
                </span>
              </div>
              <div className="p-6 space-y-5 flex-1">
                <div className="pb-3 border-b border-[#0c264d]/10">
                  <h3 className="text-[#0c264d] font-bold text-lg">
                    Organization Systems
                  </h3>
                </div>

                <div className="divide-y divide-[#0c264d]/10">
                  <div className="pb-4">
                    <h4 className="font-bold text-[#0c264d] text-sm mb-1">
                      Everything in Its Place
                    </h4>
                    <p className="text-xs text-slate-700 leading-relaxed text-left">
                      Consistent homes for commonly used items (keys, wallet, phone)
                    </p>
                  </div>
                  <div className="py-4">
                    <h4 className="font-bold text-[#0c264d] text-sm mb-1">
                      Physical Filing Systems
                    </h4>
                    <p className="text-xs text-slate-700 leading-relaxed text-left">
                      Color-coding, labeled bins, and visual organization
                    </p>
                  </div>
                  <div className="py-4">
                    <h4 className="font-bold text-[#0c264d] text-sm mb-1">
                      Digital Organization
                    </h4>
                    <p className="text-xs text-slate-700 leading-relaxed text-left">
                      Cloud storage, naming conventions, and folder structures
                    </p>
                  </div>
                  <div className="pt-4">
                    <h4 className="font-bold text-[#0c264d] text-sm mb-1">
                      Minimal Clutter
                    </h4>
                    <p className="text-xs text-slate-700 leading-relaxed text-left">
                      Reducing visual distractions and decision fatigue
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Task Management Column */}
            <div className="bg-white flex flex-col">
              <div className="bg-[#ffd166] text-[#0c264d] border-b border-[#0c264d]/15 px-6 py-2.5 min-h-[46px] md:h-12 flex items-center">
                <span className="block text-xs sm:text-[13px] uppercase tracking-wider font-bold leading-tight">
                  Execution &amp; Follow-Through
                </span>
              </div>
              <div className="p-6 space-y-5 flex-1">
                <div className="pb-3 border-b border-[#0c264d]/10">
                  <h3 className="text-[#0c264d] font-bold text-lg">
                    Task Management
                  </h3>
                </div>

                <div className="divide-y divide-[#0c264d]/10">
                  <div className="pb-4">
                    <h4 className="font-bold text-[#0c264d] text-sm mb-1">
                      To-Do Lists
                    </h4>
                    <p className="text-xs text-slate-700 leading-relaxed text-left">
                      External memory aids to track commitments and responsibilities
                    </p>
                  </div>
                  <div className="py-4">
                    <h4 className="font-bold text-[#0c264d] text-sm mb-1">
                      Breaking Down Projects
                    </h4>
                    <p className="text-xs text-slate-700 leading-relaxed text-left">
                      Dividing large tasks into smaller, manageable steps
                    </p>
                  </div>
                  <div className="py-4">
                    <h4 className="font-bold text-[#0c264d] text-sm mb-1">
                      Prioritization Methods
                    </h4>
                    <p className="text-xs text-slate-700 leading-relaxed text-left">
                      Using systems like Eisenhower Matrix (urgent/important)
                    </p>
                  </div>
                  <div className="pt-4">
                    <h4 className="font-bold text-[#0c264d] text-sm mb-1">
                      Accountability Partners
                    </h4>
                    <p className="text-xs text-slate-700 leading-relaxed text-left">
                      Body doubling or check-ins with others for motivation
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION 4: TECHNOLOGY, ENVIRONMENT & EMOTIONAL REGULATION (Yellow Outer + Gold #ffd166 & Dark Cyan #0A9DC4 Bars)
      ========================================== */}
      <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Technology, Environment &amp; Emotional Regulation
        </h2>

        <div className="max-w-5xl mx-auto space-y-5">
          {/* Card 1: Technology and Apps Overview (Un-Nested Standalone Card) */}
          <div className="bg-white rounded-xl border border-[#0c264d]/20 shadow-sm overflow-hidden">
            <div className="bg-[#0A9DC4] text-white px-6 py-3 min-h-[46px] flex items-center">
              <span className="block text-sm uppercase tracking-wider font-bold leading-tight">
                Digital Support
              </span>
            </div>
            <div className="p-6 space-y-2">
              <h3 className="text-[#0c264d] font-bold text-lg">
                Technology and Apps
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed text-left">
                Digital tools can provide structure and reminders for individuals with ADHD:
              </p>
            </div>
          </div>

          {/* Card 2: 3-Column App Categories Matrix (Un-Nested Standalone Ledger, Matched md:h-12 Top Bars) */}
          <div className="bg-white rounded-xl border border-[#0c264d]/20 shadow-sm overflow-hidden">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-[#0c264d]/15">
              <div className="bg-white flex flex-col">
                <div className="bg-[#ffd166] text-[#0c264d] border-b border-[#0c264d]/15 px-5 py-2.5 min-h-[46px] md:h-12 flex items-center">
                  <span className="block text-sm uppercase tracking-wider font-bold leading-tight">
                    Task Apps
                  </span>
                </div>
                <div className="p-5 flex-1">
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    Todoist, Things, TickTick for tracking responsibilities
                  </p>
                </div>
              </div>

              <div className="bg-white flex flex-col">
                <div className="bg-[#0A9DC4] text-white px-5 py-2.5 min-h-[46px] md:h-12 flex items-center">
                  <span className="block text-sm uppercase tracking-wider font-bold leading-tight">
                    Calendar Apps
                  </span>
                </div>
                <div className="p-5 flex-1">
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    Google Calendar, Fantastical with multiple reminders
                  </p>
                </div>
              </div>

              <div className="bg-white flex flex-col">
                <div className="bg-[#ffd166] text-[#0c264d] border-b border-[#0c264d]/15 px-5 py-2.5 min-h-[46px] md:h-12 flex items-center">
                  <span className="block text-sm uppercase tracking-wider font-bold leading-tight">
                    Focus Apps
                  </span>
                </div>
                <div className="p-5 flex-1">
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    Forest, Freedom, Cold Turkey to block distractions
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Card 3: Environment & Emotional Regulation 2-Column Sheet (Matched md:h-12 Top Bars) */}
          <div className="bg-white rounded-xl border border-[#0c264d]/20 shadow-sm overflow-hidden">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-[#0c264d]/15">
              {/* Environmental Modifications */}
              <div className="bg-white flex flex-col">
                <div className="bg-[#0A9DC4] text-white px-6 py-2.5 min-h-[46px] md:h-12 flex items-center">
                  <span className="block text-sm uppercase tracking-wider font-bold leading-tight">
                    Physical Setup
                  </span>
                </div>
                <div className="p-6 space-y-4 flex-1">
                  <div className="pb-3 border-b border-[#0c264d]/10 space-y-1.5 md:min-h-[78px]">
                    <h3 className="text-[#0c264d] font-bold text-lg">
                      Environmental Modifications
                    </h3>
                    <p className="text-xs text-slate-700 leading-relaxed text-left">
                      Optimizing the physical environment can significantly reduce distractions and support focus:
                    </p>
                  </div>

                  <div className="divide-y divide-[#0c264d]/10">
                    <div className="pb-3.5">
                      <h4 className="font-bold text-[#0c264d] text-sm mb-1">
                        Noise Management
                      </h4>
                      <p className="text-xs text-slate-700 leading-relaxed text-left">
                        Noise-canceling headphones or white noise for auditory distractions
                      </p>
                    </div>
                    <div className="py-3.5">
                      <h4 className="font-bold text-[#0c264d] text-sm mb-1">
                        Visual Clarity
                      </h4>
                      <p className="text-xs text-slate-700 leading-relaxed text-left">
                        Removing visual clutter from work surfaces
                      </p>
                    </div>
                    <div className="py-3.5">
                      <h4 className="font-bold text-[#0c264d] text-sm mb-1">
                        Movement Options
                      </h4>
                      <p className="text-xs text-slate-700 leading-relaxed text-left">
                        Fidget tools or standing desk options for physical movement needs
                      </p>
                    </div>
                    <div className="pt-3.5">
                      <h4 className="font-bold text-[#0c264d] text-sm mb-1">
                        Dedicated Workspace
                      </h4>
                      <p className="text-xs text-slate-700 leading-relaxed text-left">
                        Separate workspace from leisure areas
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Emotional Regulation Strategies */}
              <div className="bg-white flex flex-col">
                <div className="bg-[#ffd166] text-[#0c264d] border-b border-[#0c264d]/15 px-6 py-2.5 min-h-[46px] md:h-12 flex items-center">
                  <span className="block text-sm uppercase tracking-wider font-bold leading-tight">
                    Self-Regulation
                  </span>
                </div>
                <div className="p-6 space-y-4 flex-1">
                  <div className="pb-3 border-b border-[#0c264d]/10 space-y-1.5 md:min-h-[78px]">
                    <h3 className="text-[#0c264d] font-bold text-lg">
                      Emotional Regulation Strategies
                    </h3>
                    <p className="text-xs text-slate-700 leading-relaxed text-left">
                      Managing emotional dysregulation is often a key challenge for individuals with ADHD:
                    </p>
                  </div>

                  <div className="divide-y divide-[#0c264d]/10">
                    <div className="pb-3.5">
                      <h4 className="font-bold text-[#0c264d] text-sm mb-1">
                        Awareness Building
                      </h4>
                      <p className="text-xs text-slate-700 leading-relaxed text-left">
                        Developing awareness of emotional triggers and patterns
                      </p>
                    </div>
                    <div className="py-3.5">
                      <h4 className="font-bold text-[#0c264d] text-sm mb-1">
                        Response Pause
                      </h4>
                      <p className="text-xs text-slate-700 leading-relaxed text-left">
                        Building a pause between stimulus and response
                      </p>
                    </div>
                    <div className="py-3.5">
                      <h4 className="font-bold text-[#0c264d] text-sm mb-1">
                        Relaxation Techniques
                      </h4>
                      <p className="text-xs text-slate-700 leading-relaxed text-left">
                        Deep breathing, progressive muscle relaxation
                      </p>
                    </div>
                    <div className="pt-3.5">
                      <h4 className="font-bold text-[#0c264d] text-sm mb-1">
                        Challenging Negative Thoughts
                      </h4>
                      <p className="text-xs text-slate-700 leading-relaxed text-left">
                        Identifying and challenging negative self-talk
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Card 4: Remember (Un-Nested Standalone Card) */}
          <div className="bg-white rounded-xl border border-[#0c264d]/20 shadow-sm overflow-hidden">
            <div className="bg-[#ffd166] text-[#0c264d] border-b border-[#0c264d]/15 px-6 py-3 min-h-[46px] flex items-center">
              <span className="block text-sm uppercase tracking-wider font-bold leading-tight">
                Remember
              </span>
            </div>
            <div className="p-6">
              <p className="text-sm text-slate-700 leading-relaxed text-left">
                Self-management strategies work best when tailored to your unique needs and consistently practiced. Be patient with yourself as you develop new habits and systems.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* BOTTOM BACK BUTTON (Immediately Before References) */}
      <div className="mt-8 mb-12 flex justify-end w-full clear-both">
        <button
          type="button"
          onClick={() => setCurrentArticle?.('adhd')}
          className="bg-[#ffd166] hover:bg-[#0c264d] text-[#0c264d] hover:text-white font-normal py-3 px-6 rounded-lg transition-colors duration-200 flex items-center gap-2 whitespace-nowrap shrink-0 shadow-sm text-sm"
        >
          <span className="text-xl">←</span>
          All About ADHD
        </button>
      </div>

      {/* ===== REFERENCES SECTION ===== */}
      <div className="clear-both mt-16 font-spartan">
        <h3 className="font-bold mb-5 text-xl text-[#0c264d]">References</h3>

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
              Barkley, R. A., et al. (1997). Sense of time in children with ADHD: Effects of duration, distraction, and stimulant medication. <i>Journal of the International Neuropsychological Society</i>.
            </li>
            <li>
              Brown, T. E. (2013). <i>A New Understanding of ADHD in Children and Adults: Executive Function Impairments</i>. Routledge.
            </li>
            <li>
              Dawson, P., &amp; Guare, R. (2009). <i>Smart but Scattered: The Revolutionary &ldquo;Executive Skills&rdquo; Approach to Helping Kids Reach Their Potential</i>. Guilford Press.
            </li>
            <li>
              Lally, P., et al. (2010). How are habits formed: Modelling habit formation in the real world. <i>European Journal of Social Psychology</i>.
            </li>
            <li>
              Powell, L., et al. (2018). ADHD: Is there an app for that? A suitability assessment of apps for the parents of children and young people with ADHD. <i>JMIR mHealth and uHealth</i>.
            </li>
            <li>
              Sarver, D. E., et al. (2015). Hyperactivity in attention-deficit/hyperactivity disorder (ADHD): Impairing deficit or compensatory behavior? <i>Journal of Abnormal Child Psychology</i>.
            </li>
            <li>
              Shaw, P., et al. (2014). Emotion dysregulation in attention deficit hyperactivity disorder. <i>American Journal of Psychiatry</i>.
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}