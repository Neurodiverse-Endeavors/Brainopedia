import {
  Activity,
  Eye,
  Heart,
  HeartHandshake,
  Shield,
} from 'lucide-react';
import { ImageWithFallback } from '../../../../figma/ImageWithFallback';

interface SpeechTeensTabProps {
  setCurrentArticle?: (article: string) => void;
}

export function SpeechTeensTab({ setCurrentArticle }: SpeechTeensTabProps) {
  return (
    <div className="space-y-8">
      {/* SECTION 1: SOCIAL PRAGMATICS & DOUBLE EMPATHY (Dark Cyan Outer Card — Broadsheet Monograph) */}
      <section className="bg-[#0A9DC4]/15 border-2 border-[#0A9DC4] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Teens (Ages 13–17): <br />Social Pragmatics &amp; The Double Empathy Problem
        </h2>
        <p className="text-sm text-slate-700 leading-relaxed text-center mb-8 max-w-3xl mx-auto">
          Adolescence brings rapidly shifting group dynamics, unspoken social norms, texting, and peer pressure. Historically, &ldquo;social skills training&rdquo; pushed teens to mimic neurotypical habits—leading to exhausting masking. Modern affirming therapy centers the <strong className="text-[#0c264d]">Double Empathy Problem</strong>: recognizing that misunderstandings are bidirectional between equally valid autistic and neurotypical communication styles.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup>
        </p>

        <ImageWithFallback
          src="/images/autism/autism-support-TTtab-speech-double-empath.webp"
          alt="Illustration contrasting masking-based social skills with Double Empathy social pragmatics"
          className="block mx-auto w-full max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#0A9DC4]"
        />


        {/* Broadsheet Monograph 2-Column Comparison Ledger */}
        <div className="max-w-5xl mx-auto bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-gray-200">
            <div className="p-6 border-t-4 border-[#ffd166] min-w-0">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4 pb-2 border-b border-gray-100">
                <h3 className="text-[#0c264d] font-bold text-base">
                  Outdated: Compliance Social Skills
                </h3>
                <span className="bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                  Avoid
                </span>
              </div>
              <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2.5 leading-relaxed">
                <li>Forcing sustained eye contact even when it interferes with listening</li>
                <li>Training teens to hide natural facial expressions, stims, or speech cadence</li>
                <li>Rehearsing rigid small-talk scripts at the expense of genuine peer connection</li>
                <li>Treating autistic communication directness as a social deficit to erase</li>
              </ul>
            </div>

            <div className="p-6 border-t-4 border-[#0A9DC4] min-w-0">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4 pb-2 border-b border-gray-100">
                <h3 className="text-[#0c264d] font-bold text-base">
                  Modern: Affirming Social Pragmatics
                </h3>
                <span className="bg-[#0A9DC4] text-white text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                  Affirming
                </span>
              </div>
              <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2.5 leading-relaxed">
                <li><strong className="text-[#0c264d]">Translate Across Differences:</strong> Decoding unspoken teen norms, tone, and digital etiquette as optional cultural information—not mandatory masking</li>
                <li><strong className="text-[#0c264d]">Protect Authenticity:</strong> Supporting teens to set boundaries, clarify misunderstandings, and seek neurodivergent-friendly friendships</li>
                <li><strong className="text-[#0c264d]">Teen-Led Goals:</strong> Centering the teen&apos;s own priorities, whether navigating group projects, dating boundaries, or self-advocating with teachers</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: SUPPORTING PROFOUND AUTISM & ATTUNEMENT (Gold Outer Card) */}
      <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Supporting Profound Autism &amp; High Support Needs: Attunement
        </h2>
        <p className="text-sm text-slate-700 leading-relaxed text-center mb-8 max-w-3xl mx-auto">
          When supporting teens and young adults with Level 3 or profound autism—especially those who script, use echolalia, communicate via AAC, or speak in gestalts—the foundational rule is to <strong className="text-[#0c264d]">presume competence</strong>. Traditional active listening (expecting eye contact or verbal paraphrasing) often misses the mark; instead, communication partners practice <strong className="text-[#0c264d]">Attunement</strong>.
        </p>

        <ImageWithFallback
          src="/images/autism/autism-support-TTtab-speech-teens-young-adults-level3.webp"
          alt="Illustration representing attunement and dignified communication support for teens and young adults with profound autism"
          className="block mx-auto w-full max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#ffd166]"
        />


        {/* 4 Wide Horizontal Feature Blocks — Alternating Clean Rounded-Square Badges (Dark Cyan & Gold) */}
        <div className="max-w-5xl mx-auto space-y-4 mb-6">
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
            <div className="w-10 h-10 rounded-lg bg-[#0A9DC4] text-white flex items-center justify-center shrink-0 shadow-sm mt-0.5">
              <Eye className="w-5 h-5 text-white" color="#ffffff" strokeWidth={2.25} />
            </div>
            <div className="pr-2 flex-1">
              <h3 className="text-[#0c264d] font-bold text-base mb-1.5">
                Observing Body Language
              </h3>
              <ul className="list-disc ml-5 text-xs text-slate-700 space-y-1.5 leading-relaxed">
                <li>Notice posture, facial tension, breathing pace, and shifts in energy levels.</li>
                <li>Learn personal patterns that signal calm regulation versus rising discomfort, while respecting personal space and sensory boundaries.</li>
              </ul>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
            <div className="w-10 h-10 rounded-lg bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 flex items-center justify-center shrink-0 shadow-sm mt-0.5">
              <Activity className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
            </div>
            <div className="pr-2 flex-1">
              <h3 className="text-[#0c264d] font-bold text-base mb-1.5">
                Interpreting Behavior as Communication
              </h3>
              <ul className="list-disc ml-5 text-xs text-slate-700 space-y-1.5 leading-relaxed">
                <li>Recognize that all behavior communicates meaning—rocking may signal <em>&ldquo;I need calm,&rdquo;</em> and silence may signal <em>&ldquo;I am overwhelmed.&rdquo;</em></li>
                <li>Avoid dismissing distress or withdrawal as defiance or &ldquo;attention-seeking.&rdquo;</li>
              </ul>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
            <div className="w-10 h-10 rounded-lg bg-[#0A9DC4] text-white flex items-center justify-center shrink-0 shadow-sm mt-0.5">
              <Shield className="w-5 h-5 text-white" color="#ffffff" strokeWidth={2.25} />
            </div>
            <div className="pr-2 flex-1">
              <h3 className="text-[#0c264d] font-bold text-base mb-1.5">
                Proactive Sensory Accommodations
              </h3>
              <ul className="list-disc ml-5 text-xs text-slate-700 space-y-1.5 leading-relaxed">
                <li>Reduce lighting glare, background noise, crowded transitions, or aversive textures before placing communication demands.</li>
                <li>Keep grounding tools—headphones, weighted items, movement breaks, or quiet corners—readily available.</li>
              </ul>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
            <div className="w-10 h-10 rounded-lg bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 flex items-center justify-center shrink-0 shadow-sm mt-0.5">
              <HeartHandshake className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
            </div>
            <div className="pr-2 flex-1">
              <h3 className="text-[#0c264d] font-bold text-base mb-1.5">
                Validating Unconventional Cues
              </h3>
              <ul className="list-disc ml-5 text-xs text-slate-700 space-y-1.5 leading-relaxed">
                <li>Respond respectfully to words, vocalizations, scripts, AAC selections, and subtle gestures alike.</li>
                <li>Affirm the teen&apos;s identity, emotions, and autonomy at every step.</li>
              </ul>
            </div>
          </div>
        </div>

        {/* High-Contrast Spotlight + Connection Before Comprehension Callout */}
        <div className="max-w-5xl mx-auto space-y-4">
          <div className="bg-[#0A9DC4] text-white rounded-xl px-5 py-4 shadow-sm text-center">
            <p className="font-bold text-lg text-white">
              Connection comes before comprehension.
            </p>
          </div>

          <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
            <div className="pl-2 flex flex-col sm:flex-row items-start gap-4">
              <Heart className="w-6 h-6 text-[#0A9DC4] shrink-0 mt-0.5" color="#0A9DC4" strokeWidth={2.25} />
              <div className="flex-1 space-y-3 text-sm text-slate-700 leading-relaxed">
                <h3 className="text-[#0c264d] font-bold text-base">
                  What This Means in Practice
                </h3>
                <p>
                  <strong className="text-[#0c264d]">The Biological Reality:</strong> When a teen is overwhelmed or in sensory overload, the nervous system shifts into survival mode and language-processing centers effectively go offline. You cannot force a dysregulated brain to learn or respond on demand.
                </p>
                <p>
                  <strong className="text-[#0c264d]">The Attunement Solution:</strong> Before expecting someone to process spoken directions or use an AAC device (<em>comprehension</em>), establish that they are safe, seen, and respected (<em>connection</em>):
                </p>
                <ul className="list-disc ml-5 text-xs text-slate-700 space-y-1.5 leading-relaxed">
                  <li><strong className="text-[#0c264d]">Sensory Safety First:</strong> Dim bright lights or offer noise-canceling headphones before starting a conversation.</li>
                  <li><strong className="text-[#0c264d]">Side-by-Side Presence:</strong> Sit nearby at a comfortable distance and share their interest without rapid verbal demands.</li>
                  <li><strong className="text-[#0c264d]">Validating the &ldquo;No&rdquo;:</strong> Respect when they push a material away instead of demanding compliance. Once nervous-system safety is restored, comprehension naturally opens back up.</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: TRANSITION PLANNING & DISCREET TEEN TOOLS (Dark Cyan Outer Card — Architectural Bento) */}
      <section className="bg-[#0A9DC4]/15 border-2 border-[#0A9DC4] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          High School Transition &amp; Independent Communication Tools
        </h2>

        <p className="text-sm text-slate-700 leading-relaxed text-center mb-6 max-w-3xl mx-auto">
          During ages 14–17, speech therapy shifts toward real-world adulthood preparation—helping teens own their accommodations, experiment with discreet tools, and advocate directly in school, healthcare, and first jobs.
        </p>

        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex flex-col">
            <div className="bg-[#f4f4f4] px-5 py-3 border-b border-gray-200 flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs uppercase tracking-wider font-bold text-[#0c264d]">
                Discreet Support
              </span>
              <span className="bg-[#0A9DC4] text-white text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                Teen Autonomy
              </span>
            </div>
            <div className="p-5 flex-1">
              <h3 className="text-[#0c264d] font-bold text-base mb-2">
                Phone-Based &amp; Part-Time AAC
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                Many speaking or semi-speaking teens lose speech access during loud assemblies, oral exams, or intense stress.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup> SLPs help set up discreet smartphone text-to-speech or quick-phrase apps so teens never feel trapped without a voice.
              </p>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex flex-col">
            <div className="bg-[#f4f4f4] px-5 py-3 border-b border-gray-200 flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs uppercase tracking-wider font-bold text-[#0c264d]">
                Transition Prep
              </span>
              <span className="bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                Real-World Skills
              </span>
            </div>
            <div className="p-5 flex-1">
              <h3 className="text-[#0c264d] font-bold text-base mb-2">
                Self-Advocating for College &amp; Work
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                Practice emailing teachers for written instructions, participating in IEP transition meetings (choosing their own goals), communicating directly with doctors, and rehearsing optional interview or workplace scripts that preserve energy.
              </p>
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
            <p>2. Zisk, A. H., &amp; Dalton, E. (2019). Augmentative and Alternative Communication for Speaking Autistic Adults: Overview and Recommendations. <i>Autism in Adulthood</i>.</p>
          </div>
        </div>
        <div>
          <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
            Background Sources
          </h4>
          <ul className="list-none text-xs space-y-3 text-slate-600 leading-relaxed p-0 m-0" style={{ textIndent: 0 }}>
            <li>American Speech-Language-Hearing Association (ASHA). <i>Augmentative and Alternative Communication (AAC) Practice Portal</i>.</li>
            <li>Autistic Self Advocacy Network (ASAN). <i>Navigating Healthcare and Therapy Options</i>.</li>
            <li>Beukelman, D. R., &amp; Light, J. C. (2020). <i>Augmentative &amp; Alternative Communication: Supporting Children and Adults with Complex Communication Needs</i>. Brookes Publishing.</li>
          </ul>
        </div>
      </div>
    </div>
  );
}