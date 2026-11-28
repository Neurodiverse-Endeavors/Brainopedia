import { ImageWithFallback } from '../../../../components/figma/ImageWithFallback';
import { Microscope, ArrowRight } from 'lucide-react';

export function GeneticsHeredity({ setCurrentArticle }: { setCurrentArticle?: (id: string) => void }) {
  return (
    <article className="space-y-6 text-[#0c264d] font-spartan max-w-full w-full min-w-0 animate-in fade-in duration-300">
      
      <div className="bg-[#2abcd4]/20 border-2 border-[#2abcd4] p-6 rounded-xl shadow-sm text-[#0c264d]">
        <h2 className="text-[#0c264d] font-bold mb-4 text-2xl text-center">Genetic Factors</h2>
        
        <p className="mb-6 text-sm leading-relaxed text-slate-700 text-center max-w-3xl mx-auto">
          Genetics play a substantial role in autism, with heritability estimates ranging from 70–90%.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1, 2</sup> However, autism genetics are extraordinarily complex and involve many different genes rather than a single "autism gene."
        </p>

        <ImageWithFallback 
          src="/images/autism/autism-causes-Geneticstab-dna.webp" 
          alt="Genetic representation of autism"
          className="block mx-auto w-96 max-w-full h-auto mb-8 rounded-lg shadow-sm border border-[#2abcd4]"
        />

        <div className="bg-white p-6 rounded-xl border-l-4 border-[#0c264d] shadow-sm mb-6">
          <h3 className="text-[#0c264d] font-bold mb-4 text-lg font-spartan">Heritability Evidence</h3>
          <p className="text-sm mb-4 text-slate-700">Multiple lines of evidence demonstrate the genetic basis of autism:</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="border-l-2 border-[#2abcd4] pl-4">
              <div className="font-bold text-[#0c264d] mb-1 text-sm">Twin Studies</div>
              <div className="text-xs text-slate-700 leading-relaxed">Identical twins have 60–90% concordance for autism, compared to 0–30% for fraternal twins.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup></div>
            </div>
            <div className="border-l-2 border-[#2abcd4] pl-4">
              <div className="font-bold text-[#0c264d] mb-1 text-sm">Recurrence Risk</div>
              <div className="text-xs text-slate-700 leading-relaxed">Families with one autistic child have approximately a 20% chance of having another autistic child.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup></div>
            </div>
            <div className="border-l-2 border-[#2abcd4] pl-4 md:col-span-2">
              <div className="font-bold text-[#0c264d] mb-1 text-sm">Broader Autism Phenotype</div>
              <div className="text-xs text-slate-700 leading-relaxed">Family members often show subclinical autistic traits even without a full diagnosis.</div>
            </div>
          </div>
        </div>

        <div className="block mx-auto w-full max-w-3xl mb-8 rounded-lg shadow-sm overflow-hidden bg-white border border-gray-200 p-2">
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
            <img 
              src="/images/autism/autism-causes-genetics-polygenic.webp" 
              alt="Multiple genes involved in autism"
              className="w-full h-auto object-contain rounded-md"
            />
          </video>
        </div>

        <div className="bg-white p-6 rounded-xl border-l-4 border-[#2abcd4] shadow-sm mb-6">
          <h3 className="text-[#0c264d] font-bold mb-3 text-lg font-spartan">The Polygenic & Epigenetic Reality</h3>
          <p className="text-sm leading-relaxed mb-6 text-slate-700">
            Autism is highly <strong>polygenic</strong>, meaning it rarely stems from a single genetic mutation. Instead, it typically arises from the combined effects of thousands of common genetic variants scattered across the genome. While each variant individually contributes a tiny fraction to the overall likelihood, their cumulative effect creates the foundation for autism.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">4</sup>
          </p>

          <div className="bg-[#f0f9ff] p-5 rounded-lg border border-[#2abcd4] border-opacity-30 mb-6">
            <h4 className="font-bold text-[#0c264d] mb-3 text-sm">The Soundboard Analogy</h4>
            <p className="text-sm leading-relaxed mb-5 text-slate-700">
              To understand what polygenic means, it helps to compare it to how we traditionally learn about genetics. Many genetic conditions are caused by a single mutation—like flipping an <strong>on/off light switch</strong>. Polygenic inheritance is completely different; it operates like a massive <strong>audio mixing board</strong> with thousands of tiny sliders.
            </p>
            
            <ImageWithFallback 
              src="/images/autism/autism-causes-genetics-soundboard.webp"
              alt="Light switch versus audio soundboard analogy for genetics"
              className="block mx-auto w-96 max-w-full h-auto mb-5 rounded-lg shadow-sm border border-[#2abcd4]"
            />

            <p className="text-sm leading-relaxed text-slate-700">
              Pushing just one slider up a fraction of a millimeter doesn't change the song, which is why everyone carries some of these genetic variants. However, if you adjust thousands of specific sliders at once, you completely alter the acoustics, the bass, and the final sound of the track. In autism, it is the cumulative "load" of these thousands of tiny variations that shapes neurodevelopment.
            </p>
          </div>

          <p className="text-sm leading-relaxed mb-4 text-slate-700">
            However, DNA is not destiny. Environmental factors constantly interact with this genetic predisposition through a mechanism called <strong>epigenetics</strong>. Epigenetic processes act like molecular switches that can physically turn specific genes on or off based on environmental exposures (such as maternal stress, nutrition, or environmental toxins) without ever altering the underlying DNA sequence itself.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">5</sup>
          </p>
          <div 
            className="bg-[#ffd166]/20 p-4 rounded-lg text-sm text-[#0c264d] font-normal flex items-center gap-3 cursor-pointer hover:bg-[#ffd166]/40 transition-colors"
            onClick={() => setCurrentArticle?.('autism-epigenetics')}
          >
            <div className="bg-white p-1 rounded-full shadow-sm shrink-0"><ArrowRight size={16} className="text-[#0c264d]" /></div>
            Scroll down to the deep-dive at the bottom of this page to see exactly how epigenetics bridge the gap between environment and genetics!
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border-l-4 border-[#ffd166] shadow-sm mb-6">
          <h3 className="text-[#0c264d] font-bold mb-4 text-lg font-spartan">Genetic Architecture</h3>
          <p className="text-sm mb-4 text-slate-700">Because autism is genetically heterogeneous, different genetic variations can lead to similar outcomes:</p>
          <div className="space-y-4">
            <div className="text-sm text-slate-700"><strong>Complex Architecture:</strong> A massive study of multiplex families identified 152 distinct associated genes.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">4</sup></div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-[#2abcd4]/10 p-3 rounded text-xs text-[#0c264d]"><strong>Common Variants:</strong> Many small-effect variations common in the general population.</div>
              <div className="bg-[#2abcd4]/10 p-3 rounded text-xs text-[#0c264d]"><strong>Rare Variants:</strong> Rare mutations or CNVs with much larger neurological effects.</div>
              <div className="bg-[#2abcd4]/10 p-3 rounded text-xs text-[#0c264d]"><strong>Gene Interactions:</strong> Multiple genes interacting simultaneously to increase likelihood.</div>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border-l-4 border-[#2abcd4] mb-6">
          <h3 className="text-[#0c264d] font-bold mb-3 text-lg font-spartan">De Novo Mutations in Autism</h3>
          <p className="text-sm leading-relaxed mb-6 text-slate-700">
            <strong>De novo mutations</strong> are genetic changes that appear for the very first time in a child. These spontaneous mutations occur during the formation of reproductive cells or early embryonic development.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">6</sup>
          </p>

          <ImageWithFallback 
            src="/images/autism/autism-causes-DNAhelixGenetics.webp" 
            alt="DNA Helix illustrating spontaneous mutations"
            className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#2abcd4]"
          />

          <div className="bg-[#2abcd4]/10 p-4 rounded-lg mb-4 border border-[#2abcd4] border-opacity-20">
            <h4 className="font-bold text-sm mb-2 text-[#0c264d]">Whole Genome Sequencing Findings:</h4>
            <ul className="list-disc ml-5 text-xs space-y-2 text-[#0c264d]">
              <li><strong>Simplex Families:</strong> De novo mutations contribute to 52–67% of cases.</li>
              <li><strong>Multiplex Families:</strong> Play a significantly smaller role than inherited factors.</li>
              <li><strong>Overall:</strong> Contribute to approximately 30–39% of all cases.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">6</sup></li>
            </ul>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
            <div className="p-3 border border-gray-200 rounded-lg text-xs text-slate-700 shadow-sm"><strong>Point Mutations:</strong> Single letter code changes.</div>
            <div className="p-3 border border-gray-200 rounded-lg text-xs text-slate-700 shadow-sm"><strong>CNVs:</strong> Large segment deletions or duplications.</div>
            <div className="p-3 border border-gray-200 rounded-lg text-xs text-slate-700 shadow-sm"><strong>Intronic:</strong> Targeting non-coding regions.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">6</sup></div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-6">
          <div className="bg-white p-6 rounded-xl border-t-4 border-[#0c264d] shadow-sm flex flex-col">
            <h3 className="text-[#0c264d] font-bold mb-4 text-lg font-spartan">Affected Pathways</h3>
            <div className="flex flex-col gap-3 text-sm flex-grow">
              <div className="font-bold p-3 bg-slate-50 rounded border border-gray-200 text-slate-700 text-xs">Synaptic Function</div>
              <div className="font-bold p-3 bg-slate-50 rounded border border-gray-200 text-slate-700 text-xs">Chromatin Remodeling</div>
              <div className="font-bold p-3 bg-slate-50 rounded border border-gray-200 text-slate-700 text-xs">Transcriptional Regulation</div>
              <div className="font-bold p-3 bg-slate-50 rounded border border-gray-200 text-slate-700 text-xs">Neuronal Migration</div>
              <div className="font-bold p-3 bg-slate-50 rounded border border-gray-200 text-slate-700 text-xs">Neurotransmitter Systems</div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl border-t-4 border-[#0c264d] shadow-sm flex flex-col">
            <h3 className="text-[#0c264d] font-bold mb-4 text-lg font-spartan">Associated Syndromes</h3>
            <div className="space-y-4 text-sm flex-grow">
              <div className="bg-[#fdf2f8] p-4 rounded-lg border border-[#be185d]">
                <strong className="text-[#831843]">Fragile X Syndrome (FXS):</strong> Leading inherited cause of intellectual disability. ~90% of males show autistic characteristics.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">7</sup>
              </div>
              <div className="flex flex-col gap-2 text-xs font-bold">
                <span className="px-4 py-2 bg-white border border-gray-200 rounded shadow-sm text-slate-700 text-center">Tuberous Sclerosis (25–61%)<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">8</sup></span>
                <span className="px-4 py-2 bg-white border border-gray-200 rounded shadow-sm text-slate-700 text-center">Rett Syndrome</span>
                <span className="px-4 py-2 bg-white border border-gray-200 rounded shadow-sm text-slate-700 text-center">PTEN Mutations</span>
              </div>
            </div>
          </div>
        </div>

        {/* NEW CARD: SHARED GENETICS WITH INTELLECTUAL DISABILITY */}
        <div className="bg-white p-6 rounded-xl border-l-4 border-[#576d8e] shadow-sm mb-8">
          <h3 className="text-[#0c264d] font-bold mb-2 text-lg font-spartan">Shared Genetics with Intellectual Disability</h3>
          <p className="text-sm text-slate-700 leading-relaxed">
            Large-scale exome sequencing studies reveal that many of the same genes guiding early synaptic wiring and neuronal migration are involved in both autism and intellectual disability (ID).<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">9</sup> Because spontaneous (<i>de novo</i>) variations and syndromes like Fragile X or Tuberous Sclerosis frequently affect multiple developing brain networks at once, autism and ID often co-occur biologically—though each remains a distinct neurodevelopmental profile.
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl border-2 border-[#0c264d] mb-10 text-center shadow-sm">
          <h3 className="text-[#0c264d] font-bold mb-3 text-lg font-spartan">Sex Differences in Genetics</h3>
          <p className="text-sm mb-4 text-slate-700">Ratio: approximately 3–4:1 (Males : Females)<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">10</sup></p>
          <div className="flex items-center justify-center gap-2 mb-6">
            <div className="w-6 h-6 bg-[#2abcd4] rounded-sm shadow-sm"></div>
            <div className="w-6 h-6 bg-[#2abcd4] rounded-sm shadow-sm"></div>
            <div className="w-6 h-6 bg-[#2abcd4] rounded-sm shadow-sm"></div>
            <span className="font-bold text-2xl px-2 text-[#0c264d]">:</span>
            <div className="w-6 h-6 bg-[#ffd166] rounded-sm shadow-sm"></div>
          </div>
          <div className="text-left text-xs space-y-3 text-slate-700 max-w-md mx-auto">
            <p>• <strong>Female Protective Effect:</strong> Females may require a higher genetic "load" or mutation threshold.</p>
            <p>• <strong>X-Linked Genes:</strong> Males only have one X chromosome, making them more vulnerable to X-linked mutations.</p>
            <p>• <strong>Diagnostic Bias:</strong> Camouflaging or different presentations frequently obscure female diagnosis.</p>
          </div>
        </div>

        <div 
          className="mt-10 p-6 bg-white border-2 border-dashed border-[#0c264d] border-opacity-50 rounded-xl flex items-center justify-between group hover:border-opacity-100 transition-all cursor-pointer shadow-sm"
          onClick={() => setCurrentArticle?.('autism-epigenetics')}
        >
          <div className="flex gap-4 items-center">
            <div className="bg-[#2abcd4]/20 p-4 rounded-full">
              <Microscope size={32} className="text-[#0c264d]" /> 
            </div>
            <div>
              <h4 className="font-bold font-spartan text-[#0c264d] text-lg">Deep Dive: The Epigenetic Interface</h4>
              <p className="text-sm font-spartan font-normal text-slate-600 mt-1">
                Explore how the environment switches these genetic markers on or off.
              </p>
            </div>
          </div>
          <div className="bg-[#0c264d] text-white p-3 rounded-full group-hover:bg-[#2abcd4] transition-colors shadow-md">
            <ArrowRight size={24} />
          </div>
        </div>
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
            <p>1. Genovese, A., & Butler, M. G. (2023). The Autism Spectrum: Behavioral, Psychiatric and Genetic Associations. <i>Genes</i>.</p>
            <p>2. Tick, B., et al. (2015). Heritability of autism spectrum disorders: a meta-analysis of twin studies. <i>Journal of Child Psychology and Psychiatry</i>.</p>
            <p>3. Ozonoff, S., et al. (2024). Familial recurrence of autism: Updates from the Baby Siblings Research Consortium. <i>Pediatrics</i>.</p>
            <p>4. Cirnigliaro, M., et al. (2023). The contributions of rare inherited and polygenic risk to ASD in multiplex families. <i>Proceedings of the National Academy of Sciences</i>.</p>
            <p>5. Loke, Y. J., et al. (2015). The Role of Epigenetics in Autism Spectrum Disorders. <i>Neural Plasticity</i>.</p>
            <p>6. Yoon, S., et al. (2021). Rates of contributory de novo mutation in high and low-risk autism families. <i>Communications Biology</i>.</p>
            <p>7. Haebig, E., et al. (2020). Rates and predictors of co-occurring autism spectrum disorder in boys with fragile X syndrome. <i>Research in Developmental Disabilities</i>.</p>
            <p>8. Vignoli, A., et al. (2015). Autism spectrum disorder in tuberous sclerosis complex: searching for risk markers. <i>Orphanet Journal of Rare Diseases</i>.</p>
            <p>9. Satterstrom, F. K., et al. (2020). Large-scale exome sequencing study implicates both developmental and functional changes in the neurobiology of autism. <i>Cell</i>.</p>
            <p>10. Loomes, R., et al. (2017). What Is the Male-to-Female Ratio in Autism Spectrum Disorder? A Systematic Review and Meta-Analysis. <i>Journal of the American Academy of Child & Adolescent Psychiatry</i>.</p>
          </div>
        </div>

        {/* BACKGROUND SOURCES: CYAN */}
        <div>
          <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
            Background Sources
          </h4>
          <ul className="list-none text-xs space-y-3 text-slate-600 leading-relaxed p-0 m-0 break-words" style={{ textIndent: 0 }}>
            <li>American Psychiatric Association. (2022). <i>Diagnostic and Statistical Manual of Mental Disorders</i> (5th ed., text rev.). American Psychiatric Publishing.</li>
            <li>Centers for Disease Control and Prevention (CDC). <i>Data & Statistics on Autism Spectrum Disorder</i>.</li>
            <li>National Institute of Mental Health (NIMH). <i>Autism Spectrum Disorder</i>.</li>
          </ul>
        </div>
      </div>
    </article>
  );
}