import { Dna, Microscope, Zap, Ear, Droplets } from 'lucide-react';
import { ImageWithFallback } from '../../../figma/ImageWithFallback';

interface GeneralProcessProps {
  setCurrentArticle?: (article: string) => void;
}

export function GeneralProcess({ setCurrentArticle }: GeneralProcessProps) {
  return (
    <article className="space-y-8 text-[#0c264d] font-spartan max-w-full w-full min-w-0 animate-in fade-in duration-300">
      {/* SECTION 1: INTRO (Cyan Card) */}
     <div className="bg-[#2abcd4]/20 border-2 border-[#2abcd4] rounded-xl p-6 shadow-sm">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          The Core Diagnostic Foundations
        </h2>

        <ImageWithFallback
          src="/images/autism/autism-diagnosis-general-foundations-1.webp"
          alt="Core diagnostic foundations and clinical frameworks for autism evaluation across the lifespan"
          className="block mx-auto w-64 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#2abcd4]"
        />

        <p className="text-sm text-slate-700 leading-relaxed text-center max-w-3xl mx-auto">
          Regardless of whether an individual is three years old or fifty, a formal autism (∞) evaluation rests on the same core clinical frameworks and a thoughtful review of overlapping medical factors. While specific assessment tools adapt across the lifespan, these foundational diagnostic pillars remain consistent.
        </p>
      </div>

      {/* SECTION 2: DIAGNOSTIC FRAMEWORKS (Navy Card + 3D Accent Border Mini-Cards, No Icons/Bullets) */}
      <div className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm">
        <h2 className="text-[#0c264d] font-bold mb-4 text-2xl text-center">
          The Diagnostic Frameworks (The &ldquo;Rulebooks&rdquo;)
        </h2>

        <p className="text-sm text-slate-700 leading-relaxed mb-6 text-center max-w-3xl mx-auto">
          Before selecting age-specific evaluations, clinicians rely on standardized international manuals to define autism (∞) criteria. Every observation, developmental interview, and assessment measure is interpreted against these shared frameworks.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-4xl mx-auto">
          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="pl-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-2 border-b border-gray-100 pb-1">
                DSM-5-TR
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                The primary diagnostic manual used in the United States. Criteria center on persistent differences in <strong className="text-[#0c264d]">social communication and interaction</strong> alongside <strong className="text-[#0c264d]">focused, repetitive patterns of behavior, interests, or sensory processing</strong> that emerge in early development and create meaningful daily support needs.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup>
              </p>
            </div>
          </div>

          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
            <div className="pl-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-2 border-b border-gray-100 pb-1">
                ICD-11
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                The World Health Organization&rsquo;s diagnostic classification manual, used globally.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup> It closely parallels the DSM-5-TR while placing explicit emphasis on clarifying whether co-occurring intellectual developmental differences or functional language needs are present.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* SECTION 3: MEDICAL & GENETIC TESTING (Yellow Card + Varied Multi-Color Double Rings, No Adjacent Cyans) */}
      <div className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm">
        <h2 className="text-[#0c264d] font-bold mb-4 text-2xl text-center">
          Medical and Genetic Testing
        </h2>

        <p className="text-sm text-slate-700 leading-relaxed mb-8 text-center max-w-3xl mx-auto">
          Although autism (∞) itself is identified clinically rather than through lab work, medical and genetic screenings are commonly offered across ages to uncover helpful genetic insights and rule out medical factors that can overlap with autistic (∞) traits.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 max-w-5xl mx-auto">
          {/* 1. Dark Cyan / Navy Ring */}
          <div className="bg-white p-5 rounded-xl shadow-sm border border-[#ffd166]/60 flex flex-col items-center text-center">
            <div className="w-12 h-12 rounded-full bg-[#0A9DC4] text-white flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0c264d] mb-3">
              <Dna className="w-6 h-6" />
            </div>
            <h3 className="text-[#0c264d] font-bold text-sm mb-1">
              Genetic Testing
            </h3>
            <p className="text-xs text-slate-700 leading-relaxed">
              Chromosomal microarray (often paired with Fragile X or targeted sequencing) is widely recommended as a first-tier evaluation, identifying known genetic variants in roughly 10–20% of cases to guide proactive healthcare.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup>
            </p>
          </div>

          {/* 2. Navy / Gold Ring */}
          <div className="bg-white p-5 rounded-xl shadow-sm border border-[#ffd166]/60 flex flex-col items-center text-center">
            <div className="w-12 h-12 rounded-full bg-[#0c264d] text-white flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166] mb-3">
              <Microscope className="w-6 h-6" />
            </div>
            <h3 className="text-[#0c264d] font-bold text-sm mb-1">
              Metabolic Screening
            </h3>
            <p className="text-xs text-slate-700 leading-relaxed">
              Considered selectively when specific clinical indicators—such as developmental regression, cyclic lethargy, seizures, or distinctive physical findings—suggest an underlying metabolic condition.
            </p>
          </div>

          {/* 3. Slate / Gold Ring */}
          <div className="bg-white p-5 rounded-xl shadow-sm border border-[#ffd166]/60 flex flex-col items-center text-center">
            <div className="w-12 h-12 rounded-full bg-[#576d8e] text-white flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166] mb-3">
              <Zap className="w-6 h-6" />
            </div>
            <h3 className="text-[#0c264d] font-bold text-sm mb-1">
              Electroencephalogram (EEG)
            </h3>
            <p className="text-xs text-slate-700 leading-relaxed">
              Recommended when staring spells, suspected seizure activity, or sudden language regression occur, ensuring co-occurring epilepsy receives prompt neurological care.
            </p>
          </div>

          {/* 4. Navy / Slate Ring */}
          <div className="bg-white p-5 rounded-xl shadow-sm border border-[#ffd166]/60 flex flex-col items-center text-center">
            <div className="w-12 h-12 rounded-full bg-[#0c264d] text-[#ffd166] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#576d8e] mb-3">
              <Ear className="w-6 h-6" />
            </div>
            <h3 className="text-[#0c264d] font-bold text-sm mb-1">
              Hearing Evaluation
            </h3>
            <p className="text-xs text-slate-700 leading-relaxed">
              An essential step to rule out peripheral hearing loss as a primary factor behind spoken-language delays or reduced response to spoken names.
            </p>
          </div>

          {/* 5. Cyan / Navy Ring */}
          <div className="bg-white p-5 rounded-xl shadow-sm border border-[#ffd166]/60 flex flex-col items-center text-center">
            <div className="w-12 h-12 rounded-full bg-[#2abcd4] text-white flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0c264d] mb-3">
              <Droplets className="w-6 h-6" />
            </div>
            <h3 className="text-[#0c264d] font-bold text-sm mb-1">
              Lead Screening
            </h3>
            <p className="text-xs text-slate-700 leading-relaxed">
              Recommended for young children when pica (mouthing or eating non-food items) or potential environmental lead exposure is present.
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
            <p>1. American Psychiatric Association. (2022). <i>Diagnostic and Statistical Manual of Mental Disorders</i> (5th ed., text rev.). American Psychiatric Publishing.</p>
            <p>2. World Health Organization. (2019). <i>International Statistical Classification of Diseases and Related Health Problems</i> (11th ed.). World Health Organization.</p>
            <p>3. Hyman, S. L., Levy, S. E., Myers, S. M., &amp; Council on Children with Disabilities, Section on Developmental and Behavioral Pediatrics. (2020). Identification, evaluation, and management of children with autism spectrum disorder. <i>Pediatrics</i>.</p>
          </div>
        </div>

        {/* BACKGROUND SOURCES: CYAN */}
        <div>
          <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
            Background Sources
          </h4>
          <ul className="list-none text-xs space-y-3 text-slate-600 leading-relaxed p-0 m-0" style={{ textIndent: 0 }}>
            <li>Harris, H. K., Sideridis, G. D., Barbaresi, W. J., &amp; Harstad, E. (2020). Pathogenic yield of genetic testing in autism spectrum disorder. <i>Pediatrics</i>.</li>
            <li>Lord, C., Brugha, T. S., Charman, T., et al. (2020). Autism spectrum disorder. <i>Nature Reviews Disease Primers</i>.</li>
            <li>Schaefer, G. B., &amp; Mendelsohn, N. J. (2013). Clinical genetics evaluation in identifying the etiology of autism spectrum disorders: 2013 guideline revisions. <i>Genetics in Medicine</i>.</li>
          </ul>
        </div>
      </div>
    </article>
  );
}