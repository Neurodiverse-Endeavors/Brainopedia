import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../../ui/tabs';
import { ImageWithFallback } from '../../../figma/ImageWithFallback';

interface SupportTechnologyProps {
  setCurrentArticle?: (article: string) => void;
}

export function SupportTechnology({ setCurrentArticle }: SupportTechnologyProps) {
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
      <Tabs defaultValue="technology" className="w-full">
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

        <TabsContent value="technology" className="space-y-8 animate-fadeIn">
          {/* ==========================================
              SECTION 1: ASSISTIVE TECHNOLOGY (Navy #0c264d — Icon-Free Split-Rail 3D Dossier Cards)
          ========================================== */}
          <section className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              Assistive Technology
            </h2>

            <div className="max-w-5xl mx-auto space-y-6">
              {/* READING TECHNOLOGY */}
              <div className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
                <div className="p-6 pl-7 space-y-6">
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                    <div className="lg:col-span-4 lg:border-r lg:border-gray-200 lg:pr-6 space-y-2.5">
                      <span className="inline-block text-xs uppercase tracking-wider font-bold text-[#0A9DC4]">
                        Input & Access
                      </span>
                      <h3 className="font-bold text-[#0c264d] text-xl">
                        Reading Technology
                      </h3>
                      <p className="text-sm text-slate-700 leading-relaxed">
                        Assistive tools designed to bypass visual decoding, allowing users to comprehend complex text through audio or enhanced formatting.
                      </p>
                    </div>

                    <div className="lg:col-span-8 bg-[#f4f4f4]/70 p-5 rounded-lg border border-gray-200 space-y-3">
                      <div className="text-xs uppercase tracking-wider font-bold text-[#0c264d] border-b border-gray-200 pb-1.5">
                        Core Tools
                      </div>
                      <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2.5 leading-relaxed">
                        <li>
                          <strong>Text-to-speech:</strong> NaturalReader, Voice Dream Reader, Kurzweil 3000.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup>
                        </li>
                        <li>
                          <strong>OCR:</strong> Converts images and physical PDFs into readable, spoken text.
                        </li>
                        <li>
                          <strong>E-books:</strong> Kindle or iPad with customized accessibility fonts and spacing.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup>
                        </li>
                        <li>
                          <strong>Reading pens:</strong> C-Pen Reader physically scans and reads text aloud.
                        </li>
                      </ul>
                    </div>
                  </div>

                  {/* Preserved Oversized Graphic (> w-96) */}
                  <ImageWithFallback
                    src="/images/dyslexia/dyslexia-support-techtools-TAB-reading.webp"
                    alt="tech reading tools"
                    className="block mx-auto w-full max-w-2xl h-auto rounded-lg shadow-sm border border-[#0c264d] bg-white"
                  />
                </div>
              </div>

              {/* WRITING TECHNOLOGY */}
              <div className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
                <div className="p-6 pl-7 space-y-6">
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                    <div className="lg:col-span-4 lg:border-r lg:border-gray-200 lg:pr-6 space-y-2.5">
                      <span className="inline-block text-xs uppercase tracking-wider font-bold text-[#0c264d]">
                        Output & Composition
                      </span>
                      <h3 className="font-bold text-[#0c264d] text-xl">
                        Writing Technology
                      </h3>
                      <p className="text-sm text-slate-700 leading-relaxed">
                        Tools that remove the friction of spelling and grammar mechanics, enabling users to get their ideas onto the page quickly and accurately.
                      </p>
                    </div>

                    <div className="lg:col-span-8 bg-[#f4f4f4]/70 p-5 rounded-lg border border-gray-200 space-y-3">
                      <div className="text-xs uppercase tracking-wider font-bold text-[#0c264d] border-b border-gray-200 pb-1.5">
                        Core Tools
                      </div>
                      <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2.5 leading-relaxed">
                        <li>
                          <strong>Speech-to-text:</strong> Google Docs voice typing, built-in Windows/Mac dictation.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup>
                        </li>
                        <li>
                          <strong>Word prediction:</strong> Co:Writer, Read&Write (anticipates words to reduce keystrokes).
                        </li>
                        <li>
                          <strong>Grammar checkers:</strong> Grammarly, ProWritingAid (catches contextual errors).<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">4</sup>
                        </li>
                      </ul>
                    </div>
                  </div>

                  {/* Preserved Oversized Graphic (> w-96) */}
                  <ImageWithFallback
                    src="/images/dyslexia/dyslexia-support-techtools-TAB-writing.webp"
                    alt="tech writing tools"
                    className="block mx-auto w-full max-w-2xl h-auto rounded-lg shadow-sm border border-[#0c264d] bg-white"
                  />
                </div>
              </div>

              {/* ORGANIZATION TOOLS */}
              <div className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
                <div className="p-6 pl-7 space-y-6">
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                    <div className="lg:col-span-4 lg:border-r lg:border-gray-200 lg:pr-6 space-y-2.5">
                      <span className="inline-block text-xs uppercase tracking-wider font-bold text-[#0A9DC4]">
                        Planning & Study
                      </span>
                      <h3 className="font-bold text-[#0c264d] text-xl">
                        Organization Tools
                      </h3>
                      <p className="text-sm text-slate-700 leading-relaxed">
                        Digital systems designed to support executive function, helping users centralize schedules, tasks, and reference materials.
                      </p>
                    </div>

                    <div className="lg:col-span-8 bg-[#f4f4f4]/70 p-5 rounded-lg border border-gray-200 space-y-3">
                      <div className="text-xs uppercase tracking-wider font-bold text-[#0c264d] border-b border-gray-200 pb-1.5">
                        Core Tools
                      </div>
                      <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2.5 leading-relaxed">
                        <li>
                          <strong>Organizers:</strong> Google Calendar, Trello, Notion for visual task management.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">5</sup>
                        </li>
                        <li>
                          <strong>Note-taking:</strong> OneNote, Notability (syncs audio recordings with written notes).<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">6</sup>
                        </li>
                        <li>
                          <strong>Study apps:</strong> Quizlet, Evernote for spaced repetition and file storage.
                        </li>
                      </ul>
                    </div>
                  </div>

                  {/* Preserved Oversized Graphic (> w-96) */}
                  <ImageWithFallback
                    src="/images/dyslexia/dyslexia-support-techtools-TAB-organize-tools.webp"
                    alt="tech organization tools"
                    className="block mx-auto w-full max-w-xl h-auto rounded-lg shadow-sm border border-[#0c264d] bg-white"
                  />
                </div>
              </div>
            </div>
          </section>

          {/* ==========================================
              SECTION 2: AI & SMART ASSISTANTS (Dark Cyan #0A9DC4 — Split-Rail 4 / 8 Dossier)
          ========================================== */}
          <section className="bg-[#0A9DC4]/15 border-2 border-[#0A9DC4] rounded-xl p-6 shadow-sm flow-root">
            <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Left Anchor Rail */}
              <div className="lg:col-span-4 bg-white rounded-xl border border-[#0c264d]/15 p-6 shadow-sm space-y-3">
                <span className="inline-block text-xs uppercase tracking-wider font-bold px-3 py-1 rounded bg-[#0c264d] text-white">
                  Modern AI Workflow
                </span>
                <h2 className="text-[#0c264d] font-bold text-2xl leading-snug">
                  AI & Smart Assistants
                </h2>
                <p className="text-sm text-slate-700 leading-relaxed">
                  Because the dyslexic brain excels at big-picture thinking but gets bogged down by spelling and working memory, building a modern AI workflow can completely remove the friction of traditional reading and writing.
                </p>
              </div>

              {/* Right Content Rail: 3 Wide Stacked Dossier Blocks */}
              <div className="lg:col-span-8 space-y-4">
                {/* Audio-First Capture */}
                <div className="bg-white rounded-xl border border-[#0c264d]/15 p-5 sm:p-6 shadow-sm space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-gray-100">
                    <h3 className="text-[#0c264d] font-bold text-lg">
                      Audio-First Capture
                    </h3>
                    <span className="text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded bg-[#0A9DC4] text-white whitespace-nowrap shrink-0">
                      Voice Drafting
                    </span>
                  </div>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    Bypass the "blank page" entirely. These tools let you think out loud, ramble, and lose your train of thought, then automatically rewrite your audio into clear, structured text.
                  </p>
                  <div className="bg-[#f4f4f4]/70 p-4 rounded-lg border border-gray-200 space-y-2">
                    <div className="text-xs uppercase tracking-wider font-bold text-[#0c264d]">
                      Top Tools
                    </div>
                    <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed">
                      <li>
                        <strong>AudioPen:</strong> Strips out filler words and structures messy thoughts. Works flawlessly in the browser or via dedicated apps on macOS Tahoe.
                      </li>
                      <li>
                        <strong>VoiceDash:</strong> Instant formatting for emails and essays without touching a keyboard.
                      </li>
                    </ul>
                  </div>
                </div>

                {/* Live Processing (High-Contrast Navy Spotlight Block) */}
                <div className="bg-[#0c264d] text-white rounded-xl p-5 sm:p-6 shadow-sm space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-white/20">
                    <h3 className="text-white font-bold text-lg">
                      Live Processing
                    </h3>
                    <span className="text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded bg-[#0A9DC4] text-white whitespace-nowrap shrink-0">
                      Real-Time Notes
                    </span>
                  </div>
                  <p className="text-sm text-white/90 leading-relaxed">
                    Trying to listen and write simultaneously taxes working memory. These tools handle the transcription so the brain can focus purely on understanding concepts in real-time.
                  </p>
                  <div className="bg-white/10 p-4 rounded-lg border border-white/20 space-y-2">
                    <div className="text-xs uppercase tracking-wider font-bold text-white">
                      Top Tools
                    </div>
                    <ul className="list-disc ml-5 text-xs text-white/95 space-y-2 leading-relaxed">
                      <li>
                        <strong>Otter.ai:</strong> Live transcription that highlights text as it speaks (great multisensory support).
                      </li>
                      <li>
                        <strong>Glean:</strong> Syncs audio with slides. You just hit a "highlight" button when something important is said instead of typing.
                      </li>
                    </ul>
                  </div>
                </div>

                {/* Synthesis & Cleanup */}
                <div className="bg-white rounded-xl border border-[#0c264d]/15 p-5 sm:p-6 shadow-sm space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-gray-100">
                    <h3 className="text-[#0c264d] font-bold text-lg">
                      Synthesis & Cleanup
                    </h3>
                    <span className="text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded bg-[#0c264d] text-white whitespace-nowrap shrink-0">
                      Research & Editing
                    </span>
                  </div>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    Your personal research and editing crew. Use these tools to organize massive amounts of information without being forced to read walls of text.
                  </p>
                  <div className="bg-[#f4f4f4]/70 p-4 rounded-lg border border-gray-200 space-y-2">
                    <div className="text-xs uppercase tracking-wider font-bold text-[#0c264d]">
                      Top Tools
                    </div>
                    <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed">
                      <li>
                        <strong>NotebookLM:</strong> Upload PDFs and it generates study guides, mind maps, or even podcast-style audio summaries.
                      </li>
                      <li>
                        <strong>Claude/ChatGPT:</strong> Drop in disorganized notes and prompt it to "rewrite into a clear, hierarchical summary."
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* ==========================================
              SECTION 3: DIGITAL PERSONAL KNOWLEDGE MANAGEMENT SYSTEMS (Navy #0c264d — Icon-Free Split-Rail 3D Dossier)
          ========================================== */}
          <section className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              Digital Personal Knowledge Management Systems
            </h2>

            {/* Preserved Oversized Graphic (> w-96) with Verbatim Filename */}
            <ImageWithFallback
              src="/images/dyslexia/dyslexia-support-homesupportTAB-second-brain.webp"
              alt="Digital Second Brain Systems"
              className="block mx-auto w-full max-w-2xl h-auto mb-6 rounded-lg shadow-sm border border-[#0c264d] bg-white"
            />

            <p className="mb-8 text-sm text-slate-700 leading-relaxed text-center max-w-3xl mx-auto">
              These digital Personal Knowledge Management (PKM) systems move away from rigid folders. By treating notes like a visual, connected web, they perfectly match the dyslexic brain's associative, "big picture" thinking style.
            </p>

            {/* 2 Wide Split-Rail 3D Accent Blocks (Zero Inner Icons per V4 Navy Rule) */}
            <div className="max-w-5xl mx-auto space-y-5">
              {/* Zettelkasten Method */}
              <div className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
                <div className="p-6 pl-7 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                  <div className="lg:col-span-4 lg:border-r lg:border-gray-200 lg:pr-6 space-y-2.5">
                    <span className="inline-block text-xs uppercase tracking-wider font-bold text-[#0A9DC4]">
                      Associative Linking
                    </span>
                    <h3 className="font-bold text-[#0c264d] text-xl">
                      Zettelkasten (The "Slip-Box")
                    </h3>
                    <p className="text-sm text-slate-700 leading-relaxed">
                      Focuses on creating "atomic" (single-idea), deeply interconnected notes. Instead of putting a note in one specific folder, you link it directly to other related ideas, building a massive web of knowledge.
                    </p>
                  </div>

                  <div className="lg:col-span-8 bg-[#f4f4f4]/70 p-5 rounded-lg border border-gray-200 space-y-3">
                    <div className="text-xs uppercase tracking-wider font-bold text-[#0c264d] border-b border-gray-200 pb-1.5">
                      How it works & where to build
                    </div>
                    <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2.5 leading-relaxed">
                      <li>
                        <strong>Atomic Notes:</strong> Keep each note strictly to one single concept or thought.
                      </li>
                      <li>
                        <strong>Link Everything:</strong> Use tags and bi-directional links (like <code className="bg-white px-1.5 py-0.5 rounded text-[#0c264d] border border-[#0c264d]/20">[[topic]]</code>) to connect ideas instead of sorting them into folders.
                      </li>
                      <li>
                        <strong>Best Apps:</strong> <em>Obsidian</em>, <em>Roam Research</em>, and <em>Logseq</em> automatically generate a visual "graph view" of your links.
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Evergreen Notes */}
              <div className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
                <div className="p-6 pl-7 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                  <div className="lg:col-span-4 lg:border-r lg:border-gray-200 lg:pr-6 space-y-2.5">
                    <span className="inline-block text-xs uppercase tracking-wider font-bold text-[#0c264d]">
                      Living Knowledge
                    </span>
                    <h3 className="font-bold text-[#0c264d] text-xl">
                      Evergreen Notes
                    </h3>
                    <p className="text-sm text-slate-700 leading-relaxed">
                      Treats notes as a living, evolving web of personal knowledge that grows and matures over months. Rather than taking notes once and abandoning them, you continuously revisit and refine them.
                    </p>
                  </div>

                  <div className="lg:col-span-8 bg-[#f4f4f4]/70 p-5 rounded-lg border border-gray-200 space-y-3">
                    <div className="text-xs uppercase tracking-wider font-bold text-[#0c264d] border-b border-gray-200 pb-1.5">
                      How it works & where to build
                    </div>
                    <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2.5 leading-relaxed">
                      <li>
                        <strong>Concept-Oriented:</strong> Title notes as full ideas (e.g., "Visual notes reduce working memory load") rather than generic topics.
                      </li>
                      <li>
                        <strong>Continuous Cultivation:</strong> Regularly update old notes as you learn new information, changing your mind and adding context.
                      </li>
                      <li>
                        <strong>Best Apps:</strong> Works beautifully in <em>Obsidian</em>, <em>Notion</em>, or <em>Bear</em> where you can easily edit and re-link over time.
                      </li>
                    </ul>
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

            {/* CITED STUDIES: GREEN */}
            <div className="mb-6">
              <h4 className="text-sm uppercase tracking-wider text-[#10b981] font-bold mb-3 border-b border-[#10b981] border-opacity-20 pb-1">
                Cited Studies & Statistics
              </h4>
              <div
                className="text-xs space-y-3 text-slate-600 leading-relaxed"
                style={{ textIndent: 0 }}
              >
                <p>
                  1. Stodden, R. A., et al. (2012). Use of text-to-speech software to improve reading skills of high school struggling readers. <i>Procedia Computer Science</i>.
                </p>
                <p>
                  2. Schneps, M. H., et al. (2013). Shorter lines facilitate reading in those who struggle. <i>PloS One</i>.
                </p>
                <p>
                  3. MacArthur, C. A. (2009). Reflections on research on writing and technology for struggling writers. <i>Learning Disabilities Research & Practice</i>.
                </p>
                <p>
                  4. Grimes, D., & Warschauer, M. (2010). Utility in a fallible tool: A multi-site case study of automated writing evaluation. <i>The Journal of Technology, Learning and Assessment</i>.
                </p>
                <p>
                  5. Cumming, T. M., & Rodríguez, C. D. (2017). A meta-analysis of mobile technology supporting individuals with disabilities. <i>The Journal of Special Education Technology</i>.
                </p>
                <p>
                  6. Haydon, T., et al. (2011). A review of the effectiveness of guided notes for students who struggle learning academic content. <i>Preventing School Failure</i>.
                </p>
              </div>
            </div>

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
                  Drasgow, E., et al. (2001). Developing legally correct and educationally appropriate IEPs. <i>Remedial and Special Education</i>.
                </li>
                <li>
                  Individuals with Disabilities Education Act, 20 U.S.C. § 1400 (2004).
                </li>
                <li>
                  Section 504 of the Rehabilitation Act of 1973, 29 U.S.C. § 794.
                </li>
                <li>
                  Yell, M. L., & Bateman, D. F. (2017). Endrew F. v. Douglas County School District (2017): FAPE and the U.S. Supreme Court. <i>Teaching Exceptional Children</i>.
                </li>
                <li>
                  Zirkel, P. A. (2009). What does the law say? Section 504, the ADA, and the schools. <i>Teaching Exceptional Children</i>.
                </li>
              </ul>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </article>
  );
}