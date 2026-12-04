import { ImageWithFallback } from '../../figma/ImageWithFallback';
import {
  HeartCrack,
  ShieldAlert,
  Zap,
  RefreshCw,
  Flame,
  EyeOff,
  MessageSquare,
  Smartphone,
  AlertCircle,
  Users,
  Frown,
  ClipboardList,
  Scale,
  Target,
  UserX,
  Stethoscope,
} from 'lucide-react';

interface ADHDSymptomsTabRSDProps {
  setCurrentArticle?: (article: string) => void;
}

export function ADHDSymptomsTabRSD({
  setCurrentArticle,
}: ADHDSymptomsTabRSDProps = {}) {
  return (
    <article className="max-w-6xl mx-auto space-y-8 text-[#0c264d] font-spartan w-full min-w-0 animate-fadeIn">
      {/* HEADER */}
      <div className="pb-6 border-b-4 border-[#0c264d] mb-10 mt-6 flex flex-col md:flex-row md:items-start justify-between gap-6">
        <h1 className="text-3xl font-normal text-[#0c264d]">
          Rejection Sensitive Dysphoria (RSD)
        </h1>

        <button
          type="button"
          onClick={() => setCurrentArticle?.('adhd')}
          className="bg-[#ffd166] hover:bg-[#0c264d] text-[#0c264d] hover:text-white font-normal py-3 px-6 rounded-lg transition-colors duration-200 flex items-center gap-2 whitespace-nowrap shrink-0 shadow-sm self-start"
        >
          <span className="text-xl">←</span>
          All About ADHD
        </button>
      </div>

      {/* ==========================================
          SECTION 1: UNDERSTANDING RSD & RESEARCH (Navy #0c264d — Icon-Free 3D Accent Cards)
      ========================================== */}
      <section className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Understanding Rejection Sensitive Dysphoria
        </h2>

        <ImageWithFallback
          src="/images/adhd/adhd-rsd-red-crossout.webp"
          alt="Red crossout symbol representing rejection sensitive dysphoria"
          className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#0c264d]"
        />

        {/* Important Note — Icon-Free 3D Accent Border Card */}
        <div className="max-w-5xl mx-auto mb-6 bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
          <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
          <div className="pl-2">
            <h3 className="text-[#0c264d] font-bold text-sm mb-1 border-b border-gray-100 pb-1">
              Important
            </h3>
            <p className="text-xs text-slate-700 leading-relaxed">
              While not officially recognized in the DSM-5-TR, RSD is one specific manifestation of the emotional dysregulation issues commonly experienced with ADHD. While not everyone with ADHD experiences RSD, emotional dysregulation in various forms affects a significant portion of individuals with ADHD.
            </p>
          </div>
        </div>

        <p className="text-sm text-slate-700 leading-relaxed max-w-4xl mx-auto mb-8">
          Rejection Sensitive Dysphoria (RSD) is an intense emotional response to perceived or actual rejection, criticism, or failure. RSD is largely a clinically-defined concept rather than one heavily studied in peer-reviewed, double-blind trials. However, several studies, clinical case series, and qualitative research papers explore its mechanisms, particularly in relation to ADHD. While not an official DSM-5-TR diagnosis,<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup> RSD is a commonly reported experience among individuals with ADHD. It involves extreme emotional pain triggered by the perception that one has been rejected, teased, or criticized by important people in their life, or that they have failed to meet their own high standards or others' expectations.
        </p>

        <h3 className="text-[#0c264d] font-bold mb-4 text-xl text-center">
          Research Behind RSD
        </h3>

        {/* 4 Research Cards — Icon-Free 3D Accent Borders */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-5xl mx-auto">
          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="pl-2">
              <h4 className="text-[#0c264d] font-bold text-sm mb-1 border-b border-gray-100 pb-1">
                Clinical Case Series (2024)
              </h4>
              <p className="text-xs text-slate-700 leading-relaxed">
                A case series study presented detailed cases of four patients, showing how ADHD-related emotional dysregulation manifests as an immediate, intense, and painful reaction to perceived rejection, criticism, or failure.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup> The study highlighted that these patients, despite often being high-achieving, experienced severe distress that did not fit traditional anxiety or mood disorder criteria, and responded favorably to alpha-2 agonists like guanfacine.
              </p>
            </div>
          </div>

          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]"></div>
            <div className="pl-2">
              <h4 className="text-[#0c264d] font-bold text-sm mb-1 border-b border-gray-100 pb-1">
                Lived Experience Research (2025)
              </h4>
              <p className="text-xs text-slate-700 leading-relaxed">
                A qualitative study explored the personal understandings of RSD within the neurodivergent community.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup> This research addressed a gap in the literature regarding the subjective experience of the phenomenon, noting that it often presents as a "predisposition to expect, sense, and react strongly to rejection."
              </p>
            </div>
          </div>

          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]"></div>
            <div className="pl-2">
              <h4 className="text-[#0c264d] font-bold text-sm mb-1 border-b border-gray-100 pb-1">
                Virtual Feedback Study (2019)
              </h4>
              <p className="text-xs text-slate-700 leading-relaxed">
                Research on emotional regulation in ADHD found that individuals with ADHD displayed significantly higher levels of emotional sensitivity when receiving feedback in a virtual game compared to neurotypical controls.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">4</sup>
              </p>
            </div>
          </div>

          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="pl-2">
              <h4 className="text-[#0c264d] font-bold text-sm mb-1 border-b border-gray-100 pb-1">
                Rejection Sensitivity in Adolescents (2009)
              </h4>
              <p className="text-xs text-slate-700 leading-relaxed">
                A study examining adolescents with ADHD found that high attachment-related anxiety and avoidance correlated with higher levels of sensitivity to peer rejection.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">5</sup>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION 2: WHAT RSD LOOKS LIKE (Cyan #2abcd4 + Navy #0c264d — Inverted Circle Badges)
      ========================================== */}
      <section className="bg-[#2abcd4]/20 border-2 border-[#2abcd4] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          What RSD Looks Like
        </h2>

        <ImageWithFallback
          src="/images/adhd/adhd-rsd-heart.webp"
          alt="Heart illustration representing emotional sensitivity in RSD"
          className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#2abcd4]"
        />

        {/* 6 Horizontal Feature Cards — Alternating Standard & Inverted Twin Double-Ring Circle Badges */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-5xl mx-auto">
          {/* Card 1: Standard Circle Badge (Navy + Cyan) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="w-12 h-12 rounded-full bg-[#0c264d] text-[#2abcd4] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#2abcd4]">
              <HeartCrack className="w-6 h-6" />
            </div>
            <div className="pr-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-1">
                Extreme Emotional Pain
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                Sudden, intense emotional distress in response to perceived rejection or criticism. Studies frequently note that individuals describe the feeling of rejection as a physical "stab" or "punch" to the chest, making it feel physically painful and overwhelming.
              </p>
            </div>
          </div>

          {/* Card 2: Inverted Twin Circle Badge (Cyan + Navy) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]"></div>
            <div className="w-12 h-12 rounded-full bg-[#2abcd4] text-[#0c264d] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0c264d]">
              <ShieldAlert className="w-6 h-6" />
            </div>
            <div className="pr-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-1">
                Hypersensitivity to Criticism
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                Taking criticism very personally; even gentle, constructive feedback feels like a direct personal attack.
              </p>
            </div>
          </div>

          {/* Card 3: Inverted Twin Circle Badge (Cyan + Navy) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]"></div>
            <div className="w-12 h-12 rounded-full bg-[#2abcd4] text-[#0c264d] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0c264d]">
              <Zap className="w-6 h-6" />
            </div>
            <div className="pr-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-1">
                Immediate, Intense Reactions
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                Emotional response happens instantly and can feel entirely uncontrollable, often disproportionate to the triggering event.
              </p>
            </div>
          </div>

          {/* Card 4: Standard Circle Badge (Navy + Cyan) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="w-12 h-12 rounded-full bg-[#0c264d] text-[#2abcd4] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#2abcd4]">
              <RefreshCw className="w-6 h-6" />
            </div>
            <div className="pr-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-1">
                Rumination and Overthinking
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                Replaying perceived rejections or criticisms repeatedly in your mind, unable to let go of the experience.
              </p>
            </div>
          </div>

          {/* Card 5: Standard Circle Badge (Navy + Cyan) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="w-12 h-12 rounded-full bg-[#0c264d] text-[#2abcd4] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#2abcd4]">
              <Flame className="w-6 h-6" />
            </div>
            <div className="pr-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-1">
                Rage or Withdrawal
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                Responding with sudden anger and emotional outbursts, or flipping to complete withdrawal and isolation.
              </p>
            </div>
          </div>

          {/* Card 6: Inverted Twin Circle Badge (Cyan + Navy) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]"></div>
            <div className="w-12 h-12 rounded-full bg-[#2abcd4] text-[#0c264d] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0c264d]">
              <EyeOff className="w-6 h-6" />
            </div>
            <div className="pr-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-1">
                Avoidance Behaviors
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                Avoiding situations where rejection or criticism might occur. This is strongly linked to high-achieving perfectionism or, conversely, complete avoidance of situations where failure is possible.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION 3: WHY RSD SOMETIMES HAPPENS WITH ADHD (Navy #0c264d — Icon-Free 3D Accent Cards)
      ========================================== */}
      <section className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Why RSD Sometimes Happens with ADHD
        </h2>

        <ImageWithFallback
          src="/images/adhd/adhd-rsd-rejected-typewriter.webp"
          alt="Typewriter with rejected text representing why RSD occurs in ADHD"
          className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#0c264d]"
        />

        {/* 3 Icon-Free 3D Accent Border Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-5xl mx-auto">
          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="pl-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-2 border-b border-gray-100 pb-1">
                Neurological Factors
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                Research suggests that for those with ADHD, the brain processes rejection differently, creating a "hyperalert" state to social rejection. RSD is related to differences in emotional regulation in ADHD brains. The same executive function deficits that affect attention and impulse control also impact emotional control. People with ADHD may experience all emotions more intensely, and negative emotions related to perceived rejection can be particularly overwhelming.
              </p>
            </div>
          </div>

          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]"></div>
            <div className="pl-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-2 border-b border-gray-100 pb-1">
                Lifetime of Negative Feedback
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                Many people with ADHD have experienced years of criticism, correction, and negative feedback about ADHD-related behaviors (being "too much," "not trying hard enough," "careless," "irresponsible"). This history can create a heightened sensitivity to any perceived criticism or rejection.
              </p>
            </div>
          </div>

          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="pl-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-2 border-b border-gray-100 pb-1">
                Perfectionism and Compensation
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                Many people with ADHD develop perfectionist tendencies as a way to compensate for their difficulties and avoid criticism. This makes any perceived failure particularly painful.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION 4: COMMON RSD TRIGGERS (Cyan #2abcd4 + Navy #0c264d — Compact Square Badges)
      ========================================== */}
      <section className="bg-[#2abcd4]/20 border-2 border-[#2abcd4] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-4 text-2xl text-center">
          Common RSD Triggers
        </h2>

        <p className="text-sm text-slate-700 leading-relaxed text-center max-w-3xl mx-auto mb-8">
          RSD can be activated by a wide variety of everyday social and professional situations. For someone with RSD, these events are not just mildly upsetting—they can trigger an immediate, overwhelming emotional response:
        </p>

        {/* 9 Trigger Cards — 3x3 Checkerboard of Compact w-10 h-10 Rounded Square Double-Ring Badges */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-5xl mx-auto">
          <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm flex items-center gap-3.5 relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="w-10 h-10 rounded-lg bg-[#0c264d] text-[#2abcd4] flex items-center justify-center shrink-0 shadow-sm ring-2 ring-offset-2 ring-[#2abcd4]">
              <MessageSquare className="w-5 h-5" />
            </div>
            <span className="text-xs font-bold text-[#0c264d] leading-snug pr-2">
              Being criticized at work or in relationships
            </span>
          </div>

          <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm flex items-center gap-3.5 relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]"></div>
            <div className="w-10 h-10 rounded-lg bg-[#2abcd4] text-[#0c264d] flex items-center justify-center shrink-0 shadow-sm ring-2 ring-offset-2 ring-[#0c264d]">
              <Smartphone className="w-5 h-5" />
            </div>
            <span className="text-xs font-bold text-[#0c264d] leading-snug pr-2">
              Not receiving a response to a text or email
            </span>
          </div>

          <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm flex items-center gap-3.5 relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="w-10 h-10 rounded-lg bg-[#0c264d] text-[#2abcd4] flex items-center justify-center shrink-0 shadow-sm ring-2 ring-offset-2 ring-[#2abcd4]">
              <AlertCircle className="w-5 h-5" />
            </div>
            <span className="text-xs font-bold text-[#0c264d] leading-snug pr-2">
              Making a mistake in front of others
            </span>
          </div>

          <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm flex items-center gap-3.5 relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]"></div>
            <div className="w-10 h-10 rounded-lg bg-[#2abcd4] text-[#0c264d] flex items-center justify-center shrink-0 shadow-sm ring-2 ring-offset-2 ring-[#0c264d]">
              <Users className="w-5 h-5" />
            </div>
            <span className="text-xs font-bold text-[#0c264d] leading-snug pr-2">
              Not being invited to a social event
            </span>
          </div>

          <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm flex items-center gap-3.5 relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="w-10 h-10 rounded-lg bg-[#0c264d] text-[#2abcd4] flex items-center justify-center shrink-0 shadow-sm ring-2 ring-offset-2 ring-[#2abcd4]">
              <Frown className="w-5 h-5" />
            </div>
            <span className="text-xs font-bold text-[#0c264d] leading-snug pr-2">
              Perceiving disappointment in tone or facial expression
            </span>
          </div>

          <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm flex items-center gap-3.5 relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]"></div>
            <div className="w-10 h-10 rounded-lg bg-[#2abcd4] text-[#0c264d] flex items-center justify-center shrink-0 shadow-sm ring-2 ring-offset-2 ring-[#0c264d]">
              <ClipboardList className="w-5 h-5" />
            </div>
            <span className="text-xs font-bold text-[#0c264d] leading-snug pr-2">
              Receiving constructive feedback (even kindly delivered)
            </span>
          </div>

          <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm flex items-center gap-3.5 relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="w-10 h-10 rounded-lg bg-[#0c264d] text-[#2abcd4] flex items-center justify-center shrink-0 shadow-sm ring-2 ring-offset-2 ring-[#2abcd4]">
              <Scale className="w-5 h-5" />
            </div>
            <span className="text-xs font-bold text-[#0c264d] leading-snug pr-2">
              Comparing oneself to others and feeling "less than"
            </span>
          </div>

          <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm flex items-center gap-3.5 relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]"></div>
            <div className="w-10 h-10 rounded-lg bg-[#2abcd4] text-[#0c264d] flex items-center justify-center shrink-0 shadow-sm ring-2 ring-offset-2 ring-[#0c264d]">
              <Target className="w-5 h-5" />
            </div>
            <span className="text-xs font-bold text-[#0c264d] leading-snug pr-2">
              Failing to meet self-imposed standards or goals
            </span>
          </div>

          <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm flex items-center gap-3.5 relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="w-10 h-10 rounded-lg bg-[#0c264d] text-[#2abcd4] flex items-center justify-center shrink-0 shadow-sm ring-2 ring-offset-2 ring-[#2abcd4]">
              <UserX className="w-5 h-5" />
            </div>
            <span className="text-xs font-bold text-[#0c264d] leading-snug pr-2">
              Social awkwardness or perceived social mistakes
            </span>
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION 5: COPING STRATEGIES FOR RSD (Navy #0c264d — Icon-Free 3D Accent Cards)
      ========================================== */}
      <section className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Coping Strategies for RSD
        </h2>

        <ImageWithFallback
          src="/images/adhd/adhd-rsd-artistic-explosion.webp"
          alt="Positive self-talk illustration for RSD coping strategies"
          className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#0c264d]"
        />

        {/* 3 Icon-Free 3D Accent Border Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-5xl mx-auto">
          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden flex flex-col h-full">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="pl-2 flex-1">
              <h3 className="text-[#0c264d] font-bold text-sm mb-2 border-b border-gray-100 pb-1">
                In-the-Moment
              </h3>
              <ul className="list-disc ml-5 text-xs space-y-2 text-slate-700 leading-relaxed">
                <li>
                  Practice grounding techniques (5-4-3-2-1 sensory awareness)
                </li>
                <li>Take a break before responding to perceived criticism</li>
                <li>
                  Use self-compassion phrases: "This feeling will pass," "I'm doing my best"
                </li>
                <li>
                  Physical movement to release emotional intensity (walk, stretch)
                </li>
                <li>Reach out to a trusted person who understands RSD</li>
              </ul>
            </div>
          </div>

          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden flex flex-col h-full">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]"></div>
            <div className="pl-2 flex-1">
              <h3 className="text-[#0c264d] font-bold text-sm mb-2 border-b border-gray-100 pb-1">
                Long-Term
              </h3>
              <ul className="list-disc ml-5 text-xs space-y-2 text-slate-700 leading-relaxed">
                <li>
                  Work with a therapist trained in ADHD and emotional regulation
                </li>
                <li>
                  Learn to distinguish between actual rejection and RSD perception
                </li>
                <li>
                  Build a support network of people who understand ADHD and RSD
                </li>
                <li>Practice self-compassion and challenge negative self-talk</li>
                <li>
                  Consider medication adjustments (ADHD medications may help)
                </li>
                <li>
                  Develop emotional regulation skills through DBT or CBT
                </li>
              </ul>
            </div>
          </div>

          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden flex flex-col h-full">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="pl-2 flex-1">
              <h3 className="text-[#0c264d] font-bold text-sm mb-2 border-b border-gray-100 pb-1">
                Communication
              </h3>
              <ul className="list-disc ml-5 text-xs space-y-2 text-slate-700 leading-relaxed">
                <li>
                  Educate close friends, family, and partners about RSD
                </li>
                <li>
                  Request specific types of feedback delivery (written vs. verbal)
                </li>
                <li>
                  Ask for "feedback sandwiches" (positive-constructive-positive)
                </li>
                <li>
                  Communicate your needs: "I need time to process this feedback"
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION 6: VIDEO & CLINICAL PERSPECTIVE (Cyan #2abcd4 + Navy #0c264d)
      ========================================== */}
      <section className="bg-[#2abcd4]/20 border-2 border-[#2abcd4] rounded-xl p-6 shadow-sm flow-root">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Understanding Rejection Sensitive Dysphoria
        </h2>

        {/* V4 YouTube Video Embed (Style A) */}
        <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm max-w-2xl mx-auto w-full mb-6">
          <div className="relative w-full overflow-hidden pt-[56.25%] rounded-lg shadow-inner border border-[#0c264d] border-opacity-10 bg-slate-50">
            <iframe
              className="absolute top-0 left-0 w-full h-full rounded-lg"
              src="https://www.youtube.com/embed/jM3azhiOy5E?rel=0"
              title="Understanding Rejection Sensitive Dysphoria"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </div>

        {/* Clinical Note & Remember — Wide White Card with Bare High-Contrast Icon */}
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border-2 border-[#0c264d] shadow-sm relative overflow-hidden">
          <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]"></div>
          <Stethoscope className="w-7 h-7 text-[#0c264d] shrink-0 mt-0.5 ml-2" />
          <div className="space-y-3 pr-2">
            <div>
              <h3 className="text-[#0c264d] font-bold text-sm mb-1">
                Clinical Note
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                While RSD is not in the DSM-5, it is widely recognized by ADHD specialists and researchers as a significant aspect of the ADHD experience. If RSD is severely impacting your quality of life, discuss it with your healthcare provider. Treatment for ADHD (medication and therapy) can help reduce RSD symptoms.
              </p>
            </div>
            <div className="pt-2 border-t border-gray-100">
              <p className="text-xs text-slate-700 leading-relaxed">
                <strong className="text-[#0c264d]">Remember:</strong> RSD is not your fault, and you're not "too sensitive." It's a real neurological experience that many people with ADHD share. With the right support and strategies, RSD can become more manageable.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* BOTTOM BACK BUTTON */}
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
              1. American Psychiatric Association. (2022). <i>Diagnostic and Statistical Manual of Mental Disorders</i> (5th ed., text rev.).
            </p>
            <p>
              2. Rejection Sensitivity Dysphoria in Attention-Deficit/Hyperactivity Disorder: A Case Series. (2024). <i>Acta Scientific Neurological Sciences</i>.
            </p>
            <p>
              3. Neurodivergent Experiences of Rejection Sensitive Dysphoria. (2025). <i>Journal of Neural Engineering</i>.
            </p>
            <p>
              4. Renton, T. (2022). Research on emotional regulation in ADHD examining virtual feedback responses.
            </p>
            <p>
              5. Adolescents' ADHD symptoms and adjustment: The role of attachment and rejection sensitivity. (2009). <i>Journal of Clinical Child & Adolescent Psychology</i>.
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
              Barkley, R. A. (2015). Emotional dysregulation is a core component of ADHD. In R. A. Barkley (Ed.), <i>Attention-deficit hyperactivity disorder: A handbook for diagnosis and treatment</i> (4th ed.). Guilford Press.
            </li>
            <li>
              Shaw, P., et al. (2014). Emotion dysregulation in attention deficit hyperactivity disorder. <i>American Journal of Psychiatry</i>.
            </li>
            <li>
              Surman, C. B., et al. (2013). Understanding deficient emotional self-regulation in adults with ADHD: A controlled study. <i>ADHD Attention Deficit and Hyperactivity Disorders</i>.
            </li>
            <li>
              Ramsay, J. R. (2017). "I feel like I'm constantly treading water": Persistent affective problems in adults with ADHD. <i>ADHD Report</i>.
            </li>
          </ul>
        </div>
      </div>
    </article>
  );
}