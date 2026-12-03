import { ImageWithFallback } from '../../../figma/ImageWithFallback';
import { Home, MapPin, Briefcase, HeartPulse } from 'lucide-react';

interface SafetyContentProps {
  setCurrentArticle?: (article: string) => void;
}

export function SafetyContent({ setCurrentArticle }: SafetyContentProps) {
  return (
    <article className="space-y-8 text-[#0c264d] font-spartan max-w-full w-full min-w-0">
      {/* ==========================================
          SECTION 1: AUTISM SAFETY OVERVIEW & PRISM VIDEO (Navy #0c264d)
      ========================================== */}
      <div className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Autism Safety: Across the Lifespan
        </h2>

        {/* Preserved Oversized Looping Prism Video (max-w-2xl) */}
        <div className="mx-auto w-full max-w-2xl mb-6">
          <video
            poster="/images/autism/autism-support-safetytab-prism.webp"
            className="w-full h-auto rounded-lg shadow-sm border border-[#0c264d]"
            autoPlay
            loop
            muted
            playsInline
            aria-label="Autism Safety Prism diagram showing risks across childhood, adolescence, and adulthood"
          >
            <source src="/images/autism/autism-support-safetytab-prism.mp4" type="video/mp4" />
            <ImageWithFallback
              src="/images/autism/autism-support-safetytab-prism.webp"
              alt="Autism Safety Prism diagram showing risks across childhood, adolescence, and adulthood"
              className="block mx-auto w-full max-w-2xl h-auto rounded-lg shadow-sm border border-[#0c264d]"
            />
          </video>
        </div>

        <p className="text-sm text-slate-700 leading-relaxed text-center max-w-3xl mx-auto">
          Safety matters to everyone, but the path to feeling and staying safe can look profoundly different on the spectrum. For autistic individuals and their care teams, maintaining safety often means having ongoing, proactive conversations about how to navigate spaces and social expectations that weren't designed with neurodivergence in mind. Because autism affects communication, sensory processing, and social understanding, the types of risks and dangers an individual faces will shift and evolve from childhood through adulthood.
        </p>
      </div>

      {/* ==========================================
          SECTION 2: CHILDHOOD DANGERS (Gold #ffd166 — Circle Badges + 2-Color Diamonds)
      ========================================== */}
      <div className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-4 text-2xl text-center">
          Childhood Dangers
        </h2>

        <p className="text-sm text-slate-700 leading-relaxed text-center mb-8 max-w-3xl mx-auto">
          In early childhood, safety protocols heavily rely on caregivers securing the environment and maintaining high vigilance.
        </p>

        {/* 2-Column Horizontal Cards — Big Double-Ring Circle Badges + 2-Color Diamonds */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-5xl mx-auto">
          {/* Standard Circle Badge (Navy + Gold) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="w-12 h-12 rounded-full bg-[#0c264d] text-[#ffd166] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166]">
              <Home className="w-6 h-6" />
            </div>
            <div className="pr-2 flex-1">
              <h3 className="text-[#0c264d] font-bold text-sm mb-3">
                Household & Outdoors
              </h3>
              <div className="space-y-2">
                <div className="flex items-start gap-2.5">
                  <div className="w-2.5 h-2.5 rotate-45 bg-[#0c264d] mt-1 shrink-0"></div>
                  <span className="text-xs text-slate-700 leading-relaxed">
                    Securing doors and windows
                  </span>
                </div>
                <div className="flex items-start gap-2.5">
                  <div className="w-2.5 h-2.5 rotate-45 bg-[#ffd166] mt-1 shrink-0"></div>
                  <span className="text-xs text-slate-700 leading-relaxed">
                    Water safety and drowning risks
                  </span>
                </div>
                <div className="flex items-start gap-2.5">
                  <div className="w-2.5 h-2.5 rotate-45 bg-[#0c264d] mt-1 shrink-0"></div>
                  <span className="text-xs text-slate-700 leading-relaxed">
                    Sensory-seeking environmental hazards
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Inverted Twin Circle Badge (Gold + Navy) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
            <div className="w-12 h-12 rounded-full bg-[#ffd166] text-[#0c264d] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0c264d]">
              <MapPin className="w-6 h-6" />
            </div>
            <div className="pr-2 flex-1">
              <h3 className="text-[#0c264d] font-bold text-sm mb-3">
                Wandering & Elopement
              </h3>
              <div className="space-y-2">
                <div className="flex items-start gap-2.5">
                  <div className="w-2.5 h-2.5 rotate-45 bg-[#ffd166] mt-1 shrink-0"></div>
                  <span className="text-xs text-slate-700 leading-relaxed">
                    Risk of abduction or getting lost
                  </span>
                </div>
                <div className="flex items-start gap-2.5">
                  <div className="w-2.5 h-2.5 rotate-45 bg-[#0c264d] mt-1 shrink-0"></div>
                  <span className="text-xs text-slate-700 leading-relaxed">
                    ID bracelets and tracking devices
                  </span>
                </div>
                <div className="flex items-start gap-2.5">
                  <div className="w-2.5 h-2.5 rotate-45 bg-[#ffd166] mt-1 shrink-0"></div>
                  <span className="text-xs text-slate-700 leading-relaxed">
                    Alerting local first responders
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ==========================================
          SECTION 3: ADOLESCENT RISKS (Navy #0c264d — Icon-Free 3D Accent Cards)
      ========================================== */}
      <div className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-4 text-2xl text-center">
          Adolescent Risks
        </h2>

        <p className="text-sm text-slate-700 leading-relaxed text-center mb-8 max-w-3xl mx-auto">
          As independence grows, safety shifts toward teaching the autistic adolescent how to navigate complex social spaces, both online and offline.
        </p>

        {/* 2 Icon-Free 3D Accent Border Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-5xl mx-auto">
          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="pl-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-2 border-b border-gray-100 pb-1">
                Social & Digital
              </h3>
              <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed">
                <li>Navigating bullying and peer pressure</li>
                <li>Internet and social media safety</li>
                <li>Recognizing predatory behavior online</li>
              </ul>
            </div>
          </div>

          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
            <div className="pl-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-2 border-b border-gray-100 pb-1">
                Life Transitions
              </h3>
              <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed">
                <li>Sexual health and safe dating</li>
                <li>Driver's education and sensory processing</li>
                <li>Interacting with law enforcement</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* ==========================================
          SECTION 4: ADULTHOOD CONCERNS (Gold #ffd166 — Square Badges + 2-Color Dots)
      ========================================== */}
      <div className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-4 text-2xl text-center">
          Adulthood Concerns
        </h2>

        <p className="text-sm text-slate-700 leading-relaxed text-center mb-8 max-w-3xl mx-auto">
          Adult safety focuses on sustainable independence, legal/financial protection, and maintaining long-term health.
        </p>

        {/* 2-Column Horizontal Cards — Big Rounded Square Badges + 2-Color Dots */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-5xl mx-auto">
          {/* Inverted Twin Square Badge (Gold + Navy) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
            <div className="w-12 h-12 rounded-lg bg-[#ffd166] text-[#0c264d] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0c264d]">
              <Briefcase className="w-6 h-6" />
            </div>
            <div className="pr-2 flex-1">
              <h3 className="text-[#0c264d] font-bold text-sm mb-3">
                Independence & Finance
              </h3>
              <div className="space-y-2">
                <div className="flex items-start gap-2.5">
                  <div className="w-2 h-2 rounded-full bg-[#ffd166] mt-1.5 shrink-0"></div>
                  <span className="text-xs text-slate-700 leading-relaxed">
                    Independent living skills and home safety
                  </span>
                </div>
                <div className="flex items-start gap-2.5">
                  <div className="w-2 h-2 rounded-full bg-[#0c264d] mt-1.5 shrink-0"></div>
                  <span className="text-xs text-slate-700 leading-relaxed">
                    Workplace rights and accommodations
                  </span>
                </div>
                <div className="flex items-start gap-2.5">
                  <div className="w-2 h-2 rounded-full bg-[#ffd166] mt-1.5 shrink-0"></div>
                  <span className="text-xs text-slate-700 leading-relaxed">
                    Protection from financial scams and fraud
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Standard Square Badge (Navy + Gold) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="w-12 h-12 rounded-lg bg-[#0c264d] text-[#ffd166] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166]">
              <HeartPulse className="w-6 h-6" />
            </div>
            <div className="pr-2 flex-1">
              <h3 className="text-[#0c264d] font-bold text-sm mb-3">
                Health & Relationships
              </h3>
              <div className="space-y-2">
                <div className="flex items-start gap-2.5">
                  <div className="w-2 h-2 rounded-full bg-[#0c264d] mt-1.5 shrink-0"></div>
                  <span className="text-xs text-slate-700 leading-relaxed">
                    Self-advocacy in medical settings
                  </span>
                </div>
                <div className="flex items-start gap-2.5">
                  <div className="w-2 h-2 rounded-full bg-[#ffd166] mt-1.5 shrink-0"></div>
                  <span className="text-xs text-slate-700 leading-relaxed">
                    Independent medication management
                  </span>
                </div>
                <div className="flex items-start gap-2.5">
                  <div className="w-2 h-2 rounded-full bg-[#0c264d] mt-1.5 shrink-0"></div>
                  <span className="text-xs text-slate-700 leading-relaxed">
                    Navigating complex adult relationships
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* BOTTOM BACK BUTTON */}
      <div className="mt-8 mb-12 flex justify-end w-full clear-both">
        <button
          onClick={() => setCurrentArticle?.('autism')}
          className="bg-[#ffd166] hover:bg-[#0c264d] text-[#0c264d] hover:text-white font-normal py-3 px-6 rounded-lg transition-colors duration-200 flex items-center gap-2 whitespace-nowrap shrink-0 shadow-sm"
        >
          <span className="text-xl">←</span>
          All About Autism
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
          <ul className="list-none text-xs space-y-3 text-slate-600 leading-relaxed p-0 m-0" style={{ textIndent: 0 }}>
            <li>Autism Society. Safety in the Community.</li>
            <li>National Autism Association. Autism & Wandering.</li>
          </ul>
        </div>
      </div>
    </article>
  );
}