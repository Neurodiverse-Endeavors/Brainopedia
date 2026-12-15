import {
  Users,
  Sparkles,
  HeartHandshake,
  MessageSquare,
  ShieldCheck,
  Home,
  Scale,
  Lock,
} from 'lucide-react';
import { ImageWithFallback } from '../../../figma/ImageWithFallback';

interface RelationshipsContentProps {
  setCurrentArticle?: (article: string) => void;
}

export function RelationshipsContent({ setCurrentArticle }: RelationshipsContentProps) {
  return (
    <article className="space-y-8 text-[#0c264d] font-spartan max-w-full w-full min-w-0 animate-fadeIn">
      {/* ==========================================
          SECTION 1: FRIENDSHIPS (Gold Outer Card — Wide Feature Blocks w/ Smaller Double Rings)
      ========================================== */}
      <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
        <p className="text-xs uppercase tracking-wider text-[#0A9DC4] font-bold text-center mb-1">
          Relationships &amp; Social Life
        </p>
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Friendships
        </h2>

        <p className="text-sm text-slate-700 leading-relaxed text-left mb-8 max-w-3xl mx-auto">
          Autistic people form deep, meaningful friendships, though the rhythm and structure of these connections often differ from neurotypical expectations.
        </p>

        <ImageWithFallback
          src="/images/autism/autism-living-RStab-friends.webp"
          alt="Graphic representing autistic friendships"
          className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#ffd166]"
        />

        {/* 4 Horizontal Feature Cards — Smaller Double-Ring Circle Badges (Dark Cyan+Gold & Inverted Gold+Dark Cyan) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-5xl mx-auto">
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
            <div className="w-10 h-10 rounded-full bg-[#0A9DC4] text-white flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166] mt-0.5">
              <Users className="w-5 h-5 text-white" color="#ffffff" strokeWidth={2.25} />
            </div>
            <div className="pr-2 flex-1">
              <h3 className="text-[#0c264d] font-bold text-base mb-1">
                Quality over Quantity
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed">
                Many prefer one or two intense, loyal friendships over a large social circle.
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
            <div className="w-10 h-10 rounded-full bg-[#ffd166] text-[#0c264d] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0A9DC4] mt-0.5">
              <Sparkles className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
            </div>
            <div className="pr-2 flex-1">
              <h3 className="text-[#0c264d] font-bold text-base mb-1">
                Shared Interests
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed">
                Connections are often built around &ldquo;parallel play&rdquo; or shared deep passions rather than small talk.
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
            <div className="w-10 h-10 rounded-full bg-[#ffd166] text-[#0c264d] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0A9DC4] mt-0.5">
              <HeartHandshake className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
            </div>
            <div className="pr-2 flex-1">
              <h3 className="text-[#0c264d] font-bold text-base mb-1">
                The &ldquo;Autistic-Autistic&rdquo; Bond
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed">
                Many report that friendships with other neurodivergent people feel more natural and require less &ldquo;masking.&rdquo;<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1, 5</sup>
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
            <div className="w-10 h-10 rounded-full bg-[#0A9DC4] text-white flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166] mt-0.5">
              <MessageSquare className="w-5 h-5 text-white" color="#ffffff" strokeWidth={2.25} />
            </div>
            <div className="pr-2 flex-1">
              <h3 className="text-[#0c264d] font-bold text-base mb-1">
                Digital Connection
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed">
                Online communities can provide vital social outlets that are less sensory-taxing than in-person hangouts.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION 2: ROMANTIC RELATIONSHIPS, SEXUALITY & IDENTITY (Dark Cyan Outer Card — Broadsheet Monograph 2-Column Ledger)
      ========================================== */}
      <section className="bg-[#0A9DC4]/15 border-2 border-[#0A9DC4] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Romantic Relationships, Sexuality &amp; Identity
        </h2>

        <p className="text-sm text-slate-700 leading-relaxed text-left mb-8 max-w-3xl mx-auto">
          Autistic individuals experience the full spectrum of romantic desires, sexual orientations, and relationship preferences—bringing strengths such as directness, loyalty, and deep devotion to their partnerships.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">6, 10</sup> Understanding one&apos;s own body, sensory needs, and identity without shame is a core part of healthy adulthood. Further down this page, you can also explore more guidance on what is often called &ldquo;family life&rdquo; or sexual education—including body autonomy, Safety Circles, and practical privacy boundaries.
        </p>

        <ImageWithFallback
          src="/images/autism/autism-living-RStab-romance.webp"
          alt="Graphic representing romantic relationships, intimacy, and affirming identity"
          className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#0A9DC4]"
        />

        {/* Broadsheet Monograph 2-Column Ledger (Alternating Dark Cyan & Gold CSS Diamonds) */}
        <div className="max-w-5xl mx-auto bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-gray-200">
            {/* Left Column: Navigating Romantic Partnerships */}
            <div className="p-6 border-t-4 border-[#0A9DC4] min-w-0">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-5 pb-2.5 border-b border-gray-100">
                <h3 className="text-[#0c264d] font-bold text-base">
                  Navigating Partnerships
                </h3>
                <span className="bg-[#0A9DC4] text-white text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                  Relationship Dynamics
                </span>
              </div>

              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-2.5 h-2.5 rotate-45 bg-[#0A9DC4] mt-1.5 shrink-0"></div>
                  <div>
                    <h4 className="text-[#0c264d] font-bold text-sm mb-0.5">
                      Direct Communication Styles
                    </h4>
                    <p className="text-xs text-slate-700 leading-relaxed">
                      Clear, literal communication can be a major relationship strength, reducing the unspoken &ldquo;mind-reading&rdquo; that often creates conflict.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-2.5 h-2.5 rotate-45 bg-[#ffd166] mt-1.5 shrink-0"></div>
                  <div>
                    <h4 className="text-[#0c264d] font-bold text-sm mb-0.5">
                      Sensory-Friendly Intimacy
                    </h4>
                    <p className="text-xs text-slate-700 leading-relaxed">
                      Physical closeness involves intense touch, sound, scent, and lighting. Open check-ins—or written and AAC communication options—help partners honor sensory limits and interoception cues comfortably.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">10</sup>
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-2.5 h-2.5 rotate-45 bg-[#0A9DC4] mt-1.5 shrink-0"></div>
                  <div>
                    <h4 className="text-[#0c264d] font-bold text-sm mb-0.5">
                      Neurodiverse Couples
                    </h4>
                    <p className="text-xs text-slate-700 leading-relaxed">
                      Relationships between autistic and non-autistic partners thrive when both people treat each other&apos;s communication and sensory needs as valid &ldquo;social languages.&rdquo;
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Understanding Sexuality & Identity */}
            <div className="p-6 border-t-4 border-[#ffd166] min-w-0 flex flex-col">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-5 pb-2.5 border-b border-gray-100">
                <h3 className="text-[#0c264d] font-bold text-base">
                  Sexuality &amp; Self-Understanding
                </h3>
                <span className="bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                  Affirming Identity
                </span>
              </div>

              <div className="space-y-4 flex-1">
                <div className="flex items-start gap-3">
                  <div className="w-2.5 h-2.5 rotate-45 bg-[#ffd166] mt-1.5 shrink-0"></div>
                  <div>
                    <h4 className="text-[#0c264d] font-bold text-sm mb-0.5">
                      Full Spectrum of Orientation &amp; Gender
                    </h4>
                    <p className="text-xs text-slate-700 leading-relaxed">
                      Research consistently reports higher rates of LGBTQ+, gender-diverse, and asexual or aromantic identities among autistic individuals compared to non-autistic peers.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">10</sup> Every orientation—including choosing not to pursue romance or sex—is completely valid.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-2.5 h-2.5 rotate-45 bg-[#0A9DC4] mt-1.5 shrink-0"></div>
                  <div>
                    <h4 className="text-[#0c264d] font-bold text-sm mb-0.5">
                      Public vs. Private Rules Without Shame
                    </h4>
                    <p className="text-xs text-slate-700 leading-relaxed">
                      Teaching matter-of-fact distinctions between private body care or curiosity and public spaces guides natural development safely rather than attaching stigma or punishment.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-2.5 h-2.5 rotate-45 bg-[#ffd166] mt-1.5 shrink-0"></div>
                  <div>
                    <h4 className="text-[#0c264d] font-bold text-sm mb-0.5">
                      Explicit, Enthusiastic Consent
                    </h4>
                    <p className="text-xs text-slate-700 leading-relaxed">
                      Clear verbal, written, or AAC agreements replace vague hints—confirming that consent is active, ongoing, and can be paused or withdrawn by either person at any moment.
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-5 pt-4 border-t border-gray-100">
                <p className="text-xs text-slate-700 leading-relaxed">
                  <strong className="text-[#0c264d]">More on &ldquo;Family Life&rdquo; &amp; Sexual Education Below:</strong> Continue down this page for concrete guidance on protecting vulnerable youth and adults, the concentric Safety Circles framework, and practical privacy boundaries.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION 3: FAMILY RELATIONSHIPS (Gold Outer Card — Clean Rounded Squares + Bare Icon Foundation Tile)
      ========================================== */}
      <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Family Relationships
        </h2>

        <p className="text-sm text-slate-700 leading-relaxed text-left mb-8 max-w-3xl mx-auto">
          Autism often runs in families, shaping rich multi-generational dynamics rooted in mutual understanding, sensory-aware parenting, and evolving adult autonomy.
        </p>

        <ImageWithFallback
          src="/images/autism/autism-living-RStab-family.webp"
          alt="Graphic representing family relationships and dynamics"
          className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#ffd166]"
        />

        {/* 2 Clean Rounded-Square Cards + 1 Full-Width Bare Icon Tile */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-5xl mx-auto">
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
            <div className="w-10 h-10 rounded-lg bg-[#0A9DC4] text-white flex items-center justify-center shrink-0 shadow-sm mt-0.5">
              <ShieldCheck className="w-5 h-5 text-white" color="#ffffff" strokeWidth={2.25} />
            </div>
            <div className="pr-2 flex-1">
              <h3 className="text-[#0c264d] font-bold text-base mb-1">
                Family Acceptance
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed">
                Family understanding and validation are among the strongest predictors of long-term emotional wellbeing for autistic individuals.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup>
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
            <div className="w-10 h-10 rounded-lg bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 flex items-center justify-center shrink-0 shadow-sm mt-0.5">
              <Home className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
            </div>
            <div className="pr-2 flex-1">
              <h3 className="text-[#0c264d] font-bold text-base mb-1">
                Autistic Parenting
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed">
                Many autistic adults are parents themselves, often bringing deep empathy, patience, and insight to their children&apos;s sensory and communication needs.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">9</sup>
              </p>
            </div>
          </div>

          {/* Wide Full-Width Card — Bare Open High-Contrast Icon */}
          <div className="md:col-span-2 flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
            <Scale className="w-6 h-6 text-[#0A9DC4] shrink-0 mt-0.5 ml-2" color="#0A9DC4" strokeWidth={2.25} />
            <div className="pr-2 flex-1">
              <h3 className="text-[#0c264d] font-bold text-base mb-1">
                Renegotiating Autonomy
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed">
                As autistic youth grow into adulthood, many families shift toward &ldquo;supported decision-making&rdquo; rather than broad guardianship—protecting safety while honoring independent choices.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION 4: BODY AUTONOMY, SAFETY CIRCLES & PROTECTING THE VULNERABLE (Dark Cyan Outer Card — Icon-Free Split-Rail Dossier)
      ========================================== */}
      <section className="bg-[#0A9DC4]/15 border-2 border-[#0A9DC4] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Body Autonomy: <br /> Relationship Safety &amp; Safety Circles
        </h2>

        <p className="text-sm text-slate-700 leading-relaxed text-left mb-8 max-w-3xl mx-auto">
          Withholding relationship and &ldquo;family life&rdquo; or sexual education does not protect vulnerable autistic youth or adults—in fact, research links lower sexual knowledge from trusted social sources (parents, teachers, and peers) to significantly elevated rates of coercion and victimization.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2, 8</sup> Concrete, literal, age-adapted education equips individuals with the language and confidence to protect their bodies and spot boundary violations early.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">4, 10</sup>
        </p>

        <ImageWithFallback
          src="/images/autism/autism-living-rstab-safety-circles.webp"
          alt="Concentric Safety Circles diagram showing boundaries for Touch, Talk, and Trust from the Private Self outward to strangers"
          className="block mx-auto w-full max-w-2xl h-auto mb-6 rounded-lg shadow-sm border border-[#0A9DC4]"
        />

        {/* Icon-Free Split-Rail Dossier (4 / 8 Layout — Alternating Dark Cyan & Gold Stripes) */}
        <div className="max-w-5xl mx-auto space-y-4 mb-6">
          {/* Row 1: Knowledge & Compliance Gap */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-gray-200">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
            <div className="lg:col-span-4 min-w-0 bg-[#f4f4f4]/70 p-5 pl-6 flex flex-col justify-center gap-2">
              <span className="inline-block max-w-full bg-[#0A9DC4] text-white text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded leading-snug self-start">
                Protection First
              </span>
              <h3 className="text-[#0c264d] font-bold text-base">
                Closing the Knowledge &amp; Compliance Gap
                <sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2, 8</sup>
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Why literal education and safe refusal protect against harm
              </p>
            </div>
            <div className="lg:col-span-8 min-w-0 p-5 space-y-2.5">
              <p className="text-sm text-slate-700 leading-relaxed">
                Vulnerability stems from systemic gaps—not personal flaws. Many autistic children are heavily reinforced for complying with adults, while surveys show high rates of sexual violence and coercion, particularly among autistic women, gender-diverse people, and individuals with higher support needs.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2, 8</sup>
              </p>
              <ul className="list-disc ml-5 text-xs text-slate-700 space-y-1.5 leading-relaxed">
                <li><strong className="text-[#0c264d]">Unlearn Automatic Compliance:</strong> Rehearse saying <em>&ldquo;No,&rdquo; &ldquo;Stop,&rdquo;</em> or <em>&ldquo;I don&apos;t want a hug&rdquo;</em> with familiar adults and peers so refusal feels safe and practiced.</li>
                <li><strong className="text-[#0c264d]">Use Accurate Body Terms:</strong> Teach clear anatomical names rather than vague euphemisms, and distinguish safe surprises (like a birthday gift) from unsafe secrets (<em>&ldquo;don&apos;t tell anyone we did this&rdquo;</em>).</li>
              </ul>
            </div>
          </div>

          {/* Row 2: Origins & The 6 Concentric Rings */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-gray-200">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
            <div className="lg:col-span-4 min-w-0 bg-[#f4f4f4]/70 p-5 pl-6 flex flex-col justify-center gap-2">
              <span className="inline-block max-w-full bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded leading-snug self-start">
                6 Concentric Rings
              </span>
              <h3 className="text-[#0c264d] font-bold text-base">
                The Safety Circles Concept &amp; Relationship Rings
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Created by Marklyn Champagne &amp; Leslie Walker-Hirsch; published by James Stanfield Company
              </p>
            </div>
            <div className="lg:col-span-8 min-w-0 p-5 space-y-2.5">
              <p className="text-sm text-slate-700 leading-relaxed">
                The concentric social-boundaries concept was originally created by <strong className="text-[#0c264d]">Marklyn Champagne</strong> and <strong className="text-[#0c264d]">Leslie Walker-Hirsch</strong> and developed into the widely used <strong className="text-[#0c264d]">Circles® Curriculum</strong> published by the <strong className="text-[#0c264d]">James Stanfield Company</strong>. Rather than relying on unwritten hints, the model maps clear rules for <strong className="text-[#0c264d]">Touch, Talk, and Trust</strong> onto six classic relationship rings radiating outward from the center (with current editions also distinguishing an outer public-environment layer):
              </p>
              <ul className="list-disc ml-5 text-xs text-slate-700 space-y-1.5 leading-relaxed">
                <li><strong className="text-[#0c264d]">Private Circle (Self):</strong> Just me—my body, my thoughts, personal privacy, and final say over physical touch.</li>
                <li><strong className="text-[#0c264d]">Close / Big Hug Circle:</strong> Immediate family, caregivers, or romantic partners—hugs, close affection, and deep personal trust (always with mutual consent).</li>
                <li><strong className="text-[#0c264d]">Far-Away Hug Circle:</strong> Close friends and extended family—side hugs, friendly closeness, and personal conversation.</li>
                <li><strong className="text-[#0c264d]">Handshake Circle:</strong> Teachers, therapists, neighbors, and coworkers—handshakes, high fives, and everyday friendly conversation.</li>
                <li><strong className="text-[#0c264d]">Wave Circle:</strong> Acquaintances and familiar community faces—waving or polite greetings without physical contact.</li>
                <li><strong className="text-[#0c264d]">Stranger Circle (and Outer Public Space):</strong> Unknown people—maintaining safe distance, no touch, and sharing no personal information; current editions also separate an outer <em>Stranger Space</em> ring for general public environments.</li>
                <li><strong className="text-[#0c264d]">Spotting &ldquo;Circle Jumping&rdquo; Red Flags:</strong> Healthy relationships move inward gradually. Anyone trying to jump straight from an outer ring into an inner ring—such as a new online contact or acquaintance pushing for private photos, secrets, or sudden physical closeness—is signaling a red flag.</li>
              </ul>
            </div>
          </div>

          {/* Row 3: The 3 Core Instructional Tiers */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-gray-200">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
            <div className="lg:col-span-4 min-w-0 bg-[#f4f4f4]/70 p-5 pl-6 flex flex-col justify-center gap-2">
              <span className="inline-block max-w-full bg-[#0A9DC4] text-white text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded leading-snug self-start">
                3 Core Tiers
              </span>
              <h3 className="text-[#0c264d] font-bold text-base">
                How the Circles® Curriculum Scales by Age
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Three progressive instructional tiers published by James Stanfield Company
              </p>
            </div>
            <div className="lg:col-span-8 min-w-0 p-5 space-y-2.5">
              <p className="text-sm text-slate-700 leading-relaxed">
                In the James Stanfield Company&apos;s published special-education series (developed alongside co-creators Marklyn Champagne and Leslie Walker-Hirsch, with an interactive companion app for practice), instruction scales across three age-adapted tiers:
              </p>
              <ul className="list-disc ml-5 text-xs text-slate-700 space-y-1.5 leading-relaxed">
                <li><strong className="text-[#0c264d]">Circles Elementary (Ages 5–10):</strong> Introduces personal space and foundational social boundaries to younger learners using simplified language and everyday school scenarios.</li>
                <li><strong className="text-[#0c264d]">Circles Level 1 (Older Students, Teens &amp; Adults):</strong> Serves as the core curriculum covering personal space, types of touch, levels of closeness, and the Touch, Talk, and Trust rules for each relationship ring.</li>
                <li><strong className="text-[#0c264d]">Circles Level 2 (Teens &amp; Adults):</strong> Explores advanced relationship skills including dating, consent, healthy versus unhealthy dynamics, and navigating complex social situations independently.</li>
              </ul>
              <p className="text-xs text-slate-600 leading-relaxed">
                <em>Editorial Note:</em> This overview is an independent educational summary provided for general awareness. Brainopedia is not affiliated with, sponsored by, or endorsed by the James Stanfield Company.
              </p>
            </div>
          </div>

          {/* Row 4: Inner Circles Never Override Autonomy */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-gray-200">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
            <div className="lg:col-span-4 min-w-0 bg-[#f4f4f4]/70 p-5 pl-6 flex flex-col justify-center gap-2">
              <span className="inline-block max-w-full bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded leading-snug self-start">
                Essential Rule
              </span>
              <h3 className="text-[#0c264d] font-bold text-base">
                Inner Circles Never Override Autonomy
                <sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">4</sup>
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Consent applies to every relationship in every ring
              </p>
            </div>
            <div className="lg:col-span-8 min-w-0 p-5 space-y-2.5">
              <p className="text-sm text-slate-700 leading-relaxed">
                Because exploitation frequently involves people an individual already knows—relatives, caregivers, peers, or dates—the person at the center always keeps the right to refuse touch or revoke consent with anyone in any ring. Because formal peer-reviewed outcome data on individual branded curricula remain limited, visual circle models work best when paired with real-world role-play and ongoing consent conversations.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">4</sup>
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white border-l-4 border-[#0A9DC4] p-4 rounded-lg shadow-sm max-w-5xl mx-auto flex items-start gap-3">
          <ShieldCheck className="w-5 h-5 text-[#0A9DC4] shrink-0 mt-0.5" color="#0A9DC4" strokeWidth={2.25} />
          <p className="text-xs text-slate-700 leading-relaxed">
            <strong className="text-[#0c264d]">Trusted Backup Network:</strong> Help every autistic youth and adult identify at least two trusted people they can contact—in person, by text, or via AAC—whenever an interaction feels confusing, pressured, or uncomfortable.
          </p>
        </div>
      </section>

      {/* ==========================================
          SECTION 5: PRIVACY BOUNDARIES, OVERSHARING & INTERVIEW PROTECTION (Gold Outer Card — Architectural Bento)
      ========================================== */}
      <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Privacy Boundaries: <br /> Oversharing &amp; Interview Protection
        </h2>

        <p className="text-sm text-slate-700 leading-relaxed text-left mb-8 max-w-3xl mx-auto">
          Social safety is not only about physical boundaries—it also covers <strong className="text-[#0c264d]">information boundaries</strong>. Many Level 1 and Level 2 autistic teens and adults speak with admirable honesty, yet may share sensitive personal, medical, or relationship history with job interviewers, coworkers, or strangers without realizing they have every right to keep those details private.
        </p>

        <ImageWithFallback
          src="/images/autism/autism-living-rstab-privacy-boundaries.webp"
          alt="Warm editorial scene illustrating healthy privacy boundaries and prepared communication during a job interview or workplace conversation"
          className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#ffd166]"
        />

        <div className="max-w-5xl mx-auto space-y-4">
          {/* High-Contrast Dark Cyan Spotlight Band */}
          <div className="bg-[#0A9DC4] text-white rounded-xl px-5 py-3.5 shadow-sm flex flex-wrap items-center justify-between gap-3">
            <h3 className="font-bold text-base text-white">
              Protecting Personal Information in Public &amp; Professional Spaces
            </h3>
            <span className="bg-[#ffd166] text-[#0c264d] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
              Level 1 &amp; 2 Focus
            </span>
          </div>

          {/* 4 Even Architectural Bento Tiles */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex flex-col">
              <div className="bg-[#f4f4f4] px-5 py-3 border-b border-gray-200 flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs uppercase tracking-wider font-bold text-[#0c264d]">
                  Underlying Drivers
                </span>
                <span className="bg-[#0A9DC4] text-white text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                  Why It Happens
                </span>
              </div>
              <div className="p-5 flex-1">
                <h3 className="text-[#0c264d] font-bold text-base mb-2">
                  Why Oversharing Happens
                </h3>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Valuing radical honesty, taking open-ended prompts literally (<em>&ldquo;Tell me about yourself&rdquo;</em> or <em>&ldquo;Why did you leave your last job?&rdquo;</em>), or feeling anxiety and pressure to give an authority figure a complete answer can lead someone to disclose burnout, trauma, mental health history, or diagnostic details before assessing whether the listener is safe.
                </p>
              </div>
            </div>

            <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex flex-col">
              <div className="bg-[#f4f4f4] px-5 py-3 border-b border-gray-200 flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs uppercase tracking-wider font-bold text-[#0c264d]">
                  Core Mindset
                </span>
                <span className="bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                  Healthy Boundary
                </span>
              </div>
              <div className="p-5 flex-1">
                <h3 className="text-[#0c264d] font-bold text-base mb-2">
                  Privacy Is Not Lying
                </h3>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Choosing not to share personal history with an interviewer, manager, or new acquaintance is not deception—it is a standard, protective boundary. You are only required to share information that fits the role and the level of trust someone has actually earned.
                </p>
              </div>
            </div>

            <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex flex-col">
              <div className="bg-[#f4f4f4] px-5 py-3 border-b border-gray-200 flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs uppercase tracking-wider font-bold text-[#0c264d]">
                  &ldquo;Talk&rdquo; Rings
                </span>
                <span className="bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                  Information Map
                </span>
              </div>
              <div className="p-5 flex-1">
                <h3 className="text-[#0c264d] font-bold text-base mb-2">
                  Applying Circles to Information Sharing
                </h3>
                <ul className="list-disc ml-5 text-xs text-slate-700 space-y-1.5 leading-relaxed">
                  <li><strong className="text-[#0c264d]">Interview / Public:</strong> Work strengths, relevant skills, general hobbies, and practical work preferences (e.g., liking written agendas).</li>
                  <li><strong className="text-[#0c264d]">Coworker / Acquaintance:</strong> Neutral daily topics, shared projects, and light interests.</li>
                  <li><strong className="text-[#0c264d]">Trusted / Medical &amp; Legal:</strong> Diagnostic history, medications, finances, trauma, meltdowns, and intimate relationships.</li>
                </ul>
              </div>
            </div>

            <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex flex-col">
              <div className="bg-[#f4f4f4] px-5 py-3 border-b border-gray-200 flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs uppercase tracking-wider font-bold text-[#0c264d]">
                  Workplace Rights
                </span>
                <span className="bg-[#0A9DC4] text-white text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                  Your Choice
                </span>
              </div>
              <div className="p-5 flex-1">
                <h3 className="text-[#0c264d] font-bold text-base mb-2">
                  Job Interviews &amp; Disclosure Timing
                  <sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">7</sup>
                </h3>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Research shows workplace diagnostic disclosure has mixed outcomes—unlocking accommodations in supportive workplaces, yet sometimes inviting bias when shared too early.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">7</sup> In the U.S. under the ADA (with comparable protections in many other countries), employers generally cannot require applicants to disclose a disability, medical condition, or family plans during an interview.
                </p>
              </div>
            </div>
          </div>

          {/* Full-Width Foundation Tile — Clean Rounded-Square Gold Badge (Explicit Navy Icon + Border) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
            <div className="w-10 h-10 rounded-lg bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 flex items-center justify-center shrink-0 shadow-sm mt-0.5">
              <Lock className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
            </div>
            <div className="pr-2 flex-1">
              <h3 className="text-[#0c264d] font-bold text-base mb-1.5">
                &ldquo;True, Brief, Bounded&rdquo; Scripts &amp; The Pause Rule
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed mb-2.5">
                Rehearsing short, honest 2–3 sentence responses ahead of interviews, HR meetings, or appointments prevents stressed oversharing while still feeling authentic:
              </p>
              <ul className="list-disc ml-5 text-xs text-slate-700 space-y-1.5 leading-relaxed">
                <li><strong className="text-[#0c264d]">Resume Gap or Past Burnout:</strong> <em>&ldquo;I took time to handle personal responsibilities, and I&apos;m refreshed and ready to bring my focus to this role.&rdquo;</em></li>
                <li><strong className="text-[#0c264d]">Work Preferences Without Disclosure:</strong> <em>&ldquo;I produce my strongest work when expectations and follow-ups are shared in writing.&rdquo;</em></li>
                <li><strong className="text-[#0c264d]">The Pause Rule:</strong> Give yourself permission to say <em>&ldquo;Let me think for a second about how to phrase that&rdquo;</em> or <em>&ldquo;I keep personal details private, so let me share how I handle that professionally.&rdquo;</em></li>
              </ul>
            </div>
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

        {/* CITED STUDIES: GREEN */}
        <div className="mb-6">
          <h4 className="text-sm uppercase tracking-wider text-[#10b981] font-bold mb-3 border-b border-[#10b981] border-opacity-20 pb-1">
            Cited Studies &amp; Statistics
          </h4>
          <div className="text-xs space-y-3 text-slate-600 leading-relaxed" style={{ textIndent: 0 }}>
            <p>1. Milton, D. E. (2012). On the ontological status of autism: the &apos;double empathy problem&apos;. <i>Disability &amp; Society</i>.</p>
            <p>2. Brown-Lavoie, S. M., Viecili, M. A., &amp; Weiss, J. A. (2014). Sexual knowledge and victimization in adults with autism spectrum disorders. <i>Journal of Autism and Developmental Disorders</i>.</p>
            <p>3. Lewis, L. F. (2017). Realizing a diagnosis of autism spectrum disorder as an adult. <i>International Journal of Mental Health Nursing</i>.</p>
            <p>4. Sala, G., Hooley, M., Attwood, T., Mesibov, G. B., &amp; Stokes, M. A. (2019). Autism and intellectual disability: A systematic review of sexuality and relationship education. <i>Sexuality and Disability</i>.</p>
            <p>5. Crompton, C. J., et al. (2020). Autistic peer-to-peer information transfer is highly effective. <i>Autism</i>.</p>
            <p>6. Hancock, G., et al. (2020). Autistic adults&apos; experiences of romantic relationships. <i>Autism</i>.</p>
            <p>7. Romualdez, A. M., Walker, Z., &amp; Remington, A. (2021). Autistic adults&apos; experiences of diagnostic disclosure in the workplace: Decision-making and factors associated with outcomes. <i>Autism &amp; Developmental Language Impairments</i>.</p>
            <p>8. Cazalis, F., Reyes, E., Leduc, S., &amp; Gourion, D. (2022). Evidence that nine autistic women out of ten have been victims of sexual violence. <i>Frontiers in Behavioral Neuroscience</i>.</p>
            <p>9. Talbott, M. R., et al. (2023). Love, joy, and a lens of childhood trauma: Exploring factors that influence autistic parenting. <i>Autism</i>.</p>
            <p>10. Motamed, M., et al. (2025). A systematic review of sexual health, knowledge, and behavior in Autism Spectrum Disorder. <i>BMC Psychiatry</i>.</p>
          </div>
        </div>

        {/* BACKGROUND SOURCES: CYAN */}
        <div>
          <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
            Background Sources
          </h4>
          <ul className="list-none text-xs space-y-3 text-slate-600 leading-relaxed p-0 m-0" style={{ textIndent: 0 }}>
            <li>American Psychiatric Association. (2022). <i>Diagnostic and Statistical Manual of Mental Disorders</i> (5th ed., text rev.). American Psychiatric Publishing.</li>
            <li>Autistic Self Advocacy Network (ASAN). <i>Healthy Relationships, Consent, and Safety Resources</i>.</li>
            <li>Autistic Women &amp; Nonbinary Network (AWN). <i>Community Resources on Relationships</i>.</li>
            <li>Champagne, M., &amp; Walker-Hirsch, L. <i>Circles® Curriculum: Intimacy &amp; Relationships</i>. James Stanfield Company.</li>
            <li>Job Accommodation Network (JAN). <i>Accommodation and Compliance Series: Employees with Autism Spectrum Disorder</i>.</li>
            <li>Organization for Autism Research (OAR). <i>Sex Ed for Self-Advocates</i>.</li>
          </ul>
        </div>
      </div>
    </article>
  );
}