import {
  BookOpen,
  Compass,
  HeartHandshake,
  Home,
  MessageSquare,
  Sparkles,
} from 'lucide-react';
import { ImageWithFallback } from '../../../../figma/ImageWithFallback';

interface SpeechEarlyChildhoodTabProps {
  setCurrentArticle?: (article: string) => void;
}

export function SpeechEarlyChildhoodTab({
  setCurrentArticle,
}: SpeechEarlyChildhoodTabProps) {
  return (
    <div className="space-y-8">
      {/* SECTION 1: EARLY COMMUNICATION & PLAY (Gold Outer Card) */}
      <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Early Childhood (Ages 0–5):
          <br />
          Play, Connection &amp; The Communication Environment
        </h2>

        <p className="text-sm text-slate-700 leading-relaxed text-left mb-8 max-w-3xl mx-auto">
          In infancy, toddlerhood, and the preschool years, speech-language therapy centers on joyful shared attention, sensory regulation, and caregiver coaching rather than tabletop drills.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup> Presuming competence from the start ensures toddlers have reliable ways to connect long before spoken words fully emerge.
        </p>

        <ImageWithFallback
          src="/images/autism/autism-support-TTtab-speech-comm-enviro.webp"
          alt="Warm early childhood communication environment showing a caregiver and toddler connecting through play and everyday routines"
          className="block mx-auto w-full max-w-3xl h-auto mb-6 rounded-lg shadow-sm border border-[#ffd166]"
        />

        {/* Wide Horizontal Feature Blocks — Alternating Dark Cyan+Gold & Gold+Dark Cyan Double-Ring Badges */}
        <div className="max-w-5xl mx-auto space-y-4">
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
            <div className="w-10 h-10 rounded-full bg-[#0A9DC4] text-white flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166] mt-0.5">
              <HeartHandshake className="w-5 h-5 text-white" color="#ffffff" strokeWidth={2.25} />
            </div>
            <div className="pr-2 flex-1">
              <h3 className="text-[#0c264d] font-bold text-base mb-1">
                Child-Led Play &amp; Joint Engagement
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed">
                Following a toddler&apos;s fascination—lining up cars, spinning wheels, pouring water, or singing favorite songs—creates natural back-and-forth turns without forcing eye contact or demanding compliance.
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
            <div className="w-10 h-10 rounded-full bg-[#ffd166] text-[#0c264d] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0A9DC4] mt-0.5">
              <Home className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
            </div>
            <div className="pr-2 flex-1">
              <h3 className="text-[#0c264d] font-bold text-base mb-1">
                Caregiver Coaching in Everyday Routines
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed">
                Early Intervention (Part C in the U.S.) SLPs coach parents and caregivers to weave simple language models, wait time, and communication choices right into bath time, meals, stroller walks, and bedtime.
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
            <div className="w-10 h-10 rounded-full bg-[#0A9DC4] text-white flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166] mt-0.5">
              <Compass className="w-5 h-5 text-white" color="#ffffff" strokeWidth={2.25} />
            </div>
            <div className="pr-2 flex-1">
              <h3 className="text-[#0c264d] font-bold text-base mb-1">
                Honoring Early Pre-Verbal &amp; Motor Cues
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed">
                Reaching, hand-leading, vocalizing, pushing away, or bringing an object to a caregiver are meaningful early bids. SLPs also screen for childhood apraxia of speech or hearing differences early so motor-speech needs are never overlooked.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: VISUAL SUPPORTS & EARLY LOW-TECH / ROBUST AAC (Dark Cyan Outer Card — Icon-Free Split-Rail Dossier) */}
      <section className="bg-[#0A9DC4]/15 border-2 border-[#0A9DC4] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Visual Supports &amp; Early Low-Tech AAC Tools
        </h2>

        <p className="text-sm text-slate-700 leading-relaxed text-center mb-8 max-w-3xl mx-auto">
          Visuals make spoken language concrete and predictable, dramatically easing transition stress. Early AAC can start as soon as communication delays appear—there are no &ldquo;prerequisite skills&rdquo; required to introduce AAC.
        </p>

        <ImageWithFallback
          src="/images/autism/autism-support-TTtab-speech-visuals.webp"
          alt="Early childhood visual supports including picture schedules, first-then boards, and low-tech AAC choice and core boards"
          className="block mx-auto w-full max-w-2xl h-auto mb-6 rounded-lg shadow-sm border border-[#0A9DC4]"
        />

        {/* Icon-Free Split-Rail Dossier (4 / 8 Layout — Alternating Dark Cyan & Gold Stripes) */}
        <div className="max-w-5xl mx-auto space-y-4">
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-gray-200">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
            <div className="lg:col-span-4 min-w-0 bg-[#f4f4f4]/70 p-5 pl-6 flex flex-col justify-center gap-2">
              <span className="inline-block max-w-full bg-[#0A9DC4] text-white text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded leading-snug self-start">
                Predictability
              </span>
              <h3 className="text-[#0c264d] font-bold text-base">
                Visual Schedules &amp; First-Then Boards
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Clear pictures showing what happens now and next
              </p>
            </div>
            <div className="lg:col-span-8 min-w-0 p-5">
              <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed">
                <li><strong className="text-[#0c264d]">Visual Schedules:</strong> Picture strips outlining morning, preschool, or bedtime steps reduce anxiety about unexpected transitions.</li>
                <li><strong className="text-[#0c264d]">First-Then Boards:</strong> Simple two-step visuals (e.g., <em>&ldquo;FIRST: shoes on, THEN: park&rdquo;</em>) clarify immediate expectations calmly.</li>
              </ul>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-gray-200">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
            <div className="lg:col-span-4 min-w-0 bg-[#f4f4f4]/70 p-5 pl-6 flex flex-col justify-center gap-2">
              <span className="inline-block max-w-full bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded leading-snug self-start">
                Low-Tech AAC
              </span>
              <h3 className="text-[#0c264d] font-bold text-base">
                Core Boards, Choice Boards &amp; PECS
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                No-tech and printed communication tools
              </p>
            </div>
            <div className="lg:col-span-8 min-w-0 p-5">
              <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed">
                <li><strong className="text-[#0c264d]">Core Vocabulary Boards:</strong> Printed boards with high-frequency flexible words (<em>more, stop, go, help, like, all done</em>) that let toddlers comment and protest—not only request snacks.</li>
                <li><strong className="text-[#0c264d]">Choice Boards:</strong> 2–4 clear picture options for quick everyday decision-making.</li>
                <li><strong className="text-[#0c264d]">PECS &amp; Robust AAC Transition:</strong> While picture exchange (PECS) teaches exchanging a card for a desired item, modern SLPs typically pair or expand early to robust core boards or speech-generating tablets so children can express protests, jokes, and feelings too.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: EARLY SCRIPTING, GESTALT PROCESSING & SENSORY FEEDING (Gold Outer Card) */}
      <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Gestalt Language Processing, <br />Early Scripting and Echolalia &amp; Sensory Feeding
        </h2>

        <p className="text-sm text-slate-700 leading-relaxed text-center mb-8 max-w-3xl mx-auto">
          Many young autistic children first speak in songs, TV catchphrases, or multi-word scripts.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1, 3</sup> Affirming early speech therapy treats these early gestalts as the rich building blocks of language rather than errors to extinguish.
        </p>

        <ImageWithFallback
          src="/images/autism/autism-support-TTtab-speech-early-gest-script-feeding.webp"
          alt="Supportive caregiver connecting with a young child who uses early scripts, echolalia, and gestalt language processing"
          className="block mx-auto w-full max-w-xl h-auto mb-6 rounded-lg shadow-sm border border-[#ffd166]"
        />

        {/* Wide Horizontal Blocks — Clean Rounded-Square Badges (Dark Cyan → Gold → Dark Cyan) */}
        <div className="max-w-5xl mx-auto space-y-4">
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
            <div className="w-10 h-10 rounded-lg bg-[#0A9DC4] text-white flex items-center justify-center shrink-0 shadow-sm mt-0.5">
              <Sparkles className="w-5 h-5 text-white" color="#ffffff" strokeWidth={2.25} />
            </div>
            <div className="pr-2 flex-1">
              <h3 className="text-[#0c264d] font-bold text-base mb-1">
                Doing &ldquo;Detective Work&rdquo; on Early Gestalts
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed">
                When a preschooler repeats <em>&ldquo;Watch out for the puddles!&rdquo;</em> whenever it rains or they feel nervous, the phrase carries real emotional meaning.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup> SLPs help parents acknowledge the script warmly and model easy, natural Stage 1–2 phrases (like <em>&ldquo;Let&apos;s go!&rdquo;</em> or <em>&ldquo;It&apos;s too loud!&rdquo;</em>) that can later be broken apart and mixed.
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
            <div className="w-10 h-10 rounded-lg bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 flex items-center justify-center shrink-0 shadow-sm mt-0.5">
              <BookOpen className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
            </div>
            <div className="pr-2 flex-1">
              <h3 className="text-[#0c264d] font-bold text-base mb-1">
                Early Feeding &amp; Oral-Motor Comfort
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed">
                SLPs also support toddlers with chewing, swallowing, or intense sensory food aversions—working gently alongside OTs and pediatricians to ensure safe nutrition without pressure, bribery, or forced bites.
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
            <div className="w-10 h-10 rounded-lg bg-[#0A9DC4] text-white flex items-center justify-center shrink-0 shadow-sm mt-0.5">
              <MessageSquare className="w-5 h-5 text-white" color="#ffffff" strokeWidth={2.25} />
            </div>
            <div className="pr-2 flex-1">
              <h3 className="text-[#0c264d] font-bold text-base mb-1">
                Honoring &amp; Expanding Early Scripting
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed">
                When young children recite favorite movie dialogues, storybook lines, or recurring song lyrics during play or transitions, scripting often helps them share joy, soothe sensory stress, or bridge social connection.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1, 3</sup> Responding warmly—joining the script playfully rather than shushing it, then pairing visuals or a short flexible phrase—helps toddlers feel understood while building new language naturally.
              </p>
            </div>
          </div>
        </div>

        <ImageWithFallback
          src="/images/autism/autism-support-speech-early-scripting.webp"
          alt="Warm early childhood illustration showing a caregiver and young child connecting playfully through favorite storybooks, songs, and meaningful early scripts"
          className="block mx-auto w-full max-w-xl h-auto mt-6 rounded-lg shadow-sm border border-[#ffd166]"
        />
      </section>

      {/* BOTTOM BACK BUTTON */}
      <div className="mt-8 mb-12 flex justify-end w-full clear-both">
        <button
          type="button"
          onClick={() => setCurrentArticle?.('autism-support-therapies')}
          className="bg-[#ffd166] hover:bg-[#0c264d] text-[#0c264d] hover:text-white font-normal py-3 px-6 rounded-lg transition-colors duration-200 flex items-center gap-2 whitespace-nowrap shrink-0 shadow-sm text-sm"
        >
          <span className="text-xl">←</span>
          Back to Therapies &amp; Treatment
        </button>
      </div>

      {/* REFERENCES SECTION */}
      <div className="clear-both mt-16 font-spartan">
        <h3 className="font-bold mb-5 text-xl text-[#0c264d]">References</h3>
        <div className="mb-6">
          <h4 className="text-sm uppercase tracking-wider text-[#10b981] font-bold mb-3 border-b border-[#10b981] border-opacity-20 pb-1">
            Cited Studies &amp; Statistics
          </h4>
          <div className="text-xs space-y-3 text-slate-600 leading-relaxed" style={{ textIndent: 0 }}>
            <p>1. Prizant, B. M. (1983). Language acquisition and communicative behavior in autism: Toward an understanding of the &apos;whole&apos; of it. <i>Journal of Speech and Hearing Disorders</i>.</p>
            <p>2. Kasari, C., et al. (2010). Randomized controlled caregiver mediated joint engagement intervention for toddlers with autism. <i>Journal of Autism and Developmental Disorders</i>.</p>
            <p>3. Blanc, M. (2012). <i>Natural Language Acquisition on the Autism Spectrum: The Journey from Echolalia to Self-Generated Language</i>. Communication Development Center.</p>
          </div>
        </div>
        <div>
          <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
            Background Sources
          </h4>
          <ul className="list-none text-xs space-y-3 text-slate-600 leading-relaxed p-0 m-0" style={{ textIndent: 0 }}>
            <li>American Speech-Language-Hearing Association (ASHA). <i>Augmentative and Alternative Communication (AAC) Practice Portal</i>.</li>
            <li>Beukelman, D. R., &amp; Light, J. C. (2020). <i>Augmentative &amp; Alternative Communication: Supporting Children and Adults with Complex Communication Needs</i>. Brookes Publishing.</li>
            <li>Sussman, F. (2012). <i>More Than Words: A Parent&apos;s Guide to Building Interaction and Language Skills for Children with Autism Spectrum Disorder or Social Communication Difficulties</i>. The Hanen Centre.</li>
          </ul>
        </div>
      </div>
    </div>
  );
}