import {
  Home,
  Monitor,
  Timer,
  HeartHandshake,
  MessageSquare,
  Map as MapIcon,
  FileText,
  Megaphone,
  ClipboardList,
  Smartphone,
  Archive,
  Zap,
} from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../../ui/tabs';
import { ImageWithFallback } from '../../../figma/ImageWithFallback';

interface SupportHomeProps {
  setCurrentArticle?: (article: string) => void;
}

export function SupportHome({ setCurrentArticle }: SupportHomeProps) {
  return (
    <article className="max-w-full w-full min-w-0 font-spartan text-[#0c264d]">
      {/* HEADER */}
      <div className="pb-6 border-b-4 border-[#0c264d] mb-10 mt-6 flex flex-col md:flex-row md:items-start justify-between gap-6">
        <h1 className="text-3xl font-normal text-[#0c264d]">
          Dyslexia: Support & Management
        </h1>

        <button
          type="button"
          onClick={() => setCurrentArticle?.('dyslexia')}
          className="bg-[#ffd166] hover:bg-[#0c264d] text-[#0c264d] hover:text-white font-normal py-3 px-6 rounded-lg transition-colors duration-200 flex items-center gap-2 whitespace-nowrap shrink-0 shadow-sm self-start"
        >
          <span className="text-xl">←</span>
          All About Dyslexia
        </button>
      </div>

      {/* TAB NAVIGATION */}
      <Tabs defaultValue="home" className="w-full">
        <TabsList className="grid w-full grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 mb-10 bg-transparent h-auto p-0">
          <TabsTrigger
            value="interventions"
            onClick={() => setCurrentArticle?.('dyslexia-support-interventions')}
            className="bg-[#ffd166] text-[#0c264d] hover:bg-[#0c264d] hover:text-white data-[state=active]:bg-[#0A9DC4] data-[state=active]:text-white data-[state=active]:shadow-md font-normal text-sm transition-all duration-200 shadow-sm rounded-lg !px-6 !py-3 !h-auto"
          >
            Interventions
          </TabsTrigger>
          <TabsTrigger
            value="tutoring"
            onClick={() => setCurrentArticle?.('dyslexia-support-tutoring')}
            className="bg-[#ffd166] text-[#0c264d] hover:bg-[#0c264d] hover:text-white data-[state=active]:bg-[#0A9DC4] data-[state=active]:text-white data-[state=active]:shadow-md font-normal text-sm transition-all duration-200 shadow-sm rounded-lg !px-6 !py-3 !h-auto"
          >
            Tutoring
          </TabsTrigger>
          <TabsTrigger
            value="multisensory"
            onClick={() => setCurrentArticle?.('dyslexia-support-multisensory')}
            className="bg-[#ffd166] text-[#0c264d] hover:bg-[#0c264d] hover:text-white data-[state=active]:bg-[#0A9DC4] data-[state=active]:text-white data-[state=active]:shadow-md font-normal text-sm transition-all duration-200 shadow-sm rounded-lg !px-6 !py-3 !h-auto"
          >
            Multisensory
          </TabsTrigger>
          <TabsTrigger
            value="technology"
            onClick={() => setCurrentArticle?.('dyslexia-support-technology')}
            className="bg-[#ffd166] text-[#0c264d] hover:bg-[#0c264d] hover:text-white data-[state=active]:bg-[#0A9DC4] data-[state=active]:text-white data-[state=active]:shadow-md font-normal text-sm transition-all duration-200 shadow-sm rounded-lg !px-6 !py-3 !h-auto"
          >
            Tech & Tools
          </TabsTrigger>
          <TabsTrigger
            value="executive"
            onClick={() => setCurrentArticle?.('dyslexia-support-executive')}
            className="bg-[#ffd166] text-[#0c264d] hover:bg-[#0c264d] hover:text-white data-[state=active]:bg-[#0A9DC4] data-[state=active]:text-white data-[state=active]:shadow-md font-normal text-sm transition-all duration-200 shadow-sm rounded-lg !px-6 !py-3 !h-auto"
          >
            Executive Function
          </TabsTrigger>
          <TabsTrigger
            value="social"
            onClick={() => setCurrentArticle?.('dyslexia-support-social')}
            className="bg-[#ffd166] text-[#0c264d] hover:bg-[#0c264d] hover:text-white data-[state=active]:bg-[#0A9DC4] data-[state=active]:text-white data-[state=active]:shadow-md font-normal text-sm transition-all duration-200 shadow-sm rounded-lg !px-6 !py-3 !h-auto"
          >
            Social-Emotional
          </TabsTrigger>
          <TabsTrigger
            value="home"
            onClick={() => setCurrentArticle?.('dyslexia-support-home')}
            className="bg-[#ffd166] text-[#0c264d] hover:bg-[#0c264d] hover:text-white data-[state=active]:bg-[#0A9DC4] data-[state=active]:text-white data-[state=active]:shadow-md font-normal text-sm transition-all duration-200 shadow-sm rounded-lg !px-6 !py-3 !h-auto"
          >
            Home Support
          </TabsTrigger>
        </TabsList>

        <TabsContent value="home" className="space-y-8 animate-fadeIn">
          {/* ==========================================
              SECTION 1: HOME SUPPORT STRATEGIES (Gold #ffd166 — Open Bare Icon)
          ========================================== */}
          <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              Home Support Strategies
            </h2>

            <ImageWithFallback
              src="/images/dyslexia/dyslexia-support-home-TAB-intro.webp"
              alt="Home support strategies for dyslexia"
              className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#ffd166]"
            />

            {/* Wide Intro Block — Open High-Contrast Navy Icon */}
            <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-start gap-4 p-5 sm:p-6 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
              <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
              <Home className="w-6 h-6 text-[#0c264d] shrink-0 mt-0.5 ml-2" color="#0c264d" strokeWidth={2.25} />
              <p className="text-sm text-slate-700 leading-relaxed flex-1">
                Supporting an individual with dyslexia extends far beyond the classroom. Creating a nurturing, structured, and literacy-rich home environment is crucial for building their confidence and reinforcing the skills they learn at school.
              </p>
            </div>
          </section>

          {/* ==========================================
              SECTION 2: GRADE SCHOOL: FOUNDATIONAL ENVIRONMENTS (Navy #0c264d — Icon-Free 3D Wide Blocks)
          ========================================== */}
          <section className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              Grade School: Foundational Environments
            </h2>

            {/* Preserved Oversized Graphic (> w-96) */}
            <ImageWithFallback
              src="/images/dyslexia/dyslexia-support-home-gradeschool.webp"
              alt="Grade School Home Support Environment"
              className="block mx-auto w-full max-w-2xl h-auto mb-6 rounded-lg shadow-sm border border-[#0c264d] bg-white"
            />

            <p className="mb-8 text-sm text-slate-700 leading-relaxed text-center max-w-3xl mx-auto">
              For elementary and middle school students, the home environment needs to provide strong scaffolding. The goal is to make routines visible, reduce frustration, and separate the "work" zone from the "rest" zone.
            </p>

            {/* 3 Wide Horizontal 3D Accent Blocks (Zero Inner Icons per V4 Navy Rule) */}
            <div className="max-w-5xl mx-auto space-y-4">
              {/* The Focus Zone */}
              <div className="bg-white p-5 sm:p-6 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
                <div className="pl-2 space-y-3">
                  <h3 className="text-[#0c264d] font-bold text-base border-b border-gray-100 pb-1.5">
                    The "Focus Zone"
                  </h3>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    Younger children with dyslexia often need active scaffolding and emotional support while working through difficult tasks.
                  </p>
                  <div className="bg-[#f4f4f4]/70 p-4 rounded-lg border border-gray-200">
                    <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed">
                      <li>
                        <strong>Common Areas:</strong> Set up the workspace in a shared area (like the dining room) rather than an isolated bedroom so parents can monitor frustration levels.
                      </li>
                      <li>
                        <strong>Clutter-Free:</strong> Keep only the exact materials needed for the current assignment on the table.
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Visual Routines */}
              <div className="bg-white p-5 sm:p-6 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
                <div className="pl-2 space-y-3">
                  <h3 className="text-[#0c264d] font-bold text-base border-b border-gray-100 pb-1.5">
                    Visual Routines
                  </h3>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    Children with executive function challenges struggle with abstract concepts like time and multi-step directions.
                  </p>
                  <div className="bg-[#f4f4f4]/70 p-4 rounded-lg border border-gray-200">
                    <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed">
                      <li>
                        <strong>Picture Schedules:</strong> Use a magnetic board or chart with physical pictures showing the daily after-school routine (Snack, Homework, Play).
                      </li>
                      <li>
                        <strong>Time Timers:</strong> Use visual clocks (where a red disk slowly disappears) to make the passing of time concrete and predictable.
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* The Reading Nook */}
              <div className="bg-white p-5 sm:p-6 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
                <div className="pl-2 space-y-3">
                  <h3 className="text-[#0c264d] font-bold text-base border-b border-gray-100 pb-1.5">
                    The Reading Nook
                  </h3>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    Separating "reading for pleasure" from "homework" is crucial to prevent early burnout and resentment toward books.
                  </p>
                  <div className="bg-[#f4f4f4]/70 p-4 rounded-lg border border-gray-200">
                    <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed">
                      <li>
                        <strong>Low-Pressure Space:</strong> Create a cozy, highly preferred spot (beanbags, tents) dedicated strictly to enjoyable reading.
                      </li>
                      <li>
                        <strong>Audio-Rich:</strong> Stock the nook with audiobooks and graphic novels. Reading with ears counts as reading!
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* ==========================================
              SECTION 3: HIGH SCHOOL & COLLEGE: ADVANCED ENVIRONMENTS (Gold #ffd166 — Smaller Double-Ring Badges)
          ========================================== */}
          <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              High School & College: Advanced Environments
            </h2>

            {/* Preserved Oversized Graphic (> w-96) */}
            <ImageWithFallback
              src="/images/dyslexia/dyslexia-support-home-HS-college-years.webp"
              alt="High School and College Home Support Environment"
              className="block mx-auto w-full max-w-2xl h-auto mb-6 rounded-lg shadow-sm border border-[#ffd166] bg-white"
            />

            <p className="mb-8 text-sm text-slate-700 leading-relaxed text-center max-w-3xl mx-auto">
              As students transition into higher education, a supportive environment must go beyond just a quiet desk. The focus shifts toward building autonomy, managing complex workflows, and drastically reducing cognitive fatigue.
            </p>

            {/* 3 Wide Horizontal Feature Blocks — Alternating Navy & Gold Smaller Double-Ring Badges */}
            <div className="max-w-5xl mx-auto space-y-4">
              {/* Standard Double Ring (Navy + Gold Ring) */}
              <div className="flex flex-col sm:flex-row items-start gap-4 p-5 sm:p-6 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
                <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
                <div className="w-10 h-10 rounded-full bg-[#0c264d] text-[#ffd166] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166] mt-0.5">
                  <Monitor className="w-5 h-5 text-[#ffd166]" color="#ffd166" strokeWidth={2.25} />
                </div>
                <div className="pr-2 flex-1 space-y-3">
                  <h3 className="text-[#0c264d] font-bold text-base">
                    Sensory & Ergonomics
                  </h3>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    Older students often hit a wall not because they don't understand the material, but because their physical environment drains their processing power.
                  </p>
                  <div className="bg-[#f4f4f4]/70 p-4 rounded-lg border border-gray-200">
                    <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed">
                      <li>
                        <strong>Dual-Monitor Setups:</strong> Having research open on one screen while typing on the other completely eliminates the cognitive load of constantly minimizing tabs.
                      </li>
                      <li>
                        <strong>Sensory Boundaries:</strong> Utilize active noise-canceling headphones, brown noise, and adjustable warm lighting to prevent sensory fatigue.
                      </li>
                      <li>
                        <strong>Frictionless Tech:</strong> Dictation mics and text-to-speech tools should be permanently plugged in and ready to use without feeling "stigmatized."
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Inverted Twin Double Ring (Gold + Navy Ring, Explicit Navy Icon) */}
              <div className="flex flex-col sm:flex-row items-start gap-4 p-5 sm:p-6 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
                <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
                <div className="w-10 h-10 rounded-full bg-[#ffd166] text-[#0c264d] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0c264d] mt-0.5">
                  <Timer className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
                </div>
                <div className="pr-2 flex-1 space-y-3">
                  <h3 className="text-[#0c264d] font-bold text-base">
                    Workflow Systems
                  </h3>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    Instead of just dictating <em>when</em> to work, the environment needs to help neurodivergent students visualize <em>how</em> to execute the work.
                  </p>
                  <div className="bg-[#f4f4f4]/70 p-4 rounded-lg border border-gray-200">
                    <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed">
                      <li>
                        <strong>Body Doubling:</strong> Having another person working quietly in the same room provides passive accountability and breaks task paralysis.
                      </li>
                      <li>
                        <strong>Visualizing Time:</strong> Use physical visual timers (Pomodoro method) to enforce 25-minute work sprints, turning massive papers into manageable chunks.
                      </li>
                      <li>
                        <strong>The Launch Pad:</strong> Designate a specific spot by the door where the backpack, laptop, and keys live, paired with a 5-minute nightly reset ritual.
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Standard Double Ring (Navy + Gold Ring) */}
              <div className="flex flex-col sm:flex-row items-start gap-4 p-5 sm:p-6 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
                <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
                <div className="w-10 h-10 rounded-full bg-[#0c264d] text-[#ffd166] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166] mt-0.5">
                  <HeartHandshake className="w-5 h-5 text-[#ffd166]" color="#ffd166" strokeWidth={2.25} />
                </div>
                <div className="pr-2 flex-1 space-y-3">
                  <h3 className="text-[#0c264d] font-bold text-base">
                    Autonomy & Support
                  </h3>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    High school and college are about transitioning the responsibility from the parent/teacher directly to the student.
                  </p>
                  <div className="bg-[#f4f4f4]/70 p-4 rounded-lg border border-gray-200">
                    <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed">
                      <li>
                        <strong>The "Consultant" Approach:</strong> Parents should shift from managers to consultants, asking: <em>"What does your workload look like, and how can I support you?"</em>
                      </li>
                      <li>
                        <strong>De-stigmatizing Struggle:</strong> Openly discuss that feeling overwhelmed is normal, and that iterating on study habits is a sign of growth.
                      </li>
                      <li>
                        <strong>Utilizing Campus DSS:</strong> Normalize the use of collegiate Disability Support Services as a strategic, highly intelligent move—not a weakness.
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* ==========================================
              SECTION 4: READING AT HOME (Navy #0c264d — Icon-Free 3D Wide Blocks)
          ========================================== */}
          <section className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              Reading at Home
            </h2>

            {/* Preserved Oversized Graphic (> w-96) */}
            <ImageWithFallback
              src="/images/dyslexia/dyslexia-support-home-TAB-reading.webp"
              alt="Strategies for reading at home"
              className="block mx-auto w-full max-w-2xl h-auto mb-6 rounded-lg shadow-sm border border-[#0c264d] bg-white"
            />

            {/* 3 Wide Horizontal 3D Accent Blocks (Zero Inner Icons per V4 Navy Rule) */}
            <div className="max-w-5xl mx-auto space-y-4">
              <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
                <div className="pl-2">
                  <h3 className="text-[#0c264d] font-bold text-base mb-1 border-b border-gray-100 pb-1">
                    Read Aloud Together
                  </h3>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    Modeling fluent, expressive reading helps build vocabulary and comprehension without the cognitive strain of decoding.
                  </p>
                </div>
              </div>

              <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
                <div className="pl-2">
                  <h3 className="text-[#0c264d] font-bold text-base mb-1 border-b border-gray-100 pb-1">
                    High-Interest Materials
                  </h3>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    Allow reading choices based on passion—comic books, graphic novels, and magazines are all valid and engaging materials.
                  </p>
                </div>
              </div>

              <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
                <div className="pl-2">
                  <h3 className="text-[#0c264d] font-bold text-base mb-1 border-b border-gray-100 pb-1">
                    Audiobooks Count
                  </h3>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    Listening to audiobooks provides access to complex narratives and advanced vocabulary that may be above their independent reading level.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* ==========================================
              SECTION 5: SCHOOL COMMUNICATION (Gold #ffd166 — Rounded Square Badges + Open Bare Icons)
          ========================================== */}
          <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              School Communication
            </h2>

            {/* Preserved Oversized Graphic (> w-96) */}
            <ImageWithFallback
              src="/images/dyslexia/dyslexia-support-home-TAB-school.webp"
              alt="School communication and advocacy strategies"
              className="block mx-auto w-full max-w-2xl h-auto mb-8 rounded-lg shadow-sm border border-[#ffd166] bg-white"
            />

            {/* Subsection A: Teacher Check-ins — Alternating Rounded Square Badges */}
            <div className="max-w-5xl mx-auto mb-8">
              <h3 className="text-[#0c264d] font-bold text-xl mb-4 text-center">
                Teacher Check-ins
              </h3>

              <div className="space-y-4">
                {/* Standard Square Badge (Navy Fill, Explicit Gold Icon) */}
                <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
                  <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
                  <div className="w-10 h-10 rounded-lg bg-[#0c264d] text-[#ffd166] flex items-center justify-center shrink-0 shadow-sm mt-0.5">
                    <MessageSquare className="w-5 h-5 text-[#ffd166]" color="#ffd166" strokeWidth={2.25} />
                  </div>
                  <div className="pr-2 flex-1">
                    <h4 className="text-[#0c264d] font-bold text-base mb-1">
                      Align Strategies
                    </h4>
                    <p className="text-sm text-slate-700 leading-relaxed">
                      Maintain open, regular communication with teachers. Share what is working at home and ask for classroom updates.
                    </p>
                  </div>
                </div>

                {/* Inverted Square Badge (Gold Fill, Explicit Navy Icon + Crisp Border) */}
                <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
                  <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
                  <div className="w-10 h-10 rounded-lg bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 flex items-center justify-center shrink-0 shadow-sm mt-0.5">
                    <MapIcon className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
                  </div>
                  <div className="pr-2 flex-1">
                    <h4 className="text-[#0c264d] font-bold text-base mb-1">
                      Map Timelines
                    </h4>
                    <p className="text-sm text-slate-700 leading-relaxed">
                      For college-bound students, use meetings to proactively map out transition timelines and deadlines.
                    </p>
                  </div>
                </div>

                {/* Standard Square Badge (Navy Fill, Explicit Gold Icon) */}
                <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
                  <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
                  <div className="w-10 h-10 rounded-lg bg-[#0c264d] text-[#ffd166] flex items-center justify-center shrink-0 shadow-sm mt-0.5">
                    <FileText className="w-5 h-5 text-[#ffd166]" color="#ffd166" strokeWidth={2.25} />
                  </div>
                  <div className="pr-2 flex-1">
                    <h4 className="text-[#0c264d] font-bold text-base mb-1">
                      Update Evaluations
                    </h4>
                    <p className="text-sm text-slate-700 leading-relaxed">
                      Ensure psychoeducational evaluations remain current (universities typically require testing within three years).
                    </p>
                  </div>
                </div>

                {/* Inverted Square Badge (Gold Fill, Explicit Navy Icon + Crisp Border) */}
                <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
                  <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
                  <div className="w-10 h-10 rounded-lg bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 flex items-center justify-center shrink-0 shadow-sm mt-0.5">
                    <Megaphone className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
                  </div>
                  <div className="pr-2 flex-1">
                    <h4 className="text-[#0c264d] font-bold text-base mb-1">
                      Shift to Self-Advocacy
                    </h4>
                    <p className="text-sm text-slate-700 leading-relaxed">
                      Gradually hand over the reins toward student-led meetings to build university-level independence.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Subsection B: IEP & 504 Advocacy — Bare High-Contrast Open Icons */}
            <div className="max-w-5xl mx-auto">
              <h3 className="text-[#0c264d] font-bold text-xl mb-4 text-center">
                IEP & 504 Advocacy
              </h3>

              <div className="space-y-4">
                <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
                  <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
                  <ClipboardList className="w-6 h-6 text-[#0c264d] shrink-0 mt-0.5 ml-2" color="#0c264d" strokeWidth={2.25} />
                  <div className="flex-1">
                    <h4 className="text-[#0c264d] font-bold text-base mb-1">
                      Meeting Preparation
                    </h4>
                    <p className="text-sm text-slate-700 leading-relaxed">
                      Prepare thoroughly for school meetings to effectively advocate for necessary accommodations.
                    </p>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
                  <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
                  <Smartphone className="w-6 h-6 text-[#0c264d] shrink-0 mt-0.5 ml-2" color="#0c264d" strokeWidth={2.25} />
                  <div className="flex-1">
                    <h4 className="text-[#0c264d] font-bold text-base mb-1">
                      Digital Organization
                    </h4>
                    <p className="text-sm text-slate-700 leading-relaxed">
                      Keep a dedicated folder of documents on your computer or phone for quick reference during meetings.
                    </p>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
                  <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
                  <Archive className="w-6 h-6 text-[#0c264d] shrink-0 mt-0.5 ml-2" color="#0c264d" strokeWidth={2.25} />
                  <div className="flex-1">
                    <h4 className="text-[#0c264d] font-bold text-base mb-1">
                      Physical Binder
                    </h4>
                    <p className="text-sm text-slate-700 leading-relaxed">
                      If you prefer paper copies, maintain an organized binder of all evaluations, work samples, and formal communications.
                    </p>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
                  <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
                  <Zap className="w-6 h-6 text-[#0c264d] shrink-0 mt-0.5 ml-2" color="#0c264d" strokeWidth={2.25} />
                  <div className="flex-1">
                    <h4 className="text-[#0c264d] font-bold text-base mb-1">
                      Actionable Advocacy
                    </h4>
                    <p className="text-sm text-slate-700 leading-relaxed">
                      Use these organized records to clearly demonstrate the student's progress and secure necessary interventions.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* BOTTOM BACK BUTTON (Immediately Before References) */}
          <div className="mt-8 mb-12 flex justify-end w-full clear-both">
            <button
              type="button"
              onClick={() => setCurrentArticle?.('dyslexia')}
              className="bg-[#ffd166] hover:bg-[#0c264d] text-[#0c264d] hover:text-white font-normal py-3 px-6 rounded-lg transition-colors duration-200 flex items-center gap-2 whitespace-nowrap shrink-0 shadow-sm"
            >
              <span className="text-xl">←</span>
              All About Dyslexia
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
                className="list-none text-xs space-y-3 text-slate-600 leading-relaxed p-0 m-0"
                style={{ textIndent: 0 }}
              >
                <li>
                  Aronson, A. G. (2010). New perspectives on reading intervention through audiobook technology. <i>Reading Psychology</i>.
                </li>
                <li>
                  Bus, A. G., et al. (1995). Joint book reading makes for success in learning to read: A meta-analysis on intergenerational transmission of literacy. <i>Review of Educational Research</i>.
                </li>
                <li>
                  Cooper, H., et al. (2006). Does homework improve academic achievement? A synthesis of research, 1987–2003. <i>Review of Educational Research</i>.
                </li>
                <li>
                  Epstein, J. L. (2001). <i>School, family, and community partnerships: Preparing educators and improving schools</i>. Westview Press.
                </li>
                <li>
                  Epstein, J. L., & Van Voorhis, F. L. (2001). More than minutes: Teachers' roles in designing homework. <i>Educational Psychologist</i>.
                </li>
                <li>
                  Garriott, P. P., et al. (2000). Teachers as parents, parents as children: What's wrong with this picture? <i>Preventing School Failure</i>.
                </li>
                <li>
                  Guthrie, J. T., & Humenick, N. M. (2004). Motivating students to read: Evidence for classroom practices that increase reading motivation and achievement. In <i>The voice of evidence in reading research</i>. Paul H. Brookes.
                </li>
              </ul>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </article>
  );
}