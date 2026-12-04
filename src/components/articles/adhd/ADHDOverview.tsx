import { ImageWithFallback } from '../../figma/ImageWithFallback';
import {
  Brain,
  Briefcase,
  Users,
  Heart,
  ClipboardList,
  Lightbulb,
} from 'lucide-react';

interface ADHDOverviewProps {
  setCurrentArticle?: (article: string) => void;
}

export function ADHDOverview({ setCurrentArticle }: ADHDOverviewProps) {
  return (
    <article className="max-w-6xl mx-auto font-spartan animate-in fade-in duration-300 w-full min-w-0">
      {/* HEADER */}
      <div className="pb-6 border-b-4 border-[#0c264d] mb-10 mt-6 flex flex-col md:flex-row md:items-start justify-between gap-6">
        <h1 className="text-3xl font-normal text-[#0c264d]">
          ADHD: Overview
        </h1>

        <button
          onClick={() => setCurrentArticle?.('adhd')}
          className="bg-[#ffd166] hover:bg-[#0c264d] text-[#0c264d] hover:text-white font-normal py-3 px-6 rounded-lg transition-colors duration-200 flex items-center gap-2 whitespace-nowrap shrink-0 shadow-sm"
        >
          <span className="text-xl">←</span>
          All About ADHD
        </button>
      </div>

      <div className="space-y-8">
        {/* ==========================================
            SECTION 1: WHAT IS ADHD? (Dark Cyan #0A9DC4 + Navy #0c264d)
        ========================================== */}
        <section className="bg-[#0A9DC4]/15 border-2 border-[#0A9DC4] rounded-xl p-6 shadow-sm flow-root">
          <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
            What is ADHD?
          </h2>

          {/* Centered Looping MP4/WebP Video */}
          <div className="mx-auto w-96 max-w-full mb-6">
            <video
              poster="/images/adhd/adhd-overview-squirrel.webp"
              className="w-full h-auto rounded-lg shadow-sm border border-[#0A9DC4]"
              autoPlay
              loop
              muted
              playsInline
              aria-label="A squirrel bites bulb and it lights up, representing the hyperactive and impulsive nature of ADHD."
            >
              <source src="/images/adhd/adhd-overview-squirrel.mp4" type="video/mp4" />
              <ImageWithFallback
                src="/images/adhd/adhd-overview-squirrel.webp"
                alt="A squirrel bites bulb and it lights up, representing the hyperactive and impulsive nature of ADHD."
                className="block mx-auto w-96 max-w-full h-auto rounded-lg shadow-sm border border-[#0A9DC4]"
              />
            </video>
          </div>

          <div className="max-w-4xl mx-auto space-y-4">
            <p className="text-sm text-slate-700 leading-relaxed">
              Attention-Deficit/Hyperactivity Disorder (ADHD) is a neurodevelopmental condition characterized by persistent patterns of inattention, hyperactivity, and impulsivity that interfere with functioning or development. It is a persistent neurodevelopmental condition affecting 11.3% of children ages 5 to 17 in the United States, with prevalence higher in boys (14.5%) than girls (8.0%).<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup> Among adults, the prevalence is approximately 3.1%,<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup> making it one of the most common neurodevelopmental disorders.
            </p>
            <p className="text-sm text-slate-700 leading-relaxed">
              ADHD is not simply a childhood disorder—symptoms often persist into adulthood. It's a real medical condition with neurological basis, not a character flaw or result of poor parenting. Brain imaging studies reveal significant differences in brain structure and function.
            </p>
          </div>
        </section>

        {/* ==========================================
            SECTION 2: THE THREE PRESENTATIONS OF ADHD (Navy #0c264d — Icon-Free 3D Accent Cards)
        ========================================== */}
        <section className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root">
          <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
            The Three Presentations of ADHD
          </h2>

          {/* Centered Looping MP4/WebP Video */}
          <div className="mx-auto w-96 max-w-full mb-6">
            <video
              poster="/images/adhd/adhd-overview-venn.webp"
              className="w-96 h-auto rounded-lg shadow-sm border border-[#0c264d]"
              autoPlay
              loop
              muted
              playsInline
              aria-label="ADHD Three Presentations Venn Diagram"
            >
              <source src="/images/adhd/adhd-overview-venn.mp4" type="video/mp4" />
              <ImageWithFallback
                src="/images/adhd/adhd-overview-venn.webp"
                alt="ADHD Three Presentations Venn Diagram"
                className="block mx-auto w-96 max-w-full h-auto rounded-lg shadow-sm border border-[#0c264d]"
              />
            </video>
          </div>

          <p className="mb-8 text-sm text-slate-700 leading-relaxed text-center max-w-3xl mx-auto">
            According to the DSM-5-TR, ADHD is diagnosed in one of three presentations, based on the predominant symptom pattern over the past six months:<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup>
          </p>
{/* 3 Icon-Free 3D Accent Border Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-5xl mx-auto">
            <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
              <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]"></div>
              <div className="pl-2">
                <h3 className="text-[#0c264d] font-bold text-sm mb-2 border-b border-gray-100 pb-1">
                  Predominantly Inattentive
                </h3>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Individuals primarily struggle with attention and focus. They may appear forgetful, disorganized, easily distracted, and have difficulty completing tasks. This presentation is sometimes still referred to as "ADD" in casual conversation, though that term is no longer used in official diagnosis. People with this presentation may seem to daydream or be "in their own world."
                </p>
              </div>
            </div>

            <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
              <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
              <div className="pl-2">
                <h3 className="text-[#0c264d] font-bold text-sm mb-2 border-b border-gray-100 pb-1">
                  Combined Presentation
                </h3>
                <p className="text-xs text-slate-700 leading-relaxed">
                  This is the most common type, where individuals meet criteria for both inattentive and hyperactive-impulsive symptoms. People with combined presentation experience challenges across multiple domains of executive functioning and may find both sustaining attention and managing impulses difficult.
                </p>
              </div>
            </div>

            <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
              <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
              <div className="pl-2">
                <h3 className="text-[#0c264d] font-bold text-sm mb-2 border-b border-gray-100 pb-1">
                  Hyperactive-Impulsive
                </h3>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Individuals primarily experience restlessness, excessive energy, difficulty sitting still, and impulsive behaviors. They may fidget constantly, interrupt others, have trouble waiting their turn, and act without thinking about consequences. This presentation is more commonly diagnosed in childhood when hyperactive symptoms are most visible.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ==========================================
            SECTION 3: EXECUTIVE FUNCTION CHALLENGES (Dark Cyan #0A9DC4 + Navy #0c264d)
        ========================================== */}
        <section className="bg-[#0A9DC4]/15 border-2 border-[#0A9DC4] rounded-xl p-6 shadow-sm flow-root">
          <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
            Executive Function Challenges
          </h2>

          {/* Preserved Oversized Diagram (max-w-3xl) */}
          <ImageWithFallback
            src="/images/adhd/adhd-overview-executive-function.webp"
            alt="ADHD Executive Function"
            className="block mx-auto w-full max-w-3xl h-auto mb-6 rounded-lg shadow-sm border border-[#0A9DC4]"
          />

          <p className="mb-4 text-sm text-slate-700 leading-relaxed text-center max-w-3xl mx-auto">
            At its core, ADHD is fundamentally a disorder of executive function—the cognitive processes that allow us to plan, focus attention, remember instructions, and manage multiple tasks. Executive functions are controlled primarily by the prefrontal cortex of the brain.
          </p>

          <p className="mb-6 text-sm text-slate-700 leading-relaxed text-center">
            People with ADHD often struggle with several key executive functions:
          </p>

          {/* 9 Executive Function Cards — Alternating 2-Color CSS Diamonds */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 max-w-5xl mx-auto mb-6">
            <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm flex items-start gap-3">
              <div className="w-2.5 h-2.5 rotate-45 bg-[#0c264d] mt-1 shrink-0"></div>
              <div>
                <h3 className="text-[#0c264d] font-bold text-sm mb-0.5">Working memory</h3>
                <p className="text-xs text-slate-700 leading-relaxed">Holding information in mind while using it</p>
              </div>
            </div>

            <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm flex items-start gap-3">
              <div className="w-2.5 h-2.5 rotate-45 bg-[#0A9DC4] mt-1 shrink-0"></div>
              <div>
                <h3 className="text-[#0c264d] font-bold text-sm mb-0.5">Inhibition</h3>
                <p className="text-xs text-slate-700 leading-relaxed">Controlling impulses and stopping automatic responses</p>
              </div>
            </div>

            <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm flex items-start gap-3">
              <div className="w-2.5 h-2.5 rotate-45 bg-[#0c264d] mt-1 shrink-0"></div>
              <div>
                <h3 className="text-[#0c264d] font-bold text-sm mb-0.5">Emotional regulation</h3>
                <p className="text-xs text-slate-700 leading-relaxed">Managing emotional responses</p>
              </div>
            </div>

            <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm flex items-start gap-3">
              <div className="w-2.5 h-2.5 rotate-45 bg-[#0A9DC4] mt-1 shrink-0"></div>
              <div>
                <h3 className="text-[#0c264d] font-bold text-sm mb-0.5">Task initiation</h3>
                <p className="text-xs text-slate-700 leading-relaxed">Getting started on activities</p>
              </div>
            </div>

            <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm flex items-start gap-3">
              <div className="w-2.5 h-2.5 rotate-45 bg-[#0c264d] mt-1 shrink-0"></div>
              <div>
                <h3 className="text-[#0c264d] font-bold text-sm mb-0.5">Planning</h3>
                <p className="text-xs text-slate-700 leading-relaxed">Creating roadmaps for completing tasks</p>
              </div>
            </div>

            <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm flex items-start gap-3">
              <div className="w-2.5 h-2.5 rotate-45 bg-[#0A9DC4] mt-1 shrink-0"></div>
              <div>
                <h3 className="text-[#0c264d] font-bold text-sm mb-0.5">Organization</h3>
                <p className="text-xs text-slate-700 leading-relaxed">Keeping track of information and materials</p>
              </div>
            </div>

            <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm flex items-start gap-3">
              <div className="w-2.5 h-2.5 rotate-45 bg-[#0c264d] mt-1 shrink-0"></div>
              <div>
                <h3 className="text-[#0c264d] font-bold text-sm mb-0.5">Time management</h3>
                <p className="text-xs text-slate-700 leading-relaxed">Estimating how long tasks will take</p>
              </div>
            </div>

            <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm flex items-start gap-3">
              <div className="w-2.5 h-2.5 rotate-45 bg-[#0A9DC4] mt-1 shrink-0"></div>
              <div>
                <h3 className="text-[#0c264d] font-bold text-sm mb-0.5">Sustained attention</h3>
                <p className="text-xs text-slate-700 leading-relaxed">Maintaining focus over time</p>
              </div>
            </div>

            <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm flex items-start gap-3">
              <div className="w-2.5 h-2.5 rotate-45 bg-[#0c264d] mt-1 shrink-0"></div>
              <div>
                <h3 className="text-[#0c264d] font-bold text-sm mb-0.5">Flexibility</h3>
                <p className="text-xs text-slate-700 leading-relaxed">Adapting to changing situations</p>
              </div>
            </div>
          </div>

          {/* Wide Summary Card — Naked Bare Icon */}
          <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <Brain className="w-6 h-6 text-[#0A9DC4] shrink-0 mt-0.5 ml-2" />
            <p className="text-xs text-slate-700 leading-relaxed">
              Understanding ADHD through the lens of executive function helps explain why individuals with ADHD might excel in some situations (like crisis management requiring quick decisions) while struggling in others (like long-term planning projects).
            </p>
          </div>
        </section>

        {/* ==========================================
            SECTION 4: WHO IS AFFECTED? (Navy #0c264d — Icon-Free 3D Accent Cards + Preserved Infographics)
        ========================================== */}
        <section className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root">
          <h2 className="text-[#0c264d] font-bold mb-4 text-2xl text-center">
            Who is Affected?
          </h2>

          <p className="mb-8 text-sm text-slate-700 leading-relaxed text-center max-w-3xl mx-auto">
            ADHD affects people of all ages, genders, races, and socioeconomic backgrounds. However, there are some demographic patterns worth noting:
          </p>

          {/* PRESERVED DEMOGRAPHIC STAT CARDS */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-white border-2 border-gray-100 rounded-xl p-5 flex flex-col items-center justify-center text-center shadow-sm">
              <h4 className="font-bold text-[#0c264d] mb-2">ADHD in Children</h4>
              <span className="text-4xl font-bold text-[#0A9DC4]">5-7%</span>
              <span className="text-sm text-gray-600 mt-2">of children worldwide</span>
            </div>

            <div className="bg-white border-2 border-gray-100 rounded-xl p-5 flex flex-col items-center justify-center text-center shadow-sm">
              <h4 className="font-bold text-[#0c264d] mb-3">Gender Diagnosis Ratio</h4>
              <div className="flex items-center gap-2 mb-2">
                <div className="flex gap-1">
                  <div className="w-5 h-5 bg-[#0A9DC4] rounded-sm"></div>
                  <div className="w-5 h-5 bg-[#0A9DC4] rounded-sm"></div>
                  <div className="w-5 h-5 bg-[#0A9DC4] rounded-sm"></div>
                </div>
                <span className="font-bold text-gray-400">:</span>
                <div className="w-5 h-5 bg-[#ffd166] rounded-sm"></div>
              </div>
              <span className="text-sm text-gray-600">Boys vs. Girls (2:1 to 3:1)</span>
            </div>

            <div className="bg-white border-2 border-gray-100 rounded-xl p-5 flex flex-col items-center justify-center text-center shadow-sm">
              <h4 className="font-bold text-[#0c264d] mb-3">Most Common Type</h4>
              <div className="w-full bg-[#0A9DC4] text-white py-2 px-4 rounded-md font-bold text-sm mb-2 shadow-sm">
                Combined Presentation
              </div>
              <span className="text-sm text-gray-600">50-75% of cases</span>
            </div>
          </div>

          {/* 3 Icon-Free 3D Accent Border Cards */}
          <div className="space-y-4 max-w-5xl mx-auto mb-10">
            <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
              <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
              <div className="pl-2">
                <h3 className="text-[#0c264d] font-bold text-sm mb-1 border-b border-gray-100 pb-1">
                  Gender Differences
                </h3>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Boys are diagnosed with ADHD more frequently than girls, with ratios ranging from 2:1 to 3:1 in community samples. However, this gap narrows in adulthood, and many experts believe ADHD is underdiagnosed in girls and women. Girls more often present with the inattentive type, which is less disruptive and therefore more likely to be missed. Girls may also develop compensatory strategies or internalize their struggles, leading to later diagnosis.
                </p>
              </div>
            </div>

            <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
              <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
              <div className="pl-2">
                <h3 className="text-[#0c264d] font-bold text-sm mb-1 border-b border-gray-100 pb-1">
                  Age and Development
                </h3>
                <p className="text-xs text-slate-700 leading-relaxed">
                  ADHD symptoms must be present before age 12 for diagnosis, though many people aren't diagnosed until adulthood. Hyperactivity symptoms often decrease with age, while inattention and executive function challenges may persist or become more problematic as life demands increase.
                </p>
              </div>
            </div>

            <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
              <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
              <div className="pl-2">
                <h3 className="text-[#0c264d] font-bold text-sm mb-1 border-b border-gray-100 pb-1">
                  Cultural Considerations
                </h3>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Diagnosis rates vary across countries and cultures, reflecting differences in awareness, access to healthcare, diagnostic practices, and cultural attitudes toward mental health. Some cultural contexts may normalize or stigmatize ADHD symptoms differently.
                </p>
              </div>
            </div>
          </div>

          {/* PRESERVED ADHD IN ADULTS INFOGRAPHIC */}
          <div className="border-2 border-[#0c264d] rounded-xl p-6 bg-white shadow-sm mt-8 w-full max-w-4xl mx-auto clear-both">
            <h3 className="text-center font-bold text-[#0c264d] text-lg mb-6">
              ADHD in Adults
            </h3>

            {/* Tight 3-Column Grid Layout */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 items-stretch w-full">
              {/* Column 1: Prevalence Panel */}
              <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 flex flex-col justify-center gap-4 h-full shadow-sm">
                <div className="text-center">
                  <div className="text-4xl font-bold text-[#0A9DC4] mb-1">2.6%</div>
                  <div className="text-xs text-slate-700 leading-tight">
                    Persistent
                    <br />
                    (childhood-onset)
                  </div>
                </div>
                <div className="w-12 h-px bg-slate-300 mx-auto"></div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-[#ffd166] mb-1">6.8%</div>
                  <div className="text-xs text-slate-700 leading-tight">
                    Symptomatic
                    <br />
                    (any onset)
                  </div>
                </div>
              </div>

              {/* Column 2: Persistence & Comorbidity */}
              <div className="flex flex-col gap-3 justify-center h-full">
                <div className="bg-[#0c264d] text-white rounded-lg p-4 flex items-center gap-4 flex-1 shadow-sm">
                  <div className="font-bold text-xl shrink-0">50-70%</div>
                  <div className="text-xs leading-tight border-l border-white/30 pl-3">
                    of childhood cases
                    <br />
                    persist into adulthood
                  </div>
                </div>
                <div className="bg-[#0c264d] text-white rounded-lg p-4 flex items-center gap-4 flex-1 shadow-sm">
                  <div className="font-bold text-xl shrink-0">~70%</div>
                  <div className="text-xs leading-tight border-l border-white/30 pl-3">
                    have ≥1 comorbid
                    <br />
                    mental health condition
                  </div>
                </div>
              </div>

              {/* Column 3: Gender Differences Panel */}
              <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 h-full flex flex-col shadow-sm">
                <h4 className="text-xs font-bold text-[#0c264d] text-center mb-3 uppercase tracking-wider border-b border-slate-200 pb-2">
                  Gender Comorbidity
                </h4>
                <div className="flex flex-col gap-3 flex-1 justify-center">
                  {/* Females Section */}
                  <div className="flex flex-col gap-1.5">
                    <div className="text-[10px] font-bold text-[#ffd166] uppercase tracking-wide">
                      Females Higher In:
                    </div>
                    <div className="bg-[#fffbeb] border border-[#ffd166] rounded py-1 px-2 flex justify-between items-center text-xs text-[#0c264d]">
                      <span>Anxiety</span> <strong>47-50%</strong>
                    </div>
                    <div className="bg-[#fffbeb] border border-[#ffd166] rounded py-1 px-2 flex justify-between items-center text-xs text-[#0c264d]">
                      <span>Depression</span> <strong>19-53%</strong>
                    </div>
                  </div>

                  {/* Males Section */}
                  <div className="flex flex-col gap-1.5">
                    <div className="text-[10px] font-bold text-[#0A9DC4] uppercase tracking-wide">
                      Males Higher In:
                    </div>
                    <div className="bg-[#f0f9ff] border border-[#0A9DC4] rounded py-1 px-2 flex justify-between items-center text-xs text-[#0c264d]">
                      <span>Substance Use</span> <strong>15-40%</strong>
                    </div>
                    <div className="bg-[#f0f9ff] border border-[#0A9DC4] rounded py-1 px-2 flex justify-between items-center text-xs text-[#0c264d]">
                      <span>Schizophrenia</span> <strong>2-3%</strong>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ==========================================
            SECTION 5: IMPACT ON DAILY LIFE (Dark Cyan #0A9DC4 + Navy #0c264d — Inverted Badges)
        ========================================== */}
        <section className="bg-[#0A9DC4]/15 border-2 border-[#0A9DC4] rounded-xl p-6 shadow-sm flow-root">
          <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
            Impact on Daily Life
          </h2>

          {/* 4 Horizontal Feature Cards — Alternating Standard & Inverted Twin Double-Ring Badges */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-5xl mx-auto mb-6">
            {/* Standard Circle Badge (Navy + Dark Cyan Ring) */}
            <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
              <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
              <div className="w-12 h-12 rounded-full bg-[#0c264d] text-white flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0A9DC4]">
                <Briefcase className="w-6 h-6" />
              </div>
              <div className="pr-2">
                <h3 className="text-[#0c264d] font-bold text-sm mb-1">
                  Academic/Work
                </h3>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Difficulty completing assignments, meeting deadlines, staying organized, and maintaining consistent performance.
                </p>
              </div>
            </div>

            {/* Inverted Twin Circle Badge (Dark Cyan + Navy Ring) */}
            <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
              <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
              <div className="w-12 h-12 rounded-full bg-[#0A9DC4] text-white flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0c264d]">
                <Users className="w-6 h-6" />
              </div>
              <div className="pr-2">
                <h3 className="text-[#0c264d] font-bold text-sm mb-1">
                  Relationships
                </h3>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Challenges with listening, following through on commitments, emotional regulation, and managing conflict.
                </p>
              </div>
            </div>

            {/* Inverted Twin Circle Badge (Dark Cyan + Navy Ring) */}
            <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
              <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
              <div className="w-12 h-12 rounded-full bg-[#0A9DC4] text-white flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0c264d]">
                <Heart className="w-6 h-6" />
              </div>
              <div className="pr-2">
                <h3 className="text-[#0c264d] font-bold text-sm mb-1">
                  Self-esteem
                </h3>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Repeated experiences of failure or criticism can lead to low self-confidence and negative self-perception.
                </p>
              </div>
            </div>

            {/* Standard Circle Badge (Navy + Dark Cyan Ring) */}
            <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
              <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
              <div className="w-12 h-12 rounded-full bg-[#0c264d] text-white flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0A9DC4]">
                <ClipboardList className="w-6 h-6" />
              </div>
              <div className="pr-2">
                <h3 className="text-[#0c264d] font-bold text-sm mb-1">
                  Daily functioning
                </h3>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Struggles with routine tasks like paying bills, household management, and personal organization.
                </p>
              </div>
            </div>
          </div>

          {/* Wide Strengths Callout — Big Rounded Square Inverted Badge */}
          <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border-2 border-[#0c264d] shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
            <div className="w-12 h-12 rounded-lg bg-[#0c264d] text-white flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0A9DC4]">
              <Lightbulb className="w-6 h-6" />
            </div>
            <div className="pr-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-1">
                Recognizing Unique Strengths
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                However, it's important to recognize that many individuals with ADHD also describe unique strengths, including creativity, ability to hyperfocus on interesting tasks, high energy, resilience, and thinking outside the box.
              </p>
            </div>
          </div>
        </section>

        {/* ==========================================
            SECTION 6: UNDERSTANDING ADHD AS A SPECTRUM (Navy #0c264d — Icon-Free 3D Accent Card + Preserved Spectrum Graphic)
        ========================================== */}
        <section className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root">
          <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
            Understanding ADHD as a Spectrum
          </h2>

          <div className="flex flex-col lg:flex-row flex-wrap gap-8 items-start max-w-5xl mx-auto">
            {/* Icon-Free 3D Accent Border Narrative Card */}
            <div className="flex-1 bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
              <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
              <div className="pl-2 space-y-4">
                <p className="text-sm text-slate-700 leading-relaxed">
                  ADHD exists on a spectrum, and no two people with ADHD are exactly alike. Symptoms vary in type, severity, and combination. Some individuals are mildly affected and develop effective coping strategies with minimal support, while others experience significant impairment requiring comprehensive treatment.
                </p>
                <p className="text-sm text-slate-700 leading-relaxed">
                  Additionally, ADHD commonly co-occurs with other conditions including learning disabilities, anxiety disorders, depression, autism spectrum disorder, and sleep disorders. These co-occurring conditions can complicate diagnosis and treatment, making individualized assessment and care essential.
                </p>
                <p className="text-sm text-[#0c264d] leading-relaxed font-bold">
                  Understanding ADHD as a complex, multifaceted condition—rather than a simple checklist of behaviors—is crucial for effective support and treatment.
                </p>
              </div>
            </div>

            {/* PRESERVED THE ADHD SPECTRUM GRAPHIC */}
            <div className="shrink-0 w-full lg:w-5/12 max-w-md bg-white rounded-md border-2 border-[#0c264d] p-6 shadow-sm">
              <h3 className="text-center text-[#0c264d] font-bold mb-6 text-lg">The ADHD Spectrum</h3>
              <div className="mb-6">
                <div className="text-sm text-center mb-2 text-[#0c264d] font-bold">Symptom Severity</div>
                <div
                  className="h-16 rounded-lg overflow-hidden relative"
                  style={{ background: 'linear-gradient(to right, #ffd166 0%, #2abcd4 50%, #0c264d 100%)' }}
                >
                  <div className="absolute inset-0 flex items-center justify-between px-4 text-white text-xs font-bold">
                    <span className="text-[#0c264d]">Mild</span>
                    <span>Moderate</span>
                    <span>Severe</span>
                  </div>
                </div>
              </div>

              <div>
                <div className="text-sm text-center mb-3 text-[#0c264d] font-bold">
                  Common Co-occurring Conditions
                  <sup className="text-green-600 font-bold ml-0.5">6</sup>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div className="bg-[#0A9DC4]/20 border border-[#0A9DC4] rounded p-2 text-center text-xs">
                    <div className="font-bold text-[#0c264d]">59%</div>
                    <div className="text-gray-700">Autism</div>
                  </div>
                  <div className="bg-[#ffd166]/20 border border-[#ffd166] rounded p-2 text-center text-xs">
                    <div className="font-bold text-[#0c264d]">10-92%</div>
                    <div className="text-gray-700">Learning Disorders</div>
                  </div>
                </div>
                <div className="text-xs text-center mt-3 text-gray-600 italic">
                  60-100% of children with ADHD have ≥1 comorbid condition
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* BOTTOM BACK BUTTON */}
      <div className="mt-8 mb-12 flex justify-end w-full clear-both">
        <button
          onClick={() => setCurrentArticle?.('adhd')}
          className="bg-[#ffd166] hover:bg-[#0c264d] text-[#0c264d] hover:text-white font-normal py-3 px-6 rounded-lg transition-colors duration-200 flex items-center gap-2 whitespace-nowrap shrink-0 shadow-sm"
        >
          <span className="text-xl">←</span>
          All About ADHD
        </button>
      </div>

      {/* ===== REFERENCES SECTION ===== */}
      <div className="clear-both mt-16 font-spartan">
        <h3 className="font-bold mb-5 text-xl text-[#0c264d]">References</h3>

        {/* CITED STUDIES: GREEN */}
        <div className="mb-6">
          <h4 className="text-sm uppercase tracking-wider text-[#10b981] font-bold mb-3 border-b border-[#10b981] border-opacity-20 pb-1">
            Cited Studies & Statistics
          </h4>
          <div className="text-xs space-y-3 text-slate-600 leading-relaxed" style={{ textIndent: 0 }}>
            <p>1. Reuben, C., & Elgaddal, N. (2024). ADHD in Children Ages 5–17 Years: US, 2020–2022. <i>NCHS Data Brief</i>.</p>
            <p>2. Ayano, G., et al. (2023). Prevalence of attention deficit hyperactivity disorder in adults: Umbrella review. <i>Psychiatry Research</i>.</p>
            <p>3. American Psychiatric Association. (2022). <i>Diagnostic and Statistical Manual of Mental Disorders</i> (5th ed., text rev.).</p>
            <p>4. Willcutt, E. G. (2012). The prevalence of DSM-IV attention-deficit/hyperactivity disorder: a meta-analytic review. <i>Neurotherapeutics</i>.</p>
            <p>5. Song, P., et al. (2021). The global prevalence of adult attention-deficit hyperactivity disorder: A systematic review and meta-analysis. <i>Journal of Global Health</i>.</p>
            <p>6. Larsson, H., et al. (2024). The psychiatric comorbidity of ADHD. <i>Molecular Psychiatry</i>.</p>
            <p>7. van Emmerik-van Oortmerssen, K., et al. (2012). Prevalence of attention-deficit hyperactivity disorder in substance use disorder patients: a meta-analysis and meta-regression analysis. <i>Drug and Alcohol Dependence</i>.</p>
            <p>8. Lee, S. S., et al. (2011). Prospective association of childhood attention-deficit/hyperactivity disorder (ADHD) and substance use and abuse/dependence: A meta-analytic review. <i>Clinical Psychology Review</i>.</p>
            <p>9. Arican, I., et al. (2019). Prevalence of attention deficit hyperactivity disorder symptoms in patients with schizophrenia. <i>Acta Psychiatrica Scandinavica</i>.</p>
            <p>10. Brikell, I., et al. (2018). The phenotypic and genetic overlap between attention-deficit/hyperactivity disorder and schizophrenia. <i>Schizophrenia Bulletin</i>.</p>
          </div>
        </div>

        {/* BACKGROUND SOURCES: CYAN */}
        <div>
          <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
            Background Sources
          </h4>
          <ul className="list-none text-xs space-y-3 text-slate-600 leading-relaxed p-0 m-0" style={{ textIndent: 0 }}>
            <li>Centers for Disease Control and Prevention. (2024). Data and Statistics About ADHD. CDC.</li>
            <li>National Institute of Mental Health. (2024). Attention-Deficit/Hyperactivity Disorder (ADHD). NIMH.</li>
            <li>Barkley, R. A. (2015). <i>Attention-Deficit Hyperactivity Disorder: A Handbook for Diagnosis and Treatment</i>. Guilford Press.</li>
          </ul>
        </div>
      </div>
    </article>
  );
}