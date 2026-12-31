import { useSearchParams } from 'react-router-dom';
import { SpeechGestaltTab } from '././SpeechGestaltTab';
import { SpeechEcholaliaTab } from '././SpeechEcholaliaTab';
import { SpeechScriptingTab } from '././SpeechScriptingTab';
import { SpeechPatternsTicsTab } from '././SpeechPatternsTicsTab';
import { SpeechMotorPathwaysTab } from '././SpeechMotorPathwaysTab';
import { AACSocialCommunication } from './AACSocialCommunication';

export type SpeechPathwayTabId =
  | 'gestalt'
  | 'echolalia'
  | 'scripting'
  | 'patterns'
  | 'motor'
  | 'aac';

interface SpeechPathwaysHubProps {
  setCurrentArticle?: (article: string) => void;
  initialTab?: SpeechPathwayTabId;
}

const pathwayTabs: { id: SpeechPathwayTabId; label: string }[] = [
  { id: 'gestalt', label: 'Gestalt Processing' },
  { id: 'echolalia', label: 'Echolalia' },
  { id: 'scripting', label: 'Scripting' },
  { id: 'patterns', label: 'Speech Patterns & Tics' },
  { id: 'motor', label: 'Motor & Speaking Pathways' },
  { id: 'aac', label: 'Social AAC Guide' },
];

const validTabs: SpeechPathwayTabId[] = [
  'gestalt',
  'echolalia',
  'scripting',
  'patterns',
  'motor',
  'aac',
];

export function SpeechPathwaysHub({
  setCurrentArticle,
  initialTab = 'gestalt',
}: SpeechPathwaysHubProps) {
  const [searchParams, setSearchParams] = useSearchParams();
  const tabParam = searchParams.get('tab') as SpeechPathwayTabId | null;

  const activeTab: SpeechPathwayTabId =
    tabParam && validTabs.includes(tabParam)
      ? tabParam
      : validTabs.includes(initialTab)
        ? initialTab
        : 'gestalt';

  const handleTabChange = (tabId: SpeechPathwayTabId) => {
    setSearchParams({ tab: tabId });
  };

  return (
    <article
      id="speech-pathways-hub"
      className="space-y-8 text-[#0c264d] font-spartan max-w-full w-full min-w-0"
    >
      {/* 1. HEADER WRAPPER (H1 + Single Responsive Back Button Returning to Speech & Language Therapy) */}
      <div className="pb-6 border-b-4 border-[#0c264d] mb-8 mt-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <h1 className="text-2xl lg:text-3xl font-normal text-[#0c264d] leading-tight min-w-0">
          Speech Pathways, Patterns &amp; Social AAC
        </h1>
        <button
          type="button"
          onClick={() => setCurrentArticle?.('autism-speech-therapy')}
          className="bg-[#ffd166] hover:bg-[#0c264d] text-[#0c264d] hover:text-white font-normal py-2.5 px-4 rounded-lg transition-colors duration-200 flex items-center gap-1.5 whitespace-nowrap shrink-0 shadow-sm self-start md:self-center text-sm"
        >
          <span className="text-lg leading-none">←</span>
          Speech &amp; Language Therapy
        </button>
      </div>

      {/* 2. FULL-WIDTH SYMMETRICAL 2x3 TAB SUB-NAVIGATION */}
      <div
        role="tablist"
        aria-label="Speech pathways, patterns, and AAC sections"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mb-8 clear-both"
      >
        {pathwayTabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => handleTabChange(tab.id)}
              className={`w-full px-6 py-3 rounded-md transition-colors duration-200 font-normal text-sm shadow-sm text-center flex items-center justify-center ${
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

      {/* 3. ACTIVE TAB CONTENT */}
      {activeTab === 'gestalt' && (
        <SpeechGestaltTab setCurrentArticle={setCurrentArticle} />
      )}
      {activeTab === 'echolalia' && (
        <SpeechEcholaliaTab setCurrentArticle={setCurrentArticle} />
      )}
      {activeTab === 'scripting' && (
        <SpeechScriptingTab setCurrentArticle={setCurrentArticle} />
      )}
      {activeTab === 'patterns' && (
        <SpeechPatternsTicsTab setCurrentArticle={setCurrentArticle} />
      )}
      {activeTab === 'motor' && (
        <SpeechMotorPathwaysTab setCurrentArticle={setCurrentArticle} />
      )}
      {activeTab === 'aac' && (
        <AACSocialCommunication setCurrentArticle={setCurrentArticle} isTab />
      )}
    </article>
  );
}