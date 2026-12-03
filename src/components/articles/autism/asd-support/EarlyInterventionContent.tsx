import { ImageWithFallback } from '../../../figma/ImageWithFallback';
import {
  Landmark,
  ClipboardList,
  Home,
  Users,
  Sparkles,
  Stethoscope,
  GraduationCap,
  Compass,
  UserCheck,
  Building2,
  Languages,
  Wallet,
  ShieldCheck,
  MapPin,
  BookOpen,
  HeartHandshake,
} from 'lucide-react';

interface EarlyInterventionContentProps {
  setCurrentArticle?: (article: string) => void;
}

export function EarlyInterventionContent({ setCurrentArticle }: EarlyInterventionContentProps) {
  return (
    <article className="space-y-8 text-[#0c264d] font-spartan max-w-full w-full min-w-0">
      {/* ==========================================
          SECTION 1: EARLY INTERVENTION OVERVIEW & SERVICES (Cyan)
      ========================================== */}
      <div className="bg-[#2abcd4]/20 border-2 border-[#2abcd4] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Early Intervention (Ages 0-3)
        </h2>

        {/* Centered Looping MP4/WebP Video */}
        <div className="mx-auto w-96 max-w-full mb-6">
          <video
            poster="/images/autism/autism-support-EarlyIntervtab-ages0to3.webp"
            className="w-full h-auto rounded-lg shadow-sm border border-[#2abcd4]"
            autoPlay
            loop
            muted
            playsInline
            aria-label="arrows surrounding brain symbolizing early intervention"
          >
            <source src="/images/autism/autism-support-EarlyIntervtab-ages0to3.mp4" type="video/mp4" />
            <ImageWithFallback
              src="/images/autism/autism-support-EarlyIntervtab-ages0to3.webp"
              alt="arrows surrounding brain symbolizing early intervention"
              className="block mx-auto w-96 max-w-full h-auto rounded-lg shadow-sm border border-[#2abcd4]"
            />
          </video>
        </div>

        <p className="text-sm text-slate-700 leading-relaxed text-center mb-8 max-w-3xl mx-auto">
          Early intervention services can significantly impact developmental trajectories for autistic children. A person-centered approach focuses on understanding symptoms, implementing effective strategies, and connecting with appropriate services to improve individual lives.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup>
        </p>

        <h3 className="text-[#0c264d] font-bold mb-5 text-lg text-center">
          Early Intervention Services
        </h3>

        {/* 2-Column Short Feature Cards — Big Double-Ring Circle Badges */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-5xl mx-auto">
          {/* Standard Circle Badge (Navy + Cyan) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="w-12 h-12 rounded-full bg-[#0c264d] text-[#2abcd4] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#2abcd4]">
              <Landmark className="w-6 h-6" />
            </div>
            <div className="pr-2">
              <h4 className="text-[#0c264d] font-bold text-sm mb-1">Federal Programs</h4>
              <p className="text-xs text-slate-700 leading-relaxed">
                Part C of IDEA provides early intervention services for infants and toddlers with developmental delays, ages 0-3.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup>
              </p>
            </div>
          </div>

          {/* Inverted Circle Badge (Cyan + Navy) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]"></div>
            <div className="w-12 h-12 rounded-full bg-[#2abcd4] text-[#0c264d] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0c264d]">
              <ClipboardList className="w-6 h-6" />
            </div>
            <div className="pr-2">
              <h4 className="text-[#0c264d] font-bold text-sm mb-1">Service Coordination</h4>
              <p className="text-xs text-slate-700 leading-relaxed">
                A service coordinator helps families navigate services and develop an Individualized Family Service Plan (IFSP).<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup>
              </p>
            </div>
          </div>

          {/* Inverted Circle Badge (Cyan + Navy) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]"></div>
            <div className="w-12 h-12 rounded-full bg-[#2abcd4] text-[#0c264d] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0c264d]">
              <Home className="w-6 h-6" />
            </div>
            <div className="pr-2">
              <h4 className="text-[#0c264d] font-bold text-sm mb-1">Home-Based Services</h4>
              <p className="text-xs text-slate-700 leading-relaxed">
                Services often delivered in the child's natural environment—home, daycare, or community settings.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup>
              </p>
            </div>
          </div>

          {/* Standard Circle Badge (Navy + Cyan) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="w-12 h-12 rounded-full bg-[#0c264d] text-[#2abcd4] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#2abcd4]">
              <Users className="w-6 h-6" />
            </div>
            <div className="pr-2">
              <h4 className="text-[#0c264d] font-bold text-sm mb-1">Parent Coaching</h4>
              <p className="text-xs text-slate-700 leading-relaxed">
                Teaching parents and caregivers strategies to support development throughout daily routines and activities.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup>
              </p>
            </div>
          </div>
        </div>

        {/* Wide Full-Width Card — Big Rounded Square Badge + 2-Color Diamonds */}
        <div className="mt-5 max-w-5xl mx-auto flex flex-col sm:flex-row items-start gap-5 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
          <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
          <div className="w-14 h-14 rounded-lg bg-[#0c264d] text-[#2abcd4] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#2abcd4]">
            <Sparkles className="w-7 h-7" />
          </div>
          <div className="flex-1 pr-2">
            <h4 className="text-[#0c264d] font-bold text-base mb-1">Evidence-Based Approaches</h4>
            <p className="text-xs text-slate-700 leading-relaxed mb-3">
              Research-supported early intervention models include:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="flex items-start gap-2.5">
                <div className="w-2.5 h-2.5 rotate-45 bg-[#0c264d] mt-1 shrink-0"></div>
                <span className="text-xs text-slate-700 leading-relaxed">Early Start Denver Model (ESDM)</span>
              </div>
              <div className="flex items-start gap-2.5">
                <div className="w-2.5 h-2.5 rotate-45 bg-[#2abcd4] mt-1 shrink-0"></div>
                <span className="text-xs text-slate-700 leading-relaxed">Pivotal Response Treatment (PRT)</span>
              </div>
              <div className="flex items-start gap-2.5">
                <div className="w-2.5 h-2.5 rotate-45 bg-[#2abcd4] mt-1 shrink-0"></div>
                <span className="text-xs text-slate-700 leading-relaxed">
                  Naturalistic Developmental Behavioral Interventions (NDBIs)<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">4</sup>
                </span>
              </div>
              <div className="flex items-start gap-2.5">
                <div className="w-2.5 h-2.5 rotate-45 bg-[#0c264d] mt-1 shrink-0"></div>
                <span className="text-xs text-slate-700 leading-relaxed">
                  Project ImPACT (parent-mediated intervention)<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">5</sup>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ==========================================
          SECTION 2: ESSENTIAL US RESOURCES (Navy — Icon-Free 3D Accent Cards)
      ========================================== */}
      <div className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-4 text-2xl text-center">
          Essential US Early Intervention Resources
        </h2>
        <p className="text-sm text-slate-700 leading-relaxed text-center mb-6 max-w-3xl mx-auto">
          Navigating the Early Intervention (EI) landscape can be overwhelming. These authoritative external resources provide invaluable, deep-dive information into how the US system works:
        </p>

        <div className="space-y-4 max-w-4xl mx-auto">
          {/* Wide 3D Accent Card (Navy Stripe) */}
          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="pl-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-1 border-b border-gray-100 pb-1">
                <a
                  href="https://www.zerotothree.org/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#0c264d] underline hover:text-[#2abcd4] transition-colors"
                >
                  Zero to Three
                </a>
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                While not autism-specific, this is a premier organization that beautifully lays out the entire landscape of early childhood development and Early Intervention in the United States.
              </p>
            </div>
          </div>

          {/* Wide 3D Accent Card (Cyan Stripe) */}
          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]"></div>
            <div className="pl-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-1 border-b border-gray-100 pb-1">
                <a
                  href="https://www.ecfr.gov/current/title-34/subtitle-B/chapter-III/part-303"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#0c264d] underline hover:text-[#2abcd4] transition-colors"
                >
                  eCFR Part 303: Early Intervention Federal Regulations
                </a>
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                For those who want to read the exact letter of the law, this is the official Electronic Code of Federal Regulations detailing IDEA Part C (the federal grant program that assists states in operating EI services).
              </p>
            </div>
          </div>

          {/* Wide 3D Accent Card — Research Highlight (Navy Stripe) */}
          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="pl-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-1 border-b border-gray-100 pb-1">
                Research on Early Intervention
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                Research shows that early, intensive intervention can improve outcomes, though every child's response is individual.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">6</sup>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ==========================================
          SECTION 3: RESEARCHING STRATEGIES (Cyan — Small Square Badges + CSS Dots)
      ========================================== */}
      <div className="bg-[#2abcd4]/20 border-2 border-[#2abcd4] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Researching Strategies
        </h2>

        {/* Preserved Oversized Graphic (max-w-lg) */}
        <div className="mx-auto w-full max-w-lg mb-6">
          <ImageWithFallback
            src="/images/autism/autism-support-EarlyIntervtab-ResStartegies.webp"
            alt="Brainopedia roadmap showing path of EI"
            className="block mx-auto w-full max-w-full h-auto rounded-lg shadow-sm border border-[#2abcd4]"
          />
        </div>

        <p className="text-sm text-slate-700 leading-relaxed text-center mb-8 max-w-3xl mx-auto">
          A diagnosis often brings the task of choosing effective supports and treatment approaches, which can be stressful or manageable depending on the individual. Combining approaches is common, and a strong support system with clear communication among the care team is essential for success.
        </p>

        {/* 3 Short Column Cards — Small Rounded Square Badges + 2-Color CSS Dots */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-5xl mx-auto">
          {/* Standard Small Square Badge (Navy + Cyan) */}
          <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm flex flex-col">
            <div className="flex items-center gap-3 mb-4 pb-3 border-b border-gray-100">
              <div className="w-10 h-10 rounded-lg bg-[#0c264d] text-[#2abcd4] flex items-center justify-center shrink-0 shadow-sm">
                <Stethoscope className="w-5 h-5" />
              </div>
              <h3 className="text-[#0c264d] font-bold text-sm">Medically Driven</h3>
            </div>
            <div className="space-y-2.5">
              <div className="flex items-start gap-2.5">
                <div className="w-2 h-2 rounded-full bg-[#0c264d] mt-1.5 shrink-0"></div>
                <span className="text-xs text-slate-700 leading-relaxed">Evidence-based methods</span>
              </div>
              <div className="flex items-start gap-2.5">
                <div className="w-2 h-2 rounded-full bg-[#2abcd4] mt-1.5 shrink-0"></div>
                <span className="text-xs text-slate-700 leading-relaxed">Clinical assessments</span>
              </div>
              <div className="flex items-start gap-2.5">
                <div className="w-2 h-2 rounded-full bg-[#0c264d] mt-1.5 shrink-0"></div>
                <span className="text-xs text-slate-700 leading-relaxed">Structured protocols</span>
              </div>
              <div className="flex items-start gap-2.5">
                <div className="w-2 h-2 rounded-full bg-[#2abcd4] mt-1.5 shrink-0"></div>
                <span className="text-xs text-slate-700 leading-relaxed">Professional oversight</span>
              </div>
            </div>
          </div>

          {/* Inverted Small Square Badge (Cyan + Navy) */}
          <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm flex flex-col">
            <div className="flex items-center gap-3 mb-4 pb-3 border-b border-gray-100">
              <div className="w-10 h-10 rounded-lg bg-[#2abcd4] text-[#0c264d] flex items-center justify-center shrink-0 shadow-sm">
                <GraduationCap className="w-5 h-5" />
              </div>
              <h3 className="text-[#0c264d] font-bold text-sm">Educational & Social</h3>
            </div>
            <div className="space-y-2.5">
              <div className="flex items-start gap-2.5">
                <div className="w-2 h-2 rounded-full bg-[#2abcd4] mt-1.5 shrink-0"></div>
                <span className="text-xs text-slate-700 leading-relaxed">School-based supports</span>
              </div>
              <div className="flex items-start gap-2.5">
                <div className="w-2 h-2 rounded-full bg-[#0c264d] mt-1.5 shrink-0"></div>
                <span className="text-xs text-slate-700 leading-relaxed">Community programs</span>
              </div>
              <div className="flex items-start gap-2.5">
                <div className="w-2 h-2 rounded-full bg-[#2abcd4] mt-1.5 shrink-0"></div>
                <span className="text-xs text-slate-700 leading-relaxed">Social skills groups</span>
              </div>
              <div className="flex items-start gap-2.5">
                <div className="w-2 h-2 rounded-full bg-[#0c264d] mt-1.5 shrink-0"></div>
                <span className="text-xs text-slate-700 leading-relaxed">Peer connections</span>
              </div>
            </div>
          </div>

          {/* Standard Small Square Badge (Navy + Cyan) */}
          <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm flex flex-col">
            <div className="flex items-center gap-3 mb-4 pb-3 border-b border-gray-100">
              <div className="w-10 h-10 rounded-lg bg-[#0c264d] text-[#2abcd4] flex items-center justify-center shrink-0 shadow-sm">
                <Compass className="w-5 h-5" />
              </div>
              <h3 className="text-[#0c264d] font-bold text-sm">Needs-Guided</h3>
            </div>
            <div className="space-y-2.5">
              <div className="flex items-start gap-2.5">
                <div className="w-2 h-2 rounded-full bg-[#0c264d] mt-1.5 shrink-0"></div>
                <span className="text-xs text-slate-700 leading-relaxed">Less structured choices</span>
              </div>
              <div className="flex items-start gap-2.5">
                <div className="w-2 h-2 rounded-full bg-[#2abcd4] mt-1.5 shrink-0"></div>
                <span className="text-xs text-slate-700 leading-relaxed">Individual preferences</span>
              </div>
              <div className="flex items-start gap-2.5">
                <div className="w-2 h-2 rounded-full bg-[#0c264d] mt-1.5 shrink-0"></div>
                <span className="text-xs text-slate-700 leading-relaxed">Flexible approaches</span>
              </div>
              <div className="flex items-start gap-2.5">
                <div className="w-2 h-2 rounded-full bg-[#2abcd4] mt-1.5 shrink-0"></div>
                <span className="text-xs text-slate-700 leading-relaxed">Family-centered care</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ==========================================
          SECTION 4: NAVIGATING ROADMAPS (Navy — Icon-Free 3D Accent Cards)
      ========================================== */}
      <div className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-4 text-2xl text-center">
          Navigating Roadmaps
        </h2>
        <p className="text-sm text-slate-700 leading-relaxed text-center mb-8 max-w-3xl mx-auto">
          Roadmaps outline the typical steps along an autism pathway, from diagnosis through life stages. The overview spans the entire lifespan with resources organized into stage-specific roadmaps.
        </p>

        {/* 5 Wide Stacked 3D Accent Cards */}
        <div className="space-y-3.5 max-w-4xl mx-auto">
          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="pl-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-1 border-b border-gray-100 pb-1">
                Stage 1: Early Intervention (Ages 0-3)
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                Diagnosis, Part C services, IFSP development, home-based supports, parent coaching, and naturalistic interventions.
              </p>
            </div>
          </div>

          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]"></div>
            <div className="pl-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-1 border-b border-gray-100 pb-1">
                Stage 2: School Years (Ages 3-21)<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">7</sup>
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                IEP development, special education services, classroom accommodations, therapies, and educational supports.
              </p>
            </div>
          </div>

          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="pl-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-1 border-b border-gray-100 pb-1">
                Stage 3: Transition Years (Ages 14-21)
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                Transition planning, vocational training, post-secondary education preparation, and independent living skills.
              </p>
            </div>
          </div>

          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]"></div>
            <div className="pl-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-1 border-b border-gray-100 pb-1">
                Stage 4: Young Adulthood (Ages 18-30)
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                Employment, higher education, relationships, housing, financial independence, and community participation.
              </p>
            </div>
          </div>

          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="pl-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-1 border-b border-gray-100 pb-1">
                Stage 5: Adulthood (Ages 30+)
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                Career development, relationships, family planning, aging with autism, healthcare navigation, and long-term support needs.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ==========================================
          SECTION 5: PROVIDER OPTIONS & SERVICES (Cyan — Naked Icons + Diamonds + Small Circle Badges)
      ========================================== */}
      <div className="bg-[#2abcd4]/20 border-2 border-[#2abcd4] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-4 text-2xl text-center">
          Provider Options & Services
        </h2>
        <p className="text-sm text-slate-700 leading-relaxed text-center mb-8 max-w-3xl mx-auto">
          Explore provider options and relevant online documents. Discover organizations, navigate barriers, and understand the types of information available to help you make informed choices.
        </p>

        {/* 2-Column Cards — Naked Icons (No Shape) + 2-Color Diamonds */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-5xl mx-auto">
          <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="flex items-center gap-3 mb-4 pb-2 border-b border-gray-100">
              <UserCheck className="w-6 h-6 text-[#0c264d] shrink-0" />
              <h3 className="text-[#0c264d] font-bold text-base">Who Offers Support</h3>
            </div>
            <div className="space-y-2.5 pr-2">
              <div className="flex items-start gap-2.5">
                <div className="w-2.5 h-2.5 rotate-45 bg-[#0c264d] mt-1 shrink-0"></div>
                <span className="text-xs text-slate-700 leading-relaxed">Developmental pediatricians</span>
              </div>
              <div className="flex items-start gap-2.5">
                <div className="w-2.5 h-2.5 rotate-45 bg-[#2abcd4] mt-1 shrink-0"></div>
                <span className="text-xs text-slate-700 leading-relaxed">Speech-language pathologists</span>
              </div>
              <div className="flex items-start gap-2.5">
                <div className="w-2.5 h-2.5 rotate-45 bg-[#0c264d] mt-1 shrink-0"></div>
                <span className="text-xs text-slate-700 leading-relaxed">Occupational therapists</span>
              </div>
              <div className="flex items-start gap-2.5">
                <div className="w-2.5 h-2.5 rotate-45 bg-[#2abcd4] mt-1 shrink-0"></div>
                <span className="text-xs text-slate-700 leading-relaxed">Behavior analysts (BCBAs)</span>
              </div>
              <div className="flex items-start gap-2.5">
                <div className="w-2.5 h-2.5 rotate-45 bg-[#0c264d] mt-1 shrink-0"></div>
                <span className="text-xs text-slate-700 leading-relaxed">Early intervention specialists</span>
              </div>
              <div className="flex items-start gap-2.5">
                <div className="w-2.5 h-2.5 rotate-45 bg-[#2abcd4] mt-1 shrink-0"></div>
                <span className="text-xs text-slate-700 leading-relaxed">Service coordinators</span>
              </div>
            </div>
          </div>

          <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]"></div>
            <div className="flex items-center gap-3 mb-4 pb-2 border-b border-gray-100">
              <Building2 className="w-6 h-6 text-[#2abcd4] shrink-0" />
              <h3 className="text-[#0c264d] font-bold text-base">Organizations</h3>
            </div>
            <div className="space-y-2.5 pr-2">
              <div className="flex items-start gap-2.5">
                <div className="w-2.5 h-2.5 rotate-45 bg-[#2abcd4] mt-1 shrink-0"></div>
                <span className="text-xs text-slate-700 leading-relaxed">State Part C programs</span>
              </div>
              <div className="flex items-start gap-2.5">
                <div className="w-2.5 h-2.5 rotate-45 bg-[#0c264d] mt-1 shrink-0"></div>
                <span className="text-xs text-slate-700 leading-relaxed">Regional centers</span>
              </div>
              <div className="flex items-start gap-2.5">
                <div className="w-2.5 h-2.5 rotate-45 bg-[#2abcd4] mt-1 shrink-0"></div>
                <span className="text-xs text-slate-700 leading-relaxed">Parent training centers</span>
              </div>
              <div className="flex items-start gap-2.5">
                <div className="w-2.5 h-2.5 rotate-45 bg-[#0c264d] mt-1 shrink-0"></div>
                <span className="text-xs text-slate-700 leading-relaxed">Autism support organizations</span>
              </div>
              <div className="flex items-start gap-2.5">
                <div className="w-2.5 h-2.5 rotate-45 bg-[#2abcd4] mt-1 shrink-0"></div>
                <span className="text-xs text-slate-700 leading-relaxed">Family resource centers</span>
              </div>
              <div className="flex items-start gap-2.5">
                <div className="w-2.5 h-2.5 rotate-45 bg-[#0c264d] mt-1 shrink-0"></div>
                <span className="text-xs text-slate-700 leading-relaxed">Community programs</span>
              </div>
            </div>
          </div>
        </div>

        {/* Wide Card with 4 Short Tiles — Small Circle Badges */}
        <div className="mt-5 max-w-5xl mx-auto bg-white p-5 rounded-xl border border-gray-200 shadow-sm">
          <h3 className="text-[#0c264d] font-bold text-base mb-4 text-center">
            Navigating Barriers
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Standard Small Circle Badge */}
            <div className="bg-[#f4f4f4]/70 rounded-lg p-4 text-center flex flex-col items-center">
              <div className="w-10 h-10 rounded-full bg-[#0c264d] text-[#2abcd4] flex items-center justify-center mb-2.5 shadow-sm">
                <Languages className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-[#0c264d] text-xs mb-1">Language</h4>
              <p className="text-xs text-slate-700 leading-relaxed">Translation services, multilingual providers</p>
            </div>

            {/* Inverted Small Circle Badge */}
            <div className="bg-[#f4f4f4]/70 rounded-lg p-4 text-center flex flex-col items-center">
              <div className="w-10 h-10 rounded-full bg-[#2abcd4] text-[#0c264d] flex items-center justify-center mb-2.5 shadow-sm">
                <Wallet className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-[#0c264d] text-xs mb-1">Finances</h4>
              <p className="text-xs text-slate-700 leading-relaxed">Free/low-cost services, sliding scales</p>
            </div>

            {/* Standard Small Circle Badge */}
            <div className="bg-[#f4f4f4]/70 rounded-lg p-4 text-center flex flex-col items-center">
              <div className="w-10 h-10 rounded-full bg-[#0c264d] text-[#2abcd4] flex items-center justify-center mb-2.5 shadow-sm">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-[#0c264d] text-xs mb-1">Insurance</h4>
              <p className="text-xs text-slate-700 leading-relaxed">Coverage navigation, Medicaid options</p>
            </div>

            {/* Inverted Small Circle Badge */}
            <div className="bg-[#f4f4f4]/70 rounded-lg p-4 text-center flex flex-col items-center">
              <div className="w-10 h-10 rounded-full bg-[#2abcd4] text-[#0c264d] flex items-center justify-center mb-2.5 shadow-sm">
                <MapPin className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-[#0c264d] text-xs mb-1">Where to Start</h4>
              <p className="text-xs text-slate-700 leading-relaxed">Referral processes, first steps</p>
            </div>
          </div>
        </div>
      </div>

      {/* ==========================================
          SECTION 6: UNDERSTANDING SYMPTOMS (Navy — Icon-Free 3D Accent Cards)
      ========================================== */}
      <div className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Understanding Symptoms During the Early Intervention Period
        </h2>

        <ImageWithFallback
          src="/images/autism/autism-support-EarlyIntervtab-road-thru-the-years.webp"
          alt="road symbolizing autism journey"
          className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#0c264d]"
        />

        <p className="text-sm text-slate-700 leading-relaxed text-center mb-6 max-w-3xl mx-auto">
          Exploring autism and neurodivergence sets the stage for deeper analysis: understanding symptoms helps identify strengths and challenges for autistic individuals of all ages, caregivers, providers, and the general public, with humane strategies to support understanding.
        </p>

        {/* Wide 3D Callout Card */}
        <div className="max-w-4xl mx-auto bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden mb-6">
          <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]"></div>
          <div className="pl-2">
            <p className="text-xs text-slate-700 leading-relaxed">
              <strong className="text-[#0c264d]">For Complete Symptom Information:</strong> See the{' '}
              <a
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  setCurrentArticle?.('autism-symptoms');
                }}
                className="text-[#0c264d] underline font-bold hover:text-[#2abcd4] transition-colors"
              >
                Symptoms & Characteristics page
              </a>{' '}
              which includes a comprehensive Symptoms Wheel visual guide to understanding autistic experiences across all areas.
            </p>
          </div>
        </div>

        {/* 4 Short 2-Column 3D Accent Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-4xl mx-auto">
          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="pl-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-1 border-b border-gray-100 pb-1">
                Re-framing Behaviors
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                Understanding behaviors through a neurodivergent lens—from re-framing aggression as dysregulation to recognizing communication attempts and sensory needs.
              </p>
            </div>
          </div>

          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]"></div>
            <div className="pl-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-1 border-b border-gray-100 pb-1">
                Sensory Overload
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                Recognizing signs of sensory overload, understanding individual sensory profiles, and identifying triggers across environments.
              </p>
            </div>
          </div>

          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]"></div>
            <div className="pl-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-1 border-b border-gray-100 pb-1">
                Communication Struggles
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                Understanding diverse communication styles, recognizing nonverbal communication, and supporting all forms of expression.
              </p>
            </div>
          </div>

          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="pl-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-1 border-b border-gray-100 pb-1">
                Attention Needs
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                Recognizing differences in attention patterns, understanding hyperfocus and distractibility, and supporting individual attention styles.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ==========================================
          SECTION 7: RESEARCH & CORE PRINCIPLE (Cyan — Naked Icon + Big Circle Badge)
      ========================================== */}
      <div className="bg-[#2abcd4]/20 border-2 border-[#2abcd4] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Research & Guiding Principles
        </h2>

        <div className="space-y-4 max-w-4xl mx-auto">
          {/* Wide Card — Naked Icon (No Shape) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <BookOpen className="w-7 h-7 text-[#0c264d] shrink-0 mt-0.5" />
            <div className="pr-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-1">
                Research on Early Intervention
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                Research shows that early, intensive intervention can improve outcomes, though every child's response is individual. The most effective programs are family-centered, delivered in natural environments, and respect the child's neurodivergent development.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">6</sup>
              </p>
            </div>
          </div>

          {/* Wide Card — Big Inverted Circle Double-Ring Badge */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]"></div>
            <div className="w-12 h-12 rounded-full bg-[#2abcd4] text-[#0c264d] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0c264d]">
              <HeartHandshake className="w-6 h-6" />
            </div>
            <div className="pr-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-1">Remember</h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                Early intervention isn't about "fixing" autism—it's about supporting development, building communication skills, and helping families understand and support their autistic child. The goal is to enhance quality of life and help children reach their individual potential, not to make them less autistic.
              </p>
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

        {/* CITED STUDIES: GREEN */}
        <div className="mb-6">
          <h4 className="text-sm uppercase tracking-wider text-[#10b981] font-bold mb-3 border-b border-[#10b981] border-opacity-20 pb-1">
            Cited Studies & Statistics
          </h4>
          <div className="text-xs space-y-3 text-slate-600 leading-relaxed" style={{ textIndent: 0 }}>
            <p>1. Whitehouse, A., et al. (2021). A randomized controlled trial of a pre-emptive intervention for infants at high clinical risk for autism. <i>JAMA Pediatrics</i>.</p>
            <p>2. U.S. Department of Education. (2023). Individuals with Disabilities Education Act (IDEA) Part C: Infants and Toddlers with Disabilities. <i>ED.gov</i>.</p>
            <p>3. Oono, I. P., et al. (2013). Parent-mediated early intervention for young children with autism spectrum disorders (ASD). <i>Cochrane Database of Systematic Reviews</i>.</p>
            <p>4. Schreibman, L., et al. (2015). Naturalistic Developmental Behavioral Interventions: Empirically Validated Treatments for Autism Spectrum Disorder. <i>Journal of Autism and Developmental Disorders</i>.</p>
            <p>5. Ingersoll, B., & Wainer, A. (2013). Initial efficacy of Project ImPACT: A parent-mediated social communication intervention for young children with ASD. <i>Journal of Autism and Developmental Disorders</i>.</p>
            <p>6. Dawson, G., et al. (2010). Randomized, controlled trial of an intervention for toddlers with autism: the Early Start Denver Model. <i>Pediatrics</i>.</p>
            <p>7. U.S. Department of Education. (2023). Individuals with Disabilities Education Act (IDEA) Part B: Assistance for All Children with Disabilities. <i>ED.gov</i>.</p>
          </div>
        </div>

        {/* BACKGROUND SOURCES: CYAN */}
        <div>
          <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
            Background Sources
          </h4>
          <ul className="list-none text-xs space-y-3 text-slate-600 leading-relaxed p-0 m-0" style={{ textIndent: 0 }}>
            <li>American Academy of Pediatrics (AAP). Autism Spectrum Disorder: Early Intervention.</li>
            <li>Zero to Three. Early Intervention for Infants and Toddlers.</li>
          </ul>
        </div>
      </div>
    </article>
  );
}