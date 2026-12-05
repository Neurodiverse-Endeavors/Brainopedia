import { ImageWithFallback } from '../../../figma/ImageWithFallback';
import {
  Music,
  Palette,
  Activity,
  HeartHandshake,
  Users,
  Sparkles,
} from 'lucide-react';

interface AutismExpressiveArtsProps {
  setCurrentArticle?: (article: string) => void;
}

const expressiveModalities = [
  {
    name: 'Music Therapy',
    tag: 'Rhythm-Led',
    subtitle: 'Board-Certified Improvisational & Relational Music Support',
    citation: '1',
    stripe: 'bg-[#0A9DC4]',
    tagClass: 'bg-[#0A9DC4] text-white',
    summary:
      'Led by a board-certified music therapist (MT-BC), music therapy uses rhythm, melody, singing, and collaborative instrument play to foster shared attention, emotional expression, and sensory regulation. A 2022 Cochrane systematic review found that music therapy likely improves global outcomes, social interaction, and quality of life for autistic people with no reported adverse effects.',
    highlights: [
      'Provides predictable rhythmic structure that can calm sensory overload and support motor timing',
      'Invites back-and-forth musical dialogue without requiring spoken words or eye contact',
      'Adapts seamlessly for nonspeaking individuals, AAC users, and people with intense auditory sensitivity',
    ],
  },
  {
    name: 'Art Therapy',
    tag: 'Visual-Tactile',
    subtitle: 'Credentialed Visual Expression & Sensory Exploration',
    citation: '2',
    stripe: 'bg-[#ffd166]',
    tagClass: 'bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25',
    summary:
      'Credentialed art therapists (ATR / ATR-BC) use drawing, clay, collage, painting, and digital or mixed media to help individuals externalize complex feelings, process sensory stress, and strengthen self-image. Clinical reviews indicate that open-ended art-making can support emotional flexibility, self-regulation, and non-verbal communication when materials match the person’s tactile comfort.',
    highlights: [
      'Allows processing of anxiety, burnout, or trauma without the demand of real-time verbal conversation',
      'Respects tactile boundaries by offering clean, low-mess tools alongside messier sensory media',
      'Honors repetitive patterns, detailed world-building, and special interests as authentic artistic voice',
    ],
  },
  {
    name: 'Drama & Movement Therapy',
    tag: 'Embodied Play',
    subtitle: 'Creative Role-Play, Dance & Somatic Expression',
    stripe: 'bg-[#0A9DC4]',
    tagClass: 'bg-[#0A9DC4] text-white',
    summary:
      'Registered drama therapists (RDT) and dance/movement therapists use storytelling, puppetry, improv, and expressive movement to explore emotions, personal boundaries, and perspective-taking in a low-stakes creative space. Rather than rehearsing rigid neurotypical scripts, affirming sessions build body confidence, self-advocacy, and joyful shared imagination.',
    highlights: [
      'Supports proprioceptive and vestibular regulation through purposeful movement and rhythm',
      'Uses character play and story metaphors to explore tricky real-world situations safely',
      'Validates scripting, echolalia, and dramatic re-enactment as natural creative strengths',
    ],
  },
  {
    name: 'Equine & Animal-Assisted Therapy',
    tag: 'Co-Regulation',
    subtitle: 'Hippotherapy, Therapeutic Riding & Therapy Animals',
    citation: '3',
    stripe: 'bg-[#ffd166]',
    tagClass: 'bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25',
    summary:
      'Equine-assisted services span clinical hippotherapy—where licensed PTs, OTs, or SLPs use the three-dimensional rhythmic movement of a horse to support core strength, balance, and regulation—and therapeutic horseback riding (THR) led by certified instructors. A large randomized controlled trial of THR in autistic youth reported meaningful gains in self-regulation, social communication, and vocabulary compared to barn-activity controls; trained therapy dogs can also provide calm, non-judgmental co-regulation.',
    highlights: [
      'Delivers steady, rhythmic vestibular and proprioceptive input that many nervous systems find grounding',
      'Builds clear, honest nonverbal communication since animals respond directly to calm body language',
      'Encourages executive planning, grooming routines, and gentle confidence in outdoor settings',
    ],
  },
];

export function AutismExpressiveArts({
  setCurrentArticle,
}: AutismExpressiveArtsProps) {
  return (
    <article className="space-y-8 text-[#0c264d] font-spartan max-w-full w-full min-w-0">
      {/* ===== PAGE HEADER ===== */}
      <div className="pb-6 border-b-4 border-[#0c264d] mb-10 mt-6 flex flex-col md:flex-row md:items-start justify-between gap-6">
        <h1 className="text-3xl font-normal text-[#0c264d]">
          Expressive Arts &amp; Animal-Assisted Therapies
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
          SECTION 1: OVERVIEW & CORE BENEFITS (Dark Cyan Outer Card — Wide Horizontal Blocks)
      ========================================== */}
      <section className="bg-[#0A9DC4]/15 border-2 border-[#0A9DC4] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          What Are Expressive Arts &amp; Animal-Assisted Therapies?
        </h2>

        <ImageWithFallback
          src="/images/autism/autism-support-expressive-arts-overview.webp"
          alt="Warm editorial illustration representing music, visual art, movement, and calm animal connection"
          className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#0A9DC4]"
        />

        <p className="text-sm text-slate-700 leading-relaxed text-center mb-8 max-w-3xl mx-auto">
          Music therapy, art therapy, drama therapy, and animal-assisted interventions such as equine therapy (hippotherapy) offer non-verbal pathways for emotional expression, motor regulation, and joyful connection.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1, 3</sup> These modalities are often especially supportive for minimally speaking or nonspeaking individuals, or anyone who processes feelings more comfortably through rhythm, movement, creativity, or interaction with animals than through talk-heavy sessions.
        </p>

        {/* Wide Horizontal Feature Blocks — Alternating Dark Cyan & Gold Smaller Double-Ring Badges */}
        <div className="max-w-5xl mx-auto space-y-4">
          {/* Pillar 1: Standard Badge (Dark Cyan + Gold) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
            <div className="w-10 h-10 rounded-full bg-[#0A9DC4] text-white flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166] mt-0.5">
              <Music className="w-5 h-5 text-white" color="#ffffff" strokeWidth={2.25} />
            </div>
            <div className="pr-2 flex-1">
              <h3 className="text-[#0c264d] font-bold text-base mb-1">
                Non-Verbal Expression Without Talk-Therapy Fatigue
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed">
                Putting intense emotions into real-time spoken words can feel exhausting or inaccessible—especially during stress or alexithymia. Creative and animal-assisted modalities bypass heavy verbal demands so individuals can communicate through sound, color, posture, and shared rhythm.
              </p>
            </div>
          </div>

          {/* Pillar 2: Inverted Twin Badge (Gold + Dark Cyan) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
            <div className="w-10 h-10 rounded-full bg-[#ffd166] text-[#0c264d] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0A9DC4] mt-0.5">
              <Activity className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
            </div>
            <div className="pr-2 flex-1">
              <h3 className="text-[#0c264d] font-bold text-base mb-1">
                Sensory &amp; Motor Nervous-System Regulation
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed">
                Drumming, brushing clay, moving to a steady beat, or feeling the rhythmic walk of a horse offers rich proprioceptive, tactile, and vestibular input. Used thoughtfully, these sensory channels help settle autonomic arousal and improve motor coordination naturally.
              </p>
            </div>
          </div>

          {/* Pillar 3: Standard Badge (Dark Cyan + Gold) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
            <div className="w-10 h-10 rounded-full bg-[#0A9DC4] text-white flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166] mt-0.5">
              <HeartHandshake className="w-5 h-5 text-white" color="#ffffff" strokeWidth={2.25} />
            </div>
            <div className="pr-2 flex-1">
              <h3 className="text-[#0c264d] font-bold text-base mb-1">
                Low-Pressure Relational Safety
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed">
                Focusing together on an instrument, a canvas, or an animal takes the social spotlight off direct face-to-face performance. This side-by-side connection lowers masking pressure and creates space for genuine trust and co-regulation.
              </p>
            </div>
          </div>

          {/* Pillar 4: Inverted Twin Badge (Gold + Dark Cyan) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
            <div className="w-10 h-10 rounded-full bg-[#ffd166] text-[#0c264d] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0A9DC4] mt-0.5">
              <Palette className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
            </div>
            <div className="pr-2 flex-1">
              <h3 className="text-[#0c264d] font-bold text-base mb-1">
                Centering Joy, Agency &amp; Identity
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed">
                Many autistic children and adults spend years in deficit-focused appointments. Expressive arts and animal partnerships honor curiosity, special interests, and personal agency—reminding individuals that support can feel genuinely restorative and fun.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION 2: CORE MODALITIES (Gold Outer Card — Icon-Free Split-Rail Dossier)
      ========================================== */}
      <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Core Expressive &amp; Animal-Assisted Modalities
        </h2>

        <ImageWithFallback
          src="/images/autism/autism-support-expressive-arts-modalities.webp"
          alt="Illustration showing four expressive modalities: music, art, movement, and equine-assisted therapy"
          className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#ffd166]"
        />

        <p className="text-sm text-slate-700 leading-relaxed text-center mb-8 max-w-3xl mx-auto">
          Each modality engages different sensory systems and creative strengths. Individuals do not need prior artistic skill, musical training, or horse experience to benefit—sessions are shaped around comfort, curiosity, and personal goals.
        </p>

        {/* Icon-Free Split-Rail Dossier (4 / 8 Layout — Concise Non-Overflowing Pills) */}
        <div className="max-w-5xl mx-auto space-y-4">
          {expressiveModalities.map((modality) => (
            <div
              key={modality.name}
              className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-gray-200"
            >
              <div className={`absolute left-0 top-0 bottom-0 w-1.5 ${modality.stripe}`}></div>
              <div className="lg:col-span-4 min-w-0 bg-[#f4f4f4]/70 p-5 pl-6 flex flex-col justify-center gap-2">
                <span
                  className={`${modality.tagClass} text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0 self-start`}
                >
                  {modality.tag}
                </span>
                <h3 className="text-[#0c264d] font-bold text-base">
                  {modality.name}
                  {modality.citation && (
                    <sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">
                      {modality.citation}
                    </sup>
                  )}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">{modality.subtitle}</p>
              </div>
              <div className="lg:col-span-8 min-w-0 p-5 space-y-3">
                <p className="text-sm text-slate-700 leading-relaxed">{modality.summary}</p>
                <ul className="list-disc ml-5 text-xs text-slate-700 space-y-1.5 leading-relaxed">
                  {modality.highlights.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ==========================================
          SECTION 3: CLINICAL THERAPY VS. ADAPTIVE RECREATION (Dark Cyan Outer Card — Broadsheet Monograph)
      ========================================== */}
      <section className="bg-[#0A9DC4]/15 border-2 border-[#0A9DC4] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Clinical Therapy vs. Adaptive Community Programs
        </h2>

        <ImageWithFallback
          src="/images/autism/autism-support-expressive-arts-regulation.webp"
          alt="Balanced comparison graphic contrasting clinical expressive therapy with adaptive community recreation"
          className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#0A9DC4]"
        />

        <p className="text-sm text-slate-700 leading-relaxed text-center mb-8 max-w-3xl mx-auto">
          Both clinical expressive therapies and inclusive community classes can enrich an autistic person&apos;s life, but they serve different purposes and carry different credentials, goals, and funding pathways.
        </p>

        {/* Broadsheet Monograph 2-Column Comparison Ledger */}
        <div className="max-w-5xl mx-auto bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden mb-5">
          <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-gray-200">
            {/* Left Column: Clinical Expressive & Animal-Assisted Therapy */}
            <div className="p-6 border-t-4 border-[#0A9DC4] min-w-0">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4 pb-2 border-b border-gray-100">
                <h3 className="text-[#0c264d] font-bold text-base">
                  Clinical Therapy Sessions
                </h3>
                <span className="bg-[#0A9DC4] text-white text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                  Credentialed Care
                </span>
              </div>
              <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2.5 leading-relaxed">
                <li>
                  <strong className="text-[#0c264d]">Who Leads:</strong> Board-certified or licensed clinicians—such as MT-BC music therapists, ATR-BC art therapists, RDT drama therapists, or licensed OTs, PTs, and SLPs trained in hippotherapy.
                </li>
                <li>
                  <strong className="text-[#0c264d]">Primary Focus:</strong> Individualized therapeutic goals—such as emotional co-regulation, sensory integration, motor planning, trauma processing, or multimodal communication.
                </li>
                <li>
                  <strong className="text-[#0c264d]">Outcome:</strong> Focuses on the internal process and relationship rather than producing a polished painting, concert recital, or riding trophy.
                </li>
                <li>
                  <strong className="text-[#0c264d]">Funding &amp; Access:</strong> Depending on region and plan, may qualify under mental health benefits, OT/PT/SLP billing (for hippotherapy), Medicaid waivers, or IEP related services.
                </li>
              </ul>
            </div>

            {/* Right Column: Adaptive Lessons & Recreation */}
            <div className="p-6 border-t-4 border-[#ffd166] min-w-0">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4 pb-2 border-b border-gray-100">
                <h3 className="text-[#0c264d] font-bold text-base">
                  Adaptive Lessons &amp; Recreation
                </h3>
                <span className="bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                  Community Joy
                </span>
              </div>
              <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2.5 leading-relaxed">
                <li>
                  <strong className="text-[#0c264d]">Who Leads:</strong> Adaptive music or art educators, community studio mentors, and PATH Intl. certified therapeutic riding instructors.
                </li>
                <li>
                  <strong className="text-[#0c264d]">Primary Focus:</strong> Skill enjoyment, horsemanship, creative hobbies, peer belonging, and recreational confidence in welcoming community spaces.
                </li>
                <li>
                  <strong className="text-[#0c264d]">Outcome:</strong> Builds lifelong passions, identity, and joyful leisure—without turning every enjoyable activity into a clinical treatment goal.
                </li>
                <li>
                  <strong className="text-[#0c264d]">Funding &amp; Access:</strong> Typically paid privately, via community scholarships, nonprofit riding centers, or state developmental disability recreation funds.
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bare Open High-Contrast Icon Callout — Accessibility for Nonspeaking & High-Support-Needs Individuals */}
        <div className="max-w-5xl mx-auto bg-white p-5 rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
          <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
          <div className="pl-2 flex flex-col sm:flex-row items-start gap-4">
            <Users
              className="w-6 h-6 text-[#0A9DC4] shrink-0 mt-0.5"
              color="#0A9DC4"
              strokeWidth={2.25}
            />
            <div className="flex-1">
              <h3 className="text-[#0c264d] font-bold text-base mb-1">
                Supporting Nonspeaking &amp; High-Support-Needs Individuals
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed">
                Expressive arts and equine therapies are uniquely inclusive across support levels because participation never hinges on spoken language or sitting still at a table. Affirming practitioners welcome AAC devices right into the music room, studio, or barn, build clear visual transitions for safety around animals, and tailor sensory volume, lighting, and physical assistance so individuals with Level 2 or Level 3 support needs can engage with dignity.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION 4: FINDING AFFIRMING PRACTITIONERS (Gold Outer Card — Architectural Bento)
      ========================================== */}
      <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Finding Affirming Practitioners &amp; Sensory Safety
        </h2>

        <ImageWithFallback
          src="/images/autism/autism-support-expressive-arts-provider.webp"
          alt="Illustration of a welcoming creative studio and calm sensory-friendly check-in with a practitioner"
          className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#ffd166]"
        />

        <p className="text-sm text-slate-700 leading-relaxed text-center mb-6 max-w-3xl mx-auto">
          Because creative and animal-assisted services vary widely in training and sensory environment, checking credentials, safety standards, and neurodiversity alignment upfront helps ensure a genuinely restorative fit.
        </p>

        <div className="max-w-5xl mx-auto space-y-4">
          {/* High-Contrast Dark Cyan Spotlight Band */}
          <div className="bg-[#0A9DC4] text-white rounded-xl px-5 py-3.5 shadow-sm flex flex-wrap items-center justify-between gap-3">
            <h3 className="font-bold text-base text-white">
              Vetting Expressive &amp; Animal-Assisted Programs
            </h3>
            <span className="bg-[#ffd166] text-[#0c264d] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
              Family Checklist
            </span>
          </div>

          {/* Architectural Bento 2-Column Tiles with #f4f4f4 Header Drawers */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Tile 1 */}
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex flex-col">
              <div className="bg-[#f4f4f4] px-5 py-3 border-b border-gray-200 flex items-center justify-between gap-2">
                <span className="text-xs uppercase tracking-wider font-bold text-[#0c264d]">
                  Credentials
                </span>
                <span className="bg-[#0A9DC4] text-white text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                  Verify First
                </span>
              </div>
              <div className="p-5 flex-1">
                <h3 className="text-[#0c264d] font-bold text-base mb-2">
                  Training &amp; Licensing to Look For
                </h3>
                <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed">
                  <li><strong className="text-[#0c264d]">Music &amp; Art:</strong> MT-BC (Board-Certified Music Therapist), ATR / ATR-BC (Art Therapist), or RDT (Registered Drama Therapist)</li>
                  <li><strong className="text-[#0c264d]">Equine Programs:</strong> Licensed PT, OT, or SLP with hippotherapy training for clinical care, or PATH Intl. accredited centers for therapeutic riding</li>
                  <li><strong className="text-[#0c264d]">Therapy Dogs:</strong> Certified handler-animal teams screened for calm temperament, hygiene, and animal-welfare rest breaks</li>
                </ul>
              </div>
            </div>

            {/* Tile 2 */}
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex flex-col">
              <div className="bg-[#f4f4f4] px-5 py-3 border-b border-gray-200 flex items-center justify-between gap-2">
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
                  <li>Check allergies, dust, hay odors, loud instruments, or strong art-supply scents before committing to a space</li>
                  <li>Confirm availability of quiet retreat corners, ear protection, and dry or brush-based art alternatives if wet textures cause distress</li>
                  <li>For mounted equine work, verify ASTM/SEI helmet standards, trained sidewalkers, and medical clearance when joint hypermobility or seizures are present</li>
                </ul>
              </div>
            </div>

            {/* Tile 3 */}
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex flex-col">
              <div className="bg-[#f4f4f4] px-5 py-3 border-b border-gray-200 flex items-center justify-between gap-2">
                <span className="text-xs uppercase tracking-wider font-bold text-[#0c264d]">
                  Ask First
                </span>
                <span className="bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                  Vetting
                </span>
              </div>
              <div className="p-5 flex-1">
                <h3 className="text-[#0c264d] font-bold text-base mb-2">
                  Questions to Ask a Practitioner
                </h3>
                <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed">
                  <li>How do you adapt sessions if my child—or I—feel overwhelmed by a sound, texture, or animal interaction?</li>
                  <li>Can we tour the studio or barn quietly before the first session to make the space predictable?</li>
                  <li>How do you incorporate AAC devices, special interests, and personal boundaries into creative goals?</li>
                </ul>
              </div>
            </div>

            {/* Tile 4 */}
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex flex-col">
              <div className="bg-[#f4f4f4] px-5 py-3 border-b border-gray-200 flex items-center justify-between gap-2">
                <span className="text-xs uppercase tracking-wider font-bold text-[#0c264d]">
                  Watch Carefully
                </span>
                <span className="bg-[#0A9DC4] text-white text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                  Red Flags
                </span>
              </div>
              <div className="p-5 flex-1">
                <h3 className="text-[#0c264d] font-bold text-base mb-2">
                  Warning Signs to Avoid
                </h3>
                <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed">
                  <li>Forcing a fearful person to touch an animal, handle aversive textures, or perform on cue to earn breaks</li>
                  <li>Marketing unproven &ldquo;sound cures&rdquo; or miracle animal therapies claiming to recover or cure autism</li>
                  <li>Over-interpreting repetitive art motifs or music preferences as pathology rather than meaningful expression</li>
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
                Creative &amp; Animal Supports Across the Lifespan
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed">
                Expressive modalities are not just for young children. Autistic teens and adults frequently turn to music therapy, art therapy, or equine-assisted mental health support to decompress from workplace masking, reconnect with body cues after autistic burnout, and explore identity in spaces where creativity is valued for its own sake.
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
            <p>1. Geretsegger, M., Fusar-Poli, L., Elefant, C., et al. (2022). Music therapy for autistic people. <i>Cochrane Database of Systematic Reviews</i>, 5, CD004381.</p>
            <p>2. Schweizer, C., Knorth, E. J., &amp; Spreen, M. (2014). Art therapy with children with Autism Spectrum Disorders: A review of clinical case descriptions on &apos;what works&apos;. <i>The Arts in Psychotherapy</i>, 41, 577–593.</p>
            <p>3. Gabriels, R. L., et al. (2015). Randomized Controlled Trial of Therapeutic Horseback Riding in Children and Adolescents With Autism Spectrum Disorder. <i>Journal of the American Academy of Child &amp; Adolescent Psychiatry</i>, 54(7), 541–549.</p>
          </div>
        </div>

        {/* BACKGROUND SOURCES: CYAN */}
        <div>
          <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
            Background Sources
          </h4>
          <ul className="list-none text-xs space-y-3 text-slate-600 leading-relaxed p-0 m-0" style={{ textIndent: 0 }}>
            <li>American Music Therapy Association (AMTA). <i>Music Therapy and Autism Spectrum Disorder Fact Sheet</i>.</li>
            <li>American Art Therapy Association (AATA). <i>Art Therapy Practice and Credentialing Overview</i>.</li>
            <li>Professional Association of Therapeutic Horsemanship International (PATH Intl.). <i>Equine-Assisted Services Terminology and Standards</i>.</li>
            <li>Autistic Self Advocacy Network (ASAN). <i>Navigating Healthcare and Therapy Options</i>.</li>
          </ul>
        </div>
      </div>
    </article>
  );
}