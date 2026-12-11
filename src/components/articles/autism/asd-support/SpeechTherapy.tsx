import { useSearchParams } from 'react-router-dom';
import { SpeechFoundationsTab } from '././speech/SpeechFoundationsTab';
import { SpeechEarlyChildhoodTab } from '././speech/SpeechEarlyChildhoodTab';
import { SpeechKidsTab } from '././speech/SpeechKidsTab';
import { SpeechTeensTab } from '././speech/SpeechTeensTab';
import { SpeechAdultsTab } from '././speech/SpeechAdultsTab';

export type SpeechTabId =
  | 'foundations'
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
  const tabParam = searchParams.get('tab') as SpeechTabId | null;

  const activeTab: SpeechTabId =
    tabParam && validTabs.includes(tabParam)
      ? tabParam
      : validTabs.includes(initialTab)
        ? initialTab
        : 'foundations';

  const handleTabChange = (tabId: SpeechTabId) => {
    setSearchParams({ tab: tabId });
  };

  return (
    <article
      id="full-speech-article"
      className="space-y-8 text-[#0c264d] font-spartan max-w-full w-full min-w-0"
    >
      {/* ===== PAGE HEADER ===== */}
      <div className="pb-6 border-b-4 border-[#0c264d] mb-6 mt-6 flex flex-col md:flex-row md:items-start justify-between gap-6">
        <h1 className="text-3xl font-normal text-[#0c264d]">
          Speech and Language Therapy
        </h1>
        <button
          type="button"
          onClick={() => setCurrentArticle?.('autism-support-therapies')}
          className="bg-[#ffd166] hover:bg-[#0c264d] text-[#0c264d] hover:text-white font-normal py-3 px-6 rounded-lg transition-colors duration-200 flex items-center gap-2 whitespace-nowrap shrink-0 shadow-sm self-start text-sm"
        >
          <span className="text-xl">←</span>
          Back to Therapies &amp; Treatment
        </button>
      </div>

      {/* ===== TAB NAVIGATION (V5.26 Strict font-normal, Active Dark Cyan) ===== */}
      <nav
        aria-label="Speech and Language Therapy sections"
        className="flex flex-wrap gap-2.5 pb-2"
      >
        {speechTabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => handleTabChange(tab.id)}
              aria-current={isActive ? 'page' : undefined}
              className={`px-4 py-2.5 rounded-lg font-normal text-sm transition-colors duration-200 shadow-sm whitespace-nowrap ${
                isActive
                  ? 'bg-[#0A9DC4] text-white'
                  : 'bg-[#ffd166] text-[#0c264d] hover:bg-[#0c264d] hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </nav>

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