import { Clock, Eye, Target, Star, MessageSquare, Dna, Microscope, Zap, Ear, Droplets } from 'lucide-react';
import { ImageWithFallback } from '../../../../components/figma/ImageWithFallback';

interface DiagnosticProcessProps {
  setCurrentArticle?: (article: string) => void;
}

export function DiagnosticProcess({ setCurrentArticle }: DiagnosticProcessProps) {
  return (
    <article className="space-y-6 text-[#0c264d] font-spartan max-w-full w-full min-w-0 animate-in fade-in duration-300">
      
      {/* INTRODUCTION CARD (CYAN) */}
      <div className="bg-[#2abcd4]/20 border-2 border-[#2abcd4] p-6 rounded-xl shadow-sm">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">Diagnostic Process & Tools</h2>

        <ImageWithFallback 
          src="/images/autism/autism-diagnosis-DiagProctab-checkmark-gold.webp" 
          alt="Diagnostic Process Graphic with gold infinity and clipboard"
          className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#2abcd4]"
        />

        <p className="text-sm text-slate-700 leading-relaxed text-center max-w-3xl mx-auto">
          Diagnosing autism involves a comprehensive evaluation of developmental history, communication patterns, and current functioning.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup> Early, accurate identification enables earlier access to affirming supports and accommodations, which can significantly improve long-term well-being.
        </p>
      </div>
   
      {/* ===== DIAGNOSTIC FRAMEWORKS ===== */}
      <div className="bg-white p-6 rounded-xl border-l-4 border-[#0c264d] shadow-sm">
        <h3 className="text-[#0c264d] font-bold mb-3 text-lg">The Diagnostic Frameworks (The "Rulebooks")</h3>
        <p className="text-sm mb-4 text-slate-700 leading-relaxed">
          Before administering specific tests, clinicians use standardized diagnostic manuals to determine what constitutes autism. These are not "tests" you take, but rather the criteria that evaluation results are compared against.
        </p>
        
        <div className="space-y-4">
          <div className="border-l-2 border-[#2abcd4] pl-4">
            <div className="font-bold text-[#0c264d] mb-1 text-sm">DSM-5-TR</div>
            <p className="text-xs text-slate-700 leading-relaxed">
              The primary manual used in the United States. To meet criteria, an individual must show persistent differences in <strong>social communication</strong> and exhibit <strong>focused or repetitive behaviors</strong> that began in early development and affect everyday functioning.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup>
            </p>
          </div>

          <div className="border-l-2 border-[#0c264d] pl-4">
            <div className="font-bold text-[#0c264d] mb-1 text-sm">ICD-11</div>
            <p className="text-xs text-slate-700 leading-relaxed">
              The World Health Organization's manual, used globally. It closely aligns with the DSM-5-TR while placing additional emphasis on whether co-occurring intellectual developmental disorder or functional language differences are present.
            </p>
          </div>
        </div>
      </div>

      {/* ===== 3-STAGE PROCESS INFOGRAPHIC ===== */}
      <div className="bg-white p-6 rounded-xl border-l-4 border-[#0c264d] shadow-sm">
        <h3 className="text-[#0c264d] font-bold mb-6 text-lg">The Three-Stage Diagnostic Process</h3>
        
        <div className="flex flex-col md:flex-row gap-4 md:gap-3 items-stretch">
          
          {/* Stage 1: Initial Screening */}
          <div className="flex-1 relative">
            <div className="bg-[#2abcd4]/15 border-2 border-[#0A9DC4] rounded-xl p-4 h-full flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-8 h-8 rounded-full bg-[#0A9DC4] text-white flex items-center justify-center font-bold text-sm shrink-0">1</div>
                  <div className="font-bold text-[#0c264d] text-sm">Initial Screening</div>
                </div>
                <ul className="list-disc ml-5 text-xs text-slate-700 space-y-1.5">
                  <li>General screening at 9, 18, 24, or 30 months<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup></li>
                  <li>Autism-specific screening at 18 and 24 months</li>
                  <li>M-CHAT-R/F and parent questionnaires</li>
                </ul>
              </div>
              <div className="mt-4 bg-white/80 rounded px-2 py-1.5 text-xs text-[#0c264d] text-center border border-[#0A9DC4]/20">
                <Clock className="inline w-3.5 h-3.5 mr-1 text-[#0A9DC4]" /> Brief (10–20 min)
              </div>
            </div>
            <div className="hidden md:flex absolute -right-4 top-1/2 -translate-y-1/2 z-10 text-[#0A9DC4] text-xl font-bold">→</div>
            <div className="md:hidden flex justify-center text-[#0A9DC4] text-xl font-bold py-1">↓</div>
          </div>

          {/* Stage 2: Developmental-Behavioral Evaluation */}
          <div className="flex-1 relative">
            <div className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-4 h-full flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-8 h-8 rounded-full bg-[#ffd166] text-[#0c264d] flex items-center justify-center font-bold text-sm shrink-0">2</div>
                  <div className="font-bold text-[#0c264d] text-sm">Developmental-Behavioral Evaluation</div>
                </div>
                <ul className="list-disc ml-5 text-xs text-slate-700 space-y-1.5">
                  <li>Detailed parent interview about milestones</li>
                  <li>Direct observation in various settings</li>
                  <li>Standardized assessment tools</li>
                  <li>Medical evaluation for co-occurring conditions</li>
                </ul>
              </div>
              <div className="mt-4 bg-white/80 rounded px-2 py-1.5 text-xs text-[#0c264d] text-center border border-[#ffd166]/50">
                <Clock className="inline w-3.5 h-3.5 mr-1 text-[#0c264d]" /> Several hours across visits
              </div>
            </div>
            <div className="hidden md:flex absolute -right-4 top-1/2 -translate-y-1/2 z-10 text-[#0A9DC4] text-xl font-bold">→</div>
            <div className="md:hidden flex justify-center text-[#0A9DC4] text-xl font-bold py-1">↓</div>
          </div>
          
          {/* Stage 3: Comprehensive Diagnostic Evaluation (Navy) */}
          <div className="flex-1">
            <div className="bg-[#0c264d]/15 border-2 border-[#0c264d] rounded-xl p-4 h-full flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-8 h-8 rounded-full bg-[#0c264d] text-white flex items-center justify-center font-bold text-sm shrink-0">3</div>
                  <div className="font-bold text-[#0c264d] text-sm">Comprehensive Diagnostic Evaluation</div>
                </div>
                <ul className="list-disc ml-5 text-xs text-slate-700 space-y-1.5">
                  <li>Multidisciplinary team approach</li>
                  <li>Multiple settings (clinic, school, home)</li>
                  <li>Collateral input from parents and teachers</li>
                  <li>Longitudinal data over time</li>
                </ul>
              </div>
              <div className="mt-4 bg-white/80 rounded px-2 py-1.5 text-xs text-[#0c264d] text-center border border-[#0c264d]/20">
                <Clock className="inline w-3.5 h-3.5 mr-1 text-[#0c264d]" /> Multi-session, weeks to months
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ===== GOLD STANDARD INSTRUMENTS - SIDE BY SIDE ===== */}
      <div className="bg-white p-6 rounded-xl border-l-4 border-[#0c264d] shadow-sm">
        <h3 className="text-[#0c264d] font-bold mb-2 text-lg">Gold Standard Diagnostic Instruments</h3>
        <p className="text-sm text-slate-700 mb-4">
          These tools are widely considered the "gold standard" for autism evaluation:<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup>
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          {/* ADOS-2 Card */}
          <div className="border-2 border-[#0A9DC4] rounded-xl overflow-hidden">
            <div className="bg-[#0A9DC4] text-white px-4 py-3 text-center">
              <div className="font-bold text-base">ADOS-2</div>
              <div className="text-xs opacity-90">Autism Diagnostic Observation Schedule</div>
            </div>
            <div className="p-4 text-xs text-slate-700 space-y-3">
              <div className="flex items-start gap-2">
                <Eye className="w-4 h-4 text-[#0A9DC4] mt-0.5 shrink-0" />
                <div><strong>Type:</strong> Direct observation</div>
              </div>
              <div className="flex items-start gap-2">
                <Target className="w-4 h-4 text-[#0A9DC4] mt-0.5 shrink-0" />
                <div><strong>Method:</strong> Semi-structured play and interaction tasks</div>
              </div>
              <div className="flex items-start gap-2">
                <Clock className="w-4 h-4 text-[#0A9DC4] mt-0.5 shrink-0" />
                <div><strong>Duration:</strong> 40–60 minutes</div>
              </div>
              <div className="flex items-start gap-2">
                <Star className="w-4 h-4 text-[#0A9DC4] mt-0.5 shrink-0" />
                <div><strong>Note:</strong> Most widely used observational assessment<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup></div>
              </div>
            </div>
          </div>

          {/* ADI-R Card */}
          <div className="border-2 border-[#ffd166] rounded-xl overflow-hidden">
            <div className="bg-[#ffd166] text-[#0c264d] px-4 py-3 text-center">
              <div className="font-bold text-base">ADI-R</div>
              <div className="text-xs opacity-80">Autism Diagnostic Interview-Revised</div>
            </div>
            <div className="p-4 text-xs text-slate-700 space-y-3">
              <div className="flex items-start gap-2">
                <MessageSquare className="w-4 h-4 text-[#0c264d] mt-0.5 shrink-0" />
                <div><strong>Type:</strong> Parent or caregiver interview</div>
              </div>
              <div className="flex items-start gap-2">
                <Target className="w-4 h-4 text-[#0c264d] mt-0.5 shrink-0" />
                <div><strong>Method:</strong> In-depth questions about social, communication, and repetitive behaviors</div>
              </div>
              <div className="flex items-start gap-2">
                <Clock className="w-4 h-4 text-[#0c264d] mt-0.5 shrink-0" />
                <div><strong>Duration:</strong> 1.5–3 hours</div>
              </div>
              <div className="flex items-start gap-2">
                <Star className="w-4 h-4 text-[#0c264d] mt-0.5 shrink-0" />
                <div><strong>Note:</strong> Comprehensive developmental history</div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-[#2abcd4]/15 rounded-lg p-3 text-center text-xs text-[#0c264d]">
          <strong>Best Practice:</strong> ADOS-2 + ADI-R + Clinical Judgment = Most accurate diagnosis
        </div>
      </div>

      {/* ===== OTHER DIAGNOSTIC & SCREENING TOOLS ===== */}
      <div className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm">
        <h3 className="text-[#0c264d] font-bold mb-6 text-xl text-center">Other Diagnostic, Screening & Cognitive Tools</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="pl-2">
              <h4 className="text-[#0c264d] font-bold text-sm mb-1 border-b border-gray-100 pb-1">CARS-2 (Childhood Autism Rating Scale)</h4>
              <p className="text-xs text-slate-700 leading-relaxed">
                Brief rating scale based on observation. Rates 15 areas including relating to people, imitation, emotional response, and body or object use.
              </p>
            </div>
          </div>

          <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
            <div className="pl-2">
              <h4 className="text-[#0c264d] font-bold text-sm mb-1 border-b border-gray-100 pb-1">SCQ (Social Communication Questionnaire)</h4>
              <p className="text-xs text-slate-700 leading-relaxed">
                Parent questionnaire screening tool with 40 yes-or-no questions covering social interaction, communication, and focused or repetitive behaviors.
              </p>
            </div>
          </div>

          <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#576d8e]"></div>
            <div className="pl-2">
              <h4 className="text-[#0c264d] font-bold text-sm mb-1 border-b border-gray-100 pb-1">M-CHAT-R/F (Toddler Screening)</h4>
              <p className="text-xs text-slate-700 leading-relaxed">
                Free screening tool for toddlers (16–30 months) combining a parent questionnaire with a structured follow-up interview in pediatric practices.
              </p>
            </div>
          </div>

          <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="pl-2">
              <h4 className="text-[#0c264d] font-bold text-sm mb-1 border-b border-gray-100 pb-1">Developmental & Adaptive Measures</h4>
              <p className="text-xs text-slate-700 leading-relaxed">
                Measure everyday adaptive functioning and language skills—such as the Bayley Scales, Mullen Scales, and Vineland Adaptive Behavior Scales.
              </p>
            </div>
          </div>

          {/* NEW CARD: NONVERBAL & ADAPTED COGNITIVE TESTING */}
          <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden md:col-span-2">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
            <div className="pl-2">
              <h4 className="text-[#0c264d] font-bold text-sm mb-1 border-b border-gray-100 pb-1">Nonverbal & Adapted Cognitive Assessments</h4>
              <p className="text-xs text-slate-700 leading-relaxed">
                Standard IQ tests rely heavily on spoken language, timed motor responses, and social compliance, which can underestimate the reasoning abilities of nonspeaking or minimally speaking autistic individuals. When evaluating for co-occurring intellectual disability, clinicians increasingly incorporate nonverbal reasoning tools—such as Raven's Progressive Matrices or the Leiter-3—to separate communication style from true cognitive potential.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">4</sup>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ===== MEDICAL & GENETIC TESTING VISUAL GRID ===== */}
      <div className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm">
        <h3 className="text-[#0c264d] font-bold mb-2 text-xl text-center">Medical and Genetic Testing</h3>
        <p className="text-sm text-slate-700 text-center mb-6 max-w-3xl mx-auto">
          While not required for an autism diagnosis, medical testing may be recommended to rule out other conditions or identify co-occurring health needs:
        </p>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="bg-white rounded-xl p-5 border border-[#ffd166]/60 shadow-sm flex flex-col items-center text-center">
            <div className="w-10 h-10 rounded-full bg-[#0c264d] text-[#ffd166] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0c264d] mb-4">
              <Dna className="w-5 h-5" />
            </div>
            <div className="font-bold text-[#0c264d] text-sm mb-1">Genetic Testing</div>
            <div className="text-xs text-slate-700 leading-relaxed">
              Chromosomal microarray to identify genetic variations. Often recommended following diagnosis; identifies variants in ~10–20% of cases.
            </div>
          </div>

          <div className="bg-white rounded-xl p-5 border border-[#ffd166]/60 shadow-sm flex flex-col items-center text-center">
            <div className="w-10 h-10 rounded-full bg-[#0c264d] text-[#ffd166] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0c264d] mb-4">
              <Microscope className="w-5 h-5" />
            </div>
            <div className="font-bold text-[#0c264d] text-sm mb-1">Metabolic Screening</div>
            <div className="text-xs text-slate-700 leading-relaxed">
              Considered if specific clinical features suggest a metabolic condition (such as regression, seizures, or distinct physical traits).
            </div>
          </div>

          <div className="bg-white rounded-xl p-5 border border-[#ffd166]/60 shadow-sm flex flex-col items-center text-center">
            <div className="w-10 h-10 rounded-full bg-[#0c264d] text-[#ffd166] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0c264d] mb-4">
              <Zap className="w-5 h-5" />
            </div>
            <div className="font-bold text-[#0c264d] text-sm mb-1">EEG</div>
            <div className="text-xs text-slate-700 leading-relaxed">
              Electroencephalogram if seizures are suspected or significant developmental regression has occurred.
            </div>
          </div>

          <div className="bg-white rounded-xl p-5 border border-[#ffd166]/60 shadow-sm flex flex-col items-center text-center">
            <div className="w-10 h-10 rounded-full bg-[#0c264d] text-[#ffd166] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0c264d] mb-4">
              <Ear className="w-5 h-5" />
            </div>
            <div className="font-bold text-[#0c264d] text-sm mb-1">Hearing Test</div>
            <div className="text-xs text-slate-700 leading-relaxed">
              Essential to rule out hearing differences as a factor in language delay or reduced response to name.
            </div>
          </div>

          <div className="bg-white rounded-xl p-5 border border-[#ffd166]/60 shadow-sm flex flex-col items-center text-center">
            <div className="w-10 h-10 rounded-full bg-[#0c264d] text-[#ffd166] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0c264d] mb-4">
              <Droplets className="w-5 h-5" />
            </div>
            <div className="font-bold text-[#0c264d] text-sm mb-1">Lead Screening</div>
            <div className="text-xs text-slate-700 leading-relaxed">
              Recommended if pica (eating non-food items) or environmental lead exposure is present.
            </div>
          </div>
        </div>
      </div>

      {/* KEY TAKEAWAY */}
      <div className="bg-[#ffd166]/30 border-l-4 border-[#0c264d] p-5 rounded-r-xl shadow-sm">
        <p className="text-sm text-[#0c264d] leading-relaxed">
          <strong>Key Takeaway:</strong> Autism diagnosis is based on developmental history and behavioral observation—not blood tests or brain scans. Combining gold-standard tools (ADOS-2 and ADI-R) with experienced clinical judgment and accessible cognitive testing provides the clearest, most respectful picture of a person's needs.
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
            <p>1. American Psychiatric Association. (2022). <i>Diagnostic and Statistical Manual of Mental Disorders</i> (5th ed., text rev.). American Psychiatric Publishing.</p>
            <p>2. Zwaigenbaum, L., Bauman, M. L., Choueiri, R., et al. (2015). Early identification and interventions for autism spectrum disorder: Executive summary. <i>Pediatrics</i>.</p>
            <p>3. Lord, C., Rutter, M., DiLavore, P. C., Risi, S., Gotham, K., & Bishop, S. (2012). <i>Autism Diagnostic Observation Schedule, Second Edition (ADOS-2)</i>. Western Psychological Services.</p>
            <p>4. Dawson, M., Soulières, I., Gernsbacher, M. A., & Mottron, L. (2007). The level and nature of autistic intelligence. <i>Psychological Science</i>.</p>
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
            <li>World Health Organization. (2019). <i>International Statistical Classification of Diseases and Related Health Problems</i> (11th ed.).</li>
          </ul>
        </div>
      </div>
    </article>
  );
}