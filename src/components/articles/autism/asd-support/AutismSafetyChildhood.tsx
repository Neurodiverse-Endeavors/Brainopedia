import {
  Compass,
  Waves,
  Tag,
  Radio,
  Lock,
  AlertTriangle,
  Home,
  Flame,
  ShieldCheck,
  ClipboardCheck,
  Eye,
  Users,
} from 'lucide-react';
import { ImageWithFallback } from '../../../figma/ImageWithFallback';

interface AutismSafetyChildhoodProps {
  setCurrentArticle?: (article: string) => void;
}

const wanderingCards = [
  {
    title: 'Understand Why Elopement Happens',
    body: 'Wandering is rarely random. Most episodes fall into two patterns: goal-directed seeking (drawn to water, trains, open spaces, or a favorite store) or escape-driven bolting (fleeing painful noise, crowded rooms, or sudden transitions). Pinpointing what pulls or pushes your child away helps you address the underlying need alongside physical barriers.',
    inverted: false,
    Icon: Compass,
  },
  {
    title: 'Water Safety & Adaptive Swimming',
    body: 'Drowning is one of the leading causes of fatal injury among autistic children, especially during wandering episodes. Prioritize four-sided, self-latching pool fencing, map every pond, creek, or backyard pool near home and school, and seek autism-informed swim instruction focused on rolling to float and reaching the wall—while remembering that swim lessons supplement, rather than replace, supervision and barriers.',
    citation: '2',
    inverted: true,
    Icon: Waves,
  },
  {
    title: 'Sensory-Friendly ID & Tracking Options',
    body: 'Many autistic children quickly remove standard metal medical bracelets. Practical alternatives include shoe tags, iron-on clothing labels with a parent phone number, temporary safety tattoos for big outings, pocket-clipped or belt-loop GPS trackers, and local sheriff radio-frequency tracking programs (such as Project Lifesaver) where available.',
    inverted: true,
    Icon: Tag,
  },
  {
    title: 'First-Responder Profiles & Decal Trade-Offs',
    body: 'Many municipalities support voluntary dispatch registries (such as Smart911 or local autism alert forms) where families can share a current photo, communication style, calming cues, and nearby water hazards ahead of time. Weigh window or vehicle autism decals carefully: they can alert paramedics during a crash, though some families prefer interior visor cards to protect public privacy.',
    inverted: false,
    Icon: Radio,
  },
];

const homeHazardCards = [
  {
    title: 'Layered Exit Security Without Blocking Fire Escape',
    body: 'Use high-mounted flip locks, battery-powered door and window chimes (which sound an immediate alert whenever an exterior door opens), and window opening control devices (WOCDs) on upper floors. Avoid double-keyed deadbolts that require a key from the inside, as they can dangerously delay evacuation during a house fire.',
    inverted: false,
    Icon: Lock,
  },
  {
    title: 'Pica, Sensory Mouthing & Household Chemicals',
    body: 'Research shows autistic children experience significantly elevated rates of pica—eating or mouthing non-food items such as dirt, paper, small toys, magnets, or household supplies. Lock away medications, laundry pods, cleaning sprays, button batteries, and high-powered magnets; discuss persistent pica with a pediatrician to screen for iron or zinc deficiencies and explore safe food-grade chewables.',
    citation: '3',
    inverted: true,
    Icon: AlertTriangle,
  },
  {
    title: 'Sensory-Seeking & Indoor Physical Hazards',
    body: 'Walk through each room from a climber’s or sensory seeker’s perspective. Anchor tall bookcases, dressers, and televisions to wall studs; add stove knob covers and check that hot-water heaters are set near 120°F (49°C); tuck away loose cords; and channel intense movement needs into safer outlets like crash pads, indoor swings, or heavy work.',
    inverted: true,
    Icon: Home,
  },
  {
    title: 'Fire Alarms, Severe Weather & Sensory-Aware Drills',
    body: 'Piercing smoke alarms and flashing strobes often trigger freeze or hide responses—causing autistic children to crawl under beds or cover their ears rather than exit. Where local codes allow, consider low-frequency or voice-alert alarms, rehearse calm evacuation drills while wearing ear defenders, post a simple visual exit map, and keep a ready sensory go-bag near the door.',
    inverted: false,
    Icon: Flame,
  },
];

const outdoorAndAbductionRows = [
  {
    name: 'Parking Lots, Streets & Traffic Boundaries',
    tag: 'Outdoors',
    subtitle: 'Clear Visual Rules & Supportive Mobility Tools',
    stripe: 'bg-[#0c264d]',
    tagClass: 'bg-[#0c264d] text-[#2abcd4]',
    body: 'Busy parking lots combine roaring engines, sudden movement, and hard-to-read visual depth. Replace vague reminders like "be careful" with concrete physical anchors ("hands on the car door until I say walk" or "feet stop behind the painted curb"). During high-elopement phases, supportive wrist links or well-fitted child safety harnesses protect real-world access to parks and errands with dignity.',
  },
  {
    name: 'Crowds, Outings & Lost-Child Plans',
    tag: 'Community',
    subtitle: 'Outfit Photos, Quiet Zones & Separation Steps',
    stripe: 'bg-[#2abcd4]',
    tagClass: 'bg-[#2abcd4] text-[#0c264d]',
    body: 'Before visiting zoos, airports, festivals, or large stores, snap a quick full-body photo of your child in that day’s exact outfit so you can show staff immediately if separated. Point out the quiet decompression zone upon arrival and rehearse one clear separation plan—either freezing in place or approaching a uniformed employee or a parent with children.',
  },
  {
    name: 'Teach "Tricky People" Instead of "Stranger Danger"',
    tag: 'Abduction',
    subtitle: 'Concrete Behavior Cues Over Confusing Labels',
    stripe: 'bg-[#0c264d]',
    tagClass: 'bg-[#0c264d] text-[#2abcd4]',
    body: 'Literal thinkers are often confused by "never talk to strangers," since safe community helpers (cashiers, librarians, paramedics) are strangers while most harm involves someone familiar. Teach concrete "tricky behaviors" instead: safe adults do not ask kids for help finding a lost pet, do not ask kids to keep secrets from parents, do not offer unplanned rides or treats, and do not touch private areas.',
  },
  {
    name: 'Family Pickup Passwords & Visual Schedules',
    tag: 'Daily Routine',
    subtitle: 'Preventing Unplanned Pickups Clearly',
    stripe: 'bg-[#2abcd4]',
    tagClass: 'bg-[#2abcd4] text-[#0c264d]',
    body: 'Pick a simple family code word that any unexpected adult must share before your child ever goes with them, and post a daily visual pickup chart at home so your child knows who is arriving after school or therapy. Reassure your child explicitly that it is never rude to stay inside the building and check with a teacher when a pickup plan looks different.',
  },
];

const abusePreventionCards = [
  {
    title: 'Teach Bodily Autonomy Over Blind Compliance',
    body: 'Population studies indicate disabled and autistic children face significantly higher rates of maltreatment than non-disabled peers. Expecting children to always obey adults, accept forced hugs, or suppress physical discomfort weakens their natural safety instincts. Use accurate anatomical names for body parts early, honor small everyday "no" boundaries at home, and teach the clear difference between happy, short-term surprises and unsafe secrets.',
    citation: '4, 5',
    stripe: 'bg-[#0c264d]',
    Icon: ShieldCheck,
  },
  {
    title: 'Vet Schools, Therapies, Camps & Respite Transparently',
    body: 'Safe care settings welcome parent transparency. Ask providers about open-door observation policies, background screening, two-adult visibility during toileting or diapering, and written behavioral crisis rules—explicitly confirming that seclusion rooms and prone physical restraint are not used. Notice whether staff treat a child’s communication attempts and distress with patience rather than punishment.',
    stripe: 'bg-[#2abcd4]',
    Icon: ClipboardCheck,
  },
  {
    title: 'Spot Nonverbal Signs of Mistreatment Early',
    body: 'When a child is nonspeaking, minimally speaking, or struggles to recount past events, unsafe experiences usually surface through sudden shifts in behavior or body language. Take seriously sudden terror tied to a specific person, bus, or classroom; unexplained bruises or soreness; abrupt loss of communication or toileting skills; new sleep terrors; or sudden flinching and withdrawal.',
    stripe: 'bg-[#2abcd4]',
    Icon: Eye,
  },
  {
    title: 'Build a Safe Circle & Put Safety Words on AAC',
    body: 'Help your child identify three to five trusted adults across home, school, and extended family whom they can go to anytime without getting in trouble. For AAC users, ensure core safety vocabulary—"stop," "no," "hurt," "help," "unsafe," "private," and accurate body-part icons—is easy to reach on main pages. If mistreatment is suspected, document dates and observations calmly and contact local child protective services or a pediatric advocacy center promptly.',
    stripe: 'bg-[#0c264d]',
    Icon: Users,
  },
];

export function AutismSafetyChildhood({ setCurrentArticle }: AutismSafetyChildhoodProps) {
  const handleBackToSafety = () => {
    if (typeof window !== 'undefined') {
      sessionStorage.setItem('asdSupportPendingTab', 'safety');
    }
    setCurrentArticle?.('autism-support-safety');
  };

  const handleOpenWanderingTech = () => {
    if (typeof window !== 'undefined') {
      sessionStorage.setItem('asdWanderingReturnSource', 'childhood');
    }
    setCurrentArticle?.('autism-safety-wandering');
  };

  return (
    <article className="space-y-8 text-[#0c264d] font-spartan max-w-6xl mx-auto w-full min-w-0 animate-fadeIn">
      {/* ===== PAGE HEADER (H1 + SINGLE RESPONSIVE COMPACT BACK BUTTON ONLY) ===== */}
      <div className="pb-6 border-b-4 border-[#0c264d] mb-8 mt-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <h1 className="text-2xl lg:text-3xl font-normal text-[#0c264d] leading-tight min-w-0">
          Childhood Safety &amp; Protection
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
          SECTION 1: WANDERING, ELOPEMENT & WATER SAFETY (Cyan #2abcd4 — Centered Double-Ring Circle Badges Over Info)
      ========================================== */}
      <section className="bg-[#2abcd4]/20 border-2 border-[#2abcd4] rounded-xl p-6 shadow-sm flow-root">
        <p className="text-xs uppercase tracking-wider text-[#0c264d] font-bold text-center mb-1">
          Prism Beams: Wandering · Outdoors
        </p>
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Wandering, Elopement &amp; Water Safety
        </h2>

        <ImageWithFallback
          src="/images/autism/autism-support-safety-childhood-wandering.webp"
          alt="Editorial illustration showing layered wandering and water safety protections around a neighborhood home and water hazard"
          className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#2abcd4]"
        />

        <p className="w-full text-sm text-slate-700 leading-relaxed text-left mb-6">
          In childhood—and for high-support-needs youth and adults of any age—wandering (also called elopement) is often the highest-stakes everyday safety concern. A landmark pediatric survey found that roughly 49% of autistic children attempted to wander or bolt from a safe setting at least once after age four, with nearly a quarter missing long enough to raise serious alarm.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup> Effective protection layers understanding, water skills, physical alerts, and community preparation together:
        </p>

        {/* 4 Stacked-Icon Cards — Centered Smaller Double-Ring Circle Badges Over Info (Alternating Navy & Cyan) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
          {wanderingCards.map((item) => {
            const IconComponent = item.Icon;
            return (
              <div
                key={item.title}
                className="flex flex-col p-6 pt-7 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden"
              >
                <div
                  className={`absolute top-0 left-0 right-0 h-1.5 ${
                    item.inverted ? 'bg-[#2abcd4]' : 'bg-[#0c264d]'
                  }`}
                ></div>
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 mx-auto mb-3.5 ${
                    item.inverted
                      ? 'bg-[#2abcd4] text-[#0c264d] ring-[#0c264d]'
                      : 'bg-[#0c264d] text-[#2abcd4] ring-[#2abcd4]'
                  }`}
                >
                  <IconComponent
                    className={`w-5 h-5 ${
                      item.inverted ? 'text-[#0c264d]' : 'text-[#2abcd4]'
                    }`}
                    color={item.inverted ? '#0c264d' : '#2abcd4'}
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

        {/* Full-Width Deep-Dive Callout: Wandering Tech & Tracking Comparison */}
        <div className="mt-4 bg-white rounded-xl border border-gray-200 p-5 shadow-sm relative overflow-hidden">
          <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
          <div className="pl-2 space-y-2">
            <div className="flex flex-wrap items-center gap-2.5">
              <h3 className="text-[#0c264d] font-bold text-base">
                Compare Tracking Devices, Police RF Programs &amp; Apple Find My Options
              </h3>
              <span className="bg-[#0c264d] text-[#2abcd4] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded inline-block max-w-full whitespace-nowrap shrink-0">
                Deep Dive
              </span>
            </div>
            <p className="text-sm text-slate-700 leading-relaxed text-left">
              Explore a full side-by-side guide to Project Lifesaver and police radio-frequency networks, autism-specific GPS trackers (AngelSense, GPS SmartSole), kids&apos; cellular smartwatches, Apple Watch For Your Kids vs. AirTags, home alarms, enclosed safety beds, and Medicaid waiver funding.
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

      {/* ==========================================
          SECTION 2: "CHECK WATER FIRST" RESPONSE PLAN (Navy #0c264d — Strictly Icon-Free Architectural Bento)
      ========================================== */}
      <section className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root">
        <p className="text-xs uppercase tracking-wider text-[#0c264d] font-bold text-center mb-1">
          Emergency Action Plan
        </p>
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          &ldquo;Check Water First&rdquo;: The 5-Minute Wandering Response Plan
        </h2>

        <p className="w-full text-sm text-slate-700 leading-relaxed text-left mb-6">
          When an autistic child goes missing, panic makes it hard to remember what to say or where to look first. Writing down and sharing a simple response plan ahead of time saves critical minutes if an exit ever happens:
        </p>

        <div className="w-full space-y-4">
          {/* High-Contrast Navy Spotlight Band */}
          <div className="bg-[#0c264d] text-white rounded-xl px-5 py-3.5 shadow-sm flex flex-wrap items-center justify-between gap-3">
            <h3 className="font-bold text-base text-white">
              First 5 Minutes: Simultaneous Search &amp; Dispatch Protocol
            </h3>
            <span className="inline-block max-w-full bg-[#2abcd4] text-[#0c264d] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
              High Priority
            </span>
          </div>

          {/* Architectural Bento 2x2 Grid (Icon-Free inside Navy Outer Card) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex flex-col">
              <div className="bg-[#f4f4f4] px-5 py-3 border-b border-gray-200 flex items-center justify-between gap-2">
                <span className="text-xs uppercase tracking-wider font-bold text-[#0c264d]">
                  Emergency Dispatch
                </span>
                <span className="inline-block max-w-full bg-[#0c264d] text-[#2abcd4] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                  Call 911 Immediately
                </span>
              </div>
              <div className="p-5 flex-1">
                <h3 className="text-[#0c264d] font-bold text-base mb-1.5">
                  Do Not Wait to Call for Help
                </h3>
                <p className="text-xs text-slate-700 leading-relaxed text-left">
                  Call 911 right away rather than searching the neighborhood alone for 15 minutes first. Tell the dispatcher clearly: &ldquo;My child is autistic, is in immediate danger of drowning or traffic, and may not answer to their name.&rdquo;
                </p>
              </div>
            </div>

            <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex flex-col">
              <div className="bg-[#f4f4f4] px-5 py-3 border-b border-gray-200 flex items-center justify-between gap-2">
                <span className="text-xs uppercase tracking-wider font-bold text-[#0c264d]">
                  Search Priority
                </span>
                <span className="inline-block max-w-full bg-[#2abcd4] text-[#0c264d] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                  Water &amp; Tight Spaces
                </span>
              </div>
              <div className="p-5 flex-1">
                <h3 className="text-[#0c264d] font-bold text-base mb-1.5">
                  Search Water &amp; Hiding Spots Simultaneously
                </h3>
                <p className="text-xs text-slate-700 leading-relaxed text-left">
                  Assign one adult to search every nearby body of water—backyard pools, hot tubs, ponds, creeks, and drainage ditches—while another checks indoor hiding spots like closets, under beds, laundry rooms, and unlocked parked cars.
                </p>
              </div>
            </div>

            <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex flex-col">
              <div className="bg-[#f4f4f4] px-5 py-3 border-b border-gray-200 flex items-center justify-between gap-2">
                <span className="text-xs uppercase tracking-wider font-bold text-[#0c264d]">
                  Trusted Circle
                </span>
                <span className="inline-block max-w-full bg-[#2abcd4] text-[#0c264d] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                  Neighbor Network
                </span>
              </div>
              <div className="p-5 flex-1">
                <h3 className="text-[#0c264d] font-bold text-base mb-1.5">
                  Alert Pre-Briefed Neighbors
                </h3>
                <p className="text-xs text-slate-700 leading-relaxed text-left">
                  Introduce your child to trusted immediate neighbors ahead of time—especially anyone with a backyard pool, hot tub, or detached shed—and give them your cell number with permission to check their yard immediately if they receive a group alert text.
                </p>
              </div>
            </div>

            <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex flex-col">
              <div className="bg-[#f4f4f4] px-5 py-3 border-b border-gray-200 flex items-center justify-between gap-2">
                <span className="text-xs uppercase tracking-wider font-bold text-[#0c264d]">
                  Safe Reunion
                </span>
                <span className="inline-block max-w-full bg-[#0c264d] text-[#2abcd4] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
                  Calm Approach
                </span>
              </div>
              <div className="p-5 flex-1">
                <h3 className="text-[#0c264d] font-bold text-base mb-1.5">
                  Avoid Chasing, Sirens &amp; Shouting
                </h3>
                <p className="text-xs text-slate-700 leading-relaxed text-left">
                  Remind searchers and responders that flashing sirens, loud shouting, or sudden grabbing can trigger panic and cause a child to bolt into traffic or deeper water. Approach calmly at eye level using familiar phrases, visual cues, or a favorite snack or music clip.
                </p>
              </div>
            </div>
          </div>

          {/* Full-Width Icon-Free 3D Foundation Tile */}
          <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="pl-2 space-y-1">
              <h3 className="text-[#0c264d] font-bold text-base">
                Keep a Ready &ldquo;Fast-Share&rdquo; Profile Saved on Your Phone
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed text-left">
                Save one dedicated note or photo album containing a recent clear full-body photo, height and weight, how your child communicates (speaking, AAC, or nonspeaking), sensory triggers to avoid, favorite calming cues, and the top three to five nearby spots (parks, train tracks, ponds, or stores) they are drawn to most.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION 3: HOUSEHOLD, PICA & ENVIRONMENTAL HAZARDS (Cyan #2abcd4 — Centered Flat Rounded-Square Badges Over Info)
      ========================================== */}
      <section className="bg-[#2abcd4]/20 border-2 border-[#2abcd4] rounded-xl p-6 shadow-sm flow-root">
        <p className="text-xs uppercase tracking-wider text-[#0c264d] font-bold text-center mb-1">
          Prism Beams: Household · Environment
        </p>
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Household, Pica &amp; Environmental Safety
        </h2>

        <ImageWithFallback
          src="/images/autism/autism-support-safety-childhood-home.webp"
          alt="Illustration showing sensory-aware household safety upgrades including door chimes, secured cabinets, anchored furniture, and emergency ear defenders"
          className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#2abcd4]"
        />

        <p className="w-full text-sm text-slate-700 leading-relaxed text-left mb-6">
          Standard childproofing checklists often miss sensory-seeking behaviors, curiosity around locks, and how loud home emergency alarms affect autistic nervous systems. Adapting the home environment lowers daily stress for both kids and caregivers:
        </p>

        {/* 4 Stacked-Icon Cards — Centered Clean Flat Rounded-Square Badges Over Info (No Outer Rings, Dots, or Diamonds) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
          {homeHazardCards.map((item) => {
            const IconComponent = item.Icon;
            return (
              <div
                key={item.title}
                className="flex flex-col p-6 pt-7 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden"
              >
                <div
                  className={`absolute top-0 left-0 right-0 h-1.5 ${
                    item.inverted ? 'bg-[#2abcd4]' : 'bg-[#0c264d]'
                  }`}
                ></div>
                <div
                  className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 shadow-sm mx-auto mb-3.5 ${
                    item.inverted
                      ? 'bg-[#2abcd4] text-[#0c264d]'
                      : 'bg-[#0c264d] text-[#2abcd4]'
                  }`}
                >
                  <IconComponent
                    className={`w-5 h-5 ${
                      item.inverted ? 'text-[#0c264d]' : 'text-[#2abcd4]'
                    }`}
                    color={item.inverted ? '#0c264d' : '#2abcd4'}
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
          SECTION 4: OUTDOORS, COMMUNITY & ABDUCTION PREVENTION (Navy #0c264d — Strictly Icon-Free Split-Rail Dossier)
      ========================================== */}
      <section className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root">
        <p className="text-xs uppercase tracking-wider text-[#0c264d] font-bold text-center mb-1">
          Prism Beams: Outdoors · Abduction
        </p>
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Outdoors, Community Outings &amp; Abduction Prevention
        </h2>

        <p className="w-full text-sm text-slate-700 leading-relaxed text-left mb-6">
          Public spaces are full of unpredictable noise, traffic, and unwritten social rules. Replacing vague warnings with concrete visual boundaries and clear behavior rules helps autistic children enjoy outings safely:
        </p>

        {/* Icon-Free Split-Rail Dossier (4 / 8 Layout inside Navy Outer Card — Zero Inner Icons/Dots/Diamonds) */}
        <div className="w-full space-y-4">
          {outdoorAndAbductionRows.map((row) => (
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
          SECTION 5: ABUSE PREVENTION, AUTONOMY & CAREGIVER VETTING (Cyan #2abcd4 — Centered Bare Open High-Contrast Navy Icons Over Info)
      ========================================== */}
      <section className="bg-[#2abcd4]/20 border-2 border-[#2abcd4] rounded-xl p-6 shadow-sm flow-root">
        <p className="text-xs uppercase tracking-wider text-[#0c264d] font-bold text-center mb-1">
          Prism Beam: Abuse Prevention
        </p>
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Abuse Prevention, Bodily Autonomy &amp; Caregiver Vetting
        </h2>

        <ImageWithFallback
          src="/images/autism/autism-support-safety-childhood-autonomy.webp"
          alt="Warm editorial illustration symbolizing bodily autonomy, a trusted circle of supportive adults, and accessible AAC safety communication"
          className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#2abcd4]"
        />

        <p className="w-full text-sm text-slate-700 leading-relaxed text-left mb-6">
          Protecting autistic children from abuse requires looking beyond stranger warnings to everyday environments, therapy expectations, and communication access. Empowering a child to trust their own body and voice—whether spoken or through AAC—is one of the strongest lifelong safeguards a family can build:
        </p>

        {/* 4 Stacked-Icon Cards — Centered Bare Open High-Contrast Navy Icons Over Info + Top Stripes */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
          {abusePreventionCards.map((item) => {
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
          SECTION 6: HIGH SUPPORT NEEDS & SUSTAINABLE FAMILY SAFETY (Navy #0c264d — Strictly Icon-Free Broadsheet Monograph)
      ========================================== */}
      <section className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root">
        <p className="text-xs uppercase tracking-wider text-[#0c264d] font-bold text-center mb-1">
          Whole-Family Sustainability
        </p>
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Supporting High Support Needs Without Caregiver Burnout
        </h2>

        <p className="w-full text-sm text-slate-700 leading-relaxed text-left mb-6">
          Round-the-clock hypervigilance exhausts families quickly. Sustainable childhood safety pairs strong practical supports for high-support-needs children with realistic backup systems for parents and siblings:
        </p>

        {/* Icon-Free Broadsheet 2-Column Ledger (Strict Navy Outer Card Rule — Zero Inner Icons/Dots/Diamonds) */}
        <div className="w-full bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
          <div className="bg-[#0c264d] text-white px-6 py-3.5 flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-bold text-base text-white">
              Balancing Protection, Dignity &amp; Family Energy
            </h3>
            <span className="inline-block max-w-full bg-[#2abcd4] text-[#0c264d] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded whitespace-nowrap shrink-0">
              Practical Reality
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-gray-200">
            <div className="p-6 border-t-4 border-[#0c264d] space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-gray-100">
                <h4 className="text-[#0c264d] font-bold text-sm">
                  Nonspeaking &amp; High-Support-Needs Planning
                </h4>
                <span className="inline-block max-w-full bg-[#0c264d] text-[#2abcd4] text-xs uppercase tracking-wider font-bold px-2.5 py-0.5 rounded whitespace-nowrap shrink-0">
                  All Ages Apply
                </span>
              </div>
              <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed text-left">
                <li>
                  <strong className="text-[#0c264d]">Rule out hidden physical pain:</strong> Sudden increases in bolting, head-banging, or agitation often signal untreated dental pain, ear infections, acid reflux, or constipation rather than willful defiance.
                </li>
                <li>
                  <strong className="text-[#0c264d]">Explore funding for safety equipment:</strong> Many state Medicaid Home and Community-Based Services (HCBS) waivers, local autism societies, and community grants help fund backyard fencing, door alarms, safety beds, or tracking devices.
                </li>
                <li>
                  <strong className="text-[#0c264d]">Write safety supports into the IEP:</strong> Document elopement risks, supervision during bus and hallway transitions, and calm-down spaces formally inside school IEP or 504 plans.
                </li>
              </ul>
            </div>

            <div className="p-6 border-t-4 border-[#2abcd4] bg-[#f4f4f4]/50 space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-gray-200">
                <h4 className="text-[#0c264d] font-bold text-sm">
                  Protecting Parents &amp; Siblings Too
                </h4>
                <span className="inline-block max-w-full bg-[#2abcd4] text-[#0c264d] text-xs uppercase tracking-wider font-bold px-2.5 py-0.5 rounded whitespace-nowrap shrink-0">
                  Team Approach
                </span>
              </div>
              <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed text-left">
                <li>
                  <strong className="text-[#0c264d]">Name a clear &ldquo;on-duty&rdquo; adult at gatherings:</strong> Most wandering incidents happen during busy transitions or family parties when everyone assumes someone else is watching. Hand off supervision explicitly out loud.
                </li>
                <li>
                  <strong className="text-[#0c264d]">Keep siblings as siblings:</strong> Teach brothers and sisters how to alert an adult if a door opens, without placing adult-level life-safety responsibility on their shoulders.
                </li>
                <li>
                  <strong className="text-[#0c264d]">Revisit the plan every 6–12 months:</strong> As motor skills, reading ability, and independence grow, update locks, swim skills, and safety conversations so freedom expands alongside protection.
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
              1. Anderson, C., Law, J. K., Daniels, A., et al. (2012). Occurrence and Family Impact of Elopement in Children With Autism Spectrum Disorders. <i>Pediatrics</i>.
            </p>
            <p>
              2. Guan, J., &amp; Li, G. (2017). Injury Mortality in Individuals With Autism. <i>American Journal of Public Health</i>.
            </p>
            <p>
              3. Fields, V. L., Soke, G. N., Reynolds, A., et al. (2021). Pica, Autism, and Other Disabilities. <i>Pediatrics</i>.
            </p>
            <p>
              4. Jones, L., Bellis, M. A., Wood, S., et al. (2012). Prevalence and risk of violence against children with disabilities: a systematic review and meta-analysis of observational studies. <i>The Lancet</i>.
            </p>
            <p>
              5. McDonnell, C. G., Boan, A. D., Bradley, C. C., et al. (2019). Child maltreatment in autism spectrum disorder and intellectual disability: results from a population-based sample. <i>Journal of Child Psychology and Psychiatry</i>.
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
              American Academy of Pediatrics (AAP). <i>Drowning Prevention and Water Safety Guidance</i>.
            </li>
            <li>
              Autism Society. <i>Safety in the Community &amp; First Responder Resources</i>.
            </li>
            <li>
              Autistic Self Advocacy Network (ASAN). <i>Safety and Autonomy Resources for Autistic People and Families</i>.
            </li>
            <li>
              National Autism Association (NAA). <i>Big Red Safety Toolkit: Wandering Prevention and Response</i>.
            </li>
            <li>
              National Fire Protection Association (NFPA). <i>Fire Safety Planning for People With Disabilities</i>.
            </li>
          </ul>
        </div>
      </div>
    </article>
  );
}