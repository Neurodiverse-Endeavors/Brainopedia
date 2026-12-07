import { ImageWithFallback } from "../../../figma/ImageWithFallback";

interface WhatIsAuDHDProps {
  setCurrentArticle?: (article: string) => void;
}

export function WhatIsAuDHD({ setCurrentArticle }: WhatIsAuDHDProps) {
  return (
    <article className="space-y-8 text-[#0c264d] font-spartan max-w-full w-full min-w-0 animate-in fade-in duration-300">
      {/* SECTION 1: INTRO (Cyan Card + Centered w-96 Graphic 1) */}
      <section className="bg-[#2abcd4]/20 border-2 border-[#2abcd4] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          What is AuDHD?
        </h2>

        <ImageWithFallback
          src="/images/autism/autism-diagnosis-WhatAuDHDtab-Lightning-Gold Infinity.webp"
          alt="Lightning bolt with gold infinity symbol representing autism and ADHD combined as AuDHD"
          className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#2abcd4]"
        />

        <p className="text-sm text-slate-700 leading-relaxed text-center max-w-3xl mx-auto">
          &ldquo;AuDHD&rdquo; is a community-created term used widely across neurodivergent spaces to describe individuals who are both autistic and have ADHD. Although it is not listed as a single combined diagnosis in the DSM-5-TR, this dual neurotype is increasingly recognized by clinicians and researchers as a common, distinct profile with its own interplay of strengths, rhythms, and support needs.
        </p>
      </section>

      {/* SECTION 2: PREVALENCE & CO-OCCURRENCE (Gold Card + CSS Diamonds) */}
      <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-4 text-2xl text-center">
          How Common is AuDHD?
        </h2>

        <p className="text-sm text-slate-700 leading-relaxed mb-6 text-center max-w-3xl mx-auto">
          Research consistently demonstrates that autism and ADHD co-occur at remarkably high rates:
        </p>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-[#ffd166]/60 max-w-4xl mx-auto mb-6">
          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <div className="w-2.5 h-2.5 rotate-45 bg-[#0c264d] mt-1.5 shrink-0"></div>
              <p className="text-sm text-slate-700 leading-relaxed">
                <strong className="text-[#0c264d]">50–70%</strong> of autistic individuals also meet diagnostic criteria for ADHD.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">4</sup>
              </p>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-2.5 h-2.5 rotate-45 bg-[#2abcd4] mt-1.5 shrink-0"></div>
              <p className="text-sm text-slate-700 leading-relaxed">
                <strong className="text-[#0c264d]">30–50%</strong> of individuals with ADHD also meet diagnostic criteria for autism.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup>
              </p>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-2.5 h-2.5 rotate-45 bg-[#ffd166] mt-1.5 shrink-0"></div>
              <p className="text-sm text-slate-700 leading-relaxed">
                Until the publication of the DSM-5 in 2013, dual diagnosis was formally excluded, contributing to decades of under-recognition.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup>
              </p>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-2.5 h-2.5 rotate-45 bg-[#0c264d] mt-1.5 shrink-0"></div>
              <p className="text-sm text-slate-700 leading-relaxed">
                Clinical studies indicate that AuDHD represents one of the most frequent forms of neurodevelopmental co-occurrence.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup>
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white border-l-4 border-[#0c264d] p-4 rounded-lg max-w-4xl mx-auto shadow-sm">
          <p className="text-sm text-slate-700 leading-relaxed">
            <strong className="text-[#0c264d]">Historical Context:</strong> Prior to 2013, diagnostic manuals prevented clinicians from formally diagnosing autism and ADHD in the same person. Removing that exclusionary rule in the DSM-5 acknowledged that both neurotypes frequently co-occur and deserve coordinated recognition and support.
          </p>
        </div>
      </section>

      {/* SECTION 3: HOW THEY INTERACT (Navy Card + Icon-Free 3D Accent Border Mini-Cards) */}
      <section className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-4 text-2xl text-center">
          How Autism and ADHD Interact
        </h2>

        <p className="text-sm text-slate-700 leading-relaxed mb-6 text-center max-w-3xl mx-auto">
          When autism and ADHD co-occur, they do not simply sit side by side—they interact dynamically to shape a distinct neurodevelopmental experience:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-4xl mx-auto mb-6">
          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]"></div>
            <div className="pl-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-2 border-b border-gray-100 pb-1">
                Overlapping Traits
              </h3>
              <ul className="list-disc ml-5 text-xs text-slate-700 space-y-1.5 leading-relaxed">
                <li>Executive-function differences in planning, initiation, and working memory</li>
                <li>Intense emotional experiencing and nervous-system regulation needs</li>
                <li>Heightened or reduced sensory sensitivities across environments</li>
                <li>Distinct social communication styles and friendship dynamics</li>
                <li>Circadian rhythm differences and sleep disruption</li>
              </ul>
            </div>
          </div>

          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
            <div className="pl-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-2 border-b border-gray-100 pb-1">
                Compounding &amp; Dynamic Effects
              </h3>
              <ul className="list-disc ml-5 text-xs text-slate-700 space-y-1.5 leading-relaxed">
                <li>Internal push-pull between craving predictability and seeking novelty</li>
                <li>Higher cumulative executive-function and energy-pacing demands</li>
                <li>Increased vulnerability to anxiety, masking fatigue, or burnout without tailored support</li>
                <li>Creative, nonlinear problem-solving paired with deep focused expertise</li>
              </ul>
            </div>
          </div>
        </div>

        <p className="text-sm text-slate-700 leading-relaxed text-center max-w-3xl mx-auto">
          Research shows that individuals navigating both profiles often have more complex daily support needs than those with either neurotype alone, underscoring how valuable it is to recognize and support both sides together.
        </p>
      </section>

      {/* SECTION 4: SHARED AND SOLE SYMPTOMS (Cyan Card + Centered w-96 Graphic 2 + 3 Columns) */}
      <section className="bg-[#2abcd4]/20 border-2 border-[#2abcd4] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Shared and Sole Traits
        </h2>

        <ImageWithFallback
          src="/images/autism/autism-diagnosis-WhatAuDHDtab-gold-blue-splitface.webp"
          alt="Split face illustration in gold and blue representing AuDHD"
          className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#2abcd4]"
        />

        <div className="bg-white border-l-4 border-[#0c264d] p-4 rounded-lg mb-6 max-w-4xl mx-auto shadow-sm">
          <p className="text-sm text-slate-700 leading-relaxed text-center">
            <strong className="text-[#0c264d]">Important:</strong> Individuals with AuDHD experience traits from <strong className="text-[#0c264d]">all three columns</strong>—ADHD-specific traits, autism-specific traits, <em>and</em> the shared traits in the middle. Because the DSM-5-TR does not list a single combined AuDHD diagnosis, clinicians evaluate each profile using its own criteria; when both apply, many individuals embrace &ldquo;AuDHD&rdquo; to describe their lived experience.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* Column 1: ADHD Only (Gold) */}
          <div className="bg-white rounded-xl border-2 border-[#ffd166] shadow-sm overflow-hidden flex flex-col">
            <div className="bg-[#ffd166] px-4 py-3 text-center">
              <h3 className="text-[#0c264d] font-bold text-lg">ADHD Only</h3>
            </div>
            <div className="p-5 space-y-2.5 flex-1">
              <div className="flex items-start gap-2.5">
                <div className="w-2 h-2 rotate-45 bg-[#0c264d] mt-1.5 shrink-0"></div>
                <span className="text-xs text-slate-700 leading-relaxed">Hyperactivity or internal restlessness</span>
              </div>
              <div className="flex items-start gap-2.5">
                <div className="w-2 h-2 rotate-45 bg-[#2abcd4] mt-1.5 shrink-0"></div>
                <span className="text-xs text-slate-700 leading-relaxed">Impulsivity or novelty-seeking spontaneity</span>
              </div>
              <div className="flex items-start gap-2.5">
                <div className="w-2 h-2 rotate-45 bg-[#ffd166] mt-1.5 shrink-0"></div>
                <span className="text-xs text-slate-700 leading-relaxed">Difficulty sustaining attention on low-interest tasks</span>
              </div>
              <div className="flex items-start gap-2.5">
                <div className="w-2 h-2 rotate-45 bg-[#0c264d] mt-1.5 shrink-0"></div>
                <span className="text-xs text-slate-700 leading-relaxed">Challenges with time management and task pacing</span>
              </div>
              <div className="flex items-start gap-2.5">
                <div className="w-2 h-2 rotate-45 bg-[#2abcd4] mt-1.5 shrink-0"></div>
                <span className="text-xs text-slate-700 leading-relaxed">Fast-paced verbal processing or speaking out of turn</span>
              </div>
              <div className="flex items-start gap-2.5">
                <div className="w-2 h-2 rotate-45 bg-[#ffd166] mt-1.5 shrink-0"></div>
                <span className="text-xs text-slate-700 leading-relaxed">Hyperfocus on stimulating, rapidly changing activities</span>
              </div>
              <div className="flex items-start gap-2.5">
                <div className="w-2 h-2 rotate-45 bg-[#0c264d] mt-1.5 shrink-0"></div>
                <span className="text-xs text-slate-700 leading-relaxed">Forgetfulness with routine everyday errands</span>
              </div>
            </div>
          </div>

          {/* Column 2: Shared/AuDHD (Navy) */}
          <div className="bg-[#0c264d] rounded-xl border-2 border-[#0c264d] shadow-md overflow-hidden flex flex-col text-white">
            <div className="bg-[#0c264d] px-4 py-3 text-center border-b-2 border-[#ffd166]">
              <h3 className="text-[#ffd166] font-bold text-lg">AuDHD (Both)</h3>
            </div>
            <div className="p-5 space-y-2.5 flex-1">
              <div className="flex items-start gap-2.5">
                <div className="w-2 h-2 rotate-45 bg-[#ffd166] mt-1.5 shrink-0"></div>
                <span className="text-xs text-white/95 leading-relaxed">Executive functioning differences</span>
              </div>
              <div className="flex items-start gap-2.5">
                <div className="w-2 h-2 rotate-45 bg-[#2abcd4] mt-1.5 shrink-0"></div>
                <span className="text-xs text-white/95 leading-relaxed">Sensory processing differences</span>
              </div>
              <div className="flex items-start gap-2.5">
                <div className="w-2 h-2 rotate-45 bg-[#ffd166] mt-1.5 shrink-0"></div>
                <span className="text-xs text-white/95 leading-relaxed">Emotional regulation intensity</span>
              </div>
              <div className="flex items-start gap-2.5">
                <div className="w-2 h-2 rotate-45 bg-[#2abcd4] mt-1.5 shrink-0"></div>
                <span className="text-xs text-white/95 leading-relaxed">Social communication navigation</span>
              </div>
              <div className="flex items-start gap-2.5">
                <div className="w-2 h-2 rotate-45 bg-[#ffd166] mt-1.5 shrink-0"></div>
                <span className="text-xs text-white/95 leading-relaxed">Friction with sudden transitions or change</span>
              </div>
              <div className="flex items-start gap-2.5">
                <div className="w-2 h-2 rotate-45 bg-[#2abcd4] mt-1.5 shrink-0"></div>
                <span className="text-xs text-white/95 leading-relaxed">Sleep and circadian rhythm differences</span>
              </div>
              <div className="flex items-start gap-2.5">
                <div className="w-2 h-2 rotate-45 bg-[#ffd166] mt-1.5 shrink-0"></div>
                <span className="text-xs text-white/95 leading-relaxed">Time perception differences</span>
              </div>
              <div className="flex items-start gap-2.5">
                <div className="w-2 h-2 rotate-45 bg-[#2abcd4] mt-1.5 shrink-0"></div>
                <span className="text-xs text-white/95 leading-relaxed">Rejection sensitivity</span>
              </div>
            </div>
          </div>

          {/* Column 3: Autism Only (Cyan) */}
          <div className="bg-white rounded-xl border-2 border-[#2abcd4] shadow-sm overflow-hidden flex flex-col">
            <div className="bg-[#2abcd4] px-4 py-3 text-center">
              <h3 className="text-[#0c264d] font-bold text-lg">Autism Only</h3>
            </div>
            <div className="p-5 space-y-2.5 flex-1">
              <div className="flex items-start gap-2.5">
                <div className="w-2 h-2 rotate-45 bg-[#2abcd4] mt-1.5 shrink-0"></div>
                <span className="text-xs text-slate-700 leading-relaxed">Deep, enduring focused interests</span>
              </div>
              <div className="flex items-start gap-2.5">
                <div className="w-2 h-2 rotate-45 bg-[#0c264d] mt-1.5 shrink-0"></div>
                <span className="text-xs text-slate-700 leading-relaxed">Stimming for sensory and emotional self-regulation</span>
              </div>
              <div className="flex items-start gap-2.5">
                <div className="w-2 h-2 rotate-45 bg-[#ffd166] mt-1.5 shrink-0"></div>
                <span className="text-xs text-slate-700 leading-relaxed">Comfort in sameness and predictable routines</span>
              </div>
              <div className="flex items-start gap-2.5">
                <div className="w-2 h-2 rotate-45 bg-[#2abcd4] mt-1.5 shrink-0"></div>
                <span className="text-xs text-slate-700 leading-relaxed">Direct, literal interpretation of language</span>
              </div>
              <div className="flex items-start gap-2.5">
                <div className="w-2 h-2 rotate-45 bg-[#0c264d] mt-1.5 shrink-0"></div>
                <span className="text-xs text-slate-700 leading-relaxed">Different reading of unspoken social cues or body language</span>
              </div>
              <div className="flex items-start gap-2.5">
                <div className="w-2 h-2 rotate-45 bg-[#ffd166] mt-1.5 shrink-0"></div>
                <span className="text-xs text-slate-700 leading-relaxed">Monotropic attention (deep singular absorption)</span>
              </div>
              <div className="flex items-start gap-2.5">
                <div className="w-2 h-2 rotate-45 bg-[#2abcd4] mt-1.5 shrink-0"></div>
                <span className="text-xs text-slate-700 leading-relaxed">Strong detail-oriented pattern recognition</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: DIAGNOSTIC CONSIDERATIONS (Gold Card + 2-Color CSS Dots) */}
      <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-4 text-2xl text-center">
          Diagnostic Considerations for AuDHD
        </h2>

        <p className="text-sm text-slate-700 leading-relaxed mb-6 text-center max-w-3xl mx-auto">
          Identifying both autism and ADHD in the same person takes careful, nuanced clinical assessment:
        </p>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-[#ffd166]/60 max-w-4xl mx-auto mb-6">
          <h3 className="text-[#0c264d] font-bold text-base mb-4 border-b border-gray-100 pb-2">
            Common Diagnostic Nuances
          </h3>

          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <div className="w-2.5 h-2.5 rounded-full bg-[#0c264d] mt-1.5 shrink-0"></div>
              <div>
                <h4 className="text-[#0c264d] font-bold text-sm mb-0.5">Trait Overlap</h4>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Attention shifts, social navigation differences, and executive-function hurdles appear in both neurotypes, requiring thoughtful evaluation to see whether one or both profiles are present.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-2.5 h-2.5 rounded-full bg-[#ffd166] mt-1.5 shrink-0"></div>
              <div>
                <h4 className="text-[#0c264d] font-bold text-sm mb-0.5">Mutual Masking Effects</h4>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Traits of one neurotype can camouflage the other—for example, ADHD spontaneity and conversational warmth can obscure autistic social effort, while autistic structure can partially mask ADHD disorganization.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-2.5 h-2.5 rounded-full bg-[#0c264d] mt-1.5 shrink-0"></div>
              <div>
                <h4 className="text-[#0c264d] font-bold text-sm mb-0.5">Sequential Recognition</h4>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Often one profile is identified first (frequently ADHD in childhood), with autism recognized later once ADHD supports alone leave sensory or social needs unaddressed.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-2.5 h-2.5 rounded-full bg-[#ffd166] mt-1.5 shrink-0"></div>
              <div>
                <h4 className="text-[#0c264d] font-bold text-sm mb-0.5">Diagnostic Overshadowing</h4>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Clinicians may mistakenly attribute attention or executive-function differences solely to autism rather than screening for co-occurring ADHD.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white border-l-4 border-[#0c264d] p-4 rounded-lg max-w-4xl mx-auto shadow-sm">
          <p className="text-sm text-slate-700 leading-relaxed">
            <strong className="text-[#0c264d]">Best Practice:</strong> Comprehensive evaluations should routinely consider both profiles, especially when support plans tailored to a single diagnosis leave meaningful needs unmet. Clinical reviews show that many autistic individuals benefit significantly from ADHD-specific supports once co-occurring ADHD is accurately recognized.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">4</sup>
          </p>
        </div>
      </section>

      {/* SECTION 6: WHY DUAL RECOGNITION MATTERS (Navy Card + Icon-Free 3D Accent Border Mini-Cards) */}
      <section className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-4 text-2xl text-center">
          Why Recognizing Both Conditions Matters
        </h2>

        <p className="text-sm text-slate-700 leading-relaxed mb-6 text-center max-w-3xl mx-auto">
          Accurately identifying both autism and ADHD unlocks whole-person understanding and far more effective everyday support:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-4xl mx-auto">
          <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
            <div className="pl-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-1 border-b border-gray-100 pb-1">
                Comprehensive Support Planning
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                Supporting only one side leaves key sensory, communication, or executive-function needs unmet; addressing both creates a balanced, sustainable toolkit.
              </p>
            </div>
          </div>

          <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]"></div>
            <div className="pl-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-1 border-b border-gray-100 pb-1">
                Medication Considerations
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                ADHD medications can meaningfully support focus and energy regulation for autistic individuals, though starting slowly and monitoring sensory sensitivity is often helpful.
              </p>
            </div>
          </div>

          <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="pl-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-1 border-b border-gray-100 pb-1">
                Educational &amp; Workplace Accommodations
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                Students and professionals benefit from pairing autism-affirming accommodations (sensory comfort, clear written communication) with ADHD scaffolding (visual timers, flexible structure).
              </p>
            </div>
          </div>

          <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
            <div className="pl-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-1 border-b border-gray-100 pb-1">
                Deeper Self-Understanding
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                Understanding both halves of one&rsquo;s neurodivergence clarifies why seemingly opposite needs coexist and strengthens confident self-advocacy.
              </p>
            </div>
          </div>

          <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden md:col-span-2">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]"></div>
            <div className="pl-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-1 border-b border-gray-100 pb-1">
                Realistic, Strengths-Informed Expectations
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                Recognizing both profiles helps families, educators, and clinicians honor the full spectrum of an individual&rsquo;s talents, creativity, and support needs without unfair assumptions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 7: SUPPORT STRATEGIES (Cyan Card + Centered w-96 Graphic 3 + CSS Diamonds) */}
      <section className="bg-[#2abcd4]/20 border-2 border-[#2abcd4] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Supporting Individuals with AuDHD
        </h2>

        <ImageWithFallback
          src="/images/autism/autism-diagnosis-WhatAuDHDtab-silhouette-splatter.webp"
          alt="AuDHD silhouette with vibrant splatter artwork representing combined neurodivergence"
          className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#2abcd4]"
        />

        <p className="text-sm text-slate-700 leading-relaxed mb-6 text-center max-w-3xl mx-auto">
          Effective AuDHD support blends autism-affirming predictability and sensory care with flexible ADHD executive-function tools:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          <div className="bg-white p-5 rounded-xl shadow-sm border-t-4 border-[#2abcd4]">
            <h3 className="text-[#0c264d] font-bold text-base mb-4 border-b border-gray-100 pb-2">
              From Autism Support
            </h3>
            <div className="space-y-2.5">
              <div className="flex items-start gap-2.5">
                <div className="w-2.5 h-2.5 rotate-45 bg-[#2abcd4] mt-1 shrink-0"></div>
                <span className="text-xs text-slate-700 leading-relaxed">Affirming communication and social-navigation supports</span>
              </div>
              <div className="flex items-start gap-2.5">
                <div className="w-2.5 h-2.5 rotate-45 bg-[#0c264d] mt-1 shrink-0"></div>
                <span className="text-xs text-slate-700 leading-relaxed">Proactive sensory accommodations (lighting, acoustics, quiet recovery spaces)</span>
              </div>
              <div className="flex items-start gap-2.5">
                <div className="w-2.5 h-2.5 rotate-45 bg-[#ffd166] mt-1 shrink-0"></div>
                <span className="text-xs text-slate-700 leading-relaxed">Predictable anchors and gentle transition buffers</span>
              </div>
              <div className="flex items-start gap-2.5">
                <div className="w-2.5 h-2.5 rotate-45 bg-[#2abcd4] mt-1 shrink-0"></div>
                <span className="text-xs text-slate-700 leading-relaxed">Clear, direct, literal expectations</span>
              </div>
              <div className="flex items-start gap-2.5">
                <div className="w-2.5 h-2.5 rotate-45 bg-[#0c264d] mt-1 shrink-0"></div>
                <span className="text-xs text-slate-700 leading-relaxed">Incorporating passionate focused interests into learning and work</span>
              </div>
            </div>
          </div>

          <div className="bg-white p-5 rounded-xl shadow-sm border-t-4 border-[#ffd166]">
            <h3 className="text-[#0c264d] font-bold text-base mb-4 border-b border-gray-100 pb-2">
              From ADHD Support
            </h3>
            <div className="space-y-2.5">
              <div className="flex items-start gap-2.5">
                <div className="w-2.5 h-2.5 rotate-45 bg-[#ffd166] mt-1 shrink-0"></div>
                <span className="text-xs text-slate-700 leading-relaxed">Strengths-based executive-function coaching</span>
              </div>
              <div className="flex items-start gap-2.5">
                <div className="w-2.5 h-2.5 rotate-45 bg-[#0c264d] mt-1 shrink-0"></div>
                <span className="text-xs text-slate-700 leading-relaxed">Visual organizational systems and body doubling</span>
              </div>
              <div className="flex items-start gap-2.5">
                <div className="w-2.5 h-2.5 rotate-45 bg-[#2abcd4] mt-1 shrink-0"></div>
                <span className="text-xs text-slate-700 leading-relaxed">Flexible attention, pacing, and novelty-friendly task variety</span>
              </div>
              <div className="flex items-start gap-2.5">
                <div className="w-2.5 h-2.5 rotate-45 bg-[#ffd166] mt-1 shrink-0"></div>
                <span className="text-xs text-slate-700 leading-relaxed">External time-management cues and reminders</span>
              </div>
              <div className="flex items-start gap-2.5">
                <div className="w-2.5 h-2.5 rotate-45 bg-[#0c264d] mt-1 shrink-0"></div>
                <span className="text-xs text-slate-700 leading-relaxed">Neuro-affirming behavioral and emotional regulation tools</span>
              </div>
              <div className="flex items-start gap-2.5">
                <div className="w-2.5 h-2.5 rotate-45 bg-[#2abcd4] mt-1 shrink-0"></div>
                <span className="text-xs text-slate-700 leading-relaxed">Individualized medical options when chosen by the individual</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 8: COMMUNITY RECOGNITION (Gold Card + 2-Color CSS Dots) */}
      <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-4 text-2xl text-center">
          AuDHD in the Neurodivergent Community
        </h2>

        <p className="text-sm text-slate-700 leading-relaxed mb-6 text-center max-w-3xl mx-auto">
          Although &ldquo;AuDHD&rdquo; does not appear in formal diagnostic manuals, it has been warmly embraced across neurodivergent communities because:
        </p>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-[#ffd166]/60 max-w-4xl mx-auto">
          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <div className="w-2.5 h-2.5 rounded-full bg-[#0c264d] mt-1.5 shrink-0"></div>
              <p className="text-sm text-slate-700 leading-relaxed">
                It honors the distinct lived experience of navigating autism and ADHD simultaneously rather than treating them as unrelated checklists.
              </p>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-2.5 h-2.5 rounded-full bg-[#ffd166] mt-1.5 shrink-0"></div>
              <p className="text-sm text-slate-700 leading-relaxed">
                It offers shared identity and belonging for people who never felt fully reflected in solely autistic or solely ADHD spaces.
              </p>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-2.5 h-2.5 rounded-full bg-[#0c264d] mt-1.5 shrink-0"></div>
              <p className="text-sm text-slate-700 leading-relaxed">
                It validates the everyday paradoxes of AuDHD—such as deeply needing reliable routine while simultaneously craving novelty and stimulation.
              </p>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-2.5 h-2.5 rounded-full bg-[#ffd166] mt-1.5 shrink-0"></div>
              <p className="text-sm text-slate-700 leading-relaxed">
                It builds broader public and clinical awareness that these two neurotypes frequently co-occur and flourish with integrated understanding.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* BOTTOM BACK BUTTON */}
      <div className="mt-8 mb-12 flex justify-end w-full clear-both">
        <button
          type="button"
          onClick={() => setCurrentArticle?.("autism")}
          className="bg-[#ffd166] hover:bg-[#0c264d] text-[#0c264d] hover:text-white font-normal py-3 px-6 rounded-lg transition-colors duration-200 flex items-center gap-2 whitespace-nowrap shrink-0 shadow-sm text-sm"
        >
          <span className="text-xl">←</span>
          Back to All About Autism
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
          <div className="text-xs space-y-3 text-slate-600 leading-relaxed" style={{ textIndent: 0 }}>
            <p>
              1. American Psychiatric Association. (2013). <i>Diagnostic and Statistical Manual of Mental Disorders</i> (5th ed.). American Psychiatric Publishing.
            </p>
            <p>
              2. Jang, J., et al. (2013). Rates of comorbid symptoms in children with ASD, ADHD, and comorbid ASD and ADHD. <i>Research in Developmental Disabilities</i>.
            </p>
            <p>
              3. Leitner, Y. (2014). The co-occurrence of autism and attention deficit hyperactivity disorder in children—what do we know? <i>Frontiers in Human Neuroscience</i>.
            </p>
            <p>
              4. Antshel, K. M., &amp; Russo, N. (2019). Autism spectrum disorders and ADHD: Overlapping phenomenology, diagnostic issues, and treatment considerations. <i>Current Psychiatry Reports</i>.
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
              American Psychiatric Association. (2022). <i>Diagnostic and Statistical Manual of Mental Disorders</i> (5th ed., text rev.). American Psychiatric Publishing.
            </li>
            <li>
              Lord, C., et al. (2018). Autism spectrum disorder. <i>The Lancet</i>.
            </li>
            <li>
              Mulligan, A., et al. (2009). Autism symptoms in attention-deficit/hyperactivity disorder: A familial trait which correlates with conduct, oppositional defiant, language and motor disorders. <i>Journal of Autism and Developmental Disorders</i>.
            </li>
          </ul>
        </div>
      </div>
    </article>
  );
}