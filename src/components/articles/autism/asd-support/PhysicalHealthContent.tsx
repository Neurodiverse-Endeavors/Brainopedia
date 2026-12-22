import {
  Activity,
  ClipboardList,
  FileText,
  HeartHandshake,
  HeartPulse,
  Shield,
  Stethoscope,
} from 'lucide-react';
import { ImageWithFallback } from '../../../figma/ImageWithFallback';

interface PhysicalHealthContentProps {
  setCurrentArticle?: (article: string) => void;
}

interface MovementStrategyItem {
  name: string;
  tag: string;
  subtitle: string;
  citation?: string;
  stripe: string;
  tagClass: string;
  details: string;
  practicalIdeas: string;
}

const movementStrategies: MovementStrategyItem[] = [
  {
    name: 'Proprioceptive "Heavy Work" & Rhythmic Movement',
    tag: 'Sensory Regulation',
    subtitle: 'Deep Joint & Muscle Feedback That Calms the Nervous System',
    stripe: 'bg-[#0c264d]',
    tagClass: 'bg-[#0c264d] text-[#2abcd4]',
    details:
      'Activities that push, pull, carry, or press against gentle resistance send steady proprioceptive feedback through muscles and joints—helping organize an overloaded nervous system and improve body awareness in space without requiring complex social rules.',
    practicalIdeas:
      'Wall push-ups, resistance bands, rowing machines, climbing walls, swimming, carrying groceries or a weighted backpack, gardening, or steady walking and cycling with headphones.',
  },
  {
    name: 'Solo, Parallel & Predictable Activities',
    tag: 'Low Social Load',
    subtitle: 'Removing Unspoken Team-Sport Pressure & Sensory Chaos',
    citation: '3',
    stripe: 'bg-[#2abcd4]',
    tagClass: 'bg-[#2abcd4] text-[#0c264d]',
    details:
      'Meta-analyses confirm that regular physical activity improves motor skills, fitness, and emotional wellbeing in autistic youth, yet loud gyms, sudden whistles, and fast-changing team-sport rules often drive avoidance. Choosing self-paced or parallel activities keeps the physical benefits while lowering social and sensory strain.',
    practicalIdeas:
      'Swimming laps, martial arts forms, trail hiking, yoga, archery, skateboarding, indoor bouldering, stationary biking while watching a favorite show, or dancing alone in a comfortable room.',
  },
  {
    name: 'Motor-Friendly & Hypermobility-Aware Strength',
    tag: 'Joint Stability',
    subtitle: 'Building Core Support Around Low Tone or Bendy Joints',
    citation: '4, 5',
    stripe: 'bg-[#0c264d]',
    tagClass: 'bg-[#0c264d] text-[#2abcd4]',
    details:
      'Because motor coordination differences and flexible joints frequently co-occur with autism, intense stretching or high-impact drills can leave muscles sore and joints unstable. Controlled, low-impact strength work stabilizes loose joints and makes everyday posture and balance far less tiring.',
    practicalIdeas:
      'Isometric holds, Pilates or core stability exercises, water aerobics, recumbent cycling, or working with an autism-informed physical therapist (PT) or occupational therapist (OT) to build tailored motor foundations.',
  },
  {
    name: 'Micro-Movement & Executive-Function Anchors',
    tag: 'Daily Sustainability',
    subtitle: 'Lowering the Startup Barrier on Low-Energy Days',
    stripe: 'bg-[#2abcd4]',
    tagClass: 'bg-[#2abcd4] text-[#0c264d]',
    details:
      'Changing into gym clothes, driving to a loud fitness center, and managing sweat sensations can create huge executive-function and sensory friction. Short, comfortable movement bursts woven into existing routines count just as much as formal workouts.',
    practicalIdeas:
      'Five-minute stretch breaks between tasks, pacing while listening to audiobooks or podcasts, gentle stimming and rocking, moisture-wicking tag-free clothing, or walking a predictable neighborhood loop at the same time each day.',
  },
];

export function PhysicalHealthContent({
  setCurrentArticle,
}: PhysicalHealthContentProps) {
  return (
    <div className="space-y-8 animate-fadeIn w-full max-w-full min-w-0 font-spartan">
      {/* ==========================================
          SECTION 1: MOVEMENT, MOTOR PROFILES & INTEROCEPTION (Cyan #2abcd4 + Navy #0c264d)
          Treatment: Centered w-96 Graphic + 2-Column Split Dossier with Matched Full-Width Top Header Bars
      ========================================== */}
      <section className="bg-[#2abcd4]/20 border-2 border-[#2abcd4] rounded-xl p-6 shadow-sm flow-root">
        <p className="text-xs uppercase tracking-wider text-[#0c264d] font-bold text-center mb-1">
          Whole-Body Foundations
        </p>
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Why Physical Health &amp; Movement Matter Differently in Autism
        </h2>

        <ImageWithFallback
          src="/images/autism/autism-support-physical-movement-proprioception.webp"
          alt="Illustration showing comfortable sensory-friendly movement, proprioceptive balance, and calm body awareness"
          className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#2abcd4] bg-white"
        />

        <p className="text-sm text-slate-700 leading-relaxed text-left max-w-3xl mx-auto mb-6">
          Autism is not only a difference in communication and sensory processing—it also shapes motor coordination, connective tissue, pain perception, and how accessible everyday healthcare feels. Supporting physical health in an autism-affirming way means pairing comfortable, sensory-friendly movement with proactive medical care that respects how autistic bodies communicate discomfort.
        </p>

        {/* 2-Column Split Dossier with Matched Full-Width Header Bars */}
        <div className="max-w-5xl mx-auto bg-white rounded-xl border border-[#0c264d]/20 shadow-sm overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-[#0c264d]/15">
            <div className="bg-white flex flex-col">
              <div className="bg-[#0c264d] text-[#2abcd4] px-5 py-2.5 min-h-[46px] md:h-12 flex items-center">
                <span className="block text-xs sm:text-[13px] uppercase tracking-wider font-bold leading-tight">
                  Motor Coordination &amp; Physical Therapy Gaps
                </span>
              </div>
              <div className="p-6 space-y-3 flex-1">
                <h3 className="text-[#0c264d] font-bold text-lg">
                  Movement Barriers Are Neurological, Not Laziness
                </h3>
                <p className="text-sm text-slate-700 leading-relaxed text-left">
                  In a landmark SPARK study of 11,814 autistic children (ages 5 to 15), 86.9% scored at risk for motor impairment or co-occurring Developmental Coordination Disorder (DCD)—and those motor challenges persisted into adolescence, yet only 31.6% received physical therapy services.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">4</sup>
                </p>
                <p className="text-sm text-slate-700 leading-relaxed text-left">
                  Recognizing differences in balance, motor planning (dyspraxia), and muscle fatigue reframes reluctance around traditional gym classes and opens the door to movement that actually feels good.
                </p>
              </div>
            </div>

            <div className="bg-white flex flex-col">
              <div className="bg-[#2abcd4] text-[#0c264d] border-b border-[#0c264d]/15 px-5 py-2.5 min-h-[46px] md:h-12 flex items-center">
                <span className="block text-xs sm:text-[13px] uppercase tracking-wider font-bold leading-tight">
                  Interoception &amp; Body Signals
                </span>
              </div>
              <div className="p-6 space-y-3 flex-1">
                <h3 className="text-[#0c264d] font-bold text-lg">
                  Reading Internal Health &amp; Effort Cues
                </h3>
                <p className="text-sm text-slate-700 leading-relaxed text-left">
                  Differences in interoception (sensing internal body states) can make it harder to notice gradual overheating, dehydration, muscle strain, or early illness—or make a sudden racing heart during exercise feel indistinguishable from panic.
                </p>
                <p className="text-sm text-slate-700 leading-relaxed text-left">
                  External pacing check-ins, predictable rest breaks, cool water nearby, and learning what normal exertion feels like help autistic children and adults move safely and catch physical symptoms earlier.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION 2: AUTISM-AFFIRMING MOVEMENT ACROSS THE LIFESPAN (Navy #0c264d + Cyan #2abcd4)
          Treatment: Strictly Icon-Free Split-Rail Dossier (4 / 8 Layout with w-1.5 Left 3D Stripes)
      ========================================== */}
      <section className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root">
        <p className="text-xs uppercase tracking-wider text-[#0c264d] font-bold text-center mb-1">
          Joyful &amp; Sustainable Activity
        </p>
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Autism-Affirming Movement Across the Lifespan
        </h2>

        <p className="text-sm text-slate-700 leading-relaxed text-left max-w-3xl mx-auto mb-6">
          Physical activity does not have to mean competitive team sports or exhausting gym routines. Matching movement to sensory preferences, joint comfort, and energy capacity turns exercise into a reliable tool for nervous-system regulation and long-term health:
        </p>

        {/* Icon-Free Split-Rail Dossier (Mandatory V5.29 Navy Outer Rule — Zero Inner Icons/Dots/Diamonds) */}
        <div className="max-w-5xl mx-auto space-y-4">
          {movementStrategies.map((item) => (
            <div
              key={item.name}
              className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-gray-200"
            >
              <div className={`absolute left-0 top-0 bottom-0 w-1.5 ${item.stripe}`} />
              <div className="lg:col-span-4 min-w-0 bg-[#f4f4f4]/70 p-5 pl-6 flex flex-col justify-center gap-2">
                <span
                  className={`${item.tagClass} text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded inline-block max-w-full whitespace-nowrap shrink-0 self-start`}
                >
                  {item.tag}
                </span>
                <h3 className="text-[#0c264d] font-bold text-base">
                  {item.name}
                  {item.citation && (
                    <sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">
                      {item.citation}
                    </sup>
                  )}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed text-left">
                  {item.subtitle}
                </p>
              </div>
              <div className="lg:col-span-8 min-w-0 p-5 space-y-2.5 flex flex-col justify-center">
                <p className="text-sm text-slate-700 leading-relaxed text-left">
                  {item.details}
                </p>
                <p className="text-xs text-slate-700 leading-relaxed text-left pt-2 border-t border-gray-100">
                  <strong className="text-[#0c264d]">Practical Ideas to Explore:</strong>{' '}
                  {item.practicalIdeas}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ==========================================
          SECTION 3: CO-OCCURRING PHYSICAL HEALTH CONDITIONS (Cyan #2abcd4 + Navy #0c264d)
          Treatment: Wide Horizontal Feature Blocks with Smaller Double-Ring Circle Badges (Standard & Inverted Twin)
      ========================================== */}
      <section className="bg-[#2abcd4]/20 border-2 border-[#2abcd4] rounded-xl p-6 shadow-sm flow-root">
        <p className="text-xs uppercase tracking-wider text-[#0c264d] font-bold text-center mb-1">
          Medical Patterns Worth Knowing
        </p>
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Co-Occurring Physical Health Conditions
        </h2>

        <p className="text-sm text-slate-700 leading-relaxed text-left max-w-3xl mx-auto mb-6">
          Large health-system studies show that autistic children and adults experience higher rates of several chronic medical conditions than non-autistic peers—including allergies, gastrointestinal disorders, seizures, autoimmune conditions, and cardiovascular or metabolic risks in adulthood.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup> Knowing the most common patterns helps families and clinicians look beyond stereotypes and catch treatable issues early:
        </p>

        <div className="max-w-5xl mx-auto space-y-4">
          {/* Block 1: Standard Double-Ring Badge (Navy + Cyan Ring) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-[#0c264d]/20 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]" />
            <div className="w-10 h-10 rounded-full bg-[#0c264d] text-[#2abcd4] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#2abcd4] mt-0.5">
              <Activity
                className="w-5 h-5 text-[#2abcd4]"
                color="#2abcd4"
                strokeWidth={2.25}
              />
            </div>
            <div className="pr-2 flex-1 min-w-0 space-y-1.5">
              <div className="flex flex-wrap items-center gap-2.5">
                <h3 className="text-[#0c264d] font-bold text-base">
                  Joint Hypermobility, EDS &amp; Musculoskeletal Pain
                </h3>
                <span className="inline-block text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded bg-[#0c264d] text-[#2abcd4]">
                  Connective Tissue
                </span>
              </div>
              <p className="text-sm text-slate-700 leading-relaxed text-left">
                Clinical studies show significantly elevated rates of generalized joint hypermobility and hypermobile Ehlers-Danlos syndrome (hEDS) among neurodivergent adults—directly mediating higher rates of chronic joint pain and fatigue.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">5</sup> Unusually flexible joints, frequent sprains, flat feet, low muscle tone, or &ldquo;growing pains&rdquo; that never fully fade deserve evaluation rather than being dismissed as clumsiness.
              </p>
            </div>
          </div>

          {/* Block 2: Inverted Twin Double-Ring Badge (Cyan + Navy Ring, Explicit Navy Icon) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-[#0c264d]/20 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]" />
            <div className="w-10 h-10 rounded-full bg-[#2abcd4] text-[#0c264d] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0c264d] mt-0.5">
              <HeartPulse
                className="w-5 h-5 text-[#0c264d]"
                color="#0c264d"
                strokeWidth={2.25}
              />
            </div>
            <div className="pr-2 flex-1 min-w-0 space-y-1.5">
              <div className="flex flex-wrap items-center gap-2.5">
                <h3 className="text-[#0c264d] font-bold text-base">
                  Autonomic Differences, POTS &amp; Temperature Regulation
                </h3>
                <span className="inline-block text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded bg-[#2abcd4]/25 text-[#0c264d]">
                  Dysautonomia
                </span>
              </div>
              <p className="text-sm text-slate-700 leading-relaxed text-left">
                Research linking joint hypermobility and neurodivergence also highlights elevated rates of orthostatic intolerance and dysautonomia—such as Postural Orthostatic Tachycardia Syndrome (POTS).<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">5</sup> Dizziness upon standing, racing heartbeats, rapid fatigue in hot weather, or feeling faint after standing in line can be physical blood-flow symptoms rather than anxiety alone, and often respond to clinician-guided hydration, electrolytes, compression garments, and gradual conditioning.
              </p>
            </div>
          </div>

          {/* Block 3: Standard Double-Ring Badge (Navy + Cyan Ring) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-[#0c264d]/20 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]" />
            <div className="w-10 h-10 rounded-full bg-[#0c264d] text-[#2abcd4] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#2abcd4] mt-0.5">
              <Shield
                className="w-5 h-5 text-[#2abcd4]"
                color="#2abcd4"
                strokeWidth={2.25}
              />
            </div>
            <div className="pr-2 flex-1 min-w-0 space-y-1.5">
              <div className="flex flex-wrap items-center gap-2.5">
                <h3 className="text-[#0c264d] font-bold text-base">
                  Seizures, Allergies &amp; Cardiometabolic Health
                </h3>
                <span className="inline-block text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded bg-[#0c264d] text-[#2abcd4]">
                  Lifespan Screening
                </span>
              </div>
              <p className="text-sm text-slate-700 leading-relaxed text-left">
                In a major Kaiser Permanente cohort of 1,507 autistic adults, seizure disorders (11.9% vs. 0.7%), allergies (36.3% vs. 28.7%), autoimmune conditions (13.9% vs. 10.8%), hypertension (25.6% vs. 15.6%), and diabetes (7.6% vs. 4.3%) all occurred at significantly higher rates than in non-autistic adults.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup> Routine preventive screening—especially when taking medications that affect appetite or metabolism—protects long-term physical wellbeing.
              </p>
            </div>
          </div>

          {/* Block 4: Inverted Twin Double-Ring Badge (Cyan + Navy Ring, Explicit Navy Icon) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-[#0c264d]/20 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]" />
            <div className="w-10 h-10 rounded-full bg-[#2abcd4] text-[#0c264d] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0c264d] mt-0.5">
              <Stethoscope
                className="w-5 h-5 text-[#0c264d]"
                color="#0c264d"
                strokeWidth={2.25}
              />
            </div>
            <div className="pr-2 flex-1 min-w-0 space-y-1.5">
              <div className="flex flex-wrap items-center gap-2.5">
                <h3 className="text-[#0c264d] font-bold text-base">
                  Atypical Pain Expression &amp; Diagnostic Overshadowing
                </h3>
                <span className="inline-block text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded bg-[#2abcd4]/25 text-[#0c264d]">
                  Safety Guardrail
                </span>
              </div>
              <p className="text-sm text-slate-700 leading-relaxed text-left">
                Autistic people do not feel less pain—rather, many show pain differently (staying unusually quiet, flat-faced, or becoming suddenly irritable or withdrawn instead of crying or wincing). When providers misattribute new physical symptoms to &ldquo;autism&rdquo; or anxiety—a hazard known as <strong>diagnostic overshadowing</strong>—ear infections, toothaches, migraines, or abdominal emergencies can go untreated far too long.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION 4: MAKING MEDICAL & DENTAL VISITS ACCESSIBLE (Navy #0c264d + Cyan #2abcd4)
          Treatment: Centered w-96 Graphic + Strictly Icon-Free 3D Left-Accent-Stripe Cards
      ========================================== */}
      <section className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root">
        <p className="text-xs uppercase tracking-wider text-[#0c264d] font-bold text-center mb-1">
          Practical Accommodations
        </p>
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Making Medical &amp; Dental Visits More Accessible
        </h2>

        <ImageWithFallback
          src="/images/autism/autism-support-physical-healthcare-accommodations.webp"
          alt="Calm sensory-adapted clinic and dental exam room with dimmed warm lighting, noise-reducing headphones, and visual checklist"
          className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#0c264d] bg-white"
        />

        <p className="text-sm text-slate-700 leading-relaxed text-left max-w-3xl mx-auto mb-6">
          In a cross-sectional study of 507 autistic adults, 80% reported difficulty visiting a primary care doctor when needed (compared to 37% of non-autistic adults)—driven largely by telephone-only booking systems (62%), overwhelming waiting rooms (51%), and fear of not being understood (56%).<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">6</sup> Requesting simple, concrete adjustments turns daunting appointments into manageable care:
        </p>

        {/* Strictly Icon-Free 3D Accent Cards (Mandatory V5.29 Navy Outer Rule — Zero Inner Icons/Dots/Diamonds) */}
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* 3D Card 1 */}
          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]" />
            <div className="pl-2 space-y-2">
              <h3 className="text-[#0c264d] font-bold text-base border-b border-gray-100 pb-1.5">
                Before the Appointment
              </h3>
              <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed text-left">
                <li>
                  Use online patient portals or messaging to book visits and send your symptom list ahead of time when phone calls are stressful.
                </li>
                <li>
                  Request the first appointment of the morning or right after lunch to minimize delays, and ask to wait in your car or a quiet side room until the exam room is ready.
                </li>
                <li>
                  Review step-by-step photos or a brief written checklist beforehand so unfamiliar tools and exam steps feel predictable.
                </li>
              </ul>
            </div>
          </div>

          {/* 3D Card 2 */}
          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]" />
            <div className="pl-2 space-y-2">
              <h3 className="text-[#0c264d] font-bold text-base border-b border-gray-100 pb-1.5">
                During the Exam
              </h3>
              <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed text-left">
                <li>
                  Ask the clinician to dim overhead fluorescent lights, narrate every touch before making contact, and allow extra processing time before expecting verbal answers.
                </li>
                <li>
                  Bring written symptom notes, an AAC device, or a trusted support person—and request a written after-visit action plan with exact steps and follow-up timing.
                </li>
                <li>
                  Replace open-ended 1-to-10 pain scales with concrete functional descriptions (e.g., &ldquo;keeps me from sleeping,&rdquo; &ldquo;sharp pulsing behind one eye&rdquo;).
                </li>
              </ul>
            </div>
          </div>

          {/* 3D Card 3 */}
          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]" />
            <div className="pl-2 space-y-2">
              <h3 className="text-[#0c264d] font-bold text-base border-b border-gray-100 pb-1.5">
                Sensory-Adapted Dental Care
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed text-left">
                A 2023 randomized crossover trial in <i>JAMA Network Open</i> showed that <strong>Sensory Adapted Dental Environments (SADE)</strong>—dimmed lighting, gentle ceiling projections, soothing audio, and a calming deep-pressure wrap—significantly reduced physiological and behavioral distress during dental cleanings for autistic children.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">7</sup>
              </p>
              <p className="text-xs text-slate-700 leading-relaxed text-left">
                Ask for tinted sunglasses, noise-canceling headphones, unflavored or mild-mint paste, a lead X-ray apron for calming weight, and an agreed hand-raise pause signal.
              </p>
            </div>
          </div>

          {/* 3D Card 4 */}
          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]" />
            <div className="pl-2 space-y-2">
              <h3 className="text-[#0c264d] font-bold text-base border-b border-gray-100 pb-1.5">
                Blood Draws, Vaccines &amp; Sensory Pain Relief
              </h3>
              <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed text-left">
                <li>
                  Ask in advance about topical numbing cream (lidocaine), cold-vibration distraction devices (such as Buzzy), or lying flat if blood draws trigger lightheadedness.
                </li>
                <li>
                  Request a calm, private phlebotomy room with an experienced pediatric or gentle-draw technician rather than a crowded lab waiting bay.
                </li>
                <li>
                  Bring a preferred comfort item, fidget, or engaging video/music to anchor attention during brief procedures.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION 5: SELF-ADVOCACY TOOLS & CONNECTED CARE (Cyan #2abcd4 + Navy #0c264d)
          Treatment: Bare Open High-Contrast Icons Paired with w-1.5 Left Accent Stripes
      ========================================== */}
      <section className="bg-[#2abcd4]/20 border-2 border-[#2abcd4] rounded-xl p-6 shadow-sm flow-root">
        <p className="text-xs uppercase tracking-wider text-[#0c264d] font-bold text-center mb-1">
          Tools for Patients, Families &amp; Providers
        </p>
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Healthcare Passports &amp; Building Your Support Team
        </h2>

        <div className="max-w-5xl mx-auto space-y-4">
          {/* Card 1: AASPIRE Healthcare Toolkit & Passports */}
          <div className="bg-white p-6 rounded-xl border border-[#0c264d]/20 shadow-sm relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]" />
            <div className="pl-2 flex flex-col sm:flex-row items-start gap-4">
              <FileText
                className="w-6 h-6 text-[#0c264d] shrink-0 mt-0.5"
                color="#0c264d"
                strokeWidth={2.25}
              />
              <div className="flex-1 min-w-0 space-y-2">
                <div className="flex flex-wrap items-center gap-2.5">
                  <h3 className="text-[#0c264d] font-bold text-lg">
                    One-Page Healthcare &amp; Sensory Passports
                  </h3>
                  <span className="inline-block text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded bg-[#0c264d] text-[#2abcd4]">
                    Evidence-Backed Tool
                  </span>
                </div>
                <p className="text-sm text-slate-700 leading-relaxed text-left">
                  Evaluations of the community-developed <strong>AASPIRE Healthcare Toolkit</strong>—which generates a customized one-page accommodations report for providers—demonstrated meaningful reductions in healthcare barriers and stronger patient-provider communication.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup> Keeping a concise sheet on file listing communication preferences, sensory triggers, pain cues, and calm-down supports saves autistic patients and caregivers from having to explain everything from scratch at every visit.
                </p>
              </div>
            </div>
          </div>

          {/* Card 2: Preventive Care Checklist */}
          <div className="bg-white p-6 rounded-xl border border-[#0c264d]/20 shadow-sm relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]" />
            <div className="pl-2 flex flex-col sm:flex-row items-start gap-4">
              <ClipboardList
                className="w-6 h-6 text-[#0c264d] shrink-0 mt-0.5"
                color="#0c264d"
                strokeWidth={2.25}
              />
              <div className="flex-1 min-w-0 space-y-2">
                <h3 className="text-[#0c264d] font-bold text-lg">
                  Staying Ahead With Routine Preventive Care
                </h3>
                <p className="text-sm text-slate-700 leading-relaxed text-left">
                  Because sensory and communication barriers can lead autistic adults to delay routine checkups until symptoms become urgent,<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">6</sup> establishing care with a patient primary care clinician during a calm, low-stakes &ldquo;get-to-know-you&rdquo; visit pays lasting dividends. Preventive checkups covering vision, hearing, dental health, blood pressure, and medication side effects help protect comfort and independence across adulthood.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup>
                </p>
              </div>
            </div>
          </div>

          {/* Card 3: Closing Affirmation */}
          <div className="bg-white p-6 rounded-xl border border-[#0c264d]/20 shadow-sm relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]" />
            <div className="pl-2 flex flex-col sm:flex-row items-start gap-4">
              <HeartHandshake
                className="w-6 h-6 text-[#0c264d] shrink-0 mt-0.5"
                color="#0c264d"
                strokeWidth={2.25}
              />
              <div className="flex-1 min-w-0 space-y-1.5">
                <h3 className="text-[#0c264d] font-bold text-base">
                  Movement &amp; Healthcare Without Shame
                </h3>
                <p className="text-sm text-slate-700 leading-relaxed text-left">
                  Physical health care works best when it adapts to the autistic body rather than forcing the body into uncomfortable norms. Honoring sensory boundaries, celebrating enjoyable everyday movement, and asking clearly for medical and dental accommodations are practical rights that support lifelong vitality.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== BOTTOM BACK BUTTON (IMMEDIATELY BEFORE REFERENCES) ===== */}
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

      {/* ===== REFERENCES SECTION (FLUSH, SELF-CONTAINED, CLEAN CITATION FORMAT) ===== */}
      <div className="clear-both mt-16 font-spartan">
        <h3 className="font-bold mb-5 text-xl text-[#0c264d]">References</h3>

        {/* CITED STUDIES: GREEN (Chronological Order) */}
        <div className="mb-6">
          <h4 className="text-sm uppercase tracking-wider text-[#10b981] font-bold mb-3 border-b border-[#10b981] border-opacity-20 pb-1">
            Cited Studies &amp; Statistics
          </h4>
          <div
            className="text-xs space-y-3 text-slate-600 leading-relaxed text-left"
            style={{ textIndent: 0 }}
          >
            <p>
              1. Croen, L. A., Zerbo, O., Qian, Y., et al. (2015). The health status of adults on the autism spectrum. <i>Autism</i>.
            </p>
            <p>
              2. Nicolaidis, C., Raymaker, D., McDonald, K., et al. (2016). The development and evaluation of an online healthcare toolkit for autistic adults and their primary care providers. <i>Journal of General Internal Medicine</i>.
            </p>
            <p>
              3. Healy, S., Nacario, A., Braithwaite, R. E., &amp; Hopper, C. (2018). The effect of physical activity interventions on youth with autism spectrum disorder: A meta-analysis. <i>Autism Research</i>.
            </p>
            <p>
              4. Bhat, A. N. (2020). Is motor impairment in autism spectrum disorder distinct from developmental coordination disorder? A report from the SPARK study. <i>Physical Therapy</i>.
            </p>
            <p>
              5. Csecs, J. L. L., Iodice, V., Rae, C. L., et al. (2022). Joint hypermobility links neurodivergence to dysautonomia and pain. <i>Frontiers in Psychiatry</i>.
            </p>
            <p>
              6. Doherty, M., Neilson, S., O&apos;Sullivan, J., et al. (2022). Barriers to healthcare and self-reported adverse outcomes for autistic adults: A cross-sectional study. <i>BMJ Open</i>.
            </p>
            <p>
              7. Stein Duker, L. I., Como, D. H., Jolette, C., et al. (2023). Sensory adaptations to improve physiological and behavioral distress during dental visits in autistic children: A randomized crossover trial. <i>JAMA Network Open</i>.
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
              Academic Autistic Spectrum Partnership in Research and Education (AASPIRE). <i>Healthcare Toolkit for Autistic Adults and Primary Care Providers</i>.
            </li>
            <li>
              American Academy of Pediatrics (AAP). (2020). Identification, Evaluation, and Management of Children With Autism Spectrum Disorder. <i>Pediatrics</i>.
            </li>
            <li>
              Autistic Self Advocacy Network (ASAN). <i>Healthcare Access and Self-Advocacy Resources</i>.
            </li>
            <li>
              Mahler, K. (2017). <i>Interoception: The Eighth Sensory System</i>. AAPC Publishing.
            </li>
            <li>
              Nicolaidis, C., Raymaker, D., McDonald, K., et al. (2015). &ldquo;Respect the way I need to communicate with you&rdquo;: Healthcare experiences of adults on the autism spectrum. <i>Autism</i>.
            </li>
            <li>
              Raymaker, D. M., McDonald, K. E., Ashkenazy, E., et al. (2017). Barriers to healthcare: Instrument development and comparison between autistic adults and adults with and without other disabilities. <i>Autism</i>.
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}