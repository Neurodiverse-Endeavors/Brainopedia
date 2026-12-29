import {
  BedDouble,
  HeartHandshake,
  Microscope,
  Moon,
  Sparkles,
  Stethoscope,
  Sun,
} from 'lucide-react';
import { ImageWithFallback } from '../../../figma/ImageWithFallback';
import { YouTubeVideoCard } from '../../../YouTubeVideoCard';

interface SleepContentProps {
  setCurrentArticle?: (article: string) => void;
}

export function SleepContent({ setCurrentArticle }: SleepContentProps) {
  return (
    <div className="space-y-8 animate-fadeIn w-full max-w-full min-w-0 font-spartan">
      {/* ==========================================
          SECTION 1: WHY SLEEP IS DIFFERENT IN AUTISM (Gold #ffd166 + Navy #0c264d)
          Treatment: Centered w-96 Graphic + 2-Column Split Dossier + Style A Video Card
      ========================================== */}
      <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
        <p className="text-xs uppercase tracking-wider text-[#0c264d] font-bold text-center mb-1">
          Neurobiology Across the Lifespan
        </p>
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Why Sleep Works Differently in Autism
        </h2>

        <ImageWithFallback
          src="/images/autism/autism-support-sleep-circadian-rhythm.webp"
          alt="Calm nighttime circadian rhythm diagram connecting melatonin timing, sensory calm, and restorative sleep"
          className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#ffd166] bg-white"
        />

        <p className="text-sm text-slate-700 leading-relaxed text-left max-w-3xl mx-auto mb-6">
          Sleep difficulties are among the most common—and most draining—health challenges reported by autistic people and their families. Research estimates that roughly 40% to 80% of autistic children experience persistent sleep disruption,<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup> and systematic reviews confirm that longer sleep-onset times, lower sleep efficiency, and lighter sleep frequently continue into adulthood.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">7</sup> Understanding the biological and sensory roots of autistic sleep replaces bedtime blame with practical, compassionate support.
        </p>

        {/* 2-Column Split Dossier with Matched Full-Width Header Bars */}
        <div className="max-w-5xl mx-auto bg-white rounded-xl border border-[#0c264d]/20 shadow-sm overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-[#0c264d]/15">
            <div className="bg-white flex flex-col">
              <div className="bg-[#0c264d] text-[#ffd166] px-5 py-2.5 min-h-[46px] md:h-12 flex items-center">
                <span className="block text-xs sm:text-[13px] uppercase tracking-wider font-bold leading-tight">
                  Circadian Rhythms &amp; Melatonin Biology
                </span>
              </div>
              <div className="p-6 space-y-3 flex-1">
                <h3 className="text-[#0c264d] font-bold text-lg">
                  A Shifted Internal Body Clock
                </h3>
                <p className="text-sm text-slate-700 leading-relaxed text-left">
                  Studies have repeatedly documented atypical nighttime melatonin production and shifted circadian rhythms in many autistic individuals, meaning the brain&apos;s natural &ldquo;time to sleep&rdquo; chemical cue may rise later, peak lower, or stay flatter overnight.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup>
                </p>
                <p className="text-sm text-slate-700 leading-relaxed text-left">
                  When the body clock runs late, going to bed at a conventional hour feels physically identical to trying to sleep in the middle of the afternoon—making sleep-onset insomnia and early-morning exhaustion biological rather than stubborn.
                </p>
              </div>
            </div>

            <div className="bg-white flex flex-col">
              <div className="bg-[#ffd166] text-[#0c264d] border-b border-[#0c264d]/15 px-5 py-2.5 min-h-[46px] md:h-12 flex items-center">
                <span className="block text-xs sm:text-[13px] uppercase tracking-wider font-bold leading-tight">
                  Nervous-System Arousal &amp; Sensory Processing
                </span>
              </div>
              <div className="p-6 space-y-3 flex-1">
                <h3 className="text-[#0c264d] font-bold text-lg">
                  Heightened Alertness at Bedtime
                </h3>
                <p className="text-sm text-slate-700 leading-relaxed text-left">
                  Falling asleep requires the nervous system to power down, yet autistic brains often stay alert to subtle sensory input—a humming appliance, streetlight through blinds, a scratchy seam, or a warm room—long after others have tuned those signals out.
                </p>
                <p className="text-sm text-slate-700 leading-relaxed text-left">
                  Transitions from engaging daytime interests to quiet darkness, combined with nighttime replay of social stress or sensory overload from masking all day, can keep physiological arousal high well into the night.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* V5.29 Style A: Framed Standard Video Explainer */}
<YouTubeVideoCard
          videoId="Q2a75v8wzgU"
          heading="Featured Video: The Connection Between Autism and Sleep"
          iframeTitle="The Connection Between Autism and Sleep"
          sourceLabel="The Transmitter"
          caption="A concise neuroscience overview from The Transmitter explaining what drives sleep disruption in autistic people, including how co-occurring anxiety and ADHD interfere with winding down."
          variant="light"
        />
      </section>

      {/* ==========================================
          SECTION 2: MEDICAL RULE-OUTS FIRST (Navy #0c264d + Gold #ffd166)
          Treatment: Strictly Icon-Free Split-Rail Dossier (4 / 8 Inline JSX Cards with w-1.5 Left 3D Stripes)
      ========================================== */}
      <section className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root">
        <p className="text-xs uppercase tracking-wider text-[#0c264d] font-bold text-center mb-1">
          First Clinical Step
        </p>
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Medical Rule-Outs First: What Often Looks Like &ldquo;Bedtime Resistance&rdquo;
        </h2>

        <p className="text-sm text-slate-700 leading-relaxed text-left max-w-3xl mx-auto mb-6">
          Before focusing solely on bedtime routines or sleep aids, the American Academy of Neurology (AAN) practice guideline recommends evaluating coexisting medical conditions and medications that physically interrupt sleep.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">8</sup> Catching these treatable root causes often unlocks better rest far faster than behavioral strategies alone:
        </p>

        {/* Icon-Free Split-Rail Dossier — Plain Inline Editable JSX Cards (Zero Inner Icons/Dots/Diamonds) */}
        <div className="max-w-5xl mx-auto space-y-4">
          {/* Card 1: RLS & Low Ferritin */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]" />
            <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-gray-200">
              <div className="lg:col-span-4 min-w-0 bg-[#f4f4f4]/70 p-5 pl-6 flex flex-col justify-center gap-2">
                <span className="bg-[#0c264d] text-[#ffd166] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded inline-block max-w-full leading-snug self-start">
                  Often Overlooked
                </span>
                <h3 className="text-[#0c264d] font-bold text-base">
                  Restless Legs Syndrome (RLS) &amp; Low Ferritin
                  <sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">6</sup>
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed text-left">
                  Leg Discomfort, Kicking &amp; Iron-Store Links
                </p>
              </div>
              <div className="lg:col-span-8 min-w-0 p-5 space-y-2.5 flex flex-col justify-center">
                <p className="text-sm text-slate-700 leading-relaxed text-left">
                  Restless legs syndrome causes an uncomfortable urge to move the legs at rest—especially in the evening—and frequently gets misread as behavioral &ldquo;bedtime stalling.&rdquo; In a pediatric sleep-clinic study of autistic children with chronic insomnia, 39% met criteria for RLS. Because brain iron helps regulate dopamine pathways involved in calm nighttime movement, low stored iron (ferritin) often overlaps with selective eating and restless sleep.
                </p>
                <p className="text-xs text-slate-700 leading-relaxed text-left pt-2 border-t border-gray-100">
                  <strong className="text-[#0c264d]">What to Discuss With Your Clinician:</strong>{' '}
                  Ask your clinician about checking serum ferritin (not just basic hemoglobin) when bedtime leg kicking, pacing, or restless tossing is present—especially alongside narrow food intake.
                </p>
              </div>
            </div>
          </div>

          {/* Card 2: Gastrointestinal Pain, Reflux & Constipation */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd166]" />
            <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-gray-200">
              <div className="lg:col-span-4 min-w-0 bg-[#f4f4f4]/70 p-5 pl-6 flex flex-col justify-center gap-2">
                <span className="bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded inline-block max-w-full leading-snug self-start">
                  Hidden Discomfort
                </span>
                <h3 className="text-[#0c264d] font-bold text-base">
                  Gastrointestinal Pain, Reflux &amp; Constipation
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed text-left">
                  Nighttime Waking Driven by Physical Belly Pain
                </p>
              </div>
              <div className="lg:col-span-8 min-w-0 p-5 space-y-2.5 flex flex-col justify-center">
                <p className="text-sm text-slate-700 leading-relaxed text-left">
                  Lying flat at bedtime makes acid reflux (GERD) and trapped-stool pressure feel noticeably worse. Autistic children and adults who experience chronic constipation, reflux, or food-pipe inflammation often wake abruptly 1 to 3 hours after falling asleep, arch their backs, or stay awake crying or pacing without being able to name stomach pain.
                </p>
                <p className="text-xs text-slate-700 leading-relaxed text-left pt-2 border-t border-gray-100">
                  <strong className="text-[#0c264d]">What to Discuss With Your Clinician:</strong>{' '}
                  Track stool frequency, throat clearing, and nighttime waking patterns for a week and discuss medical GI screening with a pediatrician or gastroenterologist before assuming waking is purely behavioral.
                </p>
              </div>
            </div>
          </div>

          {/* Card 3: Sleep-Disordered Breathing & Sleep Apnea */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]" />
            <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-gray-200">
              <div className="lg:col-span-4 min-w-0 bg-[#f4f4f4]/70 p-5 pl-6 flex flex-col justify-center gap-2">
                <span className="bg-[#0c264d] text-[#ffd166] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded inline-block max-w-full leading-snug self-start">
                  Airway Check
                </span>
                <h3 className="text-[#0c264d] font-bold text-base">
                  Sleep-Disordered Breathing &amp; Sleep Apnea
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed text-left">
                  Snoring, Mouth Breathing &amp; Fragmented Rest
                </p>
              </div>
              <div className="lg:col-span-8 min-w-0 p-5 space-y-2.5 flex flex-col justify-center">
                <p className="text-sm text-slate-700 leading-relaxed text-left">
                  Enlarged tonsils or adenoids, nasal allergies, low muscle tone, or obstructive sleep apnea (OSA) can repeatedly jolt the brain out of deep restorative sleep. Even when someone appears to spend enough hours in bed, micro-arousals leave them exhausted, emotionally raw, and struggling with attention the next day.
                </p>
                <p className="text-xs text-slate-700 leading-relaxed text-left pt-2 border-t border-gray-100">
                  <strong className="text-[#0c264d]">What to Discuss With Your Clinician:</strong>{' '}
                  Report habitual snoring, gasping, pauses in breathing, heavy nighttime sweating, or persistent mouth breathing—an overnight sleep study (polysomnography) or ENT evaluation can clarify airway issues.
                </p>
              </div>
            </div>
          </div>

          {/* Card 4: Nocturnal Seizures & Medication Timing */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd166]" />
            <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-gray-200">
              <div className="lg:col-span-4 min-w-0 bg-[#f4f4f4]/70 p-5 pl-6 flex flex-col justify-center gap-2">
                <span className="bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded inline-block max-w-full leading-snug self-start">
                  Clinical Review
                </span>
                <h3 className="text-[#0c264d] font-bold text-base">
                  Nocturnal Seizures &amp; Medication Timing
                  <sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">8</sup>
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed text-left">
                  Co-Occurring Epilepsy &amp; Prescription Side Effects
                </p>
              </div>
              <div className="lg:col-span-8 min-w-0 p-5 space-y-2.5 flex flex-col justify-center">
                <p className="text-sm text-slate-700 leading-relaxed text-left">
                  Autistic people have higher lifetime rates of co-occurring epilepsy, and subtle nighttime seizures can fragment sleep architecture without obvious daytime signs. In addition, common medications for co-occurring ADHD, anxiety, or asthma—such as late-day stimulants, activating SSRIs, or steroid inhalers—can delay sleep onset or cause early waking.
                </p>
                <p className="text-xs text-slate-700 leading-relaxed text-left pt-2 border-t border-gray-100">
                  <strong className="text-[#0c264d]">What to Discuss With Your Clinician:</strong>{' '}
                  Follow the American Academy of Neurology guideline by reviewing all current prescriptions, over-the-counter medicines, and caffeine intake with your prescriber before adding sleep aids.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION 3: SENSORY ENVIRONMENTS, ROUTINES & LIFESPAN STRATEGIES (Gold #ffd166 + Navy #0c264d)
          Treatment: Centered w-96 Graphic + Wide Horizontal Blocks with Smaller Double-Ring Circle Badges + Style B Video Card
      ========================================== */}
      <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
        <p className="text-xs uppercase tracking-wider text-[#0c264d] font-bold text-center mb-1">
          First-Line Environmental &amp; Behavioral Supports
        </p>
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Sensory Sleep Environments &amp; Calm Wind-Down Routines
        </h2>

        <ImageWithFallback
          src="/images/autism/autism-support-sleep-sensory-bedroom.webp"
          alt="Sensory-friendly bedroom setup with blackout curtains, soft warm lamp, gentle sound machine, and comfortable layered bedding"
          className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#ffd166] bg-white"
        />

        <p className="text-sm text-slate-700 leading-relaxed text-left max-w-3xl mx-auto mb-6">
          Once medical barriers are addressed, adapting the sensory environment and building predictable daytime-to-bedtime cues form the first-line foundation for better sleep across childhood, adolescence, and adulthood.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">8</sup>
        </p>

        <div className="max-w-5xl mx-auto space-y-4">
          {/* Block 1: Standard Double-Ring Badge (Navy + Gold Ring) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-[#0c264d]/20 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]" />
            <div className="w-10 h-10 rounded-full bg-[#0c264d] text-[#ffd166] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166] mt-0.5">
              <Moon
                className="w-5 h-5 text-[#ffd166]"
                color="#ffd166"
                strokeWidth={2.25}
              />
            </div>
            <div className="pr-2 flex-1 min-w-0 space-y-1.5">
              <div className="flex flex-wrap items-center gap-2.5">
                <h3 className="text-[#0c264d] font-bold text-base">
                  Conducting a Bedroom Sensory Audit
                </h3>
                <span className="inline-block text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded bg-[#0c264d] text-[#ffd166]">
                  Sensory Fit
                </span>
              </div>
              <p className="text-sm text-slate-700 leading-relaxed text-left">
                Tailor the bedroom to the individual&apos;s sensory profile rather than generic advice: use blackout curtains or dim warm nightlights, mask unpredictable household noises with steady brown or white noise, choose tag-free and preferred-texture sheets (crisp cotton, jersey knit, or compression sheets), and keep the room cool and breathable.
              </p>
            </div>
          </div>

          {/* Block 2: Inverted Twin Double-Ring Badge (Gold + Navy Ring, Explicit Navy Icon) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-[#0c264d]/20 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#ffd166]" />
            <div className="w-10 h-10 rounded-full bg-[#ffd166] text-[#0c264d] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0c264d] mt-0.5">
              <Sun
                className="w-5 h-5 text-[#0c264d]"
                color="#0c264d"
                strokeWidth={2.25}
              />
            </div>
            <div className="pr-2 flex-1 min-w-0 space-y-1.5">
              <div className="flex flex-wrap items-center gap-2.5">
                <h3 className="text-[#0c264d] font-bold text-base">
                  Daytime Light Anchors &amp; Visual Wind-Down Routines
                </h3>
                <span className="inline-block text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded bg-[#ffd166]/40 text-[#0c264d]">
                  Behavioral Education
                </span>
              </div>
              <p className="text-sm text-slate-700 leading-relaxed text-left">
                Parent-based sleep education studies demonstrate that structured daytime habits (bright morning light, physical movement, limiting late caffeine) paired with a short, predictable visual bedtime sequence—and gentle tools like a &ldquo;bedtime pass&rdquo;—meaningfully shorten the time it takes autistic children to fall asleep.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup> Dimming bright screens 30 to 60 minutes before sleep helps protect natural melatonin signaling, though calm audio stories or predictable dim comfort media work better for some individuals than abrupt sensory deprivation.
              </p>
            </div>
          </div>

          {/* Block 3: Standard Double-Ring Badge (Navy + Gold Ring) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-[#0c264d]/20 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]" />
            <div className="w-10 h-10 rounded-full bg-[#0c264d] text-[#ffd166] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166] mt-0.5">
              <BedDouble
                className="w-5 h-5 text-[#ffd166]"
                color="#ffd166"
                strokeWidth={2.25}
              />
            </div>
            <div className="pr-2 flex-1 min-w-0 space-y-1.5">
              <div className="flex flex-wrap items-center gap-2.5">
                <h3 className="text-[#0c264d] font-bold text-base">
                  Weighted Blankets: Comfort Tool vs. Sleep Cure
                </h3>
                <span className="inline-block text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded bg-[#0c264d] text-[#ffd166]">
                  Evidence Check
                </span>
              </div>
              <p className="text-sm text-slate-700 leading-relaxed text-left">
                In a well-known randomized controlled trial, weighted blankets did not objectively lengthen total sleep time or reduce night waking compared with regular blankets—yet both autistic children and their parents strongly preferred them and tolerated them well.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup> Think of deep-pressure bedding (or breathable Lycra compression sheets) as a comforting sensory regulation tool rather than a standalone insomnia treatment, and always ensure the sleeper can lift and remove any weighted blanket independently without assistance.
              </p>
            </div>
          </div>

          {/* Block 4: Inverted Twin Double-Ring Badge (Gold + Navy Ring, Explicit Navy Icon) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-[#0c264d]/20 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#ffd166]" />
            <div className="w-10 h-10 rounded-full bg-[#ffd166] text-[#0c264d] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0c264d] mt-0.5">
              <Sparkles
                className="w-5 h-5 text-[#0c264d]"
                color="#0c264d"
                strokeWidth={2.25}
              />
            </div>
            <div className="pr-2 flex-1 min-w-0 space-y-1.5">
              <div className="flex flex-wrap items-center gap-2.5">
                <h3 className="text-[#0c264d] font-bold text-base">
                  Autistic Teens &amp; Adults: Unmasking Time, Racing Thoughts &amp; CBT-I
                </h3>
                <span className="inline-block text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded bg-[#ffd166]/40 text-[#0c264d]">
                  Adolescents &amp; Adults
                </span>
              </div>
              <p className="text-sm text-slate-700 leading-relaxed text-left">
                Meta-analytic evidence across 42 studies shows autistic adults continue to face prolonged sleep-onset latency, lower sleep efficiency, and lighter sleep.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">7</sup> Staying up late often reflects a real need for quiet, demand-free decompression time after masking all day—plus bedtime rumination or muted tiredness cues (interoception). Scheduling a dedicated, guilt-free decompression buffer earlier in the evening, parking racing thoughts in a bedside notebook, and exploring neurodiversity-adapted Cognitive Behavioral Therapy for Insomnia (CBT-I) can help lower nighttime pressure.
              </p>
            </div>
          </div>
        </div>

        {/* V5.29 Style B: Dark Slate Feature Card (Lived-Experience Practical Remedies) */}

<YouTubeVideoCard
          videoId="H8uR2DeqU10"
          heading="Video: Autism and Sleep — 5 Common Challenges & Practical Remedies"
          iframeTitle="Autism and Sleep: 5 Common Challenges and Practical Remedies"
          sourceLabel="Mom on the Spectrum"
          caption="Autistic creator Taylor Heaton (Mom on the Spectrum) shares lived-experience perspectives on bedtime transition hurdles, sensory barriers, and everyday accommodations that make winding down gentler."
          variant="dark"
        />
  
      </section>

      {/* ==========================================
          SECTION 4: MELATONIN & CLINICAL EVIDENCE (Navy #0c264d + Gold #ffd166)
          Treatment: Strictly Icon-Free 3D Left-Accent-Stripe Cards + Style B Clinical Webinar Card
      ========================================== */}
      <section className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root">
        <p className="text-xs uppercase tracking-wider text-[#0c264d] font-bold text-center mb-1">
          Evidence-Based Guidelines
        </p>
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Melatonin, Supplements &amp; Quality Guardrails
        </h2>

        <p className="text-sm text-slate-700 leading-relaxed text-left max-w-3xl mx-auto mb-6">
          When medical rule-outs and environmental or behavioral supports are not enough on their own, melatonin is the most extensively studied sleep support for autism—with important practical nuances around formulation, timing, and product quality.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1, 8</sup>
        </p>

        {/* Strictly Icon-Free 3D Accent Cards (Zero Inner Icons/Dots/Diamonds inside Navy Outer Card) */}
        <div className="max-w-5xl mx-auto space-y-4">
          {/* Full-Width Tiered Guideline Card */}
          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]" />
            <div className="pl-2 space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-gray-100 pb-2">
                <h3 className="text-[#0c264d] font-bold text-base">
                  What the American Academy of Neurology (AAN) Recommends<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">8</sup>
                </h3>
                <span className="bg-[#0c264d] text-[#ffd166] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded inline-block max-w-full leading-snug">
                  Clinical Standard
                </span>
              </div>
              <p className="text-sm text-slate-700 leading-relaxed text-left">
                The AAN practice guideline recommends starting with medical/medication screening and behavioral sleep strategies, and offering <strong>pharmaceutical-grade melatonin</strong>—either alone or alongside behavioral routines—when sleep-onset or total sleep difficulties persist.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">8</sup> Melatonin acts primarily as a biological clock-setter (chronobiotic) rather than a heavy sedative, so low, well-timed doses guided by a clinician are often more effective than large doses.
              </p>
            </div>
          </div>

          {/* 2-Column 3D Cards: Immediate vs. Prolonged Release & OTC Quality Warning */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
              <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd166]" />
              <div className="pl-2 space-y-2">
                <h3 className="text-[#0c264d] font-bold text-base border-b border-gray-100 pb-1.5">
                  Immediate-Release vs. Prolonged-Release
                </h3>
                <p className="text-sm text-slate-700 leading-relaxed text-left">
                  Meta-analyses confirm that immediate-release melatonin helps many autistic youth fall asleep faster with minimal side effects, though its shorter action does not always prevent middle-of-the-night waking.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup> Clinical trials of pediatric <strong>prolonged-release melatonin</strong> (mini-tablets designed to release slowly overnight) have shown improvements in both sleep onset and total sleep duration for youth who struggle to stay asleep.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">5</sup>
                </p>
              </div>
            </div>

            <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
              <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]" />
              <div className="pl-2 space-y-2">
                <h3 className="text-[#0c264d] font-bold text-base border-b border-gray-100 pb-1.5">
                  Over-the-Counter Melatonin Quality Warning
                </h3>
                <p className="text-sm text-slate-700 leading-relaxed text-left">
                  In countries like the United States where melatonin is sold as an unregulated dietary supplement, laboratory testing found that more than 71% of tested commercial melatonin products missed their labeled dose by over 10%—ranging from 83% less to 478% more than stated—and 26% contained undeclared serotonin.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">4</sup> Choosing third-party-verified (such as USP-verified) or prescription pharmaceutical-grade products protects safety and dosing consistency.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">8</sup>
                </p>
              </div>
            </div>
          </div>

          {/* Full-Width Prescriptions & Other Supplements Guardrail */}
          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd166]" />
            <div className="pl-2 space-y-2">
              <h3 className="text-[#0c264d] font-bold text-base border-b border-gray-100 pb-1.5">
                Other Supplements &amp; Prescription Sleep Options
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed text-left">
                Magnesium glycinate, L-theanine, and calming herbal teas are widely discussed online, yet large autism-specific randomized trials remain limited—always check dosing and drug interactions with a clinician first. When severe, chronic insomnia persists despite medical rule-outs, environmental supports, and melatonin, a physician or sleep specialist may discuss targeted prescription options (such as clonidine or guanfacine for heightened nighttime arousal), weighing benefits and daytime grogginess carefully.
              </p>
            </div>
          </div>
        </div>

        {/* V5.29 Style B: Dark Slate Clinical Webinar Feature Card */}
<YouTubeVideoCard
          videoId="ZRDi_rE9onc"
          heading="Video: Sleep & Autism Research Updates (Beth Malow, M.D.)"
          iframeTitle="Research Updates: Bringing Sleep and Autism into Community Settings"
          sourceLabel="Autism Research Institute · 2025"
          caption="Vanderbilt neurologist Dr. Beth Malow (Autism Research Institute, 2025) walks through multifactorial sleep issues, emotion regulation, parent sleep education trials, bedtime resistance, night waking, and sleep medications."
          variant="dark"
        />
      </section>

      {/* ==========================================
          SECTION 5: SLEEP CLINIC PREP & CONNECTED HEALTH SUPPORTS (Gold #ffd166 + Navy #0c264d)
          Treatment: Bare Open High-Contrast Icons Paired with w-1.5 Left Accent Stripes
      ========================================== */}
      <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
        <p className="text-xs uppercase tracking-wider text-[#0c264d] font-bold text-center mb-1">
          Action Plan &amp; Connected Care
        </p>
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Preparing for a Sleep Visit &amp; Whole-Body Connections
        </h2>

        <div className="max-w-5xl mx-auto space-y-4">
          {/* Card 1: Sleep Diary & Specialist Prep */}
          <div className="bg-white p-6 rounded-xl border border-[#0c264d]/20 shadow-sm relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]" />
            <div className="pl-2 flex flex-col sm:flex-row items-start gap-4">
              <Stethoscope
                className="w-6 h-6 text-[#0c264d] shrink-0 mt-0.5"
                color="#0c264d"
                strokeWidth={2.25}
              />
              <div className="flex-1 min-w-0 space-y-2.5">
                <h3 className="text-[#0c264d] font-bold text-lg">
                  What to Bring to a Doctor or Sleep Specialist Appointment
                </h3>
                <p className="text-sm text-slate-700 leading-relaxed text-left">
                  When sleep disruption leaves the sleeper or caregivers chronically exhausted, bringing concrete observations helps clinicians pinpoint root causes much faster:
                </p>
                <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed text-left">
                  <li>
                    <strong className="text-[#0c264d]">A 2-Week Sleep Log:</strong> Note bedtime, approximate sleep-onset time, night wakings, morning wake time, naps, and daytime mood or energy.
                  </li>
                  <li>
                    <strong className="text-[#0c264d]">Physical &amp; Sensory Clues:</strong> Flag snoring, mouth breathing, leg kicking, restlessness, sweating, belly discomfort, or unusual nighttime movements (short phone video clips can be helpful).
                  </li>
                  <li>
                    <strong className="text-[#0c264d]">Medication &amp; Nutrition Snapshot:</strong> List all prescriptions, supplements, caffeine sources, and whether food selectivity makes a ferritin blood check worth considering.
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Card 2: Bridge to Gut-Brain & GI Pain */}
          <div className="bg-white p-6 rounded-xl border border-[#0c264d]/20 shadow-sm relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd166]" />
            <div className="pl-2 flex flex-col sm:flex-row items-start gap-4">
              <Microscope
                className="w-6 h-6 text-[#0c264d] shrink-0 mt-0.5"
                color="#0c264d"
                strokeWidth={2.25}
              />
              <div className="flex-1 min-w-0 space-y-3">
                <div className="flex flex-wrap items-center gap-2.5">
                  <h3 className="text-[#0c264d] font-bold text-lg">
                    Nighttime Waking &amp; Digestive Discomfort
                  </h3>
                  <span className="inline-block text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded bg-[#0c264d] text-[#ffd166]">
                    Connected Guide
                  </span>
                </div>
                <p className="text-sm text-slate-700 leading-relaxed text-left">
                  If sudden nighttime waking, arching, throat clearing, or bedtime distress comes alongside constipation or reflux clues, addressing physical digestive pain often transforms sleep quality. Explore our in-depth guide on hidden GI discomfort, vagal signaling, and evidence-based gut care:
                </p>
                <div className="pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      sessionStorage.setItem('asdGutReturnTab', 'sleep');
                      setCurrentArticle?.('autism-biomedical-gut');
                    }}
                    className="px-4 py-2 bg-[#ffd166] text-[#0c264d] rounded-lg hover:bg-[#0c264d] hover:text-white transition-colors duration-200 font-bold text-sm shadow-sm"
                  >
                    Read more →
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Card 3: Neurodiversity-Affirming Takeaway */}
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
                  Progress Over Perfection
                </h3>
                <p className="text-sm text-slate-700 leading-relaxed text-left">
                  Restorative sleep looks different across different brains and natural chronotypes. Combining thorough medical checks, sensory comfort, predictable wind-down buffers, and realistic expectations protects both the autistic sleeper&apos;s wellbeing and the whole household&apos;s capacity to thrive.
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
              1. Rossignol, D. A., &amp; Frye, R. E. (2011). Melatonin in autism spectrum disorders: A systematic review and meta-analysis. <i>Developmental Medicine &amp; Child Neurology</i>.
            </p>
            <p>
              2. Gringras, P., Green, D., Wright, B., et al. (2014). Weighted blankets and sleep in autistic children—a randomized controlled trial. <i>Pediatrics</i>.
            </p>
            <p>
              3. Malow, B. A., Adkins, K. W., Reynolds, A., et al. (2014). Parent-based sleep education for children with autism spectrum disorders. <i>Journal of Autism and Developmental Disorders</i>.
            </p>
            <p>
              4. Erland, L. A. E., &amp; Saxena, P. K. (2017). Melatonin natural health products and supplements: Presence of serotonin and significant variability of melatonin content. <i>Journal of Clinical Sleep Medicine</i>.
            </p>
            <p>
              5. Gringras, P., Nir, T., Breddy, J., Frydman-Marom, A., &amp; Findling, R. L. (2017). Efficacy and safety of pediatric prolonged-release melatonin for insomnia in children with autism spectrum disorder. <i>Journal of the American Academy of Child &amp; Adolescent Psychiatry</i>.
            </p>
            <p>
              6. Kanney, M. L., Durmer, J. S., Trotti, L. M., &amp; Leu, R. (2020). Rethinking bedtime resistance in children with autism: Is restless legs syndrome to blame? <i>Journal of Clinical Sleep Medicine</i>.
            </p>
            <p>
              7. Lugo, J., Fadeuilhe, C., Gisbert, L., et al. (2020). Sleep in adults with autism spectrum disorder and attention deficit/hyperactivity disorder: A systematic review and meta-analysis. <i>European Neuropsychopharmacology</i>.
            </p>
            <p>
              8. Williams Buckley, A., Hirtz, D., Oskoui, M., et al. (2020). Practice guideline: Treatment for insomnia and disrupted sleep behavior in children and adolescents with autism spectrum disorder: Report of the Guideline Development, Dissemination, and Implementation Subcommittee of the American Academy of Neurology. <i>Neurology</i>.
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
              American Academy of Pediatrics (AAP). (2020). Identification, Evaluation, and Management of Children With Autism Spectrum Disorder. <i>Pediatrics</i>.
            </li>
            <li>
              Autism Speaks Autism Treatment Network (ATN). <i>Strategies to Improve Sleep in Children with Autism Spectrum Disorders: A Parent&apos;s Guide</i>.
            </li>
            <li>
              Baker, E. K., &amp; Richdale, A. L. (2015). Sleep patterns in adults with a diagnosis of high-functioning autism spectrum disorder. <i>Sleep</i>.
            </li>
            <li>
              Krakowiak, P., Goodlin-Jones, B., Hertz-Picciotto, I., Croen, L. A., &amp; Hansen, R. L. (2008). Sleep problems in children with autism spectrum disorders, developmental delays, and typical development: A population-based study. <i>Journal of Sleep Research</i>.
            </li>
            <li>
              Malow, B. A., Katz, T., Reynolds, A. M., et al. (2016). Sleep difficulties and medications in children with autism spectrum disorders: A registry study. <i>Pediatrics</i>.
            </li>
            <li>
              Picchietti, D. L., Bruni, O., de Weerd, A., et al. (2013). Pediatric restless legs syndrome diagnostic criteria: An update by the International Restless Legs Syndrome Study Group. <i>Sleep Medicine</i>.
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}