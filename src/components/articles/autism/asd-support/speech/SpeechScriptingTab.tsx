import {
  Bookmark,
  Compass,
  Sparkles,
  Users,
} from 'lucide-react';
import { ImageWithFallback } from '../../../../figma/ImageWithFallback';
import { YouTubeVideoCard } from '../../../../YouTubeVideoCard';

interface SpeechScriptingTabProps {
  setCurrentArticle?: (article: string) => void;
}

export function SpeechScriptingTab({
  setCurrentArticle,
}: SpeechScriptingTabProps) {
  return (
    <div className="space-y-8 font-spartan w-full max-w-full min-w-0 animate-fadeIn">
      {/* LEFT-ALIGNED TAB INTRO */}
      <div className="mb-8 text-left space-y-3">
        <p className="text-sm text-slate-700 leading-relaxed text-left">
          Across childhood, adolescence, and adulthood, autistic people commonly draw on <strong className="text-[#0c264d]">memorized media lines or rehearsed conversational scripts</strong>—such as planning a caf&eacute; order ahead of time, trading favorite game quotes with peers, or keeping reliable hallway greetings ready—to connect without the heavy cognitive drain of improvising every word on the spot.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup>
        </p>

        <ul className="list-disc ml-5 text-sm text-slate-700 space-y-2 leading-relaxed text-left">
          <li>
            <strong className="text-[#0c264d]">Hands-On Home &amp; Classroom Guide (Top Half):</strong> Adapted from and paired with the featured YouTube walkthrough by speech-language pathologist <strong className="text-[#0c264d]">Ming Lam (Agents of Speech)</strong>—showing how to read what a script is doing, skip empty <em>&ldquo;I want&rdquo;</em> fillers, break parroting or hand-pulling loops with clear non-verbal starters, and build repeatable play routines alongside lifespan templates for teens and adults.
          </li>
          <li>
            <strong className="text-[#0c264d]">Brainopedia Textbook Section (Bottom Half):</strong> Covers peer-reviewed research on how scripting conserves executive and sensory bandwidth, builds shared humor and emotional resonance, and expands communication without erasing joyful scripts.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1, 3, 4, 5</sup>
          </li>
        </ul>
      </div>

      {/* SECTION 1: PARENT & CLASSROOM QUICK-START — FUNCTIONS, NON-VERBAL STARTERS & PLAY ROUTINES (Gold Outer Card — Icon-Free Bento + Split-Rail Dossier) */}
      <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Parent &amp; Classroom Quick-Start:
          <br />
          Moving From Parroting &amp; Scripts to Spontaneous Initiation
        </h2>

        <ImageWithFallback
          src="/images/autism/autism-support-scripting-initiation-quickstart.webp"
          alt="Parent and teacher guide illustrating script functions, adding specific meaning instead of empty I-want fillers, starting with a picture card or shoulder tap, and pausing inside repeatable play routines"
          className="block mx-auto w-full max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#ffd166]"
        />

        <p className="text-sm text-slate-700 leading-relaxed text-left mb-8 max-w-3xl mx-auto">
          Helping a learner initiate unscripted communication starts with noticing what job their current script performs, trading empty carrier phrases for specific meaning, and building repeatable play sequences where starting an interaction feels effortless and worthwhile.
        </p>

        <div className="max-w-5xl mx-auto space-y-6">
          {/* Top 2-Column Plain-Language Bento: Functions of Scripts + Why Drilling "I Want" Doesn't Help */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {/* Bento Tile 1 */}
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex flex-col">
              <div className="bg-[#f4f4f4] px-5 py-3 border-b border-gray-200 flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs uppercase tracking-wider font-bold text-[#0c264d]">
                  What Scripts Are Doing
                </span>
                <span className="inline-block max-w-full bg-[#576d8e] text-white text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded leading-snug">
                  Beyond Requesting
                </span>
              </div>
              <div className="p-5 flex-1 space-y-2.5">
                <h3 className="text-[#0c264d] font-bold text-base">
                  Check the Script&apos;s Job—And Why Requesting Fades
                </h3>
                <p className="text-xs text-slate-700 leading-relaxed text-left">
                  Everyday scripts typically serve a practical communicative purpose: <strong className="text-[#0c264d]">requesting</strong> something desired, <strong className="text-[#0c264d]">protesting</strong> or pushing back against something unwanted, or <strong className="text-[#0c264d]">commenting</strong> for shared attention and self-soothing entertainment.
                </p>
                <p className="text-xs text-slate-700 leading-relaxed text-left">
                  As children grow taller and more self-sufficient—reaching high shelves or opening containers themselves—basic requesting naturally drops off. Ongoing growth comes from practicing new reasons to talk: <strong className="text-[#0c264d]">commenting, taking turns, prompting a partner&apos;s next move, and asking or answering questions</strong>.
                </p>
              </div>
            </div>

            {/* Bento Tile 2 */}
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex flex-col">
              <div className="bg-[#f4f4f4] px-5 py-3 border-b border-gray-200 flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs uppercase tracking-wider font-bold text-[#0c264d]">
                  Specific Meaning
                </span>
                <span className="inline-block max-w-full bg-[#ffd166] text-[#0c264d] border border-[#576d8e]/30 text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded leading-snug">
                  Skip Empty Fillers
                </span>
              </div>
              <div className="p-5 flex-1 space-y-2.5">
                <h3 className="text-[#0c264d] font-bold text-base">
                  Why Tacking On &ldquo;I Want&rdquo; Doesn&apos;t Help
                </h3>
                <p className="text-xs text-slate-700 leading-relaxed text-left">
                  Drilling <em>&ldquo;I want...&rdquo;</em> or <em>&ldquo;please&rdquo;</em> onto a single word (turning <em>&ldquo;cookie&rdquo;</em> into <em>&ldquo;I want cookie&rdquo;</em>) makes a script longer without changing its language function or making the message clearer—the child was already requesting with that single word.
                </p>
                <p className="text-xs text-slate-700 leading-relaxed text-left">
                  Instead, model words that add <strong className="text-[#0c264d]">real, clarifying detail</strong> whenever one word falls short—such as specifying the <strong className="text-[#0c264d]">kind or trait</strong> (<em>&ldquo;chocolate cookie,&rdquo; &ldquo;curved track&rdquo;</em>) or the <strong className="text-[#0c264d]">action</strong> (<em>&ldquo;open jar,&rdquo; &ldquo;spin fast&rdquo;</em>).
                </p>
              </div>
            </div>
          </div>

          {/* 3-Row Icon-Free Split-Rail Dossier: Breaking Parroting, Repeatable Play Routines & Expectant Pauses */}
          <div className="space-y-4">
            {/* Dossier Row 1 */}
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-gray-200">
              <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#576d8e]"></div>
              <div className="lg:col-span-4 min-w-0 bg-[#f4f4f4]/70 p-5 pl-6 flex flex-col justify-center gap-2">
                <span className="inline-block max-w-full bg-[#576d8e] text-white text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded leading-snug self-start">
                  Non-Verbal Starter
                </span>
                <h3 className="text-[#0c264d] font-bold text-base">
                  Break Parroting &amp; Hand-Pulling With a Clear Initiation Cue
                  <sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup>
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed text-left">
                  Picture card exchange or lap/shoulder tap before adding words back
                </p>
              </div>
              <div className="lg:col-span-8 min-w-0 p-5 space-y-2">
                <p className="text-xs text-slate-700 leading-relaxed text-left">
                  Learners often parrot back adult speech—or pull an adult&apos;s hand onto items—because copying has historically been their most reliable way to get needs met (even fluent autistic adults can fall back on copying when frustrated or overloaded). Skip asking <em>&ldquo;What do you want?&rdquo;</em>—which invites passive waiting or echoing—and establish one independent non-verbal starter first:
                </p>
                <ul className="list-disc ml-5 text-xs text-slate-700 space-y-1.5 leading-relaxed text-left">
                  <li>
                    <strong className="text-[#0c264d]">One High-Interest Picture Card (PECS Phase 1 Approach):</strong> Place a single clear photo or symbol card of a strongly motivating snack or toy within reach, help the learner hand you the card to kick off the interaction, and deliver the item right away.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup> If they ignore the card, check that the item is genuinely exciting today or switch to a movement cue.
                  </li>
                  <li>
                    <strong className="text-[#0c264d]">Simple Lap or Shoulder Tap Gesture:</strong> If a learner prefers movement, practice a gentle tap on your lap or shoulder inside play—guiding their hand at first, rewarding immediately, fading physical help across turns, and then pairing a specific word (<em>&ldquo;Mama,&rdquo; &ldquo;Papa,&rdquo; &ldquo;train&rdquo;</em>) once they start the tap independently.
                  </li>
                </ul>
              </div>
            </div>

            {/* Dossier Row 2 */}
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-gray-200">
              <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
              <div className="lg:col-span-4 min-w-0 bg-[#f4f4f4]/70 p-5 pl-6 flex flex-col justify-center gap-2">
                <span className="inline-block max-w-full bg-[#ffd166] text-[#0c264d] border border-[#576d8e]/30 text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded leading-snug self-start">
                  Repeatable Play
                </span>
                <h3 className="text-[#0c264d] font-bold text-base">
                  Build Multi-Step Play Sequences With Starter Rewards
                  <sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1, 4</sup>
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed text-left">
                  Creating real-world context around predictable steps
                </p>
              </div>
              <div className="lg:col-span-8 min-w-0 p-5 space-y-2">
                <p className="text-xs text-slate-700 leading-relaxed text-left">
                  Spontaneous commenting and turn-taking need a predictable sequence to hook onto.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup> Break shared play into 3 to 4 repeatable steps—such as <strong className="text-[#0c264d]">toy laundry</strong> (loading clothes in a toy washer, adding pretend soap, turning it on, hanging items), <strong className="text-[#0c264d]">linking train tracks</strong>, <strong className="text-[#0c264d]">doll or stuffed-animal care</strong> (feeding, bathing, bedtime), <strong className="text-[#0c264d]">pretend snack shop</strong>, or <strong className="text-[#0c264d]">toy hide-and-seek</strong> under cups.
                </p>
                <p className="text-xs text-slate-700 leading-relaxed text-left">
                  When an unfamiliar play routine does not look fun to a child yet, pairing early steps with a small preferred treat or sensory turn creates a positive shared rhythm until the game itself clicks—like starting track-building with a snack reward until the child begins asking for trains and building tracks for the joy of the play itself.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">4</sup>
                </p>
              </div>
            </div>

            {/* Dossier Row 3 */}
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-gray-200">
              <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#576d8e]"></div>
              <div className="lg:col-span-4 min-w-0 bg-[#f4f4f4]/70 p-5 pl-6 flex flex-col justify-center gap-2">
                <span className="inline-block max-w-full bg-[#576d8e] text-white text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded leading-snug self-start">
                  Expectant Pauses
                </span>
                <h3 className="text-[#0c264d] font-bold text-base">
                  Pause Right Before the Next Step &amp; Layer Specific Words In
                  <sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">4</sup>
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed text-left">
                  Low-pressure turn-taking openings inside familiar games
                </p>
              </div>
              <div className="lg:col-span-8 min-w-0 p-5 space-y-2">
                <p className="text-xs text-slate-700 leading-relaxed text-left">
                  Once a routine is familiar, playfully pause right before an expected step—holding the next track piece, keeping the toy washer door closed, or stopping mid-rhyme for a few seconds with a warm, expectant look rather than rushing to fill the silence.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">4</sup>
                </p>
                <p className="text-xs text-slate-700 leading-relaxed text-left">
                  Honor any small initiation—a gaze shift, tap, gesture, picture card, or word attempt—right away so frustration stays low, while modeling one concrete action or descriptor word tied to that exact moment (<em>&ldquo;bridge piece,&rdquo; &ldquo;wash socks,&rdquo; &ldquo;under blanket&rdquo;</em>).
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: BUILDING SPONTANEOUS DIALOGUE AROUND ROUTINES & INTERESTS (Canva Slate Outer Card — Preserved Graphic + 2x2 Two-Row Cards + Large Video) */}
      <section className="bg-[#576d8e]/15 border-2 border-[#576d8e] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Building Spontaneous Dialogue <br />Through Routines &amp; Passions
        </h2>

        <p className="text-sm text-slate-700 leading-relaxed text-left mb-6 max-w-3xl mx-auto">
          Evidence-based naturalistic approaches—combining <strong className="text-[#0c264d]">Joint Action Routines (JARs)</strong>, <strong className="text-[#0c264d]">Naturalistic Developmental Behavioral Interventions (NDBIs)</strong>, and special-interest collaboration—create comfortable openings for unscripted back-and-forth turns.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1, 4, 5</sup>
        </p>

        <ImageWithFallback
          src="/images/autism/autism-support-speech-scripting-routines.webp"
          alt="Illustration showing Joint Action Routines, playful environmental openings, and special-interest conversation bridges built around natural scripting"
          className="block mx-auto w-full max-w-full h-auto mb-8 rounded-lg shadow-sm border border-[#576d8e]"
        />

        {/* 2x2 Two-Row Mini-Card Grid (Centered Top Alternating Slate/Gold Double-Ring Badges) */}
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Card 1 — Standard Slate + Gold Double-Ring Badge */}
          <div className="p-5 bg-white rounded-xl border border-gray-200 shadow-sm flex flex-col">
            <div className="pb-3 mb-3 border-b border-gray-100 flex flex-col items-center text-center">
              <div className="w-10 h-10 rounded-full bg-[#576d8e] text-[#ffd166] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166] mb-2.5">
                <Compass className="w-5 h-5 text-[#ffd166]" color="#ffd166" strokeWidth={2.25} />
              </div>
              <h3 className="text-[#0c264d] font-bold text-sm">
                Structure Predictable Joint Action Routines (JARs)
                <sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup>
              </h3>
            </div>
            <p className="text-xs text-slate-700 leading-relaxed text-left">
              Joint Action Routines organize shared activities—such as assembling a marble run, potting herbs, mixing smoothie ingredients, or co-building a digital map—around a clear theme, repeatable step sequence, and predictable partner roles so learners know right where to jump in and initiate.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup>
            </p>
          </div>

          {/* Card 2 — Inverted Gold + Slate Double-Ring Badge */}
          <div className="p-5 bg-white rounded-xl border border-gray-200 shadow-sm flex flex-col">
            <div className="pb-3 mb-3 border-b border-gray-100 flex flex-col items-center text-center">
              <div className="w-10 h-10 rounded-full bg-[#ffd166] text-[#0c264d] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#576d8e] mb-2.5">
                <Sparkles className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
              </div>
              <h3 className="text-[#0c264d] font-bold text-sm">
                Create Natural Openings Inside Learner-Led Play
                <sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">4</sup>
              </h3>
            </div>
            <p className="text-xs text-slate-700 leading-relaxed text-left">
              Using NDBI environmental-arrangement strategies, invite genuine initiation without tabletop drills—such as setting out watercolor paper before the brush, pausing expectantly mid-countdown before launching a foam rocket, or adding a playful surprise (like placing a winter hat on a dinosaur model) and waiting quietly for a laugh, gesture, AAC tap, or comment.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">4</sup>
            </p>
          </div>

          {/* Card 3 — Standard Slate + Gold Double-Ring Badge */}
          <div className="p-5 bg-white rounded-xl border border-gray-200 shadow-sm flex flex-col">
            <div className="pb-3 mb-3 border-b border-gray-100 flex flex-col items-center text-center">
              <div className="w-10 h-10 rounded-full bg-[#576d8e] text-[#ffd166] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166] mb-2.5">
                <Bookmark className="w-5 h-5 text-[#ffd166]" color="#ffd166" strokeWidth={2.25} />
              </div>
              <h3 className="text-[#0c264d] font-bold text-sm">
                Bridge Outward From Preferred &amp; Special Interests
                <sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">5</sup>
              </h3>
            </div>
            <p className="text-xs text-slate-700 leading-relaxed text-left">
              In a survey of autistic adults, 96.2% reported that preferred interests should be encouraged and 46.8% actively used their passions to engage others in conversation.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">5</sup> Meeting inside favorite topics—transit systems, astronomy, animation, animals, or coding—turns familiar scripts into springboards for genuine dialogue and peer clubs.
            </p>
          </div>

          {/* Card 4 — Inverted Gold + Slate Double-Ring Badge */}
          <div className="p-5 bg-white rounded-xl border border-gray-200 shadow-sm flex flex-col">
            <div className="pb-3 mb-3 border-b border-gray-100 flex flex-col items-center text-center">
              <div className="w-10 h-10 rounded-full bg-[#ffd166] text-[#0c264d] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#576d8e] mb-2.5">
                <Users className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
              </div>
              <h3 className="text-[#0c264d] font-bold text-sm">
                Keep Social Payoffs Intrinsic to the Activity
                <sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">4</sup>
              </h3>
            </div>
            <p className="text-xs text-slate-700 leading-relaxed text-left">
              In naturalistic practice, the reward for communicating is the shared moment itself—watching the marble drop through the chute, seeing a partner act out a silly direction, or trading favorite facts—so initiating conversation feels intrinsically worthwhile rather than transactional.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">4</sup>
            </p>
          </div>
        </div>

        {/* Supplementary Video (max-w-lg "Large" Player Width) */}
        <div className="max-w-lg mx-auto w-full mt-8">
          <YouTubeVideoCard
            videoId="H22zNSY5338"
            heading="Featured Video: How to Stop Children from Scripting and Initiate Conversations"
            iframeTitle="How to Stop Children from Scripting and Initiate Conversations"
            sourceLabel="Supplementary Play Walkthrough"
            caption="While its title uses traditional phrasing, speech-language pathologist Ming Lam (Agents of Speech) demonstrates checking script functions, skipping empty I-want fillers, using picture cards or tap gestures to break parroting loops, and building repeatable train and toy-laundry play routines."
            variant="light"
          />
        </div>
      </section>

      {/* SECTION 3: LIFESPAN SCRIPTING SCAFFOLDS (Gold Outer Card — Broadsheet Monograph 2-Column Typographic Ledger: Zero Icons, Zero Bars) */}
      <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Practical Scripting Scaffolds <br />Across Age Groups
        </h2>

        <p className="text-sm text-slate-700 leading-relaxed text-left mb-8 max-w-3xl mx-auto">
          As communication needs evolve from early play routines into school, work, and community navigation, scripting supports shift from playful partner expansion toward self-authored templates that protect social energy.
        </p>

        {/* Unified Broadsheet Monograph Sheet Divided by Typographic Hairlines */}
        <div className="max-w-5xl mx-auto bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-gray-200">
          {/* Left Ledger Column: Young & School-Age Learners */}
          <div className="flex flex-col min-w-0">
            <div className="bg-[#f4f4f4] px-6 py-4 border-b border-gray-200 flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-[#0c264d] font-bold text-base">
                Young &amp; School-Age Learners
              </h3>
              <span className="inline-block max-w-full bg-[#576d8e] text-white text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded leading-snug">
                Play &amp; Expansion
              </span>
            </div>

            <div className="divide-y divide-gray-100 px-6">
              <div className="py-4 space-y-1">
                <h4 className="text-[#0c264d] font-bold text-xs">
                  Join the Script&apos;s Storyline
                </h4>
                <p className="text-xs text-slate-700 leading-relaxed text-left">
                  Step inside favorite character scenes warmly, then introduce one small twist or playful choice that invites an unscripted reaction.
                </p>
              </div>

              <div className="py-4 space-y-1">
                <h4 className="text-[#0c264d] font-bold text-xs">
                  Expand With Gentle Bridges
                </h4>
                <p className="text-xs text-slate-700 leading-relaxed text-left">
                  Validate the quoted line first and link it to the immediate moment (for example, <em>&ldquo;To infinity and beyond!&rdquo;</em> &rarr; <em>&ldquo;To infinity! Let&apos;s head out to the playground&rdquo;</em>).
                </p>
              </div>

              <div className="py-4 space-y-1">
                <h4 className="text-[#0c264d] font-bold text-xs">
                  Keep Visual Topic Starters Handy
                </h4>
                <p className="text-xs text-slate-700 leading-relaxed text-left">
                  Offer photo cards or AAC folders featuring favorite hobbies so classmates and partners can join the topic without guessing the script&apos;s context.
                </p>
              </div>
            </div>
          </div>

          {/* Right Ledger Column: Adolescents & Adults */}
          <div className="flex flex-col min-w-0">
            <div className="bg-[#f4f4f4] px-6 py-4 border-b border-gray-200 flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-[#0c264d] font-bold text-base">
                Adolescents &amp; Adults
              </h3>
              <span className="inline-block max-w-full bg-[#ffd166] text-[#0c264d] border border-[#576d8e]/30 text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded leading-snug">
                Intentional Templates
              </span>
            </div>

            <div className="divide-y divide-gray-100 px-6">
              <div className="py-4 space-y-1">
                <h4 className="text-[#0c264d] font-bold text-xs">
                  Co-Design Branching Outing Scripts
                </h4>
                <p className="text-xs text-slate-700 leading-relaxed text-left">
                  Draft flexible &ldquo;Plan A / Plan B&rdquo; templates in a phone notes app or AAC folder ahead of medical visits, job interviews, or service counters.
                </p>
              </div>

              <div className="py-4 space-y-1">
                <h4 className="text-[#0c264d] font-bold text-xs">
                  Prep Low-Effort Boundary &amp; Exit Lines
                </h4>
                <p className="text-xs text-slate-700 leading-relaxed text-left">
                  Keep ready-to-use self-advocacy lines on hand (<em>&ldquo;Let me check my calendar and text you back,&rdquo; &ldquo;Stepping outside for quiet air&rdquo;</em>) for high-demand moments.
                </p>
              </div>

              <div className="py-4 space-y-1">
                <h4 className="text-[#0c264d] font-bold text-xs">
                  Favor Interest-Based Social Spaces
                </h4>
                <p className="text-xs text-slate-700 leading-relaxed text-left">
                  Connect inside hobby clubs, tabletop groups, or co-op games where shared activity naturally carries conversation without small-talk pressure.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">5</sup>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION DIVIDER BANNER BETWEEN PRACTICAL TRAINING & BRAINOPEDIA TEXTBOOK SECTION */}
      <div className="w-full flow-root">
        <ImageWithFallback
          src="/images/autism/autism-support-scripting-brainopedia-textbook-section.webp"
          alt="Brainopedia Textbook Section divider banner introducing the peer-reviewed research on purposeful scripting across the lifespan"
          className="block mx-auto w-full max-w-full h-auto rounded-xl shadow-sm border-2 border-[#576d8e]"
        />
      </div>

      {/* SECTION 4: BRAINOPEDIA TEXTBOOK SECTION — WHY AUTISTIC PEOPLE SCRIPT ACROSS THE LIFESPAN (Canva Slate Outer Card — Icon-Free Architectural Bento) */}
      <section className="bg-[#576d8e]/15 border-2 border-[#576d8e] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Purposeful Scripting Across <br />Childhood, Teens &amp; Adulthood
        </h2>

        <ImageWithFallback
          src="/images/autism/autism-support-TTtab-speech-scripting.webp"
          alt="Infographic showing how scripting works by storing meaningful phrases, cueing them in real time, and mapping scripts to intended meaning"
          className="block mx-auto w-full max-w-3xl h-auto mb-6 rounded-lg shadow-sm border border-[#576d8e]"
        />

        <p className="text-sm text-slate-700 leading-relaxed text-left mb-8 max-w-3xl mx-auto">
          Scripting is neither passive mimicry nor a behavior to extinguish. Depending on the moment, stored dialogue acts as an executive-function scaffold, an affectionate social bridge, or a calming sensory anchor.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup>
        </p>

        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* Tile 1 */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex flex-col">
            <div className="bg-[#f4f4f4] px-5 py-3 border-b border-gray-200 flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs uppercase tracking-wider font-bold text-[#0c264d]">
                Cognitive Load
              </span>
              <span className="inline-block max-w-full bg-[#576d8e] text-white text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded leading-snug">
                Executive Scaffold
              </span>
            </div>
            <div className="p-5 flex-1 space-y-2">
              <h3 className="text-[#0c264d] font-bold text-base">
                Conserving Sensory &amp; Formulation Bandwidth
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed text-left">
                Rehearsing upcoming phone calls, medical check-ins, checkout exchanges, or classroom transitions lowers unpredictability and leaves mental bandwidth available for listening and sensory regulation.
              </p>
            </div>
          </div>

          {/* Tile 2 */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex flex-col">
            <div className="bg-[#f4f4f4] px-5 py-3 border-b border-gray-200 flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs uppercase tracking-wider font-bold text-[#0c264d]">
                Social Resonance
              </span>
              <span className="inline-block max-w-full bg-[#ffd166] text-[#0c264d] border border-[#576d8e]/30 text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded leading-snug">
                Cultural Shorthand
              </span>
            </div>
            <div className="p-5 flex-1 space-y-2">
              <h3 className="text-[#0c264d] font-bold text-base">
                Shared Humor, Play &amp; Emotional Expression
                <sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup>
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed text-left">
                Conversation-analytic research shows autistic communicators artfully adjust pitch, timing, and character voices when quoting shows, lyrics, podcasts, or family sayings to tease playfully, negotiate boundaries, and bond with trusted partners.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup>
              </p>
            </div>
          </div>

          {/* Full-Width Foundation Tile */}
          <div className="lg:col-span-2 bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
            <div className="bg-[#f4f4f4] px-5 py-3 border-b border-gray-200 flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs uppercase tracking-wider font-bold text-[#0c264d]">
                Affirming Clinical Goal
              </span>
              <span className="inline-block max-w-full bg-[#576d8e] text-[#ffd166] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded leading-snug">
                Add Tools, Don&apos;t Erase Scripts
              </span>
            </div>
            <div className="p-5 space-y-2">
              <h3 className="text-[#0c264d] font-bold text-base">
                Expanding Into Unscripted Moments Without Suppressing Joyful Scripts
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed text-left">
                Suppressing harmless vocal scripts increases masking fatigue and social anxiety. Affirming therapy keeps treasured scripts welcome while building flexible initiation tools for novel situations where a memorized line alone cannot convey a specific need, boundary, or new idea.
              </p>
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
              1. Snyder-McLean, L. K., Solomonson, B., McLean, J. E., &amp; Sack, S. (1984). Structuring joint action routines: A strategy for facilitating communication and language development in the classroom. <i>Seminars in Speech and Language</i>.
            </p>
            <p>
              2. Bondy, A. S., &amp; Frost, L. A. (1994). The Picture Exchange Communication System. <i>Focus on Autistic Behavior</i>.
            </p>
            <p>
              3. Sterponi, L., &amp; Shankey, J. (2014). Rethinking echolalia: Repetition as interactional resource in the communication of a child with autism. <i>Journal of Child Language</i>.
            </p>
            <p>
              4. Schreibman, L., Dawson, G., Stahmer, A. C., et al. (2015). Naturalistic Developmental Behavioral Interventions: Empirically validated treatments for autism spectrum disorder. <i>Journal of Autism and Developmental Disorders</i>.
            </p>
            <p>
              5. Koenig, K. P., &amp; Williams, L. H. (2017). Characterization and utilization of preferred interests: A survey of adults on the autism spectrum. <i>Occupational Therapy in Mental Health</i>.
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
              Blanc, M. (2012). <i>Natural Language Acquisition on the Autism Spectrum: The Journey from Echolalia to Self-Generated Language</i>. Communication Development Center.
            </li>
            <li>
              Lam, M. (Agents of Speech). <i>How to Stop Children from Scripting and Initiate Conversations</i>. YouTube.
            </li>
            <li>
              Prizant, B. M., &amp; Rydell, P. J. (1984). Analysis of functions of delayed echolalia in autistic children. <i>Journal of Speech and Hearing Research</i>.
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