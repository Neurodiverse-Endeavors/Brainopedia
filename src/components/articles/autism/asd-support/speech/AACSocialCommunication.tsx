import {
  Compass,
  Layers,
  MessageSquare,
  MonitorSmartphone,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { ImageWithFallback } from '../../../../figma/ImageWithFallback';

interface AACSocialCommunicationProps {
  setCurrentArticle?: (article: string) => void;
  isTab?: boolean;
}

export function AACSocialCommunication({
  setCurrentArticle,
  isTab = false,
}: AACSocialCommunicationProps) {
  return (
    <div className="space-y-8 text-[#0c264d] font-spartan w-full max-w-full min-w-0 animate-fadeIn">
      {/* 1. HEADER WRAPPER (Omitted When Mounted as Tab 6 Inside SpeechPathwaysHub) */}
      {!isTab && (
        <div className="pb-6 border-b-4 border-[#0c264d] mb-8 mt-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <h1 className="text-2xl lg:text-3xl font-normal text-[#0c264d] leading-tight min-w-0">
            Using AAC for Social Communication
          </h1>
          <button
            type="button"
            onClick={() => setCurrentArticle?.('autism-speech-therapy')}
            className="bg-[#ffd166] hover:bg-[#0c264d] text-[#0c264d] hover:text-white font-normal py-2.5 px-4 rounded-lg transition-colors duration-200 flex items-center gap-1.5 whitespace-nowrap shrink-0 shadow-sm self-start md:self-center text-sm"
          >
            <span className="text-lg leading-none">←</span>
            All About Autism
          </button>
        </div>
      )}

      {/* INTRO BELOW HEADER / TAB BAR (Strictly Left-Aligned + V5.29 16:9 Intro Video) */}
      <div className="mb-8 text-left space-y-4">
        <p className="text-sm text-slate-700 leading-relaxed text-left">
          Augmentative and Alternative Communication (AAC) is often introduced narrowly for requesting snacks or answering classroom prompts, yet social connection thrives on sharing humor, boundaries, opinions, and favorite interests.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup> Whether an autistic person is nonspeaking, learns in whole gestalt scripts, or speaks most days and uses AAC during burnout or situational mutism, low-pressure modeling and conversational shortcuts make social AAC feel natural rather than performative.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2, 3, 4</sup>
        </p>

        {/* V5.29 Two-Div 16:9 Intro Video Wrapper */}
        <div className="max-w-2xl mx-auto w-full my-6">
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
            <div className="bg-[#f4f4f4] px-5 py-3 border-b border-gray-200 flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs uppercase tracking-wider font-bold text-[#0c264d]">
                Introductory SLP Walkthrough
              </span>
              <span className="inline-block max-w-full bg-[#0c264d] text-[#ffd166] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded leading-snug">
                The Speech Scoop
              </span>
            </div>
            <div className="p-4 space-y-3">
              <h3 className="text-[#0c264d] font-bold text-base text-left">
                Featured Video: Getting Started With AAC — Setup &amp; Live Modeling Basics
              </h3>
              <div className="relative w-full overflow-hidden pt-[56.25%] rounded-lg shadow-inner border border-[#0c264d] border-opacity-10 bg-slate-50">
                <iframe
                  className="absolute top-0 left-0 w-full h-full rounded-lg"
                  src="https://www.youtube.com/embed/YQClChMaLFM?rel=0"
                  title="Getting Started With AAC: What Parents Need to Know From an SLP"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
              <p className="text-xs text-slate-700 leading-relaxed text-left">
                In this practical starter overview, <em>The Speech Scoop</em> walks through protecting a dedicated communication tablet, keeping the device accessible as the communicator&apos;s voice, and modeling core words naturally during everyday routines.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* SECTION 1: FRAMING AAC DIRECTLY TO THE AUTISTIC PERSON (Gold Outer Card — Architectural Bento Mosaic With Unringed Rounded-Square Badges) */}
      <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          How to Frame Social AAC to the Autistic Person
        </h2>

        <ImageWithFallback
          src="/images/autism/autism-support-aac-social-framing.webp"
          alt="Illustration showing a tablet AAC core grid alongside a printed backup board used during relaxed side-by-side connection"
          className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#ffd166]"
        />

        <p className="text-sm text-slate-700 leading-relaxed text-left mb-8 max-w-3xl mx-auto">
          Before teaching folder navigation or conversation strategies, set clear expectations that remove testing pressure. How you explain the device shifts depending on whether the communicator learns best through brief touch-modeled demonstrations or collaborative discussion.
        </p>

        {/* Architectural Bento Mosaic (2 Even Top Tiles + Full-Width Foundation Tile — Replaces Wide Stacked Rows) */}
        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* Bento Tile 1 — Standard Navy Rounded-Square Badge */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex flex-col justify-between">
            <div>
              <div className="bg-[#f4f4f4] px-5 py-3 border-b border-gray-200 flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs uppercase tracking-wider font-bold text-[#0c264d]">
                  Touch-Modeled Entry
                </span>
                <span className="inline-block max-w-full bg-[#0c264d] text-[#ffd166] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded leading-snug">
                  Emerging Users
                </span>
              </div>
              <div className="p-5 space-y-3">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-lg bg-[#0c264d] text-[#ffd166] flex items-center justify-center shrink-0 shadow-sm">
                    <MessageSquare className="w-5 h-5 text-[#ffd166]" color="#ffd166" strokeWidth={2.25} />
                  </div>
                  <h3 className="text-[#0c264d] font-bold text-base leading-snug text-left">
                    Emerging Communicators &amp; Higher Support Needs: Keep Words Brief + Touch-Model
                  </h3>
                </div>
                <p className="text-xs text-slate-700 leading-relaxed text-left">
                  Long verbal explanations can create auditory overload. Pair one short, warm sentence with 1–2 live button taps on their screen: <em>&ldquo;This is your talker—your words live here. You can tell me &lsquo;stop,&rsquo; &lsquo;funny,&rsquo; &lsquo;let&apos;s go,&rsquo; or share your favorite things whenever you want.&rdquo;</em>
                </p>
              </div>
            </div>
            <div className="px-5 pb-5">
              <div className="bg-[#f4f4f4]/70 rounded-lg p-3 border-t-2 border-[#0c264d]">
                <p className="text-xs text-slate-700 leading-relaxed text-left">
                  <strong className="text-[#0c264d]">First Impression:</strong> Show what the buttons do in real life instead of explaining folder menus aloud.
                </p>
              </div>
            </div>
          </div>

          {/* Bento Tile 2 — Inverted Gold Rounded-Square Badge (Explicit Navy Icon Contrast) */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex flex-col justify-between">
            <div>
              <div className="bg-[#f4f4f4] px-5 py-3 border-b border-gray-200 flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs uppercase tracking-wider font-bold text-[#0c264d]">
                  Part-Time &amp; Multimodal
                </span>
                <span className="inline-block max-w-full bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded leading-snug">
                  Energy Saver
                </span>
              </div>
              <div className="p-5 space-y-3">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-lg bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 flex items-center justify-center shrink-0 shadow-sm">
                    <MonitorSmartphone className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
                  </div>
                  <h3 className="text-[#0c264d] font-bold text-base leading-snug text-left">
                    Speaking &amp; Part-Time Users: Frame AAC as an Energy-Saving Option
                    <sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">4</sup>
                  </h3>
                </div>
                <p className="text-xs text-slate-700 leading-relaxed text-left">
                  Many speaking teens and adults hesitate to try AAC because they worry they aren&apos;t &ldquo;nonspeaking enough.&rdquo; Address that directly: <em>&ldquo;Speaking part of the time doesn&apos;t disqualify you from AAC. When mouth speech takes too much energy or loud rooms make words stick, tapping or typing lets you stay in the hangout without burning out.&rdquo;</em><sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">4</sup>
                </p>
              </div>
            </div>
            <div className="px-5 pb-5">
              <div className="bg-[#f4f4f4]/70 rounded-lg p-3 border-t-2 border-[#ffd166]">
                <p className="text-xs text-slate-700 leading-relaxed text-left">
                  <strong className="text-[#0c264d]">No Gatekeeping:</strong> Switching between mouth speech and AAC inside the same hangout is normal and healthy.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">4</sup>
                </p>
              </div>
            </div>
          </div>

          {/* Full-Width Foundation Tile — Standard Navy Rounded-Square Badge */}
          <div className="lg:col-span-2 bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
            <div className="bg-[#f4f4f4] px-5 py-3 border-b border-gray-200 flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs uppercase tracking-wider font-bold text-[#0c264d]">
                Autonomy &amp; Ownership
              </span>
              <span className="inline-block max-w-full bg-[#0c264d] text-[#ffd166] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded leading-snug">
                Zero-Quiz Rule
              </span>
            </div>
            <div className="p-5 flex flex-col sm:flex-row items-start gap-4">
              <div className="w-10 h-10 rounded-lg bg-[#0c264d] text-[#ffd166] flex items-center justify-center shrink-0 shadow-sm mt-0.5">
                <ShieldCheck className="w-5 h-5 text-[#ffd166]" color="#ffd166" strokeWidth={2.25} />
              </div>
              <div className="min-w-0 space-y-1.5">
                <h3 className="text-[#0c264d] font-bold text-base text-left">
                  Set a Zero-Quiz Ground Rule From Day One
                </h3>
                <p className="text-xs text-slate-700 leading-relaxed text-left">
                  Reassure the communicator—through both your words and your actions—that their AAC system belongs to them, not to adults running drills. Avoid grabbing their hand to force button presses, hiding folders as punishment, or requiring them to &ldquo;earn&rdquo; breaks by performing polite scripts.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: 7-STEP SOCIAL AAC ROADMAP (Navy Outer Card — Icon-Free Split-Rail Dossier) */}
      <section className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Step-by-Step Guide to Introducing &amp; Using AAC Socially
        </h2>

        <ImageWithFallback
          src="/images/autism/autism-support-aac-social-roadmap.webp"
          alt="Diagram illustrating the seven-step progression from core social layout setup and aided modeling to special-interest folders and quick-fire pacing buttons"
          className="block mx-auto w-full max-w-3xl h-auto mb-6 rounded-lg shadow-sm border border-[#0c264d]"
        />

        <p className="text-sm text-slate-700 leading-relaxed text-left mb-8 max-w-3xl mx-auto">
          Moving from basic setup to genuine back-and-forth hangout communication works best as an unhurried progression. Follow these seven ordered steps to build trust, motor familiarity, and real-world conversational control.
        </p>

        {/* Icon-Free Split-Rail Dossier (4 / 8 Layout Inside Navy Outer Card) */}
        <div className="max-w-5xl mx-auto space-y-4">
          {/* Step 1 */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-gray-200">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="lg:col-span-4 min-w-0 bg-[#f4f4f4]/70 p-5 pl-6 flex flex-col justify-center gap-2">
              <span className="inline-block max-w-full bg-[#0c264d] text-[#ffd166] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded leading-snug self-start">
                Step 1 · Grid Setup
              </span>
              <h3 className="text-[#0c264d] font-bold text-base">
                Set Up Social Vocabulary &amp; Lock the Layout
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed text-left">
                Fixed button positions build automatic motor memory
              </p>
            </div>
            <div className="lg:col-span-8 min-w-0 p-5 space-y-3">
              <p className="text-sm text-slate-700 leading-relaxed text-left">
                Before expecting social interaction, stock the device with words worth socializing with and keep core buttons in consistent grid locations so tapping becomes muscle memory rather than a visual hunt.
              </p>
              <ul className="list-disc ml-5 text-xs text-slate-700 space-y-1.5 leading-relaxed text-left">
                <li><strong className="text-[#0c264d]">Anchor High-Frequency Core Words:</strong> Keep flexible social words (<em>look, like, don&apos;t like, stop, wait, funny, different, help, go</em>) in fixed positions on the home grid.</li>
                <li><strong className="text-[#0c264d]">Personalize Age-Respecting Fringe Folders:</strong> Add favorite topics, family and pet names, sensory states (<em>too loud, need quiet</em>), and natural slang or humor that matches the person&apos;s actual age (a teen typically wants <em>&ldquo;No way&rdquo;</em> or <em>&ldquo;Bruh,&rdquo;</em> not preschool phrasing).</li>
                <li><strong className="text-[#0c264d]">Keep Paper Backups Within Reach:</strong> Pair the charged device with a matching laminated paper core board for bright outdoor glare, water play, or dead batteries.</li>
              </ul>
            </div>
          </div>

          {/* Step 2 */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-gray-200">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
            <div className="lg:col-span-4 min-w-0 bg-[#f4f4f4]/70 p-5 pl-6 flex flex-col justify-center gap-2">
              <span className="inline-block max-w-full bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded leading-snug self-start">
                Step 2 · Live Modeling
              </span>
              <h3 className="text-[#0c264d] font-bold text-base">
                Explain by Modeling Without Expectation
                <sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup>
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed text-left">
                Aided language input during real moments
              </p>
            </div>
            <div className="lg:col-span-8 min-w-0 p-5 space-y-3">
              <p className="text-sm text-slate-700 leading-relaxed text-left">
                Research on aided language modeling shows that emerging AAC users learn how social words work primarily by watching communication partners use the system naturally in everyday contexts.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup>
              </p>
              <ul className="list-disc ml-5 text-xs text-slate-700 space-y-1.5 leading-relaxed text-left">
                <li><strong className="text-[#0c264d]">Tap Key Words as You Speak:</strong> While hanging out side-by-side, tap 1–2 icons on their screen as you talk naturally (e.g., tapping <strong>look + fast</strong> while saying, <em>&ldquo;Look how fast that car went!&rdquo;</em>).</li>
                <li><strong className="text-[#0c264d]">Model One Step Above:</strong> If the learner currently taps single icons, model simple two-icon social combinations—then keep the moment moving without saying <em>&ldquo;Now you press it.&rdquo;</em></li>
                <li><strong className="text-[#0c264d]">Skip Hand-Over-Hand Guidance:</strong> Avoid physically guiding their hands or fingers so the AAC device stays linked to bodily autonomy rather than compliance.</li>
              </ul>
            </div>
          </div>

          {/* Step 3 */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-gray-200">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="lg:col-span-4 min-w-0 bg-[#f4f4f4]/70 p-5 pl-6 flex flex-col justify-center gap-2">
              <span className="inline-block max-w-full bg-[#0c264d] text-[#ffd166] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded leading-snug self-start">
                Step 3 · Agency First
              </span>
              <h3 className="text-[#0c264d] font-bold text-base">
                Start With High-Trust Boundary &amp; Autonomy Words
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed text-left">
                Immediate cause-and-effect respect builds buy-in
              </p>
            </div>
            <div className="lg:col-span-8 min-w-0 p-5 space-y-3">
              <p className="text-sm text-slate-700 leading-relaxed text-left">
                Polite etiquette words (<em>&ldquo;hello,&rdquo; &ldquo;please,&rdquo; &ldquo;thank you&rdquo;</em>) rarely motivate a new AAC user on their own. Begin social instruction with words that grant immediate control over what people around them are doing.
              </p>
              <ul className="list-disc ml-5 text-xs text-slate-700 space-y-1.5 leading-relaxed text-left">
                <li><strong className="text-[#0c264d]">Prioritize Refusal &amp; Space Buttons:</strong> Highlight <strong>stop</strong>, <strong>no</strong>, <strong>break</strong>, <strong>all done</strong>, <strong>mine</strong>, and <strong>give me space</strong> right on the top layer.</li>
                <li><strong className="text-[#0c264d]">Honor Exploratory Taps Immediately:</strong> Even if the user taps <em>&ldquo;stop&rdquo;</em> while exploring the grid, respond right away (<em>&ldquo;You told me &lsquo;stop&rsquo;—okay, I&apos;m pausing the music!&rdquo;</em>) so they experience real communicative power.</li>
              </ul>
            </div>
          </div>

          {/* Step 4 */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-gray-200">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
            <div className="lg:col-span-4 min-w-0 bg-[#f4f4f4]/70 p-5 pl-6 flex flex-col justify-center gap-2">
              <span className="inline-block max-w-full bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded leading-snug self-start">
                Step 4 · Social Moves
              </span>
              <h3 className="text-[#0c264d] font-bold text-base">
                Expand Beyond Requests Into Four Social Functions
                <sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup>
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed text-left">
                Reactions, opinions, play direction, and internal states
              </p>
            </div>
            <div className="lg:col-span-8 min-w-0 p-5 space-y-3">
              <p className="text-sm text-slate-700 leading-relaxed text-left">
                Janice Light&apos;s foundational AAC interaction framework highlights that communication is built for <em>social closeness</em> and <em>information sharing</em>—not only getting basic wants met.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup> Model four low-pressure social moves during daily routines:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="bg-[#f4f4f4]/70 rounded-lg p-3.5 border-t-2 border-[#0c264d]">
                  <h4 className="text-[#0c264d] font-bold text-xs mb-1">
                    Reactions &amp; Commentary
                  </h4>
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    <em>&ldquo;Awesome,&rdquo; &ldquo;Uh-oh,&rdquo; &ldquo;That&apos;s hilarious,&rdquo; &ldquo;Weird,&rdquo; &ldquo;So cool&rdquo;</em>
                  </p>
                </div>
                <div className="bg-[#f4f4f4]/70 rounded-lg p-3.5 border-t-2 border-[#ffd166]">
                  <h4 className="text-[#0c264d] font-bold text-xs mb-1">
                    Opinions &amp; Preferences
                  </h4>
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    <em>&ldquo;I love this,&rdquo; &ldquo;Not that one,&rdquo; &ldquo;Boring,&rdquo; &ldquo;My favorite&rdquo;</em>
                  </p>
                </div>
                <div className="bg-[#f4f4f4]/70 rounded-lg p-3.5 border-t-2 border-[#ffd166]">
                  <h4 className="text-[#0c264d] font-bold text-xs mb-1">
                    Playful Partner Direction
                  </h4>
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    <em>&ldquo;Watch this,&rdquo; &ldquo;Your turn,&rdquo; &ldquo;Do it again,&rdquo; &ldquo;Come sit here&rdquo;</em>
                  </p>
                </div>
                <div className="bg-[#f4f4f4]/70 rounded-lg p-3.5 border-t-2 border-[#0c264d]">
                  <h4 className="text-[#0c264d] font-bold text-xs mb-1">
                    Internal &amp; Sensory States
                  </h4>
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    <em>&ldquo;Tired,&rdquo; &ldquo;Too bright,&rdquo; &ldquo;Excited,&rdquo; &ldquo;Need a quiet break&rdquo;</em>
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Step 5 */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-gray-200">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="lg:col-span-4 min-w-0 bg-[#f4f4f4]/70 p-5 pl-6 flex flex-col justify-center gap-2">
              <span className="inline-block max-w-full bg-[#0c264d] text-[#ffd166] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded leading-snug self-start">
                Step 5 · Deep Interests
              </span>
              <h3 className="text-[#0c264d] font-bold text-base">
                Build Special-Interest Pages &amp; Pre-Saved Scripts
                <sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2, 4</sup>
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed text-left">
                Shared enthusiasm, gestalt chunks, and outing scripts
              </p>
            </div>
            <div className="lg:col-span-8 min-w-0 p-5 space-y-3">
              <p className="text-sm text-slate-700 leading-relaxed text-left">
                For many autistic communicators, genuine social bonding happens through shared enthusiasm and &ldquo;info-dumping&rdquo; about passionate interests. Co-design folders stocked with rich topic vocabulary and ready-to-tap openers like <em>&ldquo;Want to see what I built?&rdquo;</em> or <em>&ldquo;Ask me about...&rdquo;</em>
              </p>
              <ul className="list-disc ml-5 text-xs text-slate-700 space-y-1.5 leading-relaxed text-left">
                <li><strong className="text-[#0c264d]">For Gestalt Language Processors (GLPs):</strong> Program whole, emotion-linked phrases, favorite media or song lines, and expressive interjections rather than forcing word-by-word sentence assembly.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup></li>
                <li><strong className="text-[#0c264d]">For Teens &amp; Adults Pre-Scripting Outings:</strong> Show how to save branching conversation scripts ahead of gaming chats, club meetings, ordering food, or medical visits to lower anticipatory social drain.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">4</sup></li>
              </ul>
            </div>
          </div>

          {/* Step 6 */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-gray-200">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
            <div className="lg:col-span-4 min-w-0 bg-[#f4f4f4]/70 p-5 pl-6 flex flex-col justify-center gap-2">
              <span className="inline-block max-w-full bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded leading-snug self-start">
                Step 6 · Live Pacing
              </span>
              <h3 className="text-[#0c264d] font-bold text-base">
                Teach Floor-Holding, Callback &amp; Repair Tools
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed text-left">
                Quick-fire buttons that keep spoken chats from rushing past
              </p>
            </div>
            <div className="lg:col-span-8 min-w-0 p-5 space-y-3">
              <p className="text-sm text-slate-700 leading-relaxed text-left">
                Spoken conversations move quickly, and AAC users often get interrupted while navigating folders or typing. Walk the user through a dedicated <strong>Quick-Fires / Chat Management</strong> bar with four real-time tools:
              </p>
              <ul className="list-disc ml-5 text-xs text-slate-700 space-y-1.5 leading-relaxed text-left">
                <li><strong className="text-[#0c264d]">Floor-Holders:</strong> <em>&ldquo;One second—I&apos;m typing&rdquo;</em> or <em>&ldquo;Hold on, I want to add something.&rdquo;</em></li>
                <li><strong className="text-[#0c264d]">Topic Callbacks:</strong> <em>&ldquo;Going back to what you just said...&rdquo;</em> when spoken topics shift before a message is ready.</li>
                <li><strong className="text-[#0c264d]">Quick Repairs:</strong> <em>&ldquo;Wrong button,&rdquo; &ldquo;Not quite what I meant,&rdquo;</em> or <em>&ldquo;Let me spell it.&rdquo;</em></li>
                <li><strong className="text-[#0c264d]">Mode-Switch Cues:</strong> <em>&ldquo;Resting my voice—using AAC right now&rdquo;</em> or <em>&ldquo;I&apos;m listening, just low on social battery.&rdquo;</em><sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">4</sup></li>
              </ul>
            </div>
          </div>

          {/* Step 7 */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-gray-200">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="lg:col-span-4 min-w-0 bg-[#f4f4f4]/70 p-5 pl-6 flex flex-col justify-center gap-2">
              <span className="inline-block max-w-full bg-[#0c264d] text-[#ffd166] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded leading-snug self-start">
                Step 7 · Parallel Practice
              </span>
              <h3 className="text-[#0c264d] font-bold text-base">
                Practice Side-by-Side &amp; Coach Social Partners
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed text-left">
                Low-demand parallel hangouts and patient listeners
              </p>
            </div>
            <div className="lg:col-span-8 min-w-0 p-5 space-y-3">
              <p className="text-sm text-slate-700 leading-relaxed text-left">
                Practice social AAC during relaxed, parallel activities where nobody is required to sit face-to-face or sustain eye contact—such as building sets, co-op video games, watching short clips, crafting, or walking together.
              </p>
              <ul className="list-disc ml-5 text-xs text-slate-700 space-y-1.5 leading-relaxed text-left">
                <li><strong className="text-[#0c264d]">Normalize Shared Use:</strong> Invite siblings or trusted friends to tap comments on the board during games so AAC feels like a normal social language in the room.</li>
                <li><strong className="text-[#0c264d]">Align Partner Habits:</strong> Remind listeners to wait quietly while a message is composed, skip guessing words unless invited, and welcome gestures, sounds, typing, and speech equally in the same hangout.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: TAILORING SOCIAL AAC ACROSS AUTISM PROFILES (Gold Outer Card — Architectural Bento With Bare Navy Icons) */}
      <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Tailoring Social AAC Across Autism Profiles
        </h2>

        <ImageWithFallback
          src="/images/autism/autism-support-aac-social-profiles.webp"
          alt="Comparison graphic showing tailored AAC starting setups for emerging symbol users, gestalt phrase processors, and text-to-speech teen or adult communicators"
          className="block mx-auto w-full max-w-3xl h-auto mb-6 rounded-lg shadow-sm border border-[#ffd166]"
        />

        <p className="text-sm text-slate-700 leading-relaxed text-left mb-8 max-w-3xl mx-auto">
          Different autistic learners thrive with different layouts. Matching the explanation style, screen organization, and starting social goals to an individual&apos;s processing profile keeps communication intuitive across support levels.
        </p>

        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Bento Tile 1: Profound Autism & Emerging Symbol Users */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex flex-col">
            <div className="bg-[#f4f4f4] px-5 py-3 border-b border-gray-200 flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs uppercase tracking-wider font-bold text-[#0c264d]">
                High Support Needs
              </span>
              <span className="inline-block max-w-full bg-[#0c264d] text-[#ffd166] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded leading-snug">
                Symbol &amp; Touch Access
              </span>
            </div>
            <div className="p-5 flex-1 space-y-3">
              <div className="flex items-start gap-3">
                <Compass className="w-6 h-6 text-[#0c264d] shrink-0 mt-0.5" color="#0c264d" strokeWidth={2.25} />
                <h3 className="text-[#0c264d] font-bold text-base">
                  Profound Autism &amp; Emerging Symbol Users
                </h3>
              </div>
              <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed text-left">
                <li><strong className="text-[#0c264d]">How to Introduce It:</strong> Use one short spoken line paired with live touch modeling and immediate attribution of meaning when they explore buttons.</li>
                <li><strong className="text-[#0c264d]">Best Starting Setup:</strong> Robust core grid sized comfortably for vision and motor reach, paired with high-contrast folders for favorite sensory items, people, and comfort needs.</li>
                <li><strong className="text-[#0c264d]">First Social Entry Points:</strong> Stopping an unwanted activity (<em>stop, break</em>), directing shared sensory play (<em>more, fast, again</em>), and concrete binary social choices.</li>
              </ul>
            </div>
          </div>

          {/* Bento Tile 2: Gestalt Language Processors */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex flex-col">
            <div className="bg-[#f4f4f4] px-5 py-3 border-b border-gray-200 flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs uppercase tracking-wider font-bold text-[#0c264d]">
                Top-Down Learners
              </span>
              <span className="inline-block max-w-full bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded leading-snug">
                Phrase &amp; Script Access
              </span>
            </div>
            <div className="p-5 flex-1 space-y-3">
              <div className="flex items-start gap-3">
                <Layers className="w-6 h-6 text-[#0c264d] shrink-0 mt-0.5" color="#0c264d" strokeWidth={2.25} />
                <h3 className="text-[#0c264d] font-bold text-base">
                  Gestalt Language Processors (GLPs)
                  <sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup>
                </h3>
              </div>
              <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed text-left">
                <li><strong className="text-[#0c264d]">How to Introduce It:</strong> Model whole, intonation-rich phrases tied to real emotional moments rather than isolated single-word drills.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup></li>
                <li><strong className="text-[#0c264d]">Best Starting Setup:</strong> Phrase-based buttons, favorite movie or song scripts, and relatable social chunks placed alongside core words so scripts can gradually mix and recombine.</li>
                <li><strong className="text-[#0c264d]">First Social Entry Points:</strong> Shared emotional exclamations (<em>&ldquo;No way!&rdquo;, &ldquo;Here we go!&rdquo;, &ldquo;Let&apos;s get out of here!&rdquo;</em>) and familiar household or play routines.</li>
              </ul>
            </div>
          </div>

          {/* Full-Width Bento Foundation Tile: Speaking & Intermittently Speaking Teens & Adults */}
          <div className="md:col-span-2 bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex flex-col">
            <div className="bg-[#f4f4f4] px-5 py-3 border-b border-gray-200 flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs uppercase tracking-wider font-bold text-[#0c264d]">
                Part-Time &amp; Multimodal Access
              </span>
              <span className="inline-block max-w-full bg-[#0c264d] text-[#ffd166] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded leading-snug">
                Text &amp; Quick-Fires
              </span>
            </div>
            <div className="p-5 space-y-3">
              <div className="flex items-start gap-3">
                <Users className="w-6 h-6 text-[#0c264d] shrink-0 mt-0.5" color="#0c264d" strokeWidth={2.25} />
                <div className="min-w-0">
                  <h3 className="text-[#0c264d] font-bold text-base mb-1">
                    Speaking &amp; Intermittently Speaking Teens and Adults
                    <sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">4</sup>
                  </h3>
                  <p className="text-sm text-slate-700 leading-relaxed text-left">
                    Many speaking autistic adolescents and adults experience periods where mouth speech becomes exhausting, delayed, or temporarily inaccessible due to sensory overload, burnout, or situational mutism.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">4</sup>
                  </p>
                </div>
              </div>
              <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed text-left">
                <li><strong className="text-[#0c264d]">How to Introduce It:</strong> Collaborate on AAC as a stigma-free, energy-conserving tool they control rather than an all-or-nothing choice between speaking and typing.</li>
                <li><strong className="text-[#0c264d]">Best Starting Setup:</strong> Phone- or tablet-based text-to-speech apps with customizable voices, word prediction, saved quick-fire bars, and large-print display cards for noisy environments.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">4</sup></li>
                <li><strong className="text-[#0c264d]">First Social Entry Points:</strong> Floor-holding cues, pre-scripted community or medical outings, special-interest group chats, and fluidly alternating between spoken words and typed speech in the same conversation.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: PARTNER HABITS & COMMON PITFALLS TO AVOID (Navy Outer Card — Icon-Free 3D Accent Cards) */}
      <section className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Social Partner Habits &amp; Common Pitfalls to Avoid
        </h2>

        <ImageWithFallback
          src="/images/autism/autism-support-aac-social-partners.webp"
          alt="Illustration showing patient social partners pausing comfortably while an AAC user composes a message during a hangout"
          className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#0c264d]"
        />

        <p className="text-sm text-slate-700 leading-relaxed text-left mb-8 max-w-3xl mx-auto">
          Even a thoughtfully customized AAC device falls flat if conversation partners rush past the user or treat the screen like a compliance test. Pairing patient listener habits with clear boundaries keeps social AAC welcoming.
        </p>

        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Left Card: Supportive Partner Habits */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="pl-2">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4 pb-2.5 border-b border-gray-100">
                <h3 className="text-[#0c264d] font-bold text-base">
                  Supportive Partner Habits
                </h3>
                <span className="inline-block max-w-full bg-[#0c264d] text-[#ffd166] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded leading-snug">
                  What Helps
                </span>
              </div>

              <ul className="list-disc ml-5 text-xs text-slate-700 space-y-3 leading-relaxed text-left">
                <li>
                  <strong className="text-[#0c264d]">Allow Unhurried Composing Time:</strong> Pause quietly—often 10 to 15 seconds or longer—while the person navigates folders or types, rather than filling the silence with extra questions.
                </li>
                <li>
                  <strong className="text-[#0c264d]">Ask Before Finishing Their Sentence:</strong> Guessing words aloud mid-message can derail motor planning and say the wrong thing; wait until they tap Speak or ask if they want word predictions.
                </li>
                <li>
                  <strong className="text-[#0c264d]">Respond to the Message, Not the Mechanics:</strong> React naturally to the joke, opinion, or boundary they shared instead of praising button-pressing (<em>&ldquo;Good job using your talker!&rdquo;</em>).
                </li>
                <li>
                  <strong className="text-[#0c264d]">Welcome Every Mode at Once:</strong> Treat a half-typed phrase paired with a gesture, facial expression, sound, or spoken word as a complete, successful turn.
                </li>
              </ul>
            </div>
          </div>

          {/* Right Card: Common Pitfalls to Avoid */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
            <div className="pl-2">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4 pb-2.5 border-b border-gray-100">
                <h3 className="text-[#0c264d] font-bold text-base">
                  Common Pitfalls to Avoid
                </h3>
                <span className="inline-block max-w-full bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded leading-snug">
                  What Undermines Trust
                </span>
              </div>

              <ul className="list-disc ml-5 text-xs text-slate-700 space-y-3 leading-relaxed text-left">
                <li>
                  <strong className="text-[#0c264d]">Locking Out &ldquo;Button Babbling&rdquo;:</strong> Repeatedly tapping icons or exploring folders is often how an autistic learner maps where words live and tests how the voice sounds; treat exploration playfully instead of taking the device away.
                </li>
                <li>
                  <strong className="text-[#0c264d]">Saying &ldquo;Use Your Mouth Words&rdquo;:</strong> Pressuring a speaking or intermittently speaking autistic person to talk aloud when they reach for AAC erodes safety and deepens shutdowns.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">4</sup>
                </li>
                <li>
                  <strong className="text-[#0c264d]">Turning Social AAC Into Politeness Drills:</strong> Requiring <em>&ldquo;Tap &lsquo;hi Grandma&rsquo; before you can go play&rdquo;</em> turns greetings into a tollbooth; offer low-pressure options like waving, sharing a favorite fact, or taking quiet space.
                </li>
                <li>
                  <strong className="text-[#0c264d]">Storing the Device Out of Reach:</strong> Leaving the tablet in a backpack or high cabinet until &ldquo;therapy time&rdquo; blocks spontaneous social comments when real moments happen.
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Cross-Link to Speech Foundations */}
        <div className="mt-6 flex justify-center print:hidden">
          <button
            type="button"
            onClick={() => setCurrentArticle?.('autism-speech-therapy')}
            className="bg-[#ffd166] hover:bg-[#0c264d] text-[#0c264d] hover:text-white font-bold py-3 px-6 rounded-lg transition-colors duration-200 flex items-center gap-2 shadow-sm text-sm"
          >
            Explore Speech Foundations &amp; Core Self-Advocacy, read more →
          </button>
        </div>
      </section>

      {/* BOTTOM BACK BUTTON */}
      <div className="mt-8 mb-12 flex justify-end w-full clear-both">
        <button
          type="button"
          onClick={() => setCurrentArticle?.('autism-speech-therapy')}
          className="bg-[#ffd166] hover:bg-[#0c264d] text-[#0c264d] hover:text-white font-normal py-2.5 px-4 rounded-lg transition-colors duration-200 flex items-center gap-1.5 whitespace-nowrap shrink-0 shadow-sm text-sm"
        >
          <span className="text-lg leading-none">←</span>
          {isTab ? 'Speech & Language Therapy' : 'All About Autism'}
        </button>
      </div>

      {/* ===== REFERENCES SECTION (FLUSH, SELF-CONTAINED, CLEAN CITATION FORMAT) ===== */}
      <div className="clear-both mt-16 font-spartan">
        <h3 className="font-bold mb-5 text-xl text-[#0c264d]">References</h3>

        {/* CITED STUDIES: GREEN */}
        <div className="mb-6">
          <h4 className="text-sm uppercase tracking-wider text-[#10b981] font-bold mb-3 border-b border-[#10b981] border-opacity-20 pb-1">
            Cited Studies &amp; Statistics
          </h4>
          <div
            className="text-xs space-y-3 text-slate-600 leading-relaxed text-left"
            style={{ textIndent: 0 }}
          >
            <p>
              1. Light, J. (1988). Interaction involving individuals using augmentative and alternative communication systems: State of the art and future directions. <i>Augmentative and Alternative Communication</i>.
            </p>
            <p>
              2. Blanc, M. (2012). <i>Natural Language Acquisition on the Autism Spectrum: The Journey from Echolalia to Self-Generated Language</i>. Communication Development Center.
            </p>
            <p>
              3. Sennott, S. C., Light, J. C., &amp; McNaughton, D. (2016). AAC modeling intervention research review. <i>Research and Practice for Persons with Severe Disabilities</i>.
            </p>
            <p>
              4. Zisk, A. H., &amp; Dalton, E. (2019). Augmentative and Alternative Communication for Speaking Autistic Adults: Overview and Recommendations. <i>Autism in Adulthood</i>.
            </p>
          </div>
        </div>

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
              American Speech-Language-Hearing Association (ASHA). <i>Augmentative and Alternative Communication (AAC) Practice Portal</i>.
            </li>
            <li>
              Beukelman, D. R., &amp; Light, J. C. (2020). <i>Augmentative &amp; Alternative Communication: Supporting Children and Adults with Complex Communication Needs</i>. Brookes Publishing.
            </li>
            <li>
              Prizant, B. M. (1983). Language acquisition and communicative behavior in autism: Toward an understanding of the &apos;whole&apos; of it. <i>Journal of Speech and Hearing Disorders</i>.
            </li>
            <li>
              Stiegler, L. N. (2015). Examining the echolalia literature: Where do we go from here? <i>American Journal of Speech-Language Pathology</i>.
            </li>
            <li>
              The Speech Scoop. (2022). <i>Getting Started With AAC: What Parents Need to Know From an SLP</i>. YouTube.
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}