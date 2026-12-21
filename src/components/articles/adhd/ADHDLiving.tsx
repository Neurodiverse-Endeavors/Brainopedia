import { useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Activity,
  AlertCircle,
  Briefcase,
  Clock,
  Compass,
  Heart,
  Home,
  Lightbulb,
  MessageCircle,
  Palette,
  Shield,
  Sparkles,
  Star,
  Sun,
  Target,
  Users,
  Zap,
} from 'lucide-react';
import { ImageWithFallback } from '../../figma/ImageWithFallback';

interface ADHDLivingProps {
  setCurrentArticle?: (article: string) => void;
  initialTab?: string;
}

export function ADHDLiving({ setCurrentArticle, initialTab }: ADHDLivingProps) {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeTab = searchParams.get('tab') || initialTab || 'overview';

  const handleTabChange = (newTab: string) => {
    setSearchParams({ tab: newTab }, { replace: true });
  };

  useEffect(() => {
    if (initialTab) {
      setSearchParams({ tab: initialTab }, { replace: true });
    }
  }, [initialTab, setSearchParams]);

  const tabs = [
    { id: 'overview', label: 'Overview & Strengths' },
    { id: 'daily-life', label: 'Daily Life & Routines' },
    { id: 'relationships', label: 'Relationships' },
    { id: 'career', label: 'Education & Career' },
    { id: 'mental-health', label: 'Mental Health & Stigma' },
    { id: 'community', label: 'Community & Future' },
  ];

  function OverviewContent() {
    return (
      <div className="space-y-8 animate-fadeIn">
        {/* ==========================================
            SECTION 1: THRIVING WITH ADHD (Dark Cyan #0A9DC4 + Gold #ffd166)
            Treatment: 2-Column Split Dossier with Matched Full-Width Top Header Bars
        ========================================== */}
        <section className="bg-[#0A9DC4]/15 border-2 border-[#0A9DC4] rounded-xl p-6 shadow-sm flow-root">
          <p className="text-xs uppercase tracking-wider text-[#0c264d] font-bold text-center mb-1">
            Overview &amp; Strengths
          </p>
          <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
            Thriving with ADHD
          </h2>

          <ImageWithFallback
            src="/images/adhd/adhd-living-overview-pathway.webp"
            alt="Thriving with ADHD - living a full life"
            className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#0A9DC4]"
          />

          <div className="max-w-5xl mx-auto bg-white rounded-xl border border-[#0c264d]/20 shadow-sm overflow-hidden">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-[#0c264d]/15">
              <div className="bg-white flex flex-col">
                <div className="bg-[#0A9DC4] text-white px-6 py-2.5 min-h-[46px] md:h-12 flex items-center">
                  <span className="block text-sm uppercase tracking-wider font-bold leading-tight">
                    Living Well
                  </span>
                </div>
                <div className="p-6 flex-1">
                  <p className="text-sm text-slate-700 leading-relaxed text-left">
                    Individuals with ADHD lead full and successful lives across all areas of society. While ADHD presents challenges, many people with ADHD also describe unique strengths and appreciate aspects of how their brain works. Living well with ADHD involves understanding one&apos;s unique pattern of symptoms, developing personalized coping strategies, accessing appropriate accommodations in work and education, and connecting with supportive communities.
                  </p>
                </div>
              </div>

              <div className="bg-white flex flex-col">
                <div className="bg-[#ffd166] text-[#0c264d] border-b border-[#0c264d]/15 px-6 py-2.5 min-h-[46px] md:h-12 flex items-center">
                  <span className="block text-sm uppercase tracking-wider font-bold leading-tight">
                    Personal Journey
                  </span>
                </div>
                <div className="p-6 flex-1">
                  <p className="text-sm text-slate-700 leading-relaxed text-left">
                    The experience of having ADHD is deeply personal and varies widely from person to person. This section explores what daily life with ADHD can look like and strategies for building a fulfilling life that honors both challenges and strengths.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ==========================================
            SECTION 2: RECOGNIZING STRENGTHS IN ADHD (Gold #ffd166 + Dark Cyan #0A9DC4)
            Treatment: Wide Horizontal Feature Blocks with Smaller Double-Ring Badges
        ========================================== */}
        <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
          <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
            Recognizing Strengths in ADHD
          </h2>

          <ImageWithFallback
            src="/images/adhd/adhd-living-overview-strong-arms.webp"
            alt="ADHD strengths - resilience and determination"
            className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#ffd166]"
          />

          <p className="mb-8 text-sm text-slate-700 leading-relaxed text-left max-w-3xl mx-auto">
            While discussions of ADHD often focus on challenges, many individuals with ADHD describe genuine strengths associated with their neurodivergence:
          </p>

          <div className="max-w-5xl mx-auto space-y-4">
            {/* Strength 1: Standard Double-Ring Badge (Dark Cyan + Gold Ring) */}
            <div className="flex flex-col sm:flex-row items-start gap-4 p-6 bg-white rounded-xl border border-[#0c264d]/20 shadow-sm relative overflow-hidden">
              <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]" />
              <div className="w-10 h-10 rounded-full bg-[#0A9DC4] text-white flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166] mt-0.5">
                <Lightbulb
                  className="w-5 h-5 text-white"
                  color="#ffffff"
                  strokeWidth={2.25}
                />
              </div>
              <div className="pr-2 flex-1 space-y-1.5">
                <div className="flex flex-wrap items-center gap-2.5">
                  <h3 className="text-[#0c264d] font-bold text-base">
                    Creativity and Innovation
                  </h3>
                  <span className="inline-block text-xs uppercase tracking-wider font-bold px-2.5 py-0.5 rounded bg-[#0A9DC4]/15 text-[#0c264d]">
                    Divergent Thinking
                  </span>
                </div>
                <p className="text-sm text-slate-700 leading-relaxed text-left">
                  Many people with ADHD excel at creative thinking, making unexpected connections, and approaching problems from novel angles. Research demonstrates that individuals with ADHD show enhanced divergent thinking and generate more original ideas in creative tasks.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup> This can be a significant asset in creative fields and entrepreneurship.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup>
                </p>
              </div>
            </div>

            {/* Strength 2: Inverted Twin Double-Ring Badge (Gold + Dark Cyan Ring, Explicit Navy Icon) */}
            <div className="flex flex-col sm:flex-row items-start gap-4 p-6 bg-white rounded-xl border border-[#0c264d]/20 shadow-sm relative overflow-hidden">
              <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#ffd166]" />
              <div className="w-10 h-10 rounded-full bg-[#ffd166] text-[#0c264d] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0A9DC4] mt-0.5">
                <Target
                  className="w-5 h-5 text-[#0c264d]"
                  color="#0c264d"
                  strokeWidth={2.25}
                />
              </div>
              <div className="pr-2 flex-1 space-y-1.5">
                <div className="flex flex-wrap items-center gap-2.5">
                  <h3 className="text-[#0c264d] font-bold text-base">
                    Hyperfocus
                  </h3>
                  <span className="inline-block text-xs uppercase tracking-wider font-bold px-2.5 py-0.5 rounded bg-[#ffd166]/40 text-[#0c264d]">
                    Deep Immersion
                  </span>
                </div>
                <p className="text-sm text-slate-700 leading-relaxed text-left">
                  While sustaining attention on boring tasks can be difficult, many individuals experience intense, prolonged concentration on activities that capture their interest. This state of hyperfocus allows for deep dives into subjects and can result in exceptional expertise and intense productivity.
                </p>
              </div>
            </div>

            {/* Strength 3: Standard Double-Ring Badge (Dark Cyan + Gold Ring) */}
            <div className="flex flex-col sm:flex-row items-start gap-4 p-6 bg-white rounded-xl border border-[#0c264d]/20 shadow-sm relative overflow-hidden">
              <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]" />
              <div className="w-10 h-10 rounded-full bg-[#0A9DC4] text-white flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166] mt-0.5">
                <Shield
                  className="w-5 h-5 text-white"
                  color="#ffffff"
                  strokeWidth={2.25}
                />
              </div>
              <div className="pr-2 flex-1 space-y-1.5">
                <div className="flex flex-wrap items-center gap-2.5">
                  <h3 className="text-[#0c264d] font-bold text-base">
                    Resilience
                  </h3>
                  <span className="inline-block text-xs uppercase tracking-wider font-bold px-2.5 py-0.5 rounded bg-[#0A9DC4]/15 text-[#0c264d]">
                    Adaptability
                  </span>
                </div>
                <p className="text-sm text-slate-700 leading-relaxed text-left">
                  Navigating a world not built for an ADHD brain requires tremendous resilience. Many individuals with ADHD develop strong problem-solving skills, adaptability, and the ability to persevere through setbacks. This resilience often translates into a strong capacity to handle crises and adapt quickly to sudden changes.
                </p>
              </div>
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
                1. White, H. A., &amp; Shah, P. (2006). Uninhibited imaginations: Creativity in adults with attention-deficit/hyperactivity disorder. <i>Personality and Individual Differences</i>.
              </p>
              <p>
                2. White, H. A., &amp; Shah, P. (2011). Creative style and achievement in adults with attention-deficit/hyperactivity disorder. <i>Personality and Individual Differences</i>.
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
                Antshel, K. M. (2018). Attention-deficit/hyperactivity disorder (ADHD) and entrepreneurship. <i>Academy of Management Perspectives</i>.
              </li>
              <li>
                Archer, D. (2014). <i>The ADHD Advantage: What You Thought Was a Diagnosis May Be Your Greatest Strength</i>. Avery.
              </li>
              <li>
                Brown, T. E. (2013). <i>A New Understanding of ADHD in Children and Adults: Executive Function Impairments</i>. Routledge.
              </li>
              <li>
                Sedgwick, J. A., et al. (2019). The positive aspects of attention deficit hyperactivity disorder: A qualitative investigation of successful adults with ADHD. <i>ADHD Attention Deficit and Hyperactivity Disorders</i>.
              </li>
            </ul>
          </div>
        </div>
      </div>
    );
  }

  function DailyLifeContent() {
    return (
      <div className="space-y-8 animate-fadeIn">
        {/* ==========================================
            SECTION 1: DAILY LIFE & ROUTINES (Cyan #2abcd4 + Navy #0c264d)
            Treatment: 2-Column Top-Stripe Cards with Flat Rounded-Square Badges + 2-Color CSS Diamonds
        ========================================== */}
        <section className="bg-[#2abcd4]/20 border-2 border-[#2abcd4] rounded-xl p-6 shadow-sm flow-root">
          <p className="text-xs uppercase tracking-wider text-[#0c264d] font-bold text-center mb-1">
            Daily Life &amp; Routines
          </p>
          <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
            Daily Life and Practical Considerations
          </h2>

          <ImageWithFallback
            src="/images/adhd/adhd-living-routines-checkmark.webp"
            alt="Daily routines and practical strategies for ADHD"
            className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#2abcd4]"
          />

          <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Card 1: Flat Navy Rounded-Square Badge + Top Navy Border */}
            <div className="bg-white rounded-xl border border-[#0c264d]/20 border-t-4 border-t-[#0c264d] p-6 shadow-sm space-y-4 flex flex-col">
              <div className="flex items-center gap-3.5 pb-3 border-b border-[#0c264d]/10">
                <div className="w-10 h-10 rounded-lg bg-[#0c264d] text-[#2abcd4] flex items-center justify-center shrink-0 shadow-sm">
                  <Sun
                    className="w-5 h-5 text-[#2abcd4]"
                    color="#2abcd4"
                    strokeWidth={2.25}
                  />
                </div>
                <div>
                  <span className="block text-xs uppercase tracking-wider font-bold text-[#0c264d]/70">
                    Daily Structure
                  </span>
                  <h3 className="text-[#0c264d] font-bold text-lg leading-snug">
                    Morning and Evening Routines
                  </h3>
                </div>
              </div>

              <p className="text-sm text-slate-700 leading-relaxed text-left">
                Establishing consistent routines can significantly reduce daily stress and improve functioning for individuals with ADHD.
              </p>

              <div className="space-y-2.5 pt-1">
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 rotate-45 bg-[#0c264d] mt-1.5 shrink-0" />
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    Prepare the night before (lay out clothes, pack bags)
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 rotate-45 bg-[#2abcd4] mt-1.5 shrink-0" />
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    Use multiple alarms with different sounds
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 rotate-45 bg-[#0c264d] mt-1.5 shrink-0" />
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    Create visible checklists for tasks
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 rotate-45 bg-[#2abcd4] mt-1.5 shrink-0" />
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    Build in extra time for transitions
                  </p>
                </div>
              </div>
            </div>

            {/* Card 2: Inverted Flat Cyan Rounded-Square Badge + Top Cyan Border */}
            <div className="bg-white rounded-xl border border-[#0c264d]/20 border-t-4 border-t-[#2abcd4] p-6 shadow-sm space-y-4 flex flex-col">
              <div className="flex items-center gap-3.5 pb-3 border-b border-[#0c264d]/10">
                <div className="w-10 h-10 rounded-lg bg-[#2abcd4] text-[#0c264d] border border-[#0c264d]/20 flex items-center justify-center shrink-0 shadow-sm">
                  <Home
                    className="w-5 h-5 text-[#0c264d]"
                    color="#0c264d"
                    strokeWidth={2.25}
                  />
                </div>
                <div>
                  <span className="block text-xs uppercase tracking-wider font-bold text-[#0c264d]/70">
                    Home Systems
                  </span>
                  <h3 className="text-[#0c264d] font-bold text-lg leading-snug">
                    Household Management
                  </h3>
                </div>
              </div>

              <p className="text-sm text-slate-700 leading-relaxed text-left">
                Executive function deficits in ADHD can make household organization challenging. Practical strategies include:
              </p>

              <div className="space-y-2.5 pt-1">
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 rotate-45 bg-[#2abcd4] mt-1.5 shrink-0" />
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    Simplify systems—fewer possessions mean less to organize
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 rotate-45 bg-[#0c264d] mt-1.5 shrink-0" />
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    Use timers for cleaning tasks
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 rotate-45 bg-[#2abcd4] mt-1.5 shrink-0" />
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    Create designated homes for frequently lost items
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 rotate-45 bg-[#0c264d] mt-1.5 shrink-0" />
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    Use automatic bill pay to avoid late fees
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ==========================================
            SECTION 2: MANAGING FINANCES (Navy #0c264d + Cyan #2abcd4)
            Treatment: Icon-Free 3D Left-Accent-Stripe Cards (Mandatory Navy Outer Card Rule)
        ========================================== */}
        <section className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root">
          <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
            Managing Finances
          </h2>

          <ImageWithFallback
            src="/images/adhd/adhd-living-table-calculator-finances.webp"
            alt="Financial management tools and strategies"
            className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#0c264d]"
          />

          <p className="mb-8 text-sm text-slate-700 leading-relaxed text-left max-w-3xl mx-auto">
            Impulsivity and difficulty with planning can significantly affect financial management. Adults with ADHD are more likely to experience financial difficulties, including impulsive spending, difficulty saving, and problems managing bills and debt. Protective strategies include:
          </p>

          <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-white p-5 rounded-xl shadow-sm border border-[#0c264d]/15 relative overflow-hidden">
              <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]" />
              <div className="pl-2">
                <h3 className="text-[#0c264d] font-bold text-sm mb-1.5 border-b border-gray-100 pb-1">
                  Automated Savings
                </h3>
                <p className="text-xs text-slate-700 leading-relaxed text-left">
                  Use automatic transfers to savings accounts
                </p>
              </div>
            </div>

            <div className="bg-white p-5 rounded-xl shadow-sm border border-[#0c264d]/15 relative overflow-hidden">
              <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]" />
              <div className="pl-2">
                <h3 className="text-[#0c264d] font-bold text-sm mb-1.5 border-b border-gray-100 pb-1">
                  Autopay Protection
                </h3>
                <p className="text-xs text-slate-700 leading-relaxed text-left">
                  Set up all bills on autopay to avoid late fees
                </p>
              </div>
            </div>

            <div className="bg-white p-5 rounded-xl shadow-sm border border-[#0c264d]/15 relative overflow-hidden">
              <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]" />
              <div className="pl-2">
                <h3 className="text-[#0c264d] font-bold text-sm mb-1.5 border-b border-gray-100 pb-1">
                  Cooling-Off Window
                </h3>
                <p className="text-xs text-slate-700 leading-relaxed text-left">
                  Build in waiting periods (24-48 hours) before large purchases
                </p>
              </div>
            </div>

            <div className="bg-white p-5 rounded-xl shadow-sm border border-[#0c264d]/15 relative overflow-hidden">
              <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]" />
              <div className="pl-2">
                <h3 className="text-[#0c264d] font-bold text-sm mb-1.5 border-b border-gray-100 pb-1">
                  Automatic Expense Tracking
                </h3>
                <p className="text-xs text-slate-700 leading-relaxed text-left">
                  Use apps that track spending automatically
                </p>
              </div>
            </div>

            <div className="bg-white p-5 rounded-xl shadow-sm border border-[#0c264d]/15 relative overflow-hidden">
              <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]" />
              <div className="pl-2">
                <h3 className="text-[#0c264d] font-bold text-sm mb-1.5 border-b border-gray-100 pb-1">
                  Financial Accountability
                </h3>
                <p className="text-xs text-slate-700 leading-relaxed text-left">
                  Work with a financial advisor or accountability partner
                </p>
              </div>
            </div>

            <div className="bg-white p-5 rounded-xl shadow-sm border border-[#0c264d]/15 relative overflow-hidden">
              <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]" />
              <div className="pl-2">
                <h3 className="text-[#0c264d] font-bold text-sm mb-1.5 border-b border-gray-100 pb-1">
                  Impulse Friction
                </h3>
                <p className="text-xs text-slate-700 leading-relaxed text-left">
                  Delete shopping apps to add friction to impulse purchases
                </p>
              </div>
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
                Barkley, R. A., &amp; Murphy, K. R. (2006). <i>Attention-Deficit Hyperactivity Disorder: A Clinical Workbook</i> (3rd ed.). Guilford Press.
              </li>
              <li>
                Biederman, J., et al. (2012). Adult outcome of attention-deficit/hyperactivity disorder: A controlled 16-year follow-up study. <i>Journal of Clinical Psychiatry</i>.
              </li>
              <li>
                Dawson, P., &amp; Guare, R. (2009). <i>Smart but Scattered: The Revolutionary &ldquo;Executive Skills&rdquo; Approach to Helping Kids Reach Their Potential</i>. Guilford Press.
              </li>
              <li>
                Ramsay, J. R., &amp; Rostain, A. L. (2015). <i>The Adult ADHD Tool Kit: Using CBT to Facilitate Coping Inside and Out</i>. Routledge.
              </li>
              <li>
                Ratey, N. (2008). <i>The Disorganized Mind: Coaching Your ADHD Brain to Take Control of Your Time, Tasks, and Talents</i>. St. Martin&apos;s Press.
              </li>
            </ul>
          </div>
        </div>
      </div>
    );
  }

  function RelationshipsContent() {
    return (
      <div className="space-y-8 animate-fadeIn">
        {/* ==========================================
            SECTION 1: RELATIONSHIPS & SOCIAL LIFE (Gold #ffd166 + Navy #0c264d)
            Treatment: Wide Horizontal Feature Blocks with Ringed Rounded-Square Badges
        ========================================== */}
        <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
          <p className="text-xs uppercase tracking-wider text-[#0c264d] font-bold text-center mb-1">
            Connection &amp; Support
          </p>
          <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
            Relationships and Social Life
          </h2>

          <ImageWithFallback
            src="/images/adhd/adhd-living-relationships-heart-connections.webp"
            alt="Relationships and social life with ADHD"
            className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#ffd166]"
          />

          <div className="max-w-5xl mx-auto space-y-5">
            {/* Card 1: Standard Ringed Rounded-Square Badge (Navy + Gold Ring) */}
            <div className="flex flex-col sm:flex-row items-start gap-4 p-6 bg-white rounded-xl border border-[#0c264d]/20 shadow-sm relative overflow-hidden">
              <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]" />
              <div className="w-10 h-10 rounded-lg bg-[#0c264d] text-[#ffd166] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166] mt-0.5">
                <Heart
                  className="w-5 h-5 text-[#ffd166]"
                  color="#ffd166"
                  strokeWidth={2.25}
                />
              </div>
              <div className="pr-2 flex-1 space-y-3">
                <div className="flex flex-wrap items-center gap-2.5 pb-2 border-b border-[#0c264d]/10">
                  <h3 className="text-[#0c264d] font-bold text-lg">
                    Romantic Relationships
                  </h3>
                  <span className="inline-block text-xs uppercase tracking-wider font-bold px-2.5 py-0.5 rounded bg-[#0c264d] text-[#ffd166]">
                    Partnership
                  </span>
                </div>
                <p className="text-sm text-slate-700 leading-relaxed text-left">
                  Navigating romantic relationships with ADHD can present unique challenges. ADHD symptoms can affect relationship satisfaction, with partners of individuals with ADHD reporting higher levels of relationship distress. However, many couples successfully navigate these challenges with awareness, communication, and targeted strategies:
                </p>
                <ul className="list-disc ml-5 text-xs text-slate-700 leading-relaxed text-left grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2">
                  <li>
                    <strong>Communication:</strong> Be open about ADHD and educate partners about how it affects you
                  </li>
                  <li>
                    <strong>Listening:</strong> Develop strategies like taking notes during important conversations
                  </li>
                  <li>
                    <strong>Forgetfulness:</strong> Use shared calendars and reminders for important dates and commitments
                  </li>
                  <li>
                    <strong>Division of labor:</strong> Play to each partner&apos;s strengths in household tasks
                  </li>
                  <li>
                    <strong>Couples therapy:</strong> Consider working with a therapist who understands ADHD
                  </li>
                </ul>
              </div>
            </div>

            {/* Card 2: Inverted Twin Ringed Rounded-Square Badge (Gold + Navy Ring, Explicit Navy Icon) */}
            <div className="flex flex-col sm:flex-row items-start gap-4 p-6 bg-white rounded-xl border border-[#0c264d]/20 shadow-sm relative overflow-hidden">
              <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#ffd166]" />
              <div className="w-10 h-10 rounded-lg bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0c264d] mt-0.5">
                <Users
                  className="w-5 h-5 text-[#0c264d]"
                  color="#0c264d"
                  strokeWidth={2.25}
                />
              </div>
              <div className="pr-2 flex-1 space-y-3">
                <div className="flex flex-wrap items-center gap-2.5 pb-2 border-b border-[#0c264d]/10">
                  <h3 className="text-[#0c264d] font-bold text-lg">
                    Friendships
                  </h3>
                  <span className="inline-block text-xs uppercase tracking-wider font-bold px-2.5 py-0.5 rounded bg-[#ffd166] text-[#0c264d]">
                    Social Bonds
                  </span>
                </div>
                <p className="text-sm text-slate-700 leading-relaxed text-left">
                  Social relationships can be challenging due to difficulties with social cues, impulsivity, and maintaining contact. Research shows that individuals with ADHD often experience social rejection and have fewer close friendships.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup> Strategies include:
                </p>
                <ul className="list-disc ml-5 text-xs text-slate-700 leading-relaxed text-left grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2">
                  <li>Set reminders to reach out to friends regularly</li>
                  <li>Be upfront about ADHD-related challenges (if comfortable)</li>
                  <li>Choose understanding friends who accept you as you are</li>
                  <li>
                    Practice active listening and turn-taking in conversations
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* ==========================================
            SECTION 2: PARENTING WITH ADHD (Navy #0c264d + Gold #ffd166)
            Treatment: Icon-Free 3D Left-Accent-Stripe Cards (Mandatory Navy Outer Card Rule)
        ========================================== */}
        <section className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root">
          <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
            Parenting with ADHD
          </h2>

          <ImageWithFallback
            src="/images/adhd/adhd-living-relationships-read-kids-books.webp"
            alt="Parent reading to children - parenting with ADHD"
            className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#0c264d] bg-white"
          />

          <p className="mb-8 text-sm text-slate-700 leading-relaxed text-left max-w-3xl mx-auto">
            Parents with ADHD face unique challenges and bring unique strengths to parenting. Research shows that parental ADHD symptoms are associated with differences in parenting behaviors, including more harsh and lax parenting and slightly less positive parenting.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup> However, these associations are relatively small, and many parents with ADHD successfully raise healthy, well-adjusted children with the right strategies and support.
          </p>

          <div className="max-w-5xl mx-auto space-y-4">
            <h3 className="text-[#0c264d] font-bold text-lg text-center">
              Effective Parenting Strategies
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-white p-5 rounded-xl shadow-sm border border-[#0c264d]/15 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]" />
                <div className="pl-2">
                  <h4 className="text-[#0c264d] font-bold text-sm mb-1.5 border-b border-gray-100 pb-1">
                    Visual Family Schedules
                  </h4>
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    Use visual schedules for the family
                  </p>
                </div>
              </div>

              <div className="bg-white p-5 rounded-xl shadow-sm border border-[#0c264d]/15 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd166]" />
                <div className="pl-2">
                  <h4 className="text-[#0c264d] font-bold text-sm mb-1.5 border-b border-gray-100 pb-1">
                    Flexibility &amp; Compassion
                  </h4>
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    Build in flexibility &amp; self-compassion
                  </p>
                </div>
              </div>

              <div className="bg-white p-5 rounded-xl shadow-sm border border-[#0c264d]/15 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd166]" />
                <div className="pl-2">
                  <h4 className="text-[#0c264d] font-bold text-sm mb-1.5 border-b border-gray-100 pb-1">
                    Supportive Co-Adults
                  </h4>
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    Partner with other supportive adults
                  </p>
                </div>
              </div>

              <div className="bg-white p-5 rounded-xl shadow-sm border border-[#0c264d]/15 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]" />
                <div className="pl-2">
                  <h4 className="text-[#0c264d] font-bold text-sm mb-1.5 border-b border-gray-100 pb-1">
                    Modeling Self-Advocacy
                  </h4>
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    Model self-advocacy for children
                  </p>
                </div>
              </div>

              <div className="bg-white p-5 rounded-xl shadow-sm border border-[#0c264d]/15 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]" />
                <div className="pl-2">
                  <h4 className="text-[#0c264d] font-bold text-sm mb-1.5 border-b border-gray-100 pb-1">
                    Creative &amp; Energetic Play
                  </h4>
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    Bring creativity &amp; energy to play
                  </p>
                </div>
              </div>

              <div className="bg-white p-5 rounded-xl shadow-sm border border-[#0c264d]/15 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd166]" />
                <div className="pl-2">
                  <h4 className="text-[#0c264d] font-bold text-sm mb-1.5 border-b border-gray-100 pb-1">
                    Personal ADHD Support
                  </h4>
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    Seek your own ADHD treatment
                  </p>
                </div>
              </div>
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
                1. Hoza, B. (2007). Peer functioning in children with ADHD. <i>Journal of Pediatric Psychology</i>.
              </p>
              <p>
                2. Johnston, C., et al. (2012). Parenting in adults with attention-deficit/hyperactivity disorder (ADHD). <i>Clinical Psychology Review</i>.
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
                Chronis-Tuscano, A., et al. (2011). Very early predictors of adolescent depression and suicide attempts in children with attention-deficit/hyperactivity disorder. <i>Archives of General Psychiatry</i>.
              </li>
              <li>
                Orlov, M. (2010). <i>The ADHD Effect on Marriage: Understand and Rebuild Your Relationship in Six Steps</i>. Specialty Press.
              </li>
              <li>
                Ramsay, J. R., &amp; Rostain, A. L. (2015). <i>The Adult ADHD Tool Kit: Using CBT to Facilitate Coping Inside and Out</i>. Routledge.
              </li>
            </ul>
          </div>
        </div>
      </div>
    );
  }

  function CareerContent() {
    return (
      <div className="space-y-8 animate-fadeIn">
        {/* ==========================================
            SECTION 1: EDUCATION & CHOOSING CAREER PATHS (Dark Cyan #0A9DC4 + Navy #0c264d)
            Treatment: 2-Column Feature Grid with Smaller Double-Ring Icon Badges
        ========================================== */}
        <section className="bg-[#0A9DC4]/15 border-2 border-[#0A9DC4] rounded-xl p-6 shadow-sm flow-root">
          <p className="text-xs uppercase tracking-wider text-[#0c264d] font-bold text-center mb-1">
            Work &amp; Learning
          </p>
          <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
            Education and Career
          </h2>

          <ImageWithFallback
            src="/images/adhd/adhd-living-educ-career-paths.webp"
            alt="Education and career paths with ADHD"
            className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#0A9DC4]"
          />

          <div className="max-w-5xl mx-auto space-y-5">
            <div className="max-w-3xl mx-auto space-y-2">
              <h3 className="text-[#0c264d] font-bold text-xl text-center">
                Choosing Career Paths
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed text-left">
                ADHD can significantly impact occupational functioning and career success. However, choosing careers that align with ADHD strengths and interests can lead to high levels of success and satisfaction. Consider careers that:
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Career Fit 1: Standard Double-Ring (Navy + Dark Cyan Ring) */}
              <div className="flex items-start gap-4 p-5 bg-white rounded-xl border border-[#0c264d]/20 shadow-sm relative overflow-hidden">
                <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]" />
                <div className="w-10 h-10 rounded-full bg-[#0c264d] text-white flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0A9DC4] mt-0.5">
                  <Compass
                    className="w-5 h-5 text-white"
                    color="#ffffff"
                    strokeWidth={2.25}
                  />
                </div>
                <div className="pr-2 flex-1">
                  <h4 className="text-[#0c264d] font-bold text-sm mb-1">
                    Variety &amp; Novelty
                  </h4>
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    Provide variety and novelty rather than repetitive tasks
                  </p>
                </div>
              </div>

              {/* Career Fit 2: Inverted Twin Double-Ring (Dark Cyan + Navy Ring) */}
              <div className="flex items-start gap-4 p-5 bg-white rounded-xl border border-[#0c264d]/20 shadow-sm relative overflow-hidden">
                <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]" />
                <div className="w-10 h-10 rounded-full bg-[#0A9DC4] text-white flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0c264d] mt-0.5">
                  <Activity
                    className="w-5 h-5 text-white"
                    color="#ffffff"
                    strokeWidth={2.25}
                  />
                </div>
                <div className="pr-2 flex-1">
                  <h4 className="text-[#0c264d] font-bold text-sm mb-1">
                    Movement &amp; Hands-On Work
                  </h4>
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    Allow movement and hands-on work
                  </p>
                </div>
              </div>

              {/* Career Fit 3: Inverted Twin Double-Ring (Dark Cyan + Navy Ring) */}
              <div className="flex items-start gap-4 p-5 bg-white rounded-xl border border-[#0c264d]/20 shadow-sm relative overflow-hidden">
                <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]" />
                <div className="w-10 h-10 rounded-full bg-[#0A9DC4] text-white flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0c264d] mt-0.5">
                  <Palette
                    className="w-5 h-5 text-white"
                    color="#ffffff"
                    strokeWidth={2.25}
                  />
                </div>
                <div className="pr-2 flex-1">
                  <h4 className="text-[#0c264d] font-bold text-sm mb-1">
                    Creative Expression
                  </h4>
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    Engage creative abilities (art, design, writing, music)
                  </p>
                </div>
              </div>

              {/* Career Fit 4: Standard Double-Ring (Navy + Dark Cyan Ring) */}
              <div className="flex items-start gap-4 p-5 bg-white rounded-xl border border-[#0c264d]/20 shadow-sm relative overflow-hidden">
                <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]" />
                <div className="w-10 h-10 rounded-full bg-[#0c264d] text-white flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0A9DC4] mt-0.5">
                  <Zap
                    className="w-5 h-5 text-white"
                    color="#ffffff"
                    strokeWidth={2.25}
                  />
                </div>
                <div className="pr-2 flex-1">
                  <h4 className="text-[#0c264d] font-bold text-sm mb-1">
                    Fast-Paced Environments
                  </h4>
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    Offer high-stimulation environments (emergency services, journalism)
                  </p>
                </div>
              </div>

              {/* Career Fit 5: Standard Double-Ring (Navy + Dark Cyan Ring) */}
              <div className="flex items-start gap-4 p-5 bg-white rounded-xl border border-[#0c264d]/20 shadow-sm relative overflow-hidden">
                <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]" />
                <div className="w-10 h-10 rounded-full bg-[#0c264d] text-white flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0A9DC4] mt-0.5">
                  <Briefcase
                    className="w-5 h-5 text-white"
                    color="#ffffff"
                    strokeWidth={2.25}
                  />
                </div>
                <div className="pr-2 flex-1">
                  <h4 className="text-[#0c264d] font-bold text-sm mb-1">
                    Entrepreneurial Autonomy
                  </h4>
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    Support entrepreneurship (with strong support systems in place)
                  </p>
                </div>
              </div>

              {/* Career Fit 6: Inverted Twin Double-Ring (Dark Cyan + Navy Ring) */}
              <div className="flex items-start gap-4 p-5 bg-white rounded-xl border border-[#0c264d]/20 shadow-sm relative overflow-hidden">
                <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]" />
                <div className="w-10 h-10 rounded-full bg-[#0A9DC4] text-white flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0c264d] mt-0.5">
                  <Clock
                    className="w-5 h-5 text-white"
                    color="#ffffff"
                    strokeWidth={2.25}
                  />
                </div>
                <div className="pr-2 flex-1">
                  <h4 className="text-[#0c264d] font-bold text-sm mb-1">
                    Clear External Structure
                  </h4>
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    Provide clear deadlines and external accountability
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ==========================================
            SECTION 2: WORKPLACE STRATEGIES (Navy #0c264d + Dark Cyan #0A9DC4)
            Treatment: 2-Column Split Matrix with Matched Full-Width Top Header Bars (Icon-Free Navy Outer Card)
        ========================================== */}
        <section className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root">
          <h2 className="text-[#0c264d] font-bold mb-4 text-2xl text-center">
            Workplace Strategies
          </h2>

          <p className="mb-8 text-sm text-slate-700 leading-relaxed text-left max-w-3xl mx-auto">
            Adults with ADHD often experience workplace difficulties including problems with time management, organization, and interpersonal relationships. However, targeted strategies and accommodations can significantly improve functioning:
          </p>

          <div className="max-w-5xl mx-auto bg-white rounded-xl border border-[#0c264d]/20 shadow-sm overflow-hidden">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-[#0c264d]/15">
              <div className="bg-white flex flex-col">
                <div className="bg-[#0c264d] text-white px-5 py-2.5 min-h-[44px] md:h-11 flex items-center">
                  <span className="block text-xs sm:text-[13px] uppercase tracking-wider font-bold leading-tight">
                    Accommodations
                  </span>
                </div>
                <div className="p-5 flex-1">
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    Request reasonable accommodations through HR if needed
                  </p>
                </div>
              </div>

              <div className="bg-white flex flex-col">
                <div className="bg-[#0A9DC4] text-white px-5 py-2.5 min-h-[44px] md:h-11 flex items-center">
                  <span className="block text-xs sm:text-[13px] uppercase tracking-wider font-bold leading-tight">
                    Time Systems
                  </span>
                </div>
                <div className="p-5 flex-1">
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    Use productivity techniques (Pomodoro, time blocking)
                  </p>
                </div>
              </div>

              <div className="bg-white flex flex-col">
                <div className="bg-[#0A9DC4] text-white px-5 py-2.5 min-h-[44px] md:h-11 flex items-center">
                  <span className="block text-xs sm:text-[13px] uppercase tracking-wider font-bold leading-tight">
                    Environment
                  </span>
                </div>
                <div className="p-5 flex-1">
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    Create an environment that minimizes distractions
                  </p>
                </div>
              </div>

              <div className="bg-white flex flex-col">
                <div className="bg-[#0c264d] text-white px-5 py-2.5 min-h-[44px] md:h-11 flex items-center">
                  <span className="block text-xs sm:text-[13px] uppercase tracking-wider font-bold leading-tight">
                    Accountability
                  </span>
                </div>
                <div className="p-5 flex-1">
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    Build in accountability through regular check-ins
                  </p>
                </div>
              </div>

              <div className="bg-white flex flex-col">
                <div className="bg-[#0c264d] text-white px-5 py-2.5 min-h-[44px] md:h-11 flex items-center">
                  <span className="block text-xs sm:text-[13px] uppercase tracking-wider font-bold leading-tight">
                    Delegation
                  </span>
                </div>
                <div className="p-5 flex-1">
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    Play to your strengths and delegate or outsource weaker areas
                  </p>
                </div>
              </div>

              <div className="bg-white flex flex-col">
                <div className="bg-[#0A9DC4] text-white px-5 py-2.5 min-h-[44px] md:h-11 flex items-center">
                  <span className="block text-xs sm:text-[13px] uppercase tracking-wider font-bold leading-tight">
                    Disclosure
                  </span>
                </div>
                <div className="p-5 flex-1">
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    Consider disclosing ADHD to access formal supports
                  </p>
                </div>
              </div>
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
                Biederman, J., et al. (2005). Functional impairments in adults with self-reports of diagnosed ADHD: A controlled study of 1001 adults in the community. <i>The Journal of Clinical Psychiatry</i>.
              </li>
              <li>
                DuPaul, G. J., &amp; Stoner, G. (2014). <i>ADHD in the Schools: Assessment and Intervention Strategies</i> (3rd ed.). Guilford Press.
              </li>
              <li>
                Nadeau, K. G. (2005). Career choices and workplace challenges for individuals with ADHD. <i>Journal of Clinical Psychology</i>.
              </li>
              <li>
                Ramsay, J. R., &amp; Rostain, A. L. (2015). <i>The Adult ADHD Tool Kit: Using CBT to Facilitate Coping Inside and Out</i>. Routledge.
              </li>
            </ul>
          </div>
        </div>
      </div>
    );
  }

  function MentalHealthContent() {
    return (
      <div className="space-y-8 animate-fadeIn">
        {/* ==========================================
            SECTION 1: MANAGING STIGMA & SELF-ADVOCACY (Canva Slate #576d8e + Navy #0c264d)
            Treatment: 2-Column Cards with Bare Open High-Contrast Icons + w-1.5 Left Stripes
        ========================================== */}
        <section className="bg-[#2abcd4]/20 border-2 border-[#576d8e] rounded-xl p-6 shadow-sm flow-root">
          <p className="text-xs uppercase tracking-wider text-[#0c264d] font-bold text-center mb-1">
            Wellbeing &amp; Advocacy
          </p>
          <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
            Managing Stigma and Mental Health
          </h2>

          <ImageWithFallback
            src="/images/adhd/adhd-living-stigma-four-faces.webp"
            alt="Managing stigma and advocating for ADHD awareness"
            className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#576d8e]"
          />

          <p className="mb-8 text-sm text-slate-700 leading-relaxed text-left max-w-3xl mx-auto">
            Stigma surrounding ADHD remains a significant barrier to diagnosis, treatment, and self-acceptance. Public misconceptions about ADHD are common and can lead to internalized shame and reluctance to seek help.
          </p>

          <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Card 1: Bare Open High-Contrast Navy Icon + Navy Left Stripe */}
            <div className="bg-white p-6 rounded-xl border border-[#0c264d]/20 shadow-sm relative overflow-hidden space-y-4">
              <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]" />
              <div className="pl-2 space-y-4">
                <div className="flex items-center gap-3 pb-3 border-b border-[#0c264d]/10">
                  <AlertCircle
                    className="w-6 h-6 text-[#0c264d] shrink-0"
                    color="#0c264d"
                    strokeWidth={2.25}
                  />
                  <div>
                    <span className="block text-xs uppercase tracking-wider font-bold text-[#576d8e]">
                      Misconceptions
                    </span>
                    <h3 className="text-[#0c264d] font-bold text-lg leading-snug">
                      Common Myths
                    </h3>
                  </div>
                </div>

                <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2.5 leading-relaxed text-left">
                  <li>
                    &ldquo;ADHD isn&apos;t real&rdquo; — ADHD is a well-researched neurological condition with extensive scientific support
                  </li>
                  <li>
                    &ldquo;ADHD is just laziness&rdquo; — ADHD involves genuine neurobiological differences affecting executive function
                  </li>
                  <li>
                    &ldquo;Only children have ADHD&rdquo; — ADHD is a lifelong condition affecting millions of adults
                  </li>
                  <li>
                    &ldquo;Medications are dangerous&rdquo; — Properly prescribed ADHD medication is safe and effective
                  </li>
                  <li>
                    &ldquo;People with ADHD just need to try harder&rdquo; — Effort alone cannot overcome neurobiological differences
                  </li>
                </ul>
              </div>
            </div>

            {/* Card 2: Bare Open High-Contrast Slate Icon + Slate Left Stripe */}
            <div className="bg-white p-6 rounded-xl border border-[#0c264d]/20 shadow-sm relative overflow-hidden space-y-4">
              <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#576d8e]" />
              <div className="pl-2 space-y-4">
                <div className="flex items-center gap-3 pb-3 border-b border-[#0c264d]/10">
                  <MessageCircle
                    className="w-6 h-6 text-[#576d8e] shrink-0"
                    color="#576d8e"
                    strokeWidth={2.25}
                  />
                  <div>
                    <span className="block text-xs uppercase tracking-wider font-bold text-[#576d8e]">
                      Empowerment
                    </span>
                    <h3 className="text-[#0c264d] font-bold text-lg leading-snug">
                      Self-Advocacy
                    </h3>
                  </div>
                </div>

                <p className="text-sm text-slate-700 leading-relaxed text-left">
                  Effective self-advocacy is crucial for accessing appropriate supports and accommodations.
                </p>

                <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2.5 leading-relaxed text-left">
                  <li>Educate yourself about ADHD and your legal rights</li>
                  <li>Decide when and how to disclose your diagnosis</li>
                  <li>
                    Request accommodations when needed in education and employment
                  </li>
                  <li>
                    Connect with ADHD communities for support and validation
                  </li>
                  <li>Challenge stigma and educate others when appropriate</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* ==========================================
            SECTION 2: CO-OCCURRING CONDITIONS & SELF-ESTEEM (Navy #0c264d + Canva Slate #576d8e)
            Treatment: Full-Width Header Bar + Stat Ribbon Card Paired with Icon-Free 3D Left-Stripe Card
        ========================================== */}
        <section className="bg-[#ffd166]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root">
          <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
            Co-occurring Conditions &amp; Building Self-Esteem
          </h2>

          <ImageWithFallback
            src="/images/adhd/adhd-living-stigma-self-esteem.webp"
            alt="Building self-esteem with ADHD"
            className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#0c264d]"
          />

          <div className="max-w-5xl mx-auto space-y-5">
            {/* Standalone Card 1: Co-occurring Conditions + 12px+ Stat Ribbon */}
            <div className="bg-white rounded-xl border border-[#0c264d]/20 shadow-sm overflow-hidden">
              <div className="bg-[#0c264d] text-white px-6 py-3 min-h-[46px] flex items-center">
                <span className="block text-sm uppercase tracking-wider font-bold leading-tight">
                  Clinical Overlap
                </span>
              </div>

              <div className="p-6 space-y-2 border-b border-[#0c264d]/15">
                <h3 className="text-[#0c264d] font-bold text-lg">
                  Co-occurring Conditions
                </h3>
                <p className="text-sm text-slate-700 leading-relaxed text-left">
                  ADHD frequently co-occurs with other mental health conditions, with research showing that approximately two-thirds of individuals with ADHD have at least one comorbid psychiatric disorder:<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup>
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-px bg-[#0c264d]/15">
                <div className="bg-white p-4 text-center">
                  <div className="text-xl font-bold text-[#0c264d]">25–40%</div>
                  <div className="text-xs uppercase tracking-wide font-bold text-[#576d8e] mt-1">
                    Anxiety
                  </div>
                </div>
                <div className="bg-[#576d8e]/15 p-4 text-center">
                  <div className="text-xl font-bold text-[#0c264d]">18–30%</div>
                  <div className="text-xs uppercase tracking-wide font-bold text-[#0c264d] mt-1">
                    Depression
                  </div>
                </div>
                <div className="bg-white p-4 text-center">
                  <div className="text-xl font-bold text-[#0c264d]">15–20%</div>
                  <div className="text-xs uppercase tracking-wide font-bold text-[#576d8e] mt-1">
                    Substance Use
                  </div>
                </div>
                <div className="bg-[#576d8e]/15 p-4 text-center">
                  <div className="text-xl font-bold text-[#0c264d]">25–55%</div>
                  <div className="text-xs uppercase tracking-wide font-bold text-[#0c264d] mt-1">
                    Sleep Disorders
                  </div>
                </div>
                <div className="bg-white p-4 text-center col-span-2 sm:col-span-2 lg:col-span-1">
                  <div className="text-xl font-bold text-[#0c264d]">Common</div>
                  <div className="text-xs uppercase tracking-wide font-bold text-[#576d8e] mt-1">
                    Emotional Dysregulation
                  </div>
                </div>
              </div>
            </div>

            {/* Standalone Card 2: Icon-Free 3D Left-Accent-Stripe Card */}
            <div className="bg-white p-6 rounded-xl border border-[#0c264d]/20 shadow-sm relative overflow-hidden">
              <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#576d8e]" />
              <div className="pl-2 space-y-4">
                <div className="pb-3 border-b border-[#0c264d]/10">
                  <span className="block text-xs uppercase tracking-wider font-bold text-[#576d8e] mb-0.5">
                    Self-Compassion
                  </span>
                  <h3 className="text-[#0c264d] font-bold text-lg">
                    Building Self-Esteem
                  </h3>
                </div>
                <p className="text-sm text-slate-700 leading-relaxed text-left">
                  Growing up with ADHD often involves repeated experiences of failure, criticism, and negative feedback, which can significantly impact self-esteem. Cognitive strategies can help manage ADHD-related challenges:
                </p>
                <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed text-left">
                  <li>
                    Recognize and celebrate your accomplishments, both large and small
                  </li>
                  <li>Reframe ADHD as a difference rather than a deficit</li>
                  <li>Challenge negative self-talk and internalized shame</li>
                  <li>
                    Remember that your worth is not determined by productivity
                  </li>
                  <li>
                    Practice self-compassion and acknowledge the effort you put in
                  </li>
                </ul>
              </div>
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
                1. Kessler, R. C., et al. (2006). The prevalence and correlates of adult ADHD in the United States: Results from the National Comorbidity Survey Replication. <i>American Journal of Psychiatry</i>.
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
                Hinshaw, S. P. (2018). Attention deficit hyperactivity disorder (ADHD): Controversy, developmental mechanisms, and multiple levels of analysis. <i>Annual Review of Clinical Psychology</i>.
              </li>
              <li>
                Ramsay, J. R., &amp; Rostain, A. L. (2008). <i>Cognitive-Behavioral Therapy for Adult ADHD: An Integrative Psychosocial and Medical Approach</i>. Routledge.
              </li>
              <li>
                Safren, S. A., et al. (2005). Cognitive-behavioral therapy for ADHD in medication-treated adults with continued symptoms. <i>Behaviour Research and Therapy</i>.
              </li>
            </ul>
          </div>
        </div>
      </div>
    );
  }

  function CommunityContent() {
    return (
      <div className="space-y-8 animate-fadeIn">
        {/* ==========================================
            SECTION 1: COMMUNITY & NEURODIVERSITY (Cyan #2abcd4 + Gold #ffd166)
            Treatment: Consistent Ringed Pairing (Ringed Circle Badge + Ringed Rounded-Square Badge)
        ========================================== */}
        <section className="bg-[#2abcd4]/20 border-2 border-[#2abcd4] rounded-xl p-6 shadow-sm flow-root">
          <p className="text-xs uppercase tracking-wider text-[#0c264d] font-bold text-center mb-1">
            Belonging &amp; Identity
          </p>
          <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
            Community and Future
          </h2>

          <ImageWithFallback
            src="/images/adhd/adhd-living-community-hands.webp"
            alt="Community support and connection - hands together"
            className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#2abcd4]"
          />

          <div className="max-w-5xl mx-auto space-y-5">
            {/* Card 1: Ringed Circle Badge (Cyan Fill + Gold Ring, Explicit Navy Icon) */}
            <div className="flex flex-col sm:flex-row items-start gap-4 p-6 bg-white rounded-xl border border-[#0c264d]/20 shadow-sm relative overflow-hidden">
              <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]" />
              <div className="w-10 h-10 rounded-full bg-[#2abcd4] text-[#0c264d] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166] mt-0.5">
                <Users
                  className="w-5 h-5 text-[#0c264d]"
                  color="#0c264d"
                  strokeWidth={2.25}
                />
              </div>
              <div className="pr-2 flex-1 space-y-3">
                <div className="flex flex-wrap items-center gap-2.5 pb-2 border-b border-[#0c264d]/10">
                  <h3 className="text-[#0c264d] font-bold text-lg">
                    Finding Community and Support
                  </h3>
                  <span className="inline-block text-xs uppercase tracking-wider font-bold px-2.5 py-0.5 rounded bg-[#2abcd4]/25 text-[#0c264d]">
                    Connection
                  </span>
                </div>
                <p className="text-sm text-slate-700 leading-relaxed text-left">
                  Connecting with others who understand ADHD can be invaluable for reducing isolation, gaining practical strategies, and building self-acceptance. Social support is associated with better outcomes and quality of life.
                </p>
                <ul className="list-disc ml-5 text-xs text-slate-700 leading-relaxed text-left grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2">
                  <li>
                    <strong>Support groups:</strong> Local or online ADHD support groups provide connection
                  </li>
                  <li>
                    <strong>Online communities:</strong> Forums, social media groups (e.g., r/ADHD, ADDitude)
                  </li>
                  <li>
                    <strong>Organizations:</strong> CHADD, ADDA (Attention Deficit Disorder Association)
                  </li>
                  <li>
                    <strong>Coaching:</strong> ADHD coaches provide accountability and strategy development
                  </li>
                </ul>
              </div>
            </div>

            {/* Card 2: Inverted Ringed Rounded-Square Badge (Gold Fill + Cyan Ring, Explicit Navy Icon) */}
            <div className="flex flex-col sm:flex-row items-start gap-4 p-6 bg-white rounded-xl border border-[#0c264d]/20 shadow-sm relative overflow-hidden">
              <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#ffd166]" />
              <div className="w-10 h-10 rounded-lg bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#2abcd4] mt-0.5">
                <Sparkles
                  className="w-5 h-5 text-[#0c264d]"
                  color="#0c264d"
                  strokeWidth={2.25}
                />
              </div>
              <div className="pr-2 flex-1 space-y-2.5">
                <div className="flex flex-wrap items-center gap-2.5 pb-2 border-b border-[#0c264d]/10">
                  <h3 className="text-[#0c264d] font-bold text-lg">
                    Celebrating Neurodiversity
                  </h3>
                  <span className="inline-block text-xs uppercase tracking-wider font-bold px-2.5 py-0.5 rounded bg-[#ffd166]/40 text-[#0c264d]">
                    Perspective
                  </span>
                </div>
                <p className="text-sm text-slate-700 leading-relaxed text-left">
                  Many individuals embrace the neurodiversity paradigm, which views ADHD as a natural variation in human neurology rather than purely a disorder or deficit. This perspective honors both challenges and strengths while advocating for acceptance, accommodation, and celebrating diverse ways of thinking.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ==========================================
            SECTION 2: LOOKING FORWARD (Gold #ffd166 + Cyan #2abcd4)
            Treatment: Un-Nested Full-Width Header Bar Card + Flat Rounded-Square Callout Card
        ========================================== */}
        <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
          <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
            Looking Forward
          </h2>

          <ImageWithFallback
            src="/images/adhd/adhd-living-future-girl-cheers.webp"
            alt="Looking forward with optimism - celebrating ADHD journey"
            className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#ffd166]"
          />

          <div className="max-w-5xl mx-auto space-y-5">
            {/* Standalone Card 1: Full-Width Cyan Header Bar */}
            <div className="bg-white rounded-xl border border-[#0c264d]/20 shadow-sm overflow-hidden">
              <div className="bg-[#2abcd4] text-[#0c264d] border-b border-[#0c264d]/15 px-6 py-3 min-h-[46px] flex items-center">
                <span className="block text-sm uppercase tracking-wider font-bold leading-tight">
                  The Journey Ahead
                </span>
              </div>
              <div className="p-6 space-y-4">
                <p className="text-sm text-slate-700 leading-relaxed text-left">
                  Living with ADHD is a journey of self-discovery, learning, and growth. As understanding of your own ADHD deepens and you develop systems that work for you, life often becomes more manageable and fulfilling. Many people with ADHD report that while they wouldn&apos;t necessarily choose to have ADHD, they also wouldn&apos;t want to give up the unique perspective and strengths it brings.
                </p>
                <p className="text-sm text-slate-700 leading-relaxed text-left">
                  Remember that you are not alone. Millions of people live successful, meaningful lives with ADHD. With the right support, strategies, and self-understanding, you can build a life that works for your unique brain.
                </p>
              </div>
            </div>

            {/* Standalone Card 2: Un-Nested Flat Gold Rounded-Square Callout Card */}
            <div className="flex flex-col sm:flex-row items-start gap-4 p-6 bg-white rounded-xl border border-[#0c264d]/20 shadow-sm relative overflow-hidden">
              <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]" />
              <div className="w-10 h-10 rounded-lg bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 flex items-center justify-center shrink-0 shadow-sm mt-0.5 ml-1">
                <Star
                  className="w-5 h-5 text-[#0c264d]"
                  color="#0c264d"
                  strokeWidth={2.25}
                />
              </div>
              <div className="flex-1 space-y-1.5">
                <h3 className="text-[#0c264d] font-bold text-base">
                  Remember
                </h3>
                <p className="text-sm text-slate-700 leading-relaxed text-left">
                  Living well with ADHD looks different for everyone. Be patient with yourself as you discover what works for you, and don&apos;t hesitate to seek support from healthcare providers, coaches, therapists, and community when you need it.
                </p>
              </div>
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
                Armstrong, T. (2010). <i>Neurodiversity: Discovering the Extraordinary Gifts of Autism, ADHD, Dyslexia, and Other Brain Differences</i>. Da Capo Lifelong Books.
              </li>
              <li>
                Barkley, R. A. (2015). <i>Attention-Deficit Hyperactivity Disorder: A Handbook for Diagnosis and Treatment</i> (4th ed.). Guilford Press.
              </li>
              <li>
                CHADD (Children and Adults with Attention-Deficit/Hyperactivity Disorder). <i>National Resource Center on ADHD</i>.
              </li>
              <li>
                Hallowell, E. M., &amp; Ratey, J. J. (2011). <i>Driven to Distraction: Recognizing and Coping with Attention Deficit Disorder</i> (Rev. ed.). Anchor Books.
              </li>
            </ul>
          </div>
        </div>
      </div>
    );
  }

  return (
    <article className="max-w-full w-full min-w-0 font-spartan text-[#0c264d]">
      {/* ===== HEADER WRAPPER (H1 + SINGLE RESPONSIVE COMPACT BACK BUTTON ONLY) ===== */}
      <div className="pb-6 border-b-4 border-[#0c264d] mb-8 mt-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <h1 className="text-2xl lg:text-3xl font-normal text-[#0c264d] leading-tight min-w-0">
          Living with ADHD
        </h1>

        <button
          type="button"
          onClick={() => setCurrentArticle?.('adhd')}
          className="bg-[#ffd166] hover:bg-[#0c264d] text-[#0c264d] hover:text-white font-normal py-2.5 px-4 rounded-lg transition-colors duration-200 flex items-center gap-1.5 whitespace-nowrap shrink-0 shadow-sm self-start md:self-center text-sm"
        >
          <span className="text-lg leading-none">←</span>
          All About ADHD
        </button>
      </div>

      {/* ===== TAB SUB-NAVIGATION (FULL-WIDTH 3x2 CENTERED GRID) ===== */}
      <div
        role="tablist"
        aria-label="Living with ADHD sections"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mb-8 clear-both"
      >
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => handleTabChange(tab.id)}
              className={`w-full px-6 py-3 rounded-md transition-colors duration-200 font-normal text-sm shadow-sm text-center flex items-center justify-center ${
                isActive
                  ? 'bg-[#0A9DC4] text-white'
                  : 'bg-[#ffd166] text-[#0c264d] hover:bg-[#0c264d] hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* ACTIVE TAB CONTENT */}
      <div className="min-h-[400px]">
        {activeTab === 'overview' && OverviewContent()}
        {activeTab === 'daily-life' && DailyLifeContent()}
        {activeTab === 'relationships' && RelationshipsContent()}
        {activeTab === 'career' && CareerContent()}
        {activeTab === 'mental-health' && MentalHealthContent()}
        {activeTab === 'community' && CommunityContent()}
      </div>
    </article>
  );
}