import {
  Users,
  ShieldAlert,
  HeartHandshake,
  MessageSquare,
  Pill,
  FileText,
  Stethoscope,
  RefreshCw,
  PhoneOff,
  Lock,
  CreditCard,
  AlertTriangle,
} from 'lucide-react';
import { ImageWithFallback } from '../../../figma/ImageWithFallback';

interface AutismSafetyAdulthoodProps {
  setCurrentArticle?: (article: string) => void;
}

const relationshipCards = [
  {
    title: 'Recognizing "Mate Crime" & Exploitative Friendships',
    body: 'Research on adult vulnerability shows autistic adults experience significantly higher lifetime rates of interpersonal manipulation and exploitation. "Mate crime" happens when someone acts friendly specifically to take advantage of an autistic person—consistently borrowing money without repaying it, moving into an apartment uninvited, using their car or food, or pressuring them to take the blame for risky choices.',
    citation: '1',
    inverted: false,
    Icon: ShieldAlert,
  },
  {
    title: 'Green Flags vs. Coercive Control in Partnerships',
    body: 'Healthy adult relationships make room for direct communication, alone time, stimming, and sensory limits. Take coercive warning signs seriously: a partner who isolates you from trusted family or friends, insists on managing your bank account or phone passwords, mocks your autistic traits during arguments, or threatens self-harm when you set a boundary.',
    inverted: true,
    Icon: HeartHandshake,
  },
  {
    title: 'Clear, Literal Boundary Scripts That Hold',
    body: 'Manipulation often relies on guilt or fast social pressure before you have time to process. Keep two or three default pause lines ready—"I never lend money or co-sign loans," "I need 24 hours to check my budget before answering," or "That doesn’t work for me"—and notice how people respond when you say "no." Respectful people accept a calm boundary.',
    inverted: true,
    Icon: MessageSquare,
  },
  {
    title: 'Build a Reality-Check Trusted Circle',
    body: 'Navigating gray-area social dynamics is much easier with one or two trusted allies—a sibling, neurodivergent peer, therapist, or mentor—whom you can text for a quick outside read ("Someone I just met asked me to hold cash for them—does this sound normal?"). Having a judgment-free sounding board catches subtle grooming or manipulation early.',
    inverted: false,
    Icon: Users,
  },
];

const workplaceRows = [
  {
    name: 'Disclosure Is a Strategic Choice, Not a Requirement',
    tag: 'Privacy Rights',
    subtitle: 'Deciding Whether, When & How Much to Share',
    stripe: 'bg-[#576d8e]',
    tagClass: 'bg-[#576d8e] text-[#ffd166]',
    body: 'Under disability employment laws such as the Americans with Disabilities Act (ADA) in the U.S., employers generally cannot require you to disclose a diagnosis during hiring, and disclosure is only needed if you request formal legal accommodations. You can also ask for practical adjustments—like written project recaps or noise-reducing headphones—informally first without sharing full medical history.',
  },
  {
    name: 'Requesting Practical, Sustainable Accommodations',
    tag: 'Accommodations',
    subtitle: 'Sensory, Communication & Pacing Supports',
    stripe: 'bg-[#ffd166]',
    tagClass: 'bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25',
    body: 'High-impact workplace accommodations are usually simple and low-cost: written instructions following verbal meetings, clear priority rankings instead of vague deadlines, flexible lighting or quiet workstations, camera-off breaks on video calls, and advance agendas for performance reviews. Frame requests around how the adjustment helps you deliver reliable work.',
  },
  {
    name: 'Spotting Wage Theft, Scope Creep & Toxic Dynamics',
    tag: 'Workplace Safety',
    subtitle: 'Protecting Your Time, Pay & Energy',
    stripe: 'bg-[#576d8e]',
    tagClass: 'bg-[#576d8e] text-[#ffd166]',
    body: 'Literal rule-following and strong loyalty can make autistic workers targets for unpaid off-the-clock tasks, constant last-minute shift swaps, or taking blame for poorly documented team errors. Know your basic pay and break rights, verify overtime on pay stubs, and treat persistent belittling or retaliatory scheduling after an accommodation request as red flags worth documenting.',
  },
  {
    name: 'Keep a Calm Written Paper Trail',
    tag: 'Documentation',
    subtitle: 'Turning Verbal Expectations Into Clear Records',
    stripe: 'bg-[#ffd166]',
    tagClass: 'bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25',
    body: 'After an important hallway conversation, HR check-in, or shift agreement, send a brief, polite recap email: "Thanks for talking today—just confirming our plan that I will focus on X first and submit Y on Thursday." Written recaps prevent misunderstandings, protect against shifting goalposts, and create a factual record if you ever need HR or advocacy support.',
  },
];

const medicalSafetyCards = [
  {
    title: 'Preventing Missed Doses & Accidental Double-Dosing',
    body: 'Executive-function fatigue or routine disruptions make it easy to forget whether you already took a pill. Pair a weekly AM/PM organizer (or pharmacy pre-sorted blister packs) with timed phone alarms or smart bottle caps that show the exact time the bottle was last opened—and keep an up-to-date medication and allergy list saved in your wallet and phone Medical ID.',
    inverted: false,
    Icon: Pill,
  },
  {
    title: 'Bring an Autism Healthcare Passport to Clinics & ERs',
    body: 'Autistic adults report significantly higher rates of unmet healthcare needs due to sensory overload, rushed questions, and communication barriers. Tools like the AASPIRE Autism Healthcare Accommodations Report let you hand nurses and doctors a one-page summary covering how you communicate under stress, sensory triggers, literal language needs, and preferred support contacts.',
    citation: '2, 3',
    inverted: true,
    Icon: FileText,
  },
  {
    title: 'Watch for Interoception Differences & Pain Masking',
    body: 'Many autistic adults experience pain differently—or keep a flat facial expression even during severe illness—causing ER staff to underestimate urgent symptoms. Bring concrete metrics instead of a vague 1–10 pain number ("I couldn’t sleep for 48 hours and can’t keep water down"), and ask explicitly for written discharge instructions rather than relying on rushed verbal directions.',
    inverted: true,
    Icon: Stethoscope,
  },
  {
    title: 'Automate Refills & Track Side Effects Safely',
    body: 'Running out of daily psychiatric, seizure, or sleep medications abruptly can trigger painful withdrawal or destabilization. Enable automatic pharmacy refills and 90-day supplies when eligible, check with a pharmacist before adding over-the-counter supplements or herbal products, and never stop prescribed medications suddenly without a prescriber’s tapering plan.',
    inverted: false,
    Icon: RefreshCw,
  },
];

const scamDefenseCards = [
  {
    title: 'Why Urgency & Authority Scams Target Autistic Adults',
    body: 'Modern scams rarely look obviously fake—they spoof bank caller IDs, pose as the IRS, utilities, tech support, or fake job recruiters, or spend weeks building trust in romance and crypto groups. Because autistic adults often communicate directly and take official-sounding rules seriously, scammers use fake countdown clocks ("pay within 30 minutes or face arrest") to block careful processing.',
    citation: '1',
    stripe: 'bg-[#576d8e]',
    Icon: AlertTriangle,
  },
  {
    title: 'Adopt One Universal "Pause, Hang Up & Verify" Rule',
    body: 'Memorize or post one simple rule near your desk: no legitimate government agency, bank, employer, or utility ever demands payment by gift cards, wire transfer, cryptocurrency, or peer-to-peer apps—and none will punish you for hanging up to call back on the official number printed on your card or bill. Never share one-time 6-digit login codes with anyone who contacts you.',
    stripe: 'bg-[#ffd166]',
    Icon: PhoneOff,
  },
  {
    title: 'Lock Down Accounts, Credit & Banking Alerts',
    body: 'Set up automatic safeguards once so you do not have to rely on split-second vigilance: turn on instant text alerts for every debit or credit charge, add a designated "trusted contact" on investment or bank accounts (someone the bank can alert if unusual activity appears, without giving them control of your money), use a password manager with two-factor authentication, and keep credit files frozen at all three major bureaus until you apply for credit.',
    stripe: 'bg-[#ffd166]',
    Icon: Lock,
  },
  {
    title: 'What to Do Immediately If You Were Scammed',
    body: 'Scammers manipulate people across every profession and age group—shame only helps them keep going. If you sent money or shared a login, stop replying to the scammer, immediately call your bank’s official fraud line to freeze cards or dispute charges, change compromised passwords, save screenshots, and report the incident to local police and the FTC (ReportFraud.ftc.gov in the U.S.).',
    stripe: 'bg-[#576d8e]',
    Icon: CreditCard,
  },
];

export function AutismSafetyAdulthood({ setCurrentArticle }: AutismSafetyAdulthoodProps) {
  const handleBackToSafety = () => {
    if (typeof window !== 'undefined') {
      sessionStorage.setItem('asdSupportPendingTab', 'safety');
    }
    setCurrentArticle?.('autism-support-safety');
  };

  const handleOpenWanderingTech = () => {
    if (typeof window !== 'undefined') {
      sessionStorage.setItem('asdWanderingReturnSource', 'adulthood');
    }
    setCurrentArticle?.('autism-safety-wandering');
  };

  return (
    <article className="space-y-8 text-[#0c264d] font-spartan max-w-6xl mx-auto w-full min-w-0 animate-fadeIn">
      {/* ===== PAGE HEADER (H1 + SINGLE RESPONSIVE COMPACT BACK BUTTON ONLY) ===== */}
      <div className="pb-6 border-b-4 border-[#0c264d] mb-8 mt-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <h1 className="text-2xl lg:text-3xl font-normal text-[#0c264d] leading-tight min-w-0">
          Adult Safety &amp; Independent Living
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
          SECTION 1: ADULT RELATIONSHIPS & BOUNDARY SAFETY (Canva Slate #576d8e — Centered Double-Ring Circle Badges Over Info)
      ========================================== */}
      <section className="bg-[#576d8e]/20 border-2 border-[#576d8e] rounded-xl p-6 shadow-sm flow-root">
        <p className="text-xs uppercase tracking-wider text-[#0c264d] font-bold text-center mb-1">
          Prism Beam: Relationships
        </p>
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Adult Relationships, Boundaries &amp; Spotting Manipulation
        </h2>

        <ImageWithFallback
          src="/images/autism/autism-support-safety-adulthood-relationships.webp"
          alt="Warm editorial illustration of two adults sharing a balanced conversation with clear personal boundary arcs symbolizing mutual respect and safe friendships"
          className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#576d8e]"
        />

        <p className="w-full text-sm text-slate-700 leading-relaxed text-left mb-6">
          Adult friendships, roommates, and romantic partnerships can be deeply grounding—yet years of being told to mask or accommodate everyone else can make it harder to spot when someone is crossing boundaries. Clear relationship checklists and trusted reality-checks protect emotional and financial wellbeing without cutting off genuine connection:
        </p>

        {/* 4 Stacked-Icon Cards — Centered Smaller Double-Ring Circle Badges Over Info (Alternating Slate & Gold) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
          {relationshipCards.map((item) => {
            const IconComponent = item.Icon;
            return (
              <div
                key={item.title}
                className="flex flex-col p-6 pt-7 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden"
              >
                <div
                  className={`absolute top-0 left-0 right-0 h-1.5 ${
                    item.inverted ? 'bg-[#ffd166]' : 'bg-[#576d8e]'
                  }`}
                ></div>
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 mx-auto mb-3.5 ${
                    item.inverted
                      ? 'bg-[#ffd166] text-[#0c264d] ring-[#576d8e]'
                      : 'bg-[#576d8e] text-[#ffd166] ring-[#ffd166]'
                  }`}
                >
                  <IconComponent
                    className={`w-5 h-5 ${
                      item.inverted ? 'text-[#0c264d]' : 'text-[#ffd166]'
                    }`}
                    color={item.inverted ? '#0c264d' : '#ffd166'}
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
          SECTION 2: WORKPLACE SKILLS, RIGHTS & DISCLOSURE SAFETY (Gold #ffd166 — Icon-Free Split-Rail Dossier)
      ========================================== */}
      <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
        <p className="text-xs uppercase tracking-wider text-[#0c264d] font-bold text-center mb-1">
          Prism Beam: Workplace Skills
        </p>
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Workplace Safety, Disclosure &amp; Accommodation Rights
        </h2>

        <p className="w-full text-sm text-slate-700 leading-relaxed text-left mb-6">
          Workplace safety for autistic adults goes beyond physical hazards—it includes protecting your legal rights, pacing sensory energy to avoid burnout, and navigating office politics without getting taken advantage of:
        </p>

        {/* Icon-Free Split-Rail Dossier (4 / 8 Layout — Zero Icons, Dots, or Diamonds) */}
        <div className="w-full space-y-4">
          {workplaceRows.map((row) => (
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
          SECTION 3: MEDICATION MANAGEMENT & MEDICAL SELF-ADVOCACY (Canva Slate #576d8e — Centered Flat Rounded-Square Badges Over Info)
      ========================================== */}
      <section className="bg-[#576d8e]/20 border-2 border-[#576d8e] rounded-xl p-6 shadow-sm flow-root">
        <p className="text-xs uppercase tracking-wider text-[#0c264d] font-bold text-center mb-1">
          Prism Beam: Medication Management
        </p>
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Medication Management &amp; Medical Self-Advocacy
        </h2>

        <ImageWithFallback
          src="/images/autism/autism-support-safety-adulthood-medical.webp"
          alt="Clean editorial graphic showing a weekly medication organizer, phone reminder chime, and one-page autism healthcare communication passport"
          className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#576d8e]"
        />

        <p className="w-full text-sm text-slate-700 leading-relaxed text-left mb-6">
          Managing prescriptions, doctor visits, and unexpected ER trips independently requires systems that still work when executive function is low or sensory stress is high:
        </p>

        {/* 4 Stacked-Icon Cards — Centered Clean Flat Rounded-Square Badges Over Info (No Outer Rings, Dots, or Diamonds) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
          {medicalSafetyCards.map((item) => {
            const IconComponent = item.Icon;
            return (
              <div
                key={item.title}
                className="flex flex-col p-6 pt-7 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden"
              >
                <div
                  className={`absolute top-0 left-0 right-0 h-1.5 ${
                    item.inverted ? 'bg-[#ffd166]' : 'bg-[#576d8e]'
                  }`}
                ></div>
                <div
                  className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 shadow-sm mx-auto mb-3.5 ${
                    item.inverted
                      ? 'bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25'
                      : 'bg-[#576d8e] text-[#ffd166]'
                  }`}
                >
                  <IconComponent
                    className={`w-5 h-5 ${
                      item.inverted ? 'text-[#0c264d]' : 'text-[#ffd166]'
                    }`}
                    color={item.inverted ? '#0c264d' : '#ffd166'}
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
          SECTION 4: INDEPENDENT LIVING & HOME SAFETY (Gold #ffd166 — Icon-Free Architectural Bento)
      ========================================== */}
      <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
        <p className="text-xs uppercase tracking-wider text-[#0c264d] font-bold text-center mb-1">
          Prism Beam: Independent Living
        </p>
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Independent Living &amp; Everyday Home Safety
        </h2>

        <p className="w-full text-sm text-slate-700 leading-relaxed text-left mb-6">
          Living on your own—or with roommates—works best when safety is built into your appliances, door habits, and utilities rather than relying on perfect memory at the end of a tiring day:
        </p>

        <div className="w-full space-y-4">
          {/* High-Contrast Navy Spotlight Band */}
          <div className="bg-[#0c264d] text-white rounded-xl px-5 py-3.5 shadow-sm flex flex-wrap items-center justify-between gap-3">
            <h3 className="font-bold text-base text-white">
              Low-Friction Home Systems That Stay Safe on Exhausted Days
            </h3>
            <span className="inline-block max-w-full bg-[#ffd166] text-[#0c264d] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
              Home Setup
            </span>
          </div>

          {/* Architectural Bento 2x2 Grid (Icon-Free) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex flex-col">
              <div className="bg-[#f4f4f4] px-5 py-3 border-b border-gray-200 flex items-center justify-between gap-2">
                <span className="text-xs uppercase tracking-wider font-bold text-[#0c264d]">
                  Kitchen &amp; Fire
                </span>
                <span className="inline-block max-w-full bg-[#576d8e] text-[#ffd166] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                  Auto-Shutoff
                </span>
              </div>
              <div className="p-5 flex-1">
                <h3 className="text-[#0c264d] font-bold text-base mb-1.5">
                  Choose Auto-Shutoff Appliances &amp; Smart Alerts
                </h3>
                <p className="text-xs text-slate-700 leading-relaxed text-left">
                  When deep focus pulls you out of the kitchen, auto-shutoff electric kettles, air fryers, induction cooktops, and stove safety timers prevent fires effortlessly. Keep a small kitchen fire extinguisher handy, test smoke and carbon-monoxide detectors twice a year, and never use water on a grease fire.
                </p>
              </div>
            </div>

            <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex flex-col">
              <div className="bg-[#f4f4f4] px-5 py-3 border-b border-gray-200 flex items-center justify-between gap-2">
                <span className="text-xs uppercase tracking-wider font-bold text-[#0c264d]">
                  Entry &amp; Visitors
                </span>
                <span className="inline-block max-w-full bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                  Door Safety
                </span>
              </div>
              <div className="p-5 flex-1">
                <h3 className="text-[#0c264d] font-bold text-base mb-1.5">
                  Verify Unexpected Knockers &amp; Utility Visits
                </h3>
                <p className="text-xs text-slate-700 leading-relaxed text-left">
                  You never owe an unannounced salesperson or stranger an open door. Use a peephole or video doorbell, verify scheduled maintenance or utility technicians directly with your landlord or provider before letting anyone inside, and leave a spare key only with a trusted emergency contact—not under a doormat.
                </p>
              </div>
            </div>

            <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex flex-col">
              <div className="bg-[#f4f4f4] px-5 py-3 border-b border-gray-200 flex items-center justify-between gap-2">
                <span className="text-xs uppercase tracking-wider font-bold text-[#0c264d]">
                  Shared Housing
                </span>
                <span className="inline-block max-w-full bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                  Roommates
                </span>
              </div>
              <div className="p-5 flex-1">
                <h3 className="text-[#0c264d] font-bold text-base mb-1.5">
                  Put Lease, Utility &amp; Guest Rules in Writing
                </h3>
                <p className="text-xs text-slate-700 leading-relaxed text-left">
                  Before moving in with roommates, agree in writing on rent splits, quiet hours, shared food boundaries, and advance notice for overnight guests. Never put all household utilities solely in your name without a clear reimbursement plan, and keep copies of your lease and move-in photos.
                </p>
              </div>
            </div>

            <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex flex-col">
              <div className="bg-[#f4f4f4] px-5 py-3 border-b border-gray-200 flex items-center justify-between gap-2">
                <span className="text-xs uppercase tracking-wider font-bold text-[#0c264d]">
                  Outages &amp; Bills
                </span>
                <span className="inline-block max-w-full bg-[#576d8e] text-[#ffd166] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                  Backup Plans
                </span>
              </div>
              <div className="p-5 flex-1">
                <h3 className="text-[#0c264d] font-bold text-base mb-1.5">
                  Automate Essential Bills &amp; Keep a Local Safety Sheet
                </h3>
                <p className="text-xs text-slate-700 leading-relaxed text-left">
                  Autopay for rent, electricity, and water protects against burnout-driven shutoffs. Tape a one-page sheet inside a kitchen cabinet listing your full street address (for 911 calls), shutoff locations for water and breaker panels, landlord contact, and a nearby emergency contact.
                </p>
              </div>
            </div>
          </div>

          {/* Full-Width Foundation Tile */}
          <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#576d8e]"></div>
            <div className="pl-2 space-y-1">
              <h3 className="text-[#0c264d] font-bold text-base">
                Interdependence Is Smart Independence
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed text-left">
                Living safely as an adult never means doing everything alone. Scheduled weekly check-in texts with a family member or friend, occasional house-cleaning or meal-delivery support during high-stress stretches, and knowing who to call when an appliance breaks or burnout hits keep independent living sustainable over the long haul.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION 5: SCAMS, FINANCIAL FRAUD & MONEY SAFEGUARDS (Canva Slate #576d8e — Centered Bare Open High-Contrast Navy Icons Over Info)
      ========================================== */}
      <section className="bg-[#576d8e]/20 border-2 border-[#576d8e] rounded-xl p-6 shadow-sm flow-root">
        <p className="text-xs uppercase tracking-wider text-[#0c264d] font-bold text-center mb-1">
          Prism Beam: Scams
        </p>
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Protecting Against Scams &amp; Financial Fraud
        </h2>

        <ImageWithFallback
          src="/images/autism/autism-support-safety-adulthood-scams.webp"
          alt="Clean editorial illustration symbolizing digital financial security with a shielded bank card, a pause icon over an urgent phone message, and a calm verification check"
          className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#576d8e]"
        />

        <p className="w-full text-sm text-slate-700 leading-relaxed text-left mb-6">
          Financial fraudsters rely on manufactured urgency, spoofed caller IDs, and social scripts designed to rush people past their better judgment. Putting simple, automatic money guardrails in place stops most scams cold:
        </p>

        {/* 4 Stacked-Icon Cards — Centered Bare Open High-Contrast Navy Icons Over Info + Top Stripes */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
          {scamDefenseCards.map((item) => {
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
          SECTION 6: LEGAL AUTONOMY, SUPPORTED DECISION-MAKING, CRISIS & WANDERING (Gold #ffd166 — Icon-Free Broadsheet Monograph Ledger + Deep-Dive Callout)
      ========================================== */}
      <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
        <p className="text-xs uppercase tracking-wider text-[#0c264d] font-bold text-center mb-1">
          Long-Term Rights &amp; Safety Nets
        </p>
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Supported Decision-Making, Crisis Safety &amp; Adult Wandering
        </h2>

        <p className="w-full text-sm text-slate-700 leading-relaxed text-left mb-6">
          Adult safety works best when legal tools preserve as much personal agency as possible, when mental health crisis plans match how an autistic nervous system actually functions under severe stress, and when adults who experience wandering have dignified, reliable location supports:
        </p>

        {/* Broadsheet Monograph 2-Column Ledger (Icon-Free) */}
        <div className="w-full bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
          <div className="bg-[#0c264d] text-white px-6 py-3.5 flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-bold text-base text-white">
              Protecting Both Independence &amp; Emergency Backup
            </h3>
            <span className="inline-block max-w-full bg-[#ffd166] text-[#0c264d] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
              Adult Rights
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-gray-200">
            <div className="p-6 border-t-4 border-[#576d8e] space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-gray-100">
                <h4 className="text-[#0c264d] font-bold text-sm">
                  Less-Restrictive Legal &amp; Financial Tools
                </h4>
                <span className="inline-block max-w-full bg-[#576d8e] text-[#ffd166] text-xs uppercase tracking-wider font-bold px-2.5 py-0.5 rounded whitespace-nowrap shrink-0">
                  Autonomy First
                </span>
              </div>
              <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed text-left">
                <li>
                  <strong className="text-[#0c264d]">Supported Decision-Making (SDM):</strong> Allows an autistic adult to name trusted supporters to help review leases, medical choices, or finances while keeping full legal right to make the final call.
                </li>
                <li>
                  <strong className="text-[#0c264d]">Targeted releases &amp; proxies:</strong> Simple HIPAA release forms, healthcare proxies, and durable powers of attorney provide emergency backup without removing broader legal rights (unlike full guardianship).
                </li>
                <li>
                  <strong className="text-[#0c264d]">ABLE accounts &amp; protected savings:</strong> Where eligible, ABLE accounts and special-needs financial planning help protect disability benefits while building an emergency cushion.
                </li>
              </ul>
            </div>

            <div className="p-6 border-t-4 border-[#ffd166] bg-[#f4f4f4]/50 space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-gray-200">
                <h4 className="text-[#0c264d] font-bold text-sm">
                  Burnout, Shutdown &amp; Non-Voice Crisis Safety
                </h4>
                <span className="inline-block max-w-full bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 text-xs uppercase tracking-wider font-bold px-2.5 py-0.5 rounded whitespace-nowrap shrink-0">
                  Crisis Access
                </span>
              </div>
              <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed text-left">
                <li>
                  <strong className="text-[#0c264d]">Non-voice crisis support:</strong> When burnout, panic, or suicidal distress makes phone calls impossible, anyone in the U.S. can <strong>text or chat 988</strong> anytime without speaking aloud, or text <strong>HOME to 741741</strong>.
                </li>
                <li>
                  <strong className="text-[#0c264d]">Pre-written crisis note:</strong> Keep a brief note pinned in your phone listing your current therapist or prescriber, calming steps that help, triggers that escalate panic, and whether you want a trusted person called.
                </li>
                <li>
                  <strong className="text-[#0c264d]">High-support-needs adults:</strong> If an adult still experiences wandering, pica, or caregiver-safety risks, pair the tools on this page with layered home barriers and responder profiles.
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Full-Width Deep-Dive Callout: Adult Wandering, High Support Needs & Tracking Tech */}
        <div className="mt-4 bg-white rounded-xl border border-gray-200 p-5 shadow-sm relative overflow-hidden">
          <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#576d8e]"></div>
          <div className="pl-2 space-y-2">
            <div className="flex flex-wrap items-center gap-2.5">
              <h3 className="text-[#0c264d] font-bold text-base">
                Adult Wandering Safety: Police RF, GPS Trackers &amp; Consensual Find My
              </h3>
              <span className="bg-[#576d8e] text-[#ffd166] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded inline-block max-w-full whitespace-nowrap shrink-0">
                Deep Dive
              </span>
            </div>
            <p className="text-sm text-slate-700 leading-relaxed text-left">
              Wandering risks can persist into adulthood for high-support-needs or nonspeaking individuals—and consensual check-in tools also help independent adults commuting solo. Compare Project Lifesaver and police RF rescue programs, AngelSense and GPS SmartSole insoles, iPhone Find My and Check In, home door chimes, enclosed safety beds, and state Medicaid HCBS waiver funding.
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
              1. Griffiths, S., Allison, C., Kenny, R., et al. (2019). The Vulnerability Experiences Quotient (VEQ): A Study of Vulnerability, Mental Health and Life Satisfaction in Autistic Adults. <i>Autism Research</i>.
            </p>
            <p>
              2. Raymaker, D. M., McDonald, K. E., Ashkenazy, E., et al. (2017). Barriers to healthcare: Instrument development and comparison between autistic adults and adults with and without other disabilities. <i>Autism</i>.
            </p>
            <p>
              3. Nicolaidis, C., Raymaker, D., McDonald, K., et al. (2016). The Development and Evaluation of an Online Healthcare Toolkit for Autistic Adults and their Primary Care Providers. <i>Journal of General Internal Medicine</i>.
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
              Academic Autism Spectrum Partnership in Research and Education (AASPIRE). <i>Healthcare Toolkit for Autistic Adults and Primary Care Providers</i>.
            </li>
            <li>
              Autistic Self Advocacy Network (ASAN). <i>Supported Decision-Making and Adult Advocacy Resources</i>.
            </li>
            <li>
              Federal Trade Commission (FTC). <i>Consumer Advice: How to Recognize and Avoid Scams</i>.
            </li>
            <li>
              Job Accommodation Network (JAN). <i>Accommodation and Compliance: Autism Spectrum</i>.
            </li>
            <li>
              National Center on Supported Decision-Making. <i>Guides for Adults and Families</i>.
            </li>
          </ul>
        </div>
      </div>
    </article>
  );
}