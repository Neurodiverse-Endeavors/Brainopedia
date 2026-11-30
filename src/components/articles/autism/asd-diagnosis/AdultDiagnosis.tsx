import {
  UserCheck,
  MessageSquare,
  EyeOff,
  ArrowDown,
  ClipboardList,
  Compass,
  Users,
  History,
  ShieldAlert,
  CreditCard,
  Stethoscope,
} from 'lucide-react';
import { ImageWithFallback } from '../../../figma/ImageWithFallback';

interface AdultDiagnosisProps {
  setCurrentArticle?: (article: string) => void;
}

export function AdultDiagnosis({ setCurrentArticle }: AdultDiagnosisProps) {
  return (
    <article className="space-y-6 text-[#0c264d] font-spartan max-w-full w-full min-w-0 animate-in fade-in duration-300">
      {/* ── SECTION 1: OVERVIEW & 3 CORE PILLARS (Cyan Card + Multi-Color Rounded Squares) ── */}
      <div className="bg-[#2abcd4]/20 border-2 border-[#2abcd4] rounded-xl p-6 shadow-sm">
<div className="text-center max-w-3xl mx-auto mb-8">
          <span className="inline-block px-3 py-1 rounded-full bg-[#0c264d] text-[#ffd166] text-xs uppercase tracking-wider mb-3">
            Lifespan Evaluation
          </span>
          <h2 className="text-[#0c264d] font-bold mb-6 text-2xl">
            Adult Diagnostic Process
          </h2>

          <ImageWithFallback
            src="/images/autism/autism-diagnosis-adult-process-1.webp"
            alt="Adult autism diagnostic evaluation combining lived experience and clinical dialogue"
            className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#2abcd4]"
          />

          <p className="text-sm text-slate-700 leading-relaxed mb-3">
            While the foundational criteria for autism (∞) remain consistent across the lifespan, the assessment tools and clinical methods used with adults differ meaningfully from early-childhood evaluations.
          </p>
          <p className="text-sm text-slate-700 leading-relaxed">
            Adult evaluations center on lived-experience self-reporting, collaborative clinical interviews, and recognizing adaptive strategies like social camouflaging (&ldquo;masking&rdquo;) built over years of navigating neurotypical expectations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-5xl mx-auto">
          {/* Pillar 1: Navy Square */}
          <div className="bg-white p-5 rounded-xl shadow-sm border-t-4 border-[#0c264d] flex flex-col items-center text-center">
            <div className="w-10 h-10 rounded-lg bg-[#0c264d] text-[#ffd166] flex items-center justify-center shrink-0 shadow-sm mb-3">
              <UserCheck className="w-5 h-5" />
            </div>
            <h3 className="text-[#0c264d] font-bold text-sm mb-1">
              First-Person Insight
            </h3>
            <p className="text-xs text-slate-700 leading-relaxed">
              Honors internal sensory, cognitive, and emotional experiences that external childhood checklists often miss.
            </p>
          </div>

          {/* Pillar 2: Canva Slate Square */}
          <div className="bg-white p-5 rounded-xl shadow-sm border-t-4 border-[#576d8e] flex flex-col items-center text-center">
            <div className="w-10 h-10 rounded-lg bg-[#576d8e] text-white flex items-center justify-center shrink-0 shadow-sm mb-3">
              <MessageSquare className="w-5 h-5" />
            </div>
            <h3 className="text-[#0c264d] font-bold text-sm mb-1">
              Collaborative Dialogue
            </h3>
            <p className="text-xs text-slate-700 leading-relaxed">
              Connects early developmental patterns with adult work, relationships, energy management, and daily routines.
            </p>
          </div>

          {/* Pillar 3: Soft Cyan Square */}
          <div className="bg-white p-5 rounded-xl shadow-sm border-t-4 border-[#0A9DC4] flex flex-col items-center text-center">
            <div className="w-10 h-10 rounded-lg bg-[#e0f2fe] text-[#0A9DC4] flex items-center justify-center shrink-0 shadow-sm border border-[#bae6fd] mb-3">
              <EyeOff className="w-5 h-5" />
            </div>
            <h3 className="text-[#0c264d] font-bold text-sm mb-1">
              Unpacking Masking
            </h3>
            <p className="text-xs text-slate-700 leading-relaxed">
              Identifies lifelong compensation habits that can conceal autistic (∞) traits during brief clinical visits.
            </p>
          </div>
        </div>
      </div>

      {/* ── FLOW CONNECTOR 1 ── */}
      <div className="flex flex-col items-center">
        <div className="w-0.5 h-4 bg-[#0c264d]/30" />
        <div className="flex items-center gap-2 bg-[#0c264d] text-[#ffd166] rounded-full px-4 py-1 text-xs shadow-sm">
          <ArrowDown className="w-3.5 h-3.5" />
          Stage 1: Baseline Trait Mapping
        </div>
        <div className="w-0.5 h-4 bg-[#0c264d]/30" />
      </div>

      {/* ── SECTION 2: STANDARD SELF-REPORT MEASURES (Navy Card + 3D Accent Borders, Zero Inner Icons/Dots) ── */}
      <div className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl shadow-sm overflow-hidden">
        <div className="bg-[#0c264d] px-6 py-4 flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-[#ffd166]/20 border border-[#ffd166] text-[#ffd166] flex items-center justify-center shrink-0 shadow-sm">
            <ClipboardList className="w-6 h-6" />
          </div>
          <div>
            <h2 className="font-bold text-xl text-white">
              Standard Self-Report Measures
            </h2>
            <p className="text-xs text-white/80">
              Structured Questionnaires &amp; Trait Inventories
            </p>
          </div>
        </div>

        <div className="p-6">
          <p className="text-sm text-slate-700 leading-relaxed mb-6 text-center max-w-3xl mx-auto">
            Before a formal clinical interview, evaluators commonly use standardized self-report questionnaires to establish a clear baseline of autistic (∞) traits, sensory patterns, and camouflaging strategies.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-5xl mx-auto">
            {/* 3D Card 1: Navy Stripe */}
            <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden flex flex-col">
              <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
              <div className="pl-2 flex-1 flex flex-col">
                <span className="inline-block self-start text-[10px] uppercase tracking-wider px-2 py-0.5 rounded bg-[#f4f4f4] text-[#576d8e] mb-2">
                  80 Items &bull; Lifespan Scope
                </span>
                <h3 className="text-[#0c264d] font-bold text-base mb-0.5">
                  RAADS-R<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup>
                </h3>
                <p className="text-xs text-[#576d8e] mb-3 border-b border-gray-100 pb-2">
                  Ritvo Autism Asperger Diagnostic Scale-Revised
                </p>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Developed specifically for adults, this inventory explores social relatedness, sensory-motor experiences, focused interests, and language—allowing respondents to note whether a trait appeared in childhood, adulthood, or both.
                </p>
              </div>
            </div>

            {/* 3D Card 2: Gold Stripe */}
            <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden flex flex-col">
              <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
              <div className="pl-2 flex-1 flex flex-col">
                <span className="inline-block self-start text-[10px] uppercase tracking-wider px-2 py-0.5 rounded bg-[#f4f4f4] text-[#576d8e] mb-2">
                  50 Items &bull; Plus AQ-10 Screener
                </span>
                <h3 className="text-[#0c264d] font-bold text-base mb-0.5">
                  AQ<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup>
                </h3>
                <p className="text-xs text-[#576d8e] mb-3 border-b border-gray-100 pb-2">
                  Autism-Spectrum Quotient
                </p>
                <p className="text-xs text-slate-700 leading-relaxed">
                  A widely used 50-question survey mapping traits across five cognitive, attentional, and social domains. General practitioners also frequently use the concise 10-item version (AQ-10) to guide specialist referrals.
                </p>
              </div>
            </div>

            {/* 3D Card 3: Cyan Stripe */}
            <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden flex flex-col">
              <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]"></div>
              <div className="pl-2 flex-1 flex flex-col">
                <span className="inline-block self-start text-[10px] uppercase tracking-wider px-2 py-0.5 rounded bg-[#f4f4f4] text-[#576d8e] mb-2">
                  25 Items &bull; Masking Focus
                </span>
                <h3 className="text-[#0c264d] font-bold text-base mb-0.5">
                  CAT-Q<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup>
                </h3>
                <p className="text-xs text-[#576d8e] mb-3 border-b border-gray-100 pb-2">
                  Camouflaging Autistic Traits Questionnaire
                </p>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Vital in adult evaluations, this questionnaire measures compensation, masking, and assimilation strategies that frequently obscure autistic (∞) traits on conventional observation-only assessments.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── FLOW CONNECTOR 2 ── */}
      <div className="flex flex-col items-center">
        <div className="w-0.5 h-4 bg-[#576d8e]/40" />
        <div className="flex items-center gap-2 bg-[#576d8e] text-white rounded-full px-4 py-1 text-xs shadow-sm">
          <ArrowDown className="w-3.5 h-3.5" />
          Stage 2: In-Depth Clinical Synthesis
        </div>
        <div className="w-0.5 h-4 bg-[#576d8e]/40" />
      </div>

      {/* ── SECTION 3: CLINICAL INTERVIEWS & OBSERVATION (Yellow Card + Double-Ring Side-Badge Cards + CSS Diamonds) ── */}
      <div className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl shadow-sm overflow-hidden">
        <div className="bg-[#ffd166] px-6 py-4 flex items-center gap-4 border-b border-[#0c264d]/10">
          <div className="w-12 h-12 rounded-full bg-[#0c264d] text-[#ffd166] flex items-center justify-center shrink-0 shadow-sm">
            <MessageSquare className="w-6 h-6" />
          </div>
          <div>
            <h2 className="font-bold text-xl text-[#0c264d]">
              Clinical Interviews &amp; Observation
            </h2>
            <p className="text-xs text-[#0c264d]/80">
              Strengths-Informed Conversation &amp; Developmental History
            </p>
          </div>
        </div>

        <div className="p-6 space-y-6">
          <p className="text-sm text-slate-700 leading-relaxed text-center max-w-3xl mx-auto">
            No single questionnaire is diagnostic on its own. The cornerstone of an accurate adult autism (∞) evaluation is a rich clinical conversation synthesizing self-report insights, developmental history, and authentic everyday functioning.
          </p>

          <div className="space-y-4 max-w-4xl mx-auto">
            {/* Feature 1: Navy / Cyan Double Ring */}
            <div className="flex flex-col sm:flex-row items-start gap-5 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
              <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
              <div className="w-14 h-14 rounded-full bg-[#0c264d] text-[#ffd166] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#2abcd4]">
                <Compass className="w-7 h-7" />
              </div>
              <div className="pr-2">
                <h3 className="text-[#0c264d] font-bold text-base mb-1">
                  MIGDAS-2<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">4</sup>
                </h3>
                <p className="text-xs text-slate-700 leading-relaxed">
                  The Monteiro Interview Guidelines for Diagnosing the Autism Spectrum, Second Edition, structures a sensory-affirming, conversational interview centered on an adult&rsquo;s strengths, passionate interests, communication style, and sensory preferences.
                </p>
              </div>
            </div>

            {/* Feature 2: Canva Slate / Gold Double Ring */}
            <div className="flex flex-col sm:flex-row items-start gap-5 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
              <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#576d8e]"></div>
              <div className="w-14 h-14 rounded-full bg-[#576d8e] text-white flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166]">
                <Users className="w-7 h-7" />
              </div>
              <div className="pr-2">
                <h3 className="text-[#0c264d] font-bold text-base mb-1">
                  ADOS-2 (Module 4)<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">5</sup>
                </h3>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Module 4 of the Autism Diagnostic Observation Schedule, Second Edition, is designed specifically for verbally fluent adolescents and adults. Clinicians explore topics like relationships, emotions, daily work, and future goals to observe natural communication patterns.
                </p>
              </div>
            </div>

            {/* Feature 3: Dark Cyan / Navy Double Ring */}
            <div className="flex flex-col sm:flex-row items-start gap-5 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
              <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
              <div className="w-14 h-14 rounded-full bg-[#0A9DC4] text-white flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0c264d]">
                <History className="w-7 h-7" />
              </div>
              <div className="pr-2">
                <h3 className="text-[#0c264d] font-bold text-base mb-1">
                  ADI-R (Autism Diagnostic Interview-Revised)<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">6</sup>
                </h3>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Originally created as a caregiver interview, this comprehensive developmental history tool can supplement adult evaluations when parents, older relatives, or childhood school records are available—though lack of caregiver availability does not preclude diagnosis.
                </p>
              </div>
            </div>
          </div>

          {/* Synthesis Strip with Multi-Colored CSS Diamonds */}
          <div className="bg-white p-5 rounded-xl border border-[#ffd166] shadow-sm max-w-4xl mx-auto">
            <h3 className="text-[#0c264d] font-bold text-sm text-center mb-4 border-b border-gray-100 pb-2">
              What a Comprehensive Adult Formulation Integrates
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="flex items-start gap-3">
                <div className="w-2.5 h-2.5 rotate-45 bg-[#0c264d] mt-1.5 shrink-0"></div>
                <div>
                  <h4 className="text-[#0c264d] font-bold text-xs mb-0.5">Early &amp; Current Patterns</h4>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    Tracing sensory and social threads from childhood into adult contexts.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-2.5 h-2.5 rotate-45 bg-[#ffd166] mt-1.5 shrink-0"></div>
                <div>
                  <h4 className="text-[#0c264d] font-bold text-xs mb-0.5">Energy &amp; Masking Cost</h4>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    Weighing the cognitive effort spent compensating in daily settings.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-2.5 h-2.5 rotate-45 bg-[#2abcd4] mt-1.5 shrink-0"></div>
                <div>
                  <h4 className="text-[#0c264d] font-bold text-xs mb-0.5">Differential Clarity</h4>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    Distinguishing autism (∞) from or alongside ADHD, anxiety, and burnout.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── SECTION 4: DIAGNOSTIC BARRIERS FOR ADULTS (Accessible Maroon/Pink Card) ── */}
      <div className="bg-[#fdf2f8] border-2 border-[#be185d] rounded-xl p-6 shadow-sm mt-8">
        <div className="flex items-center justify-center gap-3 mb-3">
          <div className="w-10 h-10 rounded-full bg-white border border-[#be185d] text-[#be185d] flex items-center justify-center shrink-0 shadow-sm">
            <ShieldAlert className="w-5 h-5" />
          </div>
          <h2 className="text-[#831843] font-bold text-2xl">
            Diagnostic Barriers for Adults
          </h2>
        </div>

        <p className="text-sm text-[#831843] leading-relaxed mb-6 text-center max-w-3xl mx-auto">
          Even with clear self-recognition, structural healthcare gaps often make obtaining a formal adult evaluation challenging:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-4xl mx-auto">
          <div className="bg-white p-5 rounded-xl border-l-4 border-[#be185d] shadow-sm flex items-start gap-4">
            <CreditCard className="w-6 h-6 text-[#be185d] shrink-0 mt-0.5" />
            <div>
              <h3 className="text-[#831843] font-bold text-sm mb-1">
                High Cost &amp; Insurance Gaps
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                Many adult assessments are excluded from standard health insurance coverage or face multi-month waitlists, and out-of-pocket fees for a full neuropsychological evaluation frequently range from $1,500 to $4,000+.
              </p>
            </div>
          </div>

          <div className="bg-white p-5 rounded-xl border-l-4 border-[#be185d] shadow-sm flex items-start gap-4">
            <Stethoscope className="w-6 h-6 text-[#be185d] shrink-0 mt-0.5" />
            <div>
              <h3 className="text-[#831843] font-bold text-sm mb-1">
                Clinical Bias &amp; Misdiagnosis
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                Because clinical training has historically focused on young boys, autistic (∞) adults—especially women, gender-diverse people, and high-masking individuals—are frequently misdiagnosed with anxiety, mood, or personality disorders before their autism (∞) is accurately recognized.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">7</sup>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ── BOTTOM BACK BUTTON ── */}
      <div className="mt-8 mb-12 flex justify-end w-full">
        <button
          onClick={() => setCurrentArticle?.('autism')}
          className="bg-[#ffd166] hover:bg-[#0c264d] text-[#0c264d] hover:text-white font-normal py-3 px-6 rounded-lg transition-colors duration-200 flex items-center gap-2 whitespace-nowrap shrink-0 shadow-sm"
        >
          <span className="text-xl">←</span>
          Back to All About Autism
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
            <p>1. Ritvo, R. A., Ritvo, E. R., Guthrie, D., et al. (2011). The Ritvo Autism Asperger Diagnostic Scale-Revised (RAADS-R): A scale to assist the diagnosis of autism spectrum disorder in adults: An international validation study. <i>Journal of Autism and Developmental Disorders</i>.</p>
            <p>2. Baron-Cohen, S., Wheelwright, S., Skinner, R., Martin, J., &amp; Clubley, E. (2001). The Autism-Spectrum Quotient (AQ): Evidence from Asperger syndrome/high-functioning autism, males and females, scientists and mathematicians. <i>Journal of Autism and Developmental Disorders</i>.</p>
            <p>3. Hull, L., Mandy, W., Lai, M.-C., et al. (2019). Development and validation of the Camouflaging Autistic Traits Questionnaire (CAT-Q). <i>Journal of Autism and Developmental Disorders</i>.</p>
            <p>4. Monteiro, S. A. (2018). <i>MIGDAS-2: Monteiro Interview Guidelines for Diagnosing the Autism Spectrum, Second Edition</i>. Western Psychological Services.</p>
            <p>5. Lord, C., Rutter, M., DiLavore, P. C., Risi, S., Gotham, K., &amp; Bishop, S. L. (2012). <i>Autism Diagnostic Observation Schedule, Second Edition (ADOS-2) Manual</i>. Western Psychological Services.</p>
            <p>6. Rutter, M., Le Couteur, A., &amp; Lord, C. (2003). <i>Autism Diagnostic Interview-Revised (ADI-R)</i>. Western Psychological Services.</p>
            <p>7. Fusar-Poli, L., Brondino, N., Politi, P., &amp; Aguglia, E. (2020). Missed diagnoses and misdiagnoses of adults with autism spectrum disorder. <i>European Archives of Psychiatry and Clinical Neuroscience</i>.</p>
          </div>
        </div>

        {/* BACKGROUND SOURCES: CYAN */}
        <div>
          <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
            Background Sources
          </h4>
          <ul className="list-none text-xs space-y-3 text-slate-600 leading-relaxed p-0 m-0" style={{ textIndent: 0 }}>
            <li>American Psychiatric Association. (2022). <i>Diagnostic and Statistical Manual of Mental Disorders</i> (5th ed., text rev.). American Psychiatric Publishing.</li>
            <li>Huang, Y., Arnold, S. R. C., Foley, K.-R., &amp; Trollor, J. N. (2020). Diagnosis of autism in adulthood: A scoping review. <i>Autism</i>.</li>
            <li>Lai, M.-C., &amp; Baron-Cohen, S. (2015). Identifying the lost generation of adults with autism spectrum conditions. <i>The Lancet Psychiatry</i>.</li>
            <li>National Institute for Health and Care Excellence. (2021). <i>Autism spectrum disorder in adults: Diagnosis and management</i> (Clinical Guideline CG142). NICE.</li>
          </ul>
        </div>
      </div>
    </article>
  );
}