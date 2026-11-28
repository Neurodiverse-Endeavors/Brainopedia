import {
  Clock,
  ShieldAlert,
  Globe,
  DollarSign,
  CreditCard,
  GraduationCap,
  Shuffle,
  Brain,
  UserMinus,
  BrainCircuit,
  AlertTriangle,
  Zap,
  Moon,
  Apple,
  UtensilsCrossed,
  Heart,
  MessageSquare,
  Users
} from 'lucide-react';
import { ImageWithFallback } from '../../../figma/ImageWithFallback';

interface ChallengesDisparitiesProps {
  setCurrentArticle?: (article: string) => void;
}

export function ChallengesDisparities({ setCurrentArticle }: ChallengesDisparitiesProps) {
  return (
    <article className="space-y-8 text-[#0c264d] font-spartan max-w-full w-full min-w-0 animate-in fade-in duration-300">
      
      {/* INTRO CARD (CYAN) */}
      <div className="bg-[#2abcd4]/20 border-2 border-[#2abcd4] p-6 rounded-xl shadow-sm">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">Diagnostic Challenges & Disparities</h2>

        <ImageWithFallback 
          src="/images/autism/autism-diagnosis-ChallDisptab-genderracial.webp" 
          alt="Side views representing diverse autistic individuals across gender and racial backgrounds"
          className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#2abcd4]"
        />

        <p className="text-sm text-slate-700 leading-relaxed text-center max-w-3xl mx-auto">
          Access to an accurate, timely autism diagnosis is not equally distributed. Historical diagnostic models, cultural norms, socioeconomic barriers, and language-heavy testing can delay or obscure recognition—especially for girls, women, people of color, and nonspeaking individuals.
        </p>
      </div>
      
      {/* ==========================================
          SECTION 1: GENDER DIFFERENCES & BIAS (NAVY - 3D LEFT-STRIPE MINI BOXES)
      ========================================== */}
      <div className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm">
        <h2 className="text-[#0c264d] font-bold mb-4 text-2xl text-center">Gender Differences & Bias</h2>
        
        <p className="text-sm text-slate-700 leading-relaxed text-center max-w-3xl mx-auto mb-6">
          Approximately 3–4 males are diagnosed for every 1 female, though researchers increasingly recognize this gap as a reflection of diagnostic bias rather than true prevalence differences.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup>
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-5xl mx-auto">
          <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="pl-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-1 border-b border-gray-100 pb-1">
                Camouflaging in Girls & Women
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                Girls and women often mask or camouflage autistic traits more effectively than boys, leading to missed or delayed diagnosis.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup> Sustained masking is exhausting and frequently contributes to burnout, anxiety, and depression.
              </p>
            </div>
          </div>

          <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
            <div className="pl-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-1 border-b border-gray-100 pb-1">
                Later Diagnosis in Females
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                Women are often diagnosed significantly later than men—frequently not until adulthood—after first being misdiagnosed with anxiety, depression, eating disorders, or personality disorders.
              </p>
            </div>
          </div>

          <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden md:col-span-2">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#576d8e]"></div>
            <div className="pl-2 space-y-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-1 border-b border-gray-100 pb-1">
                Different Presentation
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                Autistic girls and women may experience more subtle social exhaustion despite maintaining friendships, develop superficial social scripts through observation and mimicry, and hold deep interests that appear socially conventional (such as animals, books, or pop culture).
              </p>
              <p className="text-xs text-slate-700 leading-relaxed">
                They also tend to show more internalizing experiences (such as anxiety or perfectionism) and less visibly obvious stimming compared to traditional male-centered diagnostic stereotypes.
              </p>
            </div>
          </div>
        </div>
      </div>
        
      {/* ==========================================
          SECTION 2: RACIAL & ETHNIC DISPARITIES (YELLOW - DOUBLE-RING NAVY BADGES)
      ========================================== */}
      <div className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm">
        <h2 className="text-[#0c264d] font-bold mb-4 text-2xl text-center">Racial & Ethnic Disparities</h2>
        
        <p className="text-sm text-slate-700 leading-relaxed text-center max-w-3xl mx-auto mb-6">
          Significant inequities persist in autism identification, referral timelines, and access to culturally responsive evaluations.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-5xl mx-auto">
          <div className="bg-white p-5 rounded-xl shadow-sm border border-[#ffd166]/60 flex flex-col items-center text-center">
            <div className="w-10 h-10 rounded-full bg-[#0c264d] text-[#ffd166] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0c264d] mb-4">
              <Clock className="w-5 h-5" />
            </div>
            <h3 className="text-[#0c264d] font-bold text-sm mb-2">Later Diagnosis for Minority Children</h3>
            <p className="text-xs text-slate-700 leading-relaxed">
              Black and Hispanic children have historically been diagnosed on average 1–3 years later than white children, delaying access to early intervention during critical developmental periods.
            </p>
          </div>

          <div className="bg-white p-5 rounded-xl shadow-sm border border-[#ffd166]/60 flex flex-col items-center text-center">
            <div className="w-10 h-10 rounded-full bg-[#0c264d] text-[#ffd166] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0c264d] mb-4">
              <Shuffle className="w-5 h-5" />
            </div>
            <h3 className="text-[#0c264d] font-bold text-sm mb-2">Underdiagnosis & Misdiagnosis</h3>
            <p className="text-xs text-slate-700 leading-relaxed">
              Children of color are more likely to be misdiagnosed with conduct disorder, ODD, or ADHD when autism is the underlying neurotype, or to go undiagnosed altogether.
            </p>
          </div>

          <div className="bg-white p-5 rounded-xl shadow-sm border border-[#ffd166]/60 flex flex-col items-center text-center">
            <div className="w-10 h-10 rounded-full bg-[#0c264d] text-[#ffd166] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0c264d] mb-4">
              <ShieldAlert className="w-5 h-5" />
            </div>
            <h3 className="text-[#0c264d] font-bold text-sm mb-2">Systemic Access Barriers</h3>
            <p className="text-xs text-slate-700 leading-relaxed">
              Limited specialist availability in underserved communities, language barriers during intake, historical healthcare mistrust, and insurance hurdles all restrict equitable access.
            </p>
          </div>

          <div className="bg-white p-5 rounded-xl shadow-sm border border-[#ffd166]/60 flex flex-col items-center text-center">
            <div className="w-10 h-10 rounded-full bg-[#0c264d] text-[#ffd166] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0c264d] mb-4">
              <Globe className="w-5 h-5" />
            </div>
            <h3 className="text-[#0c264d] font-bold text-sm mb-2">Cultural Interpretation</h3>
            <p className="text-xs text-slate-700 leading-relaxed">
              Norms around eye contact, emotional expression, and social hierarchy vary across cultures. Clinicians must practice cultural humility to avoid misinterpreting normative behaviors.
            </p>
          </div>
        </div>
      </div>

      {/* ==========================================
          SECTION 3: SOCIOECONOMIC FACTORS (CYAN - STACKED LUCIDE ICONS)
      ========================================== */}
      <div className="bg-[#2abcd4]/20 border-2 border-[#2abcd4] rounded-xl p-6 shadow-sm">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">Socioeconomic Factors</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-5xl mx-auto">
          <div className="bg-white p-5 rounded-xl shadow-sm border border-[#2abcd4]/40 flex flex-col items-center text-center">
            <UserMinus className="w-7 h-7 text-[#0A9DC4] mb-3" />
            <h3 className="text-[#0c264d] font-bold text-sm mb-2">Access to Specialists</h3>
            <p className="text-xs text-slate-700 leading-relaxed">
              Lower-income families often face steep barriers to specialist evaluations. Private assessments can cost $2,000–$5,000+, while public clinics frequently have long waitlists.
            </p>
          </div>

          <div className="bg-white p-5 rounded-xl shadow-sm border border-[#2abcd4]/40 flex flex-col items-center text-center">
            <CreditCard className="w-7 h-7 text-[#0A9DC4] mb-3" />
            <h3 className="text-[#0c264d] font-bold text-sm mb-2">Insurance Barriers</h3>
            <p className="text-xs text-slate-700 leading-relaxed">
              Not all insurance plans cover comprehensive autism evaluations, Medicaid coverage varies by state, and families may need to travel long distances for in-network providers.
            </p>
          </div>

          <div className="bg-white p-5 rounded-xl shadow-sm border border-[#2abcd4]/40 flex flex-col items-center text-center">
            <GraduationCap className="w-7 h-7 text-[#0A9DC4] mb-3" />
            <h3 className="text-[#0c264d] font-bold text-sm mb-2">Educational Advocacy</h3>
            <p className="text-xs text-slate-700 leading-relaxed">
              Under-resourced schools may be less likely to identify autism or refer for evaluation, and families unfamiliar with special education rights face steeper advocacy hurdles.
            </p>
          </div>
        </div>
      </div>

      {/* ==========================================
          SECTION 4: MISDIAGNOSIS & MISSED DIAGNOSIS (NAVY - 3D MINI BOXES)
      ========================================== */}
      <div className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">Misdiagnosis & Missed Diagnosis</h2>
        
        <h3 className="text-[#0c264d] font-bold text-base mb-3 text-center">Common Misdiagnoses</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 max-w-5xl mx-auto mb-8">
          <div className="bg-white p-3.5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="pl-2">
              <h4 className="text-[#0c264d] font-bold text-xs">ADHD</h4>
              <p className="text-xs text-slate-600 mt-0.5">Inattention or hyperactivity</p>
            </div>
          </div>

          <div className="bg-white p-3.5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
            <div className="pl-2">
              <h4 className="text-[#0c264d] font-bold text-xs">Anxiety Disorders</h4>
              <p className="text-xs text-slate-600 mt-0.5">Social or generalized distress</p>
            </div>
          </div>

          <div className="bg-white p-3.5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#576d8e]"></div>
            <div className="pl-2">
              <h4 className="text-[#0c264d] font-bold text-xs">OCD</h4>
              <p className="text-xs text-slate-600 mt-0.5">Routines or repetitive behaviors</p>
            </div>
          </div>

          <div className="bg-white p-3.5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="pl-2">
              <h4 className="text-[#0c264d] font-bold text-xs">Selective Mutism</h4>
              <p className="text-xs text-slate-600 mt-0.5">Situational speech shutdowns</p>
            </div>
          </div>

          <div className="bg-white p-3.5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
            <div className="pl-2">
              <h4 className="text-[#0c264d] font-bold text-xs">ODD</h4>
              <p className="text-xs text-slate-600 mt-0.5">Sensory or demand-driven meltdowns</p>
            </div>
          </div>

          <div className="bg-white p-3.5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#576d8e]"></div>
            <div className="pl-2">
              <h4 className="text-[#0c264d] font-bold text-xs">Personality Disorders</h4>
              <p className="text-xs text-slate-600 mt-0.5">Common misdiagnosis in adults</p>
            </div>
          </div>

          <div className="bg-white p-3.5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="pl-2">
              <h4 className="text-[#0c264d] font-bold text-xs">Schizophrenia</h4>
              <p className="text-xs text-slate-600 mt-0.5">Misread communication in adults</p>
            </div>
          </div>

          <div className="bg-white p-3.5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
            <div className="pl-2">
              <h4 className="text-[#0c264d] font-bold text-xs">Language Disorders</h4>
              <p className="text-xs text-slate-600 mt-0.5">Isolated speech/language focus</p>
            </div>
          </div>
        </div>

        <h3 className="text-[#0c264d] font-bold text-base mb-3 text-center">Why Diagnosis Is Missed</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-5xl mx-auto">
          <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="pl-2">
              <h4 className="text-[#0c264d] font-bold text-sm mb-1 border-b border-gray-100 pb-1">Masking & Camouflaging</h4>
              <p className="text-xs text-slate-700 leading-relaxed">Learned strategies used to hide autistic traits in public or clinical settings.</p>
            </div>
          </div>

          <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
            <div className="pl-2">
              <h4 className="text-[#0c264d] font-bold text-sm mb-1 border-b border-gray-100 pb-1">Verbal & Academic Strengths</h4>
              <p className="text-xs text-slate-700 leading-relaxed">Strong cognitive or verbal skills that temporarily compensate for social and sensory demands.</p>
            </div>
          </div>

          <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#576d8e]"></div>
            <div className="pl-2">
              <h4 className="text-[#0c264d] font-bold text-sm mb-1 border-b border-gray-100 pb-1">Co-occurring Conditions</h4>
              <p className="text-xs text-slate-700 leading-relaxed">Other diagnoses such as anxiety or ADHD drawing clinical focus away from underlying autism.</p>
            </div>
          </div>

          <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="pl-2">
              <h4 className="text-[#0c264d] font-bold text-sm mb-1 border-b border-gray-100 pb-1">Limited Clinician Training</h4>
              <p className="text-xs text-slate-700 leading-relaxed">Gaps in recognizing autism in adults, women, and people of color.</p>
            </div>
          </div>

          <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden sm:col-span-2 lg:col-span-2">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
            <div className="pl-2">
              <h4 className="text-[#0c264d] font-bold text-sm mb-1 border-b border-gray-100 pb-1">Atypical Presentation</h4>
              <p className="text-xs text-slate-700 leading-relaxed">Profiles that do not match narrow, stereotypical media portrayals of what autism "looks like."</p>
            </div>
          </div>
        </div>
      </div>

      {/* ==========================================
          SECTION 5: DIFFERENTIAL DIAGNOSIS (CYAN - STACKED LUCIDE ICONS)
      ========================================== */}
      <div className="bg-[#2abcd4]/20 border-2 border-[#2abcd4] rounded-xl p-6 shadow-sm">
        <h2 className="text-[#0c264d] font-bold mb-4 text-2xl text-center">Differential Diagnosis: Conditions to Consider</h2>
        <p className="text-sm text-slate-700 leading-relaxed text-center max-w-3xl mx-auto mb-6">
          Several conditions share overlapping features with autism and are carefully evaluated alongside it during clinical assessment.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 max-w-5xl mx-auto">
          <div className="bg-white p-5 rounded-xl shadow-sm border border-[#2abcd4]/40 flex flex-col items-center text-center">
            <Brain className="w-7 h-7 text-[#0A9DC4] mb-3" />
            <h3 className="text-[#0c264d] font-bold text-sm mb-2">Intellectual Disability</h3>
            <p className="text-xs text-slate-700 leading-relaxed">
              Can co-occur; clinicians distinguish social-communication differences beyond overall cognitive level and use nonverbal testing when needed so communication style is not mistaken for cognitive limitation.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup>
            </p>
          </div>

          <div className="bg-white p-5 rounded-xl shadow-sm border border-[#2abcd4]/40 flex flex-col items-center text-center">
            <MessageSquare className="w-7 h-7 text-[#0A9DC4] mb-3" />
            <h3 className="text-[#0c264d] font-bold text-sm mb-2">Language Disorders</h3>
            <p className="text-xs text-slate-700 leading-relaxed">
              Specific expressive or receptive language differences without broader autistic social or sensory traits.
            </p>
          </div>

          <div className="bg-white p-5 rounded-xl shadow-sm border border-[#2abcd4]/40 flex flex-col items-center text-center">
            <Users className="w-7 h-7 text-[#0A9DC4] mb-3" />
            <h3 className="text-[#0c264d] font-bold text-sm mb-2">Social Communication Disorder</h3>
            <p className="text-xs text-slate-700 leading-relaxed">
              Pragmatic social-communication differences without focused interests or repetitive behaviors.
            </p>
          </div>

          <div className="bg-white p-5 rounded-xl shadow-sm border border-[#2abcd4]/40 flex flex-col items-center text-center">
            <BrainCircuit className="w-7 h-7 text-[#0A9DC4] mb-3" />
            <h3 className="text-[#0c264d] font-bold text-sm mb-2">ADHD</h3>
            <p className="text-xs text-slate-700 leading-relaxed">
              Attention shifts and executive function differences that may resemble social disengagement.
            </p>
          </div>

          <div className="bg-white p-5 rounded-xl shadow-sm border border-[#2abcd4]/40 flex flex-col items-center text-center">
            <AlertTriangle className="w-7 h-7 text-[#0A9DC4] mb-3" />
            <h3 className="text-[#0c264d] font-bold text-sm mb-2">Anxiety Disorders</h3>
            <p className="text-xs text-slate-700 leading-relaxed">
              Social avoidance driven by fear of judgment versus lifelong autistic social-communication differences.
            </p>
          </div>

          <div className="bg-white p-5 rounded-xl shadow-sm border border-[#2abcd4]/40 flex flex-col items-center text-center">
            <Heart className="w-7 h-7 text-[#0A9DC4] mb-3" />
            <h3 className="text-[#0c264d] font-bold text-sm mb-2">Attachment Disorders</h3>
            <p className="text-xs text-slate-700 leading-relaxed">
              Distinguished from lifelong neurodevelopmental social and sensory patterns.
            </p>
          </div>
        </div>
      </div>

      {/* ==========================================
          SECTION 6: COMMON CO-OCCURRING CONDITIONS (YELLOW - DOUBLE-RING NAVY BADGES)
      ========================================== */}
      <div className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm">
        <h2 className="text-[#0c264d] font-bold mb-4 text-2xl text-center">Common Co-occurring Conditions</h2>
        <p className="text-sm text-slate-700 leading-relaxed text-center max-w-3xl mx-auto mb-6">
          Many autistic individuals have additional co-occurring neurodevelopmental or health profiles that benefit from integrated support.
        </p>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-5xl mx-auto">
          <div className="bg-white p-5 rounded-xl shadow-sm border border-[#ffd166]/60 flex flex-col items-center text-center">
            <div className="w-10 h-10 rounded-full bg-[#0c264d] text-[#ffd166] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0c264d] mb-4">
              <BrainCircuit className="w-5 h-5" />
            </div>
            <h3 className="text-[#0c264d] font-bold text-sm mb-1">ADHD</h3>
            <p className="text-xs text-slate-700 leading-relaxed">30–60% co-occurrence</p>
          </div>

          <div className="bg-white p-5 rounded-xl shadow-sm border border-[#ffd166]/60 flex flex-col items-center text-center">
            <div className="w-10 h-10 rounded-full bg-[#0c264d] text-[#ffd166] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0c264d] mb-4">
              <AlertTriangle className="w-5 h-5" />
            </div>
            <h3 className="text-[#0c264d] font-bold text-sm mb-1">Anxiety Disorders</h3>
            <p className="text-xs text-slate-700 leading-relaxed">Up to 40%</p>
          </div>

          <div className="bg-white p-5 rounded-xl shadow-sm border border-[#ffd166]/60 flex flex-col items-center text-center">
            <div className="w-10 h-10 rounded-full bg-[#0c264d] text-[#ffd166] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0c264d] mb-4">
              <Heart className="w-5 h-5" />
            </div>
            <h3 className="text-[#0c264d] font-bold text-sm mb-1">Depression</h3>
            <p className="text-xs text-slate-700 leading-relaxed">Common in adolescents and adults</p>
          </div>

          <div className="bg-white p-5 rounded-xl shadow-sm border border-[#ffd166]/60 flex flex-col items-center text-center">
            <div className="w-10 h-10 rounded-full bg-[#0c264d] text-[#ffd166] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0c264d] mb-4">
              <Zap className="w-5 h-5" />
            </div>
            <h3 className="text-[#0c264d] font-bold text-sm mb-1">Epilepsy</h3>
            <p className="text-xs text-slate-700 leading-relaxed">20–30%</p>
          </div>

          <div className="bg-white p-5 rounded-xl shadow-sm border border-[#ffd166]/60 flex flex-col items-center text-center">
            <div className="w-10 h-10 rounded-full bg-[#0c264d] text-[#ffd166] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0c264d] mb-4">
              <Moon className="w-5 h-5" />
            </div>
            <h3 className="text-[#0c264d] font-bold text-sm mb-1">Sleep Disorders</h3>
            <p className="text-xs text-slate-700 leading-relaxed">50–80%</p>
          </div>

          <div className="bg-white p-5 rounded-xl shadow-sm border border-[#ffd166]/60 flex flex-col items-center text-center">
            <div className="w-10 h-10 rounded-full bg-[#0c264d] text-[#ffd166] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0c264d] mb-4">
              <Apple className="w-5 h-5" />
            </div>
            <h3 className="text-[#0c264d] font-bold text-sm mb-1">GI Issues</h3>
            <p className="text-xs text-slate-700 leading-relaxed">Common (constipation, reflux)</p>
          </div>

          <div className="bg-white p-5 rounded-xl shadow-sm border border-[#ffd166]/60 flex flex-col items-center text-center">
            <div className="w-10 h-10 rounded-full bg-[#0c264d] text-[#ffd166] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0c264d] mb-4">
              <UtensilsCrossed className="w-5 h-5" />
            </div>
            <h3 className="text-[#0c264d] font-bold text-sm mb-1">Eating Disorders</h3>
            <p className="text-xs text-slate-700 leading-relaxed">Higher rates in autistic females</p>
          </div>

          <div className="bg-white p-5 rounded-xl shadow-sm border border-[#ffd166]/60 flex flex-col items-center text-center sm:col-span-2 lg:col-span-4">
            <div className="w-10 h-10 rounded-full bg-[#0c264d] text-[#ffd166] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0c264d] mb-4">
              <Brain className="w-5 h-5" />
            </div>
            <h3 className="text-[#0c264d] font-bold text-sm mb-1">Intellectual Disability</h3>
            <p className="text-xs text-slate-700 leading-relaxed max-w-2xl">
              Estimated at ~30–38% (37.9% in U.S. CDC surveillance; ~30–33% globally), though this figure remains actively debated because language-heavy IQ tests can underestimate nonspeaking autistic individuals.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3–5</sup>
            </p>
          </div>
        </div>
      </div>

      {/* WHY THIS MATTERS */}
      <div className="bg-[#ffd166]/30 border-l-4 border-[#0c264d] p-5 rounded-r-xl shadow-sm">
        <p className="text-sm text-[#0c264d] leading-relaxed">
          <strong>Why This Matters:</strong> Diagnostic disparities mean that many autistic people—particularly girls, women, people of color, and those without intellectual disability—are missed or diagnosed late, while nonspeaking individuals risk having their cognitive abilities underestimated. Better clinician training, culturally responsive tools, and accessible nonverbal testing help ensure every autistic person receives respectful, accurate support.
        </p>
      </div>

      {/* --- BOTTOM BACK BUTTON --- */}
      <div className="mt-8 mb-12 flex justify-end w-full">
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
          <div className="text-xs space-y-3 text-slate-600 leading-relaxed break-words" style={{ textIndent: 0 }}>
            <p>1. Loomes, R., et al. (2017). What Is the Male-to-Female Ratio in Autism Spectrum Disorder? A Systematic Review and Meta-Analysis. <i>Journal of the American Academy of Child & Adolescent Psychiatry</i>.</p>
            <p>2. Hull, L., et al. (2017). Putting on my best normal: Social camouflaging in adults with autism spectrum conditions. <i>Journal of Autism and Developmental Disorders</i>.</p>
            <p>3. Dawson, M., Soulières, I., Gernsbacher, M. A., & Mottron, L. (2007). The level and nature of autistic intelligence. <i>Psychological Science</i>.</p>
            <p>4. Maenner, M. J., et al. (2023). Prevalence and characteristics of autism spectrum disorder among children aged 8 years — Autism and Developmental Disabilities Monitoring Network, 11 sites, United States, 2020. <i>MMWR Surveillance Summaries</i>.</p>
            <p>5. Zeidan, J., et al. (2022). Global prevalence of autism: A systematic review update. <i>Autism Research</i>.</p>
          </div>
        </div>
        
        {/* BACKGROUND SOURCES: CYAN */}
        <div>
          <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
            Background Sources
          </h4>
          <ul className="list-none text-xs space-y-3 text-slate-600 leading-relaxed p-0 m-0 break-words" style={{ textIndent: 0 }}>
            <li>Lai, M. C., Lombardo, M. V., & Baron-Cohen, S. (2014). Autism. <i>The Lancet</i>.</li>
            <li>Lord, C., Elsabbagh, M., Baird, G., & Veenstra-Vanderweele, J. (2018). Autism spectrum disorder. <i>The Lancet</i>.</li>
          </ul>
        </div>
      </div>
    </article>
  );
}