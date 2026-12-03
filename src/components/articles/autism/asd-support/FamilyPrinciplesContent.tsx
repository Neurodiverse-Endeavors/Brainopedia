import { ImageWithFallback } from '../../../figma/ImageWithFallback';
import {
  GraduationCap,
  BatteryCharging,
  Users,
  Heart,
  Brain,
  Wallet,
} from 'lucide-react';

interface FamilyPrinciplesContentProps {
  setCurrentArticle?: (article: string) => void;
}

const corePrinciples = [
  {
    label: 'Presume Competence',
    sup: '5',
    desc: 'Assume understanding and potential even when not obvious',
  },
  {
    label: 'Respect Autonomy',
    sup: '5',
    desc: 'Support choice-making and self-determination',
  },
  {
    label: 'Focus on Quality of Life',
    sup: '',
    desc: 'Not just skill acquisition or behavior reduction',
  },
  {
    label: 'Build on Strengths',
    sup: '',
    desc: 'Leverage special interests for learning and engagement',
  },
  {
    label: 'Accept Autistic Ways of Being',
    sup: '',
    desc: "Don't target harmless behaviors like stimming",
  },
  {
    label: 'Listen to Autistic Voices',
    sup: '5',
    desc: 'Center autistic perspectives in decisions',
  },
  {
    label: 'Teach to the Individual',
    sup: '',
    desc: 'One size does not fit all',
  },
  {
    label: 'Support Communication',
    sup: '',
    desc: 'Provide access to communication methods that work',
  },
  {
    label: 'Create Sensory-Friendly Environments',
    sup: '',
    desc: 'Reduce barriers rather than expecting constant adaptation',
  },
  {
    label: 'Promote Inclusion',
    sup: '5',
    desc: 'Support participation in community life',
  },
];

export function FamilyPrinciplesContent({ setCurrentArticle }: FamilyPrinciplesContentProps) {
  return (
    <article className="space-y-8 text-[#0c264d] font-spartan max-w-full w-full min-w-0">
      {/* ==========================================
          SECTION 1: FAMILY SUPPORT (Dark Cyan #0A9DC4 + Navy #0c264d)
      ========================================== */}
      <div className="bg-[#0A9DC4]/15 border-2 border-[#0A9DC4] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Family Support
        </h2>

        <ImageWithFallback
          src="/images/autism/autism-support-FPtab-3shoulders.webp"
          alt="Three family members with arms around shoulders showing family support"
          className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#0A9DC4]"
        />

        <p className="text-sm text-slate-700 leading-relaxed text-center mb-8 max-w-3xl mx-auto">
          Supporting an autistic family member impacts the whole family. Families need support, resources, and understanding to thrive alongside their autistic loved ones.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup>
        </p>

        <h3 className="text-[#0c264d] font-bold mb-5 text-lg text-center">
          Family Support Resources
        </h3>

        {/* 6 Horizontal Feature Cards — Alternating Standard & Inverted Square Double-Ring Badges */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-5xl mx-auto">
          {/* Standard Square Badge (Navy + Dark Cyan Ring) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="w-12 h-12 rounded-lg bg-[#0c264d] text-white flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0A9DC4]">
              <GraduationCap className="w-6 h-6" />
            </div>
            <div className="pr-2">
              <h4 className="text-[#0c264d] font-bold text-sm mb-1">
                Parent Training Programs
              </h4>
              <p className="text-xs text-slate-700 leading-relaxed">
                Evidence-based programs teaching strategies to support child development and behavior<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup>
              </p>
            </div>
          </div>

          {/* Inverted Twin Square Badge (Dark Cyan + Navy Ring) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
            <div className="w-12 h-12 rounded-lg bg-[#0A9DC4] text-white flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0c264d]">
              <BatteryCharging className="w-6 h-6" />
            </div>
            <div className="pr-2">
              <h4 className="text-[#0c264d] font-bold text-sm mb-1">Respite Care</h4>
              <p className="text-xs text-slate-700 leading-relaxed">
                Temporary relief care allowing families necessary breaks to rest and recharge<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup>
              </p>
            </div>
          </div>

          {/* Inverted Twin Square Badge (Dark Cyan + Navy Ring) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
            <div className="w-12 h-12 rounded-lg bg-[#0A9DC4] text-white flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0c264d]">
              <Users className="w-6 h-6" />
            </div>
            <div className="pr-2">
              <h4 className="text-[#0c264d] font-bold text-sm mb-1">Support Groups</h4>
              <p className="text-xs text-slate-700 leading-relaxed">
                Connection with other autism families for shared experiences and mutual support
              </p>
            </div>
          </div>

          {/* Standard Square Badge (Navy + Dark Cyan Ring) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="w-12 h-12 rounded-lg bg-[#0c264d] text-white flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0A9DC4]">
              <Heart className="w-6 h-6" />
            </div>
            <div className="pr-2">
              <h4 className="text-[#0c264d] font-bold text-sm mb-1">Sibling Support</h4>
              <p className="text-xs text-slate-700 leading-relaxed">
                Programs and resources specifically for siblings of autistic children<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">4</sup>
              </p>
            </div>
          </div>

          {/* Standard Square Badge (Navy + Dark Cyan Ring) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="w-12 h-12 rounded-lg bg-[#0c264d] text-white flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0A9DC4]">
              <Brain className="w-6 h-6" />
            </div>
            <div className="pr-2">
              <h4 className="text-[#0c264d] font-bold text-sm mb-1">
                Mental Health Support
              </h4>
              <p className="text-xs text-slate-700 leading-relaxed">
                Therapy and counseling for family members experiencing stress, anxiety, or depression
              </p>
            </div>
          </div>

          {/* Inverted Twin Square Badge (Dark Cyan + Navy Ring) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
            <div className="w-12 h-12 rounded-lg bg-[#0A9DC4] text-white flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0c264d]">
              <Wallet className="w-6 h-6" />
            </div>
            <div className="pr-2">
              <h4 className="text-[#0c264d] font-bold text-sm mb-1">
                Financial Assistance
              </h4>
              <p className="text-xs text-slate-700 leading-relaxed">
                Understanding benefits like SSI, Medicaid waivers, tax deductions, and other financial resources
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ==========================================
          SECTION 2: ADVOCACY TRAINING (Navy — Icon-Free 3D Accent Cards)
      ========================================== */}
      <div className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-4 text-2xl text-center">
          Advocacy Training
        </h2>

        <p className="text-sm text-slate-700 leading-relaxed text-center mb-8 max-w-3xl mx-auto">
          Learning to effectively advocate for your family member's needs across settings:
        </p>

        {/* 3 Icon-Free 3D Accent Border Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-5xl mx-auto">
          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="pl-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-2 border-b border-gray-100 pb-1">
                School Advocacy
              </h3>
              <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed">
                <li>IEP/504 meetings</li>
                <li>Requesting evaluations</li>
                <li>Understanding rights</li>
                <li>Documenting concerns</li>
              </ul>
            </div>
          </div>

          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
            <div className="pl-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-2 border-b border-gray-100 pb-1">
                Medical Advocacy
              </h3>
              <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed">
                <li>Communicating with doctors</li>
                <li>Requesting accommodations</li>
                <li>Getting referrals</li>
                <li>Insurance navigation</li>
              </ul>
            </div>
          </div>

          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="pl-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-2 border-b border-gray-100 pb-1">
                Community Advocacy
              </h3>
              <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed">
                <li>Access to programs</li>
                <li>Public accommodations</li>
                <li>Legal protections</li>
                <li>Awareness education</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* ==========================================
          SECTION 3: PRINCIPLES OF EFFECTIVE, RESPECTFUL SUPPORT (Dark Cyan — 2-Color Diamonds)
      ========================================== */}
      <div className="bg-[#0A9DC4]/15 border-2 border-[#0A9DC4] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-4 text-2xl text-center">
          Principles of Effective, Respectful Support
        </h2>

        <p className="text-sm text-slate-700 leading-relaxed text-center mb-6 max-w-3xl mx-auto">
          Quality autism support is grounded in neurodiversity-affirming principles that respect autistic ways of being while providing meaningful assistance.
        </p>

        <h3 className="text-[#0c264d] font-bold mb-5 text-lg text-center">
          Core Principles
        </h3>

        {/* 10 Short Cards — Alternating 2-Color CSS Diamonds (Navy & Dark Cyan) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-5xl mx-auto">
          {corePrinciples.map((item, idx) => {
            const isDarkCyan =
              Math.floor(idx / 2) % 2 === 0 ? idx % 2 === 1 : idx % 2 === 0;
            return (
              <div
                key={item.label}
                className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm flex items-start gap-3"
              >
                <div
                  className={`w-2.5 h-2.5 rotate-45 mt-1.5 shrink-0 ${
                    isDarkCyan ? 'bg-[#0A9DC4]' : 'bg-[#0c264d]'
                  }`}
                ></div>
                <div>
                  <h4 className="text-[#0c264d] font-bold text-sm mb-0.5">
                    {item.label}
                    {item.sup && (
                      <sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">
                        {item.sup}
                      </sup>
                    )}
                  </h4>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* ==========================================
          SECTION 4: REMEMBER (Navy — Icon-Free 3D Accent Card)
      ========================================== */}
      <div className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Remember
        </h2>

        <div className="max-w-4xl mx-auto bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
          <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
          <div className="pl-2">
            <p className="text-sm text-slate-700 leading-relaxed">
              "Nothing about us without us" — autistic individuals should be included in decisions about their own support, services, and lives. The best support respects autonomy, builds on strengths, and centers the autistic person's own goals and preferences.
            </p>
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
            <p>1. Karst, J. S., & Van Hecke, A. V. (2012). Parent and family impact of autism spectrum disorders: A review and proposed model for intervention evaluation. <i>Clinical Child and Family Psychology Review</i>.</p>
            <p>2. Bearss, K., et al. (2015). Effect of parent training vs parent education on behavioral problems in children with autism spectrum disorder: A randomized clinical trial. <i>JAMA</i>.</p>
            <p>3. Whitmore, K. E. (2016). Respite care and stress among caregivers of children with autism spectrum disorder: An integrative review. <i>Journal of Pediatric Nursing</i>.</p>
            <p>4. Mead, J., et al. (2011). A systematic review of the psychosocial needs of siblings of children with autism spectrum disorders. <i>Journal of Autism and Developmental Disorders</i>.</p>
            <p>5. Leadbitter, K., et al. (2021). Autistic self-advocacy and the neurodiversity movement: Implications for autism early intervention and childhood education. <i>Frontiers in Psychology</i>.</p>
          </div>
        </div>

        {/* BACKGROUND SOURCES: CYAN */}
        <div>
          <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
            Background Sources
          </h4>
          <ul className="list-none text-xs space-y-3 text-slate-600 leading-relaxed p-0 m-0" style={{ textIndent: 0 }}>
            <li>American Psychiatric Association. (2022). <i>Diagnostic and Statistical Manual of Mental Disorders</i> (5th ed., text rev.). American Psychiatric Publishing.</li>
          </ul>
        </div>
      </div>
    </article>
  );
}