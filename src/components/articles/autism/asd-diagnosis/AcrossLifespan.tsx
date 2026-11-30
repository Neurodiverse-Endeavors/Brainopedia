import {
  Baby,
  User,
  ArrowDown,
  AlertCircle,
  Users,
  EyeOff,
  School,
  ShieldAlert,
  ClipboardList,
  GitBranch,
  Sparkles,
} from 'lucide-react';

interface AcrossLifespanProps {
  setCurrentArticle?: (article: string) => void;
}

export function AcrossLifespan({ setCurrentArticle }: AcrossLifespanProps) {
  return (
    <article className="space-y-8 text-[#0c264d] font-spartan max-w-full w-full min-w-0 animate-in fade-in duration-300">
      {/* INTRO CARD (Cyan Container) */}
      <div className="bg-[#2abcd4]/20 border-2 border-[#2abcd4] rounded-xl p-6 shadow-sm">
        <h2 className="text-[#0c264d] font-bold mb-4 text-2xl text-center">
          Diagnosis Across the Lifespan
        </h2>

        <p className="text-sm text-slate-700 leading-relaxed text-center max-w-3xl mx-auto mb-5">
          Autism (∞) is a lifelong neurodevelopmental profile that can be recognized at any stage of life as social environments, daily expectations, and self-understanding evolve.
        </p>

        {/* Key Fact Callout */}
        <div className="bg-[#ffffff] border-l-4 border-[#0c264d] p-4 rounded-lg max-w-3xl mx-auto">
          <p className="text-sm text-slate-700 leading-relaxed">
            <strong className="text-[#0c264d]">Key Fact:</strong> Surveillance data estimates autism (∞) prevalence at approximately 1 in 36 children.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup> While autism (∞) can be reliably identified by age 2,<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup> many people—especially girls, women, high-masking individuals, and those without co-occurring intellectual disability—are not identified until adolescence or adulthood.
          </p>
        </div>
      </div>

      {/* ── STAGE 1: Early Childhood (Navy Card + 3D Accent Borders, No Inner Icons) ── */}
      <div className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl shadow-sm overflow-hidden">
        <div className="bg-[#0c264d] px-6 py-4 flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-[#ffd166]/20 border border-[#ffd166] text-[#ffd166] flex items-center justify-center shrink-0 shadow-sm">
            <Baby className="w-6 h-6" />
          </div>
          <div>
            <h2 className="font-bold text-xl text-white">Early Childhood</h2>
            <p className="text-xs text-white/85">Under 3 Years</p>
          </div>
        </div>

        <div className="p-6 space-y-4">
          <p className="text-sm text-slate-700 leading-relaxed">
            Autism (∞) can often be reliably identified by age 2, and early developmental signs frequently emerge during infancy and toddlerhood:
          </p>

          <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="pl-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-2 border-b border-gray-100 pb-1">
                Early Developmental Signs to Observe
              </h3>
              <ul className="list-disc ml-5 text-xs text-slate-700 space-y-1.5 leading-relaxed">
                <li>Differences in joint attention, such as less frequent pointing or showing objects by 12 months</li>
                <li>Distinctive eye-contact comfort or nonverbal communication styles</li>
                <li>Consistent deep focus on objects or surroundings rather than orienting to a spoken name by 12 months</li>
                <li>Shifts or regression in previously used speech, babbling, or social skills</li>
                <li>Delayed spoken babbling or gesturing alongside strong visual or pattern-oriented play</li>
                <li>Subtle or selective social smiling and shared facial expressions</li>
                <li>Self-regulatory movements (stimming, such as hand-flapping or spinning) and lining up toys in precise orders</li>
              </ul>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
              <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
              <div className="pl-2">
                <h3 className="text-[#0c264d] font-bold text-sm mb-1 border-b border-gray-100 pb-1">
                  Nuances in Early Assessment
                </h3>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Wide developmental variability among toddlers, overlap with speech or motor differences, and traits that become clearer only as social complexity grows can make early evaluation nuanced.
                </p>
              </div>
            </div>

            <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
              <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]"></div>
              <div className="pl-2">
                <h3 className="text-[#0c264d] font-bold text-sm mb-1 border-b border-gray-100 pb-1">
                  Why Early Identification Matters
                </h3>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Timely identification connects families with responsive communication, sensory, and developmental supports during key early learning windows (birth–3) to nurture long-term thriving.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* FLOW CONNECTOR 1 */}
      <div className="flex flex-col items-center my-2">
        <div className="w-0.5 h-4 bg-[#576d8e]/50" />
        <div className="flex items-center gap-2 bg-[#576d8e] text-white rounded-full px-4 py-1 text-xs font-bold shadow-sm">
          <ArrowDown className="w-3.5 h-3.5" />
          Growing Up
        </div>
        <div className="w-0.5 h-4 bg-[#576d8e]/50" />
      </div>

      {/* ── STAGE 2: School Age (Yellow Card + Horizontal Rounded-Square Badges) ── */}
      <div className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl shadow-sm overflow-hidden">
        <div className="bg-[#ffd166] px-6 py-4 flex items-center gap-4 border-b border-[#0c264d]/10">
          <div className="w-12 h-12 rounded-full bg-[#0c264d] text-[#ffd166] flex items-center justify-center shrink-0 shadow-sm">
            <School className="w-6 h-6" />
          </div>
          <div>
            <h2 className="font-bold text-xl text-[#0c264d]">School Age</h2>
            <p className="text-xs text-[#0c264d]/85">3 – 18 Years</p>
          </div>
        </div>

        <div className="p-6 space-y-4">
          <p className="text-sm text-slate-700 leading-relaxed">
            Most formal autism (∞) evaluations take place during the school years as classroom sensory and social expectations expand:
          </p>

          <div className="flex flex-col sm:flex-row items-start gap-5 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
            <div className="w-12 h-12 rounded-lg bg-[#e0f2fe] text-[#0A9DC4] flex items-center justify-center shrink-0 shadow-sm border border-[#bae6fd]">
              <AlertCircle className="w-6 h-6" />
            </div>
            <div className="pr-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-2">
                Common Catalysts for Evaluation
              </h3>
              <ul className="list-disc ml-5 text-xs text-slate-700 space-y-1.5 leading-relaxed">
                <li>Navigating peer dynamics and unstructured social spaces such as playgrounds or cafeterias</li>
                <li>Asynchronous learning profiles pairing strong analytical or creative abilities with executive-functioning support needs</li>
                <li>Nervous-system overload around rapid transitions, unpredictable schedule shifts, or cumulative classroom stress</li>
                <li>Educator observations of distinctive communication, play, or deep-interest patterns</li>
                <li>Sensory sensitivities to classroom noise, lighting, or crowding that affect daily comfort</li>
              </ul>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-start gap-5 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="w-12 h-12 rounded-lg bg-[#0c264d] text-[#ffd166] flex items-center justify-center shrink-0 shadow-sm">
              <EyeOff className="w-6 h-6" />
            </div>
            <div className="pr-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-1">
                Important Considerations: Masking
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                Many youth—particularly girls and high-masking students—develop conscious or unconscious social camouflaging strategies that hide autistic (∞) traits in school.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup> While masking can delay formal recognition, the sustained cognitive effort frequently surfaces as exhaustion or burnout in middle or high school.
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-start gap-5 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#576d8e]"></div>
            <div className="w-12 h-12 rounded-lg bg-[#576d8e] text-white flex items-center justify-center shrink-0 shadow-sm">
              <Users className="w-6 h-6" />
            </div>
            <div className="pr-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-1">
                School-Based Eligibility vs. Clinical Diagnosis
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                Public schools determine educational eligibility for special education accommodations under IDEA, which is distinct from a clinical medical diagnosis. Pursuing an independent clinical evaluation with a qualified specialist helps families secure comprehensive medical, therapeutic, and lifelong community supports.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* FLOW CONNECTOR 2 */}
      <div className="flex flex-col items-center my-2">
        <div className="w-0.5 h-4 bg-[#0c264d]/40" />
        <div className="flex items-center gap-2 bg-[#0c264d] text-[#ffd166] rounded-full px-4 py-1 text-xs font-bold shadow-sm">
          <ArrowDown className="w-3.5 h-3.5" />
          Into Adulthood
        </div>
        <div className="w-0.5 h-4 bg-[#0c264d]/40" />
      </div>

      {/* ── STAGE 3: Adulthood (Cyan Card + Accessible Maroon Barrier Card & Varied Double Rings) ── */}
      <div className="bg-[#2abcd4]/20 border-2 border-[#2abcd4] rounded-xl shadow-sm overflow-hidden">
        <div className="bg-[#0A9DC4] px-6 py-4 flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-white/20 text-white flex items-center justify-center shrink-0 shadow-sm">
            <User className="w-6 h-6" />
          </div>
          <div>
            <h2 className="font-bold text-xl text-white">Adulthood</h2>
            <p className="text-xs text-white/90">18+ Years</p>
          </div>
        </div>

        <div className="p-6 space-y-5">
          <p className="text-sm text-slate-700 leading-relaxed">
            Growing numbers of adults seek formal autism (∞) evaluations as public awareness of diverse neurodivergent presentations expands:
          </p>

          {/* Accessible Maroon/Pink Systemic Impact Card (replaces banned bright red) */}
          <div className="bg-[#fdf2f8] border-2 border-[#be185d] rounded-xl p-5 shadow-sm flex flex-col sm:flex-row items-start gap-4">
            <div className="w-12 h-12 rounded-full bg-white text-[#be185d] border border-[#be185d] flex items-center justify-center shrink-0 shadow-sm">
              <ShieldAlert className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-[#831843] font-bold text-sm mb-2">
                Systemic Barriers to Adult Diagnosis
              </h3>
              <ul className="list-disc ml-5 text-xs text-[#831843] space-y-1.5 leading-relaxed">
                <li>Limited availability of clinicians trained in adult and high-masking autism (∞) presentations</li>
                <li>Fewer assessment instruments normed specifically for diverse adult populations</li>
                <li>Insurance coverage gaps and out-of-pocket evaluation costs for adults</li>
                <li>Outdated misconceptions that autism (∞) only affects children</li>
                <li>Extended clinical waitlists that can stretch across many months or years</li>
              </ul>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 flex flex-col items-center text-center">
              <div className="w-12 h-12 rounded-full bg-[#0c264d] text-white flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166] mb-3">
                <EyeOff className="w-6 h-6" />
              </div>
              <h3 className="text-[#0c264d] font-bold text-sm mb-2">
                Nuances in Adult Assessment
              </h3>
              <ul className="list-disc ml-5 text-xs text-slate-700 space-y-1.5 text-left w-full leading-relaxed">
                <li>Reconstructing early developmental history when childhood records or caregivers are unavailable</li>
                <li>Decades of learned compensation and masking strategies that obscure traits in brief office visits</li>
                <li>Untangling co-occurring anxiety, burnout, or depression shaped by years of unmet sensory or social needs</li>
                <li>Evaluating how workplace, caregiving, and independent-living demands differ from childhood contexts</li>
              </ul>
            </div>

            <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 flex flex-col items-center text-center">
              <div className="w-12 h-12 rounded-full bg-[#2abcd4] text-white flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0c264d] mb-3">
                <ClipboardList className="w-6 h-6" />
              </div>
              <h3 className="text-[#0c264d] font-bold text-sm mb-2">
                Adapted Tools for Adults
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed text-left">
                Experienced clinical judgment remains central in adult evaluations. The ADOS-2 includes Module 4 for verbally fluent adolescents and adults,<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">4</sup> while structured self-report questionnaires such as the Autism-Spectrum Quotient (AQ) help capture internal lived experience alongside a comprehensive developmental interview.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">5</sup>
              </p>
            </div>

            <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 flex flex-col items-center text-center">
              <div className="w-12 h-12 rounded-full bg-[#576d8e] text-white flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166] mb-3">
                <GitBranch className="w-6 h-6" />
              </div>
              <h3 className="text-[#0c264d] font-bold text-sm mb-2">
                Common Pathways to Recognition
              </h3>
              <ul className="list-disc ml-5 text-xs text-slate-700 space-y-1.5 text-left w-full leading-relaxed">
                <li>Parents recognizing shared traits while navigating their child&rsquo;s autism (∞) evaluation</li>
                <li>Autistic burnout following years of sustained masking in school, work, or relationships</li>
                <li>Therapy for anxiety or depression uncovering underlying sensory and neurodevelopmental patterns</li>
                <li>Encountering autistic (∞) adults&rsquo; lived accounts and recognizing one&rsquo;s own internal experience</li>
              </ul>
            </div>

            <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 flex flex-col items-center text-center">
              <div className="w-12 h-12 rounded-full bg-[#0c264d] text-[#ffd166] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#2abcd4] mb-3">
                <Sparkles className="w-6 h-6" />
              </div>
              <h3 className="text-[#0c264d] font-bold text-sm mb-2">
                Affirming Impact of Late Identification
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed text-left">
                Adult identification frequently brings deep clarity and relief—validating lifelong sensory and social experiences, unlocking workplace or academic accommodations, connecting individuals with autistic (∞) community, and reframing earlier life chapters through self-compassion rather than self-blame.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* BOTTOM CALLOUT */}
      <div className="bg-[#ffd166]/30 border-2 border-[#ffd166] rounded-xl p-5 shadow-sm">
        <p className="text-sm text-slate-700 leading-relaxed">
          <strong className="text-[#0c264d]">It&rsquo;s Never Too Late:</strong> Many autistic (∞) adults describe receiving clarity in their 30s, 40s, 50s, or beyond as transformative. Understanding how your brain works empowers you to honor your sensory boundaries, advocate for meaningful accommodations, connect with community, and practice genuine self-compassion at every age.
        </p>
      </div>

      {/* BOTTOM BACK BUTTON */}
      <div className="mt-8 mb-12 flex justify-end w-full clear-both">
        <button
          onClick={() => setCurrentArticle?.('autism')}
          className="bg-[#ffd166] hover:bg-[#0c264d] text-[#0c264d] hover:text-white font-normal py-3 px-6 rounded-lg transition-colors duration-200 flex items-center gap-2 whitespace-nowrap shrink-0 shadow-sm"
        >
          <span className="text-xl">←</span>
          Back to All About Autism
        </button>
      </div>

      {/* ===== REFERENCES SECTION ===== */}
      <div className="clear-both mt-16 font-spartan">
        <h3 className="font-bold mb-5 text-xl text-[#0c264d]">References</h3>

        {/* CITED STUDIES: GREEN */}
        <div className="mb-6">
          <h4 className="text-sm uppercase tracking-wider text-[#10b981] font-bold mb-3 border-b border-[#10b981] border-opacity-20 pb-1">
            Cited Studies &amp; Statistics
          </h4>
          <div className="text-xs space-y-3 text-slate-600 leading-relaxed" style={{ textIndent: 0 }}>
            <p>1. Maenner, M. J., et al. (2023). Prevalence and characteristics of autism spectrum disorder among children aged 8 years—Autism and Developmental Disabilities Monitoring Network, 11 sites, United States, 2020. <i>MMWR Surveillance Summaries</i>.</p>
            <p>2. Zwaigenbaum, L., et al. (2015). Early identification and interventions for autism spectrum disorder: Executive summary. <i>Pediatrics</i>.</p>
            <p>3. Hull, L., et al. (2017). Putting on my best normal: Social camouflaging in adults with autism spectrum conditions. <i>Journal of Autism and Developmental Disorders</i>.</p>
            <p>4. Lord, C., Rutter, M., DiLavore, P. C., Risi, S., Gotham, K., &amp; Bishop, S. L. (2012). <i>Autism Diagnostic Observation Schedule, Second Edition (ADOS-2) Manual</i>. Western Psychological Services.</p>
            <p>5. Baron-Cohen, S., Wheelwright, S., Skinner, R., Martin, J., &amp; Clubley, E. (2001). The Autism-Spectrum Quotient (AQ): Evidence from Asperger syndrome/high-functioning autism, males and females, scientists and mathematicians. <i>Journal of Autism and Developmental Disorders</i>.</p>
          </div>
        </div>

        {/* BACKGROUND SOURCES: CYAN */}
        <div>
          <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
            Background Sources
          </h4>
          <ul className="list-none text-xs space-y-3 text-slate-600 leading-relaxed p-0 m-0" style={{ textIndent: 0 }}>
            <li>American Psychiatric Association. (2022). <i>Diagnostic and Statistical Manual of Mental Disorders</i> (5th ed., text rev.). American Psychiatric Publishing.</li>
            <li>Bargiela, S., Steward, R., &amp; Mandy, W. (2016). The experiences of late-diagnosed women with autism spectrum conditions: An investigation of the female autism phenotype. <i>Journal of Autism and Developmental Disorders</i>.</li>
            <li>Howlin, P., Goode, S., Hutton, J., &amp; Rutter, M. (2004). Adult outcome for children with autism. <i>Journal of Child Psychology and Psychiatry</i>.</li>
            <li>Lai, M. C., Lombardo, M. V., &amp; Baron-Cohen, S. (2014). Autism. <i>The Lancet</i>.</li>
          </ul>
        </div>
      </div>
    </article>
  );
}