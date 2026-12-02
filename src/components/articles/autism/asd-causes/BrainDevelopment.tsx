import { ImageWithFallback } from '../../../../components/figma/ImageWithFallback';
import { Network, Users, Ear, Brain } from 'lucide-react';

interface BrainDevelopmentProps {
  setCurrentArticle?: (article: string) => void;
}

export function BrainDevelopment({ setCurrentArticle }: BrainDevelopmentProps) {
  return (
    <article className="space-y-8 text-[#0c264d] font-spartan max-w-full w-full min-w-0 animate-in fade-in duration-300">
      {/* SECTION 1: INTRO (YELLOW CARD + CENTERED w-96 GRAPHIC) */}
      <div className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-4 sm:p-6 shadow-sm">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Brain Development
        </h2>

        <ImageWithFallback
          src="/images/autism/autism-causes-Braintab-development.webp"
          alt="Brain connectivity and neural networks in autism"
          className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#ffd166] bg-white"
        />

        <div className="max-w-3xl mx-auto space-y-4">
          <p className="text-sm text-slate-700 leading-relaxed">
            Genetic and environmental factors ultimately shape brain development, leading to the neurological differences characteristic of autism. It is crucial to understand that the autistic brain is not a &ldquo;broken&rdquo; or &ldquo;damaged&rdquo; neurotypical brain. Instead, longitudinal neuroimaging studies demonstrate that it develops along a completely different, naturally occurring trajectory beginning prenatally and accelerating across the first two years of life—operating on a distinct neurological blueprint.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1, 2</sup>
          </p>

          <p className="text-sm text-slate-700 leading-relaxed">
            While this neurology represents a valid human variation, the challenges that accompany it are profoundly real. Particularly for those with higher support needs, severe sensory differences or communication barriers are not just social inconveniences—they reflect fundamental differences in how neural circuits filter and integrate stimuli, which can cause intense physiological and psychological distress.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup>
          </p>

          <p className="text-sm text-slate-700 leading-relaxed">
            Therefore, understanding autistic brain development isn&rsquo;t about finding a way to &ldquo;fix a broken machine.&rdquo; It is about learning how to soothe a nervous system that is often overwhelmed, bridging communication gaps, and providing the exact environmental supports needed to alleviate distress and improve quality of life.
          </p>
        </div>
      </div>

      {/* SECTION 2: STRUCTURAL DIFFERENCES (NAVY CARD + FULL-WIDTH DIAGRAM + ICON-FREE 3D ACCENT BORDERS) */}
      <div className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-4 sm:p-6 shadow-sm">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Structural Differences
        </h2>

        <ImageWithFallback
          src="/images/autism/autism-causes-Braintab-brain-structure.webp"
          alt="Structural brain differences and neural architecture in autism"
          className="block mx-auto w-full max-w-xl h-auto mb-6 rounded-lg shadow-sm border border-[#0c264d] bg-white"
        />

        <p className="text-sm text-slate-700 leading-relaxed text-center max-w-3xl mx-auto mb-6">
          Specific physical differences in brain architecture are consistently observed in neuroimaging studies of autistic individuals, particularly during early developmental windows.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1, 2</sup>
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-5xl mx-auto">
          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]" />
            <div className="pl-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-1 border-b border-gray-100 pb-1">
                Brain Overgrowth
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                MRI studies show that many autistic children experience hyper-expansion of the cortical surface area between 6 and 12 months of age, leading to accelerated total brain volume overgrowth in early childhood—particularly in the frontal and temporal lobes—before growth rates plateau later in childhood.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1, 2</sup>
              </p>
            </div>
          </div>

          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd166]" />
            <div className="pl-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-1 border-b border-gray-100 pb-1">
                Altered Structural Connectivity
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                Differences in how regional neural networks physically wire together, often favoring dense local connections within specific lobes over long-distance structural highways across the brain.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">4</sup>
              </p>
            </div>
          </div>

          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd166]" />
            <div className="pl-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-1 border-b border-gray-100 pb-1">
                Regional Differences
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                Variations in the growth trajectories and cellular density of specific subcortical and posterior structures, including the <strong className="text-[#0c264d]">amygdala</strong> (which regulates emotional and threat responses), the <strong className="text-[#0c264d]">cerebellum</strong> (which coordinates motor timing, cognitive prediction, and social processing), and the <strong className="text-[#0c264d]">corpus callosum</strong> (the thick band of nerve fibers bridging the left and right hemispheres).<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1, 5</sup>
              </p>
            </div>
          </div>

          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]" />
            <div className="pl-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-1 border-b border-gray-100 pb-1">
                White Matter Differences
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                Diffusion tensor imaging (DTI) reveals atypical development of <strong className="text-[#0c264d]">myelin</strong> (the protective lipid sheath that insulates nerve fibers) and white matter fiber tracts as early as 6 months of age, altering the speed and synchronization of electrical signals traveling between brain regions.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">5</sup>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* SECTION 3: FUNCTIONAL DIFFERENCES (YELLOW CARD + FULL-WIDTH DIAGRAM + INVERTED NAVY/GOLD DOUBLE-RING FEATURE CARDS) */}
      <div className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-4 sm:p-6 shadow-sm">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Functional Differences
        </h2>

        <ImageWithFallback
          src="/images/autism/autism-causes-Braintab-fxn-structure.webp"
          alt="Functional brain networks and regional synchronization in autism"
          className="block mx-auto w-full max-w-xl h-auto mb-6 rounded-lg shadow-smborder border-[#ffd166] bg-white"
        />

        <p className="text-sm text-slate-700 leading-relaxed text-center max-w-3xl mx-auto mb-8">
          Functional differences in the autistic brain involve how different physical regions actively synchronize and work together to process real-time information.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">4</sup>
        </p>

        <div className="space-y-4 max-w-5xl mx-auto">
          {/* 1. Standard Navy/Gold Double Ring */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]" />
            <div className="w-12 h-12 rounded-full bg-[#0c264d] text-[#ffd166] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166]">
              <Network className="w-6 h-6" />
            </div>
            <div className="pr-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-1">
                Neural Connectivity Patterns
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                Functional MRI (fMRI) studies frequently demonstrate reduced long-range functional synchronization between distant network hubs (such as frontal and parietal regions), paired with heightened local connectivity within specialized sensory and perceptual regions—helping explain why many autistic individuals excel at detail-focused processing while finding rapid, multi-system integration taxing.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">4</sup>
              </p>
            </div>
          </div>

          {/* 2. Inverted Gold/Navy Double Ring */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#ffd166]" />
            <div className="w-12 h-12 rounded-full bg-[#ffd166] text-[#0c264d] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0c264d]">
              <Users className="w-6 h-6" />
            </div>
            <div className="pr-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-1">
                Social Brain Networks
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                Differences in the recruitment and synchronization of neural circuits involved in social cognition—such as the fusiform face area, superior temporal sulcus, and mirror neuron networks—making automatic decoding of facial micro-expressions and vocal prosody much more energy-intensive.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">4, 6</sup>
              </p>
            </div>
          </div>

          {/* 3. Standard Navy/Gold Double Ring */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]" />
            <div className="w-12 h-12 rounded-full bg-[#0c264d] text-[#ffd166] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166]">
              <Ear className="w-6 h-6" />
            </div>
            <div className="pr-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-1">
                Sensory Processing
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                Atypical neural responses in primary sensory cortices, characterized by heightened cortical reactivity and slower habituation (neural adaptation) to repeating sights, sounds, and textures.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup>
              </p>
            </div>
          </div>

          {/* 4. Inverted Gold/Navy Double Ring */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#ffd166]" />
            <div className="w-12 h-12 rounded-full bg-[#ffd166] text-[#0c264d] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0c264d]">
              <Brain className="w-6 h-6" />
            </div>
            <div className="pr-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-1">
                Default Mode Network (DMN)
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                Altered functional coupling within the DMN—the interconnected brain system active during physical rest, daydreaming, autobiographical memory, and self-referential thinking—affecting how internal states and social perspectives are integrated.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">6</sup>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* CELLULAR & MOLECULAR LEVEL SECTION DIVIDER */}
      <div className="pt-4 pb-2 border-b-2 border-[#0c264d]/20 text-center">
        <span className="inline-block px-3 py-1 rounded-full bg-[#0c264d] text-[#ffd166] text-xs uppercase tracking-wider mb-2">
          Microscopic &amp; Biological Mechanisms
        </span>
        <h2 className="font-bold text-2xl text-[#0c264d]">
          Cellular and Molecular Level
        </h2>
      </div>

      {/* SECTION 4A: SYNAPSES (NAVY CARD + FULL-WIDTH DIAGRAM + ICON-FREE 3D ACCENT CARD) */}
      <div className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-4 sm:p-6 shadow-sm">
        <h2 className="font-bold text-[#0c264d] mb-6 text-2xl text-center">
          Synapses
        </h2>

        <ImageWithFallback
          src="/images/autism/autism-causes-Braintab-synapse.webp"
          alt="Synaptic connections"
          className="block mx-auto w-full max-w-xl h-auto mb-6 rounded-lg shadow-sm object-contain bg-white border border-[#0c264d]"
        />

        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden max-w-5xl mx-auto">
          <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd166]" />
          <div className="pl-2">
            <p className="text-sm text-slate-700 leading-relaxed">
              Synapses are the microscopic junctions where neurons communicate via chemical signals. During typical childhood development, the brain undergoes a massive wave of <strong className="text-[#0c264d]">synaptic pruning</strong>—eliminating roughly half of its extra cortical synapses by late adolescence to streamline neural circuits. Neuropathological studies show that in many autistic brains, overactive mTOR signaling impairs cellular autophagy (the cell&rsquo;s cleanup machinery), substantially slowing this pruning process.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">7, 8</sup> This results in an overabundance of dendritic spines and synaptic connections, as well as variations in synaptic structure and receptor function, increasing background neural &ldquo;noise&rdquo; and intensifying sensory and cognitive processing.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">7, 8</sup>
            </p>
          </div>
        </div>
      </div>

      {/* SECTION 4B: NEURONAL MIGRATION (YELLOW CARD + FULL-WIDTH DIAGRAM) */}
      <div className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-4 sm:p-6 shadow-sm">
        <h2 className="font-bold text-[#0c264d] mb-6 text-2xl text-center">
          Neuronal Migration
        </h2>

        <ImageWithFallback
          src="/images/autism/autism-causes-Braintab-fetus-brain-firings.webp"
          alt="Neuronal migration during fetal development"
          className="block mx-auto w-full max-w-full h-auto mb-6 rounded-lg shadow-sm object-contain bg-white border border-[#ffd166]"
        />

        <div className="bg-white p-5 rounded-xl border-l-4 border-[#0c264d] shadow-sm max-w-5xl mx-auto">
          <p className="text-sm text-slate-700 leading-relaxed">
            Between 14 and 24 weeks of gestation, newly born neurons in the fetal ventricular zone must climb along radial glial fibers to reach their exact assigned layers within the six-layered cerebral cortex. Landmark postmortem studies indicate that in autism, this delicate migration and cortical lamination process is often disrupted during the second trimester, leaving behind focal patches of disorganized cortical architecture and &ldquo;ectopic&rdquo; (misplaced) clusters of neurons in the prefrontal and temporal cortices.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1, 9</sup> This early architectural shift alters how major network hubs connect, reinforcing dense local, short-range circuitry over long-range integration.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">4, 9</sup>
          </p>
        </div>
      </div>

      {/* SECTION 4C: E/I BALANCE (NAVY CARD + FULL-WIDTH DIAGRAM + ICON-FREE 3D ACCENT CARDS) */}
      <div className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-4 sm:p-6 shadow-sm">
        <h2 className="font-bold text-[#0c264d] mb-6 text-2xl text-center">
          E/I Balance
        </h2>

        <ImageWithFallback
          src="/images/autism/autism-cause-Braintab-EI.webp"
          alt="E/I Balance neurotransmission"
          className="block mx-auto w-full max-w-full h-auto mb-6 rounded-lg shadow-sm object-contain bg-white border border-[#0c264d]"
        />

        <p className="text-sm text-slate-700 leading-relaxed text-center max-w-3xl mx-auto mb-6">
          Optimal cognition, mood regulation, and sensory filtering rely on a continuous, delicate equilibrium between excitatory neurotransmitters (which stimulate neurons to fire) and inhibitory neurotransmitters (which act as the brain&rsquo;s brakes to prevent overstimulation). One of the most established neurobiological models of autism proposes a shift in this Excitation/Inhibition (E/I) ratio across key cortical networks:<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3, 10</sup>
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-5xl mx-auto">
          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]" />
            <div className="pl-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-1 border-b border-gray-100 pb-1">
                Too Much Excitation
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                Driven primarily by <strong className="text-[#0c264d]">Glutamate</strong>, excess excitatory signaling—or a reduction in inhibitory GABAergic signaling—creates hyper-excitable neural circuits. This lowers the sensory threshold and can drive sensory overwhelm, racing thoughts, heightened anxiety, irritability, and sleep disturbances.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3, 10</sup>
              </p>
            </div>
          </div>

          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd166]" />
            <div className="pl-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-1 border-b border-gray-100 pb-1">
                Too Much Inhibition
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                Driven by inhibitory neurotransmitters like <strong className="text-[#0c264d]">GABA</strong> and <strong className="text-[#0c264d]">Glycine</strong>, localized or compensatory excess inhibition can dampen neural drive, contributing to cognitive fatigue, brain fog, slowed processing speed, and low motivation.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">10</sup>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* SECTION 4D: MITOCHONDRIAL FUNCTION (YELLOW CARD + FULL-WIDTH DIAGRAM) */}
      <div className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-4 sm:p-6 shadow-sm">
        <h2 className="font-bold text-[#0c264d] mb-6 text-2xl text-center">
          Mitochondrial Function
        </h2>

        <ImageWithFallback
          src="/images/autism/autism-causes-Braintab-mitochondrial.webp"
          alt="Mitochondrial function and cellular energy"
          className="block mx-auto w-full max-w-3xl h-auto mb-6 rounded-lg shadow-sm object-contain bg-white border border-[#ffd166]"
        />

        <div className="bg-white p-5 rounded-xl border-l-4 border-[#0c264d] shadow-sm max-w-5xl mx-auto">
          <p className="text-sm text-slate-700 leading-relaxed">
            Because the human brain consumes roughly 20% of the body&rsquo;s total energy, firing neurons depend heavily on mitochondria—the cellular powerhouses that generate adenosine triphosphate (ATP) and support carbohydrate, fat, and amino acid metabolism. Meta-analyses show that while classic mitochondrial disease occurs in about 5% of autistic individuals, up to 30% to 80% exhibit biomarkers of broader mitochondrial dysfunction (such as elevated lactate or pyruvate).<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">11</sup> When mitochondrial bioenergetics are strained, it impairs <strong className="text-[#0c264d]">redox balance</strong> (increasing oxidative stress and free-radical damage), disrupts intracellular <strong className="text-[#0c264d]">calcium (Ca²⁺) signaling</strong>, and alters <strong className="text-[#0c264d]">apoptosis regulation</strong> (programmed cell turnover)—directly impacting synaptic stamina and neurodevelopment.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">11</sup>
          </p>
        </div>
      </div>

      {/* SECTION 4E: NEUROINFLAMMATION (NAVY CARD + FULL-WIDTH DIAGRAM + ICON-FREE 3D ACCENT CARD) */}
      <div className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-4 sm:p-6 shadow-sm">
        <h2 className="font-bold text-[#0c264d] mb-6 text-2xl text-center">
          Neuroinflammation
        </h2>

        <ImageWithFallback
          src="/images/autism/autism-causes-Braintab-neuroinflammation.webp"
          alt="Neuroinflammation in the brain"
          className="block mx-auto w-full max-w-2xl h-auto mb-6 rounded-lg shadow-sm object-contain bg-white border border-[#0c264d]"
        />

        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden max-w-5xl mx-auto">
          <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd166]" />
          <div className="pl-2">
            <p className="text-sm text-slate-700 leading-relaxed">
              The central nervous system is patrolled by specialized resident immune cells called <strong className="text-[#0c264d]">microglia</strong> and star-shaped support cells called <strong className="text-[#0c264d]">astroglia</strong>, which protect the brain from harm, clear cellular debris, and help sculpt developing synapses. Seminal neuropathological studies of autistic brain tissue have identified chronic neuroglial activation and elevated pro-inflammatory cytokines (such as MCP-1 and TGF-β1) in the cerebral cortex, white matter, and notably the cerebellum.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">12</sup> Instead of returning to a calm resting state after an immune or environmental trigger passes, chronically activated microglia continue releasing inflammatory signals that can disrupt synaptic signaling, mood regulation, and neural homeostasis.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">12</sup>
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
            <p>1. Courchesne, E., et al. (2011). Brain growth across the life span in autism: Age-specific changes in anatomical pathology. <i>Brain Research</i>, 1380, 138–145.</p>
            <p>2. Hazlett, H. C., et al. (2017). Early brain development in infants at high risk for autism spectrum disorder. <i>Nature</i>, 542(7641), 348–351.</p>
            <p>3. Robertson, C. E., &amp; Baron-Cohen, S. (2017). Sensory perception in autism. <i>Nature Reviews Neuroscience</i>, 18(11), 671–684.</p>
            <p>4. Belmonte, M. K., et al. (2004). Autism and abnormal development of brain connectivity. <i>Journal of Neuroscience</i>, 24(42), 9228–9231.</p>
            <p>5. Wolff, J. J., et al. (2012). Differences in white matter fiber tract development present from 6 to 24 months in infants with autism. <i>American Journal of Psychiatry</i>, 169(6), 589–600.</p>
            <p>6. Padmanabhan, A., et al. (2017). The Default Mode Network in autism. <i>Biological Psychiatry: Cognitive Neuroscience and Neuroimaging</i>, 2(6), 476–486.</p>
            <p>7. Tang, G., et al. (2014). Loss of mTOR-dependent macroautophagy causes autistic-like synaptic pruning deficits. <i>Neuron</i>, 83(5), 1131–1143.</p>
            <p>8. Zoghbi, H. Y., &amp; Bear, M. F. (2012). Synaptic dysfunction in neurodevelopmental disorders associated with autism and intellectual disabilities. <i>Cold Spring Harbor Perspectives in Biology</i>, 4(3), a009886.</p>
            <p>9. Stoner, R., et al. (2014). Patches of disorganization in the neocortex of children with autism. <i>New England Journal of Medicine</i>, 370(13), 1209–1219.</p>
            <p>10. Rubenstein, J. L., &amp; Merzenich, M. M. (2003). Model of autism: Increased ratio of excitation/inhibition in key neural systems. <i>Genes, Brain and Behavior</i>, 2(5), 255–267.</p>
            <p>11. Rossignol, D. A., &amp; Frye, R. E. (2012). Mitochondrial dysfunction in autism spectrum disorders: A systematic review and meta-analysis. <i>Molecular Psychiatry</i>, 17(3), 290–314.</p>
            <p>12. Vargas, D. L., et al. (2005). Neuroglial activation and neuroinflammation in the brain of patients with autism. <i>Annals of Neurology</i>, 57(1), 67–81.</p>
          </div>
        </div>

        {/* BACKGROUND SOURCES: CYAN */}
        <div>
          <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
            Background Sources
          </h4>
          <ul className="list-none text-xs space-y-3 text-slate-600 leading-relaxed p-0 m-0" style={{ textIndent: 0 }}>
            <li>Amaral, D. G., Schumann, C. M., &amp; Nordahl, C. W. (2008). Neuroanatomy of autism. <i>Trends in Neurosciences</i>, 31(3), 137–145.</li>
            <li>Ecker, C., Bookheimer, S. Y., &amp; Murphy, D. G. (2015). Neuroimaging in autism spectrum disorder: Brain structure and function across the lifespan. <i>The Lancet Neurology</i>, 14(11), 1121–1134.</li>
            <li>Geschwind, D. H., &amp; Levitt, P. (2007). Autism spectrum disorders: Developmental disconnection syndromes. <i>Current Opinion in Neurobiology</i>, 17(1), 103–111.</li>
            <li>Just, M. A., et al. (2004). Cortical activation and synchronization during sentence comprehension in high-functioning autism: Evidence of underconnectivity. <i>Brain</i>, 127(8), 1811–1821.</li>
            <li>Sohal, V. S., &amp; Rubenstein, J. L. R. (2019). Excitation-inhibition balance as a framework for investigating mechanisms in neuropsychiatric disorders. <i>Molecular Psychiatry</i>, 24(9), 1248–1257.</li>
          </ul>
        </div>
      </div>
    </article>
  );
}