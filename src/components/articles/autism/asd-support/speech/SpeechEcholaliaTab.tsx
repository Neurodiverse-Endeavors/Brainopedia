import {
  BookOpen,
  Compass,
  Ear,
  Eye,
  Layers,
  MessageCircle,
  MessageSquare,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { ImageWithFallback } from '../../../../figma/ImageWithFallback';
import { YouTubeVideoCard } from '../../../../YouTubeVideoCard';

interface SpeechEcholaliaTabProps {
  setCurrentArticle?: (article: string) => void;
}

export function SpeechEcholaliaTab({
  setCurrentArticle,
}: SpeechEcholaliaTabProps) {
  return (
    <div className="space-y-8 font-spartan w-full max-w-full min-w-0 animate-fadeIn">
      {/* LEFT-ALIGNED TAB INTRO */}
{/* LEFT-ALIGNED TAB INTRO */}
      <div className="mb-8 text-left space-y-3">
        <p className="text-sm text-slate-700 leading-relaxed text-left">
          <strong className="text-[#0c264d]">Echolalia</strong>—repeating words, phrases, or melodies heard from other people, books, media, or AAC devices—is an <strong className="text-[#0c264d]">active bridge for processing language, holding a social turn, and steadying the nervous system</strong>, not an empty habit.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1, 4, 9</sup> Yet when a child or student repeats cartoon scenes or echoes a question straight back instead of answering, families and teachers are rarely shown practical next steps.
        </p>

        <ul className="list-disc ml-5 text-sm text-slate-700 space-y-2 leading-relaxed text-left">
          <li>
            <strong className="text-[#0c264d]">Hands-On Home &amp; Classroom Guide (Top Half):</strong> Adapted from and paired with the featured YouTube walkthrough by speech-language pathologist <strong className="text-[#0c264d]">Ming Lam (Agents of Speech)</strong>—showing how to spot where understanding breaks down, test real comprehension without guessing traps, build flexible two-chunk sentences, and scaffold daily choices.
          </li>
          <li>
            <strong className="text-[#0c264d]">Brainopedia Textbook Section (Bottom Half):</strong> Covers peer-reviewed research on prevalence, mitigated echoes, the <strong className="text-[#0c264d]">7 immediate</strong> and <strong className="text-[#0c264d]">14 delayed</strong> functions of echolalia,<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1, 4</sup> and low-pressure partner language swaps.
          </li>
        </ul>
      </div>
      {/* SECTION 1: PARENT & CLASSROOM QUICK-START — BREAKDOWN LEVEL & RECEPTIVE CHECKS (Gold Outer Card — Icon-Free Bento + Ordered 4-Step Split-Rail Dossier) */}
      <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Parent &amp; Classroom Quick-Start:
          <br />
          Why Kids Echo Questions &amp;<br />How to Check Understanding
        </h2>

        <ImageWithFallback
          src="/images/autism/autism-support-echolalia-breakdown-check.webp"
          alt="Parent and teacher step-by-step diagram showing how to find a child's expressive breakdown level with action pictures and check real receptive comprehension across binary choices, yes-no facts, movable who-where scenes, and critical-element commands"
          className="block mx-auto w-full max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#ffd166]"
        />

        <p className="text-sm text-slate-700 leading-relaxed text-left mb-8 max-w-3xl mx-auto">
          When a learner repeats your question instead of answering it, repeating the exact same question louder or faster usually adds frustration. Treat the echo as a helpful signal showing you just hit their current <strong className="text-[#0c264d]">breakdown level</strong>—then use simple picture and object checks to see what they truly understand without relying on memorized routines.
        </p>

        <div className="max-w-5xl mx-auto space-y-6">
          {/* Top 2-Column Plain-Language Bento: Why Kids Echo Questions + Expressive Breakdown Test */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {/* Bento Tile 1 */}
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex flex-col">
              <div className="bg-[#f4f4f4] px-5 py-3 border-b border-gray-200 flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs uppercase tracking-wider font-bold text-[#0c264d]">
                  What Echoing Signals
                </span>
                <span className="inline-block max-w-full bg-[#0A9DC4] text-white text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded leading-snug">
                  Overload vs. Quizzing
                </span>
              </div>
              <div className="p-5 flex-1 space-y-2.5">
                <h3 className="text-[#0c264d] font-bold text-base">
                  Why Kids Repeat Questions Instead of Answering
                  <sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1, 6</sup>
                </h3>
                <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed text-left">
                  <li>
                    <strong className="text-[#0c264d]">Missing Comprehension Tools:</strong> Often the learner does not yet understand what the question is asking—or the sentence packs too many details at once—so repeating your words is how they ask for help, simplify the load, or buy time.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1, 6</sup>
                  </li>
                  <li>
                    <strong className="text-[#0c264d]">Brushing Off Constant Quizzing:</strong> When adults quiz a child all day (<em>&ldquo;What color is that? What do you say?&rdquo;</em>), echoing can become a quick dismissal habit to get the adult to stop asking and move on.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">6</sup>
                  </li>
                  <li>
                    <strong className="text-[#0c264d]">Check Gestalt &amp; Motor/AAC Needs Too:</strong> Some learners store whole phrases top-down (gestalt processing)<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup> or know the answer internally while struggling with on-demand motor speech—so allow pointing, objects, or AAC taps alongside spoken replies.
                  </li>
                </ul>
              </div>
            </div>

            {/* Bento Tile 2 */}
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex flex-col">
              <div className="bg-[#f4f4f4] px-5 py-3 border-b border-gray-200 flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs uppercase tracking-wider font-bold text-[#0c264d]">
                  Expressive Baseline
                </span>
                <span className="inline-block max-w-full bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded leading-snug">
                  Imitation vs. Own Words
                </span>
              </div>
              <div className="p-5 flex-1 space-y-2.5">
                <h3 className="text-[#0c264d] font-bold text-base">
                  How to Find Their Expressive &ldquo;Breakdown Level&rdquo;
                </h3>
                <p className="text-xs text-slate-700 leading-relaxed text-left">
                  Copying a six-word sentence right after you say it measures auditory memory, not how many words a child can put together independently. Try this quick two-picture check:
                </p>
                <ol className="list-decimal ml-5 text-xs text-slate-700 space-y-1.5 leading-relaxed text-left">
                  <li>
                    <strong className="text-[#0c264d]">Model With Picture 1:</strong> Show an action picture and model a clear sentence structure 2–3 times while they repeat it (e.g., <em>&ldquo;The boy is kicking the ball&rdquo;</em>).
                  </li>
                  <li>
                    <strong className="text-[#0c264d]">Test Picture 2 Without Modeling:</strong> Switch to a new picture with a similar structure (e.g., a man falling down stairs) and pause quietly so they try the pattern on their own.
                  </li>
                  <li>
                    <strong className="text-[#0c264d]">Note Where It Drops Off:</strong> Write down what they say unprompted. If they copy six words easily yet drop to <em>&ldquo;man stairs&rdquo;</em> or echo your prompt on Picture 2, their independent starting level is <strong className="text-[#0c264d]">one to two word chunks</strong>.
                  </li>
                </ol>
              </div>
            </div>
          </div>

          {/* Ordered 4-Step Receptive Comprehension Check (Icon-Free Split-Rail Dossier) */}
          <div className="space-y-4">
            {/* Step 1 */}
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-gray-200">
              <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
              <div className="lg:col-span-4 min-w-0 bg-[#f4f4f4]/70 p-5 pl-6 flex flex-col justify-center gap-2">
                <span className="inline-block max-w-full bg-[#0A9DC4] text-white text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded leading-snug self-start">
                  Step 1 · Binary Choices
                </span>
                <h3 className="text-[#0c264d] font-bold text-base">
                  Test Choices With Clear Contrast (Not Two Favorites)
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed text-left">
                  Separating real choice from &ldquo;last-word&rdquo; echoing
                </p>
              </div>
              <div className="lg:col-span-8 min-w-0 p-5 space-y-2">
                <p className="text-xs text-slate-700 leading-relaxed text-left">
                  Many children who echo get stuck on <em>&ldquo;What&apos;s this?&rdquo;</em> noun labeling. When checking binary choices, avoid offering two snacks or toys they like equally (such as crackers versus pretzels)—if they automatically repeat the last word heard (<em>&ldquo;pretzels&rdquo;</em>), you still cannot tell whether they understood.
                </p>
                <ul className="list-disc ml-5 text-xs text-slate-700 space-y-1.5 leading-relaxed text-left">
                  <li>
                    <strong className="text-[#0c264d]">Use Obvious Contrast:</strong> Hold up one item they genuinely want (like a cookie or favorite toy) next to a neutral, unwanted item (like a scrap of paper or an empty tissue roll).
                  </li>
                  <li>
                    <strong className="text-[#0c264d]">Flip the Word Order:</strong> Put the desired item <em>first</em> in your sentence (<em>&ldquo;Cookie or paper?&rdquo;</em>). If they still name, point to, or reach for the cookie instead of echoing <em>&ldquo;paper,&rdquo;</em> they are processing the choice meaningfully.
                  </li>
                </ul>
              </div>
            </div>

            {/* Step 2 */}
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-gray-200">
              <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
              <div className="lg:col-span-4 min-w-0 bg-[#f4f4f4]/70 p-5 pl-6 flex flex-col justify-center gap-2">
                <span className="inline-block max-w-full bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded leading-snug self-start">
                  Step 2 · Yes / No Facts
                </span>
                <h3 className="text-[#0c264d] font-bold text-base">
                  Check True/False Object Facts Before &ldquo;Do You Want?&rdquo;
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed text-left">
                  Verifying reliable yes and no meaning
                </p>
              </div>
              <div className="lg:col-span-8 min-w-0 p-5 space-y-2">
                <p className="text-xs text-slate-700 leading-relaxed text-left">
                  Testing <em>yes/no</em> by asking <em>&ldquo;Do you want juice?&rdquo;</em> can be confusing early on because desires change mid-moment and often trigger an echoed <em>&ldquo;Want juice?&rdquo;</em> Instead, hold up a familiar everyday object the learner definitely knows—such as a pen, spoon, or tissue roll—and ask playful factual questions: <em>&ldquo;Is this a pen?&rdquo;</em> (true = yes) versus <em>&ldquo;Is this a turtle?&rdquo;</em> (false = no).
                </p>
              </div>
            </div>

            {/* Step 3 */}
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-gray-200">
              <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
              <div className="lg:col-span-4 min-w-0 bg-[#f4f4f4]/70 p-5 pl-6 flex flex-col justify-center gap-2">
                <span className="inline-block max-w-full bg-[#0A9DC4] text-white text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded leading-snug self-start">
                  Step 3 · Real Who &amp; Where
                </span>
                <h3 className="text-[#0c264d] font-bold text-base">
                  Teach Live Observation Over Memorized Trivia
                  <sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">5</sup>
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed text-left">
                  Specific traits, movable scene cutouts, and prompt fading
                </p>
              </div>
              <div className="lg:col-span-8 min-w-0 p-5 space-y-2">
                <p className="text-xs text-slate-700 leading-relaxed text-left">
                  Generic prompts like <em>&ldquo;Who is this?&rdquo;</em> on one photo are really just noun labeling, and rote questions like <em>&ldquo;Where do you go toilet?&rdquo;</em> or <em>&ldquo;Where do we cook dinner?&rdquo;</em> are often answered from memorized scripts without real location processing.
                </p>
                <ul className="list-disc ml-5 text-xs text-slate-700 space-y-1.5 leading-relaxed text-left">
                  <li>
                    <strong className="text-[#0c264d]">Test <i>Who</i> With Specific Visual Traits:</strong> With several people, pets, or pictures in view, tie <em>&ldquo;who&rdquo;</em> to an observable detail right in front of them—<em>&ldquo;Who is wearing glasses?&rdquo;</em> or <em>&ldquo;Who has a blue collar?&rdquo;</em>
                  </li>
                  <li>
                    <strong className="text-[#0c264d]">Practice <i>Where</i> With Movable Cutouts:</strong> Cut out photos of family members, pets, or favorite cartoon characters and move them onto familiar background scenes (a pool, beach, bedroom, or school) to ask <em>&ldquo;Where is Dad right now?&rdquo;</em> or <em>&ldquo;Who is in the pool?&rdquo;</em>
                  </li>
                  <li>
                    <strong className="text-[#0c264d]">Fade Prompts Before Echoing Starts (Cues–Pause–Point):</strong> If they tend to echo the question, hold up a brief visual &ldquo;wait&rdquo; finger while asking, pause one second, and immediately point to the answer (or give a gentle first-sound cue like <em>&ldquo;p...&rdquo;</em> for <em>&ldquo;pool&rdquo;</em>) before they repeat the question—then fade your point and sound cue across turns.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">5</sup>
                  </li>
                </ul>
              </div>
            </div>

            {/* Step 4 */}
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-gray-200">
              <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
              <div className="lg:col-span-4 min-w-0 bg-[#f4f4f4]/70 p-5 pl-6 flex flex-col justify-center gap-2">
                <span className="inline-block max-w-full bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded leading-snug self-start">
                  Step 4 · Critical Elements
                </span>
                <h3 className="text-[#0c264d] font-bold text-base">
                  Count &ldquo;Information-Carrying Words&rdquo; in Commands
                  <sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup>
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed text-left">
                  Checking how many chunks of meaning fit at once
                </p>
              </div>
              <div className="lg:col-span-8 min-w-0 p-5 space-y-2">
                <p className="text-xs text-slate-700 leading-relaxed text-left">
                  Children often appear to understand long spoken directions at home or school simply because daily routines and adult pointing give the answer away. In speech therapy&apos;s <strong className="text-[#0c264d]">Derbyshire Language Scheme</strong>, <strong className="text-[#0c264d]">critical elements</strong> (Information-Carrying Words) count how many words in a command a child genuinely has to choose between:<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup>
                </p>
                <ul className="list-disc ml-5 text-xs text-slate-700 space-y-1.5 leading-relaxed text-left">
                  <li>
                    <strong className="text-[#0c264d]">0 Chunks (Context Does the Work):</strong> Holding your hand out toward the only cup on the table and saying <em>&ldquo;Give me the cup&rdquo;</em> requires zero word comprehension.
                  </li>
                  <li>
                    <strong className="text-[#0c264d]">1 Chunk:</strong> Placing a <strong>cup</strong> and a <strong>shoe</strong> on the rug (hands neutral) and saying <em>&ldquo;Give me the <strong>cup</strong>.&rdquo;</em>
                  </li>
                  <li>
                    <strong className="text-[#0c264d]">2 Chunks:</strong> Placing a <strong>teddy</strong> and a <strong>dinosaur</strong> beside a <strong>box</strong> and a <strong>chair</strong> and saying <em>&ldquo;Put <strong>dinosaur</strong> on the <strong>chair</strong>.&rdquo;</em>
                  </li>
                  <li>
                    <strong className="text-[#0c264d]">3 Chunks:</strong> Adding big/little size choices for both toys and saying <em>&ldquo;Put the <strong>big</strong> <strong>dinosaur</strong> in the <strong>box</strong>.&rdquo;</em> Matching home and classroom directions to their real chunk limit prevents overload-driven echoing.
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: BUILDING FLEXIBLE SENTENCES, STOPPING QUIZZING & ETHICAL REWARD FADING (Dark Cyan Outer Card — Unified 2x2 Broadsheet Quartet + Large Video) */}
      <section className="bg-[#0A9DC4]/15 border-2 border-[#0A9DC4] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Building Flexible Sentences, Stopping Quizzing
          <br />
          and Using Practice Rewards Fairly
        </h2>

        <ImageWithFallback
          src="/images/autism/autism-support-echolalia-sentences-rewards.webp"
          alt="Illustration showing mix-and-match two-chunk sentence cards, low-pressure pause and help options, motivating play rewards without withholding basic needs, and gradual fading into natural everyday conversation"
          className="block mx-auto w-full max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#0A9DC4]"
        />

        <p className="text-sm text-slate-700 leading-relaxed text-left mb-8 max-w-3xl mx-auto">
          Once you know a learner&apos;s breakdown level and chunk limit, practice shifts from random all-day quizzing to short, upbeat play bursts—combining mix-and-match word chunks with meaningful payoffs while keeping everyday necessities unconditional and gradually fading tangible rewards into natural connection.
        </p>

        {/* Unified 2x2 Broadsheet Quartet Sheet With Unringed Rounded-Square Badges */}
        <div className="max-w-5xl mx-auto bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden divide-y divide-gray-200">
          {/* Top Pair Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-gray-200">
            {/* Column 1 — Standard Dark Cyan Rounded-Square Badge */}
            <div className="flex flex-col justify-between min-w-0">
              <div>
                <div className="h-1.5 bg-[#0A9DC4]"></div>
                <div className="bg-[#f4f4f4]/70 px-5 py-4 border-b border-gray-200 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <div className="w-10 h-10 rounded-lg bg-[#0A9DC4] text-white flex items-center justify-center shrink-0 shadow-sm">
                      <BookOpen className="w-5 h-5 text-white" color="#ffffff" strokeWidth={2.25} />
                    </div>
                    <span className="inline-block max-w-full bg-[#0A9DC4] text-white text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded leading-snug">
                      2–3 Chunk Builders
                    </span>
                  </div>
                  <h3 className="text-[#0c264d] font-bold text-base leading-snug text-left">
                    Build Flexible Two-Chunk Sentences With DIY or AI Picture Cards
                  </h3>
                </div>
                <div className="p-5 space-y-2">
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    Start right at the learner&apos;s independent breakdown edge—often pairing <strong className="text-[#0c264d]">two flexible meaning chunks</strong> rather than drilling long memorized sentences:
                  </p>
                  <ul className="list-disc ml-5 text-xs text-slate-700 space-y-1 leading-relaxed text-left">
                    <li><strong className="text-[#0c264d]">Person/Animal + Action:</strong> <em>&ldquo;Dog jumping,&rdquo; &ldquo;Baby sleeping,&rdquo; &ldquo;Dad cooking&rdquo;</em></li>
                    <li><strong className="text-[#0c264d]">Action + Object:</strong> <em>&ldquo;Roll ball,&rdquo; &ldquo;Open box,&rdquo; &ldquo;Pour water&rdquo;</em></li>
                    <li><strong className="text-[#0c264d]">Trait or Spot + Noun:</strong> <em>&ldquo;Big truck,&rdquo; &ldquo;Bear on bed,&rdquo; &ldquo;Mom at beach&rdquo;</em></li>
                  </ul>
                </div>
              </div>
              <div className="px-5 pb-5">
                <div className="bg-[#f4f4f4]/70 rounded-lg p-3 border-t-2 border-[#0A9DC4]">
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    <strong className="text-[#0c264d]">Easy Home &amp; Class Prep:</strong> Snap phone photos or use free AI image tools to make 4–5 cards sharing one action (<em>dog eating, cat eating, dino eating</em>) so learners practice swapping chunks instead of memorizing a single flashcard.
                  </p>
                </div>
              </div>
            </div>

            {/* Column 2 — Inverted Gold Rounded-Square Badge */}
            <div className="flex flex-col justify-between min-w-0">
              <div>
                <div className="h-1.5 bg-[#ffd166]"></div>
                <div className="bg-[#f4f4f4]/70 px-5 py-4 border-b border-gray-200 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <div className="w-10 h-10 rounded-lg bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 flex items-center justify-center shrink-0 shadow-sm">
                      <MessageSquare className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
                    </div>
                    <span className="inline-block max-w-full bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded leading-snug">
                      Drop Empty Quizzing
                    </span>
                  </div>
                  <h3 className="text-[#0c264d] font-bold text-base leading-snug text-left">
                    Stop Unplanned All-Day Quizzing &amp; Teach Honest Escape Phrases
                    <sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">5, 6</sup>
                  </h3>
                </div>
                <div className="p-5 space-y-2">
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    Interrupting a child&apos;s play all day with purposeless test questions (<em>&ldquo;What color is that? What&apos;s this called? What do you say?&rdquo;</em>) offers no real payoff for thinking and trains them to repeat your words just to brush off the demand.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">6</sup>
                  </p>
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    Keep everyday hangouts relaxed and declarative, save structured language practice for short purposeful play windows, and explicitly teach functional relief responses such as <em>&ldquo;Help please,&rdquo; &ldquo;Wait,&rdquo;</em> or <em>&ldquo;I don&apos;t know.&rdquo;</em><sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">5</sup>
                  </p>
                </div>
              </div>
              <div className="px-5 pb-5">
                <div className="bg-[#f4f4f4]/70 rounded-lg p-3 border-t-2 border-[#ffd166]">
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    <strong className="text-[#0c264d]">Why It Works:</strong> Honoring <em>&ldquo;I don&apos;t know&rdquo;</em> or a break card immediately gives learners an honest alternative to defensive dismissal echoing.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">5</sup>
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Pair Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-gray-200">
            {/* Column 3 — Inverted Gold Rounded-Square Badge */}
            <div className="flex flex-col justify-between min-w-0">
              <div>
                <div className="h-1.5 bg-[#ffd166]"></div>
                <div className="bg-[#f4f4f4]/70 px-5 py-4 border-b border-gray-200 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <div className="w-10 h-10 rounded-lg bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 flex items-center justify-center shrink-0 shadow-sm">
                      <Sparkles className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
                    </div>
                    <span className="inline-block max-w-full bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded leading-snug">
                      Fair Motivation
                    </span>
                  </div>
                  <h3 className="text-[#0c264d] font-bold text-base leading-snug text-left">
                    Why Real Payoffs Beat Praise Alone—And How to Use Them Fairly
                  </h3>
                </div>
                <div className="p-5 space-y-2">
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    Forming a new sentence from scratch is some of the hardest cognitive work an emerging speaker does, so <em>&ldquo;Good job!&rdquo;</em> alone often isn&apos;t enough reason to push past effortless echoing. During brief 3-to-5-minute practice games, pair new target language with something genuinely exciting right now—bubbles, music, peek-a-boo, launching a foam rocket, screen or song turns, or a bonus treat.
                  </p>
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    <strong className="text-[#0c264d]">How to Handle Echoing Fairly:</strong> If they merely echo your prompt (<em>&ldquo;Want bubbles?&rdquo;</em>), don&apos;t scold or leave them frustrated—pause calmly, model the exact words from their view (<em>&ldquo;Blow bubbles&rdquo;</em>) or point to a visual icon, and deliver the bubbles right away for any closer word try, point, or AAC tap.
                  </p>
                </div>
              </div>
              <div className="px-5 pb-5">
                <div className="bg-[#f4f4f4]/70 rounded-lg p-3 border-t-2 border-[#ffd166]">
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    <strong className="text-[#0c264d]">Essential Boundary:</strong> Regular meals, water, bathroom trips, comfort items, sensory tools, and AAC devices stay unconditional—only use bonus play items for practice incentives.
                  </p>
                </div>
              </div>
            </div>

            {/* Column 4 — Standard Dark Cyan Rounded-Square Badge */}
            <div className="flex flex-col justify-between min-w-0">
              <div>
                <div className="h-1.5 bg-[#0A9DC4]"></div>
                <div className="bg-[#f4f4f4]/70 px-5 py-4 border-b border-gray-200 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <div className="w-10 h-10 rounded-lg bg-[#0A9DC4] text-white flex items-center justify-center shrink-0 shadow-sm">
                      <Compass className="w-5 h-5 text-white" color="#ffffff" strokeWidth={2.25} />
                    </div>
                    <span className="inline-block max-w-full bg-[#0A9DC4] text-white text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded leading-snug">
                      Fading Tangibles
                    </span>
                  </div>
                  <h3 className="text-[#0c264d] font-bold text-base leading-snug text-left">
                    How to Fade Practice Rewards Into Natural Connection
                    <sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">7</sup>
                  </h3>
                </div>
                <div className="p-5 space-y-2">
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    Tangible practice rewards are a starter bridge to build a trusting working rhythm, not a lifelong tollbooth. Drawing on <strong className="text-[#0c264d]">Naturalistic Developmental Behavioral Interventions (NDBIs)</strong>, shift smoothly toward natural communication payoffs:<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">7</sup>
                  </p>
                  <ul className="list-disc ml-5 text-xs text-slate-700 space-y-1 leading-relaxed text-left">
                    <li><strong className="text-[#0c264d]">Pair With Social Fun First:</strong> Deliver every tangible turn with animated voices and shared laughter so connection itself becomes rewarding.</li>
                    <li><strong className="text-[#0c264d]">Swap to Natural Activity Payoffs:</strong> Let the words directly run the play—saying <em>&ldquo;spin fast!&rdquo;</em> starts the spinner; saying <em>&ldquo;open blue box&rdquo;</em> reveals the hidden toy.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">7</sup></li>
                    <li><strong className="text-[#0c264d]">Thin Gradually:</strong> Stretch from rewarding every single card to 2–3 playful turns in a routine as independent processing clicks.</li>
                  </ul>
                </div>
              </div>
              <div className="px-5 pb-5">
                <div className="bg-[#f4f4f4]/70 rounded-lg p-3 border-t-2 border-[#0A9DC4]">
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    <strong className="text-[#0c264d]">End Goal:</strong> When language reliably changes what happens in the activity or room, real-world agency replaces artificial treats.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Supplementary Video Walkthrough (max-w-lg "Large" Player Width) */}
        <div className="max-w-lg mx-auto w-full mt-8">
          <YouTubeVideoCard
            videoId="gQz5mAH8Gh8"
            heading="Featured Video: Supporting Children Who Rely on Echolalia Toward Flexible Communication"
            iframeTitle="Step-by-Step Parent Guide to Moving From Echolalia to Flexible Communication"
            sourceLabel="Supplementary Parent Walkthrough"
            caption="Speech-language pathologist Ming Lam (Agents of Speech) demonstrates finding a child's expressive breakdown level, checking high-contrast choices and critical elements, practicing who/where cutouts, and replacing all-day quizzing with motivating practice."
            variant="light"
          />
        </div>
      </section>

      {/* SECTION 3: HOW TO RESPOND & SCAFFOLD RECEPTIVE UNDERSTANDING IN DAILY LIFE (Gold Outer Card — Preserved Graphic & User-Ordered 2-Per-Row Mini Cards) */}
      <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          How to Respond to Echolalia <br /> and Scaffold Receptive Understanding
        </h2>

        <p className="text-sm text-slate-700 leading-relaxed text-left mb-6 max-w-3xl mx-auto">
          Supporting a communicator who relies heavily on echoing begins with listening to vocal prosody, making abstract spoken choices visible, and expanding functional options without turning daily routines into compliance drills.
        </p>

        <ImageWithFallback
          src="/images/autism/autism-support-speech-echolalia-scaffolding.webp"
          alt="Illustration showing low-pressure receptive scaffolding for echolalia using visual choices, prosody cues, natural phrase recasts, and everyday task pairings"
          className="block mx-auto w-96 max-w-full h-auto mb-8 rounded-lg shadow-sm border border-[#ffd166]"
        />

        {/* Two-Per-Row Mini-Card Grid (Preserving User's Custom Color-Balanced Card Order) */}
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Mini Card 1 — Inverted Gold + Dark Cyan Double-Ring Badge */}
          <div className="p-5 bg-white rounded-xl border border-gray-200 shadow-sm flex flex-col">
            <div className="pb-3 mb-3 border-b border-gray-100 flex flex-col items-center text-center">
              <div className="w-10 h-10 rounded-full bg-[#ffd166] text-[#0c264d] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0A9DC4] mb-2.5">
                <Eye className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
              </div>
              <h3 className="text-[#0c264d] font-bold text-sm">
                Swap Spoken Either/Or Traps for Visual Choices
              </h3>
            </div>
            <p className="text-xs text-slate-700 leading-relaxed text-left">
              When a spoken choice like <em>&ldquo;Do you want your raincoat or fleece?&rdquo;</em> simply triggers an echo of the final word heard (<em>&ldquo;fleece&rdquo;</em>) even when the person dislikes it, hold both items up silently or point to photo icons so the learner can scan, reach, or tap with clear comprehension.
            </p>
          </div>

          {/* Mini Card 2 — Standard Dark Cyan + Gold Double-Ring Badge */}
          <div className="p-5 bg-white rounded-xl border border-gray-200 shadow-sm flex flex-col">
            <div className="pb-3 mb-3 border-b border-gray-100 flex flex-col items-center text-center">
              <div className="w-10 h-10 rounded-full bg-[#0A9DC4] text-white flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166] mb-2.5">
                <Ear className="w-5 h-5 text-white" color="#ffffff" strokeWidth={2.25} />
              </div>
              <h3 className="text-[#0c264d] font-bold text-sm">
                Listen to Tone, Pacing &amp; Posture Cues
                <sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup>
              </h3>
            </div>
            <p className="text-xs text-slate-700 leading-relaxed text-left">
              Repeating <em>&ldquo;Clean-up time&rdquo;</em> in a bright cadence while reaching for a bin usually signals cooperation, whereas repeating the same phrase sharply while turning away often signals protest or transition overload—and whispering steps aloud while zipping a jacket supports motor self-guidance.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup>
            </p>
          </div>

          {/* Mini Card 3 — Standard Dark Cyan + Gold Double-Ring Badge */}
          <div className="p-5 bg-white rounded-xl border border-gray-200 shadow-sm flex flex-col">
            <div className="pb-3 mb-3 border-b border-gray-100 flex flex-col items-center text-center">
              <div className="w-10 h-10 rounded-full bg-[#0A9DC4] text-white flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166] mb-2.5">
                <MessageCircle className="w-5 h-5 text-white" color="#ffffff" strokeWidth={2.25} />
              </div>
              <h3 className="text-[#0c264d] font-bold text-sm">
                Recast Echoes &amp; Pronouns Into Short Phrases
              </h3>
            </div>
            <p className="text-xs text-slate-700 leading-relaxed text-left">
              Acknowledge the echo and gently model a concise first-person or shared phrase matching the learner&apos;s intent without demanding repetition—for example, if they repeat <em>&ldquo;Backpack feels heavy?&rdquo;</em> while dropping their bag, reply warmly, <em>&ldquo;Heavy backpack—let&apos;s set it down.&rdquo;</em>
            </p>
          </div>

          {/* Mini Card 4 — Inverted Gold + Dark Cyan Double-Ring Badge */}
          <div className="p-5 bg-white rounded-xl border border-gray-200 shadow-sm flex flex-col">
            <div className="pb-3 mb-3 border-b border-gray-100 flex flex-col items-center text-center">
              <div className="w-10 h-10 rounded-full bg-[#ffd166] text-[#0c264d] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0A9DC4] mb-2.5">
                <Layers className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
              </div>
              <h3 className="text-[#0c264d] font-bold text-sm">
                Build Multi-Concept Links Inside Real Tasks
              </h3>
            </div>
            <p className="text-xs text-slate-700 leading-relaxed text-left">
              Pair concrete visuals with everyday actions so two-part relationships make immediate sense inside real routines, such as <em>action + spot</em> (<em>&ldquo;hang by the door&rdquo;</em>), <em>attribute + object</em> (<em>&ldquo;striped mug,&rdquo; &ldquo;shaded bench&rdquo;</em>), or <em>tool + purpose</em> (<em>&ldquo;earplugs for assembly&rdquo;</em>).
            </p>
          </div>

          {/* Mini Card 5 — Inverted Gold + Dark Cyan Double-Ring Badge */}
          <div className="p-5 bg-white rounded-xl border border-gray-200 shadow-sm flex flex-col">
            <div className="pb-3 mb-3 border-b border-gray-100 flex flex-col items-center text-center">
              <div className="w-10 h-10 rounded-full bg-[#ffd166] text-[#0c264d] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0A9DC4] mb-2.5">
                <ShieldCheck className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
              </div>
              <h3 className="text-[#0c264d] font-bold text-sm">
                Keep Necessities Unconditional &amp; Affirming
                <sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">8</sup>
              </h3>
            </div>
            <p className="text-xs text-slate-700 leading-relaxed text-left">
              Keep food, water, comfort items, AAC systems, and sensory regulation tools freely accessible rather than withholding basic needs to demand non-echoed speech, and write school or therapy goals around expanding communicative options rather than reducing echoed utterances.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">8</sup>
            </p>
          </div>

          {/* Mini Card 6 — Standard Dark Cyan + Gold Double-Ring Badge */}
          <div className="p-5 bg-white rounded-xl border border-gray-200 shadow-sm flex flex-col">
            <div className="pb-3 mb-3 border-b border-gray-100 flex flex-col items-center text-center">
              <div className="w-10 h-10 rounded-full bg-[#0A9DC4] text-white flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166] mb-2.5">
                <Sparkles className="w-5 h-5 text-white" color="#ffffff" strokeWidth={2.25} />
              </div>
              <h3 className="text-[#0c264d] font-bold text-sm">
                Welcome Mitigated Shifts &amp; AAC Echoes
                <sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3, 9</sup>
              </h3>
            </div>
            <p className="text-xs text-slate-700 leading-relaxed text-left">
              When a learner shortens a script, swaps one word, or taps a favorite AAC phrase button repeatedly to join a hangout, respond directly to the message rather than correcting grammar—treating both spoken and AAC echoing as active language exploration.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3, 9</sup>
            </p>
          </div>
        </div>
      </section>

      {/* SECTION DIVIDER BANNER BETWEEN PRACTICAL FAMILY TRAINING & BRAINOPEDIA TEXTBOOK SECTION */}
      <div className="w-full flow-root">
        <ImageWithFallback
          src="/images/autism/autism-support-echolalia-brainopedia-textbook-section.webp"
          alt="Brainopedia Textbook Section divider banner introducing the clinical research taxonomy on immediate and delayed echolalia"
          className="block mx-auto w-full max-w-full h-auto rounded-xl shadow-sm border-2 border-[#0A9DC4]"
        />
      </div>

      {/* SECTION 4: CLINICAL RESEARCH TAXONOMY — PREVALENCE, MITIGATION, IMMEDIATE (7) & DELAYED (14) FUNCTIONS (Dark Cyan Outer Card — Preserved Bento & 3D Cards) */}
      <section className="bg-[#0A9DC4]/15 border-2 border-[#0A9DC4] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Immediate &amp; Delayed Echolalia: Documented Functions &amp; Trajectory
        </h2>

        <ImageWithFallback
          src="/images/autism/autism-support-TTtab-speech-echolalia.webp"
          alt="Infographic explaining how immediate and delayed echolalia work for processing, communicating, regulating, and learning"
          className="block mx-auto w-full max-w-3xl h-auto mb-6 rounded-lg shadow-sm border border-[#0A9DC4]"
        />

        <p className="text-sm text-slate-700 leading-relaxed text-left mb-8 max-w-3xl mx-auto">
          Landmark functional analyses identified <strong className="text-[#0c264d]">seven functional categories of immediate echolalia</strong> and <strong className="text-[#0c264d]">14 functional categories of delayed echolalia</strong>—spanning both partner-directed social communication and private cognitive or motor self-regulation across childhood, adolescence, and adulthood.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1, 4, 9</sup>
        </p>

        <div className="max-w-5xl mx-auto space-y-4">
          {/* Top 2-Column Bento Row: Prevalence/Lifespan + Unmitigated vs. Mitigated Echolalia */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex flex-col">
              <div className="bg-[#f4f4f4] px-5 py-3 border-b border-gray-200 flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs uppercase tracking-wider font-bold text-[#0c264d]">
                  Prevalence &amp; Lifespan
                </span>
                <span className="inline-block max-w-full bg-[#0A9DC4] text-white text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded leading-snug">
                  25%–91% Across Studies
                </span>
              </div>
              <div className="p-5 flex-1 space-y-2">
                <h3 className="text-[#0c264d] font-bold text-base">
                  Across Ages, Contexts &amp; Multimodal AAC
                  <sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">9</sup>
                </h3>
                <p className="text-xs text-slate-700 leading-relaxed text-left">
                  A 2024 rapid review found primary echolalia prevalence estimates ranging from 25% to 91% among autistic children and youth depending on study definitions and sampling—noting that delayed echoing often goes undetected by unfamiliar listeners when scripts fit the social moment naturally.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">9</sup> Many autistic teens, adults, and AAC users also rely on echoed phrases or repeated button sequences during fatigue, transitions, or sensory load.
                </p>
              </div>
            </div>

            <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex flex-col">
              <div className="bg-[#f4f4f4] px-5 py-3 border-b border-gray-200 flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs uppercase tracking-wider font-bold text-[#0c264d]">
                  Language Growth Bridge
                </span>
                <span className="inline-block max-w-full bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded leading-snug">
                  Exact vs. Mitigated
                </span>
              </div>
              <div className="p-5 flex-1 space-y-2">
                <h3 className="text-[#0c264d] font-bold text-base">
                  Unmitigated Echoes, Mitigated Shifts &amp; Pronouns
                  <sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3, 9</sup>
                </h3>
                <p className="text-xs text-slate-700 leading-relaxed text-left">
                  <strong className="text-[#0c264d]">Unmitigated echolalia</strong> repeats wording and pitch verbatim—which explains why learners often show <strong className="text-[#0c264d]">pronoun reversal</strong> (saying <em>&ldquo;Do you want water?&rdquo;</em> to mean <em>&ldquo;I want water&rdquo;</em> because that is how the offer was originally heard). <strong className="text-[#0c264d]">Mitigated echolalia</strong> trims, blends, or swaps words and intonation, signaling active receptive comprehension and emerging self-generated grammar.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3, 9</sup>
                </p>
              </div>
            </div>
          </div>

          {/* Card 1: Immediate Echolalia (7 Functions) */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
            <div className="bg-[#f4f4f4] pl-6 pr-5 py-3 border-b border-gray-200 flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-[#0c264d] font-bold text-base">
                Immediate Echolalia: Seven Documented Functions
                <sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup>
              </h3>
              <span className="inline-block max-w-full bg-[#0A9DC4] text-white text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded leading-snug">
                Real-Time Echoing
              </span>
            </div>

            <div className="pl-6 pr-5 py-5 space-y-4">
              <p className="text-xs text-slate-700 leading-relaxed text-left">
                Produced right after another speaker&apos;s utterance, immediate echolalia divides into four partner-directed interactive roles and three internal cognitive or regulatory roles.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup>
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="bg-[#f4f4f4]/70 rounded-lg p-4 border-t-2 border-[#0A9DC4] space-y-2">
                  <h4 className="text-[#0c264d] font-bold text-sm">
                    Interactive (Partner-Directed) Functions (4)
                  </h4>
                  <ul className="list-disc ml-5 text-xs text-slate-700 space-y-1.5 leading-relaxed text-left">
                    <li>
                      <strong className="text-[#0c264d]">Turn-Taking:</strong> Filling an alternating conversational turn to stay engaged in back-and-forth dialogue.
                    </li>
                    <li>
                      <strong className="text-[#0c264d]">Declarative Labeling:</strong> Repeating a phrase to point out an object, action, or location alongside gaze or gesture.
                    </li>
                    <li>
                      <strong className="text-[#0c264d]">Yes-Answer (Affirmation):</strong> Confirming agreement with an offer (e.g., echoing <em>&ldquo;Ready for your boots?&rdquo;</em> while stepping toward the door).
                    </li>
                    <li>
                      <strong className="text-[#0c264d]">Request:</strong> Asking for an object or partner action, often slightly modifying the echoed phrase.
                    </li>
                  </ul>
                </div>

                <div className="bg-[#f4f4f4]/70 rounded-lg p-4 border-t-2 border-[#ffd166] space-y-2">
                  <h4 className="text-[#0c264d] font-bold text-sm">
                    Cognitive &amp; Self-Regulatory Functions (3)
                  </h4>
                  <ul className="list-disc ml-5 text-xs text-slate-700 space-y-1.5 leading-relaxed text-left">
                    <li>
                      <strong className="text-[#0c264d]">Rehearsal:</strong> Quietly repeating heard words under one&apos;s breath to buy auditory processing time before acting or replying.
                    </li>
                    <li>
                      <strong className="text-[#0c264d]">Self-Regulatory:</strong> Echoing in step with physical movement to guide one&apos;s own motor actions (e.g., repeating <em>&ldquo;slow and steady&rdquo;</em> while pouring water).
                    </li>
                    <li>
                      <strong className="text-[#0c264d]">Non-Focused:</strong> Automatic repetition during high arousal, pain, or sudden sensory shifts without targeting a listener.
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Card 2: Delayed Echolalia (14 Functions) */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
            <div className="bg-[#f4f4f4] pl-6 pr-5 py-3 border-b border-gray-200 flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-[#0c264d] font-bold text-base">
                Delayed Echolalia: 14 Documented Functions
                <sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">4</sup>
              </h3>
              <span className="inline-block max-w-full bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded leading-snug">
                Stored Recall
              </span>
            </div>

            <div className="pl-6 pr-5 py-5 space-y-4">
              <p className="text-xs text-slate-700 leading-relaxed text-left">
                Recalled hours, weeks, or months later from books, shows, songs, or earlier conversations, delayed echolalia encompasses nine interactive social functions and five non-interactive cognitive or soothing functions.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">4</sup>
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="bg-[#f4f4f4]/70 rounded-lg p-4 border-t-2 border-[#0A9DC4] space-y-2">
                  <h4 className="text-[#0c264d] font-bold text-sm">
                    Interactive (Partner-Directed) Functions (9)
                  </h4>
                  <ul className="list-disc ml-5 text-xs text-slate-700 space-y-1.5 leading-relaxed text-left">
                    <li><strong className="text-[#0c264d]">Turn-Taking:</strong> Trading stored lines to maintain an alternating social exchange.</li>
                    <li><strong className="text-[#0c264d]">Verbal Completion:</strong> Finishing a familiar routine phrase started by a partner (e.g., completing <em>&ldquo;Ready, set...&rdquo;</em>).</li>
                    <li><strong className="text-[#0c264d]">Providing Information:</strong> Conveying a feeling or off-scene detail using a line from a past moment when a parallel need was met.</li>
                    <li><strong className="text-[#0c264d]">Interactive Labeling:</strong> Naming an object, character, or action for a listener with shared gaze or pointing.</li>
                    <li><strong className="text-[#0c264d]">Calling:</strong> Using a stored greeting or catchphrase to draw a partner&apos;s attention and open interaction.</li>
                    <li><strong className="text-[#0c264d]">Affirmation:</strong> Confirming agreement with a question or plan using a stored affirmative script.</li>
                    <li><strong className="text-[#0c264d]">Request:</strong> Asking for a desired item via an associated phrase (e.g., <em>&ldquo;Want some juice?&rdquo;</em> to request a drink).</li>
                    <li><strong className="text-[#0c264d]">Protest:</strong> Objecting to or halting another person&apos;s action using a stored boundary phrase.</li>
                    <li><strong className="text-[#0c264d]">Directive:</strong> Guiding or prompting another person&apos;s actions during shared play or routines.</li>
                  </ul>
                </div>

                <div className="bg-[#f4f4f4]/70 rounded-lg p-4 border-t-2 border-[#ffd166] space-y-2">
                  <h4 className="text-[#0c264d] font-bold text-sm">
                    Non-Interactive (Cognitive &amp; Soothing) Functions (5)
                  </h4>
                  <ul className="list-disc ml-5 text-xs text-slate-700 space-y-1.5 leading-relaxed text-left">
                    <li><strong className="text-[#0c264d]">Situation Association:</strong> Voicing a line triggered automatically by a familiar sight, room, song, or object without addressing a listener.</li>
                    <li><strong className="text-[#0c264d]">Rehearsal:</strong> Practicing a stored script softly to oneself before delivering it socially.</li>
                    <li><strong className="text-[#0c264d]">Self-Directive:</strong> Talking oneself step by step through a physical task or transition.</li>
                    <li><strong className="text-[#0c264d]">Non-Interactive Labeling:</strong> Naming objects or scenes aloud to oneself as private referential practice.</li>
                    <li><strong className="text-[#0c264d]">Non-Focused:</strong> Repeating familiar scripts or rhythmic lines to steady sensory arousal without an external situational trigger.</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Card 3: High-Constraint Load & Why Behavioral Extinction Fails */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
            <div className="bg-[#f4f4f4] pl-6 pr-5 py-3 border-b border-gray-200 flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-[#0c264d] font-bold text-base">
                Why Quiz Pressure &amp; Extinction Programs Backfire
                <sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">6, 8</sup>
              </h3>
              <span className="inline-block max-w-full bg-[#0A9DC4] text-white text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded leading-snug">
                Evidence Context
              </span>
            </div>
            <div className="pl-6 pr-5 py-4 space-y-2">
              <p className="text-xs text-slate-700 leading-relaxed text-left">
                Experimental comparisons of <strong className="text-[#0c264d]">high-constraint utterances</strong> (direct test questions and commands) versus <strong className="text-[#0c264d]">low-constraint utterances</strong> (relaxed comments and pauses) demonstrate that heavy adult questioning increases reflexive echoing when auditory comprehension is taxed.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">6</sup> Likewise, a 2023 systematic review of 15 echolalia-reduction studies found very low methodological quality across programs that tried to extinguish echoed speech, noting that none recognized echolalia&apos;s communicative purpose—cautioning clinicians and families against goals designed to suppress or silence echoing.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">8</sup>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: HIGH-CONSTRAINT VS. LOW-CONSTRAINT PARTNER SWAPS (Gold Outer Card — Preserved Broadsheet Monograph 2-Column Hairline Ledger: Zero Icons, Zero Bars) */}
      <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Partner Language &amp; Goal Swaps: Lowering Reflexive Echoing Load
        </h2>

        <p className="text-sm text-slate-700 leading-relaxed text-left mb-8 max-w-3xl mx-auto">
          Shifting everyday adult phrasing and therapy goals away from high-constraint testing lowers auditory overload and creates space for genuine receptive comprehension and self-directed communication.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">6, 8</sup>
        </p>

        {/* Unified Broadsheet Monograph Sheet Divided by Typographic Hairlines */}
        <div className="max-w-5xl mx-auto bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-gray-200">
          {/* Left Ledger Column: High-Constraint & Suppression Approaches */}
          <div className="flex flex-col min-w-0">
            <div className="bg-[#f4f4f4] px-6 py-4 border-b border-gray-200 flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-[#0c264d] font-bold text-base">
                High-Constraint &amp; Suppression Approaches
              </h3>
              <span className="inline-block max-w-full bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded leading-snug">
                Increases Demand
              </span>
            </div>

            <div className="divide-y divide-gray-100 px-6">
              <div className="py-4 space-y-1">
                <h4 className="text-[#0c264d] font-bold text-xs">
                  Rapid Label Drilling
                </h4>
                <p className="text-xs text-slate-700 leading-relaxed text-left">
                  <em>&ldquo;What is that? Say &lsquo;blue cup&rsquo;! Tell me &lsquo;cup&rsquo;!&rdquo;</em>
                </p>
              </div>

              <div className="py-4 space-y-1">
                <h4 className="text-[#0c264d] font-bold text-xs">
                  Spoken-Only Choice Strings
                </h4>
                <p className="text-xs text-slate-700 leading-relaxed text-left">
                  <em>&ldquo;Do you want crackers, apple slices, or pretzels?&rdquo;</em>
                </p>
              </div>

              <div className="py-4 space-y-1">
                <h4 className="text-[#0c264d] font-bold text-xs">
                  Literal Dismissals
                </h4>
                <p className="text-xs text-slate-700 leading-relaxed text-left">
                  <em>&ldquo;Stop repeating cartoons and answer my question.&rdquo;</em>
                </p>
              </div>

              <div className="py-4 space-y-1">
                <h4 className="text-[#0c264d] font-bold text-xs">
                  Extinction Therapy Goals
                </h4>
                <p className="text-xs text-slate-700 leading-relaxed text-left">
                  Targeting fewer echoed phrases per session without offering functional communication supports.
                </p>
              </div>
            </div>
          </div>

          {/* Right Ledger Column: Low-Constraint & Function-Forward Invitations */}
          <div className="flex flex-col min-w-0">
            <div className="bg-[#f4f4f4] px-6 py-4 border-b border-gray-200 flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-[#0c264d] font-bold text-base">
                Low-Constraint &amp; Function-Forward Invitations
                <sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">6, 8</sup>
              </h3>
              <span className="inline-block max-w-full bg-[#0A9DC4] text-white text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded leading-snug">
                Supports Meaning
              </span>
            </div>

            <div className="divide-y divide-gray-100 px-6">
              <div className="py-4 space-y-1">
                <h4 className="text-[#0c264d] font-bold text-xs">
                  Declarative Narration + Pause
                </h4>
                <p className="text-xs text-slate-700 leading-relaxed text-left">
                  <em>&ldquo;Pouring cold water in the blue cup...&rdquo;</em> (then waiting 10 to 15 seconds).
                </p>
              </div>

              <div className="py-4 space-y-1">
                <h4 className="text-[#0c264d] font-bold text-xs">
                  Concrete Visual Pairing
                </h4>
                <p className="text-xs text-slate-700 leading-relaxed text-left">
                  Holding up crackers and apple slices quietly while naming each once.
                </p>
              </div>

              <div className="py-4 space-y-1">
                <h4 className="text-[#0c264d] font-bold text-xs">
                  Meaning-First Validation
                </h4>
                <p className="text-xs text-slate-700 leading-relaxed text-left">
                  <em>&ldquo;That&apos;s the stormy scene—it did just get loud in here. Let&apos;s grab headphones.&rdquo;</em>
                </p>
              </div>

              <div className="py-4 space-y-1">
                <h4 className="text-[#0c264d] font-bold text-xs">
                  Expansion Therapy Goals
                </h4>
                <p className="text-xs text-slate-700 leading-relaxed text-left">
                  Building multimodal ways (speech, scripts, or AAC) to request, protest, comment, and self-advocate.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BOTTOM BACK BUTTON (RETURNS TO SPEECH & LANGUAGE THERAPY) */}
      <div className="mt-8 mb-12 flex justify-end w-full clear-both">
        <button
          type="button"
          onClick={() => setCurrentArticle?.('autism-speech-therapy')}
          className="bg-[#ffd166] hover:bg-[#0c264d] text-[#0c264d] hover:text-white font-normal py-2.5 px-4 rounded-lg transition-colors duration-200 flex items-center gap-1.5 whitespace-nowrap shrink-0 shadow-sm text-sm"
        >
          <span className="text-lg leading-none">←</span>
          Speech &amp; Language Therapy
        </button>
      </div>

      {/* ===== REFERENCES SECTION (FLUSH, SELF-CONTAINED, CHRONOLOGICAL CLEAN CITATION FORMAT) ===== */}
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
              1. Prizant, B. M., &amp; Duchan, J. F. (1981). The functions of immediate echolalia in autistic children. <i>Journal of Speech and Hearing Disorders</i>.
            </p>
            <p>
              2. Knowles, W., &amp; Masidlover, M. (1982). <i>The Derbyshire Language Scheme</i>. Derbyshire County Council.
            </p>
            <p>
              3. Prizant, B. M. (1983). Language acquisition and communicative behavior in autism: Toward an understanding of the &apos;whole&apos; of it. <i>Journal of Speech and Hearing Disorders</i>.
            </p>
            <p>
              4. Prizant, B. M., &amp; Rydell, P. J. (1984). Analysis of functions of delayed echolalia in autistic children. <i>Journal of Speech and Hearing Research</i>.
            </p>
            <p>
              5. McMorrow, M. J., &amp; Foxx, R. M. (1986). Some direct and generalized effects of replacing an autistic man&apos;s echolalia with correct responses to questions. <i>Journal of Applied Behavior Analysis</i>.
            </p>
            <p>
              6. Rydell, P. J., &amp; Mirenda, P. (1994). Effects of high and low constraint utterances on the production of immediate and delayed echolalia in young children with autism. <i>Journal of Autism and Developmental Disorders</i>.
            </p>
            <p>
              7. Schreibman, L., Dawson, G., Stahmer, A. C., et al. (2015). Naturalistic Developmental Behavioral Interventions: Empirically validated treatments for autism spectrum disorder. <i>Journal of Autism and Developmental Disorders</i>.
            </p>
            <p>
              8. Blackburn, C., Tueres, M., Sandanayake, N., Roberts, J., &amp; Sutherland, R. (2023). A systematic review of interventions for echolalia in autistic children. <i>International Journal of Language &amp; Communication Disorders</i>.
            </p>
            <p>
              9. Sutherland, R., Bryant, L., Dray, J., &amp; Roberts, J. (2024). Prevalence of echolalia in autism: A rapid review of current findings and a journey back to historical data. <i>Current Developmental Disorders Reports</i>.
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
              Blanc, M. (2012). <i>Natural Language Acquisition on the Autism Spectrum: The Journey from Echolalia to Self-Generated Language</i>. Communication Development Center.
            </li>
            <li>
              Sterponi, L., &amp; Shankey, J. (2014). Rethinking echolalia: Repetition as interactional resource in the communication of a child with autism. <i>Journal of Child Language</i>.
            </li>
            <li>
              Stiegler, L. N. (2015). Examining the echolalia literature: Where do we go from here? <i>American Journal of Speech-Language Pathology</i>.
            </li>
            <li>
              Zisk, A. H., &amp; Dalton, E. (2019). Augmentative and Alternative Communication for Speaking Autistic Adults: Overview and Recommendations. <i>Autism in Adulthood</i>.
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}