import { ImageWithFallback } from '../../../../components/figma/ImageWithFallback';
import {
  Dna,
  Globe,
  Clock,
  ScanEye,
  Microscope,
  Network,
  UserCheck,
  HeartHandshake,
  CheckCircle2,
  HelpCircle,
  Brain,
  Sparkles,
  ShieldCheck,
  Users,
  Compass,
} from 'lucide-react';

interface CurrentResearchProps {
  setCurrentArticle?: (article: string) => void;
}

export function CurrentResearch({ setCurrentArticle }: CurrentResearchProps) {
  return (
    <article className="space-y-8 text-[#0c264d] font-spartan max-w-full w-full min-w-0 animate-in fade-in duration-300">
      {/* ==========================================
          SECTION 1: INTRO (DARK CYAN CARD + CENTERED w-64 GRAPHIC)
      ========================================== */}
      <section className="bg-[#0A9DC4]/15 border-2 border-[#0A9DC4] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="font-bold mb-6 text-2xl text-center text-[#0c264d]">
          Current Understanding &amp; Future Research
        </h2>

        <ImageWithFallback
          src="/images/autism/autism-causes-CurrentRestab-female-researcher.webp"
          alt="Researcher studying autism genetics and neurobiology"
          className="block mx-auto w-64 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#0A9DC4] bg-white"
        />

        <div className="max-w-3xl mx-auto space-y-4">
          <p className="text-sm text-slate-700 leading-relaxed text-left">
            Autism science is entering a deeply hopeful era. Advances in whole-genome sequencing, human stem-cell models, objective early-screening tools, and community-partnered studies are moving the field beyond broad generalizations toward tailored, compassionate care that meets each person&rsquo;s exact needs.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup>
          </p>
          <p className="text-sm text-slate-700 leading-relaxed text-left">
            For families navigating new diagnoses—and for autistic youth and adults seeking meaningful support—recent 2025 and 2026 research is steadily turning scientific discovery into fairer identification, better medical care, and stronger lifelong quality of life.
          </p>
        </div>
      </section>

      {/* ==========================================
          SECTION 2: LANDMARK BREAKTHROUGHS (GOLD CARD + CENTERED w-64 GRAPHIC + WIDE HORIZONTAL BLOCKS WITH SMALLER DOUBLE-RING BADGES)
      ========================================== */}
      <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="font-bold mb-6 text-2xl text-center text-[#0c264d]">
          Recent Scientific Breakthroughs &amp; Reasons for Hope
        </h2>

        <ImageWithFallback
          src="/images/autism/autism-causes-current-research-breakthroughs.webp"
          alt="Editorial illustration depicting recent 2025 and 2026 autism research milestones across genetics, brain connectivity, early screening, and telehealth family care"
          className="block mx-auto w-64 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#ffd166] bg-white"
        />

        <p className="text-sm text-slate-700 leading-relaxed text-left max-w-5xl mx-auto mb-6">
          Peer-reviewed discoveries across 2025 and 2026 are reshaping how clinicians identify autism, tailor medical and developmental supports, and empower families across the lifespan:
        </p>

        <div className="space-y-4 max-w-5xl mx-auto">
          {/* 1. Biological Subtypes (Standard Dark Cyan/Gold Double Ring) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]" />
            <div className="w-10 h-10 rounded-full bg-[#0A9DC4] text-white flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166] mt-0.5">
              <Dna className="w-5 h-5 text-white" color="#ffffff" strokeWidth={2.25} />
            </div>
            <div className="pr-2 flex-1 min-w-0">
              <h3 className="font-bold text-[#0c264d] text-base mb-1">
                Mapping Biologically Distinct Subtypes for Personalized Care
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed text-left">
                A landmark 2025 study from Princeton University and the Simons Foundation analyzed genetic and clinical data from more than 5,000 autistic individuals and identified <strong className="text-[#0c264d]">four biologically distinct autism subtypes</strong>—each tied to different genetic programs, developmental timelines, and co-occurring health profiles.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup> Rather than one-size-fits-all recommendations, this framework helps clinicians anticipate an individual&rsquo;s specific communication, sensory, and medical support needs earlier.
              </p>
            </div>
          </div>

          {/* 2. Cross-Ancestry Genetics 2026 (Inverted Gold/Dark Cyan Double Ring) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#ffd166]" />
            <div className="w-10 h-10 rounded-full bg-[#ffd166] text-[#0c264d] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0A9DC4] mt-0.5">
              <Globe className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
            </div>
            <div className="pr-2 flex-1 min-w-0">
              <h3 className="font-bold text-[#0c264d] text-base mb-1">
                Confirming Autism&rsquo;s Core Genetics Across Global Ancestries (2026)
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed text-left">
                Historically, most autism genomics studies relied heavily on European-ancestry cohorts. In March 2026, a major international study in <i>Nature Medicine</i> analyzing thousands of genetically diverse participants identified 35 genome-wide significant autism-associated genes and demonstrated that <strong className="text-[#0c264d]">the core genetic biology of autism is consistent across ancestries</strong>.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup> These findings validate genetic testing for families from diverse backgrounds while underscoring the need for more inclusive global research.
              </p>
            </div>
          </div>

          {/* 3. Age at Diagnosis & Lifespan Trajectories (Standard Dark Cyan/Gold Double Ring) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]" />
            <div className="w-10 h-10 rounded-full bg-[#0A9DC4] text-white flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166] mt-0.5">
              <Clock className="w-5 h-5 text-white" color="#ffffff" strokeWidth={2.25} />
            </div>
            <div className="pr-2 flex-1 min-w-0">
              <h3 className="font-bold text-[#0c264d] text-base mb-1">
                Validating Both Early- and Later-Diagnosed Paths
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed text-left">
                Large-scale international genomic research published in <i>Nature</i> in 2025 revealed that children diagnosed in early childhood and youth or adults diagnosed later in life follow measurably distinct developmental trajectories and polygenic profiles.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">4</sup> These findings help lift self-blame for families whose children were recognized later and guide age-responsive mental health and educational supports.
              </p>
            </div>
          </div>

          {/* 4. Objective & AI-Assisted Early Detection (Inverted Gold/Dark Cyan Double Ring) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#ffd166]" />
            <div className="w-10 h-10 rounded-full bg-[#ffd166] text-[#0c264d] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0A9DC4] mt-0.5">
              <ScanEye className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
            </div>
            <div className="pr-2 flex-1 min-w-0">
              <h3 className="font-bold text-[#0c264d] text-base mb-1">
                Faster, Objective &amp; AI-Assisted Early-Detection Tools
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed text-left">
                Long diagnostic waitlists have historically delayed support for families. Multi-site clinical trials in <i>JAMA</i> validated objective eye-tracking measurements of social visual engagement in toddlers as young as <strong className="text-[#0c264d]">16 months</strong>, matching expert evaluations.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">5</sup> Building on that momentum, a July 2026 review in <i>Current Psychiatry Reports</i> showed how artificial intelligence screening tools—when paired with equitable technology access and clinical oversight—can help flag support needs earlier and ease diagnostic bottlenecks.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">6</sup>
              </p>
            </div>
          </div>

          {/* 5. Human Brain Organoids & Targeted Genetic Therapies 2025-2026 (Standard Dark Cyan/Gold Double Ring) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]" />
            <div className="w-10 h-10 rounded-full bg-[#0A9DC4] text-white flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166] mt-0.5">
              <Microscope className="w-5 h-5 text-white" color="#ffffff" strokeWidth={2.25} />
            </div>
            <div className="pr-2 flex-1 min-w-0">
              <h3 className="font-bold text-[#0c264d] text-base mb-1">
                Brain Organoids &amp; Targeted Care for Rare Genetic Syndromes (2025&ndash;2026)
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed text-left">
                In January 2026, a <i>Nature</i> study using patient-derived human cortical organoids showed that eight distinct rare autism-linked genetic variants converge on shared gene-regulation and synaptic maturation pathways—while noting that broader polygenic autism remains far more complex.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">7</sup> In November 2026, <i>Nature Neuroscience</i> reported early lab proof-of-concept using enhancer-targeted CRISPR activation to restore healthy expression of <i>CHD8</i> and <i>SCN2A</i> in organoids,<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">8</sup> joining 2025 phase 1 antisense oligonucleotide (ASO) clinical trial progress in children with Angelman syndrome aimed at relieving severe co-occurring seizures, sleep disruption, and medical complications.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">9</sup>
              </p>
            </div>
          </div>

          {/* 6. Shared Autism & ADHD Biology (Inverted Gold/Dark Cyan Double Ring) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#ffd166]" />
            <div className="w-10 h-10 rounded-full bg-[#ffd166] text-[#0c264d] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0A9DC4] mt-0.5">
              <Network className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
            </div>
            <div className="pr-2 flex-1 min-w-0">
              <h3 className="font-bold text-[#0c264d] text-base mb-1">
                Understanding Shared Autism &amp; ADHD Pathways
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed text-left">
                Connectome-mapping research published in <i>Molecular Psychiatry</i> in 2025 identified overlapping brain-connectivity and gene-expression patterns shared by autism and ADHD.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">10</sup> Recognizing this shared neurobiology helps clinicians support AuDHD children and adults holistically rather than treating overlapping executive-function and sensory traits in separate silos.
              </p>
            </div>
          </div>

          {/* 7. Fairer Diagnosis for Girls & Lifespan Adult Aging 2025 (Standard Dark Cyan/Gold Double Ring) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]" />
            <div className="w-10 h-10 rounded-full bg-[#0A9DC4] text-white flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166] mt-0.5">
              <UserCheck className="w-5 h-5 text-white" color="#ffffff" strokeWidth={2.25} />
            </div>
            <div className="pr-2 flex-1 min-w-0">
              <h3 className="font-bold text-[#0c264d] text-base mb-1">
                Addressing Sex-Based Diagnostic Bias &amp; Healthy Adult Aging
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed text-left">
                Two major 2025 studies in <i>JAMA Network Open</i> spotlighted historically under-researched groups across the spectrum. One study documented sex-related measurement differences in widely used diagnostic assessments (such as the ADOS), helping explain why autistic girls are often missed or diagnosed later,<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">11</sup> while a large national Medicare and Medicaid cohort study found higher rates of dementia diagnoses among older autistic adults—spurring urgent investment in adult cognitive screening, cardiovascular care, and healthy-aging supports.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">12</sup>
              </p>
            </div>
          </div>

          {/* 8. Accessible Family & Telehealth Coaching (Inverted Gold/Dark Cyan Double Ring) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#ffd166]" />
            <div className="w-10 h-10 rounded-full bg-[#ffd166] text-[#0c264d] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0A9DC4] mt-0.5">
              <HeartHandshake className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
            </div>
            <div className="pr-2 flex-1 min-w-0">
              <h3 className="font-bold text-[#0c264d] text-base mb-1">
                Expanding Access Through Telehealth &amp; Caregiver Coaching
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed text-left">
                A 2025 systematic review confirmed that telehealth-delivered coaching and psychological programs significantly boost caregiver confidence, reduce family stress, and expand evidence-based support to rural and underserved communities.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">13</sup> Paired with modern AAC apps and everyday visual supports, families have more practical tools at home than ever before.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION 3: KNOWLEDGE COMPARISON (DARK CYAN CARD + CENTERED w-64 GRAPHIC + UNRINGED ROUNDED-SQUARE HEADERS & 2-COLOR DIAMONDS)
      ========================================== */}
      <section className="bg-[#0A9DC4]/15 border-2 border-[#0A9DC4] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="font-bold mb-6 text-2xl text-center text-[#0c264d]">
          Where Science Stands Today
        </h2>

        <ImageWithFallback
          src="/images/autism/autism-causes-current-research-science-stands.webp"
          alt="Balanced editorial illustration contrasting established autism scientific knowledge with open research frontiers in genetics, equitable assessment, and adult aging"
          className="block mx-auto w-64 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#0A9DC4] bg-white"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {/* What We Know (Standard Dark Cyan Flat Rounded-Square Header Badge) */}
          <div className="bg-white p-5 sm:p-6 rounded-xl shadow-sm border-t-4 border-[#0A9DC4]">
            <div className="flex items-center gap-3 mb-4 border-b border-gray-100 pb-3">
              <div className="w-10 h-10 rounded-lg bg-[#0A9DC4] text-white flex items-center justify-center shrink-0 shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-white" color="#ffffff" strokeWidth={2.25} />
              </div>
              <h3 className="font-bold text-lg text-[#0c264d]">What We Know</h3>
            </div>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <div className="w-2.5 h-2.5 rotate-45 bg-[#0A9DC4] mt-1.5 shrink-0" />
                <p className="text-xs text-slate-700 leading-relaxed text-left">
                  Autism is highly heritable yet genetically complex, involving multiple distinct biological pathways shared across human ancestries.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2, 3</sup>
                </p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2.5 h-2.5 rotate-45 bg-[#ffd166] mt-1.5 shrink-0" />
                <p className="text-xs text-slate-700 leading-relaxed text-left">
                  Multiple genetic variations and early biological environmental factors interact together rather than pointing to any single external cause.
                </p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2.5 h-2.5 rotate-45 bg-[#0A9DC4] mt-1.5 shrink-0" />
                <p className="text-xs text-slate-700 leading-relaxed text-left">
                  Distinct trajectories of brain development begin during prenatal windows and continue unfolding across childhood, adolescence, and adulthood.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">4</sup>
                </p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2.5 h-2.5 rotate-45 bg-[#ffd166] mt-1.5 shrink-0" />
                <p className="text-xs text-slate-700 leading-relaxed text-left">
                  Autism is a natural neurological variation—not a disease—and affirming, responsive supports measurably improve lifelong well-being.
                </p>
              </div>
            </div>
          </div>

          {/* What We're Still Learning (Inverted Gold Flat Rounded-Square Header Badge) */}
          <div className="bg-white p-5 sm:p-6 rounded-xl shadow-sm border-t-4 border-[#ffd166]">
            <div className="flex items-center gap-3 mb-4 border-b border-gray-100 pb-3">
              <div className="w-10 h-10 rounded-lg bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 flex items-center justify-center shrink-0 shadow-sm">
                <HelpCircle className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
              </div>
              <h3 className="font-bold text-lg text-[#0c264d]">What We&rsquo;re Still Learning</h3>
            </div>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <div className="w-2.5 h-2.5 rotate-45 bg-[#ffd166] mt-1.5 shrink-0" />
                <p className="text-xs text-slate-700 leading-relaxed text-left">
                  How newly discovered genetic subtypes and common polygenic profiles can directly guide tailored educational, sensory, and medical care.
                </p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2.5 h-2.5 rotate-45 bg-[#0A9DC4] mt-1.5 shrink-0" />
                <p className="text-xs text-slate-700 leading-relaxed text-left">
                  Which specific early environmental influences matter most and how they interact with individual genetic profiles over time.
                </p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2.5 h-2.5 rotate-45 bg-[#ffd166] mt-1.5 shrink-0" />
                <p className="text-xs text-slate-700 leading-relaxed text-left">
                  How to recalibrate screening and diagnostic tools so they are equally accurate for girls, women, gender-diverse people, and globally diverse communities.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">11</sup>
                </p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2.5 h-2.5 rotate-45 bg-[#0A9DC4] mt-1.5 shrink-0" />
                <p className="text-xs text-slate-700 leading-relaxed text-left">
                  How best to support cognitive health, menopause and midlife transitions, workplace inclusion, and long-term physical health for aging autistic adults.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">12</sup>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION 4: RESEARCH PRIORITIES (GOLD CARD + CENTERED w-64 GRAPHIC + 2x2 CENTERED BARE OPEN DARK CYAN ICONS OVER INFO)
      ========================================== */}
      <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="font-bold mb-6 text-2xl text-center text-[#0c264d]">
          Current Research Priorities
        </h2>

        <ImageWithFallback
          src="/images/autism/autism-causes-CurrentRestab-neurodiversitysymbol.webp"
          alt="Neurodiversity symbol representing participatory, community-led autism research"
          className="block mx-auto w-64 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#ffd166] bg-white p-3"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-5xl mx-auto">
          {/* 1. Biological Mechanisms (Dark Cyan Top Stripe + Centered Bare Dark Cyan Icon) */}
          <div className="flex flex-col p-6 pt-7 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-[#0A9DC4]" />
            <Brain
              className="w-6 h-6 text-[#0A9DC4] shrink-0 mx-auto mb-3"
              color="#0A9DC4"
              strokeWidth={2.25}
            />
            <h3 className="font-bold text-base text-center mb-2 text-[#0c264d]">
              Biological Mechanisms &amp; Subtypes
            </h3>
            <p className="text-xs text-slate-700 leading-relaxed text-left">
              Translating multi-ancestry genetics and brain-network discoveries into clearer explanations of how autistic brains develop, refining biological subtypes to improve individualized care.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2, 3</sup>
            </p>
          </div>

          {/* 2. Quality of Life & Whole-Body Health (Gold Top Stripe + Centered Bare Dark Cyan Icon) */}
          <div className="flex flex-col p-6 pt-7 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-[#ffd166]" />
            <Sparkles
              className="w-6 h-6 text-[#0A9DC4] shrink-0 mx-auto mb-3"
              color="#0A9DC4"
              strokeWidth={2.25}
            />
            <h3 className="font-bold text-base text-center mb-2 text-[#0c264d]">
              Quality of Life &amp; Whole-Body Health
            </h3>
            <p className="text-xs text-slate-700 leading-relaxed text-left">
              Developing practical communication tools, sensory accommodations, and better medical care for co-occurring needs—including sleep, gastrointestinal comfort, anxiety, seizures, and support for people with high support needs.
            </p>
          </div>

          {/* 3. Equitable Screening & Healthy Aging (Gold Top Stripe + Centered Bare Dark Cyan Icon) */}
          <div className="flex flex-col p-6 pt-7 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-[#ffd166]" />
            <ShieldCheck
              className="w-6 h-6 text-[#0A9DC4] shrink-0 mx-auto mb-3"
              color="#0A9DC4"
              strokeWidth={2.25}
            />
            <h3 className="font-bold text-base text-center mb-2 text-[#0c264d]">
              Equitable Identification &amp; Healthy Aging
            </h3>
            <p className="text-xs text-slate-700 leading-relaxed text-left">
              Closing diagnostic gaps for girls, women, gender-diverse individuals, and underserved regions while launching longitudinal adult studies to protect cognitive and physical health across midlife and older adulthood.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">11, 12</sup>
            </p>
          </div>

          {/* 4. Neurodiversity-Led Participatory Research (Dark Cyan Top Stripe + Centered Bare Dark Cyan Icon) */}
          <div className="flex flex-col p-6 pt-7 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-[#0A9DC4]" />
            <Users
              className="w-6 h-6 text-[#0A9DC4] shrink-0 mx-auto mb-3"
              color="#0A9DC4"
              strokeWidth={2.25}
            />
            <h3 className="font-bold text-base text-center mb-2 text-[#0c264d]">
              Neurodiversity-Led Participatory Research
            </h3>
            <p className="text-xs text-slate-700 leading-relaxed text-left">
              Shifting toward participatory science that partners with autistic researchers, self-advocates, and families as co-designers so research funding directly improves everyday well-being and autonomy.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">14</sup>
            </p>
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION 5: IMPORTANT PERSPECTIVE SPOTLIGHT (DARK CYAN FEATURE CARD WITH GOLD ACCENT)
      ========================================== */}
      <section className="bg-[#0A9DC4] text-white p-6 sm:p-8 rounded-xl border-2 border-[#ffd166] shadow-md">
        <div className="flex flex-col sm:flex-row items-start gap-5 max-w-4xl mx-auto">
          <div className="w-12 h-12 rounded-full bg-[#ffd166] text-[#0c264d] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-offset-[#0A9DC4] ring-white">
            <Compass className="w-6 h-6 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
          </div>
          <div className="min-w-0 flex-1">
            <h3 className="font-bold mb-2 text-xl text-white">
              Important Perspective
            </h3>
            <p className="text-sm leading-relaxed text-white/95 text-left">
              Science and neurodiversity advocacy share the same ultimate goal: helping every autistic person flourish. While understanding autism&rsquo;s biological pathways unlocks better medical care, faster answers, and relief from distressing co-occurring challenges, autism itself is not a disease requiring a &ldquo;cure&rdquo;—it is a natural human neurological variation deserving <strong className="bg-[#ffd166] text-[#0c264d] px-1.5 py-0.5 rounded font-bold">acceptance, accommodation, and lifelong support</strong>.
            </p>
          </div>
        </div>
      </section>

      {/* BOTTOM BACK BUTTON (V5.29 COMPACT LABEL RULE) */}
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

      {/* ===== REFERENCES SECTION (FLUSH, SELF-CONTAINED, V5.29 CLEAN CITATION FORMAT) ===== */}
      <div className="clear-both mt-16 font-spartan">
        <h3 className="font-bold mb-5 text-xl text-[#0c264d]">References</h3>

        {/* CITED STUDIES: GREEN (Order of First Appearance) */}
        <div className="mb-6">
          <h4 className="text-sm uppercase tracking-wider text-[#10b981] font-bold mb-3 border-b border-[#10b981] border-opacity-20 pb-1">
            Cited Studies &amp; Statistics
          </h4>
          <div
            className="text-xs space-y-3 text-slate-600 leading-relaxed text-left"
            style={{ textIndent: 0 }}
          >
            <p>
              1. Lord, C., et al. (2018). Autism spectrum disorder. <i>The Lancet</i>.
            </p>
            <p>
              2. Litman, A., Sauerwald, N., Snyder, L. G., et al. (2025). Decomposition of phenotypic heterogeneity in autism reveals underlying genetic programs. <i>Nature Genetics</i>.
            </p>
            <p>
              3. Avila, M. N., Jung, S., Satterstrom, F. K., et al. (2026). Deleterious coding variation associated with autism is shared across ancestries. <i>Nature Medicine</i>.
            </p>
            <p>
              4. Zhang, X., Grove, J., Gu, Y., et al. (2025). Polygenic and developmental profiles of autism differ by age at diagnosis. <i>Nature</i>.
            </p>
            <p>
              5. Jones, W., Klaiman, C., Richardson, S., et al. (2023). Eye-Tracking&ndash;Based Measurement of Social Visual Engagement Compared With Expert Clinical Diagnosis of Autism. <i>JAMA</i>.
            </p>
            <p>
              6. Mahecha Ballesteros, A. C., García Bello, J. V., González Zuñiga, E. S., et al. (2026). From Data to Early Diagnosis: Artificial Intelligence as a Tool to Support Screening and Detection of Autism Spectrum Disorder in Childhood. <i>Current Psychiatry Reports</i>.
            </p>
            <p>
              7. Gordon, A., Yoon, S.-J., Bicks, L. K., et al. (2026). Developmental convergence and divergence in human stem cell models of autism. <i>Nature</i>.
            </p>
            <p>
              8. Chen, G. T., Nair, G., Osorio, A. J., et al. (2026). Enhancer-targeted CRISPR-A rescues haploinsufficiency and mutant phenotypes in organoid models of autism. <i>Nature Neuroscience</i>.
            </p>
            <p>
              9. Hipp, J. F., Bacino, C. A., Bird, L. M., et al. (2025). The UBE3A-ATS antisense oligonucleotide rugonersen in children with Angelman syndrome: a phase 1 trial. <i>Nature Medicine</i>.
            </p>
            <p>
              10. Segura, P., Pagani, M., Bishop, S. L., et al. (2025). Connectome-based symptom mapping and in silico related gene expression in children with autism and/or attention-deficit/hyperactivity disorder. <i>Molecular Psychiatry</i>.
            </p>
            <p>
              11. Burrows, C. A., et al. (2025). Sex-Related Measurement Bias in Autism Spectrum Disorder Symptoms in the Baby Siblings Research Consortium. <i>JAMA Network Open</i>.
            </p>
            <p>
              12. Vivanti, G., et al. (2025). Prevalence of Dementia Among US Adults With Autism Spectrum Disorder. <i>JAMA Network Open</i>.
            </p>
            <p>
              13. Kelson, E., &amp; Dorstyn, D. (2025). Telehealth as a psychological intervention for caregivers of children with neurodevelopmental disorders: A systematic review with effect sizes. <i>Journal of Autism and Developmental Disorders</i>.
            </p>
            <p>
              14. Pellicano, E., &amp; den Houting, J. (2022). Annual Research Review: Shifting from &lsquo;normal science&rsquo; to neurodiversity in autism science. <i>Journal of Child Psychology and Psychiatry</i>.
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
              American Psychiatric Association. (2022). <i>Diagnostic and Statistical Manual of Mental Disorders</i> (5th ed., text rev.). American Psychiatric Publishing.
            </li>
            <li>
              Chapman, R., &amp; Carel, H. (2022). Neurodiversity, epistemic injustice, and the good human life. <i>Journal of Social Philosophy</i>.
            </li>
            <li>
              Kapp, S. K. (Ed.). (2020). <i>Autistic Community and the Neurodiversity Movement: Stories from the Frontline</i>. Palgrave Macmillan.
            </li>
            <li>
              Lyall, K., et al. (2017). The changing epidemiology of autism spectrum disorders. <i>Annual Review of Public Health</i>.
            </li>
            <li>
              Stankovic, I., Smit, P., Cross, J., et al. (2025). Extracellular vesicle profiling reveals novel autism signatures in patient-derived forebrain organoids. <i>Translational Psychiatry</i>.
            </li>
          </ul>
        </div>
      </div>
    </article>
  );
}