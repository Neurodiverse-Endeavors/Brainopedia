import {
  Info,
  Brain,
  Heart,
  Coffee,
  UserX,
  EyeOff,
  Music,
  Sparkles,
  Hand,
  Clock,
  Cloud,
  Ear,
  Boxes,
  Stethoscope,
} from 'lucide-react';
// Nested tab sub-component path (use '../figma/ImageWithFallback' if this file sits directly inside components/adhd/)
import { ImageWithFallback } from '../../figma/ImageWithFallback';

interface ADHDSymptomsTabMythsProps {
  setCurrentArticle?: (article: string) => void;
}

const classicMythRows = [
  {
    name: 'Myth: "Children Outgrow ADHD"',
    tag: 'Lifespan',
    subtitle: 'Claim: ADHD disappears once school ends.',
    citation: '4',
    stripe: 'bg-[#0A9DC4]',
    tagClass: 'bg-[#0A9DC4] text-white',
    body: 'Longitudinal follow-up from the 16-year Multimodal Treatment Study of ADHD (MTA) found that only about 9.1% of participants achieved sustained full remission into young adulthood, while roughly 90% continued to experience residual symptoms and 63.8% fluctuated in and out of remission over time. Outward physical restlessness often softens with age, but executive-function and attention challenges commonly persist—or intensify—as adult demands grow.',
  },
  {
    name: 'Myth: "Sugar or Bad Parenting Causes ADHD"',
    tag: 'Causes',
    subtitle: 'Claim: Diet or lenient discipline creates ADHD.',
    citation: '5, 6',
    stripe: 'bg-[#ffd166]',
    tagClass: 'bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25',
    body: 'A meta-analysis pooling over 25,000 participants found no evidence linking dietary sugar consumption alone to ADHD, and the World Federation of ADHD International Consensus Statement confirms that ADHD is a highly heritable neurodevelopmental condition—not the result of parenting style. While supportive home routines and balanced nutrition help children function better, neither sugar nor strictness causes or cures ADHD.',
  },
  {
    name: 'Myth: "ADHD Medications Lead to Addiction"',
    tag: 'Treatment',
    subtitle: 'Claim: Prescribed stimulants act as a gateway to substance abuse.',
    citation: '7',
    stripe: 'bg-[#0A9DC4]',
    tagClass: 'bg-[#0A9DC4] text-white',
    body: 'A large U.S. healthcare claims analysis of nearly 3 million adolescent and adult ADHD patients found that periods of taking prescribed ADHD medication were associated with 35% lower concurrent odds of substance-related emergency events in males and 31% lower odds in females compared with unmedicated periods. Properly monitored medical treatment reduces impulsivity and self-medication risk rather than causing addiction.',
  },
  {
    name: 'Myth: "ADHD Isn’t Real—Everyone Is a Little ADHD"',
    tag: 'Validity',
    subtitle: 'Claim: Modern distraction is the same as clinical ADHD.',
    citation: '6, 8',
    stripe: 'bg-[#ffd166]',
    tagClass: 'bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25',
    body: 'The World Federation of ADHD Consensus Statement synthesized 208 evidence-based conclusions confirming ADHD as a well-validated neurodevelopmental disorder across cultures. Everyone misplaces keys or loses focus when tired, whereas clinical ADHD involves persistent, developmentally atypical symptoms beginning in childhood that cause significant impairment across multiple settings—such as school, work, home, and relationships.',
  },
  {
    name: 'Myth: "If You Can Focus on Hobbies or Games, You Can’t Have ADHD"',
    tag: 'Attention',
    subtitle: 'Claim: ADHD means a complete inability to concentrate.',
    citation: '9',
    stripe: 'bg-[#0A9DC4]',
    tagClass: 'bg-[#0A9DC4] text-white',
    body: 'ADHD is better understood as difficulty regulating and directing attention rather than having zero attention. High-interest, fast-feedback activities (such as video games, creative projects, or urgent deadlines) can trigger deep absorption—often called hyperfocus—while low-stimulation, multi-step tasks remain disproportionately hard to start and sustain.',
  },
];

const needsMoreResearchCards = [
  {
    title: '“Time Blindness”',
    body: 'While ADHD involves measurable difficulties with time estimation, time reproduction, and planning ahead, “time blindness” is not a formal clinical diagnosis and is often overgeneralized on social media. The actual challenge is inconsistent time perception and time management—not literally being “blind” to time.',
    inverted: false,
    Icon: Clock,
  },
  {
    title: 'Maladaptive Daydreaming',
    body: 'Intense, immersive fantasy daydreaming that disrupts daily life is being studied as its own distinct clinical phenomenon rather than a core ADHD symptom. In an adult ADHD sample, only 20.5% met proposed criteria for maladaptive daydreaming—and that subgroup showed distinct emotional patterns compared with ADHD alone.',
    citation: '10',
    inverted: true,
    Icon: Cloud,
  },
  {
    title: 'Sensory Processing Issues',
    body: 'Pronounced sensory processing differences are much more strongly associated with autism spectrum disorder. While people with ADHD can experience sensory distractibility or overwhelm—and ADHD and autism frequently co-occur—claiming Sensory Processing Disorder (SPD) is inherently an ADHD trait blurs two distinct neurotypes.',
    inverted: true,
    Icon: Ear,
  },
  {
    title: '“Doom Piles” / “Doom Boxes”',
    body: 'Piles of unsorted mail, laundry, or supplies reflect genuine executive dysfunction, working-memory overload, and decision fatigue in ADHD. However, cutesy social media nicknames are informal slang rather than clinical symptoms, and can sometimes trivialize how exhausting daily organization can feel.',
    inverted: false,
    Icon: Boxes,
  },
];

export function ADHDSymptomsTabMyths({
  setCurrentArticle,
}: ADHDSymptomsTabMythsProps = {}) {
  return (
    <article className="space-y-8 text-[#0c264d] font-spartan max-w-full w-full min-w-0 animate-fadeIn">
      {/* ==========================================
          SECTION 1: NOT ACTUALLY ADHD (Dark Cyan #0A9DC4 + Gold #ffd166 — Consistent Double-Ring Badges)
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

        {/* Important Banner — Standard Double-Ring Circle Badge (Dark Cyan + Gold Ring) */}
        <div className="max-w-5xl mx-auto mb-8 flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
          <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
          <div className="w-10 h-10 rounded-full bg-[#0A9DC4] text-white flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166] mt-0.5">
            <Info className="w-5 h-5 text-white" color="#ffffff" strokeWidth={2.25} />
          </div>
          <div className="pr-2 flex-1 min-w-0">
            <h3 className="text-[#0c264d] font-bold text-sm mb-1">
              What Research Shows About Social Media &amp; ADHD
            </h3>
            <p className="text-xs text-slate-700 leading-relaxed text-left">
              Social media has helped many people recognize overlooked symptoms, yet misinformation spreads just as fast. A clinical audit of the top 100 ADHD TikTok videos classified <strong>52% as misleading</strong> and only 21% as useful,<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup> and a 2025 <i>PLOS ONE</i> study found that fewer than half (48.7%) of ADHD symptom claims in popular videos aligned with DSM-5 criteria—while 93.9% cited no source at all.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup> Below are commonly claimed &ldquo;ADHD symptoms&rdquo; that are either not actually ADHD, unofficial terms, or separate traits altogether:
            </p>
          </div>
        </div>

        {/* 8 Myth Cards — Consistent Double-Ring Rounded Square Badges (Dark Cyan + Gold Inverted Twins) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-5xl mx-auto">
          {/* Card 1: Standard Square Badge (Dark Cyan + Gold Ring) */}
          <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm relative overflow-hidden flex flex-col min-w-0">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
            <div className="flex items-center gap-3 mb-3 pb-2 border-b border-gray-100 pr-2">
              <div className="w-10 h-10 rounded-lg bg-[#0A9DC4] text-white flex items-center justify-center shrink-0 shadow-sm ring-2 ring-offset-2 ring-[#ffd166]">
                <Brain className="w-5 h-5 text-white" color="#ffffff" strokeWidth={2.25} />
              </div>
              <h3 className="text-[#0c264d] font-bold text-sm leading-tight">
                &ldquo;Object Permanence Issues&rdquo;
              </h3>
            </div>
            <p className="text-xs text-slate-700 leading-relaxed text-left pr-2">
              Frequently flagged by clinicians as one of the most misused terms on social media.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup> Object permanence is an infant developmental milestone (knowing objects still exist when out of view). What people with ADHD actually experience is <strong>working memory difficulty</strong> (&ldquo;out of sight, out of mind&rdquo;), which is real—just not a lack of object permanence.
            </p>
          </div>

          {/* Card 2: Inverted Twin Square Badge (Gold + Dark Cyan Ring) — RSD Unofficial Symptom + Deep-Dive Button */}
          <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm relative overflow-hidden flex flex-col min-w-0">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
            <div className="flex items-center gap-3 mb-3 pb-2 border-b border-gray-100 pr-2">
              <div className="w-10 h-10 rounded-lg bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 flex items-center justify-center shrink-0 shadow-sm ring-2 ring-offset-2 ring-[#0A9DC4]">
                <Heart className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
              </div>
              <h3 className="text-[#0c264d] font-bold text-sm leading-tight">
                Rejection Sensitive Dysphoria (RSD)
              </h3>
            </div>
            <p className="text-xs text-slate-700 leading-relaxed text-left pr-2">
              Though intense pain from perceived rejection is deeply real for many with ADHD, RSD is an <strong>unofficial term</strong>—not a DSM-5 diagnostic criterion. Clinicians generally understand it within broader <strong>emotional dysregulation</strong> (affecting roughly 70% of people with ADHD)<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup> rather than a standalone condition.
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

          {/* Card 3: Inverted Twin Square Badge (Gold + Dark Cyan Ring) */}
          <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm relative overflow-hidden flex flex-col min-w-0">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
            <div className="flex items-center gap-3 mb-3 pb-2 border-b border-gray-100 pr-2">
              <div className="w-10 h-10 rounded-lg bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 flex items-center justify-center shrink-0 shadow-sm ring-2 ring-offset-2 ring-[#0A9DC4]">
                <Coffee className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
              </div>
              <h3 className="text-[#0c264d] font-bold text-sm leading-tight">
                &ldquo;Coffee Makes Me Sleepy, So I Have ADHD&rdquo;
              </h3>
            </div>
            <p className="text-xs text-slate-700 leading-relaxed text-left pr-2">
              Feeling calm or drowsy after caffeine is <strong>not</strong> a reliable diagnostic test for ADHD. Caffeine tolerance, genetics, chronic sleep debt, adenosine rebound, and dehydration can make anyone sleepy after coffee—while plenty of people with ADHD still feel jittery or wired from caffeine.
            </p>
          </div>

          {/* Card 4: Standard Square Badge (Dark Cyan + Gold Ring) */}
          <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm relative overflow-hidden flex flex-col min-w-0">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
            <div className="flex items-center gap-3 mb-3 pb-2 border-b border-gray-100 pr-2">
              <div className="w-10 h-10 rounded-lg bg-[#0A9DC4] text-white flex items-center justify-center shrink-0 shadow-sm ring-2 ring-offset-2 ring-[#ffd166]">
                <UserX className="w-5 h-5 text-white" color="#ffffff" strokeWidth={2.25} />
              </div>
              <h3 className="text-[#0c264d] font-bold text-sm leading-tight">
                Face Blindness (Prosopagnosia)
              </h3>
            </div>
            <p className="text-xs text-slate-700 leading-relaxed text-left pr-2">
              No established link to ADHD. Prosopagnosia is a separate neurological difference affecting facial recognition, whereas forgetting a name because you were distracted during introductions is an attention issue rather than face blindness.
            </p>
          </div>

          {/* Card 5: Standard Square Badge (Dark Cyan + Gold Ring) */}
          <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm relative overflow-hidden flex flex-col min-w-0">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
            <div className="flex items-center gap-3 mb-3 pb-2 border-b border-gray-100 pr-2">
              <div className="w-10 h-10 rounded-lg bg-[#0A9DC4] text-white flex items-center justify-center shrink-0 shadow-sm ring-2 ring-offset-2 ring-[#ffd166]">
                <EyeOff className="w-5 h-5 text-white" color="#ffffff" strokeWidth={2.25} />
              </div>
              <h3 className="text-[#0c264d] font-bold text-sm leading-tight">
                Aphantasia (Inability to Visualize)
              </h3>
            </div>
            <p className="text-xs text-slate-700 leading-relaxed text-left pr-2">
              No research links aphantasia specifically to ADHD. Aphantasia is an independent cognitive variation in which a person does not form voluntary visual imagery in their mind&apos;s eye.
            </p>
          </div>

          {/* Card 6: Inverted Twin Square Badge (Gold + Dark Cyan Ring) */}
          <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm relative overflow-hidden flex flex-col min-w-0">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
            <div className="flex items-center gap-3 mb-3 pb-2 border-b border-gray-100 pr-2">
              <div className="w-10 h-10 rounded-lg bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 flex items-center justify-center shrink-0 shadow-sm ring-2 ring-offset-2 ring-[#0A9DC4]">
                <Music className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
              </div>
              <h3 className="text-[#0c264d] font-bold text-sm leading-tight">
                Synesthesia
              </h3>
            </div>
            <p className="text-xs text-slate-700 leading-relaxed text-left pr-2">
              Not a symptom of ADHD; synesthesia is a separate neurological phenomenon in which stimulating one sensory pathway automatically triggers another (such as seeing colors when hearing music or letters).
            </p>
          </div>

          {/* Card 7: Inverted Twin Square Badge (Gold + Dark Cyan Ring) */}
          <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm relative overflow-hidden flex flex-col min-w-0">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
            <div className="flex items-center gap-3 mb-3 pb-2 border-b border-gray-100 pr-2">
              <div className="w-10 h-10 rounded-lg bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 flex items-center justify-center shrink-0 shadow-sm ring-2 ring-offset-2 ring-[#0A9DC4]">
                <Sparkles className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
              </div>
              <h3 className="text-[#0c264d] font-bold text-sm leading-tight">
                Being &ldquo;Gifted&rdquo;
              </h3>
            </div>
            <p className="text-xs text-slate-700 leading-relaxed text-left pr-2">
              While twice-exceptional (2e) people exist (ADHD plus intellectual giftedness), ADHD occurs across the full range of intelligence—it does not cause giftedness, nor does high IQ rule out ADHD.
            </p>
          </div>

          {/* Card 8: Standard Square Badge (Dark Cyan + Gold Ring) */}
          <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm relative overflow-hidden flex flex-col min-w-0">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
            <div className="flex items-center gap-3 mb-3 pb-2 border-b border-gray-100 pr-2">
              <div className="w-10 h-10 rounded-lg bg-[#0A9DC4] text-white flex items-center justify-center shrink-0 shadow-sm ring-2 ring-offset-2 ring-[#ffd166]">
                <Hand className="w-5 h-5 text-white" color="#ffffff" strokeWidth={2.25} />
              </div>
              <h3 className="text-[#0c264d] font-bold text-sm leading-tight">
                Quirky Posture, &ldquo;T-Rex Arms,&rdquo; or Earworms
              </h3>
            </div>
            <p className="text-xs text-slate-700 leading-relaxed text-left pr-2">
              Viral videos often list sitting cross-legged, holding hands curled near the chest (&ldquo;T-Rex arms&rdquo;), having a song stuck in your head, or loving brown noise as hidden signs of ADHD. These are common human habits—or occasionally sensory/hypermobility traits—not diagnostic indicators of ADHD.
            </p>
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION 2: CLASSIC MYTHS ABOUT CAUSES, LIFESPAN & MEDICATION (Gold #ffd166 — Icon-Free Split-Rail Dossier)
      ========================================== */}
      <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
        <p className="text-xs uppercase tracking-wider text-[#0c264d] font-bold text-center mb-1">
          Evidence vs. Long-Standing Stereotypes
        </p>
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Classic Myths About Causes, Lifespan &amp; Medication
        </h2>

        <p className="w-full text-sm text-slate-700 leading-relaxed text-left mb-6">
          Long before TikTok existed, persistent myths about what causes ADHD—and who actually has it—kept children and adults from getting compassionate, evidence-based care. Decades of large-scale research have directly put these five claims to rest:
        </p>

        {/* Icon-Free Split-Rail Dossier (4 / 8 Layout — Alternating Dark Cyan & Gold Stripes) */}
        <div className="max-w-5xl mx-auto w-full space-y-4">
          {classicMythRows.map((row) => (
            <div
              key={row.name}
              className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden"
            >
              <div className={`absolute left-0 top-0 bottom-0 w-1.5 ${row.stripe}`}></div>
              <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-gray-200">
                <div className="lg:col-span-4 min-w-0 bg-[#f4f4f4]/70 p-5 pl-6 flex flex-col justify-center gap-2">
                  <span
                    className={`${row.tagClass} text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded inline-block max-w-full leading-snug self-start`}
                  >
                    {row.tag}
                  </span>
                  <h3 className="text-[#0c264d] font-bold text-base">
                    {row.name}
                    <sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">
                      {row.citation}
                    </sup>
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed text-left">
                    {row.subtitle}
                  </p>
                </div>
                <div className="lg:col-span-8 min-w-0 p-5 flex items-center">
                  <p className="text-sm text-slate-700 leading-relaxed text-left">
                    {row.body}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ==========================================
          SECTION 3: NEEDS MUCH MORE RESEARCH / OVERSTATED (Dark Cyan #0A9DC4 + Gold #ffd166 — Centered Flat Unringed Rounded Squares Over Info)
      ========================================== */}
      <section className="bg-[#0A9DC4]/15 border-2 border-[#0A9DC4] rounded-xl p-6 shadow-sm flow-root">
        <p className="text-xs uppercase tracking-wider text-[#0c264d] font-bold text-center mb-1">
          Nuance &amp; Emerging Science
        </p>
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Needs MUCH More Research / Overstated
        </h2>

        <ImageWithFallback
          src="/images/adhd/adhd-myths-daydreaming.webp"
          alt="Daydreaming - misattributed ADHD myths"
          className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#0A9DC4]"
        />

        {/* 4 Stacked-Icon Cards — Centered Clean Flat Unringed Rounded-Square Badges Over Info (Dark Cyan + Gold Inverted Twins) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-5xl mx-auto">
          {needsMoreResearchCards.map((item) => {
            const IconComponent = item.Icon;
            return (
              <div
                key={item.title}
                className="flex flex-col p-6 pt-7 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden"
              >
                <div
                  className={`absolute top-0 left-0 right-0 h-1.5 ${
                    item.inverted ? 'bg-[#ffd166]' : 'bg-[#0A9DC4]'
                  }`}
                ></div>
                <div
                  className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 shadow-sm mx-auto mb-3.5 ${
                    item.inverted
                      ? 'bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25'
                      : 'bg-[#0A9DC4] text-white'
                  }`}
                >
                  <IconComponent
                    className={`w-5 h-5 ${
                      item.inverted ? 'text-[#0c264d]' : 'text-white'
                    }`}
                    color={item.inverted ? '#0c264d' : '#ffffff'}
                    strokeWidth={2.25}
                  />
                </div>
                <h3 className="text-[#0c264d] font-bold text-base text-center mb-2">
                  {item.title}
                  {item.citation && (
                    <sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">
                      {item.citation}
                    </sup>
                  )}
                </h3>
                <p className="text-xs text-slate-700 leading-relaxed text-left">
                  {item.body}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* ==========================================
          SECTION 4: MISATTRIBUTED OR OVER-ROMANTICIZED (Gold #ffd166 + Dark Cyan #0A9DC4 — 2-Color CSS Diamonds)
      ========================================== */}
      <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
        <p className="text-xs uppercase tracking-wider text-[#0c264d] font-bold text-center mb-1">
          Separating Personality From Disability
        </p>
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Misattributed or Over-Romanticized
        </h2>

        <ImageWithFallback
          src="/images/adhd/adhd-myths-justice.webp"
          alt="Lady Justice statue"
          className="block mx-auto w-52 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#ffd166]"
        />

        {/* 6 Cards — Alternating Dark Cyan & Gold CSS Diamonds */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-5xl mx-auto">
          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200">
            <div className="flex items-start gap-2.5 mb-1.5">
              <div className="w-2.5 h-2.5 rotate-45 bg-[#0A9DC4] mt-1 shrink-0"></div>
              <h3 className="text-[#0c264d] font-bold text-sm">
                Every Instance of Procrastination
              </h3>
            </div>
            <p className="text-xs text-slate-700 leading-relaxed text-left">
              Not all procrastination is ADHD. Everyone puts off boring tasks sometimes. ADHD procrastination is chronic, impairing, and driven by executive-function bottlenecks around task initiation and reward processing—not laziness.
            </p>
          </div>

          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200">
            <div className="flex items-start gap-2.5 mb-1.5">
              <div className="w-2.5 h-2.5 rotate-45 bg-[#ffd166] border border-[#0c264d]/30 mt-1 shrink-0"></div>
              <h3 className="text-[#0c264d] font-bold text-sm">
                Being Quirky / Creative
              </h3>
            </div>
            <p className="text-xs text-slate-700 leading-relaxed text-left">
              Creativity isn&apos;t a symptom of ADHD. ADHD is a neurodevelopmental disability, not a personality type or quirky aesthetic. While some people with ADHD are highly creative, many aren&apos;t—and many creative people don&apos;t have ADHD.
            </p>
          </div>

          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200">
            <div className="flex items-start gap-2.5 mb-1.5">
              <div className="w-2.5 h-2.5 rotate-45 bg-[#ffd166] border border-[#0c264d]/30 mt-1 shrink-0"></div>
              <h3 className="text-[#0c264d] font-bold text-sm">
                &ldquo;ADHD Makes You More Empathetic&rdquo;
              </h3>
            </div>
            <p className="text-xs text-slate-700 leading-relaxed text-left">
              No evidence supports this claim. Some people with ADHD are deeply empathetic and some aren&apos;t; empathy levels vary widely across all humans regardless of neurology.
            </p>
          </div>

          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200">
            <div className="flex items-start gap-2.5 mb-1.5">
              <div className="w-2.5 h-2.5 rotate-45 bg-[#0A9DC4] mt-1 shrink-0"></div>
              <h3 className="text-[#0c264d] font-bold text-sm">
                &ldquo;ADHD Tax&rdquo;
              </h3>
            </div>
            <p className="text-xs text-slate-700 leading-relaxed text-left">
              This is a social media term for the financial fallout of ADHD symptoms (late fees, forgotten subscriptions, replacing lost items, impulse purchases)—not an actual symptom. While those costs are very real, it helps to separate symptoms from their downstream consequences.
            </p>
          </div>

          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 md:col-span-2">
            <div className="flex items-start gap-2.5 mb-1.5">
              <div className="w-2.5 h-2.5 rotate-45 bg-[#0A9DC4] mt-1 shrink-0"></div>
              <h3 className="text-[#0c264d] font-bold text-sm">
                &ldquo;Justice Sensitivity&rdquo;
              </h3>
            </div>
            <p className="text-xs text-slate-700 leading-relaxed text-left">
              While many people with ADHD report experiencing intense reactions to perceived injustice, this isn&apos;t an inherent ADHD symptom. More likely explanations include: <strong>emotional dysregulation</strong> (intense emotional reactions to anything perceived as unfair), <strong>black-and-white thinking</strong> (difficulty holding nuance under stress), <strong>personal experiences</strong> (many with ADHD have been misunderstood or penalized unfairly, sharpening sensitivity), and <strong>low frustration tolerance</strong>. If social justice becomes a deep interest, hyperfocus can also play a role. The &ldquo;justice sensitivity&rdquo; narrative appeals because it frames ADHD traits heroically, but it oversimplifies complex emotional and cognitive processes.
            </p>
          </div>

          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 md:col-span-2">
            <div className="flex items-start gap-2.5 mb-1.5">
              <div className="w-2.5 h-2.5 rotate-45 bg-[#ffd166] border border-[#0c264d]/30 mt-1 shrink-0"></div>
              <h3 className="text-[#0c264d] font-bold text-sm">
                &ldquo;Neurospicy&rdquo;
              </h3>
            </div>
            <p className="text-xs text-slate-700 leading-relaxed text-left">
              &ldquo;Neurospicy&rdquo; is popular online slang with genuinely mixed reactions inside the neurodivergent community. For many people with ADHD or autism, calling themselves &ldquo;neurospicy&rdquo; is a joyful, lighthearted way to embrace their neurodivergence, build community, and push back against cold, deficit-focused medical labels. At the same time, many other disabled and neurodivergent people—especially those navigating heavy daily impairment or higher support needs—find the term infantilizing, cutesy, or minimizing when applied broadly, because it can make a real, ADA-recognized disability sound like a quirky personality aesthetic. As with most identity slang, context matters: using it freely to describe yourself is completely valid, while letting others choose their own words—and using clear, direct language in medical, workplace, or advocacy spaces—respects the full reality of ADHD.
            </p>
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION 5: REAL BUT OVERSTATED / OVERSIMPLIFIED (Dark Cyan #0A9DC4 + Gold #ffd166 — Icon-Free Architectural Bento 2x2)
      ========================================== */}
      <section className="bg-[#0A9DC4]/15 border-2 border-[#0A9DC4] rounded-xl p-6 shadow-sm flow-root">
        <p className="text-xs uppercase tracking-wider text-[#0c264d] font-bold text-center mb-1">
          Kernel of Truth, Missing Context
        </p>
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Real But Overstated / Oversimplified
        </h2>

        <div className="max-w-5xl mx-auto w-full space-y-4">
          {/* High-Contrast Navy Spotlight Band (Flex-Wrap Safe) */}
          <div className="bg-[#0c264d] text-white rounded-xl px-5 py-3.5 shadow-sm flex flex-wrap items-center justify-between gap-2.5">
            <h3 className="font-bold text-base text-white min-w-0 leading-snug">
              Real ADHD Experiences That Get Flattened Into Soundbites
            </h3>
            <span className="inline-block max-w-full bg-[#ffd166] text-[#0c264d] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded leading-snug">
              Clinical Context
            </span>
          </div>

          {/* Balanced 2x2 Architectural Bento Grid (Flex-Wrap Header Drawers — Zero Text Clipping) */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden flex flex-col">
              <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
              <div className="bg-[#f4f4f4] pl-6 pr-5 py-3 border-b border-gray-200 flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs uppercase tracking-wider font-bold text-[#0c264d] min-w-0 leading-snug">
                  Associated Feature
                </span>
                <span className="inline-block max-w-full bg-[#0A9DC4] text-white text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded leading-snug">
                  ~70% Prevalence
                </span>
              </div>
              <div className="pl-6 pr-5 py-5 flex-1 space-y-1.5">
                <h3 className="text-[#0c264d] font-bold text-base">
                  Emotional Dysregulation
                  <sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3, 8</sup>
                </h3>
                <p className="text-xs text-slate-700 leading-relaxed text-left">
                  Emotional dysregulation is very common in ADHD (~70% experience it), yet it is not one of the 18 DSM-5 diagnostic criteria. Social media often presents it as the sole hallmark of ADHD when it is clinically classified as an important associated feature rather than a core diagnostic requirement.
                </p>
              </div>
            </div>

            <div className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden flex flex-col">
              <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
              <div className="bg-[#f4f4f4] pl-6 pr-5 py-3 border-b border-gray-200 flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs uppercase tracking-wider font-bold text-[#0c264d] min-w-0 leading-snug">
                  Core Challenge
                </span>
                <span className="inline-block max-w-full bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded leading-snug">
                  Oversimplified Slang
                </span>
              </div>
              <div className="pl-6 pr-5 py-5 flex-1 space-y-1.5">
                <h3 className="text-[#0c264d] font-bold text-base">
                  Executive Dysfunction &amp; &ldquo;ADHD Paralysis&rdquo;
                  <sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup>
                </h3>
                <p className="text-xs text-slate-700 leading-relaxed text-left">
                  Executive dysfunction is real and central to ADHD. However, viral clips describing &ldquo;ADHD paralysis&rdquo; as the brain physically freezing out of nowhere oversimplify what is actually happening: task-initiation barriers, working-memory overload, decision fatigue, and avoidance driven by overwhelm.
                </p>
              </div>
            </div>

            <div className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden flex flex-col">
              <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
              <div className="bg-[#f4f4f4] pl-6 pr-5 py-3 border-b border-gray-200 flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs uppercase tracking-wider font-bold text-[#0c264d] min-w-0 leading-snug">
                  Attention Regulation
                </span>
                <span className="inline-block max-w-full bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded leading-snug">
                  Not a Superpower
                </span>
              </div>
              <div className="pl-6 pr-5 py-5 flex-1 space-y-1.5">
                <h3 className="text-[#0c264d] font-bold text-base">
                  Hyperfocus
                  <sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">9</sup>
                </h3>
                <p className="text-xs text-slate-700 leading-relaxed text-left">
                  Hyperfocus is widely reported in ADHD—and occurs in non-ADHD and autistic populations too—yet it is frequently romanticized online. Getting locked into an absorbing task can mean skipping meals, losing sleep, or neglecting urgent responsibilities; it reflects difficulty shifting attention rather than a controllable superpower.
                </p>
              </div>
            </div>

            <div className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden flex flex-col">
              <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
              <div className="bg-[#f4f4f4] pl-6 pr-5 py-3 border-b border-gray-200 flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs uppercase tracking-wider font-bold text-[#0c264d] min-w-0 leading-snug">
                  Neurobiology
                </span>
                <span className="inline-block max-w-full bg-[#0A9DC4] text-white text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded leading-snug">
                  Pop-Science Myth
                </span>
              </div>
              <div className="pl-6 pr-5 py-5 flex-1 space-y-1.5">
                <h3 className="text-[#0c264d] font-bold text-base">
                  &ldquo;ADHD Is Just a Lack of Dopamine&rdquo;
                  <sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1, 6</sup>
                </h3>
                <p className="text-xs text-slate-700 leading-relaxed text-left">
                  Social media often boils ADHD down to an empty &ldquo;dopamine tank.&rdquo; In reality, ADHD involves complex interactions across multiple brain networks, norepinephrine and dopamine signaling, reward processing, and developmental maturation—far more nuanced than simply &ldquo;needing a dopamine hit.&rdquo;
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION 6: THE BOTTOM LINE (Gold #ffd166 + Dark Cyan #0A9DC4 — Bare High-Contrast Dark Cyan Icon)
      ========================================== */}
      <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
          <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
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
              ADHD is a real neurodevelopmental disorder with specific diagnostic criteria in the DSM-5.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">8</sup> While social media has increased awareness (which is great!), viral misinformation can:
            </p>
            <ul className="list-disc ml-5 text-xs text-slate-700 space-y-1.5 leading-relaxed text-left">
              <li>Lead to self-misdiagnosis or missed evaluation of other treatable conditions</li>
              <li>Trivialize the real daily struggles of people with ADHD</li>
              <li>Confuse ADHD with other conditions (especially autism, anxiety, or sleep disorders)</li>
              <li>Make it harder for people to get accurate, thorough clinical evaluations</li>
              <li>Create unrealistic expectations about symptoms, hormones, or medication</li>
            </ul>
            <p className="text-xs text-slate-700 leading-relaxed text-left pt-2 border-t border-gray-100">
              <strong className="text-[#0c264d]">If you think you have ADHD:</strong> See a qualified healthcare provider for proper evaluation. Online videos can be a starting point for questions, but ADHD is complex and requires a full clinical assessment.
            </p>
          </div>
        </div>
      </section>

      {/* BOTTOM BACK BUTTON (V5.29 COMPACT LABEL RULE) */}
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

      {/* ===== REFERENCES SECTION (FLUSH, SELF-CONTAINED, V5.29 CLEAN CITATION FORMAT) ===== */}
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
              1. Yeung, A., Ng, E., &amp; Abi-Jaoude, E. (2022). TikTok and Attention-Deficit/Hyperactivity Disorder: A Cross-Sectional Study of Social Media Content Quality. <i>The Canadian Journal of Psychiatry</i>.
            </p>
            <p>
              2. Karasavva, V., Miller, C., Groves, N., et al. (2025). A double-edged hashtag: Evaluation of #ADHD-related TikTok content and its associations with perceptions of ADHD. <i>PLOS ONE</i>.
            </p>
            <p>
              3. Shaw, P., Stringaris, A., Nigg, J., &amp; Leibenluft, E. (2014). Emotion dysregulation in attention deficit hyperactivity disorder. <i>American Journal of Psychiatry</i>.
            </p>
            <p>
              4. Sibley, M. H., Arnold, L. E., Swanson, J. M., et al. (2022). Variable Patterns of Remission From ADHD in the Multimodal Treatment Study of ADHD. <i>American Journal of Psychiatry</i>.
            </p>
            <p>
              5. Farsad-Naeimi, A., Asjodi, F., Omidian, M., et al. (2020). Sugar consumption, sugar sweetened beverages and Attention Deficit Hyperactivity Disorder: A systematic review and meta-analysis. <i>Complementary Therapies in Medicine</i>.
            </p>
            <p>
              6. Faraone, S. V., Banaschewski, T., Coghill, D., et al. (2021). The World Federation of ADHD International Consensus Statement: 208 Evidence-based conclusions about the disorder. <i>Neuroscience &amp; Biobehavioral Reviews</i>.
            </p>
            <p>
              7. Quinn, P. D., Chang, Z., Hur, K., et al. (2017). ADHD Medication and Substance-Related Problems. <i>American Journal of Psychiatry</i>.
            </p>
            <p>
              8. American Psychiatric Association. (2022). <i>Diagnostic and Statistical Manual of Mental Disorders</i> (5th ed., text rev.). American Psychiatric Publishing.
            </p>
            <p>
              9. Ashinoff, B. K., &amp; Abu-Akel, A. (2021). Hyperfocus: the forgotten frontier of attention. <i>Psychological Research</i>.
            </p>
            <p>
              10. Theodor-Katz, N., Somer, E., Hesseg, R. M., &amp; Soffer-Dudek, N. (2022). Could immersive daydreaming underlie a deficit in attention? The prevalence and characteristics of maladaptive daydreaming in individuals with attention-deficit/hyperactivity disorder. <i>Journal of Clinical Psychology</i>.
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
              Barkley, R. A. (2015). <i>Attention-Deficit Hyperactivity Disorder: A Handbook for Diagnosis and Treatment</i> (4th ed.). Guilford Press.
            </li>
            <li>
              Nigg, J. T., et al. (2020). Annual Research Review: On the relations among self-regulation, self-control, executive functioning, effortful control, cognitive control, impulsivity, risk-taking, and inhibition for developmental psychopathology. <i>Journal of Child Psychology and Psychiatry</i>.
            </li>
            <li>
              Sedgwick, J. A., et al. (2019). Social cognition in attention-deficit hyperactivity disorder (ADHD). <i>Neuroscience &amp; Biobehavioral Reviews</i>.
            </li>
            <li>
              World Health Organization. (2022). <i>International Classification of Diseases for Mortality and Morbidity Statistics</i> (11th Revision).
            </li>
          </ul>
        </div>
      </div>
    </article>
  );
}