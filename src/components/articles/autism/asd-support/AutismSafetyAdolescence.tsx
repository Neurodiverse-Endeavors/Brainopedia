import {
  Shield,
  Eye,
  FileText,
  Users,
  HeartHandshake,
  CheckCircle2,
  Scale,
  MessageSquare,
  Car,
  AlertCircle,
  Headphones,
  Compass,
} from 'lucide-react';
import { ImageWithFallback } from '../../../figma/ImageWithFallback';

interface AutismSafetyAdolescenceProps {
  setCurrentArticle?: (article: string) => void;
}

const bullyingCards = [
  {
    title: 'Spot Subtle Manipulation & "Fake Friends"',
    body: 'Adolescent bullying is not always overt shoving or name-calling. Autistic teens are often targeted through "pretend friendship"—being dared to break school rules for laughs, secretly filmed during sensory distress, excluded from group chats, or pressured to hand over money, snacks, or homework to stay included.',
    inverted: false,
    Icon: Eye,
  },
  {
    title: 'Give Concrete Scripts for High-Pressure Moments',
    body: 'Vague advice like "just ignore them" or "stand up for yourself" rarely works in fast hallway moments. Practice short, neutral exit lines ahead of time ("Not interested," "I’m heading to class," or walking directly toward a staff member or library) so a teen does not have to invent a comeback under stress.',
    inverted: true,
    Icon: MessageSquare,
  },
  {
    title: 'Document Patterns & Use School Protections',
    body: 'Keep a simple dated log of incidents, locations, witnesses, and screenshots of texts or group-chat messages. Put bullying reports to school administrators in writing, and ask to add concrete safety supports—such as supervised passing periods, preferred seating, or a quiet lunch space—directly into an IEP or 504 plan.',
    inverted: true,
    Icon: FileText,
  },
  {
    title: 'Protect Self-Worth & Real Peer Connection',
    body: 'Chronic peer rejection can quietly fuel anxiety, school avoidance, or heavy masking. Pair school advocacy with low-pressure interest-based spaces—such as robotics, art, theater tech, tabletop gaming, or neurodivergent youth groups—where shared passions make genuine friendships far easier to build.',
    inverted: false,
    Icon: Users,
  },
];

const digitalSafetyRows = [
  {
    name: 'Protect Personal Details Across Apps & Games',
    tag: 'Privacy Basics',
    subtitle: 'Location Tags, School Logos & Reusable Usernames',
    stripe: 'bg-[#0A9DC4]',
    tagClass: 'bg-[#0A9DC4] text-white',
    body: 'Review privacy settings together rather than secretly. Keep profiles private, disable location sharing on photos and maps, avoid posting school shirts, street signs, or daily schedules, and use separate usernames across gaming, Discord, and social apps so strangers cannot link accounts together.',
  },
  {
    name: 'Recognize Online Grooming & Manipulation Scripts',
    tag: 'Red Flags',
    subtitle: 'Love-Bombing, Secrecy & Moving to Private Chats',
    stripe: 'bg-[#ffd166]',
    tagClass: 'bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25',
    body: 'Predators and scammers frequently target literal thinkers who crave belonging. Teach concrete warning behaviors: an online acquaintance who gives excessive flattery fast, asks to move from a public game server to private DMs, offers in-game currency or gifts in exchange for photos, pushes secrecy ("your parents wouldn’t understand"), or uses guilt when told "no."',
  },
  {
    name: 'Sextortion, AI Deepfakes & Photo Boundaries',
    tag: 'Digital Boundaries',
    subtitle: 'Why One Pause Prevents Escalating Threats',
    stripe: 'bg-[#0A9DC4]',
    tagClass: 'bg-[#0A9DC4] text-white',
    body: 'Explain directly—without shame—that any private image shared online can be saved, forwarded, or used for blackmail ("sextortion"), even if an app promises disappearing messages. If someone ever threatens to share a photo or demands money, stop replying immediately, never pay, save screenshots, block the account, and bring in a trusted adult right away (tools like Take It Down can help remove minor imagery).',
  },
  {
    name: 'The "No-Punishment Check-In" Agreement',
    tag: 'Family Rule',
    subtitle: 'Keeping Communication Open Without Blanket Bans',
    stripe: 'bg-[#ffd166]',
    tagClass: 'bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25',
    body: 'Because online spaces are often meaningful social lifelines for autistic teens, fear of losing phone or gaming access is the top reason youth hide scary messages. Agree upfront that bringing a weird, pushy, or uncomfortable message to a parent or trusted ally gets calm problem-solving—never automatic device confiscation.',
  },
];

const datingAndConsentCards = [
  {
    title: 'Direct, Plain-Language Sexual Health Education',
    body: 'Research shows autistic youth often miss informal peer conversations about bodies, puberty, and sex—leaving information gaps that raise vulnerability to exploitation. Clear, accurate, shame-free education covering anatomy, contraception, STI protection, and privacy rules equips teens to make safe, informed choices.',
    citation: '2',
    inverted: false,
    Icon: HeartHandshake,
  },
  {
    title: 'Enthusiastic Consent Is Clear, Ongoing & Reversible',
    body: 'Teach consent in concrete terms rather than vague hints: "yes" must be freely given without pressure, silence or freezing is not consent, agreeing to one activity does not mean agreeing to another, and anyone—including the autistic teen—can pause or say "stop" at any moment without owing an explanation.',
    inverted: true,
    Icon: CheckCircle2,
  },
  {
    title: 'Spotting Healthy vs. Controlling Dating Patterns',
    body: 'Walk through real examples side by side. Healthy partners respect sensory needs, pacing, hobbies, and friendships. Controlling red flags include monitoring phone passcodes, pressuring someone to cut off family or friends, mocking stimming or communication style, or saying "if you really loved me, you would."',
    inverted: true,
    Icon: Scale,
  },
  {
    title: 'Safe First-Date & Meet-Up Guardrails',
    body: 'When meeting someone new—especially someone met through school clubs or online—meet only in busy public places during daylight, arrange independent transportation home, tell a trusted friend or family member who you are meeting and where, and set up a quick check-in text code to call for an easy exit if anything feels off.',
    inverted: false,
    Icon: Shield,
  },
];

const policeEncounterCards = [
  {
    title: 'Why Autistic Traits Get Misread Under Stress',
    body: 'A national longitudinal study estimated that roughly 1 in 5 (about 20%) autistic youth have been stopped and questioned by police by age 21. Flashing lights, sirens, and rapid-fire commands can trigger sensory overload or shutdowns—making averted eye contact, stimming, delayed speech, flat tone, literal answers, or pulling away look like defiance or intoxication to an untrained officer.',
    citation: '4',
    stripe: 'bg-[#0A9DC4]',
    Icon: AlertCircle,
  },
  {
    title: 'Set Up a Visor Traffic-Stop Kit (or Blue Envelope)',
    body: 'Store registration, proof of insurance, and an optional laminated communication notice together in an overhead sun-visor sleeve (or a state Blue Envelope program where offered) so a teen never has to rummage through a dark glovebox or console. The card can read simply: "I am autistic. Flashing lights and stress may slow my speech or make eye contact hard. Please give one clear step at a time."',
    stripe: 'bg-[#ffd166]',
    Icon: Car,
  },
  {
    title: 'Rehearse the Traffic-Stop Sequence in a Parked Car',
    body: 'Practice calmly before a teen ever drives solo: turn on the hazard blinkers to signal you are pulling over safely, put the car in park, turn off music, lower the driver window partway, keep both hands visible on the steering wheel, and announce any movement aloud before reaching ("My registration and autism notice card are clipped to my visor—may I reach up to get them?").',
    stripe: 'bg-[#ffd166]',
    Icon: Compass,
  },
  {
    title: 'Walking, Transit & Public Encounters With Responders',
    body: 'Non-driving teens also encounter transit police, school resource officers, and paramedics. Practice removing or lowering headphones if safe, keeping hands out of pockets, stating "I am autistic and need a moment to process" or handing over a wallet ID/communication card, and knowing the right to calmly ask to call a parent or trusted support person.',
    stripe: 'bg-[#0A9DC4]',
    Icon: Headphones,
  },
];

export function AutismSafetyAdolescence({ setCurrentArticle }: AutismSafetyAdolescenceProps) {
  const handleBackToSafety = () => {
    if (typeof window !== 'undefined') {
      sessionStorage.setItem('asdSupportPendingTab', 'safety');
    }
    setCurrentArticle?.('autism-support-safety');
  };

  const handleOpenWanderingTech = () => {
    if (typeof window !== 'undefined') {
      sessionStorage.setItem('asdWanderingReturnSource', 'adolescence');
    }
    setCurrentArticle?.('autism-safety-wandering');
  };

  return (
    <article className="space-y-8 text-[#0c264d] font-spartan max-w-6xl mx-auto w-full min-w-0 animate-fadeIn">
      {/* ===== PAGE HEADER (H1 + SINGLE RESPONSIVE COMPACT BACK BUTTON ONLY) ===== */}
      <div className="pb-6 border-b-4 border-[#0c264d] mb-8 mt-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <h1 className="text-2xl lg:text-3xl font-normal text-[#0c264d] leading-tight min-w-0">
          Adolescent Safety &amp; Risk Navigation
        </h1>
        <button
          type="button"
          onClick={handleBackToSafety}
          className="bg-[#ffd166] hover:bg-[#0c264d] text-[#0c264d] hover:text-white font-normal py-2.5 px-4 rounded-lg transition-colors duration-200 flex items-center gap-1.5 whitespace-nowrap shrink-0 shadow-sm self-start md:self-center text-sm"
        >
          <span className="text-lg leading-none">←</span>
          Safety
        </button>
      </div>

      {/* ==========================================
          SECTION 1: BULLYING, PEER PRESSURE & SOCIAL MANIPULATION (Dark Cyan #0A9DC4 — Centered Double-Ring Circle Badges Over Info)
      ========================================== */}
      <section className="bg-[#0A9DC4]/15 border-2 border-[#0A9DC4] rounded-xl p-6 shadow-sm flow-root">
        <p className="text-xs uppercase tracking-wider text-[#0c264d] font-bold text-center mb-1">
          Prism Beam: Bullying
        </p>
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Bullying, Peer Pressure &amp; Social Manipulation
        </h2>

        <ImageWithFallback
          src="/images/autism/autism-support-safety-adolescence-bullying.webp"
          alt="Editorial illustration of an autistic teenager supported by trusted peers and clear personal boundary lines in a school setting"
          className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#0A9DC4]"
        />

        <p className="w-full text-sm text-slate-700 leading-relaxed text-left mb-6">
          During middle and high school, social hierarchies become unwritten and fast-moving. A meta-analysis found that roughly 44% of autistic youth experience school bullying—making direct, judgment-free coaching on social red flags and school documentation far more protective than telling a teen to simply blend in.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup>
        </p>

        {/* 4 Stacked-Icon Cards — Centered Smaller Double-Ring Circle Badges Over Info (Alternating Dark Cyan & Gold) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
          {bullyingCards.map((item) => {
            const IconComponent = item.Icon;
            return (
              <div
                key={item.title}
                className="flex flex-col p-6 pt-7 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden"
              >
                <div
                  className={`absolute top-0 left-0 right-0 h-1.5 ${
                    item.inverted ? 'bg-[#ffd166]' : 'bg-[#0A9DC4]'
                  }`}
                ></div>
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 mx-auto mb-3.5 ${
                    item.inverted
                      ? 'bg-[#ffd166] text-[#0c264d] ring-[#0A9DC4]'
                      : 'bg-[#0A9DC4] text-white ring-[#ffd166]'
                  }`}
                >
                  <IconComponent
                    className={`w-5 h-5 ${
                      item.inverted ? 'text-[#0c264d]' : 'text-white'
                    }`}
                    color={item.inverted ? '#0c264d' : '#ffffff'}
                    strokeWidth={2.25}
                  />
                </div>
                <h3 className="text-[#0c264d] font-bold text-base text-center mb-2">
                  {item.title}
                </h3>
                <p className="text-xs text-slate-700 leading-relaxed text-left">
                  {item.body}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* ==========================================
          SECTION 2: INTERNET, GAMING & SOCIAL MEDIA SAFETY (Gold #ffd166 — Icon-Free Split-Rail Dossier)
      ========================================== */}
      <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
        <p className="text-xs uppercase tracking-wider text-[#0c264d] font-bold text-center mb-1">
          Prism Beam: Internet &amp; Social Media
        </p>
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Internet, Gaming &amp; Social Media Safety
        </h2>

        <p className="w-full text-sm text-slate-700 leading-relaxed text-left mb-6">
          Online communities, interest forums, and multiplayer games often give autistic teens their first taste of genuine, stress-free connection. The goal is not cutting teens off from digital spaces—it is teaching concrete privacy habits and clear warning signs so they can stay safe online:
        </p>

        {/* Icon-Free Split-Rail Dossier (4 / 8 Layout — Zero Icons, Dots, or Diamonds) */}
        <div className="w-full space-y-4">
          {digitalSafetyRows.map((row) => (
            <div
              key={row.name}
              className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-gray-200"
            >
              <div className={`absolute left-0 top-0 bottom-0 w-1.5 ${row.stripe}`}></div>
              <div className="lg:col-span-4 min-w-0 bg-[#f4f4f4]/70 p-5 pl-6 flex flex-col justify-center gap-2">
                <span
                  className={`${row.tagClass} text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded inline-block max-w-full whitespace-nowrap shrink-0 self-start`}
                >
                  {row.tag}
                </span>
                <h3 className="text-[#0c264d] font-bold text-base">
                  {row.name}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed text-left">
                  {row.subtitle}
                </p>
              </div>
              <div className="lg:col-span-8 min-w-0 p-5 flex items-center">
                <p className="text-sm text-slate-700 leading-relaxed text-left">
                  {row.body}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ==========================================
          SECTION 3: SEXUAL HEALTH, CONSENT & SAFE DATING (Dark Cyan #0A9DC4 — Centered Flat Rounded-Square Badges Over Info)
      ========================================== */}
      <section className="bg-[#0A9DC4]/15 border-2 border-[#0A9DC4] rounded-xl p-6 shadow-sm flow-root">
        <p className="text-xs uppercase tracking-wider text-[#0c264d] font-bold text-center mb-1">
          Prism Beams: Sexual Health · Dating
        </p>
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Sexual Health, Consent &amp; Safe Dating
        </h2>

        <ImageWithFallback
          src="/images/autism/autism-support-safety-adolescence-dating.webp"
          alt="Warm editorial illustration symbolizing healthy dating boundaries, clear mutual communication, and respectful autonomy for autistic teens"
          className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#0A9DC4]"
        />

        <p className="w-full text-sm text-slate-700 leading-relaxed text-left mb-6">
          Autistic adolescents have the same right to healthy relationships, accurate body knowledge, and personal boundaries as anyone else. Skipping these conversations does not protect teens—it leaves them relying on unreliable online myths or guessing unspoken social rules in vulnerable moments:
        </p>

        {/* 4 Stacked-Icon Cards — Centered Clean Flat Rounded-Square Badges Over Info (No Outer Rings, Dots, or Diamonds) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
          {datingAndConsentCards.map((item) => {
            const IconComponent = item.Icon;
            return (
              <div
                key={item.title}
                className="flex flex-col p-6 pt-7 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden"
              >
                <div
                  className={`absolute top-0 left-0 right-0 h-1.5 ${
                    item.inverted ? 'bg-[#ffd166]' : 'bg-[#0A9DC4]'
                  }`}
                ></div>
                <div
                  className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 shadow-sm mx-auto mb-3.5 ${
                    item.inverted
                      ? 'bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25'
                      : 'bg-[#0A9DC4] text-white'
                  }`}
                >
                  <IconComponent
                    className={`w-5 h-5 ${
                      item.inverted ? 'text-[#0c264d]' : 'text-white'
                    }`}
                    color={item.inverted ? '#0c264d' : '#ffffff'}
                    strokeWidth={2.25}
                  />
                </div>
                <h3 className="text-[#0c264d] font-bold text-base text-center mb-2">
                  {item.title}
                  {item.citation && (
                    <sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">
                      {item.citation}
                    </sup>
                  )}
                </h3>
                <p className="text-xs text-slate-700 leading-relaxed text-left">
                  {item.body}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* ==========================================
          SECTION 4: DRIVING READINESS & SENSORY ROAD PREP (Gold #ffd166 — Icon-Free Architectural Bento)
      ========================================== */}
      <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
        <p className="text-xs uppercase tracking-wider text-[#0c264d] font-bold text-center mb-1">
          Prism Beam: Driving
        </p>
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Driving Readiness &amp; Sensory Road Prep
        </h2>

        <p className="w-full text-sm text-slate-700 leading-relaxed text-left mb-6">
          Longitudinal research shows roughly 1 in 3 autistic adolescents without intellectual disability obtain a driver&apos;s license by age 21—often thriving when given extra practice time and structured coaching rather than rushing on a rigid 16th-birthday timeline.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup> Whether a teen chooses to drive now, wait until adulthood, or build transit skills instead, safety comes first:
        </p>

        <div className="w-full space-y-4">
          {/* High-Contrast Navy Spotlight Band */}
          <div className="bg-[#0c264d] text-white rounded-xl px-5 py-3.5 shadow-sm flex flex-wrap items-center justify-between gap-3">
            <h3 className="font-bold text-base text-white">
              Building Safe Road Skills at Your Teen&apos;s Pace
            </h3>
            <span className="inline-block max-w-full bg-[#ffd166] text-[#0c264d] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
              Driver Prep
            </span>
          </div>

          {/* Architectural Bento 2x2 Grid (Icon-Free) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex flex-col">
              <div className="bg-[#f4f4f4] px-5 py-3 border-b border-gray-200 flex items-center justify-between gap-2">
                <span className="text-xs uppercase tracking-wider font-bold text-[#0c264d]">
                  Assessment
                </span>
                <span className="inline-block max-w-full bg-[#0A9DC4] text-white text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                  Specialized OT
                </span>
              </div>
              <div className="p-5 flex-1">
                <h3 className="text-[#0c264d] font-bold text-base mb-1.5">
                  Start With Readiness &amp; Certified Driving OTs
                </h3>
                <p className="text-xs text-slate-700 leading-relaxed text-left">
                  Before behind-the-wheel lessons, check visual-spatial coordination, reaction speed, and stress regulation. A Certified Driver Rehabilitation Specialist (CDRS) or autism-experienced occupational therapist can evaluate readiness and break complex maneuvers into calm, repeatable steps.
                </p>
              </div>
            </div>

            <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex flex-col">
              <div className="bg-[#f4f4f4] px-5 py-3 border-b border-gray-200 flex items-center justify-between gap-2">
                <span className="text-xs uppercase tracking-wider font-bold text-[#0c264d]">
                  Sensory Load
                </span>
                <span className="inline-block max-w-full bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                  Cabin Setup
                </span>
              </div>
              <div className="p-5 flex-1">
                <h3 className="text-[#0c264d] font-bold text-base mb-1.5">
                  Manage Glare, Audio &amp; Unexpected Detours
                </h3>
                <p className="text-xs text-slate-700 leading-relaxed text-left">
                  Keep polarized sunglasses for sun glare, set GPS voice prompts ahead of time on a dash mount (never handheld), silence phone notifications, and practice how to pull calmly into a parking lot if a sudden detour, honking car, or rainstorm spikes overwhelm.
                </p>
              </div>
            </div>

            <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex flex-col">
              <div className="bg-[#f4f4f4] px-5 py-3 border-b border-gray-200 flex items-center justify-between gap-2">
                <span className="text-xs uppercase tracking-wider font-bold text-[#0c264d]">
                  Hazard Anticipation
                </span>
                <span className="inline-block max-w-full bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                  Practice Slowly
                </span>
              </div>
              <div className="p-5 flex-1">
                <h3 className="text-[#0c264d] font-bold text-base mb-1.5">
                  Rehearse &ldquo;Unwritten&rdquo; Road Situations Explicitly
                </h3>
                <p className="text-xs text-slate-700 leading-relaxed text-left">
                  Autistic drivers often excel at following written traffic laws, while unpredictable human behaviors—four-way stop hand waves, abrupt lane merges, or cyclists—take targeted coaching. Build gradually from empty parking lots to familiar daytime routes before night driving or highways.
                </p>
              </div>
            </div>

            <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex flex-col">
              <div className="bg-[#f4f4f4] px-5 py-3 border-b border-gray-200 flex items-center justify-between gap-2">
                <span className="text-xs uppercase tracking-wider font-bold text-[#0c264d]">
                  Roadside Backup
                </span>
                <span className="inline-block max-w-full bg-[#0A9DC4] text-white text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                  Flat &amp; Crash Card
                </span>
              </div>
              <div className="p-5 flex-1">
                <h3 className="text-[#0c264d] font-bold text-base mb-1.5">
                  Keep a Step-by-Step Breakdown Card in the Car
                </h3>
                <p className="text-xs text-slate-700 leading-relaxed text-left">
                  A minor fender-bender or flat tire can freeze executive function. Tape a short checklist inside the visor or glovebox: check for injuries, turn on hazards, stay inside if traffic is fast, call a parent or roadside assistance, and photograph license plates and insurance cards.
                </p>
              </div>
            </div>
          </div>

          {/* Full-Width Foundation Tile */}
          <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
            <div className="pl-2 space-y-1">
              <h3 className="text-[#0c264d] font-bold text-base">
                Not Driving Yet—or Ever—Is Completely Valid
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed text-left">
                Independence does not require a driver&apos;s license. Teaching safe bus and train travel, rideshare verification checks (matching the license plate, car model, and driver name before opening the door, and sharing live trip status with family), and local paratransit options expands freedom without forcing an unsafe fit.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION 5: INTERACTING WITH LAW ENFORCEMENT & FIRST RESPONDERS (Dark Cyan #0A9DC4 — Centered Bare Open High-Contrast Navy Icons Over Info)
      ========================================== */}
      <section className="bg-[#0A9DC4]/15 border-2 border-[#0A9DC4] rounded-xl p-6 shadow-sm flow-root">
        <p className="text-xs uppercase tracking-wider text-[#0c264d] font-bold text-center mb-1">
          High-Stakes Communication Prep
        </p>
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Interacting With Law Enforcement &amp; Traffic Stops
        </h2>

        <ImageWithFallback
          src="/images/autism/autism-support-safety-adolescence-police.webp"
          alt="Clean editorial graphic illustrating a calm car interior visor sleeve holding a communication notice card, registration, and insurance for a safe traffic stop"
          className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#0A9DC4]"
        />

        <p className="w-full text-sm text-slate-700 leading-relaxed text-left mb-6">
          Preparing autistic teens and young adults for encounters with police, transit officers, and paramedics is one of the highest-impact safety steps families can take—especially for autistic youth of color, who face compounded risk of being misread during high-stress stops:
        </p>

        {/* 4 Stacked-Icon Cards — Centered Bare Open High-Contrast Navy Icons Over Info + Top Stripes */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
          {policeEncounterCards.map((item) => {
            const IconComponent = item.Icon;
            return (
              <div
                key={item.title}
                className="flex flex-col p-6 pt-7 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden"
              >
                <div className={`absolute top-0 left-0 right-0 h-1.5 ${item.stripe}`}></div>
                <IconComponent
                  className="w-6 h-6 text-[#0c264d] shrink-0 mx-auto mb-3"
                  color="#0c264d"
                  strokeWidth={2.25}
                />
                <h3 className="text-[#0c264d] font-bold text-base text-center mb-2">
                  {item.title}
                  {item.citation && (
                    <sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">
                      {item.citation}
                    </sup>
                  )}
                </h3>
                <p className="text-xs text-slate-700 leading-relaxed text-left">
                  {item.body}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* ==========================================
          SECTION 6: PEER SUBSTANCE PRESSURE, TEEN CRISIS & WANDERING SUPPORT (Gold #ffd166 — Icon-Free Broadsheet Monograph Ledger + Deep-Dive Callout)
      ========================================== */}
      <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
        <p className="text-xs uppercase tracking-wider text-[#0c264d] font-bold text-center mb-1">
          Protecting Emotional &amp; Physical Safety
        </p>
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Peer Substance Pressure, Crisis Plans &amp; Teen Wandering
        </h2>

        <p className="w-full text-sm text-slate-700 leading-relaxed text-left mb-6">
          Adolescence also brings new emotional pressures—from masking exhaustion at school to social offers around vaping, alcohol, or substances—and for some teens, ongoing wandering or bolting during overload. Honest, low-judgment safety plans make teens far more likely to stay protected and ask for help early:
        </p>

        {/* Broadsheet Monograph 2-Column Ledger (Icon-Free) */}
        <div className="w-full bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
          <div className="bg-[#0c264d] text-white px-6 py-3.5 flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-bold text-base text-white">
              Keeping the Safety Net Strong Through the Teen Years
            </h3>
            <span className="inline-block max-w-full bg-[#ffd166] text-[#0c264d] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
              Teen Support
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-gray-200">
            <div className="p-6 border-t-4 border-[#0A9DC4] space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-gray-100">
                <h4 className="text-[#0c264d] font-bold text-sm">
                  Substance Pressure &amp; Safe-Ride Codes
                </h4>
                <span className="inline-block max-w-full bg-[#0A9DC4] text-white text-xs uppercase tracking-wider font-bold px-2.5 py-0.5 rounded whitespace-nowrap shrink-0">
                  Real Talk
                </span>
              </div>
              <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed text-left">
                <li>
                  <strong className="text-[#0c264d]">Talk about self-medication openly:</strong> Some autistic teens try alcohol, vaping, or cannabis to quiet sensory overload or social anxiety—and may not realize how unpredictably substances interact with ADHD, sleep, or anxiety medications.
                </li>
                <li>
                  <strong className="text-[#0c264d]">Set up a no-questions-asked exit text:</strong> Agree on a single emoji or code word a teen can text from any party or hangout to get an immediate pickup with zero lecturing in the car.
                </li>
                <li>
                  <strong className="text-[#0c264d]">Rehearse simple refusals:</strong> Short lines like &ldquo;No thanks, it messes with my meds&rdquo; or &ldquo;I&apos;m good&rdquo; take the awkwardness out of turning down peer offers.
                </li>
              </ul>
            </div>

            <div className="p-6 border-t-4 border-[#ffd166] bg-[#f4f4f4]/50 space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-gray-200">
                <h4 className="text-[#0c264d] font-bold text-sm">
                  Non-Voice Crisis &amp; Meltdown Safety
                </h4>
                <span className="inline-block max-w-full bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 text-xs uppercase tracking-wider font-bold px-2.5 py-0.5 rounded whitespace-nowrap shrink-0">
                  Always Accessible
                </span>
              </div>
              <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed text-left">
                <li>
                  <strong className="text-[#0c264d]">Save text-based crisis lines in contacts:</strong> During severe overwhelm, burnout, or suicidal distress, speaking aloud can feel impossible. In the U.S., teens can <strong>text or chat 988</strong> anytime, or text <strong>HOME to 741741</strong>.
                </li>
                <li>
                  <strong className="text-[#0c264d]">Co-write a calm-day reset plan:</strong> Let the teen choose their own sensory reset steps, safe room boundaries, and preferred ways to ask for space before a crisis hits.
                </li>
                <li>
                  <strong className="text-[#0c264d]">Shift from policing to coaching:</strong> Gradually handing over decision-making alongside clear safety nets builds the confidence teens will need for adult independence.
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Full-Width Deep-Dive Callout: Teen Wandering, Tracking Tech & Consensual Location Sharing */}
        <div className="mt-4 bg-white rounded-xl border border-gray-200 p-5 shadow-sm relative overflow-hidden">
          <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
          <div className="pl-2 space-y-2">
            <div className="flex flex-wrap items-center gap-2.5">
              <h3 className="text-[#0c264d] font-bold text-base">
                Teen Wandering, Tracking Devices &amp; Consensual Location Sharing
              </h3>
              <span className="bg-[#0A9DC4] text-white text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded inline-block max-w-full whitespace-nowrap shrink-0">
                Deep Dive
              </span>
            </div>
            <p className="text-sm text-slate-700 leading-relaxed text-left">
              Wandering does not stop at childhood—teens with high support needs or acute overload bolting still benefit from police RF programs (Project Lifesaver), sensory-friendly GPS trackers (AngelSense, GPS SmartSole), and home alerts, while more independent teens often prefer consensual tools like Apple Watch For Your Kids or iPhone Find My and Check In for solo outings.
            </p>
            <div className="pt-1">
              <button
                type="button"
                onClick={handleOpenWanderingTech}
                className="px-4 py-2 bg-[#ffd166] text-[#0c264d] rounded-lg hover:bg-[#0c264d] hover:text-white transition-colors duration-200 font-bold text-sm inline-block shadow-sm"
              >
                Read more →
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ===== BOTTOM BACK BUTTON ===== */}
      <div className="mt-8 mb-12 flex justify-end w-full clear-both">
        <button
          type="button"
          onClick={handleBackToSafety}
          className="bg-[#ffd166] hover:bg-[#0c264d] text-[#0c264d] hover:text-white font-normal py-3 px-6 rounded-lg transition-colors duration-200 flex items-center gap-2 whitespace-nowrap shrink-0 shadow-sm text-sm"
        >
          <span className="text-xl">←</span>
          Safety
        </button>
      </div>

      {/* ===== REFERENCES SECTION (FLUSH, SELF-CONTAINED, CLEAN CITATION FORMAT) ===== */}
      <div className="clear-both mt-16 font-spartan">
        <h3 className="font-bold mb-5 text-xl text-[#0c264d]">References</h3>

        {/* CITED STUDIES: GREEN (Order of First Appearance) */}
        <div className="mb-6">
          <h4 className="text-sm uppercase tracking-wider text-[#10b981] font-bold mb-3 border-b border-[#10b981] border-opacity-20 pb-1">
            Cited Studies &amp; Statistics
          </h4>
          <div
            className="text-xs space-y-3 text-slate-600 leading-relaxed text-left"
            style={{ textIndent: 0 }}
          >
            <p>
              1. Maïano, C., Normand, C. L., Salvas, M.-C., Moullec, G., &amp; Aimé, A. (2016). Prevalence of School Bullying Among Youth with Autism Spectrum Disorders: A Systematic Review and Meta-Analysis. <i>Autism Research</i>.
            </p>
            <p>
              2. Brown-Lavoie, S. M., Viecili, M. A., &amp; Weiss, J. A. (2014). Sexual Knowledge and Victimization in Adults with Autism Spectrum Disorders. <i>Journal of Autism and Developmental Disorders</i>.
            </p>
            <p>
              3. Curry, A. E., Yerys, B. E., Huang, P., &amp; Metzger, K. B. (2018). Longitudinal study of driver licensing rates among adolescents and young adults with autism spectrum disorder. <i>Autism</i>.
            </p>
            <p>
              4. Rava, J., Shattuck, P., Rast, J., &amp; Roux, A. (2017). The Prevalence and Correlates of Involvement in the Criminal Justice System Among Youth on the Autism Spectrum. <i>Journal of Autism and Developmental Disorders</i>.
            </p>
          </div>
        </div>

        {/* BACKGROUND SOURCES: CYAN */}
        <div>
          <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
            Background Sources
          </h4>
          <ul
            className="list-none text-xs space-y-3 text-slate-600 leading-relaxed text-left p-0 m-0"
            style={{ textIndent: 0 }}
          >
            <li>
              Autistic Self Advocacy Network (ASAN). <i>Navigating Relationships, Consent, and Safety</i>.
            </li>
            <li>
              Children&apos;s Hospital of Philadelphia (CHOP) Center for Injury Research and Prevention. <i>Driving and Autism: Resources for Families and Teens</i>.
            </li>
            <li>
              Common Sense Media. <i>Digital Citizenship and Online Safety Guides for Neurodivergent Teens</i>.
            </li>
            <li>
              Organization for Autism Research (OAR). <i>Sex Ed for Self-Advocates</i>.
            </li>
            <li>
              StopBullying.gov. <i>Bullying and Youth With Disabilities and Special Health Needs</i>.
            </li>
          </ul>
        </div>
      </div>
    </article>
  );
}