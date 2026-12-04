import {
  Info,
  Sparkles,
  BookOpen,
  Heart,
  Stethoscope,
  Megaphone,
} from 'lucide-react';
import { ImageWithFallback } from '../../figma/ImageWithFallback';

interface ADHDSymptomsTabFemalesProps {
  setCurrentArticle?: (article: string) => void;
}

export function ADHDSymptomsTabFemales({
  setCurrentArticle,
}: ADHDSymptomsTabFemalesProps = {}) {
  return (
    <article className="space-y-8 text-[#0c264d] font-spartan max-w-full w-full min-w-0 animate-fadeIn">
      {/* ==========================================
          SECTION 1: ADHD IN FEMALES (Gold #ffd166 + Navy #0c264d)
      ========================================== */}
      <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          ADHD in Females
        </h2>

        <ImageWithFallback
          src="/images/adhd/adhd-females-diversity-faces.webp"
          alt="Diverse female faces representing ADHD in females"
          className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#ffd166]"
        />

        <p className="text-sm text-slate-700 leading-relaxed text-center max-w-3xl mx-auto mb-8">
          ADHD in individuals assigned female at birth is significantly underdiagnosed and undertreated. Research suggests that girls and women with ADHD often present differently than boys and men, leading to missed or delayed diagnoses. The inattentive presentation is more common in females, and symptoms may be less externally disruptive, causing them to be overlooked.
        </p>

        {/* Disclaimer Note — Standard Circle Badge (Navy + Gold) */}
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
          <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
          <div className="w-12 h-12 rounded-full bg-[#0c264d] text-[#ffd166] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166]">
            <Info className="w-6 h-6" />
          </div>
          <div className="pr-2">
            <h3 className="text-[#0c264d] font-bold text-sm mb-1">
              Note on Gender and Research
            </h3>
            <p className="text-xs text-slate-700 leading-relaxed">
              Much of the research on ADHD has historically focused on individuals assigned male at birth, leading to an understanding of symptoms that may not fully capture the experiences of those assigned female at birth or those who identify as women and girls. While this section uses the terms "girls" and "women" based on the language used in clinical research, we acknowledge that gender exists on a spectrum and that ADHD affects people of all gender identities. The symptom patterns described here are relevant to anyone assigned female at birth and may also resonate with individuals across the gender spectrum.
            </p>
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION 2: KEY RESEARCH FINDINGS (Navy #0c264d — Icon-Free 3D Accent Cards)
      ========================================== */}
      <section className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Key Research Findings
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-5xl mx-auto">
          {/* Card 1: Navy Left Accent Stripe */}
          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="pl-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-2 border-b border-gray-100 pb-1">
                Symptom Presentation & Comorbidity
              </h3>
              <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed">
                <li>
                  Women with ADHD are more likely to have the combined type, experience greater emotional dysregulation, and report higher levels of anxiety and depression compared to men.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup>
                </li>
                <li>
                  Research indicates a significant association between adult female ADHD and higher rates of insomnia, substance abuse, chronic pain, and histories of childhood abuse.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup>
                </li>
                <li>
                  Women often exhibit inattentive symptoms, making them less likely to be diagnosed in childhood, often waiting until they recognize similar symptoms in their own children.
                </li>
              </ul>
            </div>
          </div>

          {/* Card 2: Gold Left Accent Stripe */}
          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
            <div className="pl-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-2 border-b border-gray-100 pb-1">
                Persistence Into Adulthood
              </h3>
              <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed">
                <li>
                  Research suggests that while 60% of women have symptoms lasting into adulthood, they are less likely to "outgrow" the condition than men (30%).<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup>
                </li>
              </ul>
            </div>
          </div>

          {/* Card 3: Gold Left Accent Stripe */}
          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
            <div className="pl-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-2 border-b border-gray-100 pb-1">
                Social & Personal Impact
              </h3>
              <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed">
                <li>
                  Women with ADHD face greater difficulties with peer relationships, social behavior, and sustaining stable relationships compared to women without ADHD.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup>
                </li>
                <li>
                  A qualitative study found that women with late-diagnosed ADHD experienced severe, long-term consequences, including low self-esteem, intense guilt, shame, and a sense of grieving over the life they could have led if diagnosed earlier.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">4</sup>
                </li>
              </ul>
            </div>
          </div>

          {/* Card 4: Navy Left Accent Stripe */}
          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="pl-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-2 border-b border-gray-100 pb-1">
                Medical & Diagnostic Bias
              </h3>
              <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed">
                <li>
                  Studies demonstrate a "missed diagnosis" phenomenon where professionals mislabel ADHD in women as only anxiety or depression.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup>
                </li>
                <li>
                  Female adolescents (over 13) may experience more frequent and different adverse events from stimulant medications compared to males.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION 3: ADHD IN GIRLS (Gold #ffd166 + Navy #0c264d — Inverted Badges)
      ========================================== */}
      <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          ADHD in Girls
        </h2>

        <ImageWithFallback
          src="/images/adhd/adhd-females-girl-studying.webp"
          alt="Girl studying representing ADHD presentation in girls"
          className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#ffd166]"
        />

        <p className="text-sm text-slate-700 leading-relaxed text-center max-w-3xl mx-auto mb-8">
          In childhood, symptom presentation often diverges significantly from traditional diagnostic models, leading to systemic under-identification in educational environments.
        </p>

        {/* 4 Cards — Alternating Standard & Inverted Twin Rounded Square Badges */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-5xl mx-auto">
          {/* Card 1: Standard Small Square Badge (Navy + Gold) */}
          <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="flex items-center gap-3 mb-3 pb-2 border-b border-gray-100 pr-2">
              <div className="w-10 h-10 rounded-lg bg-[#0c264d] text-[#ffd166] flex items-center justify-center shrink-0 shadow-sm ring-2 ring-offset-2 ring-[#ffd166]">
                <Sparkles className="w-5 h-5" />
              </div>
              <h3 className="text-[#0c264d] font-bold text-sm">
                Presentation Differences
              </h3>
            </div>
            <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed pr-2">
              <li>
                Girls are more likely to present with the inattentive type. They may appear dreamy, spacey, or lost in thought rather than disruptive.
              </li>
              <li>
                Hyperactivity may manifest as excessive talking, social chattiness, or emotional reactivity rather than physical restlessness.
              </li>
            </ul>
          </div>

          {/* Card 2: Inverted Twin Small Square Badge (Gold + Navy) */}
          <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
            <div className="flex items-center gap-3 mb-3 pb-2 border-b border-gray-100 pr-2">
              <div className="w-10 h-10 rounded-lg bg-[#ffd166] text-[#0c264d] flex items-center justify-center shrink-0 shadow-sm ring-2 ring-offset-2 ring-[#0c264d]">
                <BookOpen className="w-5 h-5" />
              </div>
              <h3 className="text-[#0c264d] font-bold text-sm">
                Academic Challenges
              </h3>
            </div>
            <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed pr-2">
              <li>
                Girls often mask symptoms through extra effort, maintaining acceptable grades early on but struggling as demands increase.
              </li>
              <li>
                Common challenges include organization, time management, and test-taking despite understanding the material.
              </li>
            </ul>
          </div>

          {/* Card 3: Inverted Twin Small Square Badge (Gold + Navy) */}
          <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
            <div className="flex items-center gap-3 mb-3 pb-2 border-b border-gray-100 pr-2">
              <div className="w-10 h-10 rounded-lg bg-[#ffd166] text-[#0c264d] flex items-center justify-center shrink-0 shadow-sm ring-2 ring-offset-2 ring-[#0c264d]">
                <Heart className="w-5 h-5" />
              </div>
              <h3 className="text-[#0c264d] font-bold text-sm">
                Social and Emotional Aspects
              </h3>
            </div>
            <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed pr-2">
              <li>
                More internalizing symptoms (anxiety, low self-esteem). More aware of social difficulties and internalize negative feedback.
              </li>
              <li>
                Many develop coping strategies like people-pleasing, excessive social accommodation, or withdrawal.
              </li>
            </ul>
          </div>

          {/* Card 4: Standard Small Square Badge (Navy + Gold) */}
          <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="flex items-center gap-3 mb-3 pb-2 border-b border-gray-100 pr-2">
              <div className="w-10 h-10 rounded-lg bg-[#0c264d] text-[#ffd166] flex items-center justify-center shrink-0 shadow-sm ring-2 ring-offset-2 ring-[#ffd166]">
                <Stethoscope className="w-5 h-5" />
              </div>
              <h3 className="text-[#0c264d] font-bold text-sm">
                Diagnostic Challenges
              </h3>
            </div>
            <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed pr-2">
              <li>
                Often diagnosed much later than boys; symptoms are frequently attributed to personality traits ("shy" or "daydreamer").
              </li>
              <li>
                More likely to receive misdiagnoses of anxiety or depression before ADHD is identified.
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION 4: ADHD IN WOMEN (Navy #0c264d — Icon-Free 3D Accent Cards + V4 YouTube Embed)
      ========================================== */}
      <section className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          ADHD in Women
        </h2>

        <ImageWithFallback
          src="/images/adhd/adhd-females-woman-working.webp"
          alt="Woman working representing ADHD presentation in adult women"
          className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#0c264d]"
        />

        <p className="text-sm text-slate-700 leading-relaxed text-center max-w-3xl mx-auto mb-8">
          Adult women frequently manage an immense invisible cognitive load, masking executive function differences until life stressors or shifting hormonal landscapes force a reevaluation.
        </p>

        {/* 4 Icon-Free 3D Accent Border Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-5xl mx-auto">
          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="pl-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-2 border-b border-gray-100 pb-1">
                Adult Presentation
              </h3>
              <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed">
                <li>
                  Often overwhelmed by managing multiple responsibilities (work, household, family, social obligations).
                </li>
                <li>
                  Elaborate compensatory strategies (excessive list-making, hyper-focus on organization) work until life stressors increase.
                </li>
              </ul>
            </div>
          </div>

          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
            <div className="pl-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-2 border-b border-gray-100 pb-1">
                Hormonal Influences
              </h3>
              <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed">
                <li>
                  Symptoms fluctuate with estrogen levels across the menstrual cycle, pregnancy, postpartum period, and menopause.
                </li>
                <li>
                  Often first diagnosed when the demands of parenting exceed previous coping capacities.
                </li>
              </ul>
            </div>
          </div>

          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
            <div className="pl-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-2 border-b border-gray-100 pb-1">
                Mental Health Considerations
              </h3>
              <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed">
                <li>
                  Higher rates of anxiety, depression, eating disorders, and trauma. Chronic stress from untreated ADHD contributes to this.
                </li>
                <li>
                  Increased risk for self-harm and suicidal ideation, particularly when undiagnosed.
                </li>
              </ul>
            </div>
          </div>

          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="pl-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-2 border-b border-gray-100 pb-1">
                Late Diagnosis
              </h3>
              <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed">
                <li>
                  Often diagnosed in 30s, 40s, or later, frequently when seeking an evaluation for their own child.
                </li>
                <li>
                  Late diagnosis can be both deeply validating and grief-inducing (mourning the lack of earlier support).
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* V4 YouTube Video Embed (Style A) */}
        <div className="mt-8 bg-white p-5 rounded-xl border border-gray-200 shadow-sm max-w-2xl mx-auto w-full">
          <h3 className="text-[#0c264d] font-bold mb-4 text-base text-center font-spartan">
            Featured Video: ADHD in Women
          </h3>
          <div className="relative w-full overflow-hidden pt-[56.25%] rounded-lg shadow-inner border border-[#0c264d] border-opacity-10 bg-slate-50">
            <iframe
              className="absolute top-0 left-0 w-full h-full rounded-lg"
              src="https://www.youtube.com/embed/EMpt40zNK-w?rel=0"
              title="ADHD in Women"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION 5: ADVOCACY NOTE (Gold #ffd166 + Navy #0c264d)
      ========================================== */}
      <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border-2 border-[#0c264d] shadow-sm relative overflow-hidden">
          <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
          <Megaphone className="w-7 h-7 text-[#0c264d] shrink-0 mt-0.5 ml-2" />
          <div className="pr-2">
            <h3 className="text-[#0c264d] font-bold text-sm mb-1">
              Advocacy Note
            </h3>
            <p className="text-xs text-slate-700 leading-relaxed">
              Increased awareness of how ADHD presents in individuals assigned female at birth is crucial for improving diagnosis and treatment. Healthcare providers, educators, and the general public need better education about the diverse presentations of ADHD across gender identities to ensure everyone receives appropriate support and care.
            </p>
          </div>
        </div>
      </section>

      {/* BOTTOM BACK BUTTON */}
      <div className="mt-8 mb-12 flex justify-end w-full clear-both">
        <button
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
              1. Rucklidge, J. J. (2008). Gender differences in 2 clinical trials of adults with attention-deficit/hyperactivity disorder: A retrospective data analysis. <i>Journal of Clinical Psychiatry</i>.
            </p>
            <p>
              2. Attoe, D. E., & Climie, E. A. (2023). Miss. Diagnosis: A Systematic Review of ADHD in Adult Women. <i>Journal of Attention Disorders</i>.
            </p>
            <p>
              3. Dorani, F., et al. (2021). Prevalence of hormone-related mood disorder symptoms in women with ADHD. <i>Journal of Psychiatric Research</i>.
            </p>
            <p>
              4. Smith, A., et al. (2025). Adverse experiences of women with undiagnosed ADHD and the consequences of late diagnosis.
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
              Hinshaw, S. P., et al. (2012). Prospective follow-up of girls with attention-deficit/hyperactivity disorder into early adulthood: Continuing impairment includes elevated risk for suicide attempts and self-injury. <i>Journal of Consulting and Clinical Psychology</i>.
            </li>
            <li>
              Nadeau, K. G., Littman, E. B., & Quinn, P. O. (2015). <i>Understanding girls with ADHD: How they feel and why they do what they do</i> (Updated ed.). Advantage Books.
            </li>
            <li>
              Quinn, P. O., & Madhoo, M. (2014). A review of attention-deficit/hyperactivity disorder in women and girls: Uncovering this hidden diagnosis. <i>The Primary Care Companion for CNS Disorders</i>.
            </li>
            <li>
              Skogli, E. W., et al. (2013). ADHD in girls and boys—gender differences in co-existing symptoms and executive function measures. <i>BMC Psychiatry</i>.
            </li>
            <li>
              Young, S., et al. (2020). Females with ADHD: An expert consensus statement taking a lifespan approach providing guidance for the identification and treatment of attention-deficit/hyperactivity disorder in girls and women. <i>BMC Psychiatry</i>.
            </li>
          </ul>
        </div>
      </div>
    </article>
  );
}