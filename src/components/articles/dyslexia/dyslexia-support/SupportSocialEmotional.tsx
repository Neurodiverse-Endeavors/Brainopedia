import {
  Heart,
  Sparkles,
  Award,
  Users,
  MessageCircle,
  Wind,
  Layers,
  Compass,
  ClipboardCheck,
  Megaphone,
} from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../../ui/tabs';
import { ImageWithFallback } from '../../../figma/ImageWithFallback';

interface SupportSocialEmotionalProps {
  setCurrentArticle?: (article: string) => void;
}

export function SupportSocialEmotional({ setCurrentArticle }: SupportSocialEmotionalProps) {
  return (
    <article className="max-w-full w-full min-w-0 font-spartan text-[#0c264d]">
      {/* HEADER */}
      <div className="pb-6 border-b-4 border-[#0c264d] mb-10 mt-6 flex flex-col md:flex-row md:items-start justify-between gap-6">
        <h1 className="text-3xl font-normal text-[#0c264d]">
          Dyslexia: Support & Management
        </h1>

        <button
          type="button"
          onClick={() => setCurrentArticle?.('dyslexia')}
          className="bg-[#ffd166] hover:bg-[#0c264d] text-[#0c264d] hover:text-white font-normal py-3 px-6 rounded-lg transition-colors duration-200 flex items-center gap-2 whitespace-nowrap shrink-0 shadow-sm self-start"
        >
          <span className="text-xl">←</span>
          All About Dyslexia
        </button>
      </div>

      {/* TAB NAVIGATION */}
      <Tabs defaultValue="social" className="w-full">
        <TabsList className="grid w-full grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 mb-10 bg-transparent h-auto p-0">
          <TabsTrigger
            value="interventions"
            onClick={() => setCurrentArticle?.('dyslexia-support-interventions')}
            className="bg-[#ffd166] text-[#0c264d] hover:bg-[#0c264d] hover:text-white data-[state=active]:bg-[#0A9DC4] data-[state=active]:text-white data-[state=active]:shadow-md font-normal text-sm transition-all duration-200 shadow-sm rounded-lg !px-6 !py-3 !h-auto"
          >
            Interventions
          </TabsTrigger>
          <TabsTrigger
            value="tutoring"
            onClick={() => setCurrentArticle?.('dyslexia-support-tutoring')}
            className="bg-[#ffd166] text-[#0c264d] hover:bg-[#0c264d] hover:text-white data-[state=active]:bg-[#0A9DC4] data-[state=active]:text-white data-[state=active]:shadow-md font-normal text-sm transition-all duration-200 shadow-sm rounded-lg !px-6 !py-3 !h-auto"
          >
            Tutoring
          </TabsTrigger>
          <TabsTrigger
            value="multisensory"
            onClick={() => setCurrentArticle?.('dyslexia-support-multisensory')}
            className="bg-[#ffd166] text-[#0c264d] hover:bg-[#0c264d] hover:text-white data-[state=active]:bg-[#0A9DC4] data-[state=active]:text-white data-[state=active]:shadow-md font-normal text-sm transition-all duration-200 shadow-sm rounded-lg !px-6 !py-3 !h-auto"
          >
            Multisensory
          </TabsTrigger>
          <TabsTrigger
            value="technology"
            onClick={() => setCurrentArticle?.('dyslexia-support-technology')}
            className="bg-[#ffd166] text-[#0c264d] hover:bg-[#0c264d] hover:text-white data-[state=active]:bg-[#0A9DC4] data-[state=active]:text-white data-[state=active]:shadow-md font-normal text-sm transition-all duration-200 shadow-sm rounded-lg !px-6 !py-3 !h-auto"
          >
            Tech & Tools
          </TabsTrigger>
          <TabsTrigger
            value="executive"
            onClick={() => setCurrentArticle?.('dyslexia-support-executive')}
            className="bg-[#ffd166] text-[#0c264d] hover:bg-[#0c264d] hover:text-white data-[state=active]:bg-[#0A9DC4] data-[state=active]:text-white data-[state=active]:shadow-md font-normal text-sm transition-all duration-200 shadow-sm rounded-lg !px-6 !py-3 !h-auto"
          >
            Executive Function
          </TabsTrigger>
          <TabsTrigger
            value="social"
            onClick={() => setCurrentArticle?.('dyslexia-support-social')}
            className="bg-[#ffd166] text-[#0c264d] hover:bg-[#0c264d] hover:text-white data-[state=active]:bg-[#0A9DC4] data-[state=active]:text-white data-[state=active]:shadow-md font-normal text-sm transition-all duration-200 shadow-sm rounded-lg !px-6 !py-3 !h-auto"
          >
            Social-Emotional
          </TabsTrigger>
          <TabsTrigger
            value="home"
            onClick={() => setCurrentArticle?.('dyslexia-support-home')}
            className="bg-[#ffd166] text-[#0c264d] hover:bg-[#0c264d] hover:text-white data-[state=active]:bg-[#0A9DC4] data-[state=active]:text-white data-[state=active]:shadow-md font-normal text-sm transition-all duration-200 shadow-sm rounded-lg !px-6 !py-3 !h-auto"
          >
            Home Support
          </TabsTrigger>
        </TabsList>

        <TabsContent value="social" className="space-y-8 animate-fadeIn">
          {/* ==========================================
              SECTION 1: SOCIAL-EMOTIONAL WELL-BEING (Gold #ffd166 — Open Bare Icon)
          ========================================== */}
          <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              Social-Emotional Well-Being
            </h2>

            <ImageWithFallback
              src="/images/dyslexia/dyslexia-support-social-TAB-intro.webp"
              alt="Social and emotional support for dyslexia"
              className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#ffd166]"
            />

            {/* Wide Intro Block — Open High-Contrast Icon */}
            <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-start gap-4 p-5 sm:p-6 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
              <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
              <Heart className="w-6 h-6 text-[#0A9DC4] shrink-0 mt-0.5 ml-2" />
              <p className="text-sm text-slate-700 leading-relaxed flex-1">
                Navigating a neurotypical academic environment with a learning difference can deeply impact a person's self-image and emotional well-being. Providing robust social-emotional support is just as critical as academic intervention for fostering long-term resilience, confidence, and success.
              </p>
            </div>
          </section>

          {/* ==========================================
              SECTION 2: BUILDING SELF-ESTEEM & RESILIENCE (Dark Cyan #0A9DC4 — Smaller Double-Ring Badges)
          ========================================== */}
          <section className="bg-[#0A9DC4]/15 border-2 border-[#0A9DC4] rounded-xl p-6 shadow-sm flow-root">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              Building Self-Esteem & Resilience
            </h2>

            <ImageWithFallback
              src="/images/dyslexia/dyslexia-support-social-TAB-esteem.webp"
              alt="Building self-esteem and resilience"
              className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#0A9DC4]"
            />

            {/* 3 Wide Horizontal Feature Blocks — Alternating Smaller Double-Ring Badges */}
            <div className="max-w-5xl mx-auto space-y-4">
              {/* Standard Double Ring (Dark Cyan + Gold Ring) */}
              <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
                <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
                <div className="w-10 h-10 rounded-full bg-[#0A9DC4] text-white flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166] mt-0.5">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div className="pr-2 flex-1">
                  <h3 className="text-[#0c264d] font-bold text-base mb-1">
                    Strengths Focus
                  </h3>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    Identify, encourage, and deeply cultivate natural talents and creative abilities rather than solely focusing on remediation and academic weaknesses.
                  </p>
                </div>
              </div>

              {/* Inverted Double Ring (Gold + Dark Cyan Ring) */}
              <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
                <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
                <div className="w-10 h-10 rounded-full bg-[#ffd166] text-[#0c264d] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0A9DC4] mt-0.5">
                  <Award className="w-5 h-5" />
                </div>
                <div className="pr-2 flex-1">
                  <h3 className="text-[#0c264d] font-bold text-base mb-1">
                    Celebrate Effort
                  </h3>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    Praise the process, resilience, and hard work rather than just the final grades. Redefine what "success" looks like in the classroom.
                  </p>
                </div>
              </div>

              {/* Standard Double Ring (Dark Cyan + Gold Ring) */}
              <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
                <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
                <div className="w-10 h-10 rounded-full bg-[#0A9DC4] text-white flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166] mt-0.5">
                  <Users className="w-5 h-5" />
                </div>
                <div className="pr-2 flex-1">
                  <h3 className="text-[#0c264d] font-bold text-base mb-1">
                    Representation
                  </h3>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    Connect with successful adults and older peers who also navigate dyslexia to provide concrete examples of what is possible and reduce feelings of isolation.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* ==========================================
              SECTION 3: MANAGING ANXIETY (Gold #ffd166 — Rounded Square Badges)
          ========================================== */}
          <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              Managing Anxiety
            </h2>

            <ImageWithFallback
              src="/images/dyslexia/dyslexia-support-social-TAB-anxiety.webp"
              alt="Strategies for managing anxiety"
              className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#ffd166]"
            />

            {/* 3 Wide Horizontal Feature Blocks — Alternating Clean Rounded Square Badges */}
            <div className="max-w-5xl mx-auto space-y-4">
              {/* Inverted Square Badge (Gold Fill, Navy Icon) */}
              <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
                <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
                <div className="w-10 h-10 rounded-lg bg-[#ffd166] text-[#0c264d] flex items-center justify-center shrink-0 shadow-sm mt-0.5">
                  <MessageCircle className="w-5 h-5" />
                </div>
                <div className="pr-2 flex-1">
                  <h3 className="text-[#0c264d] font-bold text-base mb-1">
                    Professional Support
                  </h3>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    Counseling and therapy can provide individuals with dedicated spaces to process school-related trauma and build healthy, actionable coping mechanisms.
                  </p>
                </div>
              </div>

              {/* Standard Square Badge (Dark Cyan Fill, White Icon) */}
              <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
                <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
                <div className="w-10 h-10 rounded-lg bg-[#0A9DC4] text-white flex items-center justify-center shrink-0 shadow-sm mt-0.5">
                  <Wind className="w-5 h-5" />
                </div>
                <div className="pr-2 flex-1">
                  <h3 className="text-[#0c264d] font-bold text-base mb-1">
                    Regulation Practices
                  </h3>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    Techniques like deep breathing, physical movement, and mindfulness can help regulate the nervous system during overwhelming moments of academic stress.
                  </p>
                </div>
              </div>

              {/* Inverted Square Badge (Gold Fill, Navy Icon) */}
              <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
                <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
                <div className="w-10 h-10 rounded-lg bg-[#ffd166] text-[#0c264d] flex items-center justify-center shrink-0 shadow-sm mt-0.5">
                  <Layers className="w-5 h-5" />
                </div>
                <div className="pr-2 flex-1">
                  <h3 className="text-[#0c264d] font-bold text-base mb-1">
                    Task Chunking
                  </h3>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    Breaking large assignments or lengthy readings into much smaller, manageable steps reduces cognitive overload and helps prevent avoidance behaviors.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* ==========================================
              SECTION 4: CULTIVATING SELF-ADVOCACY (Dark Cyan #0A9DC4 — Open Bare Icons)
          ========================================== */}
          <section className="bg-[#0A9DC4]/15 border-2 border-[#0A9DC4] rounded-xl p-6 shadow-sm flow-root">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              Cultivating Self-Advocacy
            </h2>

            <ImageWithFallback
              src="/images/dyslexia/dyslexia-support-social-TAB-advocacy.webp"
              alt="Self-advocacy for individuals with dyslexia"
              className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#0A9DC4]"
            />

            {/* 3 Wide Horizontal Feature Blocks — Bare High-Contrast Open Icons */}
            <div className="max-w-5xl mx-auto space-y-4">
              <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
                <Compass className="w-6 h-6 text-[#0A9DC4] shrink-0 mt-0.5 ml-2" />
                <div className="flex-1">
                  <h3 className="text-[#0c264d] font-bold text-base mb-1">
                    Understand Your Profile
                  </h3>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    Help the individual know exactly how their brain works, where they naturally excel, and what specific supports they need to bridge the gap.
                  </p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
                <ClipboardCheck className="w-6 h-6 text-[#0c264d] shrink-0 mt-0.5 ml-2" />
                <div className="flex-1">
                  <h3 className="text-[#0c264d] font-bold text-base mb-1">
                    Request Accommodations
                  </h3>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    Practice the language needed to confidently ask teachers or employers for extra time, assistive technology, or alternative formats.
                  </p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
                <Megaphone className="w-6 h-6 text-[#0A9DC4] shrink-0 mt-0.5 ml-2" />
                <div className="flex-1">
                  <h3 className="text-[#0c264d] font-bold text-base mb-1">
                    Explain to Others
                  </h3>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    Develop a short, confident "elevator pitch" to explain dyslexia to peers as a structural learning difference, not a deficit in intelligence.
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
              className="bg-[#ffd166] hover:bg-[#0c264d] text-[#0c264d] hover:text-white font-normal py-3 px-6 rounded-lg transition-colors duration-200 flex items-center gap-2 whitespace-nowrap shrink-0 shadow-sm"
            >
              <span className="text-xl">←</span>
              All About Dyslexia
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
                  Boetsch, E. A., et al. (1996). Psychosocial correlates of dyslexia across the life span. <i>Development and Psychopathology</i>.
                </li>
                <li>
                  Daly, C., et al. (2003). <i>Self-advocacy: A valuable skill for your teenager with LD</i>. National Center for Learning Disabilities.
                </li>
                <li>
                  Gerber, P. J. (2012). The impact of learning disabilities on adulthood: A review of the evidenced-based literature for research and practice in adult education. <i>Journal of Learning Disabilities</i>.
                </li>
                <li>
                  Gerber, P. J., et al. (1992). Identifying alterable patterns in employment success for highly successful adults with learning disabilities. <i>Journal of Learning Disabilities</i>.
                </li>
                <li>
                  Grills-Taquechel, A. E., et al. (2012). Anxiety and reading difficulties in early elementary school: Evidence for unidirectional- or bi-directional relations? <i>Child Psychiatry & Human Development</i>.
                </li>
                <li>
                  Humphrey, N., & Mullins, P. M. (2002). Self-concept and self-esteem in developmental dyslexia. <i>Journal of Research in Special Educational Needs</i>.
                </li>
              </ul>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </article>
  );
}