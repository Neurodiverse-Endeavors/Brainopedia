import {
  Clock,
  EyeOff,
  FileSearch,
  Sparkles,
  BookOpen,
  Heart,
  Stethoscope,
  Megaphone,
  Info,
} from 'lucide-react';
import { ImageWithFallback } from '../../figma/ImageWithFallback';

interface ADHDSymptomsTabFemalesProps {
  setCurrentArticle?: (article: string) => void;
}

const whyMissedBlocks = [
  {
    title: 'A Measurable Diagnostic Delay',
    body: 'While childhood clinic referrals still identify roughly three boys for every girl, population studies show ADHD rates narrow substantially toward parity by adulthood. A 2024 Swedish population register study found that females were diagnosed and treated for ADHD approximately four years later than males (mean age 23.5 vs. 19.6 years), often accumulating years of unmet mental health needs beforehand.',
    citation: '1, 2',
    inverted: false,
    Icon: Clock,
  },
  {
    title: 'Quiet Presentations & High-Cost Masking',
    body: 'Girls and women more often experience primarily inattentive symptoms or internalized hyperactivity—such as racing thoughts, constant fidgeting, or hyper-verbal chattiness—rather than classroom disruption. Strong social pressure to be organized, polite, and accommodating pushes many to mask their struggles through perfectionism and over-preparing, hiding real impairment behind exhausting private effort.',
    citation: '2, 3',
    inverted: true,
    Icon: EyeOff,
  },
  {
    title: 'Misdiagnosis & Comorbidity Shadowing',
    body: 'Because chronic unaddressed executive strain frequently fuels worry, exhaustion, and low mood, clinicians routinely treat anxiety, depression, or eating concerns first without screening for underlying ADHD. Recognizing the root neurodevelopmental pattern often explains why prior treatments brought only partial relief.',
    citation: '3',
    inverted: false,
    Icon: FileSearch,
  },
];

const girlCards = [
  {
    title: 'Quiet & Verbal Presentations',
    points: [
      'Girls are more likely to present with the inattentive profile—appearing dreamy, quiet, forgetful, or "lost in thought" rather than physically disruptive in class.',
      'Hyperactivity frequently surfaces as excessive talking, interrupting out of excitement, emotional intensity, doodling, or subtle internal restlessness rather than climbing or running around.',
    ],
    inverted: false,
    Icon: Sparkles,
  },
  {
    title: 'Academic Masking & Perfectionism',
    points: [
      'Many girls compensate in elementary school through extra effort, parental scaffolding, or perfectionistic over-studying, keeping grades acceptable while privately burning out.',
      'Difficulties with planning, multi-step projects, time blindness, and timed testing often surface sharply in middle school, high school, or college when external structure drops away.',
    ],
    inverted: true,
    Icon: BookOpen,
  },
  {
    title: 'Social Complexity & Emotional Intensity',
    points: [
      'Girls with ADHD show higher rates of internalizing symptoms—including anxiety, rejection sensitivity, and harsh self-criticism—often blaming themselves for missed social cues or forgotten plans.',
      'Navigating subtle, rapidly shifting peer dynamics can trigger people-pleasing, social exhaustion, withdrawal, or heightened vulnerability to peer conflict and relational bullying.',
    ],
    citation: '2',
    inverted: true,
    Icon: Heart,
  },
  {
    title: 'Puberty & Diagnostic Overlooking',
    points: [
      'Emerging research shows that pubertal hormone shifts interact with developing brain circuits, often intensifying impulsivity, inattention, and mood fluctuations during early adolescence.',
      'Because teachers and clinicians still picture stereotypical male hyperactivity, girls’ traits are frequently dismissed as personality quirks ("shy," "chatty," "dramatic") or mislabeled solely as anxiety or depression.',
    ],
    citation: '3, 8',
    inverted: false,
    Icon: Stethoscope,
  },
];

const womenDossierRows = [
  {
    name: 'Invisible Cognitive Load & Compensatory Burnout',
    tag: 'Daily Life',
    subtitle: 'When Elaborate Coping Systems Hit Capacity',
    stripe: 'bg-[#0c264d]',
    tagClass: 'bg-[#0c264d] text-[#ffd166]',
    body: 'Adult women often juggle overlapping executive demands across careers, household logistics, caregiving, and social coordination. Color-coded calendars, late-night catch-up sessions, and perfectionism can hold things together for years—until a promotion, graduate program, caregiving crisis, or parenthood pushes demands past what masking can absorb.',
  },
  {
    name: 'Menstrual Cycle & Estrogen–Dopamine Shifts',
    tag: 'Cycle Effects',
    subtitle: 'Why Symptoms & Medications Fluctuate Monthly',
    citation: '7, 8, 9',
    stripe: 'bg-[#ffd166]',
    tagClass: 'bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25',
    body: 'Estrogen plays an active role in supporting dopamine signaling in brain regions tied to attention and executive control. Studies show that rapid estrogen declines—especially during the mid-luteal and premenstrual week—frequently worsen inattention, impulsivity, and emotional dysregulation, increase vulnerability to Premenstrual Dysphoric Disorder (PMDD), and leave many women feeling that their usual stimulant medication works less effectively right before their period.',
  },
  {
    name: 'Pregnancy, Postpartum & Parenthood',
    tag: 'Perinatal',
    subtitle: 'High Transition Demand & Elevated Mood Risk',
    citation: '9, 11',
    stripe: 'bg-[#0c264d]',
    tagClass: 'bg-[#0c264d] text-[#ffd166]',
    body: 'The abrupt drop in estrogen after childbirth—paired with severe sleep deprivation and constant multitasking—creates a uniquely vulnerable window. Clinical research has found postpartum depression symptoms roughly three times more common among women with ADHD than peers without ADHD (58% vs. 19%). Many women also first recognize their own lifelong ADHD when seeking an evaluation for their child.',
  },
  {
    name: 'Perimenopause, Menopause & Midlife Unmasking',
    tag: 'Midlife Shift',
    subtitle: 'Earlier, Stronger Symptoms as Estrogen Declines',
    citation: '10, 11',
    stripe: 'bg-[#ffd166]',
    tagClass: 'bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25',
    body: 'A 2025 population-based cohort study of over 5,300 women found that women with ADHD experienced significantly higher rates of severe perimenopausal symptoms overall (54.2% vs. 30.1%)—across psychological, physical, and urogenital domains—with the widest gap appearing earlier, at ages 35–39. Declining estrogen in midlife often intensifies brain fog, sleep loss, and working-memory strain, unmasking previously compensated ADHD for the first time.',
  },
];

export function ADHDSymptomsTabFemales({
  setCurrentArticle,
}: ADHDSymptomsTabFemalesProps = {}) {
  return (
    <article className="space-y-8 text-[#0c264d] font-spartan max-w-full w-full min-w-0 animate-fadeIn">
      {/* ==========================================
          SECTION 1: ADHD IN GIRLS & WOMEN (Gold #ffd166 + Navy #0c264d — Smaller Double-Ring Circle Badges)
      ========================================== */}
      <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
        <p className="text-xs uppercase tracking-wider text-[#0c264d] font-bold text-center mb-1">
          Recognizing Overlooked Presentations
        </p>
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          ADHD in Girls &amp; Women
        </h2>
        <ImageWithFallback
          src="/images/adhd/adhd-females-intro.webp"
          alt="Element representing ADHD in girls and women"
          className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#ffd166]"
        />


        <p className="w-full text-sm text-slate-700 leading-relaxed text-left mb-6">
          ADHD in girls and women has been historically underdiagnosed, mislabeled, and undertreated—not because ADHD is rare in females, but because diagnostic criteria were built primarily around hyperactive, externally disruptive young boys. When ADHD shows up as quiet inattention, emotional intensity, verbal restlessness, or perfectionistic over-compensation, girls and women are frequently overlooked for years—yet understanding these patterns opens the door to accurate diagnosis, self-compassion, and genuinely effective support.
        </p>

        {/* 3 Wide Horizontal Feature Blocks — Consistent Smaller Double-Ring Circle Badges */}
        <div className="max-w-5xl mx-auto w-full space-y-4">
          {whyMissedBlocks.map((item) => {
            const IconComponent = item.Icon;
            return (
              <div
                key={item.title}
                className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden"
              >
                <div
                  className={`absolute right-0 top-0 bottom-0 w-1.5 ${
                    item.inverted ? 'bg-[#ffd166]' : 'bg-[#0c264d]'
                  }`}
                ></div>
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 mt-0.5 ${
                    item.inverted
                      ? 'bg-[#ffd166] text-[#0c264d] ring-[#0c264d]'
                      : 'bg-[#0c264d] text-[#ffd166] ring-[#ffd166]'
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
                <div className="pr-2 flex-1 min-w-0">
                  <h3 className="text-[#0c264d] font-bold text-base mb-1">
                    {item.title}
                    <sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">
                      {item.citation}
                    </sup>
                  </h3>
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    {item.body}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ==========================================
          SECTION 2: KEY RESEARCH FINDINGS (Navy #0c264d — Strictly Icon-Free Architectural Bento)
      ========================================== */}
      <section className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root">
        <p className="text-xs uppercase tracking-wider text-[#0c264d] font-bold text-center mb-1">
          What Clinical &amp; Population Studies Show
        </p>
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Key Research Findings Across the Lifespan
        </h2>

        <p className="w-full text-sm text-slate-700 leading-relaxed text-left mb-6">
          Modern longitudinal cohorts, systematic reviews, and large population registers have reshaped what clinicians know about ADHD in females—documenting both the steep cost of missed diagnoses and how transformative timely recognition can be:
        </p>
              <ImageWithFallback
          src="/images/adhd/adhd-females-key-research.webp"
          alt="Element representing ADHD in girls and women"
          className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#ffd166]"
        />  

        <div className="w-full space-y-4">
          {/* High-Contrast Navy Spotlight Band */}
          <div className="bg-[#0c264d] text-white rounded-xl px-5 py-3.5 shadow-sm flex flex-wrap items-center justify-between gap-3">
            <h3 className="font-bold text-base text-white">
              Evidence Highlights: From Childhood Delays to Adult Health
            </h3>
            <span className="inline-block max-w-full bg-[#ffd166] text-[#0c264d] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
              Research Summary
            </span>
          </div>

          {/* Architectural Bento 2x2 Grid (Strictly Icon-Free inside Navy Outer Card) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Tile 1 */}
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden flex flex-col">
              <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
              <div className="bg-[#f4f4f4] pl-6 pr-5 py-3 border-b border-gray-200 flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs uppercase tracking-wider font-bold text-[#0c264d]">
                  Presentation &amp; Co-Occurring Needs
                </span>
                <span className="inline-block max-w-full bg-[#0c264d] text-[#ffd166] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                  Clinical Profile
                </span>
              </div>
              <div className="pl-6 pr-5 py-5 flex-1">
                <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed text-left">
                  <li>
                    Women with ADHD frequently experience substantial emotional dysregulation and report higher rates of co-occurring anxiety and depression than men with ADHD.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3, 4</sup>
                  </li>
                  <li>
                    Systematic reviews document strong associations between adult female ADHD and chronic insomnia, sleep disruption, chronic pain, eating disorders, and histories of interpersonal trauma.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2, 3</sup>
                  </li>
                  <li>
                    Large register data show females with ADHD carry a higher burden of psychiatric comorbidities and healthcare utilization both before and after receiving an ADHD diagnosis.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup>
                  </li>
                </ul>
              </div>
            </div>

            {/* Tile 2 */}
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden flex flex-col">
              <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
              <div className="bg-[#f4f4f4] pl-6 pr-5 py-3 border-b border-gray-200 flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs uppercase tracking-wider font-bold text-[#0c264d]">
                  Impact of Late Recognition
                </span>
                <span className="inline-block max-w-full bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                  2025 Findings
                </span>
              </div>
              <div className="pl-6 pr-5 py-5 flex-1">
                <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed text-left">
                  <li>
                    In a 2025 <i>Scientific Reports</i> study of late-diagnosed women, participants overwhelmingly reported that delayed diagnosis impacted their sense of self (96%), mental wellbeing (96%), careers (81%), family and friendships (81%), and romantic relationships (77%).<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">5</sup>
                  </li>
                  <li>
                    Late diagnosis commonly brings a complex mix of profound relief (&ldquo;I am not broken or lazy&rdquo;) alongside grief over years spent struggling without explanation or accommodations.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3, 5</sup>
                  </li>
                </ul>
              </div>
            </div>

            {/* Tile 3 */}
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden flex flex-col">
              <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
              <div className="bg-[#f4f4f4] pl-6 pr-5 py-3 border-b border-gray-200 flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs uppercase tracking-wider font-bold text-[#0c264d]">
                  Longitudinal Mental Health &amp; Safety
                </span>
                <span className="inline-block max-w-full bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                  Early Support Matters
                </span>
              </div>
              <div className="pl-6 pr-5 py-5 flex-1">
                <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed text-left">
                  <li>
                    Prospective follow-up studies of girls with ADHD into early adulthood identified elevated risks for non-suicidal self-injury and suicide attempts—particularly when combined-type traits and emotional distress go unsupported.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2, 6</sup>
                  </li>
                  <li>
                    Research also underscores heightened risk for unplanned pregnancy, peer victimization, and relationship strain in adolescence and young adulthood, highlighting why early education and affirming care are protective.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup>
                  </li>
                </ul>
              </div>
            </div>

            {/* Tile 4 */}
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden flex flex-col">
              <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
              <div className="bg-[#f4f4f4] pl-6 pr-5 py-3 border-b border-gray-200 flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs uppercase tracking-wider font-bold text-[#0c264d]">
                  Persistence &amp; Medication Response
                </span>
                <span className="inline-block max-w-full bg-[#0c264d] text-[#ffd166] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                  Treatment Nuance
                </span>
              </div>
              <div className="pl-6 pr-5 py-5 flex-1">
                <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed text-left">
                  <li>
                    Clinical analyses indicate women often experience persistent symptoms into adulthood rather than &ldquo;outgrowing&rdquo; ADHD, with older clinical data noting higher adult symptom persistence and differing stimulant side-effect profiles in adolescent females compared to males.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">4</sup>
                  </li>
                  <li>
                    A 2025 narrative review highlighted emerging clinical evidence that stimulant effectiveness can dip during the premenstrual week, making cycle-aware tracking helpful when fine-tuning care with a prescriber.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">7</sup>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Full-Width Icon-Free Foundation Tile */}
          <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="pl-2 space-y-1">
              <h3 className="text-[#0c264d] font-bold text-base">
                The Takeaway: Diagnosis Opens the Door to Real Relief
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed text-left">
                While undiagnosed ADHD carries heavy emotional and physical costs, accurate identification at any age lets girls and women swap chronic self-blame for tailored executive-function supports, cycle-aware medical care, and self-understanding that protects long-term wellbeing.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION 3: ADHD IN GIRLS (Gold #ffd166 + Navy #0c264d — Centered Clean Flat Rounded-Square Badges Over Info)
      ========================================== */}
      <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
        <p className="text-xs uppercase tracking-wider text-[#0c264d] font-bold text-center mb-1">
          Childhood &amp; Adolescence
        </p>
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          ADHD in Girls
        </h2>

        <ImageWithFallback
          src="/images/adhd/adhd-females-girl-studying.webp"
          alt="Girl studying representing ADHD presentation in girls"
          className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#ffd166]"
        />

        <p className="w-full text-sm text-slate-700 leading-relaxed text-left mb-6">
          In childhood and adolescence, ADHD in girls often diverges sharply from classroom stereotypes. Because many girls work intensely to meet adult expectations at school—then collapse into tears or exhaustion once they get home—educators and parents frequently miss the signs until academic or social complexity spikes:
        </p>

        {/* 4 Stacked-Icon Cards — Centered Clean Flat Rounded-Square Badges Over Info (Unringed Throughout Section) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
          {girlCards.map((card) => {
            const IconComponent = card.Icon;
            return (
              <div
                key={card.title}
                className="flex flex-col p-6 pt-7 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden"
              >
                <div
                  className={`absolute top-0 left-0 right-0 h-1.5 ${
                    card.inverted ? 'bg-[#ffd166]' : 'bg-[#0c264d]'
                  }`}
                ></div>
                <div
                  className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 shadow-sm mx-auto mb-3.5 ${
                    card.inverted
                      ? 'bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25'
                      : 'bg-[#0c264d] text-[#ffd166]'
                  }`}
                >
                  <IconComponent
                    className={`w-5 h-5 ${
                      card.inverted ? 'text-[#0c264d]' : 'text-[#ffd166]'
                    }`}
                    color={card.inverted ? '#0c264d' : '#ffd166'}
                    strokeWidth={2.25}
                  />
                </div>
                <h3 className="text-[#0c264d] font-bold text-base text-center mb-3">
                  {card.title}
                  {card.citation && (
                    <sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">
                      {card.citation}
                    </sup>
                  )}
                </h3>
                <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed text-left">
                  {card.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </section>

      {/* ==========================================
          SECTION 4: ADHD IN WOMEN & HORMONAL SHIFTS (Navy #0c264d — Strictly Icon-Free Split-Rail Dossier + Style A YouTube Embed)
      ========================================== */}
      <section className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root">
        <p className="text-xs uppercase tracking-wider text-[#0c264d] font-bold text-center mb-1">
          Adulthood, Hormones &amp; Life Transitions
        </p>
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          ADHD in Women
        </h2>

        <ImageWithFallback
          src="/images/adhd/adhd-females-woman-working.webp"
          alt="Woman working representing ADHD presentation in adult women"
          className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#0c264d]"
        />

        <p className="w-full text-sm text-slate-700 leading-relaxed text-left mb-6">
          Adult women with ADHD frequently carry an immense invisible cognitive load while navigating shifting reproductive hormones across the lifespan. Recent 2024 and 2025 research underscores that hormones do not &ldquo;cause&rdquo; ADHD—but fluctuating estrogen levels directly affect dopamine activity, sleep, and executive functioning across four key adult experiences:
        </p>

        {/* Icon-Free Split-Rail Dossier (4 / 8 Layout inside Navy Outer Card — Zero Inner Icons/Dots/Diamonds) */}
        <div className="w-full space-y-4">
          {womenDossierRows.map((row) => (
            <div
              key={row.name}
              className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-gray-200"
            >
              <div className={`absolute left-0 top-0 bottom-0 w-1.5 ${row.stripe}`}></div>
              <div className="lg:col-span-4 min-w-0 bg-[#f4f4f4]/70 p-5 pl-6 flex flex-col justify-center gap-2">
                <span
                  className={`${row.tagClass} text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded inline-block max-w-full whitespace-nowrap shrink-0 self-start`}
                >
                  {row.tag}
                </span>
                <h3 className="text-[#0c264d] font-bold text-base">
                  {row.name}
                  {row.citation && (
                    <sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">
                      {row.citation}
                    </sup>
                  )}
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
          ))}
        </div>

        {/* Whole-Body Health Note (Icon-Free 3D Foundation Tile) */}
        <div className="mt-4 bg-white p-5 rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
          <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
          <div className="pl-2 space-y-1">
            <h3 className="text-[#0c264d] font-bold text-base">
              Emerging Research: Gynecological &amp; Whole-Body Connections<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">11</sup>
            </h3>
            <p className="text-sm text-slate-700 leading-relaxed text-left">
              A 2025 international position paper in <i>Frontiers in Global Women&apos;s Health</i> highlighted growing research interest in how ADHD intersects with hormonal and gynecological conditions—including polycystic ovary syndrome (PCOS), endometriosis, and premature ovarian insufficiency—as well as sleep health, stress physiology, and cardiovascular care across aging. Bringing a simple symptom-and-cycle log to both ADHD prescribers and gynecologists helps connect these dots sooner.
            </p>
          </div>
        </div>

        {/* Style A YouTube Video Embed (Preserved Verbatim) */}
        <div className="mt-8 bg-white p-5 rounded-xl border border-gray-200 shadow-sm max-w-2xl mx-auto w-full">
          <h3 className="text-[#0c264d] font-bold mb-4 text-base text-center font-spartan">
            Featured Video: ADHD in Women
          </h3>
          <div className="relative w-full overflow-hidden pt-[56.25%] rounded-lg shadow-inner border border-[#0c264d] border-opacity-10 bg-slate-50">
            <iframe
              className="absolute top-0 left-0 w-full h-full rounded-lg"
              src="https://www.youtube.com/embed/EMpt40zNK-w?rel=0"
              title="ADHD in Women"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION 5: ADVOCACY & NOTE ON GENDER AND RESEARCH (Gold #ffd166 + Navy #0c264d — Bare Open High-Contrast Navy Icons)
      ========================================== */}
      <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
        <p className="text-xs uppercase tracking-wider text-[#0c264d] font-bold text-center mb-1">
          Inclusive Care &amp; Context
        </p>
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Advocacy &amp; Inclusive Research Context
        </h2>

        <div className="max-w-5xl mx-auto w-full space-y-4">
          {/* Card 1: Advocacy Note (Bare Open Navy Icon + Navy Left Stripe) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <Megaphone
              className="w-6 h-6 text-[#0c264d] shrink-0 mt-0.5 ml-2"
              color="#0c264d"
              strokeWidth={2.25}
            />
            <div className="pr-2 flex-1 min-w-0">
              <h3 className="text-[#0c264d] font-bold text-base mb-1">
                Advocacy Note
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed text-left">
                Closing the diagnostic and treatment gap requires training educators, primary care clinicians, and mental health providers to recognize internalized hyperactivity, masking, and hormonal fluctuations alongside classic symptoms. If your concerns have been brushed off as &ldquo;just stress&rdquo; or &ldquo;just anxiety,&rdquo; advocating for a comprehensive ADHD evaluation that considers developmental history, masking effort, and life transitions can be life-changing.
              </p>
            </div>
          </div>

          {/* Card 2: Note on Gender, Sex Assigned at Birth & Research (Moved to Bottom per User Request — Bare Open Navy Icon + Gold Left Stripe) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
            <Info
              className="w-6 h-6 text-[#0c264d] shrink-0 mt-0.5 ml-2"
              color="#0c264d"
              strokeWidth={2.25}
            />
            <div className="pr-2 flex-1 min-w-0">

                      <ImageWithFallback
          src="/images/adhd/adhd-females-diversity-faces.webp"
          alt="Diverse female faces representing ADHD in girls and women"
          className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#ffd166]"
        />
              <h3 className="text-[#0c264d] font-bold text-base mb-1">
                Note on Gender, Sex Assigned at Birth &amp; Research<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">11</sup>
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed text-left">
                Historically, most ADHD research focused on individuals assigned male at birth, leaving major blind spots in how ADHD affects individuals assigned female at birth and people across the gender spectrum. While this page uses the terms &ldquo;girls,&rdquo; &ldquo;women,&rdquo; and &ldquo;females&rdquo; to stay accurate to the clinical studies cited, gender exists on a spectrum and ADHD affects people of all gender identities. The hormonal and developmental patterns described here apply to anyone assigned female at birth—including cisgender women, transgender men, and non-binary individuals—and the symptom and masking patterns may also resonate widely with transgender women and gender-diverse people.
              </p>
            </div>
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
              1. Skoglund, C., Sundström Poromaa, I., Leksell, D., et al. (2024). Time after time: failure to identify and support females with ADHD – a Swedish population register study. <i>Journal of Child Psychology and Psychiatry</i>.
            </p>
            <p>
              2. Hinshaw, S. P., Nguyen, P. T., O&apos;Grady, S. M., &amp; Rosenthal, E. A. (2022). Annual Research Review: Attention-deficit/hyperactivity disorder in girls and women: underrepresentation, longitudinal processes, and key directions. <i>Journal of Child Psychology and Psychiatry</i>.
            </p>
            <p>
              3. Attoe, D. E., &amp; Climie, E. A. (2023). Miss. Diagnosis: A Systematic Review of ADHD in Adult Women. <i>Journal of Attention Disorders</i>.
            </p>
            <p>
              4. Rucklidge, J. J. (2008). Gender differences in 2 clinical trials of adults with attention-deficit/hyperactivity disorder: A retrospective data analysis. <i>Journal of Clinical Psychiatry</i>.
            </p>
            <p>
              5. Holden, E., &amp; Kobayashi-Wood, H. (2025). Adverse experiences of women with undiagnosed ADHD and the invaluable role of diagnosis. <i>Scientific Reports</i>.
            </p>
            <p>
              6. Hinshaw, S. P., Owens, E. B., Zalecki, C., et al. (2012). Prospective follow-up of girls with attention-deficit/hyperactivity disorder into early adulthood: Continuing impairment includes elevated risk for suicide attempts and self-injury. <i>Journal of Consulting and Clinical Psychology</i>.
            </p>
            <p>
              7. Wynchank, D., Sutrisno, R. M. G. T. M. F., van Andel, E., &amp; Kooij, J. J. S. (2025). Menstrual Cycle-Related Hormonal Fluctuations in ADHD: Effect on Cognitive Functioning—A Narrative Review. <i>Journal of Clinical Medicine</i>.
            </p>
            <p>
              8. Eng, A. G., Nirjar, U., Elkins, A. R., et al. (2024). Attention-deficit/hyperactivity disorder and the menstrual cycle: Theory and evidence. <i>Hormones and Behavior</i>.
            </p>
            <p>
              9. Dorani, F., Bijlenga, D., Beekman, A. T. F., van Someren, E. J. W., &amp; Kooij, J. J. S. (2021). Prevalence of hormone-related mood disorder symptoms in women with ADHD. <i>Journal of Psychiatric Research</i>.
            </p>
            <p>
              10. Smári, U. J., Valdimarsdottir, U. A., Wynchank, D., et al. (2025). Perimenopausal symptoms in women with and without ADHD: A population-based cohort study. <i>European Psychiatry</i>.
            </p>
            <p>
              11. Kooij, J. J. S., de Jong, M., Agnew-Blais, J., et al. (2025). Research advances and future directions in female ADHD: the lifelong interplay of hormonal fluctuations with mood, cognition, and disease. <i>Frontiers in Global Women&apos;s Health</i>.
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
              Agnew-Blais, J. C. (2024). Hidden in plain sight: Delayed ADHD diagnosis among girls and women. <i>Journal of Child Psychology and Psychiatry</i>.
            </li>
            <li>
              Nadeau, K. G., Littman, E. B., &amp; Quinn, P. O. (2015). <i>Understanding Girls with ADHD: How They Feel and Why They Do What They Do</i> (Updated ed.). Advantage Books.
            </li>
            <li>
              Quinn, P. O., &amp; Madhoo, M. (2014). A review of attention-deficit/hyperactivity disorder in women and girls: Uncovering this hidden diagnosis. <i>The Primary Care Companion for CNS Disorders</i>.
            </li>
            <li>
              Skogli, E. W., et al. (2013). ADHD in girls and boys—gender differences in co-existing symptoms and executive function measures. <i>BMC Psychiatry</i>.
            </li>
            <li>
              Young, S., et al. (2020). Females with ADHD: An expert consensus statement taking a lifespan approach providing guidance for the identification and treatment of attention-deficit/hyperactivity disorder in girls and women. <i>BMC Psychiatry</i>.
            </li>
          </ul>
        </div>
      </div>
    </article>
  );
}