import { useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ImageWithFallback } from '../../../figma/ImageWithFallback';
import {
  Clock,
  Brain,
  ShieldCheck,
  CheckCircle2,
  Sparkles,
  AlertTriangle,
  Quote,
  BarChart3,
  Scale,
  Users,
  UserCheck,
  Compass,
  Globe,
  ShieldAlert,
  BookOpen,
  Dna,
  Stethoscope,
  Megaphone,
} from 'lucide-react';

interface ASDOverviewProps {
  setCurrentArticle?: (article: string) => void;
  initialTab?: string;
}

export function ASDOverview({ setCurrentArticle, initialTab }: ASDOverviewProps) {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeTab = searchParams.get('tab') || initialTab || 'basics';

  const handleTabChange = (newTab: string) => {
    setSearchParams({ tab: newTab });

    if (window.location.pathname.includes('autism-overview-history')) {
      window.history.replaceState(null, '', '/autism-overview');
    }
  };

  useEffect(() => {
    if (initialTab) {
      handleTabChange(initialTab);
    }
  }, [initialTab]);

  const tabs = [
    { id: 'basics', label: 'Basics & Features' },
    { id: 'culture', label: 'Neurodiversity & Language' },
    { id: 'context', label: 'Context & History' },
  ];

  const BackButton = () => (
    <button
      type="button"
      onClick={() => setCurrentArticle?.('autism')}
      className="bg-[#ffd166] hover:bg-[#0c264d] text-[#0c264d] hover:text-white font-normal py-3 px-6 rounded-lg transition-colors duration-200 flex items-center gap-2 whitespace-nowrap shrink-0 shadow-sm self-start text-sm"
    >
      <span className="text-xl">←</span>
      Back to All About Autism
    </button>
  );

  return (
    <article className="max-w-6xl mx-auto font-spartan text-[#0c264d] animate-in fade-in duration-300 w-full min-w-0">
      {/* HEADER & SINGLE RESPONSIVE BACK BUTTON */}
      <div className="pb-6 border-b-4 border-[#0c264d] mb-10 mt-6 flex flex-col md:flex-row md:items-start justify-between gap-6">
        <h1 className="text-3xl font-normal text-[#0c264d]">
          Autism: Overview
        </h1>
        <BackButton />
      </div>

      {/* TAB NAVIGATION */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-8 clear-both">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => handleTabChange(tab.id)}
            className={`px-6 py-3 rounded-md text-sm transition-colors font-normal shadow-sm ${
              activeTab === tab.id
                ? 'bg-[#0A9DC4] text-white'
                : 'bg-[#ffd166] text-[#0c264d] hover:bg-[#0c264d] hover:text-white'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* ============================================================ */}
      {/* TAB 1: BASICS & FEATURES (2-Color Pairing: Cyan + Navy)      */}
      {/* ============================================================ */}
      {activeTab === 'basics' && (
        <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-500">
          {/* SECTION 1: INTRO (Cyan Card + Centered w-96 Graphic + Inverted Navy/Cyan Rounded Squares) */}
          <section className="bg-[#2abcd4]/20 border-2 border-[#2abcd4] rounded-xl p-6 shadow-sm flow-root">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              What is Autism Spectrum Disorder?
            </h2>

            <ImageWithFallback
              src="/images/autism/autism-overview-pattern-brain.webp"
              alt="Colorful patterned brain illustration representing autism spectrum diversity"
              className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#2abcd4]"
            />

            <div className="max-w-3xl mx-auto space-y-4 mb-8 text-center">
              <p className="text-sm text-slate-700 leading-relaxed">
                Autism spectrum disorder (ASD) is a lifelong neurodevelopmental variation characterized by distinct patterns of social communication and interaction alongside focused interests, sensory processing differences, and regulating routines. It is called a &ldquo;spectrum&rdquo; because every autistic person has a unique combination of strengths, sensory wiring, and support needs.
              </p>
              <p className="text-sm text-slate-700 leading-relaxed">
                According to the CDC&rsquo;s 2025 surveillance report (analyzing 2022 data across 16 U.S. communities), autism is identified in about 1 in 31 (3.2%) 8-year-old children in the United States, with younger cohorts increasingly recognized by age 4.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">4</sup> Worldwide, a 2025 Global Burden of Disease analysis estimated roughly 61.8 million autistic people globally—about 1 in 127 individuals across all ages.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup> Rising identification largely reflects broader awareness, expanded screening, and improved recognition across diverse populations (explored further in the Context &amp; History tab and the Diagnosis section).
              </p>
            </div>

            {/* Key Facts: Inverted Navy / Cyan Clean Rounded-Square Badges */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-4xl mx-auto mb-6">
              <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
                <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
                <div className="w-10 h-10 rounded-lg bg-[#0c264d] text-[#2abcd4] flex items-center justify-center shrink-0 shadow-sm mt-0.5">
                  <Clock className="w-5 h-5 text-[#2abcd4]" color="#2abcd4" strokeWidth={2.25} />
                </div>
                <div className="pr-2 flex-1 min-w-0">
                  <h3 className="text-[#0c264d] font-bold text-sm mb-1">Lifelong Neurotype</h3>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    Autism is a lifelong condition, though strengths, coping tools, and daily support needs evolve as environments and life stages change.
                  </p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
                <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]"></div>
                <div className="w-10 h-10 rounded-lg bg-[#2abcd4] text-[#0c264d] flex items-center justify-center shrink-0 shadow-sm mt-0.5">
                  <Brain className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
                </div>
                <div className="pr-2 flex-1 min-w-0">
                  <h3 className="text-[#0c264d] font-bold text-sm mb-1">Neurological Difference</h3>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    Not a disease or mental illness—autism represents a fundamental, natural difference in how the nervous system develops and processes information.
                  </p>
                </div>
              </div>
            </div>

            {/* Important Callout (Bare High-Contrast Icon) */}
            <div className="bg-white border-l-4 border-[#0c264d] p-4 rounded-lg shadow-sm max-w-4xl mx-auto flex items-start gap-3">
              <ShieldCheck
                className="w-6 h-6 text-[#0c264d] shrink-0 mt-0.5"
                color="#0c264d"
                strokeWidth={2.25}
              />
              <p className="text-sm text-slate-700 leading-relaxed">
                <strong className="text-[#0c264d]">Important:</strong> Autism is not caused by parenting style, vaccines, or other debunked myths. It is a natural neurological variation with strong genetic roots that deserves understanding, acceptance, and individualized support—covered in greater detail in the Causes and Support sections.
              </p>
            </div>
          </section>

          {/* SECTION 2: CORE FEATURES (Navy Card + Centered w-96 Graphic + Strictly Icon-Free 3D Accent Borders) */}
          <section className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              Core Features of Autism
            </h2>

            <ImageWithFallback
              src="/images/autism/autism-overview-venn.webp"
              alt="Autism core features Venn diagram"
              className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#0c264d]"
            />

            <p className="text-sm text-slate-700 leading-relaxed mb-8 text-center max-w-3xl mx-auto">
              Under the DSM-5-TR diagnostic framework, autism is identified across two interconnected domains present from early development—even when traits are masked or only recognized later in life:<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup>
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-5xl mx-auto">
              <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
                <div className="pl-2">
                  <h3 className="text-[#0c264d] font-bold text-base mb-3 border-b border-gray-100 pb-2">
                    Persistent Differences in Social Communication
                  </h3>
                  <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed">
                    <li>
                      <strong className="text-[#0c264d]">Social-emotional reciprocity:</strong> Distinct rhythms in back-and-forth conversation, directness, and sharing interests or emotions.
                    </li>
                    <li>
                      <strong className="text-[#0c264d]">Nonverbal communication:</strong> Differences in eye-contact comfort, body language, facial expressions, and gestures.
                    </li>
                    <li>
                      <strong className="text-[#0c264d]">Relationships:</strong> Navigating unspoken social expectations and building friendships grounded in shared interests and authenticity.
                    </li>
                  </ul>
                </div>
              </div>

              <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]"></div>
                <div className="pl-2">
                  <h3 className="text-[#0c264d] font-bold text-base mb-3 border-b border-gray-100 pb-2">
                    Focused &amp; Repetitive Patterns of Behavior
                  </h3>
                  <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed">
                    <li>
                      <strong className="text-[#0c264d]">Regulating movements or speech:</strong> Stimming (such as hand-flapping or rocking), echolalia, or organizing objects in precise patterns.
                    </li>
                    <li>
                      <strong className="text-[#0c264d]">Preference for predictability:</strong> Strong reliance on steady routines and clear advance notice around transitions or unexpected changes.
                    </li>
                    <li>
                      <strong className="text-[#0c264d]">Deep focused interests:</strong> Passionate, sustained absorption in specific subjects, systems, or creative pursuits.
                    </li>
                    <li>
                      <strong className="text-[#0c264d]">Sensory sensitivities:</strong> Hyper- or hypo-reactivity to sound, light, texture, movement, or internal body cues.
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            <p className="text-xs text-slate-700 text-center mt-6 max-w-3xl mx-auto leading-relaxed">
              Each of these areas—including sensory processing, masking, and co-occurring profiles—is explored in detail in the <strong>Symptoms &amp; Traits</strong> section.
            </p>
          </section>

          {/* SECTION 3: UNDERSTANDING THE SPECTRUM (Cyan Card + Centered w-96 Graphic + 2-Color CSS Diamonds) */}
          <section className="bg-[#2abcd4]/20 border-2 border-[#2abcd4] rounded-xl p-6 shadow-sm flow-root">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              Understanding &ldquo;The Spectrum&rdquo;
            </h2>

            <ImageWithFallback
              src="/images/autism/autism-overview-rainbowgoldinfinity.webp"
              alt="Rainbow and gold infinity symbol representing autism spectrum diversity"
              className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#2abcd4]"
            />

            <p className="text-sm text-slate-700 leading-relaxed mb-8 text-center max-w-3xl mx-auto">
              The autism spectrum is not a linear scale from &ldquo;mild&rdquo; to &ldquo;severe.&rdquo; Instead, it represents the diverse ways autism manifests across multiple dimensions—giving each autistic person a distinct profile of strengths and support needs that can fluctuate with stress, health, and environment.
            </p>

            <div className="bg-white p-6 rounded-xl shadow-sm border border-[#2abcd4]/60 max-w-5xl mx-auto">
              <h3 className="text-[#0c264d] font-bold mb-5 text-lg text-center border-b border-gray-100 pb-2">
                Dimensions of the Spectrum
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
                <div className="flex items-start gap-3">
                  <div className="w-2.5 h-2.5 rotate-45 bg-[#0c264d] mt-1.5 shrink-0"></div>
                  <div>
                    <h4 className="font-bold text-[#0c264d] text-sm mb-0.5">Social Communication</h4>
                    <p className="text-xs text-slate-700 leading-relaxed">From nonspeaking communicators using AAC to highly verbal speakers.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-2.5 h-2.5 rotate-45 bg-[#2abcd4] mt-1.5 shrink-0"></div>
                  <div>
                    <h4 className="font-bold text-[#0c264d] text-sm mb-0.5">Sensory Processing</h4>
                    <p className="text-xs text-slate-700 leading-relaxed">Heightened sensitivity or sensory-seeking thresholds across all senses.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-2.5 h-2.5 rotate-45 bg-[#0c264d] mt-1.5 shrink-0"></div>
                  <div>
                    <h4 className="font-bold text-[#0c264d] text-sm mb-0.5">Executive Function</h4>
                    <p className="text-xs text-slate-700 leading-relaxed">Planning, cognitive flexibility, working memory, and energy regulation.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-2.5 h-2.5 rotate-45 bg-[#2abcd4] mt-1.5 shrink-0"></div>
                  <div>
                    <h4 className="font-bold text-[#0c264d] text-sm mb-0.5">Focused Interests</h4>
                    <p className="text-xs text-slate-700 leading-relaxed">Depth, creativity, and sustained monotropic engagement with favorite topics.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-2.5 h-2.5 rotate-45 bg-[#0c264d] mt-1.5 shrink-0"></div>
                  <div>
                    <h4 className="font-bold text-[#0c264d] text-sm mb-0.5">Repetitive Behaviors</h4>
                    <p className="text-xs text-slate-700 leading-relaxed">Self-regulatory stimming and comforting preference for predictable routines.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-2.5 h-2.5 rotate-45 bg-[#2abcd4] mt-1.5 shrink-0"></div>
                  <div>
                    <h4 className="font-bold text-[#0c264d] text-sm mb-0.5">Support Needs</h4>
                    <p className="text-xs text-slate-700 leading-relaxed">Dynamic needs ranging from light accommodations to 24-hour daily support.</p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* SECTION 4: SUPPORT LEVELS (Navy Card + Strictly Icon-Free 3D Accent Borders) */}
          <section className="bg-[#ffd166]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root">
            <h2 className="text-[#0c264d] font-bold mb-4 text-2xl text-center">
              DSM-5-TR Support Levels
            </h2>

            <p className="text-sm text-slate-700 leading-relaxed mb-8 text-center max-w-3xl mx-auto">
              The DSM-5-TR outlines three support levels based on the accommodations a person needs.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup> Support needs often differ between social communication and daily sensory or routine demands, and can shift across life stages. International initiatives—such as the 2022 <i>Lancet</i> Commission—also emphasize personalized, stepped-care planning across the entire spectrum, including dedicated visibility and resources for autistic individuals with high intellectual and daily care needs.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup>
            </p>

            <div className="space-y-4 max-w-5xl mx-auto">
              <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]"></div>
                <div className="pl-2">
                  <h3 className="text-[#0c264d] font-bold text-base mb-1 border-b border-gray-100 pb-1">
                    Level 1: Requiring Support
                  </h3>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    Without accommodations, social communication differences and sudden transitions create noticeable friction. Clear expectations, sensory tools, and executive-function scaffolding foster strong daily independence.
                  </p>
                </div>
              </div>

              <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
                <div className="pl-2">
                  <h3 className="text-[#0c264d] font-bold text-base mb-1 border-b border-gray-100 pb-1">
                    Level 2: Requiring Substantial Support
                  </h3>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    Marked differences in verbal and nonverbal communication and stronger distress around unexpected change are present even with supports in place, benefiting from structured communication and sensory accommodations.
                  </p>
                </div>
              </div>

              <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]"></div>
                <div className="pl-2">
                  <h3 className="text-[#0c264d] font-bold text-base mb-1 border-b border-gray-100 pb-1">
                    Level 3: Requiring Very Substantial Support
                  </h3>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    Significant communication, sensory, and adaptive daily support needs impact nearly every environment—making individualized AAC access, consistent routines, and dedicated long-term support essential for safety and thriving.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* SECTION 5: CHALLENGES & STRENGTHS (Cyan Card + 2-Color Navy/Cyan CSS Dots) */}
          <section className="bg-[#2abcd4]/20 border-2 border-[#2abcd4] rounded-xl p-6 shadow-sm flow-root">
            <h2 className="text-[#0c264d] font-bold mb-4 text-2xl text-center">
              Challenges and Strengths
            </h2>

            <p className="text-sm text-slate-700 leading-relaxed mb-6 text-center max-w-3xl mx-auto">
              Autism involves both genuine everyday barriers and notable strengths, with a balance that varies uniquely among individuals (explored further in the Symptoms &amp; Traits and Living with Autism sections):
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
              <div className="bg-white p-6 rounded-xl border-t-4 border-[#0c264d] shadow-sm">
                <h3 className="text-[#0c264d] font-bold mb-4 text-base border-b border-gray-100 pb-2">
                  Common Challenges
                </h3>
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <div className="w-2.5 h-2.5 rounded-full bg-[#0c264d] mt-1.5 shrink-0"></div>
                    <p className="text-xs text-slate-700 leading-relaxed">Navigating unspoken or shifting social rules</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-2.5 h-2.5 rounded-full bg-[#2abcd4] mt-1.5 shrink-0"></div>
                    <p className="text-xs text-slate-700 leading-relaxed">Sensory overload in loud, bright, or crowded everyday environments</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-2.5 h-2.5 rounded-full bg-[#0c264d] mt-1.5 shrink-0"></div>
                    <p className="text-xs text-slate-700 leading-relaxed">Executive-function hurdles around transitions and multi-step planning</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-2.5 h-2.5 rounded-full bg-[#2abcd4] mt-1.5 shrink-0"></div>
                    <p className="text-xs text-slate-700 leading-relaxed">Co-occurring anxiety, physical health conditions, and autistic burnout</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-2.5 h-2.5 rounded-full bg-[#0c264d] mt-1.5 shrink-0"></div>
                    <p className="text-xs text-slate-700 leading-relaxed">Facing stigma, bullying, and systemic accessibility barriers</p>
                  </div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-xl border-t-4 border-[#2abcd4] shadow-sm">
                <h3 className="text-[#0c264d] font-bold mb-4 text-base border-b border-gray-100 pb-2">
                  Common Strengths
                </h3>
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <div className="w-2.5 h-2.5 rounded-full bg-[#2abcd4] mt-1.5 shrink-0"></div>
                    <p className="text-xs text-slate-700 leading-relaxed">Sharp attention to detail and intuitive pattern recognition</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-2.5 h-2.5 rounded-full bg-[#0c264d] mt-1.5 shrink-0"></div>
                    <p className="text-xs text-slate-700 leading-relaxed">Deep expertise and creativity in areas of passionate interest</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-2.5 h-2.5 rounded-full bg-[#2abcd4] mt-1.5 shrink-0"></div>
                    <p className="text-xs text-slate-700 leading-relaxed">Honesty, loyalty, and clear, direct communication</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-2.5 h-2.5 rounded-full bg-[#0c264d] mt-1.5 shrink-0"></div>
                    <p className="text-xs text-slate-700 leading-relaxed">Strong sense of justice, ethics, and fairness</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-2.5 h-2.5 rounded-full bg-[#2abcd4] mt-1.5 shrink-0"></div>
                    <p className="text-xs text-slate-700 leading-relaxed">Ability to hyperfocus deeply on meaningful tasks</p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* BOTTOM BACK BUTTON */}
          <div className="mt-8 mb-12 flex justify-end w-full clear-both">
            <BackButton />
          </div>

          {/* ===== TAB 1 REFERENCES SECTION ===== */}
          <div className="clear-both mt-16 font-spartan">
            <h3 className="font-bold mb-5 text-xl text-[#0c264d]">References</h3>

            {/* CITED STUDIES: GREEN (Chronological Order) */}
            <div className="mb-6">
              <h4 className="text-sm uppercase tracking-wider text-[#10b981] font-bold mb-3 border-b border-[#10b981] border-opacity-20 pb-1">
                Cited Studies &amp; Statistics
              </h4>
              <div className="text-xs space-y-3 text-slate-600 leading-relaxed" style={{ textIndent: 0 }}>
                <p>1. American Psychiatric Association. (2022). <i>Diagnostic and Statistical Manual of Mental Disorders</i> (5th ed., text rev.). American Psychiatric Publishing.</p>
                <p>2. Lord, C., Charman, T., Havdahl, A., et al. (2022). The Lancet Commission on the future of care and clinical research in autism. <i>The Lancet</i>, 399(10321), 271–334.</p>
                <p>3. Santomauro, D. F., Erskine, H. E., Mantilla Herrera, A. M., et al. (2025). The global epidemiology and health burden of the autism spectrum: findings from the Global Burden of Disease Study 2021. <i>The Lancet Psychiatry</i>, 12(2), 111–121.</p>
                <p>4. Shaw, K. A., Williams, S., Patrick, M. E., et al. (2025). Prevalence and early identification of autism spectrum disorder among children aged 4 and 8 years—Autism and Developmental Disabilities Monitoring Network, 16 sites, United States, 2022. <i>MMWR Surveillance Summaries</i>, 74(2), 1–22.</p>
              </div>
            </div>

            {/* BACKGROUND SOURCES: CYAN */}
            <div>
              <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
                Background Sources
              </h4>
              <ul className="list-none text-xs space-y-3 text-slate-600 leading-relaxed p-0 m-0" style={{ textIndent: 0 }}>
                <li>Autistic Self Advocacy Network (ASAN). <i>About Autism</i>. National advocacy organization run by and for autistic individuals.</li>
                <li>Lord, C., Brugha, T. S., Charman, T., et al. (2020). Autism spectrum disorder. <i>Nature Reviews Disease Primers</i>.</li>
                <li>World Health Organization. (2025). <i>Autism Fact Sheet</i> &amp; <i>International Statistical Classification of Diseases and Related Health Problems</i> (11th ed.). World Health Organization.</li>
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* ============================================================ */}
      {/* TAB 2: NEURODIVERSITY & LANGUAGE (2-Color Pairing: Navy + Gold) */}
      {/* ============================================================ */}
      {activeTab === 'culture' && (
        <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-500">
          {/* SECTION 1: NEURODIVERSITY PARADIGM (Navy Card + Centered w-96 Graphic + Wide Icon-Free 3D Accent Borders) */}
          <section className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              The Neurodiversity Paradigm
            </h2>

            <ImageWithFallback
              src="/images/autism/autism-overview-NDparadigm.webp"
              alt="Neurodiversity paradigm concept"
              className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#0c264d]"
            />

            <p className="text-sm text-slate-700 leading-relaxed mb-8 text-center max-w-3xl mx-auto">
              Many autistic individuals, researchers, and clinicians embrace the neurodiversity paradigm, which views autism as a natural variation in human neurology rather than a defect to be &ldquo;cured.&rdquo; Coined in the late 1990s by sociologist Judy Singer and shaped alongside early autistic self-advocates,<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup> this perspective continues to transform education, healthcare, and everyday community inclusion (expanded further in the Support and Living with Autism sections).
            </p>

            {/* Wide Horizontal Icon-Free 3D Accent Cards (Strict Navy Outer Card Rule) */}
            <div className="max-w-5xl mx-auto space-y-4 mb-6">
              <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
                <div className="pl-2">
                  <h3 className="text-[#0c264d] font-bold text-base mb-1 border-b border-gray-100 pb-1">
                    Natural Variation
                  </h3>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    Autism is a natural neurological difference and form of human diversity, not a disease or character flaw.
                  </p>
                </div>
              </div>

              <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
                <div className="pl-2">
                  <h3 className="text-[#0c264d] font-bold text-base mb-1 border-b border-gray-100 pb-1">
                    Affirming Accommodation
                  </h3>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    Prioritizes responsive support, communication access (including AAC), sensory comfort, and dignity rather than forcing masking or compliance.
                  </p>
                </div>
              </div>

              <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
                <div className="pl-2">
                  <h3 className="text-[#0c264d] font-bold text-base mb-1 border-b border-gray-100 pb-1">
                    Removing Environmental Barriers
                  </h3>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    Recognizes that much day-to-day disability stems from inaccessible environments, sensory overload, and social stigma alongside genuine biological support needs.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-[#ffd166]/45 border-l-4 border-[#0c264d] p-4 rounded-lg shadow-sm max-w-5xl mx-auto">
              <p className="text-sm text-slate-700 leading-relaxed">
                <strong className="text-[#0c264d]">Important Note:</strong> The neurodiversity paradigm does not minimize real disabilities, co-occurring medical pain, or high daily support needs. Instead, it advocates for practical medical, educational, and community supports that honor autistic autonomy and wellbeing.
              </p>
            </div>
          </section>

          {/* SECTION 2: LANGUAGE & TERMINOLOGY (Gold Card + Centered w-96 Graphic + Inverted Navy/Gold Badges) */}
          <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              Language and Terminology
            </h2>

            <ImageWithFallback
              src="/images/autism/autism-overview-NDlabels.webp"
              alt="Neurodivergent Labels tag graphic"
              className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#ffd166]"
            />

            <p className="text-sm text-slate-700 leading-relaxed mb-8 text-center max-w-3xl mx-auto">
              How we talk about autism shapes dignity and inclusion. A 2023 U.S. stakeholder study found that autistic adults tended to prefer identity-first language (&ldquo;autistic person&rdquo;),<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup> while a 2025 systematic review highlighted that preferences still vary across individuals, age groups, and regions.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup> A respectful rule of thumb is to use identity-first language broadly while matching each individual&rsquo;s stated preference.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
              {/* Terms to Embrace */}
              <div className="bg-white p-6 rounded-xl border-t-4 border-[#0c264d] shadow-sm">
                <h3 className="text-[#0c264d] font-bold mb-4 text-lg border-b border-gray-100 pb-2">
                  Terms to Embrace
                </h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-4 p-4 bg-[#f4f4f4]/70 rounded-xl border border-gray-200">
                    <div className="w-10 h-10 rounded-lg bg-[#0c264d] text-[#ffd166] flex items-center justify-center shrink-0 shadow-sm">
                      <CheckCircle2 className="w-5 h-5 text-[#ffd166]" color="#ffd166" strokeWidth={2.25} />
                    </div>
                    <div className="min-w-0">
                      <h4 className="font-bold text-[#0c264d] text-sm mb-1">
                        &ldquo;Autistic person&rdquo; (Identity-First)
                      </h4>
                      <p className="text-xs text-slate-700 leading-relaxed">
                        Widely preferred by many autistic adults and self-advocates as a neutral, respectful descriptor (always defer to an individual&rsquo;s preference).
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 p-4 bg-[#f4f4f4]/70 rounded-xl border border-gray-200">
                    <div className="w-10 h-10 rounded-lg bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 flex items-center justify-center shrink-0 shadow-sm">
                      <Sparkles className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
                    </div>
                    <div className="min-w-0">
                      <h4 className="font-bold text-[#0c264d] text-sm mb-1">
                        &ldquo;Neurodiversity-Affirming&rdquo;
                      </h4>
                      <p className="text-xs text-slate-700 leading-relaxed">
                        Approaches that respect and support autistic communication, sensory needs, and ways of being.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Terms to Avoid (High-Contrast Navy/Gold — Zero Pink/Red) */}
              <div className="bg-white p-6 rounded-xl border-t-4 border-[#ffd166] shadow-sm">
                <div className="flex items-center gap-3 mb-4 border-b border-gray-100 pb-2">
                  <div className="w-10 h-10 rounded-lg bg-[#0c264d] text-[#ffd166] flex items-center justify-center shrink-0 shadow-sm">
                    <AlertTriangle className="w-5 h-5 text-[#ffd166]" color="#ffd166" strokeWidth={2.25} />
                  </div>
                  <h3 className="text-[#0c264d] font-bold text-lg">
                    Terms to Avoid
                  </h3>
                </div>
                <div className="space-y-3">
                  <div className="p-4 bg-[#f4f4f4]/70 rounded-xl border-l-4 border-[#0c264d]">
                    <h4 className="font-bold text-[#0c264d] text-sm mb-1">
                      &ldquo;Suffers from&rdquo; / &ldquo;Victim of&rdquo;
                    </h4>
                    <p className="text-xs text-slate-700 leading-relaxed">
                      Implies a purely tragic narrative rather than distinguishing a person from specific unmet needs.
                    </p>
                  </div>

                  <div className="p-4 bg-[#f4f4f4]/70 rounded-xl border-l-4 border-[#ffd166]">
                    <h4 className="font-bold text-[#0c264d] text-sm mb-1">
                      &ldquo;High/Low-Functioning&rdquo;
                    </h4>
                    <p className="text-xs text-slate-700 leading-relaxed">
                      Oversimplifies complex strengths and ignores fluctuating support needs across environments; describing specific support needs is clearer and more respectful.
                    </p>
                  </div>

                  <div className="p-4 bg-[#f4f4f4]/70 rounded-xl border-l-4 border-[#0c264d]">
                    <h4 className="font-bold text-[#0c264d] text-sm mb-1">
                      &ldquo;Asperger&rsquo;s&rdquo;
                    </h4>
                    <p className="text-xs text-slate-700 leading-relaxed">
                      Phased out clinically and tied to harmful historical associations, though some adults diagnosed under it still use it personally.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* SECTION 3: SPOTLIGHT QUOTE CARD (Navy/Gold with Smaller Double-Ring Quote Icon) */}
          <div className="bg-[#ffd166]/35 border-2 border-[#ffd166] border-l-8 border-l-[#0c264d] p-8 rounded-xl shadow-sm">
            <div className="flex flex-col sm:flex-row items-start gap-5 max-w-4xl mx-auto">
              <div className="w-10 h-10 rounded-full bg-[#0c264d] text-[#ffd166] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166] mt-0.5">
                <Quote className="w-5 h-5 text-[#ffd166]" color="#ffd166" strokeWidth={2.25} />
              </div>
              <div className="min-w-0">
                <p className="mb-4 italic text-sm leading-relaxed text-[#0c264d]">
                  &ldquo;It is now our charge to explain that regardless of how obvious our autism is to others, it is equally present to the person living it. It is our job to correct those who reject some for being too &lsquo;high-functioning&rsquo; or forget those who are more visibly challenged... To the research community, educators, scientists, psychologists, and regular folks like you and me... the best answer isn&rsquo;t that we&rsquo;re Aspie or that we&rsquo;re autistic.&rdquo;
                </p>
                <p className="mb-3 italic font-bold text-lg text-[#0c264d]">
                  &ldquo;We are the spectrum.&rdquo;
                </p>
                <p className="text-xs font-bold uppercase tracking-wider text-[#0c264d]">
                  — Jennifer Cook O&rsquo;Toole, <i>Autism in Heels</i>
                </p>
              </div>
            </div>
          </div>

          {/* BOTTOM BACK BUTTON */}
          <div className="mt-8 mb-12 flex justify-end w-full clear-both">
            <BackButton />
          </div>

          {/* ===== TAB 2 REFERENCES SECTION ===== */}
          <div className="clear-both mt-16 font-spartan">
            <h3 className="font-bold mb-5 text-xl text-[#0c264d]">References</h3>

            {/* CITED STUDIES: GREEN (Chronological Order) */}
            <div className="mb-6">
              <h4 className="text-sm uppercase tracking-wider text-[#10b981] font-bold mb-3 border-b border-[#10b981] border-opacity-20 pb-1">
                Cited Studies &amp; Statistics
              </h4>
              <div className="text-xs space-y-3 text-slate-600 leading-relaxed" style={{ textIndent: 0 }}>
                <p>1. Singer, J. (2017). <i>NeuroDiversity: The Birth of an Idea</i>. Judy Singer (originally developed in 1998 thesis).</p>
                <p>2. Taboas, A., Doepke, K., &amp; Zimmerman, C. (2023). Preferences for identity-first versus person-first language in a US sample of autism stakeholders. <i>Autism</i>, 27(2), 565–570.</p>
                <p>3. Systematic Review of Preferences for Identity-First and Person-First Language Among Autistic Adults. (2025). <i>Journal of Autism and Developmental Disorders</i> (PMID 41389164).</p>
              </div>
            </div>

            {/* BACKGROUND SOURCES: CYAN */}
            <div>
              <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
                Background Sources
              </h4>
              <ul className="list-none text-xs space-y-3 text-slate-600 leading-relaxed p-0 m-0" style={{ textIndent: 0 }}>
                <li>Autistic Self Advocacy Network (ASAN). <i>Identity-First Language</i>. National advocacy organization run by and for autistic individuals.</li>
                <li>Bottema-Beutel, K., Kapp, S. K., Lester, J. N., Sasson, N. J., &amp; Hand, B. N. (2021). Avoiding ableist language: Suggestions for autism researchers. <i>Autism in Adulthood</i>.</li>
                <li>O&rsquo;Toole, J. C. (2018). <i>Autism in Heels: The Untold Story of a Female Life on the Spectrum</i>. Skyhorse Publishing.</li>
                <li>Walker, N. (2021). <i>Neuroqueer Heresies: Notes on the Neurodiversity Paradigm, Autistic Empowerment, and Postnormal Possibilities</i>. Autonomous Press.</li>
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* ============================================================ */}
      {/* TAB 3: CONTEXT & HISTORY (2-Color Pairing: Gold + Canva Slate) */}
      {/* ============================================================ */}
      {activeTab === 'context' && (
        <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-500">
          {/* SECTION 1: VIDEO OVERVIEW (V5 Style B: Dark Slate Feature Card) */}
          <div className="bg-slate-900 p-6 rounded-lg shadow-lg max-w-2xl mx-auto w-full my-6">
            <h3 className="text-white font-bold mb-4 text-xl text-center font-spartan">
              Video: Understanding Autism
            </h3>
            <div className="relative w-full overflow-hidden pt-[56.25%] rounded-md shadow-2xl">
              <iframe
                className="absolute top-0 left-0 w-full h-full"
                src="https://www.youtube.com/embed/MTW7H5UQ8Ts?rel=0"
                title="YouTube video about understanding autism"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>

          {/* SECTION 2: PREVALENCE & DEMOGRAPHICS (Gold Card + Inverted Slate/Gold Double Rings & Rounded Squares) */}
          <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              Prevalence and Demographics
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-5xl mx-auto mb-6">
              {/* Standard Badge: Slate fill + Gold icon/ring */}
              <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
                <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#576d8e]"></div>
                <div className="w-10 h-10 rounded-full bg-[#576d8e] text-[#ffd166] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166] mt-0.5">
                  <BarChart3 className="w-5 h-5 text-[#ffd166]" color="#ffd166" strokeWidth={2.25} />
                </div>
                <div className="pr-2 flex-1 min-w-0">
                  <h3 className="text-[#0c264d] font-bold text-base mb-2">Current Statistics</h3>
                  <p className="text-sm text-slate-700 leading-relaxed mb-3">
                    In its 2025 report (2022 surveillance data across 16 sites), the CDC estimated autism in about <strong className="text-[#0c264d]">1 in 31 U.S. 8-year-olds (3.2%)</strong>—up from 1 in 36 in 2020.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">12</sup> Globally, a 2025 <i>Lancet Psychiatry</i> analysis estimated <strong className="text-[#0c264d]">61.8 million</strong> autistic people worldwide (about 1 in 127 across all ages).<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">11</sup>
                  </p>
                  <p className="text-xs bg-[#ffd166]/30 p-2.5 rounded-lg text-[#0c264d] leading-relaxed">
                    <strong>Why the rise?</strong> Broadened diagnostic criteria, earlier screening (children born in 2018 were 1.7 times as likely as those born in 2014 to be identified by age 4), and a <strong className="text-[#0c264d]">450% surge</strong> in diagnoses among young adults ages 26–34 between 2011 and 2022.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">8, 12</sup>
                  </p>
                </div>
              </div>

              {/* Inverted Badge: Gold fill + Explicit Navy icon + Slate ring */}
              <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
                <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
                <div className="w-10 h-10 rounded-full bg-[#ffd166] text-[#0c264d] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#576d8e] mt-0.5">
                  <Scale className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
                </div>
                <div className="pr-2 flex-1 min-w-0">
                  <h3 className="text-[#0c264d] font-bold text-base mb-2">Evolving Sex &amp; Gender Ratios</h3>
                  <p className="text-sm text-slate-700 leading-relaxed mb-3">
                    In 2022 U.S. childhood surveillance, boys were identified <strong className="text-[#0c264d]">3.4 times</strong> as often as girls (narrowing from 4.2:1 in 2018).<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">12</sup> Yet a landmark 2026 Swedish population study in <i>BMJ</i> found that as women catch up in adolescence and adulthood, the cumulative ratio narrowed to <strong className="text-[#0c264d]">1.2:1 by age 20</strong>.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">13</sup>
                  </p>
                  <p className="text-xs bg-[#576d8e]/10 p-2.5 rounded-lg text-slate-700 leading-relaxed">
                    U.S. health-system data likewise show female diagnosis rates rising faster than male rates (305% vs. 185% in youth), pointing to longstanding diagnostic bias and camouflaging—explored further in the <strong>Diagnosis</strong> section.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">8</sup>
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl border border-[#ffd166]/70 shadow-sm max-w-5xl mx-auto">
              <h3 className="text-[#0c264d] font-bold mb-2 text-base text-center">
                Populations Facing Delayed Diagnosis or Service Gaps
              </h3>
              <p className="text-xs text-slate-700 text-center max-w-3xl mx-auto mb-5 leading-relaxed">
                While recent U.S. childhood screening has closed historical racial gaps in early identification (with 2022 rates higher in Asian/Pacific Islander, American Indian/Alaska Native, Black, and Hispanic children than White children),<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">12</sup> significant inequities persist in adult diagnosis, misdiagnosis, and equitable access to support:<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">8</sup>
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
                <div className="p-4 bg-[#f4f4f4]/70 rounded-xl border border-gray-200 flex flex-col items-center text-center">
                  <div className="w-10 h-10 rounded-lg bg-[#576d8e] text-[#ffd166] flex items-center justify-center shrink-0 shadow-sm mb-2">
                    <Users className="w-5 h-5 text-[#ffd166]" color="#ffd166" strokeWidth={2.25} />
                  </div>
                  <div className="font-bold text-[#0c264d] text-sm">Women &amp; Girls</div>
                </div>

                <div className="p-4 bg-[#f4f4f4]/70 rounded-xl border border-gray-200 flex flex-col items-center text-center">
                  <div className="w-10 h-10 rounded-lg bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 flex items-center justify-center shrink-0 shadow-sm mb-2">
                    <UserCheck className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
                  </div>
                  <div className="font-bold text-[#0c264d] text-sm">Adults</div>
                </div>

                <div className="p-4 bg-[#f4f4f4]/70 rounded-xl border border-gray-200 flex flex-col items-center text-center">
                  <div className="w-10 h-10 rounded-lg bg-[#576d8e] text-[#ffd166] flex items-center justify-center shrink-0 shadow-sm mb-2">
                    <Compass className="w-5 h-5 text-[#ffd166]" color="#ffd166" strokeWidth={2.25} />
                  </div>
                  <div className="font-bold text-[#0c264d] text-sm">Lower Income</div>
                </div>

                <div className="p-4 bg-[#f4f4f4]/70 rounded-xl border border-gray-200 flex flex-col items-center text-center">
                  <div className="w-10 h-10 rounded-lg bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 flex items-center justify-center shrink-0 shadow-sm mb-2">
                    <Globe className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
                  </div>
                  <div className="font-bold text-[#0c264d] text-sm">Underserved Adults</div>
                </div>
              </div>
            </div>
          </section>

          {/* SECTION 3: WHAT CAUSES AUTISM (Canva Slate Card + Preserved Oversized Graphic + Slate/Gold Myth Panel) */}
          <section className="bg-[#576d8e]/15 border-2 border-[#576d8e] rounded-xl p-6 shadow-sm flow-root">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              What Causes Autism?
            </h2>

            {/* Preserved Oversized Full-Width Diagram (> w-96) */}
            <ImageWithFallback
              src="/images/autism/autism-overview-genetics.webp"
              alt="Genetics and autism chromosomes illustration"
              className="block mx-auto w-full max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#576d8e]"
            />

            <p className="text-sm text-slate-700 leading-relaxed mb-8 text-center max-w-3xl mx-auto">
              Autism is a complex neurodevelopmental condition with no single cause. Multi-country cohort research covering more than 2 million individuals indicates autism is <strong className="text-[#0c264d]">highly heritable (around 80%)</strong>,<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">5</sup> and a 2024 Baby Siblings Research Consortium study of 1,605 infants confirmed a <strong className="text-[#0c264d]">20.2%</strong> familial recurrence rate for younger siblings.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">9</sup> Rather than one &ldquo;autism gene,&rdquo; hundreds of common and rare genetic variants interact with early prenatal biological factors—with a 2025 <i>Nature Genetics</i> analysis of over 5,000 autistic individuals mapping four biologically distinct trait-and-genetic subtypes.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">10</sup> Genetics, epigenetics, brain development, and prenatal factors are explained in detail in the <strong>Causes</strong> section.
            </p>

            <div className="bg-white border-2 border-[#576d8e] rounded-xl p-5 max-w-4xl mx-auto shadow-sm">
              <div className="flex items-center justify-center gap-2 mb-4">
                <div className="w-10 h-10 rounded-lg bg-[#576d8e] text-[#ffd166] flex items-center justify-center shrink-0 shadow-sm">
                  <ShieldAlert className="w-5 h-5 text-[#ffd166]" color="#ffd166" strokeWidth={2.25} />
                </div>
                <h3 className="font-bold text-[#0c264d] text-sm uppercase tracking-wider">
                  What Does NOT Cause Autism
                </h3>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="bg-[#f4f4f4]/70 p-3.5 rounded-lg border-l-4 border-[#576d8e] text-xs text-slate-700 leading-relaxed">
                  <strong className="text-[#0c264d]">Vaccines:</strong> Thoroughly debunked across studies covering over 1.25 million children and a 657,461-child Danish nationwide cohort.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">4, 6</sup>
                </div>
                <div className="bg-[#f4f4f4]/70 p-3.5 rounded-lg border-l-4 border-[#ffd166] text-xs text-slate-700 leading-relaxed">
                  <strong className="text-[#0c264d]">Parenting Style:</strong> Emotional warmth or attachment styles do not cause autism.
                </div>
                <div className="bg-[#f4f4f4]/70 p-3.5 rounded-lg border-l-4 border-[#ffd166] text-xs text-slate-700 leading-relaxed">
                  <strong className="text-[#0c264d]">Childhood Trauma:</strong> Trauma can co-occur and requires compassionate care, but it does not cause autism.
                </div>
                <div className="bg-[#f4f4f4]/70 p-3.5 rounded-lg border-l-4 border-[#576d8e] text-xs text-slate-700 leading-relaxed">
                  <strong className="text-[#0c264d]">Diet:</strong> Nutrition influences physical comfort and GI health, but it does not cause autism.
                </div>
              </div>
            </div>
          </section>

          {/* SECTION 4: PIONEERS & MODERN MILESTONES OF AUTISM RESEARCH (Gold Card + Inverted Slate/Gold Double-Ring Directory Cards) */}
          <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
            <h2 className="text-[#0c264d] font-bold mb-4 text-2xl text-center">
              Pioneers &amp; Modern Milestones of Autism Research
            </h2>

            <p className="text-sm text-slate-700 leading-relaxed mb-8 text-center max-w-3xl mx-auto">
              Understanding of autism has transformed dramatically over the past eight decades—from early clinical case descriptions to 2020s precision genomics, whole-body medical research, and autistic-led advocacy. Select a domain below for the full historical timeline and deeper coverage across Brainopedia.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Psychiatric & Diagnostic (Slate Badge) */}
              <div className="bg-white p-6 rounded-xl border-t-4 border-[#576d8e] shadow-sm flex flex-col h-full">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-[#576d8e] text-[#ffd166] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166]">
                    <BookOpen className="w-5 h-5 text-[#ffd166]" color="#ffd166" strokeWidth={2.25} />
                  </div>
                  <h3 className="text-[#0c264d] font-bold text-lg">Psychiatric &amp; Diagnostic</h3>
                </div>
                <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 flex-grow mb-5 leading-relaxed">
                  <li>
                    <strong className="text-[#0c264d]">Leo Kanner &amp; Hans Asperger:</strong> Authored the earliest clinical case descriptions in 1943<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup> and 1944.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup>
                  </li>
                  <li>
                    <strong className="text-[#0c264d]">Dr. Bernard Rimland:</strong> Dismantled the harmful &ldquo;refrigerator mother&rdquo; theory in 1964, reframing autism as biological.
                  </li>
                  <li>
                    <strong className="text-[#0c264d]">Drs. Lorna Wing, Judith Gould &amp; Catherine Lord:</strong> Established the spectrum concept and co-developed the ADOS and ADI-R diagnostic standards.
                  </li>
                  <li>
                    <strong className="text-[#0c264d]">2020s Evolution:</strong> DSM-5-TR updates, the 2022 <i>Lancet</i> Commission on individualized stepped care and high-support-needs visibility,<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">7</sup> and rapid progress recognizing women and late-diagnosed adults (expanded in the <strong>Diagnosis</strong> section).
                  </li>
                </ul>
                <button
                  type="button"
                  onClick={() => setCurrentArticle?.('autism-history-psychiatry')}
                  className="mt-auto px-4 py-2 bg-[#ffd166] text-[#0c264d] rounded hover:bg-[#0c264d] hover:text-white transition-colors font-bold text-sm text-center w-full sm:w-auto self-start"
                >
                  Read more →
                </button>
              </div>

              {/* Genetics & Neurobiology (Inverted Gold Badge) */}
              <div className="bg-white p-6 rounded-xl border-t-4 border-[#ffd166] shadow-sm flex flex-col h-full">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-[#ffd166] text-[#0c264d] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#576d8e]">
                    <Dna className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
                  </div>
                  <h3 className="text-[#0c264d] font-bold text-lg">Genetics &amp; Neurobiology</h3>
                </div>
                <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 flex-grow mb-5 leading-relaxed">
                  <li>
                    <strong className="text-[#0c264d]">Drs. Susan Folstein &amp; Michael Rutter:</strong> Demonstrated genetic heritability in their landmark 1977 twin study.
                  </li>
                  <li>
                    <strong className="text-[#0c264d]">Drs. Margaret Bauman, Eric Courchesne &amp; A. Jean Ayres:</strong> Pioneered early brain neuroanatomy and Sensory Integration Theory.
                  </li>
                  <li>
                    <strong className="text-[#0c264d]">Dr. Thomas Bourgeron &amp; Dr. Wendy Chung:</strong> Mapped synaptic genes and <i>de novo</i> genetic variations across large cohorts.
                  </li>
                  <li>
                    <strong className="text-[#0c264d]">2020s Evolution:</strong> Multi-million-person heritability datasets, 2024 sibling recurrence benchmarks, and 2025 <i>Nature Genetics</i> mapping of four biologically distinct genetic-trait subtypes<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">10</sup> (expanded in the <strong>Causes</strong> section).
                  </li>
                </ul>
                <button
                  type="button"
                  onClick={() => setCurrentArticle?.('autism-history-neurobiology')}
                  className="mt-auto px-4 py-2 bg-[#ffd166] text-[#0c264d] rounded hover:bg-[#0c264d] hover:text-white transition-colors font-bold text-sm text-center w-full sm:w-auto self-start"
                >
                  Read more →
                </button>
              </div>

              {/* Whole-Body & Medical (Inverted Gold Badge) */}
              <div className="bg-white p-6 rounded-xl border-t-4 border-[#ffd166] shadow-sm flex flex-col h-full">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-[#ffd166] text-[#0c264d] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#576d8e]">
                    <Stethoscope className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
                  </div>
                  <h3 className="text-[#0c264d] font-bold text-lg">Whole-Body &amp; Medical</h3>
                </div>
                <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 flex-grow mb-5 leading-relaxed">
                  <li>
                    <strong className="text-[#0c264d]">Dr. Martha Herbert:</strong> Advanced a systems-biology lens examining how whole-body inflammation and physical health influence brain signaling.
                  </li>
                  <li>
                    <strong className="text-[#0c264d]">Drs. Timothy Buie &amp; Alessio Fasano:</strong> Established pediatric GI pain consensus guidelines and foundational gut-barrier biology.
                  </li>
                  <li>
                    <strong className="text-[#0c264d]">Drs. S. Jill James &amp; Richard Frye:</strong> Investigated oxidative stress, glutathione metabolism, and cerebral folate transport.
                  </li>
                  <li>
                    <strong className="text-[#0c264d]">2020s Evolution:</strong> Large-scale gut-brain metagenomics, longitudinal birth cohorts, and heightened clinical-trial scrutiny separating validated GI/sleep care from unproven commercial claims (expanded in <strong>Medical &amp; Biomedical Support</strong>).
                  </li>
                </ul>
                <button
                  type="button"
                  onClick={() => setCurrentArticle?.('autism-history-medical')}
                  className="mt-auto px-4 py-2 bg-[#ffd166] text-[#0c264d] rounded hover:bg-[#0c264d] hover:text-white transition-colors font-bold text-sm text-center w-full sm:w-auto self-start"
                >
                  Read more →
                </button>
              </div>

              {/* Cognition & Self-Advocacy (Slate Badge) */}
              <div className="bg-white p-6 rounded-xl border-t-4 border-[#576d8e] shadow-sm flex flex-col h-full">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-[#576d8e] text-[#ffd166] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166]">
                    <Megaphone className="w-5 h-5 text-[#ffd166]" color="#ffd166" strokeWidth={2.25} />
                  </div>
                  <h3 className="text-[#0c264d] font-bold text-lg">Cognition &amp; Self-Advocacy</h3>
                </div>
                <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 flex-grow mb-5 leading-relaxed">
                  <li>
                    <strong className="text-[#0c264d]">Drs. Simon Baron-Cohen &amp; Laurent Mottron:</strong> Explored cognitive strengths including systemizing and Enhanced Perceptual Functioning.
                  </li>
                  <li>
                    <strong className="text-[#0c264d]">Jim Sinclair:</strong> Early self-advocate whose foundational 1993 essay &ldquo;Don&rsquo;t Mourn For Us&rdquo; helped catalyze the autistic rights movement.
                  </li>
                  <li>
                    <strong className="text-[#0c264d]">Dr. Damian Milton:</strong> Autistic sociologist who formulated the &ldquo;Double Empathy Problem&rdquo; explaining mutual cross-neurotype misunderstandings.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup>
                  </li>
                  <li>
                    <strong className="text-[#0c264d]">2020s Evolution:</strong> Growing participatory research co-led by autistic scholars and 2024–2026 empirical studies refining how communication rapport works across neurotypes (expanded in <strong>Neurodiversity &amp; Support</strong>).
                  </li>
                </ul>
                <button
                  type="button"
                  onClick={() => setCurrentArticle?.('autism-history-advocacy')}
                  className="mt-auto px-4 py-2 bg-[#ffd166] text-[#0c264d] rounded hover:bg-[#0c264d] hover:text-white transition-colors font-bold text-sm text-center w-full sm:w-auto self-start"
                >
                  Read more →
                </button>
              </div>
            </div>
          </section>

          {/* BOTTOM BACK BUTTON */}
          <div className="mt-8 mb-12 flex justify-end w-full clear-both">
            <BackButton />
          </div>

          {/* ===== TAB 3 REFERENCES SECTION ===== */}
          <div className="clear-both mt-16 font-spartan">
            <h3 className="font-bold mb-5 text-xl text-[#0c264d]">References</h3>

            {/* CITED STUDIES: GREEN (Chronological Order) */}
            <div className="mb-6">
              <h4 className="text-sm uppercase tracking-wider text-[#10b981] font-bold mb-3 border-b border-[#10b981] border-opacity-20 pb-1">
                Cited Studies &amp; Statistics
              </h4>
              <div className="text-xs space-y-3 text-slate-600 leading-relaxed" style={{ textIndent: 0 }}>
                <p>1. Kanner, L. (1943). Autistic disturbances of affective contact. <i>Nervous Child</i>, 2, 217–250.</p>
                <p>2. Asperger, H. (1944). Die &lsquo;Autistischen Psychopathen&rsquo; im Kindesalter. <i>Archiv für Psychiatrie und Nervenkrankheiten</i>, 117, 76–136.</p>
                <p>3. Milton, D. E. M. (2012). On the ontological status of autism: The &lsquo;double empathy problem.&rsquo; <i>Disability &amp; Society</i>, 27(6), 883–887.</p>
                <p>4. Taylor, L. E., Swerdfeger, A. L., &amp; Eslick, G. D. (2014). Vaccines are not associated with autism: An evidence-based meta-analysis of case-control and cohort studies. <i>Vaccine</i>, 32(29), 3623–3629.</p>
                <p>5. Bai, D., Yip, B. H. K., Windham, G. C., et al. (2019). Association of genetic and environmental factors with autism in a 5-country cohort. <i>JAMA Psychiatry</i>, 76(10), 1035–1043.</p>
                <p>6. Hviid, A., Hansen, J. V., Frisch, M., &amp; Melbye, M. (2019). Measles, mumps, rubella vaccination and autism: A nationwide cohort study. <i>Annals of Internal Medicine</i>, 170(8), 513–520.</p>
                <p>7. Lord, C., Charman, T., Havdahl, A., et al. (2022). The Lancet Commission on the future of care and clinical research in autism. <i>The Lancet</i>, 399(10321), 271–334.</p>
                <p>8. Grosvenor, L. P., Croen, L. A., Lynch, F. L., et al. (2024). Autism diagnosis among US children and adults, 2011–2022. <i>JAMA Network Open</i>, 7(10), e2442218.</p>
                <p>9. Ozonoff, S., Young, G. S., Bradshaw, J., et al. (2024). Familial recurrence of autism: Updates from the Baby Siblings Research Consortium. <i>Pediatrics</i>, 154(2), e2023065297.</p>
                <p>10. Litman, A., Sauerwald, N., Snyder, L. G., et al. (2025). Decomposition of phenotypic heterogeneity in autism reveals underlying genetic programs. <i>Nature Genetics</i> (doi:10.1038/s41588-025-02224-z).</p>
                <p>11. Santomauro, D. F., Erskine, H. E., Mantilla Herrera, A. M., et al. (2025). The global epidemiology and health burden of the autism spectrum: findings from the Global Burden of Disease Study 2021. <i>The Lancet Psychiatry</i>, 12(2), 111–121.</p>
                <p>12. Shaw, K. A., Williams, S., Patrick, M. E., et al. (2025). Prevalence and early identification of autism spectrum disorder among children aged 4 and 8 years—Autism and Developmental Disabilities Monitoring Network, 16 sites, United States, 2022. <i>MMWR Surveillance Summaries</i>, 74(2), 1–22.</p>
                <p>13. Fyfe, C., et al. (2026). Time trends in the male to female ratio for autism incidence: population based, prospectively collected, birth cohort study. <i>BMJ</i>, 392, e084164.</p>
              </div>
            </div>

            {/* BACKGROUND SOURCES: CYAN */}
            <div>
              <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
                Background Sources
              </h4>
              <ul className="list-none text-xs space-y-3 text-slate-600 leading-relaxed p-0 m-0" style={{ textIndent: 0 }}>
                <li>American Psychiatric Association. (2022). <i>Diagnostic and Statistical Manual of Mental Disorders</i> (5th ed., text rev.). American Psychiatric Publishing.</li>
                <li>Autistic Self Advocacy Network (ASAN). <i>About Autism</i>. National advocacy organization run by and for autistic individuals.</li>
                <li>Folstein, S., &amp; Rutter, M. (1977). Infantile autism: A genetic study of 21 twin pairs. <i>Journal of Child Psychology and Psychiatry</i>.</li>
                <li>Loomes, R., Hull, L., &amp; Mandy, W. P. L. (2017). What is the male-to-female ratio in autism spectrum disorder? A systematic review and meta-analysis. <i>Journal of the American Academy of Child &amp; Adolescent Psychiatry</i>.</li>
                <li>Nuances of double empathy in autistic and non-autistic people: examination using the empathic accuracy paradigm. (2026). <i>Molecular Autism</i>, 17(1), 34.</li>
                <li>Silverman, C. (2012). <i>Understanding Autism: Parents, Doctors, and the History of a Disorder</i>. Princeton University Press.</li>
              </ul>
            </div>
          </div>
        </div>
      )}
    </article>
  );
}