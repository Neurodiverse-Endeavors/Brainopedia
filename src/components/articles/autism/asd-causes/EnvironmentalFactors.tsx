import { ImageWithFallback } from '../../../../components/figma/ImageWithFallback';
import { Baby, HeartPulse } from 'lucide-react';

interface EnvironmentalFactorsProps {
  setCurrentArticle?: (article: string) => void;
}

export function EnvironmentalFactors({ setCurrentArticle }: EnvironmentalFactorsProps) {
  return (
    <article className="space-y-8 text-[#0c264d] font-spartan max-w-full w-full min-w-0 animate-in fade-in duration-300">
      {/* SECTION 1: INTRO (CYAN CARD + CENTERED w-96 GRAPHIC) */}
      <div className="bg-[#2abcd4]/20 border-2 border-[#2abcd4] rounded-xl p-4 sm:p-6 shadow-sm">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Environmental Factors
        </h2>

        <ImageWithFallback
          src="/images/autism/autism-causes-Envirotab-pregnant.webp"
          alt="Pregnant woman representing environmental factors"
          className="block mx-auto w-64 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#2abcd4] bg-white"
        />

        <div className="max-w-3xl mx-auto space-y-4 text-center">
          <p className="text-sm text-slate-700 leading-relaxed">
            When geneticists and researchers talk about the &ldquo;environment&rdquo; in relation to autism, they aren&rsquo;t just talking about trees, weather, or pollution. In developmental biology, &ldquo;environmental factors&rdquo; refer to any non-genetic biological influence that affects a child&rsquo;s development, particularly during the critical prenatal window.
          </p>

          <p className="text-sm text-slate-700 leading-relaxed">
            Research indicates that while autism is highly heritable, these non-genetic factors—such as maternal immune responses, metabolic conditions, or exposure to certain medications in utero—can interact with a child&rsquo;s genetic blueprint to influence brain development.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup>
          </p>
        </div>
      </div>

      {/* SECTION 2: THE NATAL TIMELINE (NAVY CARD + ICON-FREE 3D ACCENT BORDERS) */}
      <div className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-4 sm:p-6 shadow-sm">
        <h2 className="text-[#0c264d] font-bold mb-4 text-2xl text-center">
          Understanding the &ldquo;Natal&rdquo; Timeline
        </h2>

        <p className="text-sm text-slate-700 leading-relaxed text-center max-w-3xl mx-auto mb-8">
          When researching environmental factors that can influence neurodevelopment, you will frequently encounter these medical terms describing the different stages of early life:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-5xl mx-auto">
          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]" />
            <div className="pl-2">
              <h3 className="text-[#0c264d] font-bold text-sm uppercase tracking-wider mb-2 border-b border-gray-100 pb-1">
                Prenatal (or Antenatal)
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                <strong className="text-[#0c264d]">When:</strong> During pregnancy, before the baby is born.<br />
                <strong className="text-[#0c264d]">Environment:</strong> Factors during this time include maternal health, nutrition, stress levels, and the baby&rsquo;s exposure to the mother&rsquo;s internal environment.
              </p>
            </div>
          </div>

          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]" />
            <div className="pl-2">
              <h3 className="text-[#0c264d] font-bold text-sm uppercase tracking-wider mb-2 border-b border-gray-100 pb-1">
                Perinatal
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                <strong className="text-[#0c264d]">When:</strong> Around the time of birth (typically the weeks immediately right before, during, and right after delivery).<br />
                <strong className="text-[#0c264d]">Environment:</strong> Focuses on factors during the labor and delivery process itself, such as oxygen supply, birth weight, or any complications during birth.
              </p>
            </div>
          </div>

          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]" />
            <div className="pl-2">
              <h3 className="text-[#0c264d] font-bold text-sm uppercase tracking-wider mb-2 border-b border-gray-100 pb-1">
                Neonatal
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                <strong className="text-[#0c264d]">When:</strong> Immediately after birth (specifically the first 28 days of life).<br />
                <strong className="text-[#0c264d]">Environment:</strong> Relates to the newborn&rsquo;s immediate adaptation to the outside world, including early feeding, sleep environments, and neonatal medical care.
              </p>
            </div>
          </div>

          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]" />
            <div className="pl-2">
              <h3 className="text-[#0c264d] font-bold text-sm uppercase tracking-wider mb-2 border-b border-gray-100 pb-1">
                Postnatal
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                <strong className="text-[#0c264d]">When:</strong> After birth (usually referring to the first year of life and beyond).<br />
                <strong className="text-[#0c264d]">Environment:</strong> Environmental factors here shift heavily to the external world—the home environment, family dynamics, early social interactions, and childhood experiences.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* SECTION 3: EARLY-LIFE BIOLOGICAL FACTORS (CYAN CARD + INVERTED NAVY/CYAN BADGES & 2-COLOR DIAMONDS) */}
      <div className="bg-[#2abcd4]/20 border-2 border-[#2abcd4] rounded-xl p-4 sm:p-6 shadow-sm">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Early-Life Biological Factors
        </h2>
        <ImageWithFallback
          src="/images/autism/autism-causes-Envirotab-early-life.webp"
          alt="Pregnant woman representing environmental factors"
          className="block mx-auto w-80 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#2abcd4] bg-white"
        />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {/* Prenatal Factors (Standard Navy/Cyan Badge) */}
          <div className="bg-white p-5 sm:p-6 rounded-xl shadow-sm border-t-4 border-[#0c264d]">
            <div className="flex items-center gap-3 mb-4 border-b border-gray-100 pb-3">
              <div className="w-10 h-10 rounded-lg bg-[#0c264d] text-[#2abcd4] flex items-center justify-center shrink-0 shadow-sm">
                <Baby className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-lg text-[#0c264d]">Prenatal Factors</h3>
                <p className="text-xs text-slate-500 italic">Factors during pregnancy associated with increased likelihood</p>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <div className="w-2.5 h-2.5 rotate-45 bg-[#0c264d] mt-1.5 shrink-0" />
                <p className="text-xs text-slate-700 leading-relaxed">
                  <strong className="text-[#0c264d]">Advanced parental age:</strong> Both maternal and paternal age over 35.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup>
                </p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2.5 h-2.5 rotate-45 bg-[#2abcd4] mt-1.5 shrink-0" />
                <p className="text-xs text-slate-700 leading-relaxed">
                  <strong className="text-[#0c264d]">Maternal infections:</strong> Severe infections, particularly in the second trimester.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup>
                </p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2.5 h-2.5 rotate-45 bg-[#0c264d] mt-1.5 shrink-0" />
                <p className="text-xs text-slate-700 leading-relaxed">
                  <strong className="text-[#0c264d]">Maternal immune activation:</strong> Immune responses affecting fetal brain development.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup>
                </p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2.5 h-2.5 rotate-45 bg-[#2abcd4] mt-1.5 shrink-0" />
                <p className="text-xs text-slate-700 leading-relaxed">
                  <strong className="text-[#0c264d]">Certain medications:</strong> Valproic acid exposure during pregnancy.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup>
                </p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2.5 h-2.5 rotate-45 bg-[#0c264d] mt-1.5 shrink-0" />
                <p className="text-xs text-slate-700 leading-relaxed">
                  <strong className="text-[#0c264d]">Prenatal nutrition:</strong> Deficiencies in nutrients like folic acid.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup>
                </p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2.5 h-2.5 rotate-45 bg-[#2abcd4] mt-1.5 shrink-0" />
                <p className="text-xs text-slate-700 leading-relaxed">
                  <strong className="text-[#0c264d]">Gestational diabetes:</strong> Metabolic conditions affecting development.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">4</sup>
                </p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2.5 h-2.5 rotate-45 bg-[#0c264d] mt-1.5 shrink-0" />
                <p className="text-xs text-slate-700 leading-relaxed">
                  <strong className="text-[#0c264d]">Air pollution:</strong> Exposure during pregnancy and early life.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup>
                </p>
              </div>
            </div>
          </div>

          {/* Perinatal & Neonatal Factors (Inverted Cyan/Navy Twin Badge) */}
          <div className="bg-white p-5 sm:p-6 rounded-xl shadow-sm border-t-4 border-[#2abcd4]">
            <div className="flex items-center gap-3 mb-4 border-b border-gray-100 pb-3">
              <div className="w-10 h-10 rounded-lg bg-[#2abcd4] text-[#0c264d] flex items-center justify-center shrink-0 shadow-sm">
                <HeartPulse className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-lg text-[#0c264d]">Perinatal &amp; Neonatal Factors</h3>
                <p className="text-xs text-slate-500 italic">Complications around birth associated with modest likelihood increases</p>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <div className="w-2.5 h-2.5 rotate-45 bg-[#2abcd4] mt-1.5 shrink-0" />
                <p className="text-xs text-slate-700 leading-relaxed">
                  <strong className="text-[#0c264d]">Preterm birth:</strong> Birth before 37 weeks, especially very preterm birth.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">4</sup>
                </p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2.5 h-2.5 rotate-45 bg-[#0c264d] mt-1.5 shrink-0" />
                <p className="text-xs text-slate-700 leading-relaxed">
                  <strong className="text-[#0c264d]">Low birth weight:</strong> Particularly very low birth weight infants.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">4</sup>
                </p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2.5 h-2.5 rotate-45 bg-[#2abcd4] mt-1.5 shrink-0" />
                <p className="text-xs text-slate-700 leading-relaxed">
                  <strong className="text-[#0c264d]">Birth complications:</strong> Significant oxygen deprivation (hypoxia).<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup>
                </p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2.5 h-2.5 rotate-45 bg-[#0c264d] mt-1.5 shrink-0" />
                <p className="text-xs text-slate-700 leading-relaxed">
                  <strong className="text-[#0c264d]">Multiple births:</strong> Twins and higher-order multiples show a slightly elevated likelihood.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">4</sup>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* SECTION 4: SSRIS & GENE-ENVIRONMENT INTERACTIONS (NAVY CARD + ICON-FREE 3D ACCENT BORDERS) */}
      <div className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-4 sm:p-6 shadow-sm">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Antidepressants (SSRIs) &amp; Gene-Environment Interactions
        </h2>
        <ImageWithFallback
          src="/images/autism/autism-causes-Envirotab-SSRI.webp"
          alt="Pregnant woman representing environmental factors"
          className="block mx-auto w-80 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#2abcd4] bg-white"
        />
        <div className="space-y-4 max-w-5xl mx-auto">
          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]" />
            <div className="pl-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-2 border-b border-gray-100 pb-1">
                The Complexity of Antidepressants (SSRIs)
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                Parents often ask about the safety of taking antidepressants during pregnancy. Studying this is notoriously difficult; researchers cannot ethically run randomized trials on pregnant women, so they must rely on observational data. While early studies suggested a slight link between SSRIs and autism, massive, rigorous sibling-studies revealed that when researchers adjust for the mother&rsquo;s underlying depression and psychiatric genetics, the link to the medication itself largely disappears.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">5</sup>
              </p>
            </div>
          </div>

          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]" />
            <div className="pl-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-2 border-b border-gray-100 pb-1">
                The Third Trimester Debate
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                Historically, some doctors advised tapering off SSRIs in the third trimester. This was primarily to prevent &ldquo;neonatal adaptation syndrome&rdquo; (mild, temporary withdrawal symptoms like jitteriness in the newborn), not because it caused autism. Today, major medical guidelines often advise against tapering if it risks severe postpartum depression. Untreated maternal depression carries intense risks for fetal development, and a healthy, bonded mother is the most critical environmental factor for a newborn&rsquo;s development.
              </p>
            </div>
          </div>

          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]" />
            <div className="pl-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-2 border-b border-gray-100 pb-1">
                Gene-Environment Interactions
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                Environmental factors likely do not act alone, but interact dynamically with genetic susceptibility. Individual genetic profiles may determine how strongly specific prenatal or biological factors influence brain development.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* SECTION 5: VACCINES, SCHEDULE & IMMUNE SYSTEM (CYAN CARD + CENTERED w-96 GRAPHIC + INVERTED DOUBLE-RING STEP CARDS) */}
      <div className="bg-[#2abcd4]/20 border-2 border-[#2abcd4] rounded-xl p-4 sm:p-6 shadow-sm">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Vaccines, The Schedule &amp; The Immune System
        </h2>
       <p className="mb-8 text-sm leading-relaxed text-slate-700 text-left max-w-3xl mx-auto">
          It is a deeply understandable, protective instinct for parents to worry about the &ldquo;immunological load&rdquo; of the vaccine schedule on a tiny infant. Many wonder if spacing vaccines out might be safer, particularly for a genetically susceptible child. Extensive, global research has conclusively proven that vaccines do not cause autism.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">6, 7</sup> To address parents&rsquo; specific concerns about the <i>schedule</i>, researchers have thoroughly studied these critical areas:
        </p>
        <ImageWithFallback
          src="/images/autism/autism-causes-Envirotab-SmallShot.webp"
          alt="Toddler in nature representing early childhood immunity"
          className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#2abcd4] bg-white"
        />

 

        <div className="space-y-4 max-w-5xl mx-auto">
          {/* 1. Standard Navy/Cyan Badge */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]" />
            <div className="w-12 h-12 rounded-full bg-[#0c264d] text-[#2abcd4] flex items-center justify-center font-bold text-base shrink-0 shadow-md ring-2 ring-offset-2 ring-[#2abcd4]">
              1
            </div>
            <div className="pr-2">
              <h3 className="font-bold text-[#0c264d] text-sm mb-1">The Antigen Load</h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                Because modern vaccines are highly purified, the total &ldquo;antigen load&rdquo; (the immune-stimulating proteins) a child receives today from the <i>entire</i> schedule is a fraction of what a child received decades ago from just one or two shots. Clinical studies measuring the exact antigen load in children with and without autism show absolutely no difference.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">8</sup>
              </p>
            </div>
          </div>

          {/* 2. Inverted Cyan/Navy Twin Badge */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]" />
            <div className="w-12 h-12 rounded-full bg-[#2abcd4] text-[#0c264d] flex items-center justify-center font-bold text-base shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0c264d]">
              2
            </div>
            <div className="pr-2 space-y-2">
              <h3 className="font-bold text-[#0c264d] text-sm">
                &ldquo;Why So Early?&rdquo; (The Hepatitis B Example)
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                Parents logically ask why a 2-hour-old newborn needs a vaccine for Hepatitis B—a blood-borne virus typically associated with adult transmission. The answer lies in a major public health policy shift from 1991. Before then, the CDC only vaccinated &ldquo;high-risk&rdquo; adults, but that strategy failed to stop the virus from spreading. In response, they shifted to a universal newborn approach to build a completely immune generation from the ground up.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">9</sup>
              </p>
              <p className="text-xs text-slate-700 leading-relaxed">
                For a baby born in a low-risk household to a mother who truly tested negative, the individual, immediate risk of exposure is indeed incredibly small. However, the CDC maintains the universal birth dose because prenatal tests can occasionally yield false negatives, and adults can carry the virus entirely asymptomatically. If a newborn is accidentally exposed (even through microscopic blood contact from an undiagnosed caregiver&rsquo;s cracked skin), their immature immune system cannot fight it off, leading to a 90% chance of a chronic, life-threatening infection.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">10</sup> In this context, the birth dose acts as a broad public health net and a universal fail-safe.
              </p>
            </div>
          </div>

          {/* 3. Standard Navy/Cyan Badge */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]" />
            <div className="w-12 h-12 rounded-full bg-[#0c264d] text-[#2abcd4] flex items-center justify-center font-bold text-base shrink-0 shadow-md ring-2 ring-offset-2 ring-[#2abcd4]">
              3
            </div>
            <div className="pr-2">
              <h3 className="font-bold text-[#0c264d] text-sm mb-1">The Window of Vulnerability</h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                The schedule is not designed for a doctor&rsquo;s convenience; it is meticulously timed to protect infants during their highest &ldquo;window of vulnerability.&rdquo; Spacing out vaccines does not reduce autism likelihood; it artificially extends the amount of time an infant is unprotected from lethal diseases (like pertussis/whooping cough) during the exact months their airways are too small to handle them. Furthermore, spacing them out increases the number of trips to a pediatrician&rsquo;s waiting room, unnecessarily exposing the infant to everyday viruses like RSV.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">11</sup>
              </p>
            </div>
          </div>

          {/* 4. Inverted Cyan/Navy Twin Badge */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]" />
            <div className="w-12 h-12 rounded-full bg-[#2abcd4] text-[#0c264d] flex items-center justify-center font-bold text-base shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0c264d]">
              4
            </div>
            <div className="pr-2">
              <h3 className="font-bold text-[#0c264d] text-sm mb-1">What If the Baby Is Already Sick?</h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                For mild illnesses (like a runny nose or low-grade fever), an infant&rsquo;s immune system is capable of handling a vaccine safely. However, if a child has a moderate or severe illness (such as a high fever or an infection requiring hospitalization), pediatricians <i>will</i> recommend holding off on the vaccine. This is a clinical precaution to ensure that a normal, mild vaccine side effect (like a temperature) isn&rsquo;t confused with the underlying illness getting dangerously worse. Please consult your child&rsquo;s physician for medical guidance and personalized care.
              </p>
            </div>
          </div>

          {/* 5. Standard Navy/Cyan Badge */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]" />
            <div className="w-12 h-12 rounded-full bg-[#0c264d] text-[#2abcd4] flex items-center justify-center font-bold text-base shrink-0 shadow-md ring-2 ring-offset-2 ring-[#2abcd4]">
              5
            </div>
            <div className="pr-2">
              <h3 className="font-bold text-[#0c264d] text-sm mb-1">The Prenatal Consult: Planning Ahead</h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                Because anxiety around the vaccine schedule is so common, many pediatricians strongly encourage expecting parents to schedule a prenatal consultation during the third trimester. This allows you to have a proactive, unhurried conversation about the standard timeline, discuss your family&rsquo;s specific medical history, and evaluate any tailored risk assessments (such as your individual household risk for Hepatitis B) long before the chaos of the delivery room. Establishing this collaborative, trust-based relationship early ensures you feel confident and fully supported in your child&rsquo;s care plan from day one.
              </p>
            </div>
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
            <p>1. Bai, D., et al. (2019). Association of genetic and environmental factors with autism in a 5-country cohort. <i>JAMA Psychiatry</i>.</p>
            <p>2. Modabbernia, A., et al. (2017). Environmental risk factors for autism: An evidence-based review of systematic reviews and meta-analyses. <i>Molecular Autism</i>.</p>
            <p>3. Lyall, K., et al. (2017). The changing epidemiology of autism spectrum disorders. <i>Annual Review of Public Health</i>.</p>
            <p>4. Centers for Disease Control and Prevention. (2023). Autism Spectrum Disorder (ASD): Data and Statistics. <i>CDC</i>.</p>
            <p>5. Brown, H. K., et al. (2017). Association Between Maternal Antidepressant Use During Pregnancy and Autism Spectrum Disorder: An Analysis of Sibling Subsets. <i>JAMA</i>.</p>
            <p>6. Taylor, L. E., et al. (2014). Vaccines are not associated with autism: An evidence-based meta-analysis of case-control and cohort studies. <i>Vaccine</i>.</p>
            <p>7. Hviid, A., et al. (2019). Measles, Mumps, Rubella Vaccination and Autism: A Nationwide Cohort Study. <i>Annals of Internal Medicine</i>.</p>
            <p>8. DeStefano, F., et al. (2013). Increasing exposure to antibody-stimulating proteins and polysaccharides in vaccines is not associated with risk of autism. <i>The Journal of Pediatrics</i>.</p>
            <p>9. Centers for Disease Control and Prevention. (1991). Hepatitis B virus: A comprehensive strategy for eliminating transmission in the United States through universal childhood vaccination. <i>MMWR. Recommendations and Reports</i>.</p>
            <p>10. Centers for Disease Control and Prevention. (2024). Clinical Overview of Perinatal Hepatitis B. <i>CDC</i>.</p>
            <p>11. Institute of Medicine (US) Committee on the Assessment of Studies of Health Outcomes Related to the Recommended Childhood Immunization Schedule. (2013). <i>The Childhood Immunization Schedule and Safety: Stakeholder Concerns, Scientific Evidence, and Future Studies</i>. National Academies Press.</p>
          </div>
        </div>

        {/* BACKGROUND SOURCES: CYAN */}
        <div>
          <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
            Background Sources
          </h4>
          <ul className="list-none text-xs space-y-3 text-slate-600 leading-relaxed p-0 m-0" style={{ textIndent: 0 }}>
            <li>American Academy of Pediatrics (AAP). (2022). Vaccine Safety: Get the Facts. HealthyChildren.org.</li>
            <li>American Psychiatric Association. (2022). <i>Diagnostic and statistical manual of mental disorders</i> (5th ed., text rev.). American Psychiatric Publishing.</li>
            <li>Lord, C., et al. (2018). Autism spectrum disorder. <i>The Lancet</i>.</li>
            <li>U.S. Department of Health and Human Services (HHS). (2023). Hepatitis B Basic Information.</li>
          </ul>
        </div>
      </div>
    </article>
  );
}