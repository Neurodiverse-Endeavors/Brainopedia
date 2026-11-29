import type { MouseEvent } from 'react';
import { InfoBox } from '../InfoBox';
import { TableOfContents } from '../TableOfContents';
import { ImageWithFallback } from '../figma/ImageWithFallback';

interface ArticleAutismProps {
  setCurrentArticle?: (article: string) => void;
}

export function ArticleAutism({ setCurrentArticle }: ArticleAutismProps) {
  const sections = [
    {
      id: 'overview',
      title: 'Overview',
      onClick: (e: MouseEvent) => {
        e.preventDefault();
        setCurrentArticle?.('autism-overview');
      }
    },
    {
      id: 'characteristics',
      title: 'Symptoms & Characteristics',
      onClick: (e: MouseEvent) => {
        e.preventDefault();
        setCurrentArticle?.('autism-symptoms');
      }
    },
    {
      id: 'causes',
      title: 'Causes & Origins',
      onClick: (e: MouseEvent) => {
        e.preventDefault();
        setCurrentArticle?.('autism-causes');
      }
    },
    {
      id: 'diagnosis',
      title: 'Testing & Diagnosing',
      onClick: (e: MouseEvent) => {
        e.preventDefault();
        setCurrentArticle?.('autism-diagnosis');
      }
    },
    {
      id: 'support',
      title: 'Support & Management',
      onClick: (e: MouseEvent) => {
        e.preventDefault();
        setCurrentArticle?.('autism-support');
      }
    },
    {
      id: 'living',
      title: 'Daily Living',
      onClick: (e: MouseEvent) => {
        e.preventDefault();
        setCurrentArticle?.('autism-living');
      }
    },
  ];

  return (
    <article className="max-w-6xl mx-auto font-spartan animate-in fade-in duration-300 w-full min-w-0">
      <h1 className="pb-2 border-b-2 border-[#0c264d] mb-6 text-3xl text-[#0c264d] font-normal">
        Autism Spectrum Disorder (ASD) ∞
      </h1>

      {/* INFOBOX FIRST (Top on Mobile, Left on Desktop), INTRO + QUICK LINKS SECOND */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6 items-start">
        <div className="w-full">
          <InfoBox
            title="Autism Spectrum Disorder ∞"
            image="/images/autism/autism-main-infobox.webp"
            data={[
              { label: 'Other names', value: 'Autism (∞), ASD' },
              { label: 'Specialty', value: 'Psychiatry, Pediatrics, Neurology' },
              { label: 'Characteristics', value: 'Social communication differences, focused interests, sensory & routine patterns' },
              { label: 'Usual onset', value: 'Early childhood' },
              { label: 'Duration', value: 'Lifelong' },
              { label: 'Frequency', value: '1 in 36 children (USA, 2023)' },
            ]}
          />
        </div>

        <div className="space-y-6">
          <p className="text-sm text-slate-700 leading-relaxed">
            <strong className="text-[#0c264d]">Autism spectrum disorder (ASD) ∞</strong> is a lifelong neurodevelopmental profile characterized by distinct patterns in social communication, sensory processing, and deep, focused interests or routines. The word "spectrum" reflects the rich diversity of strengths, capabilities, and individualized support needs across autistic people.
          </p>

          <TableOfContents sections={sections} subtitle="QUICK LINKS" variant="navy" />
        </div>
      </div>

      <div className="space-y-8 mt-20 clear-both">
        {/* SECTION: OVERVIEW */}
        <section id="overview" className="bg-white border-2 border-[#2abcd4] rounded-lg p-6 shadow-sm flow-root">
          <ImageWithFallback
            src="/images/autism/autism-main-overview.webp"
            alt="Autism Overview"
            className="w-56 max-w-full h-auto block mx-auto float-none md:float-right md:ml-6 mb-6 md:mb-4 mt-1 rounded-lg shadow-sm border border-[#2abcd4]"
          />
          <h2 className="text-[#0c264d] font-bold mb-4 text-2xl">Overview</h2>
          <p className="mb-4 text-sm text-slate-700 leading-relaxed">
            Autism (∞) is a lifelong neurodevelopmental profile that shapes how a person experiences, processes, and connects with the world around them. Identified in approximately 1 in 36 children in the United States,<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup> it is recognized within the neurodiversity paradigm as a natural human variation to be respected and accommodated rather than cured.
          </p>
          <button
            onClick={(e) => {
              e.preventDefault();
              setCurrentArticle?.('autism-overview');
            }}
            className="mt-2 px-4 py-2 bg-[#ffd166] text-[#0c264d] rounded hover:bg-[#0c264d] hover:text-white transition-colors font-bold"
          >
            Read more →
          </button>
        </section>

        {/* SECTION: CHARACTERISTICS */}
        <section id="characteristics" className="bg-white border-2 border-[#2abcd4] rounded-lg p-6 shadow-sm flow-root">
          <ImageWithFallback
            src="/images/autism/autism-main-symptoms.webp"
            alt="Autism Symptoms and Characteristics"
            className="w-56 max-w-full h-auto block mx-auto float-none md:float-right md:ml-6 mb-6 md:mb-4 mt-1 rounded-lg shadow-sm border border-[#2abcd4]"
          />
          <h2 className="text-[#0c264d] font-bold mb-4 text-2xl">Symptoms &amp; Characteristics</h2>
          <p className="mb-4 text-sm text-slate-700 leading-relaxed">
            Autistic traits encompass distinct styles of social communication, heightened or reduced sensory processing, and comfort in predictable routines. Because autism (∞) is a multidimensional spectrum, each individual combines everyday support needs with notable strengths such as deep focus, integrity, creative thinking, and pattern recognition.
          </p>
          <button
            onClick={(e) => {
              e.preventDefault();
              setCurrentArticle?.('autism-symptoms');
            }}
            className="mt-2 px-4 py-2 bg-[#ffd166] text-[#0c264d] rounded hover:bg-[#0c264d] hover:text-white transition-colors font-bold"
          >
            Read more →
          </button>
        </section>

        {/* SECTION: CAUSES */}
        <section id="causes" className="bg-white border-2 border-[#2abcd4] rounded-lg p-6 shadow-sm flow-root">
          <ImageWithFallback
            src="/images/autism/autism-main-causes.webp"
            alt="Autism Causes and Origins"
            className="w-56 max-w-full h-auto block mx-auto float-none md:float-right md:ml-6 mb-6 md:mb-4 mt-1 rounded-lg shadow-sm border border-[#2abcd4]"
          />
          <h2 className="text-[#0c264d] font-bold mb-4 text-2xl">Causes &amp; Origins</h2>
          <p className="mb-4 text-sm text-slate-700 leading-relaxed">
            Autism (∞) originates in early prenatal brain development through a strongly heritable interplay of polygenic and prenatal environmental factors, with twin and family studies estimating heritability around 80%.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup> Neuroimaging research highlights distinct patterns of synaptic and regional brain connectivity that underlie autistic sensory perception and information processing.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup>
          </p>
          <button
            onClick={(e) => {
              e.preventDefault();
              setCurrentArticle?.('autism-causes');
            }}
            className="mt-2 px-4 py-2 bg-[#ffd166] text-[#0c264d] rounded hover:bg-[#0c264d] hover:text-white transition-colors font-bold"
          >
            Read more →
          </button>
        </section>

        {/* SECTION: DIAGNOSIS */}
        <section id="diagnosis" className="bg-white border-2 border-[#2abcd4] rounded-lg p-6 shadow-sm flow-root">
          <ImageWithFallback
            src="/images/autism/autism-main-diagnosis.webp"
            alt="Autism Testing and Diagnosis"
            className="w-56 max-w-full h-auto block mx-auto float-none md:float-right md:ml-6 mb-6 md:mb-4 mt-1 rounded-lg shadow-sm border border-[#2abcd4]"
          />
          <h2 className="text-[#0c264d] font-bold mb-4 text-2xl">Testing &amp; Diagnosing</h2>
          <p className="mb-4 text-sm text-slate-700 leading-relaxed">
            Rather than relying on a single lab test, clinicians identify autism (∞) through developmental history and comprehensive neurodevelopmental evaluations guided by criteria such as the DSM-5-TR.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">4</sup> Although many children are identified early, a growing number of adolescents and adults receive affirming diagnoses later in life after years of masking.
          </p>
          <button
            onClick={(e) => {
              e.preventDefault();
              setCurrentArticle?.('autism-diagnosis');
            }}
            className="mt-2 px-4 py-2 bg-[#ffd166] text-[#0c264d] rounded hover:bg-[#0c264d] hover:text-white transition-colors font-bold"
          >
            Read more →
          </button>
        </section>

        {/* SECTION: SUPPORT */}
        <section id="support" className="bg-white border-2 border-[#2abcd4] rounded-lg p-6 shadow-sm flow-root">
          <ImageWithFallback
            src="/images/autism/autism-main-support.webp"
            alt="Autism Support and Management"
            className="w-56 max-w-full h-auto block mx-auto float-none md:float-right md:ml-6 mb-6 md:mb-4 mt-1 rounded-lg shadow-sm border border-[#2abcd4]"
          />
          <h2 className="text-[#0c264d] font-bold mb-4 text-2xl">Support &amp; Management</h2>
          <p className="mb-4 text-sm text-slate-700 leading-relaxed">
            Effective support is tailored to the individual—combining sensory-friendly environments, communication tools, occupational therapy, and educational or workplace accommodations. Neurodiversity-affirming care prioritizes autonomy, emotional safety, and practical skill-building without pressuring a person to mask core autistic traits.
          </p>
          <button
            onClick={(e) => {
              e.preventDefault();
              setCurrentArticle?.('autism-support');
            }}
            className="mt-2 px-4 py-2 bg-[#ffd166] text-[#0c264d] rounded hover:bg-[#0c264d] hover:text-white transition-colors font-bold"
          >
            Read more →
          </button>
        </section>

        {/* SECTION: LIVING */}
        <section id="living" className="bg-white border-2 border-[#2abcd4] rounded-lg p-6 shadow-sm flow-root">
          <ImageWithFallback
            src="/images/autism/autism-main-living.webp"
            alt="Living with Autism"
            className="w-56 max-w-full h-auto block mx-auto float-none md:float-right md:ml-6 mb-6 md:mb-4 mt-1 rounded-lg shadow-sm border border-[#2abcd4]"
          />
          <h2 className="text-[#0c264d] font-bold mb-4 text-2xl">Living with Autism</h2>
          <p className="mb-4 text-sm text-slate-700 leading-relaxed">
            Autistic people contribute across every field, art form, and community when environments honor their communication styles and sensory boundaries. Thriving across the lifespan involves cultivating authentic autistic identity, practicing self-advocacy, understanding legal protections, and building supportive peer connections.
          </p>
          <button
            onClick={(e) => {
              e.preventDefault();
              setCurrentArticle?.('autism-living');
            }}
            className="mt-2 px-4 py-2 bg-[#ffd166] text-[#0c264d] rounded hover:bg-[#0c264d] hover:text-white transition-colors font-bold"
          >
            Read more →
          </button>
        </section>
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
            <p>1. Maenner, M. J., et al. (2023). Prevalence and characteristics of autism spectrum disorder among children aged 8 years — Autism and Developmental Disabilities Monitoring Network, 11 sites, United States, 2020. <i>MMWR Surveillance Summaries</i> (CDC).</p>
            <p>2. Bai, D., et al. (2019). Association of genetic and environmental factors with autism in a 5-country cohort. <i>JAMA Psychiatry</i>.</p>
            <p>3. Courchesne, E., et al. (2011). Brain growth across the life span in autism: Age-specific changes in anatomical pathology. <i>Brain Research</i>.</p>
            <p>4. American Psychiatric Association. (2022). <i>Diagnostic and statistical manual of mental disorders</i> (5th ed., text rev.). American Psychiatric Publishing.</p>
          </div>
        </div>

        {/* BACKGROUND SOURCES: CYAN */}
        <div>
          <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
            Background Sources
          </h4>
          <ul className="list-none text-xs space-y-3 text-slate-600 leading-relaxed p-0 m-0" style={{ textIndent: 0 }}>
            <li>Autistic Self Advocacy Network (ASAN). (n.d.). <i>About Autism</i>.</li>
            <li>De Rubeis, S., et al. (2014). Synaptic, transcriptional and chromatin genes disrupted in autism. <i>Nature</i>.</li>
            <li>National Institute of Mental Health (NIMH). (2023). <i>Autism Spectrum Disorder</i>. National Institutes of Health.</li>
          </ul>
        </div>
      </div>
    </article>
  );
}