import { useEffect, useState } from 'react';
import {
  Radio,
  Shield,
  Compass,
  Bell,
  HeartHandshake,
  Watch,
  Smartphone,
  Bluetooth,
  Waves,
  Volume2,
  Lock,
  Car,
  Bed,
} from 'lucide-react';
import { ImageWithFallback } from '../../../figma/ImageWithFallback';

interface AutismSafetyWanderingProps {
  setCurrentArticle?: (article: string) => void;
}

const publicSafetyPrograms = [
  {
    title: 'Project Lifesaver (Police RF)',
    body: 'The most widely used law enforcement search-and-rescue program nationwide, operated locally by participating county sheriff’s offices and city police departments. Enrolled children, teens, and adults wear a small wrist or ankle transmitter emitting a unique, silent FM radio signal 24/7 so trained responders can track it by foot, vehicle, or air—even indoors or in dense woods without cell service. Local agencies often provide enrollment free or via community grants.',
    inverted: false,
    fullWidth: false,
    Icon: Radio,
  },
  {
    title: 'SafetyNet Tracking Systems',
    body: 'Operates on a similar RF model using a Personal Locator Unit (PLU) wristband tracked by participating local police departments carrying mobile receivers. Unlike Project Lifesaver—which is frequently subsidized locally—SafetyNet typically involves a private enrollment fee and an ongoing monthly service plan. Check with your local sheriff or police department first to see which RF network they actively maintain.',
    inverted: true,
    fullWidth: false,
    Icon: Shield,
  },
  {
    title: 'Care Trak Rescue Systems',
    body: 'One of the original RF rescue systems designed for wandering prevention. Care Trak pairs a wearable transmitter with a portable directional locator unit that participating first responders—or trained families using a home receiver—can use to track a signal up to roughly a mile away in areas where cellular GPS signals drop out.',
    inverted: true,
    fullWidth: false,
    Icon: Compass,
  },
  {
    title: 'Local Police Registries & Smart911',
    body: 'While not a wearable tracker, voluntary local special-needs registries and Smart911 profiles are free, high-impact safety layers. Caregivers submit a current photo, communication style (speaking, AAC, or nonspeaking), sensory triggers, calming cues, and nearby water hazards or favorite hiding spots so 911 dispatchers see critical details the moment a call connects.',
    inverted: false,
    fullWidth: false,
    Icon: Bell,
  },
  {
    title: 'MedicAlert Safe & Found',
    body: 'Pairs engraved medical ID jewelry (bracelets, necklaces, or shoe tags) with a 24/7 emergency response network. If an autistic child, teen, or adult wanders, caregivers call the hotline to immediately distribute a detailed missing-person profile and medical instructions to local law enforcement and area hospitals.',
    inverted: false,
    fullWidth: true,
    Icon: HeartHandshake,
  },
];

const dedicatedGpsRows = [
  {
    name: 'AngelSense',
    tag: 'Autism-Specific',
    subtitle: 'Sensory-Friendly Magnetic Locks & Auto-Pickup Voice',
    stripe: 'bg-[#0c264d]',
    tagClass: 'bg-[#0c264d] text-white',
    body: 'Built specifically for children, teens, and adults with autism or cognitive disabilities. It offers sensory-friendly wearing gear (undershirts, belts, or sleeves) secured with magnetic pins that require a caregiver key to remove, live route and transit tracking, a shareable First Responder link for police, and an "auto-pickup" two-way speakerphone so caregivers can speak calmly to a frightened person without them pressing a button.',
  },
  {
    name: 'GPS SmartSole',
    tag: 'Tactile-Friendly',
    subtitle: 'Hidden Cellular GPS Built Into a Trim-to-Fit Insole',
    stripe: 'bg-[#0A9DC4]',
    tagClass: 'bg-[#0A9DC4] text-white',
    body: 'Seals a water-resistant cellular GPS tracker inside a trim-to-fit shoe insole. Because it slips unobtrusively inside everyday sneakers, it is often a practical choice for children, teens, or adults with strong tactile sensitivities who refuse wristbands, belts, or watches—though it only tracks when the shoes are worn and needs regular charging.',
  },
  {
    name: 'PocketFinder+ & Tracki',
    tag: 'General-Purpose GPS',
    subtitle: 'Compact Cellular Trackers for Packs or Locked Pouches',
    stripe: 'bg-[#0c264d]',
    tagClass: 'bg-[#0c264d] text-white',
    body: 'Small, general-purpose 4G LTE GPS trackers that can be slipped into a backpack, coat pocket, or tamper-resistant pouch. They provide real-time map updates, geofence arrival/departure alerts, and speed alerts via a smartphone app—making them useful secondary layers for school commutes, day programs, or community outings, though less secure if a bag is left behind.',
  },
  {
    name: 'Jiobit Smart Tag (Availability Note)',
    tag: 'Legacy / Out of Stock',
    subtitle: 'Clip-On Multi-Signal Tracker — Existing Subscribers Serviced',
    stripe: 'bg-[#0A9DC4]',
    tagClass: 'bg-[#0A9DC4] text-white',
    body: 'Long popular with autism families for its small waterproof shell and tamper-resistant clothing and shoelace clips combining GPS, cellular, Wi-Fi, and Bluetooth. Parent company Life360 lists the current Jiobit hardware line as out of stock for new purchases while continuing to service existing subscribers—so families shopping for a new tracker should verify current availability or compare active alternatives.',
  },
];

const watchAndBluetoothCards = [
  {
    title: 'Carrier Kids’ & Teens’ GPS Watches',
    body: 'Devices such as Verizon GizmoWatch and T-Mobile SyncUP Kids Watch pair affordable monthly carrier plans with real-time GPS maps, geofencing alerts, and calling or texting restricted strictly to parent-approved contacts—ideal for youth who tolerate watches and benefit from simple two-way check-ins.',
    inverted: false,
    Icon: Watch,
  },
  {
    title: 'Independent 4G LTE Youth GPS Watches',
    body: 'Standalone cellular watches like TickTalk, Gabb Watch, and Lil Tracker offer GPS location tracking, SOS alert buttons, and voice messaging without open web browsers or social media. Specialty brands such as Lil Tracker also offer optional locking watch bands for wearers who tend to unbuckle standard straps.',
    inverted: true,
    Icon: Smartphone,
  },
  {
    title: 'Bluetooth Item Tags (Tile & Pebblebee)',
    body: 'Low-cost Bluetooth tags (typically ~$25–$35 with no monthly subscription and long battery life) do not have built-in cellular GPS. They update only when a passerby’s smartphone on the same network walks nearby—meaning they work best as an inexpensive backup tucked into locking wristbands, shoe clips, or sensory-friendly apparel (such as Treasure Trace) in crowded public areas, not wooded or rural neighborhoods.',
    inverted: true,
    Icon: Bluetooth,
  },
  {
    title: 'Local Proximity & Water-Submersion Alarms',
    body: 'Short-range Bluetooth tethers such as My Buddy Tag connect directly to a caregiver’s phone during outings. If the wearer walks outside a set Bluetooth range—or if the wristband is submerged in water for several seconds, acting as an added drowning alert—an alarm sounds immediately on the caregiver’s phone.',
    inverted: false,
    Icon: Waves,
  },
];

const homePreventionCards = [
  {
    title: 'Door & Window Chime Alarms',
    body: 'Inexpensive, battery-operated contact alarms (such as GE Personal Security chimes) mount easily to exterior doors, sliding glass doors, and ground-floor windows, emitting an immediate chime or siren the instant a door opens—alerting caregivers before anyone even reaches the yard.',
    stripe: 'bg-[#0c264d]',
    Icon: Volume2,
  },
  {
    title: 'High-Mounted Locks & Fire-Code Trade-Offs',
    body: 'Top-mounted flip locks, slide bolts, and upper-story window opening control devices (WOCDs) slow down sudden exits while still letting adults open doors quickly in an emergency. While some families look into double-cylinder deadbolts (requiring an interior key), interior key locks can delay escape during a house fire and violate local fire codes—always consult your local fire marshal before installing one.',
    stripe: 'bg-[#0A9DC4]',
    Icon: Lock,
  },
  {
    title: 'Car Seat & Seat Belt Buckle Guards',
    body: 'Snap-on covers such as Angel Guard fit over standard seat belt release buttons to stop a passenger from unbuckling while a car is moving or slipping out in a busy parking lot. Keep a simple release key (or small coin/tool) clipped near the driver’s seat so caregivers or first responders can unbuckle the belt in seconds.',
    stripe: 'bg-[#0A9DC4]',
    Icon: Car,
  },
  {
    title: 'Enclosed Safety Beds for Nighttime Safety',
    body: 'For children, teens, or high-support-needs adults who wander the home or unlock doors while caregivers sleep, specialized zippered safety beds (such as The Safety Sleeper or Cubby Beds) create a calm, cushioned sensory retreat that prevents unsupervised nighttime wandering. Many families pursue insurance or Medicaid waiver coverage with a physician’s letter of medical necessity.',
    stripe: 'bg-[#0c264d]',
    Icon: Bed,
  },
];

const techComparisonRows = [
  {
    tech: 'Police RF (Project Lifesaver / SafetyNet)',
    realtime: 'Yes (tracked by trained police)',
    indoorsWoods: 'Strongest (no cell service needed)',
    monthlyFee: 'Often free via local agency (or modest fee)',
    bestUse: 'High-risk elopers of any age; wooded, indoor, or low-signal areas',
  },
  {
    tech: 'Dedicated Special-Needs GPS (AngelSense / SmartSole)',
    realtime: 'Yes (on caregiver’s phone)',
    indoorsWoods: 'Moderate (GPS + cellular + Wi-Fi)',
    monthlyFee: 'Typically ~$15–$50/mo',
    bestUse: 'Daily commutes, school buses, magnetic locks, auto-pickup voice',
  },
  {
    tech: 'Apple Watch For Your Kids (GPS + Cellular)',
    realtime: 'Yes (Find My + arrival alerts)',
    indoorsWoods: 'Moderate (cellular + Wi-Fi)',
    monthlyFee: 'Carrier watch plan (~$10–$15/mo)',
    bestUse: 'Older kids/teens in Apple households who tolerate a watch',
  },
  {
    tech: 'Kids’ & Teens’ 4G GPS Watches (Gizmo / TickTalk / Lil Tracker)',
    realtime: 'Yes (on caregiver’s phone)',
    indoorsWoods: 'Moderate (cellular + Wi-Fi)',
    monthlyFee: 'Typically ~$10–$20/mo',
    bestUse: 'Kids and teens who keep watches on and use approved-contact calling',
  },
  {
    tech: 'iPhone + Find My (People)',
    realtime: 'Yes (live phone sharing)',
    indoorsWoods: 'Moderate (cellular + Wi-Fi)',
    monthlyFee: 'Standard phone plan',
    bestUse: 'Teens and consenting adults who reliably carry a phone',
  },
  {
    tech: 'Bluetooth Tags (Apple AirTag / Tile / Pebblebee)',
    realtime: 'No (crowd-sourced pings)',
    indoorsWoods: 'Poor (requires nearby smartphones)',
    monthlyFee: 'None (~$25–$35 upfront)',
    bestUse: 'Low-cost backup layer only in crowded public venues',
  },
];

export function AutismSafetyWandering({ setCurrentArticle }: AutismSafetyWanderingProps) {
  const [returnSource] = useState<'childhood' | 'adolescence' | 'adulthood' | 'safety'>(() => {
    if (typeof window !== 'undefined') {
      const saved = sessionStorage.getItem('asdWanderingReturnSource');
      if (saved === 'childhood' || saved === 'adolescence' || saved === 'adulthood') {
        return saved;
      }
    }
    return 'safety';
  });

  useEffect(() => {
    if (typeof window !== 'undefined') {
      sessionStorage.removeItem('asdWanderingReturnSource');
    }
  }, []);

  const backLabel =
    returnSource === 'childhood'
      ? 'Childhood Safety'
      : returnSource === 'adolescence'
        ? 'Adolescent Safety'
        : returnSource === 'adulthood'
          ? 'Adult Safety'
          : 'Safety';

  const handleBack = () => {
    if (returnSource === 'childhood') {
      setCurrentArticle?.('autism-safety-childhood');
    } else if (returnSource === 'adolescence') {
      setCurrentArticle?.('autism-safety-adolescence');
    } else if (returnSource === 'adulthood') {
      setCurrentArticle?.('autism-safety-adulthood');
    } else {
      if (typeof window !== 'undefined') {
        sessionStorage.setItem('asdSupportPendingTab', 'safety');
      }
      setCurrentArticle?.('autism-support-safety');
    }
  };

  return (
    <article className="space-y-8 text-[#0c264d] font-spartan max-w-6xl mx-auto w-full min-w-0 animate-fadeIn">
      {/* ===== PAGE HEADER (H1 + SINGLE RESPONSIVE COMPACT BACK BUTTON ONLY) ===== */}
      <div className="pb-6 border-b-4 border-[#0c264d] mb-8 mt-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <h1 className="text-2xl lg:text-3xl font-normal text-[#0c264d] leading-tight min-w-0">
          Wandering Safety: Tracking Tech &amp; Home Prevention
        </h1>
        <button
          type="button"
          onClick={handleBack}
          className="bg-[#ffd166] hover:bg-[#0c264d] text-[#0c264d] hover:text-white font-normal py-2.5 px-4 rounded-lg transition-colors duration-200 flex items-center gap-1.5 whitespace-nowrap shrink-0 shadow-sm self-start md:self-center text-sm"
        >
          <span className="text-lg leading-none">←</span>
          {backLabel}
        </button>
      </div>

      {/* ==========================================
          SECTION 1: LAW ENFORCEMENT & PUBLIC SAFETY RF PROGRAMS (Dark Cyan #0A9DC4 — Centered Double-Ring Circle Badges Over Info)
      ========================================== */}
      <section className="bg-[#0A9DC4]/15 border-2 border-[#0A9DC4] rounded-xl p-6 shadow-sm flow-root">
        <p className="text-xs uppercase tracking-wider text-[#0c264d] font-bold text-center mb-1">
          Layer 1 · Public Safety Search Networks
        </p>
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Law Enforcement &amp; Public Safety RF Programs
        </h2>

        <ImageWithFallback
          src="/images/autism/autism-support-safety-wandering-rf.webp"
          alt="Clean editorial illustration of an autistic teenager wearing a subtle Project Lifesaver wrist transmitter outdoors near a park trailhead, standing calmly with a caregiver and local emergency responders equipped with a directional radio receiver antenna"
          className="block mx-auto w-full max-w-xl h-auto mb-6 rounded-lg shadow-sm border border-[#0A9DC4]"
        />

        <p className="w-full text-sm text-slate-700 leading-relaxed text-left mb-6">
          Research estimates nearly half (49%) of autistic children attempt to wander or elope at least once after age four, and wandering can remain a serious concern for high-support-needs teens and adults as well.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup> Because sensory needs and device tolerance vary widely, safety specialists recommend layering physical home barriers with tracking tools rather than relying on a single gadget. Unlike consumer GPS trackers that depend on cell towers or Wi-Fi, police-run rescue programs use dedicated Radio Frequency (RF) signals that continue working indoors, in dense woods, and in cellular dead zones:
        </p>

        {/* 5 Stacked-Icon Cards — Centered Smaller Double-Ring Circle Badges Over Info (Alternating Navy & Dark Cyan) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
          {publicSafetyPrograms.map((item) => {
            const IconComponent = item.Icon;
            return (
              <div
                key={item.title}
                className={`${
                  item.fullWidth ? 'md:col-span-2' : ''
                } flex flex-col p-6 pt-7 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden`}
              >
                <div
                  className={`absolute top-0 left-0 right-0 h-1.5 ${
                    item.inverted ? 'bg-[#0A9DC4]' : 'bg-[#0c264d]'
                  }`}
                ></div>
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 mx-auto mb-3.5 ${
                    item.inverted
                      ? 'bg-[#0A9DC4] text-white ring-[#0c264d]'
                      : 'bg-[#0c264d] text-white ring-[#0A9DC4]'
                  }`}
                >
                  <IconComponent
                    className="w-5 h-5 text-white"
                    color="#ffffff"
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
          SECTION 2: DEDICATED SPECIAL-NEEDS GPS TRACKERS (Navy #0c264d — Strictly Icon-Free Split-Rail Dossier)
      ========================================== */}
      <section className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root">
        <p className="text-xs uppercase tracking-wider text-[#0c264d] font-bold text-center mb-1">
          Layer 2 · Real-Time Caregiver-Monitored GPS
        </p>
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Dedicated Special-Needs GPS Trackers
        </h2>

        <ImageWithFallback
          src="/images/autism/autism-support-safety-wandering-gps.webp"
          alt="Editorial illustration of an autistic teen sitting on an outdoor bench wearing a secured sensory-friendly AngelSense tracker and walking in sneakers with GPS SmartSole insoles, as a caregiver nearby checks real-time location maps on a smartphone app"
          className="block mx-auto w-full max-w-xl h-auto mb-6 rounded-lg shadow-sm border border-[#0c264d]"
        />

        <p className="w-full text-sm text-slate-700 leading-relaxed text-left mb-6">
          Dedicated cellular GPS trackers combine GPS satellites, 4G LTE cell networks, and Wi-Fi to display real-time location maps directly on a caregiver&apos;s smartphone app. They require a monthly cellular data subscription and regular charging, and excel when you want daily route checks or tamper-resistant wearing options:
        </p>

        {/* Icon-Free Split-Rail Dossier (4 / 8 Layout inside Navy Outer Card — Zero Inner Icons/Dots/Diamonds) */}
        <div className="w-full space-y-4">
          {dedicatedGpsRows.map((row) => (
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

          {/* Full-Width Icon-Free 3D Policy Note */}
          <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="pl-2 space-y-1">
              <h3 className="text-[#0c264d] font-bold text-base">
                Check School &amp; Day-Program Policies Ahead of Time
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed text-left">
                Many school districts and adult day programs restrict two-way audio or &ldquo;listen-in&rdquo; features inside shared rooms to protect others&apos; privacy. Before sending any tracker along, ask how to disable listen-in during program hours (many autism trackers offer a dedicated School Mode) and document the approved tracking device directly in the IEP, transition plan, or ISP.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION 3: KIDS' & TEENS' GPS SMARTWATCHES & BLUETOOTH TAGS (Dark Cyan #0A9DC4 — Centered Flat Rounded-Square Badges Over Info)
      ========================================== */}
      <section className="bg-[#0A9DC4]/15 border-2 border-[#0A9DC4] rounded-xl p-6 shadow-sm flow-root">
        <p className="text-xs uppercase tracking-wider text-[#0c264d] font-bold text-center mb-1">
          Layer 3 · Everyday Wearables &amp; Proximity Backup
        </p>
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Kids&apos; &amp; Teens&apos; GPS Smartwatches &amp; Bluetooth Proximity Tags
        </h2>

        <ImageWithFallback
          src="/images/autism/autism-support-safety-wandering-wearables.webp"
          alt="Clean editorial illustration of an autistic teenager wearing a cellular GPS smartwatch while walking on a neighborhood sidewalk with a family member, with an inset view of the smartwatch showing real-time parent-approved contacts and map location"
          className="block mx-auto w-full max-w-xl h-auto mb-6 rounded-lg shadow-sm border border-[#0A9DC4]"
        />

        <p className="w-full text-sm text-slate-700 leading-relaxed text-left mb-6">
          For youth and teens who tolerate a wristwatch—or families looking for a lower-cost backup layer during crowded community trips, parks, airports, or neighborhood errands—cellular watches and short-range Bluetooth tags fill distinct roles:
        </p>

        {/* 4 Stacked-Icon Cards — Centered Clean Flat Rounded-Square Badges Over Info (No Outer Rings, Dots, or Diamonds) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
          {watchAndBluetoothCards.map((item) => {
            const IconComponent = item.Icon;
            return (
              <div
                key={item.title}
                className="flex flex-col p-6 pt-7 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden"
              >
                <div
                  className={`absolute top-0 left-0 right-0 h-1.5 ${
                    item.inverted ? 'bg-[#0A9DC4]' : 'bg-[#0c264d]'
                  }`}
                ></div>
                <div
                  className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 shadow-sm mx-auto mb-3.5 ${
                    item.inverted
                      ? 'bg-[#0A9DC4] text-white'
                      : 'bg-[#0c264d] text-white'
                  }`}
                >
                  <IconComponent
                    className="w-5 h-5 text-white"
                    color="#ffffff"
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
          SECTION 4: APPLE PRODUCTS & FIND MY (Navy #0c264d — Strictly Icon-Free Architectural Bento)
      ========================================== */}
      <section className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root">
        <p className="text-xs uppercase tracking-wider text-[#0c264d] font-bold text-center mb-1">
          Understanding Apple Ecosystem Trade-Offs
        </p>
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Apple Find My, AirTags &amp; Apple Watch For Your Kids
        </h2>

        <ImageWithFallback
          src="/images/autism/autism-support-safety-wandering-apple.webp"
          alt="Editorial illustration of an autistic teen wearing a cellular Apple Watch with a secure sensory band walking outdoors with a parent, who holds an iPhone showing the Find My 'Check In' interface with live arrival/departure route map"
          className="block mx-auto w-full max-w-xl h-auto mb-6 rounded-lg shadow-sm border border-[#0c264d]"
        />

        <p className="w-full text-sm text-slate-700 leading-relaxed text-left mb-6">
          Many families already own iPhones and ask whether an Apple AirTag or Apple Watch can replace a dedicated autism tracker. Because Apple&apos;s tools work in very different ways under the hood, knowing what each product can—and cannot—do prevents dangerous surprises:
        </p>

        <div className="w-full space-y-4">
          {/* High-Contrast Navy Spotlight Band */}
          <div className="bg-[#0c264d] text-white rounded-xl px-5 py-3.5 shadow-sm flex flex-wrap items-center justify-between gap-3">
            <h3 className="font-bold text-base text-white">
              Comparing Apple&apos;s Three Location Tools Honestly
            </h3>
            <span className="inline-block max-w-full bg-[#0A9DC4] text-white text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
              Apple Guide
            </span>
          </div>

          {/* Architectural Bento 2x2 Grid (Strictly Icon-Free inside Navy Outer Card) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex flex-col">
              <div className="bg-[#f4f4f4] px-5 py-3 border-b border-gray-200 flex items-center justify-between gap-2">
                <span className="text-xs uppercase tracking-wider font-bold text-[#0c264d]">
                  Bluetooth Only
                </span>
                <span className="inline-block max-w-full bg-[#0A9DC4] text-white text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                  Backup Layer
                </span>
              </div>
              <div className="p-5 flex-1">
                <h3 className="text-[#0c264d] font-bold text-base mb-1.5">
                  Apple AirTag: Not a Real-Time Person Tracker
                </h3>
                <p className="text-xs text-slate-700 leading-relaxed text-left">
                  Apple explicitly states that AirTag is designed for tracking objects—not people or pets. It has no built-in GPS or cellular radio and updates only when another person&apos;s Apple device passes within Bluetooth range. In busy malls or airports it can offer a helpful low-cost backup (and close-range Precision Finding on supported iPhones), but in woods, ponds, or quiet streets with no passersby, an AirTag cannot report a location.
                </p>
              </div>
            </div>

            <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex flex-col">
              <div className="bg-[#f4f4f4] px-5 py-3 border-b border-gray-200 flex items-center justify-between gap-2">
                <span className="text-xs uppercase tracking-wider font-bold text-[#0c264d]">
                  AirTag Safety
                </span>
                <span className="inline-block max-w-full bg-[#0c264d] text-white text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                  Critical Limits
                </span>
              </div>
              <div className="p-5 flex-1">
                <h3 className="text-[#0c264d] font-bold text-base mb-1.5">
                  Chimes, Sharing Rules &amp; Coin-Battery Hazard
                </h3>
                <p className="text-xs text-slate-700 leading-relaxed text-left">
                  You can share an AirTag in Find My with up to five adult Apple Accounts (not child accounts) so co-caregivers do not get unwanted-tracking alerts—yet an AirTag separated from its owner still chimes when moved and can trigger alerts on a teacher&apos;s or bus driver&apos;s phone. Critically, AirTags use a removable CR2032 coin battery, a severe swallowing hazard for young children or anyone with pica (which occurs at elevated rates in autism):<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup> always lock AirTags inside sealed, tamper-proof holders if used at all.
                </p>
              </div>
            </div>

            <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex flex-col">
              <div className="bg-[#f4f4f4] px-5 py-3 border-b border-gray-200 flex items-center justify-between gap-2">
                <span className="text-xs uppercase tracking-wider font-bold text-[#0c264d]">
                  Cellular Watch
                </span>
                <span className="inline-block max-w-full bg-[#0c264d] text-white text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                  Real-Time Apple Pick
                </span>
              </div>
              <div className="p-5 flex-1">
                <h3 className="text-[#0c264d] font-bold text-base mb-1.5">
                  Apple Watch For Your Kids (GPS + Cellular)
                </h3>
                <p className="text-xs text-slate-700 leading-relaxed text-left">
                  Formerly called Family Setup, Apple Watch For Your Kids lets a child or teen use a cellular-capable Apple Watch (such as Apple Watch SE or Series 6 and later) managed from a parent&apos;s iPhone—without giving them a smartphone. It offers live Find My tracking, automatic arrival/departure alerts, approved-only calling and texting, Medical ID, Emergency SOS, and Schooltime mode. Trade-offs include daily charging, a monthly carrier plan, and ensuring a secure, sensory-comfortable band.
                </p>
              </div>
            </div>

            <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex flex-col">
              <div className="bg-[#f4f4f4] px-5 py-3 border-b border-gray-200 flex items-center justify-between gap-2">
                <span className="text-xs uppercase tracking-wider font-bold text-[#0c264d]">
                  Teens &amp; Adults
                </span>
                <span className="inline-block max-w-full bg-[#0A9DC4] text-white text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                  Consent-Based
                </span>
              </div>
              <div className="p-5 flex-1">
                <h3 className="text-[#0c264d] font-bold text-base mb-1.5">
                  iPhone + Find My (People) &amp; Check In
                </h3>
                <p className="text-xs text-slate-700 leading-relaxed text-left">
                  For older teens and independent autistic adults who reliably carry an iPhone and agree to safety sharing, built-in Find My location sharing and Apple&apos;s Messages Check In feature provide respectful, real-time arrival notifications during solo commutes, driving practice, or late-night transit—without needing extra hardware.
                </p>
              </div>
            </div>
          </div>

          {/* Full-Width Icon-Free 3D Foundation Tile */}
          <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
            <div className="pl-2 space-y-1">
              <h3 className="text-[#0c264d] font-bold text-base">
                The Practical Apple Takeaway
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed text-left">
                If you rely on Apple&apos;s ecosystem for active wandering safety, choose a cellular <strong>Apple Watch For Your Kids</strong> (for watch-tolerant children and teens) or consensual <strong>iPhone Find My</strong> (for teens and adults) rather than counting on an AirTag alone. Treat an AirTag strictly as a secondary $25–$35 backup layer paired with home alarms, water barriers, or a police RF program.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION 5: HOME & ENVIRONMENTAL PREVENTION DEVICES (Dark Cyan #0A9DC4 — Centered Bare Open High-Contrast Navy Icons Over Info)
      ========================================== */}
      <section className="bg-[#0A9DC4]/15 border-2 border-[#0A9DC4] rounded-xl p-6 shadow-sm flow-root">
        <p className="text-xs uppercase tracking-wider text-[#0c264d] font-bold text-center mb-1">
          Layer 4 · Stopping Exits Before They Happen
        </p>
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Home &amp; Environmental Prevention Devices
        </h2>

        <ImageWithFallback
          src="/images/autism/autism-support-safety-wandering-home.webp"
          alt="Editorial illustration of an autistic teenager and caregiver inside their home near an entry door fitted with a high flip lock and wireless chime sensor, with an auto-shutoff kitchen stove and a cushioned enclosed safety bed visible"
          className="block mx-auto w-full max-w-xl h-auto mb-6 rounded-lg shadow-sm border border-[#0A9DC4]"
        />

        <p className="w-full text-sm text-slate-700 leading-relaxed text-left mb-6">
          Because tracking gadgets only help <i>after</i> a person has already left a safe space, safety organizations emphasize pairing any wearable tracker with physical prevention layers inside the home and vehicle:
        </p>

        {/* 4 Stacked-Icon Cards — Centered Bare Open High-Contrast Navy Icons Over Info + Top Stripes */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
          {homePreventionCards.map((item) => {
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
          SECTION 6: COMPARISON MATRIX & FUNDING OPTIONS (Navy #0c264d — Strictly Icon-Free Table + Broadsheet Ledger)
      ========================================== */}
      <section className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root">
        <p className="text-xs uppercase tracking-wider text-[#0c264d] font-bold text-center mb-1">
          Side-by-Side Decision Guide
        </p>
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Quick Comparison of Tracking Technologies &amp; Funding Help
        </h2>

        <ImageWithFallback
          src="/images/autism/autism-support-safety-wandering-funding.webp"
          alt="Editorial illustration of an autistic young adult and family member sitting together at a table reviewing an autism safety waiver application and equipment planning checklist, with visual icons of wearable trackers, home chimes, and registration forms"
          className="block mx-auto w-full max-w-xl h-auto mb-6 rounded-lg shadow-sm border border-[#0c264d]"
        />

        <p className="w-full text-sm text-slate-700 leading-relaxed text-left mb-6">
          No single device fits every child, teen, or adult. Use this comparison to match tracking technology to your neighborhood&apos;s cell coverage, your loved one&apos;s sensory tolerance, and your family&apos;s budget:
        </p>

        {/* RESPONSIVE COMPARISON MATRIX (Desktop Table + Mobile Stacked Cards — Strictly Icon-Free) */}
        <div className="w-full bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden mb-6">
          {/* Desktop & Tablet Table */}
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#0c264d] text-white text-xs uppercase tracking-wider">
                  <th className="py-3.5 px-4 font-bold">Technology</th>
                  <th className="py-3.5 px-4 font-bold">Real-Time?</th>
                  <th className="py-3.5 px-4 font-bold">Indoors / Woods</th>
                  <th className="py-3.5 px-4 font-bold">Typical Cost</th>
                  <th className="py-3.5 px-4 font-bold">Best Use Case</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 text-xs text-slate-700">
                {techComparisonRows.map((row, index) => (
                  <tr
                    key={row.tech}
                    className={index % 2 === 1 ? 'bg-[#f4f4f4]/60' : 'bg-white'}
                  >
                    <td className="py-3.5 px-4 font-bold text-[#0c264d] align-top">
                      {row.tech}
                    </td>
                    <td className="py-3.5 px-4 align-top">{row.realtime}</td>
                    <td className="py-3.5 px-4 align-top">{row.indoorsWoods}</td>
                    <td className="py-3.5 px-4 align-top">{row.monthlyFee}</td>
                    <td className="py-3.5 px-4 align-top">{row.bestUse}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Stacked Comparison Cards (Zero Horizontal Squishing) */}
          <div className="block md:hidden divide-y divide-gray-200">
            {techComparisonRows.map((row, index) => (
              <div
                key={row.tech}
                className={`p-4 space-y-2 ${
                  index % 2 === 1 ? 'bg-[#f4f4f4]/60' : 'bg-white'
                }`}
              >
                <h3 className="text-[#0c264d] font-bold text-sm">{row.tech}</h3>
                <div className="space-y-1 text-xs text-slate-700 text-left">
                  <p>
                    <strong className="text-[#0c264d]">Real-Time:</strong> {row.realtime}
                  </p>
                  <p>
                    <strong className="text-[#0c264d]">Indoors / Woods:</strong> {row.indoorsWoods}
                  </p>
                  <p>
                    <strong className="text-[#0c264d]">Typical Cost:</strong> {row.monthlyFee}
                  </p>
                  <p>
                    <strong className="text-[#0c264d]">Best Use Case:</strong> {row.bestUse}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Icon-Free Broadsheet Monograph 2-Column Ledger: Funding & Layering */}
        <div className="w-full bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
          <div className="bg-[#0c264d] text-white px-6 py-3.5 flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-bold text-base text-white">
              Paying for Equipment &amp; Building a Practical Layered Plan
            </h3>
            <span className="inline-block max-w-full bg-[#0A9DC4] text-white text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
              Family Tips
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-gray-200">
            <div className="p-6 border-t-4 border-[#0c264d] space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-gray-100">
                <h4 className="text-[#0c264d] font-bold text-sm">
                  Medicaid Waivers, Grants &amp; Local Programs
                </h4>
                <span className="inline-block max-w-full bg-[#0c264d] text-white text-xs uppercase tracking-wider font-bold px-2.5 py-0.5 rounded whitespace-nowrap shrink-0">
                  Cost Support
                </span>
              </div>
              <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed text-left">
                <li>
                  <strong className="text-[#0c264d]">State Medicaid HCBS &amp; DD Waivers:</strong> Depending on your state, Home and Community-Based Services (HCBS) or Developmental Disability waivers may help cover GPS trackers, monthly monitoring fees, door alarms, fencing, or safety beds.
                </li>
                <li>
                  <strong className="text-[#0c264d]">Local law enforcement &amp; nonprofit grants:</strong> Many county sheriff&apos;s offices subsidize Project Lifesaver transmitters at no cost, and regional autism societies or national safety toolkits periodically award wandering-equipment grants.
                </li>
                <li>
                  <strong className="text-[#0c264d]">Health savings &amp; medical necessity letters:</strong> Ask your pediatrician or developmental specialist whether a written letter of medical necessity helps qualify safety beds or trackers for insurance, waiver, or HSA/FSA reimbursement.
                </li>
              </ul>
            </div>

            <div className="p-6 border-t-4 border-[#0A9DC4] bg-[#f4f4f4]/50 space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-gray-200">
                <h4 className="text-[#0c264d] font-bold text-sm">
                  How to Layer Tools Without Overwhelm
                </h4>
                <span className="inline-block max-w-full bg-[#0A9DC4] text-white text-xs uppercase tracking-wider font-bold px-2.5 py-0.5 rounded whitespace-nowrap shrink-0">
                  Start Simple
                </span>
              </div>
              <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed text-left">
                <li>
                  <strong className="text-[#0c264d]">Start with free, zero-wear layers:</strong> Register with your local police special-needs profile or Smart911, map nearby bodies of water, and install simple battery door chimes first.
                </li>
                <li>
                  <strong className="text-[#0c264d]">Match hardware to sensory tolerance:</strong> If wristbands trigger distress or removal, skip watches and look toward magnetic-lock undershirts, shoe insoles, or ankle RF transmitters instead.
                </li>
                <li>
                  <strong className="text-[#0c264d]">Pair tech with real-world skills:</strong> Combine trackers with adaptive swimming lessons, calm communication tools (AAC or ID cards), and a written &ldquo;Check Water First&rdquo; neighbor plan so technology is never your only safety net.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ===== BOTTOM BACK BUTTON ===== */}
      <div className="mt-8 mb-12 flex justify-end w-full clear-both">
        <button
          type="button"
          onClick={handleBack}
          className="bg-[#ffd166] hover:bg-[#0c264d] text-[#0c264d] hover:text-white font-normal py-3 px-6 rounded-lg transition-colors duration-200 flex items-center gap-2 whitespace-nowrap shrink-0 shadow-sm text-sm"
        >
          <span className="text-xl">←</span>
          {backLabel}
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
              1. Anderson, C., Law, J. K., Daniels, A., et al. (2012). Occurrence and Family Impact of Elopement in Children With Autism Spectrum Disorders. <i>Pediatrics</i>.
            </p>
            <p>
              2. Fields, V. L., Soke, G. N., Reynolds, A., et al. (2021). Pica, Autism, and Other Disabilities. <i>Pediatrics</i>.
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
              Apple Support. <i>AirTag, Find My Sharing, and Apple Watch For Your Kids Setup Guides</i>.
            </li>
            <li>
              Autism Society. <i>Safety in the Community &amp; First Responder Resources</i>.
            </li>
            <li>
              National Autism Association (NAA). <i>Big Red Safety Toolkit: Wandering Prevention and Response</i>.
            </li>
            <li>
              National Fire Protection Association (NFPA). <i>Home Fire Safety and Escape Planning for People With Disabilities</i>.
            </li>
            <li>
              Project Lifesaver International. <i>Radio-Frequency Search and Rescue Program Overview</i>.
            </li>
          </ul>
        </div>
      </div>
    </article>
  );
}