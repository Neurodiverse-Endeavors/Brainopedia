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
      onClick={() => setCurrentArticle?.('autism')}
      className="bg-[#ffd166] hover:bg-[#0c264d] text-[#0c264d] hover:text-white font-normal py-3 px-6 rounded-lg transition-colors duration-200 flex items-center gap-2 whitespace-nowrap shrink-0 shadow-sm"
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
          <div className="bg-[#2abcd4]/20 border-2 border-[#2abcd4] rounded-xl p-6 shadow-sm">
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
                According to 2023 CDC surveillance data, autism is identified in approximately 1 in 36 children in the United States.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup> Rising identification rates over the past two decades reflect broader public awareness, expanded diagnostic criteria, and improved recognition across diverse communities rather than a sudden increase in prevalence.
              </p>
            </div>

            {/* Key Facts: Inverted Navy / Cyan Rounded-Square Feature Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-4xl mx-auto mb-6">
              <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
                <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
                <div className="w-12 h-12 rounded-lg bg-[#0c264d] text-[#2abcd4] flex items-center justify-center shrink-0 shadow-sm">
                  <Clock className="w-6 h-6" />
                </div>
                <div className="pr-2">
                  <h3 className="text-[#0c264d] font-bold text-sm mb-1">Lifelong Neurotype</h3>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    Autism is a lifelong condition, though strengths, coping tools, and daily support needs evolve as environments and life stages change.
                  </p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
                <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]"></div>
                <div className="w-12 h-12 rounded-lg bg-[#2abcd4] text-[#0c264d] flex items-center justify-center shrink-0 shadow-sm">
                  <Brain className="w-6 h-6" />
                </div>
                <div className="pr-2">
                  <h3 className="text-[#0c264d] font-bold text-sm mb-1">Neurological Difference</h3>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    Not a disease or mental illness—autism represents a fundamental, natural difference in how the nervous system develops and processes information.
                  </p>
                </div>
              </div>
            </div>

            {/* Important Callout (Navy/Cyan) */}
            <div className="bg-white border-l-4 border-[#0c264d] p-4 rounded-lg shadow-sm max-w-4xl mx-auto flex items-start gap-3">
              <ShieldCheck className="w-5 h-5 text-[#0c264d] shrink-0 mt-0.5" />
              <p className="text-sm text-slate-700 leading-relaxed">
                <strong className="text-[#0c264d]">Important:</strong> Autism is not caused by poor parenting, vaccines, or other debunked myths. It is a natural neurological variation that deserves understanding, acceptance, and appropriate support.
              </p>
            </div>
          </div>

          {/* SECTION 2: CORE FEATURES (Navy Card + Centered w-96 Graphic + Icon-Free 3D Accent Borders) */}
          <div className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              Core Features of Autism
            </h2>

            <ImageWithFallback
              src="/images/autism/autism-overview-venn.webp"
              alt="Autism core features Venn diagram"
              className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#0c264d]"
            />

            <p className="text-sm text-slate-700 leading-relaxed mb-8 text-center max-w-3xl mx-auto">
              According to the DSM-5-TR clinical framework, autism is identified through two main categories of characteristics present from early childhood:<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup>
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-5xl mx-auto">
              <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
                <div className="pl-2">
                  <h3 className="text-[#0c264d] font-bold text-base mb-3 border-b border-gray-100 pb-2">
                    1. Persistent Differences in Social Communication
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
                    2. Focused &amp; Repetitive Patterns of Behavior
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
          </div>

          {/* SECTION 3: UNDERSTANDING THE SPECTRUM (Cyan Card + Centered w-96 Graphic + 2-Color CSS Diamonds) */}
          <div className="bg-[#2abcd4]/20 border-2 border-[#2abcd4] rounded-xl p-6 shadow-sm">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              Understanding &ldquo;The Spectrum&rdquo;
            </h2>

            <ImageWithFallback
              src="/images/autism/autism-overview-rainbowgoldinfinity.webp"
              alt="Rainbow and gold infinity symbol representing autism spectrum diversity"
              className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#2abcd4]"
            />

            <p className="text-sm text-slate-700 leading-relaxed mb-8 text-center max-w-3xl mx-auto">
              The autism spectrum is not a linear scale from &ldquo;mild&rdquo; to &ldquo;severe.&rdquo; Instead, it represents the diverse ways autism manifests across multiple dimensions—giving each autistic person a unique profile of strengths and support needs.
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
                    <p className="text-xs text-slate-700 leading-relaxed">Dynamic needs ranging from light accommodations to substantial daily support.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* SECTION 4: SUPPORT LEVELS (Navy Card + Icon-Free 3D Accent Borders — Alternating Navy/Cyan) */}
          <div className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm">
            <h2 className="text-[#0c264d] font-bold mb-4 text-2xl text-center">
              DSM-5-TR Support Levels
            </h2>

            <p className="text-sm text-slate-700 leading-relaxed mb-8 text-center max-w-3xl mx-auto">
              The DSM-5-TR specifies three support levels based on the accommodations an individual needs.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup> Support needs often vary across domains (social communication versus sensory and routine needs) and can shift over time or across environments—these levels are descriptive snapshots, not rigid labels.
            </p>

            <div className="space-y-4 max-w-4xl mx-auto">
              <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]"></div>
                <div className="pl-2">
                  <h3 className="text-[#0c264d] font-bold text-sm mb-1 border-b border-gray-100 pb-1">
                    Level 1: Requiring Support
                  </h3>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    Without accommodations, social communication differences and sudden transitions create noticeable friction. Clear expectations, sensory tools, and executive-function scaffolding foster strong daily independence.
                  </p>
                </div>
              </div>

              <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
                <div className="pl-2">
                  <h3 className="text-[#0c264d] font-bold text-sm mb-1 border-b border-gray-100 pb-1">
                    Level 2: Requiring Substantial Support
                  </h3>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    Marked differences in verbal and nonverbal communication and stronger distress around unexpected change are present even with supports in place, benefiting from structured communication and sensory accommodations.
                  </p>
                </div>
              </div>

              <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]"></div>
                <div className="pl-2">
                  <h3 className="text-[#0c264d] font-bold text-sm mb-1 border-b border-gray-100 pb-1">
                    Level 3: Requiring Very Substantial Support
                  </h3>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    Significant communication, sensory, and transition support needs impact nearly every daily environment—making individualized AAC access, consistent routines, and dedicated support essential for thriving.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* SECTION 5: CHALLENGES & STRENGTHS (Cyan Card + 2-Color Navy/Cyan CSS Dots) */}
          <div className="bg-[#2abcd4]/20 border-2 border-[#2abcd4] rounded-xl p-6 shadow-sm">
            <h2 className="text-[#0c264d] font-bold mb-4 text-2xl text-center">
              Challenges and Strengths
            </h2>

            <p className="text-sm text-slate-700 leading-relaxed mb-6 text-center max-w-3xl mx-auto">
              Autism involves both genuine everyday barriers and notable strengths, with a balance that varies uniquely among individuals:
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
                    <p className="text-xs text-slate-700 leading-relaxed">Co-occurring anxiety, exhaustion, and mental health challenges</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-2.5 h-2.5 rounded-full bg-[#0c264d] mt-1.5 shrink-0"></div>
                    <p className="text-xs text-slate-700 leading-relaxed">Facing stigma, bullying, and social rejection</p>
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
          </div>

          {/* BOTTOM BACK BUTTON */}
          <div className="mt-8 mb-12 flex justify-end w-full clear-both">
            <BackButton />
          </div>

          {/* ===== TAB 1 REFERENCES SECTION ===== */}
          <div className="clear-both mt-16 font-spartan">
            <h3 className="font-bold mb-5 text-xl text-[#0c264d]">References</h3>

            {/* CITED STUDIES: GREEN */}
            <div className="mb-6">
              <h4 className="text-sm uppercase tracking-wider text-[#10b981] font-bold mb-3 border-b border-[#10b981] border-opacity-20 pb-1">
                Cited Studies &amp; Statistics
              </h4>
              <div className="text-xs space-y-3 text-slate-600 leading-relaxed" style={{ textIndent: 0 }}>
                <p>1. Maenner, M. J., et al. (2023). Prevalence and characteristics of autism spectrum disorder among children aged 8 years—Autism and Developmental Disabilities Monitoring Network, 11 sites, United States, 2020. <i>MMWR Surveillance Summaries</i> (CDC).</p>
                <p>2. American Psychiatric Association. (2022). <i>Diagnostic and Statistical Manual of Mental Disorders</i> (5th ed., text rev.). American Psychiatric Publishing.</p>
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
                <li>World Health Organization. (2019). <i>International Statistical Classification of Diseases and Related Health Problems</i> (11th ed.). World Health Organization.</li>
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
          {/* SECTION 1: NEURODIVERSITY PARADIGM (Navy Card + Centered w-96 Graphic + Icon-Free 3D Accent Borders) */}
          <div className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              The Neurodiversity Paradigm
            </h2>

            <ImageWithFallback
              src="/images/autism/autism-overview-NDparadigm.webp"
              alt="Neurodiversity paradigm concept"
              className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#0c264d]"
            />

            <p className="text-sm text-slate-700 leading-relaxed mb-8 text-center max-w-3xl mx-auto">
              Many autistic individuals and advocates embrace the neurodiversity paradigm, which views autism as a natural variation in human neurology rather than a disorder or deficit that needs to be &ldquo;cured.&rdquo; Pioneered by autistic sociologist Judy Singer in the 1990s,<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup> this perspective has fundamentally reshaped how society understands autism.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-5xl mx-auto mb-6">
              <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
                <div className="pl-2">
                  <h3 className="text-[#0c264d] font-bold text-sm mb-1 border-b border-gray-100 pb-1">
                    Natural Variation
                  </h3>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    Autism is a natural neurological difference and form of human diversity, not a disease.
                  </p>
                </div>
              </div>

              <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
                <div className="pl-2">
                  <h3 className="text-[#0c264d] font-bold text-sm mb-1 border-b border-gray-100 pb-1">
                    Accommodation
                  </h3>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    Prioritizes responsive support, communication access, and dignity rather than trying to &ldquo;fix&rdquo; people.
                  </p>
                </div>
              </div>

              <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
                <div className="pl-2">
                  <h3 className="text-[#0c264d] font-bold text-sm mb-1 border-b border-gray-100 pb-1">
                    Removing Barriers
                  </h3>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    Recognizes that disability often arises from inaccessible environments, sensory hostility, and societal barriers.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-[#ffd166]/45 border-l-4 border-[#0c264d] p-4 rounded-lg shadow-sm max-w-5xl mx-auto">
              <p className="text-sm text-slate-700 leading-relaxed">
                <strong className="text-[#0c264d]">Important Note:</strong> The neurodiversity paradigm does not deny that autism comes with genuine challenges or that many autistic people rely on significant support. Rather, it advocates for supporting autistic people in ways that respect their neurological differences.
              </p>
            </div>
          </div>

          {/* SECTION 2: LANGUAGE & TERMINOLOGY (Yellow Card + Centered w-96 Graphic + Inverted Navy/Gold Badges) */}
          <div className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              Language and Terminology
            </h2>

            <ImageWithFallback
              src="/images/autism/autism-overview-NDlabels.webp"
              alt="Neurodivergent Labels tag graphic"
              className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#ffd166]"
            />

            <p className="text-sm text-slate-700 leading-relaxed mb-8 text-center max-w-3xl mx-auto">
              How we talk about autism matters. While language preferences vary within the autistic community, many autistic adults prefer identity-first language because autism is an inseparable part of who they are rather than an add-on.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
              {/* Terms to Embrace (Navy Badges on White) */}
              <div className="bg-white p-6 rounded-xl border-t-4 border-[#0c264d] shadow-sm">
                <h3 className="text-[#0c264d] font-bold mb-4 text-lg border-b border-gray-100 pb-2">
                  Terms to Embrace
                </h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-4 p-4 bg-[#f4f4f4]/70 rounded-xl border border-gray-200">
                    <div className="w-10 h-10 rounded-lg bg-[#0c264d] text-[#ffd166] flex items-center justify-center shrink-0 shadow-sm">
                      <CheckCircle2 className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-[#0c264d] text-sm mb-1">
                        &ldquo;Autistic person&rdquo; (Identity-First)
                      </h4>
                      <p className="text-xs text-slate-700 leading-relaxed">
                        Preferred by most autistic adults and self-advocates as a respectful, neutral descriptor.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 p-4 bg-[#f4f4f4]/70 rounded-xl border border-gray-200">
                    <div className="w-10 h-10 rounded-lg bg-[#ffd166] text-[#0c264d] flex items-center justify-center shrink-0 shadow-sm border border-[#0c264d]/20">
                      <Sparkles className="w-5 h-5" />
                    </div>
                    <div>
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

              {/* Terms to Avoid (Inverted Gold/Navy Contrast — Zero Pink/Red) */}
              <div className="bg-white p-6 rounded-xl border-t-4 border-[#ffd166] shadow-sm">
                <div className="flex items-center gap-3 mb-4 border-b border-gray-100 pb-2">
                  <div className="w-8 h-8 rounded-lg bg-[#0c264d] text-[#ffd166] flex items-center justify-center shrink-0 shadow-sm">
                    <AlertTriangle className="w-4 h-4" />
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
                      Oversimplifies complex strengths and ignores fluctuating support needs across environments.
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
          </div>

          {/* SECTION 3: SPOTLIGHT QUOTE CARD (Navy/Gold with Double-Ring Quote Icon — No Emoji) */}
          <div className="bg-[#ffd166]/35 border-2 border-[#ffd166] border-l-8 border-l-[#0c264d] p-8 rounded-xl shadow-sm">
            <div className="flex flex-col sm:flex-row items-start gap-5 max-w-4xl mx-auto">
              <div className="w-12 h-12 rounded-full bg-[#0c264d] text-[#ffd166] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166]">
                <Quote className="w-6 h-6" />
              </div>
              <div>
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

            {/* CITED STUDIES: GREEN */}
            <div className="mb-6">
              <h4 className="text-sm uppercase tracking-wider text-[#10b981] font-bold mb-3 border-b border-[#10b981] border-opacity-20 pb-1">
                Cited Studies &amp; Statistics
              </h4>
              <div className="text-xs space-y-3 text-slate-600 leading-relaxed" style={{ textIndent: 0 }}>
                <p>1. Singer, J. (2017). <i>NeuroDiversity: The Birth of an Idea</i>. Judy Singer (originally developed in 1998 thesis).</p>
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
          {/* SECTION 1: VIDEO OVERVIEW (V3 Style B: Dark Slate Feature Card) */}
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

          {/* SECTION 2: PREVALENCE & DEMOGRAPHICS (Yellow Card + Inverted Slate/Gold Double Rings & Rounded Squares) */}
          <div className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              Prevalence and Demographics
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-5xl mx-auto mb-6">
              {/* Standard Badge: Slate fill + Gold icon/ring */}
              <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
                <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#576d8e]"></div>
                <div className="w-12 h-12 rounded-full bg-[#576d8e] text-[#ffd166] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166]">
                  <BarChart3 className="w-6 h-6" />
                </div>
                <div className="pr-2">
                  <h3 className="text-[#0c264d] font-bold text-base mb-2">Current Statistics</h3>
                  <p className="text-sm text-slate-700 leading-relaxed mb-3">
                    As of 2023, the CDC estimates autism affects approximately <strong className="text-[#0c264d]">1 in 36 children (2.8%)</strong> in the United States.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup>
                  </p>
                  <p className="text-xs bg-[#ffd166]/30 p-2.5 rounded-lg text-[#0c264d] leading-relaxed">
                    <strong>Why the increase?</strong> Largely attributed to improved awareness, expanded diagnostic criteria, and better identification.
                  </p>
                </div>
              </div>

              {/* Inverted Badge: Gold fill + Slate/Navy contrast + Slate ring */}
              <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
                <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
                <div className="w-12 h-12 rounded-full bg-[#ffd166] text-[#0c264d] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#576d8e]">
                  <Scale className="w-6 h-6" />
                </div>
                <div className="pr-2">
                  <h3 className="text-[#0c264d] font-bold text-base mb-2">Gender Differences</h3>
                  <p className="text-sm text-slate-700 leading-relaxed mb-3">
                    Autism is diagnosed more frequently in males than females, typically cited around a <strong className="text-[#0c264d]">3–4:1</strong> ratio.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup>
                  </p>
                  <p className="text-xs bg-[#576d8e]/10 p-2.5 rounded-lg text-slate-700 leading-relaxed">
                    Research suggests this reflects diagnostic bias—girls and women often present differently and camouflage autistic traits.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl border border-[#ffd166]/70 shadow-sm max-w-5xl mx-auto">
              <h3 className="text-[#0c264d] font-bold mb-5 text-base text-center">
                Populations Facing Underdiagnosis
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
                <div className="p-4 bg-[#f4f4f4]/70 rounded-xl border border-gray-200 flex flex-col items-center text-center">
                  <div className="w-10 h-10 rounded-lg bg-[#576d8e] text-[#ffd166] flex items-center justify-center shrink-0 shadow-sm mb-2">
                    <Users className="w-5 h-5" />
                  </div>
                  <div className="font-bold text-[#0c264d] text-sm">Women &amp; Girls</div>
                </div>

                <div className="p-4 bg-[#f4f4f4]/70 rounded-xl border border-gray-200 flex flex-col items-center text-center">
                  <div className="w-10 h-10 rounded-lg bg-[#ffd166] text-[#0c264d] flex items-center justify-center shrink-0 shadow-sm mb-2">
                    <UserCheck className="w-5 h-5" />
                  </div>
                  <div className="font-bold text-[#0c264d] text-sm">Adults</div>
                </div>

                <div className="p-4 bg-[#f4f4f4]/70 rounded-xl border border-gray-200 flex flex-col items-center text-center">
                  <div className="w-10 h-10 rounded-lg bg-[#576d8e] text-[#ffd166] flex items-center justify-center shrink-0 shadow-sm mb-2">
                    <Compass className="w-5 h-5" />
                  </div>
                  <div className="font-bold text-[#0c264d] text-sm">Lower Income</div>
                </div>

                <div className="p-4 bg-[#f4f4f4]/70 rounded-xl border border-gray-200 flex flex-col items-center text-center">
                  <div className="w-10 h-10 rounded-lg bg-[#ffd166] text-[#0c264d] flex items-center justify-center shrink-0 shadow-sm mb-2">
                    <Globe className="w-5 h-5" />
                  </div>
                  <div className="font-bold text-[#0c264d] text-sm">POC Communities</div>
                </div>
              </div>
            </div>
          </div>

          {/* SECTION 3: WHAT CAUSES AUTISM (Canva Slate Card + Centered w-96 Graphic + Slate/Gold Myth Panel) */}
          <div className="bg-[#576d8e]/15 border-2 border-[#576d8e] rounded-xl p-6 shadow-sm">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              What Causes Autism?
            </h2>

            <ImageWithFallback
              src="/images/autism/autism-overview-genetics.webp"
              alt="Genetics and autism chromosomes illustration"
              className="block mx-auto w-full max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#576d8e]"
            />

            <p className="text-sm text-slate-700 leading-relaxed mb-8 text-center max-w-3xl mx-auto">
              Autism is a complex neurodevelopmental condition. Current evidence indicates it is <strong className="text-[#0c264d]">highly heritable</strong> (genetics plays a major role, involving multiple interacting genes), with early prenatal environmental factors contributing to brain development—which is why autism frequently runs in families.
            </p>

            <div className="bg-white border-2 border-[#576d8e] rounded-xl p-5 max-w-4xl mx-auto shadow-sm">
              <div className="flex items-center justify-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-lg bg-[#576d8e] text-[#ffd166] flex items-center justify-center shrink-0 shadow-sm">
                  <ShieldAlert className="w-4 h-4" />
                </div>
                <h3 className="font-bold text-[#0c264d] text-sm uppercase tracking-wider">
                  What Does NOT Cause Autism
                </h3>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="bg-[#f4f4f4]/70 p-3.5 rounded-lg border-l-4 border-[#576d8e] text-xs text-slate-700">
                  <strong className="text-[#0c264d]">Vaccines:</strong> Thoroughly debunked across large international studies.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup>
                </div>
                <div className="bg-[#f4f4f4]/70 p-3.5 rounded-lg border-l-4 border-[#ffd166] text-xs text-slate-700">
                  <strong className="text-[#0c264d]">Parenting Style:</strong> Warmth or attachment styles do not cause autism.
                </div>
                <div className="bg-[#f4f4f4]/70 p-3.5 rounded-lg border-l-4 border-[#ffd166] text-xs text-slate-700">
                  <strong className="text-[#0c264d]">Childhood Trauma:</strong> Trauma can co-occur, but it does not cause autism.
                </div>
                <div className="bg-[#f4f4f4]/70 p-3.5 rounded-lg border-l-4 border-[#576d8e] text-xs text-slate-700">
                  <strong className="text-[#0c264d]">Diet:</strong> Nutrition may affect physical comfort, but it does not cause autism.
                </div>
              </div>
            </div>
          </div>

          {/* SECTION 4: PIONEERS OF AUTISM RESEARCH (Yellow Card + Inverted Slate/Gold Double-Ring Directory Cards) */}
          <div className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm">
            <h2 className="text-[#0c264d] font-bold mb-4 text-2xl text-center">
              The Pioneers of Autism Research
            </h2>

            <p className="text-sm text-slate-700 leading-relaxed mb-8 text-center max-w-3xl mx-auto">
              The understanding of autism has evolved drastically over the last century. Select a domain below to explore the key researchers, clinicians, and advocates who shaped our modern understanding of the spectrum.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* 1. Psychiatric & Diagnostic (Slate Badge) */}
              <div className="bg-white p-6 rounded-xl border-t-4 border-[#576d8e] shadow-sm flex flex-col h-full">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-11 h-11 rounded-full bg-[#576d8e] text-[#ffd166] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166]">
                    <BookOpen className="w-5 h-5" />
                  </div>
                  <h3 className="text-[#0c264d] font-bold text-lg">Psychiatric &amp; Diagnostic</h3>
                </div>
                <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 flex-grow mb-5 leading-relaxed">
                  <li>
                    <strong className="text-[#0c264d]">Leo Kanner &amp; Hans Asperger:</strong> Authored the earliest clinical descriptions in 1943<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">4</sup> and 1944.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">5</sup>
                  </li>
                  <li>
                    <strong className="text-[#0c264d]">Dr. Bernard Rimland:</strong> Dismantled the harmful &ldquo;refrigerator mother&rdquo; theory in 1964.
                  </li>
                  <li>
                    <strong className="text-[#0c264d]">Drs. Lorna Wing &amp; Judith Gould:</strong> Coined the concept of the &ldquo;Autism Spectrum&rdquo; and the Triad of Impairments.
                  </li>
                  <li>
                    <strong className="text-[#0c264d]">Dr. Catherine Lord:</strong> Co-developed the ADOS and ADI-R, the global gold-standard diagnostic tools.
                  </li>
                </ul>
                <button
                  onClick={() => setCurrentArticle?.('autism-history-psychiatry')}
                  className="mt-auto px-4 py-2 bg-[#ffd166] text-[#0c264d] rounded hover:bg-[#0c264d] hover:text-white transition-colors font-bold text-center w-full sm:w-auto self-start"
                >
                  Read more →
                </button>
              </div>

              {/* 2. Genetics & Neurobiology (Inverted Gold Badge) */}
              <div className="bg-white p-6 rounded-xl border-t-4 border-[#ffd166] shadow-sm flex flex-col h-full">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-11 h-11 rounded-full bg-[#ffd166] text-[#0c264d] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#576d8e]">
                    <Dna className="w-5 h-5" />
                  </div>
                  <h3 className="text-[#0c264d] font-bold text-lg">Genetics &amp; Neurobiology</h3>
                </div>
                <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 flex-grow mb-5 leading-relaxed">
                  <li>
                    <strong className="text-[#0c264d]">Drs. Susan Folstein &amp; Michael Rutter:</strong> Proved the genetic heritability of autism in their 1977 twin studies.
                  </li>
                  <li>
                    <strong className="text-[#0c264d]">Drs. Margaret Bauman &amp; Eric Courchesne:</strong> Pioneered the study of early brain development and neuroanatomy.
                  </li>
                  <li>
                    <strong className="text-[#0c264d]">Dr. Thomas Bourgeron &amp; Dr. Wendy Chung:</strong> Leading geneticists mapping synaptic genes and <i>de novo</i> variations.
                  </li>
                  <li>
                    <strong className="text-[#0c264d]">Dr. A. Jean Ayres:</strong> Developed Sensory Integration Theory, laying the groundwork for modern OT.
                  </li>
                </ul>
                <button
                  onClick={() => setCurrentArticle?.('autism-history-neurobiology')}
                  className="mt-auto px-4 py-2 bg-[#ffd166] text-[#0c264d] rounded hover:bg-[#0c264d] hover:text-white transition-colors font-bold text-center w-full sm:w-auto self-start"
                >
                  Read more →
                </button>
              </div>

              {/* 3. Whole-Body & Medical (Inverted Gold Badge) */}
              <div className="bg-white p-6 rounded-xl border-t-4 border-[#ffd166] shadow-sm flex flex-col h-full">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-11 h-11 rounded-full bg-[#ffd166] text-[#0c264d] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#576d8e]">
                    <Stethoscope className="w-5 h-5" />
                  </div>
                  <h3 className="text-[#0c264d] font-bold text-lg">Whole-Body &amp; Medical</h3>
                </div>
                <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 flex-grow mb-5 leading-relaxed">
                  <li>
                    <strong className="text-[#0c264d]">Dr. Martha Herbert:</strong> Championed the systems-biology approach, viewing autism as a whole-body phenomenon.
                  </li>
                  <li>
                    <strong className="text-[#0c264d]">Drs. Timothy Buie &amp; Alessio Fasano:</strong> Established the consensus on physical GI pain in autism and gut microbiome permeability.
                  </li>
                  <li>
                    <strong className="text-[#0c264d]">Drs. Richard Frye &amp; S. Jill James:</strong> Pioneered research into mitochondrial dysfunction, oxidative stress, and folate immunology.
                  </li>
                </ul>
                <button
                  onClick={() => setCurrentArticle?.('autism-history-medical')}
                  className="mt-auto px-4 py-2 bg-[#ffd166] text-[#0c264d] rounded hover:bg-[#0c264d] hover:text-white transition-colors font-bold text-center w-full sm:w-auto self-start"
                >
                  Read more →
                </button>
              </div>

              {/* 4. Cognition & Self-Advocacy (Slate Badge) */}
              <div className="bg-white p-6 rounded-xl border-t-4 border-[#576d8e] shadow-sm flex flex-col h-full">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-11 h-11 rounded-full bg-[#576d8e] text-[#ffd166] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166]">
                    <Megaphone className="w-5 h-5" />
                  </div>
                  <h3 className="text-[#0c264d] font-bold text-lg">Cognition &amp; Self-Advocacy</h3>
                </div>
                <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 flex-grow mb-5 leading-relaxed">
                  <li>
                    <strong className="text-[#0c264d]">Drs. Simon Baron-Cohen &amp; Laurent Mottron:</strong> Advanced theories on cognitive strengths (Systemizing, Enhanced Perceptual Functioning).
                  </li>
                  <li>
                    <strong className="text-[#0c264d]">Jim Sinclair:</strong> Early self-advocate who wrote the foundational 1993 essay &ldquo;Don&rsquo;t Mourn For Us.&rdquo;
                  </li>
                  <li>
                    <strong className="text-[#0c264d]">Dr. Damian Milton:</strong> Autistic sociologist who formulated the &ldquo;Double Empathy Problem&rdquo; regarding cross-neurotype communication breakdowns.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">6</sup>
                  </li>
                </ul>
                <button
                  onClick={() => setCurrentArticle?.('autism-history-advocacy')}
                  className="mt-auto px-4 py-2 bg-[#ffd166] text-[#0c264d] rounded hover:bg-[#0c264d] hover:text-white transition-colors font-bold text-center w-full sm:w-auto self-start"
                >
                  Read more →
                </button>
              </div>
            </div>
          </div>

          {/* BOTTOM BACK BUTTON */}
          <div className="mt-8 mb-12 flex justify-end w-full clear-both">
            <BackButton />
          </div>

          {/* ===== TAB 3 REFERENCES SECTION ===== */}
          <div className="clear-both mt-16 font-spartan">
            <h3 className="font-bold mb-5 text-xl text-[#0c264d]">References</h3>

            {/* CITED STUDIES: GREEN */}
            <div className="mb-6">
              <h4 className="text-sm uppercase tracking-wider text-[#10b981] font-bold mb-3 border-b border-[#10b981] border-opacity-20 pb-1">
                Cited Studies &amp; Statistics
              </h4>
              <div className="text-xs space-y-3 text-slate-600 leading-relaxed" style={{ textIndent: 0 }}>
                <p>1. Maenner, M. J., et al. (2023). Prevalence and characteristics of autism spectrum disorder among children aged 8 years—Autism and Developmental Disabilities Monitoring Network, 11 sites, United States, 2020. <i>MMWR Surveillance Summaries</i> (CDC).</p>
                <p>2. Loomes, R., Hull, L., &amp; Mandy, W. P. L. (2017). What is the male-to-female ratio in autism spectrum disorder? A systematic review and meta-analysis. <i>Journal of the American Academy of Child &amp; Adolescent Psychiatry</i>.</p>
                <p>3. Taylor, L. E., Swerdfeger, A. L., &amp; Eslick, G. D. (2014). Vaccines are not associated with autism: An evidence-based meta-analysis of case-control and cohort studies. <i>Vaccine</i>.</p>
                <p>4. Kanner, L. (1943). Autistic disturbances of affective contact. <i>Nervous Child</i>.</p>
                <p>5. Asperger, H. (1944). Die &lsquo;Autistischen Psychopathen&rsquo; im Kindesalter. <i>Archiv für Psychiatrie und Nervenkrankheiten</i>.</p>
                <p>6. Milton, D. E. M. (2012). On the ontological status of autism: The &lsquo;double empathy problem.&rsquo; <i>Disability &amp; Society</i>.</p>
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
                <li>Silverman, C. (2012). <i>Understanding Autism: Parents, Doctors, and the History of a Disorder</i>. Princeton University Press.</li>
              </ul>
            </div>
          </div>
        </div>
      )}
    </article>
  );
}