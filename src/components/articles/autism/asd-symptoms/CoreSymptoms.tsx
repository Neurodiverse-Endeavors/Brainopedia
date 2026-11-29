import { ImageWithFallback } from '../../../figma/ImageWithFallback';
import {
  Users,
  Clock,
  AlertCircle,
  ShieldCheck,
  Search,
  MessageSquare,
  Repeat
} from 'lucide-react';

interface CoreSymptomsProps {
  setCurrentArticle?: (article: string) => void;
}

export function CoreSymptoms({ setCurrentArticle }: CoreSymptomsProps) {
  return (
    <article className="space-y-8 text-[#0c264d] font-spartan max-w-full w-full min-w-0 animate-in fade-in duration-300">
      {/* SECTION 1: INTRODUCTION (CYAN CARD + LOOPING MP4/WEBP) */}
      <div className="bg-[#2abcd4]/20 border-2 border-[#2abcd4] rounded-xl p-6 shadow-sm">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Understanding Core Characteristics
        </h2>

        {/* Centered MP4 Video with WebP Poster & ImageWithFallback Backup */}
        <div className="w-full mb-6">
          <div className="mx-auto w-96 max-w-full">
            <video
              poster="/images/autism/autism-symptoms-Coretab-manuals.webp"
              className="w-full h-auto rounded-lg shadow-sm border border-[#2abcd4]"
              autoPlay
              loop
              muted
              playsInline
              aria-label="Colorful patterned brain resting on diagnostic manuals representing autism diversity"
            >
              <source
                src="/images/autism/autism-symptoms-Coretab-manuals.mp4"
                type="video/mp4"
              />
              <ImageWithFallback
                src="/images/autism/autism-symptoms-Coretab-manuals.webp"
                alt="Colorful patterned brain resting on diagnostic manuals representing autism diversity"
                className="block mx-auto w-96 max-w-full h-auto rounded-lg shadow-sm border border-[#2abcd4]"
              />
            </video>
          </div>
        </div>

        <div className="max-w-3xl mx-auto mb-6 text-center">
          <p className="text-sm text-slate-700 leading-relaxed">
            The characteristics of autism spectrum disorder (∞) are highly variable, falling into two main
            categories defined by the DSM-5-TR:<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup> persistent
            differences in social communication and interaction, alongside focused, repetitive patterns of
            behavior, interests, sensory processing, or routines.
          </p>
        </div>

        <div className="bg-[#ffd166]/40 border-l-4 border-[#0c264d] p-4 rounded-lg flex items-start gap-3 max-w-3xl mx-auto">
          <AlertCircle className="w-5 h-5 mt-0.5 shrink-0 text-[#0c264d]" />
          <p className="text-sm text-slate-700 leading-relaxed">
            <strong className="text-[#0c264d]">Remember:</strong> These characteristics exist on a multidimensional
            spectrum with tremendous variation in strengths and support needs. No two autistic (∞) people
            present in exactly the same way.
          </p>
        </div>
      </div>

      {/* SECTION 2: DSM-5-TR DIAGNOSTIC CATEGORIES (YELLOW CARD + VARIED ICON BADGES) */}
      <div className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          DSM-5-TR Diagnostic Categories
        </h2>

        <div className="w-full max-w-2xl mx-auto mb-8">
          <ImageWithFallback
            src="/images/autism/autism-symptoms-Coretab-2core-venn.webp"
            alt="Autism Diagnostic Criteria Venn Diagram"
            className="block mx-auto w-full max-w-full h-auto rounded-lg shadow-sm border border-[#ffd166]"
          />
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-[#ffd166]/60 space-y-6">
          <div className="flex items-center gap-3 border-b border-gray-100 pb-3">
            <div className="w-10 h-10 rounded-lg bg-[#e0f2fe] text-[#0A9DC4] flex items-center justify-center shrink-0 shadow-sm border border-[#bae6fd]">
              <Search className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-lg text-[#0c264d]">
              Two Core Diagnostic Domains
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex flex-col sm:flex-row gap-4 p-5 bg-[#f4f4f4]/60 rounded-xl border border-gray-200 shadow-sm">
              <div className="w-12 h-12 rounded-lg bg-[#0c264d] text-[#ffd166] flex items-center justify-center shrink-0 shadow-sm">
                <MessageSquare className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-sm text-[#0c264d] mb-1">
                  1. Social Communication &amp; Interaction
                </h4>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Persistent differences in social-emotional reciprocity, nonverbal communication styles, and
                  developing, navigating, or maintaining relationships across contexts.
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 p-5 bg-[#f4f4f4]/60 rounded-xl border border-gray-200 shadow-sm">
              <div className="w-12 h-12 rounded-lg bg-[#576d8e] text-white flex items-center justify-center shrink-0 shadow-sm">
                <Repeat className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-sm text-[#0c264d] mb-1">
                  2. Restricted &amp; Repetitive Patterns
                </h4>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Self-regulatory movements (stimming), preference for predictable routines, deep and passionate
                  focused interests, or heightened and reduced sensory reactivity.
                </p>
              </div>
            </div>
          </div>

          {/* Criteria C, D, E with Varied Double-Ring Badges */}
          <div className="pt-4 border-t border-gray-100 grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="flex flex-col items-center text-center p-4 bg-white rounded-xl border border-gray-100 shadow-sm">
              <div className="w-10 h-10 rounded-full bg-[#0c264d] text-[#ffd166] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#2abcd4] mb-3">
                <Clock className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-xs uppercase tracking-wider text-[#0c264d] mb-1">
                Criterion C
              </h4>
              <p className="text-xs text-slate-700 leading-relaxed">
                <strong>Early Onset:</strong> Traits are present in the early developmental period, though they
                may become more visible as social demands grow.
              </p>
            </div>

            <div className="flex flex-col items-center text-center p-4 bg-white rounded-xl border border-gray-100 shadow-sm">
              <div className="w-10 h-10 rounded-full bg-[#576d8e] text-white flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166] mb-3">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-xs uppercase tracking-wider text-[#0c264d] mb-1">
                Criterion D
              </h4>
              <p className="text-xs text-slate-700 leading-relaxed">
                <strong>Functional Impact:</strong> Characteristics create meaningful support needs in daily
                social, educational, occupational, or sensory environments.
              </p>
            </div>

            <div className="flex flex-col items-center text-center p-4 bg-white rounded-xl border border-gray-100 shadow-sm">
              <div className="w-10 h-10 rounded-full bg-[#0A9DC4] text-white flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0c264d] mb-3">
                <Users className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-xs uppercase tracking-wider text-[#0c264d] mb-1">
                Criterion E
              </h4>
              <p className="text-xs text-slate-700 leading-relaxed">
                <strong>Differential Clarity:</strong> Differences are not better explained by intellectual
                disability (ID) or global developmental delay (GDD) alone.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* SECTION 3: VARIATION ACROSS THE SPECTRUM (NAVY CARD + 3D ACCENT BORDER MINI CARDS) */}
      <div className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Variation Across the Spectrum
        </h2>

        <div className="bg-white rounded-xl border-2 border-[#2abcd4] p-6 mb-6 text-center max-w-3xl mx-auto shadow-sm">
          <p className="italic text-base text-[#0c264d]">
            &ldquo;If you&rsquo;ve met one person with autism, you&rsquo;ve met one person with autism.&rdquo;
          </p>
          <p className="text-xs font-bold mt-2 text-[#576d8e]">&mdash; Dr. Stephen Shore</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-4xl mx-auto">
          <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="pl-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-1 border-b border-gray-100 pb-1">
                Presence
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                Every autistic (∞) person has a unique combination of traits; no individual shows every characteristic.
              </p>
            </div>
          </div>

          <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]"></div>
            <div className="pl-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-1 border-b border-gray-100 pb-1">
                Support Needs
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                Support needs vary widely across domains, from intermittent accommodations to substantial daily support.
              </p>
            </div>
          </div>

          <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
            <div className="pl-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-1 border-b border-gray-100 pb-1">
                Context
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                Capabilities and energy fluctuate based on sensory comfort, predictability, fatigue, and environmental support.
              </p>
            </div>
          </div>

          <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#576d8e]"></div>
            <div className="pl-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-1 border-b border-gray-100 pb-1">
                Masking
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                Camouflaging natural autistic (∞) traits to fit neurotypical expectations can hide real support needs and cause fatigue.
              </p>
            </div>
          </div>
        </div>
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
            <p>1. American Psychiatric Association. (2022). <i>Diagnostic and Statistical Manual of Mental Disorders</i> (5th ed., text rev.). American Psychiatric Publishing.</p>
          </div>
        </div>

        {/* BACKGROUND SOURCES: CYAN */}
        <div>
          <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
            Background Sources
          </h4>
          <ul className="list-none text-xs space-y-3 text-slate-600 leading-relaxed p-0 m-0" style={{ textIndent: 0 }}>
            <li>Constantino, J. N., &amp; Charman, T. (2016). Diagnosis of autism spectrum disorder: Reconciling the syndrome, its diverse etiology, and variation in expression. <i>The Lancet Neurology</i>.</li>
            <li>Hull, L., et al. (2017). Putting on My Best Normal: Social Camouflaging in Adults with Autism Spectrum Conditions. <i>Journal of Autism and Developmental Disorders</i>.</li>
            <li>Lord, C., et al. (2020). Autism spectrum disorder. <i>Nature Reviews Disease Primers</i>.</li>
          </ul>
        </div>
      </div>
    </article>
  );
}