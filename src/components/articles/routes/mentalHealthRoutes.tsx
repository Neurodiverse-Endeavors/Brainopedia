import { lazy } from 'react';
import { RouteMap } from './routeTypes';

export const mentalHealthRoutes: RouteMap = {
  // ==========================================
  // ANXIETY & STRESS
  // ==========================================
  'anxiety-stress': lazy(() => import('../AnxietyStress').then(m => ({ default: m.AnxietyStress }))),

  // ==========================================
  // MOOD & EMOTIONS
  // ==========================================
  'mood-emotions': lazy(() => import('../MoodEmotions').then(m => ({ default: m.MoodEmotions }))),

  // Temporary fallback to ADHDSymptoms until standalone RSDDeepDive.tsx is created:
  'rsd-deep-dive': lazy(() => import('../adhd/ADHDSymptoms').then(m => ({ default: m.ADHDSymptoms }))),

  // ==========================================
  // TRAUMA & BURNOUT
  // ==========================================
  'trauma-burnout': lazy(() => import('../TraumaBurnout').then(m => ({ default: m.TraumaBurnout }))),

  // ==========================================
  // COMPULSIONS & COPING
  // ==========================================
  'compulsions-coping': lazy(() => import('../CompulsionsCoping').then(m => ({ default: m.CompulsionsCoping }))),


  // ==========================================
  // SUBSTANCES and SELK-MEDICATION
  // ==========================================

  'substances-self-medication': lazy(() => import('../SubstancesSelfMedication').then(m => ({ default: m.SubstancesSelfMedication }))),
};