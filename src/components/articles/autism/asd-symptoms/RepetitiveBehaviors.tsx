import { ImageWithFallback } from '../../../figma/ImageWithFallback';
import {
  Activity,
  MessageSquare,
  Layers,
  ShieldCheck,
  Repeat,
  RefreshCw,
  Target,
  Clock,
  Zap,
  Compass,
} from 'lucide-react';

interface RepetitiveBehaviorsProps {
  setCurrentArticle?: (article: string) => void;
}

export function RepetitiveBehaviors({ setCurrentArticle }: RepetitiveBehaviorsProps) {
  return (
    <article className="space-y-8 text-[#0c264d] font-spartan max-w-full w-full min-w-0 animate-in fade-in duration-300">
      {/* SECTION 1: INTRO (CANVA SLATE CARD + CENTERED w-64 GRAPHIC) */}
      <section className="bg-[#576d8e]/15 border-2 border-[#576d8e] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Restricted/Repetitive Behaviors
        </h2>

        <div className="mx-auto w-64 max-w-full mb-6">
          <ImageWithFallback
            src="/images/autism/autism-symptoms-Reptab-pattern.webp"
            alt="Kaleidoscope pattern showing repetitive patterns in motion"
            className="block mx-auto w-64 max-w-full h-auto rounded-lg shadow-sm border border-[#576d8e]"
          />
        </div>

        <p className="text-sm text-slate-700 leading-relaxed text-center max-w-3xl mx-auto">
          While these behaviors are often clinically categorized as &ldquo;restricted&rdquo; or &ldquo;repetitive,&rdquo; they frequently serve as essential tools for emotional regulation, deep focus, and joyful expression. Explore the four primary ways these behaviors naturally present across the spectrum below.
        </p>
      </section>

      {/* SECTION 2: STEREOTYPED OR REPETITIVE MOVEMENTS (GOLD CARD + w-64 GRAPHIC + INVERTED SLATE/GOLD ROUNDED SQUARES) */}
      <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Stereotyped or Repetitive Movements, Speech, or Object Use
        </h2>

        <ImageWithFallback
          src="/images/autism/autism-symptoms-Reptab-movements.webp"
          alt="Illustration representing stereotyped movements and self-regulatory stimming"
          className="block mx-auto w-64 max-w-full h-auto mb-3 rounded-lg shadow-sm border border-[#ffd166] bg-white"
        />
        <p className="text-center text-xs italic text-slate-600 max-w-md mx-auto mb-6">
          Stimming can include physical movements or vocalizations that actively help regulate the nervous system.
        </p>

        <p className="text-sm text-slate-700 leading-relaxed mb-8 text-center max-w-3xl mx-auto">
          These behaviors, often called &ldquo;stimming,&rdquo; serve essential functions including self-regulation, expressing emotions, and responding to sensory input.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup>
        </p>

        <div className="space-y-4 max-w-4xl mx-auto mb-6">
          {/* Standard Slate/Gold Badge */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#576d8e]"></div>
            <div className="w-12 h-12 rounded-lg bg-[#576d8e] text-[#ffd166] flex items-center justify-center shrink-0 shadow-sm">
              <Activity className="w-6 h-6 text-[#ffd166]" color="#ffd166" strokeWidth={2.25} />
            </div>
            <div className="pr-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-1">Motor Stereotypies</h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                Hand flapping, rocking, spinning, jumping, and finger flicking that help release excess energy or soothe the nervous system.
              </p>
            </div>
          </div>

          {/* Inverted Gold/Slate Twin Badge */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
            <div className="w-12 h-12 rounded-lg bg-[#ffd166] text-[#0c264d] flex items-center justify-center shrink-0 shadow-sm border border-[#0c264d]/25">
              <MessageSquare className="w-6 h-6 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
            </div>
            <div className="pr-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-1">Vocal Stereotypies</h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                Echolalia (repeating words or phrases), scripting, and rhythmic vocalizations used to process language and self-regulate.
              </p>
            </div>
          </div>

          {/* Standard Slate/Gold Badge */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#576d8e]"></div>
            <div className="w-12 h-12 rounded-lg bg-[#576d8e] text-[#ffd166] flex items-center justify-center shrink-0 shadow-sm">
              <Layers className="w-6 h-6 text-[#ffd166]" color="#ffd166" strokeWidth={2.25} />
            </div>
            <div className="pr-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-1">Object Use</h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                Lining up toys, spinning wheels, flicking strings, or organizing items in visually calming patterns.
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white border-l-4 border-[#576d8e] p-4 rounded-lg shadow-sm max-w-4xl mx-auto flex items-start gap-3">
          <ShieldCheck className="w-5 h-5 text-[#576d8e] shrink-0 mt-0.5" color="#576d8e" strokeWidth={2.25} />
          <p className="text-xs text-slate-700 leading-relaxed">
            <strong className="text-[#0c264d]">Note:</strong> Stimming serves important regulatory functions and should not be suppressed unless a behavior causes physical harm, in which case safe alternatives can be supported.
          </p>
        </div>
      </section>

      {/* SECTION 3: INSISTENCE ON SAMENESS (CANVA SLATE CARD + w-64 GRAPHIC + INVERTED SLATE/GOLD DOUBLE RINGS) */}
      <section className="bg-[#576d8e]/15 border-2 border-[#576d8e] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Insistence on Sameness and Predictable Routines
        </h2>

        <ImageWithFallback
          src="/images/autism/autism-symptoms-Reptab-sameness.webp"
          alt="Illustration representing comfort in sameness and structured routines"
          className="block mx-auto w-64 max-w-full h-auto mb-3 rounded-lg shadow-sm border border-[#576d8e] bg-white"
        />
        <p className="text-center text-xs italic text-slate-600 max-w-md mx-auto mb-6">
          Predictability provides a strong sense of safety and reduces cognitive load in an unpredictable world.
        </p>

        <p className="text-sm text-slate-700 leading-relaxed mb-8 text-center max-w-3xl mx-auto">
          Many autistic individuals find grounding comfort, clarity, and security in reliable predictability and sameness.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-4xl mx-auto">
          {/* Standard Slate/Gold Double Ring */}
          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 flex flex-col items-center text-center">
            <div className="w-12 h-12 rounded-full bg-[#576d8e] text-[#ffd166] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166] mb-3">
              <Repeat className="w-6 h-6 text-[#ffd166]" color="#ffd166" strokeWidth={2.25} />
            </div>
            <h3 className="text-[#0c264d] font-bold text-sm mb-1">Structured Routines</h3>
            <p className="text-xs text-slate-700 leading-relaxed">
              Following a specific sequence of activities reduces daily uncertainty, while unexpected disruptions can trigger significant distress.
            </p>
          </div>

          {/* Inverted Gold/Slate Double Ring */}
          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 flex flex-col items-center text-center">
            <div className="w-12 h-12 rounded-full bg-[#ffd166] text-[#0c264d] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#576d8e] mb-3">
              <RefreshCw className="w-6 h-6 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
            </div>
            <h3 className="text-[#0c264d] font-bold text-sm mb-1">Navigating Transitions</h3>
            <p className="text-xs text-slate-700 leading-relaxed">
              Shifting suddenly between activities or environments can feel overwhelming—making advance notice and gentle transition buffers especially helpful.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 4: DEEP FOCUSED INTERESTS (GOLD CARD + w-64 GRAPHIC + INVERTED HORIZONTAL FEATURE CARDS) */}
      <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Highly Focused, Passionate Interests
        </h2>

        <ImageWithFallback
          src="/images/autism/autism-symptoms-Reptab-interests.webp"
          alt="Illustration representing deep specialized interests and flow states"
          className="block mx-auto w-64 max-w-full h-auto mb-3 rounded-lg shadow-sm border border-[#ffd166] bg-white"
        />
        <p className="text-center text-xs italic text-slate-600 max-w-md mx-auto mb-6">
          Deep, specialized interests often lead to profound expertise, flow states, and immense personal joy.
        </p>

        <p className="text-sm text-slate-700 leading-relaxed mb-8 text-center max-w-3xl mx-auto">
          Special interests are a hallmark feature of autism and serve as a rich source of joy, mastery, relaxation, and personal identity.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-4xl mx-auto">
          {/* Standard Slate/Gold Badge */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#576d8e]"></div>
            <div className="w-12 h-12 rounded-lg bg-[#576d8e] text-[#ffd166] flex items-center justify-center shrink-0 shadow-sm">
              <Target className="w-6 h-6 text-[#ffd166]" color="#ffd166" strokeWidth={2.25} />
            </div>
            <div className="pr-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-1">Intensity</h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                Passionate, all-consuming focus paired with extraordinary depth of knowledge and curiosity.
              </p>
            </div>
          </div>

          {/* Inverted Gold/Slate Twin Badge */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
            <div className="w-12 h-12 rounded-lg bg-[#ffd166] text-[#0c264d] flex items-center justify-center shrink-0 shadow-sm border border-[#0c264d]/25">
              <Clock className="w-6 h-6 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
            </div>
            <div className="pr-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-1">Persistence</h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                Enduring interests that may last months, years, or a lifetime and frequently evolve into fulfilling hobbies or careers.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: SENSORY REACTIVITY (CANVA SLATE CARD + w-64 GRAPHIC + 2-COLOR SLATE/GOLD CSS DIAMONDS) */}
      <section className="bg-[#576d8e]/15 border-2 border-[#576d8e] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Hyper- or Hyporeactivity to Sensory Input
        </h2>

        <ImageWithFallback
          src="/images/autism/autism-symptoms-Reptab-sensory.webp"
          alt="Illustration representing heightened and reduced sensory reactivity"
          className="block mx-auto w-64 max-w-full h-auto mb-3 rounded-lg shadow-sm border border-[#576d8e] bg-white"
        />
        <p className="text-center text-xs italic text-slate-600 max-w-md mx-auto mb-6">
          Sensory processing differences mean the environment is often experienced with unique and powerful intensity.
        </p>

        <p className="text-sm text-slate-700 leading-relaxed mb-8 text-center max-w-3xl mx-auto">
          Autistic individuals frequently experience distinct patterns of sensory sensitivity and sensory seeking across sound, light, touch, taste, smell, and movement.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup>
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {/* Hypersensitivity Card (Slate Header Badge) */}
          <div className="bg-white p-6 rounded-xl shadow-sm border-t-4 border-[#576d8e]">
            <div className="flex items-center gap-3 mb-4 border-b border-gray-100 pb-3">
              <div className="w-10 h-10 rounded-lg bg-[#576d8e] text-[#ffd166] flex items-center justify-center shrink-0 shadow-sm">
                <Zap className="w-5 h-5 text-[#ffd166]" color="#ffd166" strokeWidth={2.25} />
              </div>
              <h3 className="font-bold text-[#0c264d] text-base">
                Hypersensitivity
              </h3>
            </div>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <div className="w-2.5 h-2.5 rotate-45 bg-[#576d8e] mt-1.5 shrink-0"></div>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Overwhelmed by loud sounds, bright lighting, strong scents, or uncomfortable textures.
                </p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2.5 h-2.5 rotate-45 bg-[#ffd166] mt-1.5 shrink-0"></div>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Cumulative sensory overload that can trigger meltdowns, shutdowns, or the need for quiet recovery.
                </p>
              </div>
            </div>
          </div>

          {/* Hyposensitivity Card (Inverted Gold Header Badge) */}
          <div className="bg-white p-6 rounded-xl shadow-sm border-t-4 border-[#ffd166]">
            <div className="flex items-center gap-3 mb-4 border-b border-gray-100 pb-3">
              <div className="w-10 h-10 rounded-lg bg-[#ffd166] text-[#0c264d] flex items-center justify-center shrink-0 shadow-sm border border-[#0c264d]/25">
                <Compass className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
              </div>
              <h3 className="font-bold text-[#0c264d] text-base">
                Hyposensitivity
              </h3>
            </div>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <div className="w-2.5 h-2.5 rotate-45 bg-[#ffd166] mt-1.5 shrink-0"></div>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Actively seeking intense sensory experiences such as vigorous movement, deep pressure, or rich sound.
                </p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2.5 h-2.5 rotate-45 bg-[#576d8e] mt-1.5 shrink-0"></div>
                <p className="text-xs text-slate-700 leading-relaxed">
                  High pain tolerance or seeking engaging tactile input to feel grounded and regulated.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: OVERLAPPING REPETITIVE BEHAVIORS — STIMMING, CLASSIC OCD & TOURETTIC OCD (GOLD OUTER CARD — SPLIT-RAIL DOSSIER) */}
      <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          When Repetitive Behaviors Overlap:
          <br />
          Stimming, Classic OCD &amp; Tourettic OCD
        </h2>

<div className="max-w-3xl mx-auto space-y-3 mb-8 text-sm text-slate-700 leading-relaxed text-left">
  <p>
    On the surface, tapping an object, repeating a phrase, lining up items, or adjusting clothing can look nearly identical across autism, Obsessive-Compulsive Disorder (OCD), and co-occurring tic conditions.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">6</sup> Looking at <em>how a behavior feels internally</em>—rather than just what it looks like from the outside—helps separate core autistic traits from separate conditions that can happen alongside autism.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">5, 6</sup>
  </p>
  <p>
    Below, the first pattern—<strong className="text-[#0c264d]">stimming and sameness</strong>—is a natural part of autism itself. The next two—<strong className="text-[#0c264d]">classic OCD</strong> and <strong className="text-[#0c264d]">Tourettic OCD (TOCD)</strong>, an intermediate tic–OCD presentation driven by physical tension and &ldquo;not just right&rdquo; sensations—are distinct, co-occurring conditions rather than symptoms of autism.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1, 4</sup>
  </p>
</div>

        {/* Icon-Free Split-Rail Dossier (4 / 8 Layout — Alternating Slate & Gold Stripes) */}
        <div className="max-w-5xl mx-auto space-y-4 mb-6">
          {/* Row 1: Autistic Stimming & Sameness */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-gray-200">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#576d8e]"></div>
            <div className="lg:col-span-4 min-w-0 bg-[#f4f4f4]/70 p-5 pl-6 flex flex-col justify-center gap-2">
              <span className="inline-block max-w-full bg-[#576d8e] text-[#ffd166] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded leading-snug self-start">
                Self-Regulation
              </span>
              <h3 className="text-[#0c264d] font-bold text-base">
                Autistic Stimming &amp; Sameness
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Grounding, predictable, or joyful sensory input
              </p>
            </div>
            <div className="lg:col-span-8 min-w-0 p-5">
              <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed">
                <li>
                  <strong className="text-[#0c264d]">Internal Feel:</strong> Typically experienced as calming, organizing, absorbing, or expressive—even when done during stress to bring the nervous system back to baseline.
                </li>
                <li>
                  <strong className="text-[#0c264d]">Core Purpose:</strong> Regulates sensory input, preserves energy through familiar routines, or expresses excitement and deep focus rather than neutralizing an intrusive threat.
                </li>
              </ul>
            </div>
          </div>

          {/* Row 2: Classic OCD Compulsions */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-gray-200">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
            <div className="lg:col-span-4 min-w-0 bg-[#f4f4f4]/70 p-5 pl-6 flex flex-col justify-center gap-2">
              <span className="inline-block max-w-full bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded leading-snug self-start">
                Anxiety-Driven
              </span>
              <h3 className="text-[#0c264d] font-bold text-base">
                Classic OCD Compulsions
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Triggered by unwanted, distressing thoughts
              </p>
            </div>
            <div className="lg:col-span-8 min-w-0 p-5">
              <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed">
                <li>
                  <strong className="text-[#0c264d]">Internal Feel:</strong> Feels ego-dystonic (unwanted and distressing), fueled by anxious &ldquo;what if&rdquo; worries around harm, contamination, or preventing a feared outcome.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">4</sup>
                </li>
                <li>
                  <strong className="text-[#0c264d]">Core Purpose:</strong> Multi-step rituals—such as checking, washing, or seeking reassurance—performed to temporarily quiet obsessive fear.
                </li>
              </ul>
            </div>
          </div>

          {/* Row 3: Tourettic OCD (TOCD) */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-gray-200">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#576d8e]"></div>
            <div className="lg:col-span-4 min-w-0 bg-[#f4f4f4]/70 p-5 pl-6 flex flex-col justify-center gap-2">
              <span className="inline-block max-w-full bg-[#576d8e] text-[#ffd166] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded leading-snug self-start">
                Sensory-Urge Bridge
              </span>
              <h3 className="text-[#0c264d] font-bold text-base">
                Tourettic OCD (TOCD)
                <sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1, 4</sup>
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Physical urges &amp; &ldquo;not just right&rdquo; sensations
              </p>
            </div>
            <div className="lg:col-span-8 min-w-0 p-5">
              <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed">
                <li>
                  <strong className="text-[#0c264d]">Internal Feel:</strong> Driven primarily by somatic premonitory tension or an uncomfortable sense of sensory incompleteness rather than catastrophic fears—often alongside heightened sensitivity to seams, tags, or uneven touch.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1, 4, 5</sup>
                </li>
                <li>
                  <strong className="text-[#0c264d]">Signature Patterns:</strong> Complex, tic-like repetitions such as tapping, rubbing, touching symmetrically (&ldquo;evening up&rdquo;), arranging objects, or repeating movements to a specific count until the physical discomfort briefly subsides.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">4, 6</sup>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Support Takeaway Strip */}
        <div className="bg-white border-l-4 border-[#576d8e] p-4 rounded-lg shadow-sm max-w-5xl mx-auto flex items-start gap-3">
          <ShieldCheck className="w-5 h-5 text-[#576d8e] shrink-0 mt-0.5" color="#576d8e" strokeWidth={2.25} />
          <p className="text-xs text-slate-700 leading-relaxed">
            <strong className="text-[#0c264d]">Why This Distinction Matters for Support:</strong> Harmless autistic stims and calming routines help regulate the nervous system and should never be targeted for elimination. By contrast, when repetitive urges feel physically draining, involuntary, or trapped in distressing &ldquo;not just right&rdquo; loops, identifying Tourettic OCD helps clinicians avoid one-size-fits-all fear-based OCD scripts and instead tailor care—often blending tic-focused strategies (such as CBIT), sensory-adapted ERP, and practical sensory accommodations.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">4, 6</sup>
          </p>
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
            <p>1. Mansueto, C. S., &amp; Keuler, D. J. (2007). Tic or Compulsion? It&apos;s Tourettic OCD. <i>Focus</i>.</p>
            <p>2. MacLennan, K., et al. (2021). In Our Own Words: The Complex Sensory Experiences of Autistic Adults. <i>Journal of Autism and Developmental Disorders</i>.</p>
            <p>3. Petty, S., et al. (2022). Revising our understanding of emotional distress for autistic adults; call for research. <i>Current Psychology</i>.</p>
            <p>4. Katz, T. C., Bui, T. H., Worhach, J., Bogut, G., &amp; Tomczak, K. K. (2022). Tourettic OCD: Current understanding and treatment challenges of a unique endophenotype. <i>Frontiers in Psychiatry</i>.</p>
            <p>5. Prato, A., Saia, F., Ferrigno, M., Finocchiaro, V., Barone, R., &amp; Rizzo, R. (2024). Sensory phenomena in children with Tourette syndrome or autism spectrum disorder. <i>Frontiers in Psychiatry</i>.</p>
            <p>6. Katz, T. C., Khan, T. R., Chaponis, O., &amp; Tomczak, K. K. (2025). Repetitive but Not Interchangeable: Similarities and Differences in the Repetitive Behaviors of Tourette Syndrome, Obsessive-Compulsive Disorder, Tourettic Obsessive-Compulsive Disorder, and Autism Spectrum Disorder. <i>Psychiatric Clinics of North America</i>.</p>
          </div>
        </div>

        {/* BACKGROUND SOURCES: CYAN */}
        <div>
          <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
            Background Sources
          </h4>
          <ul className="list-none text-xs space-y-3 text-slate-600 leading-relaxed p-0 m-0" style={{ textIndent: 0 }}>
            <li>American Psychiatric Association. (2022). <i>Diagnostic and Statistical Manual of Mental Disorders</i> (5th ed., text rev.). American Psychiatric Publishing.</li>
            <li>Kapp, S. K., Steward, R., Crane, L., et al. (2019). &lsquo;People should be allowed to do what they like&rsquo;: Autistic adults&rsquo; views and experiences of stimming. <i>Autism</i>.</li>
            <li>Tourette Association of America. <i>Understanding Tics, Tourette Syndrome, and Co-Occurring Conditions</i>.</li>
          </ul>
        </div>
      </div>
    </article>
  );
}