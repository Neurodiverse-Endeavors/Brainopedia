import {
  Info,
  Brain,
  Heart,
  UserX,
  EyeOff,
  Music,
  Sparkles,
  Stethoscope,
} from 'lucide-react';
// Nested tab sub-component path (use '../figma/ImageWithFallback' if this file sits directly inside components/adhd/)
import { ImageWithFallback } from '../../figma/ImageWithFallback';

interface ADHDSymptomsTabMythsProps {
  setCurrentArticle?: (article: string) => void;
}

export function ADHDSymptomsTabMyths({
  setCurrentArticle,
}: ADHDSymptomsTabMythsProps = {}) {
  return (
    <article className="space-y-8 text-[#0c264d] font-spartan max-w-full w-full min-w-0 animate-fadeIn">
      {/* ==========================================
          SECTION 1: NOT ACTUALLY ADHD (Dark Cyan #0A9DC4 + Navy #0c264d)
      ========================================== */}
      <section className="bg-[#0A9DC4]/15 border-2 border-[#0A9DC4] rounded-xl p-6 shadow-sm flow-root">
        <p className="text-xs uppercase tracking-wider text-[#0c264d] font-bold text-center mb-1">
          Myths &amp; Misconceptions About ADHD
        </p>
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          NOT Actually ADHD (or Not Diagnostic Criteria)
        </h2>

        <ImageWithFallback
          src="/images/adhd/adhd-myths-social-media.webp"
          alt="Social media and ADHD misinformation"
          className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#0A9DC4]"
        />

        {/* Important Banner — Standard Double-Ring Circle Badge (Navy + Dark Cyan Ring) */}
        <div className="max-w-5xl mx-auto mb-8 flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
          <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
          <div className="w-10 h-10 rounded-full bg-[#0c264d] text-white flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0A9DC4] mt-0.5">
            <Info className="w-5 h-5 text-white" color="#ffffff" strokeWidth={2.25} />
          </div>
          <div className="pr-2 flex-1 min-w-0">
            <h3 className="text-[#0c264d] font-bold text-sm mb-1">Important</h3>
            <p className="text-xs text-slate-700 leading-relaxed text-left">
              Social media has created a lot of confusion about what is and isn&apos;t ADHD. While awareness is wonderful, misinformation can lead to self-misdiagnosis, trivializing real struggles, or missing other conditions that need treatment. This section addresses commonly claimed &ldquo;ADHD symptoms&rdquo; that are either not actually ADHD, need much more research, or are misunderstood.
            </p>
          </div>
        </div>

        {/* 6 Myth Cards — Consistent Double-Ring Rounded Square Badges (Navy + Dark Cyan) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-5xl mx-auto">
          {/* Card 1: Standard Square Badge (Navy + Dark Cyan Ring) */}
          <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm relative overflow-hidden flex flex-col min-w-0">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="flex items-center gap-3 mb-3 pb-2 border-b border-gray-100 pr-2">
              <div className="w-10 h-10 rounded-lg bg-[#0c264d] text-white flex items-center justify-center shrink-0 shadow-sm ring-2 ring-offset-2 ring-[#0A9DC4]">
                <Brain className="w-5 h-5 text-white" color="#ffffff" strokeWidth={2.25} />
              </div>
              <h3 className="text-[#0c264d] font-bold text-sm leading-tight">
                &ldquo;Object Permanence Issues&rdquo;
              </h3>
            </div>
            <p className="text-xs text-slate-700 leading-relaxed text-left pr-2">
              This term is completely misused on social media. Object permanence is a developmental milestone that infants achieve (knowing things exist when you can&apos;t see them). What people actually mean is <strong>working memory issues</strong> (&ldquo;out of sight, out of mind&rdquo;), which IS real in ADHD, but the term &ldquo;object permanence&rdquo; is scientifically incorrect in this context.
            </p>
          </div>

          {/* Card 2: Inverted Twin Square Badge (Dark Cyan + Navy Ring) — RSD Unofficial Symptom + Deep-Dive Button */}
          <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm relative overflow-hidden flex flex-col min-w-0">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
            <div className="flex items-center gap-3 mb-3 pb-2 border-b border-gray-100 pr-2">
              <div className="w-10 h-10 rounded-lg bg-[#0A9DC4] text-white flex items-center justify-center shrink-0 shadow-sm ring-2 ring-offset-2 ring-[#0c264d]">
                <Heart className="w-5 h-5 text-white" color="#ffffff" strokeWidth={2.25} />
              </div>
              <h3 className="text-[#0c264d] font-bold text-sm leading-tight">
                Rejection Sensitive Dysphoria (RSD)
              </h3>
            </div>
            <p className="text-xs text-slate-700 leading-relaxed text-left pr-2">
              Though intense pain from perceived rejection is real for many with ADHD, RSD is an <strong>unofficial symptom</strong>—not a DSM-5 diagnostic criterion. It is best understood as part of <strong>emotional dysregulation</strong> (affecting ~70% with ADHD)<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup> rather than a standalone condition.
            </p>
            <div className="mt-auto pt-3 pr-2">
              <button
                type="button"
                onClick={() => setCurrentArticle?.('rsd-deep-dive')}
                className="bg-[#ffd166] hover:bg-[#0c264d] text-[#0c264d] hover:text-white font-normal py-1.5 px-3 rounded-md transition-colors duration-200 inline-flex items-center gap-1.5 shadow-sm text-xs whitespace-nowrap"
              >
                <span>More on RSD</span>
                <span aria-hidden="true">→</span>
              </button>
            </div>
          </div>

          {/* Card 3: Inverted Twin Square Badge (Dark Cyan + Navy Ring) */}
          <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm relative overflow-hidden flex flex-col min-w-0">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
            <div className="flex items-center gap-3 mb-3 pb-2 border-b border-gray-100 pr-2">
              <div className="w-10 h-10 rounded-lg bg-[#0A9DC4] text-white flex items-center justify-center shrink-0 shadow-sm ring-2 ring-offset-2 ring-[#0c264d]">
                <UserX className="w-5 h-5 text-white" color="#ffffff" strokeWidth={2.25} />
              </div>
              <h3 className="text-[#0c264d] font-bold text-sm leading-tight">
                Face Blindness (Prosopagnosia)
              </h3>
            </div>
            <p className="text-xs text-slate-700 leading-relaxed text-left pr-2">
              No established link to ADHD. This is a separate neurological condition affecting facial recognition.
            </p>
          </div>

          {/* Card 4: Standard Square Badge (Navy + Dark Cyan Ring) */}
          <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm relative overflow-hidden flex flex-col min-w-0">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="flex items-center gap-3 mb-3 pb-2 border-b border-gray-100 pr-2">
              <div className="w-10 h-10 rounded-lg bg-[#0c264d] text-white flex items-center justify-center shrink-0 shadow-sm ring-2 ring-offset-2 ring-[#0A9DC4]">
                <EyeOff className="w-5 h-5 text-white" color="#ffffff" strokeWidth={2.25} />
              </div>
              <h3 className="text-[#0c264d] font-bold text-sm leading-tight">
                Aphantasia (Inability to Visualize)
              </h3>
            </div>
            <p className="text-xs text-slate-700 leading-relaxed text-left pr-2">
              No research linking this to ADHD specifically. Aphantasia is a separate phenomenon where people cannot form mental images.
            </p>
          </div>

          {/* Card 5: Standard Square Badge (Navy + Dark Cyan Ring) */}
          <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm relative overflow-hidden flex flex-col min-w-0">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="flex items-center gap-3 mb-3 pb-2 border-b border-gray-100 pr-2">
              <div className="w-10 h-10 rounded-lg bg-[#0c264d] text-white flex items-center justify-center shrink-0 shadow-sm ring-2 ring-offset-2 ring-[#0A9DC4]">
                <Music className="w-5 h-5 text-white" color="#ffffff" strokeWidth={2.25} />
              </div>
              <h3 className="text-[#0c264d] font-bold text-sm leading-tight">
                Synesthesia
              </h3>
            </div>
            <p className="text-xs text-slate-700 leading-relaxed text-left pr-2">
              Not related to ADHD; it&apos;s a separate neurological phenomenon where one sense triggers another (like seeing colors when hearing music).
            </p>
          </div>

          {/* Card 6: Inverted Twin Square Badge (Dark Cyan + Navy Ring) */}
          <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm relative overflow-hidden flex flex-col min-w-0">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
            <div className="flex items-center gap-3 mb-3 pb-2 border-b border-gray-100 pr-2">
              <div className="w-10 h-10 rounded-lg bg-[#0A9DC4] text-white flex items-center justify-center shrink-0 shadow-sm ring-2 ring-offset-2 ring-[#0c264d]">
                <Sparkles className="w-5 h-5 text-white" color="#ffffff" strokeWidth={2.25} />
              </div>
              <h3 className="text-[#0c264d] font-bold text-sm leading-tight">
                Being &ldquo;Gifted&rdquo;
              </h3>
            </div>
            <p className="text-xs text-slate-700 leading-relaxed text-left pr-2">
              While twice-exceptional people exist (ADHD + giftedness), ADHD doesn&apos;t cause giftedness or vice versa. They can co-occur but are separate traits.
            </p>
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION 2: NEEDS MUCH MORE RESEARCH / OVERSTATED (Navy #0c264d — Icon-Free 3D Accent Cards)
      ========================================== */}
      <section className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Needs MUCH More Research / Overstated
        </h2>

        <ImageWithFallback
          src="/images/adhd/adhd-myths-daydreaming.webp"
          alt="Daydreaming - misattributed ADHD myths"
          className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#0c264d]"
        />

        {/* 4 Icon-Free 3D Accent Border Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-5xl mx-auto">
          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="pl-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-2 border-b border-gray-100 pb-1">
                &ldquo;Time Blindness&rdquo;
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed text-left">
                While ADHD involves time perception difficulties, &ldquo;time blindness&rdquo; is not a clinical term and is often overgeneralized on social media. The actual symptom is difficulty with time estimation and time management, not literally being &ldquo;blind&rdquo; to time.
              </p>
            </div>
          </div>

          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
            <div className="pl-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-2 border-b border-gray-100 pb-1">
                Maladaptive Daydreaming
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed text-left">
                This is being studied as a separate condition, not specifically an ADHD symptom. While people with ADHD can daydream, maladaptive daydreaming is its own phenomenon.
              </p>
            </div>
          </div>

          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
            <div className="pl-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-2 border-b border-gray-100 pb-1">
                Sensory Processing Issues
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed text-left">
                These are MUCH more strongly associated with autism spectrum disorder. While there may be some sensory differences in ADHD (mostly related to distractibility), claiming Sensory Processing Disorder (SPD) is an ADHD trait is misleading and confuses two distinct conditions.
              </p>
            </div>
          </div>

          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="pl-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-2 border-b border-gray-100 pb-1">
                &ldquo;Doom Piles&rdquo; / &ldquo;Doom Boxes&rdquo;
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed text-left">
                These are symptoms of executive dysfunction and organizational difficulties, which ARE real in ADHD. However, the cutesy social media terms can trivialize real struggles and aren&apos;t clinical terminology.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION 3: MISATTRIBUTED OR OVER-ROMANTICIZED (Dark Cyan #0A9DC4 + Navy #0c264d — 2-Color Diamonds)
      ========================================== */}
      <section className="bg-[#0A9DC4]/15 border-2 border-[#0A9DC4] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Misattributed or Over-Romanticized
        </h2>

        <ImageWithFallback
          src="/images/adhd/adhd-myths-justice.webp"
          alt="Lady Justice statue"
          className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#0A9DC4]"
        />

        {/* 6 Cards — Alternating 2-Color CSS Diamonds (Text Flush Under Diamond) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-5xl mx-auto">
          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200">
            <div className="flex items-start gap-2.5 mb-1.5">
              <div className="w-2.5 h-2.5 rotate-45 bg-[#0c264d] mt-1 shrink-0"></div>
              <h3 className="text-[#0c264d] font-bold text-sm">
                Every Instance of Procrastination
              </h3>
            </div>
            <p className="text-xs text-slate-700 leading-relaxed text-left">
              Not all procrastination is ADHD. Everyone procrastinates sometimes. ADHD procrastination is chronic, severe, and related to executive dysfunction—not laziness or poor time management skills.
            </p>
          </div>

          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200">
            <div className="flex items-start gap-2.5 mb-1.5">
              <div className="w-2.5 h-2.5 rotate-45 bg-[#0A9DC4] mt-1 shrink-0"></div>
              <h3 className="text-[#0c264d] font-bold text-sm">
                Being Quirky/Creative
              </h3>
            </div>
            <p className="text-xs text-slate-700 leading-relaxed text-left">
              Creativity isn&apos;t a symptom of ADHD. ADHD is a neurodevelopmental disability, not a personality type or quirky trait. While some people with ADHD are creative, many aren&apos;t—and many creative people don&apos;t have ADHD.
            </p>
          </div>

          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200">
            <div className="flex items-start gap-2.5 mb-1.5">
              <div className="w-2.5 h-2.5 rotate-45 bg-[#0A9DC4] mt-1 shrink-0"></div>
              <h3 className="text-[#0c264d] font-bold text-sm">
                &ldquo;ADHD Makes You More Empathetic&rdquo;
              </h3>
            </div>
            <p className="text-xs text-slate-700 leading-relaxed text-left">
              No evidence supports this. Some people with ADHD are highly empathetic, some aren&apos;t. Empathy levels vary across all humans regardless of neurology.
            </p>
          </div>

          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200">
            <div className="flex items-start gap-2.5 mb-1.5">
              <div className="w-2.5 h-2.5 rotate-45 bg-[#0c264d] mt-1 shrink-0"></div>
              <h3 className="text-[#0c264d] font-bold text-sm">
                &ldquo;ADHD Tax&rdquo;
              </h3>
            </div>
            <p className="text-xs text-slate-700 leading-relaxed text-left">
              This is a social media term for the financial consequences of ADHD symptoms (late fees, replacing lost items, impulse purchases), not an actual symptom. While the consequences are real, it&apos;s important to distinguish between symptoms and their effects.
            </p>
          </div>

          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 md:col-span-2">
            <div className="flex items-start gap-2.5 mb-1.5">
              <div className="w-2.5 h-2.5 rotate-45 bg-[#0c264d] mt-1 shrink-0"></div>
              <h3 className="text-[#0c264d] font-bold text-sm">
                &ldquo;Justice Sensitivity&rdquo;
              </h3>
            </div>
            <p className="text-xs text-slate-700 leading-relaxed text-left">
              While many people with ADHD report experiencing intense reactions to perceived injustice, this isn&apos;t an inherent ADHD trait. More likely explanations include: <strong>emotional dysregulation</strong> (intense emotional reactions to anything perceived as unfair), <strong>black-and-white thinking</strong> (difficulty with nuance due to executive dysfunction), <strong>personal experiences</strong> (many with ADHD have been misunderstood or treated unfairly, increasing sensitivity), and <strong>low frustration tolerance</strong> (quick emotional reactions when things don&apos;t seem right). If social justice becomes a special interest, hyperfocus can also play a role. The &ldquo;justice sensitivity&rdquo; narrative is appealing because it frames ADHD traits positively, but it&apos;s an oversimplification of complex emotional and cognitive processes.
            </p>
          </div>

          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 md:col-span-2">
            <div className="flex items-start gap-2.5 mb-1.5">
              <div className="w-2.5 h-2.5 rotate-45 bg-[#0A9DC4] mt-1 shrink-0"></div>
              <h3 className="text-[#0c264d] font-bold text-sm">
                &ldquo;Neurospicy&rdquo;
              </h3>
            </div>
            <p className="text-xs text-slate-700 leading-relaxed text-left">
              Cutesy language that many actually disabled people find infantilizing and dismissive of real struggles. ADHD is a disability recognized by the ADA, not a fun personality quirk.
            </p>
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION 4: REAL BUT OVERSTATED / OVERSIMPLIFIED (Navy #0c264d — Icon-Free 3D Accent Cards)
      ========================================== */}
      <section className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Real But Overstated/Oversimplified
        </h2>

        {/* 3 Icon-Free 3D Accent Border Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-5xl mx-auto">
          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="pl-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-2 border-b border-gray-100 pb-1">
                Emotional Dysregulation
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed text-left">
                This IS common in ADHD (~70% experience it)<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup> but it&apos;s NOT one of the 18 DSM-5 diagnostic criteria.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup> Social media often presents it as the main feature of ADHD when it&apos;s actually an associated feature, not a core diagnostic symptom.
              </p>
            </div>
          </div>

          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
            <div className="pl-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-2 border-b border-gray-100 pb-1">
                Executive Dysfunction
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed text-left">
                Real and core to ADHD. However, &ldquo;ADHD paralysis&rdquo; is an oversimplification of complex executive function challenges. It&apos;s not literal paralysis—it&apos;s task initiation difficulty, decision fatigue, or overwhelm from executive demands.
              </p>
            </div>
          </div>

          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="pl-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-2 border-b border-gray-100 pb-1">
                Hyperfocus
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed text-left">
                Real in ADHD but often romanticized. Hyperfocus can be problematic (forgetting to eat, ignoring responsibilities) and is better understood as difficulty regulating attention—not a superpower.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION 5: THE BOTTOM LINE (Dark Cyan #0A9DC4 + Navy #0c264d — Bare High-Contrast Icon)
      ========================================== */}
      <section className="bg-[#0A9DC4]/15 border-2 border-[#0A9DC4] rounded-xl p-6 shadow-sm flow-root">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border-2 border-[#0c264d] shadow-sm relative overflow-hidden">
          <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
          <Stethoscope
            className="w-6 h-6 text-[#0A9DC4] shrink-0 mt-0.5 ml-2"
            color="#0A9DC4"
            strokeWidth={2.25}
          />
          <div className="flex-1 space-y-3 pr-2 min-w-0">
            <h2 className="text-[#0c264d] font-bold text-lg">
              The Bottom Line
            </h2>
            <p className="text-xs text-slate-700 leading-relaxed text-left">
              ADHD is a real neurodevelopmental disorder with specific diagnostic criteria in the DSM-5. While social media has increased awareness (which is great!), it has also spread misinformation that can:
            </p>
            <ul className="list-disc ml-5 text-xs text-slate-700 space-y-1.5 leading-relaxed text-left">
              <li>Lead to self-misdiagnosis</li>
              <li>Trivialize the real struggles of people with ADHD</li>
              <li>Confuse ADHD with other conditions (especially autism)</li>
              <li>Make it harder for people to get accurate diagnoses</li>
              <li>Create unrealistic expectations about symptoms</li>
            </ul>
            <p className="text-xs text-slate-700 leading-relaxed text-left pt-2 border-t border-gray-100">
              <strong className="text-[#0c264d]">If you think you have ADHD:</strong> See a qualified healthcare provider for proper evaluation. Don&apos;t rely on social media for diagnosis. ADHD is complex and requires professional assessment.
            </p>
          </div>
        </div>
      </section>

      {/* BOTTOM BACK BUTTON */}
      <div className="mt-8 mb-12 flex justify-end w-full clear-both">
        <button
          type="button"
          onClick={() => setCurrentArticle?.('adhd')}
          className="bg-[#ffd166] hover:bg-[#0c264d] text-[#0c264d] hover:text-white font-normal py-3 px-6 rounded-lg transition-colors duration-200 flex items-center gap-2 whitespace-nowrap shrink-0 shadow-sm text-sm"
        >
          <span className="text-xl">←</span>
          All About ADHD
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
          <div
            className="text-xs space-y-3 text-slate-600 leading-relaxed text-left"
            style={{ textIndent: 0 }}
          >
            <p>
              1. Shaw, P., et al. (2014). Emotion dysregulation in attention deficit hyperactivity disorder. <i>American Journal of Psychiatry</i>.
            </p>
            <p>
              2. American Psychiatric Association. (2022). <i>Diagnostic and Statistical Manual of Mental Disorders</i> (5th ed., text rev.). American Psychiatric Publishing.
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
              Barkley, R. A. (2015). <i>Attention-deficit hyperactivity disorder: A handbook for diagnosis and treatment</i> (4th ed.). Guilford Press.
            </li>
            <li>
              Faraone, S. V., et al. (2021). The World Federation of ADHD International Consensus Statement: 208 Evidence-based conclusions about the disorder. <i>Neuroscience &amp; Biobehavioral Reviews</i>.
            </li>
            <li>
              Nigg, J. T., et al. (2020). Annual Research Review: On the relations among self-regulation, self-control, executive functioning, effortful control, cognitive control, impulsivity, risk-taking, and inhibition for developmental psychopathology. <i>Journal of Child Psychology and Psychiatry</i>.
            </li>
            <li>
              Sedgwick, J. A., et al. (2019). Social cognition in attention-deficit hyperactivity disorder (ADHD). <i>Neuroscience &amp; Biobehavioral Reviews</i>.
            </li>
          </ul>
        </div>
      </div>
    </article>
  );
}