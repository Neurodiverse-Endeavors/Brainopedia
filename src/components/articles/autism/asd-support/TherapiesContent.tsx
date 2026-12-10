import { ImageWithFallback } from '../../../figma/ImageWithFallback';
import {
  Target,
  MessageCircle,
  Clock,
  HeartHandshake,
  Eye,
  RefreshCw,
  Compass,
} from 'lucide-react';

interface TherapiesContentProps {
  setCurrentArticle?: (article: string) => void;
}

export function TherapiesContent({ setCurrentArticle }: TherapiesContentProps) {
  return (
    <article className="space-y-8 text-[#0c264d] font-spartan max-w-full w-full min-w-0">
      {/* ==========================================
          SECTION 1: THERAPEUTIC INTERVENTIONS (Navy — Icon-Free 3D Accent Cards)
      ========================================== */}
      <section className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Therapeutic Interventions
        </h2>

        {/* Centered Subpage Graphic (w-96) */}
        <ImageWithFallback
          src="/images/autism/autism-support-TTtab-collage.webp"
          alt="4 examples of therapies with acronyms"
          className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#0c264d]"
        />

        <p className="mb-8 text-sm leading-relaxed text-slate-700 text-center max-w-3xl mx-auto">
          Various therapeutic interventions can support autistic individuals across the lifespan. The most beneficial approach is highly individualized and should be based on the person&apos;s specific strengths, challenges, and goals—not on trying to make someone appear less autistic.
        </p>

        <div className="space-y-4 max-w-5xl mx-auto">
          {/* 1. SPEECH THERAPY (Navy Stripe) */}
          <div className="bg-white rounded-xl border border-gray-200 py-4 pl-6 pr-3 shadow-sm relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="flex flex-col sm:flex-row-reverse gap-4 items-center">
              <div className="w-52 max-w-full shrink-0">
                <ImageWithFallback
                  src="/images/autism/autism-support-TTtab-SLP.webp"
                  alt="Speech and Language Therapy graphic"
                  className="w-full max-w-full h-auto rounded-lg shadow-sm border border-[#0c264d]/20"
                />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-[#0c264d] font-bold mb-2.5 text-lg border-b border-gray-100 pb-1">
                  Speech and Language Therapy
                </h3>
                <p className="mb-3 text-sm leading-relaxed text-slate-700">
                  Speech-language pathologists (SLPs) help with all forms of communication—verbal, nonverbal, and alternative. They work on expressive and receptive language, pragmatic (social) language skills, and may provide Augmentative and Alternative Communication (AAC) systems for nonspeaking individuals or address feeding difficulties related to sensory processing.
                </p>
                <button
                  type="button"
                  onClick={() => setCurrentArticle?.('autism-speech-therapy')}
                  className="mt-1 px-4 py-2 bg-[#ffd166] text-[#0c264d] rounded-lg hover:bg-[#0c264d] hover:text-white transition-colors font-bold text-sm inline-block shadow-sm"
                >
                  Read more →
                </button>
              </div>
            </div>
          </div>

          {/* 2. OCCUPATIONAL THERAPY (Gold Stripe) */}
          <div className="bg-white rounded-xl border border-gray-200 py-4 pl-6 pr-3 shadow-sm relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
            <div className="flex flex-col sm:flex-row-reverse gap-4 items-center">
              <div className="w-52 max-w-full shrink-0">
                <ImageWithFallback
                  src="/images/autism/autism-support-TTtab-OT.webp"
                  alt="Occupational Therapy graphic"
                  className="w-full max-w-full h-auto rounded-lg shadow-sm border border-[#0c264d]/20"
                />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-[#0c264d] font-bold mb-2.5 text-lg border-b border-gray-100 pb-1">
                  Occupational Therapy (OT)
                </h3>
                <p className="mb-3 text-sm leading-relaxed text-slate-700">
                  Occupational therapists help with sensory processing, motor coordination, self-care skills, and participation in daily activities. They may work on sensory integration, fine and gross motor skills, executive functioning strategies, and identifying helpful accommodations like sensory tools or environmental modifications.
                </p>
                <button
                  type="button"
                  onClick={() => setCurrentArticle?.('autism-occupational-therapy')}
                  className="mt-1 px-4 py-2 bg-[#ffd166] text-[#0c264d] rounded-lg hover:bg-[#0c264d] hover:text-white transition-colors font-bold text-sm inline-block shadow-sm"
                >
                  Read more →
                </button>
              </div>
            </div>
          </div>

          {/* 3. ABA THERAPY (Navy Stripe) */}
          <div className="bg-white rounded-xl border border-gray-200 py-4 pl-6 pr-3 shadow-sm relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="flex flex-col sm:flex-row-reverse gap-4 items-center">
              <div className="w-52 max-w-full shrink-0">
                <ImageWithFallback
                  src="/images/autism/autism-support-TTtab-ABA.webp"
                  alt="Applied Behavior Analysis graphic"
                  className="w-full max-w-full h-auto rounded-lg shadow-sm border border-[#0c264d]/20"
                />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-[#0c264d] font-bold mb-2.5 text-lg border-b border-gray-100 pb-1">
                  Applied Behavior Analysis (ABA)
                </h3>
                <p className="mb-3 text-sm text-slate-700 leading-relaxed">
                  Applied Behavior Analysis (ABA) is a widely researched behavioral framework, though traditional compliance-driven methods remain deeply controversial due to trauma reported by autistic adults and efforts to suppress harmless traits like stimming.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">6</sup> Today, many providers have shifted toward Naturalistic Developmental Behavioral Interventions (NDBIs)—including PRT, ESDM, and NET—which use child-led, play-based approaches prioritizing autonomy and relationship-building over forced compliance.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">4</sup>
                </p>
                <button
                  type="button"
                  onClick={() => setCurrentArticle?.('autism-aba-therapy')}
                  className="mt-1 px-4 py-2 bg-[#ffd166] text-[#0c264d] rounded-lg hover:bg-[#0c264d] hover:text-white transition-colors font-bold text-sm inline-block shadow-sm"
                >
                  Read more →
                </button>
              </div>
            </div>
          </div>

          {/* 4. DEVELOPMENTAL & RELATIONSHIP-BASED THERAPIES (Gold Stripe) */}
          <div className="bg-white rounded-xl border border-gray-200 py-4 pl-6 pr-3 shadow-sm relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
            <div className="flex flex-col sm:flex-row-reverse gap-4 items-center">
              <div className="w-52 max-w-full shrink-0">
                <ImageWithFallback
                  src="/images/autism/autism-support-tttab-developmental.webp"
                  alt="Developmental and Relationship-Based Therapies graphic"
                  className="w-full max-w-full h-auto rounded-lg shadow-sm border border-[#0c264d]/20"
                />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-[#0c264d] font-bold mb-2.5 text-lg border-b border-gray-100 pb-1">
                  Developmental &amp; Relationship-Based Therapies
                </h3>
                <p className="mb-3 text-sm leading-relaxed text-slate-700">
                  Developmental, child-led models—such as DIR/Floortime, Relationship Development Intervention (RDI), SCERTS, and affirming play therapy—center on emotional co-regulation, shared joy, and authentic connection rather than behavioral compliance.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">7</sup> By following the individual&apos;s lead and natural interests, these frameworks support communication, sensory regulation, and flexible problem-solving at the person&apos;s own developmental pace.
                </p>
                <button
                  type="button"
                  onClick={() => setCurrentArticle?.('autism-developmental-therapies')}
                  className="mt-1 px-4 py-2 bg-[#ffd166] text-[#0c264d] rounded-lg hover:bg-[#0c264d] hover:text-white transition-colors font-bold text-sm inline-block shadow-sm"
                >
                  Read more →
                </button>
              </div>
            </div>
          </div>

          {/* 5. PARENT-MEDIATED & CAREGIVER-COACHING INTERVENTIONS (Navy Stripe) */}
          <div className="bg-white rounded-xl border border-gray-200 py-4 pl-6 pr-3 shadow-sm relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="flex flex-col sm:flex-row-reverse gap-4 items-center">
              <div className="w-52 max-w-full shrink-0">
                <ImageWithFallback
                  src="/images/autism/autism-support-tttab-parent-mediated.webp"
                  alt="Parent-Mediated and Caregiver-Coaching Interventions graphic"
                  className="w-full max-w-full h-auto rounded-lg shadow-sm border border-[#0c264d]/20"
                />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-[#0c264d] font-bold mb-2.5 text-lg border-b border-gray-100 pb-1">
                  Parent-Mediated &amp; Caregiver-Coaching Interventions
                </h3>
                <p className="mb-3 text-sm leading-relaxed text-slate-700">
                  Structured caregiver-coaching programs—including PACT (Preschool Autism Communication Trial), JASPER, and Hanen&apos;s More Than Words—equip parents and family members to recognize subtle communication cues and weave co-regulation into everyday routines.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">5</sup> Rather than relying solely on clinic hours, these approaches empower caregivers to build responsive, low-pressure environments at home.
                </p>
                <button
                  type="button"
                  onClick={() => setCurrentArticle?.('autism-parent-mediated')}
                  className="mt-1 px-4 py-2 bg-[#ffd166] text-[#0c264d] rounded-lg hover:bg-[#0c264d] hover:text-white transition-colors font-bold text-sm inline-block shadow-sm"
                >
                  Read more →
                </button>
              </div>
            </div>
          </div>

          {/* 6. SOCIAL SKILLS SUPPORT (Gold Stripe) */}
          <div className="bg-white rounded-xl border border-gray-200 py-4 pl-6 pr-3 shadow-sm relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
            <div className="flex flex-col sm:flex-row-reverse gap-4 items-center">
              <div className="w-52 max-w-full shrink-0">
                <ImageWithFallback
                  src="/images/autism/autism-support-TTtab-SS.webp"
                  alt="Social Skills Support graphic"
                  className="w-full max-w-full h-auto rounded-lg shadow-sm border border-[#0c264d]/20"
                />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-[#0c264d] font-bold mb-2.5 text-lg border-b border-gray-100 pb-1">
                  Social Skills Support
                </h3>
                <p className="mb-3 text-sm leading-relaxed text-slate-700">
                  Social skills interventions teach interaction strategies while respecting autistic communication styles. This includes social skills groups, peer-mediated interventions, social stories, and video modeling. Neurodiversity-informed approaches recognize the &ldquo;double empathy problem&rdquo;—that social challenges are bidirectional between autistic and non-autistic people.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup>
                </p>
                <button
                  type="button"
                  onClick={() => setCurrentArticle?.('autism-social-skills')}
                  className="mt-1 px-4 py-2 bg-[#ffd166] text-[#0c264d] rounded-lg hover:bg-[#0c264d] hover:text-white transition-colors font-bold text-sm inline-block shadow-sm"
                >
                  Read more →
                </button>
              </div>
            </div>
          </div>

          {/* 7. MENTAL HEALTH SUPPORT (Navy Stripe) */}
          <div className="bg-white rounded-xl border border-gray-200 py-4 pl-6 pr-3 shadow-sm relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="flex flex-col sm:flex-row-reverse gap-4 items-center">
              <div className="w-52 max-w-full shrink-0">
                <ImageWithFallback
                  src="/images/autism/autism-support-TTtab-MH.webp"
                  alt="Mental Health Support graphic"
                  className="w-full max-w-full h-auto rounded-lg shadow-sm border border-[#0c264d]/20"
                />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-[#0c264d] font-bold mb-2.5 text-lg border-b border-gray-100 pb-1">
                  Mental Health Support
                </h3>
                <p className="mb-3 text-sm leading-relaxed text-slate-700">
                  Autistic individuals have elevated rates of anxiety, depression, and other mental health conditions. Autism-informed therapists adapt evidence-based approaches like CBT, ACT, and DBT for autistic thinking styles and sensory needs.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup> Trauma-informed care is especially important, as many autistic people have experienced bullying, abuse, or invalidating experiences.
                </p>
                <button
                  type="button"
                  onClick={() => setCurrentArticle?.('autism-mental-health')}
                  className="mt-1 px-4 py-2 bg-[#ffd166] text-[#0c264d] rounded-lg hover:bg-[#0c264d] hover:text-white transition-colors font-bold text-sm inline-block shadow-sm"
                >
                  Read more →
                </button>
              </div>
            </div>
          </div>

          {/* 8. PHYSICAL THERAPY (Gold Stripe) */}
          <div className="bg-white rounded-xl border border-gray-200 py-4 pl-6 pr-3 shadow-sm relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
            <div className="flex flex-col sm:flex-row-reverse gap-4 items-center">
              <div className="w-52 max-w-full shrink-0">
                <ImageWithFallback
                  src="/images/autism/autism-support-TTtab-PT.webp"
                  alt="Physical Therapy graphic"
                  className="w-full max-w-full h-auto rounded-lg shadow-sm border border-[#0c264d]/20"
                />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-[#0c264d] font-bold mb-2.5 text-lg border-b border-gray-100 pb-1">
                  Physical Therapy
                </h3>
                <p className="mb-3 text-sm leading-relaxed text-slate-700">
                  Physical therapy (PT) can be a valuable support for autistic individuals across all ages. Many autistic people experience differences in gross motor skills, muscle tone, balance, and gait—areas where a physical therapist specializes. Sessions are tailored to the individual&apos;s needs, with therapists mindful of sensory sensitivities during hands-on work. While PT is often most impactful when started early in childhood, it can be beneficial at any age.
                </p>
                <button
                  type="button"
                  onClick={() => setCurrentArticle?.('autism-physical-therapy')}
                  className="mt-1 px-4 py-2 bg-[#ffd166] text-[#0c264d] rounded-lg hover:bg-[#0c264d] hover:text-white transition-colors font-bold text-sm inline-block shadow-sm"
                >
                  Read more →
                </button>
              </div>
            </div>
          </div>

          {/* 9. FEEDING & NUTRITIONAL THERAPY (Navy Stripe) */}
          <div className="bg-white rounded-xl border border-gray-200 py-4 pl-6 pr-3 shadow-sm relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="flex flex-col sm:flex-row-reverse gap-4 items-center">
              <div className="w-52 max-w-full shrink-0">
                <ImageWithFallback
                  src="/images/autism/autism-support-tttab-feeding.webp"
                  alt="Feeding and Nutritional Therapy graphic"
                  className="w-full max-w-full h-auto rounded-lg shadow-sm border border-[#0c264d]/20"
                />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-[#0c264d] font-bold mb-2.5 text-lg border-b border-gray-100 pb-1">
                  Feeding &amp; Nutritional Therapy
                </h3>
                <p className="mb-3 text-sm leading-relaxed text-slate-700">
                  Multidisciplinary feeding teams—typically uniting registered dietitians, OTs, and SLPs—address intense sensory food aversions, oral-motor differences, and Avoidant/Restrictive Food Intake Disorder (ARFID). Neurodiversity-affirming models such as the SOS Approach to Feeding avoid pressure or bribery, focusing instead on medical comfort, nutritional safety, and low-stress sensory exploration around food.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup>
                </p>
                <button
                  type="button"
                  onClick={() => setCurrentArticle?.('autism-feeding-therapy')}
                  className="mt-1 px-4 py-2 bg-[#ffd166] text-[#0c264d] rounded-lg hover:bg-[#0c264d] hover:text-white transition-colors font-bold text-sm inline-block shadow-sm"
                >
                  Read more →
                </button>
              </div>
            </div>
          </div>

          {/* 10. EXPRESSIVE ARTS THERAPIES (Gold Stripe) */}
          <div className="bg-white rounded-xl border border-gray-200 py-4 pl-6 pr-3 shadow-sm relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
            <div className="flex flex-col sm:flex-row-reverse gap-4 items-center">
              <div className="w-52 max-w-full shrink-0">
                <ImageWithFallback
                  src="/images/autism/autism-support-tttab-expressive-arts.webp"
                  alt="Expressive Arts Therapies graphic"
                  className="w-full max-w-full h-auto rounded-lg shadow-sm border border-[#0c264d]/20"
                />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-[#0c264d] font-bold mb-2.5 text-lg border-b border-gray-100 pb-1">
                  Expressive Arts Therapies
                </h3>
                <p className="mb-3 text-sm leading-relaxed text-slate-700">
                  Music therapy, art therapy, and drama or dance/movement therapy offer non-verbal pathways for emotional expression, sensory regulation, and joyful connection.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">8</sup> These creative modalities are often especially supportive for minimally speaking or nonspeaking individuals, or anyone who processes feelings more comfortably through rhythm, visual media, and movement than through talk-heavy sessions.
                </p>
                <button
                  type="button"
                  onClick={() => setCurrentArticle?.('autism-expressive-arts')}
                  className="mt-1 px-4 py-2 bg-[#ffd166] text-[#0c264d] rounded-lg hover:bg-[#0c264d] hover:text-white transition-colors font-bold text-sm inline-block shadow-sm"
                >
                  Read more →
                </button>
              </div>
            </div>
          </div>

          {/* 11. ANIMAL-ASSISTED THERAPIES & SERVICE ANIMALS (Navy Stripe) */}
          <div className="bg-white rounded-xl border border-gray-200 py-4 pl-6 pr-3 shadow-sm relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="flex flex-col sm:flex-row-reverse gap-4 items-center">
              <div className="w-52 max-w-full shrink-0">
                <ImageWithFallback
                  src="/images/autism/autism-support-tttab-animal-support.webp"
                  alt="Animal-Assisted Therapies and Service Animals graphic"
                  className="w-full max-w-full h-auto rounded-lg shadow-sm border border-[#0c264d]/20"
                />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-[#0c264d] font-bold mb-2.5 text-lg border-b border-gray-100 pb-1">
                  Animal-Assisted Therapies &amp; Service Animals
                </h3>
                <p className="mb-3 text-sm leading-relaxed text-slate-700">
                  Task-trained autism service dogs, equine-assisted interventions (hippotherapy and therapeutic horseback riding), and certified therapy animals support wandering safety, deep pressure calming, motor regulation, and calmer community outings.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">9</sup> Because legal access, training standards, and family responsibilities differ widely between service dogs, therapy animals, and emotional support animals, understanding each role helps families choose the right fit.
                </p>
                <button
                  type="button"
                  onClick={() => setCurrentArticle?.('autism-animal-support')}
                  className="mt-1 px-4 py-2 bg-[#ffd166] text-[#0c264d] rounded-lg hover:bg-[#0c264d] hover:text-white transition-colors font-bold text-sm inline-block shadow-sm"
                >
                  Read more →
                </button>
              </div>
            </div>
          </div>

          {/* 12. COACHING & LIFESPAN SUPPORTS (Gold Stripe) */}
          <div className="bg-white rounded-xl border border-gray-200 py-4 pl-6 pr-3 shadow-sm relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
            <div className="flex flex-col sm:flex-row-reverse gap-4 items-center">
              <div className="w-52 max-w-full shrink-0">
                <ImageWithFallback
                  src="/images/autism/autism-support-tttab-lifespan-coaching.webp"
                  alt="Coaching and Lifespan Supports graphic"
                  className="w-full max-w-full h-auto rounded-lg shadow-sm border border-[#0c264d]/20"
                />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-[#0c264d] font-bold mb-2.5 text-lg border-b border-gray-100 pb-1">
                  Coaching &amp; Lifespan Supports
                </h3>
                <p className="mb-3 text-sm leading-relaxed text-slate-700">
                  For autistic teens and adults navigating life beyond pediatric clinics, neurodiversity-affirming coaching, executive function coaching, vocational rehabilitation, and recreational therapy provide practical, goal-driven partnership. Support centers on sustainable routines, workplace accommodations, independent living systems, energy pacing, and community participation tailored to the individual&apos;s priorities.
                </p>
                <button
                  type="button"
                  onClick={() => setCurrentArticle?.('autism-lifespan-coaching')}
                  className="mt-1 px-4 py-2 bg-[#ffd166] text-[#0c264d] rounded-lg hover:bg-[#0c264d] hover:text-white transition-colors font-bold text-sm inline-block shadow-sm"
                >
                  Read more →
                </button>
              </div>
            </div>
          </div>

          {/* 13. MEDICATION & CO-OCCURRING MEDICAL MANAGEMENT (Navy Stripe) */}
          <div className="bg-white rounded-xl border border-gray-200 py-4 pl-6 pr-3 shadow-sm relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="flex flex-col sm:flex-row-reverse gap-4 items-center">
              <div className="w-52 max-w-full shrink-0">
                <ImageWithFallback
                  src="/images/autism/autism-support-tttab-medical-management.webp"
                  alt="Medication and Co-Occurring Medical Management graphic"
                  className="w-full max-w-full h-auto rounded-lg shadow-sm border border-[#0c264d]/20"
                />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-[#0c264d] font-bold mb-2.5 text-lg border-b border-gray-100 pb-1">
                  Medication &amp; Co-Occurring Medical Management
                </h3>
                <p className="mb-3 text-sm leading-relaxed text-slate-700">
                  While no medication treats autism itself, careful medical care plays a vital role in addressing co-occurring conditions that significantly affect comfort and daily functioning—including ADHD, anxiety, depression, sleep disorders, gastrointestinal pain, and epilepsy. Collaborative physicians monitor dosing closely, respecting that autistic nervous systems can show heightened sensitivity to standard medications.
                </p>
                <button
                  type="button"
                  onClick={() => setCurrentArticle?.('autism-medical-management')}
                  className="mt-1 px-4 py-2 bg-[#ffd166] text-[#0c264d] rounded-lg hover:bg-[#0c264d] hover:text-white transition-colors font-bold text-sm inline-block shadow-sm"
                >
                  Read more →
                </button>
              </div>
            </div>
          </div>

          {/* 14. EMERGING NEUROMODULATION (Gold Stripe) */}
          <div className="bg-white rounded-xl border border-gray-200 py-4 pl-6 pr-3 shadow-sm relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
            <div className="flex flex-col sm:flex-row-reverse gap-4 items-center">
              <div className="w-52 max-w-full shrink-0">
                <ImageWithFallback
                  src="/images/autism/autism-support-TTtab-neuromodulation.webp"
                  alt="Neuromodulation and neurotech graphic"
                  className="w-full max-w-full h-auto rounded-lg shadow-sm border border-[#0c264d]/20"
                />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-[#0c264d] font-bold mb-2.5 text-lg border-b border-gray-100 pb-1">
                  Emerging Neuromodulation
                </h3>
                <p className="mb-3 text-sm leading-relaxed text-slate-700">
                  Neuromodulation is an investigational field using targeted electrical or magnetic signals (like rTMS or vagus nerve stimulation) to balance overactive or underactive nervous system networks. For autistic individuals, this technology is not used to &ldquo;treat&rdquo; autism, but rather to alleviate severe co-occurring physiological distress—specifically balancing the autonomic nervous system and easing the chronic anxiety that stems from sensory overload.
                </p>
                <button
                  type="button"
                  onClick={() => setCurrentArticle?.('autism-neuromodulation')}
                  className="mt-1 px-4 py-2 bg-[#ffd166] text-[#0c264d] rounded-lg hover:bg-[#0c264d] hover:text-white transition-colors font-bold text-sm inline-block shadow-sm"
                >
                  Read more →
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION 2: CHOOSING THE RIGHT APPROACH (Gold — Smaller Double-Ring Badges)
      ========================================== */}
      <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Choosing the Right Approach
        </h2>

        <ImageWithFallback
          src="/images/autism/autism-support-TTtab-decisions.webp"
          alt="decisions arrows pic - different directions"
          className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#ffd166]"
        />

        <p className="text-sm text-slate-700 leading-relaxed text-center mb-4 max-w-3xl mx-auto">
          Not every autistic person needs every type of therapy. The right combination depends on individual needs, goals, and priorities.
        </p>

        <h3 className="text-[#0c264d] font-bold mb-3 text-lg text-center">
          Decision-Making Framework
        </h3>

        <p className="text-sm text-slate-700 leading-relaxed text-center mb-8 max-w-3xl mx-auto">
          Choosing therapeutic approaches requires thoughtful consideration of individual needs, preferences, and circumstances. A person-centered framework prioritizes autonomy, quality of life, and respect for neurodivergent ways of being.
        </p>

        {/* 6 Horizontal Feature Cards — Alternating Standard & Inverted Twin Smaller Double-Ring Badges */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-5xl mx-auto">
          {/* Standard Badge (Navy + Gold) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="w-10 h-10 rounded-full bg-[#0c264d] text-[#ffd166] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166] mt-0.5">
              <Target className="w-5 h-5 text-[#ffd166]" color="#ffd166" strokeWidth={2.25} />
            </div>
            <div className="pr-2 flex-1">
              <h4 className="text-[#0c264d] font-bold text-sm mb-1">
                Start with Priorities
              </h4>
              <p className="text-xs text-slate-700 leading-relaxed">
                What skills or supports would most improve quality of life right now? Focus on meaningful goals rather than conformity.
              </p>
            </div>
          </div>

          {/* Inverted Twin Badge (Gold + Navy) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
            <div className="w-10 h-10 rounded-full bg-[#ffd166] text-[#0c264d] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0c264d] mt-0.5">
              <MessageCircle className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
            </div>
            <div className="pr-2 flex-1">
              <h4 className="text-[#0c264d] font-bold text-sm mb-1">
                Listen to Autistic Voices
              </h4>
              <p className="text-xs text-slate-700 leading-relaxed">
                If the individual can communicate their preferences, center their input. Their lived experience is invaluable.
              </p>
            </div>
          </div>

          {/* Inverted Twin Badge (Gold + Navy) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
            <div className="w-10 h-10 rounded-full bg-[#ffd166] text-[#0c264d] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0c264d] mt-0.5">
              <Clock className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
            </div>
            <div className="pr-2 flex-1">
              <h4 className="text-[#0c264d] font-bold text-sm mb-1">
                Consider Intensity
              </h4>
              <p className="text-xs text-slate-700 leading-relaxed">
                More hours isn&apos;t always better. Balance therapy with rest, play, and family time to avoid burnout and overwhelm.
              </p>
            </div>
          </div>

          {/* Standard Badge (Navy + Gold) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="w-10 h-10 rounded-full bg-[#0c264d] text-[#ffd166] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166] mt-0.5">
              <HeartHandshake className="w-5 h-5 text-[#ffd166]" color="#ffd166" strokeWidth={2.25} />
            </div>
            <div className="pr-2 flex-1">
              <h4 className="text-[#0c264d] font-bold text-sm mb-1">
                Affirming Providers
              </h4>
              <p className="text-xs text-slate-700 leading-relaxed">
                Seek therapists who respect autistic neurology and don&apos;t pathologize harmless differences like stimming or special interests.
              </p>
            </div>
          </div>

          {/* Standard Badge (Navy + Gold) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="w-10 h-10 rounded-full bg-[#0c264d] text-[#ffd166] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166] mt-0.5">
              <Eye className="w-5 h-5 text-[#ffd166]" color="#ffd166" strokeWidth={2.25} />
            </div>
            <div className="pr-2 flex-1">
              <h4 className="text-[#0c264d] font-bold text-sm mb-1">
                Monitor for Harm
              </h4>
              <p className="text-xs text-slate-700 leading-relaxed">
                Watch for increased anxiety, shutdowns, loss of skills, or resistance to therapy. These are signs something isn&apos;t working.
              </p>
            </div>
          </div>

          {/* Inverted Twin Badge (Gold + Navy) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
            <div className="w-10 h-10 rounded-full bg-[#ffd166] text-[#0c264d] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0c264d] mt-0.5">
              <RefreshCw className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
            </div>
            <div className="pr-2 flex-1">
              <h4 className="text-[#0c264d] font-bold text-sm mb-1">
                You Can Change Course
              </h4>
              <p className="text-xs text-slate-700 leading-relaxed">
                Starting one approach doesn&apos;t mean you&apos;re locked in forever. Flexibility and adjustment are part of the process.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION 3: RED FLAGS TO WATCH FOR (Navy — Icon-Free 3D Accent Cards)
      ========================================== */}
      <section className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Red Flags to Watch For
        </h2>

        <ImageWithFallback
          src="/images/autism/autism-support-TTtab-redflags.webp"
          alt="red flags flying outside symbolizing the idea of be wary when needed"
          className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#0c264d]"
        />

        <p className="text-sm text-slate-700 leading-relaxed text-center mb-8 max-w-3xl mx-auto">
          Some therapy goals and methods can be harmful. Be cautious of approaches that prioritize appearance over well-being, or compliance over autonomy.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">6</sup>
        </p>

        {/* 4 Icon-Free 3D Accent Border Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-5xl mx-auto">
          {/* 3D Accent Card (Navy Stripe) */}
          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="pl-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-2 border-b border-gray-100 pb-1">
                Masking &amp; Conformity
              </h3>
              <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed">
                <li>Making person appear &ldquo;less autistic&rdquo;</li>
                <li>&ldquo;Indistinguishable from peers&rdquo; goals</li>
                <li>Targeting harmless stims or interests</li>
              </ul>
            </div>
          </div>

          {/* 3D Accent Card (Gold Stripe) */}
          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
            <div className="pl-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-2 border-b border-gray-100 pb-1">
                Forced Discomfort
              </h3>
              <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed">
                <li>Forcing eye contact</li>
                <li>Forcing physical touch</li>
                <li>Ignoring sensory boundaries</li>
              </ul>
            </div>
          </div>

          {/* 3D Accent Card (Gold Stripe) */}
          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
            <div className="pl-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-2 border-b border-gray-100 pb-1">
                Punishment &amp; Aversives
              </h3>
              <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed">
                <li>Using punishment methods</li>
                <li>Withholding necessities</li>
                <li>Aversive conditioning</li>
              </ul>
            </div>
          </div>

          {/* 3D Accent Card (Navy Stripe) */}
          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="pl-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-2 border-b border-gray-100 pb-1">
                Dismissing Autonomy
              </h3>
              <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed">
                <li>Prioritizing compliance over communication</li>
                <li>Dismissing distress as &ldquo;behavior&rdquo;</li>
                <li>Excluding individual from goal-setting</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION 4: MORE APPROACHES TO CONSIDER (Gold — Bare High-Contrast Icon)
      ========================================== */}
      <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          More Approaches to Consider
        </h2>

        <div className="max-w-5xl mx-auto bg-white p-6 rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
          <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
          <div className="pl-2 flex flex-col sm:flex-row items-start gap-4">
            <Compass
              className="w-6 h-6 text-[#0c264d] shrink-0 mt-0.5"
              color="#0c264d"
              strokeWidth={2.25}
            />
            <div className="flex-1">
              <h3 className="text-[#0c264d] font-bold text-base mb-2">
                Frameworks That Overlap Across Care &amp; Classrooms
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed">
                Not every helpful method sits inside a single clinic lane—several widely used approaches naturally fold into broader therapies and educational environments. For example, Structured Teaching (TEACCH) uses clear visual schedules, predictable spatial boundaries, and organized work systems that often live directly inside classroom accommodations, IEP planning, and home routines rather than as a standalone clinic visit. Similarly, somatic and interoception-based approaches—which build awareness of internal body cues like hunger, fatigue, pain, and rising stress—frequently integrate into Occupational Therapy and neurodiversity-affirming Mental Health Support to strengthen everyday nervous-system regulation without requiring an extra layer of appointments.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* BOTTOM BACK BUTTON */}
      <div className="mt-8 mb-12 flex justify-end w-full clear-both">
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
            <p>1. Wood, J. J., et al. (2009). Cognitive behavioral therapy for anxiety in children with autism spectrum disorders: a randomized, controlled trial. <i>Journal of Child Psychology and Psychiatry</i>.</p>
            <p>2. Toomey, K. A., &amp; Ross, E. S. (2011). SOS Approach to Feeding. <i>Perspectives on Swallowing and Swallowing Disorders (Dysphagia)</i>.</p>
            <p>3. Milton, D. E. (2012). On the ontological status of autism: the &apos;double empathy problem&apos;. <i>Disability &amp; Society</i>.</p>
            <p>4. Schreibman, L., et al. (2015). Naturalistic Developmental Behavioral Interventions: Empirically Validated Treatments for Autism Spectrum Disorder. <i>Journal of Autism and Developmental Disorders</i>.</p>
            <p>5. Pickles, A., et al. (2016). Parent-mediated social communication therapy for young children with autism (PACT): long-term follow-up of a randomised controlled trial. <i>The Lancet</i>.</p>
            <p>6. Kupferstein, H. (2018). Evidence of increased PTSD symptoms in autistics exposed to applied behavior analysis. <i>Advances in Autism</i>.</p>
            <p>7. Sandbank, M., et al. (2020). Project AIM: Autism intervention meta-analysis for studies of young children. <i>Psychological Bulletin</i>.</p>
            <p>8. Geretsegger, M., Fusar-Poli, L., Elefant, C., et al. (2022). Music therapy for autistic people. <i>Cochrane Database of Systematic Reviews</i>.</p>
            <p>9. Mixed-Methods Systematic Review of Assistance Dogs for Autism. (2025). Quantitative and qualitative synthesis of assistance dog outcomes across 27 studies. <i>Neuroscience &amp; Biobehavioral Reviews</i>.</p>
          </div>
        </div>

        {/* BACKGROUND SOURCES: CYAN */}
        <div>
          <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
            Background Sources
          </h4>
          <ul className="list-none text-xs space-y-3 text-slate-600 leading-relaxed p-0 m-0" style={{ textIndent: 0 }}>
            <li>American Speech-Language-Hearing Association (ASHA). <i>Augmentative and Alternative Communication (AAC) Practice Portal</i>.</li>
            <li>Autistic Self Advocacy Network (ASAN). <i>Navigating Healthcare and Therapy Options</i>.</li>
            <li>Kapp, S. K. (Ed.). (2020). <i>Autistic Community and the Neurodiversity Movement: Stories from the Frontline</i>. Palgrave Macmillan.</li>
            <li>Pellicano, E., &amp; den Houting, J. (2022). Annual research review: Shifting from &apos;normal science&apos; to neurodiversity in autism science. <i>Journal of Child Psychology and Psychiatry</i>.</li>
          </ul>
        </div>
      </div>
    </article>
  );
}