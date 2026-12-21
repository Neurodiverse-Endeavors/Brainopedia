import { ImageWithFallback } from '../../figma/ImageWithFallback';

interface ADHDSupportTabLifestyleProps {
  setCurrentArticle?: (article: string) => void;
}

export function ADHDSupportTabLifestyle({
  setCurrentArticle,
}: ADHDSupportTabLifestyleProps = {}) {
  return (
    <div className="space-y-8 animate-fadeIn w-full max-w-full min-w-0">
      {/* ==========================================
          SECTION 1: LIFESTYLE MODIFICATIONS & MOVEMENT (Grey-Blue #576d8e + Navy #0c264d)
      ========================================== */}
      <section className="bg-[#ffd166]/20 border-2 border-[#576d8e] rounded-xl p-6 shadow-sm flow-root">
        <p className="text-xs uppercase tracking-wider text-[#0c264d] font-bold text-center mb-1">
          Daily Health Foundations
        </p>
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Lifestyle Modifications
        </h2>

        <ImageWithFallback
          src="/images/adhd/adhd-support-lifestyle.webp"
          alt="Lifestyle modifications for ADHD"
          className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#576d8e]"
        />

        <p className="text-sm text-slate-700 leading-relaxed text-left max-w-3xl mx-auto mb-6">
          While lifestyle modifications alone are not sufficient to treat ADHD, they play a crucial supporting role in symptom management and overall well-being. Research increasingly demonstrates that certain lifestyle interventions can meaningfully improve ADHD symptoms, executive function, and quality of life when combined with other evidence-based treatments.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup>
        </p>

        <div className="max-w-5xl mx-auto space-y-5">
          {/* Typographic Stat Ribbon (12px+ Floor, Grey-Blue Center Tint) */}
          <div className="bg-white rounded-xl border border-[#0c264d]/20 shadow-sm overflow-hidden">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-px bg-[#0c264d]/15">
              <div className="bg-white p-5 text-center">
                <div className="text-3xl font-bold text-[#0c264d] tracking-tight">
                  14 Studies
                </div>
                <div className="text-xs uppercase tracking-wider font-bold text-[#576d8e] mt-1">
                  Exercise Meta-Analysis Evidence
                </div>
              </div>
              <div className="bg-[#576d8e]/15 p-5 text-center">
                <div className="text-3xl font-bold text-[#0c264d] tracking-tight">
                  25–55%
                </div>
                <div className="text-xs uppercase tracking-wider font-bold text-[#0c264d] mt-1">
                  Children with Sleep Difficulties
                </div>
              </div>
              <div className="bg-white p-5 text-center">
                <div className="text-3xl font-bold text-[#0c264d] tracking-tight">
                  Up to 80%
                </div>
                <div className="text-xs uppercase tracking-wider font-bold text-[#576d8e] mt-1">
                  Adults with Sleep Difficulties
                </div>
              </div>
            </div>
          </div>

          {/* Card 1: Physical Exercise (Un-Nested Standalone Card) */}
          <div className="bg-white rounded-xl border border-[#0c264d]/20 shadow-sm overflow-hidden">
            <div className="bg-[#0c264d] text-white px-6 py-3 min-h-[46px] flex items-center">
              <span className="block text-sm uppercase tracking-wider font-bold leading-tight">
                Aerobic &amp; Movement
              </span>
            </div>
            <div className="p-6 space-y-3">
              <h3 className="text-[#0c264d] font-bold text-xl">
                Physical Exercise
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed text-left">
                Physical exercise has emerged as one of the most promising lifestyle interventions for ADHD management. A comprehensive meta-analysis of 14 studies found that acute and regular physical exercise significantly improved attention, hyperactivity, impulsivity, anxiety, executive function, and social disorders in children with ADHD.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup> The benefits appear to be most pronounced with moderate-to-vigorous intensity aerobic exercise.
              </p>
            </div>
          </div>

          {/* Card 2: Neurobiological Mechanisms (Un-Nested Standalone Card) */}
          <div className="bg-white rounded-xl border border-[#0c264d]/20 shadow-sm overflow-hidden">
            <div className="bg-[#576d8e] text-white px-6 py-3 min-h-[46px] flex items-center">
              <span className="block text-sm uppercase tracking-wider font-bold leading-tight">
                Neurobiological Mechanisms
              </span>
            </div>
            <div className="p-6">
              <p className="text-sm text-slate-700 leading-relaxed text-left">
                Exercise benefits ADHD through multiple mechanisms: it increases dopamine and norepinephrine levels in the brain (the same neurotransmitters targeted by ADHD medications), enhances brain-derived neurotrophic factor (BDNF) which supports neuroplasticity, improves blood flow to the prefrontal cortex, and reduces overall stress and anxiety. These neurochemical changes can improve attention, executive function, and behavioral regulation.
              </p>
            </div>
          </div>

          {/* Card 3: Practical Recommendations (Un-Nested Standalone Card) */}
          <div className="bg-white rounded-xl border border-[#0c264d]/20 shadow-sm overflow-hidden">
            <div className="bg-[#0c264d] text-white px-6 py-3 min-h-[46px] flex items-center">
              <span className="block text-sm uppercase tracking-wider font-bold leading-tight">
                Practical Recommendations
              </span>
            </div>
            <div className="p-6">
              <ul className="list-disc ml-5 space-y-2 text-xs text-slate-700 leading-relaxed text-left">
                <li>
                  <strong>Duration and intensity:</strong> Aim for at least 30-60 minutes of moderate-to-vigorous physical activity most days of the week
                </li>
                <li>
                  <strong>Types of exercise:</strong> Aerobic activities (running, swimming, cycling), team sports, martial arts, dance, and activities requiring coordination show particular benefits
                </li>
                <li>
                  <strong>Timing &amp; Movement breaks:</strong> Morning exercise primes focus for the day, while brief 5-10 minute activity breaks improve immediate attention and reduce restlessness
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION 2: SLEEP HYGIENE & INTERVENTIONS (Navy #0c264d + Grey-Blue #576d8e)
      ========================================== */}
      <section className="bg-[#ffd166]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Sleep Hygiene and Interventions
        </h2>

        {/* Three Un-Nested Standalone Cards */}
        <div className="max-w-5xl mx-auto space-y-5">
          {/* Card 1: Circadian & Rest */}
          <div className="bg-white rounded-xl border border-[#0c264d]/20 shadow-sm overflow-hidden">
            <div className="bg-[#576d8e] text-white px-6 py-3 min-h-[46px] flex items-center">
              <span className="block text-sm uppercase tracking-wider font-bold leading-tight">
                Circadian &amp; Rest
              </span>
            </div>
            <div className="p-6">
              <p className="text-sm text-slate-700 leading-relaxed text-left">
                Sleep problems are highly prevalent in individuals with ADHD, affecting 25-55% of children and up to 80% of adults with the condition.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3, 4</sup> Common sleep difficulties include delayed sleep onset, insomnia, restless sleep, difficulty waking, and daytime sleepiness. Poor sleep significantly exacerbates ADHD symptoms, creating a problematic cycle where ADHD interferes with sleep, and inadequate sleep worsens ADHD symptoms.
              </p>
            </div>
          </div>

          {/* Card 2: Sleep and ADHD Symptoms */}
          <div className="bg-white rounded-xl border border-[#0c264d]/20 shadow-sm overflow-hidden">
            <div className="bg-[#0c264d] text-white px-6 py-3 min-h-[46px] flex items-center">
              <span className="block text-sm uppercase tracking-wider font-bold leading-tight">
                Sleep and ADHD Symptoms
              </span>
            </div>
            <div className="p-6">
              <p className="text-sm text-slate-700 leading-relaxed text-left">
                Research demonstrates that sleep deprivation in typically developing children produces behaviors remarkably similar to ADHD symptoms—including inattention, hyperactivity, and impulsivity.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">5</sup> For individuals with ADHD, sleep problems compound existing difficulties with attention, emotional regulation, and executive function. Some researchers have proposed that sleep problems may contribute to the development or maintenance of ADHD symptoms in certain individuals.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">6</sup>
              </p>
            </div>
          </div>

          {/* Card 3: Evidence-Based Sleep Strategies */}
          <div className="bg-white rounded-xl border border-[#0c264d]/20 shadow-sm overflow-hidden">
            <div className="bg-[#576d8e] text-white px-6 py-3 min-h-[46px] flex items-center">
              <span className="block text-sm uppercase tracking-wider font-bold leading-tight">
                Evidence-Based Sleep Strategies
              </span>
            </div>
            <div className="p-6">
              <ul className="list-disc ml-5 space-y-2 text-xs text-slate-700 leading-relaxed text-left">
                <li>
                  <strong>Consistent sleep schedule:</strong> Going to bed and waking up at the same time every day, even on weekends, helps regulate the body&apos;s circadian rhythm
                </li>
                <li>
                  <strong>Bedtime routine &amp; Screen limits:</strong> A predictable 30-60 minute wind-down routine signals the body to prepare for sleep. Avoid screens 1-2 hours before bed, as blue light suppresses melatonin production
                </li>
                <li>
                  <strong>Sleep environment &amp; Stimulants:</strong> Keep the bedroom cool (65-68°F), dark, and quiet. Monitor caffeine intake and medication timing, as stimulant medications can interfere with sleep onset
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION 3: NUTRITION, DIET & MINDFULNESS (Grey-Blue #576d8e + Navy #0c264d)
      ========================================== */}
      <section className="bg-[#ffd166]/20 border-2 border-[#576d8e] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Nutrition, Diet &amp; Mindfulness
        </h2>

        <div className="max-w-5xl mx-auto space-y-5">
          {/* Card 1: Nutrition and Diet Overview (Un-Nested Standalone Card) */}
          <div className="bg-white rounded-xl border border-[#0c264d]/20 shadow-sm overflow-hidden">
            <div className="bg-[#0c264d] text-white px-6 py-3 min-h-[46px] flex items-center">
              <span className="block text-sm uppercase tracking-wider font-bold leading-tight">
                Nutritional Support
              </span>
            </div>
            <div className="p-6 space-y-3">
              <h3 className="text-[#0c264d] font-bold text-xl">
                Nutrition and Diet
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed text-left">
                The relationship between diet and ADHD symptoms is complex and an area of ongoing research. While no single dietary intervention has been shown to be universally effective for ADHD, certain nutritional considerations may be helpful for some individuals.
              </p>
            </div>
          </div>

          {/* Card 2: 3-Column Nutrition Matrix (Un-Nested Standalone Ledger, Matched md:h-12 Top Bars) */}
          <div className="bg-white rounded-xl border border-[#0c264d]/20 shadow-sm overflow-hidden">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-[#0c264d]/15">
              <div className="bg-white flex flex-col">
                <div className="bg-[#576d8e] text-white px-5 py-2.5 min-h-[46px] md:h-12 flex items-center">
                  <span className="block text-xs sm:text-[13px] uppercase tracking-wider font-bold leading-tight">
                    Supplementation
                  </span>
                </div>
                <div className="p-5 space-y-2.5 flex-1">
                  <div className="pb-2 border-b border-[#0c264d]/10 md:min-h-[44px] flex items-center">
                    <h4 className="text-[#0c264d] font-bold text-sm leading-snug">
                      Omega-3 Fatty Acids
                    </h4>
                  </div>
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    Some research suggests that omega-3 fatty acid supplementation (particularly EPA and DHA) may produce modest improvements in ADHD symptoms, especially inattention.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">7</sup> While the effect sizes are generally small compared to medication, omega-3s are well-tolerated and may provide complementary benefits.
                  </p>
                </div>
              </div>

              <div className="bg-white flex flex-col">
                <div className="bg-[#0c264d] text-white px-5 py-2.5 min-h-[46px] md:h-12 flex items-center">
                  <span className="block text-sm uppercase tracking-wider font-bold leading-tight">
                    Sensitivities
                  </span>
                </div>
                <div className="p-5 space-y-2.5 flex-1">
                  <div className="pb-2 border-b border-[#0c264d]/10 md:min-h-[44px] flex items-center">
                    <h4 className="text-[#0c264d] font-bold text-sm leading-snug">
                      Artificial Food Colorings and Additives
                    </h4>
                  </div>
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    Research on artificial food colorings and preservatives shows mixed results. Some meta-analyses find small but statistically significant effects of eliminating artificial additives on hyperactivity in children.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">8</sup> While not all children with ADHD are sensitive to these substances, a small subset may benefit from dietary restriction.
                  </p>
                </div>
              </div>

              <div className="bg-white flex flex-col">
                <div className="bg-[#576d8e] text-white px-5 py-2.5 min-h-[46px] md:h-12 flex items-center">
                  <span className="block text-sm uppercase tracking-wider font-bold leading-tight">
                    Daily Basics
                  </span>
                </div>
                <div className="p-5 space-y-2.5 flex-1">
                  <div className="pb-2 border-b border-[#0c264d]/10 md:min-h-[44px] flex items-center">
                    <h4 className="text-[#0c264d] font-bold text-sm leading-snug">
                      General Nutritional Recommendations
                    </h4>
                  </div>
                  <ul className="list-disc ml-5 text-xs text-slate-700 space-y-1.5 leading-relaxed text-left">
                    <li>Balanced, regular meals</li>
                    <li>Adequate protein intake (breakfast)</li>
                    <li>Limiting refined sugar/processed foods</li>
                    <li>Adequate daily hydration</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Card 3: Mindfulness and Meditation (Standalone Card) */}
          <div className="bg-white rounded-xl border border-[#0c264d]/20 shadow-sm overflow-hidden">
            <div className="bg-[#0c264d] text-white px-6 py-3 min-h-[46px] flex items-center">
              <span className="block text-sm uppercase tracking-wider font-bold leading-tight">
                Attention Training
              </span>
            </div>
            <div className="p-6 space-y-3">
              <h3 className="text-[#0c264d] font-bold text-xl">
                Mindfulness and Meditation
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed text-left">
                Mindfulness-based interventions show promise for individuals with ADHD, with research demonstrating improvements in attention, executive functioning, and emotional regulation.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">9</sup> Mindfulness meditation training helps individuals develop meta-awareness of their internal experiences and build skills for redirecting attention. While mindfulness practice can be challenging for individuals with ADHD, adapted programs with shorter sessions and more structure have shown positive results.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* BOTTOM BACK BUTTON (Immediately Before References) */}
      <div className="mt-8 mb-12 flex justify-end w-full clear-both">
        <button
          type="button"
          onClick={() => setCurrentArticle?.('adhd')}
          className="bg-[#ffd166] hover:bg-[#0c264d] text-[#0c264d] hover:text-white font-normal py-3 px-6 rounded-lg transition-colors duration-200 flex items-center gap-2 whitespace-nowrap shrink-0 shadow-sm text-sm"
        >
          <span className="text-xl">←</span>
          All About ADHD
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
          <div
            className="text-xs space-y-3 text-slate-600 leading-relaxed text-left"
            style={{ textIndent: 0 }}
          >
            <p>
              1. Faraone, S. V., et al. (2015). Attention-deficit/hyperactivity disorder. <i>Nature Reviews Disease Primers</i>.
            </p>
            <p>
              2. Cerrillo-Urbina, A. J., et al. (2015). The effects of physical exercise in children with attention deficit hyperactivity disorder: A systematic review and meta-analysis of randomized control trials. <i>Child: Care, Health and Development</i>.
            </p>
            <p>
              3. Cortese, S., et al. (2009). Sleep in children with attention-deficit/hyperactivity disorder: Meta-analysis of subjective and objective studies. <i>Journal of the American Academy of Child &amp; Adolescent Psychiatry</i>.
            </p>
            <p>
              4. Sobanski, E., et al. (2008). Sleep in adults with attention deficit hyperactivity disorder (ADHD) before and during treatment with methylphenidate: A controlled polysomnographic study. <i>Sleep</i>.
            </p>
            <p>
              5. Fallone, G., et al. (2005). Experimental restriction of sleep opportunity in children: Effects on teacher ratings. <i>Sleep</i>.
            </p>
            <p>
              6. Chervin, R. D., et al. (1997). Symptoms of sleep disorders, inattention, and hyperactivity in children. <i>Sleep</i>.
            </p>
            <p>
              7. Bloch, M. H., &amp; Qawasmi, A. (2011). Omega-3 fatty acid supplementation for the treatment of children with attention-deficit/hyperactivity disorder symptomatology: Systematic review and meta-analysis. <i>Journal of the American Academy of Child &amp; Adolescent Psychiatry</i>.
            </p>
            <p>
              8. Nigg, J. T., et al. (2012). Meta-analysis of attention-deficit/hyperactivity disorder or attention-deficit/hyperactivity disorder symptoms, restriction diet, and synthetic food color additives. <i>Journal of the American Academy of Child &amp; Adolescent Psychiatry</i>.
            </p>
            <p>
              9. Cairncross, M., &amp; Miller, C. J. (2016). The effectiveness of mindfulness-based therapies for ADHD: A meta-analytic review. <i>Journal of Attention Disorders</i>.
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
              Cajochen, C., et al. (2011). Evening exposure to a light-emitting diodes (LED)-backlit computer screen affects circadian physiology and cognitive performance. <i>Journal of Applied Physiology</i>.
            </li>
            <li>
              Chang, Y. K., et al. (2012). Effect of acute exercise on executive function in children with attention deficit hyperactivity disorder. <i>Archives of Clinical Neuropsychology</i>.
            </li>
            <li>
              Corkum, P., et al. (1998). Sleep disturbances in children with attention-deficit/hyperactivity disorder. <i>Journal of the American Academy of Child &amp; Adolescent Psychiatry</i>.
            </li>
            <li>
              Fedewa, A. L., &amp; Ahn, S. (2011). The effects of physical activity and physical fitness on children&apos;s achievement and cognitive outcomes: A meta-analysis. <i>Research Quarterly for Exercise and Sport</i>.
            </li>
            <li>
              Gapin, J. I., et al. (2011). The effects of physical activity on attention deficit hyperactivity disorder symptoms: The evidence. <i>Preventive Medicine</i>.
            </li>
            <li>
              Gruber, R., et al. (2011). Impact of sleep extension and restriction on children&apos;s emotional lability and impulsivity. <i>Pediatrics</i>.
            </li>
            <li>
              Hillman, C. H., et al. (2008). Be smart, exercise your heart: Exercise effects on brain and cognition. <i>Nature Reviews Neuroscience</i>.
            </li>
            <li>
              Mahar, M. T., et al. (2006). Effects of a classroom-based program on physical activity and on-task behavior. <i>Medicine &amp; Science in Sports &amp; Exercise</i>.
            </li>
            <li>
              Medina, J. A., et al. (2010). Exercise impact on sustained attention of ADHD children, methylphenidate effects. <i>ADHD Attention Deficit and Hyperactivity Disorders</i>.
            </li>
            <li>
              Neeper, S. A., et al. (1995). Exercise and brain neurotrophins. <i>Nature</i>.
            </li>
            <li>
              Ratey, J. J., &amp; Loehr, J. E. (2011). The positive impact of physical activity on cognition during adulthood: A review of underlying mechanisms, evidence and recommendations. <i>Reviews in the Neurosciences</i>.
            </li>
            <li>
              van de Weijer-Bergsma, E., et al. (2012). The effectiveness of mindfulness training on behavioral problems and attentional functioning in adolescents with ADHD. <i>Journal of Child and Family Studies</i>.
            </li>
            <li>
              Wigal, S. B., et al. (2013). Exercise: Applications to childhood ADHD. <i>Journal of Attention Disorders</i>.
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}