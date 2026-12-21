import { useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ADHDSupportTabOverview } from './ADHDSupportTabOverview';
import { ADHDSupportTabMedical } from './ADHDSupportTabMedical';
import { ADHDSupportTabBehavioral } from './ADHDSupportTabBehavioral';
import { ADHDSupportTabEducational } from './ADHDSupportTabEducational';
import { ADHDSupportTabLifestyle } from './ADHDSupportTabLifestyle';
import { ADHDSupportTabSelfManagement } from './ADHDSupportTabSelfManagement';

interface ADHDSupportProps {
  setCurrentArticle?: (article: string) => void;
  initialTab?: string;
}

export function ADHDSupport({ setCurrentArticle, initialTab }: ADHDSupportProps) {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeTab = searchParams.get('tab') || initialTab || 'overview';

  const handleTabChange = (newTab: string) => {
    setSearchParams({ tab: newTab }, { replace: true });
  };

  useEffect(() => {
    if (initialTab) {
      setSearchParams({ tab: initialTab }, { replace: true });
    }
  }, [initialTab, setSearchParams]);

  const tabs = [
    { id: 'overview', label: 'Overview & Approach' },
    { id: 'medical', label: 'Medical Treatments' },
    { id: 'behavioral', label: 'Behavioral & Therapeutic' },
    { id: 'educational', label: 'Educational & Workplace' },
    { id: 'lifestyle', label: 'Lifestyle Modifications' },
    { id: 'self-management', label: 'Self-Management & Tools' },
  ];

  return (
    <article className="max-w-6xl mx-auto w-full min-w-0 font-spartan text-[#0c264d]">
      {/* ===== HEADER WRAPPER (H1 + SINGLE RESPONSIVE COMPACT BACK BUTTON ONLY) ===== */}
      <div className="pb-6 border-b-4 border-[#0c264d] mb-8 mt-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <h1 className="text-2xl lg:text-3xl font-normal text-[#0c264d] leading-tight min-w-0">
          ADHD: Support &amp; Management
        </h1>

        <button
          type="button"
          onClick={() => setCurrentArticle?.('adhd')}
          className="bg-[#ffd166] hover:bg-[#0c264d] text-[#0c264d] hover:text-white font-normal py-2.5 px-4 rounded-lg transition-colors duration-200 flex items-center gap-1.5 whitespace-nowrap shrink-0 shadow-sm self-start md:self-center text-sm"
        >
          <span className="text-lg leading-none">←</span>
          All About ADHD
        </button>
      </div>

      {/* ===== TAB SUB-NAVIGATION (FULL-WIDTH 3x2 CENTERED GRID) ===== */}
      <div
        role="tablist"
        aria-label="ADHD support and management sections"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mb-8 clear-both"
      >
        {tabs.map((tab) => {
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