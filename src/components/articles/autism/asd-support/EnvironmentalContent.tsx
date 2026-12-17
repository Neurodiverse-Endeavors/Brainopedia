import { ImageWithFallback } from '../../../figma/ImageWithFallback';
import {
  Volume2,
  Sun,
  Eye,
  Hand,
  Ban,
  SlidersHorizontal,
  HeartHandshake,
  Users,
  MessageSquare,
} from 'lucide-react';

interface EnvironmentalContentProps {
  setCurrentArticle?: (article: string) => void;
}

export function EnvironmentalContent({ setCurrentArticle }: EnvironmentalContentProps) {
  return (
    <article className="space-y-8 text-[#0c264d] font-spartan max-w-full w-full min-w-0">
      {/* ==========================================
          SECTION 1: SENSORY ACCOMMODATIONS (Cyan #2abcd4 + Navy #0c264d — Double-Ring Circles & Squares)
      ========================================== */}
      <section className="bg-[#2abcd4]/20 border-2 border-[#2abcd4] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Environmental Modifications and Accommodations
        </h2>

        <ImageWithFallback
          src="/images/autism/autism-support-EnviroSupptab-5things.webp"
          alt="5 sensory supports"
          className="block mx-auto w-full max-w-xl h-auto mb-6 rounded-lg shadow-sm border border-[#2abcd4]"
        />

        <p className="text-sm text-slate-700 leading-relaxed text-left mb-8 max-w-3xl mx-auto">
          Creating supportive environments reduces barriers and allows autistic individuals to thrive by addressing sensory needs, providing clear communication, and establishing predictable structures.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px] whitespace-nowrap leading-none">3</sup>
        </p>

        <h3 className="text-[#0c264d] font-bold mb-5 text-lg text-center">
          Sensory Accommodations
        </h3>

        {/* 2x2 Grid — Top Row: Double-Ring Circles | Bottom Row: Double-Ring Rounded Squares (Navy & Cyan Inverted Twins) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-5xl mx-auto">
          {/* Card 1: Standard Double-Ring Circle (Navy + Cyan Ring) */}
          <div className="p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden flex flex-col">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="flex items-center gap-3.5 mb-3.5 pr-2">
              <div className="w-10 h-10 rounded-full bg-[#0c264d] text-[#2abcd4] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#2abcd4]">
                <Volume2 className="w-5 h-5 text-[#2abcd4]" color="#2abcd4" strokeWidth={2.25} />
              </div>
              <h4 className="text-[#0c264d] font-bold text-sm leading-snug">Sound</h4>
            </div>
            <div className="space-y-2 pr-2">
              <div className="flex items-start gap-2.5">
                <div className="w-2.5 h-2.5 rotate-45 bg-[#0c264d] mt-1 shrink-0"></div>
                <span className="text-xs text-slate-700 leading-relaxed">
                  Noise-canceling headphones
                </span>
              </div>
              <div className="flex items-start gap-2.5">
                <div className="w-2.5 h-2.5 rotate-45 bg-[#2abcd4] mt-1 shrink-0"></div>
                <span className="text-xs text-slate-700 leading-relaxed">
                  Quiet spaces available for breaks
                </span>
              </div>
              <div className="flex items-start gap-2.5">
                <div className="w-2.5 h-2.5 rotate-45 bg-[#0c264d] mt-1 shrink-0"></div>
                <span className="text-xs text-slate-700 leading-relaxed">
                  Sound-absorbing materials (rugs, acoustic panels)
                </span>
              </div>
              <div className="flex items-start gap-2 bg-[#f4f4f4]/70 border-l-2 border-[#0c264d] rounded-r-md px-2.5 py-1.5 mt-2">
                <Ban className="w-3.5 h-3.5 text-[#0c264d] mt-0.5 shrink-0" color="#0c264d" strokeWidth={2.25} />
                <span className="text-xs text-[#0c264d] font-bold leading-relaxed">
                  Avoid unexpected loud alarms when possible
                </span>
              </div>
            </div>
          </div>

          {/* Card 2: Inverted Twin Double-Ring Circle (Cyan + Navy Ring) */}
          <div className="p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden flex flex-col">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]"></div>
            <div className="flex items-center gap-3.5 mb-3.5 pr-2">
              <div className="w-10 h-10 rounded-full bg-[#2abcd4] text-[#0c264d] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0c264d]">
                <Sun className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
              </div>
              <h4 className="text-[#0c264d] font-bold text-sm leading-snug">Lighting</h4>
            </div>
            <div className="space-y-2 pr-2">
              <div className="flex items-start gap-2.5">
                <div className="w-2.5 h-2.5 rotate-45 bg-[#2abcd4] mt-1 shrink-0"></div>
                <span className="text-xs text-slate-700 leading-relaxed">
                  Natural lighting when possible
                </span>
              </div>
              <div className="flex items-start gap-2.5">
                <div className="w-2.5 h-2.5 rotate-45 bg-[#0c264d] mt-1 shrink-0"></div>
                <span className="text-xs text-slate-700 leading-relaxed">
                  Adjustable desk lamps
                </span>
              </div>
              <div className="flex items-start gap-2.5">
                <div className="w-2.5 h-2.5 rotate-45 bg-[#2abcd4] mt-1 shrink-0"></div>
                <span className="text-xs text-slate-700 leading-relaxed">
                  Dimmer switches
                </span>
              </div>
              <div className="flex items-start gap-2 bg-[#f4f4f4]/70 border-l-2 border-[#0c264d] rounded-r-md px-2.5 py-1.5 mt-2">
                <Ban className="w-3.5 h-3.5 text-[#0c264d] mt-0.5 shrink-0" color="#0c264d" strokeWidth={2.25} />
                <span className="text-xs text-[#0c264d] font-bold leading-relaxed">
                  Avoid flickering fluorescent lights
                </span>
              </div>
            </div>
          </div>

          {/* Card 3: Inverted Twin Double-Ring Rounded Square (Cyan + Navy Ring) */}
          <div className="p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden flex flex-col">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]"></div>
            <div className="flex items-center gap-3.5 mb-3.5 pr-2">
              <div className="w-10 h-10 rounded-lg bg-[#2abcd4] text-[#0c264d] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0c264d]">
                <Eye className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
              </div>
              <h4 className="text-[#0c264d] font-bold text-sm leading-snug">Visual</h4>
            </div>
            <div className="space-y-2 pr-2">
              <div className="flex items-start gap-2.5">
                <div className="w-2.5 h-2.5 rotate-45 bg-[#2abcd4] mt-1 shrink-0"></div>
                <span className="text-xs text-slate-700 leading-relaxed">
                  Muted, calming paint colors
                </span>
              </div>
              <div className="flex items-start gap-2.5">
                <div className="w-2.5 h-2.5 rotate-45 bg-[#0c264d] mt-1 shrink-0"></div>
                <span className="text-xs text-slate-700 leading-relaxed">
                  Organized, clutter-free spaces
                </span>
              </div>
              <div className="flex items-start gap-2.5">
                <div className="w-2.5 h-2.5 rotate-45 bg-[#2abcd4] mt-1 shrink-0"></div>
                <span className="text-xs text-slate-700 leading-relaxed">
                  Visual boundaries (furniture arranging)
                </span>
              </div>
              <div className="flex items-start gap-2 bg-[#f4f4f4]/70 border-l-2 border-[#0c264d] rounded-r-md px-2.5 py-1.5 mt-2">
                <Ban className="w-3.5 h-3.5 text-[#0c264d] mt-0.5 shrink-0" color="#0c264d" strokeWidth={2.25} />
                <span className="text-xs text-[#0c264d] font-bold leading-relaxed">
                  Avoid overly busy patterns on walls/floors
                </span>
              </div>
            </div>
          </div>

          {/* Card 4: Standard Double-Ring Rounded Square (Navy + Cyan Ring) */}
          <div className="p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden flex flex-col">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="flex items-center gap-3.5 mb-3.5 pr-2">
              <div className="w-10 h-10 rounded-lg bg-[#0c264d] text-[#2abcd4] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#2abcd4]">
                <Hand className="w-5 h-5 text-[#2abcd4]" color="#2abcd4" strokeWidth={2.25} />
              </div>
              <h4 className="text-[#0c264d] font-bold text-sm leading-snug">Smell &amp; Tactile</h4>
            </div>
            <div className="space-y-2 pr-2">
              <div className="flex items-start gap-2.5">
                <div className="w-2.5 h-2.5 rotate-45 bg-[#0c264d] mt-1 shrink-0"></div>
                <span className="text-xs text-slate-700 leading-relaxed">
                  Fragrance-free policies
                </span>
              </div>
              <div className="flex items-start gap-2.5">
                <div className="w-2.5 h-2.5 rotate-45 bg-[#2abcd4] mt-1 shrink-0"></div>
                <span className="text-xs text-slate-700 leading-relaxed">
                  Allowing comfortable/modified clothing
                </span>
              </div>
              <div className="flex items-start gap-2.5">
                <div className="w-2.5 h-2.5 rotate-45 bg-[#0c264d] mt-1 shrink-0"></div>
                <span className="text-xs text-slate-700 leading-relaxed">
                  Alternative seating (wobble stools, exercise balls)
                </span>
              </div>
              <div className="flex items-start gap-2 bg-[#f4f4f4]/70 border-l-2 border-[#0c264d] rounded-r-md px-2.5 py-1.5 mt-2">
                <Ban className="w-3.5 h-3.5 text-[#0c264d] mt-0.5 shrink-0" color="#0c264d" strokeWidth={2.25} />
                <span className="text-xs text-[#0c264d] font-bold leading-relaxed">
                  Avoid forcing contact with aversive textures
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Wide Note Callout — Bare Open High-Contrast Icon */}
        <div className="mt-5 max-w-5xl mx-auto flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
          <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
          <SlidersHorizontal
            className="w-6 h-6 text-[#0c264d] shrink-0 mt-0.5 ml-2"
            color="#0c264d"
            strokeWidth={2.25}
          />
          <p className="text-xs text-slate-700 leading-relaxed text-left">
            <strong className="text-[#0c264d]">Note:</strong> Sensory needs are highly individualized. What is calming to one autistic person (e.g., deep pressure) might be overwhelming to another. A personalized sensory profile is essential because environmental modifications can significantly improve participation and well-being.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px] whitespace-nowrap leading-none">1</sup>
          </p>
        </div>
      </section>

      {/* ==========================================
          SECTION 2: STRUCTURE AND PREDICTABILITY (Navy #0c264d — Strictly Icon-Free 3D Accent Cards)
      ========================================== */}
      <section className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Structure and Predictability
        </h2>

        <ImageWithFallback
          src="/images/autism/autism-support-EnviroSupptab-VisualSupports.webp"
          alt="eyeball to signify visual supports"
          className="block mx-auto w-96 max-w-fullh-auto mb-6 rounded-lg shadow-sm border border-[#0c264d]"
        />

        <p className="text-sm text-slate-700 leading-relaxed text-left mb-8 max-w-3xl mx-auto">
          Many autistic individuals experience less anxiety when the environment is predictable and expectations are clear. Visual supports and structured routines help individuals understand expectations, navigate transitions, and manage anxiety.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px] whitespace-nowrap leading-none">2</sup>
        </p>

        {/* 3 Icon-Free 3D Accent Border Cards (Zero Inner Icons/Dots) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-5xl mx-auto">
          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="pl-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-2.5 border-b border-gray-100 pb-1">
                Physical Space
              </h3>
              <div className="space-y-2 text-xs text-slate-700 leading-relaxed text-left">
                <p className="border-b border-gray-100 pb-1.5">Clear zones for different activities</p>
                <p className="border-b border-gray-100 pb-1.5">Visual labels on drawers/cabinets</p>
                <p className="border-b border-gray-100 pb-1.5">Consistent seating arrangements</p>
                <p>Minimizing unnecessary changes</p>
              </div>
            </div>
          </div>

          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]"></div>
            <div className="pl-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-2.5 border-b border-gray-100 pb-1">
                Scheduling
              </h3>
              <div className="space-y-2 text-xs text-slate-700 leading-relaxed text-left">
                <p className="border-b border-gray-100 pb-1.5">Flexible hours</p>
                <p className="border-b border-gray-100 pb-1.5">Break schedule adjustments</p>
                <p className="border-b border-gray-100 pb-1.5">Advance notice of changes</p>
                <p>Written agendas provided</p>
              </div>
            </div>
          </div>

          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="pl-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-2.5 border-b border-gray-100 pb-1">
                Communication
              </h3>
              <div className="space-y-2 text-xs text-slate-700 leading-relaxed text-left">
                <p className="border-b border-gray-100 pb-1.5">Written instructions</p>
                <p className="border-b border-gray-100 pb-1.5">Email over phone calls</p>
                <p className="border-b border-gray-100 pb-1.5">Clear expectations stated</p>
                <p>Regular check-ins</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION 3: THE SOCIAL & COMMUNICATIVE ENVIRONMENT (Cyan #2abcd4 — Clean Rounded-Square Badges)
      ========================================== */}
      <section className="bg-[#ffd166]/20 border-2 border-[#2abcd4] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          The Social &amp; Communicative Environment
        </h2>

        <ImageWithFallback
          src="/images/autism/autism-support-EnviroSupptab-communication-bubbles.webp"
          alt="Communication bubbles to signify communication supports"
          className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#2abcd4]"
        />

        <p className="text-sm text-slate-700 leading-relaxed text-left mb-8 max-w-3xl mx-auto">
          An environment isn&apos;t just walls, lighting, and furniture—it is also made up of the people, communication tools, and social expectations surrounding an autistic person. Landmark clinical trials show that modifying how the <em>environment</em> communicates is one of the most powerful forms of support:
        </p>

        {/* 3-Column Research Cards — Clean Rounded-Square Badges (No Outer Ring — Alternating Cyan & Navy) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-5xl mx-auto">
          {/* Inverted Twin Rounded Square (Cyan + Navy Icon) */}
          <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm relative overflow-hidden flex flex-col">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]"></div>
            <div className="flex items-center gap-3 mb-3 pb-2 border-b border-gray-100 pr-2">
              <div className="w-10 h-10 rounded-lg bg-[#2abcd4] text-[#0c264d] flex items-center justify-center shrink-0 shadow-sm">
                <HeartHandshake className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
              </div>
              <h3 className="text-[#0c264d] font-bold text-sm leading-snug">Adult Synchrony</h3>
            </div>
            <p className="text-xs text-slate-700 leading-relaxed text-left pr-2">
              Instead of drilling a child to change their behavior, the landmark <strong>PACT trial</strong> trained caregivers to adapt to the child&apos;s communication pace and cues. Shifting the adult environment led to lasting, multi-year gains in reciprocal communication.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px] whitespace-nowrap leading-none">5</sup>
            </p>
          </div>

          {/* Standard Rounded Square (Navy + Cyan Icon) */}
          <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm relative overflow-hidden flex flex-col">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="flex items-center gap-3 mb-3 pb-2 border-b border-gray-100 pr-2">
              <div className="w-10 h-10 rounded-lg bg-[#0c264d] text-[#2abcd4] flex items-center justify-center shrink-0 shadow-sm">
                <Users className="w-5 h-5 text-[#2abcd4]" color="#2abcd4" strokeWidth={2.25} />
              </div>
              <h3 className="text-[#0c264d] font-bold text-sm leading-snug">Peer Affinity Spaces</h3>
            </div>
            <p className="text-xs text-slate-700 leading-relaxed text-left pr-2">
              Empirical research on the <strong>&ldquo;Double Empathy Problem&rdquo;</strong> proves that autistic-to-autistic communication is just as effective and high-rapport as neurotypical interaction. Creating neurodivergent peer spaces reduces the exhausting environmental pressure to mask.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px] whitespace-nowrap leading-none">6</sup>
            </p>
          </div>

          {/* Inverted Twin Rounded Square (Cyan + Navy Icon) */}
          <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm relative overflow-hidden flex flex-col">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]"></div>
            <div className="flex items-center gap-3 mb-3 pb-2 border-b border-gray-100 pr-2">
              <div className="w-10 h-10 rounded-lg bg-[#2abcd4] text-[#0c264d] flex items-center justify-center shrink-0 shadow-sm">
                <MessageSquare className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
              </div>
              <h3 className="text-[#0c264d] font-bold text-sm leading-snug">Multimodal Access</h3>
            </div>
            <p className="text-xs text-slate-700 leading-relaxed text-left pr-2">
              Providing immediate environmental access to Speech-Generating Devices (AAC), text, and visual tools does not delay speech—randomized trials prove it actually accelerates spontaneous communication and autonomy.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px] whitespace-nowrap leading-none">4</sup>
            </p>
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION 4: KEY PRINCIPLE (Navy #0c264d — Icon-Free 3D Accent Card)
      ========================================== */}
      <section className="bg-[#f4f4f4] border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Key Principle
        </h2>

        <div className="max-w-4xl mx-auto bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
          <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]"></div>
          <div className="pl-2">
            <p className="text-sm text-slate-700 leading-relaxed text-left">
              Environmental accommodations aren&apos;t &ldquo;special treatment&rdquo;—they&apos;re removing barriers so autistic individuals can access the same opportunities as everyone else. The goal is to change the environment to fit the person, not force the person to fit the environment.
            </p>
          </div>
        </div>
      </section>

      {/* BOTTOM BACK BUTTON */}
      <div className="mt-8 mb-12 flex justify-end w-full clear-both">
        <button
          type="button"
          onClick={() => setCurrentArticle?.('autism')}
          className="bg-[#ffd166] hover:bg-[#0c264d] text-[#0c264d] hover:text-white font-normal py-3 px-6 rounded-lg transition-colors duration-200 flex items-center gap-2 whitespace-nowrap shrink-0 shadow-sm text-sm"
        >
          <span className="text-xl">←</span>
          All About Autism
        </button>
      </div>

      {/* ===== REFERENCES SECTION ===== */}
      <div className="clear-both mt-16 font-spartan">
        <h3 className="font-bold mb-5 text-xl text-[#0c264d]">References</h3>

        {/* CITED STUDIES: GREEN (Chronological Order) */}
        <div className="mb-6">
          <h4 className="text-sm uppercase tracking-wider text-[#10b981] font-bold mb-3 border-b border-[#10b981] border-opacity-20 pb-1">
            Cited Studies &amp; Statistics
          </h4>
          <div className="text-xs space-y-3 text-slate-600 leading-relaxed text-left" style={{ textIndent: 0 }}>
            <p>1. Tomchek, S. D., &amp; Dunn, W. (2007). Sensory processing in children with and without autism: A comparative study using the short sensory profile. <i>The American Journal of Occupational Therapy</i>.</p>
            <p>2. Mesibov, G. B., &amp; Shea, V. (2010). The TEACCH program in the era of evidence-based practice. <i>Journal of Autism and Developmental Disorders</i>.</p>
            <p>3. Martin, C. S. (2014). Exploring the impact of the design of the physical environment on children with autism spectrum disorders. <i>Journal of Child and Family Studies</i>.</p>
            <p>4. Kasari, C., et al. (2014). Communication interventions for minimally verbal children with autism: A sequential multiple assignment randomized trial. <i>Journal of the American Academy of Child &amp; Adolescent Psychiatry</i>.</p>
            <p>5. Pickles, A., Green, J., et al. (2016). Parent-mediated social communication therapy for young children with autism (PACT): Long-term follow-up of a randomised controlled trial. <i>The Lancet</i>.</p>
            <p>6. Crompton, C. J., et al. (2020). Autistic peer-to-peer information transfer is highly effective. <i>Autism</i>.</p>
          </div>
        </div>

        {/* BACKGROUND SOURCES: CYAN */}
        <div>
          <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
            Background Sources
          </h4>
          <ul className="list-none text-xs space-y-3 text-slate-600 leading-relaxed text-left p-0 m-0" style={{ textIndent: 0 }}>
            <li>American Psychiatric Association. (2013). <i>Diagnostic and Statistical Manual of Mental Disorders</i> (5th ed.). American Psychiatric Publishing.</li>
            <li>Milton, D. E. (2012). On the ontological status of autism: The &apos;double empathy problem&apos;. <i>Disability &amp; Society</i>.</li>
          </ul>
        </div>
      </div>
    </article>
  );
}