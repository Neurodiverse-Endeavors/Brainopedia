import { useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ADHDSupportTabOverview } from '././ADHDSupportTabOverview';
import { ADHDSupportTabMedical } from '././ADHDSupportTabMedical';
import { ADHDSupportTabBehavioral } from '././ADHDSupportTabBehavioral';
import { ADHDSupportTabEducational } from '././ADHDSupportTabEducational';
import { ADHDSupportTabLifestyle } from '././ADHDSupportTabLifestyle';
import { ADHDSupportTabSelfManagement } from '././ADHDSupportTabSelfManagement';

interface ADHDSupportProps {
  setCurrentArticle?: (article: string) => void;
  initialTab?: string;
}

export function ADHDSupport({ setCurrentArticle, initialTab }: ADHDSupportProps) {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeTab = searchParams.get('tab') || initialTab || 'overview';

  const handleTabChange = (newTab: string) => {
    setSearchParams({ tab: newTab });
  };

  useEffect(() => {
    if (initialTab) {
      handleTabChange(initialTab);
    }
  }, [initialTab]);

  const tabs = [
    { id: 'overview', label: 'Overview & Approach' },
    { id: 'medical', label: 'Medical Treatments' },
    { id: 'behavioral', label: 'Behavioral & Therapeutic' },
    { id: 'educational', label: 'Educational & Workplace' },
    { id: 'lifestyle', label: 'Lifestyle Modifications' },
    { id: 'self-management', label: 'Self-Management & Tools' },
  ];

  return (
    <article className="max-w-full w-full min-w-0 font-spartan text-[#0c264d]">
      {/* HEADER */}
      <div className="pb-6 border-b-4 border-[#0c264d] mb-10 mt-6 flex flex-col md:flex-row md:items-start justify-between gap-6">
        <h1 className="text-3xl font-normal text-[#0c264d]">
          ADHD: Support & Management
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

      {/* TAB NAVIGATION */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 mb-10">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => handleTabChange(tab.id)}
            className={`px-4 py-3 rounded-lg text-sm transition-colors font-normal shadow-sm ${
              activeTab === tab.id
                ? 'bg-[#0A9DC4] text-white shadow-md'
                : 'bg-[#ffd166] text-[#0c264d] hover:bg-[#0c264d] hover:text-white'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* ACTIVE TAB CONTENT */}
      <div className="min-h-[400px] w-full max-w-full min-w-0">
        {activeTab === 'overview' && (
          <ADHDSupportTabOverview setCurrentArticle={setCurrentArticle} />
        )}
        {activeTab === 'medical' && (
          <ADHDSupportTabMedical setCurrentArticle={setCurrentArticle} />
        )}
        {activeTab === 'behavioral' && (
          <ADHDSupportTabBehavioral setCurrentArticle={setCurrentArticle} />
        )}
        {activeTab === 'educational' && (
          <ADHDSupportTabEducational setCurrentArticle={setCurrentArticle} />
        )}
        {activeTab === 'lifestyle' && (
          <ADHDSupportTabLifestyle setCurrentArticle={setCurrentArticle} />
        )}
        {activeTab === 'self-management' && (
          <ADHDSupportTabSelfManagement setCurrentArticle={setCurrentArticle} />
        )}
      </div>
    </article>
  );
}