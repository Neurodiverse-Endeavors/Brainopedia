import { useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SpeechFoundationsTab } from './speech/SpeechFoundationsTab';
import { SpeechEarlyChildhoodTab } from './speech/SpeechEarlyChildhoodTab';
import { SpeechKidsTab } from './speech/SpeechKidsTab';
import { SpeechTeensTab } from './speech/SpeechTeensTab';
import { SpeechAdultsTab } from './speech/SpeechAdultsTab';

export type SpeechTabId =
  | 'foundations'
  | 'pathways'
  | 'early-childhood'
  | 'kids'
  | 'teens'
  | 'adults';

interface SpeechTherapyProps {
  setCurrentArticle?: (article: string) => void;
  initialTab?: SpeechTabId;
}

const speechTabs: { id: SpeechTabId; label: string }[] = [
  { id: 'foundations', label: 'Foundations & Core Concepts' },
  { id: 'pathways', label: 'Speech Pathways, Patterns & Social AAC' },
  { id: 'early-childhood', label: 'Early Childhood (0–5)' },
  { id: 'kids', label: 'School-Age Kids (6–12)' },
  { id: 'teens', label: 'Teens (13–17)' },
  { id: 'adults', label: 'Adults (18+)' },
];

const validTabs: SpeechTabId[] = [
  'foundations',
  'early-childhood',
  'kids',
  'teens',
  'adults',
];

export function SpeechTherapy({
  setCurrentArticle,
  initialTab = 'foundations',
}: SpeechTherapyProps) {
  const [searchParams, setSearchParams] = useSearchParams();
  const rawTabParam = searchParams.get('tab');

  useEffect(() => {
    if (rawTabParam === 'pathways' || initialTab === 'pathways') {
      setCurrentArticle?.('autism-speech-pathways');
    }
  }, [rawTabParam, initialTab, setCurrentArticle]);

  const tabParam = rawTabParam as SpeechTabId | null;

  const activeTab: SpeechTabId =
    tabParam && validTabs.includes(tabParam)
      ? tabParam
      : validTabs.includes(initialTab)
        ? initialTab
        : 'foundations';

  const handleTabChange = (tabId: SpeechTabId) => {
    if (tabId === 'pathways') {
      setCurrentArticle?.('autism-speech-pathways');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    setSearchParams({ tab: tabId });
  };

  return (
    <article
      id="full-speech-article"
      className="space-y-8 text-[#0c264d] font-spartan max-w-full w-full min-w-0"
    >
      {/* ===== PAGE HEADER (V5.29 H1 + Single Responsive Compact Back Button ONLY) ===== */}
      <div className="pb-6 border-b-4 border-[#0c264d] mb-8 mt-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <h1 className="text-2xl lg:text-3xl font-normal text-[#0c264d] leading-tight min-w-0">
          Speech and Language Therapy
        </h1>
        <button
          type="button"
          onClick={() => setCurrentArticle?.('autism-support-therapies')}
          className="bg-[#ffd166] hover:bg-[#0c264d] text-[#0c264d] hover:text-white font-normal py-2.5 px-4 rounded-lg transition-colors duration-200 flex items-center gap-1.5 whitespace-nowrap shrink-0 shadow-sm self-start md:self-center text-sm"
        >
          <span className="text-lg leading-none">←</span>
          Therapies &amp; Treatment
        </button>
      </div>

      {/* ===== FULL-WIDTH SYMMETRICAL 2x3 TAB NAVIGATION (V5.29 font-normal, Active Dark Cyan) ===== */}
      <div
        role="tablist"
        aria-label="Speech and Language Therapy sections"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mb-8 clear-both"
      >
        {speechTabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => handleTabChange(tab.id)}
              className={`w-full px-4 py-3 rounded-md transition-colors duration-200 font-normal text-sm shadow-sm text-center flex items-center justify-center ${
                isActive
                  ? 'bg-[#0A9DC4] text-white'
                  : 'bg-[#ffd166] text-[#0c264d] hover:bg-[#0c264d] hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* ===== ACTIVE TAB CONTENT ===== */}
      {activeTab === 'foundations' && (
        <SpeechFoundationsTab setCurrentArticle={setCurrentArticle} />
      )}
      {activeTab === 'early-childhood' && (
        <SpeechEarlyChildhoodTab setCurrentArticle={setCurrentArticle} />
      )}
      {activeTab === 'kids' && (
        <SpeechKidsTab setCurrentArticle={setCurrentArticle} />
      )}
      {activeTab === 'teens' && (
        <SpeechTeensTab setCurrentArticle={setCurrentArticle} />
      )}
      {activeTab === 'adults' && (
        <SpeechAdultsTab setCurrentArticle={setCurrentArticle} />
      )}
    </article>
  );
}