import { useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ImageWithFallback } from '../../figma/ImageWithFallback';

interface ADHDLivingProps {
  setCurrentArticle?: (article: string) => void;
  initialTab?: string;
}

export function ADHDLiving({ setCurrentArticle, initialTab }: ADHDLivingProps) {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeTab = searchParams.get('tab') || initialTab || 'overview';

  const handleTabChange = (newTab: string) => {
    setSearchParams({ tab: newTab });
  };

  useEffect(() => {
    if (initialTab) {
      handleTabChange(initialTab);
    }
  }, [initialTab]);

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
        ========================================== */}
        <section className="bg-[#0A9DC4]/15 border-2 border-[#0A9DC4] rounded-xl p-6 shadow-sm flow-root">
          <p className="text-xs uppercase tracking-wider text-[#0c264d] font-bold text-center mb-1">
            Overview & Strengths
          </p>
          <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
            Thriving with ADHD
          </h2>

          <ImageWithFallback
            src="/images/adhd/adhd-living-overview-pathway.webp"
            alt="Thriving with ADHD - living a full life"
            className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#0A9DC4]"
          />

          {/* 2-Column Swiss Hairline Editorial Sheet */}
          <div className="max-w-5xl mx-auto bg-white rounded-xl border border-[#0c264d]/15 shadow-sm overflow-hidden">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-[#0c264d]/15">
              <div className="bg-white p-6 space-y-3">
                <span className="inline-block text-xs uppercase tracking-wider font-bold px-4 py-1.5 rounded-full bg-[#0A9DC4] text-white">
                  01 · Living Well
                </span>
                <p className="text-sm text-slate-700 leading-relaxed">
                  Individuals with ADHD lead full and successful lives across all areas of society. While ADHD presents challenges, many people with ADHD also describe unique strengths and appreciate aspects of how their brain works. Living well with ADHD involves understanding one's unique pattern of symptoms, developing personalized coping strategies, accessing appropriate accommodations in work and education, and connecting with supportive communities.
                </p>
              </div>

              <div className="bg-white p-6 space-y-3">
                <span className="inline-block text-xs uppercase tracking-wider font-bold px-4 py-1.5 rounded-full bg-[#ffd166] text-[#0c264d]">
                  02 · Personal Journey
                </span>
                <p className="text-sm text-slate-700 leading-relaxed">
                  The experience of having ADHD is deeply personal and varies widely from person to person. This section explores what daily life with ADHD can look like and strategies for building a fulfilling life that honors both challenges and strengths.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ==========================================
            SECTION 2: RECOGNIZING STRENGTHS IN ADHD (Gold #ffd166 + Dark Cyan #0A9DC4)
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

          <p className="mb-8 text-sm text-slate-700 leading-relaxed text-center max-w-3xl mx-auto">
            While discussions of ADHD often focus on challenges, many individuals with ADHD describe genuine strengths associated with their neurodivergence:
          </p>

          {/* 3-Column Swiss Hairline Strengths Ledger */}
          <div className="max-w-5xl mx-auto bg-white rounded-xl border border-[#0c264d]/15 shadow-sm overflow-hidden">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-[#0c264d]/15">
              <div className="bg-white p-6 space-y-3">
                <span className="inline-block text-xs uppercase tracking-wider font-bold px-4 py-1.5 rounded-full bg-[#0A9DC4] text-white">
                  01 · Divergent Thinking
                </span>
                <h3 className="text-[#0c264d] font-bold text-base">
                  Creativity and Innovation
                </h3>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Many people with ADHD excel at creative thinking, making unexpected connections, and approaching problems from novel angles. Research demonstrates that individuals with ADHD show enhanced divergent thinking and generate more original ideas in creative tasks.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup> This can be a significant asset in creative fields and entrepreneurship.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup>
                </p>
              </div>

              <div className="bg-white p-6 space-y-3">
                <span className="inline-block text-xs uppercase tracking-wider font-bold px-4 py-1.5 rounded-full bg-[#ffd166] text-[#0c264d]">
                  02 · Deep Immersion
                </span>
                <h3 className="text-[#0c264d] font-bold text-base">
                  Hyperfocus
                </h3>
                <p className="text-xs text-slate-700 leading-relaxed">
                  While sustaining attention on boring tasks can be difficult, many individuals experience intense, prolonged concentration on activities that capture their interest. This state of hyperfocus allows for deep dives into subjects and can result in exceptional expertise and intense productivity.
                </p>
              </div>

              <div className="bg-white p-6 space-y-3">
                <span className="inline-block text-xs uppercase tracking-wider font-bold px-4 py-1.5 rounded-full bg-[#0A9DC4]/15 text-[#0c264d]">
                  03 · Adaptability
                </span>
                <h3 className="text-[#0c264d] font-bold text-base">
                  Resilience
                </h3>
                <p className="text-xs text-slate-700 leading-relaxed">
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
            className="bg-[#ffd166] hover:bg-[#0c264d] text-[#0c264d] hover:text-white font-normal py-3 px-6 rounded-lg transition-colors duration-200 flex items-center gap-2 whitespace-nowrap shrink-0 shadow-sm"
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
              Cited Studies & Statistics
            </h4>
            <div
              className="text-xs space-y-3 text-slate-600 leading-relaxed"
              style={{ textIndent: 0 }}
            >
              <p>
                1. White, H. A., & Shah, P. (2006). Uninhibited imaginations: Creativity in adults with attention-deficit/hyperactivity disorder. <i>Personality and Individual Differences</i>.
              </p>
              <p>
                2. White, H. A., & Shah, P. (2011). Creative style and achievement in adults with attention-deficit/hyperactivity disorder. <i>Personality and Individual Differences</i>.
              </p>
            </div>
          </div>

          {/* BACKGROUND SOURCES: CYAN */}
          <div>
            <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
              Background Sources
            </h4>
            <ul
              className="list-none text-xs space-y-3 text-slate-600 leading-relaxed p-0 m-0"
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
        ========================================== */}
        <section className="bg-[#2abcd4]/20 border-2 border-[#2abcd4] rounded-xl p-6 shadow-sm flow-root">
          <p className="text-xs uppercase tracking-wider text-[#0c264d] font-bold text-center mb-1">
            Daily Life & Routines
          </p>
          <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
            Daily Life and Practical Considerations
          </h2>

          <ImageWithFallback
            src="/images/adhd/adhd-living-routines-checkmark.webp"
            alt="Daily routines and practical strategies for ADHD"
            className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#2abcd4]"
          />

          {/* 2-Column Swiss Hairline Split Sheet */}
          <div className="max-w-5xl mx-auto bg-white rounded-xl border border-[#0c264d]/15 shadow-sm overflow-hidden">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-[#0c264d]/15">
              <div className="bg-white p-6 space-y-4">
                <div className="pb-3 border-b border-[#0c264d]/10 space-y-2.5">
                  <span className="inline-block text-xs uppercase tracking-wider font-bold px-4 py-1.5 rounded-full bg-[#0c264d] text-[#2abcd4]">
                    01 · Daily Structure
                  </span>
                  <h3 className="text-[#0c264d] font-bold text-lg">
                    Morning and Evening Routines
                  </h3>
                </div>
                <p className="text-sm text-slate-700 leading-relaxed">
                  Establishing consistent routines can significantly reduce daily stress and improve functioning for individuals with ADHD.
                </p>
                <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed">
                  <li>Prepare the night before (lay out clothes, pack bags)</li>
                  <li>Use multiple alarms with different sounds</li>
                  <li>Create visible checklists for tasks</li>
                  <li>Build in extra time for transitions</li>
                </ul>
              </div>

              <div className="bg-white p-6 space-y-4">
                <div className="pb-3 border-b border-[#0c264d]/10 space-y-2.5">
                  <span className="inline-block text-xs uppercase tracking-wider font-bold px-4 py-1.5 rounded-full bg-[#2abcd4]/20 text-[#0c264d]">
                    02 · Home Systems
                  </span>
                  <h3 className="text-[#0c264d] font-bold text-lg">
                    Household Management
                  </h3>
                </div>
                <p className="text-sm text-slate-700 leading-relaxed">
                  Executive function deficits in ADHD can make household organization challenging. Practical strategies include:
                </p>
                <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed">
                  <li>
                    Simplify systems—fewer possessions mean less to organize
                  </li>
                  <li>Use timers for cleaning tasks</li>
                  <li>Create designated homes for frequently lost items</li>
                  <li>Use automatic bill pay to avoid late fees</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* ==========================================
            SECTION 2: MANAGING FINANCES (Navy #0c264d + Cyan #2abcd4)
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

          <p className="mb-8 text-sm text-slate-700 leading-relaxed text-center max-w-3xl mx-auto">
            Impulsivity and difficulty with planning can significantly affect financial management. Adults with ADHD are more likely to experience financial difficulties, including impulsive spending, difficulty saving, and problems managing bills and debt. Protective strategies include:
          </p>

          {/* 6-Cell Financial Strategies Hairline Ledger */}
          <div className="max-w-5xl mx-auto bg-white rounded-xl border border-[#0c264d]/15 shadow-sm overflow-hidden">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-[#0c264d]/15">
              <div className="bg-white p-5 space-y-2.5">
                <span className="inline-block text-xs uppercase tracking-wider font-bold px-4 py-1.5 rounded-full bg-[#0c264d] text-[#2abcd4]">
                  Strategy 01
                </span>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Use automatic transfers to savings accounts
                </p>
              </div>

              <div className="bg-white p-5 space-y-2.5">
                <span className="inline-block text-xs uppercase tracking-wider font-bold px-4 py-1.5 rounded-full bg-[#2abcd4]/20 text-[#0c264d]">
                  Strategy 02
                </span>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Set up all bills on autopay to avoid late fees
                </p>
              </div>

              <div className="bg-white p-5 space-y-2.5">
                <span className="inline-block text-xs uppercase tracking-wider font-bold px-4 py-1.5 rounded-full bg-[#0c264d] text-[#2abcd4]">
                  Strategy 03
                </span>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Build in waiting periods (24-48 hours) before large purchases
                </p>
              </div>

              <div className="bg-white p-5 space-y-2.5">
                <span className="inline-block text-xs uppercase tracking-wider font-bold px-4 py-1.5 rounded-full bg-[#2abcd4]/20 text-[#0c264d]">
                  Strategy 04
                </span>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Use apps that track spending automatically
                </p>
              </div>

              <div className="bg-white p-5 space-y-2.5">
                <span className="inline-block text-xs uppercase tracking-wider font-bold px-4 py-1.5 rounded-full bg-[#0c264d] text-[#2abcd4]">
                  Strategy 05
                </span>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Work with a financial advisor or accountability partner
                </p>
              </div>

              <div className="bg-white p-5 space-y-2.5">
                <span className="inline-block text-xs uppercase tracking-wider font-bold px-4 py-1.5 rounded-full bg-[#2abcd4]/20 text-[#0c264d]">
                  Strategy 06
                </span>
                <p className="text-xs text-slate-700 leading-relaxed">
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
            className="bg-[#ffd166] hover:bg-[#0c264d] text-[#0c264d] hover:text-white font-normal py-3 px-6 rounded-lg transition-colors duration-200 flex items-center gap-2 whitespace-nowrap shrink-0 shadow-sm"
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
              className="list-none text-xs space-y-3 text-slate-600 leading-relaxed p-0 m-0"
              style={{ textIndent: 0 }}
            >
              <li>
                Barkley, R. A., & Murphy, K. R. (2006). <i>Attention-Deficit Hyperactivity Disorder: A Clinical Workbook</i> (3rd ed.). Guilford Press.
              </li>
              <li>
                Biederman, J., et al. (2012). Adult outcome of attention-deficit/hyperactivity disorder: A controlled 16-year follow-up study. <i>Journal of Clinical Psychiatry</i>.
              </li>
              <li>
                Dawson, P., & Guare, R. (2009). <i>Smart but Scattered: The Revolutionary "Executive Skills" Approach to Helping Kids Reach Their Potential</i>. Guilford Press.
              </li>
              <li>
                Ramsay, J. R., & Rostain, A. L. (2015). <i>The Adult ADHD Tool Kit: Using CBT to Facilitate Coping Inside and Out</i>. Routledge.
              </li>
              <li>
                Ratey, N. (2008). <i>The Disorganized Mind: Coaching Your ADHD Brain to Take Control of Your Time, Tasks, and Talents</i>. St. Martin's Press.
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
        ========================================== */}
        <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
          <p className="text-xs uppercase tracking-wider text-[#0c264d] font-bold text-center mb-1">
            Connection & Support
          </p>
          <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
            Relationships and Social Life
          </h2>

          <ImageWithFallback
            src="/images/adhd/adhd-living-relationships-heart-connections.webp"
            alt="Relationships and social life with ADHD"
            className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#ffd166]"
          />

          {/* 2-Column Swiss Hairline Split Sheet */}
          <div className="max-w-5xl mx-auto bg-white rounded-xl border border-[#0c264d]/15 shadow-sm overflow-hidden">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-[#0c264d]/15">
              <div className="bg-white p-6 space-y-4">
                <div className="pb-3 border-b border-[#0c264d]/10 space-y-2.5">
                  <span className="inline-block text-xs uppercase tracking-wider font-bold px-4 py-1.5 rounded-full bg-[#0c264d] text-[#ffd166]">
                    01 · Partnership
                  </span>
                  <h3 className="text-[#0c264d] font-bold text-lg">
                    Romantic Relationships
                  </h3>
                </div>
                <p className="text-sm text-slate-700 leading-relaxed">
                  Navigating romantic relationships with ADHD can present unique challenges. ADHD symptoms can affect relationship satisfaction, with partners of individuals with ADHD reporting higher levels of relationship distress. However, many couples successfully navigate these challenges with awareness, communication, and targeted strategies:
                </p>
                <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed">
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
                    <strong>Division of labor:</strong> Play to each partner's strengths in household tasks
                  </li>
                  <li>
                    <strong>Couples therapy:</strong> Consider working with a therapist who understands ADHD
                  </li>
                </ul>
              </div>

              <div className="bg-white p-6 space-y-4">
                <div className="pb-3 border-b border-[#0c264d]/10 space-y-2.5">
                  <span className="inline-block text-xs uppercase tracking-wider font-bold px-4 py-1.5 rounded-full bg-[#ffd166] text-[#0c264d]">
                    02 · Social Bonds
                  </span>
                  <h3 className="text-[#0c264d] font-bold text-lg">
                    Friendships
                  </h3>
                </div>
                <p className="text-sm text-slate-700 leading-relaxed">
                  Social relationships can be challenging due to difficulties with social cues, impulsivity, and maintaining contact. Research shows that individuals with ADHD often experience social rejection and have fewer close friendships.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup> Strategies include:
                </p>
                <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed">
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

          <p className="mb-8 text-sm text-slate-700 leading-relaxed text-center max-w-3xl mx-auto">
            Parents with ADHD face unique challenges and bring unique strengths to parenting. Research shows that parental ADHD symptoms are associated with differences in parenting behaviors, including more harsh and lax parenting and slightly less positive parenting.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup> However, these associations are relatively small, and many parents with ADHD successfully raise healthy, well-adjusted children with the right strategies and support.
          </p>

          <div className="max-w-5xl mx-auto space-y-4">
            <h3 className="text-[#0c264d] font-bold text-lg text-center">
              Effective Parenting Strategies
            </h3>

            {/* 6-Cell Parenting Strategies Hairline Ledger */}
            <div className="bg-white rounded-xl border border-[#0c264d]/15 shadow-sm overflow-hidden">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-[#0c264d]/15">
                <div className="bg-white p-5 space-y-2.5">
                  <span className="inline-block text-xs uppercase tracking-wider font-bold px-4 py-1.5 rounded-full bg-[#0c264d] text-[#ffd166]">
                    Strategy 01
                  </span>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    Use visual schedules for the family
                  </p>
                </div>

                <div className="bg-white p-5 space-y-2.5">
                  <span className="inline-block text-xs uppercase tracking-wider font-bold px-4 py-1.5 rounded-full bg-[#ffd166] text-[#0c264d]">
                    Strategy 02
                  </span>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    Build in flexibility & self-compassion
                  </p>
                </div>

                <div className="bg-white p-5 space-y-2.5">
                  <span className="inline-block text-xs uppercase tracking-wider font-bold px-4 py-1.5 rounded-full bg-[#0c264d] text-[#ffd166]">
                    Strategy 03
                  </span>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    Partner with other supportive adults
                  </p>
                </div>

                <div className="bg-white p-5 space-y-2.5">
                  <span className="inline-block text-xs uppercase tracking-wider font-bold px-4 py-1.5 rounded-full bg-[#ffd166] text-[#0c264d]">
                    Strategy 04
                  </span>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    Model self-advocacy for children
                  </p>
                </div>

                <div className="bg-white p-5 space-y-2.5">
                  <span className="inline-block text-xs uppercase tracking-wider font-bold px-4 py-1.5 rounded-full bg-[#0c264d] text-[#ffd166]">
                    Strategy 05
                  </span>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    Bring creativity & energy to play
                  </p>
                </div>

                <div className="bg-white p-5 space-y-2.5">
                  <span className="inline-block text-xs uppercase tracking-wider font-bold px-4 py-1.5 rounded-full bg-[#ffd166] text-[#0c264d]">
                    Strategy 06
                  </span>
                  <p className="text-xs text-slate-700 leading-relaxed">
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
            className="bg-[#ffd166] hover:bg-[#0c264d] text-[#0c264d] hover:text-white font-normal py-3 px-6 rounded-lg transition-colors duration-200 flex items-center gap-2 whitespace-nowrap shrink-0 shadow-sm"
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
              Cited Studies & Statistics
            </h4>
            <div
              className="text-xs space-y-3 text-slate-600 leading-relaxed"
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
              className="list-none text-xs space-y-3 text-slate-600 leading-relaxed p-0 m-0"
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
                Ramsay, J. R., & Rostain, A. L. (2015). <i>The Adult ADHD Tool Kit: Using CBT to Facilitate Coping Inside and Out</i>. Routledge.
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
        ========================================== */}
        <section className="bg-[#0A9DC4]/15 border-2 border-[#0A9DC4] rounded-xl p-6 shadow-sm flow-root">
          <p className="text-xs uppercase tracking-wider text-[#0c264d] font-bold text-center mb-1">
            Work & Learning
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
            <div className="text-center max-w-3xl mx-auto space-y-2">
              <h3 className="text-[#0c264d] font-bold text-xl">
                Choosing Career Paths
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed">
                ADHD can significantly impact occupational functioning and career success. However, choosing careers that align with ADHD strengths and interests can lead to high levels of success and satisfaction. Consider careers that:
              </p>
            </div>

            {/* 6-Cell Career Alignment Hairline Ledger */}
            <div className="bg-white rounded-xl border border-[#0c264d]/15 shadow-sm overflow-hidden">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-[#0c264d]/15">
                <div className="bg-white p-5 space-y-2.5">
                  <span className="inline-block text-xs uppercase tracking-wider font-bold px-4 py-1.5 rounded-full bg-[#0c264d] text-white">
                    Fit 01 · Novelty
                  </span>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    Provide variety and novelty rather than repetitive tasks
                  </p>
                </div>

                <div className="bg-white p-5 space-y-2.5">
                  <span className="inline-block text-xs uppercase tracking-wider font-bold px-4 py-1.5 rounded-full bg-[#0A9DC4] text-white">
                    Fit 02 · Movement
                  </span>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    Allow movement and hands-on work
                  </p>
                </div>

                <div className="bg-white p-5 space-y-2.5">
                  <span className="inline-block text-xs uppercase tracking-wider font-bold px-4 py-1.5 rounded-full bg-[#0A9DC4]/15 text-[#0c264d]">
                    Fit 03 · Creativity
                  </span>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    Engage creative abilities (art, design, writing, music)
                  </p>
                </div>

                <div className="bg-white p-5 space-y-2.5">
                  <span className="inline-block text-xs uppercase tracking-wider font-bold px-4 py-1.5 rounded-full bg-[#0A9DC4]/15 text-[#0c264d]">
                    Fit 04 · Fast Pace
                  </span>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    Offer high-stimulation environments (emergency services, journalism)
                  </p>
                </div>

                <div className="bg-white p-5 space-y-2.5">
                  <span className="inline-block text-xs uppercase tracking-wider font-bold px-4 py-1.5 rounded-full bg-[#0c264d] text-white">
                    Fit 05 · Autonomy
                  </span>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    Support entrepreneurship (with strong support systems in place)
                  </p>
                </div>

                <div className="bg-white p-5 space-y-2.5">
                  <span className="inline-block text-xs uppercase tracking-wider font-bold px-4 py-1.5 rounded-full bg-[#0A9DC4] text-white">
                    Fit 06 · Structure
                  </span>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    Provide clear deadlines and external accountability
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ==========================================
            SECTION 2: WORKPLACE STRATEGIES (Navy #0c264d + Dark Cyan #0A9DC4)
        ========================================== */}
        <section className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root">
          <h2 className="text-[#0c264d] font-bold mb-4 text-2xl text-center">
            Workplace Strategies
          </h2>

          <p className="mb-8 text-sm text-slate-700 leading-relaxed text-center max-w-3xl mx-auto">
            Adults with ADHD often experience workplace difficulties including problems with time management, organization, and interpersonal relationships. However, targeted strategies and accommodations can significantly improve functioning:
          </p>

          {/* 6-Cell Workplace Strategies Hairline Ledger */}
          <div className="max-w-5xl mx-auto bg-white rounded-xl border border-[#0c264d]/15 shadow-sm overflow-hidden">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-[#0c264d]/15">
              <div className="bg-white p-5 space-y-2.5">
                <span className="inline-block text-xs uppercase tracking-wider font-bold px-4 py-1.5 rounded-full bg-[#0c264d] text-white">
                  01 · Accommodations
                </span>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Request reasonable accommodations through HR if needed
                </p>
              </div>

              <div className="bg-white p-5 space-y-2.5">
                <span className="inline-block text-xs uppercase tracking-wider font-bold px-4 py-1.5 rounded-full bg-[#0A9DC4] text-white">
                  02 · Time Systems
                </span>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Use productivity techniques (Pomodoro, time blocking)
                </p>
              </div>

              <div className="bg-white p-5 space-y-2.5">
                <span className="inline-block text-xs uppercase tracking-wider font-bold px-4 py-1.5 rounded-full bg-[#0A9DC4]/15 text-[#0c264d]">
                  03 · Environment
                </span>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Create an environment that minimizes distractions
                </p>
              </div>

              <div className="bg-white p-5 space-y-2.5">
                <span className="inline-block text-xs uppercase tracking-wider font-bold px-4 py-1.5 rounded-full bg-[#0c264d] text-white">
                  04 · Accountability
                </span>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Build in accountability through regular check-ins
                </p>
              </div>

              <div className="bg-white p-5 space-y-2.5">
                <span className="inline-block text-xs uppercase tracking-wider font-bold px-4 py-1.5 rounded-full bg-[#0A9DC4] text-white">
                  05 · Delegation
                </span>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Play to your strengths and delegate or outsource weaker areas
                </p>
              </div>

              <div className="bg-white p-5 space-y-2.5">
                <span className="inline-block text-xs uppercase tracking-wider font-bold px-4 py-1.5 rounded-full bg-[#0A9DC4]/15 text-[#0c264d]">
                  06 · Disclosure
                </span>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Consider disclosing ADHD to access formal supports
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
            className="bg-[#ffd166] hover:bg-[#0c264d] text-[#0c264d] hover:text-white font-normal py-3 px-6 rounded-lg transition-colors duration-200 flex items-center gap-2 whitespace-nowrap shrink-0 shadow-sm"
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
              className="list-none text-xs space-y-3 text-slate-600 leading-relaxed p-0 m-0"
              style={{ textIndent: 0 }}
            >
              <li>
                Barkley, R. A. (2015). <i>Attention-Deficit Hyperactivity Disorder: A Handbook for Diagnosis and Treatment</i> (4th ed.). Guilford Press.
              </li>
              <li>
                Biederman, J., et al. (2005). Functional impairments in adults with self-reports of diagnosed ADHD: A controlled study of 1001 adults in the community. <i>The Journal of Clinical Psychiatry</i>.
              </li>
              <li>
                DuPaul, G. J., & Stoner, G. (2014). <i>ADHD in the Schools: Assessment and Intervention Strategies</i> (3rd ed.). Guilford Press.
              </li>
              <li>
                Nadeau, K. G. (2005). Career choices and workplace challenges for individuals with ADHD. <i>Journal of Clinical Psychology</i>.
              </li>
              <li>
                Ramsay, J. R., & Rostain, A. L. (2015). <i>The Adult ADHD Tool Kit: Using CBT to Facilitate Coping Inside and Out</i>. Routledge.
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
        ========================================== */}
        <section className="bg-[#576d8e]/20 border-2 border-[#576d8e] rounded-xl p-6 shadow-sm flow-root">
          <p className="text-xs uppercase tracking-wider text-[#0c264d] font-bold text-center mb-1">
            Wellbeing & Advocacy
          </p>
          <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
            Managing Stigma and Mental Health
          </h2>

          <ImageWithFallback
            src="/images/adhd/adhd-living-stigma-four-faces.webp"
            alt="Managing stigma and advocating for ADHD awareness"
            className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#576d8e]"
          />

          <p className="mb-8 text-sm text-slate-700 leading-relaxed text-center max-w-3xl mx-auto">
            Stigma surrounding ADHD remains a significant barrier to diagnosis, treatment, and self-acceptance. Public misconceptions about ADHD are common and can lead to internalized shame and reluctance to seek help.
          </p>

          {/* 2-Column Swiss Hairline Split Sheet */}
          <div className="max-w-5xl mx-auto bg-white rounded-xl border border-[#0c264d]/15 shadow-sm overflow-hidden">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-[#0c264d]/15">
              <div className="bg-white p-6 space-y-4">
                <div className="pb-3 border-b border-[#0c264d]/10 space-y-2.5">
                  <span className="inline-block text-xs uppercase tracking-wider font-bold px-4 py-1.5 rounded-full bg-[#0c264d] text-white">
                    01 · Misconceptions
                  </span>
                  <h3 className="text-[#0c264d] font-bold text-lg">
                    Common Myths
                  </h3>
                </div>
                <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2.5 leading-relaxed">
                  <li>
                    "ADHD isn't real" — ADHD is a well-researched neurological condition with extensive scientific support
                  </li>
                  <li>
                    "ADHD is just laziness" — ADHD involves genuine neurobiological differences affecting executive function
                  </li>
                  <li>
                    "Only children have ADHD" — ADHD is a lifelong condition affecting millions of adults
                  </li>
                  <li>
                    "Medications are dangerous" — Properly prescribed ADHD medication is safe and effective
                  </li>
                  <li>
                    "People with ADHD just need to try harder" — Effort alone cannot overcome neurobiological differences
                  </li>
                </ul>
              </div>

              <div className="bg-white p-6 space-y-4">
                <div className="pb-3 border-b border-[#0c264d]/10 space-y-2.5">
                  <span className="inline-block text-xs uppercase tracking-wider font-bold px-4 py-1.5 rounded-full bg-[#576d8e] text-white">
                    02 · Empowerment
                  </span>
                  <h3 className="text-[#0c264d] font-bold text-lg">
                    Self-Advocacy
                  </h3>
                </div>
                <p className="text-sm text-slate-700 leading-relaxed">
                  Effective self-advocacy is crucial for accessing appropriate supports and accommodations.
                </p>
                <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2.5 leading-relaxed">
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
        ========================================== */}
        <section className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root">
          <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
            Co-occurring Conditions & Building Self-Esteem
          </h2>

          <ImageWithFallback
            src="/images/adhd/adhd-living-stigma-self-esteem.webp"
            alt="Building self-esteem with ADHD"
            className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#0c264d]"
          />

          <div className="max-w-5xl mx-auto space-y-5">
            {/* Co-occurring Conditions + Typographic Stat Ribbon */}
            <div className="bg-white rounded-xl border border-[#0c264d]/15 shadow-sm overflow-hidden">
              <div className="p-6 space-y-3 border-b border-[#0c264d]/15">
                <span className="inline-block text-xs uppercase tracking-wider font-bold px-4 py-1.5 rounded-full bg-[#0c264d] text-white">
                  01 · Clinical Overlap
                </span>
                <h3 className="text-[#0c264d] font-bold text-lg">
                  Co-occurring Conditions
                </h3>
                <p className="text-sm text-slate-700 leading-relaxed">
                  ADHD frequently co-occurs with other mental health conditions, with research showing that approximately two-thirds of individuals with ADHD have at least one comorbid psychiatric disorder:<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup>
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-px bg-[#0c264d]/15">
                <div className="bg-white p-4 text-center">
                  <div className="text-xl font-bold text-[#0c264d]">25–40%</div>
                  <div className="text-[11px] uppercase tracking-wider font-bold text-[#576d8e] mt-1">
                    Anxiety
                  </div>
                </div>
                <div className="bg-[#576d8e]/10 p-4 text-center">
                  <div className="text-xl font-bold text-[#0c264d]">18–30%</div>
                  <div className="text-[11px] uppercase tracking-wider font-bold text-[#576d8e] mt-1">
                    Depression
                  </div>
                </div>
                <div className="bg-white p-4 text-center">
                  <div className="text-xl font-bold text-[#0c264d]">15–20%</div>
                  <div className="text-[11px] uppercase tracking-wider font-bold text-[#576d8e] mt-1">
                    Substance Use
                  </div>
                </div>
                <div className="bg-[#576d8e]/10 p-4 text-center">
                  <div className="text-xl font-bold text-[#0c264d]">25–55%</div>
                  <div className="text-[11px] uppercase tracking-wider font-bold text-[#576d8e] mt-1">
                    Sleep Disorders
                  </div>
                </div>
                <div className="bg-white p-4 text-center col-span-2 sm:col-span-2 lg:col-span-1">
                  <div className="text-xl font-bold text-[#0c264d]">Common</div>
                  <div className="text-[11px] uppercase tracking-wider font-bold text-[#576d8e] mt-1">
                    Emotional Dysregulation
                  </div>
                </div>
              </div>
            </div>

            {/* Building Self-Esteem Sheet */}
            <div className="bg-white rounded-xl p-6 border border-[#0c264d]/15 shadow-sm space-y-4">
              <div className="pb-3 border-b border-[#0c264d]/10 space-y-2.5">
                <span className="inline-block text-xs uppercase tracking-wider font-bold px-4 py-1.5 rounded-full bg-[#576d8e] text-white">
                  02 · Self-Compassion
                </span>
                <h3 className="text-[#0c264d] font-bold text-lg">
                  Building Self-Esteem
                </h3>
              </div>
              <p className="text-sm text-slate-700 leading-relaxed">
                Growing up with ADHD often involves repeated experiences of failure, criticism, and negative feedback, which can significantly impact self-esteem. Cognitive strategies can help manage ADHD-related challenges:
              </p>
              <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed">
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
        </section>

        {/* BOTTOM BACK BUTTON */}
        <div className="mt-8 mb-12 flex justify-end w-full clear-both">
          <button
            type="button"
            onClick={() => setCurrentArticle?.('adhd')}
            className="bg-[#ffd166] hover:bg-[#0c264d] text-[#0c264d] hover:text-white font-normal py-3 px-6 rounded-lg transition-colors duration-200 flex items-center gap-2 whitespace-nowrap shrink-0 shadow-sm"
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
              Cited Studies & Statistics
            </h4>
            <div
              className="text-xs space-y-3 text-slate-600 leading-relaxed"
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
              className="list-none text-xs space-y-3 text-slate-600 leading-relaxed p-0 m-0"
              style={{ textIndent: 0 }}
            >
              <li>
                Barkley, R. A. (2015). <i>Attention-Deficit Hyperactivity Disorder: A Handbook for Diagnosis and Treatment</i> (4th ed.). Guilford Press.
              </li>
              <li>
                Hinshaw, S. P. (2018). Attention deficit hyperactivity disorder (ADHD): Controversy, developmental mechanisms, and multiple levels of analysis. <i>Annual Review of Clinical Psychology</i>.
              </li>
              <li>
                Ramsay, J. R., & Rostain, A. L. (2008). <i>Cognitive-Behavioral Therapy for Adult ADHD: An Integrative Psychosocial and Medical Approach</i>. Routledge.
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
        ========================================== */}
        <section className="bg-[#2abcd4]/20 border-2 border-[#2abcd4] rounded-xl p-6 shadow-sm flow-root">
          <p className="text-xs uppercase tracking-wider text-[#0c264d] font-bold text-center mb-1">
            Belonging & Identity
          </p>
          <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
            Community and Future
          </h2>

          <ImageWithFallback
            src="/images/adhd/adhd-living-community-hands.webp"
            alt="Community support and connection - hands together"
            className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#2abcd4]"
          />

          {/* 2-Column Swiss Hairline Split Sheet */}
          <div className="max-w-5xl mx-auto bg-white rounded-xl border border-[#0c264d]/15 shadow-sm overflow-hidden">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-[#0c264d]/15">
              <div className="bg-white p-6 space-y-4">
                <div className="pb-3 border-b border-[#0c264d]/10 space-y-2.5">
                  <span className="inline-block text-xs uppercase tracking-wider font-bold px-4 py-1.5 rounded-full bg-[#2abcd4]/20 text-[#0c264d]">
                    01 · Connection
                  </span>
                  <h3 className="text-[#0c264d] font-bold text-lg">
                    Finding Community and Support
                  </h3>
                </div>
                <p className="text-sm text-slate-700 leading-relaxed">
                  Connecting with others who understand ADHD can be invaluable for reducing isolation, gaining practical strategies, and building self-acceptance. Social support is associated with better outcomes and quality of life.
                </p>
                <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed">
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

              <div className="bg-white p-6 space-y-4">
                <div className="pb-3 border-b border-[#0c264d]/10 space-y-2.5">
                  <span className="inline-block text-xs uppercase tracking-wider font-bold px-4 py-1.5 rounded-full bg-[#ffd166] text-[#0c264d]">
                    02 · Perspective
                  </span>
                  <h3 className="text-[#0c264d] font-bold text-lg">
                    Celebrating Neurodiversity
                  </h3>
                </div>
                <p className="text-sm text-slate-700 leading-relaxed">
                  Many individuals embrace the neurodiversity paradigm, which views ADHD as a natural variation in human neurology rather than purely a disorder or deficit. This perspective honors both challenges and strengths while advocating for acceptance, accommodation, and celebrating diverse ways of thinking.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ==========================================
            SECTION 2: LOOKING FORWARD (Gold #ffd166 + Cyan #2abcd4)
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

          <div className="max-w-5xl mx-auto bg-white rounded-xl p-6 border border-[#0c264d]/15 shadow-sm space-y-5">
            <span className="inline-block text-xs uppercase tracking-wider font-bold px-4 py-1.5 rounded-full bg-[#2abcd4]/20 text-[#0c264d]">
              The Journey Ahead
            </span>

            <div className="space-y-4">
              <p className="text-sm text-slate-700 leading-relaxed">
                Living with ADHD is a journey of self-discovery, learning, and growth. As understanding of your own ADHD deepens and you develop systems that work for you, life often becomes more manageable and fulfilling. Many people with ADHD report that while they wouldn't necessarily choose to have ADHD, they also wouldn't want to give up the unique perspective and strengths it brings.
              </p>
              <p className="text-sm text-slate-700 leading-relaxed">
                Remember that you are not alone. Millions of people live successful, meaningful lives with ADHD. With the right support, strategies, and self-understanding, you can build a life that works for your unique brain.
              </p>
            </div>

            {/* Inset Remember Plate */}
            <div className="bg-[#f4f4f4] rounded-xl p-5 space-y-2.5">
              <span className="inline-block text-xs uppercase tracking-wider font-bold px-4 py-1.5 rounded-full bg-[#ffd166] text-[#0c264d]">
                Remember
              </span>
              <p className="text-sm text-[#0c264d] leading-relaxed">
                Living well with ADHD looks different for everyone. Be patient with yourself as you discover what works for you, and don't hesitate to seek support from healthcare providers, coaches, therapists, and community when you need it.
              </p>
            </div>
          </div>
        </section>

        {/* BOTTOM BACK BUTTON */}
        <div className="mt-8 mb-12 flex justify-end w-full clear-both">
          <button
            type="button"
            onClick={() => setCurrentArticle?.('adhd')}
            className="bg-[#ffd166] hover:bg-[#0c264d] text-[#0c264d] hover:text-white font-normal py-3 px-6 rounded-lg transition-colors duration-200 flex items-center gap-2 whitespace-nowrap shrink-0 shadow-sm"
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
              className="list-none text-xs space-y-3 text-slate-600 leading-relaxed p-0 m-0"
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
                Hallowell, E. M., & Ratey, J. J. (2011). <i>Driven to Distraction: Recognizing and Coping with Attention Deficit Disorder</i> (Rev. ed.). Anchor Books.
              </li>
            </ul>
          </div>
        </div>
      </div>
    );
  }

  return (
    <article className="max-w-full w-full min-w-0 font-spartan text-[#0c264d]">
      {/* HEADER */}
      <div className="pb-6 border-b-4 border-[#0c264d] mb-10 mt-6 flex flex-col md:flex-row md:items-start justify-between gap-6">
        <h1 className="text-3xl font-normal text-[#0c264d]">
          Living with ADHD
        </h1>

        <button
          type="button"
          onClick={() => setCurrentArticle?.('adhd')}
          className="bg-[#ffd166] hover:bg-[#0c264d] text-[#0c264d] hover:text-white font-normal py-3 px-6 rounded-lg transition-colors duration-200 flex items-center gap-2 whitespace-nowrap shrink-0 shadow-sm self-start"
        >
          <span className="text-xl">←</span>
          All About ADHD
        </button>
      </div>

      {/* TAB NAVIGATION */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 mb-10">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => handleTabChange(tab.id)}
            className={`px-4 py-3 rounded-lg text-sm transition-colors font-normal shadow-sm ${
              activeTab === tab.id
                ? 'bg-[#0A9DC4] text-white shadow-md'
                : 'bg-[#ffd166] text-[#0c264d] hover:bg-[#0c264d] hover:text-white'
            }`}
          >
            {tab.label}
          </button>
        ))}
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