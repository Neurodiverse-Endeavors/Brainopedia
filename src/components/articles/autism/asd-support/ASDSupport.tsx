import { useEffect, useRef } from 'react';
import { useSearchParams } from 'react-router-dom';

import { OverviewContent } from './OverviewContent';
import { EarlyInterventionContent } from './EarlyInterventionContent';
import { TherapiesContent } from './TherapiesContent';
import { EducationalContent } from './EducationalContent';
import { MedicalContent } from './MedicalContent';
import { EnvironmentalContent } from './EnvironmentalContent';
import { NutritionContent } from './NutritionContent';
import { SleepContent } from './SleepContent';
import { PhysicalHealthContent } from './PhysicalHealthContent';
import { FamilyPrinciplesContent } from './FamilyPrinciplesContent';
import { SafetyContent } from './SafetyContent';
import { BiomedicalContent } from './BiomedicalContent';

interface ASDSupportProps {
  setCurrentArticle?: (article: string) => void;
  initialTab?: string;
}

export function ASDSupport({ setCurrentArticle, initialTab }: ASDSupportProps) {
  const [searchParams, setSearchParams] = useSearchParams();
  const appliedInitialTabRef = useRef<string | undefined>(undefined);
  const activeTab = searchParams.get('tab') || initialTab || 'overview';

  const handleTabChange = (newTab: string) => {
    setSearchParams({ tab: newTab }, { replace: true });

    // Quietly clean up the URL bar if it is stuck on a backdoor route
    if (
      window.location.pathname.includes('autism-support-therapies') ||
      window.location.pathname.includes('autism-support-biomedical')
    ) {
      window.history.replaceState(null, '', `/autism-support?tab=${newTab}`);
    }
  };

  useEffect(() => {
    // Land on the exact tab when returning from a deep-dive (e.g., BiomedicalGut -> Nutrition or Sleep)
    const pendingTab = sessionStorage.getItem('asdSupportPendingTab');
    if (pendingTab) {
      sessionStorage.removeItem('asdSupportPendingTab');
      setSearchParams({ tab: pendingTab }, { replace: true });
      return;
    }

    // Apply initialTab only once per backdoor entry so user clicks never snap back
    if (initialTab && appliedInitialTabRef.current !== initialTab) {
      appliedInitialTabRef.current = initialTab;
      setSearchParams({ tab: initialTab }, { replace: true });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialTab]);

  const tabs = [
    { id: 'overview', label: 'Overview & Philosophy' },
    { id: 'early-intervention', label: 'Early Intervention' },
    { id: 'therapies', label: 'Therapies & Treatment' },
    { id: 'educational', label: 'Educational Support' },
    { id: 'medical', label: 'Medication Management' },
    { id: 'environmental', label: 'Environmental Support' },
    { id: 'nutrition', label: 'Nutrition' },
    { id: 'sleep', label: 'Sleep' },
    { id: 'physical-health', label: 'Physical Health & Movement' },
    { id: 'family', label: 'Family & Principles' },
    { id: 'safety', label: 'Safety Across Lifespan' },
    { id: 'biomedical', label: 'Biomedical & Alternative' },
  ];

  return (
    <article className="max-w-6xl mx-auto w-full min-w-0 font-spartan text-[#0c264d]">
      {/* ===== 1. HEADER WRAPPER (H1 + SINGLE RESPONSIVE COMPACT BACK BUTTON ONLY) ===== */}
      <div className="pb-6 border-b-4 border-[#0c264d] mb-8 mt-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <h1 className="text-2xl lg:text-3xl font-normal text-[#0c264d] leading-tight min-w-0">
          Autism: Support &amp; Management
        </h1>
        <button
          type="button"
          onClick={() => setCurrentArticle?.('autism')}
          className="bg-[#ffd166] hover:bg-[#0c264d] text-[#0c264d] hover:text-white font-normal py-2.5 px-4 rounded-lg transition-colors duration-200 flex items-center gap-1.5 whitespace-nowrap shrink-0 shadow-sm self-start md:self-center text-sm"
        >
          <span className="text-lg leading-none">←</span>
          All About Autism
        </button>
      </div>

      {/* ===== 2. FULL-WIDTH CENTERED 12-TAB SUB-NAVIGATION (3x4 DESKTOP GRID) ===== */}
      <div
        role="tablist"
        aria-label="Autism support and management sections"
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

      {/* ===== CONTENT SECTION ===== */}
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

        {activeTab === 'nutrition' && (
          <NutritionContent setCurrentArticle={setCurrentArticle} />
        )}

        {activeTab === 'sleep' && (
          <SleepContent setCurrentArticle={setCurrentArticle} />
        )}

        {activeTab === 'physical-health' && (
          <PhysicalHealthContent setCurrentArticle={setCurrentArticle} />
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