import { ImageWithFallback } from '../../../../components/figma/ImageWithFallback';
import {
  Dna,
  Clock,
  ScanEye,
  Microscope,
  Network,
  HeartHandshake,
  CheckCircle2,
  HelpCircle,
  Brain,
  Sparkles,
  Users,
  Compass,
} from 'lucide-react';

interface CurrentResearchProps {
  setCurrentArticle?: (article: string) => void;
}

export function CurrentResearch({ setCurrentArticle }: CurrentResearchProps) {
  return (
    <article className="space-y-8 text-[#0c264d] font-spartan max-w-full w-full min-w-0 animate-in fade-in duration-300">
      {/* SECTION 1: INTRO (CANVA SLATE CARD + CENTERED w-96 GRAPHIC) */}
      <div className="bg-[#576d8e]/15 border-2 border-[#576d8e] rounded-xl p-4 sm:p-6 shadow-sm">
        <h2 className="font-bold mb-6 text-2xl text-center text-[#0c264d]">
          Current Understanding &amp; Future Research
        </h2>

        <ImageWithFallback
          src="/images/autism/autism-causes-CurrentRestab-female-researcher.webp"
          alt="Researcher studying autism genetics and neurobiology"
          className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#576d8e] bg-white"
        />

        <div className="max-w-3xl mx-auto space-y-4 text-center">
          <p className="text-sm text-slate-700 leading-relaxed">
            Autism science is entering a deeply hopeful era. Advances in whole-genome sequencing, brain imaging, assistive technology, and community-partnered studies are moving the field beyond broad generalizations toward tailored, compassionate care that meets each person&rsquo;s exact needs.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup>
          </p>
          <p className="text-sm text-slate-700 leading-relaxed">
            For families navigating new diagnoses—and for autistic youth and adults seeking meaningful support—modern research is steadily turning scientific discovery into earlier answers, better health care, and stronger lifelong quality of life.
          </p>
        </div>
      </div>

      {/* SECTION 2: LANDMARK BREAKTHROUGHS GIVING FAMILIES HOPE (YELLOW CARD + INVERTED SLATE/GOLD DOUBLE-RING FEATURE CARDS) */}
      <div className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-4 sm:p-6 shadow-sm">
        <h2 className="font-bold mb-4 text-2xl text-center text-[#0c264d]">
          Recent Scientific Breakthroughs &amp; Reasons for Hope
        </h2>

        <p className="text-sm text-slate-700 leading-relaxed text-center max-w-3xl mx-auto mb-8">
          Peer-reviewed discoveries over the past several years are reshaping how clinicians identify autism, tailor medical and developmental supports, and empower families across the lifespan:
        </p>

        <div className="space-y-4 max-w-5xl mx-auto">
          {/* 1. Biological Subtypes (Standard Slate/Gold Double Ring) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#576d8e]" />
            <div className="w-12 h-12 rounded-full bg-[#576d8e] text-[#ffd166] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166]">
              <Dna className="w-6 h-6" />
            </div>
            <div className="pr-2">
              <h3 className="font-bold text-[#0c264d] text-sm mb-1">
                Mapping Biologically Distinct Subtypes for Personalized Care
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                A landmark 2025 study from Princeton University and the Simons Foundation analyzed genetic and clinical data from more than 5,000 autistic individuals and identified <strong className="text-[#0c264d]">four biologically distinct autism subtypes</strong>—each tied to different genetic programs, developmental timelines, and co-occurring health profiles.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup> Rather than one-size-fits-all recommendations, this framework paves the way for clinicians to anticipate an individual&rsquo;s specific communication, sensory, and medical support needs much earlier.
              </p>
            </div>
          </div>

          {/* 2. Age at Diagnosis & Lifespan Trajectories (Inverted Gold/Slate Double Ring) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#ffd166]" />
            <div className="w-12 h-12 rounded-full bg-[#ffd166] text-[#0c264d] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#576d8e]">
              <Clock className="w-6 h-6" />
            </div>
            <div className="pr-2">
              <h3 className="font-bold text-[#0c264d] text-sm mb-1">
                Validating Both Early- and Later-Diagnosed Paths
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                Large-scale international genomic research published in <i>Nature</i> in 2025 revealed that children diagnosed in early childhood and youth or adults diagnosed later in life follow measurably distinct developmental trajectories and polygenic profiles.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup> These findings help eliminate self-blame for families whose children were identified later and guide age-responsive mental health and school supports.
              </p>
            </div>
          </div>

          {/* 3. Objective Early Detection (Standard Slate/Gold Double Ring) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#576d8e]" />
            <div className="w-12 h-12 rounded-full bg-[#576d8e] text-[#ffd166] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166]">
              <ScanEye className="w-6 h-6" />
            </div>
            <div className="pr-2">
              <h3 className="font-bold text-[#0c264d] text-sm mb-1">
                Faster, Objective Early-Detection Tools
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                Long diagnostic waitlists have historically delayed support for families. Multi-site clinical trials published in <i>JAMA</i> validated objective eye-tracking measurements of social visual engagement in toddlers as young as <strong className="text-[#0c264d]">16 months</strong>, matching expert clinical assessments and leading to FDA-cleared tools recently expanded through early school age.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">4</sup> Shorter waits mean families can access communication and developmental supports sooner.
              </p>
            </div>
          </div>

          {/* 4. Precision Neurobiology & Targeted Therapies (Inverted Gold/Slate Double Ring) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#ffd166]" />
            <div className="w-12 h-12 rounded-full bg-[#ffd166] text-[#0c264d] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#576d8e]">
              <Microscope className="w-6 h-6" />
            </div>
            <div className="pr-2">
              <h3 className="font-bold text-[#0c264d] text-sm mb-1">
                Brain Organoids &amp; Targeted Care for Co-Occurring Medical Needs
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                Scientists are now using patient-derived human brain organoids to study synaptic signaling safely in the lab and uncover non-invasive biological signatures.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">5</sup> Meanwhile, precision RNA therapies—such as antisense oligonucleotide (ASO) clinical trials in children with Angelman syndrome—are demonstrating encouraging progress for families managing severe co-occurring seizures, sleep disruption, or genetic syndromes.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">6</sup>
              </p>
            </div>
          </div>

          {/* 5. Shared Autism & ADHD Biology (Standard Slate/Gold Double Ring) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#576d8e]" />
            <div className="w-12 h-12 rounded-full bg-[#576d8e] text-[#ffd166] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166]">
              <Network className="w-6 h-6" />
            </div>
            <div className="pr-2">
              <h3 className="font-bold text-[#0c264d] text-sm mb-1">
                Understanding Shared Autism &amp; ADHD Pathways
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                Connectome-mapping research published in <i>Molecular Psychiatry</i> in 2025 identified overlapping brain-connectivity and gene-expression patterns shared by autism and ADHD.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">7</sup> Recognizing this shared neurobiology helps clinicians support AuDHD children and adults holistically rather than treating overlapping executive-function and sensory traits in separate silos.
              </p>
            </div>
          </div>

          {/* 6. Accessible Family & Telehealth Coaching (Inverted Gold/Slate Double Ring) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#ffd166]" />
            <div className="w-12 h-12 rounded-full bg-[#ffd166] text-[#0c264d] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#576d8e]">
              <HeartHandshake className="w-6 h-6" />
            </div>
            <div className="pr-2">
              <h3 className="font-bold text-[#0c264d] text-sm mb-1">
                Expanding Access Through Telehealth &amp; Caregiver Coaching
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                A 2025 systematic review confirmed that telehealth-delivered coaching and psychological programs significantly boost caregiver confidence, reduce family stress, and expand evidence-based support to rural and underserved communities.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">8</sup> Paired with modern AAC apps and everyday visual supports, families have more practical tools at home than ever before.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* SECTION 3: KNOWLEDGE COMPARISON (CANVA SLATE CARD + INVERTED ROUNDED-SQUARE HEADERS & 2-COLOR DIAMONDS) */}
      <div className="bg-[#576d8e]/15 border-2 border-[#576d8e] rounded-xl p-4 sm:p-6 shadow-sm">
        <h2 className="font-bold mb-6 text-2xl text-center text-[#0c264d]">
          Where Science Stands Today
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {/* What We Know (Standard Slate/Gold Header Badge) */}
          <div className="bg-white p-5 sm:p-6 rounded-xl shadow-sm border-t-4 border-[#576d8e]">
            <div className="flex items-center gap-3 mb-4 border-b border-gray-100 pb-3">
              <div className="w-10 h-10 rounded-lg bg-[#576d8e] text-[#ffd166] flex items-center justify-center shrink-0 shadow-sm">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-lg text-[#0c264d]">What We Know</h3>
            </div>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <div className="w-2.5 h-2.5 rotate-45 bg-[#576d8e] mt-1.5 shrink-0" />
                <p className="text-xs text-slate-700 leading-relaxed">
                  Autism is highly heritable yet genetically complex, involving multiple distinct biological pathways.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup>
                </p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2.5 h-2.5 rotate-45 bg-[#ffd166] mt-1.5 shrink-0" />
                <p className="text-xs text-slate-700 leading-relaxed">
                  Multiple genetic variations and early biological environmental factors interact together.
                </p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2.5 h-2.5 rotate-45 bg-[#576d8e] mt-1.5 shrink-0" />
                <p className="text-xs text-slate-700 leading-relaxed">
                  Distinct trajectories of brain development begin during prenatal windows and continue unfolding across life.
                </p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2.5 h-2.5 rotate-45 bg-[#ffd166] mt-1.5 shrink-0" />
                <p className="text-xs text-slate-700 leading-relaxed">
                  Autism is a natural neurological variation—not a disease—and affirming, responsive supports improve lifelong well-being.
                </p>
              </div>
            </div>
          </div>

          {/* What We're Still Learning (Inverted Gold/Slate Header Badge) */}
          <div className="bg-white p-5 sm:p-6 rounded-xl shadow-sm border-t-4 border-[#ffd166]">
            <div className="flex items-center gap-3 mb-4 border-b border-gray-100 pb-3">
              <div className="w-10 h-10 rounded-lg bg-[#ffd166] text-[#0c264d] flex items-center justify-center shrink-0 shadow-sm border border-[#576d8e]/20">
                <HelpCircle className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-lg text-[#0c264d]">What We&rsquo;re Still Learning</h3>
            </div>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <div className="w-2.5 h-2.5 rotate-45 bg-[#ffd166] mt-1.5 shrink-0" />
                <p className="text-xs text-slate-700 leading-relaxed">
                  How newly discovered genetic subtypes can directly guide tailored educational, sensory, and medical care.
                </p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2.5 h-2.5 rotate-45 bg-[#576d8e] mt-1.5 shrink-0" />
                <p className="text-xs text-slate-700 leading-relaxed">
                  Which specific environmental influences matter most and how they interact with individual genetic profiles.
                </p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2.5 h-2.5 rotate-45 bg-[#ffd166] mt-1.5 shrink-0" />
                <p className="text-xs text-slate-700 leading-relaxed">
                  How to make diagnostic tools equally accurate for girls, women, gender-diverse individuals, and underserved communities.
                </p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2.5 h-2.5 rotate-45 bg-[#576d8e] mt-1.5 shrink-0" />
                <p className="text-xs text-slate-700 leading-relaxed">
                  How best to support healthy aging, workplace inclusion, and long-term physical health for autistic adults.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* SECTION 4: RESEARCH PRIORITIES (YELLOW CARD + CENTERED w-96 GRAPHIC + INVERTED ROUNDED-SQUARE CARDS) */}
      <div className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-4 sm:p-6 shadow-sm">
        <h2 className="font-bold mb-6 text-2xl text-center text-[#0c264d]">
          Current Research Priorities
        </h2>

        <ImageWithFallback
          src="/images/autism/autism-causes-CurrentRestab-neurodiversitysymbol.webp"
          alt="Neurodiversity symbol representing participatory, community-led autism research"
          className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#ffd166] bg-white p-3"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-5xl mx-auto">
          {/* 1. Standard Slate/Gold Badge */}
          <div className="bg-white p-5 rounded-xl border-t-4 border-[#576d8e] shadow-sm flex flex-col items-center text-center">
            <div className="w-10 h-10 rounded-lg bg-[#576d8e] text-[#ffd166] flex items-center justify-center shrink-0 shadow-sm mb-3">
              <Brain className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-sm mb-1.5 text-[#0c264d]">Biological Mechanisms</h3>
            <p className="text-xs text-slate-700 leading-relaxed">
              Translating genetic discoveries into clear explanations of how autistic brain networks develop and refining biological subtypes to improve individualized care.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup>
            </p>
          </div>

          {/* 2. Inverted Gold/Slate Badge */}
          <div className="bg-white p-5 rounded-xl border-t-4 border-[#ffd166] shadow-sm flex flex-col items-center text-center">
            <div className="w-10 h-10 rounded-lg bg-[#ffd166] text-[#0c264d] flex items-center justify-center shrink-0 shadow-sm border border-[#576d8e]/20 mb-3">
              <Sparkles className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-sm mb-1.5 text-[#0c264d]">Quality of Life &amp; Whole-Body Health</h3>
            <p className="text-xs text-slate-700 leading-relaxed">
              Developing practical communication tools, sensory accommodations, and better medical care for co-occurring conditions such as sleep, gastrointestinal comfort, anxiety, and healthy aging.
            </p>
          </div>

          {/* 3. Standard Slate/Gold Badge */}
          <div className="bg-white p-5 rounded-xl border-t-4 border-[#576d8e] shadow-sm flex flex-col items-center text-center">
            <div className="w-10 h-10 rounded-lg bg-[#576d8e] text-[#ffd166] flex items-center justify-center shrink-0 shadow-sm mb-3">
              <Users className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-sm mb-1.5 text-[#0c264d]">Neurodiversity-Led Participatory Research</h3>
            <p className="text-xs text-slate-700 leading-relaxed">
              Shifting toward participatory science that centers autistic researchers and families as co-designers so scientific funding directly improves everyday well-being.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">9</sup>
            </p>
          </div>
        </div>
      </div>

      {/* SECTION 5: IMPORTANT PERSPECTIVE SPOTLIGHT (CANVA SLATE DARK FEATURE CARD WITH GOLD ACCENT) */}
      <div className="bg-[#576d8e] text-white p-6 sm:p-8 rounded-xl border-2 border-[#ffd166] shadow-md">
        <div className="flex flex-col sm:flex-row items-start gap-5 max-w-4xl mx-auto">
          <div className="w-12 h-12 rounded-full bg-[#ffd166] text-[#0c264d] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-offset-[#576d8e] ring-white">
            <Compass className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-bold mb-2 text-xl text-white">
              Important Perspective
            </h3>
            <p className="text-sm leading-relaxed text-white/95">
              Science and neurodiversity advocacy share the same ultimate goal: helping every autistic person flourish. While understanding autism&rsquo;s biological pathways unlocks better medical care, faster answers, and relief from distressing co-occurring challenges, autism itself is not a disease requiring a &ldquo;cure&rdquo;—it is a natural human neurological variation deserving <strong className="text-[#ffd166]">acceptance, accommodation, and lifelong support</strong>.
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
            <p>1. Lord, C., et al. (2018). Autism spectrum disorder. <i>The Lancet</i>.</p>
            <p>2. Litman, A., Sauerwald, N., Snyder, L. G., et al. (2025). Decomposition of phenotypic heterogeneity in autism reveals underlying genetic programs. <i>Nature Genetics</i>, 57(7), 1611–1619.</p>
            <p>3. Zhang, X., Grove, J., Gu, Y., et al. (2025). Polygenic and developmental profiles of autism differ by age at diagnosis. <i>Nature</i>, 646(8087), 1146–1155.</p>
            <p>4. Jones, W., Klaiman, C., Richardson, S., et al. (2023). Eye-Tracking–Based Measurement of Social Visual Engagement Compared With Expert Clinical Diagnosis of Autism. <i>JAMA</i>, 330(9), 854–865.</p>
            <p>5. Stankovic, I., Smit, P., Cross, J., et al. (2025). Extracellular vesicle profiling reveals novel autism signatures in patient-derived forebrain organoids. <i>Translational Psychiatry</i>, 15(1), 393.</p>
            <p>6. Hipp, J. F., Bacino, C. A., Bird, L. M., et al. (2025). The UBE3A-ATS antisense oligonucleotide rugonersen in children with Angelman syndrome: a phase 1 trial. <i>Nature Medicine</i>, 31(9), 2936–2945.</p>
            <p>7. Segura, P., Pagani, M., Bishop, S. L., et al. (2025). Connectome-based symptom mapping and in silico related gene expression in children with autism and/or attention-deficit/hyperactivity disorder. <i>Molecular Psychiatry</i>.</p>
            <p>8. Kelson, E., &amp; Dorstyn, D. (2025). Telehealth as a psychological intervention for caregivers of children with neurodevelopmental disorders: A systematic review with effect sizes. <i>Journal of Autism and Developmental Disorders</i>, 55(1), 43–58.</p>
            <p>9. Pellicano, E., &amp; den Houting, J. (2022). Annual Research Review: Shifting from &lsquo;normal science&rsquo; to neurodiversity in autism science. <i>Journal of Child Psychology and Psychiatry</i>.</p>
          </div>
        </div>

        {/* BACKGROUND SOURCES: CYAN */}
        <div>
          <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
            Background Sources
          </h4>
          <ul className="list-none text-xs space-y-3 text-slate-600 leading-relaxed p-0 m-0" style={{ textIndent: 0 }}>
            <li>American Psychiatric Association. (2022). <i>Diagnostic and Statistical Manual of Mental Disorders</i> (5th ed., text rev.). American Psychiatric Publishing.</li>
            <li>Chapman, R., &amp; Carel, H. (2022). Neurodiversity, epistemic injustice, and the good human life. <i>Journal of Social Philosophy</i>.</li>
            <li>Kapp, S. K. (Ed.). (2020). <i>Autistic Community and the Neurodiversity Movement: Stories from the Frontline</i>. Palgrave Macmillan.</li>
            <li>Lyall, K., et al. (2017). The changing epidemiology of autism spectrum disorders. <i>Annual Review of Public Health</i>.</li>
          </ul>
        </div>
      </div>
    </article>
  );
}