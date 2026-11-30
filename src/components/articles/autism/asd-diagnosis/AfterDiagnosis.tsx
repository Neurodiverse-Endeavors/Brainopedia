import { ImageWithFallback } from "../../../figma/ImageWithFallback";
import {
  DoorOpen,
  Lightbulb,
  KeyRound,
  Megaphone,
  Users,
  Compass,
  Heart,
  BookOpen,
  MessageCircle,
  ClipboardCheck,
  Briefcase,
  Stethoscope,
  Sparkles,
  FileText,
  SlidersHorizontal,
  GraduationCap,
  School,
} from "lucide-react";

interface AfterDiagnosisProps {
  setCurrentArticle?: (article: string) => void;
}

export function AfterDiagnosis({ setCurrentArticle }: AfterDiagnosisProps) {
  return (
    <article className="space-y-8 text-[#0c264d] font-spartan max-w-full w-full min-w-0 animate-in fade-in duration-300">
      {/* SECTION 1: INTRO (Cyan Card + Bare Icon Callout) */}
      <div className="bg-[#2abcd4]/20 border-2 border-[#2abcd4] rounded-xl p-6 shadow-sm">
        <h2 className="text-[#0c264d] font-bold mb-4 text-2xl text-center">
          After Receiving a Diagnosis
        </h2>

        <p className="text-sm text-slate-700 leading-relaxed mb-5 text-center max-w-3xl mx-auto">
          Receiving an autism (∞) diagnosis can bring a mix of emotions—relief, grief, confusion, hope, or all of the above. Whatever you are feeling is completely valid, and each stage of adjustment opens new pathways toward self-understanding and support.
        </p>

        <div className="bg-white border-l-4 border-[#0c264d] p-4 rounded-lg flex items-start gap-3 max-w-3xl mx-auto">
          <DoorOpen className="w-5 h-5 mt-0.5 shrink-0 text-[#0c264d]" />
          <p className="text-sm text-slate-700 leading-relaxed">
            <strong className="text-[#0c264d]">Important:</strong> A diagnosis is a beginning, not an ending. It serves as a doorway to self-understanding, meaningful accommodations, affirming community, and confident self-advocacy.
          </p>
        </div>
      </div>

      {/* SECTION 2: BENEFITS OF DIAGNOSIS (Yellow Card + Centered w-96 Graphic + Multi-Color Double Rings) */}
      <div className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Benefits of Diagnosis
        </h2>

<div className="mx-auto w-96 max-w-full mb-6">
          <video
            poster="/images/autism/autism-diagnosis-AfterDxtab-GoldInfinity-LightBulb.webp"
            className="w-full h-auto rounded-lg shadow-sm border border-[#ffd166]"
            autoPlay
            loop
            muted
            playsInline
            aria-label="Lightbulb with gold infinity symbol representing autism clarity and understanding"
          >
            <source
              src="/images/autism/autism-diagnosis-AfterDxtab-GoldInfinity-LightBulb.mp4"
              type="video/mp4"
            />
            <ImageWithFallback
              src="/images/autism/autism-diagnosis-AfterDxtab-GoldInfinity-LightBulb.webp"
              alt="Lightbulb with gold infinity symbol representing autism clarity and understanding"
              className="block mx-auto w-96 max-w-full h-auto rounded-lg shadow-sm border border-[#ffd166]"
            />
          </video>
        </div>
        
        <p className="text-sm text-slate-700 leading-relaxed mb-8 text-center max-w-3xl mx-auto">
          Having accurate language for how your brain processes the world unlocks practical resources while shifting the focus from self-doubt toward sustainable, strengths-based support.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 max-w-5xl mx-auto">
          {/* 1. Navy / Gold Ring */}
          <div className="bg-white p-5 rounded-xl shadow-sm border border-[#ffd166]/60 flex flex-col items-center text-center">
            <div className="w-12 h-12 rounded-full bg-[#0c264d] text-white flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166] mb-3">
              <Lightbulb className="w-6 h-6" />
            </div>
            <h3 className="text-[#0c264d] font-bold text-sm mb-1">
              Understanding and Clarity
            </h3>
            <p className="text-xs text-slate-700 leading-relaxed">
              Diagnosis provides a clear neurological framework for lifelong sensory, communication, and processing differences—bringing the relief of finally understanding why.
            </p>
          </div>

          {/* 2. Cyan / Navy Ring */}
          <div className="bg-white p-5 rounded-xl shadow-sm border border-[#ffd166]/60 flex flex-col items-center text-center">
            <div className="w-12 h-12 rounded-full bg-[#2abcd4] text-white flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0c264d] mb-3">
              <KeyRound className="w-6 h-6" />
            </div>
            <h3 className="text-[#0c264d] font-bold text-sm mb-1">
              Access to Services and Support
            </h3>
            <p className="text-xs text-slate-700 leading-relaxed">
              Opens eligibility for affirming therapies, educational plans, workplace accommodations, and disability supports whenever helpful.
            </p>
          </div>

          {/* 3. Slate / Gold Ring */}
          <div className="bg-white p-5 rounded-xl shadow-sm border border-[#ffd166]/60 flex flex-col items-center text-center">
            <div className="w-12 h-12 rounded-full bg-[#576d8e] text-white flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166] mb-3">
              <Megaphone className="w-6 h-6" />
            </div>
            <h3 className="text-[#0c264d] font-bold text-sm mb-1">
              Self-Advocacy Framework
            </h3>
            <p className="text-xs text-slate-700 leading-relaxed">
              Clarifies your sensory boundaries and communication preferences so requesting tailored accommodations becomes more direct and confident.
            </p>
          </div>

          {/* 4. Navy / Cyan Ring */}
          <div className="bg-white p-5 rounded-xl shadow-sm border border-[#ffd166]/60 flex flex-col items-center text-center">
            <div className="w-12 h-12 rounded-full bg-[#0c264d] text-[#ffd166] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#2abcd4] mb-3">
              <Users className="w-6 h-6" />
            </div>
            <h3 className="text-[#0c264d] font-bold text-sm mb-1">
              Community Connection
            </h3>
            <p className="text-xs text-slate-700 leading-relaxed">
              Connects you with autistic (∞) culture, peers, and shared identity—reminding you that you are part of a vibrant community of people who understand your lived experience.
            </p>
          </div>

          {/* 5. Slate / Cyan Ring */}
          <div className="bg-white p-5 rounded-xl shadow-sm border border-[#ffd166]/60 flex flex-col items-center text-center">
            <div className="w-12 h-12 rounded-full bg-[#576d8e] text-white flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#2abcd4] mb-3">
              <Compass className="w-6 h-6" />
            </div>
            <h3 className="text-[#0c264d] font-bold text-sm mb-1">
              Better Support Strategies
            </h3>
            <p className="text-xs text-slate-700 leading-relaxed">
              Replaces one-size-fits-all advice with practical tools designed to work with autistic (∞) thinking, energy pacing, and sensory wiring rather than against them.
            </p>
          </div>

          {/* 6. Dark Cyan / Navy Ring */}
          <div className="bg-white p-5 rounded-xl shadow-sm border border-[#ffd166]/60 flex flex-col items-center text-center">
            <div className="w-12 h-12 rounded-full bg-[#0A9DC4] text-white flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0c264d] mb-3">
              <Heart className="w-6 h-6" />
            </div>
            <h3 className="text-[#0c264d] font-bold text-sm mb-1">
              Reduced Self-Blame
            </h3>
            <p className="text-xs text-slate-700 leading-relaxed">
              Reframes past challenges as neurological and environmental mismatches rather than personal failings or not trying hard enough.
            </p>
          </div>
        </div>
      </div>

      {/* SECTION 3: NEXT STEPS (Cyan Card + Horizontal Side-Badge Feature Cards with Multi-Color Rounded Squares) */}
      <div className="bg-[#2abcd4]/20 border-2 border-[#2abcd4] rounded-xl p-6 shadow-sm">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Next Steps After Diagnosis
        </h2>

        <p className="text-sm text-slate-700 leading-relaxed mb-8 text-center max-w-3xl mx-auto">
          There is no rush to figure everything out at once. Moving at your own pace through these practical steps helps turn new insight into lasting everyday support.
        </p>

        <div className="space-y-4 max-w-4xl mx-auto">
          {/* Step 1: Navy Square */}
          <div className="flex flex-col sm:flex-row items-start gap-5 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="w-12 h-12 rounded-lg bg-[#0c264d] text-[#ffd166] flex items-center justify-center shrink-0 shadow-sm">
              <BookOpen className="w-6 h-6" />
            </div>
            <div className="pr-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-1">
                1. Learn About Autism (∞)
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                <strong className="text-[#0c264d]">Explore autistic voices alongside clinical resources.</strong> Read books by autistic authors, follow neurodiversity-affirming educators, and learn how autism (∞) represents a distinct neurological way of experiencing the world rather than a disease to cure.
              </p>
            </div>
          </div>

          {/* Step 2: Soft Cyan Square */}
          <div className="flex flex-col sm:flex-row items-start gap-5 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
            <div className="w-12 h-12 rounded-lg bg-[#e0f2fe] text-[#0A9DC4] flex items-center justify-center shrink-0 shadow-sm border border-[#bae6fd]">
              <MessageCircle className="w-6 h-6" />
            </div>
            <div className="pr-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-1">
                2. Connect with Community
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                Seek out online or local spaces—especially peer-led autistic (∞) groups—where shared communication styles and sensory needs are understood intuitively. Finding welcoming peers can be deeply validating.
              </p>
            </div>
          </div>

          {/* Step 3: Slate Square */}
          <div className="flex flex-col sm:flex-row items-start gap-5 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#576d8e]"></div>
            <div className="w-12 h-12 rounded-lg bg-[#576d8e] text-white flex items-center justify-center shrink-0 shadow-sm">
              <ClipboardCheck className="w-6 h-6" />
            </div>
            <div className="pr-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-1">
                3. Evaluate Support Needs
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                Identify which services or tools genuinely enhance daily comfort and autonomy, knowing that every person&rsquo;s profile is unique. Options may include speech or AAC support, occupational therapy for sensory regulation, executive-function coaching, or neuro-affirming counseling.
              </p>
            </div>
          </div>

          {/* Step 4: Gold/Navy Square */}
          <div className="flex flex-col sm:flex-row items-start gap-5 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
            <div className="w-12 h-12 rounded-lg bg-[#ffd166]/25 text-[#0c264d] flex items-center justify-center shrink-0 shadow-sm border border-[#ffd166]">
              <Briefcase className="w-6 h-6" />
            </div>
            <div className="pr-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-2">
                4. School or Workplace Planning
              </h3>
              <ul className="list-disc ml-5 text-xs text-slate-700 space-y-1.5 leading-relaxed">
                <li>
                  <strong className="text-[#0c264d]">Students K–12:</strong> Develop an Individualized Education Program (IEP) or Section 504 Plan tailored to learning and sensory needs.
                </li>
                <li>
                  <strong className="text-[#0c264d]">College students:</strong> Connect with the campus Disability Services office to arrange testing, note-taking, or housing accommodations.
                </li>
                <li>
                  <strong className="text-[#0c264d]">Workers:</strong> Request reasonable ADA accommodations through HR, such as a quieter workspace, written instructions, noise-reducing gear, or flexible scheduling.
                </li>
              </ul>
            </div>
          </div>

          {/* Step 5: Navy Square */}
          <div className="flex flex-col sm:flex-row items-start gap-5 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="w-12 h-12 rounded-lg bg-[#0c264d] text-[#ffd166] flex items-center justify-center shrink-0 shadow-sm">
              <Stethoscope className="w-6 h-6" />
            </div>
            <div className="pr-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-1">
                5. Address Co-occurring Conditions
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                Check in on overlapping needs such as anxiety, ADHD, sleep differences, or gastrointestinal discomfort. Supporting co-occurring health factors often produces an immediate boost in daily energy and well-being.
              </p>
            </div>
          </div>

          {/* Step 6: Slate Square */}
          <div className="flex flex-col sm:flex-row items-start gap-5 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#576d8e]"></div>
            <div className="w-12 h-12 rounded-lg bg-[#576d8e] text-white flex items-center justify-center shrink-0 shadow-sm">
              <Sparkles className="w-6 h-6" />
            </div>
            <div className="pr-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-1">
                6. Process Emotions
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                Give yourself room to move through relief, grief for missed earlier support, pride, or uncertainty at your own pace. Working with an autism-affirming therapist can offer a steady space to integrate your identity.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* SECTION 4: EDUCATIONAL PLANNING (Yellow Card + Centered w-96 Graphic + Regular Bare Icons) */}
      <div className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Educational Planning (for Children)
        </h2>

        <ImageWithFallback
          src="/images/autism/autism-diagnosis-AfterDxtab-EducPlan.webp"
          alt="Child navigating schoolwork and individualized educational planning"
          className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#ffd166]"
        />

        <p className="text-sm text-slate-700 leading-relaxed mb-8 text-center max-w-3xl mx-auto">
          For school-aged children, a diagnosis helps families and educators collaborate on proactive learning environments that celebrate strengths while removing unnecessary sensory and instructional barriers.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-4xl mx-auto">
          {/* Bare Icon 1: Navy */}
          <div className="bg-white p-5 rounded-xl shadow-sm border border-[#ffd166]/60 flex items-start gap-4">
            <FileText className="w-7 h-7 text-[#0c264d] shrink-0 mt-0.5" />
            <div>
              <h3 className="text-[#0c264d] font-bold text-sm mb-1">
                Develop an IEP or 504 Plan
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                Establish a clear written roadmap detailing classroom accommodations, sensory supports, measurable learning goals, and progress check-ins.
              </p>
            </div>
          </div>

          {/* Bare Icon 2: Dark Cyan */}
          <div className="bg-white p-5 rounded-xl shadow-sm border border-[#ffd166]/60 flex items-start gap-4">
            <SlidersHorizontal className="w-7 h-7 text-[#0A9DC4] shrink-0 mt-0.5" />
            <div>
              <h3 className="text-[#0c264d] font-bold text-sm mb-1">
                Identify Needed Services
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                Coordinate targeted supports such as speech-language therapy, occupational therapy, assistive communication tools, and strengths-based academic scaffolding.
              </p>
            </div>
          </div>

          {/* Bare Icon 3: Canva Slate */}
          <div className="bg-white p-5 rounded-xl shadow-sm border border-[#ffd166]/60 flex items-start gap-4">
            <GraduationCap className="w-7 h-7 text-[#576d8e] shrink-0 mt-0.5" />
            <div>
              <h3 className="text-[#0c264d] font-bold text-sm mb-1">
                Plan Transition Services
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                For teens and older students, build individualized transition plans focused on self-advocacy, higher education, vocational pathways, and adult independence.
              </p>
            </div>
          </div>

          {/* Bare Icon 4: Navy */}
          <div className="bg-white p-5 rounded-xl shadow-sm border border-[#ffd166]/60 flex items-start gap-4">
            <School className="w-7 h-7 text-[#0c264d] shrink-0 mt-0.5" />
            <div>
              <h3 className="text-[#0c264d] font-bold text-sm mb-1">
                Advocate for Appropriate Placement
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                Partner with the school team to choose the learning setting where your child thrives most—whether an inclusive general classroom with support, a specialized program, or a flexible alternative.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* SECTION 5: ONGOING DIAGNOSTIC RESEARCH (Canva Slate Card + Multi-Colored CSS Diamonds) */}
      <div className="bg-[#576d8e]/15 border-2 border-[#576d8e] rounded-xl p-6 shadow-sm">
        <h2 className="text-[#0c264d] font-bold mb-4 text-2xl text-center">
          Ongoing Diagnostic Research
        </h2>

        <p className="text-sm text-slate-700 leading-relaxed mb-6 text-center max-w-3xl mx-auto">
          Autism (∞) science continues to evolve toward earlier, more inclusive, and more accurate assessment methods across every age and background.
        </p>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Diamond 1: Navy */}
            <div className="flex items-start gap-3">
              <div className="w-2.5 h-2.5 rotate-45 bg-[#0c264d] mt-1.5 shrink-0"></div>
              <div>
                <h3 className="text-[#0c264d] font-bold text-sm mb-1">
                  Earlier Identification
                </h3>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Developing reliable developmental screening tools to recognize early autistic (∞) communication and sensory patterns under 18 months.
                </p>
              </div>
            </div>

            {/* Diamond 2: Cyan */}
            <div className="flex items-start gap-3">
              <div className="w-2.5 h-2.5 rotate-45 bg-[#2abcd4] mt-1.5 shrink-0"></div>
              <div>
                <h3 className="text-[#0c264d] font-bold text-sm mb-1">
                  Biomarker Exploration
                </h3>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Investigating eye-tracking patterns, neuroimaging, and genetic markers to complement clinical understanding (still in research stages and not yet standalone clinical tests).
                </p>
              </div>
            </div>

            {/* Diamond 3: Gold */}
            <div className="flex items-start gap-3">
              <div className="w-2.5 h-2.5 rotate-45 bg-[#ffd166] mt-1.5 shrink-0"></div>
              <div>
                <h3 className="text-[#0c264d] font-bold text-sm mb-1">
                  Understanding Profiles &amp; Subgroups
                </h3>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Mapping biological and cognitive profiles beneath surface traits to better personalize supports across the broad autism (∞) constellation.
                </p>
              </div>
            </div>

            {/* Diamond 4: Canva Slate */}
            <div className="flex items-start gap-3">
              <div className="w-2.5 h-2.5 rotate-45 bg-[#576d8e] mt-1.5 shrink-0"></div>
              <div>
                <h3 className="text-[#0c264d] font-bold text-sm mb-1">
                  Better Adult Tools
                </h3>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Designing assessment instruments specifically normed for adults, women, and high-masking individuals whose traits differ from traditional childhood checklists.
                </p>
              </div>
            </div>

            {/* Diamond 5: Dark Cyan */}
            <div className="flex items-start gap-3">
              <div className="w-2.5 h-2.5 rotate-45 bg-[#0A9DC4] mt-1.5 shrink-0"></div>
              <div>
                <h3 className="text-[#0c264d] font-bold text-sm mb-1">
                  Cultural Adaptation
                </h3>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Building culturally responsive screening and evaluation practices that respect diverse family communication norms and reduce diagnostic disparities.
                </p>
              </div>
            </div>

            {/* Diamond 6: Navy */}
            <div className="flex items-start gap-3">
              <div className="w-2.5 h-2.5 rotate-45 bg-[#0c264d] mt-1.5 shrink-0"></div>
              <div>
                <h3 className="text-[#0c264d] font-bold text-sm mb-1">
                  Dimensional Approaches
                </h3>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Evaluating sensory, communication, and executive-function traits dimensionally to capture each person&rsquo;s dynamic profile of strengths and needs.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-gray-100">
            <p className="text-sm text-slate-700 leading-relaxed text-center">
              Future diagnostic approaches increasingly partner directly with autistic (∞) researchers and self-advocates—centering on how to help individuals flourish rather than cataloging deficits alone.
            </p>
          </div>
        </div>
      </div>

      {/* BOTTOM BACK BUTTON */}
      <div className="mt-8 mb-12 flex justify-end w-full clear-both">
        <button
          onClick={() => setCurrentArticle?.("autism")}
          className="bg-[#ffd166] hover:bg-[#0c264d] text-[#0c264d] hover:text-white font-normal py-3 px-6 rounded-lg transition-colors duration-200 flex items-center gap-2 whitespace-nowrap shrink-0 shadow-sm"
        >
          <span className="text-xl">←</span>
          Back to All About Autism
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
              American Psychiatric Association. (2022).{" "}
              <i>Diagnostic and Statistical Manual of Mental Disorders</i> (5th ed., text rev.). American Psychiatric Publishing.
            </li>
            <li>
              Crane, L., Batty, R., Adeyinka, H., Goddard, L., Henry, L. A., &amp; Hill, E. L. (2018). Autism diagnosis in the United Kingdom: Perspectives of autistic adults, parents and professionals.{" "}
              <i>Journal of Autism and Developmental Disorders</i>.
            </li>
            <li>
              Huang, Y., Arnold, S. R. C., Foley, K.-R., &amp; Trollor, J. N. (2020). Diagnosis of autism in adulthood: A scoping review.{" "}
              <i>Autism</i>.
            </li>
            <li>
              Kapp, S. K., Gillespie-Lynch, K., Sherman, L. E., &amp; Hutman, T. (2013). Deficit, difference, or both? Autism and neurodiversity.{" "}
              <i>Developmental Psychology</i>.
            </li>
            <li>
              Lord, C., Brugha, T. S., Charman, T., et al. (2020). Autism spectrum disorder.{" "}
              <i>Nature Reviews Disease Primers</i>.
            </li>
            <li>
              Zwaigenbaum, L., Bauman, M. L., Fein, D., et al. (2015). Early screening of autism spectrum disorder: Recommendations for practice and research.{" "}
              <i>Pediatrics</i>.
            </li>
          </ul>
        </div>
      </div>
    </article>
  );
}