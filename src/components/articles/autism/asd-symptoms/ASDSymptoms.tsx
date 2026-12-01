import { useSearchParams } from 'react-router-dom';
import { CoreSymptoms } from './CoreSymptoms';
import { SocialCommunication } from './SocialCommunication';
import { RepetitiveBehaviors } from './RepetitiveBehaviors';
import { AdditionalCharacteristics } from './AdditionalCharacteristics';
import { StrengthsAbilities } from './StrengthsAbilities';

interface ASDSymptomsProps {
  setCurrentArticle?: (article: string) => void;
  initialTab?: string;
}

export function ASDSymptoms({ setCurrentArticle, initialTab }: ASDSymptomsProps) {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeTab = searchParams.get('tab') || initialTab || 'core';

  const handleTabChange = (newTab: string) => {
    setSearchParams({ tab: newTab });
  };

  const tabs = [
    { id: 'core', label: 'Core Symptoms' },
    { id: 'social', label: 'Social Communication' },
    { id: 'repetitive', label: 'Restricted/Repetitive Behaviors' },
    { id: 'additional', label: 'Additional Characteristics' },
    { id: 'strengths', label: 'Strengths & Abilities' },
  ];

  return (
    <article className="max-w-6xl mx-auto font-spartan text-[#0c264d] animate-in fade-in duration-300 w-full min-w-0">
      {/* HEADER & SINGLE RESPONSIVE BACK BUTTON */}
      <div className="pb-6 border-b-4 border-[#0c264d] mb-10 mt-6 flex flex-col md:flex-row md:items-start justify-between gap-6">
        <h1 className="text-3xl font-normal text-[#0c264d]">
          Autism: Symptoms &amp; Characteristics
        </h1>

        <button
          onClick={() => setCurrentArticle?.('autism')}
          className="bg-[#ffd166] hover:bg-[#0c264d] text-[#0c264d] hover:text-white font-normal py-3 px-6 rounded-lg transition-colors duration-200 flex items-center gap-2 whitespace-nowrap shrink-0 shadow-sm"
        >
          <span className="text-xl">←</span>
          Back to All About Autism
        </button>
      </div>

      {/* TAB NAVIGATION */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 mb-8 clear-both">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => handleTabChange(tab.id)}
            className={`px-4 py-3 rounded-md font-normal text-sm transition-colors duration-200 shadow-sm ${
              activeTab === tab.id
                ? 'bg-[#0A9DC4] text-white'
                : 'bg-[#ffd166] text-[#0c264d] hover:bg-[#0c264d] hover:text-white'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* ACTIVE TAB CONTENT */}
      <div className="space-y-8 min-h-[400px]">
        {activeTab === 'core' && (
          <CoreSymptoms setCurrentArticle={setCurrentArticle} />
        )}

        {activeTab === 'social' && (
          <SocialCommunication setCurrentArticle={setCurrentArticle} />
        )}

        {activeTab === 'repetitive' && (
          <RepetitiveBehaviors setCurrentArticle={setCurrentArticle} />
        )}

        {activeTab === 'additional' && (
          <AdditionalCharacteristics setCurrentArticle={setCurrentArticle} />
        )}

        {activeTab === 'strengths' && (
          <StrengthsAbilities setCurrentArticle={setCurrentArticle} />
        )}
      </div>
    </article>
  );
}