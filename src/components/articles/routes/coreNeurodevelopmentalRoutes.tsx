import { lazy } from 'react';
import { RouteMap } from './routeTypes';

export const coreNeurodevelopmentalRoutes: RouteMap = {
  // ==========================================
  // 1. ATTENTION-DEFICIT/HYPERACTIVITY DISORDER (ADHD)
  // ==========================================
  'adhd': lazy(() => import('../ArticleADHD').then(m => ({ default: m.ArticleADHD }))),

  // ADHD Sub-Pages
  'adhd-overview': lazy(() => import('../adhd/ADHDOverview').then(m => ({ default: m.ADHDOverview }))),
  'adhd-symptoms': lazy(() => import('../adhd/ADHDSymptoms').then(m => ({ default: m.ADHDSymptoms }))),
  'adhd-causes': lazy(() => import('../adhd/ADHDCauses').then(m => ({ default: m.ADHDCauses }))),
  'adhd-epigenetics': lazy(() => import('../adhd/ADHDEpigenetics').then(m => ({ default: m.ADHDEpigenetics }))),
  'adhd-diagnosis': lazy(() => import('../adhd/ADHDDiagnosis').then(m => ({ default: m.ADHDDiagnosis }))),
  'adhd-support': lazy(() => import('../adhd/ADHDSupport').then(m => ({ default: m.ADHDSupport }))),
  'adhd-living': lazy(() => import('../adhd/ADHDLiving').then(m => ({ default: m.ADHDLiving }))),

  // ==========================================
  // 2. AUTISM SPECTRUM DISORDER (ASD)
  // ==========================================
  'autism': lazy(() => import('../ArticleAutism').then(m => ({ default: m.ArticleAutism }))),

  // --- HISTORY SUBPAGES ---
  'autism-history-psychiatry': lazy(() => import('../autism/asd-overview/AutismHistoryPsychiatry').then(m => ({ default: m.AutismHistoryPsychiatry }))),
  'autism-history-neurobiology': lazy(() => import('../autism/asd-overview/AutismHistoryNeurobiology').then(m => ({ default: m.AutismHistoryNeurobiology }))),
  'autism-history-medical': lazy(() => import('../autism/asd-overview/AutismHistoryMedical').then(m => ({ default: m.AutismHistoryMedical }))),
  'autism-history-advocacy': lazy(() => import('../autism/asd-overview/AutismHistoryAdvocacy').then(m => ({ default: m.AutismHistoryAdvocacy }))),

  // --- BIOMEDICAL SUBPAGES ---
  'autism-biomedical-history': lazy(() => import('../autism/asd-support/BiomedicalHistory').then(m => ({ default: m.BiomedicalHistory }))),
  'autism-biomedical-gut': lazy(() => import('../autism/asd-support/BiomedicalGut').then(m => ({ default: m.BiomedicalGut }))),
  'autism-biomedical-tiers': lazy(() => import('../autism/asd-support/BiomedicalTiers').then(m => ({ default: m.BiomedicalTiers }))),

  // Autism Sub-Pages
  'autism-overview': lazy(() => import('../autism/asd-overview/ASDOverview').then(m => ({ default: m.ASDOverview }))),
  'autism-symptoms': lazy(() => import('../autism/asd-symptoms/ASDSymptoms').then(m => ({ default: m.ASDSymptoms }))),
  'autism-causes': lazy(() => import('../autism/asd-causes/ASDCauses').then(m => ({ default: m.ASDCauses }))),
  'autism-diagnosis': lazy(() => import('../autism/asd-diagnosis/ASDDiagnosis').then(m => ({ default: m.ASDDiagnosis }))),
  'autism-living': lazy(() => import('../autism/asd-living/ASDLiving').then(m => ({ default: m.ASDLiving }))),
  'autism-support': lazy(() => import('../autism/asd-support/ASDSupport').then(m => ({ default: m.ASDSupport }))),
  'autism-support-therapies': lazy(() => import('../autism/asd-support/ASDSupport').then(m => ({ default: (props: any) => <m.ASDSupport {...props} initialTab="therapies" /> }))),

  // Special Backdoor Routes for Subpage Back Buttons
  'autism-overview-history': lazy(() => import('../autism/asd-overview/ASDOverview').then(m => ({ default: (props: any) => <m.ASDOverview {...props} initialTab="context" /> }))),
  'autism-support-biomedical': lazy(() => import('../autism/asd-support/ASDSupport').then(m => ({ default: (props: any) => <m.ASDSupport {...props} initialTab="biomedical" /> }))),
  'autism-support-safety': lazy(() => import('../autism/asd-support/ASDSupport').then(m => ({ default: (props: any) => <m.ASDSupport {...props} initialTab="safety" /> }))),

  // Autism Support Deep Dives
  'autism-early-intervention': lazy(() => import('../autism/asd-support/EarlyInterventionContent').then(m => ({ default: m.EarlyInterventionContent }))),
  'autism-therapies': lazy(() => import('../autism/asd-support/TherapiesContent').then(m => ({ default: m.TherapiesContent }))),
  'autism-educational': lazy(() => import('../autism/asd-support/EducationalContent').then(m => ({ default: m.EducationalContent }))),
  'autism-medical': lazy(() => import('../autism/asd-support/MedicalContent').then(m => ({ default: m.MedicalContent }))),
  'autism-environmental': lazy(() => import('../autism/asd-support/EnvironmentalContent').then(m => ({ default: m.EnvironmentalContent }))),
  'autism-family': lazy(() => import('../autism/asd-support/FamilyPrinciplesContent').then(m => ({ default: m.FamilyPrinciplesContent }))),

  // ==========================================
  // AUTISM THERAPIES & SUPPORT
  // ==========================================

  'autism-speech-therapy': lazy(() => import('../autism/asd-support/SpeechTherapy').then(m => ({ default: m.SpeechTherapy }))),
  'autism-speech-therapy-adults': lazy(() => import('../autism/asd-support/SpeechTherapy').then(m => ({ default: (props: any) => <m.SpeechTherapy {...props} initialTab="adults" /> }))),
  'autism-speech-adults-starting-later': lazy(() => import('../autism/asd-support/speech/SpeechAdultsStartingLater').then(m => ({ default: m.SpeechAdultsStartingLater }))),
  'autism-speech-pathways': lazy(() => import('../autism/asd-support/speech/SpeechPathwaysHub').then(m => ({ default: m.SpeechPathwaysHub }))),
  'autism-aac-social': lazy(() => import('../autism/asd-support/speech/SpeechPathwaysHub').then(m => ({ default: (props: any) => <m.SpeechPathwaysHub {...props} initialTab="aac" /> }))),

  'autism-occupational-therapy': lazy(() => import('../autism/asd-support/OccupationalTherapy').then(m => ({ default: m.OccupationalTherapy }))),
  'autism-aba-therapy': lazy(() => import('../autism/asd-support/ABATherapy').then(m => ({ default: m.ABATherapy }))),
  'autism-developmental-therapies': lazy(() => import('../autism/asd-support/AutismDevelopmentalTherapies').then(m => ({ default: m.AutismDevelopmentalTherapies }))),
  'autism-parent-mediated': lazy(() => import('../autism/asd-support/AutismParentMediated').then(m => ({ default: m.AutismParentMediated }))),
  'autism-social-skills': lazy(() => import('../autism/asd-support/SocialSkills').then(m => ({ default: m.SocialSkills }))),
  'autism-mental-health': lazy(() => import('../autism/asd-support/MentalHealth').then(m => ({ default: m.MentalHealthContent }))),
  'autism-physical-therapy': lazy(() => import('../autism/asd-support/PhysicalTherapy').then(m => ({ default: m.PhysicalTherapy }))),
  'autism-feeding-therapy': lazy(() => import('../autism/asd-support/AutismFeedingTherapy').then(m => ({ default: m.AutismFeedingTherapy }))),
  'autism-expressive-arts': lazy(() => import('../autism/asd-support/AutismExpressiveArts').then(m => ({ default: m.AutismExpressiveArts }))),
  'autism-animal-support': lazy(() => import('../autism/asd-support/AutismAnimalSupport.tsx').then(m => ({ default: m.AutismAnimalSupport }))),
  'autism-lifespan-coaching': lazy(() => import('../autism/asd-support/AutismLifespanCoaching').then(m => ({ default: m.AutismLifespanCoaching }))),
  'autism-medical-management': lazy(() => import('../autism/asd-support/AutismMedicalManagement').then(m => ({ default: m.AutismMedicalManagement }))),

  // NDBI Deep Dives (Routed from ABA Therapy)
  'autism-aba-prt': lazy(() => import('../autism/asd-support/PRTTherapy').then(m => ({ default: m.PRTTherapy }))),
  'autism-aba-esdm': lazy(() => import('../autism/asd-support/ESDMTherapy').then(m => ({ default: m.ESDMTherapy }))),
  'autism-aba-net': lazy(() => import('../autism/asd-support/NETTherapy').then(m => ({ default: m.NETTherapy }))),
  'autism-aba-it': lazy(() => import('../autism/asd-support/ITTherapy').then(m => ({ default: m.ITTherapy }))),

  // Neuromodulation Deep Dive (Routed from Therapies)
  'autism-neuromodulation': lazy(() => import('../autism/asd-support/AutismNeuromodulation').then(m => ({ default: m.AutismNeuromodulation }))),

  // NEW DYSREGULATION ROUTE
  'autism-dysregulation': lazy(() => import('../autism/asd-support/AutismDysregulation').then(m => ({ default: m.AutismDysregulation }))),

  // Autism Safety Deep Dives (Routed from Safety Tab)
  'autism-safety-childhood': lazy(() => import('../autism/asd-support/AutismSafetyChildhood').then(m => ({ default: m.AutismSafetyChildhood }))),
  'autism-safety-adolescence': lazy(() => import('../autism/asd-support/AutismSafetyAdolescence').then(m => ({ default: m.AutismSafetyAdolescence }))),
  'autism-safety-adulthood': lazy(() => import('../autism/asd-support/AutismSafetyAdulthood').then(m => ({ default: m.AutismSafetyAdulthood }))),
  'autism-safety-wandering': lazy(() => import('../autism/asd-support/AutismSafetyWandering').then(m => ({ default: m.AutismSafetyWandering }))),

  // Autism Symptoms Deep Dives
  'autism-gut-symptoms': lazy(() => import('../autism/asd-symptoms/AutismGutSymptoms').then(m => ({ default: m.AutismGutSymptoms }))),

  // Autism Causes Deep Dives
  'autism-epigenetics': lazy(() => import('../autism/asd-causes/Epigenetics').then(m => ({ default: m.Epigenetics }))),
};