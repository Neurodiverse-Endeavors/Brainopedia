import { useState } from 'react';
import {
  X,
  BookOpen,
  Brain,
  Zap,
  Focus,
  Users,
  Palette,
  Calculator,
  Info,
  Heart,
  PenTool,
  Ear,
  Star,
  Sparkles,
  Newspaper,
  ChevronDown,
  ChevronRight,
  RefreshCw,
  Activity,
  Hand,
  Headphones,
  ScanEye,
  MessageSquare,
  Lightbulb,
  Grid3x3,
  Infinity as InfinityIcon,
  Dna,
  Droplets,
  Shield,
  Smile,
  Radio,
  Waves,
  LifeBuoy,
  Layers,
  PanelLeftClose,
  PanelLeftOpen,
} from 'lucide-react';

interface SidebarProps {
  currentArticle: string;
  setCurrentArticle: (id: string) => void;
  isOpen: boolean;
  closeSidebar: () => void;
  isCollapsed?: boolean;
  onToggleCollapse?: () => void;
}

const categories = [
  {
    name: 'Core Neurodevelopmental',
    railIcon: Layers,
    bgStyle: 'bg-sky-100 border-sky-200 text-[#0c264d]',
    articles: [
      { id: 'adhd', label: 'ADHD', icon: Zap },
      { id: 'autism', label: 'Autism or "ASD"', icon: InfinityIcon },
    ],
  },
  {
    name: 'Learning Differences & Profiles',
    railIcon: BookOpen,
    bgStyle: 'bg-[#f4f4f4] border-slate-200 text-[#0c264d]',
    articles: [
      { id: 'dyslexia', label: 'Dyslexia', icon: BookOpen },
      { id: 'dyscalculia', label: 'Dyscalculia', icon: Calculator },
      { id: 'dysgraphia', label: 'Dysgraphia', icon: PenTool },
      { id: 'nvld', label: 'Non-Verbal Learning Disability or "NVLD"', icon: Grid3x3 },
      { id: 'dld', label: 'Developmental Language Disorder or "DLD"', icon: MessageSquare },
      { id: 'hyperlexia', label: 'Hyperlexia', icon: Sparkles },
      { id: 'giftedness', label: 'Giftedness', icon: Lightbulb },
      { id: 'twice-exceptional', label: 'Twice Exceptional or "2E"', icon: Star },
    ],
  },
  {
    name: 'Processing & Sensory',
    railIcon: Ear,
    bgStyle: 'bg-[#d6eef8] border-[#b3dff2] text-[#0c264d]',
    articles: [
      { id: 'apd', label: 'Auditory Processing Disorder or "APD"', icon: Headphones },
      { id: 'visual-processing', label: 'Visual Processing Disorder', icon: ScanEye },
      { id: 'spd', label: 'Sensory Processing Disorder or "SPD"', icon: Hand },
      { id: 'misophonia', label: 'Misophonia', icon: Ear },
      { id: 'synesthesia', label: 'Synesthesia', icon: Palette },
    ],
  },
  {
    name: 'Movement & Motor',
    railIcon: Focus,
    bgStyle: 'bg-emerald-100 border-emerald-200 text-[#0c264d]',
    articles: [
      { id: 'dyspraxia', label: 'Dyspraxia or "DCD"', icon: Focus },
      { id: 'tourette', label: 'Tourette Syndrome', icon: Users },
    ],
  },
  {
    name: 'Genetic or Environmental',
    railIcon: Dna,
    bgStyle: 'bg-cyan-100 border-cyan-200 text-[#0c264d]',
    articles: [
      { id: 'downsyndrome', label: 'Down Syndrome', icon: Dna },
      { id: 'intellectual-disability', label: 'Intellectual Disability', icon: Brain },
      { id: 'fasd', label: 'Fetal Alcohol Spectrum Disorder or "FASD"', icon: Droplets },
      { id: 'epilepsy', label: 'Epilepsy', icon: Waves },
      { id: 'pandas', label: 'PANDAS & PANS', icon: Radio },
    ],
  },
  {
    name: 'Mental Health Crossovers',
    railIcon: Shield,
    bgStyle: 'bg-yellow-100 border-yellow-200 text-[#0c264d]',
    articles: [
      { id: 'anxiety-stress', label: 'Anxiety & Stress', icon: Activity },
      { id: 'mood-emotions', label: 'Mood & Emotions', icon: Smile },
      { id: 'trauma-burnout', label: 'Trauma & Burnout', icon: Shield },
      { id: 'compulsions-coping', label: 'Compulsions & Coping', icon: RefreshCw },
      { id: 'substances-self-medication', label: 'Substances & Self-Medication', icon: LifeBuoy },
    ],
  },
];

export function Sidebar({
  currentArticle,
  setCurrentArticle,
  isOpen,
  closeSidebar,
  isCollapsed: controlledCollapsed,
  onToggleCollapse,
}: SidebarProps) {
  const [expandedCategories, setExpandedCategories] = useState<Record<string, boolean>>({});
  const [localCollapsed, setLocalCollapsed] = useState(false);

  const isCollapsed = controlledCollapsed ?? localCollapsed;

  const handleToggleCollapse = () => {
    if (onToggleCollapse) {
      onToggleCollapse();
    } else {
      setLocalCollapsed((prev) => !prev);
    }
  };

  const handleExpandToCategory = (categoryName: string) => {
    if (isCollapsed) {
      handleToggleCollapse();
    }
    setExpandedCategories((prev) => ({
      ...prev,
      [categoryName]: true,
    }));
  };

  const toggleCategory = (categoryName: string) => {
    setExpandedCategories((prev) => ({
      ...prev,
      [categoryName]: !prev[categoryName],
    }));
  };

  const handleArticleClick = (id: string) => {
    setCurrentArticle(id);
    closeSidebar();
  };

  const isArticleActive = (id: string) =>
    currentArticle === id || currentArticle.startsWith(`${id}-`);

  const isCategoryActive = (articles: { id: string }[]) =>
    articles.some((art) => isArticleActive(art.id));

  return (
    <>
      {isOpen && (
        <div className="fixed inset-0 bg-black/50 z-40 xl:hidden" onClick={closeSidebar} />
      )}

      <aside
        className={`
          fixed top-0 left-0 xl:relative w-72 max-w-[85vw]
          ${isCollapsed ? 'xl:w-16' : 'xl:w-72'}
          bg-[#ffd166] border-r border-[#0c264d] shrink-0
          transition-all duration-300 z-50 xl:z-20
          ${
            isOpen
              ? 'h-[100dvh] overflow-y-auto translate-x-0 xl:h-auto xl:overflow-visible'
              : 'h-full -translate-x-full xl:h-auto xl:translate-x-0'
          }
        `}
      >
        {/* ===== DESKTOP SLIM ICON RAIL (SCROLLS TOGETHER WITH MAIN PAGE) ===== */}
        {isCollapsed && (
          <div className="hidden xl:flex flex-col items-center py-3 px-2 gap-1.5 font-spartan">
            {/* Expand Rail Button */}
            <div className="relative group pb-2 mb-1 border-b border-[#0c264d]/20 w-full flex justify-center">
              <button
                type="button"
                onClick={handleToggleCollapse}
                aria-label="Expand navigation sidebar"
                className="w-10 h-10 rounded-lg bg-[#0c264d] text-[#ffd166] hover:bg-[#0A9DC4] hover:text-white transition-colors flex items-center justify-center shadow-sm font-normal"
              >
                <PanelLeftOpen className="w-5 h-5 shrink-0" color="currentColor" strokeWidth={2.25} />
              </button>
              <span className="pointer-events-none absolute left-full top-1/2 -translate-y-1/2 ml-3 px-2.5 py-1.5 rounded-md bg-[#0c264d] text-white text-xs whitespace-nowrap shadow-md opacity-0 group-hover:opacity-100 transition-opacity z-50">
                Expand Sidebar
              </span>
            </div>

            {/* Home Icon */}
            <div className="relative group">
              <button
                type="button"
                onClick={() => handleArticleClick('home')}
                aria-label="Home"
                className={`w-10 h-10 rounded-lg transition-colors flex items-center justify-center font-normal ${
                  currentArticle === 'home'
                    ? 'bg-[#0A9DC4] text-white shadow-sm'
                    : 'text-[#0c264d] hover:bg-[#0c264d] hover:text-white'
                }`}
              >
                <Brain className="w-5 h-5 shrink-0" strokeWidth={2.25} />
              </button>
              <span className="pointer-events-none absolute left-full top-1/2 -translate-y-1/2 ml-3 px-2.5 py-1.5 rounded-md bg-[#0c264d] text-white text-xs whitespace-nowrap shadow-md opacity-0 group-hover:opacity-100 transition-opacity z-50">
                Home
              </span>
            </div>

            {/* About Icon */}
            <div className="relative group">
              <button
                type="button"
                onClick={() => handleArticleClick('about')}
                aria-label="About Brainopedia"
                className={`w-10 h-10 rounded-lg transition-colors flex items-center justify-center font-normal ${
                  currentArticle === 'about'
                    ? 'bg-[#0A9DC4] text-white shadow-sm'
                    : 'text-[#0c264d] hover:bg-[#0c264d] hover:text-white'
                }`}
              >
                <Info className="w-5 h-5 shrink-0" strokeWidth={2.25} />
              </button>
              <span className="pointer-events-none absolute left-full top-1/2 -translate-y-1/2 ml-3 px-2.5 py-1.5 rounded-md bg-[#0c264d] text-white text-xs whitespace-nowrap shadow-md opacity-0 group-hover:opacity-100 transition-opacity z-50">
                About Brainopedia
              </span>
            </div>

            <div className="w-8 border-t border-[#0c264d]/20 my-1" />

            {/* 6 Encyclopedia Volume Shortcuts (Matching Live 6-Volume Pastels) */}
            {categories.map((category) => {
              const RailIcon = category.railIcon;
              const active = isCategoryActive(category.articles);
              return (
                <div key={category.name} className="relative group">
                  <button
                    type="button"
                    onClick={() => handleExpandToCategory(category.name)}
                    aria-label={`Open ${category.name}`}
                    className={`w-10 h-10 rounded-lg border transition-colors flex items-center justify-center font-normal shadow-sm ${
                      active
                        ? 'bg-[#0A9DC4] text-white border-[#0A9DC4]'
                        : `${category.bgStyle} hover:bg-[#0c264d] hover:text-white hover:border-[#0c264d]`
                    }`}
                  >
                    <RailIcon className="w-5 h-5 shrink-0" strokeWidth={2.25} />
                  </button>
                  <span className="pointer-events-none absolute left-full top-1/2 -translate-y-1/2 ml-3 px-2.5 py-1.5 rounded-md bg-[#0c264d] text-white text-xs whitespace-nowrap shadow-md opacity-0 group-hover:opacity-100 transition-opacity z-50">
                    {category.name}
                  </span>
                </div>
              );
            })}

            <div className="w-8 border-t border-[#0c264d]/20 my-1" />

            {/* Blog & Updates Icon */}
            <div className="relative group">
              <button
                type="button"
                onClick={() => handleArticleClick('blog')}
                aria-label="Blog & Updates"
                className={`w-10 h-10 rounded-lg transition-colors flex items-center justify-center font-normal ${
                  currentArticle === 'blog'
                    ? 'bg-[#0A9DC4] text-white shadow-sm'
                    : 'text-[#0c264d] hover:bg-[#0c264d] hover:text-white'
                }`}
              >
                <Newspaper className="w-5 h-5 shrink-0" strokeWidth={2.25} />
              </button>
              <span className="pointer-events-none absolute left-full top-1/2 -translate-y-1/2 ml-3 px-2.5 py-1.5 rounded-md bg-[#0c264d] text-white text-xs whitespace-nowrap shadow-md opacity-0 group-hover:opacity-100 transition-opacity z-50">
                Blog &amp; Updates
              </span>
            </div>

            {/* Support Our Mission Icon (V5.29 Core Palette) */}
            <div className="relative group mt-1">
              <button
                type="button"
                onClick={() => handleArticleClick('donate')}
                aria-label="Support Our Mission"
                className={`w-10 h-10 rounded-lg border transition-colors flex items-center justify-center font-normal shadow-sm ${
                  currentArticle === 'donate'
                    ? 'bg-[#0A9DC4] text-white border-[#0A9DC4]'
                    : 'bg-[#0c264d] text-[#ffd166] border-[#0c264d] hover:bg-[#0A9DC4] hover:text-white hover:border-[#0A9DC4]'
                }`}
              >
                <Heart className="w-5 h-5 shrink-0" color="currentColor" strokeWidth={2.25} />
              </button>
              <span className="pointer-events-none absolute left-full top-1/2 -translate-y-1/2 ml-3 px-2.5 py-1.5 rounded-md bg-[#0c264d] text-white text-xs whitespace-nowrap shadow-md opacity-0 group-hover:opacity-100 transition-opacity z-50">
                Support Our Mission
              </span>
            </div>
          </div>
        )}

        {/* ===== FULL SIDEBAR VIEW (USED ON MOBILE DRAWER & EXPANDED XL DESKTOP) ===== */}
        <div className={`flex flex-col min-h-full font-spartan ${isCollapsed ? 'xl:hidden' : ''}`}>
          {/* Mobile Drawer Header */}
          <div className="xl:hidden flex items-center justify-between px-4 py-3 border-b border-[#0c264d] sticky top-0 bg-[#ffd166] z-10">
            <span className="text-[#0c264d] font-bold text-sm uppercase tracking-wider">
              Browse Brainopedia
            </span>
            <button
              type="button"
              onClick={closeSidebar}
              className="p-1.5 hover:bg-[#0c264d] hover:text-white transition-colors rounded-md text-[#0c264d] font-normal"
              aria-label="Close navigation menu"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Desktop Collapse Header Bar */}
          <div className="hidden xl:flex items-center justify-between px-4 py-2.5 border-b border-[#0c264d]/20">
            <span className="text-xs uppercase tracking-wider text-[#0c264d]/80 font-bold">
              Browse Volumes
            </span>
            <button
              type="button"
              onClick={handleToggleCollapse}
              className="flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-normal text-[#0c264d] hover:bg-[#0c264d] hover:text-white transition-colors"
              aria-label="Collapse sidebar into slim icon rail"
              title="Collapse sidebar"
            >
              <span>Collapse</span>
              <PanelLeftClose className="w-4 h-4 shrink-0" strokeWidth={2.25} />
            </button>
          </div>

          <nav className="p-3 sm:p-4 flex-1">
            {/* Top Navigation: Home & About */}
            <div className="mb-4 space-y-1">
              <button
                type="button"
                onClick={() => handleArticleClick('home')}
                className={`w-full flex items-center gap-2.5 px-3 py-1.5 rounded-md transition-colors text-left text-sm font-normal ${
                  currentArticle === 'home'
                    ? 'bg-[#0A9DC4] text-white shadow-sm'
                    : 'text-[#0c264d] hover:bg-[#0c264d] hover:text-white'
                }`}
              >
                <Brain className="w-4 h-4 shrink-0" />
                <span>Home</span>
              </button>

              <button
                type="button"
                onClick={() => handleArticleClick('about')}
                className={`w-full flex items-center gap-2.5 px-3 py-1.5 rounded-md transition-colors text-left text-sm font-normal ${
                  currentArticle === 'about'
                    ? 'bg-[#0A9DC4] text-white shadow-sm'
                    : 'text-[#0c264d] hover:bg-[#0c264d] hover:text-white'
                }`}
              >
                <Info className="w-4 h-4 shrink-0" />
                <span>About Brainopedia</span>
              </button>
            </div>

            {/* Encyclopedia Volumes — Live Opaque 6-Volume Pastel Bars */}
            <div className="mb-4 pt-4 border-t border-[#0c264d]/15">
              <h2 className="text-sm uppercase tracking-wider text-[#0c264d]/70 mb-2.5 px-2 font-bold">
                Encyclopedia Volumes
              </h2>

              {categories.map((category) => (
                <div
                  key={category.name}
                  className={`mb-2 rounded-xl p-1.5 border shadow-sm transition-all ${category.bgStyle}`}
                >
                  <button
                    type="button"
                    onClick={() => toggleCategory(category.name)}
                    className="w-full flex items-center justify-between px-2.5 py-1.5 text-sm font-normal text-[#0c264d] hover:bg-[#0c264d] hover:text-white rounded-md transition-colors text-left"
                  >
                    <span className="flex-1 pr-2">{category.name}</span>
                    {expandedCategories[category.name] ? (
                      <ChevronDown className="w-4 h-4 shrink-0" />
                    ) : (
                      <ChevronRight className="w-4 h-4 shrink-0" />
                    )}
                  </button>

                  {expandedCategories[category.name] && (
                    <ul className="space-y-1 mt-1 pl-1">
                      {category.articles.map((art) => (
                        <li key={art.id}>
                          <button
                            type="button"
                            onClick={() => handleArticleClick(art.id)}
                            className={`
                              w-full flex items-center justify-start gap-2.5 px-2.5 py-1.5 rounded-md transition-colors text-left text-xs font-normal
                              ${
                                isArticleActive(art.id)
                                  ? 'bg-[#0A9DC4] text-white shadow-sm'
                                  : 'text-[#0c264d] hover:bg-[#0c264d] hover:text-white'
                              }
                            `}
                          >
                            <art.icon className="w-4 h-4 shrink-0" />
                            <span className="flex-1 text-left">{art.label}</span>
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>

            {/* Resources & Support */}
            <div className="pt-4 border-t border-[#0c264d]/15 space-y-1">
              <h2 className="text-xs uppercase tracking-wider text-[#0c264d]/70 mb-2 px-2 font-bold">
                Resources
              </h2>
              <button
                type="button"
                onClick={() => handleArticleClick('blog')}
                className={`w-full flex items-center gap-2.5 px-3 py-1.5 rounded-md transition-colors text-left text-sm font-normal ${
                  currentArticle === 'blog'
                    ? 'bg-[#0A9DC4] text-white shadow-sm'
                    : 'text-[#0c264d] hover:bg-[#0c264d] hover:text-white'
                }`}
              >
                <Newspaper className="w-4 h-4 shrink-0" />
                <span>Blog &amp; Updates</span>
              </button>

              <button
                type="button"
                onClick={() => handleArticleClick('donate')}
                className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-md transition-colors text-left mt-3 border text-sm font-normal shadow-sm ${
                  currentArticle === 'donate'
                    ? 'bg-[#0A9DC4] text-white border-[#0A9DC4]'
                    : 'bg-[#0c264d] text-[#ffd166] border-[#0c264d] hover:bg-[#0A9DC4] hover:text-white hover:border-[#0A9DC4]'
                }`}
              >
                <Heart className="w-4 h-4 shrink-0" color="currentColor" />
                <span>Support Our Mission</span>
              </button>
            </div>
          </nav>
        </div>
      </aside>
    </>
  );
}