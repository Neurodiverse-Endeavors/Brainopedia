import { ImageWithFallback } from "../../../figma/ImageWithFallback";
import { Sparkles, CheckCircle, Heart, TrendingUp, Shield, MessageCircle, Target, MessageSquare, Sliders, Users } from 'lucide-react';

interface OverviewContentProps {
  setCurrentArticle?: (article: string) => void;
}

export function OverviewContent({ setCurrentArticle }: OverviewContentProps) {
  return (
    <article className="space-y-8 text-[#0c264d] font-spartan max-w-full w-full">

      {/* ===== SECTION 1: CYAN OUTER CARD ===== */}
      <section className="bg-[#2abcd4]/20 border-2 border-[#2abcd4] rounded-xl p-6 shadow-sm">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Support Philosophy &amp; Approach
        </h2>

        {/* --- CENTERED GRAPHIC SECTION 1 --- */}
        <ImageWithFallback
          src="/images/autism/autism-support-Overvtab-philosph.webp"
          alt="abstract painting of philosophy and support"
          className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#2abcd4]"
        />

        {/* Core Philosophy Callouts */}
        <div className="max-w-5xl mx-auto space-y-4 mb-6">
          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="pl-2">
              <p className="text-slate-700 text-sm leading-relaxed">
                <strong className="text-[#0c264d]">Thriving, Not Conforming: </strong>
                Support for autistic individuals should be individualized, strengths-based, and centered on improving
                quality of life rather than simply reducing autistic traits.
                <sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup> The goal is to help autistic
                people thrive as themselves, not to make them &ldquo;indistinguishable from their peers.&rdquo;
                <sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup> Effective support respects
                neurodiversity while providing accommodations and skills to navigate a neurotypical world.
              </p>
            </div>
          </div>

          {/* Level 3 / High Support Needs Acknowledgement */}
          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]"></div>
            <div className="pl-2">
              <p className="text-slate-700 text-sm leading-relaxed">
                <strong className="text-[#0c264d]">Acknowledging Profound Support Needs: </strong>
                Embracing neurodiversity does not mean minimizing severe disability. For individuals with Level 3
                autism, &ldquo;thriving&rdquo; often requires intensive, 24/7 care to ensure physical safety, manage
                severe dysregulation (such as self-injury or elopement), and rigorously investigate underlying medical
                pain that cannot be verbally communicated. Validating the autistic neurotype includes validating the
                immense, daily realities of profound disability.
              </p>
            </div>
          </div>
        </div>

        {/* CORE PRINCIPLES COMPACT HORIZONTAL GRID */}
        <div className="max-w-5xl mx-auto bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
          <h3 className="text-[#0c264d] font-bold mb-5 text-xl border-b border-gray-100 pb-2">
            Core Support Principles
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Principle 1: Navy Standard Double-Ring */}
            <div className="flex items-start gap-4 p-4 bg-[#f4f4f4]/70 rounded-xl border border-gray-200">
              <div className="w-10 h-10 rounded-full bg-[#0c264d] text-[#2abcd4] flex items-center justify-center shrink-0 shadow-sm ring-2 ring-offset-2 ring-[#2abcd4] mt-0.5">
                <Sparkles className="w-5 h-5 text-[#2abcd4]" color="#2abcd4" strokeWidth={2.25} />
              </div>
              <div>
                <h4 className="text-[#0c264d] font-bold text-sm mb-1">Presume Competence</h4>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Assume understanding and potential even when not immediately obvious.
                  <sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup>
                </p>
              </div>
            </div>

            {/* Principle 2: Cyan Inverted Twin Double-Ring */}
            <div className="flex items-start gap-4 p-4 bg-[#f4f4f4]/70 rounded-xl border border-gray-200">
              <div className="w-10 h-10 rounded-full bg-[#2abcd4] text-[#0c264d] flex items-center justify-center shrink-0 shadow-sm ring-2 ring-offset-2 ring-[#0c264d] mt-0.5">
                <CheckCircle className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
              </div>
              <div>
                <h4 className="text-[#0c264d] font-bold text-sm mb-1">Respect Autonomy</h4>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Heavily support individual choice-making and self-determination.
                  <sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup>
                </p>
              </div>
            </div>

            {/* Principle 3: Cyan Inverted Twin Double-Ring */}
            <div className="flex items-start gap-4 p-4 bg-[#f4f4f4]/70 rounded-xl border border-gray-200">
              <div className="w-10 h-10 rounded-full bg-[#2abcd4] text-[#0c264d] flex items-center justify-center shrink-0 shadow-sm ring-2 ring-offset-2 ring-[#0c264d] mt-0.5">
                <Heart className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
              </div>
              <div>
                <h4 className="text-[#0c264d] font-bold text-sm mb-1">Focus on Quality of Life</h4>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Prioritize joy, comfort, and regulation, not just skill acquisition or behavior reduction.
                </p>
              </div>
            </div>

            {/* Principle 4: Navy Standard Double-Ring */}
            <div className="flex items-start gap-4 p-4 bg-[#f4f4f4]/70 rounded-xl border border-gray-200">
              <div className="w-10 h-10 rounded-full bg-[#0c264d] text-[#2abcd4] flex items-center justify-center shrink-0 shadow-sm ring-2 ring-offset-2 ring-[#2abcd4] mt-0.5">
                <TrendingUp className="w-5 h-5 text-[#2abcd4]" color="#2abcd4" strokeWidth={2.25} />
              </div>
              <div>
                <h4 className="text-[#0c264d] font-bold text-sm mb-1">Build on Strengths</h4>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Leverage special interests and deep passions for learning and engagement.
                </p>
              </div>
            </div>

            {/* Principle 5: Navy Standard Double-Ring */}
            <div className="flex items-start gap-4 p-4 bg-[#f4f4f4]/70 rounded-xl border border-gray-200">
              <div className="w-10 h-10 rounded-full bg-[#0c264d] text-[#2abcd4] flex items-center justify-center shrink-0 shadow-sm ring-2 ring-offset-2 ring-[#2abcd4] mt-0.5">
                <Shield className="w-5 h-5 text-[#2abcd4]" color="#2abcd4" strokeWidth={2.25} />
              </div>
              <div>
                <h4 className="text-[#0c264d] font-bold text-sm mb-1">Accept Autistic Ways</h4>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Do not target harmless regulatory behaviors like stimming.
                </p>
              </div>
            </div>

            {/* Principle 6: Cyan Inverted Twin Double-Ring */}
            <div className="flex items-start gap-4 p-4 bg-[#f4f4f4]/70 rounded-xl border border-gray-200">
              <div className="w-10 h-10 rounded-full bg-[#2abcd4] text-[#0c264d] flex items-center justify-center shrink-0 shadow-sm ring-2 ring-offset-2 ring-[#0c264d] mt-0.5">
                <MessageCircle className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
              </div>
              <div>
                <h4 className="text-[#0c264d] font-bold text-sm mb-1">Listen to Autistic Voices</h4>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Always center autistic perspectives in care decisions and frameworks.
                  <sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">4</sup>
                </p>
              </div>
            </div>

            {/* Principle 7: Cyan Inverted Twin Double-Ring */}
            <div className="flex items-start gap-4 p-4 bg-[#f4f4f4]/70 rounded-xl border border-gray-200">
              <div className="w-10 h-10 rounded-full bg-[#2abcd4] text-[#0c264d] flex items-center justify-center shrink-0 shadow-sm ring-2 ring-offset-2 ring-[#0c264d] mt-0.5">
                <Target className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
              </div>
              <div>
                <h4 className="text-[#0c264d] font-bold text-sm mb-1">Teach to the Individual</h4>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Recognize that one size does not fit all; adapt to their unique neurotype.
                </p>
              </div>
            </div>

            {/* Principle 8: Navy Standard Double-Ring */}
            <div className="flex items-start gap-4 p-4 bg-[#f4f4f4]/70 rounded-xl border border-gray-200">
              <div className="w-10 h-10 rounded-full bg-[#0c264d] text-[#2abcd4] flex items-center justify-center shrink-0 shadow-sm ring-2 ring-offset-2 ring-[#2abcd4] mt-0.5">
                <MessageSquare className="w-5 h-5 text-[#2abcd4]" color="#2abcd4" strokeWidth={2.25} />
              </div>
              <div>
                <h4 className="text-[#0c264d] font-bold text-sm mb-1">Support Communication</h4>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Provide immediate access to AAC and communication methods that work for them.
                </p>
              </div>
            </div>

            {/* Principle 9: Navy Standard Double-Ring */}
            <div className="flex items-start gap-4 p-4 bg-[#f4f4f4]/70 rounded-xl border border-gray-200">
              <div className="w-10 h-10 rounded-full bg-[#0c264d] text-[#2abcd4] flex items-center justify-center shrink-0 shadow-sm ring-2 ring-offset-2 ring-[#2abcd4] mt-0.5">
                <Sliders className="w-5 h-5 text-[#2abcd4]" color="#2abcd4" strokeWidth={2.25} />
              </div>
              <div>
                <h4 className="text-[#0c264d] font-bold text-sm mb-1">Sensory Environments</h4>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Reduce physical barriers rather than expecting constant sensory adaptation.
                </p>
              </div>
            </div>

            {/* Principle 10: Cyan Inverted Twin Double-Ring */}
            <div className="flex items-start gap-4 p-4 bg-[#f4f4f4]/70 rounded-xl border border-gray-200">
              <div className="w-10 h-10 rounded-full bg-[#2abcd4] text-[#0c264d] flex items-center justify-center shrink-0 shadow-sm ring-2 ring-offset-2 ring-[#0c264d] mt-0.5">
                <Users className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
              </div>
              <div>
                <h4 className="text-[#0c264d] font-bold text-sm mb-1">Promote Inclusion</h4>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Support active, meaningful participation in community life.
                  <sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== SECTION 2: NAVY OUTER CARD (ICON-FREE 3D ACCENT CARDS) ===== */}
      <section className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Red Flags: Approaches to Avoid
        </h2>

        {/* --- CENTERED GRAPHIC SECTION 2 --- */}
        <ImageWithFallback
          src="/images/autism/autism-support-Overvtab-harmful.webp"
          alt="doctor explaining approaches photo"
          className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#0c264d]"
        />

        <div className="max-w-5xl mx-auto space-y-4">
          {/* High-Contrast Navy Band Header */}
          <div className="bg-[#0c264d] text-white rounded-xl px-5 py-3.5 shadow-sm flex flex-wrap items-center justify-between gap-3">
            <h3 className="font-bold text-lg text-white">
              Unsupported Therapeutic Practices
            </h3>
            <span className="bg-[#2abcd4] text-[#0c264d] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
              Avoid · High Risk
            </span>
          </div>

          {/* 3D Accent Card 1: Navy Stripe */}
          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="pl-2">
              <h4 className="text-[#0c264d] font-bold text-base mb-1 border-b border-gray-100 pb-1">
                Conversion/Compliance-focused Interventions
              </h4>
              <p className="text-sm text-slate-700 leading-relaxed">
                Therapies that prioritize forcing a child to act &ldquo;indistinguishable from peers&rdquo; (such as
                suppressing harmless stimming or forcing eye contact) rather than focusing on the child&apos;s internal
                regulation. These have been heavily linked to severe mental health declines and PTSD.
                <sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">5</sup>
              </p>
            </div>
          </div>

          {/* 3D Accent Card 2: Cyan Stripe */}
          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]"></div>
            <div className="pl-2">
              <h4 className="text-[#0c264d] font-bold text-base mb-1 border-b border-gray-100 pb-1">
                Facilitated Communication (FC)
              </h4>
              <p className="text-sm text-slate-700 leading-relaxed">
                A discredited practice where a &ldquo;facilitator&rdquo; guides the hand or arm of a non-speaking
                individual. Systematic reviews have consistently found no evidence that the messages are authored by
                the autistic person, demonstrating instead that they reflect the facilitator&apos;s thoughts.
                <sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">6</sup>
              </p>
            </div>
          </div>

          {/* 3D Accent Card 3: Pointer to Biomedical Tiers (Navy Stripe) */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="pl-2 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div>
                <div className="flex flex-wrap items-center gap-2.5 mb-2">
                  <h3 className="text-[#0c264d] font-bold text-lg">Beware of Medical &ldquo;Cures&rdquo;</h3>
                  <span className="bg-[#0c264d] text-[#2abcd4] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                    Evidence Check
                  </span>
                </div>
                <p className="text-sm text-slate-700 max-w-2xl leading-relaxed">
                  Autism is a neurodevelopmental difference, not a disease. Always be highly skeptical of clinics or
                  practitioners selling biomedical protocols (like Chelation or MMS/Bleach) that promise to
                  &ldquo;cure&rdquo; or &ldquo;recover&rdquo; a child.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setCurrentArticle?.('autism-biomedical-tiers')}
                className="bg-[#ffd166] hover:bg-[#0c264d] text-[#0c264d] hover:text-white font-normal py-3 px-6 rounded-lg transition-colors duration-200 whitespace-nowrap text-sm shadow-sm shrink-0"
              >
                View Evidence Tiers
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* --- BOTTOM BACK BUTTON --- */}
      <div className="flex justify-end mt-8 mb-6 clear-both">
        <button
          type="button"
          onClick={() => setCurrentArticle?.('autism')}
          className="bg-[#ffd166] hover:bg-[#0c264d] text-[#0c264d] hover:text-white font-normal py-3 px-6 rounded-lg transition-colors duration-200 flex items-center gap-2 whitespace-nowrap shrink-0 shadow-sm text-sm"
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
            Cited Studies &amp; Statistics
          </h4>
          <div className="text-xs space-y-3 text-slate-600 leading-relaxed" style={{ textIndent: 0 }}>
            <p>1. Leadbitter, K., et al. (2021). Autistic Self-Advocacy and the Neurodiversity Movement: Implications for Autism Early Intervention Research and Practice. <i>Frontiers in Psychology</i>.</p>
            <p>2. Biklen, D., &amp; Burke, J. (2006). Presuming Competence. <i>Equity &amp; Excellence in Education</i>.</p>
            <p>3. Wehmeyer, M. L., et al. (2010). Self-Determination and Individuals with Severe Disabilities: Re-evaluating Meanings and Misinterpretations. <i>Research and Practice for Persons with Severe Disabilities</i>.</p>
            <p>4. Fletcher-Watson, S., et al. (2019). Making the future together: Shaping autism research through meaningful participation. <i>Autism</i>.</p>
            <p>5. Kupferstein, H. (2018). Evidence of increased PTSD symptoms in autistics exposed to applied behavior analysis. <i>Advances in Autism</i>.</p>
            <p>6. Hemsley, B., et al. (2018). Systematic review of facilitated communication 2014-2018 finds no new evidence that messages delivered using facilitated communication are authored by the person with disability. <i>Autism &amp; Developmental Language Impairments</i>, 3.</p>
          </div>
        </div>

        {/* BACKGROUND SOURCES: CYAN */}
        <div>
          <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
            Background Sources
          </h4>
          <ul className="list-none text-xs space-y-3 text-slate-600 leading-relaxed p-0 m-0" style={{ textIndent: 0 }}>
            <li>AANE (Asperger/Autism Network). <i>Navigating Autism Therapies and Interventions</i>.</li>
            <li>Autistic Self Advocacy Network (ASAN). <i>Position Statements on Support and Treatments</i>.</li>
          </ul>
        </div>
      </div>
    </article>
  );
}