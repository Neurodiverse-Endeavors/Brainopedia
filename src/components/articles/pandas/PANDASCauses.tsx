import { useSearchParams } from 'react-router-dom';
import { ImageWithFallback } from '../../figma/ImageWithFallback';
import {
  ShieldAlert,
  Crosshair,
  Brain,
  Activity,
  Network,
  Dna,
  Users,
  Thermometer,
} from 'lucide-react';

type TabId = 'mimicry' | 'basal' | 'factors';

interface PANDASCausesProps {
  setCurrentArticle?: (article: string) => void;
  initialTab?: TabId;
}

const tabs: { id: TabId; label: string }[] = [
  { id: 'mimicry', label: 'Molecular Mimicry' },
  { id: 'basal', label: 'The Basal Ganglia' },
  { id: 'factors', label: 'Genetics & Environment' },
];

export function PANDASCauses({
  setCurrentArticle,
  initialTab = 'mimicry',
}: PANDASCausesProps) {
  const [searchParams, setSearchParams] = useSearchParams();
  const rawTab = searchParams.get('tab');
  const activeTab: TabId =
    rawTab === 'mimicry' || rawTab === 'basal' || rawTab === 'factors'
      ? rawTab
      : initialTab;

  const handleTabChange = (newTab: TabId) => {
    setSearchParams({ tab: newTab }, { replace: true });
  };

  return (
    <article className="max-w-6xl mx-auto text-[#0c264d] font-spartan animate-in fade-in duration-300 w-full min-w-0">
      {/* ===== HEADER WRAPPER (H1 + SINGLE RESPONSIVE BACK BUTTON ONLY) ===== */}
      <div className="pb-6 border-b-4 border-[#0c264d] mb-8 mt-6 flex flex-col md:flex-row md:items-start justify-between gap-6">
        <h1 className="text-3xl font-normal text-[#0c264d]">
          Causes &amp; Origins of PANDAS &amp; PANS
        </h1>

        <button
          type="button"
          onClick={() => setCurrentArticle?.('pandas')}
          className="bg-[#ffd166] hover:bg-[#0c264d] text-[#0c264d] hover:text-white font-normal py-3 px-6 rounded-lg transition-colors duration-200 flex items-center gap-2 whitespace-nowrap shrink-0 shadow-sm self-start text-sm"
        >
          <span className="text-xl">←</span>
          Back to All About PANDAS
        </button>
      </div>

      {/* ===== TAB SUB-NAVIGATION (FULL-WIDTH 3-COLUMN CENTERED GRID) ===== */}
      <div
        role="tablist"
        aria-label="Causes and origins of PANDAS and PANS sections"
        className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-8 clear-both"
      >
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => handleTabChange(tab.id)}
              className={`w-full px-6 py-3 rounded-md transition-colors duration-200 font-normal text-sm shadow-sm text-center flex items-center justify-center ${
                isActive
                  ? 'bg-[#0A9DC4] text-white'
                  : 'bg-[#ffd166] text-[#0c264d] hover:bg-[#0c264d] hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* ===== LEFT-ALIGNED INTRO BELOW TABS (V5.28 STANDARD) ===== */}
      <div className="mb-8 max-w-5xl mx-auto">
        <p className="text-sm text-slate-700 leading-relaxed text-left">
          Research into PANDAS and PANS examines how common pediatric infections, blood-brain barrier permeability, basal ganglia interneuron signaling, and inherited immune variants converge to trigger abrupt motor, obsessive-compulsive, and autonomic flares in vulnerable children.
        </p>
      </div>

      {/* =====================================================================
          TAB 1: MOLECULAR MIMICRY (Cyan #2abcd4 + Navy #0c264d)
      ===================================================================== */}
      {activeTab === 'mimicry' && (
        <div className="space-y-8">
          {/* SECTION 1: MOLECULAR MIMICRY CASCADE (Cyan Outer Card — Scientific Cascade) */}
          <section className="bg-[#2abcd4]/20 border-2 border-[#2abcd4] rounded-xl p-6 shadow-sm flow-root">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              Molecular Mimicry &amp; Cross-Reactive Autoantibodies
            </h2>

            <ImageWithFallback
              src="/images/pandas/pandas-causes-mimicry-1.webp"
              alt="Conceptual diagram of streptococcal molecular mimicry and cross-reactive antineuronal antibodies"
              className="block mx-auto w-full max-w-full h-auto rounded-lg border border-[#2abcd4] mb-6 shadow-sm"
            />

            <p className="text-sm text-slate-700 leading-relaxed mb-8 text-left max-w-3xl mx-auto">
              PANDAS is modeled as a post-infectious neuroimmune response rather than a direct bacterial infection of brain tissue. Modeled on Sydenham chorea—the neurologic manifestation of acute rheumatic fever—the leading hypothesis proposes that antibodies generated against Group A <i>Streptococcus</i> mistakenly recognize structurally similar proteins inside the child&apos;s central nervous system.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup>
            </p>

            {/* Scientific Cascade — Semantic Stage Pills (Cyan + Navy Pair) */}
            <div className="max-w-5xl mx-auto relative pl-6 sm:pl-8 space-y-5">
              <div className="absolute left-2 sm:left-3 top-4 bottom-4 w-0.5 bg-[#0c264d]/30"></div>

              {/* Stage 1: Standard Double-Ring Badge (Navy + Cyan) */}
              <div className="relative bg-white p-5 rounded-xl border border-gray-200 shadow-sm">
                <div className="absolute -left-[22px] sm:-left-[26px] top-6 w-3 h-3 rounded-full bg-[#0c264d] ring-4 ring-white"></div>
                <div className="flex items-center gap-3.5 mb-2.5">
                  <div className="w-10 h-10 rounded-full bg-[#0c264d] text-[#2abcd4] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#2abcd4]">
                    <Activity className="w-5 h-5 text-[#2abcd4]" color="#2abcd4" strokeWidth={2.25} />
                  </div>
                  <div className="flex flex-wrap items-center gap-2.5 min-w-0">
                    <span className="bg-[#0c264d] text-[#2abcd4] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                      Bacterial Disguise
                    </span>
                    <h3 className="text-[#0c264d] font-bold text-base leading-snug">
                      Shared Surface Epitopes on Group A Streptococcus
                    </h3>
                  </div>
                </div>
                <p className="text-sm text-slate-700 leading-relaxed text-left">
                  Group A streptococcal cell walls display carbohydrate epitopes—particularly <i>N</i>-acetyl-β-D-glucosamine (GlcNAc)—and M-proteins whose three-dimensional shapes closely resemble human neuronal surface proteins, lysoganglioside GM1, intracellular tubulin, and striatal dopamine receptors.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup>
                </p>
              </div>

              {/* Stage 2: Inverted Twin Double-Ring Badge (Cyan + Navy) */}
              <div className="relative bg-white p-5 rounded-xl border border-gray-200 shadow-sm">
                <div className="absolute -left-[22px] sm:-left-[26px] top-6 w-3 h-3 rounded-full bg-[#2abcd4] ring-4 ring-white"></div>
                <div className="flex items-center gap-3.5 mb-2.5">
                  <div className="w-10 h-10 rounded-full bg-[#2abcd4] text-[#0c264d] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0c264d]">
                    <ShieldAlert className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
                  </div>
                  <div className="flex flex-wrap items-center gap-2.5 min-w-0">
                    <span className="bg-[#2abcd4] text-[#0c264d] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                      Immune Cross-Reactivity
                    </span>
                    <h3 className="text-[#0c264d] font-bold text-base leading-snug">
                      Misdirected IgG Production
                    </h3>
                  </div>
                </div>
                <p className="text-sm text-slate-700 leading-relaxed text-left">
                  As B cells mount an antibody defense to clear the throat, sinus, or skin infection, a subset of the resulting IgG antibodies exhibit cross-reactivity—retaining high affinity for both the bacterial antigen and host neural epitopes rather than shutting down once the pathogen clears.
                </p>
              </div>

              {/* Stage 3: Standard Double-Ring Badge (Navy + Cyan) */}
              <div className="relative bg-white p-5 rounded-xl border border-gray-200 shadow-sm">
                <div className="absolute -left-[22px] sm:-left-[26px] top-6 w-3 h-3 rounded-full bg-[#0c264d] ring-4 ring-white"></div>
                <div className="flex items-center gap-3.5 mb-2.5">
                  <div className="w-10 h-10 rounded-full bg-[#0c264d] text-[#2abcd4] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#2abcd4]">
                    <Crosshair className="w-5 h-5 text-[#2abcd4]" color="#2abcd4" strokeWidth={2.25} />
                  </div>
                  <div className="flex flex-wrap items-center gap-2.5 min-w-0">
                    <span className="bg-[#0c264d] text-[#2abcd4] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                      Neuronal Signaling Shift
                    </span>
                    <h3 className="text-[#0c264d] font-bold text-base leading-snug">
                      Functional Receptor Activation Without Cell Death
                    </h3>
                  </div>
                </div>
                <p className="text-sm text-slate-700 leading-relaxed text-left">
                  Unlike degenerative brain diseases that destroy tissue permanently, cross-reactive antibodies in experimental models act as functional signaling triggers—activating calcium/calmodulin-dependent protein kinase II (CaMKII) to alter neurotransmitter release and interneuron firing in ways that can reverse when neuroinflammation subsides.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup>
                </p>
              </div>
            </div>
          </section>

          {/* SECTION 2: HOW ANTIBODIES CROSS THE BLOOD-BRAIN BARRIER (Navy Outer Card — Strictly Icon-Free 3D Accent Cards) */}
          <section className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              Crossing the Blood-Brain Barrier: The Olfactory–Th17 Pathway
            </h2>

            <p className="text-sm text-slate-700 leading-relaxed text-left mb-8 max-w-3xl mx-auto">
              For years, a major scientific puzzle surrounded PANDAS: circulating IgG antibodies in the bloodstream are ordinarily too large to cross an intact blood-brain barrier. Mouse-model breakthroughs at Columbia University mapped a cellular bridge explaining how upper-respiratory infections can unlock central nervous system vessels.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2, 4</sup>
            </p>

            <div className="space-y-4 max-w-5xl mx-auto">
              <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
                <div className="pl-2 space-y-1.5">
                  <h3 className="text-[#0c264d] font-bold text-base border-b border-gray-100 pb-1">
                    Nasal-to-Brain Th17 Lymphocyte Migration
                  </h3>
                  <p className="text-sm text-slate-700 leading-relaxed text-left">
                    Repeated intranasal Group A streptococcal infections stimulate specialized CD4+ helper T cells known as <strong>Th17 lymphocytes</strong> in nasal lymphoid tissue. Because olfactory sensory neurons project directly from the nasal mucosa through the cribriform plate into the olfactory bulb, streptococcal-specific Th17 cells travel along these axons straight into the brain.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup>
                  </p>
                </div>
              </div>

              <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]"></div>
                <div className="pl-2 space-y-1.5">
                  <h3 className="text-[#0c264d] font-bold text-base border-b border-gray-100 pb-1">
                    Tight-Junction Breakdown &amp; Caveolar Transcytosis
                  </h3>
                  <p className="text-sm text-slate-700 leading-relaxed text-left">
                    Once inside central nervous system tissue, Th17 lymphocytes release inflammatory cytokines (including IL-17A) that degrade endothelial tight junctions and upregulate caveolar transport across cerebral blood vessels—creating a localized breach that permits circulating serum autoantibodies to enter deep gray-matter structures.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2, 4</sup>
                  </p>
                </div>
              </div>

              <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
                <div className="pl-2 space-y-1.5">
                  <h3 className="text-[#0c264d] font-bold text-base border-b border-gray-100 pb-1">
                    Microglial Activation &amp; Synaptic Disruption
                  </h3>
                  <p className="text-sm text-slate-700 leading-relaxed text-left">
                    In animal models where Th17 lymphocytes are genetically blocked, blood-brain barrier breakdown, microglial activation, and antibody deposition drop markedly even when blood antibody levels remain high—indicating that cellular T-cell inflammation and humoral antibodies likely work in tandem.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">4</sup>
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* SECTION 3: POPULATION EVIDENCE & SCIENTIFIC NUANCE (Cyan Outer Card — Broadsheet Monograph) */}
          <section className="bg-[#2abcd4]/20 border-2 border-[#2abcd4] rounded-xl p-6 shadow-sm flow-root">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              Population Evidence &amp; Why PANS Extends Beyond Strep
            </h2>

            <p className="text-sm text-slate-700 leading-relaxed text-left mb-6 max-w-3xl mx-auto">
              Epidemiological data and clinical immunology continue to refine where strict streptococcal mimicry ends and broader neuroimmune inflammation begins.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup>
            </p>

            <div className="max-w-5xl mx-auto space-y-4">
              <div className="bg-[#0c264d] text-white rounded-xl px-5 py-3.5 shadow-sm flex flex-wrap items-center justify-between gap-3">
                <h3 className="font-bold text-base text-white">
                  Comparing Specific Mimicry With Broader Post-Infectious Pathways
                </h3>
                <span className="bg-[#2abcd4] text-[#0c264d] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                  Evidence Balance
                </span>
              </div>

              <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-gray-200">
                <div className="p-6 border-t-2 border-[#0c264d] min-w-0 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-gray-100">
                    <h4 className="text-[#0c264d] font-bold text-base">
                      Nationwide Danish Cohort Signal
                    </h4>
                    <span className="bg-[#0c264d] text-[#2abcd4] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                      1+ Million Youth
                    </span>
                  </div>
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    In a nationwide Danish register study tracking more than one million children and adolescents, individuals with a positive streptococcal throat test showed a 51% higher relative risk of OCD and a 35% higher relative risk of tic disorders compared with untested peers.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup> Youth with non-streptococcal throat infections also showed smaller but statistically significant risk increases (28% for OCD and 25% for tic disorders), supporting the broader PANS observation that multiple respiratory pathogens may provoke neuroimmune flares.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup>
                  </p>
                </div>

                <div className="p-6 border-t-2 border-[#2abcd4] min-w-0 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-gray-100">
                    <h4 className="text-[#0c264d] font-bold text-base">
                      Unresolved Biomarker Questions
                    </h4>
                    <span className="bg-[#2abcd4] text-[#0c264d] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                      Active Research
                    </span>
                  </div>
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    While animal transfer models and cell-binding studies support antibody-mediated signaling in well-characterized cohorts, human serology studies have not identified a single universal autoantibody present in every child meeting PANDAS or PANS criteria. Researchers therefore view PANDAS/PANS as a heterogeneous neuroinflammatory spectrum involving variable combinations of cross-reactive antibodies, Th17 vascular signaling, and innate cytokine activation.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* BOTTOM BACK BUTTON */}
          <div className="mt-8 mb-12 flex justify-end w-full clear-both">
            <button
              type="button"
              onClick={() => setCurrentArticle?.('pandas')}
              className="bg-[#ffd166] hover:bg-[#0c264d] text-[#0c264d] hover:text-white font-normal py-3 px-6 rounded-lg transition-colors duration-200 flex items-center gap-2 whitespace-nowrap shrink-0 shadow-sm text-sm"
            >
              <span className="text-xl">←</span>
              Back to All About PANDAS
            </button>
          </div>

          {/* ===== REFERENCES SECTION (TAB 1) ===== */}
          <div className="clear-both mt-16 font-spartan">
            <h3 className="font-bold mb-5 text-xl text-[#0c264d]">References</h3>

            {/* CITED STUDIES: GREEN (CHRONOLOGICAL) */}
            <div className="mb-6">
              <h4 className="text-sm uppercase tracking-wider text-[#10b981] font-bold mb-3 border-b border-[#10b981] border-opacity-20 pb-1">
                Cited Studies &amp; Statistics
              </h4>
              <div className="text-xs space-y-3 text-slate-600 leading-relaxed text-left" style={{ textIndent: 0 }}>
                <p>1. Kirvan, C. A., Swedo, S. E., Heuser, J. S., &amp; Cunningham, M. W. (2003). Mimicry and autoantibody-mediated neuronal cell signaling in Sydenham chorea. <i>Nature Medicine</i>.</p>
                <p>2. Dileepan, T., Smith, E. D., Knowland, D., et al. (2016). Group A Streptococcus intranasal infection promotes CNS infiltration by streptococcal-specific Th17 cells. <i>Journal of Clinical Investigation</i>.</p>
                <p>3. Orlovska, S., Vestergaard, C. H., Bech, B. H., et al. (2017). Association of streptococcal throat infection with mental disorders: Testing key aspects of the PANDAS hypothesis in a nationwide study. <i>JAMA Psychiatry</i>.</p>
                <p>4. Platt, M. P., Bolding, K. A., Wayne, C. R., et al. (2020). Th17 lymphocytes drive vascular and neuronal deficits in a mouse model of postinfectious autoimmune encephalitis. <i>Proceedings of the National Academy of Sciences</i>.</p>
              </div>
            </div>

            {/* BACKGROUND SOURCES: CYAN */}
            <div>
              <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
                Background Sources
              </h4>
              <ul className="list-none text-xs space-y-3 text-slate-600 leading-relaxed text-left p-0 m-0" style={{ textIndent: 0 }}>
                <li>American Academy of Pediatrics Board of Directors. (2025). Pediatric acute-onset neuropsychiatric syndrome (PANS): Clinical report. <i>Pediatrics</i>.</li>
                <li>Cunningham, M. W. (2014). Rheumatic fever, autoimmunity, and molecular mimicry: The streptococcal connection. <i>Clinical Microbiology Reviews</i>.</li>
                <li>Dale, R. C., Heyman, I., Giovannoni, G., &amp; Church, A. W. J. (2005). Incidence of anti-brain antibodies in children with obsessive-compulsive disorder. <i>British Journal of Psychiatry</i>.</li>
                <li>Williams, K. A., &amp; Swedo, S. E. (2015). Post-infectious autoimmune disorders: Sydenham&apos;s chorea, PANDAS and beyond. <i>Brain Research</i>.</li>
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* =====================================================================
          TAB 2: THE BASAL GANGLIA (Navy #0c264d + Gold #ffd166)
      ===================================================================== */}
      {activeTab === 'basal' && (
        <div className="space-y-8">
          {/* SECTION 1: CSTC BRAKING LOOPS & ACUTE STRIATAL SWELLING (Navy Outer Card — Strictly Icon-Free 3D Accent Cards) */}
          <section className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              The Basal Ganglia &amp; Cortico-Striato-Thalamo-Cortical (CSTC) Braking Loops
            </h2>

            <ImageWithFallback
              src="/images/pandas/pandas-causes-basal-1.webp"
              alt="Anatomical diagram showing the caudate, putamen, and globus pallidus within the basal ganglia"
              className="block mx-auto w-full max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#0c264d]"
            />

            <p className="text-sm text-slate-700 leading-relaxed text-left mb-8 max-w-3xl mx-auto">
              Cross-reactive neuroimmune activity in PANDAS does not target the cortex uniformly; instead, neuroimaging and cellular studies point to the <strong>basal ganglia</strong>—specifically the striatum (caudate nucleus and putamen) and globus pallidus.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1, 3</sup> These deep subcortical nuclei sit at the center of parallel <strong>cortico-striato-thalamo-cortical (CSTC)</strong> feedback loops that govern movement precision, habit filtering, and threat evaluation.
            </p>

            <div className="space-y-4 max-w-5xl mx-auto">
              <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
                <div className="pl-2 space-y-1.5">
                  <h3 className="text-[#0c264d] font-bold text-base border-b border-gray-100 pb-1">
                    Balancing &ldquo;Go&rdquo; and &ldquo;Brake&rdquo; Signals Across Parallel Circuits
                  </h3>
                  <p className="text-sm text-slate-700 leading-relaxed text-left">
                    Under steady physiological conditions, medium spiny neurons in the striatum balance a dopamine D1-mediated direct (&ldquo;Go&rdquo;) pathway against a D2-mediated indirect (&ldquo;Brake&rdquo;) pathway. This inhibitory filtering continuously suppresses stray motor twitches, background worries, and competing sensory impulses so a child can write smoothly, transition tasks, and dismiss false threat alarms automatically.
                  </p>
                </div>
              </div>

              <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
                <div className="pl-2 space-y-1.5">
                  <h3 className="text-[#0c264d] font-bold text-base border-b border-gray-100 pb-1">
                    Why Motor, OCD, Handwriting &amp; Urinary Symptoms Erupt Together
                  </h3>
                  <p className="text-sm text-slate-700 leading-relaxed text-left">
                    Because distinct striatal subregions filter different domains—the putamen regulating sensorimotor execution and fine-motor handwriting, the caudate filtering cognitive/obsessive threat loops, and the ventral striatum modulating limbic panic and autonomic bladder signaling—acute striatal inflammation can release motor tics, sudden dysgraphia, contamination terror, separation panic, and daytime urinary urgency all within the same 48-hour window.
                  </p>
                </div>
              </div>

              <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
                <div className="pl-2 space-y-1.5">
                  <h3 className="text-[#0c264d] font-bold text-base border-b border-gray-100 pb-1">
                    Acute Striatal Enlargement on Structural MRI
                  </h3>
                  <p className="text-sm text-slate-700 leading-relaxed text-left">
                    In structural MRI comparisons of children with streptococcus-associated OCD and/or tics against matched healthy controls, Giedd and colleagues documented significantly enlarged average volumes across the caudate, putamen, and globus pallidus—without thalamic enlargement—consistent with localized acute neuroinflammation that frequently recedes toward baseline as flares resolve.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup>
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* SECTION 2: TOURETTE SYNDROME VS. PANDAS IN THE BASAL GANGLIA (Gold Outer Card — Architectural Bento) */}
          <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              Shared Circuitry, Different Pathways: Tourette Syndrome &amp; PANDAS in the Basal Ganglia
            </h2>

            <ImageWithFallback
              src="/images/pandas/pandas-causes-basal-tourette-comparison.webp"
              alt="Side-by-side neurobiology diagram comparing developmental striatal interneuron architecture in Tourette syndrome with acute antibody binding to cholinergic interneurons and lentiform microglial activation in PANDAS"
              className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#ffd166]"
            />

            <p className="text-sm text-slate-700 leading-relaxed text-left mb-6 max-w-3xl mx-auto">
              Clinicians and families have long noticed how closely an acute PANDAS tic surge can resemble severe Tourette syndrome. Cellular neuroscience and positron emission tomography (PET) studies reveal that both conditions converge on the exact same family of pace-keeping cells inside the striatum—<strong>cholinergic interneurons</strong>—while reaching that bottleneck through fundamentally different biological timelines.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2, 3, 7, 8</sup>
            </p>

            {/* Architectural Bento — Cellular Convergence & Neuroimaging Divergence */}
            <div className="max-w-5xl mx-auto space-y-4">
              {/* High-Contrast Dark Navy Spotlight Band */}
              <div className="bg-[#0c264d] text-white rounded-xl px-5 py-3.5 shadow-sm flex flex-wrap items-center justify-between gap-3">
                <h3 className="font-bold text-base text-white">
                  Inside the Striatum: Cholinergic Interneurons &amp; Microglial Mapping
                </h3>
                <span className="bg-[#ffd166] text-[#0c264d] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                  Cellular Convergence
                </span>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {/* Tile 1: Striatal Cholinergic Interneurons (CINs) */}
                <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex flex-col">
                  <div className="bg-[#f4f4f4] px-5 py-3 border-b border-gray-200 flex items-center justify-between gap-2">
                    <span className="text-xs uppercase tracking-wider font-bold text-[#0c264d]">
                      Shared Striatal Hub
                    </span>
                    <span className="bg-[#0c264d] text-[#ffd166] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                      ChAT+ Interneurons
                    </span>
                  </div>
                  <div className="p-5 flex-1 space-y-2.5">
                    <h4 className="text-[#0c264d] font-bold text-base">
                      Striatal Cholinergic Interneurons (CINs)
                    </h4>
                    <p className="text-xs text-slate-700 leading-relaxed text-left">
                      Giant aspiny cholinergic interneurons make up roughly 1% of striatal neurons yet act as master conductors coordinating local dopamine and inhibitory output. Postmortem brain analyses of individuals with severe, persistent Tourette syndrome identified marked reductions (roughly 50% to 60%) in dorsal striatal cholinergic and parvalbumin-positive fast-spiking GABAergic interneurons,<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup> and selective ablation of dorsolateral striatal CINs in mice directly produces stress-triggered tic-like stereotypies.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">4</sup>
                    </p>
                    <p className="text-xs text-slate-700 leading-relaxed text-left">
                      In parallel studies at Yale University, researchers discovered that serum IgG drawn from children during acute PANDAS and PANS flares binds selectively to these same ChAT-positive striatal CINs—suppressing their electrophysiological activity while sparing parvalbumin GABAergic interneurons—and that both elevated binding and CIN inhibition disappear in plasma collected after clinical recovery or intravenous immunoglobulin (IVIG) therapy.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">6, 7, 8</sup>
                    </p>
                  </div>
                </div>

                {/* Tile 2: PET Microglial Mapping (Kumar et al. & Lennington et al.) */}
                <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex flex-col">
                  <div className="bg-[#f4f4f4] px-5 py-3 border-b border-gray-200 flex items-center justify-between gap-2">
                    <span className="text-xs uppercase tracking-wider font-bold text-[#0c264d]">
                      TSPO PET &amp; RNA-Seq
                    </span>
                    <span className="bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                      Microglial Pattern
                    </span>
                  </div>
                  <div className="p-5 flex-1 space-y-2.5">
                    <h4 className="text-[#0c264d] font-bold text-base">
                      Caudate Overlap vs. Lentiform Inflammation
                    </h4>
                    <p className="text-xs text-slate-700 leading-relaxed text-left">
                      Using <sup>11</sup>C-[R]-PK11195 PET imaging to visualize activated microglia in living children with PANDAS, children with Tourette syndrome, and healthy controls, Kumar and colleagues found elevated microglial neuroinflammation in the <strong>bilateral caudate nuclei</strong> in both the PANDAS and Tourette groups<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup>—aligning with postmortem Tourette striatal transcriptome data showing upregulated innate immune and microglial gene modules alongside interneuron downregulation.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">5</sup>
                    </p>
                    <p className="text-xs text-slate-700 leading-relaxed text-left">
                      Crucially, however, intense microglial activation spread into the <strong>bilateral lentiform nuclei</strong> (the putamen and globus pallidus) uniquely in the <strong>PANDAS</strong> cohort and was absent in the Tourette cohort—pointing to a more diffuse, acute post-infectious inflammatory footprint across motor and pallidal output nuclei in PANDAS.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup>
                    </p>
                  </div>
                </div>

                {/* Tile 3: Full-Width Foundation Comparison Ledger */}
                <div className="lg:col-span-2 bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-gray-200">
                  <div className="p-6 border-t-2 border-[#0c264d] min-w-0 space-y-2.5">
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-gray-100">
                      <h4 className="text-[#0c264d] font-bold text-base">
                        Neurodevelopmental Tourette Syndrome
                      </h4>
                      <span className="bg-[#0c264d] text-[#ffd166] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                        Structural Wiring
                      </span>
                    </div>
                    <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed text-left">
                      <li><strong>Cellular Mechanism:</strong> Polygenic developmental differences affecting both fast-spiking parvalbumin GABAergic and cholinergic interneuron density in sensorimotor striatal territories.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2, 5</sup></li>
                      <li><strong>Onset &amp; Trajectory:</strong> Typically emerges gradually between ages 4 and 7—starting with simple blinking, facial, or throat-clearing tics—and naturally waxes and wanes while frequently easing across late adolescence as frontal compensatory braking matures.</li>
                      <li><strong>Sensory Phenomenology:</strong> Tics are characteristically preceded by an internal premonitory sensory urge (an uncomfortable physical tension or &ldquo;itch&rdquo; relieved briefly by executing the tic).</li>
                    </ul>
                  </div>

                  <div className="p-6 border-t-2 border-[#ffd166] min-w-0 space-y-2.5">
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-gray-100">
                      <h4 className="text-[#0c264d] font-bold text-base">
                        Acute PANDAS / PANS Striatal Flare
                      </h4>
                      <span className="bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                        Functional Suppression
                      </span>
                    </div>
                    <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed text-left">
                      <li><strong>Cellular Mechanism:</strong> Acquired, state-dependent IgG antibody and cytokine suppression of otherwise structurally present striatal cholinergic interneurons, paired with caudate and lentiform microglial swelling.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3, 7, 8</sup></li>
                      <li><strong>Onset &amp; Trajectory:</strong> Abrupt, dramatic onset or severe escalation over 24 to 72 hours following an infectious trigger, following an episodic &ldquo;sawtooth&rdquo; flare-and-remission curve.</li>
                      <li><strong>Multi-Loop Cluster:</strong> Complex motor or vocal tics typically arrive alongside abrupt obsessive-compulsive terror, severe food restriction, handwriting deterioration, separation panic, and urinary urgency.</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Bare Open High-Contrast Icon Note */}
              <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
                <div className="pl-2 flex items-center gap-3 mb-2">
                  <Network
                    className="w-6 h-6 text-[#0c264d] shrink-0"
                    color="#0c264d"
                    strokeWidth={2.25}
                  />
                  <h3 className="text-[#0c264d] font-bold text-base leading-snug">
                    When Both Co-Occur: Infection-Triggered Flares on Top of Baseline Tics
                  </h3>
                </div>
                <p className="pl-2 text-xs text-slate-700 leading-relaxed text-left">
                  Tourette syndrome and acute neuroimmune flares are not mutually exclusive: a child with baseline developmental tic wiring can still experience temporary tic spikes during ordinary fevers, stress, or streptococcal illness without having PANDAS—while a smaller subset with sudden multi-domain regression may represent an acute inflammatory overlay on sensitive striatal circuits.
                </p>
              </div>
            </div>
          </section>

          {/* SECTION 3: CLINICAL WHY-IT-MATTERS FOR CHILDREN (Navy Outer Card — Strictly Icon-Free 3D Accent Cards) */}
          <section className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              What Basal Ganglia Disinhibition Means for Supporting a Child
            </h2>

            <p className="text-sm text-slate-700 leading-relaxed text-left mb-8 max-w-3xl mx-auto">
              Recognizing the basal ganglia mechanics behind an acute flare reframes frightening behavioral shifts into understandable neurological events that call for calm medical and environmental scaffolding.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-5xl mx-auto">
              <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
                <div className="pl-2 space-y-1.5">
                  <h3 className="text-[#0c264d] font-bold text-base border-b border-gray-100 pb-1">
                    Striatal Release, Not Willful Defiance
                  </h3>
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    When striatal cholinergic braking drops offline, a child cannot simply &ldquo;try harder&rdquo; to hold back tics, compulsive rituals, or sudden limbic rage/panic—and children themselves frequently feel frightened or bewildered by their body&apos;s sudden loss of predictability. Lowering sensory demands and pausing punitive consequences prevents secondary shame trauma during acute flares.
                  </p>
                </div>
              </div>

              <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
                <div className="pl-2 space-y-1.5">
                  <h3 className="text-[#0c264d] font-bold text-base border-b border-gray-100 pb-1">
                    Medication Sensitivity (&ldquo;Start Low, Go Slow&rdquo;)
                  </h3>
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    Because acute basal ganglia inflammation and suppressed cholinergic interneuron tone alter local dopamine and serotonin receptor sensitivity, children in an active PANS or PANDAS flare commonly experience behavioral activation or agitation at standard pediatric starting doses of SSRIs—leading clinical consensus guidelines to recommend starting at roughly one-quarter of typical pediatric doses and titrating gradually.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* BOTTOM BACK BUTTON */}
          <div className="mt-8 mb-12 flex justify-end w-full clear-both">
            <button
              type="button"
              onClick={() => setCurrentArticle?.('pandas')}
              className="bg-[#ffd166] hover:bg-[#0c264d] text-[#0c264d] hover:text-white font-normal py-3 px-6 rounded-lg transition-colors duration-200 flex items-center gap-2 whitespace-nowrap shrink-0 shadow-sm text-sm"
            >
              <span className="text-xl">←</span>
              Back to All About PANDAS
            </button>
          </div>

          {/* ===== REFERENCES SECTION (TAB 2) ===== */}
          <div className="clear-both mt-16 font-spartan">
            <h3 className="font-bold mb-5 text-xl text-[#0c264d]">References</h3>

            {/* CITED STUDIES: GREEN (CHRONOLOGICAL) */}
            <div className="mb-6">
              <h4 className="text-sm uppercase tracking-wider text-[#10b981] font-bold mb-3 border-b border-[#10b981] border-opacity-20 pb-1">
                Cited Studies &amp; Statistics
              </h4>
              <div className="text-xs space-y-3 text-slate-600 leading-relaxed text-left" style={{ textIndent: 0 }}>
                <p>1. Giedd, J. N., Rapoport, J. L., Garvey, M. A., Perlmutter, S., &amp; Swedo, S. E. (2000). MRI assessment of children with obsessive-compulsive disorder or tics associated with streptococcal infection. <i>American Journal of Psychiatry</i>.</p>
                <p>2. Kataoka, Y., Kalanithi, P. S. A., Grantz, H., et al. (2010). Decreased number of parvalbumin and cholinergic interneurons in the striatum of individuals with Tourette syndrome. <i>Journal of Comparative Neurology</i>.</p>
                <p>3. Kumar, A., Williams, M. T., &amp; Chugani, H. T. (2015). Evaluation of basal ganglia and thalamic inflammation in children with pediatric autoimmune neuropsychiatric disorders associated with streptococcal infection and Tourette syndrome: A positron emission tomographic (PET) study using 11C-[R]-PK11195. <i>Journal of Child Neurology</i>.</p>
                <p>4. Xu, M., Kobets, A., Du, J. C., et al. (2015). Targeted ablation of cholinergic interneurons in the dorsolateral striatum produces behavioral manifestations of Tourette syndrome. <i>Proceedings of the National Academy of Sciences</i>.</p>
                <p>5. Lennington, J. B., Coppola, G., Kataoka-Sasaki, Y., et al. (2016). Transcriptome analysis of the human striatum in Tourette syndrome. <i>Biological Psychiatry</i>.</p>
                <p>6. Frick, L. R., Rapanelli, M., Jindachomthong, K., et al. (2018). Differential binding of antibodies in PANDAS patients to cholinergic interneurons in the striatum. <i>Brain, Behavior, and Immunity</i>.</p>
                <p>7. Xu, J., Liu, R. J., Fahey, S., et al. (2021). Antibodies from children with PANDAS bind specifically to striatal cholinergic interneurons and alter their activity. <i>American Journal of Psychiatry</i>.</p>
                <p>8. Xu, J., Frankovich, J., Liu, R. J., et al. (2024). Elevated antibody binding to striatal cholinergic interneurons in patients with pediatric acute-onset neuropsychiatric syndrome. <i>Brain, Behavior, and Immunity</i>.</p>
              </div>
            </div>

            {/* BACKGROUND SOURCES: CYAN */}
            <div>
              <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
                Background Sources
              </h4>
              <ul className="list-none text-xs space-y-3 text-slate-600 leading-relaxed text-left p-0 m-0" style={{ textIndent: 0 }}>
                <li>Alexander, G. E., DeLong, M. R., &amp; Strick, P. L. (1986). Parallel organization of functionally segregated circuits linking basal ganglia and cortex. <i>Annual Review of Neuroscience</i>.</li>
                <li>Giedd, J. N., Rapoport, J. L., Leonard, H. L., Richter, D., &amp; Swedo, S. E. (1996). Case study: Acute basal ganglia enlargement and obsessive-compulsive symptoms in an adolescent boy. <i>Journal of the American Academy of Child and Adolescent Psychiatry</i>.</li>
                <li>Kalanithi, P. S. A., Zheng, W., Kataoka, Y., et al. (2005). Altered parvalbumin-positive neuron distribution in basal ganglia of individuals with Tourette syndrome. <i>Proceedings of the National Academy of Sciences</i>.</li>
                <li>Thienemann, M., Murphy, T., Leckman, J., et al. (2017). Clinical management of pediatric acute-onset neuropsychiatric syndrome: Part I—psychiatric and behavioral interventions. <i>Journal of the American Academy of Child and Adolescent Psychiatry</i>.</li>
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* =====================================================================
          TAB 3: GENETICS & ENVIRONMENT (Gold #ffd166 + Canva Slate #576d8e)
      ===================================================================== */}
      {activeTab === 'factors' && (
        <div className="space-y-8">
          {/* SECTION 1: GENETIC ARCHITECTURE & FAMILY CLUSTERING (Gold Outer Card — Wide Horizontal Blocks) */}
          <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              Host Genetics, Immune Architecture &amp; Family History
            </h2>

            <ImageWithFallback
              src="/images/pandas/pandas-causes-factors-1.webp"
              alt="Conceptual illustration linking host genetic variants, immune signaling, and infectious triggers"
              className="block mx-auto w-full max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#ffd166]"
            />

            <p className="text-sm text-slate-700 leading-relaxed text-left mb-8 max-w-3xl mx-auto">
              Virtually every school-age child encounters Group A <i>Streptococcus</i> and seasonal respiratory viruses, yet only a small fraction ever develop acute neuropsychiatric symptoms. Genomic and family-history studies indicate that PANDAS and PANS reflect a &ldquo;two-hit&rdquo; or multi-hit interaction between common pathogens and inherited host vulnerability.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2, 4</sup>
            </p>

            {/* Wide Horizontal Feature Blocks (Alternating Standard Slate+Gold & Inverted Gold+Slate Badges) */}
            <div className="space-y-4 max-w-5xl mx-auto">
              {/* Block 1: Standard Double-Ring Badge (Slate + Gold) */}
              <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
                <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#576d8e]"></div>
                <div className="w-10 h-10 rounded-full bg-[#576d8e] text-[#ffd166] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166] mt-0.5">
                  <Dna className="w-5 h-5 text-[#ffd166]" color="#ffd166" strokeWidth={2.25} />
                </div>
                <div className="pr-2 flex-1">
                  <h3 className="text-[#0c264d] font-bold text-base mb-1">
                    Ultra-Rare Neuroimmune &amp; Synaptic Variants (Exome &amp; Genome Sequencing)
                  </h3>
                  <p className="text-sm text-slate-700 leading-relaxed text-left">
                    Whole-exome and whole-genome sequencing of PANS cohorts by Trifiletti and colleagues identified ultra-rare candidate variants converging on two biological tiers: peripheral innate/adaptive immune and DNA-damage-response regulators (which calibrate cytokine inflammation after infection) and central synaptic or blood-brain/CSF barrier genes.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">4</sup> Rather than pointing to a single &ldquo;PANDAS gene,&rdquo; findings confirm broad genetic heterogeneity that can occur alone or alongside neurodevelopmental traits.
                  </p>
                </div>
              </div>

              {/* Block 2: Inverted Twin Rounded-Square Badge (Gold + Explicit Navy Icon + Border) */}
              <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
                <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
                <div className="w-10 h-10 rounded-lg bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 flex items-center justify-center shrink-0 shadow-sm mt-0.5">
                  <Brain className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
                </div>
                <div className="pr-2 flex-1">
                  <h3 className="text-[#0c264d] font-bold text-base mb-1">
                    Antigen Presentation (HLA) &amp; Lectin Complement Pathways
                  </h3>
                  <p className="text-sm text-slate-700 leading-relaxed text-left">
                    Variations in human leukocyte antigen (HLA Class II) molecules and innate pattern-recognition genes such as mannose-binding lectin (<i>MBL2</i>) shape how efficiently macrophages clear streptococcal bacteria and which peptide fragments are presented to helper T cells—helping explain why siblings exposed to the same household strep strain can mount completely different immune responses.
                  </p>
                </div>
              </div>

              {/* Block 3: Standard Double-Ring Badge (Slate + Gold) */}
              <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
                <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#576d8e]"></div>
                <div className="w-10 h-10 rounded-full bg-[#576d8e] text-[#ffd166] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166] mt-0.5">
                  <Users className="w-5 h-5 text-[#ffd166]" color="#ffd166" strokeWidth={2.25} />
                </div>
                <div className="pr-2 flex-1">
                  <h3 className="text-[#0c264d] font-bold text-base mb-1">
                    Familial Autoimmune &amp; CSTC Circuit Clustering
                  </h3>
                  <p className="text-sm text-slate-700 leading-relaxed text-left">
                    Family-history investigations have reported elevated rates of maternal autoimmune conditions (such as autoimmune thyroid disease, systemic lupus erythematosus, or rheumatic fever) among youth presenting with OCD and tic disorders,<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup> alongside higher rates of obsessive-compulsive and tic spectrum conditions in first-degree relatives of children with PANDAS.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup>
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* SECTION 2: INFECTIOUS TRIGGERS, MICROGLIAL PRIMING & EPIDEMIOLOGY (Canva Slate Outer Card — Architectural Bento) */}
          <section className="bg-[#576d8e]/15 border-2 border-[#576d8e] rounded-xl p-6 shadow-sm flow-root">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              Environmental Triggers, Microglial Priming &amp; Real-World Incidence
            </h2>

            <p className="text-sm text-slate-700 leading-relaxed text-left mb-6 max-w-3xl mx-auto">
              Understanding how infectious triggers initiate—and later re-spark—neuroimmune flares helps families make sense of recurring &ldquo;sawtooth&rdquo; episodes while keeping population prevalence estimates grounded in clinical data.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3, 5</sup>
            </p>

            <div className="max-w-5xl mx-auto space-y-4">
              <div className="bg-[#576d8e] text-white rounded-xl px-5 py-3.5 shadow-sm flex flex-wrap items-center justify-between gap-3">
                <h3 className="font-bold text-base text-white">
                  Infectious Triggers &amp; Secondary Flare Dynamics
                </h3>
                <span className="bg-[#ffd166] text-[#0c264d] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                  Gene × Environment
                </span>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {/* Tile 1: Primary Triggers */}
                <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex flex-col">
                  <div className="bg-[#f4f4f4] px-5 py-3 border-b border-gray-200 flex items-center justify-between gap-2">
                    <span className="text-xs uppercase tracking-wider font-bold text-[#0c264d]">
                      Inciting Pathogens
                    </span>
                    <span className="bg-[#576d8e] text-white text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                      PANDAS vs. PANS
                    </span>
                  </div>
                  <div className="p-5 flex-1">
                    <h4 className="text-[#0c264d] font-bold text-base mb-1.5">
                      Group A Strep &amp; Broader PANS Infections
                    </h4>
                    <p className="text-xs text-slate-700 leading-relaxed text-left">
                      By definition, PANDAS onset follows Group A streptococcal exposure (including throat, sinus, skin, or perianal strep, sometimes after mild or subclinical pharyngitis). Under the broader PANS criteria, clinically indistinguishable abrupt flares have been described following <i>Mycoplasma pneumoniae</i>, influenza, Epstein-Barr virus, varicella, and other upper-respiratory infections.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup>
                    </p>
                  </div>
                </div>

                {/* Tile 2: Primed Immune Memory */}
                <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex flex-col">
                  <div className="bg-[#f4f4f4] px-5 py-3 border-b border-gray-200 flex items-center justify-between gap-2">
                    <span className="text-xs uppercase tracking-wider font-bold text-[#0c264d]">
                      Secondary Flares
                    </span>
                    <span className="bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                      Primed Microglia
                    </span>
                  </div>
                  <div className="p-5 flex-1">
                    <h4 className="text-[#0c264d] font-bold text-base mb-1.5">
                      Why Non-Strep Colds Can Re-Spark Symptoms
                    </h4>
                    <p className="text-xs text-slate-700 leading-relaxed text-left">
                      Once an initial neuroimmune episode establishes memory B-cell/Th17 responses and sensitizes (&ldquo;primes&rdquo;) resident basal ganglia microglia, subsequent non-streptococcal viral colds, sinus inflammation, or severe physiological stress can release systemic cytokines that temporarily re-open blood-brain barrier permeability and trigger secondary symptom spikes.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup>
                    </p>
                  </div>
                </div>
              </div>

              {/* Bare Open High-Contrast Icon Callout — Epidemiology & Prevalence Context */}
              <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#576d8e]"></div>
                <div className="pl-2 flex items-center gap-3 mb-2">
                  <Thermometer
                    className="w-6 h-6 text-[#0c264d] shrink-0"
                    color="#0c264d"
                    strokeWidth={2.25}
                  />
                  <h3 className="text-[#0c264d] font-bold text-base leading-snug">
                    How Common Are PANDAS &amp; PANS? Why Published Estimates Vary Widely
                  </h3>
                </div>
                <p className="pl-2 text-xs text-slate-700 leading-relaxed text-left">
                  True prevalence remains uncertain because neither PANDAS nor PANS has a dedicated ICD-10 diagnostic code or a definitive blood test. While parent advocacy resources have historically cited speculative estimates as high as 1 in 200 children and specialty pediatric OCD clinics have classified roughly 5% of youth with OCD under PANDAS/PANS criteria, a retrospective review of 95,498 children (ages 3 to 12) across three U.S. academic primary-care networks estimated an annual incidence of roughly <strong>1 in 11,765</strong> children with substantial geographic variation.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">5</sup> Prospective population tracking remains an active pediatric research goal.
                </p>
              </div>
            </div>
          </section>

          {/* BOTTOM BACK BUTTON */}
          <div className="mt-8 mb-12 flex justify-end w-full clear-both">
            <button
              type="button"
              onClick={() => setCurrentArticle?.('pandas')}
              className="bg-[#ffd166] hover:bg-[#0c264d] text-[#0c264d] hover:text-white font-normal py-3 px-6 rounded-lg transition-colors duration-200 flex items-center gap-2 whitespace-nowrap shrink-0 shadow-sm text-sm"
            >
              <span className="text-xl">←</span>
              Back to All About PANDAS
            </button>
          </div>

          {/* ===== REFERENCES SECTION (TAB 3) ===== */}
          <div className="clear-both mt-16 font-spartan">
            <h3 className="font-bold mb-5 text-xl text-[#0c264d]">References</h3>

            {/* CITED STUDIES: GREEN (CHRONOLOGICAL) */}
            <div className="mb-6">
              <h4 className="text-sm uppercase tracking-wider text-[#10b981] font-bold mb-3 border-b border-[#10b981] border-opacity-20 pb-1">
                Cited Studies &amp; Statistics
              </h4>
              <div className="text-xs space-y-3 text-slate-600 leading-relaxed text-left" style={{ textIndent: 0 }}>
                <p>1. Lougee, L., Perlmutter, S. J., Nicolson, R., Garvey, M. A., &amp; Swedo, S. E. (2000). Psychiatric disorders in first-degree relatives of children with pediatric autoimmune neuropsychiatric disorders associated with streptococcal infections (PANDAS). <i>Journal of the American Academy of Child and Adolescent Psychiatry</i>.</p>
                <p>2. Murphy, T. K., Storch, E. A., Turner, A., Reid, J. M., Tan, J., &amp; Lewin, A. B. (2010). Maternal history of autoimmune disease in children presenting with tics and/or obsessive-compulsive disorder. <i>Journal of Neuroimmunology</i>.</p>
                <p>3. Swedo, S. E., Leckman, J. F., &amp; Rose, N. R. (2012). From research subgroup to clinical syndrome: Modifying the PANDAS criteria to describe PANS (Pediatric Acute-onset Neuropsychiatric Syndrome). <i>Pediatrics &amp; Therapeutics</i>.</p>
                <p>4. Trifiletti, R., Lachman, H. M., Manusama, O., et al. (2022). Identification of ultra-rare genetic variants in pediatric acute onset neuropsychiatric syndrome (PANS) by exome and whole genome sequencing. <i>Scientific Reports</i>.</p>
                <p>5. Wald, E. R., Eickhoff, J., Flood, G. E., et al. (2023). Estimate of the incidence of PANDAS and PANS in 3 primary care populations. <i>Frontiers in Pediatrics</i>.</p>
              </div>
            </div>

            {/* BACKGROUND SOURCES: CYAN */}
            <div>
              <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
                Background Sources
              </h4>
              <ul className="list-none text-xs space-y-3 text-slate-600 leading-relaxed text-left p-0 m-0" style={{ textIndent: 0 }}>
                <li>American Academy of Pediatrics Board of Directors. (2025). Pediatric acute-onset neuropsychiatric syndrome (PANS): Clinical report. <i>Pediatrics</i>.</li>
                <li>Frankovich, J., Thienemann, M., Pearlstein, J., Crable, A., Brown, K., &amp; Chang, K. (2015). Multidisciplinary clinic dedicated to treating youth with pediatric acute-onset neuropsychiatric syndrome: Presenting characteristics of the first consecutive 47 patients. <i>Journal of Child and Adolescent Psychopharmacology</i>.</li>
                <li>Snider, L. A., &amp; Swedo, S. E. (2004). PANDAS: Current status and directions for research. <i>Molecular Psychiatry</i>.</li>
              </ul>
            </div>
          </div>
        </div>
      )}
    </article>
  );
}