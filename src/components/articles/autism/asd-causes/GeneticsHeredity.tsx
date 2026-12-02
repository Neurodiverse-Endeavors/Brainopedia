import { ImageWithFallback } from '../../../../components/figma/ImageWithFallback';
import {
  Users,
  GitBranch,
  Sparkles,
  Layers,
  Dna,
  Network,
  FileCode2,
  Compass,
  Activity,
  Microscope,
  ArrowRight,
} from 'lucide-react';

interface GeneticsHeredityProps {
  setCurrentArticle?: (id: string) => void;
}

export function GeneticsHeredity({ setCurrentArticle }: GeneticsHeredityProps) {
  return (
    <article className="space-y-8 text-[#0c264d] font-spartan max-w-full w-full min-w-0 animate-in fade-in duration-300">
      {/* SECTION 1: GENETIC FACTORS & HERITABILITY (DARK CYAN CARD + INVERTED ROUNDED-SQUARE BADGES) */}
      <div className="bg-[#0A9DC4]/15 border-2 border-[#0A9DC4] rounded-xl p-4 sm:p-6 shadow-sm">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Genetic Factors
        </h2>

        <ImageWithFallback
          src="/images/autism/autism-causes-Geneticstab-dna.webp"
          alt="Genetic representation of autism"
          className="block mx-auto w-full max-w-md h-auto mb-6 rounded-lg shadow-sm border border-[#0A9DC4] bg-white"
        />

        <p className="text-sm text-slate-700 leading-relaxed text-center max-w-3xl mx-auto mb-8">
          Genetics play a substantial role in autism, with heritability estimates ranging from 70–90%.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1, 2</sup> However, autism genetics are extraordinarily complex and involve many different genes working together rather than a single &ldquo;autism gene.&rdquo;
        </p>

        <div className="bg-white p-5 sm:p-6 rounded-xl border border-[#0A9DC4]/50 shadow-sm max-w-5xl mx-auto">
          <h3 className="text-[#0c264d] font-bold mb-2 text-lg text-center">
            Heritability Evidence
          </h3>
          <p className="text-sm mb-6 text-slate-700 text-center">
            Multiple lines of evidence demonstrate the genetic basis of autism:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Standard Navy Badge */}
            <div className="p-5 bg-[#f4f4f4]/70 rounded-xl border-t-4 border-[#0c264d] flex flex-col items-center text-center">
              <div className="w-10 h-10 rounded-lg bg-[#0c264d] text-white flex items-center justify-center shrink-0 shadow-sm mb-3">
                <Users className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-[#0c264d] mb-1 text-sm">Twin Studies</h4>
              <p className="text-xs text-slate-700 leading-relaxed">
                Identical twins have 60–90% concordance for autism, compared to 0–30% for fraternal twins.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup>
              </p>
            </div>

            {/* Inverted Dark Cyan Badge */}
            <div className="p-5 bg-[#f4f4f4]/70 rounded-xl border-t-4 border-[#0A9DC4] flex flex-col items-center text-center">
              <div className="w-10 h-10 rounded-lg bg-[#0A9DC4] text-white flex items-center justify-center shrink-0 shadow-sm mb-3">
                <GitBranch className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-[#0c264d] mb-1 text-sm">Recurrence Likelihood</h4>
              <p className="text-xs text-slate-700 leading-relaxed">
                Families with one autistic child have approximately a 20% chance of having another autistic child.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup>
              </p>
            </div>

            {/* Standard Navy Badge */}
            <div className="p-5 bg-[#f4f4f4]/70 rounded-xl border-t-4 border-[#0c264d] flex flex-col items-center text-center">
              <div className="w-10 h-10 rounded-lg bg-[#0c264d] text-white flex items-center justify-center shrink-0 shadow-sm mb-3">
                <Sparkles className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-[#0c264d] mb-1 text-sm">Broader Autism Phenotype</h4>
              <p className="text-xs text-slate-700 leading-relaxed">
                Family members often share subclinical autistic traits—such as detail focus or sensory preferences—even without a full diagnosis.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* SECTION 2: THE POLYGENIC & EPIGENETIC REALITY (NAVY CARD + LOOPING VIDEO + ICON-FREE 3D ACCENT CARDS) */}
      <div className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-4 sm:p-6 shadow-sm space-y-6">
        <h2 className="text-[#0c264d] font-bold text-2xl text-center">
          The Polygenic &amp; Epigenetic Reality
        </h2>

        {/* Wide Looping Video with ImageWithFallback Backup */}
        <div className="mx-auto w-full max-w-3xl rounded-lg shadow-sm overflow-hidden bg-white border border-[#0c264d] p-2">
          <video
            autoPlay
            loop
            muted
            playsInline
            poster="/images/autism/autism-causes-genetics-polygenic.webp"
            className="w-full h-auto object-contain rounded-md"
            aria-label="Animation illustrating multiple genes involved in autism"
          >
            <source
              src="/images/autism/autism-causes-genetics-polygenic.mp4"
              type="video/mp4"
            />
            <ImageWithFallback
              src="/images/autism/autism-causes-genetics-polygenic.webp"
              alt="Multiple genes involved in autism"
              className="block mx-auto w-full max-w-full h-auto rounded-md object-contain"
            />
          </video>
        </div>

        <p className="text-sm text-slate-700 leading-relaxed text-center max-w-3xl mx-auto">
          Autism is highly <strong className="text-[#0c264d]">polygenic</strong>, meaning it rarely stems from a single genetic mutation. Instead, it typically arises from the combined effects of thousands of common genetic variants scattered across the genome. While each variant individually contributes a tiny fraction to the overall likelihood, their cumulative effect creates the foundation for autism.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">4</sup>
        </p>

        {/* Soundboard Analogy (Icon-Free 3D Accent Card) */}
        <div className="bg-white p-5 sm:p-6 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden max-w-4xl mx-auto">
          <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]" />
          <div className="pl-2 space-y-4">
            <h3 className="text-[#0c264d] font-bold text-lg text-center border-b border-gray-100 pb-2">
              The Soundboard Analogy
            </h3>

            <ImageWithFallback
              src="/images/autism/autism-causes-genetics-soundboard.webp"
              alt="Light switch versus audio soundboard analogy for genetics"
              className="block mx-auto w-full max-w-md h-auto rounded-lg shadow-sm border border-[#0c264d] bg-white"
            />

            <p className="text-sm text-slate-700 leading-relaxed">
              To understand what polygenic means, it helps to compare it to how we traditionally learn about genetics. Many genetic conditions are caused by a single mutation—like flipping an <strong className="text-[#0c264d]">on/off light switch</strong>. Polygenic inheritance is completely different; it operates like a massive <strong className="text-[#0c264d]">audio mixing board</strong> with thousands of tiny sliders.
            </p>

            <p className="text-sm text-slate-700 leading-relaxed">
              Pushing just one slider up a fraction of a millimeter doesn&rsquo;t change the song, which is why everyone carries some of these genetic variants. However, if you adjust thousands of specific sliders at once, you completely alter the acoustics, the bass, and the final sound of the track. In autism, it is the cumulative &ldquo;load&rdquo; of these thousands of tiny variations that shapes neurodevelopment.
            </p>
          </div>
        </div>

        {/* Epigenetics Bridge (Icon-Free 3D Accent Card) */}
        <div className="bg-white p-5 sm:p-6 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden max-w-4xl mx-auto">
          <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]" />
          <div className="pl-2 space-y-4">
            <p className="text-sm text-slate-700 leading-relaxed">
              However, DNA is not destiny. Environmental factors constantly interact with this genetic predisposition through a mechanism called <strong className="text-[#0c264d]">epigenetics</strong>. Epigenetic processes act like molecular switches that can physically turn specific genes on or off based on environmental exposures (such as maternal stress, nutrition, or environmental toxins) without ever altering the underlying DNA sequence itself.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">5</sup>
            </p>
            <button
              onClick={() => setCurrentArticle?.('autism-epigenetics')}
              className="px-4 py-2 bg-[#ffd166] text-[#0c264d] rounded-lg hover:bg-[#0c264d] hover:text-white transition-colors font-bold text-sm shadow-sm"
            >
              Read more →
            </button>
          </div>
        </div>
      </div>

      {/* SECTION 3: GENETIC ARCHITECTURE (DARK CYAN CARD + INVERTED DOUBLE-RING BADGES) */}
      <div className="bg-[#0A9DC4]/15 border-2 border-[#0A9DC4] rounded-xl p-4 sm:p-6 shadow-sm">
        <h2 className="text-[#0c264d] font-bold mb-4 text-2xl text-center">
          Genetic Architecture
        </h2>

        <p className="text-sm text-slate-700 leading-relaxed text-center max-w-3xl mx-auto mb-8">
          Because autism is genetically heterogeneous, different genetic variations can converge on similar neurodevelopmental outcomes—a large study of multiplex families identified 152 distinct associated genes.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">4</sup>
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 max-w-5xl mx-auto">
          {/* Standard Navy Double Ring */}
          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 flex flex-col items-center text-center">
            <div className="w-10 h-10 rounded-full bg-[#0c264d] text-white flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0A9DC4] mb-3">
              <Layers className="w-5 h-5" />
            </div>
            <h3 className="text-[#0c264d] font-bold text-sm mb-1">Common Variants</h3>
            <p className="text-xs text-slate-700 leading-relaxed">
              Many small-effect variations shared widely across the general population that accumulate to shape developmental likelihood.
            </p>
          </div>

          {/* Inverted Dark Cyan Double Ring */}
          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 flex flex-col items-center text-center">
            <div className="w-10 h-10 rounded-full bg-[#0A9DC4] text-white flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0c264d] mb-3">
              <Dna className="w-5 h-5" />
            </div>
            <h3 className="text-[#0c264d] font-bold text-sm mb-1">Rare Variants</h3>
            <p className="text-xs text-slate-700 leading-relaxed">
              Uncommon single-gene changes or large copy number variants (CNVs) that carry much larger individual neurological effects.
            </p>
          </div>

          {/* Standard Navy Double Ring */}
          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 flex flex-col items-center text-center">
            <div className="w-10 h-10 rounded-full bg-[#0c264d] text-white flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0A9DC4] mb-3">
              <Network className="w-5 h-5" />
            </div>
            <h3 className="text-[#0c264d] font-bold text-sm mb-1">Gene Interactions</h3>
            <p className="text-xs text-slate-700 leading-relaxed">
              Multiple genes interacting simultaneously across overlapping brain-development networks to shape each person&rsquo;s profile.
            </p>
          </div>
        </div>
      </div>

      {/* SECTION 4: DE NOVO MUTATIONS (NAVY CARD + CENTERED w-96 GRAPHIC + EXPANDED ICON-FREE 3D ACCENT CARDS) */}
      <div className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-4 sm:p-6 shadow-sm space-y-6">
        <h2 className="text-[#0c264d] font-bold text-2xl text-center">
          De Novo Mutations in Autism
        </h2>

        <ImageWithFallback
          src="/images/autism/autism-causes-DNAhelixGenetics.webp"
          alt="DNA Helix illustrating spontaneous mutations"
          className="block mx-auto w-96 max-w-full h-auto rounded-lg shadow-sm border border-[#0c264d] bg-white"
        />

        <p className="text-sm text-slate-700 leading-relaxed text-center max-w-3xl mx-auto">
          <strong className="text-[#0c264d]">De novo mutations</strong> are genetic changes that appear for the very first time in a child rather than being inherited from either parent. These spontaneous variations arise during reproductive cell formation or early embryonic development.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">6</sup>
        </p>

        {/* Whole Genome Sequencing Findings (Icon-Free 3D Accent Card) */}
        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden max-w-5xl mx-auto">
          <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]" />
          <div className="pl-2">
            <h3 className="text-[#0c264d] font-bold text-sm mb-2 border-b border-gray-100 pb-1">
              Whole Genome Sequencing Findings
            </h3>
            <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed">
              <li>
                <strong className="text-[#0c264d]">Simplex Families (one autistic child):</strong> Spontaneous <i>de novo</i> mutations contribute to approximately 52–67% of cases.
              </li>
              <li>
                <strong className="text-[#0c264d]">Multiplex Families (multiple autistic relatives):</strong> Play a significantly smaller role than inherited polygenic factors.
              </li>
              <li>
                <strong className="text-[#0c264d]">Overall Contribution:</strong> Contribute to approximately 30–39% of all autism cases.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">6</sup>
              </li>
            </ul>
          </div>
        </div>

        {/* Expanded Mutation Types (3 Icon-Free 3D Accent Cards) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-5xl mx-auto">
          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]" />
            <div className="pl-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-1.5 border-b border-gray-100 pb-1">
                Point Mutations (SNVs)
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                Single-letter DNA base changes (single nucleotide variants) inside protein-coding genes. These include <strong className="text-[#0c264d]">missense</strong> variants (swapping one amino acid for another) and <strong className="text-[#0c264d]">protein-truncating</strong> variants (inserting an early stop signal). Large-scale exome sequencing of over 35,000 samples identified 102 high-confidence autism-associated genes—including <i>CHD8</i>, <i>SCN2A</i>, and <i>SYNGAP1</i>—heavily enriched for damaging <i>de novo</i> point mutations.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">7</sup>
              </p>
            </div>
          </div>

          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]" />
            <div className="pl-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-1.5 border-b border-gray-100 pb-1">
                Copy Number Variants (CNVs)
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                Structural changes where large segments of a chromosome—often spanning thousands to millions of base pairs and multiple genes—are deleted (missing a copy) or duplicated (carrying an extra copy). Genomic studies show <i>de novo</i> CNVs occur roughly three times more often in autistic individuals than in non-autistic siblings, with recurrent regions such as <strong className="text-[#0c264d]">16p11.2</strong>, <strong className="text-[#0c264d]">15q11–q13</strong>, and <strong className="text-[#0c264d]">22q11.2</strong> strongly linked to neurodevelopmental differences.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">8</sup>
              </p>
            </div>
          </div>

          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]" />
            <div className="pl-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-1.5 border-b border-gray-100 pb-1">
                Intronic &amp; Non-Coding Variants
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                Variations outside protein-coding regions—within introns (sequences spliced out during RNA processing), gene promoters, and distal enhancers—that alter RNA splicing or control <strong className="text-[#0c264d]">when, where, and how strongly</strong> a gene is expressed in the developing brain. Whole-genome sequencing and deep-learning analyses confirm that <i>de novo</i> regulatory and intronic mutations contribute measurably to autism likelihood.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">6, 9</sup>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* SECTION 5: AFFECTED PATHWAYS & ASSOCIATED SYNDROMES (DARK CYAN CARD + INVERTED DOUBLE RINGS & 2-COLOR DIAMONDS) */}
      <div className="bg-[#0A9DC4]/15 border-2 border-[#0A9DC4] rounded-xl p-4 sm:p-6 shadow-sm space-y-6">
        <h2 className="text-[#0c264d] font-bold text-2xl text-center">
          Affected Biological Pathways &amp; Associated Syndromes
        </h2>

        <p className="text-sm text-slate-700 leading-relaxed text-center max-w-3xl mx-auto">
          Although hundreds of distinct genes are linked to autism, they do not act randomly—they cluster tightly around five foundational neurodevelopmental pathways that guide how brain cells organize and communicate:<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">7, 10</sup>
        </p>

        {/* Expanded 5 Affected Pathways (Horizontal Left-Icon Feature Cards — Inverted Navy/Dark Cyan Double Rings) */}
        <div className="space-y-4 max-w-5xl mx-auto">
          {/* 1. Synaptic Function (Standard Navy Badge) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]" />
            <div className="w-12 h-12 rounded-full bg-[#0c264d] text-white flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0A9DC4]">
              <Network className="w-6 h-6" />
            </div>
            <div className="pr-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-1">Synaptic Function</h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                Many high-confidence autism genes encode synaptic scaffolding proteins (such as <i>SHANK3</i> and <i>SYNGAP1</i>), cell-adhesion molecules (<i>NRXN1</i>, <i>NLGN3</i>), and voltage-gated ion channels (<i>SCN2A</i>). These proteins build, stabilize, and fine-tune the microscopic junctions where neurons exchange signals—directly shaping synaptic plasticity, learning, and sensory integration.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">7, 10</sup>
              </p>
            </div>
          </div>

          {/* 2. Chromatin Remodeling (Inverted Dark Cyan Badge) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]" />
            <div className="w-12 h-12 rounded-full bg-[#0A9DC4] text-white flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0c264d]">
              <Layers className="w-6 h-6" />
            </div>
            <div className="pr-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-1">Chromatin Remodeling</h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                Chromatin remodelers—including leading autism-associated genes such as <i>CHD8</i>, <i>ARID1B</i>, and <i>ADNP</i>—control how tightly DNA winds around histone spools inside the cell nucleus. By physically opening or closing specific regions of DNA during prenatal growth, chromatin remodeling determines which neural development genes can be read and activated at each stage.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">10</sup>
              </p>
            </div>
          </div>

          {/* 3. Transcriptional Regulation (Standard Navy Badge) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]" />
            <div className="w-12 h-12 rounded-full bg-[#0c264d] text-white flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0A9DC4]">
              <FileCode2 className="w-6 h-6" />
            </div>
            <div className="pr-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-1">Transcriptional Regulation</h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                Transcription factors and RNA-binding proteins—such as <i>FOXP1</i>, <i>TBR1</i>, and the Fragile X regulator <i>FMR1</i>—act like molecular conductors, coordinating the timing and volume of hundreds of downstream genes at once. Variations in a single master transcriptional regulator can ripple across entire networks of early cortical development genes.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">7, 10</sup>
              </p>
            </div>
          </div>

          {/* 4. Neuronal Migration (Inverted Dark Cyan Badge) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]" />
            <div className="w-12 h-12 rounded-full bg-[#0A9DC4] text-white flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0c264d]">
              <Compass className="w-6 h-6" />
            </div>
            <div className="pr-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-1">Neuronal Migration</h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                During mid-fetal development (roughly weeks 10–24 of gestation), newly formed neurons migrate outward along radial glial fibers to build the six-layered cerebral cortex. Co-expression network studies highlight deep-layer cortical projection neurons and migration/guidance genes (such as <i>TBR1</i>, <i>RELN</i>, and <i>CNTNAP2</i>) as key sites where early architectural wiring diverges.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">11</sup>
              </p>
            </div>
          </div>

          {/* 5. Neurotransmitter Systems (Standard Navy Badge) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]" />
            <div className="w-12 h-12 rounded-full bg-[#0c264d] text-white flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0A9DC4]">
              <Activity className="w-6 h-6" />
            </div>
            <div className="pr-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-1">Neurotransmitter Systems</h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                Variations in genes encoding excitatory glutamate receptors (such as <i>GRIN2B</i>), inhibitory GABA receptor subunits (such as <i>GABRB3</i>), and neuromodulators like serotonin and oxytocin influence the brain&rsquo;s Excitation/Inhibition (E/I) balance—helping explain heightened sensory reactivity, distinct processing thresholds, and differences in nervous-system regulation.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">7, 12</sup>
              </p>
            </div>
          </div>
        </div>

        {/* Associated Syndromes (White Card with 2-Color CSS Diamonds — Zero Red/Pink) */}
        <div className="bg-white p-5 sm:p-6 rounded-xl border-t-4 border-[#0c264d] shadow-sm max-w-5xl mx-auto">
          <h3 className="text-[#0c264d] font-bold mb-4 text-lg border-b border-gray-100 pb-2">
            Associated Genetic Syndromes
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex items-start gap-3 p-4 bg-[#f4f4f4]/70 rounded-lg border-l-4 border-[#0c264d]">
              <div className="w-2.5 h-2.5 rotate-45 bg-[#0c264d] mt-1.5 shrink-0" />
              <p className="text-xs text-slate-700 leading-relaxed">
                <strong className="text-[#0c264d]">Fragile X Syndrome (FXS):</strong> Leading inherited genetic cause of intellectual disability; roughly 90% of males with FXS show autistic characteristics.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">13</sup>
              </p>
            </div>

            <div className="flex items-start gap-3 p-4 bg-[#f4f4f4]/70 rounded-lg border-l-4 border-[#0A9DC4]">
              <div className="w-2.5 h-2.5 rotate-45 bg-[#0A9DC4] mt-1.5 shrink-0" />
              <p className="text-xs text-slate-700 leading-relaxed">
                <strong className="text-[#0c264d]">Tuberous Sclerosis Complex (TSC):</strong> A genetic condition affecting mTOR growth signaling, with 25–61% co-occurrence with autism.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">14</sup>
              </p>
            </div>

            <div className="flex items-start gap-3 p-4 bg-[#f4f4f4]/70 rounded-lg border-l-4 border-[#0A9DC4]">
              <div className="w-2.5 h-2.5 rotate-45 bg-[#0A9DC4] mt-1.5 shrink-0" />
              <p className="text-xs text-slate-700 leading-relaxed">
                <strong className="text-[#0c264d]">Rett Syndrome:</strong> Caused primarily by <i>MECP2</i> variations affecting chromatin regulation and early neurodevelopment.
              </p>
            </div>

            <div className="flex items-start gap-3 p-4 bg-[#f4f4f4]/70 rounded-lg border-l-4 border-[#0c264d]">
              <div className="w-2.5 h-2.5 rotate-45 bg-[#0c264d] mt-1.5 shrink-0" />
              <p className="text-xs text-slate-700 leading-relaxed">
                <strong className="text-[#0c264d]">PTEN Mutations:</strong> Associated with macrocephaly (larger head circumference) and overlapping autistic traits.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* SECTION 6: SEX DIFFERENCES IN GENETICS (NAVY CARD + ICON-FREE 3D ACCENT CARD — NO EMOJIS) */}
      <div className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-4 sm:p-6 shadow-sm">
        <h2 className="text-[#0c264d] font-bold mb-4 text-2xl text-center">
          Sex Differences in Genetics
        </h2>

        <div className="bg-white p-5 sm:p-6 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden max-w-4xl mx-auto">
          <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]" />
          <div className="pl-2 text-center">
            <p className="text-sm mb-4 text-slate-700">
              Reported diagnostic ratio: approximately <strong className="text-[#0c264d]">3–4:1</strong> (Males : Females)<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">15</sup>
            </p>

            <div className="flex items-center justify-center gap-2 mb-6">
              <div className="w-6 h-6 bg-[#0c264d] rounded-sm shadow-sm" />
              <div className="w-6 h-6 bg-[#0c264d] rounded-sm shadow-sm" />
              <div className="w-6 h-6 bg-[#0c264d] rounded-sm shadow-sm" />
              <span className="font-bold text-2xl px-2 text-[#0c264d]">:</span>
              <div className="w-6 h-6 bg-[#0A9DC4] rounded-sm shadow-sm" />
            </div>

            <ul className="list-disc ml-5 text-left text-xs space-y-2.5 text-slate-700 max-w-lg mx-auto leading-relaxed">
              <li>
                <strong className="text-[#0c264d]">Female Protective Effect:</strong> Females may require a higher genetic &ldquo;load&rdquo; or mutation threshold before traits cross traditional clinical thresholds.
              </li>
              <li>
                <strong className="text-[#0c264d]">X-Linked Genes:</strong> Males have only one X chromosome, making X-linked genetic variations more directly expressed.
              </li>
              <li>
                <strong className="text-[#0c264d]">Diagnostic Bias:</strong> Social camouflaging and different presentations frequently obscure recognition in girls and women.
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* EPIGENETICS DEEP-DIVE BANNER (STANDALONE INTERACTIVE CALLOUT) */}
      <div
        className="p-6 bg-white border-2 border-dashed border-[#0c264d]/60 rounded-xl flex flex-col sm:flex-row items-center justify-between gap-4 group hover:border-[#0c264d] transition-all cursor-pointer shadow-sm"
        onClick={() => setCurrentArticle?.('autism-epigenetics')}
      >
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-full bg-[#0c264d] text-white flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0A9DC4]">
            <Microscope className="w-7 h-7" />
          </div>
          <div>
            <h3 className="font-bold text-[#0c264d] text-lg">
              Deep Dive: The Epigenetic Interface
            </h3>
            <p className="text-sm font-normal text-slate-600 mt-1">
              Explore how the environment switches these genetic markers on or off.
            </p>
          </div>
        </div>
        <div className="bg-[#0A9DC4] text-white p-3 rounded-full group-hover:bg-[#0c264d] transition-colors shadow-sm shrink-0">
          <ArrowRight className="w-5 h-5" />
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
            <p>1. Genovese, A., &amp; Butler, M. G. (2023). The Autism Spectrum: Behavioral, Psychiatric and Genetic Associations. <i>Genes</i>.</p>
            <p>2. Tick, B., et al. (2015). Heritability of autism spectrum disorders: a meta-analysis of twin studies. <i>Journal of Child Psychology and Psychiatry</i>.</p>
            <p>3. Ozonoff, S., et al. (2024). Familial recurrence of autism: Updates from the Baby Siblings Research Consortium. <i>Pediatrics</i>.</p>
            <p>4. Cirnigliaro, M., et al. (2023). The contributions of rare inherited and polygenic risk to ASD in multiplex families. <i>Proceedings of the National Academy of Sciences</i>.</p>
            <p>5. Loke, Y. J., et al. (2015). The Role of Epigenetics in Autism Spectrum Disorders. <i>Neural Plasticity</i>.</p>
            <p>6. Yoon, S., et al. (2021). Rates of contributory de novo mutation in high and low-risk autism families. <i>Communications Biology</i>.</p>
            <p>7. Satterstrom, F. K., et al. (2020). Large-scale exome sequencing study implicates both developmental and functional changes in the neurobiology of autism. <i>Cell</i>.</p>
            <p>8. Sanders, S. J., et al. (2015). Insights into autism spectrum disorder genomic architecture and biology from 71 risk loci. <i>Neuron</i>.</p>
            <p>9. Zhou, J., et al. (2019). Whole-genome deep-learning analysis identifies contribution of noncoding mutations to autism risk. <i>Nature Genetics</i>.</p>
            <p>10. De Rubeis, S., et al. (2014). Synaptic, transcriptional and chromatin genes disrupted in autism. <i>Nature</i>.</p>
            <p>11. Willsey, A. J., et al. (2013). Coexpression networks implicate human midfetal deep cortical projection neurons in the pathogenesis of autism. <i>Cell</i>.</p>
            <p>12. Rubenstein, J. L. R., &amp; Merzenich, M. M. (2003). Model of autism: Increased ratio of excitation/inhibition in key neural systems. <i>Genes, Brain and Behavior</i>.</p>
            <p>13. Haebig, E., et al. (2020). Rates and predictors of co-occurring autism spectrum disorder in boys with fragile X syndrome. <i>Research in Developmental Disabilities</i>.</p>
            <p>14. Vignoli, A., et al. (2015). Autism spectrum disorder in tuberous sclerosis complex: searching for risk markers. <i>Orphanet Journal of Rare Diseases</i>.</p>
            <p>15. Loomes, R., et al. (2017). What Is the Male-to-Female Ratio in Autism Spectrum Disorder? A Systematic Review and Meta-Analysis. <i>Journal of the American Academy of Child &amp; Adolescent Psychiatry</i>.</p>
          </div>
        </div>

        {/* BACKGROUND SOURCES: CYAN */}
        <div>
          <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
            Background Sources
          </h4>
          <ul className="list-none text-xs space-y-3 text-slate-600 leading-relaxed p-0 m-0" style={{ textIndent: 0 }}>
            <li>American Psychiatric Association. (2022). <i>Diagnostic and Statistical Manual of Mental Disorders</i> (5th ed., text rev.). American Psychiatric Publishing.</li>
            <li>Centers for Disease Control and Prevention (CDC). <i>Data &amp; Statistics on Autism Spectrum Disorder</i>.</li>
            <li>National Institute of Mental Health (NIMH). <i>Autism Spectrum Disorder</i>.</li>
          </ul>
        </div>
      </div>
    </article>
  );
}