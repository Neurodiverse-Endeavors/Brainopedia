import { ImageWithFallback } from '../../../figma/ImageWithFallback';
import {
  Target,
  MessageCircle,
  Clock,
  HeartHandshake,
  Eye,
  RefreshCw,
} from 'lucide-react';

interface TherapiesContentProps {
  setCurrentArticle?: (article: string) => void;
}

export function TherapiesContent({ setCurrentArticle }: TherapiesContentProps) {
  return (
    <article className="space-y-8 text-[#0c264d] font-spartan max-w-full w-full min-w-0">
      {/* ==========================================
          TOP SECTION: THERAPEUTIC INTERVENTIONS
      ========================================== */}
      <div>
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Therapeutic Interventions
        </h2>

        {/* Centered Subpage Graphic (w-96) */}
        <ImageWithFallback
          src="/images/autism/autism-support-TTtab-acronyms.webp"
          alt="4 examples of therapies with acronyms"
          className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#0c264d]"
        />

        <p className="mb-8 text-sm leading-relaxed text-slate-700 text-center max-w-3xl mx-auto">
          Various therapeutic interventions can support autistic individuals across the lifespan. The most beneficial approach is highly individualized and should be based on the person's specific strengths, challenges, and goals—not on trying to make someone appear less autistic.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1, 2</sup>
        </p>

        <div className="space-y-6">
          {/* SPEECH THERAPY */}
          <div className="bg-white rounded-xl border-2 border-[#0c264d] p-6 shadow-sm flex flex-col sm:flex-row-reverse gap-6 items-center sm:items-start">
            <div className="w-64 max-w-full shrink-0">
              <ImageWithFallback
                src="/images/autism/autism-support-TTtab-SLP.webp"
                alt="Speech and Language Therapy graphic"
                className="w-full max-w-full h-auto rounded-lg shadow-sm border border-[#0c264d]/20"
              />
            </div>
            <div className="flex-1">
              <h3 className="text-[#0c264d] font-bold mb-3 text-lg">
                Speech and Language Therapy
              </h3>
              <p className="mb-4 text-sm leading-relaxed text-slate-700">
                Speech-language pathologists (SLPs) help with all forms of communication—verbal, nonverbal, and alternative.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup> They work on expressive and receptive language, pragmatic (social) language skills, and may provide AAC systems for nonspeaking individuals or address feeding difficulties related to sensory processing.
              </p>
              <button
                onClick={() => setCurrentArticle?.('autism-speech-therapy')}
                className="mt-2 px-4 py-2 bg-[#ffd166] text-[#0c264d] rounded-lg hover:bg-[#0c264d] hover:text-white transition-colors font-bold inline-block shadow-sm"
              >
                Read more →
              </button>
            </div>
          </div>

          {/* OCCUPATIONAL THERAPY */}
          <div className="bg-white rounded-xl border-2 border-[#0c264d] p-6 shadow-sm flex flex-col sm:flex-row-reverse gap-6 items-center sm:items-start">
            <div className="w-64 max-w-full shrink-0">
              <ImageWithFallback
                src="/images/autism/autism-support-TTtab-OT.webp"
                alt="Occupational Therapy graphic"
                className="w-full max-w-full h-auto rounded-lg shadow-sm border border-[#0c264d]/20"
              />
            </div>
            <div className="flex-1">
              <h3 className="text-[#0c264d] font-bold mb-3 text-lg">
                Occupational Therapy (OT)
              </h3>
              <p className="mb-4 text-sm leading-relaxed text-slate-700">
                Occupational therapists help with sensory processing, motor coordination, self-care skills, and participation in daily activities.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">4, 5</sup> They may work on sensory integration, fine and gross motor skills, executive functioning strategies, and identifying helpful accommodations like sensory tools or environmental modifications.
              </p>
              <button
                onClick={() => setCurrentArticle?.('autism-occupational-therapy')}
                className="mt-2 px-4 py-2 bg-[#ffd166] text-[#0c264d] rounded-lg hover:bg-[#0c264d] hover:text-white transition-colors font-bold inline-block shadow-sm"
              >
                Read more →
              </button>
            </div>
          </div>

          {/* ABA THERAPY */}
          <div className="bg-white rounded-xl border-2 border-[#0c264d] p-6 shadow-sm flow-root">
            <div className="w-64 max-w-full mx-auto sm:mx-0 sm:float-right sm:ml-6 mb-4">
              <ImageWithFallback
                src="/images/autism/autism-support-TTtab-ABA.webp"
                alt="Applied Behavior Analysis graphic"
                className="w-full max-w-full h-auto rounded-lg shadow-sm border border-[#0c264d]/20"
              />
            </div>

            <h3 className="text-[#0c264d] font-bold mb-3 text-lg">
              Applied Behavior Analysis (ABA)
            </h3>
            <p className="text-sm text-slate-700 leading-relaxed mb-4">
              Applied Behavior Analysis (ABA) is a highly researched behavioral framework, but it remains deeply controversial due to a history of rigid, compliance-driven methods that many autistic adults report caused profound trauma. In response to these ethical concerns, neurodiversity-affirming guidelines heavily caution against traditional ABA practices that attempt to extinguish harmless autistic traits, such as stimming or atypical eye contact.
            </p>

            <p className="text-sm text-slate-700 leading-relaxed mb-4">
              Modern behavioral support has largely evolved toward Naturalistic Developmental Behavioral Interventions (NDBIs), which integrate behavioral science into child-led, play-based environments that prioritize physical and emotional autonomy. This newer umbrella of therapies includes frameworks like Pivotal Response Treatment (PRT), the Early Start Denver Model (ESDM), and Natural Environment Teaching (NET), which focus on relationship-building rather than forced compliance.
            </p>

            <button
              onClick={() => setCurrentArticle?.('autism-aba-therapy')}
              className="mt-2 px-4 py-2 bg-[#ffd166] text-[#0c264d] rounded-lg hover:bg-[#0c264d] hover:text-white transition-colors font-bold inline-block shadow-sm"
            >
              Read more →
            </button>
          </div>

          {/* SOCIAL SKILLS SUPPORT */}
          <div className="bg-white rounded-xl border-2 border-[#0c264d] p-6 shadow-sm flex flex-col sm:flex-row-reverse gap-6 items-center sm:items-start">
            <div className="w-64 max-w-full shrink-0">
              <ImageWithFallback
                src="/images/autism/autism-support-TTtab-SS.webp"
                alt="Social Skills Support graphic"
                className="w-full max-w-full h-auto rounded-lg shadow-sm border border-[#0c264d]/20"
              />
            </div>
            <div className="flex-1">
              <h3 className="text-[#0c264d] font-bold mb-3 text-lg">
                Social Skills Support
              </h3>
              <p className="mb-4 text-sm leading-relaxed text-slate-700">
                Social skills interventions teach interaction strategies while respecting autistic communication styles.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">6</sup> This includes social skills groups, peer-mediated interventions, social stories, and video modeling. Neurodiversity-informed approaches recognize the "double empathy problem"—that social challenges are bidirectional between autistic and non-autistic people.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">6</sup>
              </p>
              <button
                onClick={() => setCurrentArticle?.('autism-social-skills')}
                className="mt-2 px-4 py-2 bg-[#ffd166] text-[#0c264d] rounded-lg hover:bg-[#0c264d] hover:text-white transition-colors font-bold inline-block shadow-sm"
              >
                Read more →
              </button>
            </div>
          </div>

          {/* MENTAL HEALTH SUPPORT */}
          <div className="bg-white rounded-xl border-2 border-[#0c264d] p-6 shadow-sm flex flex-col sm:flex-row-reverse gap-6 items-center sm:items-start">
            <div className="w-64 max-w-full shrink-0">
              <ImageWithFallback
                src="/images/autism/autism-support-TTtab-MH.webp"
                alt="Mental Health Support graphic"
                className="w-full max-w-full h-auto rounded-lg shadow-sm border border-[#0c264d]/20"
              />
            </div>
            <div className="flex-1">
              <h3 className="text-[#0c264d] font-bold mb-3 text-lg">
                Mental Health Support
              </h3>
              <p className="mb-4 text-sm leading-relaxed text-slate-700">
                Autistic individuals have elevated rates of anxiety, depression, and other mental health conditions.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">7</sup> Autism-informed therapists adapt evidence-based approaches like CBT, ACT, and DBT for autistic thinking styles and sensory needs.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">7</sup> Trauma-informed care is especially important, as many autistic people have experienced bullying, abuse, or invalidating experiences.
              </p>
              <button
                onClick={() => setCurrentArticle?.('autism-mental-health')}
                className="mt-2 px-4 py-2 bg-[#ffd166] text-[#0c264d] rounded-lg hover:bg-[#0c264d] hover:text-white transition-colors font-bold inline-block shadow-sm"
              >
                Read more →
              </button>
            </div>
          </div>

          {/* PHYSICAL THERAPY */}
          <div className="bg-white rounded-xl border-2 border-[#0c264d] p-6 shadow-sm flex flex-col sm:flex-row-reverse gap-6 items-center sm:items-start">
            <div className="w-64 max-w-full shrink-0">
              <ImageWithFallback
                src="/images/autism/autism-support-TTtab-PT.webp"
                alt="Physical Therapy graphic"
                className="w-full max-w-full h-auto rounded-lg shadow-sm border border-[#0c264d]/20"
              />
            </div>
            <div className="flex-1">
              <h3 className="text-[#0c264d] font-bold mb-3 text-lg">
                Physical Therapy
              </h3>
              <p className="mb-4 text-sm leading-relaxed text-slate-700">
                Physical therapy (PT) can be a valuable support for autistic individuals across all ages. Many autistic people experience differences in gross motor skills, muscle tone, balance, and gait — areas where a physical therapist specializes. Sessions are tailored to the individual's needs, with therapists mindful of sensory sensitivities during hands-on work. While PT is often most impactful when started early in childhood, it can be beneficial at any age.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">8</sup>
              </p>
              <button
                onClick={() => setCurrentArticle?.('autism-physical-therapy')}
                className="mt-2 px-4 py-2 bg-[#ffd166] text-[#0c264d] rounded-lg hover:bg-[#0c264d] hover:text-white transition-colors font-bold inline-block shadow-sm"
              >
                Read more →
              </button>
            </div>
          </div>

          {/* NEUROMODULATION */}
          <div className="bg-white rounded-xl border-2 border-[#0c264d] p-6 shadow-sm flex flex-col sm:flex-row-reverse gap-6 items-center sm:items-start">
            <div className="w-64 max-w-full shrink-0">
              <ImageWithFallback
                src="/images/autism/autism-support-TTtab-neuromodulation.webp"
                alt="Neuromodulation and neurotech graphic"
                className="w-full max-w-full h-auto rounded-lg shadow-sm border border-[#0c264d]/20"
              />
            </div>
            <div className="flex-1">
              <h3 className="text-[#0c264d] font-bold mb-3 text-lg">
                Emerging Neuromodulation
              </h3>
              <p className="mb-4 text-sm leading-relaxed text-slate-700">
                Neuromodulation is an investigational field using targeted electrical or magnetic signals (like rTMS or vagus nerve stimulation) to balance overactive or underactive nervous system networks. For autistic individuals, this technology is not used to "treat" autism, but rather to alleviate severe co-occurring physiological distress—specifically balancing the autonomic nervous system and easing the chronic anxiety that stems from sensory overload.
              </p>
              <button
                onClick={() => setCurrentArticle?.('autism-neuromodulation')}
                className="mt-2 px-4 py-2 bg-[#ffd166] text-[#0c264d] rounded-lg hover:bg-[#0c264d] hover:text-white transition-colors font-bold inline-block shadow-sm"
              >
                Read more →
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ==========================================
          BOTTOM SECTION 1: CHOOSING THE RIGHT APPROACH (Gold #ffd166 + Navy #0c264d)
      ========================================== */}
      <div className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Choosing the Right Approach
        </h2>

        <ImageWithFallback
          src="/images/autism/autism-support-TTtab-decisions.webp"
          alt="decisions arrows pic - different directions"
          className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#ffd166]"
        />

        <p className="text-sm text-slate-700 leading-relaxed text-center mb-4 max-w-3xl mx-auto">
          Not every autistic person needs every type of therapy. The right combination depends on individual needs, goals, and priorities.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1, 2</sup>
        </p>

        <h3 className="text-[#0c264d] font-bold mb-3 text-lg text-center">
          Decision-Making Framework
        </h3>

        <p className="text-sm text-slate-700 leading-relaxed text-center mb-8 max-w-3xl mx-auto">
          Choosing therapeutic approaches requires thoughtful consideration of individual needs, preferences, and circumstances. A person-centered framework prioritizes autonomy, quality of life, and respect for neurodivergent ways of being.
        </p>

        {/* 6 Horizontal Feature Cards — Alternating Standard & Inverted Twin Double-Ring Badges */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-5xl mx-auto">
          {/* Standard Badge (Navy + Gold) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="w-12 h-12 rounded-full bg-[#0c264d] text-[#ffd166] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166]">
              <Target className="w-6 h-6" />
            </div>
            <div className="pr-2">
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
            <div className="w-12 h-12 rounded-full bg-[#ffd166] text-[#0c264d] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0c264d]">
              <MessageCircle className="w-6 h-6" />
            </div>
            <div className="pr-2">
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
            <div className="w-12 h-12 rounded-full bg-[#ffd166] text-[#0c264d] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0c264d]">
              <Clock className="w-6 h-6" />
            </div>
            <div className="pr-2">
              <h4 className="text-[#0c264d] font-bold text-sm mb-1">
                Consider Intensity
              </h4>
              <p className="text-xs text-slate-700 leading-relaxed">
                More hours isn't always better. Balance therapy with rest, play, and family time to avoid burnout and overwhelm.
              </p>
            </div>
          </div>

          {/* Standard Badge (Navy + Gold) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="w-12 h-12 rounded-full bg-[#0c264d] text-[#ffd166] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166]">
              <HeartHandshake className="w-6 h-6" />
            </div>
            <div className="pr-2">
              <h4 className="text-[#0c264d] font-bold text-sm mb-1">
                Affirming Providers
              </h4>
              <p className="text-xs text-slate-700 leading-relaxed">
                Seek therapists who respect autistic neurology and don't pathologize harmless differences like stimming or special interests.
              </p>
            </div>
          </div>

          {/* Standard Badge (Navy + Gold) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="w-12 h-12 rounded-full bg-[#0c264d] text-[#ffd166] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166]">
              <Eye className="w-6 h-6" />
            </div>
            <div className="pr-2">
              <h4 className="text-[#0c264d] font-bold text-sm mb-1">
                Monitor for Harm
              </h4>
              <p className="text-xs text-slate-700 leading-relaxed">
                Watch for increased anxiety, shutdowns, loss of skills, or resistance to therapy. These are signs something isn't working.
              </p>
            </div>
          </div>

          {/* Inverted Twin Badge (Gold + Navy) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
            <div className="w-12 h-12 rounded-full bg-[#ffd166] text-[#0c264d] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0c264d]">
              <RefreshCw className="w-6 h-6" />
            </div>
            <div className="pr-2">
              <h4 className="text-[#0c264d] font-bold text-sm mb-1">
                You Can Change Course
              </h4>
              <p className="text-xs text-slate-700 leading-relaxed">
                Starting one approach doesn't mean you're locked in forever. Flexibility and adjustment are part of the process.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ==========================================
          BOTTOM SECTION 2: RED FLAGS TO WATCH FOR (Navy #0c264d — Icon-Free 3D Accent Cards)
      ========================================== */}
      <div className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Red Flags to Watch For
        </h2>

        <ImageWithFallback
          src="/images/autism/autism-support-TTtab-redflags.webp"
          alt="red flags flying outside symbolizing the idea of be wary when needed"
          className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#0c264d]"
        />

        <p className="text-sm text-slate-700 leading-relaxed text-center mb-8 max-w-3xl mx-auto">
          Some therapy goals and methods can be harmful. Be cautious of approaches that prioritize appearance over well-being, or compliance over autonomy.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2, 9</sup>
        </p>

        {/* 4 Icon-Free 3D Accent Border Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-4xl mx-auto">
          {/* 3D Accent Card (Navy Stripe) */}
          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="pl-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-2 border-b border-gray-100 pb-1">
                Masking & Conformity
              </h3>
              <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed">
                <li>Making person appear "less autistic"</li>
                <li>"Indistinguishable from peers" goals</li>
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
                Punishment & Aversives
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
                <li>Dismissing distress as "behavior"</li>
                <li>Excluding individual from goal-setting</li>
              </ul>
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
          <div className="text-xs space-y-3 text-slate-600 leading-relaxed" style={{ textIndent: 0 }}>
            <p>1. Kapp, S. K. (Ed.). (2020). <i>Autistic community and the neurodiversity movement: Stories from the frontline</i>. Palgrave Macmillan.</p>
            <p>2. Pellicano, E., & den Houting, J. (2022). Annual research review: Shifting from 'normal science' to neurodiversity in autism science. <i>Journal of Child Psychology and Psychiatry</i>.</p>
            <p>3. American Speech-Language-Hearing Association (ASHA). (2023). <i>Augmentative and Alternative Communication (AAC) Practice Portal</i>.</p>
            <p>4. Bal, V. H., et al. (2015). Daily living skills in individuals with autism spectrum disorder from 2 to 21 years of age. <i>Autism</i>.</p>
            <p>5. Baranek, G. T., et al. (2006). Sensory experiences questionnaire: discriminating sensory features in young children with autism, developmental delays, and typical development. <i>Journal of Child Psychology and Psychiatry</i>.</p>
            <p>6. Milton, D. E. (2012). On the ontological status of autism: the 'double empathy problem'. <i>Disability & Society</i>.</p>
            <p>7. Wood, J. J., et al. (2009). Cognitive behavioral therapy for anxiety in children with autism spectrum disorders: a randomized, controlled trial. <i>Journal of Child Psychology and Psychiatry</i>.</p>
            <p>8. Gowen, E., & Hamilton, A. (2013). Motor abilities in autism: A review using a computational context. <i>Journal of Autism and Developmental Disorders</i>.</p>
            <p>9. Kupferstein, H. (2018). Evidence of increased PTSD symptoms in autistics exposed to applied behavior analysis. <i>Advances in Autism</i>.</p>
          </div>
        </div>

        {/* BACKGROUND SOURCES: CYAN */}
        <div>
          <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
            Background Sources
          </h4>
          <ul className="list-none text-xs space-y-3 text-slate-600 leading-relaxed p-0 m-0" style={{ textIndent: 0 }}>
            <li>Autistic Self Advocacy Network (ASAN). Navigating Healthcare and Therapy Options.</li>
            <li>Schreibman, L., et al. (2015). Naturalistic Developmental Behavioral Interventions: Empirically Validated Treatments for Autism Spectrum Disorder. <i>Journal of Autism and Developmental Disorders</i>.</li>
          </ul>
        </div>
      </div>
    </article>
  );
}