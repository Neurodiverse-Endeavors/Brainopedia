import { ImageWithFallback } from '../../../figma/ImageWithFallback';
import {
  Volume2,
  Sun,
  Eye,
  Hand,
  Ban,
  SlidersHorizontal,
  HeartHandshake,
  Users,
  MessageSquare,
  Sparkles,
} from 'lucide-react';

interface EnvironmentalContentProps {
  setCurrentArticle?: (article: string) => void;
}

const structureDomains = [
  {
    name: 'Physical Space & Sensory Zoning',
    tag: 'Spatial Clarity',
    subtitle: 'TEACCH Physical Organization & ASPECTSS™ Zoning',
    citation: '2, 6, 10',
    stripe: 'bg-[#0c264d]',
    tagClass: 'bg-[#0c264d] text-[#2abcd4]',
    items: [
      {
        lead: 'Single-purpose activity zones:',
        text: 'Group spaces by sensory load and function—separating focused work, active play, dining, and calm decompression—so the room itself signals what happens there without repeated verbal reminders.',
      },
      {
        lead: 'Transition buffers between zones:',
        text: 'Add small "in-between" spots (a bench by the entryway, a quiet alcove outside a busy living room or office floor) to give the nervous system a brief recalibration step when moving from high-stimulation to low-stimulation areas.',
      },
      {
        lead: 'Visual labels & clear storage:',
        text: 'Use photo, icon, or high-contrast text labels on drawers, pantry bins, cubbies, and switches so finding or putting away items does not drain working memory.',
      },
      {
        lead: 'Consistent layouts & predictable seating:',
        text: 'Keep furniture, desks, and shared seating stable—and give advance visual or verbal notice before rearranging a room or changing a seat assignment.',
      },
    ],
  },
  {
    name: 'Scheduling, Pacing & Transition Supports',
    tag: 'Predictability',
    subtitle: 'Visual Timelines, Buffers & Change Preparation',
    citation: '2, 9',
    stripe: 'bg-[#2abcd4]',
    tagClass: 'bg-[#2abcd4] text-[#0c264d]',
    items: [
      {
        lead: 'Visual & digital schedules with clear endpoints:',
        text: 'Use First–Then boards, wall checklists, or calendar apps that show sequence and exactly when a task or outing ends—open-ended waiting is far more taxing than structured time.',
      },
      {
        lead: 'Proactive sensory & recovery breaks:',
        text: 'Schedule brief quiet breaks into the day before overload builds, rather than waiting until distress forces an abrupt shutdown.',
      },
      {
        lead: 'Flexible timing & crowd avoidance:',
        text: 'Where possible, adjust arrival times, errands, or work hours to bypass peak traffic, loud lunch rushes, or crowded transit.',
      },
      {
        lead: 'Structured advance notice of changes:',
        text: 'Share written agendas ahead of meetings or events, and when plans shift unexpectedly, state clearly what changed, why it changed, and what is staying the same.',
      },
    ],
  },
  {
    name: 'Clear & Low-Friction Communication',
    tag: 'Expectations',
    subtitle: 'Written Anchors & Asynchronous Options',
    citation: '9, 11',
    stripe: 'bg-[#0c264d]',
    tagClass: 'bg-[#0c264d] text-[#2abcd4]',
    items: [
      {
        lead: 'Written instructions alongside verbal requests:',
        text: 'Follow spoken explanations with concise bulleted steps, checklists, or recap emails so auditory processing fatigue never causes missed details.',
      },
      {
        lead: 'Asynchronous communication over surprise calls:',
        text: 'Offer email, text messaging, or online booking portals instead of phone-only systems or unexpected drop-in conversations that demand instant verbal processing.',
      },
      {
        lead: 'Explicit, literal expectations:',
        text: 'State deadlines, priorities, dress codes, and social rules directly rather than relying on hints, sarcasm, or unspoken assumptions.',
      },
      {
        lead: 'Predictable, agenda-based check-ins:',
        text: 'Hold regular brief check-ins at a set time with the topic shared beforehand so feedback feels steady and safe rather than surprising.',
      },
    ],
  },
];

export function EnvironmentalContent({ setCurrentArticle }: EnvironmentalContentProps) {
  return (
    <article className="space-y-8 text-[#0c264d] font-spartan max-w-full w-full min-w-0 animate-fadeIn">
      {/* ==========================================
          SECTION 1: SENSORY ACCOMMODATIONS (Cyan #2abcd4 + Navy #0c264d — Double-Ring Circles & Squares)
      ========================================== */}
      <section className="bg-[#2abcd4]/20 border-2 border-[#2abcd4] rounded-xl p-6 shadow-sm flow-root">
        <p className="text-xs uppercase tracking-wider text-[#0c264d] font-bold text-center mb-1">
          Physical &amp; Sensory Design
        </p>
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Environmental Modifications and Accommodations
        </h2>

        <ImageWithFallback
          src="/images/autism/autism-support-EnviroSupptab-5things.webp"
          alt="5 sensory supports"
          className="block mx-auto w-full max-w-xl h-auto mb-6 rounded-lg shadow-sm border border-[#2abcd4]"
        />

        <p className="w-full text-sm text-slate-700 leading-relaxed text-left mb-8">
          Research indicates that roughly 95% of autistic children show measurable sensory processing differences compared with non-autistic peers,<sup className="text-[#10b981] font-bold ml-[2px] text-[10px] whitespace-nowrap leading-none">1</sup> and qualitative studies confirm that unpredictable noise, harsh lighting, strong odors, and visual clutter remain major barriers well into adulthood.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px] whitespace-nowrap leading-none">11</sup> Modifying the built environment—drawing on evidence-based sensory design frameworks such as Mostafa&apos;s <strong>Autism ASPECTSS™ Design Index</strong> (Acoustics, Spatial Sequencing, Escape Spaces, Compartmentalization, Transitions, Sensory Zoning, and Safety)—lowers nervous-system load and directly supports participation and well-being.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px] whitespace-nowrap leading-none">5, 6, 10</sup>
        </p>

        <h3 className="text-[#0c264d] font-bold mb-5 text-lg text-center">
          Sensory Accommodations
        </h3>

        {/* 2x2 Grid — Top Row: Double-Ring Circles | Bottom Row: Double-Ring Rounded Squares (Navy & Cyan Inverted Twins) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
          {/* Card 1: Standard Double-Ring Circle (Navy + Cyan Ring) */}
          <div className="p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden flex flex-col">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="flex items-center gap-3.5 mb-3.5 pr-2">
              <div className="w-10 h-10 rounded-full bg-[#0c264d] text-[#2abcd4] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#2abcd4]">
                <Volume2 className="w-5 h-5 text-[#2abcd4]" color="#2abcd4" strokeWidth={2.25} />
              </div>
              <div>
                <h4 className="text-[#0c264d] font-bold text-sm leading-snug">
                  Sound &amp; Acoustics<sup className="text-[#10b981] font-bold ml-[2px] text-[10px] whitespace-nowrap leading-none">6, 10</sup>
                </h4>
                <p className="text-xs text-slate-600 text-left">
                  Cutting background hum, echo &amp; sudden auditory spikes
                </p>
              </div>
            </div>
            <div className="space-y-2.5 pr-2 flex-1 flex flex-col">
              <div className="flex items-start gap-2.5">
                <div className="w-2.5 h-2.5 rotate-45 bg-[#0c264d] mt-1 shrink-0"></div>
                <span className="text-xs text-slate-700 leading-relaxed text-left">
                  <strong className="text-[#0c264d]">Personal sound buffers:</strong> Keep active noise-canceling (ANC) headphones, passive ear defenders, or filtered earplugs (which soften crowd hum while keeping voices audible) readily available without stigma.
                </span>
              </div>
              <div className="flex items-start gap-2.5">
                <div className="w-2.5 h-2.5 rotate-45 bg-[#2abcd4] mt-1 shrink-0"></div>
                <span className="text-xs text-slate-700 leading-relaxed text-left">
                  <strong className="text-[#0c264d]">Dedicated &ldquo;escape spaces&rdquo;:</strong> Designate a calm, low-decibel corner, bedroom nook, or quiet office pod where someone can step away voluntarily to reset before overload escalates.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px] whitespace-nowrap leading-none">6</sup>
                </span>
              </div>
              <div className="flex items-start gap-2.5">
                <div className="w-2.5 h-2.5 rotate-45 bg-[#0c264d] mt-1 shrink-0"></div>
                <span className="text-xs text-slate-700 leading-relaxed text-left">
                  <strong className="text-[#0c264d]">Acoustic softening:</strong> Dampen hard-surface echo using area rugs, upholstered furniture, heavy curtains, cork/felt acoustic wall panels, and felt pads or glides under chair legs.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px] whitespace-nowrap leading-none">6, 10</sup>
                </span>
              </div>
              <div className="flex items-start gap-2 bg-[#f4f4f4]/70 border-l-2 border-[#0c264d] rounded-r-md px-2.5 py-2 mt-auto pt-2">
                <Ban className="w-3.5 h-3.5 text-[#0c264d] mt-0.5 shrink-0" color="#0c264d" strokeWidth={2.25} />
                <span className="text-xs text-[#0c264d] font-bold leading-relaxed text-left">
                  Avoid unexpected loud bells, sirens, PA announcements, or high-decibel hand dryers when possible—use advance warnings, visual alerts, or paper towels instead.
                </span>
              </div>
            </div>
          </div>

          {/* Card 2: Inverted Twin Double-Ring Circle (Cyan + Navy Ring) */}
          <div className="p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden flex flex-col">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]"></div>
            <div className="flex items-center gap-3.5 mb-3.5 pr-2">
              <div className="w-10 h-10 rounded-full bg-[#2abcd4] text-[#0c264d] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0c264d]">
                <Sun className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
              </div>
              <div>
                <h4 className="text-[#0c264d] font-bold text-sm leading-snug">
                  Lighting &amp; Glare Control<sup className="text-[#10b981] font-bold ml-[2px] text-[10px] whitespace-nowrap leading-none">10, 11</sup>
                </h4>
                <p className="text-xs text-slate-600 text-left">
                  Reducing invisible flicker, glare &amp; eye-strain headaches
                </p>
              </div>
            </div>
            <div className="space-y-2.5 pr-2 flex-1 flex flex-col">
              <div className="flex items-start gap-2.5">
                <div className="w-2.5 h-2.5 rotate-45 bg-[#2abcd4] mt-1 shrink-0"></div>
                <span className="text-xs text-slate-700 leading-relaxed text-left">
                  <strong className="text-[#0c264d]">Diffused natural daylight:</strong> Pair windows with glare-reducing roller shades or translucent curtains so rooms stay bright without blinding sun patches or harsh shadow stripes.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px] whitespace-nowrap leading-none">10</sup>
                </span>
              </div>
              <div className="flex items-start gap-2.5">
                <div className="w-2.5 h-2.5 rotate-45 bg-[#0c264d] mt-1 shrink-0"></div>
                <span className="text-xs text-slate-700 leading-relaxed text-left">
                  <strong className="text-[#0c264d]">Warm, flicker-free task lighting:</strong> Use adjustable desk or floor lamps with warm-spectrum, flicker-free LED bulbs (2700K–3000K) and dimmer switches so each person controls brightness at their seat.
                </span>
              </div>
              <div className="flex items-start gap-2.5">
                <div className="w-2.5 h-2.5 rotate-45 bg-[#2abcd4] mt-1 shrink-0"></div>
                <span className="text-xs text-slate-700 leading-relaxed text-left">
                  <strong className="text-[#0c264d]">Portable light buffers:</strong> In public stores or offices where overheads cannot be changed, light-filtering lenses (such as FL-41 tint), brimmed hats, or fabric light covers over ceiling panels lower glare quickly.
                </span>
              </div>
              <div className="flex items-start gap-2 bg-[#f4f4f4]/70 border-l-2 border-[#0c264d] rounded-r-md px-2.5 py-2 mt-auto pt-2">
                <Ban className="w-3.5 h-3.5 text-[#0c264d] mt-0.5 shrink-0" color="#0c264d" strokeWidth={2.25} />
                <span className="text-xs text-[#0c264d] font-bold leading-relaxed text-left">
                  Avoid buzzing, flickering overhead fluorescent tubes and exposed glare bulbs—subtle ballast flicker and hum are among the most frequently reported triggers of autistic headaches and fatigue.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px] whitespace-nowrap leading-none">11</sup>
                </span>
              </div>
            </div>
          </div>

          {/* Card 3: Inverted Twin Double-Ring Rounded Square (Cyan + Navy Ring) */}
          <div className="p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden flex flex-col">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]"></div>
            <div className="flex items-center gap-3.5 mb-3.5 pr-2">
              <div className="w-10 h-10 rounded-lg bg-[#2abcd4] text-[#0c264d] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0c264d]">
                <Eye className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
              </div>
              <div>
                <h4 className="text-[#0c264d] font-bold text-sm leading-snug">
                  Visual Calm &amp; Spatial Order<sup className="text-[#10b981] font-bold ml-[2px] text-[10px] whitespace-nowrap leading-none">6, 10</sup>
                </h4>
                <p className="text-xs text-slate-600 text-left">
                  Lowering visual clutter so attention goes to the task
                </p>
              </div>
            </div>
            <div className="space-y-2.5 pr-2 flex-1 flex flex-col">
              <div className="flex items-start gap-2.5">
                <div className="w-2.5 h-2.5 rotate-45 bg-[#2abcd4] mt-1 shrink-0"></div>
                <span className="text-xs text-slate-700 leading-relaxed text-left">
                  <strong className="text-[#0c264d]">Low-glare, muted palettes:</strong> Choose matte, low-saturation wall finishes (soft neutrals, calm blues, or warm beige) that absorb glare rather than visually competing for attention.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px] whitespace-nowrap leading-none">10</sup>
                </span>
              </div>
              <div className="flex items-start gap-2.5">
                <div className="w-2.5 h-2.5 rotate-45 bg-[#0c264d] mt-1 shrink-0"></div>
                <span className="text-xs text-slate-700 leading-relaxed text-left">
                  <strong className="text-[#0c264d]">Closed storage to tame visual &ldquo;noise&rdquo;:</strong> Store supplies inside opaque bins, cabinets, or behind simple fabric curtains so open shelves do not flood peripheral vision.
                </span>
              </div>
              <div className="flex items-start gap-2.5">
                <div className="w-2.5 h-2.5 rotate-45 bg-[#2abcd4] mt-1 shrink-0"></div>
                <span className="text-xs text-slate-700 leading-relaxed text-left">
                  <strong className="text-[#0c264d]">Clear visual boundaries (compartmentalization):</strong> Arrange bookshelves, area rugs, or low dividers to define distinct activity zones and sightlines.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px] whitespace-nowrap leading-none">2, 6</sup>
                </span>
              </div>
              <div className="flex items-start gap-2 bg-[#f4f4f4]/70 border-l-2 border-[#0c264d] rounded-r-md px-2.5 py-2 mt-auto pt-2">
                <Ban className="w-3.5 h-3.5 text-[#0c264d] mt-0.5 shrink-0" color="#0c264d" strokeWidth={2.25} />
                <span className="text-xs text-[#0c264d] font-bold leading-relaxed text-left">
                  Avoid high-contrast geometric rugs, busy patterned wallpaper, flashing screen savers, or floor-to-ceiling wall clutter in focus and rest areas.
                </span>
              </div>
            </div>
          </div>

          {/* Card 4: Standard Double-Ring Rounded Square (Navy + Cyan Ring) */}
          <div className="p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden flex flex-col">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="flex items-center gap-3.5 mb-3.5 pr-2">
              <div className="w-10 h-10 rounded-lg bg-[#0c264d] text-[#2abcd4] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#2abcd4]">
                <Hand className="w-5 h-5 text-[#2abcd4]" color="#2abcd4" strokeWidth={2.25} />
              </div>
              <div>
                <h4 className="text-[#0c264d] font-bold text-sm leading-snug">
                  Smell, Tactile &amp; Body Comfort<sup className="text-[#10b981] font-bold ml-[2px] text-[10px] whitespace-nowrap leading-none">1, 11</sup>
                </h4>
                <p className="text-xs text-slate-600 text-left">
                  Honoring scent sensitivity, clothing comfort &amp; posture needs
                </p>
              </div>
            </div>
            <div className="space-y-2.5 pr-2 flex-1 flex flex-col">
              <div className="flex items-start gap-2.5">
                <div className="w-2.5 h-2.5 rotate-45 bg-[#0c264d] mt-1 shrink-0"></div>
                <span className="text-xs text-slate-700 leading-relaxed text-left">
                  <strong className="text-[#0c264d]">Fragrance-free air &amp; cleaning routines:</strong> Choose unscented laundry detergents, hand soaps, and cleaners, ventilate cooking odors, and skip plug-in air fresheners or heavy perfumes.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px] whitespace-nowrap leading-none">11</sup>
                </span>
              </div>
              <div className="flex items-start gap-2.5">
                <div className="w-2.5 h-2.5 rotate-45 bg-[#2abcd4] mt-1 shrink-0"></div>
                <span className="text-xs text-slate-700 leading-relaxed text-left">
                  <strong className="text-[#0c264d]">Sensory-friendly clothing &amp; dress codes:</strong> Support tag-free, flat-seam, breathable fabrics, layered temperature options, and flexible school or workplace dress standards.
                </span>
              </div>
              <div className="flex items-start gap-2.5">
                <div className="w-2.5 h-2.5 rotate-45 bg-[#0c264d] mt-1 shrink-0"></div>
                <span className="text-xs text-slate-700 leading-relaxed text-left">
                  <strong className="text-[#0c264d]">Flexible seating &amp; proprioceptive input:</strong> Offer wobble stools, footrests, rocking chairs, floor cushions, or subtle fidgets so movement supports posture and focus.
                </span>
              </div>
              <div className="flex items-start gap-2 bg-[#f4f4f4]/70 border-l-2 border-[#0c264d] rounded-r-md px-2.5 py-2 mt-auto pt-2">
                <Ban className="w-3.5 h-3.5 text-[#0c264d] mt-0.5 shrink-0" color="#0c264d" strokeWidth={2.25} />
                <span className="text-xs text-[#0c264d] font-bold leading-relaxed text-left">
                  Avoid forcing contact with aversive textures (scratchy uniforms, wet foam, loud sticky tape) or surprise light touch—ask before hugging, tapping shoulders, or handing over unfamiliar materials.
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Wide Note Callout — Bare Open High-Contrast Icon */}
        <div className="mt-5 w-full flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
          <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
          <SlidersHorizontal
            className="w-6 h-6 text-[#0c264d] shrink-0 mt-0.5 ml-2"
            color="#0c264d"
            strokeWidth={2.25}
          />
          <p className="text-xs text-slate-700 leading-relaxed text-left">
            <strong className="text-[#0c264d]">Individualized Sensory Profiles Matter:</strong> Sensory needs vary widely from person to person—and even from day to day depending on fatigue and stress. An input that regulates one autistic person (such as a weighted lap pad or steady background music) may overwhelm another. Building a personalized sensory profile together—and giving the person direct control over light, sound, and exit options—produces the largest gains in comfort and participation.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px] whitespace-nowrap leading-none">1, 10, 11</sup>
          </p>
        </div>
      </section>

      {/* ==========================================
          SECTION 2: STRUCTURE AND PREDICTABILITY (Navy #0c264d — Strictly Icon-Free Split-Rail Dossier)
      ========================================== */}
      <section className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root">
        <p className="text-xs uppercase tracking-wider text-[#0c264d] font-bold text-center mb-1">
          Visual Clarity &amp; Low-Anxiety Routines
        </p>
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Structure and Predictability
        </h2>

        <ImageWithFallback
          src="/images/autism/autism-support-EnviroSupptab-VisualSupports.webp"
          alt="eyeball to signify visual supports"
          className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#0c264d]"
        />

        <p className="w-full text-sm text-slate-700 leading-relaxed text-left mb-8">
          Unpredictability forces the brain to stay on constant high alert. Decades of research on <strong>Structured TEACCHing</strong> and national evidence reviews confirm that visual supports, clear physical organization, and antecedent environmental adjustments are established evidence-based practices that lower anxiety, ease transitions, and build genuine independence across home, school, and work.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px] whitespace-nowrap leading-none">2, 9</sup>
        </p>

        {/* Icon-Free Split-Rail Dossier (4 / 8 Layout — Strict Navy Outer Card Rule: Zero Inner Icons/Dots/Diamonds) */}
        <div className="w-full space-y-4">
          {structureDomains.map((domain) => (
            <div
              key={domain.name}
              className="bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-gray-200"
            >
              <div className={`absolute left-0 top-0 bottom-0 w-1.5 ${domain.stripe}`}></div>
              <div className="lg:col-span-4 min-w-0 bg-[#f4f4f4]/70 p-5 pl-6 flex flex-col justify-center gap-2">
                <span
                  className={`${domain.tagClass} text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded inline-block max-w-full whitespace-nowrap shrink-0 self-start`}
                >
                  {domain.tag}
                </span>
                <h3 className="text-[#0c264d] font-bold text-base">
                  {domain.name}
                  <sup className="text-[#10b981] font-bold ml-[2px] text-[10px] whitespace-nowrap leading-none">
                    {domain.citation}
                  </sup>
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed text-left">
                  {domain.subtitle}
                </p>
              </div>
              <div className="lg:col-span-8 min-w-0 p-5 divide-y divide-gray-100">
                {domain.items.map((item, idx) => (
                  <p
                    key={item.lead}
                    className={`text-xs text-slate-700 leading-relaxed text-left ${
                      idx === 0 ? 'pb-2.5' : idx === domain.items.length - 1 ? 'pt-2.5' : 'py-2.5'
                    }`}
                  >
                    <strong className="text-[#0c264d]">{item.lead}</strong> {item.text}
                  </p>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ==========================================
          SECTION 3: THE SOCIAL & COMMUNICATIVE ENVIRONMENT (Cyan #2abcd4 — Wide Horizontal Feature Blocks with Clean Rounded-Square Badges)
      ========================================== */}
      <section className="bg-[#2abcd4]/20 border-2 border-[#2abcd4] rounded-xl p-6 shadow-sm flow-root">
        <p className="text-xs uppercase tracking-wider text-[#0c264d] font-bold text-center mb-1">
          People, Pacing &amp; Access
        </p>
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          The Social &amp; Communicative Environment
        </h2>

        <ImageWithFallback
          src="/images/autism/autism-support-EnviroSupptab-communication-bubbles.webp"
          alt="Communication bubbles to signify communication supports"
          className="block mx-auto w-full max-w-xl h-auto mb-6 rounded-lg shadow-sm border border-[#2abcd4]"
        />

        <p className="w-full text-sm text-slate-700 leading-relaxed text-left mb-8">
          An environment isn&apos;t only walls, lighting, and furniture—it is also shaped by the people, communication tools, and unspoken social rules surrounding an autistic person. Landmark clinical trials and peer-interaction studies show that adapting how the <em>social environment</em> communicates produces durable, affirming gains:
        </p>

        {/* Wide Horizontal Feature Blocks — Consistent Flat Unringed Rounded-Square Badges (Alternating Cyan & Navy) */}
        <div className="w-full space-y-4">
          {/* Card 1: Inverted Twin Rounded Square (Cyan + Navy Icon) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]"></div>
            <div className="w-10 h-10 rounded-lg bg-[#2abcd4] text-[#0c264d] flex items-center justify-center shrink-0 shadow-sm mt-0.5">
              <HeartHandshake className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
            </div>
            <div className="pr-2 flex-1 min-w-0 space-y-2">
              <div className="flex flex-wrap items-center gap-2.5">
                <h3 className="text-[#0c264d] font-bold text-base">
                  Adult Synchrony &amp; Processing Wait Time<sup className="text-[#10b981] font-bold ml-[2px] text-[10px] whitespace-nowrap leading-none">7</sup>
                </h3>
                <span className="inline-block max-w-full text-xs uppercase tracking-wider font-bold px-2.5 py-0.5 rounded bg-[#2abcd4]/25 text-[#0c264d]">
                  PACT Trial Evidence
                </span>
              </div>
              <p className="text-sm text-slate-700 leading-relaxed text-left">
                Instead of drilling a child to perform scripted responses, the landmark <strong>PACT trial</strong> trained caregivers to adapt to the child&apos;s pace, notice subtle communicative bids, and respond synchronously—producing lasting multi-year gains in parent-child communication.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px] whitespace-nowrap leading-none">7</sup>
              </p>
              <p className="text-xs text-slate-700 leading-relaxed text-left pt-2 border-t border-gray-100">
                <strong className="text-[#0c264d]">What to do in daily life:</strong> Pause 5 to 10 seconds after asking a question instead of rephrasing rapidly, follow the person&apos;s genuine interests as conversation bridges, and reduce competing background talk when sharing important information.
              </p>
            </div>
          </div>

          {/* Card 2: Standard Rounded Square (Navy + Cyan Icon) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="w-10 h-10 rounded-lg bg-[#0c264d] text-[#2abcd4] flex items-center justify-center shrink-0 shadow-sm mt-0.5">
              <Users className="w-5 h-5 text-[#2abcd4]" color="#2abcd4" strokeWidth={2.25} />
            </div>
            <div className="pr-2 flex-1 min-w-0 space-y-2">
              <div className="flex flex-wrap items-center gap-2.5">
                <h3 className="text-[#0c264d] font-bold text-base">
                  Peer Affinity Spaces &amp; The Double Empathy Problem<sup className="text-[#10b981] font-bold ml-[2px] text-[10px] whitespace-nowrap leading-none">3, 8</sup>
                </h3>
                <span className="inline-block max-w-full text-xs uppercase tracking-wider font-bold px-2.5 py-0.5 rounded bg-[#0c264d] text-[#2abcd4]">
                  Peer Connection
                </span>
              </div>
              <p className="text-sm text-slate-700 leading-relaxed text-left">
                Building on Damian Milton&apos;s <strong>Double Empathy Problem</strong>—the insight that communication breakdowns are two-way mismatches between different neurotypes rather than one-sided deficits—controlled experiments show that autistic-to-autistic peer groups transfer information just as effectively as non-autistic groups while reporting stronger comfort and rapport.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px] whitespace-nowrap leading-none">3, 8</sup>
              </p>
              <p className="text-xs text-slate-700 leading-relaxed text-left pt-2 border-t border-gray-100">
                <strong className="text-[#0c264d]">What to do in daily life:</strong> Seek out neurodivergent-friendly clubs, hobby groups (coding, tabletop games, robotics, art, animals, nature walks), and parallel-activity hangouts where shared passions anchor belonging without forced small talk.
              </p>
            </div>
          </div>

          {/* Card 3: Inverted Twin Rounded Square (Cyan + Navy Icon) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]"></div>
            <div className="w-10 h-10 rounded-lg bg-[#2abcd4] text-[#0c264d] flex items-center justify-center shrink-0 shadow-sm mt-0.5">
              <MessageSquare className="w-5 h-5 text-[#0c264d]" color="#0c264d" strokeWidth={2.25} />
            </div>
            <div className="pr-2 flex-1 min-w-0 space-y-2">
              <div className="flex flex-wrap items-center gap-2.5">
                <h3 className="text-[#0c264d] font-bold text-base">
                  Multimodal Communication Access (AAC, Text &amp; Cue Cards)<sup className="text-[#10b981] font-bold ml-[2px] text-[10px] whitespace-nowrap leading-none">4, 9</sup>
                </h3>
                <span className="inline-block max-w-full text-xs uppercase tracking-wider font-bold px-2.5 py-0.5 rounded bg-[#2abcd4]/25 text-[#0c264d]">
                  All Modes Honored
                </span>
              </div>
              <p className="text-sm text-slate-700 leading-relaxed text-left">
                Randomized trials demonstrate that providing immediate environmental access to Speech-Generating Devices (Augmentative and Alternative Communication, or AAC) does not delay speech—it accelerates spontaneous spoken and communicative output and expands autonomy.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px] whitespace-nowrap leading-none">4, 9</sup>
              </p>
              <p className="text-xs text-slate-700 leading-relaxed text-left pt-2 border-t border-gray-100">
                <strong className="text-[#0c264d]">What to do in daily life:</strong> Keep AAC devices charged and within reach in every room, and normalize text apps, chat boxes, or simple break/help cards for speaking autistic youth and adults too—especially during sensory overload when verbal speech temporarily drops.
              </p>
            </div>
          </div>

          {/* Card 4: Standard Rounded Square (Navy + Cyan Icon) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="w-10 h-10 rounded-lg bg-[#0c264d] text-[#2abcd4] flex items-center justify-center shrink-0 shadow-sm mt-0.5">
              <Sparkles className="w-5 h-5 text-[#2abcd4]" color="#2abcd4" strokeWidth={2.25} />
            </div>
            <div className="pr-2 flex-1 min-w-0 space-y-2">
              <div className="flex flex-wrap items-center gap-2.5">
                <h3 className="text-[#0c264d] font-bold text-base">
                  Lowering Masking Pressure &amp; Social Fatigue<sup className="text-[#10b981] font-bold ml-[2px] text-[10px] whitespace-nowrap leading-none">8, 11</sup>
                </h3>
                <span className="inline-block max-w-full text-xs uppercase tracking-wider font-bold px-2.5 py-0.5 rounded bg-[#0c264d] text-[#2abcd4]">
                  Psychological Safety
                </span>
              </div>
              <p className="text-sm text-slate-700 leading-relaxed text-left">
                Constantly suppressing stimming, forcing eye contact, and guessing unwritten social norms drains enormous cognitive energy and accelerates autistic burnout.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px] whitespace-nowrap leading-none">11</sup>
              </p>
              <p className="text-xs text-slate-700 leading-relaxed text-left pt-2 border-t border-gray-100">
                <strong className="text-[#0c264d]">What to do in daily life:</strong> Welcome harmless self-regulatory movement (rocking, fidgeting, doodling while listening), treat camera-optional or chat-enabled virtual meetings as normal, and never equate avoided eye contact with disrespect or inattention.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION 4: ACROSS SETTINGS & KEY PRINCIPLE (Navy #0c264d — Strictly Icon-Free 3D Accent Cards)
      ========================================== */}
      <section className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm flow-root">
        <p className="text-xs uppercase tracking-wider text-[#0c264d] font-bold text-center mb-1">
          Across Everyday Settings
        </p>
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Putting Environmental Support Into Practice
        </h2>

        <div className="w-full space-y-4">
          {/* 2-Column Icon-Free 3D Cards (Zero Inner Icons/Dots/Diamonds) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
              <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
              <div className="pl-2 space-y-2">
                <h3 className="text-[#0c264d] font-bold text-base border-b border-gray-100 pb-1.5">
                  Home, Errands &amp; Community Spaces
                </h3>
                <div className="divide-y divide-gray-100 text-xs text-slate-700 leading-relaxed text-left">
                  <p className="pb-2">
                    <strong className="text-[#0c264d]">Build a go-bag sensory kit:</strong> Pack ear defenders, sunglasses, a preferred fidget, water, and a familiar snack before errands or travel.
                  </p>
                  <p className="py-2">
                    <strong className="text-[#0c264d]">Use sensory-friendly hours &amp; previews:</strong> Shop during low-sensory store hours, preview venue maps or photos online beforehand, and identify a quiet exit spot upon arrival.
                  </p>
                  <p className="pt-2">
                    <strong className="text-[#0c264d]">Protect a decompression routine:</strong> Leave 20–30 demand-free minutes right after school, work, or social events before asking questions or starting chores.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
              <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#2abcd4]"></div>
              <div className="pl-2 space-y-2">
                <h3 className="text-[#0c264d] font-bold text-base border-b border-gray-100 pb-1.5">
                  Workplace &amp; Adult Environments
                </h3>
                <div className="divide-y divide-gray-100 text-xs text-slate-700 leading-relaxed text-left">
                  <p className="pb-2">
                    <strong className="text-[#0c264d]">Request targeted workspace adjustments:</strong> Under workplace disability laws (such as the ADA in the U.S.), common low-cost accommodations include quiet desks away from kitchens/walkways, remote or hybrid days, written project briefs, and noise-canceling headphones.
                  </p>
                  <p className="py-2">
                    <strong className="text-[#0c264d]">Clarify meeting norms:</strong> Ask for written agendas ahead of meetings, clear action-item summaries afterward, and permission to send thoughtful follow-up points by email.
                  </p>
                  <p className="pt-2">
                    <strong className="text-[#0c264d]">Schedule focus blocks:</strong> Protect uninterrupted deep-work blocks on shared calendars to reduce constant chat pings and context-switching fatigue.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Full-Width Key Principle Card (Icon-Free 3D Accent Card) */}
          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="pl-2 space-y-1.5">
              <h3 className="text-[#0c264d] font-bold text-base">Key Principle</h3>
              <p className="text-sm text-slate-700 leading-relaxed text-left">
                Environmental accommodations aren&apos;t &ldquo;special treatment&rdquo;—they remove preventable barriers so autistic individuals can access the same opportunities as everyone else. The goal is to adapt the environment to fit the person, not force the person to exhaust themselves trying to fit an inaccessible environment.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px] whitespace-nowrap leading-none">5, 10</sup>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== BOTTOM BACK BUTTON ===== */}
      <div className="mt-8 mb-12 flex justify-end w-full clear-both">
        <button
          type="button"
          onClick={() => setCurrentArticle?.('autism')}
          className="bg-[#ffd166] hover:bg-[#0c264d] text-[#0c264d] hover:text-white font-normal py-3 px-6 rounded-lg transition-colors duration-200 flex items-center gap-2 whitespace-nowrap shrink-0 shadow-sm text-sm"
        >
          <span className="text-xl">←</span>
          All About Autism
        </button>
      </div>

      {/* ===== REFERENCES SECTION (FLUSH, SELF-CONTAINED, CLEAN CITATION FORMAT) ===== */}
      <div className="clear-both mt-16 font-spartan">
        <h3 className="font-bold mb-5 text-xl text-[#0c264d]">References</h3>

        {/* CITED STUDIES: GREEN (Chronological Order) */}
        <div className="mb-6">
          <h4 className="text-sm uppercase tracking-wider text-[#10b981] font-bold mb-3 border-b border-[#10b981] border-opacity-20 pb-1">
            Cited Studies &amp; Statistics
          </h4>
          <div
            className="text-xs space-y-3 text-slate-600 leading-relaxed text-left"
            style={{ textIndent: 0 }}
          >
            <p>
              1. Tomchek, S. D., &amp; Dunn, W. (2007). Sensory processing in children with and without autism: A comparative study using the short sensory profile. <i>The American Journal of Occupational Therapy</i>.
            </p>
            <p>
              2. Mesibov, G. B., &amp; Shea, V. (2010). The TEACCH program in the era of evidence-based practice. <i>Journal of Autism and Developmental Disorders</i>.
            </p>
            <p>
              3. Milton, D. E. (2012). On the ontological status of autism: The &apos;double empathy problem&apos;. <i>Disability &amp; Society</i>.
            </p>
            <p>
              4. Kasari, C., Kaiser, A., Goods, K., et al. (2014). Communication interventions for minimally verbal children with autism: A sequential multiple assignment randomized trial. <i>Journal of the American Academy of Child &amp; Adolescent Psychiatry</i>.
            </p>
            <p>
              5. Martin, C. S. (2014). Exploring the impact of the design of the physical environment on children with autism spectrum disorders. <i>Journal of Child and Family Studies</i>.
            </p>
            <p>
              6. Mostafa, M. (2014). Architecture for autism: Autism ASPECTSS in school design. <i>Archnet-IJAR: International Journal of Architectural Research</i>.
            </p>
            <p>
              7. Pickles, A., Le Couteur, A., Leadbitter, K., et al. (2016). Parent-mediated social communication therapy for young children with autism (PACT): Long-term follow-up of a randomised controlled trial. <i>The Lancet</i>.
            </p>
            <p>
              8. Crompton, C. J., Ropar, D., Evans-Williams, C. V. M., Flynn, E. G., &amp; Fletcher-Watson, S. (2020). Autistic peer-to-peer information transfer is highly effective. <i>Autism</i>.
            </p>
            <p>
              9. Hume, K., Steinbrenner, J. R., Odom, S. L., et al. (2021). Evidence-based practices for children, youth, and young adults with autism spectrum disorder: A comprehensive review. <i>Journal of Autism and Developmental Disorders</i>.
            </p>
            <p>
              10. Black, M. H., McGarry, S., Churchill, L., et al. (2022). Considerations of the built environment for autistic individuals: A review of the literature. <i>Autism</i>.
            </p>
            <p>
              11. MacLennan, K., O&apos;Brien, S., &amp; Tavassoli, T. (2022). In our own words: The complex sensory experiences of autistic adults. <i>Journal of Autism and Developmental Disorders</i>.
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
              American Psychiatric Association. (2022). <i>Diagnostic and Statistical Manual of Mental Disorders</i> (5th ed., text rev.). American Psychiatric Publishing.
            </li>
            <li>
              Job Accommodation Network (JAN). <i>Accommodation and Compliance: Autism Spectrum</i>.
            </li>
            <li>
              Mostafa, M. (2021). <i>The Autism Friendly University Design Guide</i>. Dublin City University.
            </li>
            <li>
              U.S. Access Board. <i>Indoor Environmental Quality &amp; Sensory Accessibility Resources</i>.
            </li>
          </ul>
        </div>
      </div>
    </article>
  );
}