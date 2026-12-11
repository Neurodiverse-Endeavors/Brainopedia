import { Activity, Briefcase, Compass, Shield } from 'lucide-react';
import { ImageWithFallback } from '../../../../figma/ImageWithFallback';

interface SpeechAdultsTabProps {
  setCurrentArticle?: (article: string) => void;
}

export function SpeechAdultsTab({ setCurrentArticle }: SpeechAdultsTabProps) {
  return (
    <div className="space-y-8">
      {/* SECTION 1: ADULT SPEECH THERAPY & SELF-ADVOCACY (Gold Outer Card — Warm & Welcoming) */}
      <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Adults (18+): <br /> Workplace, Healthcare &amp; Unmasked Communication
        </h2>
        <p className="text-sm text-slate-700 leading-relaxed text-center mb-8 max-w-3xl mx-auto">
          Speech therapy is not only for children. Autistic adults—whether nonspeaking, intermittently speaking, or late-identified fluent speakers—often work with neurodiversity-affirming SLPs to build sustainable workplace communication, healthcare advocacy tools, and lower-effort daily systems.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1, 3</sup>
        </p>

        <ImageWithFallback
          src="/images/autism/autism-support-speech-adults-overview.webp"
          alt="Warm editorial illustration of an autistic adult using written agendas and calm communication strategies in daily life"
          className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#ffd166]"
        />


        {/* Wide Horizontal Feature Blocks — Alternating Navy+Gold & Gold+Navy Double-Ring Badges */}
        <div className="max-w-5xl mx-auto space-y-4">
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="w-10 h-10 rounded-full bg-[#0c264d] text-[#ffd166] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166] mt-0.5">
              <Briefcase className="w-5 h-5 text-[#ffd166]" color="#ffd166" strokeWidth={2.25} />
            </div>
            <div className="pr-2 flex-1">
              <h3 className="text-[#0c264d] font-bold text-base mb-1">
                Workplace &amp; Higher-Education Communication
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed">
                Craft clear, practical communication accommodations—such as written follow-ups after meetings, agenda previews, asynchronous chat instead of unscheduled phone calls, and direct feedback norms that bridge Double Empathy gaps with managers and coworkers.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup>
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
            <div className="w-10 h-10 rounded-full bg-[#ffd166] text-[#0c264d] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0c264d] mt-0.5">
              <Shield className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
            </div>
            <div className="pr-2 flex-1">
              <h3 className="text-[#0c264d] font-bold text-base mb-1">
                Medical &amp; Emergency Self-Advocacy
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed">
                Bright exam rooms, rapid clinical questions, and interoception differences can make explaining pain or symptoms exhausting. SLPs help adults create one-page Healthcare Communication Passports—including tools modeled on the community-partnered AASPIRE Healthcare Toolkit—to share sensory requests and preferred communication methods before visits.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup>
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="w-10 h-10 rounded-full bg-[#0c264d] text-[#ffd166] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166] mt-0.5">
              <Compass className="w-5 h-5 text-[#ffd166]" color="#ffd166" strokeWidth={2.25} />
            </div>
            <div className="pr-2 flex-1">
              <h3 className="text-[#0c264d] font-bold text-base mb-1">
                Optional Voice, Prosody &amp; Pacing Goals
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed">
                Adults who personally want help with vocal strain, volume control in loud environments, stuttering/cluttering fluency, or presentation pacing can partner with an SLP on strictly client-chosen goals—never to erase their natural autistic voice.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: PART-TIME AAC, TEXT-TO-SPEECH & VOICE BANKING (Navy Outer Card — Strictly Icon-Free) */}
      <section className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Part-Time AAC, Text-to-Speech &amp; Voice Banking
        </h2>
       <p className="text-sm text-slate-700 leading-relaxed text-center mb-8 max-w-3xl mx-auto">
          AAC is not limited to people who never use mouth speech. Research highlights that many speaking autistic adults benefit from <strong className="text-[#0c264d]">part-time or intermittent AAC</strong> when speech becomes unreliable, painful, or exhausting during burnout, illness, or high-stakes conversations.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup>
        </p>
        <ImageWithFallback
          src="/images/autism/autism-support-speech-adults-aac-tools.webp"
          alt="Illustration of adult communication tools including smartphone text-to-speech, AAC cards, and voice banking"
          className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#0c264d]"
        />

 

        {/* Icon-Free Split-Rail Dossier Inside Navy Outer Card (Navy + Gold Stripes & Pills) */}
        <div className="max-w-5xl mx-auto space-y-4">
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-gray-200">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="lg:col-span-4 min-w-0 bg-[#f4f4f4]/70 p-5 pl-6 flex flex-col justify-center gap-2">
              <span className="inline-block max-w-full bg-[#0c264d] text-[#ffd166] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded leading-snug self-start">
                Flexible Access
              </span>
              <h3 className="text-[#0c264d] font-bold text-base">
                Part-Time AAC &amp; Text-to-Speech
                <sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup>
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                On-the-fly typing, saved phrases &amp; speech apps
              </p>
            </div>
            <div className="lg:col-span-8 min-w-0 p-5">
              <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed">
                <li><strong className="text-[#0c264d]">Text-to-Speech Apps:</strong> Apps such as <em>Predictable</em>, built-in phone Live Speech features, or simple Notes apps let literate adults type out loud or display pre-saved phrases during situational mutism.</li>
                <li><strong className="text-[#0c264d]">Full-Time Adult AAC:</strong> Nonspeaking adults may work with an SLP to upgrade outdated childhood vocabularies to age-appropriate adult slang, career terms, medical language, and independent living scripts.</li>
              </ul>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-gray-200">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
            <div className="lg:col-span-4 min-w-0 bg-[#f4f4f4]/70 p-5 pl-6 flex flex-col justify-center gap-2">
              <span className="inline-block max-w-full bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded leading-snug self-start">
                Personal Voice
              </span>
              <h3 className="text-[#0c264d] font-bold text-base">
                Voice Banking
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Preserving a natural personalized voice for AAC
              </p>
            </div>
            <div className="lg:col-span-8 min-w-0 p-5 space-y-3">
              <p className="text-sm text-slate-700 leading-relaxed">
                Voice banking is a proactive process that lets adults record samples of their own natural voice (or build a customized synthetic voice) so their AAC or text-to-speech app sounds authentically like them:
              </p>
              <ol className="list-decimal ml-5 text-xs text-slate-700 space-y-1.5 leading-relaxed">
                <li><strong className="text-[#0c264d]">Record:</strong> Read a set of short phrases at a calm pace while speech is comfortable.</li>
                <li><strong className="text-[#0c264d]">Store:</strong> Generate and securely save a personalized voice model through an assistive voice service.</li>
                <li><strong className="text-[#0c264d]">Use:</strong> Connect the stored voice to a smartphone or tablet text-to-speech tool whenever mouth speech is unavailable or draining.</li>
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: BURNOUT, UNMASKING, VETTING & DEEP DIVE LINK (Gold Outer Card) */}
      <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Burnout Recovery, Unmasking &amp; Vetting an Adult SLP
        </h2>

        <p className="text-sm text-slate-700 leading-relaxed text-center mb-8 max-w-3xl mx-auto">
          During autistic burnout, prolonged masking and sensory overload often reduce verbal fluency, word retrieval, and auditory processing speed.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">4</sup> Affirming adult support protects nervous-system energy rather than demanding constant verbal performance.
        </p>

        {/* Broadsheet Monograph 2-Column Ledger */}
        <div className="max-w-5xl mx-auto bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden mb-5">
          <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-gray-200">
            <div className="p-6 border-t-4 border-[#0c264d] min-w-0">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4 pb-2 border-b border-gray-100">
                <h3 className="text-[#0c264d] font-bold text-base">
                  Low-Energy Burnout Communication
                </h3>
                <span className="bg-[#0c264d] text-[#ffd166] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                  Energy Pacing
                </span>
              </div>
              <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2.5 leading-relaxed">
                <li>Switch temporarily to text, email, captions, or saved AAC scripts when spoken conversation feels heavy</li>
                <li>Give yourself permission to drop rehearsed neurotypical small-talk scripts with trusted partners and friends</li>
                <li>Pair interoception check-ins with clear household cues (such as a &ldquo;low-speech evening&rdquo; signal) so loved ones know how to support you</li>
              </ul>
            </div>

            <div className="p-6 border-t-4 border-[#ffd166] min-w-0">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4 pb-2 border-b border-gray-100">
                <h3 className="text-[#0c264d] font-bold text-base">
                  Finding an Affirming Adult SLP
                </h3>
                <span className="bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                  Vetting Tips
                </span>
              </div>
              <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2.5 leading-relaxed">
                <li>Ask whether the SLP works regularly with autistic adults (not exclusively pediatrics) and embraces Double Empathy and part-time AAC</li>
                <li>Confirm telehealth availability, camera-off or chat-assisted session options, and clear written session summaries</li>
                <li>Ensure every therapy goal is chosen by you—walk away from providers who frame autistic directness or scripting as flaws to cure</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bare Open High-Contrast Icon Callout */}
        <div className="max-w-5xl mx-auto bg-white p-5 rounded-xl border border-gray-200 shadow-sm relative overflow-hidden mb-5">
          <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
          <div className="pl-2 flex flex-col sm:flex-row items-start gap-4">
            <Activity className="w-6 h-6 text-[#0c264d] shrink-0 mt-0.5" color="#0c264d" strokeWidth={2.25} />
            <div className="flex-1">
              <h3 className="text-[#0c264d] font-bold text-base mb-1">
                Your Voice Belongs to You
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed">
                Whether you communicate through rapid spoken monologues, careful written notes, smartphone text-to-speech, gestalts, or a dedicated AAC device, effective adult speech support respects your pace and expands your autonomy on your own terms.
              </p>
            </div>
          </div>
        </div>

        {/* Deep Dive Card — Routes to SpeechAdultsStartingLater.tsx */}
        <div className="max-w-5xl mx-auto bg-white rounded-xl border border-gray-200 py-5 pl-6 pr-5 shadow-sm relative overflow-hidden">
          <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
          <div className="flex flex-col sm:flex-row-reverse gap-5 items-center">
            <div className="w-52 max-w-full shrink-0">
              <ImageWithFallback
                src="/images/autism/autism-support-speech-adults-starting-later.webp"
                alt="Illustration of an autistic adult exploring modern communication tools and support later in life"
                className="w-full max-w-full h-auto rounded-lg shadow-sm border border-[#0c264d]/20"
              />
            </div>
            <div className="flex-1 min-w-0">
              <span className="inline-block bg-[#0c264d] text-[#ffd166] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded mb-2">
                Deep Dive
              </span>
              <h3 className="text-[#0c264d] font-bold mb-2 text-lg border-b border-gray-100 pb-1">
                Adults Who Never Had Modern Therapies
              </h3>
              <p className="mb-3 text-sm leading-relaxed text-slate-700">
                Missing out on neurodiversity-affirming speech therapy, robust AAC, or sensory-aware support in childhood does not close the door on meaningful progress later in life. Explore dedicated guidance for nonspeaking adults new to AAC, late-identified adults unlearning outdated compliance drills, and practical funding pathways without school IEPs.
              </p>
              <button
                type="button"
                onClick={() => setCurrentArticle?.('autism-speech-adults-starting-later')}
                className="mt-1 px-4 py-2 bg-[#ffd166] text-[#0c264d] rounded-lg hover:bg-[#0c264d] hover:text-white transition-colors font-bold text-sm inline-block shadow-sm"
              >
                Read more →
              </button>
            </div>
          </div>
        </div>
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
            <p>1. Milton, D. E. (2012). On the ontological status of autism: the &apos;double empathy problem&apos;. <i>Disability &amp; Society</i>.</p>
            <p>2. Nicolaidis, C., et al. (2016). The development and evaluation of an online healthcare toolkit for autistic adults and their providers. <i>Journal of General Internal Medicine</i>.</p>
            <p>3. Zisk, A. H., &amp; Dalton, E. (2019). Augmentative and Alternative Communication for Speaking Autistic Adults: Overview and Recommendations. <i>Autism in Adulthood</i>.</p>
            <p>4. Raymaker, D. M., et al. (2020). &ldquo;Having All of Your Internal Resources Exhausted Beyond Measure and Being Left with No Clean-Up Crew&rdquo;: Defining Autistic Burnout. <i>Autism in Adulthood</i>.</p>
          </div>
        </div>
        <div>
          <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
            Background Sources
          </h4>
          <ul className="list-none text-xs space-y-3 text-slate-600 leading-relaxed p-0 m-0" style={{ textIndent: 0 }}>
            <li>Academic Autism Spectrum Partnership in Research and Education (AASPIRE). <i>Healthcare Toolkit for Autistic Adults and Primary Care Providers</i>.</li>
            <li>American Speech-Language-Hearing Association (ASHA). <i>Augmentative and Alternative Communication (AAC) Practice Portal</i>.</li>
            <li>Beukelman, D. R., &amp; Light, J. C. (2020). <i>Augmentative &amp; Alternative Communication: Supporting Children and Adults with Complex Communication Needs</i>. Brookes Publishing.</li>
          </ul>
        </div>
      </div>
    </div>
  );
}