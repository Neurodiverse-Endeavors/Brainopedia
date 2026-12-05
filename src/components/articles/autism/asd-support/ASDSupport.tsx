import { useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';

import { OverviewContent } from './OverviewContent';
import { EarlyInterventionContent } from './EarlyInterventionContent';
import { TherapiesContent } from './TherapiesContent';
import { EducationalContent } from './EducationalContent';
import { MedicalContent } from './MedicalContent';
import { EnvironmentalContent } from './EnvironmentalContent';
import { FamilyPrinciplesContent } from './FamilyPrinciplesContent';
import { SafetyContent } from './SafetyContent';
import { BiomedicalContent } from './BiomedicalContent';

interface ASDSupportProps {
  setCurrentArticle?: (article: string) => void;
  initialTab?: string;
}

export function ASDSupport({ setCurrentArticle, initialTab }: ASDSupportProps) {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeTab = searchParams.get('tab') || initialTab || 'overview';

  const handleTabChange = (newTab: string) => {
    setSearchParams({ tab: newTab });

    // Quietly clean up the URL bar if it is stuck on a backdoor route
    if (
      window.location.pathname.includes('autism-support-therapies') ||
      window.location.pathname.includes('autism-support-biomedical')
    ) {
      window.history.replaceState(null, '', `/autism-support?tab=${newTab}`);
    }
  };

  useEffect(() => {
    if (initialTab) {
      handleTabChange(initialTab);
    }
  }, [initialTab]);

  const tabs = [
    { id: 'overview', label: 'Overview & Philosophy' },
    { id: 'early-intervention', label: 'Early Intervention' },
    { id: 'therapies', label: 'Therapies & Treatment' },
    { id: 'educational', label: 'Educational Support' },
    { id: 'medical', label: 'Medical Management' },
    { id: 'environmental', label: 'Environmental Support' },
    { id: 'family', label: 'Family & Principles' },
    { id: 'safety', label: 'Safety Across Lifespan' },
    { id: 'biomedical', label: 'Biomedical & Alternative' },
  ];

  return (
    <article className="max-w-6xl mx-auto font-spartan">
      {/* ===== PAGE HEADER ===== */}
      <div className="pb-6 border-b-4 border-[#0c264d] mb-10 mt-6 flex flex-col md:flex-row md:items-start justify-between gap-6">
        <h1 className="text-3xl font-normal text-[#0c264d]">
          Autism: Support &amp; Management
        </h1>
        <button
          type="button"
          onClick={() => setCurrentArticle?.('autism')}
          className="bg-[#ffd166] hover:bg-[#0c264d] text-[#0c264d] hover:text-white font-normal py-3 px-6 rounded-lg transition-colors duration-200 flex items-center gap-2 whitespace-nowrap shrink-0 shadow-sm self-start text-sm"
        >
          <span className="text-xl">←</span>
          All About Autism
        </button>
      </div>

      {/* --- TAB NAVIGATION --- */}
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

      {/* --- CONTENT SECTION --- */}
      <div className="space-y-8 min-h-[400px]">
        {activeTab === 'overview' && (
          <OverviewContent setCurrentArticle={setCurrentArticle} />
        )}

        {activeTab === 'early-intervention' && (
          <EarlyInterventionContent setCurrentArticle={setCurrentArticle} />
        )}

        {activeTab === 'therapies' && (
          <TherapiesContent setCurrentArticle={setCurrentArticle} />
        )}

        {activeTab === 'educational' && (
          <EducationalContent setCurrentArticle={setCurrentArticle} />
        )}

        {activeTab === 'medical' && (
          <MedicalContent setCurrentArticle={setCurrentArticle} />
        )}

        {activeTab === 'environmental' && (
          <EnvironmentalContent setCurrentArticle={setCurrentArticle} />
        )}

        {activeTab === 'family' && (
          <FamilyPrinciplesContent setCurrentArticle={setCurrentArticle} />
        )}

        {activeTab === 'safety' && (
          <SafetyContent setCurrentArticle={setCurrentArticle} />
        )}

        {activeTab === 'biomedical' && (
          <BiomedicalContent setCurrentArticle={setCurrentArticle} />
        )}
      </div>
    </article>
  );
}