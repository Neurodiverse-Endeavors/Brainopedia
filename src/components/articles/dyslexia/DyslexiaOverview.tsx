import { useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  BookOpen,
  Box,
  Brain,
  Calculator,
  CheckCircle2,
  Compass,
  Edit3,
  Feather,
  Heart,
  HelpCircle,
  Layers,
  Lightbulb,
  MessageCircle,
  PenTool,
  RefreshCw,
  Search,
  Shield,
  Sparkles,
  Target,
  Volume2,
  Zap,
} from 'lucide-react';
import { ImageWithFallback } from '../../figma/ImageWithFallback';

interface DyslexiaOverviewProps {
  setCurrentArticle?: (article: string) => void;
  initialTab?: string;
}

export function DyslexiaOverview({
  setCurrentArticle,
  initialTab,
}: DyslexiaOverviewProps) {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeTab = searchParams.get('tab') || initialTab || 'what-is';

  const handleTabChange = (newTab: string) => {
    setSearchParams({ tab: newTab }, { replace: true });
  };

  useEffect(() => {
    if (initialTab) {
      setSearchParams({ tab: initialTab }, { replace: true });
    }
  }, [initialTab, setSearchParams]);

  const tabs = [
    { id: 'what-is', label: 'What is Dyslexia' },
    { id: 'brain', label: 'The Reading Brain' },
    { id: 'strengths', label: 'Strengths & Future' },
  ];

  function WhatIsContent() {
    return (
      <div className="space-y-8 animate-fadeIn">
        {/* ==========================================
            SECTION 1: WHAT IS DYSLEXIA? (Navy #0c264d + Cyan #2abcd4)
            Treatment: Centered Looping Video + Icon-Free 3D Left-Accent-Stripe Cards
        ========================================== */}
        <section className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root">
          <p className="text-xs uppercase tracking-wider text-[#0c264d] font-bold text-center mb-1">
            Foundations &amp; Definition
          </p>
          <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
            What is Dyslexia?
          </h2>

          {/* Centered w-96 Looping MP4/WebP Video Pattern */}
          <div className="mx-auto w-96 max-w-full mb-6">
            <video
              autoPlay
              loop
              muted
              playsInline
              poster="/images/dyslexia/dyslexia-overview-intro.webp"
              className="w-full h-auto rounded-lg shadow-sm border border-[#0c264d] bg-white"
              aria-label="word salad with dyslexia in the middle"
            >
              <source
                src="/images/dyslexia/dyslexia-overview-intro.mp4"
                type="video/mp4"
              />
              <ImageWithFallback
                src="/images/dyslexia/dyslexia-overview-intro.webp"
                alt="word salad with dyslexia in the middle"
                className="block mx-auto w-96 max-w-full h-auto rounded-lg shadow-sm border border-[#0c264d]"
              />
            </video>
          </div>

          <div className="max-w-5xl mx-auto space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* 3D Accent Card 1 */}
              <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]" />
                <div className="pl-2">
                  <h3 className="text-[#0c264d] font-bold text-base mb-1.5 border-b border-gray-100 pb-1">
                    Neurobiological Profile
                  </h3>
                  <p className="text-sm text-slate-700 leading-relaxed text-left">
                    Dyslexia is a specific learning disorder that primarily affects reading and language processing. It is neurobiological in origin and characterized by difficulties with accurate and/or fluent word recognition, poor spelling, and decoding abilities. These difficulties typically result from a deficit in the phonological component of language that is often unexpected in relation to other cognitive abilities.
                  </p>
                </div>
              </div>

              {/* 3D Accent Card 2 */}
              <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]" />
                <div className="pl-2">
                  <h3 className="text-[#0c264d] font-bold text-base mb-1.5 border-b border-gray-100 pb-1">
                    Intelligence &amp; Potential
                  </h3>
                  <p className="text-sm text-slate-700 leading-relaxed text-left">
                    Importantly, dyslexia is not a reflection of low intelligence or lack of effort. Many individuals with dyslexia have average or above-average intelligence and can be highly successful when provided with appropriate support and accommodations.
                  </p>
                </div>
              </div>
            </div>

            {/* Standalone IDA Definition 3D Card */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
              <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]" />
              <div className="pl-2 space-y-2">
                <h3 className="text-[#0c264d] font-bold text-xs uppercase tracking-wider border-b border-gray-100 pb-1.5">
                  The IDA Definition
                </h3>
                <p className="italic text-slate-700 text-sm leading-relaxed text-left">
                  &ldquo;Dyslexia is a specific learning disability that is neurobiological in origin. It is characterized by difficulties with accurate and/or fluent word recognition and by poor spelling and decoding abilities. These difficulties typically result from a deficit in the phonological component of language that is often unexpected in relation to other cognitive abilities and the provision of effective classroom instruction.&rdquo;
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ==========================================
            SECTION 2: KEY CHARACTERISTICS (Cyan #2abcd4 + Navy #0c264d)
            Treatment: 2-Column Feature Grid with Smaller Double-Ring Badges (Standard & Inverted Twin)
        ========================================== */}
        <section className="bg-[#2abcd4]/20 border-2 border-[#2abcd4] rounded-xl p-6 shadow-sm flow-root">
          <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
            Key Characteristics
          </h2>

          <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Characteristic 1: Standard Double-Ring (Navy + Cyan Ring) */}
            <div className="flex items-start gap-4 p-5 bg-white rounded-xl border border-[#0c264d]/20 shadow-sm relative overflow-hidden">
              <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]" />
              <div className="w-10 h-10 rounded-full bg-[#0c264d] text-[#2abcd4] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#2abcd4] mt-0.5">
                <Volume2
                  className="w-5 h-5 text-[#2abcd4]"
                  color="#2abcd4"
                  strokeWidth={2.25}
                />
              </div>
              <div className="pr-2 flex-1">
                <h3 className="font-bold text-[#0c264d] mb-1 text-base">
                  Phonological Processing
                </h3>
                <p className="text-sm text-slate-700 leading-relaxed text-left">
                  Trouble with the sound structure of language.
                </p>
              </div>
            </div>

            {/* Characteristic 2: Inverted Twin Double-Ring (Cyan + Navy Ring) */}
            <div className="flex items-start gap-4 p-5 bg-white rounded-xl border border-[#0c264d]/20 shadow-sm relative overflow-hidden">
              <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]" />
              <div className="w-10 h-10 rounded-full bg-[#2abcd4] text-[#0c264d] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0c264d] mt-0.5">
                <Search
                  className="w-5 h-5 text-[#0c264d]"
                  color="#0c264d"
                  strokeWidth={2.25}
                />
              </div>
              <div className="pr-2 flex-1">
                <h3 className="font-bold text-[#0c264d] mb-1 text-base">
                  Word Decoding
                </h3>
                <p className="text-sm text-slate-700 leading-relaxed text-left">
                  Difficulty sounding out written words.
                </p>
              </div>
            </div>

            {/* Characteristic 3: Inverted Twin Double-Ring (Cyan + Navy Ring) */}
            <div className="flex items-start gap-4 p-5 bg-white rounded-xl border border-[#0c264d]/20 shadow-sm relative overflow-hidden">
              <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]" />
              <div className="w-10 h-10 rounded-full bg-[#2abcd4] text-[#0c264d] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0c264d] mt-0.5">
                <BookOpen
                  className="w-5 h-5 text-[#0c264d]"
                  color="#0c264d"
                  strokeWidth={2.25}
                />
              </div>
              <div className="pr-2 flex-1">
                <h3 className="font-bold text-[#0c264d] mb-1 text-base">
                  Reading Fluency
                </h3>
                <p className="text-sm text-slate-700 leading-relaxed text-left">
                  Slow, effortful reading even of familiar text.
                </p>
              </div>
            </div>

            {/* Characteristic 4: Standard Double-Ring (Navy + Cyan Ring) */}
            <div className="flex items-start gap-4 p-5 bg-white rounded-xl border border-[#0c264d]/20 shadow-sm relative overflow-hidden">
              <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]" />
              <div className="w-10 h-10 rounded-full bg-[#0c264d] text-[#2abcd4] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#2abcd4] mt-0.5">
                <PenTool
                  className="w-5 h-5 text-[#2abcd4]"
                  color="#2abcd4"
                  strokeWidth={2.25}
                />
              </div>
              <div className="pr-2 flex-1">
                <h3 className="font-bold text-[#0c264d] mb-1 text-base">
                  Spelling Difficulties
                </h3>
                <p className="text-sm text-slate-700 leading-relaxed text-left">
                  Persistent spelling errors despite instruction.
                </p>
              </div>
            </div>

            {/* Characteristic 5: Standard Double-Ring (Navy + Cyan Ring) */}
            <div className="flex items-start gap-4 p-5 bg-white rounded-xl border border-[#0c264d]/20 shadow-sm relative overflow-hidden">
              <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]" />
              <div className="w-10 h-10 rounded-full bg-[#0c264d] text-[#2abcd4] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#2abcd4] mt-0.5">
                <Brain
                  className="w-5 h-5 text-[#2abcd4]"
                  color="#2abcd4"
                  strokeWidth={2.25}
                />
              </div>
              <div className="pr-2 flex-1">
                <h3 className="font-bold text-[#0c264d] mb-1 text-base">
                  Neurobiological Basis
                </h3>
                <p className="text-sm text-slate-700 leading-relaxed text-left">
                  Differences in brain structure/function related to reading.
                </p>
              </div>
            </div>

            {/* Characteristic 6: Inverted Twin Double-Ring (Cyan + Navy Ring) */}
            <div className="flex items-start gap-4 p-5 bg-white rounded-xl border border-[#0c264d]/20 shadow-sm relative overflow-hidden">
              <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]" />
              <div className="w-10 h-10 rounded-full bg-[#2abcd4] text-[#0c264d] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0c264d] mt-0.5">
                <HelpCircle
                  className="w-5 h-5 text-[#0c264d]"
                  color="#0c264d"
                  strokeWidth={2.25}
                />
              </div>
              <div className="pr-2 flex-1">
                <h3 className="font-bold text-[#0c264d] mb-1 text-base">
                  Unexpected Difficulty
                </h3>
                <p className="text-sm text-slate-700 leading-relaxed text-left">
                  Challenges not explained by intelligence or instruction.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ==========================================
            PRESERVED FULL-WIDTH KEY POINTS INFOGRAPHIC (UNCHANGED)
        ========================================== */}
        <section className="clear-both">
          <h2 className="text-[#0c264d] font-bold mb-4 text-xl flex items-center justify-center gap-2">
            Key Points
          </h2>

          <ImageWithFallback
            src="/images/dyslexia/dyslexia-overview-What-IsTAB-lg-circle.webp"
            alt="Key Points to be made about Dyslexia"
            className="w-full max-w-full h-auto rounded-md border border-gray-300 block mx-auto mb-2 shadow-sm"
          />
        </section>

        {/* ==========================================
            SECTION 3: PREVALENCE, SPECTRUM & INFOBOX (Navy #0c264d + Cyan #2abcd4)
            Treatment: Icon-Free 3D Cards + Preserved "Dyslexia by the Numbers" Infobox
        ========================================== */}
        <section className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root clear-both">
          <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
            How Common is Dyslexia?
          </h2>

          <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-7 space-y-4">
              {/* 3D Accent Card: Global Prevalence */}
              <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]" />
                <div className="pl-2 space-y-3">
                  <h3 className="text-[#0c264d] font-bold text-base border-b border-gray-100 pb-1">
                    Global Prevalence &amp; Identification
                  </h3>
                  <p className="text-sm text-slate-700 leading-relaxed text-left">
                    Dyslexia is the most common neurocognitive disorder, representing 80% of all learning disabilities.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup> It occurs across all languages and writing systems, though its manifestation may vary depending on the language.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup>
                  </p>
                  <p className="text-sm text-slate-700 leading-relaxed text-left">
                    Historically, it was thought to be more common in males. However, recent research suggests similar rates in males and females, indicating that girls may frequently be under-identified in classroom settings.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">4</sup>
                  </p>
                </div>
              </div>

              {/* 3D Accent Card: Dyslexia as a Spectrum */}
              <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]" />
                <div className="pl-2 space-y-3">
                  <h3 className="text-[#0c264d] font-bold text-base border-b border-gray-100 pb-1">
                    Dyslexia as a Spectrum
                  </h3>
                  <p className="text-sm text-slate-700 leading-relaxed text-left">
                    Dyslexia exists on a continuum of severity, and its manifestation varies heavily among individuals. No two individuals with dyslexia are exactly alike.
                  </p>
                  <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed text-left">
                    <li>
                      <strong>Mild:</strong> Reading difficulties that respond well to intervention.
                    </li>
                    <li>
                      <strong>Moderate:</strong> More significant challenges requiring intensive, sustained intervention.
                    </li>
                    <li>
                      <strong>Severe:</strong> Persistent, substantial difficulties despite appropriate intervention.
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Preserved Dyslexia By The Numbers Infobox */}
            <div className="lg:col-span-5 w-full flex justify-center">
              <div className="bg-white rounded-md border-2 border-[#0c264d] p-6 w-full max-w-sm shadow-sm">
                <h3 className="text-center text-[#0c264d] font-bold mb-6 text-lg">
                  Dyslexia by the Numbers
                </h3>

                <div className="mb-6 pb-6 border-b-2 border-gray-200 text-center">
                  <div className="text-4xl font-bold text-[#2abcd4]">5-20%</div>
                  <div className="text-sm text-[#0c264d] mt-1">
                    of the global population has some
                    <br />
                    degree of dyslexia<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup>
                  </div>
                </div>

                <div className="mb-6 pb-6 border-b-2 border-gray-200 text-center">
                  <div className="bg-[#0c264d] text-white rounded p-4">
                    <div className="text-3xl font-bold">80%</div>
                    <div className="text-sm mt-1">
                      of all diagnosed learning disabilities are Dyslexia<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup>
                    </div>
                  </div>
                </div>

                <div>
                  <div className="text-sm text-center mb-3 text-[#0c264d] font-bold">
                    High Overlap with ADHD
                  </div>
                  <div className="flex justify-center items-center gap-3">
                    <div className="bg-[#ffd166]/20 border border-[#ffd166] rounded p-3 text-center w-full">
                      <div className="font-bold text-[#0c264d] text-xl">
                        25-40%
                      </div>
                      <div className="text-xs text-slate-700 mt-1">
                        of those with Dyslexia
                        <br />
                        also have ADHD<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ==========================================
            SECTION 4: CO-OCCURRING CONDITIONS (Cyan #2abcd4 + Navy #0c264d)
            Treatment: Wide Horizontal Feature Blocks with Flat Unringed Rounded-Square Badges
        ========================================== */}
        <section className="bg-[#2abcd4]/20 border-2 border-[#2abcd4] rounded-xl p-6 shadow-sm flow-root clear-both">
          <h2 className="text-[#0c264d] font-bold mb-3 text-2xl text-center">
            Co-occurring Conditions
          </h2>
          <p className="text-sm text-slate-700 leading-relaxed text-left max-w-3xl mx-auto mb-6">
            Dyslexia frequently co-occurs with other neurodevelopmental and mental health conditions:
          </p>

          <div className="max-w-5xl mx-auto space-y-3.5">
            {/* Condition 1: Standard Flat Navy Square */}
            <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-[#0c264d]/20 shadow-sm relative overflow-hidden">
              <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]" />
              <div className="w-10 h-10 rounded-lg bg-[#0c264d] text-[#2abcd4] flex items-center justify-center shrink-0 shadow-sm mt-0.5">
                <Zap
                  className="w-5 h-5 text-[#2abcd4]"
                  color="#2abcd4"
                  strokeWidth={2.25}
                />
              </div>
              <div className="pr-2 flex-1">
                <h3 className="text-[#0c264d] font-bold text-base mb-1">
                  ADHD
                </h3>
                <p className="text-sm text-slate-700 leading-relaxed text-left">
                  25-40% of individuals with dyslexia also have ADHD.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup>
                </p>
              </div>
            </div>

            {/* Condition 2: Inverted Flat Cyan Square */}
            <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-[#0c264d]/20 shadow-sm relative overflow-hidden">
              <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]" />
              <div className="w-10 h-10 rounded-lg bg-[#2abcd4] text-[#0c264d] border border-[#0c264d]/20 flex items-center justify-center shrink-0 shadow-sm mt-0.5">
                <Edit3
                  className="w-5 h-5 text-[#0c264d]"
                  color="#0c264d"
                  strokeWidth={2.25}
                />
              </div>
              <div className="pr-2 flex-1">
                <h3 className="text-[#0c264d] font-bold text-base mb-1">
                  Dysgraphia
                </h3>
                <p className="text-sm text-slate-700 leading-relaxed text-left">
                  Writing difficulties often co-occur with dyslexia.
                </p>
              </div>
            </div>

            {/* Condition 3: Standard Flat Navy Square */}
            <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-[#0c264d]/20 shadow-sm relative overflow-hidden">
              <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]" />
              <div className="w-10 h-10 rounded-lg bg-[#0c264d] text-[#2abcd4] flex items-center justify-center shrink-0 shadow-sm mt-0.5">
                <Calculator
                  className="w-5 h-5 text-[#2abcd4]"
                  color="#2abcd4"
                  strokeWidth={2.25}
                />
              </div>
              <div className="pr-2 flex-1">
                <h3 className="text-[#0c264d] font-bold text-base mb-1">
                  Dyscalculia
                </h3>
                <p className="text-sm text-slate-700 leading-relaxed text-left">
                  Some individuals have both reading and math learning disabilities.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup>
                </p>
              </div>
            </div>

            {/* Condition 4: Inverted Flat Cyan Square */}
            <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-[#0c264d]/20 shadow-sm relative overflow-hidden">
              <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]" />
              <div className="w-10 h-10 rounded-lg bg-[#2abcd4] text-[#0c264d] border border-[#0c264d]/20 flex items-center justify-center shrink-0 shadow-sm mt-0.5">
                <Heart
                  className="w-5 h-5 text-[#0c264d]"
                  color="#0c264d"
                  strokeWidth={2.25}
                />
              </div>
              <div className="pr-2 flex-1">
                <h3 className="text-[#0c264d] font-bold text-base mb-1">
                  Anxiety &amp; Depression
                </h3>
                <p className="text-sm text-slate-700 leading-relaxed text-left">
                  Higher rates due to academic struggles and negative experiences.
                </p>
              </div>
            </div>

            {/* Condition 5: Standard Flat Navy Square */}
            <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-[#0c264d]/20 shadow-sm relative overflow-hidden">
              <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]" />
              <div className="w-10 h-10 rounded-lg bg-[#0c264d] text-[#2abcd4] flex items-center justify-center shrink-0 shadow-sm mt-0.5">
                <MessageCircle
                  className="w-5 h-5 text-[#2abcd4]"
                  color="#2abcd4"
                  strokeWidth={2.25}
                />
              </div>
              <div className="pr-2 flex-1">
                <h3 className="text-[#0c264d] font-bold text-base mb-1">
                  Language Disorders
                </h3>
                <p className="text-sm text-slate-700 leading-relaxed text-left">
                  Broader oral language difficulties may be present.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">5</sup>
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* BOTTOM BACK BUTTON (Immediately Before References) */}
        <div className="mt-8 mb-12 flex justify-end w-full clear-both">
          <button
            type="button"
            onClick={() => setCurrentArticle?.('dyslexia')}
            className="bg-[#ffd166] hover:bg-[#0c264d] text-[#0c264d] hover:text-white font-normal py-3 px-6 rounded-lg transition-colors duration-200 flex items-center gap-2 whitespace-nowrap shrink-0 shadow-sm text-sm"
          >
            <span className="text-xl">←</span>
            All About Dyslexia
          </button>
        </div>

        {/* ===== REFERENCES SECTION (TAB 1 SELF-CONTAINED) ===== */}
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
                1. Shaywitz, S. E. (1998). Dyslexia. <i>New England Journal of Medicine</i>.
              </p>
              <p>
                2. Ziegler, J. C., &amp; Goswami, U. (2005). Reading acquisition, developmental dyslexia, and skilled reading across languages. <i>Psychological Bulletin</i>.
              </p>
              <p>
                3. Landerl, K., &amp; Moll, K. (2010). Comorbidity of learning disorders. <i>Journal of Child Psychology and Psychiatry</i>.
              </p>
              <p>
                4. Quinn, J. M., &amp; Wagner, R. K. (2015). Gender differences in reading impairment. <i>Journal of Learning Disabilities</i>.
              </p>
              <p>
                5. Snowling, M. J., &amp; Melby-Lervåg, M. (2016). Oral language deficits in familial dyslexia. <i>Psychological Bulletin</i>.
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
                International Dyslexia Association. (2017). <i>Dyslexia in the Classroom: What Every Teacher Needs to Know</i>.
              </li>
              <li>
                Shaywitz, S. (2003). <i>Overcoming Dyslexia</i>. Knopf.
              </li>
            </ul>
          </div>
        </div>
      </div>
    );
  }

  function ReadingBrainContent() {
    return (
      <div className="space-y-8 animate-fadeIn">
        {/* ==========================================
            SECTION 1: UNDERSTANDING THE READING BRAIN & DUAL-ROUTE MODEL (Gold #ffd166 + Navy #0c264d)
            Treatment: Centered Looping Video + Full-Width Top Header Bars (No 1/2 Numbers on Parallel Routes)
        ========================================== */}
        <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
          <p className="text-xs uppercase tracking-wider text-[#0c264d] font-bold text-center mb-1">
            Cognitive Neuroscience
          </p>
          <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
            Understanding the Reading Brain
          </h2>

          {/* Centered w-96 Looping MP4/WebP Video Pattern */}
          <div className="mx-auto w-96 max-w-full mb-6">
            <video
              autoPlay
              loop
              muted
              playsInline
              poster="/images/dyslexia/dyslexia-overview-books-fly.webp"
              className="w-full h-auto rounded-lg shadow-sm border border-[#ffd166] bg-white"
              aria-label="Books flying out of a swirl, representing the challenges of reading with dyslexia"
            >
              <source
                src="/images/dyslexia/dyslexia-overview-books-fly.mp4"
                type="video/mp4"
              />
              <ImageWithFallback
                src="/images/dyslexia/dyslexia-overview-books-fly.webp"
                alt="Books flying out of a swirl, representing the challenges of reading with dyslexia"
                className="block mx-auto w-96 max-w-full h-auto rounded-lg shadow-sm border border-[#ffd166]"
              />
            </video>
          </div>

          <div className="max-w-5xl mx-auto space-y-6">
            {/* Standalone Card 1: A Culturally Acquired Skill */}
            <div className="bg-white rounded-xl border border-[#0c264d]/20 shadow-sm overflow-hidden">
              <div className="bg-[#0c264d] text-[#ffd166] px-6 py-3 min-h-[46px] flex items-center">
                <span className="block text-sm uppercase tracking-wider font-bold leading-tight">
                  Evolutionary Circuits · Neuronal Recycling
                </span>
              </div>
              <div className="p-6 space-y-3">
                <h3 className="text-[#0c264d] font-bold text-xl">
                  A Culturally Acquired Skill
                </h3>
                <p className="text-sm leading-relaxed text-slate-700 text-left">
                  Research into the &ldquo;reading brain&rdquo; has revealed a fascinating truth: reading is not an innate, evolutionary survival skill like breathing or speaking. Instead, it is a culturally acquired skill that requires the brain to structurally repurpose existing neural circuits.
                </p>
                <p className="text-sm leading-relaxed text-slate-700 text-left">
                  According to the <strong>Neuronal Recycling Hypothesis</strong> (proposed by cognitive neuroscientist Stanislas Dehaene),<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">4</sup> humans must &ldquo;recycle&rdquo; neurons originally evolved for object and face recognition to recognize letters and words instead. In dyslexia, these repurposed circuits function and connect differently.
                </p>
              </div>
            </div>

            {/* Standalone Card 2: The Dual-Route Model of Reading (Parallel Split Dossier, No Numbers) */}
            <div className="space-y-3">
              <h3 className="text-[#0c264d] font-bold text-xl text-center">
                The Dual-Route Model of Reading<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup>
              </h3>

              <div className="bg-white rounded-xl border border-[#0c264d]/20 shadow-sm overflow-hidden">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-[#0c264d]/15">
                  <div className="bg-white flex flex-col">
                    <div className="bg-[#0c264d] text-[#ffd166] px-5 py-2.5 min-h-[46px] md:h-12 flex items-center">
                      <span className="block text-xs sm:text-[13px] uppercase tracking-wider font-bold leading-tight">
                        Lexical Pathway · Fast Recognition
                      </span>
                    </div>
                    <div className="p-6 space-y-2 flex-1">
                      <h4 className="font-bold text-[#0c264d] text-lg">
                        The Ventral Route (Fast)
                      </h4>
                      <p className="text-sm text-slate-700 leading-relaxed text-left">
                        Also known as the lexical route, this pathway instantly recognizes familiar words visually as whole units. It relies heavily on the Visual Word Form Area.
                      </p>
                    </div>
                  </div>

                  <div className="bg-white flex flex-col">
                    <div className="bg-[#ffd166] text-[#0c264d] border-b border-[#0c264d]/15 px-5 py-2.5 min-h-[46px] md:h-12 flex items-center">
                      <span className="block text-xs sm:text-[13px] uppercase tracking-wider font-bold leading-tight">
                        Sub-Lexical Pathway · Decoding
                      </span>
                    </div>
                    <div className="p-6 space-y-2 flex-1">
                      <h4 className="font-bold text-[#0c264d] text-lg">
                        The Dorsal Route (Slow)
                      </h4>
                      <p className="text-sm text-slate-700 leading-relaxed text-left">
                        Also known as the sub-lexical route, this pathway is used for &ldquo;sounding out&rdquo; new or unfamiliar words phonologically. Dyslexia is often characterized by a deficit in this route.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ==========================================
            SECTION 2: DIFFERENCES IN THE DYSLEXIC BRAIN (Navy #0c264d + Gold #ffd166)
            Treatment: Icon-Free 4 / 8 Split-Rail Dossier with w-1.5 Left 3D Accent Stripes
        ========================================== */}
        <section className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root">
          <h2 className="text-[#0c264d] font-bold mb-3 text-2xl text-center">
            Differences in the Dyslexic Brain
          </h2>
          <p className="text-sm leading-relaxed mb-6 text-slate-700 text-left max-w-3xl mx-auto">
            Neuroimaging studies (fMRI and DTI) show that individuals with dyslexia display specific functional and structural differences during reading tasks:<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">5</sup>
          </p>

          <div className="max-w-5xl mx-auto space-y-4">
            {/* Split-Rail Row 1 */}
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
              <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]" />
              <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-[#0c264d]/10">
                <div className="lg:col-span-4 p-5 pl-6 bg-[#f4f4f4]/60 flex flex-col justify-center space-y-1">
                  <span className="text-xs uppercase tracking-wider font-bold text-[#0c264d]/70">
                    Left Occipito-Temporal
                  </span>
                  <h3 className="text-[#0c264d] font-bold text-base leading-snug">
                    Visual Word Form Area (VWFA)
                  </h3>
                </div>
                <div className="lg:col-span-8 p-5 flex items-center">
                  <p className="text-sm text-slate-700 leading-relaxed text-left">
                    Often called the &ldquo;brain&apos;s letterbox,&rdquo; this left-hemisphere region is specialized for rapid word recognition. In dyslexic brains, it is frequently <strong>hypoactive (under-activated)</strong>, making fluent reading difficult.
                  </p>
                </div>
              </div>
            </div>

            {/* Split-Rail Row 2 */}
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
              <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd166]" />
              <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-[#0c264d]/10">
                <div className="lg:col-span-4 p-5 pl-6 bg-[#f4f4f4]/60 flex flex-col justify-center space-y-1">
                  <span className="text-xs uppercase tracking-wider font-bold text-[#0c264d]/70">
                    Sound-to-Letter Mapping
                  </span>
                  <h3 className="text-[#0c264d] font-bold text-base leading-snug">
                    Temporo-Parietal Cortex
                  </h3>
                </div>
                <div className="lg:col-span-8 p-5 flex items-center">
                  <p className="text-sm text-slate-700 leading-relaxed text-left">
                    Responsible for phonological processing (mapping sounds to letters). Reduced activity here directly correlates with difficulties decoding and sounding out words.
                  </p>
                </div>
              </div>
            </div>

            {/* Split-Rail Row 3 */}
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
              <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]" />
              <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-[#0c264d]/10">
                <div className="lg:col-span-4 p-5 pl-6 bg-[#f4f4f4]/60 flex flex-col justify-center space-y-1">
                  <span className="text-xs uppercase tracking-wider font-bold text-[#0c264d]/70">
                    Alternative Neural Pathways
                  </span>
                  <h3 className="text-[#0c264d] font-bold text-base leading-snug">
                    Compensatory Detours
                  </h3>
                </div>
                <div className="lg:col-span-8 p-5 flex items-center">
                  <p className="text-sm text-slate-700 leading-relaxed text-left">
                    To make up for under-active left hemisphere regions, the dyslexic brain recruits the <strong>right hemisphere</strong> and relies heavily on the <strong>frontal lobe</strong> (memory/attention). This works, but is much more cognitively demanding and slower.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ==========================================
            SECTION 3: PHONOLOGICAL CORE & NEUROPLASTICITY (Gold #ffd166 + Navy #0c264d)
            Treatment: Consistent Ringed Pairing (Ringed Circle Badge + Inverted Gold Ringed Square Badge)
        ========================================== */}
        <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
          <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
            Core Theory &amp; Brain Plasticity
          </h2>

          <div className="max-w-5xl mx-auto space-y-4">
            {/* Feature Block 1: Standard Ringed Circle (Navy + Gold Ring) */}
            <div className="flex flex-col sm:flex-row items-start gap-4 p-6 bg-white rounded-xl border border-[#0c264d]/20 shadow-sm relative overflow-hidden">
              <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]" />
              <div className="w-10 h-10 rounded-full bg-[#0c264d] text-[#ffd166] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166] mt-0.5">
                <Layers
                  className="w-5 h-5 text-[#ffd166]"
                  color="#ffd166"
                  strokeWidth={2.25}
                />
              </div>
              <div className="pr-2 flex-1 space-y-1.5">
                <div className="flex flex-wrap items-center gap-2.5">
                  <h3 className="text-[#0c264d] font-bold text-lg">
                    The Phonological Core Deficit
                  </h3>
                  <span className="inline-block text-xs uppercase tracking-wider font-bold px-2.5 py-0.5 rounded bg-[#0c264d] text-[#ffd166]">
                    Primary Mechanism
                  </span>
                </div>
                <p className="text-sm leading-relaxed text-slate-700 text-left">
                  The most well-established explanation for dyslexia is the <strong>phonological deficit hypothesis</strong>.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup> This theory proposes that dyslexia stems from a specific impairment in the representation, storage, and/or retrieval of speech sounds. When phonological processing is impaired in the dorsal route, learning letter-sound correspondences is difficult, and reading remains effortful rather than automatic.
                </p>
              </div>
            </div>

            {/* Feature Block 2: Inverted Ringed Rounded Square (Gold + Navy Ring, Explicit Navy Icon) */}
            <div className="flex flex-col sm:flex-row items-start gap-4 p-6 bg-white rounded-xl border border-[#0c264d]/20 shadow-sm relative overflow-hidden">
              <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#ffd166]" />
              <div className="w-10 h-10 rounded-lg bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0c264d] mt-0.5">
                <RefreshCw
                  className="w-5 h-5 text-[#0c264d]"
                  color="#0c264d"
                  strokeWidth={2.25}
                />
              </div>
              <div className="pr-2 flex-1 space-y-1.5">
                <div className="flex flex-wrap items-center gap-2.5">
                  <h3 className="text-[#0c264d] font-bold text-lg">
                    The Promise of Neuroplasticity
                  </h3>
                  <span className="inline-block text-xs uppercase tracking-wider font-bold px-2.5 py-0.5 rounded bg-[#ffd166]/40 text-[#0c264d]">
                    Evidence-Based Growth
                  </span>
                </div>
                <p className="text-sm leading-relaxed text-slate-700 text-left">
                  Crucially, the brain is plastic. Intense, targeted reading intervention (specifically structured phonological and orthographic training) has been shown to physically increase gray matter, strengthen white matter tracts, and normalize brain activation patterns.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup>
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* BOTTOM BACK BUTTON (Immediately Before References) */}
        <div className="mt-8 mb-12 flex justify-end w-full clear-both">
          <button
            type="button"
            onClick={() => setCurrentArticle?.('dyslexia')}
            className="bg-[#ffd166] hover:bg-[#0c264d] text-[#0c264d] hover:text-white font-normal py-3 px-6 rounded-lg transition-colors duration-200 flex items-center gap-2 whitespace-nowrap shrink-0 shadow-sm text-sm"
          >
            <span className="text-xl">←</span>
            All About Dyslexia
          </button>
        </div>

        {/* ===== REFERENCES SECTION (TAB 2 SELF-CONTAINED) ===== */}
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
                1. Coltheart, M., et al. (2001). DRC: A dual route cascaded model of visual word recognition and reading aloud. <i>Psychological Review</i>.
              </p>
              <p>
                2. Ramus, F., et al. (2003). Theories of developmental dyslexia: Insights from a multiple case study of dyslexic adults. <i>Brain</i>.
              </p>
              <p>
                3. Shaywitz, B. A., et al. (2004). Development of left occipitotemporal systems for skilled reading in children after a phonologically-based intervention. <i>Biological Psychiatry</i>.
              </p>
              <p>
                4. Dehaene, S., &amp; Cohen, L. (2007). Cultural recycling of cortical maps. <i>Neuron</i>.
              </p>
              <p>
                5. Richlan, F., et al. (2011). Meta-analyzing brain dysfunctions in dyslexic children and adults. <i>NeuroImage</i>.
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
                Dehaene, S. (2009). <i>Reading in the Brain: The New Science of How We Read</i>. Viking.
              </li>
              <li>
                International Dyslexia Association. (2017). <i>Dyslexia in the Classroom: What Every Teacher Needs to Know</i>.
              </li>
              <li>
                Shaywitz, S. (2003). <i>Overcoming Dyslexia</i>. Knopf.
              </li>
            </ul>
          </div>
        </div>
      </div>
    );
  }

  function StrengthsContent() {
    return (
      <div className="space-y-8 animate-fadeIn">
        {/* ==========================================
            SECTION 1: DYSLEXIA AND STRENGTHS (Gold #ffd166 + Canva Slate #2abcd4)
            Treatment: Centered w-96 Graphic + 2-Column Double-Ring Feature Grid + Full-Width Slate Header Bar Card
        ========================================== */}
        <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
          <p className="text-xs uppercase tracking-wider text-[#0c264d] font-bold text-center mb-1">
            Capabilities &amp; Perspective
          </p>
          <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
            Dyslexia and Strengths
          </h2>

          <ImageWithFallback
            src="/images/dyslexia/dyslexia-overview-strengths.webp"
            alt="show a colorful brain with different areas highlighted to represent the creative strengths of many individuals with dyslexia"
            className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#ffd166]"
          />

          <p className="text-sm leading-relaxed text-slate-700 text-left max-w-3xl mx-auto mb-6">
            While dyslexia presents undeniable challenges in traditional academic settings, many individuals with dyslexia also demonstrate notable cognitive and creative strengths:
          </p>

          <div className="max-w-5xl mx-auto space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Strength 1: Standard Slate + Gold Ring */}
              <div className="flex items-start gap-4 p-5 bg-white rounded-xl border border-[#0c264d]/20 shadow-sm relative overflow-hidden">
                <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]" />
                <div className="w-10 h-10 rounded-full bg-[#2abcd4] text-[#ffd166] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166] mt-0.5">
                  <Lightbulb
                    className="w-5 h-5 text-[#ffd166]"
                    color="#ffd166"
                    strokeWidth={2.25}
                  />
                </div>
                <div className="pr-2 flex-1">
                  <h3 className="text-[#0c264d] font-bold text-base mb-1">
                    Creative Thinking
                  </h3>
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    Generating novel ideas
                  </p>
                </div>
              </div>

              {/* Strength 2: Inverted Gold + Slate Ring (Explicit Navy Icon) */}
              <div className="flex items-start gap-4 p-5 bg-white rounded-xl border border-[#0c264d]/20 shadow-sm relative overflow-hidden">
                <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#ffd166]" />
                <div className="w-10 h-10 rounded-full bg-[#ffd166] text-[#0c264d] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#576d8e] mt-0.5">
                  <Box
                    className="w-5 h-5 text-[#0c264d]"
                    color="#0c264d"
                    strokeWidth={2.25}
                  />
                </div>
                <div className="pr-2 flex-1">
                  <h3 className="text-[#0c264d] font-bold text-base mb-1">
                    Visual-Spatial Reasoning
                  </h3>
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    Mentally manipulating 3D objects
                  </p>
                </div>
              </div>

              {/* Strength 3: Inverted Gold + Slate Ring (Explicit Navy Icon) */}
              <div className="flex items-start gap-4 p-5 bg-white rounded-xl border border-[#0c264d]/20 shadow-sm relative overflow-hidden">
                <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#ffd166]" />
                <div className="w-10 h-10 rounded-full bg-[#ffd166] text-[#0c264d] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#576d8e] mt-0.5">
                  <Compass
                    className="w-5 h-5 text-[#0c264d]"
                    color="#0c264d"
                    strokeWidth={2.25}
                  />
                </div>
                <div className="pr-2 flex-1">
                  <h3 className="text-[#0c264d] font-bold text-base mb-1">
                    Big-Picture Thinking
                  </h3>
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    Seeing broad connections
                  </p>
                </div>
              </div>

              {/* Strength 4: Standard Slate + Gold Ring */}
              <div className="flex items-start gap-4 p-5 bg-white rounded-xl border border-[#0c264d]/20 shadow-sm relative overflow-hidden">
                <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]" />
                <div className="w-10 h-10 rounded-full bg-[#2abcd4] text-[#ffd166] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166] mt-0.5">
                  <Target
                    className="w-5 h-5 text-[#ffd166]"
                    color="#ffd166"
                    strokeWidth={2.25}
                  />
                </div>
                <div className="pr-2 flex-1">
                  <h3 className="text-[#0c264d] font-bold text-base mb-1">
                    Problem-Solving
                  </h3>
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    Innovative approaches
                  </p>
                </div>
              </div>

              {/* Strength 5: Standard Slate + Gold Ring */}
              <div className="flex items-start gap-4 p-5 bg-white rounded-xl border border-[#0c264d]/20 shadow-sm relative overflow-hidden">
                <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]" />
                <div className="w-10 h-10 rounded-full bg-[#2abcd4] text-[#ffd166] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166] mt-0.5">
                  <Feather
                    className="w-5 h-5 text-[#ffd166]"
                    color="#ffd166"
                    strokeWidth={2.25}
                  />
                </div>
                <div className="pr-2 flex-1">
                  <h3 className="text-[#0c264d] font-bold text-base mb-1">
                    Narrative Reasoning
                  </h3>
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    Storytelling strengths
                  </p>
                </div>
              </div>

              {/* Strength 6: Inverted Gold + Slate Ring (Explicit Navy Icon) */}
              <div className="flex items-start gap-4 p-5 bg-white rounded-xl border border-[#0c264d]/20 shadow-sm relative overflow-hidden">
                <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#ffd166]" />
                <div className="w-10 h-10 rounded-full bg-[#ffd166] text-[#0c264d] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#576d8e] mt-0.5">
                  <Shield
                    className="w-5 h-5 text-[#0c264d]"
                    color="#0c264d"
                    strokeWidth={2.25}
                  />
                </div>
                <div className="pr-2 flex-1">
                  <h3 className="text-[#0c264d] font-bold text-base mb-1">
                    Resilience
                  </h3>
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    Determination from overcoming adversity
                  </p>
                </div>
              </div>
            </div>

            {/* Standalone Real-World Impact Card with Full-Width Slate Header Bar */}
            <div className="bg-white rounded-xl border border-[#0c264d]/20 shadow-sm overflow-hidden">
              <div className="bg-[#2abcd4] text-white px-6 py-3 min-h-[46px] flex items-center">
                <span className="block text-sm uppercase tracking-wider font-bold leading-tight">
                  Real-World Impact
                </span>
              </div>
              <div className="p-5">
                <p className="text-sm italic text-slate-700 leading-relaxed text-left">
                  Many highly successful individuals in diverse fields—including entrepreneurs, artists, scientists, and leaders—have dyslexia.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ==========================================
            SECTION 2: MOVING FORWARD (Canva Slate #2abcd4 + Gold #ffd166)
            Treatment: Bare Open High-Contrast Icons + Full-Width Gold Bar Two-Div 16:9 YouTube Card
        ========================================== */}
        <section className="bg-[#2abcd4]/20 border-2 border-[#2abcd4] rounded-xl p-6 shadow-sm flow-root">
          <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
            Moving Forward
          </h2>

          <div className="max-w-5xl mx-auto space-y-5">
            {/* Standalone Card 1: Bare Open High-Contrast Icon + Gold Left Stripe */}
            <div className="bg-white p-6 rounded-xl border border-[#0c264d]/20 shadow-sm relative overflow-hidden">
              <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd166]" />
              <div className="pl-2 flex items-start gap-3.5">
                <Sparkles
                  className="w-6 h-6 text-[#0c264d] shrink-0 mt-0.5"
                  color="#0c264d"
                  strokeWidth={2.25}
                />
                <p className="text-sm leading-relaxed text-slate-700 text-left">
                  Dyslexia is a well-researched, neurobiological condition that affects reading but does not limit potential. With understanding, appropriate instruction, accommodations, and support, individuals with dyslexia can develop strong reading skills and succeed academically, professionally, and personally.
                </p>
              </div>
            </div>

            {/* V5.29 Two-Div Responsive 16:9 YouTube Embed Card */}
            <div className="bg-white rounded-xl border border-[#0c264d]/20 shadow-sm max-w-2xl mx-auto w-full overflow-hidden">
              <div className="bg-[#ffd166] text-[#0c264d] border-b border-[#0c264d]/15 px-6 py-3 min-h-[46px] flex items-center justify-center">
                <span className="block text-sm uppercase tracking-wider font-bold leading-tight">
                  Featured Video
                </span>
              </div>
              <div className="p-6">
                <div className="max-w-2xl mx-auto w-full">
                  <div className="relative w-full overflow-hidden pt-[56.25%] rounded-lg shadow-inner border border-[#0c264d] border-opacity-10 bg-slate-50">
                    <iframe
                      className="absolute top-0 left-0 w-full h-full rounded-lg"
                      src="https://www.youtube.com/embed/11r7CFlK2sc?rel=0"
                      title="Understanding Dyslexia Video"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Standalone Card 2: Bare Open High-Contrast Icon + Slate Left Stripe */}
            <div className="bg-white p-6 rounded-xl border border-[#0c264d]/20 shadow-sm relative overflow-hidden">
              <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]" />
              <div className="pl-2 flex items-start gap-3.5">
                <CheckCircle2
                  className="w-6 h-6 text-[#576d8e] shrink-0 mt-0.5"
                  color="#2abcd4"
                  strokeWidth={2.25}
                />
                <p className="text-sm leading-relaxed text-slate-700 text-left">
                  The key is recognizing dyslexia early, providing evidence-based intervention, celebrating strengths, and fostering an environment where individuals with dyslexia can thrive.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* BOTTOM BACK BUTTON (Immediately Before References) */}
        <div className="mt-8 mb-12 flex justify-end w-full clear-both">
          <button
            type="button"
            onClick={() => setCurrentArticle?.('dyslexia')}
            className="bg-[#ffd166] hover:bg-[#0c264d] text-[#0c264d] hover:text-white font-normal py-3 px-6 rounded-lg transition-colors duration-200 flex items-center gap-2 whitespace-nowrap shrink-0 shadow-sm text-sm"
          >
            <span className="text-xl">←</span>
            All About Dyslexia
          </button>
        </div>

        {/* ===== REFERENCES SECTION (TAB 3 SELF-CONTAINED) ===== */}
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
                Eide, B. L., &amp; Eide, F. F. (2011). <i>The Dyslexic Advantage: Unlocking the Hidden Potential of the Dyslexic Brain</i>. Penguin.
              </li>
              <li>
                International Dyslexia Association. (2017). <i>Dyslexia in the Classroom: What Every Teacher Needs to Know</i>.
              </li>
              <li>
                Shaywitz, S. (2003). <i>Overcoming Dyslexia</i>. Knopf.
              </li>
            </ul>
          </div>
        </div>
      </div>
    );
  }

  return (
    <article className="max-w-6xl mx-auto w-full min-w-0 font-spartan text-[#0c264d] animate-fadeIn">
      {/* ===== HEADER WRAPPER (H1 + SINGLE RESPONSIVE COMPACT BACK BUTTON ONLY) ===== */}
      <div className="pb-6 border-b-4 border-[#0c264d] mb-8 mt-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <h1 className="text-2xl lg:text-3xl font-normal text-[#0c264d] leading-tight min-w-0">
          Dyslexia: Overview
        </h1>

        <button
          type="button"
          onClick={() => setCurrentArticle?.('dyslexia')}
          className="bg-[#ffd166] hover:bg-[#0c264d] text-[#0c264d] hover:text-white font-normal py-2.5 px-4 rounded-lg transition-colors duration-200 flex items-center gap-1.5 whitespace-nowrap shrink-0 shadow-sm self-start md:self-center text-sm"
        >
          <span className="text-lg leading-none">←</span>
          All About Dyslexia
        </button>
      </div>

      {/* ===== TAB SUB-NAVIGATION (FULL-WIDTH 3-COLUMN CENTERED GRID) ===== */}
      <div
        role="tablist"
        aria-label="Dyslexia overview sections"
        className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-8 clear-both"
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
        {activeTab === 'what-is' && WhatIsContent()}
        {activeTab === 'brain' && ReadingBrainContent()}
        {activeTab === 'strengths' && StrengthsContent()}
      </div>
    </article>
  );
}