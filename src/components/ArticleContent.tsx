import {
  Component,
  lazy,
  Suspense,
  useState,
  useEffect,
  type ErrorInfo,
  type ReactNode,
} from 'react';
import { Helmet } from 'react-helmet-async';

// 1. Import from the articles/routes folder
import { RouteMap } from './articles/routes/routeTypes';
import { coreNeurodevelopmentalRoutes } from './articles/routes/coreNeurodevelopmentalRoutes';
import { learningDifferencesRoutes } from './articles/routes/learningDifferencesRoutes';
import { processingSensoryRoutes } from './articles/routes/processingSensoryRoutes';
import { movementMotorRoutes } from './articles/routes/movementMotorRoutes';
import { mentalHealthRoutes } from './articles/routes/mentalHealthRoutes';
import { geneticEnvironmentalRoutes } from './articles/routes/geneticEnvironmentalRoutes';
import { acquiredNeurodivergenceRoutes } from './articles/routes/acquiredNeurodivergenceRoutes';

// IMPORT THE HIDDEN BOARD PAGE
import { BoardOfDirectors } from './articles/BoardOfDirectors';

// STANDALONE LAZY IMPORT FOR SEARCH (accepts search props beyond ArticleProps)
const SearchResults = lazy(() =>
  import('./SearchResults').then((m) => ({ default: m.SearchResults }))
);

// --- CHUNK-ERROR AUTO-RECOVERY HELPERS ---
const CHUNK_RELOAD_KEY = 'brainopedia_last_chunk_reload';

function isChunkLoadError(error: Error): boolean {
  const message = error.message || '';
  return (
    error.name === 'ChunkLoadError' ||
    message.includes('Failed to fetch dynamically imported module') ||
    message.includes('Importing a module script failed') ||
    message.includes('error loading dynamically imported module') ||
    message.includes('Loading chunk')
  );
}

interface ArticleErrorBoundaryProps {
  children: ReactNode;
  setCurrentArticle?: (article: string) => void;
}

interface ArticleErrorBoundaryState {
  hasError: boolean;
  isChunkError: boolean;
}

class ArticleErrorBoundary extends Component<
  ArticleErrorBoundaryProps,
  ArticleErrorBoundaryState
> {
  state: ArticleErrorBoundaryState = {
    hasError: false,
    isChunkError: false,
  };

  static getDerivedStateFromError(error: Error): ArticleErrorBoundaryState {
    return {
      hasError: true,
      isChunkError: isChunkLoadError(error),
    };
  }

  componentDidCatch(error: Error, _errorInfo: ErrorInfo) {
    if (isChunkLoadError(error)) {
      try {
        const lastReload = Number(sessionStorage.getItem(CHUNK_RELOAD_KEY) || '0');
        const now = Date.now();
        // Auto-reload once if a fresh deploy invalidated an older lazy chunk
        if (now - lastReload > 15000) {
          sessionStorage.setItem(CHUNK_RELOAD_KEY, String(now));
          window.location.reload();
        }
      } catch {
        // Fallback UI handles manual reload if sessionStorage is unavailable
      }
    }
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="bg-[#0c264d]/10 rounded-xl shadow-sm border-2 border-[#0c264d] p-8 text-center font-spartan">
          <h2 className="text-[#0c264d] font-bold text-2xl mb-3">
            {this.state.isChunkError
              ? 'This Page Was Recently Updated'
              : 'Unable to Display This Article'}
          </h2>
          <p className="text-sm text-slate-700 leading-relaxed max-w-xl mx-auto mb-6">
            {this.state.isChunkError
              ? 'A newer version of this Brainopedia page is available. Reload the page to fetch the latest update.'
              : 'Something interrupted this page from loading. Try reloading or returning to the home page.'}
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="bg-[#0c264d] hover:bg-[#0A9DC4] text-white font-normal py-3 px-6 rounded-lg transition-colors duration-200 whitespace-nowrap shadow-sm text-sm"
            >
              Reload Page
            </button>
            <button
              type="button"
              onClick={() => this.props.setCurrentArticle?.('home')}
              className="bg-[#ffd166] hover:bg-[#0c264d] text-[#0c264d] hover:text-white font-normal py-3 px-6 rounded-lg transition-colors duration-200 flex items-center gap-2 whitespace-nowrap shadow-sm text-sm"
            >
              <span className="text-xl">←</span>
              Back to Home
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

// --- THE SEO MASTER DICTIONARY ---
const seoMap: Record<string, { title: string; description: string; noindex?: boolean }> = {
  // Core Site Pages
  'home': {
    title: 'Brainopedia | The Neurodivergence Encyclopedia',
    description: 'Explore Brainopedia, the definitive digital encyclopedia for neurodevelopmental conditions, learning differences, and cognitive profiles.',
  },
  'about': {
    title: 'About Brainopedia | Our Mission',
    description: 'Learn about Brainopedia\'s mission to provide comprehensive, neurodivergent-affirming resources and education for individuals, families, and professionals.',
  },
  'donate': {
    title: 'Support Brainopedia | Donate Today',
    description: 'Help support Brainopedia\'s mission to provide free, accessible, and affirming education about neurodivergence and cognitive profiles by making a donation.',
  },
  'blog': {
    title: 'Brainopedia Blog | Neurodiversity Updates',
    description: 'Stay informed with the latest research, insights, and stories from the neurodiversity community on the official Brainopedia blog.',
  },
  'privacy': {
    title: 'Privacy Policy | Brainopedia',
    description: 'Read Brainopedia\'s privacy policy to learn how we protect visitor privacy and handle data responsibly.',
  },
  'terms': {
    title: 'Terms of Use & Medical Disclaimer | Brainopedia',
    description: 'Review Brainopedia\'s Terms of Use, educational usage guidelines, and medical disclaimer.',
  },
  'contact': {
    title: 'Contact Us | Brainopedia',
    description: 'Get in touch with Brainopedia and Neurodiverse Endeavors for general inquiries, editorial feedback, or partnership opportunities.',
  },
  'search': {
    title: 'Search the Encyclopedia | Brainopedia',
    description: 'Search Brainopedia across neurodevelopmental conditions, learning differences, sensory profiles, and mental health crossovers.',
    noindex: true,
  },

  // Volume I: Core Neurodevelopmental
  'adhd': {
    title: 'ADHD (Attention-Deficit/Hyperactivity) | Brainopedia',
    description: 'Discover the symptoms, causes, and neurodivergent-affirming management strategies for ADHD, including impacts on executive function and emotional regulation.',
  },
  'autism': {
    title: 'Autism Spectrum (ASD) | Brainopedia',
    description: 'Explore the characteristics, sensory processing differences, and neurobiology of Autism Spectrum Disorder from a neurodivergent-affirming perspective.',
  },

  // Volume II: Learning Differences & Profiles
  'dyslexia': {
    title: 'Dyslexia | Brainopedia',
    description: 'Learn about Dyslexia, a neurological learning difference affecting reading and language processing, along with effective support and management strategies.',
  },
  'dyscalculia': {
    title: 'Dyscalculia | Brainopedia',
    description: 'Understand Dyscalculia, a specific learning difference affecting mathematical processing and number sense, including diagnostic tools and accommodations.',
  },
  'dysgraphia': {
    title: 'Dysgraphia | Brainopedia',
    description: 'Explore Dysgraphia, a neurological condition impacting written expression and fine motor skills, along with supportive strategies for school and work.',
  },
  'nvld': {
    title: 'Non-Verbal Learning Disability (NVLD) | Brainopedia',
    description: 'Discover the symptoms and characteristics of Non-Verbal Learning Disability (NVLD), a unique cognitive profile affecting spatial and social processing.',
  },
  'dld': {
    title: 'Developmental Language Disorder (DLD) | Brainopedia',
    description: 'Learn about Developmental Language Disorder (DLD), a neurodevelopmental condition affecting how individuals understand and use spoken language.',
  },
  'hyperlexia': {
    title: 'Hyperlexia | Brainopedia',
    description: 'Understand Hyperlexia, a unique cognitive profile characterized by an intense early fascination with letters, numbers, and advanced reading abilities.',
  },
  'giftedness': {
    title: 'Giftedness & Cognitive Profiles | Brainopedia',
    description: 'Explore the asynchronous development, emotional intensities, and cognitive characteristics associated with giftedness and exceptional intellectual ability.',
  },
  'twice-exceptional': {
    title: 'Twice-Exceptional (2e) | Brainopedia',
    description: 'Discover the unique intersection of giftedness and neurodivergence, known as Twice-Exceptional (2e), including tailored support and educational strategies.',
  },

  // Volume III: Processing & Sensory
  'apd': {
    title: 'Auditory Processing Disorder (APD) | Brainopedia',
    description: 'Learn how Auditory Processing Disorder (APD) affects how the brain interprets sound, along with environmental accommodations and management strategies.',
  },
  'visual-processing': {
    title: 'Visual Processing Disorder | Brainopedia',
    description: 'Understand Visual Processing Disorder, a condition affecting how the brain interprets visual information, and discover effective support strategies.',
  },
  'spd': {
    title: 'Sensory Processing Disorder (SPD) | Brainopedia',
    description: 'Explore Sensory Processing Disorder (SPD) and learn how differences in interpreting sensory input can impact daily life, regulation, and behavior.',
  },
  'misophonia': {
    title: 'Misophonia | Brainopedia',
    description: 'Discover the neurological roots of Misophonia, a condition characterized by intense emotional and physiological reactions to specific trigger sounds.',
  },
  'synesthesia': {
    title: 'Synesthesia | Brainopedia',
    description: 'Learn about Synesthesia, a lifelong neurological phenomenon where stimulation of one sensory pathway leads to automatic experiences in a second pathway.',
  },

  // Volume IV: Movement & Motor
  'dyspraxia': {
    title: 'Dyspraxia (DCD) | Brainopedia',
    description: 'Explore the symptoms, causes, and supportive management strategies for Dyspraxia and Developmental Coordination Disorder (DCD).',
  },
  'tourette': {
    title: 'Tourette Syndrome | Brainopedia',
    description: 'Understand Tourette Syndrome, a neurological condition characterized by involuntary motor and vocal tics, along with affirming support strategies.',
  },

  // Volume V: Genetic or Environmental
  'downsyndrome': {
    title: 'Down Syndrome | Brainopedia',
    description: 'Discover the genetic origins, developmental characteristics, and supportive care strategies for individuals living with Down Syndrome.',
  },
  'intellectual-disability': {
    title: 'Intellectual Disability | Brainopedia',
    description: 'Understand Intellectual Disability (ID), exploring cognitive development, adaptive functioning, and strategies for promoting independence and quality of life.',
  },
  'fasd': {
    title: 'Fetal Alcohol Spectrum Disorder (FASD) | Brainopedia',
    description: 'Learn about the neurodevelopmental impacts of Fetal Alcohol Spectrum Disorder (FASD), including cognitive characteristics and essential support systems.',
  },
  'epilepsy': {
    title: 'Epilepsy & Seizure Disorders | Brainopedia',
    description: 'Explore the neurological origins of Epilepsy, different types of seizures, and modern approaches to treatment and daily management.',
  },
  'pandas': {
    title: 'PANDAS & PANS | Brainopedia',
    description: 'Discover the characteristics of PANDAS and PANS, autoimmune conditions triggered by infections that cause sudden-onset neuropsychiatric symptoms.',
  },

  // Volume VI: Mental Health Crossovers
  'anxiety-stress': {
    title: 'Anxiety & Stress Crossovers | Brainopedia',
    description: 'Explore the intersection of neurodivergence and anxiety disorders, including Generalized Anxiety, Social Anxiety, and specific phobias.',
  },
  'mood-emotions': {
    title: 'Mood & Emotions | Brainopedia',
    description: 'Understand how neurodivergent profiles intersect with mood disorders and emotional regulation, including Depression, RSD, and Bipolar Disorder.',
  },
  'trauma-burnout': {
    title: 'Trauma & Burnout | Brainopedia',
    description: 'Learn about Neurodivergent Burnout, Complex PTSD (C-PTSD), and the systemic trauma often experienced by neurodivergent individuals navigating a neurotypical world.',
  },
  'compulsions-coping': {
    title: 'Compulsions & Coping | Brainopedia',
    description: 'Discover how OCD, body-focused repetitive behaviors (BFRBs), and restrictive sensory eating patterns (ARFID) commonly co-occur with neurodivergence.',
  },
  'substances-self-medication': {
    title: 'Substances & Self-Medication | Brainopedia',
    description: 'Explore how sensory overload, social masking, executive friction, and burnout intersect with substance use, along with neurodiversity-affirming recovery supports.',
  },

  // Custom Deep Dives & Tools
  'rsd-deep-dive': {
    title: 'Rejection Sensitive Dysphoria (RSD) | Brainopedia',
    description: 'Take a deep dive into Rejection Sensitive Dysphoria (RSD), exploring its connection to ADHD, emotional regulation, and effective coping strategies.',
  },
  'autism-speech-pathways': {
    title: 'Autism Speech Pathways, Motor Planning & Social AAC | Brainopedia',
    description: 'Explore Gestalt Language Processing, echolalia, scripting, vocal tics vs. stimming, Childhood Apraxia of Speech (CAS) and motor-speech barriers, and social AAC across the autism spectrum.',
  },
  'autism-aac-social': {
    title: 'Using AAC for Social Communication | Brainopedia',
    description: 'Step-by-step neurodiversity-affirming guide to introducing and using AAC devices for social connection, special interests, gestalt scripts, and low-pressure conversation across the autism spectrum.',
  },
  'autism-neuromodulation': {
    title: 'Neuromodulation & Emerging Supports for Autism | Brainopedia',
    description: 'Explore investigational neurotechnology, including rTMS, tDCS, vagus nerve stimulation, and median nerve research for autonomic and sensory regulation in autism.',
  },
  'autism-gut-symptoms': {
    title: 'Autism & Gut Symptoms | Brainopedia',
    description: 'Recognize common digestive patterns in autism, hidden nonverbal pain clues, interoception and sensory bathroom barriers, medical red flags, and 7-day doctor visit tracking.',
  },
  'autism-safety-childhood': {
    title: 'Childhood Safety & Protection for Autism | Brainopedia',
    description: 'Practical childhood autism safety guide covering wandering and water safety, layered home locks, pica, fire drills, abduction prevention, and bodily autonomy.',
  },
  'autism-safety-adolescence': {
    title: 'Adolescent Autism Safety & Risk Navigation | Brainopedia',
    description: 'Guidance for autistic teens and families covering bullying, internet and social media safety, sexual health and consent, dating, driving prep, and traffic stops.',
  },
  'autism-safety-adulthood': {
    title: 'Adult Autism Safety & Independent Living | Brainopedia',
    description: 'Actionable safety guide for autistic adults covering healthy relationships, workplace accommodations, medication management, independent home safety, scams, and supported decision-making.',
  },
  'autism-safety-wandering': {
    title: 'Autism Wandering Safety: Tracking Tech & Home Prevention | Brainopedia',
    description: 'Compare police radio-frequency programs (Project Lifesaver), special-needs GPS trackers, kids smartwatches, Apple Find My and AirTags, home alarms, and funding options.',
  },

  'biomedical-pathways': {
    title: 'Biological Pathways & OTC Support | Brainopedia',
    description: 'Explore cellular mechanisms, 2025–2026 clinical trial updates, formulation differences, and pharmacological safety boundaries for targeted over-the-counter supports in neurodivergence.',
  },
  'symptom-wheel-demo': {
    title: 'Interactive Symptom Wheel | Brainopedia',
    description: 'Visualize complex neurodivergent traits and intersecting cognitive profiles with the interactive Brainopedia Symptom Wheel tool.',
  },
  'project-standards': {
    title: 'Project Standards & Guidelines | Brainopedia',
    description: 'Review the technical and editorial guidelines used to build and maintain the Brainopedia digital encyclopedia.',
  },

  // HIDDEN ROUTES (Not indexed by Google)
  'board-verification': {
    title: 'Board of Directors | Neurodiverse Endeavors',
    description: 'Official Board of Directors for Neurodiverse Endeavors 501(c)(3).',
    noindex: true,
  },
};

// --- THE DELAYED LOADER ---
const DelayedFallback = () => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShow(true), 250);
    return () => clearTimeout(timer);
  }, []);

  if (!show) return <div className="min-h-[60vh]" />;

  return (
    <div className="flex justify-center items-center min-h-[60vh]">
      <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-[#0c264d]"></div>
      <span className="ml-3 text-[#0c264d] font-spartan font-normal">Loading volume...</span>
    </div>
  );
};

// 2. The Master Map (Standard ArticleProps routes)
const articleMap: RouteMap = {
  ...coreNeurodevelopmentalRoutes,
  ...learningDifferencesRoutes,
  ...processingSensoryRoutes,
  ...movementMotorRoutes,
  ...mentalHealthRoutes,
  ...geneticEnvironmentalRoutes,
  ...acquiredNeurodivergenceRoutes,

  'home': lazy(() => import('./articles/Home').then((m) => ({ default: m.Home }))),
  'symptom-wheel-demo': lazy(() => import('./SymptomWheelDemo').then((m) => ({ default: m.SymptomWheelDemo }))),
  'project-standards': lazy(() => import('./articles/ProjectStandards').then((m) => ({ default: m.ProjectStandards }))),
  'about': lazy(() => import('./articles/ArticleAbout').then((m) => ({ default: m.ArticleAbout }))),
  'donate': lazy(() => import('./articles/ArticleDonate').then((m) => ({ default: m.ArticleDonate }))),
  'blog': lazy(() => import('./articles/ArticleBlog').then((m) => ({ default: m.ArticleBlog }))),
  'privacy': lazy(() => import('./articles/PrivacyPolicy').then((m) => ({ default: m.PrivacyPolicy }))),
  'terms': lazy(() => import('./articles/TermsOfUse').then((m) => ({ default: m.TermsOfUse }))),
  'contact': lazy(() => import('./articles/Contact').then((m) => ({ default: m.Contact }))),
  'rsd-deep-dive': lazy(() => import('./articles/adhd/ADHDSymptomsTabRSD').then((m) => ({ default: m.ADHDSymptomsTabRSD }))),
  'biomedical-pathways': lazy(() => import('./articles/autism/asd-support/BiomedicalPathways').then((m) => ({ default: m.BiomedicalPathways }))),

  // MAP THE HIDDEN BOARD PAGE HERE
  'board-verification': BoardOfDirectors,
};

interface ArticleContentProps {
  articleId: string;
  setCurrentArticle?: (article: string) => void;
  searchQuery?: string;
  setSearchQuery?: (query: string) => void;
  onSelectResult?: (articleId: string, tab?: string) => void;
}

export function ArticleContent({
  articleId,
  setCurrentArticle,
  searchQuery,
  setSearchQuery,
  onSelectResult,
}: ArticleContentProps) {
  const isSearchPage = articleId === 'search';
  const SelectedComponent = isSearchPage ? undefined : articleMap[articleId];

  const seoData = seoMap[articleId] || {
    title: 'Brainopedia | The Neurodivergence Encyclopedia',
    description: 'Explore Brainopedia, the definitive digital encyclopedia for neurodevelopmental conditions, learning differences, and cognitive profiles.',
  };

  // IF THE LINK IS BROKEN OR MISSING
  if (!isSearchPage && !SelectedComponent) {
    return (
      <div className="bg-[#0c264d]/10 rounded-xl shadow-sm border-2 border-[#0c264d] p-8 text-center font-spartan">
        <h2 className="text-[#0c264d] font-bold text-2xl mb-4">Link Error (Developer Debug)</h2>
        <p className="text-sm text-slate-700 mb-2">
          A button just tried to load the article ID:{' '}
          <strong className="bg-white px-2 py-1 rounded text-[#0c264d] border border-[#0c264d]">
            &ldquo;{articleId}&rdquo;
          </strong>
        </p>
        <p className="text-sm text-slate-700 mb-6">
          However, that exact ID does not exist in your <code>articleMap</code>. Check your subgroup routing files to make sure it was added.
        </p>
        <div className="flex justify-center">
          <button
            type="button"
            onClick={() => setCurrentArticle?.('home')}
            className="bg-[#ffd166] hover:bg-[#0c264d] text-[#0c264d] hover:text-white font-normal py-3 px-6 rounded-lg transition-colors duration-200 flex items-center gap-2 whitespace-nowrap shadow-sm text-sm"
          >
            <span className="text-xl">←</span>
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  // IF THE LINK IS GOOD
  return (
    <>
      <Helmet>
        <title>{seoData.title}</title>
        <meta name="description" content={seoData.description} />
        {seoData.noindex && <meta name="robots" content="noindex, nofollow" />}
      </Helmet>

      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8 min-h-[70vh] transition-all duration-150">
        <ArticleErrorBoundary key={articleId} setCurrentArticle={setCurrentArticle}>
          <Suspense fallback={<DelayedFallback />}>
            {isSearchPage ? (
              <SearchResults
                searchQuery={searchQuery || ''}
                setSearchQuery={setSearchQuery || (() => {})}
                setCurrentArticle={setCurrentArticle}
                onSelectResult={onSelectResult || ((id) => setCurrentArticle?.(id))}
              />
            ) : (
              SelectedComponent && <SelectedComponent setCurrentArticle={setCurrentArticle} />
            )}
          </Suspense>
        </ArticleErrorBoundary>
      </div>
    </>
  );
}