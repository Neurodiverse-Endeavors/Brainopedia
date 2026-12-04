import {
  Users,
  Sparkles,
  HeartHandshake,
  MessageSquare,
  MessageCircle,
  Heart,
  Compass,
  ShieldCheck,
  Home,
  Scale,
} from 'lucide-react';
import { ImageWithFallback } from '../../../figma/ImageWithFallback';

interface RelationshipsContentProps {
  setCurrentArticle?: (article: string) => void;
}

export function RelationshipsContent({ setCurrentArticle }: RelationshipsContentProps) {
  return (
    <article className="space-y-8 text-[#0c264d] font-spartan max-w-full w-full min-w-0 animate-fadeIn">
      {/* ==========================================
          SECTION 1: FRIENDSHIPS (Gold #ffd166 + Canva Slate #576d8e)
      ========================================== */}
      <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
        <p className="text-xs uppercase tracking-wider text-[#576d8e] font-bold text-center mb-1">
          Relationships & Social Life
        </p>
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Friendships
        </h2>

        <ImageWithFallback
          src="/images/autism/autism-living-RStab-friends.webp"
          alt="Graphic representing autistic friendships"
          className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#ffd166]"
        />

        <p className="text-sm text-slate-700 leading-relaxed text-center mb-8 max-w-3xl mx-auto">
          Autistic people form deep, meaningful friendships, though the patterns of these connections may differ from neurotypical expectations:
        </p>

        {/* 4 Short Horizontal Feature Cards — Big Double-Ring Circle Badges */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-5xl mx-auto">
          {/* Standard Circle Badge (Slate + Gold) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#576d8e]"></div>
            <div className="w-12 h-12 rounded-full bg-[#576d8e] text-[#ffd166] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166]">
              <Users className="w-6 h-6" />
            </div>
            <div className="pr-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-1">
                Quality over Quantity
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                Many prefer one or two intense, loyal friendships over a large social circle.
              </p>
            </div>
          </div>

          {/* Inverted Twin Circle Badge (Gold + Slate) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
            <div className="w-12 h-12 rounded-full bg-[#ffd166] text-[#0c264d] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#576d8e]">
              <Sparkles className="w-6 h-6" />
            </div>
            <div className="pr-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-1">
                Shared Interests
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                Connections are often built around "parallel play" or shared deep passions rather than small talk.
              </p>
            </div>
          </div>

          {/* Inverted Twin Circle Badge (Gold + Slate) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
            <div className="w-12 h-12 rounded-full bg-[#ffd166] text-[#0c264d] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#576d8e]">
              <HeartHandshake className="w-6 h-6" />
            </div>
            <div className="pr-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-1">
                The "Autistic-Autistic" Bond
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                Many report that friendships with other neurodivergent people feel more natural and require less "masking."<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1, 2</sup>
              </p>
            </div>
          </div>

          {/* Standard Circle Badge (Slate + Gold) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#576d8e]"></div>
            <div className="w-12 h-12 rounded-full bg-[#576d8e] text-[#ffd166] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166]">
              <MessageSquare className="w-6 h-6" />
            </div>
            <div className="pr-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-1">
                Digital Connection
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                Online communities can provide vital social outlets that are less sensory-taxing than in-person hangouts.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION 2: ROMANTIC RELATIONSHIPS (Canva Slate #576d8e + Gold #ffd166)
      ========================================== */}
      <section className="bg-[#576d8e]/20 border-2 border-[#576d8e] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Romantic Relationships
        </h2>

        <ImageWithFallback
          src="/images/autism/autism-living-RStab-romance.webp"
          alt="Graphic representing romantic relationships"
          className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#576d8e]"
        />

        <p className="text-sm text-slate-700 leading-relaxed text-center mb-8 max-w-3xl mx-auto">
          Many autistic people lead fulfilling romantic lives, bringing unique strengths like radical honesty and deep devotion to their partners:<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup>
        </p>

        {/* 3 Compact Column Cards — Small Rounded Square Double-Ring Badges + 2-Color Diamonds */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-5xl mx-auto">
          {/* Standard Small Square Badge (Slate + Gold) */}
          <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm relative overflow-hidden flex flex-col">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#576d8e]"></div>
            <div className="flex items-center gap-3 mb-3 pb-2 border-b border-gray-100 pr-2">
              <div className="w-10 h-10 rounded-lg bg-[#576d8e] text-[#ffd166] flex items-center justify-center shrink-0 shadow-sm ring-2 ring-offset-2 ring-[#ffd166]">
                <MessageCircle className="w-5 h-5" />
              </div>
              <h3 className="text-[#0c264d] font-bold text-sm">
                Communication Styles
              </h3>
            </div>
            <div className="flex items-start gap-2.5 pr-2">
              <div className="w-2.5 h-2.5 rotate-45 bg-[#576d8e] mt-1 shrink-0"></div>
              <p className="text-xs text-slate-700 leading-relaxed">
                Direct communication can be a massive strength, reducing the "mind-reading" common in many relationships.
              </p>
            </div>
          </div>

          {/* Inverted Twin Small Square Badge (Gold + Slate) */}
          <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm relative overflow-hidden flex flex-col">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
            <div className="flex items-center gap-3 mb-3 pb-2 border-b border-gray-100 pr-2">
              <div className="w-10 h-10 rounded-lg bg-[#ffd166] text-[#0c264d] flex items-center justify-center shrink-0 shadow-sm ring-2 ring-offset-2 ring-[#576d8e]">
                <Heart className="w-5 h-5" />
              </div>
              <h3 className="text-[#0c264d] font-bold text-sm">
                Sensory Intimacy
              </h3>
            </div>
            <div className="flex items-start gap-2.5 pr-2">
              <div className="w-2.5 h-2.5 rotate-45 bg-[#ffd166] mt-1 shrink-0"></div>
              <p className="text-xs text-slate-700 leading-relaxed">
                Navigating physical touch requires open dialogue about sensory boundaries and preferences.
              </p>
            </div>
          </div>

          {/* Standard Small Square Badge (Slate + Gold) */}
          <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm relative overflow-hidden flex flex-col">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#576d8e]"></div>
            <div className="flex items-center gap-3 mb-3 pb-2 border-b border-gray-100 pr-2">
              <div className="w-10 h-10 rounded-lg bg-[#576d8e] text-[#ffd166] flex items-center justify-center shrink-0 shadow-sm ring-2 ring-offset-2 ring-[#ffd166]">
                <Compass className="w-5 h-5" />
              </div>
              <h3 className="text-[#0c264d] font-bold text-sm">
                Neurodiverse Couples
              </h3>
            </div>
            <div className="flex items-start gap-2.5 pr-2">
              <div className="w-2.5 h-2.5 rotate-45 bg-[#576d8e] mt-1 shrink-0"></div>
              <p className="text-xs text-slate-700 leading-relaxed">
                Relationships between autistic and neurotypical partners thrive when both parties learn each other's "social languages."
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION 3: FAMILY RELATIONSHIPS (Gold #ffd166 + Canva Slate #576d8e)
      ========================================== */}
      <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Family Relationships
        </h2>

        <ImageWithFallback
          src="/images/autism/autism-living-RStab-family.webp"
          alt="Graphic representing family relationships and dynamics"
          className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#ffd166]"
        />

        <p className="text-sm text-slate-700 leading-relaxed text-center mb-8 max-w-3xl mx-auto">
          Autism often runs in families, creating unique multi-generational dynamics:
        </p>

        {/* 2 Short Cards (Big Rounded Square Badges) + 1 Wide Full-Width Card (Naked Bare Icon) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-5xl mx-auto">
          {/* Standard Big Square Badge (Slate + Gold) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#576d8e]"></div>
            <div className="w-12 h-12 rounded-lg bg-[#576d8e] text-[#ffd166] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166]">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div className="pr-2">
              <div className="flex items-center gap-2 mb-1">
                <div className="w-2 h-2 rounded-full bg-[#576d8e] shrink-0"></div>
                <h3 className="text-[#0c264d] font-bold text-sm">Acceptance</h3>
              </div>
              <p className="text-xs text-slate-700 leading-relaxed">
                Family understanding is the single greatest predictor of long-term wellbeing for autistic individuals.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">4</sup>
              </p>
            </div>
          </div>

          {/* Inverted Twin Big Square Badge (Gold + Slate) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
            <div className="w-12 h-12 rounded-lg bg-[#ffd166] text-[#0c264d] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#576d8e]">
              <Home className="w-6 h-6" />
            </div>
            <div className="pr-2">
              <div className="flex items-center gap-2 mb-1">
                <div className="w-2 h-2 rounded-full bg-[#ffd166] shrink-0"></div>
                <h3 className="text-[#0c264d] font-bold text-sm">
                  Autistic Parenting
                </h3>
              </div>
              <p className="text-xs text-slate-700 leading-relaxed">
                Many autistic adults are parents themselves, often finding deep empathy for their children's sensory or social needs.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">5</sup>
              </p>
            </div>
          </div>

          {/* Wide Full-Width Card — Naked Bare Icon (No Shape) */}
          <div className="md:col-span-2 flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#576d8e]"></div>
            <Scale className="w-7 h-7 text-[#576d8e] shrink-0 mt-0.5 ml-2" />
            <div className="pr-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-1">
                Renegotiating Autonomy
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                As autistic adults age, family relationships often shift toward "supported decision-making" rather than guardianship.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* BOTTOM BACK BUTTON */}
      <div className="mt-8 mb-12 flex justify-end w-full clear-both">
        <button
          onClick={() => setCurrentArticle?.('autism')}
          className="bg-[#ffd166] hover:bg-[#0c264d] text-[#0c264d] hover:text-white font-normal py-3 px-6 rounded-lg transition-colors duration-200 flex items-center gap-2 whitespace-nowrap shrink-0 shadow-sm"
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
            Cited Studies & Statistics
          </h4>
          <div className="text-xs space-y-3 text-slate-600 leading-relaxed" style={{ textIndent: 0 }}>
            <p>1. Crompton, C. J., et al. (2020). Autistic peer-to-peer information transfer is highly effective. <i>Autism</i>.</p>
            <p>2. Milton, D. E. (2012). On the ontological status of autism: the 'double empathy problem'. <i>Disability & Society</i>.</p>
            <p>3. Hancock, G., et al. (2020). Autistic adults' experiences of romantic relationships. <i>Autism</i>.</p>
            <p>4. Lewis, L. F. (2017). Realizing a diagnosis of autism spectrum disorder as an adult. <i>International Journal of Mental Health Nursing</i>.</p>
            <p>5. Talbott, M. R., et al. (2023). Love, joy, and a lens of childhood trauma: Exploring factors that influence autistic parenting. <i>Autism</i>.</p>
          </div>
        </div>

        {/* BACKGROUND SOURCES: CYAN */}
        <div>
          <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
            Background Sources
          </h4>
          <ul className="list-none text-xs space-y-3 text-slate-600 leading-relaxed p-0 m-0" style={{ textIndent: 0 }}>
            <li>American Psychiatric Association. (2022). <i>Diagnostic and Statistical Manual of Mental Disorders</i> (5th ed., text rev.). American Psychiatric Publishing.</li>
            <li>Autistic Women & Nonbinary Network (AWN). Community Resources on Relationships.</li>
          </ul>
        </div>
      </div>
    </article>
  );
}