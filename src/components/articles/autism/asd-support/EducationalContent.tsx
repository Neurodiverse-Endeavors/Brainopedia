import { ImageWithFallback } from '../../../figma/ImageWithFallback';
import {
  FileText,
  ShieldCheck,
  Users,
  HeartHandshake,
  Compass,
  SlidersHorizontal,
  BookOpen,
  ClipboardCheck,
  MessageCircle,
  Scale,
} from 'lucide-react';

interface EducationalContentProps {
  setCurrentArticle?: (article: string) => void;
}

const placementOptions = [
  {
    label: 'General Education with Supports',
    desc: 'Full inclusion in general education classroom with accommodations, modifications, and support services. Student participates in all typical classroom activities with appropriate supports.',
    inverted: false,
  },
  {
    label: 'Resource Room',
    desc: 'Part-time specialized instruction in a resource room for specific subjects or skills, with the rest of the day spent in general education. Often used for reading, math, or academic support.',
    inverted: true,
  },
  {
    label: 'Special Education Classroom',
    desc: 'Self-contained classroom with smaller class size, specialized curriculum, and intensive support. May include opportunities for inclusion in general education for certain subjects or activities.',
    inverted: false,
  },
  {
    label: 'Specialized School',
    desc: 'School specifically designed for students with disabilities, with specialized staff, programs, and therapeutic services on-site. May be public or private.',
    inverted: true,
  },
  {
    label: 'Homeschooling',
    desc: 'Some families choose to homeschool with support from online programs, co-ops, therapists, and educational consultants. May still access some school services depending on state laws.',
    inverted: false,
  },
];

export function EducationalContent({ setCurrentArticle }: EducationalContentProps) {
  return (
    <article className="space-y-8 text-[#0c264d] font-spartan max-w-full w-full min-w-0">
      {/* ==========================================
          SECTION 1: EDUCATIONAL SUPPORT & SPECIAL EDUCATION SERVICES (Gold)
      ========================================== */}
      <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Educational Support
        </h2>

        {/* Centered Looping MP4/WebP Video */}
        <div className="mx-auto w-96 max-w-full mb-6">
          <video
            poster="/images/autism/autism-support-EduSuptab-scales.webp"
            className="w-full h-auto rounded-lg shadow-sm border border-[#ffd166]"
            autoPlay
            loop
            muted
            playsInline
            aria-label="Animation displaying educational scales and supports"
          >
            <source src="/images/autism/autism-support-EduSuptab-scales.mp4" type="video/mp4" />
            <ImageWithFallback
              src="/images/autism/autism-support-EduSuptab-scales.webp"
              alt="Animation displaying educational scales and supports"
              className="block mx-auto w-96 max-w-full h-auto rounded-lg shadow-sm border border-[#ffd166]"
            />
          </video>
        </div>

        <p className="text-sm text-slate-700 leading-relaxed text-center mb-8 max-w-3xl mx-auto">
          Under the Individuals with Disabilities Education Act (IDEA), autistic students are entitled to a free appropriate public education (FAPE) with services tailored to their unique needs.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup>
        </p>

        <h3 className="text-[#0c264d] font-bold mb-5 text-lg text-center">
          Special Education Services
        </h3>

        {/* 2-Column Feature Cards — Smaller Double-Ring Circle Badges + 2-Color Diamonds */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-5xl mx-auto">
          {/* Standard Badge (Dark Cyan + Gold) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
            <div className="w-10 h-10 rounded-full bg-[#0A9DC4] text-white flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166] mt-0.5">
              <FileText className="w-5 h-5 text-white" color="#ffffff" strokeWidth={2.25} />
            </div>
            <div className="pr-2 flex-1">
              <h4 className="text-[#0c264d] font-bold text-sm mb-1">
                IEP (Individualized Education Program)
              </h4>
              <p className="text-xs text-slate-700 leading-relaxed mb-3">
                Legally binding document outlining goals, services, and accommodations for students ages 3-21.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup>
              </p>
              <div className="space-y-2">
                <div className="flex items-start gap-2.5">
                  <div className="w-2.5 h-2.5 rotate-45 bg-[#0A9DC4] mt-1 shrink-0"></div>
                  <span className="text-xs text-slate-700 leading-relaxed">Annual goals and progress monitoring</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <div className="w-2.5 h-2.5 rotate-45 bg-[#ffd166] mt-1 shrink-0"></div>
                  <span className="text-xs text-slate-700 leading-relaxed">Specialized instruction and services</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <div className="w-2.5 h-2.5 rotate-45 bg-[#0A9DC4] mt-1 shrink-0"></div>
                  <span className="text-xs text-slate-700 leading-relaxed">Accommodations and modifications</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <div className="w-2.5 h-2.5 rotate-45 bg-[#ffd166] mt-1 shrink-0"></div>
                  <span className="text-xs text-slate-700 leading-relaxed">Placement decisions</span>
                </div>
              </div>
            </div>
          </div>

          {/* Inverted Twin Badge (Gold + Dark Cyan) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
            <div className="w-10 h-10 rounded-full bg-[#ffd166] text-[#0c264d] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0A9DC4] mt-0.5">
              <ShieldCheck className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
            </div>
            <div className="pr-2 flex-1">
              <h4 className="text-[#0c264d] font-bold text-sm mb-1">504 Plan</h4>
              <p className="text-xs text-slate-700 leading-relaxed mb-3">
                Accommodations for students who don&apos;t need specialized instruction.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup>
              </p>
              <div className="space-y-2">
                <div className="flex items-start gap-2.5">
                  <div className="w-2.5 h-2.5 rotate-45 bg-[#ffd166] mt-1 shrink-0"></div>
                  <span className="text-xs text-slate-700 leading-relaxed">Covers K-12 and college</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <div className="w-2.5 h-2.5 rotate-45 bg-[#0A9DC4] mt-1 shrink-0"></div>
                  <span className="text-xs text-slate-700 leading-relaxed">Focuses on access and barriers</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <div className="w-2.5 h-2.5 rotate-45 bg-[#ffd166] mt-1 shrink-0"></div>
                  <span className="text-xs text-slate-700 leading-relaxed">Less intensive than IEP</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <div className="w-2.5 h-2.5 rotate-45 bg-[#0A9DC4] mt-1 shrink-0"></div>
                  <span className="text-xs text-slate-700 leading-relaxed">Covers broader disabilities</span>
                </div>
              </div>
            </div>
          </div>

          {/* Inverted Twin Badge (Gold + Dark Cyan) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
            <div className="w-10 h-10 rounded-full bg-[#ffd166] text-[#0c264d] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0A9DC4] mt-0.5">
              <Users className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
            </div>
            <div className="pr-2 flex-1">
              <h4 className="text-[#0c264d] font-bold text-sm mb-1">
                Least Restrictive Environment (LRE)
              </h4>
              <p className="text-xs text-slate-700 leading-relaxed">
                Students should be educated with non-disabled peers to the maximum extent appropriate, with supports provided as needed.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">4</sup>
              </p>
            </div>
          </div>

          {/* Standard Badge (Dark Cyan + Gold) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
            <div className="w-10 h-10 rounded-full bg-[#0A9DC4] text-white flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166] mt-0.5">
              <HeartHandshake className="w-5 h-5 text-white" color="#ffffff" strokeWidth={2.25} />
            </div>
            <div className="pr-2 flex-1">
              <h4 className="text-[#0c264d] font-bold text-sm mb-1">Related Services</h4>
              <p className="text-xs text-slate-700 leading-relaxed mb-3">
                Support services necessary for students to benefit from special education:
              </p>
              <div className="space-y-2">
                <div className="flex items-start gap-2.5">
                  <div className="w-2.5 h-2.5 rotate-45 bg-[#0A9DC4] mt-1 shrink-0"></div>
                  <span className="text-xs text-slate-700 leading-relaxed">Speech-language therapy</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <div className="w-2.5 h-2.5 rotate-45 bg-[#ffd166] mt-1 shrink-0"></div>
                  <span className="text-xs text-slate-700 leading-relaxed">Occupational therapy</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <div className="w-2.5 h-2.5 rotate-45 bg-[#0A9DC4] mt-1 shrink-0"></div>
                  <span className="text-xs text-slate-700 leading-relaxed">Counseling services</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <div className="w-2.5 h-2.5 rotate-45 bg-[#ffd166] mt-1 shrink-0"></div>
                  <span className="text-xs text-slate-700 leading-relaxed">Transportation</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <div className="w-2.5 h-2.5 rotate-45 bg-[#0A9DC4] mt-1 shrink-0"></div>
                  <span className="text-xs text-slate-700 leading-relaxed">Assistive technology</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Wide Full-Width Card — Clean Rounded Square Badge */}
        <div className="mt-4 max-w-5xl mx-auto flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
          <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
          <div className="w-10 h-10 rounded-lg bg-[#0A9DC4] text-white flex items-center justify-center shrink-0 shadow-sm mt-0.5">
            <Compass className="w-5 h-5 text-white" color="#ffffff" strokeWidth={2.25} />
          </div>
          <div className="flex-1 pr-2">
            <h4 className="text-[#0c264d] font-bold text-base mb-1">Transition Planning</h4>
            <p className="text-sm text-slate-700 leading-relaxed">
              Beginning at age 14-16, IEPs must include transition planning for post-secondary education, employment, and independent living.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">5</sup>
            </p>
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION 2: EDUCATIONAL ACCOMMODATIONS (Dark Cyan)
      ========================================== */}
      <section className="bg-[#0A9DC4]/15 border-2 border-[#0A9DC4] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Educational Accommodations
        </h2>

        {/* Centered Looping MP4/WebP Video */}
        <div className="mx-auto w-96 max-w-full mb-6">
          <video
            poster="/images/autism/autism-support-EduSuptab-Accommodations.webp"
            className="w-full h-auto rounded-lg shadow-sm border border-[#0A9DC4]"
            autoPlay
            loop
            muted
            playsInline
            aria-label="Animation displaying educational accommodations and supports"
          >
            <source
              src="/images/autism/autism-support-EduSuptab-Accommodations.mp4"
              type="video/mp4"
            />
            <ImageWithFallback
              src="/images/autism/autism-support-EduSuptab-Accommodations.webp"
              alt="Animation displaying educational accommodations and supports"
              className="block mx-auto w-96 max-w-full h-auto rounded-lg shadow-sm border border-[#0A9DC4]"
            />
          </video>
        </div>

        <p className="text-sm text-slate-700 leading-relaxed text-center mb-8 max-w-3xl mx-auto">
          Common helpful accommodations that can support autistic students in accessing the curriculum:<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">6</sup>
        </p>

        {/* Wide Horizontal Feature Blocks — Clean Rounded Square Badges + 2-Color CSS Dots */}
        <div className="max-w-5xl mx-auto space-y-4">
          {/* Standard Rounded Square Badge (Dark Cyan) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
            <div className="w-10 h-10 rounded-lg bg-[#0A9DC4] text-white flex items-center justify-center shrink-0 shadow-sm mt-0.5">
              <SlidersHorizontal className="w-5 h-5 text-white" color="#ffffff" strokeWidth={2.25} />
            </div>
            <div className="flex-1 pr-2">
              <h3 className="text-[#0c264d] font-bold text-base mb-3 pb-2 border-b border-gray-100">
                Environmental
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2">
                <div className="flex items-start gap-2.5">
                  <div className="w-2 h-2 rounded-full bg-[#0A9DC4] mt-1.5 shrink-0"></div>
                  <span className="text-xs text-slate-700 leading-relaxed">Quiet workspace</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <div className="w-2 h-2 rounded-full bg-[#ffd166] mt-1.5 shrink-0"></div>
                  <span className="text-xs text-slate-700 leading-relaxed">Noise-canceling headphones</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <div className="w-2 h-2 rounded-full bg-[#0A9DC4] mt-1.5 shrink-0"></div>
                  <span className="text-xs text-slate-700 leading-relaxed">Sensory-friendly lighting</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <div className="w-2 h-2 rounded-full bg-[#ffd166] mt-1.5 shrink-0"></div>
                  <span className="text-xs text-slate-700 leading-relaxed">Movement breaks</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <div className="w-2 h-2 rounded-full bg-[#0A9DC4] mt-1.5 shrink-0"></div>
                  <span className="text-xs text-slate-700 leading-relaxed">Fidget tools allowed</span>
                </div>
              </div>
            </div>
          </div>

          {/* Inverted Rounded Square Badge (Gold + Crisp Navy Border) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
            <div className="w-10 h-10 rounded-lg bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 flex items-center justify-center shrink-0 shadow-sm mt-0.5">
              <BookOpen className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
            </div>
            <div className="flex-1 pr-2">
              <h3 className="text-[#0c264d] font-bold text-base mb-3 pb-2 border-b border-gray-100">
                Instructional
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2">
                <div className="flex items-start gap-2.5">
                  <div className="w-2 h-2 rounded-full bg-[#ffd166] mt-1.5 shrink-0"></div>
                  <span className="text-xs text-slate-700 leading-relaxed">Visual schedules</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <div className="w-2 h-2 rounded-full bg-[#0A9DC4] mt-1.5 shrink-0"></div>
                  <span className="text-xs text-slate-700 leading-relaxed">Written instructions</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <div className="w-2 h-2 rounded-full bg-[#ffd166] mt-1.5 shrink-0"></div>
                  <span className="text-xs text-slate-700 leading-relaxed">Advance notice of changes</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <div className="w-2 h-2 rounded-full bg-[#0A9DC4] mt-1.5 shrink-0"></div>
                  <span className="text-xs text-slate-700 leading-relaxed">Reduced homework</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <div className="w-2 h-2 rounded-full bg-[#ffd166] mt-1.5 shrink-0"></div>
                  <span className="text-xs text-slate-700 leading-relaxed">Modified assignments</span>
                </div>
              </div>
            </div>
          </div>

          {/* Standard Rounded Square Badge (Dark Cyan) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
            <div className="w-10 h-10 rounded-lg bg-[#0A9DC4] text-white flex items-center justify-center shrink-0 shadow-sm mt-0.5">
              <ClipboardCheck className="w-5 h-5 text-white" color="#ffffff" strokeWidth={2.25} />
            </div>
            <div className="flex-1 pr-2">
              <h3 className="text-[#0c264d] font-bold text-base mb-3 pb-2 border-b border-gray-100">
                Assessment
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2">
                <div className="flex items-start gap-2.5">
                  <div className="w-2 h-2 rounded-full bg-[#0A9DC4] mt-1.5 shrink-0"></div>
                  <span className="text-xs text-slate-700 leading-relaxed">Extended time on tests</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <div className="w-2 h-2 rounded-full bg-[#ffd166] mt-1.5 shrink-0"></div>
                  <span className="text-xs text-slate-700 leading-relaxed">Alternative formats</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <div className="w-2 h-2 rounded-full bg-[#0A9DC4] mt-1.5 shrink-0"></div>
                  <span className="text-xs text-slate-700 leading-relaxed">Quiet testing room</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <div className="w-2 h-2 rounded-full bg-[#ffd166] mt-1.5 shrink-0"></div>
                  <span className="text-xs text-slate-700 leading-relaxed">Oral responses allowed</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <div className="w-2 h-2 rounded-full bg-[#0A9DC4] mt-1.5 shrink-0"></div>
                  <span className="text-xs text-slate-700 leading-relaxed">Calculator/computer use</span>
                </div>
              </div>
            </div>
          </div>

          {/* Wide Full-Width Card — Bare Open High-Contrast Icon + Left Stripe */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
            <div className="pl-2 flex flex-col sm:flex-row items-start gap-4 flex-1">
              <MessageCircle
                className="w-6 h-6 text-[#0A9DC4] shrink-0 mt-0.5"
                color="#0A9DC4"
                strokeWidth={2.25}
              />
              <div>
                <h3 className="text-[#0c264d] font-bold text-base mb-1">Social Skills Support</h3>
                <p className="text-sm text-slate-700 leading-relaxed">
                  Social skills groups, lunch bunches, peer buddy systems, and structured recess support can help autistic students navigate social situations at school.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION 3: EDUCATIONAL PLACEMENT OPTIONS (Gold — Split-Rail Dossier)
      ========================================== */}
      <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-4 text-2xl text-center">
          Educational Placement Options
        </h2>

        <p className="text-sm text-slate-700 leading-relaxed text-center mb-8 max-w-3xl mx-auto">
          Placement should be determined by the student&apos;s individual needs, following the principle of least restrictive environment:
        </p>

        {/* Split-Rail Dossier (Icon-Free 4/8 Layout — No Misleading Step Numbers) */}
        <div className="space-y-4 max-w-5xl mx-auto">
          {placementOptions.map((item) => (
            <div
              key={item.label}
              className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-gray-200"
            >
              <div
                className={`absolute left-0 top-0 bottom-0 w-1.5 ${
                  item.inverted ? 'bg-[#ffd166]' : 'bg-[#0A9DC4]'
                }`}
              ></div>
              <div className="lg:col-span-4 bg-[#f4f4f4]/70 p-5 pl-6 flex items-center">
                <h3 className="text-[#0c264d] font-bold text-sm">{item.label}</h3>
              </div>
              <div className="lg:col-span-8 p-5 flex items-center">
                <p className="text-sm text-slate-700 leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ==========================================
          SECTION 4: PARENT RIGHTS & ADVOCACY (Dark Cyan)
      ========================================== */}
      <section className="bg-[#0A9DC4]/15 border-2 border-[#0A9DC4] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">Remember</h2>

        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
          <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
          <div className="w-10 h-10 rounded-full bg-[#ffd166] text-[#0c264d] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0A9DC4] mt-0.5">
            <Scale className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
          </div>
          <div className="pr-2 flex-1">
            <h3 className="text-[#0c264d] font-bold text-base mb-1">
              Equal Partners on the IEP Team
            </h3>
            <p className="text-sm text-slate-700 leading-relaxed">
              Parents are equal members of the IEP team. You have the right to participate fully in educational decisions, request evaluations, bring advocates, and if needed, pursue dispute resolution. Don&apos;t hesitate to ask questions and advocate for your child&apos;s needs.
            </p>
          </div>
        </div>
      </section>

      {/* BOTTOM BACK BUTTON */}
      <div className="mt-8 mb-12 flex justify-end w-full clear-both">
        <button
          type="button"
          onClick={() => setCurrentArticle?.('autism')}
          className="bg-[#ffd166] hover:bg-[#0c264d] text-[#0c264d] hover:text-white font-normal py-3 px-6 rounded-lg transition-colors duration-200 flex items-center gap-2 whitespace-nowrap shrink-0 shadow-sm text-sm"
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
            Cited Studies &amp; Statistics
          </h4>
          <div className="text-xs space-y-3 text-slate-600 leading-relaxed" style={{ textIndent: 0 }}>
            <p>1. U.S. Department of Education. (2023). Sec. 300.101 Free appropriate public education (FAPE). <i>Individuals with Disabilities Education Act (IDEA)</i>.</p>
            <p>2. U.S. Department of Education. (2023). Sec. 300.320 Definition of individualized education program. <i>Individuals with Disabilities Education Act (IDEA)</i>.</p>
            <p>3. U.S. Department of Education, Office for Civil Rights. (2023). Protecting Students With Disabilities. <i>Section 504 of the Rehabilitation Act of 1973</i>.</p>
            <p>4. U.S. Department of Education. (2023). Sec. 300.114 LRE requirements. <i>Individuals with Disabilities Education Act (IDEA)</i>.</p>
            <p>5. U.S. Department of Education. (2023). Sec. 300.320(b) Transition services. <i>Individuals with Disabilities Education Act (IDEA)</i>.</p>
            <p>6. Hume, K., et al. (2021). Evidence-based practices for children, youth, and young adults with autism spectrum disorder: A comprehensive review. <i>Journal of Autism and Developmental Disorders</i>.</p>
          </div>
        </div>

        {/* BACKGROUND SOURCES: CYAN */}
        <div>
          <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
            Background Sources
          </h4>
          <ul className="list-none text-xs space-y-3 text-slate-600 leading-relaxed p-0 m-0" style={{ textIndent: 0 }}>
            <li>Organization for Autism Research (OAR). <i>Navigating the Special Education System</i>.</li>
            <li>Wrightslaw. <i>Special Education Law and Advocacy for Parents</i>.</li>
          </ul>
        </div>
      </div>
    </article>
  );
}