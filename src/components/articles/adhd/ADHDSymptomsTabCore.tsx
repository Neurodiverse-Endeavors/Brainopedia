import { useState, type ReactNode } from 'react';
import { ImageWithFallback } from '../../../components/figma/ImageWithFallback';
import {
  AlertTriangle,
  Eye,
  EarOff,
  ListX,
  FolderOpen,
  BrainCog,
  Search,
  Sparkles,
  CalendarX,
  Hand,
  ArrowUpFromLine,
  Mountain,
  VolumeX,
  Zap,
  MessageSquare,
  MessageCircle,
  Hourglass,
  UserMinus,
  ChevronDown,
  ChevronUp,
  Info,
  Stethoscope,
  ClipboardCheck,
} from 'lucide-react';

interface AccordionProps {
  title: string;
  accentColor?: 'cyan' | 'gold';
  children: ReactNode;
}

const Accordion = ({ title, accentColor = 'cyan', children }: AccordionProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const borderClass =
    accentColor === 'gold' ? 'border-[#ffd166]' : 'border-[#2abcd4]';
  const chevronClass =
    accentColor === 'gold' ? 'text-[#0c264d]' : 'text-[#2abcd4]';

  return (
    <div
      className={`bg-white rounded-xl border border-gray-200 border-l-4 ${borderClass} shadow-sm overflow-hidden`}
    >
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex justify-between items-center p-5 bg-white hover:bg-[#f4f4f4]/60 transition-colors text-left font-normal focus:outline-none"
        aria-expanded={isOpen}
      >
        <h3 className="text-[#0c264d] font-bold text-base sm:text-lg m-0">
          {title}
        </h3>
        {isOpen ? (
          <ChevronUp className={`w-5 h-5 ${chevronClass} shrink-0 ml-4`} />
        ) : (
          <ChevronDown className={`w-5 h-5 ${chevronClass} shrink-0 ml-4`} />
        )}
      </button>
      {isOpen && (
        <div className="p-5 pt-4 border-t border-gray-100">{children}</div>
      )}
    </div>
  );
};

interface TabCoreProps {
  setCurrentArticle?: (article: string) => void;
}

export function ADHDSymptomsTabCore({ setCurrentArticle }: TabCoreProps) {
  return (
    <article className="space-y-8 text-[#0c264d] font-spartan max-w-full w-full min-w-0 animate-fadeIn">
      {/* ==========================================
          SECTION 1: CORE SYMPTOMS OF ADHD (Cyan #2abcd4 + Gold #ffd166)
      ========================================== */}
      <section className="bg-[#2abcd4]/20 border-2 border-[#2abcd4] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Core Symptoms of ADHD
        </h2>

        <ImageWithFallback
          src="/images/adhd/adhd-core-symptoms-apple.webp"
          alt="Whole and halved golden pear illustrating the core symptoms of ADHD"
          className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#2abcd4]"
        />

        <div className="max-w-4xl mx-auto space-y-4">
          <p className="text-sm text-slate-700 leading-relaxed">
            ADHD is characterized by a persistent pattern of inattention, hyperactivity, and impulsivity that interferes with functioning or development. These symptoms must be present before age 12, occur in multiple settings (home, school, work), and significantly impair functioning to meet diagnostic criteria.
          </p>
          <p className="text-sm text-slate-700 leading-relaxed">
            The Diagnostic and Statistical Manual of Mental Disorders (DSM-5-TR)<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup> identifies three presentations of ADHD: predominantly inattentive, predominantly hyperactive-impulsive, and combined presentation. Each presentation has distinct symptom profiles, though individuals may experience symptoms from multiple categories.
          </p>

          {/* Standard Circle Badge Callout (Cyan + Gold) */}
          <div className="mt-6 flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]"></div>
            <div className="w-12 h-12 rounded-full bg-[#2abcd4] text-[#ffd166] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166]">
              <Info className="w-6 h-6" />
            </div>
            <div className="pr-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-1">
                Important
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                A diagnosis requires at least 6 symptoms from either category (or both) for children, and 5 symptoms for adults age 17+,<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup> persisting for at least 6 months.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION 2: DEFINING ADHD DIAGNOSTIC CRITERIA (Gold #ffd166 + Cyan #2abcd4)
      ========================================== */}
      <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Defining ADHD: DSM-5-TR Diagnostic Criteria
        </h2>

        {/* Preserved Oversized Looping Venn Video (max-w-md) */}
        <div className="mx-auto w-full max-w-md mb-6">
          <video
            poster="/images/adhd/adhd-symptoms-core-symptoms-venn.webp"
            className="w-full h-auto rounded-lg shadow-sm border border-[#ffd166]"
            autoPlay
            loop
            muted
            playsInline
            aria-label="Defining ADHD Venn diagram showing Inattention, Combined ADHD, and Hyperactivity or Impulsivity"
          >
            <source
              src="/images/adhd/adhd-symptoms-core-symptoms-venn.mp4"
              type="video/mp4"
            />
            <ImageWithFallback
              src="/images/adhd/adhd-symptoms-core-symptoms-venn.webp"
              alt="Defining ADHD Venn diagram showing Inattention, Combined ADHD, and Hyperactivity or Impulsivity"
              className="block mx-auto w-full max-w-md h-auto rounded-lg shadow-sm border border-[#ffd166]"
            />
          </video>
        </div>

        <div className="max-w-4xl mx-auto space-y-5">
          <p className="text-sm text-slate-700 leading-relaxed">
            The diagram above illustrates the complete DSM-5-TR diagnostic criteria<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup> for ADHD, showing the specific symptoms that define each presentation. To receive a diagnosis of ADHD combined type, an individual must meet criteria from both the inattention category (left circle) and the impulsivity/hyperactivity category (right circle). These symptoms must be present for at least 6 months and be inappropriate for the person's developmental level.
          </p>

          {/* Inverted Twin Rounded Square Badge Callout (Gold + Cyan) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
            <div className="w-12 h-12 rounded-lg bg-[#ffd166] text-[#2abcd4] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#2abcd4]">
              <Stethoscope className="w-6 h-6" />
            </div>
            <div className="pr-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-1">
                Clinical Requirement
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                A comprehensive ADHD evaluation should include multiple sources of information (self-report, parent/partner input, school/work records) and rule out other conditions that may present similarly.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION 3: THE DSM-5 DIAGNOSTIC FRAMEWORK (Cyan #2abcd4 + Gold #ffd166)
      ========================================== */}
      <section className="bg-[#2abcd4]/20 border-2 border-[#2abcd4] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-4 text-2xl text-center">
          The DSM-5 Diagnostic Framework: 18 Criteria, 3 Presentations
        </h2>

        <p className="text-sm text-slate-700 leading-relaxed text-center mb-8 max-w-3xl mx-auto">
          Expand the sections below to read the exact clinical criteria used by medical professionals to diagnose ADHD. For a deeper dive into what these symptoms look like in daily life, explore the specific tabs above.
        </p>

        <div className="space-y-4 max-w-5xl mx-auto">
          {/* Accordion 1: Reading Guide (2-Color CSS Diamonds) */}
          <Accordion title="How to Read These Symptoms" accentColor="cyan">
            <div className="space-y-2.5">
              <div className="flex items-start gap-3">
                <div className="w-2.5 h-2.5 rotate-45 bg-[#2abcd4] mt-1 shrink-0"></div>
                <p className="text-xs text-slate-700 leading-relaxed">
                  <strong>Children (under 17):</strong> At least <strong>6 out of 9</strong> symptoms from either category (Inattention OR Hyperactivity-Impulsivity)
                </p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2.5 h-2.5 rotate-45 bg-[#ffd166] mt-1 shrink-0"></div>
                <p className="text-xs text-slate-700 leading-relaxed">
                  <strong>Adults (17+):</strong> At least <strong>5 out of 9</strong> symptoms from either category
                </p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2.5 h-2.5 rotate-45 bg-[#2abcd4] mt-1 shrink-0"></div>
                <p className="text-xs text-slate-700 leading-relaxed">
                  <strong>Must be present before age 12</strong>
                </p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2.5 h-2.5 rotate-45 bg-[#ffd166] mt-1 shrink-0"></div>
                <p className="text-xs text-slate-700 leading-relaxed">
                  <strong>Must occur in two or more settings</strong> (home, school, work, with friends, etc.)
                </p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2.5 h-2.5 rotate-45 bg-[#2abcd4] mt-1 shrink-0"></div>
                <p className="text-xs text-slate-700 leading-relaxed">
                  <strong>Must interfere with functioning</strong> (academic, social, or occupational)
                </p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2.5 h-2.5 rotate-45 bg-[#ffd166] mt-1 shrink-0"></div>
                <p className="text-xs text-slate-700 leading-relaxed">
                  <strong>Must persist for at least 6 months</strong>
                </p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2.5 h-2.5 rotate-45 bg-[#2abcd4] mt-1 shrink-0"></div>
                <p className="text-xs text-slate-700 leading-relaxed">
                  <strong>Not better explained by another mental disorder</strong>
                </p>
              </div>
            </div>
          </Accordion>

          {/* Accordion 2: Inattention (Cyan Venn Match — Alternating Circle Badges) */}
          <Accordion title="Inattention Criteria (9 Symptoms)" accentColor="cyan">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              <div className="flex items-start gap-3.5 p-4 bg-[#f4f4f4]/60 rounded-xl border border-gray-200">
                <div className="w-10 h-10 rounded-full bg-[#2abcd4] text-[#ffd166] flex items-center justify-center shrink-0 shadow-sm ring-2 ring-offset-2 ring-[#ffd166]">
                  <AlertTriangle className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-[#0c264d] text-sm mb-0.5">
                    1. Careless Mistakes
                  </h4>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    Often fails to give close attention to details or makes careless mistakes in schoolwork, work, or other activities
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 p-4 bg-[#f4f4f4]/60 rounded-xl border border-gray-200">
                <div className="w-10 h-10 rounded-full bg-[#ffd166] text-[#2abcd4] flex items-center justify-center shrink-0 shadow-sm ring-2 ring-offset-2 ring-[#2abcd4]">
                  <Eye className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-[#0c264d] text-sm mb-0.5">
                    2. Difficulty Sustaining Attention
                  </h4>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    Often has difficulty sustaining attention in tasks or play activities
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 p-4 bg-[#f4f4f4]/60 rounded-xl border border-gray-200">
                <div className="w-10 h-10 rounded-full bg-[#ffd166] text-[#2abcd4] flex items-center justify-center shrink-0 shadow-sm ring-2 ring-offset-2 ring-[#2abcd4]">
                  <EarOff className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-[#0c264d] text-sm mb-0.5">
                    3. Doesn't Seem to Listen
                  </h4>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    Often does not seem to listen when spoken to directly
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 p-4 bg-[#f4f4f4]/60 rounded-xl border border-gray-200">
                <div className="w-10 h-10 rounded-full bg-[#2abcd4] text-[#ffd166] flex items-center justify-center shrink-0 shadow-sm ring-2 ring-offset-2 ring-[#ffd166]">
                  <ListX className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-[#0c264d] text-sm mb-0.5">
                    4. Doesn't Follow Through
                  </h4>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    Often does not follow through on instructions and fails to finish schoolwork, chores, or duties in the workplace (not due to oppositional behavior or failure to understand)
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 p-4 bg-[#f4f4f4]/60 rounded-xl border border-gray-200">
                <div className="w-10 h-10 rounded-full bg-[#2abcd4] text-[#ffd166] flex items-center justify-center shrink-0 shadow-sm ring-2 ring-offset-2 ring-[#ffd166]">
                  <FolderOpen className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-[#0c264d] text-sm mb-0.5">
                    5. Difficulty Organizing
                  </h4>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    Often has difficulty organizing tasks and activities
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 p-4 bg-[#f4f4f4]/60 rounded-xl border border-gray-200">
                <div className="w-10 h-10 rounded-full bg-[#ffd166] text-[#2abcd4] flex items-center justify-center shrink-0 shadow-sm ring-2 ring-offset-2 ring-[#2abcd4]">
                  <BrainCog className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-[#0c264d] text-sm mb-0.5">
                    6. Avoids Sustained Mental Effort
                  </h4>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    Often avoids, dislikes, or is reluctant to engage in tasks that require sustained mental effort (such as schoolwork or homework)
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 p-4 bg-[#f4f4f4]/60 rounded-xl border border-gray-200">
                <div className="w-10 h-10 rounded-full bg-[#ffd166] text-[#2abcd4] flex items-center justify-center shrink-0 shadow-sm ring-2 ring-offset-2 ring-[#2abcd4]">
                  <Search className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-[#0c264d] text-sm mb-0.5">
                    7. Loses Things
                  </h4>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    Often loses things necessary for tasks or activities (e.g., school materials, pencils, books, tools, wallets, keys, paperwork, eyeglasses, mobile phones)
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 p-4 bg-[#f4f4f4]/60 rounded-xl border border-gray-200">
                <div className="w-10 h-10 rounded-full bg-[#2abcd4] text-[#ffd166] flex items-center justify-center shrink-0 shadow-sm ring-2 ring-offset-2 ring-[#ffd166]">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-[#0c264d] text-sm mb-0.5">
                    8. Easily Distracted
                  </h4>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    Is often easily distracted by extraneous stimuli (for older adolescents and adults, may include unrelated thoughts)
                  </p>
                </div>
              </div>

              <div className="md:col-span-2 flex items-start gap-3.5 p-4 bg-[#f4f4f4]/60 rounded-xl border border-gray-200">
                <div className="w-10 h-10 rounded-full bg-[#2abcd4] text-[#ffd166] flex items-center justify-center shrink-0 shadow-sm ring-2 ring-offset-2 ring-[#ffd166]">
                  <CalendarX className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-[#0c264d] text-sm mb-0.5">
                    9. Forgetful
                  </h4>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    Is often forgetful in daily activities
                  </p>
                </div>
              </div>
            </div>
          </Accordion>

          {/* Accordion 3: Hyperactivity-Impulsivity (Gold Venn Match — Alternating Rounded Square Badges) */}
          <Accordion
            title="Hyperactivity-Impulsivity Criteria (9 Symptoms)"
            accentColor="gold"
          >
            <h4 className="text-sm font-bold text-[#0c264d] uppercase tracking-wider mb-4 border-b border-gray-100 pb-2">
              Hyperactivity (6 symptoms)
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 mb-6">
              <div className="flex items-start gap-3.5 p-4 bg-[#f4f4f4]/60 rounded-xl border border-gray-200">
                <div className="w-10 h-10 rounded-lg bg-[#ffd166] text-[#2abcd4] flex items-center justify-center shrink-0 shadow-sm ring-2 ring-offset-2 ring-[#2abcd4]">
                  <Hand className="w-5 h-5" />
                </div>
                <div>
                  <h5 className="font-bold text-[#0c264d] text-sm mb-0.5">
                    10. Fidgets or Squirms
                  </h5>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    Often fidgets with or taps hands or feet or squirms in seat
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 p-4 bg-[#f4f4f4]/60 rounded-xl border border-gray-200">
                <div className="w-10 h-10 rounded-lg bg-[#2abcd4] text-[#ffd166] flex items-center justify-center shrink-0 shadow-sm ring-2 ring-offset-2 ring-[#ffd166]">
                  <ArrowUpFromLine className="w-5 h-5" />
                </div>
                <div>
                  <h5 className="font-bold text-[#0c264d] text-sm mb-0.5">
                    11. Leaves Seat
                  </h5>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    Often leaves seat in situations when remaining seated is expected (e.g., classroom, office, workplace)
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 p-4 bg-[#f4f4f4]/60 rounded-xl border border-gray-200">
                <div className="w-10 h-10 rounded-lg bg-[#2abcd4] text-[#ffd166] flex items-center justify-center shrink-0 shadow-sm ring-2 ring-offset-2 ring-[#ffd166]">
                  <Mountain className="w-5 h-5" />
                </div>
                <div>
                  <h5 className="font-bold text-[#0c264d] text-sm mb-0.5">
                    12. Runs About or Climbs
                  </h5>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    Often runs about or climbs in situations where it is inappropriate (in adolescents or adults, may be limited to feeling restless)
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 p-4 bg-[#f4f4f4]/60 rounded-xl border border-gray-200">
                <div className="w-10 h-10 rounded-lg bg-[#ffd166] text-[#2abcd4] flex items-center justify-center shrink-0 shadow-sm ring-2 ring-offset-2 ring-[#2abcd4]">
                  <VolumeX className="w-5 h-5" />
                </div>
                <div>
                  <h5 className="font-bold text-[#0c264d] text-sm mb-0.5">
                    13. Unable to Play Quietly
                  </h5>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    Often unable to play or engage in leisure activities quietly
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 p-4 bg-[#f4f4f4]/60 rounded-xl border border-gray-200">
                <div className="w-10 h-10 rounded-lg bg-[#ffd166] text-[#2abcd4] flex items-center justify-center shrink-0 shadow-sm ring-2 ring-offset-2 ring-[#2abcd4]">
                  <Zap className="w-5 h-5" />
                </div>
                <div>
                  <h5 className="font-bold text-[#0c264d] text-sm mb-0.5">
                    14. "On the Go"
                  </h5>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    Is often "on the go," acting as if "driven by a motor"
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 p-4 bg-[#f4f4f4]/60 rounded-xl border border-gray-200">
                <div className="w-10 h-10 rounded-lg bg-[#2abcd4] text-[#ffd166] flex items-center justify-center shrink-0 shadow-sm ring-2 ring-offset-2 ring-[#ffd166]">
                  <MessageSquare className="w-5 h-5" />
                </div>
                <div>
                  <h5 className="font-bold text-[#0c264d] text-sm mb-0.5">
                    15. Talks Excessively
                  </h5>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    Often talks excessively
                  </p>
                </div>
              </div>
            </div>

            <h4 className="text-sm font-bold text-[#0c264d] uppercase tracking-wider mb-4 border-b border-gray-100 pb-2">
              Impulsivity (3 symptoms)
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              <div className="flex items-start gap-3.5 p-4 bg-[#f4f4f4]/60 rounded-xl border border-gray-200">
                <div className="w-10 h-10 rounded-lg bg-[#2abcd4] text-[#ffd166] flex items-center justify-center shrink-0 shadow-sm ring-2 ring-offset-2 ring-[#ffd166]">
                  <MessageCircle className="w-5 h-5" />
                </div>
                <div>
                  <h5 className="font-bold text-[#0c264d] text-sm mb-0.5">
                    16. Blurts Out Answers
                  </h5>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    Often blurts out an answer before a question has been completed (e.g., completes people's sentences, cannot wait for turn in conversation)
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 p-4 bg-[#f4f4f4]/60 rounded-xl border border-gray-200">
                <div className="w-10 h-10 rounded-lg bg-[#ffd166] text-[#2abcd4] flex items-center justify-center shrink-0 shadow-sm ring-2 ring-offset-2 ring-[#2abcd4]">
                  <Hourglass className="w-5 h-5" />
                </div>
                <div>
                  <h5 className="font-bold text-[#0c264d] text-sm mb-0.5">
                    17. Difficulty Waiting Turn
                  </h5>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    Often has difficulty waiting their turn (e.g., while waiting in line)
                  </p>
                </div>
              </div>

              <div className="md:col-span-2 flex items-start gap-3.5 p-4 bg-[#f4f4f4]/60 rounded-xl border border-gray-200">
                <div className="w-10 h-10 rounded-lg bg-[#ffd166] text-[#2abcd4] flex items-center justify-center shrink-0 shadow-sm ring-2 ring-offset-2 ring-[#2abcd4]">
                  <UserMinus className="w-5 h-5" />
                </div>
                <div>
                  <h5 className="font-bold text-[#0c264d] text-sm mb-0.5">
                    18. Interrupts or Intrudes
                  </h5>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    Often interrupts or intrudes on others (e.g., butts into conversations, games, or activities; may start using other people's things without asking or receiving permission)
                  </p>
                </div>
              </div>
            </div>
          </Accordion>

          {/* Bottom Callout — Crisp White Card with Bare Icon + 2-Color CSS Dots */}
          <div className="mt-6 flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border-2 border-[#ffd166] shadow-sm relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
            <ClipboardCheck className="w-7 h-7 text-[#2abcd4] shrink-0 mt-0.5 ml-2" />
            <div className="flex-1 space-y-3 pr-2">
              <h3 className="text-sm font-bold text-[#0c264d]">
                Important Note: Having some of these symptoms occasionally is normal. ADHD is diagnosed when:
              </h3>
              <div className="space-y-2">
                <div className="flex items-start gap-2.5">
                  <div className="w-2 h-2 rounded-full bg-[#2abcd4] mt-1.5 shrink-0"></div>
                  <span className="text-xs text-slate-700 leading-relaxed">
                    Symptoms are severe enough to interfere with daily life
                  </span>
                </div>
                <div className="flex items-start gap-2.5">
                  <div className="w-2 h-2 rounded-full bg-[#ffd166] mt-1.5 shrink-0"></div>
                  <span className="text-xs text-slate-700 leading-relaxed">
                    They occur consistently across different settings
                  </span>
                </div>
                <div className="flex items-start gap-2.5">
                  <div className="w-2 h-2 rounded-full bg-[#2abcd4] mt-1.5 shrink-0"></div>
                  <span className="text-xs text-slate-700 leading-relaxed">
                    They've been present since childhood (before age 12)
                  </span>
                </div>
                <div className="flex items-start gap-2.5">
                  <div className="w-2 h-2 rounded-full bg-[#ffd166] mt-1.5 shrink-0"></div>
                  <span className="text-xs text-slate-700 leading-relaxed">
                    They can't be better explained by another condition
                  </span>
                </div>
              </div>
              <p className="text-xs text-slate-700 leading-relaxed pt-1 border-t border-gray-100">
                <strong>Self-Assessment vs. Diagnosis:</strong> Online checklists and symptom lists can help you recognize patterns, but only a qualified healthcare professional can diagnose ADHD through comprehensive evaluation.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* BOTTOM BACK BUTTON */}
      <div className="mt-8 mb-12 flex justify-end w-full clear-both">
        <button
          onClick={() => setCurrentArticle?.('adhd')}
          className="bg-[#ffd166] hover:bg-[#0c264d] text-[#0c264d] hover:text-white font-normal py-3 px-6 rounded-lg transition-colors duration-200 flex items-center gap-2 whitespace-nowrap shrink-0 shadow-sm"
        >
          <span className="text-xl">←</span>
          All About ADHD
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
          <div
            className="text-xs space-y-3 text-slate-600 leading-relaxed"
            style={{ textIndent: 0 }}
          >
            <p>
              1. American Psychiatric Association. (2022). <i>Diagnostic and Statistical Manual of Mental Disorders</i> (5th ed., text rev.). Washington, DC: American Psychiatric Association.
            </p>
          </div>
        </div>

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
              National Institute of Mental Health. (2024). "Attention-Deficit/Hyperactivity Disorder." NIMH.
            </li>
            <li>
              Barkley, R. A. (2015). <i>Attention-Deficit Hyperactivity Disorder: A Handbook for Diagnosis and Treatment</i> (4th ed.). Guilford Press.
            </li>
          </ul>
        </div>
      </div>
    </article>
  );
}