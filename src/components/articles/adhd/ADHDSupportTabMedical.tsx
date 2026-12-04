import { ADHDMedicationComparison } from '../../infographics/ADHDMedicationComparison';
import { ImageWithFallback } from '../../figma/ImageWithFallback';

interface ADHDSupportTabMedicalProps {
  setCurrentArticle?: (article: string) => void;
}

export function ADHDSupportTabMedical({
  setCurrentArticle,
}: ADHDSupportTabMedicalProps = {}) {
  return (
    <div className="space-y-8 animate-fadeIn w-full max-w-full min-w-0">
      {/* ==========================================
          SECTION 1: MEDICATION & STIMULANTS (Navy #0c264d + Dark Cyan #0A9DC4)
      ========================================== */}
      <section className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root min-w-0">
        <p className="text-xs uppercase tracking-wider text-[#0c264d] font-bold text-center mb-1">
          Pharmacological Options
        </p>
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Medication
        </h2>

        <ImageWithFallback
          src="/images/adhd/adhd-medical-pills-packaged.webp"
          alt="ADHD medication - packaged pills"
          className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#0c264d]"
        />

        <div className="max-w-5xl mx-auto space-y-5">
          {/* High-Contrast V4 Medical Disclaimer Plate */}
          <div className="bg-[#0c264d] text-white rounded-xl p-6 shadow-sm space-y-2.5">
            <span className="inline-block text-xs uppercase tracking-wider font-bold px-4 py-1.5 rounded-full bg-[#0A9DC4] text-white">
              Medical Disclaimer
            </span>
            <p className="text-sm text-white/95 leading-relaxed">
              All prescription and over-the-counter medications should only be used under the guidance and recommendations of a qualified medical professional. This information is for educational purposes only and does not replace professional medical advice.
            </p>
          </div>

          {/* Typographic Stat Ribbon */}
          <div className="bg-white rounded-xl border border-[#0c264d]/15 shadow-sm overflow-hidden">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-px bg-[#0c264d]/15">
              <div className="bg-white p-5 text-center">
                <div className="text-3xl font-bold text-[#0c264d] tracking-tight">
                  70–80%
                </div>
                <div className="text-[11px] uppercase tracking-wider font-bold text-[#0A9DC4] mt-1">
                  Stimulant Response Rate
                </div>
              </div>
              <div className="bg-[#0A9DC4]/10 p-5 text-center">
                <div className="text-3xl font-bold text-[#0c264d] tracking-tight">
                  3–6 hrs
                </div>
                <div className="text-[11px] uppercase tracking-wider font-bold text-[#0A9DC4] mt-1">
                  Short-Acting Duration
                </div>
              </div>
              <div className="bg-white p-5 text-center">
                <div className="text-3xl font-bold text-[#0c264d] tracking-tight">
                  8–12 hrs
                </div>
                <div className="text-[11px] uppercase tracking-wider font-bold text-[#0A9DC4] mt-1">
                  Long-Acting Duration
                </div>
              </div>
            </div>
          </div>

          {/* 2-Column Editorial Hairline Sheet */}
          <div className="bg-white rounded-xl border border-[#0c264d]/15 shadow-sm overflow-hidden">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-[#0c264d]/15">
              <div className="bg-white p-6 space-y-3">
                <span className="inline-block text-xs uppercase tracking-wider font-bold px-4 py-1.5 rounded-full bg-[#0c264d] text-white">
                  01 · First-Line Efficacy
                </span>
                <p className="text-sm text-slate-700 leading-relaxed">
                  Medication is often the first-line treatment for ADHD, particularly for moderate to severe symptoms. Stimulant medications are highly effective for about 70-80% of people with ADHD,<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1, 2</sup> with improvements typically seen in attention, impulse control, and hyperactivity. Meta-analyses consistently demonstrate large effect sizes for stimulant medications across multiple outcome domains.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3, 4</sup>
                </p>
              </div>

              <div className="bg-white p-6 space-y-3">
                <span className="inline-block text-xs uppercase tracking-wider font-bold px-4 py-1.5 rounded-full bg-[#0A9DC4] text-white">
                  02 · Stimulant Medications
                </span>
                <h3 className="text-[#0c264d] font-bold text-base">
                  Stimulant Medications
                </h3>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Despite the name, stimulants have a paradoxically calming effect for people with ADHD by increasing dopamine and norepinephrine in the brain. Two main categories exist:
                </p>
                <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed">
                  <li>
                    <strong>Methylphenidate-based:</strong> Ritalin, Concerta, Focalin, Daytrana patch. Available in short-acting (3-6 hours) and long-acting (8-12 hours) formulations<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">5, 6</sup>
                  </li>
                  <li>
                    <strong>Amphetamine-based:</strong> Adderall, Vyvanse, Dexedrine. Also available in various durations of action
                  </li>
                </ul>
                <p className="text-xs text-slate-700 leading-relaxed pt-1">
                  Common side effects include decreased appetite, difficulty sleeping, increased heart rate, and mild headaches. Most side effects are mild and diminish over time or with dosage adjustment.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION 2: NON-STIMULANTS & CONSIDERATIONS (Dark Cyan #0A9DC4 + Navy #0c264d)
      ========================================== */}
      <section className="bg-[#0A9DC4]/15 border-2 border-[#0A9DC4] rounded-xl p-6 shadow-sm flow-root min-w-0">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Non-Stimulant Options & Clinical Considerations
        </h2>

        <div className="max-w-5xl mx-auto space-y-6">
          {/* 2-Column Editorial Split Sheet */}
          <div className="bg-white rounded-xl border border-[#0c264d]/15 shadow-sm overflow-hidden">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-[#0c264d]/15">
              <div className="bg-white p-6 space-y-4">
                <div className="pb-3 border-b border-[#0c264d]/10 space-y-2.5">
                  <span className="inline-block text-xs uppercase tracking-wider font-bold px-4 py-1.5 rounded-full bg-[#0A9DC4] text-white">
                    01 · Alternative Options
                  </span>
                  <h3 className="text-[#0c264d] font-bold text-lg">
                    Non-Stimulant Medications
                  </h3>
                </div>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Alternative options for those who don't respond to or can't tolerate stimulants:
                </p>
                <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed">
                  <li>
                    <strong>Atomoxetine (Strattera):</strong> A norepinephrine reuptake inhibitor that takes several weeks to reach full effect
                  </li>
                  <li>
                    <strong>Guanfacine (Intuniv):</strong> An alpha-2 adrenergic agonist, helpful for hyperactivity and impulsivity
                  </li>
                  <li>
                    <strong>Clonidine (Kapvay):</strong> Another alpha-2 agonist, sometimes used in combination with stimulants
                  </li>
                  <li>
                    <strong>Bupropion (Wellbutrin):</strong> Off-label use, particularly helpful if depression is also present
                  </li>
                </ul>
              </div>

              <div className="bg-white p-6 space-y-4">
                <div className="pb-3 border-b border-[#0c264d]/10 space-y-2.5">
                  <span className="inline-block text-xs uppercase tracking-wider font-bold px-4 py-1.5 rounded-full bg-[#0c264d] text-white">
                    02 · Ongoing Care
                  </span>
                  <h3 className="text-[#0c264d] font-bold text-lg">
                    Medication Considerations
                  </h3>
                </div>
                <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2.5 leading-relaxed">
                  <li>
                    Finding the right medication and dosage may take time and adjustment
                  </li>
                  <li>
                    Side effects are usually mild and often diminish over time
                  </li>
                  <li>
                    Regular monitoring by a healthcare provider is important for safety and effectiveness
                  </li>
                  <li>
                    Medication effectiveness can be influenced by sleep, nutrition, and stress levels
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Inset Important Reminder Plate */}
          <div className="bg-white rounded-xl p-5 border border-[#0c264d]/15 shadow-sm">
            <div className="bg-[#f4f4f4] rounded-lg p-4 space-y-2">
              <span className="inline-block text-xs uppercase tracking-wider font-bold px-4 py-1.5 rounded-full bg-[#0c264d] text-white">
                Important Reminder
              </span>
              <p className="text-sm text-slate-700 leading-relaxed">
                All prescription and over-the-counter medications should only be used under the guidance and recommendations of a qualified medical professional.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION 3: MEDICATION COMPARISON CHART (Navy #0c264d — Full-Width Responsive Fit)
      ========================================== */}
      <section className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-4 sm:p-6 shadow-sm flow-root w-full max-w-full min-w-0 overflow-hidden">
        <div className="text-center mb-5 space-y-2">
          <span className="inline-block text-xs uppercase tracking-wider font-bold px-4 py-1.5 rounded-full bg-[#0A9DC4] text-white">
            Side-by-Side Reference
          </span>
          <h2 className="text-[#0c264d] font-bold text-2xl">
            ADHD Medication Comparison
          </h2>
        </div>

        <div className="w-full max-w-full min-w-0 overflow-x-auto bg-white p-3 sm:p-5 rounded-xl border border-[#0c264d]/15 shadow-sm [&>*]:w-full [&>*]:max-w-full [&>*]:min-w-0 [&>*]:mx-auto [&_svg]:w-full [&_svg]:max-w-full [&_svg]:h-auto [&_table]:w-full [&_table]:max-w-full [&_table]:min-w-0 [&_th]:whitespace-normal [&_td]:whitespace-normal [&_th]:break-words [&_td]:break-words">
          <ADHDMedicationComparison />
        </div>
      </section>

      {/* BOTTOM BACK BUTTON (Immediately Before References) */}
      <div className="mt-8 mb-12 flex justify-end w-full clear-both">
        <button
          type="button"
          onClick={() => setCurrentArticle?.('adhd')}
          className="bg-[#ffd166] hover:bg-[#0c264d] text-[#0c264d] hover:text-white font-normal py-3 px-6 rounded-lg transition-colors duration-200 flex items-center gap-2 whitespace-nowrap shrink-0 shadow-sm"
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
            Cited Studies & Statistics
          </h4>
          <div
            className="text-xs space-y-3 text-slate-600 leading-relaxed"
            style={{ textIndent: 0 }}
          >
            <p>
              1. Faraone, S. V., & Buitelaar, J. (2010). Comparing the efficacy of stimulants for ADHD in children and adolescents using meta-analysis. <i>European Child & Adolescent Psychiatry</i>.
            </p>
            <p>
              2. Spencer, T., et al. (1996). Pharmacotherapy of attention-deficit hyperactivity disorder across the life cycle. <i>Journal of the American Academy of Child & Adolescent Psychiatry</i>.
            </p>
            <p>
              3. Cortese, S., et al. (2018). Comparative efficacy and tolerability of medications for attention-deficit hyperactivity disorder in children, adolescents, and adults: a systematic review and network meta-analysis. <i>The Lancet Psychiatry</i>.
            </p>
            <p>
              4. Faraone, S. V., & Glatt, S. J. (2010). A comparison of the efficacy of medications for adult attention-deficit/hyperactivity disorder using meta-analysis of effect sizes. <i>The Journal of Clinical Psychiatry</i>.
            </p>
            <p>
              5. Pelham, W. E., et al. (2001). Once-a-day Concerta methylphenidate versus three-times-daily methylphenidate in laboratory and natural settings. <i>Pediatrics</i>.
            </p>
            <p>
              6. Biederman, J., et al. (2003). A comparison of once-daily and divided doses of modafinil in children with attention-deficit/hyperactivity disorder. <i>Journal of Clinical Psychiatry</i>.
            </p>
          </div>
        </div>

        {/* BACKGROUND SOURCES: CYAN */}
        <div>
          <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
            Background Sources
          </h4>
          <ul
            className="list-none text-xs space-y-3 text-slate-600 leading-relaxed p-0 m-0"
            style={{ textIndent: 0 }}
          >
            <li>
              Barkley, R. A. (2015). <i>Attention-Deficit Hyperactivity Disorder: A Handbook for Diagnosis and Treatment</i> (4th ed.). Guilford Press.
            </li>
            <li>
              National Institute of Mental Health. (2024). Attention-Deficit/Hyperactivity Disorder.
            </li>
            <li>
              Wolraich, M. L., et al. (2019). Clinical practice guideline for the diagnosis, evaluation, and treatment of attention-deficit/hyperactivity disorder in children and adolescents. <i>Pediatrics</i>.
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}