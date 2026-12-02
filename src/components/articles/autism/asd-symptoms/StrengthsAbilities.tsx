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
  // Row 1: Navy + Bright Cyan (Standard + Inverted Twin)
  {
    title: 'Systematic Thinking',
    desc: 'A natural aptitude for understanding complex systems, logical patterns, and rule-based structures.',
    stripe: 'bg-[#0c264d]',
    badge: 'bg-[#0c264d] text-[#2abcd4] ring-[#2abcd4]',
    Icon: Settings,
  },
  {
    title: 'Visual & Spatial Thinking',
    desc: 'Processing information in pictures rather than words—a major advantage in design, engineering, and 3D problem-solving.',
    stripe: 'bg-[#2abcd4]',
    badge: 'bg-[#2abcd4] text-[#0c264d] ring-[#0c264d]',
    Icon: ImageIcon,
  },
  // Row 2: Canva Slate + Navy (Buffer Pair — Standard + Inverted Twin)
  {
    title: 'Deep Focus & Flow',
    desc: 'The ability to hyperfocus on areas of passionate interest for extended periods, frequently leading to profound expertise.',
    stripe: 'bg-[#576d8e]',
    badge: 'bg-[#576d8e] text-white ring-[#0c264d]',
    Icon: Eye,
  },
  {
    title: 'Authenticity & Honesty',
    desc: 'Straightforward, transparent communication paired with a tendency to speak truthfully and value genuine interactions.',
    stripe: 'bg-[#0c264d]',
    badge: 'bg-[#0c264d] text-white ring-[#576d8e]',
    Icon: HeartHandshake,
  },
  // Row 3: Navy + Dark Cyan (Standard + Inverted Twin)
  {
    title: 'Pattern Recognition',
    desc: 'Noticing subtle details, patterns, and discrepancies in environments or data that others might easily overlook.',
    stripe: 'bg-[#0c264d]',
    badge: 'bg-[#0c264d] text-white ring-[#0A9DC4]',
    Icon: Search,
  },
  {
    title: 'Exceptional Memory',
    desc: 'Strong capacity to retain and recall facts, statistics, timelines, or visual information tied to areas of interest.',
    stripe: 'bg-[#0A9DC4]',
    badge: 'bg-[#0A9DC4] text-white ring-[#0c264d]',
    Icon: BookOpen,
  },
  // Row 4: Canva Slate + Navy (Standard + Inverted Twin)
  {
    title: 'Innovative Problem Solving',
    desc: 'Approaching challenges from unconventional angles, sparking creative out-of-the-box breakthroughs.',
    stripe: 'bg-[#576d8e]',
    badge: 'bg-[#576d8e] text-white ring-[#0c264d]',
    Icon: Zap,
  },
  {
    title: 'Deep Loyalty & Consistency',
    desc: 'A profound commitment to personal values, fairness, moral justice, and a trusted circle of friends and loved ones.',
    stripe: 'bg-[#0c264d]',
    badge: 'bg-[#0c264d] text-white ring-[#576d8e]',
    Icon: ShieldCheck,
  },
];

export function StrengthsAbilities({ setCurrentArticle }: StrengthsAbilitiesProps) {
  return (
    <article className="space-y-8 text-[#0c264d] font-spartan max-w-full w-full min-w-0 animate-in fade-in duration-300">
      {/* SECTION 1: INTRO (NAVY CARD + CENTERED w-96 GRAPHIC) */}
      <div className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-4 sm:p-6 shadow-sm">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Autistic Strengths and Abilities
        </h2>

        <ImageWithFallback
          src="/images/autism/autism-symptoms-Strengthstab-gears.webp"
          alt="Gears illustrating the interconnected nature of autistic strengths"
          className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#0c264d] bg-white"
        />

        <p className="text-sm text-slate-700 leading-relaxed text-center max-w-3xl mx-auto">
          While autism is often framed exclusively through a lens of deficits, autistic neurology encompasses profound cognitive, perceptual, and character strengths that enrich families, workplaces, research, and communities.
        </p>
      </div>

      {/* SECTION 2: CORE STRENGTHS GRID (CANVA SLATE CARD + INVERTED NAVY, SLATE, BRIGHT CYAN & DARK CYAN ROWS) */}
      <div className="bg-[#576d8e]/15 border-2 border-[#576d8e] rounded-xl p-4 sm:p-6 shadow-sm">
        <h2 className="text-[#0c264d] font-bold mb-4 text-2xl text-center">
          Core Cognitive &amp; Character Strengths
        </h2>

        <p className="text-sm text-slate-700 leading-relaxed mb-8 text-center max-w-3xl mx-auto">
          Just as support needs vary from person to person, every autistic individual carries a distinct combination of talents and abilities:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-5xl mx-auto">
          {strengths.map(({ title, desc, stripe, badge, Icon }) => (
            <div
              key={title}
              className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden"
            >
              <div className={`absolute right-0 top-0 bottom-0 w-1.5 ${stripe}`} />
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

      {/* SECTION 3: STRENGTHS-BASED PERSPECTIVE (NAVY CARD + ICON-FREE 3D ACCENT BORDERS) */}
      <div className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-4 sm:p-6 shadow-sm">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Thriving Through Affirming Support
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-4xl mx-auto">
          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#576d8e]" />
            <div className="pl-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-1 border-b border-gray-100 pb-1">
                Cultivating Strengths
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                Recognizing and cultivating these strengths while providing responsive support for challenges is essential for helping autistic individuals thrive.
              </p>
            </div>
          </div>

          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]" />
            <div className="pl-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-1 border-b border-gray-100 pb-1">
                Important Perspective
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                Autism is a natural neurological variation, not a disease or defect. With appropriate support, understanding, and accommodations, autistic individuals lead fulfilling, meaningful lives and make valuable contributions to society.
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
            <li>Baron-Cohen, S., et al. (2009). Talent in autism: hyper-systemizing, hyper-attention to detail and sensory hypersensitivity. <i>Philosophical Transactions of the Royal Society B: Biological Sciences</i>.</li>
            <li>Grandin, T. (2006). <i>Thinking in Pictures: And Other Reports from My Life with Autism</i>. Vintage Books.</li>
            <li>Mottron, L. (2011). Changing perceptions: The power of autism. <i>Nature</i>.</li>
            <li>Russell, G., et al. (2019). Mapping the autistic advantage from the accounts of adults diagnosed with autism: A qualitative study. <i>Autism in Adulthood</i>.</li>
          </ul>
        </div>
      </div>
    </article>
  );
}