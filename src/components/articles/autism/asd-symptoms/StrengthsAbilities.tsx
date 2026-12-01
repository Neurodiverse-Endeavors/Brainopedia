import { ImageWithFallback } from '../../../../components/figma/ImageWithFallback';
import {
  Settings,
  Image as ImageIcon,
  Eye,
  HeartHandshake,
  Search,
  BookOpen,
  Zap,
  ShieldCheck,
} from 'lucide-react';

interface StrengthsAbilitiesProps {
  setCurrentArticle?: (article: string) => void;
}

const strengths = [
  {
    title: 'Systematic Thinking',
    desc: 'A natural aptitude for understanding complex systems, logical patterns, and structured rule sets across science, technology, music, and everyday problem-solving.',
    stripe: 'bg-[#0c264d]',
    badge: 'bg-[#0c264d] text-[#ffd166] ring-[#ffd166]',
    Icon: Settings,
  },
  {
    title: 'Visual & Spatial Thinking',
    desc: 'Processing concepts vividly in images, patterns, and spatial models—a powerful advantage in design, architecture, engineering, and 3D reasoning.',
    stripe: 'bg-[#0f766e]',
    badge: 'bg-[#0f766e] text-white ring-[#ffd166]',
    Icon: ImageIcon,
  },
  {
    title: 'Deep Focus & Flow',
    desc: 'The ability to enter sustained monotropic focus on meaningful topics for extended stretches, frequently building remarkable mastery and original work.',
    stripe: 'bg-[#2c5282]',
    badge: 'bg-[#2c5282] text-white ring-[#ffd166]',
    Icon: Eye,
  },
  {
    title: 'Authenticity & Honesty',
    desc: 'Straightforward, transparent communication grounded in sincerity, valuing clear intent and genuine connection over superficial social games.',
    stripe: 'bg-[#b45309]',
    badge: 'bg-[#b45309] text-white ring-[#0c264d]',
    Icon: HeartHandshake,
  },
  {
    title: 'Pattern Recognition',
    desc: 'Spotting subtle details, structural patterns, and tiny discrepancies in environments, art, or complex datasets that others routinely overlook.',
    stripe: 'bg-[#576d8e]',
    badge: 'bg-[#576d8e] text-white ring-[#ffd166]',
    Icon: Search,
  },
  {
    title: 'Exceptional Memory',
    desc: 'Strong capacity to retain, cross-reference, and recall facts, timelines, lyrics, or visual details—especially within areas of passionate interest.',
    stripe: 'bg-[#0A9DC4]',
    badge: 'bg-[#0A9DC4] text-white ring-[#0c264d]',
    Icon: BookOpen,
  },
  {
    title: 'Innovative Problem Solving',
    desc: 'Approaching puzzles from unconventional angles unconstrained by peer pressure, sparking creative, out-of-the-box breakthroughs.',
    stripe: 'bg-[#0f766e]',
    badge: 'bg-[#0f766e] text-white ring-[#0c264d]',
    Icon: Zap,
  },
  {
    title: 'Deep Loyalty & Integrity',
    desc: 'A steadfast commitment to personal ethics, fairness, and justice paired with deep devotion to trusted friends, family, and communities.',
    stripe: 'bg-[#0c264d]',
    badge: 'bg-[#0c264d] text-[#ffd166] ring-[#ffd166]',
    Icon: ShieldCheck,
  },
];

export function StrengthsAbilities({ setCurrentArticle }: StrengthsAbilitiesProps) {
  return (
    <article className="space-y-8 text-[#0c264d] font-spartan max-w-full w-full min-w-0 animate-in fade-in duration-300">
      {/* SECTION 1: INTRO (CYAN CARD + CENTERED w-96 GRAPHIC) */}
      <div className="bg-[#2abcd4]/20 border-2 border-[#2abcd4] rounded-xl p-6 shadow-sm">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Autistic Strengths &amp; Abilities
        </h2>

        <ImageWithFallback
          src="/images/autism/autism-symptoms-Strengthstab-gears.webp"
          alt="Interlocking gears illustrating the interconnected nature of autistic strengths"
          className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#2abcd4]"
        />

        <p className="text-sm text-slate-700 leading-relaxed text-center max-w-3xl mx-auto">
          Although clinical manuals have historically focused on challenges, autistic neurology brings profound cognitive, perceptual, and character strengths that enrich families, workplaces, research, and culture.
        </p>
      </div>

      {/* SECTION 2: CORE STRENGTHS GRID (YELLOW CARD + HORIZONTAL LEFT-ICON DOUBLE-RING FEATURE CARDS — ZERO PINK/PURPLE/RED/GREEN) */}
      <div className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm">
        <h2 className="text-[#0c264d] font-bold mb-4 text-2xl text-center">
          Core Cognitive &amp; Character Strengths
        </h2>

        <p className="text-sm text-slate-700 leading-relaxed mb-8 text-center max-w-3xl mx-auto">
          Every autistic person displays a different blend of talents—just like support needs, strengths vary uniquely from person to person:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-5xl mx-auto">
          {strengths.map(({ title, desc, stripe, badge, Icon }) => (
            <div
              key={title}
              className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden"
            >
              <div className={`absolute right-0 top-0 bottom-0 w-1.5 ${stripe}`}></div>
              <div
                className={`w-12 h-12 rounded-full flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ${badge}`}
              >
                <Icon className="w-6 h-6" />
              </div>
              <div className="pr-2">
                <h3 className="font-bold text-[#0c264d] text-sm mb-1">{title}</h3>
                <p className="text-xs text-slate-700 leading-relaxed">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* SECTION 3: STRENGTHS-BASED PERSPECTIVE (NAVY CARD + 3D ACCENT BORDER MINI-CARDS, ZERO ICONS/BULLETS) */}
      <div className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Nurturing Potential Alongside Support
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-4xl mx-auto">
          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0f766e]"></div>
            <div className="pl-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-1 border-b border-gray-100 pb-1">
                Cultivating Strengths
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                Recognizing and nurturing passionate interests alongside responsive accommodations builds confidence, autonomy, and lasting well-being across school, work, and community life.
              </p>
            </div>
          </div>

          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
            <div className="pl-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-1 border-b border-gray-100 pb-1">
                Natural Neurological Variation
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                Autism is a natural variation in human neurology, not a disease or defect. With understanding, respect, and accessible environments, autistic people lead deeply meaningful lives and make vital contributions to the world.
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

        {/* BACKGROUND SOURCES: CYAN */}
        <div>
          <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
            Background Sources
          </h4>
          <ul className="list-none text-xs space-y-3 text-slate-600 leading-relaxed p-0 m-0" style={{ textIndent: 0 }}>
            <li>American Psychiatric Association. (2022). <i>Diagnostic and Statistical Manual of Mental Disorders</i> (5th ed., text rev.). American Psychiatric Publishing.</li>
            <li>Baron-Cohen, S., Ashwin, E., Ashwin, C., Tavassoli, T., &amp; Chakrabarti, B. (2009). Talent in autism: Hyper-systemizing, hyper-attention to detail and sensory hypersensitivity. <i>Philosophical Transactions of the Royal Society B: Biological Sciences</i>.</li>
            <li>Grandin, T. (2006). <i>Thinking in Pictures: And Other Reports from My Life with Autism</i>. Vintage Books.</li>
            <li>Mottron, L. (2011). Changing perceptions: The power of autism. <i>Nature</i>.</li>
            <li>Russell, G., Kapp, S. K., Elliott, D., Elphick, C., Gwernan-Jones, R., &amp; Owens, C. (2019). Mapping the autistic advantage from the accounts of adults diagnosed with autism: A qualitative study. <i>Autism in Adulthood</i>.</li>
          </ul>
        </div>
      </div>
    </article>
  );
}