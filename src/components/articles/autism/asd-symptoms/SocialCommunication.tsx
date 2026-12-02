import { ImageWithFallback } from '../../../../components/figma/ImageWithFallback';
import {
  MessageSquare,
  Share2,
  HeartHandshake,
  UserPlus,
  MessagesSquare,
  Users,
  Sparkles,
  Compass,
} from 'lucide-react';

interface SocialCommunicationProps {
  setCurrentArticle?: (article: string) => void;
}

export function SocialCommunication({ setCurrentArticle }: SocialCommunicationProps) {
  return (
    <article className="space-y-8 text-[#0c264d] font-spartan max-w-full w-full min-w-0 animate-in fade-in duration-300">
      {/* SECTION 1: INTRO (NAVY CARD + CENTERED w-96 LOOPING MP4/WEBP VIDEO) */}
      <div className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Social Communication &amp; Interaction
        </h2>

        <div className="mx-auto w-96 max-w-full mb-6">
          <video
            poster="/images/autism/autism-symptoms-SCtab-social-video.webp"
            className="w-full h-auto rounded-lg shadow-sm border border-[#0c264d]"
            autoPlay
            loop
            muted
            playsInline
            aria-label="Three people sitting on a bench interacting"
          >
            <source
              src="/images/autism/autism-symptoms-SCtab-social-video.mp4"
              type="video/mp4"
            />
            <ImageWithFallback
              src="/images/autism/autism-symptoms-SCtab-social-video.webp"
              alt="Three people sitting on a bench interacting"
              className="block mx-auto w-96 max-w-full h-auto rounded-lg shadow-sm border border-[#0c264d]"
            />
          </video>
        </div>

        <p className="text-sm text-slate-700 leading-relaxed text-center max-w-3xl mx-auto">
          Autistic individuals experience distinct, lifelong patterns across social-emotional reciprocity, nonverbal communication, and developing and maintaining relationships. Present from early childhood, these differences shape how autistic people connect, share meaning, and navigate social environments across everyday contexts.
        </p>
      </div>

      {/* SECTION 2: SOCIAL-EMOTIONAL RECIPROCITY (YELLOW CARD + INVERTED NAVY/GOLD ROUNDED-SQUARE FEATURE CARDS) */}
      <div className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm">
        <h2 className="text-[#0c264d] font-bold mb-4 text-2xl text-center">
          Social-Emotional Reciprocity
        </h2>

        <p className="text-sm text-slate-700 leading-relaxed mb-8 text-center max-w-3xl mx-auto">
          Social-emotional reciprocity refers to the natural back-and-forth flow of social exchange. Autistic people often communicate with directness, depth, and authenticity, which can create friction with unspoken neurotypical pacing:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-5xl mx-auto">
          {/* 1. Standard Navy/Gold Badge */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="w-12 h-12 rounded-lg bg-[#0c264d] text-[#ffd166] flex items-center justify-center shrink-0 shadow-sm">
              <MessageSquare className="w-6 h-6" />
            </div>
            <div className="pr-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-1">Conversation Flow</h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                Different rhythms around conversational turn-taking, timing pauses, or moving past small talk toward detailed, meaningful topics.
              </p>
            </div>
          </div>

          {/* 2. Inverted Gold/Navy Twin Badge */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
            <div className="w-12 h-12 rounded-lg bg-[#ffd166] text-[#0c264d] flex items-center justify-center shrink-0 shadow-sm border border-[#0c264d]/20">
              <Share2 className="w-6 h-6" />
            </div>
            <div className="pr-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-1">Sharing Interests</h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                Sharing enthusiasm, ideas, or achievements through passionate deep-dives or quiet parallel presence rather than conventional chit-chat.
              </p>
            </div>
          </div>

          {/* 3. Inverted Gold/Navy Twin Badge */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
            <div className="w-12 h-12 rounded-lg bg-[#ffd166] text-[#0c264d] flex items-center justify-center shrink-0 shadow-sm border border-[#0c264d]/20">
              <HeartHandshake className="w-6 h-6" />
            </div>
            <div className="pr-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-1">Emotional Expression</h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                Distinct ways of signaling internal emotions and interpreting unspoken emotional cues—often pairing deep empathy with subtle outward expressions.
              </p>
            </div>
          </div>

          {/* 4. Standard Navy/Gold Badge */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="w-12 h-12 rounded-lg bg-[#0c264d] text-[#ffd166] flex items-center justify-center shrink-0 shadow-sm">
              <UserPlus className="w-6 h-6" />
            </div>
            <div className="pr-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-1">Social Initiation</h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                Less frequent initiation of unplanned neurotypical social interactions, often preferring solo recharge time or structured, interest-based activities.
              </p>
            </div>
          </div>

          {/* 5. Standard Navy/Gold Badge (Full Width) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden md:col-span-2">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="w-12 h-12 rounded-lg bg-[#0c264d] text-[#ffd166] flex items-center justify-center shrink-0 shadow-sm">
              <MessagesSquare className="w-6 h-6" />
            </div>
            <div className="pr-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-1">Response to Social Approaches</h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                Unique responses when others initiate interaction—such as needing extra processing time, remaining absorbed in deep focus when one&rsquo;s name is called, or answering literally and candidly.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* SECTION 3: NONVERBAL COMMUNICATION (NAVY CARD + CENTERED w-96 GRAPHIC + ICON-FREE 3D ACCENT BORDERS) */}
      <div className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Nonverbal Communication Differences
        </h2>

        <ImageWithFallback
          src="/images/autism/autism-symptoms-SCtab-2facingfaces.webp"
          alt="Two faces facing each other representing social communication"
          className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#0c264d] bg-white"
        />

        <p className="text-sm text-slate-700 leading-relaxed mb-8 text-center max-w-3xl mx-auto">
          Nonverbal communication includes all the unspoken aspects of interaction—body language, facial expressions, eye contact, vocal tone, and gestures:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-5xl mx-auto">
          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="pl-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-1 border-b border-gray-100 pb-1">
                Eye Contact Differences
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                Reduced, fleeting, or atypical eye contact; for many autistic people, sustained eye contact feels intensely overstimulating and makes listening harder rather than easier.
              </p>
            </div>
          </div>

          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
            <div className="pl-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-1 border-b border-gray-100 pb-1">
                Facial Expression
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                A calmer, neutral resting expression or expressive patterns that do not always mirror neurotypical expectations of how internal emotions look.
              </p>
            </div>
          </div>

          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
            <div className="pl-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-1 border-b border-gray-100 pb-1">
                Body Language
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                Distinct grounding postures, personal-space preferences, and relying more on clear spoken or written language than implicit body-language cues.
              </p>
            </div>
          </div>

          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="pl-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-1 border-b border-gray-100 pb-1">
                Gesture Use
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                Reduced pointing, showing, or conventional communicative gestures—especially during early childhood—alongside unique expressive movements.
              </p>
            </div>
          </div>

          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden md:col-span-2">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="pl-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-1 border-b border-gray-100 pb-1">
                Verbal &amp; Nonverbal Integration
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                Spoken words, facial expression, and vocal tone may not align in standard neurotypical ways—making clear, literal communication far more reliable than guessing intent from tone alone.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* SECTION 4: DEVELOPING & MAINTAINING RELATIONSHIPS (YELLOW CARD + INVERTED NAVY/GOLD DOUBLE RINGS — ZERO PINK) */}
      <div className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm">
        <h2 className="text-[#0c264d] font-bold mb-4 text-2xl text-center">
          Developing &amp; Maintaining Relationships
        </h2>

        <p className="text-sm text-slate-700 leading-relaxed mb-8 text-center max-w-3xl mx-auto">
          Autistic people value genuine connection just as deeply as anyone else, though navigating unwritten social rules and shifting expectations across environments varies widely across the spectrum:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 max-w-5xl mx-auto mb-6">
          {/* 1. Standard Navy/Gold Double Ring */}
          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 flex flex-col items-center text-center">
            <div className="w-12 h-12 rounded-full bg-[#0c264d] text-[#ffd166] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166] mb-3">
              <Users className="w-6 h-6" />
            </div>
            <h3 className="text-[#0c264d] font-bold text-sm mb-1">Friendship Formation</h3>
            <p className="text-xs text-slate-700 leading-relaxed">
              Navigating unwritten neurotypical friendship rules or approaching unfamiliar peers can feel opaque, whereas shared-interest spaces and fellow neurodivergent peers often spark loyal, authentic bonds.
            </p>
          </div>

          {/* 2. Inverted Gold/Navy Double Ring */}
          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 flex flex-col items-center text-center">
            <div className="w-12 h-12 rounded-full bg-[#ffd166] text-[#0c264d] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0c264d] mb-3">
              <Sparkles className="w-6 h-6" />
            </div>
            <h3 className="text-[#0c264d] font-bold text-sm mb-1">Social Imagination</h3>
            <p className="text-xs text-slate-700 leading-relaxed">
              During childhood, imaginative engagement often centers on rich solo world-building, sorting, or parallel creative play rather than open-ended group pretend scripts.
            </p>
          </div>

          {/* 3. Standard Navy/Gold Double Ring */}
          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 flex flex-col items-center text-center">
            <div className="w-12 h-12 rounded-full bg-[#0c264d] text-[#ffd166] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166] mb-3">
              <Compass className="w-6 h-6" />
            </div>
            <h3 className="text-[#0c264d] font-bold text-sm mb-1">Adjusting Across Contexts</h3>
            <p className="text-xs text-slate-700 leading-relaxed">
              Seamlessly shifting communication styles between school, home, formal settings, and casual environments takes heavy cognitive effort and can lead to social fatigue.
            </p>
          </div>
        </div>

        {/* Double Empathy Problem Callout */}
        <div className="bg-white border-l-4 border-[#0c264d] p-5 rounded-xl shadow-sm max-w-5xl mx-auto">
          <p className="text-sm text-slate-700 leading-relaxed">
            <strong className="text-[#0c264d]">The Double Empathy Problem:</strong> Research by autistic sociologist Dr. Damian Milton highlights that cross-neurotype communication breakdowns are mutual—non-autistic people often misread autistic communication cues just as frequently as autistic people misread neurotypical cues.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup>
          </p>
        </div>
      </div>

      {/* BOTTOM BACK BUTTON */}
      <div className="mt-8 mb-12 flex justify-end w-full clear-both">
        <button
          onClick={() => setCurrentArticle?.('autism')}
          className="bg-[#ffd166] hover:bg-[#0c264d] text-[#0c264d] hover:text-white font-normal py-3 px-6 rounded-lg transition-colors duration-200 flex items-center gap-2 whitespace-nowrap shrink-0 shadow-sm"
        >
          <span className="text-xl">←</span>
          Back to All About Autism
        </button>
      </div>

      {/* ===== REFERENCES SECTION ===== */}
      <div className="clear-both mt-16 font-spartan">
        <h3 className="font-bold mb-5 text-xl text-[#0c264d]">References</h3>

        {/* CITED STUDIES: GREEN */}
        <div className="mb-6">
          <h4 className="text-sm uppercase tracking-wider text-[#10b981] font-bold mb-3 border-b border-[#10b981] border-opacity-20 pb-1">
            Cited Studies &amp; Statistics
          </h4>
          <div className="text-xs space-y-3 text-slate-600 leading-relaxed" style={{ textIndent: 0 }}>
            <p>1. Milton, D. E. M. (2012). On the ontological status of autism: The &lsquo;double empathy problem.&rsquo; <i>Disability &amp; Society</i>.</p>
          </div>
        </div>

        {/* BACKGROUND SOURCES: CYAN */}
        <div>
          <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
            Background Sources
          </h4>
          <ul className="list-none text-xs space-y-3 text-slate-600 leading-relaxed p-0 m-0" style={{ textIndent: 0 }}>
            <li>American Psychiatric Association. (2022). <i>Diagnostic and statistical manual of mental disorders</i> (5th ed., text rev.). American Psychiatric Publishing.</li>
            <li>Chevallier, C., et al. (2012). The social motivation theory of autism. <i>Trends in Cognitive Sciences</i>.</li>
            <li>Scheeren, A. M., et al. (2012). Social interaction style of children and adolescents with high-functioning autism spectrum disorder. <i>Journal of Autism and Developmental Disorders</i>.</li>
          </ul>
        </div>
      </div>
    </article>
  );
}