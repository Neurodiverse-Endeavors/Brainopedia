import {
  Home,
  ShieldAlert,
  Monitor,
  HeartHandshake,
  Users,
  UserCheck,
  Activity,
} from 'lucide-react';
import { ImageWithFallback } from '../../../../components/figma/ImageWithFallback';

interface MythsMisconceptionsProps {
  setCurrentArticle?: (article: string) => void;
}

const parentingAndModernMyths = [
  {
    myth: 'Myth: "Refrigerator Mothers" Cause Autism',
    fact: 'Fact: Autism is a biological neurodevelopmental difference—never caused by parenting style.',
    body: 'In the 1950s, a deeply harmful theory claimed that "cold" or unaffectionate mothers caused autism. Twin and genetic research has thoroughly debunked this claim: autism originates in early brain development and heredity, not a lack of parental warmth or love.',
    citation: '5, 6',
    inverted: false,
    Icon: Home,
  },
  {
    myth: 'Myth: Trauma, Poor Discipline, or "Spoiling" Causes Autism',
    fact: 'Fact: Meltdowns reflect nervous-system overload, not permissive parenting.',
    body: 'This modern echo of the "Refrigerator Mothers" myth mistakes sensory overwhelm for misbehavior. While trauma and autism can co-occur—and chronic stress can intensify distress—autism is present from early neurological development. Meltdowns happen when sensory, communication, or cognitive demands exceed a nervous system’s capacity, not because a child was spoiled.',
    inverted: true,
    Icon: ShieldAlert,
  },
  {
    myth: 'Myth: Autism Is a Modern Epidemic Caused by Screens or Overdiagnosis',
    fact: 'Fact: Rising identification reflects broader criteria, better screening, and spotting overlooked groups.',
    body: 'Higher diagnosis rates do not mean screens or modern life suddenly created an autism epidemic. Diagnostic criteria expanded to recognize autistic people without intellectual disability, clinicians improved early screening, and generations of previously missed women, adults, and people of color are finally being identified. While many autistic kids enjoy predictable digital media for regulation or special interests, screen time does not cause autism.',
    inverted: false,
    Icon: Monitor,
  },
];

const livedExperienceMyths = [
  {
    title: 'Myth: Autistic People Lack Empathy',
    factLabel: 'Fact: Empathy looks different—and often runs deep.',
    body: 'Many autistic individuals actually experience intense hyper-empathy. Researchers describe the "Double Empathy Problem": rather than autistic people lacking empathy, autistic and neurotypical people often struggle to read each other’s different communication cues—while autistic peers routinely show deep empathy with one another.',
    citation: '8',
    inverted: false,
    Icon: HeartHandshake,
  },
  {
    title: 'Myth: Autistic People Don’t Want Friends or Romance',
    factLabel: 'Fact: Most value deep, authentic connection.',
    body: 'Preferring quiet settings or skipping crowded small talk does not mean wanting isolation. Many autistic people deeply value friendships, community, and romantic partnerships—often connecting best through shared interests, parallel hangouts, direct honest conversation, and sensory-friendly environments.',
    inverted: true,
    Icon: Users,
  },
  {
    title: 'Myth: Autism Is a "Boy’s Condition"',
    factLabel: 'Fact: Girls, women, and gender-diverse people were historically overlooked.',
    body: 'Early diagnostic checklists were built largely around how autism presented in young boys. Autistic girls and women often face stronger social pressure to mask or imitate neurotypical peers early on, causing many to go unrecognized until adolescence or adulthood—frequently after severe autistic burnout.',
    citation: '9',
    inverted: true,
    Icon: UserCheck,
  },
  {
    title: 'Myth: Stimming Is a Bad Habit to Stop',
    factLabel: 'Fact: Stimming is a healthy self-regulation tool.',
    body: 'Rocking, hand-flapping, pacing, fidgeting, or humming help autistic nervous systems process sensory input, release tension, focus, and express joy. Unless a repetitive movement causes physical injury, forcing someone to suppress stimming increases stress and drains energy needed for learning and communication.',
    inverted: false,
    Icon: Activity,
  },
];

export function MythsMisconceptions({ setCurrentArticle }: MythsMisconceptionsProps) {
  return (
    <article className="space-y-8 text-[#0c264d] font-spartan max-w-full w-full min-w-0 animate-fadeIn">
      {/* ==========================================
          SECTION 1: MEDICAL & ENVIRONMENTAL CAUSE MYTHS (Gold #ffd166 — Icon-Free Split-Rail Dossier)
      ========================================== */}
      <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
        <p className="text-xs uppercase tracking-wider text-[#0c264d] font-bold text-center mb-1">
          Separating Science From Fear
        </p>
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Myths &amp; Misconceptions About What Causes Autism
        </h2>

        <ImageWithFallback
          src="/images/autism/autism-causes-Mythstab-vax.webp"
          alt="Scientific debunking of vaccine and medical cause myths surrounding autism"
          className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#ffd166]"
        />

        <p className="w-full text-sm text-slate-700 leading-relaxed text-left mb-6">
          Because autism was historically misunderstood by both the medical community and the media, persistent myths about what causes—or can &ldquo;cure&rdquo;—autism still circulate widely. Understanding what does <strong>not</strong> cause autism protects families from fear, guilt, and unsafe treatments while keeping the focus on meaningful support:
        </p>

        {/* Icon-Free Split-Rail Dossier (4 / 8 Layout — High-Contrast Myth vs. Fact Framing) */}
        <div className="w-full space-y-4">
          {/* 1. Vaccines */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-gray-200">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#576d8e]"></div>
            <div className="lg:col-span-4 min-w-0 bg-[#f4f4f4]/70 p-5 pl-6 flex flex-col justify-center gap-2">
              <span className="bg-[#576d8e] text-[#ffd166] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded inline-block max-w-full whitespace-nowrap shrink-0 self-start">
                Debunked Myth
              </span>
              <h3 className="text-[#0c264d] font-bold text-base">
                The Vaccine Myth
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed text-left">
                Claim: Childhood vaccines, including MMR, trigger autism.
              </p>
            </div>
            <div className="lg:col-span-8 min-w-0 p-5 space-y-2.5 flex flex-col justify-center">
              <div className="bg-[#0c264d] text-white px-3.5 py-2 rounded-lg text-xs font-bold text-left">
                Fact: Extensive global studies confirm no link between vaccines and autism.
              </div>
              <p className="text-sm text-slate-700 leading-relaxed text-left">
                Large nationwide and international studies involving millions of children have consistently shown <strong>no link</strong> between vaccines—including the MMR vaccine—and autism.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup> The original 1998 paper suggesting a connection was found to be fraudulent and was fully retracted. Modern science conclusively confirms vaccines do not cause autism.
              </p>
            </div>
          </div>

          {/* 2. Acetaminophen / Tylenol */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-gray-200">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
            <div className="lg:col-span-4 min-w-0 bg-[#f4f4f4]/70 p-5 pl-6 flex flex-col justify-center gap-2">
              <span className="bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded inline-block max-w-full whitespace-nowrap shrink-0 self-start">
                Viral Claim
              </span>
              <h3 className="text-[#0c264d] font-bold text-base">
                Acetaminophen (Tylenol) in Pregnancy
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed text-left">
                Claim: Taking acetaminophen during pregnancy is proven to cause autism.
              </p>
            </div>
            <div className="lg:col-span-8 min-w-0 p-5 space-y-2.5 flex flex-col justify-center">
              <div className="bg-[#576d8e] text-white px-3.5 py-2 rounded-lg text-xs font-bold text-left">
                Fact: Large sibling-controlled studies found no evidence of a causal link.
              </div>
              <p className="text-sm text-slate-700 leading-relaxed text-left">
                Older observational studies noted small statistical correlations, which sparked widespread headlines and parental anxiety. However, a landmark 2024 Swedish cohort study of nearly 2.5 million children compared siblings within the same family and found <strong>no evidence</strong> that acetaminophen use during pregnancy increases autism risk once shared family genetics and underlying maternal health factors (such as fever or infection) were accounted for.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup>
              </p>
            </div>
          </div>

          {/* 3. Heavy Metals & Detoxes */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-gray-200">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#576d8e]"></div>
            <div className="lg:col-span-4 min-w-0 bg-[#f4f4f4]/70 p-5 pl-6 flex flex-col justify-center gap-2">
              <span className="bg-[#576d8e] text-[#ffd166] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded inline-block max-w-full whitespace-nowrap shrink-0 self-start">
                Safety Warning
              </span>
              <h3 className="text-[#0c264d] font-bold text-base">
                Heavy Metals &amp; &ldquo;Detox&rdquo; Cures
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed text-left">
                Claim: Heavy-metal toxicity causes autism and chelation or &ldquo;detox&rdquo; protocols can reverse it.
              </p>
            </div>
            <div className="lg:col-span-8 min-w-0 p-5 space-y-2.5 flex flex-col justify-center">
              <div className="bg-[#0c264d] text-white px-3.5 py-2 rounded-lg text-xs font-bold text-left">
                Fact: Autism is not heavy-metal poisoning, and unproven &ldquo;detoxes&rdquo; carry real medical risks.
              </div>
              <p className="text-sm text-slate-700 leading-relaxed text-left">
                Autism is a genetic and neurodevelopmental difference, not the result of toxic buildup in the body. Unproven &ldquo;detox&rdquo; supplements, chlorine dioxide products, and chelation protocols have no evidence of treating autism and have triggered serious warnings from public health regulators due to risks including kidney injury, severe dehydration, and mineral depletion.
              </p>
            </div>
          </div>

          {/* 4. Specific Diets (GFCF) */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-gray-200">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
            <div className="lg:col-span-4 min-w-0 bg-[#f4f4f4]/70 p-5 pl-6 flex flex-col justify-center gap-2">
              <span className="bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded inline-block max-w-full whitespace-nowrap shrink-0 self-start">
                Nuanced Truth
              </span>
              <h3 className="text-[#0c264d] font-bold text-base">
                Specific Diets (Like GFCF) Can &ldquo;Cure&rdquo; Autism
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed text-left">
                Claim: Removing gluten or dairy rewires autistic neurology.
              </p>
            </div>
            <div className="lg:col-span-8 min-w-0 p-5 space-y-2.5 flex flex-col justify-center">
              <div className="bg-[#576d8e] text-white px-3.5 py-2 rounded-lg text-xs font-bold text-left">
                Fact: Diets do not change neurology, but they can relieve hidden physical GI pain.
              </div>
              <p className="text-sm text-slate-700 leading-relaxed text-left">
                No diet &ldquo;cures&rdquo; autism, yet some families notice major behavioral relief on a Gluten-Free/Casein-Free (GFCF) diet. Research shows autistic children are up to <strong>4 times more likely</strong> to experience chronic gastrointestinal (GI) issues, with 40% to 80% experiencing chronic abdominal pain or GI distress,<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup> and many also show increased intestinal permeability (&ldquo;leaky gut&rdquo;) linked to gut inflammation.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">4</sup> If a non-speaking child—or someone with interoception differences—cannot say &ldquo;my stomach cramps after eating wheat,&rdquo; that pain often surfaces as meltdowns, self-injury, or lost focus. Removing trigger foods relieves physical pain rather than curing autism.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION 2: PARENTING, TRAUMA & "MODERN EPIDEMIC" MYTHS (Canva Slate #576d8e — Wide Horizontal Blocks with Smaller Double-Ring Badges)
      ========================================== */}
      <section className="bg-[#576d8e]/20 border-2 border-[#576d8e] rounded-xl p-6 shadow-sm flow-root">
        <p className="text-xs uppercase tracking-wider text-[#0c264d] font-bold text-center mb-1">
          Clearing Outdated Blame
        </p>
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Parenting, Trauma &amp; &ldquo;Modern Epidemic&rdquo; Myths
        </h2>

        <ImageWithFallback
          src="/images/autism/autism-causes-myths-modern.webp"
          alt="Warm editorial illustration showing a supportive parent and child alongside a rising awareness chart representing improved autism recognition across generations"
          className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#576d8e]"
        />

        <p className="w-full text-sm text-slate-700 leading-relaxed text-left mb-6">
          When people notice more autism diagnoses today than decades ago, it is tempting to blame parents, discipline styles, or modern technology. Looking at history and diagnostic science tells a very different story:
        </p>

        {/* 3 Wide Horizontal Feature Blocks — Smaller Double-Ring Badges (Alternating Slate & Gold) */}
        <div className="max-w-5xl mx-auto w-full space-y-4">
          {parentingAndModernMyths.map((item) => {
            const IconComponent = item.Icon;
            return (
              <div
                key={item.myth}
                className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden"
              >
                <div
                  className={`absolute right-0 top-0 bottom-0 w-1.5 ${
                    item.inverted ? 'bg-[#ffd166]' : 'bg-[#576d8e]'
                  }`}
                ></div>
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 mt-0.5 ${
                    item.inverted
                      ? 'bg-[#ffd166] text-[#0c264d] ring-[#576d8e]'
                      : 'bg-[#576d8e] text-[#ffd166] ring-[#ffd166]'
                  }`}
                >
                  <IconComponent
                    className={`w-5 h-5 ${
                      item.inverted ? 'text-[#0c264d]' : 'text-[#ffd166]'
                    }`}
                    color={item.inverted ? '#0c264d' : '#ffd166'}
                    strokeWidth={2.25}
                  />
                </div>
                <div className="pr-2 flex-1 min-w-0 space-y-1.5">
                  <h3 className="text-[#0c264d] font-bold text-base">
                    {item.myth}
                    {item.citation && (
                      <sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">
                        {item.citation}
                      </sup>
                    )}
                  </h3>
                  <p className="text-xs uppercase tracking-wider font-bold text-[#576d8e] text-left">
                    {item.fact}
                  </p>
                  <p className="text-sm text-slate-700 leading-relaxed text-left">
                    {item.body}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ==========================================
          SECTION 3: SPECTRUM, COMMUNICATION & CAPABILITY MYTHS (Gold #ffd166 — Icon-Free Architectural Bento)
      ========================================== */}
      <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
        <p className="text-xs uppercase tracking-wider text-[#0c264d] font-bold text-center mb-1">
          How Autism Actually Presents
        </p>
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Spectrum, Communication &amp; Capability Myths
        </h2>

        <ImageWithFallback
          src="/images/autism/autism-causes-myths-spectrum.webp"
          alt="Clean editorial graphic illustrating autism as a multidimensional profile wheel across communication, sensory processing, and executive function rather than a straight line"
          className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#ffd166]"
        />

        <p className="w-full text-sm text-slate-700 leading-relaxed text-left mb-6">
          Pop-culture stereotypes flatten an extraordinarily diverse neurotype into a handful of misleading tropes—either dismissing real support needs or underestimating a person&apos;s inner life and intelligence:
        </p>

        <div className="w-full space-y-4">
          {/* High-Contrast Navy Spotlight Band */}
          <div className="bg-[#0c264d] text-white rounded-xl px-5 py-3.5 shadow-sm flex flex-wrap items-center justify-between gap-3">
            <h3 className="font-bold text-base text-white">
              Beyond Straight Lines &amp; Stereotypes
            </h3>
            <span className="inline-block max-w-full bg-[#ffd166] text-[#0c264d] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
              Lived Reality
            </span>
          </div>

          {/* Architectural Bento 2x2 Grid (Icon-Free) */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex flex-col">
              <div className="bg-[#f4f4f4] px-5 py-3 border-b border-gray-200 flex items-center justify-between gap-2">
                <span className="text-xs uppercase tracking-wider font-bold text-[#0c264d]">
                  The Spectrum
                </span>
                <span className="inline-block max-w-full bg-[#576d8e] text-[#ffd166] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                  Not a Line
                </span>
              </div>
              <div className="p-5 flex-1 space-y-2">
                <h3 className="text-[#0c264d] font-bold text-base">
                  Myth: It&apos;s a Straight Line—and &ldquo;Everyone&apos;s a Little Autistic&rdquo;
                </h3>
                <p className="text-xs text-slate-700 leading-relaxed text-left">
                  Autism is a multidimensional profile—not a sliding scale from &ldquo;mild&rdquo; to &ldquo;severe.&rdquo; One person may speak fluently yet struggle intensely with sensory overload and daily executive function, while another uses AAC and excels in visual problem-solving. Sharing an occasional quirk or preference for routine does not mean someone has an autistic neurotype.
                </p>
              </div>
            </div>

            <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex flex-col">
              <div className="bg-[#f4f4f4] px-5 py-3 border-b border-gray-200 flex items-center justify-between gap-2">
                <span className="text-xs uppercase tracking-wider font-bold text-[#0c264d]">
                  Communication
                </span>
                <span className="inline-block max-w-full bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                  Presume Competence
                </span>
              </div>
              <div className="p-5 flex-1 space-y-2">
                <h3 className="text-[#0c264d] font-bold text-base">
                  Myth: Non-Speaking Means Non-Thinking
                </h3>
                <p className="text-xs text-slate-700 leading-relaxed text-left">
                  Spoken speech is a complex motor and neurological output—not a measure of intellect, awareness, or inner life. Many non-speaking or minimally speaking autistic people have strong comprehension and communicate rich thoughts, humor, and boundaries when given reliable access to AAC, typing, or visual communication tools.
                </p>
              </div>
            </div>

            <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex flex-col">
              <div className="bg-[#f4f4f4] px-5 py-3 border-b border-gray-200 flex items-center justify-between gap-2">
                <span className="text-xs uppercase tracking-wider font-bold text-[#0c264d]">
                  Media Trope
                </span>
                <span className="inline-block max-w-full bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                  Rare Trait
                </span>
              </div>
              <div className="p-5 flex-1 space-y-2">
                <h3 className="text-[#0c264d] font-bold text-base">
                  Myth: The &ldquo;Rain Man&rdquo; Savant Genius
                  <sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">7</sup>
                </h3>
                <p className="text-xs text-slate-700 leading-relaxed text-left">
                  Movies and television frequently rely on the trope of the autistic math or memory savant. In reality, savant syndrome occurs in roughly 10% of the autistic population. Expecting every autistic person to possess a superhuman academic talent creates unfair pressure and sidelines genuine everyday support needs.
                </p>
              </div>
            </div>

            <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex flex-col">
              <div className="bg-[#f4f4f4] px-5 py-3 border-b border-gray-200 flex items-center justify-between gap-2">
                <span className="text-xs uppercase tracking-wider font-bold text-[#0c264d]">
                  Invisible Masking
                </span>
                <span className="inline-block max-w-full bg-[#576d8e] text-[#ffd166] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                  No Single Look
                </span>
              </div>
              <div className="p-5 flex-1 space-y-2">
                <h3 className="text-[#0c264d] font-bold text-base">
                  Myth: You Can&apos;t Be Autistic If You Make Eye Contact, Work, or Have a Family
                </h3>
                <p className="text-xs text-slate-700 leading-relaxed text-left">
                  Often summed up as &ldquo;you don&apos;t look autistic,&rdquo; this misconception ignores how much hidden effort goes into camouflaging traits. Many autistic adults hold careers, raise families, and maintain learned eye contact while quietly managing sensory exhaustion, burnout, and fluctuating support needs behind closed doors.
                </p>
              </div>
            </div>
          </div>

          {/* Full-Width Base Foundation Tile (5th Myth — Prevents Orphan Card) */}
          <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#576d8e]"></div>
            <div className="pl-2 space-y-1.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-[#0c264d] font-bold text-base">
                  Myth: Autism Is Only a Childhood Condition That Kids &ldquo;Outgrow&rdquo;
                </h3>
                <span className="inline-block max-w-full bg-[#576d8e] text-[#ffd166] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                  Lifelong Neurotype
                </span>
              </div>
              <p className="text-sm text-slate-700 leading-relaxed text-left">
                Autistic children grow into autistic adults. Over time, supportive environments, self-advocacy skills, or heavy masking can make traits less obvious to outside observers—yet the underlying autistic neurology remains across the entire lifespan, and adult support needs often resurface during major transitions like college, employment, parenting, or aging.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION 4: SOCIAL, EMPATHY, GENDER & STIMMING MYTHS (Canva Slate #576d8e — Centered Flat Rounded-Square Badges Over Info)
      ========================================== */}
      <section className="bg-[#576d8e]/20 border-2 border-[#576d8e] rounded-xl p-6 shadow-sm flow-root">
        <p className="text-xs uppercase tracking-wider text-[#0c264d] font-bold text-center mb-1">
          Connection, Identity &amp; Regulation
        </p>
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Social, Empathy, Gender &amp; Stimming Myths
        </h2>

        <ImageWithFallback
          src="/images/autism/autism-causes-myths-lived.webp"
          alt="Warm editorial illustration of diverse autistic people connecting comfortably through shared interests, relaxed body language, and sensory-friendly regulation"
          className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#576d8e]"
        />

        <p className="w-full text-sm text-slate-700 leading-relaxed text-left mb-6">
          Many everyday misunderstandings come from reading autistic body language and communication through a neurotypical lens. Reframing these four myths builds stronger empathy and acceptance in schools, workplaces, and families:
        </p>

        {/* 4 Stacked-Icon Cards — Centered Clean Flat Rounded-Square Badges Over Info (Unringed Throughout Section) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
          {livedExperienceMyths.map((item) => {
            const IconComponent = item.Icon;
            return (
              <div
                key={item.title}
                className="flex flex-col p-6 pt-7 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden"
              >
                <div
                  className={`absolute top-0 left-0 right-0 h-1.5 ${
                    item.inverted ? 'bg-[#ffd166]' : 'bg-[#576d8e]'
                  }`}
                ></div>
                <div
                  className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 shadow-sm mx-auto mb-3.5 ${
                    item.inverted
                      ? 'bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25'
                      : 'bg-[#576d8e] text-[#ffd166]'
                  }`}
                >
                  <IconComponent
                    className={`w-5 h-5 ${
                      item.inverted ? 'text-[#0c264d]' : 'text-[#ffd166]'
                    }`}
                    color={item.inverted ? '#0c264d' : '#ffd166'}
                    strokeWidth={2.25}
                  />
                </div>
                <h3 className="text-[#0c264d] font-bold text-base text-center mb-1.5">
                  {item.title}
                  {item.citation && (
                    <sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">
                      {item.citation}
                    </sup>
                  )}
                </h3>
                <p className="text-xs uppercase tracking-wider font-bold text-[#576d8e] text-center mb-2.5">
                  {item.factLabel}
                </p>
                <p className="text-xs text-slate-700 leading-relaxed text-left">
                  {item.body}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* --- BOTTOM BACK BUTTON --- */}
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

        {/* CITED STUDIES: GREEN (Order of First Appearance) */}
        <div className="mb-6">
          <h4 className="text-sm uppercase tracking-wider text-[#10b981] font-bold mb-3 border-b border-[#10b981] border-opacity-20 pb-1">
            Cited Studies &amp; Statistics
          </h4>
          <div
            className="text-xs space-y-3 text-slate-600 leading-relaxed text-left"
            style={{ textIndent: 0 }}
          >
            <p>
              1. Hviid, A., et al. (2019). Measles, Mumps, Rubella Vaccination and Autism: A Nationwide Cohort Study. <i>Annals of Internal Medicine</i>.
            </p>
            <p>
              2. Ahlqvist, V. H., Sjöqvist, H., Dalman, C., et al. (2024). Acetaminophen Use During Pregnancy and Children&apos;s Risk of Autism, ADHD, and Intellectual Disability. <i>JAMA</i>.
            </p>
            <p>
              3. McElhanon, B. O., et al. (2014). Gastrointestinal symptoms in autism spectrum disorder: a meta-analysis. <i>Pediatrics</i>.
            </p>
            <p>
              4. Fiorentino, M., et al. (2016). Blood-brain barrier and intestinal epithelial barrier alterations in autism spectrum disorders. <i>Molecular Autism</i>.
            </p>
            <p>
              5. Rimland, B. (1964). <i>Infantile Autism: The Syndrome and Its Implications for a Neural Theory of Behavior</i>. Appleton-Century-Crofts.
            </p>
            <p>
              6. Folstein, S., &amp; Rutter, M. (1977). Infantile Autism: A Genetic Study of 21 Twin Pairs. <i>Journal of Child Psychology and Psychiatry</i>.
            </p>
            <p>
              7. Treffert, D. A. (2009). The savant syndrome: an extraordinary condition. A synopsis: past, present, future. <i>Philosophical Transactions of the Royal Society B: Biological Sciences</i>.
            </p>
            <p>
              8. Milton, D. E. (2012). On the ontological status of autism: the &apos;double empathy problem&apos;. <i>Disability &amp; Society</i>.
            </p>
            <p>
              9. Loomes, R., et al. (2017). What is the male-to-female ratio in autism spectrum disorder? A systematic review and meta-analysis. <i>Journal of the American Academy of Child &amp; Adolescent Psychiatry</i>.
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
              American Psychiatric Association. (2022). <i>Diagnostic and Statistical Manual of Mental Disorders</i> (5th ed., text rev.). American Psychiatric Publishing.
            </li>
            <li>
              Autistic Self Advocacy Network (ASAN). <i>About Autism &amp; Neurodiversity Resources</i>.
            </li>
            <li>
              Centers for Disease Control and Prevention (CDC). <i>Autism Spectrum Disorder: Data, Statistics, and Screening Guidance</i>.
            </li>
            <li>
              Institute of Medicine (US) Immunization Safety Review Committee. (2004). <i>Immunization Safety Review: Vaccines and Autism</i>. National Academies Press.
            </li>
            <li>
              Kapp, S. K., Steward, R., Crane, L., et al. (2019). &apos;People should be allowed to do what they like&apos;: Autistic adults&apos; views and experiences of stimming. <i>Autism</i>.
            </li>
            <li>
              Piwowarczyk, A., et al. (2018). Gluten- and casein-free diet and autism spectrum disorders in children: a systematic review. <i>European Journal of Nutrition</i>.
            </li>
            <li>
              U.S. Food and Drug Administration (FDA). <i>Be Aware of Potentially Dangerous Products and Therapies That Claim to Treat Autism</i>.
            </li>
          </ul>
        </div>
      </div>
    </article>
  );
}