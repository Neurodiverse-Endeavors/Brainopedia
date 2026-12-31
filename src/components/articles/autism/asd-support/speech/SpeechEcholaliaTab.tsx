import {
  Ear,
  Eye,
  MessageCircle,
  ShieldCheck,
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
      <div className="mb-8 text-left">
        <p className="text-sm text-slate-700 leading-relaxed text-left">
          Echolalia—repeating words, phrases, or intonation contours heard from other people, books, songs, or media—is an active, functional bridge for language processing, turn-taking, and nervous-system regulation in autism rather than an empty vocal habit.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1, 2</sup>
        </p>
      </div>

      {/* SECTION 1: IMMEDIATE VS. DELAYED ECHOLALIA & CONSTRAINT RESEARCH (Navy Outer Card — Strictly Icon-Free Split-Rail Dossier) */}
      <section className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Immediate &amp; Delayed Echolalia: Communicative Functions
        </h2>

        <ImageWithFallback
          src="/images/autism/autism-support-TTtab-speech-echolalia.webp"
          alt="Infographic explaining how immediate and delayed echolalia work for processing, communicating, regulating, and learning"
          className="block mx-auto w-full max-w-3xl h-auto mb-6 rounded-lg shadow-sm border border-[#0c264d]"
        />

        <p className="text-sm text-slate-700 leading-relaxed text-left mb-8 max-w-3xl mx-auto">
          Landmark functional analyses identified <strong className="text-[#0c264d]">seven communicative categories of immediate echolalia</strong> and <strong className="text-[#0c264d]">14 functional categories of delayed echolalia</strong>, demonstrating how repetition helps autistic communicators stay engaged while unpacking spoken language.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1, 2</sup>
        </p>

        <div className="max-w-5xl mx-auto space-y-4">
          {/* Row 1: Immediate Echolalia */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-gray-200">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="lg:col-span-4 min-w-0 bg-[#f4f4f4]/70 p-5 pl-6 flex flex-col justify-center gap-2">
              <span className="inline-block max-w-full bg-[#0c264d] text-[#ffd166] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded leading-snug self-start">
                Real-Time Echoing
              </span>
              <h3 className="text-[#0c264d] font-bold text-base">
                Immediate Echolalia
                <sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup>
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed text-left">
                Seven documented interactive and regulatory functions
              </p>
            </div>
            <div className="lg:col-span-8 min-w-0 p-5 space-y-2">
              <p className="text-xs text-slate-700 leading-relaxed text-left">
                Repeating words right after hearing them commonly serves to hold a conversational turn, buy auditory processing time, rehearse a motor plan under one&apos;s breath, label an object, protest an abrupt transition, request an item, or confirm &ldquo;yes&rdquo;—such as echoing <em>&ldquo;Ready for your boots?&rdquo;</em> while stepping toward the front door.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup>
              </p>
            </div>
          </div>

          {/* Row 2: Delayed Echolalia */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-gray-200">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
            <div className="lg:col-span-4 min-w-0 bg-[#f4f4f4]/70 p-5 pl-6 flex flex-col justify-center gap-2">
              <span className="inline-block max-w-full bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded leading-snug self-start">
                Stored Recall
              </span>
              <h3 className="text-[#0c264d] font-bold text-base">
                Delayed Echolalia
                <sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup>
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed text-left">
                14 documented social, cognitive, and soothing roles
              </p>
            </div>
            <div className="lg:col-span-8 min-w-0 p-5 space-y-2">
              <p className="text-xs text-slate-700 leading-relaxed text-left">
                Recalling lines from stories, shows, songs, or earlier conversations hours, weeks, or months later allows a communicator to express a parallel emotional state, signal that a familiar routine step is missing, direct shared play, or steady sensory arousal through predictable rhythm.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup>
              </p>
            </div>
          </div>

          {/* Row 3: High vs. Low Constraint */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-gray-200">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="lg:col-span-4 min-w-0 bg-[#f4f4f4]/70 p-5 pl-6 flex flex-col justify-center gap-2">
              <span className="inline-block max-w-full bg-[#0c264d] text-[#ffd166] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded leading-snug self-start">
                Auditory Load
              </span>
              <h3 className="text-[#0c264d] font-bold text-base">
                Why Quiz Pressure Spikes Echoing
                <sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup>
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed text-left">
                High-constraint questions vs. low-constraint comments
              </p>
            </div>
            <div className="lg:col-span-8 min-w-0 p-5 space-y-2">
              <p className="text-xs text-slate-700 leading-relaxed text-left">
                Experimental comparisons of <strong className="text-[#0c264d]">high-constraint utterances</strong> (direct test questions and commands) versus <strong className="text-[#0c264d]">low-constraint utterances</strong> (warm comments and pauses) found that heavy questioning increases reflexive echoing when receptive comprehension is taxed—whereas lowering verbal demand makes room for more flexible replies.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: HOW TO RESPOND & SCAFFOLD RECEPTIVE UNDERSTANDING (Gold Outer Card — Wide Horizontal Blocks With Double-Ring Badges + Large Video) */}
      <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          How to Respond to Echolalia &amp; Scaffold Comprehension
        </h2>

        <p className="text-sm text-slate-700 leading-relaxed text-left mb-8 max-w-3xl mx-auto">
          Supporting a learner who relies heavily on echoing begins with listening to vocal prosody, making abstract spoken choices concrete, and recasting phrases without turning daily routines into quizzes.
        </p>

        <div className="max-w-5xl mx-auto space-y-4">
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="w-10 h-10 rounded-full bg-[#0c264d] text-[#ffd166] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166] mt-0.5">
              <Ear className="w-5 h-5 text-[#ffd166]" color="#ffd166" strokeWidth={2.25} />
            </div>
            <div className="pr-2 flex-1 min-w-0">
              <h3 className="text-[#0c264d] font-bold text-base mb-1">
                Read Tone, Pacing &amp; Posture Cues
                <sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup>
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed text-left">
                Repeating <em>&ldquo;Clean-up time&rdquo;</em> in an upbeat cadence while reaching for a bin generally signals agreement, whereas repeating the exact words sharply while turning away typically signals transition overload—and whispering steps aloud while zipping a coat supports motor self-guidance.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup>
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
            <div className="w-10 h-10 rounded-full bg-[#ffd166] text-[#0c264d] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0c264d] mt-0.5">
              <Eye className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
            </div>
            <div className="pr-2 flex-1 min-w-0">
              <h3 className="text-[#0c264d] font-bold text-base mb-1">
                Swap Spoken Either/Or Traps for Visual Choices
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed text-left">
                When a spoken question like <em>&ldquo;Do you want your raincoat or fleece?&rdquo;</em> automatically triggers an echo of the last word heard (<em>&ldquo;fleece&rdquo;</em>) even when the person dislikes it, hold both items up silently or point to photo icons so the communicator can scan, reach, or tap with clear comprehension.
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="w-10 h-10 rounded-full bg-[#0c264d] text-[#ffd166] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166] mt-0.5">
              <MessageCircle className="w-5 h-5 text-[#ffd166]" color="#ffd166" strokeWidth={2.25} />
            </div>
            <div className="pr-2 flex-1 min-w-0">
              <h3 className="text-[#0c264d] font-bold text-base mb-1">
                Recast Echoes Into Short, Functional Phrases
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed text-left">
                Acknowledge the echo warmly and model a concise phrase from the learner&apos;s point of view—for instance, if they repeat <em>&ldquo;Backpack feels heavy?&rdquo;</em> while setting their bag down, reply naturally, <em>&ldquo;Heavy backpack—let&apos;s set it here.&rdquo;</em>
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
            <div className="w-10 h-10 rounded-full bg-[#ffd166] text-[#0c264d] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0c264d] mt-0.5">
              <ShieldCheck className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
            </div>
            <div className="pr-2 flex-1 min-w-0">
              <h3 className="text-[#0c264d] font-bold text-base mb-1">
                Build Concrete Concept Pairs While Keeping Needs Unconditional
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed text-left">
                Pair visuals with everyday tasks so two-part links make immediate sense—such as <em>action + place</em> (<em>&ldquo;hang by the door&rdquo;</em>) or <em>attribute + object</em> (<em>&ldquo;striped mug&rdquo;</em>)—while keeping food, water, comfort items, and sensory tools freely accessible rather than withheld for non-echoed speech.
              </p>
            </div>
          </div>
        </div>

        {/* Supplementary Video (max-w-lg "Large" Player Width) */}
        <div className="max-w-lg mx-auto w-full mt-8">
          <YouTubeVideoCard
            videoId="gQz5mAH8Gh8"
            heading="Featured Video: Supporting Children Who Rely on Echolalia Toward Flexible Communication"
            iframeTitle="Step-by-Step Parent Guide to Moving From Echolalia to Flexible Communication"
            sourceLabel="Supplementary Parent Walkthrough"
            caption="This supplementary parent walkthrough illustrates practical home ways to check receptive understanding, pair spoken words with concrete visuals, and step back from constant quizzing."
            variant="light"
          />
        </div>
      </section>

      {/* SECTION 3: HIGH-CONSTRAINT VS. LOW-CONSTRAINT PARTNER SWAPS (Navy Outer Card — Strictly Icon-Free 3D Accent Cards) */}
      <section className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Partner Language Swaps: Lowering Reflexive Echoing Load
        </h2>

        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
            <div className="pl-2">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4 pb-2.5 border-b border-gray-100">
                <h3 className="text-[#0c264d] font-bold text-base">
                  High-Constraint Prompts
                </h3>
                <span className="inline-block max-w-full bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded leading-snug">
                  Increases Demand
                </span>
              </div>
              <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2.5 leading-relaxed text-left">
                <li><strong className="text-[#0c264d]">Rapid Label Drilling:</strong> <em>&ldquo;What is that? Say &lsquo;blue cup&rsquo;! Tell me &lsquo;cup&rsquo;!&rdquo;</em></li>
                <li><strong className="text-[#0c264d]">Spoken-Only Choice Strings:</strong> <em>&ldquo;Do you want crackers, apple slices, or pretzels?&rdquo;</em></li>
                <li><strong className="text-[#0c264d]">Literal Dismissals:</strong> <em>&ldquo;Stop repeating cartoons and answer my question.&rdquo;</em></li>
              </ul>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="pl-2">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4 pb-2.5 border-b border-gray-100">
                <h3 className="text-[#0c264d] font-bold text-base">
                  Low-Constraint Invitations
                  <sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup>
                </h3>
                <span className="inline-block max-w-full bg-[#0c264d] text-[#ffd166] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded leading-snug">
                  Supports Meaning
                </span>
              </div>
              <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2.5 leading-relaxed text-left">
                <li><strong className="text-[#0c264d]">Declarative Narration + Pause:</strong> <em>&ldquo;Pouring cold water in the blue cup...&rdquo;</em> (then waiting 10 seconds).</li>
                <li><strong className="text-[#0c264d]">Concrete Visual Pairing:</strong> Holding up crackers and apple slices quietly while naming each once.</li>
                <li><strong className="text-[#0c264d]">Meaning-First Validation:</strong> <em>&ldquo;That&apos;s the stormy scene—it did just get loud in here. Let&apos;s grab headphones.&rdquo;</em></li>
              </ul>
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

      {/* REFERENCES SECTION (FLUSH, SELF-CONTAINED, CHRONOLOGICAL CLEAN CITATION FORMAT) */}
      <div className="clear-both mt-16 font-spartan">
        <h3 className="font-bold mb-5 text-xl text-[#0c264d]">References</h3>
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
              2. Prizant, B. M., &amp; Rydell, P. J. (1984). Analysis of functions of delayed echolalia in autistic children. <i>Journal of Speech and Hearing Research</i>.
            </p>
            <p>
              3. Rydell, P. J., &amp; Mirenda, P. (1994). Effects of high and low constraint utterances on the production of immediate and delayed echolalia in young children with autism. <i>Journal of Autism and Developmental Disorders</i>.
            </p>
          </div>
        </div>
        <div>
          <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
            Background Sources
          </h4>
          <ul
            className="list-none text-xs space-y-3 text-slate-600 leading-relaxed text-left p-0 m-0"
            style={{ textIndent: 0 }}
          >
            <li>
              Sterponi, L., &amp; Shankey, J. (2014). Rethinking echolalia: Repetition as interactional resource in the communication of a child with autism. <i>Journal of Child Language</i>.
            </li>
            <li>
              Stiegler, L. N. (2015). Examining the echolalia literature: Where do we go from here? <i>American Journal of Speech-Language Pathology</i>.
            </li>
            <li>
              Sutherland, R., Bryant, L., Dray, J., &amp; Roberts, J. (2024). Prevalence of echolalia in autism: A rapid review of current findings and a journey back to historical data. <i>Current Developmental Disorders Reports</i>.
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}