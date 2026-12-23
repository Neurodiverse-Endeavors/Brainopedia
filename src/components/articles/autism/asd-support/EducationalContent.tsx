import { ImageWithFallback } from '../../../figma/ImageWithFallback';
import {
  BookOpen,
  ClipboardCheck,
  Compass,
  FileText,
  GraduationCap,
  Laptop,
  Scale,
  ShieldCheck,
  SlidersHorizontal,
  Users,
} from 'lucide-react';

interface EducationalContentProps {
  setCurrentArticle?: (article: string) => void;
}

const evaluationSteps = [
  {
    step: 'Step 1',
    title: 'Request an Evaluation or Meeting in Writing',
    detail:
      'Send a dated email to both the school principal and special education director stating clearly that you are requesting a comprehensive initial evaluation (or an IEP/504 review) and naming every area of concern—academics, executive functioning, sensory regulation, pragmatic communication, writing, or unstructured transitions. Verbal conversations do not start legal timelines; written requests do.',
  },
  {
    step: 'Step 2',
    title: 'Submit a One-Page Parent & Student Input Statement Ahead of Time',
    detail:
      'Three to five days before the meeting, email a concise summary covering strengths, intense interests that motivate learning, what triggers overwhelm, what helps at home, and your top 3–5 priorities for the year. Ask for draft evaluation reports and proposed goals at least 3 business days before the meeting so you are not reading complex data for the first time at the table.',
  },
  {
    step: 'Step 3',
    title: 'Lock In Specific Present Levels, Minutes & Assistive Tools',
    detail:
      'Verify that every documented challenge in the Present Levels of Academic Achievement and Functional Performance (PLAAFP) connects to a measurable goal or concrete accommodation. Replace vague wording like "breaks as needed" or "visual supports when appropriate" with exact terms—who provides the support, how often, where it applies (including lunch, recess, specials, and bus rides), and whether low- or high-tech assistive technology is required.',
  },
  {
    step: 'Step 4',
    title: 'Document Decisions & Track Progress Data Regularly',
    detail:
      'You do not have to sign an IEP on the spot—you can take it home to review. Whenever the school proposes or refuses an evaluation, service, or placement change, ask for Prior Written Notice (PWN) explaining their reasoning and the data used. Review progress reports against baseline data each grading period rather than waiting a full year if a plan is not working.',
  },
];

const goalRewrites = [
  {
    avoid: 'Will maintain eye contact for 30 seconds during conversation in 8/10 trials.',
    why: 'Targets neurotypical masking and forces sensory discomfort rather than measuring real listening or comprehension.',
    affirming:
      'During small-group or 1:1 instruction, the student will show engagement using their preferred mode (spoken reply, AAC, written note, or agreed body/hand signal) in 8 of 10 observed opportunities.',
  },
  {
    avoid: 'Will sit still with "quiet hands" for 20 minutes during independent work.',
    why: 'Suppresses harmless self-regulation (stimming) that often helps autistic learners focus and process spoken lessons.',
    affirming:
      'Using an approved fidget, flexible seating, or movement option, the student will start and complete a chunked 15-minute assignment with 80% accuracy across 4 of 5 school days.',
  },
  {
    avoid: 'Will accept schedule changes without protest and have fewer than 2 meltdowns per week.',
    why: 'Treats involuntary nervous-system overload as willful misbehavior and rewards silent shutdown instead of teaching coping tools.',
    affirming:
      'When given advance notice of a schedule change, the student will check their updated visual schedule and select a regulation tool or break pass from a personal menu when feeling overwhelmed in 4 of 5 opportunities.',
  },
  {
    avoid: 'Will handwrite a 5-sentence paragraph independently on lined paper.',
    why: 'Mixes motor-handwriting fatigue with idea generation, hiding the student’s actual knowledge and writing voice.',
    affirming:
      'Given a graphic organizer and access to typing or speech-to-text, the student will compose an organized paragraph with a topic sentence, three supporting details, and a conclusion scoring 3+ on a 4-point rubric in 4 of 5 samples.',
  },
];

const placementOptions = [
  {
    label: 'General Education with Supports',
    tag: 'Full Inclusion',
    desc: 'Full-time participation in the general education classroom backed by written accommodations, Universal Design supports, assistive technology, or push-in co-teaching/paraprofessional support. Best paired with clear staff training so supports fade thoughtfully rather than creating adult dependence.',
    inverted: false,
  },
  {
    label: 'Resource Room / Pull-Out Support',
    tag: 'Hybrid Model',
    desc: 'Most of the school day spent with general education peers, paired with scheduled part-time specialized instruction in a quieter resource room for targeted areas such as reading comprehension, math foundations, or executive-function organization.',
    inverted: true,
  },
  {
    label: 'Special Education Classroom',
    tag: 'Self-Contained',
    desc: 'A smaller, structured classroom with higher staff-to-student ratios, predictable sensory routines, and individualized pacing. Under Least Restrictive Environment (LRE) rules, teams still look for meaningful opportunities to join general education classes, clubs, electives, or specials where the student thrives.',
    inverted: false,
  },
  {
    label: 'Specialized Public or Non-Public School',
    tag: 'Intensive Setting',
    desc: 'A school specifically designed for students with disabilities featuring autism-trained educators, sensory-adapted architecture, and integrated supports across the entire day. When a public district cannot provide Free Appropriate Public Education (FAPE) locally, IEP teams may consider public-funded placement.',
    inverted: true,
  },
  {
    label: 'Homeschooling & Hybrid Co-Ops',
    tag: 'Family-Directed',
    desc: 'Some families choose homeschooling or part-time hybrid programs to protect sensory calm, flexible pacing, and deep-interest learning. Depending on state law, homeschooled students may still access public school evaluations or specific equitable services.',
    inverted: false,
  },
];

export function EducationalContent({ setCurrentArticle }: EducationalContentProps) {
  return (
    <article className="space-y-8 text-[#0c264d] font-spartan max-w-full w-full min-w-0 animate-fadeIn">
      {/* ==========================================
          SECTION 1: LEGAL FOUNDATIONS & GETTING SUPPORTS IN WRITING (Gold #ffd166 + Dark Cyan #0A9DC4)
          Treatment: Preserved Looping Video + 2-Column Split Dossier + Chronological 4-Step Action Roadmap
      ========================================== */}
      <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
        <p className="text-xs uppercase tracking-wider text-[#0c264d] font-bold text-center mb-1">
          Legal Foundations &amp; Action Steps
        </p>
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Educational Support &amp; Special Education Plans
        </h2>

        {/* Centered Looping MP4/WebP Video (Preserved Verbatim) */}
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

        <p className="w-full text-sm text-slate-700 leading-relaxed text-left mb-6">
          Under the Individuals with Disabilities Education Act (IDEA), eligible autistic students are entitled to a Free Appropriate Public Education (FAPE) tailored to their individual profile.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup> The U.S. Supreme Court clarified in <i>Endrew F. v. Douglas County School District</i> that an Individualized Education Program (IEP) must be &ldquo;reasonably calculated to enable a child to make progress appropriate in light of the child&apos;s circumstances&rdquo;—requiring appropriately ambitious growth rather than barely passing or stagnant goals.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup>
        </p>

        {/* 2-Column Split Dossier: IEP vs. 504 Plan (Matched Full-Width Top Header Bars) */}
        <div className="w-full bg-white rounded-xl border border-[#0c264d]/20 shadow-sm overflow-hidden mb-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-[#0c264d]/15">
            {/* Left Column: IEP */}
            <div className="bg-white flex flex-col">
              <div className="bg-[#0A9DC4] text-white px-5 py-2.5 min-h-[46px] md:h-12 flex items-center justify-between gap-2">
                <span className="text-xs sm:text-[13px] uppercase tracking-wider font-bold leading-tight">
                  IEP · Individualized Education Program
                </span>
                <span className="text-xs uppercase tracking-wider font-bold text-white/90 whitespace-nowrap shrink-0">
                  Ages 3–21
                </span>
              </div>
              <div className="p-6 space-y-3 flex-1">
                <p className="text-sm text-slate-700 leading-relaxed text-left">
                  A legally binding IDEA document for students who need <strong>specialized instruction</strong> (teaching tailored in content, pacing, or method) alongside accommodations and supports.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup> Note that strong grades or high IQ do <em>not</em> automatically disqualify an autistic student if autism adversely affects executive functioning, communication, attendance, or emotional regulation at school.
                </p>
                <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed text-left">
                  <li>
                    <strong className="text-[#0c264d]">Measurable Annual Goals &amp; Present Levels (PLAAFP):</strong> Tracks Present Levels of Academic Achievement and Functional Performance across academic, organizational, communication, self-advocacy, and functional areas using objective data.
                  </li>
                  <li>
                    <strong className="text-[#0c264d]">Related Services &amp; Assistive Technology:</strong> Legally entitles students to school-based supports needed to access FAPE (such as assistive technology, transportation, or school counseling/support services, detailed clinically in our Therapies tab) at no cost to families.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3, 7</sup>
                  </li>
                  <li>
                    <strong className="text-[#0c264d]">Least Restrictive Environment (LRE):</strong> Ensures students learn alongside non-disabled peers to the maximum extent appropriate with needed aids in place.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup>
                  </li>
                </ul>
              </div>
            </div>

            {/* Right Column: 504 Plan */}
            <div className="bg-white flex flex-col">
              <div className="bg-[#ffd166] text-[#0c264d] border-b border-[#0c264d]/15 px-5 py-2.5 min-h-[46px] md:h-12 flex items-center justify-between gap-2">
                <span className="text-xs sm:text-[13px] uppercase tracking-wider font-bold leading-tight">
                  Section 504 Plan · Civil Rights Access
                </span>
                <span className="text-xs uppercase tracking-wider font-bold text-[#0c264d] whitespace-nowrap shrink-0">
                  K–12 &amp; College
                </span>
              </div>
              <div className="p-6 space-y-3 flex-1">
                <p className="text-sm text-slate-700 leading-relaxed text-left">
                  A federal civil rights plan under Section 504 of the Rehabilitation Act for students who do not require specialized instruction but need <strong>accommodations to remove barriers</strong> and guarantee equal educational access.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">4</sup>
                </p>
                <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed text-left">
                  <li>
                    <strong className="text-[#0c264d]">Accommodations vs. Modifications:</strong> Accommodations change <em>how</em> a student accesses learning or demonstrates mastery (extra time, quiet room, headphones, typed exams) without lowering grade-level standards. Modifications (typically IEP-only) change <em>what</em> content or standards a student is expected to master.
                  </li>
                  <li>
                    <strong className="text-[#0c264d]">Broader Eligibility &amp; Portability:</strong> Covers any condition substantially limiting a major life activity (learning, concentrating, communicating, interacting) and extends into postsecondary colleges and universities.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">4</sup>
                  </li>
                  <li>
                    <strong className="text-[#0c264d]">Written Accountability:</strong> Ask that every 504 accommodation be written specifically (rather than left to informal teacher goodwill) and shared with every teacher and substitute.
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Chronological 4-Step Action Roadmap: How to Get Supports in Writing */}
        <div className="w-full bg-white rounded-xl border border-[#0c264d]/20 shadow-sm p-6">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-4 border-b border-gray-200">
            <h3 className="text-[#0c264d] font-bold text-lg">
              How to Get School Supports in Writing: Step-by-Step Sequence
            </h3>
            <span className="inline-block max-w-full bg-[#0A9DC4] text-white text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
              Parent Roadmap
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {evaluationSteps.map((item, idx) => (
              <div
                key={item.step}
                className="bg-[#f4f4f4]/60 p-4 rounded-xl border border-gray-200 relative overflow-hidden"
              >
                <div
                  className={`absolute left-0 top-0 bottom-0 w-1.5 ${
                    idx % 2 === 0 ? 'bg-[#0A9DC4]' : 'bg-[#ffd166]'
                  }`}
                />
                <div className="pl-2 space-y-1.5">
                  <span
                    className={`inline-block max-w-full text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded ${
                      idx % 2 === 0
                        ? 'bg-[#0A9DC4] text-white'
                        : 'bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/20'
                    }`}
                  >
                    {item.step}
                  </span>
                  <h4 className="text-[#0c264d] font-bold text-sm">{item.title}</h4>
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    {item.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION 2: SPECIFIC CLASSROOM ACCOMMODATIONS & UDL 3.0 (Dark Cyan #0A9DC4 + Gold #ffd166)
          Treatment: Preserved Looping Video + Wide Horizontal Feature Blocks with Flat Unringed Rounded-Square Badges + 2-Color CSS Dots
      ========================================== */}
      <section className="bg-[#0A9DC4]/15 border-2 border-[#0A9DC4] rounded-xl p-6 shadow-sm flow-root">
        <p className="text-xs uppercase tracking-wider text-[#0c264d] font-bold text-center mb-1">
          Universal Design &amp; Practical Classroom Adjustments
        </p>
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          What to Ask For: Classroom Accommodations &amp; UDL 3.0
        </h2>

        {/* Centered Looping MP4/WebP Video (Preserved Verbatim) */}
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

        <p className="w-full text-sm text-slate-700 leading-relaxed text-left mb-8">
          Effective classroom support removes avoidable sensory, executive, and communication barriers rather than asking autistic students to spend all their energy masking.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup> The updated <strong>CAST Universal Design for Learning (UDL) Guidelines 3.0</strong> emphasize learner agency—welcoming student interests and identities, offering flexible ways to take in information, and honoring multiple modes of expression and communication.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">6</sup> Use the concrete menu below to choose specific wording for an IEP or 504 plan:
        </p>

        {/* Wide Horizontal Feature Blocks — Consistent Flat Unringed Rounded-Square Badges + 2-Color CSS Dots */}
        <div className="w-full space-y-4">
          {/* Block 1: Sensory & Physical Environment (Standard Dark Cyan Square) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]" />
            <div className="w-10 h-10 rounded-lg bg-[#0A9DC4] text-white flex items-center justify-center shrink-0 shadow-sm mt-0.5">
              <SlidersHorizontal className="w-5 h-5 text-white" color="#ffffff" strokeWidth={2.25} />
            </div>
            <div className="flex-1 min-w-0 pr-2">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3 pb-2 border-b border-gray-100">
                <h3 className="text-[#0c264d] font-bold text-base">
                  Sensory &amp; Physical Environment
                </h3>
                <span className="inline-block max-w-full bg-[#0A9DC4]/15 text-[#0c264d] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                  Regulation Access
                </span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-2.5">
                <div className="flex items-start gap-2.5">
                  <div className="w-2 h-2 rounded-full bg-[#0A9DC4] mt-1.5 shrink-0" />
                  <span className="text-xs text-slate-700 leading-relaxed text-left">
                    <strong>Non-contingent sensory breaks:</strong> Proactive movement or quiet-corner passes that never have to be &ldquo;earned&rdquo; and are never revoked as punishment.
                  </span>
                </div>
                <div className="flex items-start gap-2.5">
                  <div className="w-2 h-2 rounded-full bg-[#ffd166] mt-1.5 shrink-0" />
                  <span className="text-xs text-slate-700 leading-relaxed text-left">
                    <strong>Sound &amp; lighting buffers:</strong> Noise-reducing headphones or ear defenders, seating away from buzzing projectors/hallway doors, and softened or natural lighting.
                  </span>
                </div>
                <div className="flex items-start gap-2.5">
                  <div className="w-2 h-2 rounded-full bg-[#0A9DC4] mt-1.5 shrink-0" />
                  <span className="text-xs text-slate-700 leading-relaxed text-left">
                    <strong>Predictable sensory warnings:</strong> Advance notice before fire drills, loud assemblies, pep rallies, or room changes—with a calm opt-out spot if needed.
                  </span>
                </div>
                <div className="flex items-start gap-2.5">
                  <div className="w-2 h-2 rounded-full bg-[#ffd166] mt-1.5 shrink-0" />
                  <span className="text-xs text-slate-700 leading-relaxed text-left">
                    <strong>Protected recess &amp; movement tools:</strong> Keep recess protected for physical regulation, and allow quiet fidgets, wobble cushions, or standing desks during lessons.
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Block 2: Instruction, Predictability & Executive Function (Inverted Gold Square + Navy Border) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#ffd166]" />
            <div className="w-10 h-10 rounded-lg bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 flex items-center justify-center shrink-0 shadow-sm mt-0.5">
              <BookOpen className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
            </div>
            <div className="flex-1 min-w-0 pr-2">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3 pb-2 border-b border-gray-100">
                <h3 className="text-[#0c264d] font-bold text-base">
                  Instruction, Predictability &amp; Executive Functioning
                </h3>
                <span className="inline-block max-w-full bg-[#ffd166]/40 text-[#0c264d] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                  Clarity &amp; Pacing
                </span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-2.5">
                <div className="flex items-start gap-2.5">
                  <div className="w-2 h-2 rounded-full bg-[#ffd166] mt-1.5 shrink-0" />
                  <span className="text-xs text-slate-700 leading-relaxed text-left">
                    <strong>Written &amp; visual checklists:</strong> Pair verbal directions with numbered step-by-step lists, visual schedules, and a clear model showing what a finished task looks like.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup>
                  </span>
                </div>
                <div className="flex items-start gap-2.5">
                  <div className="w-2 h-2 rounded-full bg-[#0A9DC4] mt-1.5 shrink-0" />
                  <span className="text-xs text-slate-700 leading-relaxed text-left">
                    <strong>Chunking &amp; initiation prompts:</strong> Break multi-part projects into mini-deadlines and offer a brief private check-in to get past &ldquo;blank page&rdquo; task-initiation blocks.
                  </span>
                </div>
                <div className="flex items-start gap-2.5">
                  <div className="w-2 h-2 rounded-full bg-[#ffd166] mt-1.5 shrink-0" />
                  <span className="text-xs text-slate-700 leading-relaxed text-left">
                    <strong>Processing wait time &amp; teacher notes:</strong> Provide 5–10 seconds of silent wait time after asking a question, avoid surprise cold-calling, and supply slide decks or guided notes.
                  </span>
                </div>
                <div className="flex items-start gap-2.5">
                  <div className="w-2 h-2 rounded-full bg-[#0A9DC4] mt-1.5 shrink-0" />
                  <span className="text-xs text-slate-700 leading-relaxed text-left">
                    <strong>Mastery-based homework &amp; transition cues:</strong> Reduce repetitive practice problems once mastery is demonstrated, give 5- and 2-minute transition warnings, and notify families of substitute teachers when possible.
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Block 3: Communication & Assistive Technology (Standard Dark Cyan Square) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]" />
            <div className="w-10 h-10 rounded-lg bg-[#0A9DC4] text-white flex items-center justify-center shrink-0 shadow-sm mt-0.5">
              <Laptop className="w-5 h-5 text-white" color="#ffffff" strokeWidth={2.25} />
            </div>
            <div className="flex-1 min-w-0 pr-2">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3 pb-2 border-b border-gray-100">
                <h3 className="text-[#0c264d] font-bold text-base">
                  Communication &amp; Assistive Technology (Low- &amp; High-Tech)<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">7</sup>
                </h3>
                <span className="inline-block max-w-full bg-[#0A9DC4]/15 text-[#0c264d] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                  2024 OSEP Guidance
                </span>
              </div>
              <p className="text-xs text-slate-700 leading-relaxed text-left mb-3">
                Federal guidance from the U.S. Department of Education&apos;s <strong>Office of Special Education Programs (OSEP)</strong> (2024) clarifies that IEP teams must consider assistive technology (AT) for <em>every</em> eligible student—spanning low-tech tools (visual schedules, calendars, graphic organizers) and high-tech tools (Augmentative and Alternative Communication, or AAC, and speech-to-text)—and provide required AT devices, accessible digital materials, and staff training at no cost across all school environments and state assessments.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">7</sup>
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-2.5">
                <div className="flex items-start gap-2.5">
                  <div className="w-2 h-2 rounded-full bg-[#0A9DC4] mt-1.5 shrink-0" />
                  <span className="text-xs text-slate-700 leading-relaxed text-left">
                    <strong>Multimodal participation:</strong> Honor spoken answers, AAC devices, typed chat, or written responses equally—and never grade students down for avoiding eye contact.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">6</sup>
                  </span>
                </div>
                <div className="flex items-start gap-2.5">
                  <div className="w-2 h-2 rounded-full bg-[#ffd166] mt-1.5 shrink-0" />
                  <span className="text-xs text-slate-700 leading-relaxed text-left">
                    <strong>Nonverbal signal cards:</strong> Use discreet desk cards or hand signals for &ldquo;I need a break,&rdquo; &ldquo;I need help,&rdquo; or &ldquo;too loud&rdquo; when verbal speech drops under stress.
                  </span>
                </div>
                <div className="flex items-start gap-2.5">
                  <div className="w-2 h-2 rounded-full bg-[#0A9DC4] mt-1.5 shrink-0" />
                  <span className="text-xs text-slate-700 leading-relaxed text-left">
                    <strong>Writing &amp; reading supports:</strong> Allow keyboarding, speech-to-text dictation, word prediction, audiobooks, or text-to-speech when motor fatigue or decoding slows output.
                  </span>
                </div>
                <div className="flex items-start gap-2.5">
                  <div className="w-2 h-2 rounded-full bg-[#ffd166] mt-1.5 shrink-0" />
                  <span className="text-xs text-slate-700 leading-relaxed text-left">
                    <strong>Direct, literal language:</strong> State expectations explicitly instead of relying on sarcasm, hints, or unspoken classroom rules.
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Block 4: Assessment & Demonstrating Knowledge (Inverted Gold Square + Navy Border) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#ffd166]" />
            <div className="w-10 h-10 rounded-lg bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 flex items-center justify-center shrink-0 shadow-sm mt-0.5">
              <ClipboardCheck className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
            </div>
            <div className="flex-1 min-w-0 pr-2">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3 pb-2 border-b border-gray-100">
                <h3 className="text-[#0c264d] font-bold text-base">
                  Assessment &amp; Showing What You Know
                </h3>
                <span className="inline-block max-w-full bg-[#ffd166]/40 text-[#0c264d] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                  Fair Measurement
                </span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-2.5">
                <div className="flex items-start gap-2.5">
                  <div className="w-2 h-2 rounded-full bg-[#ffd166] mt-1.5 shrink-0" />
                  <span className="text-xs text-slate-700 leading-relaxed text-left">
                    <strong>Testing conditions:</strong> Extended time (typically 1.5x–2x), a separate quiet testing room, supervised stop-the-clock breaks, and chunked multi-part exams.
                  </span>
                </div>
                <div className="flex items-start gap-2.5">
                  <div className="w-2 h-2 rounded-full bg-[#0A9DC4] mt-1.5 shrink-0" />
                  <span className="text-xs text-slate-700 leading-relaxed text-left">
                    <strong>Alternative formats:</strong> Allow oral explanations, slide decks, diagrams, or typed responses instead of timed handwritten essays or high-stress live speeches.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">6</sup>
                  </span>
                </div>
                <div className="flex items-start gap-2.5">
                  <div className="w-2 h-2 rounded-full bg-[#ffd166] mt-1.5 shrink-0" />
                  <span className="text-xs text-slate-700 leading-relaxed text-left">
                    <strong>Clarifying literal wording:</strong> Allow a proctor to clarify ambiguous or idiomatic test prompts so exams measure subject mastery rather than mind-reading phrasing.
                  </span>
                </div>
                <div className="flex items-start gap-2.5">
                  <div className="w-2 h-2 rounded-full bg-[#0A9DC4] mt-1.5 shrink-0" />
                  <span className="text-xs text-slate-700 leading-relaxed text-left">
                    <strong>Reference aids:</strong> Permit calculators, scratch paper, word banks, or formula sheets when the goal is conceptual problem-solving rather than rote recall.
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Block 5: Peer Inclusion & Unstructured School Time (Standard Dark Cyan Square) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]" />
            <div className="w-10 h-10 rounded-lg bg-[#0A9DC4] text-white flex items-center justify-center shrink-0 shadow-sm mt-0.5">
              <Users className="w-5 h-5 text-white" color="#ffffff" strokeWidth={2.25} />
            </div>
            <div className="flex-1 min-w-0 pr-2">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3 pb-2 border-b border-gray-100">
                <h3 className="text-[#0c264d] font-bold text-base">
                  Peer Inclusion, Group Work &amp; Unstructured Time
                </h3>
                <span className="inline-block max-w-full bg-[#0A9DC4]/15 text-[#0c264d] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                  Belonging
                </span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-2.5">
                <div className="flex items-start gap-2.5">
                  <div className="w-2 h-2 rounded-full bg-[#0A9DC4] mt-1.5 shrink-0" />
                  <span className="text-xs text-slate-700 leading-relaxed text-left">
                    <strong>Defined group-project roles:</strong> Assign clear, written jobs (researcher, slide builder, editor) or offer an equivalent solo option rather than chaotic open-ended group work.
                  </span>
                </div>
                <div className="flex items-start gap-2.5">
                  <div className="w-2 h-2 rounded-full bg-[#ffd166] mt-1.5 shrink-0" />
                  <span className="text-xs text-slate-700 leading-relaxed text-left">
                    <strong>Lunch &amp; recess choices:</strong> Offer a quiet library, counselor lunch bunch, or interest-based club (chess, coding, art, Lego) alongside loud cafeterias and playgrounds.
                  </span>
                </div>
                <div className="flex items-start gap-2.5">
                  <div className="w-2 h-2 rounded-full bg-[#0A9DC4] mt-1.5 shrink-0" />
                  <span className="text-xs text-slate-700 leading-relaxed text-left">
                    <strong>Shared-interest connection:</strong> Foster genuine peer belonging around mutual hobbies and structured activities instead of forcing small talk or social performance.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">6</sup>
                  </span>
                </div>
                <div className="flex items-start gap-2.5">
                  <div className="w-2 h-2 rounded-full bg-[#ffd166] mt-1.5 shrink-0" />
                  <span className="text-xs text-slate-700 leading-relaxed text-left">
                    <strong>Safe hallway &amp; bullying watch:</strong> Allow 2-minute early class dismissal to avoid crowded hallways and check in proactively on locker rooms, buses, and lunch tables.
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION 3: AFFIRMING IEP GOALS & PROACTIVE BEHAVIOR PLANS (Gold #ffd166 + Dark Cyan #0A9DC4)
          Treatment: Icon-Free Broadsheet Monograph (Minimal-Box Typographic Rules & Hairlines)
      ========================================== */}
      <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
        <p className="text-xs uppercase tracking-wider text-[#0c264d] font-bold text-center mb-1">
          Quality Control &amp; Prevention-First Plans
        </p>
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Writing Affirming IEP Goals &amp; Proactive Behavior Support
        </h2>

        <p className="w-full text-sm text-slate-700 leading-relaxed text-left mb-6">
          Even when a student has an IEP in place, goal quality varies widely: a 2026 review of 347 IEP objectives across 50 autistic middle schoolers found that 42% targeted social, emotional, or behavioral areas, yet adherence to legal standards and best-practice recommendations was only moderate.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">9</sup> Auditing goal wording—and ensuring behavior plans focus on environmental root causes rather than punishment—makes a decisive difference.
        </p>

        {/* Broadsheet Monograph Ledger 1: Compliance vs. Affirming Goal Rewrites */}
        <div className="w-full bg-white rounded-xl border border-[#0c264d]/20 shadow-sm overflow-hidden mb-6">
          <div className="bg-[#0c264d] text-white px-6 py-3.5 flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-bold text-base text-white">
              IEP Goal Audit: Shifting From Masking to Measurable Access<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1, 9</sup>
            </h3>
            <span className="inline-block max-w-full bg-[#ffd166] text-[#0c264d] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
              Goal Rewrites
            </span>
          </div>

          <div className="divide-y divide-gray-200">
            {goalRewrites.map((row) => (
              <div
                key={row.avoid}
                className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-gray-200"
              >
                <div className="p-5 bg-[#f4f4f4]/50 space-y-1.5">
                  <span className="inline-block max-w-full bg-[#ffd166] text-[#0c264d] text-xs uppercase tracking-wider font-bold px-2.5 py-0.5 rounded">
                    Instead of Compliance / Masking
                  </span>
                  <p className="text-sm font-bold text-[#0c264d] leading-relaxed text-left">
                    &ldquo;{row.avoid}&rdquo;
                  </p>
                  <p className="text-xs text-slate-600 leading-relaxed text-left">
                    <strong className="text-[#0c264d]">Why it misses the mark:</strong> {row.why}
                  </p>
                </div>

                <div className="p-5 bg-white space-y-1.5">
                  <span className="inline-block max-w-full bg-[#0A9DC4] text-white text-xs uppercase tracking-wider font-bold px-2.5 py-0.5 rounded">
                    Write an Affirming, Measurable Goal
                  </span>
                  <p className="text-sm text-slate-700 leading-relaxed text-left">
                    &ldquo;{row.affirming}&rdquo;
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Broadsheet Monograph Ledger 2: Proactive FBA, BIP & Restraint/Discipline Safeguards (All Acronyms Spelled Out Explicitly) */}
        <div className="w-full bg-white rounded-xl border border-[#0c264d]/20 shadow-sm overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-gray-200">
            {/* Left Column: FBA & BIP (2024 OSERS/OESE Guidance) */}
            <div className="p-6 border-t-4 border-[#0A9DC4] space-y-3 min-w-0">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-gray-100">
                <h3 className="text-[#0c264d] font-bold text-base">
                  Functional Behavioral Assessment (FBA) &amp; Behavior Intervention Plan (BIP)<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">8</sup>
                </h3>
                <span className="inline-block max-w-full bg-[#0A9DC4] text-white text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                  2024 Federal Guidance
                </span>
              </div>
              <p className="text-sm text-slate-700 leading-relaxed text-left">
                Joint November 2024 guidance from the U.S. Department of Education&apos;s <strong>Office of Special Education and Rehabilitative Services (OSERS)</strong> and <strong>Office of Elementary and Secondary Education (OESE)</strong> emphasizes using a <strong>Functional Behavioral Assessment (FBA)</strong>—a structured, fact-finding review of <em>why</em> distress or challenging behavior happens—proactively as a problem-solving audit rather than waiting for a disciplinary crisis.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">8</sup> When distress or shutdowns interfere with learning, ask the team to map what in the environment is driving overload (noise, unclear tasks, fatigue, peer teasing, or communication barriers) and turn those findings into a prevention-first <strong>Behavior Intervention Plan (BIP)</strong>—a written school action plan spelling out the environmental changes, coping supports, and calm adult responses staff will use to prevent overload.
              </p>
              <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed text-left">
                <li>
                  <strong className="text-[#0c264d]">Redesign the environment first:</strong> Document exact <strong>antecedents</strong> (what happens right before distress begins—such as sudden noise, unclear directions, or abrupt transitions), calm adult de-escalation steps, and accessible break spaces before adding consequences.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">8</sup>
                </li>
                <li>
                  <strong className="text-[#0c264d]">Include student voice &amp; family insight:</strong> Ask the student (when able) what feels overwhelming in class and what actually helps them reset, and include parent observations from home.
                </li>
                <li>
                  <strong className="text-[#0c264d]">Review data every 4–6 weeks:</strong> A strong Behavior Intervention Plan (BIP) names exactly who implements each support and how the team will tell whether daily stress is actually dropping.
                </li>
              </ul>
            </div>

            {/* Right Column: Discipline Protections, Soft Suspensions & Restraint/Seclusion */}
            <div className="p-6 border-t-4 border-[#ffd166] space-y-3 min-w-0">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-gray-100">
                <h3 className="text-[#0c264d] font-bold text-base">
                  Discipline, &ldquo;Soft Suspensions&rdquo; &amp; Safety Limits
                </h3>
                <span className="inline-block max-w-full bg-[#ffd166] text-[#0c264d] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                  Student Protections
                </span>
              </div>
              <p className="text-sm text-slate-700 leading-relaxed text-left">
                Exclusionary discipline, repeated classroom removals, and emergency restraint or seclusion disproportionately impact disabled students and rarely solve unmet sensory or communication needs.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">8</sup> Know what these legal protections mean and what to ask for in writing:
              </p>
              <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed text-left">
                <li>
                  <strong className="text-[#0c264d]">Manifestation Determination Review (MDR):</strong> Under the <strong>Individuals with Disabilities Education Act (IDEA)</strong> (federal special education law), if suspensions or removals reach 10 school days in a year—or form a recurring pattern—the team must hold a <strong>Manifestation Determination Review (MDR)</strong>. This required legal meeting determines whether the behavior stemmed from the student&apos;s disability or from the school&apos;s failure to implement the <strong>Individualized Education Program (IEP)</strong>.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup>
                </li>
                <li>
                  <strong className="text-[#0c264d]">Watch for informal removals (&ldquo;soft suspensions&rdquo;):</strong> Repeated calls asking parents to pick up a child early—or shortened school days without a formal Individualized Education Program (IEP) change—can count as informal exclusions that deny <strong>Free Appropriate Public Education (FAPE)</strong> (the student&apos;s legal right to an appropriate, tailored public education at no cost).
                </li>
                <li>
                  <strong className="text-[#0c264d]">Restraint &amp; seclusion boundaries:</strong> Ask for your district&apos;s written policy, same-day incident notification rules, and verification that any calm room is voluntary with an open door—never locked confinement or a planned compliance tool.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION 4: PLACEMENT CONTINUUM, ESY & TRANSITION TO ADULTHOOD (Dark Cyan #0A9DC4 + Gold #ffd166)
          Treatment: Icon-Free Split-Rail Dossier (4 / 8) + Bare High-Contrast Icon Callout Cards
      ========================================== */}
      <section className="bg-[#0A9DC4]/15 border-2 border-[#0A9DC4] rounded-xl p-6 shadow-sm flow-root">
        <p className="text-xs uppercase tracking-wider text-[#0c264d] font-bold text-center mb-1">
          Setting Fit &amp; Planning Ahead
        </p>
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Placement Continuum &amp; Transition Beyond High School
        </h2>

        <p className="w-full text-sm text-slate-700 leading-relaxed text-left mb-6">
          Placement is a service decision—not a fixed label—and should always follow the Least Restrictive Environment (LRE) principle based on the student&apos;s current needs.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup> Teams should also evaluate <strong>Extended School Year (ESY)</strong> services every spring when data show a student risks significant skill regression over long summer breaks.
        </p>

        {/* Split-Rail Dossier (Icon-Free 4 / 8 Layout — Unordered Continuum Options) */}
        <div className="w-full space-y-4 mb-6">
          {placementOptions.map((item) => (
            <div
              key={item.label}
              className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-gray-200"
            >
              <div
                className={`absolute left-0 top-0 bottom-0 w-1.5 ${
                  item.inverted ? 'bg-[#ffd166]' : 'bg-[#0A9DC4]'
                }`}
              />
              <div className="lg:col-span-4 bg-[#f4f4f4]/70 p-5 pl-6 flex flex-col justify-center gap-1.5">
                <span
                  className={`inline-block max-w-full text-xs uppercase tracking-wider font-bold px-2.5 py-0.5 rounded self-start ${
                    item.inverted
                      ? 'bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/20'
                      : 'bg-[#0A9DC4] text-white'
                  }`}
                >
                  {item.tag}
                </span>
                <h3 className="text-[#0c264d] font-bold text-base">{item.label}</h3>
              </div>
              <div className="lg:col-span-8 p-5 flex items-center">
                <p className="text-sm text-slate-700 leading-relaxed text-left">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Bare Open High-Contrast Icon Callouts: Transition Planning & College Shift */}
        <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]" />
            <div className="pl-2 flex items-start gap-3.5">
              <Compass
                className="w-6 h-6 text-[#0A9DC4] shrink-0 mt-0.5"
                color="#0A9DC4"
                strokeWidth={2.25}
              />
              <div className="space-y-2 flex-1 min-w-0">
                <h3 className="text-[#0c264d] font-bold text-base">
                  Transition Planning &amp; Student-Led IEPs (Ages 14–16+)<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3, 5</sup>
                </h3>
                <p className="text-xs text-slate-700 leading-relaxed text-left">
                  IDEA mandates measurable postsecondary transition plans by age 16 (and age 14 in many states), covering higher education, vocational training, employment, and independent living.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup> Research on self-determination shows that actively building self-awareness, goal-setting, and self-advocacy—such as letting teens rehearse and present part of their own IEP using slides, notes, or AAC—strengthens postschool autonomy.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">5</sup>
                </p>
                <p className="text-xs text-slate-700 leading-relaxed text-left">
                  <strong className="text-[#0c264d]">Action step:</strong> Invite your state Vocational Rehabilitation (VR) Pre-Employment Transition Services (Pre-ETS) counselor to high school IEP meetings early for job exploration and workplace readiness.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd166]" />
            <div className="pl-2 flex items-start gap-3.5">
              <GraduationCap
                className="w-6 h-6 text-[#0c264d] shrink-0 mt-0.5"
                color="#0c264d"
                strokeWidth={2.25}
              />
              <div className="space-y-2 flex-1 min-w-0">
                <h3 className="text-[#0c264d] font-bold text-base">
                  The High School-to-College Legal Shift<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">4</sup>
                </h3>
                <p className="text-xs text-slate-700 leading-relaxed text-left">
                  IEPs and IDEA entitlements end at high school graduation. Colleges and trade schools operate under Section 504 and the Americans with Disabilities Act (ADA): schools do not automatically identify students or modify coursework, and the student—not the parent—must self-disclose to Disability Support Services and request accommodations.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">4</sup>
                </p>
                <p className="text-xs text-slate-700 leading-relaxed text-left">
                  <strong className="text-[#0c264d]">Action step:</strong> Before graduation, obtain the legally required <strong>Summary of Performance (SOP)</strong> and recent evaluation documentation so your teen can apply for college housing accommodations (such as a single room), reduced course loads, priority registration, and testing supports.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION 5: PARENT RIGHTS, COLLABORATION & ESCALATION SAFEGUARDS (Gold #ffd166 + Dark Cyan #0A9DC4)
          Treatment: Wide Horizontal Blocks with Smaller Double-Ring Circle Badges (Standard & Inverted Twin)
      ========================================== */}
      <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
        <p className="text-xs uppercase tracking-wider text-[#0c264d] font-bold text-center mb-1">
          Partnership &amp; Legal Safeguards
        </p>
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Parent Rights &amp; Practical Advocacy Tools
        </h2>

        <p className="w-full text-sm text-slate-700 leading-relaxed text-left mb-6">
          Parents and caregivers are legally equal members of the IEP team—never guests.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup> Pairing warm, collaborative communication with clear written records protects both your working relationship with teachers and your child&apos;s legal rights:
        </p>

        <div className="w-full space-y-4">
          {/* Card 1: Standard Double-Ring Circle Badge (Dark Cyan + Gold Ring) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]" />
            <div className="w-10 h-10 rounded-full bg-[#0A9DC4] text-white flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166] mt-0.5">
              <FileText className="w-5 h-5 text-white" color="#ffffff" strokeWidth={2.25} />
            </div>
            <div className="pr-2 flex-1 min-w-0 space-y-1.5">
              <h3 className="text-[#0c264d] font-bold text-base">
                Meeting Habits That Keep Teams Aligned
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed text-left">
                You have the right to bring a spouse, friend, note-taker, or educational advocate to any IEP or 504 meeting. Send a brief, polite recap email after every meeting or phone call summarizing what was agreed to and by when—and if a promise is not written into the IEP or 504 document, assume it is not legally enforceable.
              </p>
            </div>
          </div>

          {/* Card 2: Inverted Twin Double-Ring Circle Badge (Gold + Dark Cyan Ring, Explicit Navy Icon) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#ffd166]" />
            <div className="w-10 h-10 rounded-full bg-[#ffd166] text-[#0c264d] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0A9DC4] mt-0.5">
              <ShieldCheck className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
            </div>
            <div className="pr-2 flex-1 min-w-0 space-y-1.5">
              <h3 className="text-[#0c264d] font-bold text-base">
                Core Procedural Safeguards Under IDEA<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup>
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed text-left">
                Know four high-value tools in your Procedural Safeguards notice: <strong>Prior Written Notice (PWN)</strong> whenever the district refuses a request; the right to request an <strong>Independent Educational Evaluation (IEE)</strong> at public expense if you disagree with the school&apos;s evaluation; the right to inspect all educational records and data sheets; and <strong>&ldquo;Stay Put&rdquo;</strong> protection keeping current services in place while a formal dispute is pending.
              </p>
            </div>
          </div>

          {/* Card 3: Standard Double-Ring Circle Badge (Dark Cyan + Gold Ring) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]" />
            <div className="w-10 h-10 rounded-full bg-[#0A9DC4] text-white flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166] mt-0.5">
              <Scale className="w-5 h-5 text-white" color="#ffffff" strokeWidth={2.25} />
            </div>
            <div className="pr-2 flex-1 min-w-0 space-y-1.5">
              <h3 className="text-[#0c264d] font-bold text-base">
                Resolving Disagreements &amp; Free State Support
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed text-left">
                When an IEP team stalls, escalate calmly in order: request a reconvened IEP meeting with a district coordinator, ask for free state-provided <strong>IEP facilitation or mediation</strong>, or file a state education complaint, Office for Civil Rights (OCR) complaint, or due process request if necessary. Every U.S. state also has a federally funded <strong>Parent Training and Information (PTI) Center</strong> offering free special education guidance.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== BOTTOM BACK BUTTON (IMMEDIATELY BEFORE REFERENCES) ===== */}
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

      {/* ===== REFERENCES SECTION (FLUSH, SELF-CONTAINED, CLEAN CITATION FORMAT) ===== */}
      <div className="clear-both mt-16 font-spartan">
        <h3 className="font-bold mb-5 text-xl text-[#0c264d]">References</h3>

        {/* CITED STUDIES: GREEN (Chronological Order) */}
        <div className="mb-6">
          <h4 className="text-sm uppercase tracking-wider text-[#10b981] font-bold mb-3 border-b border-[#10b981] border-opacity-20 pb-1">
            Cited Studies &amp; Statistics
          </h4>
          <div
            className="text-xs space-y-3 text-slate-600 leading-relaxed text-left"
            style={{ textIndent: 0 }}
          >
            <p>
              1. U.S. Supreme Court. (2017). <i>Endrew F. v. Douglas County School District RE-1</i>: Appropriately ambitious educational progress standard under IDEA.
            </p>
            <p>
              2. Hume, K., Steinbrenner, J. R., Odom, S. L., et al. (2021). Evidence-based practices for children, youth, and young adults with autism spectrum disorder: A comprehensive review. <i>Journal of Autism and Developmental Disorders</i>.
            </p>
            <p>
              3. U.S. Department of Education. (2023). Part B Regulations: Free Appropriate Public Education (FAPE), Individualized Education Program (IEP), Least Restrictive Environment (LRE), and Transition Services. <i>Individuals with Disabilities Education Act (IDEA)</i>.
            </p>
            <p>
              4. U.S. Department of Education, Office for Civil Rights. (2023). Protecting Students With Disabilities. <i>Section 504 of the Rehabilitation Act of 1973</i>.
            </p>
            <p>
              5. Burke, K. M., Shogren, K. A., Parente, A., Alsaeed, A., Myers, A. M., &amp; Aleong, S. (2024). Self-determination research: Current and future directions. <i>Behavioral Sciences</i>.
            </p>
            <p>
              6. CAST. (2024). <i>Universal Design for Learning Guidelines version 3.0</i>.
            </p>
            <p>
              7. U.S. Department of Education, Office of Special Education Programs (OSEP). (2024). <i>Myths and Facts Surrounding Assistive Technology Devices and Services</i>.
            </p>
            <p>
              8. U.S. Department of Education, Office of Special Education and Rehabilitative Services (OSERS) &amp; Office of Elementary and Secondary Education (OESE). (2024). <i>Using Functional Behavioral Assessments to Create Supportive Learning Environments</i>.
            </p>
            <p>
              9. Rispoli, K. M., Norman, M. Z., Ziegelmayer, L. E., Warren, N., &amp; Batistela, E. (2026). Evaluating IEP goals addressing social, emotional, and behavioral health in autistic middle schoolers. <i>Psychology in the Schools</i>.
            </p>
          </div>
        </div>

        {/* BACKGROUND SOURCES: CYAN */}
        <div>
          <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
            Background Sources
          </h4>
          <ul
            className="list-none text-xs space-y-3 text-slate-600 leading-relaxed text-left p-0 m-0"
            style={{ textIndent: 0 }}
          >
            <li>
              Center for Parent Information and Resources (CPIR). <i>Parent Training and Information (PTI) Centers &amp; Special Education Process Guides</i>.
            </li>
            <li>
              Kluth, P. <i>Don&apos;t We Already Do Inclusion?: 100 Ideas for Improving Inclusive Schools</i>.
            </li>
            <li>
              National Center on Accessible Digital Educational Materials &amp; Instruction (NCADEMI). (2024). <i>More to the Myths and Facts: Addressing Accessible Educational Materials in the 2024 Assistive Technology Guidance</i>.
            </li>
            <li>
              Organization for Autism Research (OAR). <i>Navigating the Special Education System</i>.
            </li>
            <li>
              Rispoli, K. M., Curtiss, S. L., &amp; Naguib, S. (2025). Brief transition-focused education for families of autistic youth: Preliminary mixed-methods investigation. <i>Disability and Rehabilitation</i>.
            </li>
            <li>
              Wrightslaw. <i>Special Education Law and Advocacy for Parents</i>.
            </li>
          </ul>
        </div>
      </div>
    </article>
  );
}