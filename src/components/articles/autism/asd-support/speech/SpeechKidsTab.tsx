import {
  BookOpen,
  HeartHandshake,
  MonitorSmartphone,
  Shield,
} from 'lucide-react';
import { ImageWithFallback } from '../../../../figma/ImageWithFallback';

interface SpeechKidsTabProps {
  setCurrentArticle?: (article: string) => void;
}

export function SpeechKidsTab({ setCurrentArticle }: SpeechKidsTabProps) {
  return (
    
    <div className="space-y-8">


      {/* SECTION 1: CLASSROOM LANGUAGE & ROBUST HIGH-TECH AAC (Gold Outer Card) */}


      <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          School-Age Kids (Ages 6–12): <br /> Classroom Language &amp; High-Tech AAC
        </h2>

        <div className="max-w-4xl mx-auto space-y-3 mb-8 text-sm text-slate-700 leading-relaxed">
          <p>
            Once children move into elementary and upper-elementary grades, communication demands accelerate quickly. Classrooms bring rapid verbal lectures, multi-step directions, noisy cafeterias, group projects, and figurative language that can overwhelm a student even when they deeply understand the subject matter.
          </p>
          <p>
            During ages 6 to 12, affirming speech-language therapy shifts toward practical academic and social access so kids can show what they know without burning through their energy. Depending on a student&apos;s strengths and sensory profile, support generally centers on three interconnected pillars:
          </p>
        </div>

        <ImageWithFallback
          src="/images/autism/autism-support-TTtab-speech-hi-tech-choices.webp"
          alt="High-tech AAC apps and dedicated speech-generating devices for school-age kids"
          className="block mx-auto w-full max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#ffd166]"
        />


        {/* Wide Horizontal Feature Blocks — Alternating Navy+Gold & Gold+Navy Double-Ring Badges */}
        <div className="max-w-5xl mx-auto space-y-4">
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="w-10 h-10 rounded-full bg-[#0c264d] text-[#ffd166] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166] mt-0.5">
              <MonitorSmartphone className="w-5 h-5 text-[#ffd166]" color="#ffd166" strokeWidth={2.25} />
            </div>
            <div className="pr-2 flex-1">
              <h3 className="text-[#0c264d] font-bold text-base mb-1">
                Robust High-Tech AAC &amp; Dedicated Devices
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed">
                Symbol-based apps like <em>Proloquo2Go</em>, <em>TouchChat</em>, and <em>LAMP Words for Life</em>—as well as medical-grade dedicated speech-generating devices (including eye-gaze options for motor access)—give kids full vocabulary to answer in class, share special interests, and joke with peers. AAC should travel everywhere the child goes, including recess, lunch, and specials.
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
            <div className="w-10 h-10 rounded-full bg-[#ffd166] text-[#0c264d] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0c264d] mt-0.5">
              <BookOpen className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
            </div>
            <div className="pr-2 flex-1">
              <h3 className="text-[#0c264d] font-bold text-base mb-1">
                Reading Comprehension, Storytelling &amp; Non-Literal Language
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed">
                Even kids with strong decoding or hyperlexia can benefit from SLP support for organizing narratives, unpacking figurative idioms or classroom sarcasm, and breaking multi-step written instructions into clear visual chunks.
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="w-10 h-10 rounded-full bg-[#0c264d] text-[#ffd166] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166] mt-0.5">
              <Shield className="w-5 h-5 text-[#ffd166]" color="#ffd166" strokeWidth={2.25} />
            </div>
            <div className="pr-2 flex-1">
              <h3 className="text-[#0c264d] font-bold text-base mb-1">
                Auditory Processing &amp; Classroom Pacing
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed">
                SLPs collaborate with teachers to provide written outlines, extra wait time before calling on students, visual checklists, and quiet corners so language learning is not derailed by fluorescent glare or room noise.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: SCRIPTING & SUPPORTING ECHOLALIA IN KIDS (Navy Outer Card — Strictly Icon-Free Split-Rail Dossier) */}
      <section className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Scripting, Gestalt Growth &amp; Echolalia Strategies
        </h2>
       <div className="max-w-4xl mx-auto space-y-3 mb-8 text-sm text-slate-700 leading-relaxed">
          <p>
            For school-age gestalt language processors, scripts drawn from favorite video games, books, movies, or memorable conversations remain a practical, meaningful way to communicate.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1, 3</sup> Rather than being &ldquo;off-task&rdquo; chatter, a well-timed quote can help a child explain a feeling, navigate playground rules, answer an unexpected classroom question, or calm a stretched nervous system.
          </p>

        </div>
        <ImageWithFallback
          src="/images/autism/autism-support-TTtab-speech-scripting-support-children.webp"
          alt="Illustration showing affirming support for children who script and use echolalia"
          className="block mx-auto w-full max-w-xl h-auto mb-6 rounded-lg shadow-sm border border-[#0c264d]"
        />
          <p>
            When adults treat scripts with curiosity instead of trying to extinguish them, kids feel safe enough to experiment with breaking phrases apart and combining words in new ways. The two lanes below outline how caregivers, teachers, and SLPs can support scripting in everyday moments and peer spaces:
          </p> <br />
 

        {/* Split-Rail Dossier (Icon-Free Inside Navy Outer Card — Alternating Navy & Gold Stripes) */}
        <div className="max-w-5xl mx-auto space-y-4">
          {/* Row 1: Navy Stripe */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-gray-200">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="lg:col-span-4 min-w-0 bg-[#f4f4f4]/70 p-5 pl-6 flex flex-col justify-center gap-2">
              <span className="inline-block max-w-full bg-[#0c264d] text-[#ffd166] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded leading-snug self-start">
                Everyday Care
              </span>
              <h3 className="text-[#0c264d] font-bold text-base">
                Validating &amp; Expanding Scripts
                <sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1, 3</sup>
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Honoring meaning while modeling flexible language
              </p>
            </div>
            <div className="lg:col-span-8 min-w-0 p-5">
              <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed">
                <li><strong className="text-[#0c264d]">Understand Purpose &amp; Reflect Connection:</strong> Notice whether a script is communicating a need, sharing excitement, or soothing sensory stress, and acknowledge the feeling behind it.</li>
                <li><strong className="text-[#0c264d]">Stay Patient &amp; Model Back-and-Forth:</strong> Avoid abruptly interrupting or shushing scripts; reply warmly—even using the next line of a favorite script—before gently modeling a flexible expansion.</li>
                <li><strong className="text-[#0c264d]">Collaborate on Natural Mix-and-Match Phrases:</strong> Work with an SLP to identify which stage of Natural Language Acquisition fits the child so modeled phrases stay accessible rather than overly clinical.</li>
              </ul>
            </div>
          </div>

          {/* Row 2: Gold Stripe */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-gray-200">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
            <div className="lg:col-span-4 min-w-0 bg-[#f4f4f4]/70 p-5 pl-6 flex flex-col justify-center gap-2">
              <span className="inline-block max-w-full bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded leading-snug self-start">
                Bridge &amp; Play
              </span>
              <h3 className="text-[#0c264d] font-bold text-base">
                Visual Bridges, Regulation &amp; Peer Connection
                <sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup>
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Connecting scripts to school routines and shared interests
              </p>
            </div>
            <div className="lg:col-span-8 min-w-0 p-5">
              <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed">
                <li><strong className="text-[#0c264d]">Bridge With Visuals &amp; Context:</strong> Pair pictures or AAC symbols with familiar scripts to clarify meaning and talk calmly about when media quotes work well in class versus play.</li>
                <li><strong className="text-[#0c264d]">Support Regulation First:</strong> Offer grounding tools—such as fidgets, quiet breaks, or rhythmic breathing—when repeated scripting signals rising sensory overload.</li>
                <li><strong className="text-[#0c264d]">Build Interest-Based Peer Play:</strong> Grounded in the Double Empathy framework, low-pressure clubs or tabletop activities built around shared special interests let kids connect authentically without forced small talk.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup></li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: SCHOOL SELF-ADVOCACY & AFFIRMING IEP GOALS (Gold Outer Card — Architectural Bento) */}
      <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          School Self-Advocacy, Visual Scales &amp; Affirming IEP Goals
        </h2>

        <div className="max-w-4xl mx-auto space-y-3 mb-8 text-sm text-slate-700 leading-relaxed">
          <p>
            Throughout elementary and middle school, children spend long days inside busy environments where noise, bright lighting, surprise schedule shifts, or physical discomfort can build up quietly. Expecting a student to explain those needs smoothly out loud right when they are overwhelmed often sets them up for shutdowns or meltdowns.
          </p>

        </div>
        <ImageWithFallback
          src="/images/autism/autism-support-TTtab-speech-self-advo.webp"
          alt="Illustration highlighting self-advocacy, requesting breaks, and bodily autonomy for kids"
          className="block mx-auto w-full max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#ffd166]"
        />


        <div className="max-w-5xl mx-auto space-y-4">

                      <p>
            Neurodiversity-affirming school speech therapy prioritizes bodily autonomy, safe refusals, and clear ways to ask for breaks over neurotypical performance drills. Pairing concrete visual advocacy tools in the classroom with thoughtful IEP goals helps ensure every student&apos;s voice is honored across the school day:
          </p>
          <div className="bg-[#0c264d] text-white rounded-xl px-5 py-3.5 shadow-sm flex flex-wrap items-center justify-between gap-3">
            
            <h3 className="font-bold text-base text-white">
              Building Practical School Advocacy
            </h3>
            <span className="bg-[#ffd166] text-[#0c264d] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
              Ages 6–12 Checklist
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden flex flex-col">
              <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
              <div className="bg-[#f4f4f4] pl-6 pr-5 py-3 border-b border-gray-200 flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs uppercase tracking-wider font-bold text-[#0c264d]">
                  Visual Supports
                </span>
                <span className="bg-[#0c264d] text-[#ffd166] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                  Classroom Tools
                </span>
              </div>
              <div className="pl-6 pr-5 py-5 flex-1">
                <h3 className="text-[#0c264d] font-bold text-base mb-2">
                  Emotion Scales &amp; Informational Stories
                </h3>
                <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed">
                  <li><strong className="text-[#0c264d]">Emotion Cards &amp; 1–5 Scales:</strong> Let kids silently point to rising frustration or sensory overload before a meltdown starts.</li>
                  <li><strong className="text-[#0c264d]">Social Stories™:</strong> Personalized informational guides that preview unfamiliar events (like fire drills or field trips) clearly without demanding masking.</li>
                  <li><strong className="text-[#0c264d]">Break Passes &amp; Help Cards:</strong> Reliable, stigma-free ways to request headphones, quiet space, or a nurse visit.</li>
                </ul>
              </div>
            </div>

            <div className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden flex flex-col">
              <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
              <div className="bg-[#f4f4f4] pl-6 pr-5 py-3 border-b border-gray-200 flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs uppercase tracking-wider font-bold text-[#0c264d]">
                  IEP Alignment
                </span>
                <span className="bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                  Affirming Goals
                </span>
              </div>
              <div className="pl-6 pr-5 py-5 flex-1">
                <h3 className="text-[#0c264d] font-bold text-base mb-2">
                  What Strong IEP Speech Goals Prioritize
                </h3>
                <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed">
                  <li><strong className="text-[#0c264d]">Prioritize:</strong> Self-advocating for sensory accommodations, using AAC or speech to ask clarifying questions, expressing discomfort/illness, and participating in preferred peer topics.</li>
                  <li><strong className="text-[#0c264d]">Skip Harmful Targets:</strong> Avoid IEP goals requiring sustained eye contact, suppressing harmless vocal stims, or forcing scripted neurotypical small talk.</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Full-Width Foundation Tile — Clean Rounded-Square Gold Badge (Explicit Navy Icon + Border) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
            <div className="w-10 h-10 rounded-lg bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 flex items-center justify-center shrink-0 shadow-sm mt-0.5">
              <HeartHandshake className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
            </div>
            <div className="pr-2 flex-1">
              <h3 className="text-[#0c264d] font-bold text-base mb-1">
                Partnering With the Child on Their Own Goals
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed">
                Whenever possible, invite school-age kids to share what feels hardest about their school day—whether that is noisy hallways, surprise partner work, or wanting faster access to favorite words on their AAC device. Even brief student input helps ensure speech therapy protects their confidence and real-world autonomy.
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
            <p>1. Blanc, M. (2012). <i>Natural Language Acquisition on the Autism Spectrum: The Journey from Echolalia to Self-Generated Language</i>. Communication Development Center.</p>
            <p>2. Milton, D. E. (2012). On the ontological status of autism: the &apos;double empathy problem&apos;. <i>Disability &amp; Society</i>.</p>
            <p>3. Stiegler, L. N. (2015). Examining the echolalia literature: Where do we go from here? <i>American Journal of Speech-Language Pathology</i>.</p>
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