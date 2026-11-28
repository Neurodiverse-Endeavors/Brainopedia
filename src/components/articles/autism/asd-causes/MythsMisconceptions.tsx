import { ImageWithFallback } from '../../../../components/figma/ImageWithFallback';

interface MythsMisconceptionsProps {
  setCurrentArticle?: (article: string) => void;
}

export function MythsMisconceptions({ setCurrentArticle }: MythsMisconceptionsProps) {
  return (
    <article className="space-y-6 text-[#0c264d] font-spartan max-w-full w-full min-w-0 animate-in fade-in duration-300">
      
      <div className="bg-[#2abcd4]/20 border-2 border-[#2abcd4] p-6 rounded-xl shadow-sm text-[#0c264d]">
        <h2 className="text-[#0c264d] font-bold mb-4 text-2xl text-center">Myths & Misconceptions</h2>
        
        <p className="mb-8 text-sm leading-relaxed text-slate-700 text-center max-w-3xl mx-auto">
          Because autism was historically misunderstood by both the medical community and the media, several persistent myths continue to circulate. Understanding what does <strong>not</strong> cause autism, and clearing up these misconceptions, is vital for creating a world that truly supports autistic individuals.
        </p>

        {/* ACCESSIBLE MAROON/PINK VACCINE MYTH FEATURE CARD */}
        <div className="bg-[#fdf2f8] rounded-xl shadow-sm border-2 border-[#be185d] p-6 mb-8">
          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="w-full md:w-1/3">
              <ImageWithFallback 
                src="/images/autism/autism-causes-Mythstab-vax.webp" 
                alt="Scientific debunking of vaccine myths"
                className="w-full max-w-full h-auto rounded-xl shadow-sm border border-[#be185d]"
              />
            </div>
            <div className="w-full md:w-2/3">
              <h3 className="text-[#831843] font-bold text-xl mb-2 flex items-center gap-2">
                <span>✗</span> The Vaccine Myth
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed mb-4">
                Extensive global studies involving millions of children have consistently shown <strong>no link</strong> between vaccines (including the MMR vaccine) and autism.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup>
              </p>
              <div className="bg-white p-4 rounded-r-lg border-l-4 border-[#0A9DC4] shadow-sm">
                <p className="text-sm text-[#0c264d] leading-relaxed">
                  <strong>The Fact:</strong> The original 1998 study that suggested a link was found to be fraudulent and was fully retracted. Modern science conclusively confirms vaccines are safe and do not cause autism.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* GFCF DIET MYTH CARD */}
        <div className="bg-white p-6 rounded-xl shadow-sm border-l-4 border-[#2abcd4] mb-8">
          <h3 className="font-bold mb-2 text-lg font-spartan text-[#831843]">
            <span className="text-[#be185d] mr-2">✗</span> Myth: Specific diets (like GFCF) can "cure" autism.
          </h3>
          <h4 className="font-bold text-[#0A9DC4] mb-3 text-base">
            <span className="mr-2">✓</span> Fact: Diets don't change neurology, but they can alleviate severe, hidden physical pain.
          </h4>
          <p className="text-sm text-slate-700 leading-relaxed mb-3">
            There is no diet that "cures" autism, but many parents report dramatic behavioral improvements when putting their child on a Gluten-Free/Casein-Free (GFCF) diet. Why? The answer lies in the gut. Research shows that autistic children are up to <strong>4 times more likely</strong> to experience chronic gastrointestinal (GI) issues, with 40% to 80% suffering from chronic abdominal pain or GI distress.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup>
          </p>
          <p className="text-sm text-slate-700 leading-relaxed">
            Many also experience "leaky gut" (increased intestinal permeability), where the gut lining is inflamed.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup> If a child with severe GI inflammation is non-speaking or struggles with interoception (feeling internal body signals), they cannot say, "My stomach cramps when I eat wheat." They express that pain through meltdowns, self-injury, or losing focus. When a specialized diet removes the inflammatory foods, the stomach stops hurting, and the distress behaviors vanish. The diet didn't cure the autism; it removed the physical pain.
          </p>
        </div>

        {/* MYTHS GRID */}
        <div className="grid md:grid-cols-2 gap-6 mb-4">
          <div className="bg-white p-5 rounded-r-xl shadow-sm border-l-4 border-[#be185d]">
            <h3 className="font-bold mb-2 text-lg font-spartan text-[#831843]">
              <span className="text-[#be185d] mr-2">✗</span> Myth: "Refrigerator Mothers"
            </h3>
            <p className="text-sm text-slate-700 leading-relaxed">
              In the 1950s, a devastatingly harmful theory suggested that "cold" or unaffectionate parenting caused autism. <strong>Research has entirely debunked this.</strong><sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">4, 5</sup> Autism is a biological and neurological developmental difference, not the result of parenting style or a lack of love.
            </p>
          </div>

          <div className="bg-white p-5 rounded-r-xl shadow-sm border-l-4 border-[#2abcd4]">
            <h3 className="font-bold mb-2 text-lg font-spartan text-[#0c264d]">
              <span className="text-[#be185d] mr-2">✗</span> Myth: Lack of Empathy
            </h3>
            <p className="text-sm text-slate-700 leading-relaxed">
              Many autistic individuals actually experience <em>hyper-empathy</em>. Researchers now recognize the <strong>"Double Empathy Problem."</strong><sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">6</sup> It isn't that autistic people lack empathy; rather, autistic and neurotypical people struggle to read <em>each other's</em> unique social cues. Autistic people show profound empathy when communicating with one another.
            </p>
          </div>

          <div className="bg-white p-5 rounded-r-xl shadow-sm border-l-4 border-[#ffd166]">
            <h3 className="font-bold mb-2 text-lg font-spartan text-[#0c264d]">
              <span className="text-[#be185d] mr-2">✗</span> Myth: It's a "Boy's Condition"
            </h3>
            <p className="text-sm text-slate-700 leading-relaxed">
              Historically, the diagnostic criteria were primarily based on how autism presents in young boys. Autistic girls often present differently, and intense societal pressure forces them to "mask" or mimic neurotypical behaviors much earlier.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">7</sup> This leads to generations of women only being diagnosed in adulthood after severe autistic burnout.
            </p>
          </div>

          <div className="bg-white p-5 rounded-r-xl shadow-sm border-l-4 border-[#0c264d]">
            <h3 className="font-bold mb-2 text-lg font-spartan text-[#0c264d]">
              <span className="text-[#be185d] mr-2">✗</span> Myth: The "Rain Man" Savant
            </h3>
            <p className="text-sm text-slate-700 leading-relaxed">
              Media often relies on the trope of the autistic genius. In reality, "savant syndrome" is exceptionally rare, occurring in only about 10% of the autistic population.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">8</sup> Expecting every autistic person to have a superhuman academic skill places unfair expectations on them and invalidates their real support needs.
            </p>
          </div>

          {/* NEW MYTH CARD: AUTISM & INTELLECTUAL DISABILITY */}
          <div className="bg-[#fdf2f8] p-5 rounded-r-xl shadow-sm border-l-4 border-[#be185d] md:col-span-2">
            <h3 className="font-bold mb-2 text-lg font-spartan text-[#831843]">
              <span className="text-[#be185d] mr-2">✗</span> Myth: Most Autistic People Have an Intellectual Disability
            </h3>
            <p className="text-sm text-slate-700 leading-relaxed mb-3">
              Earlier decades estimated that over 70% of autistic individuals had a co-occurring intellectual disability (ID) because diagnostic criteria focused almost exclusively on people with high support needs. As identification has broadened, modern estimates have dropped significantly—with U.S. CDC surveillance reporting roughly 37.9% and global meta-analyses estimating closer to 30–33%.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">9, 10</sup>
            </p>
            <p className="text-sm text-slate-700 leading-relaxed">
              <strong>Why Even Those Numbers Are Debated:</strong> Standard IQ tests rely heavily on spoken language, timed motor responses, and social compliance. Research shows that when autistic individuals—especially nonspeaking or minimally speaking people—are evaluated using nonverbal reasoning assessments (such as Raven's Progressive Matrices), they frequently score significantly higher than on traditional IQ tests.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">11</sup> Presuming competence and separating communication style from intelligence is essential.
            </p>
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
            <p>1. Hviid, A., et al. (2019). Measles, Mumps, Rubella Vaccination and Autism: A Nationwide Cohort Study. <i>Annals of Internal Medicine</i>.</p>
            <p>2. McElhanon, B. O., et al. (2014). Gastrointestinal symptoms in autism spectrum disorder: a meta-analysis. <i>Pediatrics</i>.</p>
            <p>3. Fiorentino, M., et al. (2016). Blood-brain barrier and intestinal epithelial barrier alterations in autism spectrum disorders. <i>Molecular Autism</i>.</p>
            <p>4. Rimland, B. (1964). <i>Infantile Autism: The Syndrome and Its Implications for a Neural Theory of Behavior</i>. Appleton-Century-Crofts.</p>
            <p>5. Folstein, S., & Rutter, M. (1977). Infantile Autism: A Genetic Study of 21 Twin Pairs. <i>Journal of Child Psychology and Psychiatry</i>.</p>
            <p>6. Milton, D. E. (2012). On the ontological status of autism: the 'double empathy problem'. <i>Disability & Society</i>.</p>
            <p>7. Loomes, R., et al. (2017). What is the male-to-female ratio in autism spectrum disorder? A systematic review and meta-analysis. <i>Journal of the American Academy of Child & Adolescent Psychiatry</i>.</p>
            <p>8. Treffert, D. A. (2009). The savant syndrome: an extraordinary condition. A synopsis: past, present, future. <i>Philosophical Transactions of the Royal Society B: Biological Sciences</i>.</p>
            <p>9. Maenner, M. J., et al. (2023). Prevalence and characteristics of autism spectrum disorder among children aged 8 years — Autism and Developmental Disabilities Monitoring Network, 11 sites, United States, 2020. <i>MMWR Surveillance Summaries</i>.</p>
            <p>10. Zeidan, J., et al. (2022). Global prevalence of autism: A systematic review update. <i>Autism Research</i>.</p>
            <p>11. Dawson, M., Soulières, I., Gernsbacher, M. A., & Mottron, L. (2007). The level and nature of autistic intelligence. <i>Psychological Science</i>.</p>
          </div>
        </div>

        {/* BACKGROUND SOURCES: CYAN */}
        <div>
          <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
            Background Sources
          </h4>
          <ul className="list-none text-xs space-y-3 text-slate-600 leading-relaxed p-0 m-0 break-words" style={{ textIndent: 0 }}>
            <li>American Psychiatric Association. (2022). <i>Diagnostic and Statistical Manual of Mental Disorders</i> (5th ed., text rev.). American Psychiatric Publishing.</li>
            <li>Institute of Medicine (US) Immunization Safety Review Committee. (2004). <i>Immunization Safety Review: Vaccines and Autism</i>. National Academies Press.</li>
            <li>Piwowarczyk, A., et al. (2018). Gluten- and casein-free diet and autism spectrum disorders in children: a systematic review. <i>European Journal of Nutrition</i>.</li>
          </ul>
        </div>
      </div>
    </article>
  );
}