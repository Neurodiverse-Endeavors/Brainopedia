import { useSearchParams } from 'react-router-dom';
import {
  AlertTriangle,
  BookOpen,
  Headphones,
  Heart,
  Sparkles,
  Target,
} from 'lucide-react';
import { ImageWithFallback } from '../../figma/ImageWithFallback';
import { YouTubeVideoCard } from '../../YouTubeVideoCard';

interface APDOverviewProps {
  setCurrentArticle?: (article: string) => void;
  initialTab?: string;
}

export function APDOverview({ setCurrentArticle, initialTab }: APDOverviewProps) {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeTab = searchParams.get('tab') || initialTab || 'definition';

  const handleTabChange = (newTab: string) => {
    setSearchParams({ tab: newTab });
  };

  return (
    <article className="max-w-6xl mx-auto font-spartan animate-in fade-in duration-300 w-full min-w-0">
      {/* ===== PAGE HEADER (V5.29 H1 + Single Responsive Compact Back Button ONLY) ===== */}
      <div className="pb-6 border-b-4 border-[#0c264d] mb-8 mt-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <h1 className="text-2xl lg:text-3xl font-normal text-[#0c264d] leading-tight min-w-0">
          Auditory Processing Disorder: Overview
        </h1>

        <button
          type="button"
          onClick={() => setCurrentArticle?.('apd')}
          className="bg-[#ffd166] hover:bg-[#0c264d] text-[#0c264d] hover:text-white font-normal py-2.5 px-4 rounded-lg transition-colors duration-200 flex items-center gap-1.5 whitespace-nowrap shrink-0 shadow-sm self-start md:self-center text-sm"
        >
          <span className="text-lg leading-none">←</span>
          All About APD
        </button>
      </div>

      {/* ===== FULL-WIDTH CENTERED TAB NAVIGATION ===== */}
      <div
        role="tablist"
        aria-label="Auditory Processing Disorder overview sections"
        className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-8 clear-both"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'definition'}
          onClick={() => handleTabChange('definition')}
          className={`w-full px-6 py-3 rounded-md transition-colors duration-200 font-normal text-sm shadow-sm text-center flex items-center justify-center ${
            activeTab === 'definition'
              ? 'bg-[#0A9DC4] text-white'
              : 'bg-[#ffd166] text-[#0c264d] hover:bg-[#0c264d] hover:text-white'
          }`}
        >
          Definition &amp; Subtypes
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'demographics'}
          onClick={() => handleTabChange('demographics')}
          className={`w-full px-6 py-3 rounded-md transition-colors duration-200 font-normal text-sm shadow-sm text-center flex items-center justify-center ${
            activeTab === 'demographics'
              ? 'bg-[#0A9DC4] text-white'
              : 'bg-[#ffd166] text-[#0c264d] hover:bg-[#0c264d] hover:text-white'
          }`}
        >
          Demographics &amp; Co-occurrence
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'impact'}
          onClick={() => handleTabChange('impact')}
          className={`w-full px-6 py-3 rounded-md transition-colors duration-200 font-normal text-sm shadow-sm text-center flex items-center justify-center ${
            activeTab === 'impact'
              ? 'bg-[#0A9DC4] text-white'
              : 'bg-[#ffd166] text-[#0c264d] hover:bg-[#0c264d] hover:text-white'
          }`}
        >
          Impact &amp; Trajectory
        </button>
      </div>

      {/* ==========================================
          TAB 1: DEFINITION & SUBTYPES (2-Color Pair: Cyan #2abcd4 + Navy #0c264d)
      ========================================== */}
      {activeTab === 'definition' && (
        <div className="space-y-8 animate-fadeIn">
          {/* Card 1: Definition (Cyan Outer Card — Bare High-Contrast Navy Icons + w-1.5 Left Stripes) */}
          <section className="bg-[#2abcd4]/20 border-2 border-[#2abcd4] rounded-xl p-6 shadow-sm flow-root">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              What is APD?
            </h2>

            <ImageWithFallback
              src="/images/apd/apd-overview-definition.webp"
              alt="Illustration showing normal peripheral hearing paired with central auditory pathway processing"
              className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#2abcd4]"
            />

            <p className="text-sm text-slate-700 leading-relaxed text-left max-w-3xl mx-auto mb-6">
              Auditory Processing Disorder (APD)—also referred to as Central Auditory Processing Disorder (CAPD)—is a neurological difference in how the central nervous system interprets sound. While the ears detect acoustic signals accurately, the brain processes, filters, and organizes spoken information differently—particularly in noisy or rapid listening environments.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-5xl mx-auto">
              <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]" />
                <div className="pl-2 flex items-start gap-3">
                  <Headphones
                    className="text-[#0c264d] w-6 h-6 shrink-0 mt-0.5"
                    color="#0c264d"
                    strokeWidth={2.25}
                  />
                  <div className="min-w-0 space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-[#0c264d] font-bold text-base">
                        Central Neural Processing
                      </h3>
                      <span className="inline-block max-w-full bg-[#2abcd4] text-[#0c264d] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded leading-snug">
                        Core Mechanism
                      </span>
                    </div>
                    <p className="text-xs text-slate-700 leading-relaxed text-left">
                      The American Speech-Language-Hearing Association (ASHA) defines APD as a difference in the neural processing of auditory stimuli, impacting sound localization, temporal patterning, and speech recognition in competing background noise.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup>
                    </p>
                  </div>
                </div>
              </div>

              {/* High-Contrast Navy Framing (Replaces Retired Pink/Maroon Box) */}
              <div className="bg-white p-5 rounded-xl shadow-sm border-2 border-[#0c264d] relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]" />
                <div className="pl-2 flex items-start gap-3">
                  <AlertTriangle
                    className="text-[#0c264d] w-6 h-6 shrink-0 mt-0.5"
                    color="#0c264d"
                    strokeWidth={2.25}
                  />
                  <div className="min-w-0 space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-[#0c264d] font-bold text-base">
                        What APD Is Not
                      </h3>
                      <span className="inline-block max-w-full bg-[#0c264d] text-[#2abcd4] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded leading-snug">
                        Key Distinction
                      </span>
                    </div>
                    <p className="text-xs text-slate-700 leading-relaxed text-left">
                      APD is not peripheral hearing loss—pure-tone hearing thresholds are within normal limits. Nor is it primarily a higher-order language impairment or an attention deficit, though it strongly influences how spoken language is received and acted upon.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Card 2: Subtypes (Navy Outer Card — Strictly Icon-Free 3D Left-Stripe Inner Cards) */}
          <section className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              Types &amp; Subtypes of APD
            </h2>

            <ImageWithFallback
              src="/images/apd/apd-overview-subtypes-hero.webp"
              alt="Visual map separating the four functional profiles of auditory processing"
              className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#0c264d]"
            />

            <p className="text-sm text-slate-700 leading-relaxed text-left max-w-3xl mx-auto mb-8">
              Clinical frameworks such as the Bellis/Ferre model categorize APD into distinct functional profiles so educators and audiologists can tailor environmental and compensatory supports to each learner&apos;s exact strengths and needs.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup>
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-5xl mx-auto">
              <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]" />
                <div className="pl-2 space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-gray-100 pb-2">
                    <h3 className="text-[#0c264d] font-bold text-base">
                      Auditory Decoding
                    </h3>
                    <span className="inline-block max-w-full bg-[#0c264d] text-[#2abcd4] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded leading-snug">
                      Speech Clarity
                    </span>
                  </div>
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    Difficulty isolating and identifying individual speech sounds, especially amid background noise. The auditory system works harder to extract crisp phonemic features from an overlapping acoustic stream.
                  </p>
                </div>
              </div>

              <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]" />
                <div className="pl-2 space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-gray-100 pb-2">
                    <h3 className="text-[#0c264d] font-bold text-base">
                      Prosodic Profile
                    </h3>
                    <span className="inline-block max-w-full bg-[#2abcd4] text-[#0c264d] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded leading-snug">
                      Tone &amp; Rhythm
                    </span>
                  </div>
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    Difficulty perceiving prosody—the rhythm, vocal stress, and pitch contours of speech. Individuals may take remarks literally or miss subtle humor and emotional inflection without visual context.
                  </p>
                </div>
              </div>

              <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]" />
                <div className="pl-2 space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-gray-100 pb-2">
                    <h3 className="text-[#0c264d] font-bold text-base">
                      Integration
                    </h3>
                    <span className="inline-block max-w-full bg-[#2abcd4] text-[#0c264d] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded leading-snug">
                      Cross-Modal Sync
                    </span>
                  </div>
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    Difficulty coordinating auditory signals across both cerebral hemispheres or linking sound with visual cues, affecting tasks that require synthesizing multi-sensory input in real time.
                  </p>
                </div>
              </div>

              <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]" />
                <div className="pl-2 space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-gray-100 pb-2">
                    <h3 className="text-[#0c264d] font-bold text-base">
                      Output-Organization
                    </h3>
                    <span className="inline-block max-w-full bg-[#0c264d] text-[#2abcd4] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded leading-snug">
                      Sequencing
                    </span>
                  </div>
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    Difficulty sequencing, retaining, and acting on spoken information in order, making multi-step verbal instructions or rapid note-taking substantially easier when paired with written checklists.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Card 3: Featured Video & Timestamped Highlights (Cyan Outer Card) */}
          <section className="bg-[#2abcd4]/20 border-2 border-[#2abcd4] rounded-xl p-6 shadow-sm flow-root">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              Understanding APD in Real Life: Video Walkthrough &amp; Highlights
            </h2>

            <p className="text-sm text-slate-700 leading-relaxed text-left max-w-3xl mx-auto mb-6">
              Speech-language pathologist Ryann Sutera explains auditory processing disorder (APD), focusing on how the brain interprets sound rather than how the ear detects it (0:09–0:23, 2:39–2:47).
            </p>

            <div className="max-w-5xl mx-auto space-y-6">
              <YouTubeVideoCard
                videoId="jkB1VnUG42s"
                heading="Featured Video: Understanding Auditory Processing Disorder (Ryann Sutera, SLP)"
                iframeTitle="Why You Can Hear People But Still Not Understand Them"
                sourceLabel="Speech-Language Pathologist Explainer"
                caption="Speech-language pathologist Ryann Sutera demonstrates what APD can feel like in noisy spaces, reviews everyday signs and overlaps, examines clinical testing debates, and outlines why formal audiology evaluation matters."
                variant="light"
              />

              <div className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]" />
                <div className="bg-[#f4f4f4] pl-6 pr-5 py-3 border-b border-gray-200 flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-[#0c264d] font-bold text-base">
                    Video Highlights &amp; Key Timestamps
                  </h3>
                  <span className="inline-block max-w-full bg-[#0c264d] text-[#2abcd4] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded leading-snug">
                    APD Walkthrough
                  </span>
                </div>

                <div className="pl-6 pr-5 py-5 space-y-4">
                  <div className="bg-[#f4f4f4]/70 rounded-lg p-4 border-l-4 border-[#0c264d] space-y-1.5">
                    <h4 className="text-[#0c264d] font-bold text-sm">
                      What APD Feels Like (0:23–0:59, 4:15–5:38)
                    </h4>
                    <p className="text-xs text-slate-700 leading-relaxed text-left">
                      The video opens with a noisy audio simulation and describes delayed comprehension, missing words, and trouble filtering background noise or following multi-step instructions.
                    </p>
                  </div>

                  <div className="bg-[#f4f4f4]/70 rounded-lg p-4 border-l-4 border-[#2abcd4] space-y-1.5">
                    <h4 className="text-[#0c264d] font-bold text-sm">
                      Signs &amp; Overlaps (5:38–6:36, 6:52–7:10)
                    </h4>
                    <p className="text-xs text-slate-700 leading-relaxed text-left">
                      Common signs include asking for repetition, listening fatigue, and harder phone calls without visual cues, often overlapping with ADHD, autism, or language and learning differences.
                    </p>
                  </div>

                  <div className="bg-[#f4f4f4]/70 rounded-lg p-4 border-l-4 border-[#0c264d] space-y-1.5">
                    <h4 className="text-[#0c264d] font-bold text-sm">
                      Research &amp; Testing Debates (7:17–8:01, 8:41–9:44)
                    </h4>
                    <p className="text-xs text-slate-700 leading-relaxed text-left">
                      Experts debate whether APD is a distinct condition or tied to attention and executive functioning, noting that testing varies across clinics and can tax memory or attention.
                    </p>
                  </div>

                  <div className="bg-[#f4f4f4]/70 rounded-lg p-4 border-l-4 border-[#2abcd4] space-y-1.5">
                    <h4 className="text-[#0c264d] font-bold text-sm">
                      Myths &amp; Clinical Guidance (10:48–11:05, 11:49–12:47)
                    </h4>
                    <p className="text-xs text-slate-700 leading-relaxed text-left">
                      Sutera distinguishes APD from sensory processing disorder, busts common myths about deafness and effort, and advises seeing an audiologist rather than self-diagnosing.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* BOTTOM NAVIGATION BUTTON (V5.29 COMPACT LABEL RULE) */}
          <div className="mt-8 mb-12 flex justify-end w-full clear-both">
            <button
              type="button"
              onClick={() => setCurrentArticle?.('apd')}
              className="bg-[#ffd166] hover:bg-[#0c264d] text-[#0c264d] hover:text-white font-normal py-2.5 px-4 rounded-lg transition-colors duration-200 flex items-center gap-1.5 whitespace-nowrap shrink-0 shadow-sm text-sm"
            >
              <span className="text-lg leading-none">←</span>
              All About APD
            </button>
          </div>

          {/* TAB 1 REFERENCES (FLUSH, CHRONOLOGICAL, CLEAN CITATION FORMAT) */}
          <div className="clear-both mt-16 font-spartan">
            <h3 className="font-bold mb-5 text-xl text-[#0c264d]">References</h3>

            <div className="mb-6">
              <h4 className="text-sm uppercase tracking-wider text-[#10b981] font-bold mb-3 border-b border-[#10b981] border-opacity-20 pb-1">
                Cited Studies &amp; Statistics
              </h4>
              <div
                className="text-xs space-y-3 text-slate-600 leading-relaxed text-left break-words"
                style={{ textIndent: 0 }}
              >
                <p>
                  1. Bellis, T. J., &amp; Ferre, J. M. (1999). Multidimensional approach to the differential diagnosis of central auditory processing disorders in children.{' '}
                  <i>Journal of the American Academy of Audiology</i>.
                </p>
                <p>
                  2. American Speech-Language-Hearing Association. (2005). (Central) auditory processing disorders—The role of the audiologist.{' '}
                  <i>ASHA Technical Report</i>.
                </p>
                <p>
                  3. Cacace, A. T., &amp; McFarland, D. J. (2005). The importance of modality specificity in diagnosing central auditory processing disorder.{' '}
                  <i>American Journal of Audiology</i>.
                </p>
              </div>
            </div>

            <div>
              <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
                Background Sources
              </h4>
              <ul
                className="list-none text-xs space-y-3 text-slate-600 leading-relaxed text-left p-0 m-0 break-words"
                style={{ textIndent: 0 }}
              >
                <li>
                  Bellis, T. J. (2011). <i>Assessment and management of central auditory processing disorders in the educational setting: From science to practice</i> (2nd ed.). Plural Publishing.
                </li>
                <li>
                  Chermak, G. D., &amp; Musiek, F. E. (2014). <i>Handbook of central auditory processing disorder: Auditory neuroscience and diagnosis</i> (Vol. 1, 2nd ed.). Plural Publishing.
                </li>
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* ==========================================
          TAB 2: DEMOGRAPHICS & CO-OCCURRENCE (2-Color Pair: Navy #0c264d + Gold #ffd166)
      ========================================== */}
      {activeTab === 'demographics' && (
        <div className="space-y-8 animate-fadeIn">
          {/* Card 1: Demographics (Navy Outer Card — Strictly Icon-Free 3D Left-Stripe Inner Cards) */}
          <section className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              Prevalence &amp; Demographics
            </h2>

            <ImageWithFallback
              src="/images/apd/apd-overview-demographics.webp"
              alt="Diverse classroom setting illustrating auditory accessibility and clear visual cues"
              className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#0c264d]"
            />

            <p className="text-sm text-slate-700 leading-relaxed text-left max-w-3xl mx-auto mb-6">
              APD is frequently under-identified because individuals pass standard school hearing screenings and diagnostic audiology batteries require specialized sound-booth equipment.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-5xl mx-auto">
              <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]" />
                <div className="pl-2 space-y-2">
                  <h3 className="text-[#0c264d] font-bold text-base border-b border-gray-100 pb-1.5">
                    Statistical Prevalence
                  </h3>
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    Epidemiological estimates indicate that approximately 2–5% of school-aged children experience APD.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">5</sup> Clinical samples often report a roughly 2:1 male-to-female referral ratio, though researchers note this largely reflects classroom referral patterns rather than biological incidence.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup>
                  </p>
                </div>
              </div>

              <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd166]" />
                <div className="pl-2 space-y-2">
                  <h3 className="text-[#0c264d] font-bold text-base border-b border-gray-100 pb-1.5">
                    Age of Identification
                  </h3>
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    Although listening differences appear in early childhood, formal behavioral APD testing is typically conducted at age 7 or older, once auditory neural pathways have matured enough for reliable normative comparison.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup>
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Card 2: Co-occurring Conditions (Gold Outer Card — Wide Horizontal Blocks + Alternating Double-Ring Badges) */}
          <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              Co-occurring Conditions
            </h2>

            <ImageWithFallback
              src="/images/apd/apd-overview-cooccurring-hero.webp"
              alt="Diagram illustrating intersections between APD, ADHD, Dyslexia, and Autism"
              className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#ffd166]"
            />

            <p className="text-sm text-slate-700 leading-relaxed text-left max-w-3xl mx-auto mb-8">
              APD frequently co-occurs with other neurodevelopmental profiles. Comprehensive multidisciplinary evaluation ensures each overlapping strength and support need is recognized accurately.
            </p>

            <div className="max-w-5xl mx-auto space-y-4">
              {/* Block 1: Standard Double-Ring Badge (Navy + Gold Ring) */}
              <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
                <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]" />
                <div className="w-10 h-10 rounded-full bg-[#0c264d] text-[#ffd166] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166] mt-0.5">
                  <Target
                    className="w-5 h-5 text-[#ffd166]"
                    color="#ffd166"
                    strokeWidth={2.25}
                  />
                </div>
                <div className="pr-2 flex-1 min-w-0 space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-[#0c264d] font-bold text-base">
                      APD &amp; ADHD
                    </h3>
                    <span className="inline-block max-w-full bg-[#0c264d] text-[#ffd166] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded leading-snug">
                      Attention Overlap
                    </span>
                  </div>
                  <p className="text-sm text-slate-700 leading-relaxed text-left">
                    Both profiles can look similar in busy classrooms when a student misses multi-step spoken cues. Studies indicate that roughly 50% of children referred for APD evaluation also meet criteria for ADHD.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup>
                  </p>
                </div>
              </div>

              {/* Block 2: Inverted Twin Double-Ring Badge (Gold + Navy Ring, Explicit Navy Icon) */}
              <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
                <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#ffd166]" />
                <div className="w-10 h-10 rounded-full bg-[#ffd166] text-[#0c264d] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0c264d] mt-0.5">
                  <BookOpen
                    className="w-5 h-5 text-[#0c264d]"
                    color="#0c264d"
                    strokeWidth={2.25}
                  />
                </div>
                <div className="pr-2 flex-1 min-w-0 space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-[#0c264d] font-bold text-base">
                      APD &amp; Dyslexia
                    </h3>
                    <span className="inline-block max-w-full bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded leading-snug">
                      Phonological Bridge
                    </span>
                  </div>
                  <p className="text-sm text-slate-700 leading-relaxed text-left">
                    Phonological awareness bridges spoken and written language. When rapid acoustic distinctions between similar phonemes are blurred, mapping those sounds onto printed letters requires structured multisensory instruction.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">4</sup>
                  </p>
                </div>
              </div>

              {/* Block 3: Standard Double-Ring Badge (Navy + Gold Ring) */}
              <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
                <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]" />
                <div className="w-10 h-10 rounded-full bg-[#0c264d] text-[#ffd166] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166] mt-0.5">
                  <Sparkles
                    className="w-5 h-5 text-[#ffd166]"
                    color="#ffd166"
                    strokeWidth={2.25}
                  />
                </div>
                <div className="pr-2 flex-1 min-w-0 space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-[#0c264d] font-bold text-base">
                      APD &amp; Autism
                    </h3>
                    <span className="inline-block max-w-full bg-[#0c264d] text-[#ffd166] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded leading-snug">
                      Sensory Acoustics
                    </span>
                  </div>
                  <p className="text-sm text-slate-700 leading-relaxed text-left">
                    Auditory processing differences are widely documented in autism, ranging from heightened sensitivity to background frequencies to difficulty filtering speech in crowded acoustic spaces.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">6</sup>
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* BOTTOM NAVIGATION BUTTON (V5.29 COMPACT LABEL RULE) */}
          <div className="mt-8 mb-12 flex justify-end w-full clear-both">
            <button
              type="button"
              onClick={() => setCurrentArticle?.('apd')}
              className="bg-[#ffd166] hover:bg-[#0c264d] text-[#0c264d] hover:text-white font-normal py-2.5 px-4 rounded-lg transition-colors duration-200 flex items-center gap-1.5 whitespace-nowrap shrink-0 shadow-sm text-sm"
            >
              <span className="text-lg leading-none">←</span>
              All About APD
            </button>
          </div>

          {/* TAB 2 REFERENCES (FLUSH, CHRONOLOGICAL, CLEAN CITATION FORMAT) */}
          <div className="clear-both mt-16 font-spartan">
            <h3 className="font-bold mb-5 text-xl text-[#0c264d]">References</h3>

            <div className="mb-6">
              <h4 className="text-sm uppercase tracking-wider text-[#10b981] font-bold mb-3 border-b border-[#10b981] border-opacity-20 pb-1">
                Cited Studies &amp; Statistics
              </h4>
              <div
                className="text-xs space-y-3 text-slate-600 leading-relaxed text-left break-words"
                style={{ textIndent: 0 }}
              >
                <p>
                  1. Riccio, C. A., Hynd, G. W., Cohen, M. J., Hall, J., &amp; Molt, L. (1994). Comorbidity of central auditory processing disorder and attention-deficit hyperactivity disorder.{' '}
                  <i>Journal of the American Academy of Child &amp; Adolescent Psychiatry</i>.
                </p>
                <p>
                  2. Neijenhuis, K., Snik, A., Priester, G., Kordenoordt, S., &amp; van den Broek, P. (2002). Age effects and normative data on a Dutch test battery for auditory processing disorders.{' '}
                  <i>International Journal of Audiology</i>.
                </p>
                <p>
                  3. Dawes, P., &amp; Bishop, D. V. M. (2009). Auditory processing disorder in relation to developmental disorders of language, communication and attention: A review and critique.{' '}
                  <i>International Journal of Language &amp; Communication Disorders</i>.
                </p>
                <p>
                  4. Sharma, M., Purdy, S. C., &amp; Kelly, A. S. (2009). Comorbidity of auditory processing, language, and reading disorders.{' '}
                  <i>Journal of Speech, Language, and Hearing Research</i>.
                </p>
                <p>
                  5. Hind, S. E., Haines-Bazrafshan, R., Benton, C. L., Brassington, W., Towle, B., &amp; Moore, D. R. (2011). Prevalence of clinical referrals having hearing thresholds within normal limits.{' '}
                  <i>International Journal of Audiology</i>.
                </p>
                <p>
                  6. O&apos;Connor, K. (2012). Auditory processing in autism spectrum disorder: A review.{' '}
                  <i>Neuroscience &amp; Biobehavioral Reviews</i>.
                </p>
              </div>
            </div>

            <div>
              <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
                Background Sources
              </h4>
              <ul
                className="list-none text-xs space-y-3 text-slate-600 leading-relaxed text-left p-0 m-0 break-words"
                style={{ textIndent: 0 }}
              >
                <li>
                  American Academy of Audiology. (2010). <i>Diagnosis, treatment and management of children and adults with central auditory processing disorder</i>. AAA Clinical Practice Guidelines.
                </li>
                <li>
                  DeBonis, D. A. (2015). It is time to rethink central auditory processing disorder protocols for school-aged children.{' '}
                  <i>American Journal of Audiology</i>.
                </li>
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* ==========================================
          TAB 3: IMPACT & TRAJECTORY (2-Color Pair: Gold #ffd166 + Canva Slate #576d8e)
      ========================================== */}
      {activeTab === 'impact' && (
        <div className="space-y-8 animate-fadeIn">
          {/* Card 1: Daily Impact (Gold Outer Card — Wide Horizontal Blocks + Unringed Rounded-Square Badges) */}
          <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              Daily Impact &amp; Emotional Effects
            </h2>

            <ImageWithFallback
              src="/images/apd/apd-overview-impact.webp"
              alt="Illustration depicting listening fatigue and the cognitive effort of filtering background noise"
              className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#ffd166]"
            />

            <p className="text-sm text-slate-700 leading-relaxed text-left max-w-3xl mx-auto mb-8">
              Because APD is invisible to others, the continuous cognitive effort required to decode speech in noisy rooms often creates substantial listening fatigue by the end of a school or workday.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup>
            </p>

            <div className="max-w-5xl mx-auto space-y-4">
              {/* Block 1: Standard Rounded-Square Badge (Slate + Gold Icon) */}
              <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
                <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#576d8e]" />
                <div className="w-10 h-10 rounded-lg bg-[#576d8e] text-[#ffd166] flex items-center justify-center shrink-0 shadow-sm mt-0.5">
                  <AlertTriangle
                    className="w-5 h-5 text-[#ffd166]"
                    color="#ffd166"
                    strokeWidth={2.25}
                  />
                </div>
                <div className="pr-2 flex-1 min-w-0 space-y-1.5">
                  <h3 className="text-[#0c264d] font-bold text-base">
                    Academic &amp; Social Hurdles
                  </h3>
                  <p className="text-sm text-slate-700 leading-relaxed text-left">
                    Following rapid multi-step lectures or participating in lively group conversations in cafeterias and open offices demands extra mental energy. Visual notes, captions, and quiet seating dramatically lower this listening load.
                  </p>
                </div>
              </div>

              {/* Block 2: Inverted Rounded-Square Badge (Gold + Explicit Navy Icon & Crisp Border) */}
              <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
                <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#ffd166]" />
                <div className="w-10 h-10 rounded-lg bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 flex items-center justify-center shrink-0 shadow-sm mt-0.5">
                  <Heart
                    className="w-5 h-5 text-[#0c264d]"
                    color="#0c264d"
                    strokeWidth={2.25}
                  />
                </div>
                <div className="pr-2 flex-1 min-w-0 space-y-1.5">
                  <h3 className="text-[#0c264d] font-bold text-base">
                    Reframing Misunderstandings
                  </h3>
                  <p className="text-sm text-slate-700 leading-relaxed text-left">
                    Unrecognized APD is often mistaken for inattention or disengagement. Recognizing the auditory root of communication breakdowns replaces frustration with self-understanding, confidence, and practical accommodations.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Card 2: Trajectory, History & Hope (Canva Slate Outer Card — Clean 3D Left-Stripe Inner Cards) */}
          <section className="bg-[#576d8e]/20 border-2 border-[#576d8e] rounded-xl p-6 shadow-sm flow-root">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              Trajectory, History &amp; Hope
            </h2>

            <ImageWithFallback
              src="/images/apd/apd-overview-trajectory-hero.webp"
              alt="Timeline illustrating growth into adulthood using visual strengths and self-advocacy"
              className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#576d8e]"
            />

            <p className="text-sm text-slate-700 leading-relaxed text-left max-w-3xl mx-auto mb-8">
              Decades of auditory neuroscience have shifted clinical understanding from simple hearing acuity to how the brain actively constructs meaning—empowering adults with APD to thrive through strengths-aligned environments.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-5xl mx-auto">
              <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#576d8e]" />
                <div className="pl-2 space-y-2">
                  <h3 className="text-[#0c264d] font-bold text-base border-b border-gray-100 pb-1.5">
                    Historical Context
                  </h3>
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    Clinical study of APD began in the 1950s with Helmer Myklebust&apos;s research on children experiencing auditory processing barriers despite intact peripheral hearing,<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup> and diagnostic standards were formalized at the 2000 Bruton Consensus Conference.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup> Receiving an accurate profile reframes past struggles and unlocks targeted accommodations.
                  </p>
                </div>
              </div>

              <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd166]" />
                <div className="pl-2 space-y-2">
                  <h3 className="text-[#0c264d] font-bold text-base border-b border-gray-100 pb-1.5">
                    Lifespan Outcomes &amp; Strengths
                  </h3>
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    While core auditory processing traits persist into adulthood, neural maturation and self-advocacy make daily life highly navigable. Many adults with APD excel in visual-spatial reasoning, hands-on engineering, design, and creative problem-solving, structuring workspaces with written workflows and assistive audio tools.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* BOTTOM NAVIGATION BUTTON (V5.29 COMPACT LABEL RULE) */}
          <div className="mt-8 mb-12 flex justify-end w-full clear-both">
            <button
              type="button"
              onClick={() => setCurrentArticle?.('apd')}
              className="bg-[#ffd166] hover:bg-[#0c264d] text-[#0c264d] hover:text-white font-normal py-2.5 px-4 rounded-lg transition-colors duration-200 flex items-center gap-1.5 whitespace-nowrap shrink-0 shadow-sm text-sm"
            >
              <span className="text-lg leading-none">←</span>
              All About APD
            </button>
          </div>

          {/* TAB 3 REFERENCES (FLUSH, CHRONOLOGICAL, CLEAN CITATION FORMAT) */}
          <div className="clear-both mt-16 font-spartan">
            <h3 className="font-bold mb-5 text-xl text-[#0c264d]">References</h3>

            <div className="mb-6">
              <h4 className="text-sm uppercase tracking-wider text-[#10b981] font-bold mb-3 border-b border-[#10b981] border-opacity-20 pb-1">
                Cited Studies &amp; Statistics
              </h4>
              <div
                className="text-xs space-y-3 text-slate-600 leading-relaxed text-left break-words"
                style={{ textIndent: 0 }}
              >
                <p>
                  1. Myklebust, H. R. (1954). <i>Auditory disorders in children: A manual for differential diagnosis</i>. Grune &amp; Stratton.
                </p>
                <p>
                  2. Jerger, J., &amp; Musiek, F. (2000). Report of the Consensus Conference on the diagnosis of auditory processing disorders in school-aged children.{' '}
                  <i>Journal of the American Academy of Audiology</i>.
                </p>
                <p>
                  3. Hornsby, B. W. Y., Werfel, K., Camarata, S., &amp; Bess, F. H. (2014). Subjective fatigue in children with hearing loss: Some preliminary findings.{' '}
                  <i>American Journal of Audiology</i>.
                </p>
              </div>
            </div>

            <div>
              <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
                Background Sources
              </h4>
              <ul
                className="list-none text-xs space-y-3 text-slate-600 leading-relaxed text-left p-0 m-0 break-words"
                style={{ textIndent: 0 }}
              >
                <li>
                  Bellis, T. J. (2003). <i>Assessment and management of central auditory processing disorders in the educational setting</i>. Delmar Learning.
                </li>
                <li>
                  Moore, D. R., Ferguson, M. A., Edmondson-Jones, A. M., Ratib, S., &amp; Riley, A. (2010). Nature of auditory processing disorder in children.{' '}
                  <i>Pediatrics</i>.
                </li>
              </ul>
            </div>
          </div>
        </div>
      )}
    </article>
  );
}