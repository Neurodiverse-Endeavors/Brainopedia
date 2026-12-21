import { ImageWithFallback } from '../../figma/ImageWithFallback';

interface ADHDSupportTabBehavioralProps {
  setCurrentArticle?: (article: string) => void;
}

export function ADHDSupportTabBehavioral({
  setCurrentArticle,
}: ADHDSupportTabBehavioralProps = {}) {
  return (
    <div className="space-y-8 animate-fadeIn w-full max-w-full min-w-0">
      {/* ==========================================
          SECTION 1: BEHAVIORAL INTERVENTIONS & THERAPY (Gold #ffd166 + Navy #0c264d)
      ========================================== */}
      <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
        <p className="text-xs uppercase tracking-wider text-[#0c264d] font-bold text-center mb-1">
          Psychosocial Support
        </p>
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Behavioral Interventions and Therapy
        </h2>

        <ImageWithFallback
          src="/images/adhd/adhd-behavioral-family-therapy.webp"
          alt="Behavioral therapy and interventions for ADHD"
          className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#ffd166]"
        />

        <p className="text-sm text-slate-700 leading-relaxed text-left max-w-3xl mx-auto mb-8">
          Evidence-based psychosocial interventions play a critical role in ADHD treatment, particularly for children and adolescents. Recent research continues to refine these approaches to improve their efficacy and effectiveness in real-world settings.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1, 2</sup>
        </p>

        {/* Three Un-Nested Standalone Dossier Cards (Navy -> Gold -> Navy Header Bars) */}
        <div className="max-w-5xl mx-auto space-y-5">
          {/* Card 1: CBT */}
          <div className="bg-white rounded-xl border border-[#0c264d]/20 shadow-sm overflow-hidden">
            <div className="bg-[#0c264d] text-[#ffd166] px-6 py-3 min-h-[46px] flex items-center">
              <span className="block text-sm uppercase tracking-wider font-bold leading-tight">
                Cognitive &amp; Skills Therapy
              </span>
            </div>
            <div className="p-6 space-y-4">
              <h3 className="text-[#0c264d] font-bold text-xl">
                Cognitive Behavioral Therapy (CBT)
              </h3>
              <div className="space-y-3 text-sm text-slate-700 leading-relaxed text-left">
                <p>
                  CBT for ADHD helps individuals develop practical skills for managing symptoms and addressing negative thought patterns. It focuses on organization, time management, planning, and challenging unhelpful beliefs about oneself. Studies show that CBT is effective for adults with ADHD, with significant reductions in ADHD symptoms and improvements in executive functioning.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3, 4, 5</sup>
                </p>
                <p>
                  Modern CBT approaches for ADHD incorporate skills training modules targeting specific executive function deficits. These include cognitive restructuring to address negative self-perceptions that often develop after years of ADHD-related challenges, mindfulness techniques to improve sustained attention and reduce impulsivity, and practical problem-solving strategies for everyday situations. Group CBT formats have shown particular promise, offering peer support while being more cost-effective than individual therapy.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">6, 7</sup>
                </p>
                <p>
                  Recent developments in CBT delivery include digital therapeutics and smartphone-based interventions that provide real-time support and skill practice. These technology-enhanced approaches show promising results in improving treatment accessibility and engagement, particularly for young adults who may prefer app-based support over traditional therapy sessions.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">8</sup>
                </p>
              </div>
            </div>
          </div>

          {/* Card 2: Behavioral Parent Training */}
          <div className="bg-white rounded-xl border border-[#0c264d]/20 shadow-sm overflow-hidden">
            <div className="bg-[#ffd166] text-[#0c264d] border-b border-[#0c264d]/15 px-6 py-3 min-h-[46px] flex items-center">
              <span className="block text-sm uppercase tracking-wider font-bold leading-tight">
                Caregiver First-Line Support
              </span>
            </div>
            <div className="p-6 space-y-4">
              <h3 className="text-[#0c264d] font-bold text-xl">
                Behavioral Parent Training
              </h3>
              <div className="space-y-3 text-sm text-slate-700 leading-relaxed text-left">
                <p>
                  Behavioral Parent Training (BPT) is the most well-studied psychosocial intervention for ADHD and serves as a first-line intervention for younger children with ADHD. BPT is based on operant conditioning and social learning theories, teaching caregivers strategies for managing challenging behaviors, improving communication, establishing routines, and providing consistent positive reinforcement.
                </p>
                <p>
                  BPT focuses on both antecedents (effective instructions, clear rules) and consequences (active ignoring, time-out from positive reinforcement, rewards for positive behaviors). Research shows statistically significant improvements with small-to-medium effect sizes on child ADHD symptoms, parenting behaviors, parenting sense of competence, and parental mental health, with benefits sustained over the course of a year.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">9, 10, 11</sup>
                </p>
              </div>
            </div>
          </div>

          {/* Card 3: Modern Adaptations & Challenges (Un-Nested Standalone Card) */}
          <div className="bg-white rounded-xl border border-[#0c264d]/20 shadow-sm overflow-hidden">
            <div className="bg-[#0c264d] text-[#ffd166] px-6 py-3 min-h-[46px] flex items-center">
              <span className="block text-sm uppercase tracking-wider font-bold leading-tight">
                Modern Adaptations &amp; Challenges
              </span>
            </div>
            <div className="p-6 space-y-3 text-sm text-slate-700 leading-relaxed text-left">
              <p>
                To address access barriers, researchers have developed innovative delivery formats including self-directed online programs, videoconference-based sessions, and brief intervention models that can be delivered in pediatric primary care settings. These adaptations show comparable effectiveness to traditional in-person formats while significantly improving accessibility for families facing transportation, work schedule, or geographic challenges.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">8, 12, 13</sup>
              </p>
              <p>
                Recent programs also incorporate cultural adaptations to better serve diverse families, recognizing that parenting practices and family structures vary across cultures. Tailored approaches that respect cultural values while teaching core behavioral principles have demonstrated improved engagement and outcomes in underserved communities.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">14, 15</sup>
              </p>
              <p>
                Despite its effectiveness, many families who could benefit from BPT never receive it. Common barriers include practical challenges, perceptual barriers about treatment, and cultural factors.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION 2: CLASSROOM, MINDFULNESS & COACHING (Navy #0c264d + Gold #ffd166)
      ========================================== */}
      <section className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          School, Mindfulness &amp; Action-Oriented Supports
        </h2>

        {/* 3-Column Swiss Hairline Ledger (Matched lg:h-12 Top Bars & Even Subheadings, No Numbers) */}
        <div className="max-w-5xl mx-auto bg-white rounded-xl border border-[#0c264d]/20 shadow-sm overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-px bg-[#0c264d]/15">
            <div className="bg-white flex flex-col">
              <div className="bg-[#0c264d] text-[#ffd166] px-5 py-2.5 min-h-[46px] lg:h-12 flex items-center">
                <span className="block text-sm uppercase tracking-wider font-bold leading-tight">
                  School-Based
                </span>
              </div>
              <div className="p-6 space-y-3 flex-1">
                <div className="pb-2.5 border-b border-[#0c264d]/10 lg:min-h-[42px] flex items-center">
                  <h3 className="text-[#0c264d] font-bold text-[15px] leading-snug">
                    Behavioral Classroom Management
                  </h3>
                </div>
                <div className="space-y-3 text-xs text-slate-700 leading-relaxed text-left">
                  <p>
                    School-based behavioral interventions modify the classroom environment to support children with ADHD. Effective strategies include token economy systems, daily report cards that communicate between teachers and parents, preferential seating, and clear classroom rules with consistent consequences. These interventions directly target academic and social functioning in the setting where impairment is most pronounced.
                  </p>
                  <p>
                    Contemporary classroom interventions emphasize positive reinforcement systems and proactive environmental modifications rather than punitive approaches. Teachers are trained to provide frequent, specific feedback and to break tasks into manageable segments. Daily behavior report cards allow for home-school collaboration, enabling parents to reinforce classroom successes at home.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white flex flex-col">
              <div className="bg-[#ffd166] text-[#0c264d] border-b border-[#0c264d]/15 px-5 py-2.5 min-h-[46px] lg:h-12 flex items-center">
                <span className="block text-sm uppercase tracking-wider font-bold leading-tight">
                  Complementary
                </span>
              </div>
              <div className="p-6 space-y-3 flex-1">
                <div className="pb-2.5 border-b border-[#0c264d]/10 lg:min-h-[42px] flex items-center">
                  <h3 className="text-[#0c264d] font-bold text-[15px] leading-snug">
                    Mindfulness-Based Interventions
                  </h3>
                </div>
                <div className="space-y-3 text-xs text-slate-700 leading-relaxed text-left">
                  <p>
                    Mindfulness training has emerged as a complementary approach to traditional behavioral interventions. Mindfulness-based programs teach present-moment awareness and non-judgmental acceptance of thoughts and feelings. For individuals with ADHD, these practices can improve attention regulation, reduce impulsivity, and enhance emotional control.
                  </p>
                  <p>
                    Adaptations designed specifically for ADHD incorporate shorter meditation periods, more movement-based practices, and concrete skill-building exercises. Family-based mindfulness programs that teach both parents and children have shown benefits for reducing parental stress while improving child behavior regulation.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">16, 17, 18</sup> While still an emerging area, mindfulness appears most effective when combined with other evidence-based treatments rather than used in isolation.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white flex flex-col">
              <div className="bg-[#0c264d] text-[#ffd166] px-5 py-2.5 min-h-[46px] lg:h-12 flex items-center">
                <span className="block text-sm uppercase tracking-wider font-bold leading-tight">
                  Goal-Focused
                </span>
              </div>
              <div className="p-6 space-y-3 flex-1">
                <div className="pb-2.5 border-b border-[#0c264d]/10 lg:min-h-[42px] flex items-center">
                  <h3 className="text-[#0c264d] font-bold text-base leading-snug">
                    ADHD Coaching
                  </h3>
                </div>
                <div className="space-y-3 text-xs text-slate-700 leading-relaxed text-left">
                  <p>
                    ADHD coaching is a collaborative partnership between coach and client focused on developing practical strategies and systems for managing daily life challenges. Unlike therapy, coaching is action-oriented and future-focused, helping individuals identify goals, create accountability structures, and develop personalized organizational systems.
                  </p>
                  <p>
                    Coaches work with clients on time management, project planning, workplace productivity, academic success strategies, and relationship skills. Sessions typically occur weekly via phone or video call, with check-ins throughout the week. While research on ADHD coaching is still developing, preliminary studies suggest improvements in executive functioning, time management, and quality of life, particularly when coaching supplements medication or therapy.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">19, 20</sup>
                  </p>
                </div>
              </div>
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
              1. Chacko, A., et al. (2024). Improving the efficacy and effectiveness of evidence-based psychosocial interventions for attention-deficit/hyperactivity disorder (ADHD) in children and adolescents. <i>Translational Psychiatry</i>.
            </p>
            <p>
              2. Evans, S. W., et al. (2018). Evidence-based psychosocial treatments for children and adolescents with attention deficit/hyperactivity disorder. <i>Journal of Clinical Child &amp; Adolescent Psychology</i>.
            </p>
            <p>
              3. Safren, S. A., et al. (2005). Cognitive-behavioral therapy for ADHD in medication-treated adults with continued symptoms. <i>Behaviour Research and Therapy</i>.
            </p>
            <p>
              4. Ramsay, J. R., &amp; Rostain, A. L. (2008). <i>Cognitive-Behavioral Therapy for Adult ADHD: An Integrative Psychosocial and Medical Approach</i>. Routledge.
            </p>
            <p>
              5. Solanto, M. V., et al. (2010). Efficacy of meta-cognitive therapy for adult ADHD. <i>American Journal of Psychiatry</i>.
            </p>
            <p>
              6. Virta, M., et al. (2010). Adults with ADHD benefit from cognitive-behaviorally oriented group rehabilitation. <i>Journal of Attention Disorders</i>.
            </p>
            <p>
              7. Bramham, J., et al. (2009). Evaluation of group cognitive behavioral therapy for adults with ADHD. <i>Journal of Attention Disorders</i>.
            </p>
            <p>
              8. Franke, N., et al. (2018). Technology-assisted parenting interventions for families of children with ADHD. <i>Journal of Child and Family Studies</i>.
            </p>
            <p>
              9. Pelham, W. E., Jr., &amp; Fabiano, G. A. (2008). Evidence-based psychosocial treatments for attention-deficit/hyperactivity disorder. <i>Journal of Clinical Child &amp; Adolescent Psychology</i>.
            </p>
            <p>
              10. Fabiano, G. A., et al. (2015). A systematic review of meta-analyses of psychosocial treatment for attention-deficit/hyperactivity disorder. <i>Clinical Child and Family Psychology Review</i>.
            </p>
            <p>
              11. Fabiano, G. A., et al. (2009). A meta-analysis of behavioral treatments for attention-deficit/hyperactivity disorder. <i>Clinical Psychology Review</i>.
            </p>
            <p>
              12. Jones, D. J., et al. (2013). Technology-enhanced program for child disruptive behavior disorders. <i>Journal of Clinical Child &amp; Adolescent Psychology</i>.
            </p>
            <p>
              13. Xie, Y., et al. (2013). Effectiveness of videoconferencing on teaching parent training skills to parents of children with ADHD. <i>Telemedicine and e-Health</i>.
            </p>
            <p>
              14. Epstein, J. N., et al. (2015). The role of children&apos;s ethnicity in the relationship between teacher ratings of ADHD and observed classroom behavior. <i>Journal of Consulting and Clinical Psychology</i>.
            </p>
            <p>
              15. Matos, M., et al. (2009). Parent-child interaction therapy for Puerto Rican preschool children with ADHD and behavior problems. <i>Family Process</i>.
            </p>
            <p>
              16. Zylowska, L., et al. (2008). Mindfulness meditation training in adults and adolescents with ADHD. <i>Journal of Attention Disorders</i>.
            </p>
            <p>
              17. Cairncross, M., &amp; Miller, C. J. (2016). The effectiveness of mindfulness-based therapies for ADHD: A meta-analytic review. <i>Journal of Attention Disorders</i>.
            </p>
            <p>
              18. Mitchell, J. T., et al. (2017). A pilot trial of mindfulness meditation training for ADHD in adulthood. <i>Journal of Attention Disorders</i>.
            </p>
            <p>
              19. Safren, S. A. (2006). Cognitive-behavioral approaches to ADHD treatment in adulthood. <i>The Journal of Clinical Psychiatry</i>.
            </p>
            <p>
              20. Ramsay, J. R. (2010). <i>Nonmedication Treatments for Adult ADHD</i>. American Psychological Association.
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
              American Academy of Pediatrics. (2011). ADHD: Clinical practice guideline for the diagnosis, evaluation, and treatment of attention-deficit/hyperactivity disorder in children and adolescents. <i>Pediatrics</i>.
            </li>
            <li>
              Barkley, R. A. (2015). <i>Attention-Deficit Hyperactivity Disorder: A Handbook for Diagnosis and Treatment</i> (4th ed.). Guilford Press.
            </li>
            <li>
              National Institute of Mental Health. (2024). Attention-Deficit/Hyperactivity Disorder.
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}