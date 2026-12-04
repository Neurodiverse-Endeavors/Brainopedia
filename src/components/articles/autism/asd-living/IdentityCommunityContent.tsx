import {
  Sparkles,
  Heart,
  Shield,
  MessageCircle,
  Compass,
  Quote,
  HeartHandshake,
  MessageSquare,
  BookOpen,
  Megaphone,
  Scale,
} from 'lucide-react';
import { ImageWithFallback } from '../../../../components/figma/ImageWithFallback';

interface IdentityCommunityContentProps {
  setCurrentArticle?: (article: string) => void;
}

export function IdentityCommunityContent({ setCurrentArticle }: IdentityCommunityContentProps) {
  return (
    <article className="space-y-8 text-[#0c264d] font-spartan max-w-full w-full min-w-0 animate-fadeIn">
      {/* ==========================================
          SECTION 1: THE JOURNEY OF IDENTITY (Gold #ffd166 + Navy #0c264d)
      ========================================== */}
      <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
        <p className="text-xs uppercase tracking-wider text-[#0c264d] font-bold text-center mb-1">
          Identity & Community
        </p>
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          The Journey of Identity
        </h2>

        <ImageWithFallback
          src="/images/autism/autism-living-ICtab-acceptance.webp"
          alt="Brain with infinity symbol representing all neurodiversity"
          className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#ffd166]"
        />

        <p className="text-sm text-slate-700 leading-relaxed text-center mb-8 max-w-3xl mx-auto">
          Understanding oneself as autistic is often a lifelong process of reframing experiences through a neuro-affirming lens—moving from confusion or internalized stigma toward authentic self-knowledge and self-compassion.
        </p>

        {/* 4 Short Horizontal Feature Cards — Big Double-Ring Circle Badges */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-5xl mx-auto">
          {/* Standard Circle Badge (Navy + Gold) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]"></div>
            <div className="w-12 h-12 rounded-full bg-[#2abcd4] text-[#ffd166] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166]">
              <Sparkles className="w-6 h-6" />
            </div>
            <div className="pr-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-1">
                Late Diagnosis
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                For many adults, a diagnosis provides a "missing piece," replacing years of self-criticism with self-understanding and allowing them to reinterpret past sensory or social struggles without blame.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup>
              </p>
            </div>
          </div>

          {/* Inverted Twin Circle Badge (Gold + Navy) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
            <div className="w-12 h-12 rounded-full bg-[#ffd166] text-[#2abcd4] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#2abcd4]">
              <Heart className="w-6 h-6" />
            </div>
            <div className="pr-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-1">
                Moving Beyond Shame
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                Shifting from a "disorder" mindset to seeing autism as a natural neurological variation builds positive autistic social identity, which research links directly to higher self-esteem and lower anxiety and depression.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup>
              </p>
            </div>
          </div>

          {/* Inverted Twin Circle Badge (Gold + Navy) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
            <div className="w-12 h-12 rounded-full bg-[#ffd166] text-[#2abcd4] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#2abcd4]">
              <Shield className="w-6 h-6" />
            </div>
            <div className="pr-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-1">
                Disclosure & Minority Stress
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                Navigating when and how to share one's autistic identity with employers, friends, or the public is deeply personal. Research applying the Minority Stress Model shows that chronic stigma and pressure to conceal identity significantly impact mental wellbeing.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup>
              </p>
            </div>
          </div>

          {/* Standard Circle Badge (Navy + Gold) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#4abcd4]"></div>
            <div className="w-12 h-12 rounded-full bg-[#2abcd4] text-[#ffd166] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166]">
              <MessageCircle className="w-6 h-6" />
            </div>
            <div className="pr-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-1">
                Identity-First & Person-First Language
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                Large community surveys show that a majority of autistic adults prefer identity-first language ("autistic person") because autism shapes how they experience the world, though individual language preferences should always be respected.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">4</sup>
              </p>
            </div>
          </div>
        </div>

        {/* Wide Full-Width Card — Big Rounded Square Badge + 2-Color Diamonds */}
        <div className="mt-5 max-w-5xl mx-auto flex flex-col sm:flex-row items-start gap-5 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
          <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]"></div>
          <div className="w-14 h-14 rounded-lg bg-[#2abcd4] text-[#ffd166] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166]">
            <Compass className="w-7 h-7" />
          </div>
          <div className="flex-1 pr-2">
            <h3 className="text-[#0c264d] font-bold text-base mb-1">
              Intersectionality & Diverse Identities
            </h3>
            <p className="text-xs text-slate-700 leading-relaxed mb-3">
              Autistic people belong to every cultural, racial, gender, and socioeconomic background, and overlapping identities shape both lived experience and access to support:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="flex items-start gap-2.5">
                <div className="w-2.5 h-2.5 rotate-45 bg-[#2abcd4] mt-1 shrink-0"></div>
                <span className="text-xs text-slate-700 leading-relaxed">
                  <strong>Gender & LGBTQ+ Diversity:</strong> Large-scale studies find that transgender and gender-diverse individuals are 3 to 6 times more likely to be autistic than cisgender peers.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">5</sup>
                </span>
              </div>
              <div className="flex items-start gap-2.5">
                <div className="w-2.5 h-2.5 rotate-45 bg-[#ffd166] mt-1 shrink-0"></div>
                <span className="text-xs text-slate-700 leading-relaxed">
                  <strong>Cultural & Diagnostic Equity:</strong> Women, nonbinary people, and people of color have historically been under- or misdiagnosed, making inclusive community representation especially vital.
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION 2: AUTISTIC CULTURE & LEGAL RIGHTS (Navy #0c264d — Icon-Free 3D Accent Cards)
      ========================================== */}
      <section className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Autistic Culture & Rights
        </h2>

        {/* Centered Looping MP4/WebP Video */}
        <div className="mx-auto w-96 max-w-full mb-6">
          <video
            poster="/images/autism/autism-living-ICtab-legal-rights-autism.webp"
            className="w-full h-auto rounded-lg shadow-sm border border-[#0c264d]"
            autoPlay
            loop
            muted
            playsInline
            aria-label="Scales representing legal rights for autism"
          >
            <source
              src="/images/autism/autism-living-ICtab-legal-rights-autism.mp4"
              type="video/mp4"
            />
            <ImageWithFallback
              src="/images/autism/autism-living-ICtab-legal-rights-autism.webp"
              alt="Scales representing legal rights for autism"
              className="block mx-auto w-96 max-w-full h-auto rounded-lg shadow-sm border border-[#0c264d]"
            />
          </video>
        </div>

        <p className="text-sm text-slate-700 leading-relaxed text-center mb-8 max-w-3xl mx-auto">
          A vibrant autistic culture has emerged across online and local communities, characterized by shared communication styles, creative expression, humor, and collective self-advocacy.
        </p>

        {/* 4 Icon-Free 3D Accent Border Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-5xl mx-auto">
          {/* 3D Accent Card (Navy Stripe) */}
          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#576d8e]"></div>
            <div className="pl-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-2 border-b border-gray-100 pb-1">
                Community Spaces & Peer Connection
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                Online forums, autistic-led conferences, and local meetups create low-masking spaces where "autistic-to-autistic" communication flourishes. Research shows autistic peers transfer information and build rapport just as effectively with one another as neurotypical peers do.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">6</sup>
              </p>
            </div>
          </div>

          {/* 3D Accent Card (Gold Stripe) */}
          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
            <div className="pl-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-2 border-b border-gray-100 pb-1">
                Legal Rights & Protections
              </h3>
              <ul className="list-disc ml-5 text-xs text-slate-700 space-y-1.5 leading-relaxed">
                <li>
                  <strong>ADA (Americans with Disabilities Act):</strong> Protects equal access and reasonable accommodations across workplaces, public services, and businesses.
                </li>
                <li>
                  <strong>Section 504 & IDEA:</strong> Guarantee federally protected educational access, accommodations, and specialized supports from early childhood through college.
                </li>
              </ul>
            </div>
          </div>

          {/* 3D Accent Card (Gold Stripe) */}
          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
            <div className="pl-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-2 border-b border-gray-100 pb-1">
                Self-Advocacy & Autonomy
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                Self-advocacy empowers autistic individuals to articulate specific sensory, communication, or cognitive needs across medical, workplace, and public settings.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">7</sup> For adults with higher support needs, rights-based frameworks increasingly favor Supported Decision-Making over full guardianship.
              </p>
            </div>
          </div>

          {/* 3D Accent Card (Navy Stripe) */}
          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#576d8e]"></div>
            <div className="pl-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-2 border-b border-gray-100 pb-1">
                Autistic Culture & Leadership
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                From annual observances like Autistic Pride Day (established in 2005) to autistic-run advocacy organizations, literature, and participatory research networks, autistic people actively shape public policy, clinical ethics, and cultural representation.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION 3: THE NEURODIVERSITY PERSPECTIVE (Gold #ffd166 + Navy #0c264d)
      ========================================== */}
      <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          The Neurodiversity Perspective
        </h2>

        {/* Wide Quote Card — Naked Bare Icon (No Shape) */}
        <div className="max-w-4xl mx-auto mb-6 flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border-2 border-[#0c264d] shadow-sm relative overflow-hidden">
          <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
          <Quote className="w-7 h-7 text-[#0c264d] shrink-0 mt-0.5 ml-2" />
          <div className="pr-2">
            <p className="text-sm font-bold italic text-[#0c264d] leading-relaxed mb-2">
              "Autism is not a tragedy. The tragedy is the way society treats us."
            </p>
            <p className="text-xs text-slate-700 leading-relaxed">
              Coined in the late 1990s through sociologist Judy Singer's thesis and early online autistic communities, the concept of neurodiversity frames neurological differences as a natural and valuable form of human diversity—much like biodiversity in nature.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">8, 9</sup>
            </p>
          </div>
        </div>

        {/* 4 Core Tenets — Small Rounded Square Double-Ring Badges + 2-Color CSS Dots */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-5xl mx-auto">
          {/* Standard Small Square Badge (Navy + Gold) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="w-10 h-10 rounded-lg bg-[#0c264d] text-[#ffd166] flex items-center justify-center shrink-0 shadow-sm ring-2 ring-offset-2 ring-[#ffd166]">
              <HeartHandshake className="w-5 h-5" />
            </div>
            <div className="pr-2">
              <div className="flex items-center gap-2 mb-1">
                <div className="w-2 h-2 rounded-full bg-[#0c264d] shrink-0"></div>
                <h3 className="text-[#0c264d] font-bold text-sm">
                  Acceptance Over "Cures"
                </h3>
              </div>
              <p className="text-xs text-slate-700 leading-relaxed">
                Focus on <strong>acceptance</strong> and meaningful support over "cures"—investing in communication access, sensory accommodations, and relief from co-occurring distress rather than erasing autistic identity.
              </p>
            </div>
          </div>

          {/* Inverted Twin Small Square Badge (Gold + Navy) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
            <div className="w-10 h-10 rounded-lg bg-[#ffd166] text-[#0c264d] flex items-center justify-center shrink-0 shadow-sm ring-2 ring-offset-2 ring-[#0c264d]">
              <MessageSquare className="w-5 h-5" />
            </div>
            <div className="pr-2">
              <div className="flex items-center gap-2 mb-1">
                <div className="w-2 h-2 rounded-full bg-[#ffd166] shrink-0"></div>
                <h3 className="text-[#0c264d] font-bold text-sm">
                  Celebrating Autistic Communication
                </h3>
              </div>
              <p className="text-xs text-slate-700 leading-relaxed">
                Celebrating autistic communication styles—including direct speech, echolalia, scripting, and AAC—as valid ways of connecting rather than deficits to be corrected.
              </p>
            </div>
          </div>

          {/* Inverted Twin Small Square Badge (Gold + Navy) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
            <div className="w-10 h-10 rounded-lg bg-[#ffd166] text-[#0c264d] flex items-center justify-center shrink-0 shadow-sm ring-2 ring-offset-2 ring-[#0c264d]">
              <BookOpen className="w-5 h-5" />
            </div>
            <div className="pr-2">
              <div className="flex items-center gap-2 mb-1">
                <div className="w-2 h-2 rounded-full bg-[#ffd166] shrink-0"></div>
                <h3 className="text-[#0c264d] font-bold text-sm">
                  Challenging Deficit Narratives
                </h3>
              </div>
              <p className="text-xs text-slate-700 leading-relaxed">
                Challenging deficit-based narratives in medicine and research by advocating for participatory science that measures quality of life rather than conformity.
              </p>
            </div>
          </div>

          {/* Standard Small Square Badge (Navy + Gold) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="w-10 h-10 rounded-lg bg-[#0c264d] text-[#ffd166] flex items-center justify-center shrink-0 shadow-sm ring-2 ring-offset-2 ring-[#ffd166]">
              <Megaphone className="w-5 h-5" />
            </div>
            <div className="pr-2">
              <div className="flex items-center gap-2 mb-1">
                <div className="w-2 h-2 rounded-full bg-[#0c264d] shrink-0"></div>
                <h3 className="text-[#0c264d] font-bold text-sm">
                  Nothing About Us Without Us
                </h3>
              </div>
              <p className="text-xs text-slate-700 leading-relaxed">
                <strong>Nothing About Us Without Us:</strong> Centering autistic voices—across the entire spectrum of support needs—in policy, clinical care, education, and community decisions.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">9</sup>
              </p>
            </div>
          </div>
        </div>

        {/* Wide Full-Width Card — Naked Bare Icon (No Shape) + 2-Color Diamonds */}
        <div className="mt-5 max-w-5xl mx-auto flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
          <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
          <Scale className="w-7 h-7 text-[#0c264d] shrink-0 mt-0.5 ml-2" />
          <div className="flex-1 pr-2">
            <h3 className="text-[#0c264d] font-bold text-sm mb-2">
              Balancing the Social & Medical Models
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="flex items-start gap-2.5">
                <div className="w-2.5 h-2.5 rotate-45 bg-[#0c264d] mt-1 shrink-0"></div>
                <span className="text-xs text-slate-700 leading-relaxed">
                  <strong>Environmental Barriers:</strong> Under the social model of disability, much of the day-to-day distress autistic people experience stems from sensory-hostile spaces, stigma, and lack of accommodation.
                </span>
              </div>
              <div className="flex items-start gap-2.5">
                <div className="w-2.5 h-2.5 rotate-45 bg-[#ffd166] mt-1 shrink-0"></div>
                <span className="text-xs text-slate-700 leading-relaxed">
                  <strong>Real Support Needs:</strong> Acknowledging autism as an identity never minimizes real disability—many autistic people simultaneously benefit from intensive supports, medical care for co-occurring conditions, and lifelong assistance.
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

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
            <p>1. Stagg, S. D., & Belcher, H. (2019). Living with autism without knowing: Receiving a diagnosis in later life. <i>Health Psychology and Behavioral Medicine</i>.</p>
            <p>2. Cooper, K., Smith, L. G. E., & Russell, A. (2017). Social identity, self-esteem, and mental health in autism. <i>European Journal of Social Psychology</i>.</p>
            <p>3. Botha, M., & Frost, D. M. (2020). Extending the minority stress model to understand mental health problems experienced by the autistic population. <i>Society and Mental Health</i>.</p>
            <p>4. Kenny, L., et al. (2016). Which terms should be used to describe autism? Perspectives from the UK autism community. <i>Autism</i>.</p>
            <p>5. Warrier, V., et al. (2020). Elevated rates of autism, other neurodevelopmental and psychiatric diagnoses, and autistic traits in transgender and gender-diverse individuals. <i>Nature Communications</i>.</p>
            <p>6. Crompton, C. J., et al. (2020). Autistic peer-to-peer information transfer is highly effective. <i>Autism</i>.</p>
            <p>7. Botha, M., et al. (2020). 'Autism is me': an investigation of how autistic individuals make sense of autism and stigma. <i>Disability & Society</i>.</p>
            <p>8. Singer, J. (2017). <i>NeuroDiversity: The Birth of an Idea</i>. Published independently.</p>
            <p>9. Kapp, S. K. (Ed.). (2020). <i>Autistic Community and the Neurodiversity Movement: Stories from the Frontline</i>. Palgrave Macmillan.</p>
          </div>
        </div>

        {/* BACKGROUND SOURCES: CYAN */}
        <div>
          <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
            Background Sources
          </h4>
          <ul className="list-none text-xs space-y-3 text-slate-600 leading-relaxed p-0 m-0" style={{ textIndent: 0 }}>
            <li>Autistic Self Advocacy Network (ASAN). Welcome to the Autistic Community.</li>
            <li>Neurodiversity Network. Neurodiversity Terminology and Concepts.</li>
            <li>U.S. Department of Justice, Civil Rights Division. Guide to Disability Rights Laws (ADA & Section 504).</li>
            <li>Walker, N. (2021). <i>Neuroqueer Heresies: Notes on the Neurodiversity Paradigm, Autistic Empowerment, and Postnormal Possibilities</i>. Autonomous Press.</li>
          </ul>
        </div>
      </div>
    </article>
  );
}