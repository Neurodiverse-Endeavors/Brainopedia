import { ImageWithFallback } from '../../../../components/figma/ImageWithFallback';
import { Zap, RefreshCw, Brain, Microscope } from 'lucide-react';

interface EpigeneticsProps {
  setCurrentArticle?: (article: string) => void;
}

const mechanismsAndFactors = [
  {
    name: 'DNA Methylation',
    tag: 'Mechanism',
    subtitle: 'Chemical Tags That Dial Gene Activity Up or Down',
    citation: '2',
    stripe: 'bg-[#0c264d]',
    tagClass: 'bg-[#0c264d] text-[#2abcd4]',
    summary:
      'Methyl groups attach to specific spots along DNA—often near gene promoter regions—to regulate how actively a gene is read without changing a single base letter. Consistent methylation differences affecting synaptic signaling and GABAergic pathways are being studied as potential biological markers in autism research.',
  },
  {
    name: 'Histone Modification',
    tag: 'Mechanism',
    subtitle: 'Reshaping How Tightly DNA Is Packaged in Cells',
    stripe: 'bg-[#2abcd4]',
    tagClass: 'bg-[#2abcd4] text-[#0c264d]',
    summary:
      'DNA wraps tightly around spool-like proteins called histones. Chemical adjustments to these histone spools loosen or tighten chromatin structure, controlling whether nearby neurodevelopmental genes are accessible to cellular machinery during early brain growth.',
  },
  {
    name: 'Valproic Acid (VPA) Exposure',
    tag: 'Prenatal Factor',
    subtitle: 'Rapid Transcriptome & Histone-Inhibition Effects',
    citation: '1, 5',
    stripe: 'bg-[#0c264d]',
    tagClass: 'bg-[#0c264d] text-[#2abcd4]',
    summary:
      'Valproic acid—an anti-seizure medication known to inhibit histone deacetylases—is one of the clearest documented prenatal epigenetic factors linked to elevated likelihood of autism. Recent transcriptomic and animal-model studies show rapid shifts in fetal brain gene expression, altered DNA methylation, and upregulated ADAM10 pathways following in utero exposure.',
  },
  {
    name: 'Prenatal Maternal Stress',
    tag: 'Prenatal Factor',
    subtitle: 'HPA-Axis & Longitudinal Cohort Evidence',
    citation: '3, 4',
    stripe: 'bg-[#2abcd4]',
    tagClass: 'bg-[#2abcd4] text-[#0c264d]',
    summary:
      'Longitudinal research such as Project Ice Storm demonstrates that DNA methylation changes can partially mediate links between severe prenatal maternal stress and later autism-related traits in adolescents, with recent studies highlighting convergence on genes governing the hypothalamic-pituitary-adrenal (HPA) stress-response axis.',
  },
];

export function Epigenetics({ setCurrentArticle }: EpigeneticsProps) {
  return (
    <article className="space-y-8 text-[#0c264d] font-spartan max-w-6xl mx-auto w-full min-w-0">
      {/* ===== PAGE HEADER ===== */}
      <div className="pb-6 border-b-4 border-[#0c264d] mb-10 mt-6 flex flex-col md:flex-row md:items-start justify-between gap-6">
        <h1 className="text-3xl font-normal text-[#0c264d]">
          Epigenetics and Autism Spectrum Disorder
        </h1>
        <button
          type="button"
          onClick={() => setCurrentArticle?.('autism-causes')}
          className="bg-[#ffd166] hover:bg-[#0c264d] text-[#0c264d] hover:text-white font-normal py-3 px-6 rounded-lg transition-colors duration-200 flex items-center gap-2 whitespace-nowrap shrink-0 shadow-sm self-start text-sm"
        >
          <span className="text-xl">←</span>
          Back to Causes
        </button>
      </div>

      {/* ==========================================
          SECTION 1: OVERVIEW & CORE CONNECTIONS (Cyan #2abcd4 — Wide Horizontal Feature Blocks)
      ========================================== */}
      <section className="bg-[#2abcd4]/20 border-2 border-[#2abcd4] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          How Epigenetics Connects Genes and Environment
        </h2>

        <ImageWithFallback
          src="/images/autism/autism-causes-epigenetics.webp"
          alt="Epigenetic mechanisms in autism"
          className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#2abcd4]"
        />

        <p className="text-sm text-slate-700 leading-relaxed text-center mb-8 max-w-3xl mx-auto">
          Epigenetics—the study of how gene expression is regulated without altering the underlying DNA sequence—has emerged as an important framework for understanding Autism Spectrum Disorder (ASD). Acting as a molecular bridge between inherited genetic predisposition and prenatal or early-life environmental conditions, epigenetic mechanisms help explain how diverse neurodevelopmental trajectories unfold across the autism spectrum.
        </p>

        {/* 3 Wide Horizontal Feature Blocks — Alternating Navy & Cyan Smaller Double-Ring Badges */}
        <div className="max-w-5xl mx-auto space-y-4">
          {/* Standard Badge (Navy + Cyan Ring) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="w-10 h-10 rounded-full bg-[#0c264d] text-[#2abcd4] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#2abcd4] mt-0.5">
              <Zap className="w-5 h-5 text-[#2abcd4]" color="#2abcd4" strokeWidth={2.25} />
            </div>
            <div className="pr-2 flex-1 min-w-0">
              <h3 className="text-[#0c264d] font-bold text-base mb-1">
                Gene–Environment Bridge
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed">
                Epigenetic markers help mediate how genetic susceptibility interacts with prenatal factors—such as advanced parental age, maternal immune activation, nutrition, and environmental exposures—during early fetal neurodevelopment.
              </p>
            </div>
          </div>

          {/* Inverted Twin Badge (Cyan + Navy Ring) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]"></div>
            <div className="w-10 h-10 rounded-full bg-[#2abcd4] text-[#0c264d] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0c264d] mt-0.5">
              <RefreshCw className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
            </div>
            <div className="pr-2 flex-1 min-w-0">
              <h3 className="text-[#0c264d] font-bold text-base mb-1">
                Dynamic &amp; Potentially Reversible Marks
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed">
                Unlike fixed alterations in the DNA sequence itself, epigenetic tags can shift over time in response to biological and environmental cues—a flexibility researchers study closely to better understand co-occurring health pathways and personalized support strategies.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup>
              </p>
            </div>
          </div>

          {/* Standard Badge (Navy + Cyan Ring) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="w-10 h-10 rounded-full bg-[#0c264d] text-[#2abcd4] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#2abcd4] mt-0.5">
              <Brain className="w-5 h-5 text-[#2abcd4]" color="#2abcd4" strokeWidth={2.25} />
            </div>
            <div className="pr-2 flex-1 min-w-0">
              <h3 className="text-[#0c264d] font-bold text-base mb-1">
                Critical Windows in Brain Development
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed">
                Epigenetic remodeling is especially active during early prenatal and postnatal periods in genes that guide neural migration and synaptic connectivity, making the timing of biological influences just as meaningful as the factor itself.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION 2: MECHANISMS & PRENATAL FACTORS (Navy #0c264d — Icon-Free Split-Rail Dossier)
      ========================================== */}
      <section className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Key Epigenetic Mechanisms &amp; Studied Prenatal Factors
        </h2>

        <p className="text-sm text-slate-700 leading-relaxed text-center mb-8 max-w-3xl mx-auto">
          Rather than acting as a single on/off switch, epigenetic regulation operates through multiple molecular layers that respond to cellular and prenatal conditions. Below are two primary biological mechanisms alongside two well-studied prenatal exposures in current literature.
        </p>

        {/* Icon-Free Split-Rail Dossier (Strict Navy Outer Card Rule — Zero Inner Icons/Dots) */}
        <div className="max-w-5xl mx-auto space-y-4">
          {mechanismsAndFactors.map((item) => (
            <div
              key={item.name}
              className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-gray-200"
            >
              <div className={`absolute left-0 top-0 bottom-0 w-1.5 ${item.stripe}`}></div>
              <div className="lg:col-span-4 min-w-0 bg-[#f4f4f4]/70 p-5 pl-6 flex flex-col justify-center gap-2">
                <span
                  className={`${item.tagClass} text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0 self-start`}
                >
                  {item.tag}
                </span>
                <h3 className="text-[#0c264d] font-bold text-base">
                  {item.name}
                  {item.citation && (
                    <sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">
                      {item.citation}
                    </sup>
                  )}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">{item.subtitle}</p>
              </div>
              <div className="lg:col-span-8 min-w-0 p-5 flex items-center">
                <p className="text-sm text-slate-700 leading-relaxed">{item.summary}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ==========================================
          SECTION 3: FEATURED VIDEO RESOURCE (Cyan #2abcd4 — V5 Style B Video Card + Bare Icon Note)
      ========================================== */}
      <section className="bg-[#2abcd4]/20 border-2 border-[#2abcd4] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Epigenetics in Action
        </h2>

        {/* V5 Style B: Dark Slate Feature Card */}
        <div className="bg-slate-900 p-6 rounded-lg shadow-lg max-w-2xl mx-auto w-full my-6">
          <h3 className="text-white font-bold mb-4 text-xl text-center font-spartan">
            Video: What Makes Identical Twins Different?
          </h3>
          <div className="relative w-full overflow-hidden pt-[56.25%] rounded-md shadow-2xl">
            <iframe
              className="absolute top-0 left-0 w-full h-full"
              src="https://www.youtube.com/embed/fp-XHU3_V5w?rel=0"
              title="What Makes Identical Twins Different?"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </div>

        {/* Bare Open High-Contrast Icon Takeaway Strip */}
        <div className="max-w-2xl mx-auto bg-white p-5 rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
          <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
          <div className="pl-2 flex flex-col sm:flex-row items-start gap-4">
            <Microscope
              className="w-6 h-6 text-[#0c264d] shrink-0 mt-0.5"
              color="#0c264d"
              strokeWidth={2.25}
            />
            <p className="text-xs text-slate-700 leading-relaxed">
              <strong className="text-[#0c264d]">Why Twins Matter in Autism Research:</strong> Identical twins share virtually identical DNA yet can still differ in autistic traits or support needs. This video illustrates how epigenetic tags—like DNA methylation—accumulate over time and alter how the same genetic blueprint is expressed.
            </p>
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION 4: FUTURE HORIZONS (Navy #0c264d — Icon-Free 3D Accent Cards)
      ========================================== */}
      <section className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Future Horizons: Biomarkers &amp; Targeted Research
        </h2>

        <p className="text-sm text-slate-700 leading-relaxed text-center mb-8 max-w-3xl mx-auto">
          Epigenetic autism research is still largely exploratory, but rapid advances in genomic sequencing are opening new questions about earlier identification and individualized medical support for co-occurring challenges.
        </p>

        {/* Icon-Free 3D Accent Border Cards (Strict Navy Outer Card Rule — Zero Inner Icons/Dots) */}
        <div className="max-w-5xl mx-auto space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Card 1: Navy Stripe */}
            <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
              <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
              <div className="pl-2">
                <h3 className="text-[#0c264d] font-bold text-base mb-1 border-b border-gray-100 pb-1">
                  Peripheral Blood Signatures
                </h3>
                <p className="text-sm text-slate-700 leading-relaxed">
                  Scientists are examining whether specific DNA methylation patterns detectable in peripheral blood partially reflect neurodevelopmental pathways—investigating whether non-invasive biological markers could eventually complement behavioral evaluations for earlier access to support.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup>
                </p>
              </div>
            </div>

            {/* Card 2: Cyan Stripe */}
            <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
              <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]"></div>
              <div className="pl-2">
                <h3 className="text-[#0c264d] font-bold text-base mb-1 border-b border-gray-100 pb-1">
                  Emerging &ldquo;Epidrug&rdquo; Research
                </h3>
                <p className="text-sm text-slate-700 leading-relaxed">
                  Preclinical researchers are exploring pharmacological agents—often called &ldquo;epidrugs&rdquo;—designed to adjust disrupted methylation or histone-acetylation patterns.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup> These studies remain in early experimental stages and are not clinical treatments.
                </p>
              </div>
            </div>
          </div>

          {/* Full-Width Neurodiversity-Affirming Context Card */}
          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="pl-2">
              <h3 className="text-[#0c264d] font-bold text-base mb-1 border-b border-gray-100 pb-1">
                Keeping Science Grounded in Autistic Wellbeing
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed">
                From a neurodiversity-affirming perspective, studying epigenetics is about understanding human brain variation, clarifying prenatal safety, and improving care for distressing co-occurring conditions (such as seizures, sleep disruption, or severe anxiety)—not seeking to erase autistic identity or blame parents for a child&apos;s neurotype.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* --- BOTTOM BACK BUTTON --- */}
      <div className="mt-8 mb-12 flex justify-end w-full clear-both">
        <button
          type="button"
          onClick={() => setCurrentArticle?.('autism-causes')}
          className="bg-[#ffd166] hover:bg-[#0c264d] text-[#0c264d] hover:text-white font-normal py-3 px-6 rounded-lg transition-colors duration-200 flex items-center gap-2 whitespace-nowrap shrink-0 shadow-sm text-sm"
        >
          <span className="text-xl">←</span>
          Back to Causes
        </button>
      </div>

      {/* ===== REFERENCES SECTION ===== */}
      <div className="clear-both mt-16 font-spartan">
        <h3 className="font-bold mb-5 text-xl text-[#0c264d]">References</h3>

        {/* CITED STUDIES: GREEN (Chronological Order) */}
        <div className="mb-6">
          <h4 className="text-sm uppercase tracking-wider text-[#10b981] font-bold mb-3 border-b border-[#10b981] border-opacity-20 pb-1">
            Cited Studies &amp; Statistics
          </h4>
          <div className="text-xs space-y-3 text-slate-600 leading-relaxed" style={{ textIndent: 0 }}>
            <p>1. Dorsey, S. G., et al. (2024). Rapid effects of valproic acid on the fetal brain transcriptome: Implications for brain development and autism. <i>Translational Psychiatry</i>.</p>
            <p>2. Gholamalizadeh, H., et al. (2024). DNA methylation in autism spectrum disorders: Biomarker or pharmacological target? <i>Brain Sciences</i>.</p>
            <p>3. Cao-Lei, L., et al. (2025). DNA methylation mediates the association between prenatal maternal stress and the broad autism phenotype in human adolescents: Project Ice Storm. <i>International Journal of Molecular Sciences</i>.</p>
            <p>4. Han, E., et al. (2025). The convergence of early-life stress and autism spectrum disorder on the epigenetics of genes key to the HPA axis. <i>Biology</i>.</p>
            <p>5. Yang, J., et al. (2025). Prenatal exposure to valproic acid induces increased autism-like behaviors and impairment of learning and memory functions in rat offspring by upregulating ADAM10 expression. <i>Neurochemical Research</i>.</p>
          </div>
        </div>

        {/* BACKGROUND SOURCES: CYAN */}
        <div>
          <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
            Background Sources
          </h4>
          <ul className="list-none text-xs space-y-3 text-slate-600 leading-relaxed p-0 m-0" style={{ textIndent: 0 }}>
            <li>Arca, G., et al. (2024). Intercontinental insights into ASD: A synthesis of DNA methylation and environment. <i>Environmental Epigenetics</i>.</li>
            <li>Grazioli, S., et al. (2025). Epigenetic changes and their potential reversibility in mental health. <i>Clinical Epigenetics</i>.</li>
            <li>Herrera, M. L., et al. (2024). Targeting epigenetic dysregulation in autism spectrum disorders. <i>Trends in Molecular Medicine</i>.</li>
            <li>Park, J., &amp; Kim, J. W. (2024). Epigenetic insights into ASD: DNA methylation in promoter regions and blood samples. <i>Clinical Psychopharmacology and Neuroscience</i>.</li>
          </ul>
        </div>
      </div>
    </article>
  );
}