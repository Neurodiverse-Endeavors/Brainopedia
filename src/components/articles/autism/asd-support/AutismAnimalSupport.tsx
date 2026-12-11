import { ImageWithFallback } from '../../../figma/ImageWithFallback';
import {
  Shield,
  Heart,
  Users,
  Activity,
  Compass,
  HeartHandshake,
  Home,
  Sparkles,
} from 'lucide-react';

interface AutismAnimalSupportProps {
  setCurrentArticle?: (article: string) => void;
}

export function AutismAnimalSupport({
  setCurrentArticle,
}: AutismAnimalSupportProps) {
  return (
    <article className="space-y-8 text-[#0c264d] font-spartan max-w-full w-full min-w-0">
      {/* ===== PAGE HEADER ===== */}
      <div className="pb-6 border-b-4 border-[#0c264d] mb-10 mt-6 flex flex-col md:flex-row md:items-start justify-between gap-6">
        <h1 className="text-3xl font-normal text-[#0c264d]">
          Animal-Assisted Therapies &amp; Service Animals
        </h1>
        <button
          type="button"
          onClick={() => setCurrentArticle?.('autism-support-therapies')}
          className="bg-[#ffd166] hover:bg-[#0c264d] text-[#0c264d] hover:text-white font-normal py-3 px-6 rounded-lg transition-colors duration-200 flex items-center gap-2 whitespace-nowrap shrink-0 shadow-sm self-start text-sm"
        >
          <span className="text-xl">←</span>
          Back to Therapies &amp; Treatment
        </button>
      </div>

      {/* ==========================================
          SECTION 1: AUTISM SERVICE DOGS — SUPPORT ROLES (Slate Outer Card — Wide Horizontal Blocks)
      ========================================== */}
      <section className="bg-[#576d8e]/15 border-2 border-[#576d8e] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Autism Service Dogs: How Service Dogs Help with Autism Support
        </h2>

        <ImageWithFallback
          src="/images/autism/autism-support-animal-service-dogs-roles.webp"
          alt="Autism service dog providing calm deep pressure support and steady companionship during a daily outing"
          className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#576d8e]"
        />

        <p className="text-sm text-slate-700 leading-relaxed text-center mb-8 max-w-3xl mx-auto">
          Autism service dogs are specially trained to perform disability-related tasks that help autistic children and adults stay safe, manage sensory and emotional overload, and build independence. Unlike emotional support animals or therapy dogs, service dogs undergo intensive training to respond to specific cues and needs.
        </p>

        {/* Wide Horizontal Feature Blocks — Alternating Standard Slate+Gold & Inverted Gold+Slate Smaller Double-Ring Badges */}
        <div className="max-w-5xl mx-auto space-y-4">
          {/* Block 1: Standard Badge (Slate + Gold) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#576d8e]"></div>
            <div className="w-10 h-10 rounded-full bg-[#576d8e] text-[#ffd166] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166] mt-0.5">
              <Shield className="w-5 h-5 text-[#ffd166]" color="#ffd166" strokeWidth={2.25} />
            </div>
            <div className="pr-2 flex-1">
              <h3 className="text-[#0c264d] font-bold text-base mb-2">
                Safety and Wandering Support
              </h3>
              <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed">
                <li>
                  <strong className="text-[#0c264d]">Preventing bolting or wandering:</strong> Some dogs use anchoring or blocking behaviors to slow down or stop someone from bolting toward traffic or dangerous areas.
                </li>
                <li>
                  <strong className="text-[#0c264d]">Tracking and alerting:</strong> Dogs can be trained to alert a caregiver if a person wanders off or even track a missing person.
                </li>
                <li>
                  <strong className="text-[#0c264d]">Safety nuance:</strong> Tethering a child directly to a dog can be risky if the dog gets startled or pulls unexpectedly, so safety setups and methods vary by program and caregiver guidance.
                </li>
              </ul>
            </div>
          </div>

          {/* Block 2: Inverted Twin Badge (Gold + Slate) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
            <div className="w-10 h-10 rounded-full bg-[#ffd166] text-[#0c264d] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#576d8e] mt-0.5">
              <Heart className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
            </div>
            <div className="pr-2 flex-1">
              <h3 className="text-[#0c264d] font-bold text-base mb-2">
                Calming and Sensory Regulation
              </h3>
              <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed">
                <li>
                  <strong className="text-[#0c264d]">Deep pressure therapy (DPT):</strong> A dog can lean against a person or rest across their lap or legs to apply steady weight, which can ease anxiety and sensory overload.
                </li>
                <li>
                  <strong className="text-[#0c264d]">Interrupting distress or repetitive behaviors:</strong> Dogs can learn to recognize early signs of agitation, meltdowns, or repetitive behaviors (like rocking or hand-flapping) and gently nudge, paw, or lick to help redirect or ground the person.
                </li>
                <li>
                  <strong className="text-[#0c264d]">Crowd buffering:</strong> In busy places like stores, schools, or medical offices, a dog can create a physical buffer so strangers don&apos;t crowd or bump into someone with heightened sensory sensitivities.
                </li>
              </ul>
            </div>
          </div>

          {/* Block 3: Standard Badge (Slate + Gold) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#576d8e]"></div>
            <div className="w-10 h-10 rounded-full bg-[#576d8e] text-[#ffd166] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166] mt-0.5">
              <Users className="w-5 h-5 text-[#ffd166]" color="#ffd166" strokeWidth={2.25} />
            </div>
            <div className="pr-2 flex-1">
              <h3 className="text-[#0c264d] font-bold text-base mb-2">
                Social Connection and Daily Routines
              </h3>
              <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed">
                <li>
                  <strong className="text-[#0c264d]">Social icebreaker:</strong> Having a calm dog alongside them often makes it easier for autistic individuals to connect with peers and adults, while shifting awkward attention into friendly conversation.
                </li>
                <li>
                  <strong className="text-[#0c264d]">Structure and daily tasks:</strong> Caring for and walking a dog adds predictable daily structure. Some service dogs also help with practical tasks like picking up dropped items, opening doors, or navigating everyday outings.
                </li>
                <li>
                  <strong className="text-[#0c264d]">Family relief:</strong> Caregivers often experience less day-to-day stress and hypervigilance when a trained dog helps monitor safety and soothe difficult moments.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION 2: RESEARCH STUDIES & CASE REPORTS (Gold Outer Card — Split-Rail Dossier + Bento Pair)
      ========================================== */}
      <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Research Studies and Case Reports on Autism Service Dogs
        </h2>

        <ImageWithFallback
          src="/images/autism/autism-support-animal-service-dogs-research.webp"
          alt="Editorial infographic illustrating autism service dog research on sleep quality, morning cortisol, and family outings"
          className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#ffd166]"
        />

        <p className="text-sm text-slate-700 leading-relaxed text-center mb-8 max-w-3xl mx-auto">
          Research on autism service dogs is still an emerging field, with studies showing promising benefits for sleep, stress hormones, and family safety alongside mixed results on broader behavioral measures. Because placements are expensive and complex, most published research consists of smaller observational studies, controlled waitlist comparisons, and qualitative family interviews rather than large-scale clinical trials.
        </p>

        {/* Icon-Free Split-Rail Dossier (4 / 8 Layout — Concise Non-Overflowing Pills) */}
        <div className="max-w-5xl mx-auto space-y-4 mb-6">
          {/* Study 1: Improved Sleep Habits (2024) */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-gray-200">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#576d8e]"></div>
            <div className="lg:col-span-4 min-w-0 bg-[#f4f4f4]/70 p-5 pl-6 flex flex-col justify-center gap-2">
              <span className="inline-block max-w-full bg-[#576d8e] text-white text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded leading-snug self-start">
                2024 Study
              </span>
              <h3 className="text-[#0c264d] font-bold text-base">
                Improved Sleep Habits
                <sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">4</sup>
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Controlled Study · Frontiers in Psychiatry · 39 placed vs. 36 waitlist families
              </p>
            </div>
            <div className="lg:col-span-8 min-w-0 p-5 flex items-center">
              <p className="text-sm text-slate-700 leading-relaxed">
                A controlled study published in <i>Frontiers in Psychiatry</i> compared 39 families with a service dog from Canine Companions to 36 families on the waitlist. Children with service dogs showed significantly better sleep initiation, longer sleep duration, and lower sleep anxiety. However, the same study found no statistically significant differences between groups on standardized parent-rated scales for overall irritability, hyperactivity, or caregiver strain.
              </p>
            </div>
          </div>

          {/* Study 2: Lower Morning Stress Hormones (2010) */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-gray-200">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
            <div className="lg:col-span-4 min-w-0 bg-[#f4f4f4]/70 p-5 pl-6 flex flex-col justify-center gap-2">
              <span className="inline-block max-w-full bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded leading-snug self-start">
                2010 Study
              </span>
              <h3 className="text-[#0c264d] font-bold text-base">
                Lower Morning Stress Hormones
                <sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup>
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Longitudinal Study · Psychoneuroendocrinology · 42 autistic children
              </p>
            </div>
            <div className="lg:col-span-8 min-w-0 p-5 flex items-center">
              <p className="text-sm text-slate-700 leading-relaxed">
                In a widely cited longitudinal study in <i>Psychoneuroendocrinology</i>, researchers measured salivary cortisol in 42 autistic children before, during, and after the temporary removal of a service dog. The children&apos;s morning cortisol spike (Cortisol Awakening Response) dropped from 58% to 10% while the dog was present, and jumped back to 48% when the dog was removed—accompanied by fewer parent-reported problematic behaviors.
              </p>
            </div>
          </div>

          {/* Study 3: Family Dynamics and Community Outings (2023–2024) */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-gray-200">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#576d8e]"></div>
            <div className="lg:col-span-4 min-w-0 bg-[#f4f4f4]/70 p-5 pl-6 flex flex-col justify-center gap-2">
              <span className="inline-block max-w-full bg-[#576d8e] text-white text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded leading-snug self-start">
                2023–24 Studies
              </span>
              <h3 className="text-[#0c264d] font-bold text-base">
                Family Dynamics and Community Outings
                <sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup>
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Qualitative &amp; Longitudinal · Purdue University, University of Arizona &amp; PLOS ONE
              </p>
            </div>
            <div className="lg:col-span-8 min-w-0 p-5 flex items-center">
              <p className="text-sm text-slate-700 leading-relaxed">
                Qualitative and longitudinal studies from researchers at Purdue University, the University of Arizona, and <i>PLOS ONE</i> tracked families after dog integration. Caregivers consistently reported reduced anxiety around elopement (wandering), calmer public outings, decreased social stigma, and positive shifts in parent-child interactions.
              </p>
            </div>
          </div>

          {/* Study 4: Systematic Review Takeaway (2025) */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-gray-200">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
            <div className="lg:col-span-4 min-w-0 bg-[#f4f4f4]/70 p-5 pl-6 flex flex-col justify-center gap-2">
              <span className="inline-block max-w-full bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded leading-snug self-start">
                2025 Review
              </span>
              <h3 className="text-[#0c264d] font-bold text-base">
                Systematic Review Takeaway
                <sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">5</sup>
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Systematic Review · Neuroscience &amp; Biobehavioral Reviews · 27 studies reviewed
              </p>
            </div>
            <div className="lg:col-span-8 min-w-0 p-5 flex items-center">
              <p className="text-sm text-slate-700 leading-relaxed">
                A comprehensive mixed-methods review in <i>Neuroscience &amp; Biobehavioral Reviews</i> analyzed 14 quantitative studies (1,106 participants) and 13 qualitative studies. The authors concluded that while assistance dogs are associated with moderate reductions in autism symptom scores and strong caregiver-reported improvements in safety and daily life, study quality varies and individual outcomes depend heavily on the bond between the child and the dog.
              </p>
            </div>
          </div>
        </div>

        {/* What Case Reports & Qualitative Accounts Highlight — Even 2-Column Bento Row */}
        <div className="max-w-5xl mx-auto">
          <div className="bg-[#576d8e] text-white rounded-xl px-5 py-3.5 shadow-sm flex flex-wrap items-center justify-between gap-3 mb-4">
            <h3 className="font-bold text-base text-white">
              What Case Reports &amp; Qualitative Accounts Highlight
            </h3>
            <span className="bg-[#ffd166] text-[#0c264d] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
              Real-World Context
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Tile 1 */}
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex flex-col">
              <div className="bg-[#f4f4f4] px-5 py-3 border-b border-gray-200 flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs uppercase tracking-wider font-bold text-[#0c264d]">
                  Daily Independence
                </span>
                <span className="bg-[#576d8e] text-white text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                  Task Impact
                </span>
              </div>
              <div className="p-5 flex-1">
                <h4 className="text-[#0c264d] font-bold text-base mb-2">
                  Real-World Task Impact
                </h4>
                <p className="text-sm text-slate-700 leading-relaxed">
                  Documented placements—such as cases highlighted by Canine Companions—illustrate how dogs help children conserve physical energy and build independence by retrieving dropped items, opening doors, and easing nighttime anxiety.
                </p>
              </div>
            </div>

            {/* Tile 2 */}
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex flex-col">
              <div className="bg-[#f4f4f4] px-5 py-3 border-b border-gray-200 flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs uppercase tracking-wider font-bold text-[#0c264d]">
                  Pediatric Nuance
                </span>
                <span className="bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                  Key Caveat
                </span>
              </div>
              <div className="p-5 flex-1">
                <h4 className="text-[#0c264d] font-bold text-base mb-2">
                  The &ldquo;Triadic&rdquo; Caveat
                </h4>
                <p className="text-sm text-slate-700 leading-relaxed">
                  Researchers note that unlike adult service dog partnerships, pediatric autism placements involve three parties: the child, the dog, and the parent handler. Case reports point out that benefits can vary if the dog bonds primarily with the parent rather than the child, or if school policies restrict the dog from attending without the parent handler present.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION 3: EQUINE & ANIMAL-ASSISTED THERAPIES (Slate Outer Card — Clean Rounded-Square Badges)
      ========================================== */}
      <section className="bg-[#576d8e]/15 border-2 border-[#576d8e] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Equine &amp; Animal-Assisted Therapies
        </h2>

        <ImageWithFallback
          src="/images/autism/autism-support-animal-assisted-therapies.webp"
          alt="Warm editorial illustration showing therapeutic horseback riding and calm interaction with a therapy dog"
          className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#576d8e]"
        />

        <p className="text-sm text-slate-700 leading-relaxed text-center mb-8 max-w-3xl mx-auto">
          Beyond full-time service dogs, structured animal-assisted interventions—including clinical hippotherapy, therapeutic horseback riding, and visits with certified therapy animals—offer rhythmic motor regulation, sensory grounding, and low-pressure co-regulation in clinical or outdoor settings.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup>
        </p>

        {/* Wide Horizontal Feature Blocks — Alternating Clean Rounded-Square Badges (Slate & Gold) */}
        <div className="max-w-5xl mx-auto space-y-4">
          {/* Modality 1: Clinical Hippotherapy (Slate Square Badge) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#576d8e]"></div>
            <div className="w-10 h-10 rounded-lg bg-[#576d8e] text-[#ffd166] flex items-center justify-center shrink-0 shadow-sm mt-0.5">
              <Activity className="w-5 h-5 text-[#ffd166]" color="#ffd166" strokeWidth={2.25} />
            </div>
            <div className="pr-2 flex-1">
              <h3 className="text-[#0c264d] font-bold text-base mb-1.5">
                Clinical Hippotherapy
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed mb-2.5">
                In clinical hippotherapy, licensed physical therapists (PTs), occupational therapists (OTs), or speech-language pathologists (SLPs) intentionally use the three-dimensional rhythmic movement of a horse as a clinical treatment tool to support posture, core strength, sensory processing, and communication goals.
              </p>
              <ul className="list-disc ml-5 text-xs text-slate-700 space-y-1.5 leading-relaxed">
                <li>Delivers steady, rhythmic vestibular and proprioceptive input that many autistic nervous systems find grounding</li>
                <li>Often billed under standard PT, OT, or SLP benefits when delivered by licensed clinicians with hippotherapy training</li>
              </ul>
            </div>
          </div>

          {/* Modality 2: Therapeutic Horseback Riding (Gold Square Badge with Crisp Navy Border & Icon) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
            <div className="w-10 h-10 rounded-lg bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 flex items-center justify-center shrink-0 shadow-sm mt-0.5">
              <Compass className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
            </div>
            <div className="pr-2 flex-1">
              <h3 className="text-[#0c264d] font-bold text-base mb-1.5">
                Therapeutic Horseback Riding (THR)
                <sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup>
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed mb-2.5">
                Led by certified adaptive riding instructors rather than medical clinicians, therapeutic horseback riding teaches horsemanship, grooming, and riding skills in an adapted outdoor environment. A large randomized controlled trial of THR in autistic youth reported meaningful gains in self-regulation, social communication, and vocabulary compared to barn-activity controls.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup>
              </p>
              <ul className="list-disc ml-5 text-xs text-slate-700 space-y-1.5 leading-relaxed">
                <li>Builds clear, honest nonverbal communication since horses respond directly to calm body language</li>
                <li>Encourages executive planning, grooming routines, and gentle confidence in outdoor settings</li>
              </ul>
            </div>
          </div>

          {/* Modality 3: Therapy Dogs & Animal-Assisted Therapy (Slate Square Badge) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#576d8e]"></div>
            <div className="w-10 h-10 rounded-lg bg-[#576d8e] text-[#ffd166] flex items-center justify-center shrink-0 shadow-sm mt-0.5">
              <HeartHandshake className="w-5 h-5 text-[#ffd166]" color="#ffd166" strokeWidth={2.25} />
            </div>
            <div className="pr-2 flex-1">
              <h3 className="text-[#0c264d] font-bold text-base mb-1.5">
                Therapy Dogs &amp; Clinical Animal-Assisted Sessions
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed mb-2.5">
                During clinic, school, or hospital visits, credentialed therapists or trained volunteer handlers may partner with screened therapy dogs—or other gentle therapy animals—to ease appointment anxiety, lower masking pressure, and support calm co-regulation during speech, OT, or mental health sessions.
              </p>
              <ul className="list-disc ml-5 text-xs text-slate-700 space-y-1.5 leading-relaxed">
                <li>Shifts social attention off direct eye contact and face-to-face demands during challenging sessions</li>
                <li>Adapts smoothly for nonspeaking individuals and AAC users who connect through touch, brushing, or visual cues</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION 4: SERVICE DOGS VS. THERAPY ANIMALS VS. ESAS (Gold Outer Card — Broadsheet Monograph)
      ========================================== */}
      <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Service Dogs vs. Therapy Animals vs. Emotional Support Animals
        </h2>

        <ImageWithFallback
          src="/images/autism/autism-support-animal-roles-comparison.webp"
          alt="Balanced comparison illustration contrasting daily autism service dogs, clinical therapy animals, and home emotional support animals"
          className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#ffd166]"
        />

        <p className="text-sm text-slate-700 leading-relaxed text-center mb-8 max-w-3xl mx-auto">
          Understanding the legal and practical differences between service animals, therapy animals, and emotional support animals (ESAs) helps families match the right level of training, public access, and daily responsibility to their goals.
        </p>

        {/* Broadsheet Monograph 2-Column Comparison Ledger */}
        <div className="max-w-5xl mx-auto bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden mb-5">
          <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-gray-200">
            {/* Left Column: Autism Service Dogs */}
            <div className="p-6 border-t-4 border-[#576d8e] min-w-0">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4 pb-2 border-b border-gray-100">
                <h3 className="text-[#0c264d] font-bold text-base">
                  Autism Service Dogs
                </h3>
                <span className="bg-[#576d8e] text-white text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                  Task-Trained Partner
                </span>
              </div>
              <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2.5 leading-relaxed">
                <li>
                  <strong className="text-[#0c264d]">Primary Role:</strong> Individually trained to perform specific disability-related tasks for one autistic person—such as deep pressure therapy, interruption of distress, crowd buffering, or safety anchoring.
                </li>
                <li>
                  <strong className="text-[#0c264d]">Training Intensity:</strong> Intensive specialized task training and public-access socialization (often 18–24 months through accredited organizations or rigorous specialized coaching).
                </li>
                <li>
                  <strong className="text-[#0c264d]">Public Access:</strong> Protected for public access in stores, restaurants, and transit under U.S. ADA rules (school attendance policies for pediatric placements may require IEP/504 coordination around handling).
                </li>
                <li>
                  <strong className="text-[#0c264d]">Daily Commitment:</strong> Full-time family member requiring daily exercise, grooming, veterinary care, and ongoing handler reinforcement.
                </li>
              </ul>
            </div>

            {/* Right Column: Therapy Animals */}
            <div className="p-6 border-t-4 border-[#ffd166] min-w-0">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4 pb-2 border-b border-gray-100">
                <h3 className="text-[#0c264d] font-bold text-base">
                  Therapy Animals (Dogs &amp; Horses)
                </h3>
                <span className="bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                  Session Support
                </span>
              </div>
              <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2.5 leading-relaxed">
                <li>
                  <strong className="text-[#0c264d]">Primary Role:</strong> Partner with a clinician, instructor, or trained handler to support multiple clients during scheduled therapy, school, barn, or healthcare visits.
                </li>
                <li>
                  <strong className="text-[#0c264d]">Training Intensity:</strong> Screened for calm temperament, obedience, and comfort around diverse sensory environments, medical equipment, and unfamiliar people.
                </li>
                <li>
                  <strong className="text-[#0c264d]">Public Access:</strong> Granted access strictly by invitation to participating clinics, schools, hospitals, or riding centers—not general ADA public-access rights.
                </li>
                <li>
                  <strong className="text-[#0c264d]">Daily Commitment:</strong> Owned and cared for by the provider, handler, or accredited riding center rather than the autistic individual&apos;s household.
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bare Open High-Contrast Icon Callout — Emotional Support Animals (ESAs) & Companion Pets */}
        <div className="max-w-5xl mx-auto bg-white p-5 rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
          <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#576d8e]"></div>
          <div className="pl-2 flex flex-col sm:flex-row items-start gap-4">
            <Home
              className="w-6 h-6 text-[#576d8e] shrink-0 mt-0.5"
              color="#576d8e"
              strokeWidth={2.25}
            />
            <div className="flex-1">
              <h3 className="text-[#0c264d] font-bold text-base mb-1">
                Where Emotional Support Animals (ESAs) &amp; Family Pets Fit In
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed">
                Emotional support animals—such as dogs, cats, or other comforting household companions—provide steady companionship and emotional comfort at home without specialized task training. While ESAs do not carry ADA public-access rights in stores or restaurants, they may qualify for housing accommodations under fair housing laws with documentation from a licensed healthcare professional, and many autistic people find deep sensory comfort and routine from well-matched companion pets without the waitlists or expense of a service dog placement.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION 5: VETTING PROGRAMS, SENSORY SAFETY & ANIMAL WELFARE (Slate Outer Card — Architectural Bento)
      ========================================== */}
      <section className="bg-[#576d8e]/15 border-2 border-[#576d8e] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Vetting Programs, Sensory Safety &amp; Animal Welfare
        </h2>

        <ImageWithFallback
          src="/images/autism/autism-support-animal-vetting-safety.webp"
          alt="Illustration of a calm meet-and-greet check-in between a family, handler, and accredited support animal program"
          className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#576d8e]"
        />

        <p className="text-sm text-slate-700 leading-relaxed text-center mb-6 max-w-3xl mx-auto">
          Because service dog placements and equine programs vary significantly in waitlists, cost, training standards, and sensory environment, careful vetting protects both the autistic person and the working animal.
        </p>

        <div className="max-w-5xl mx-auto space-y-4">
          {/* High-Contrast Slate Spotlight Band */}
          <div className="bg-[#576d8e] text-white rounded-xl px-5 py-3.5 shadow-sm flex flex-wrap items-center justify-between gap-3">
            <h3 className="font-bold text-base text-white">
              Evaluating Animal-Assisted &amp; Service Dog Programs
            </h3>
            <span className="bg-[#ffd166] text-[#0c264d] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
              Family Checklist
            </span>
          </div>

          {/* Architectural Bento 2-Column Tiles with #f4f4f4 Header Drawers */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Tile 1: Credentials & Accreditation */}
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex flex-col">
              <div className="bg-[#f4f4f4] px-5 py-3 border-b border-gray-200 flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs uppercase tracking-wider font-bold text-[#0c264d]">
                  Accreditation
                </span>
                <span className="bg-[#576d8e] text-white text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                  Verify First
                </span>
              </div>
              <div className="p-5 flex-1">
                <h3 className="text-[#0c264d] font-bold text-base mb-2">
                  Credentials &amp; Standards to Look For
                </h3>
                <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed">
                  <li>
                    <strong className="text-[#0c264d]">Service Dogs:</strong> Programs accredited by Assistance Dogs International (ADI) or established nonprofits with transparent task training, team placement, and lifetime follow-up support
                  </li>
                  <li>
                    <strong className="text-[#0c264d]">Equine Programs:</strong> Licensed PT, OT, or SLP with hippotherapy training for clinical care, or PATH Intl. accredited centers for therapeutic riding
                  </li>
                  <li>
                    <strong className="text-[#0c264d]">Therapy Dogs:</strong> Certified handler-animal teams screened for calm temperament, hygiene, and scheduled animal-welfare rest breaks
                  </li>
                </ul>
              </div>
            </div>

            {/* Tile 2: Sensory & Physical Precautions */}
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex flex-col">
              <div className="bg-[#f4f4f4] px-5 py-3 border-b border-gray-200 flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs uppercase tracking-wider font-bold text-[#0c264d]">
                  Sensory Fit
                </span>
                <span className="bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                  Safety
                </span>
              </div>
              <div className="p-5 flex-1">
                <h3 className="text-[#0c264d] font-bold text-base mb-2">
                  Sensory &amp; Physical Precautions
                </h3>
                <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed">
                  <li>Check pet dander allergies, barn dust, hay odors, fur textures, barking, or wet-nose licking sensitivities before committing</li>
                  <li>For service dogs, discuss tethering protocols carefully—direct child-to-dog tethering carries pull risks if a dog startles</li>
                  <li>For mounted equine work, verify ASTM/SEI helmet standards, trained sidewalkers, and medical clearance when joint hypermobility or seizures are present</li>
                </ul>
              </div>
            </div>

            {/* Tile 3: Questions to Ask */}
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex flex-col">
              <div className="bg-[#f4f4f4] px-5 py-3 border-b border-gray-200 flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs uppercase tracking-wider font-bold text-[#0c264d]">
                  Ask First
                </span>
                <span className="bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                  Vetting
                </span>
              </div>
              <div className="p-5 flex-1">
                <h3 className="text-[#0c264d] font-bold text-base mb-2">
                  Questions to Ask a Program
                </h3>
                <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed">
                  <li>What are the realistic waitlist timeline, placement fees, fundraising expectations, and ongoing veterinary/care costs?</li>
                  <li>For pediatric service dogs, how do you support bonding directly with the child alongside the parent handler, and how do you help navigate school access?</li>
                  <li>Can we schedule a quiet, low-demand visit first to see how the autistic person responds to the animal and setting?</li>
                </ul>
              </div>
            </div>

            {/* Tile 4: Red Flags & Animal Welfare */}
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex flex-col">
              <div className="bg-[#f4f4f4] px-5 py-3 border-b border-gray-200 flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs uppercase tracking-wider font-bold text-[#0c264d]">
                  Watch Carefully
                </span>
                <span className="bg-[#576d8e] text-white text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                  Red Flags
                </span>
              </div>
              <div className="p-5 flex-1">
                <h3 className="text-[#0c264d] font-bold text-base mb-2">
                  Warning Signs &amp; Animal Welfare
                </h3>
                <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed">
                  <li>Forcing a fearful person to touch, pet, or mount an animal—or marketing miracle claims that animal therapy cures autism</li>
                  <li>Online &ldquo;instant certification&rdquo; registries selling service dog IDs or vests without real task training (there is no official U.S. government registry)</li>
                  <li>Programs that ignore animal stress signals, skip decompression breaks, or place high-energy puppies without structured adult follow-up</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Full-Width Foundation Tile — Clean Rounded-Square Gold Badge (Explicit Navy Icon + Framing) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
            <div className="w-10 h-10 rounded-lg bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 flex items-center justify-center shrink-0 shadow-sm mt-0.5">
              <Sparkles className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
            </div>
            <div className="pr-2 flex-1">
              <h3 className="text-[#0c264d] font-bold text-base mb-1">
                Animal Partnerships Across the Lifespan
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed">
                Animal supports are not limited to early childhood. Autistic teens and adults also partner with service dogs as independent primary handlers—using deep pressure, crowd buffering, and alert tasks in college, workplaces, and community travel—or turn to equine-assisted mental health programs to recover from burnout and reconnect with calm nervous-system regulation.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* --- BOTTOM BACK BUTTON --- */}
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

      {/* ===== REFERENCES SECTION ===== */}
      <div className="clear-both mt-16 font-spartan">
        <h3 className="font-bold mb-5 text-xl text-[#0c264d]">References</h3>

        {/* CITED STUDIES: GREEN */}
        <div className="mb-6">
          <h4 className="text-sm uppercase tracking-wider text-[#10b981] font-bold mb-3 border-b border-[#10b981] border-opacity-20 pb-1">
            Cited Studies &amp; Statistics
          </h4>
          <div className="text-xs space-y-3 text-slate-600 leading-relaxed" style={{ textIndent: 0 }}>
            <p>
              1. Viau, R., et al. (2010). Effect of service dogs on salivary cortisol secretion in autistic children. <i>Psychoneuroendocrinology</i>.
            </p>
            <p>
              2. Gabriels, R. L., et al. (2015). Randomized Controlled Trial of Therapeutic Horseback Riding in Children and Adolescents With Autism Spectrum Disorder. <i>Journal of the American Academy of Child &amp; Adolescent Psychiatry</i>.
            </p>
            <p>
              3. Purdue University &amp; University of Arizona Research Team. (2023–2024). Qualitative and longitudinal studies on autism service dog integration, family dynamics, and community outings. <i>PLOS ONE</i>.
            </p>
            <p>
              4. Canine Companions Waitlist Comparison Study. (2024). Controlled study of autism service dogs, child sleep habits, and caregiver outcomes. <i>Frontiers in Psychiatry</i>.
            </p>
            <p>
              5. Mixed-Methods Systematic Review of Assistance Dogs for Autism. (2025). Quantitative and qualitative synthesis of assistance dog outcomes across 27 studies. <i>Neuroscience &amp; Biobehavioral Reviews</i>.
            </p>
          </div>
        </div>

        {/* BACKGROUND SOURCES: CYAN */}
        <div>
          <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
            Background Sources
          </h4>
          <ul className="list-none text-xs space-y-3 text-slate-600 leading-relaxed p-0 m-0" style={{ textIndent: 0 }}>
            <li>Assistance Dogs International (ADI). <i>Minimum Standards and Ethics for Assistance Dog Organizations</i>.</li>
            <li>Canine Companions. <i>Autism Service Dog Placement Case Profiles</i>.</li>
            <li>Professional Association of Therapeutic Horsemanship International (PATH Intl.). <i>Equine-Assisted Services Terminology and Standards</i>.</li>
            <li>U.S. Department of Justice Civil Rights Division. <i>Frequently Asked Questions about Service Animals and the ADA</i>.</li>
          </ul>
        </div>
      </div>
    </article>
  );
}