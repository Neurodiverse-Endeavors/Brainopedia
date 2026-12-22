import {
  Apple,
  Clock,
  Compass,
  HeartHandshake,
  Link2,
  Microscope,
  Sparkles,
  Stethoscope,
  Utensils,
} from 'lucide-react';
import { ImageWithFallback } from '../../../figma/ImageWithFallback';

interface NutritionContentProps {
  setCurrentArticle?: (article: string) => void;
}

interface NutrientMonitorItem {
  name: string;
  tag: string;
  subtitle: string;
  citation?: string;
  stripe: string;
  tagClass: string;
  whyItMatters: string;
  practicalOptions: string;
}

const nutrientsToMonitor: NutrientMonitorItem[] = [
  {
    name: 'Iron & Ferritin',
    tag: 'Energy & Sleep',
    subtitle: 'Oxygen Transport, Daytime Stamina & Restless Sleep',
    citation: '3',
    stripe: 'bg-[#0A9DC4]',
    tagClass: 'bg-[#0A9DC4] text-white',
    whyItMatters:
      'Selective diets that exclude red meat, beans, or fortified cereals can gradually deplete iron stores—even when routine hemoglobin looks normal. Low ferritin (stored iron) often contributes to daytime fatigue, pale skin, concentration dips, and restless sleep.',
    practicalOptions:
      'Iron-fortified cereals, breads, or waffles, smooth hummus or seed butters, paired with a vitamin C source (like orange juice or berries) to boost absorption; ask a clinician whether a ferritin blood check makes sense before supplementing.',
  },
  {
    name: 'Vitamin D & Calcium',
    tag: 'Bone Health',
    subtitle: 'Bone Density, Muscle Function & Dairy-Free Gaps',
    citation: '2, 3, 4',
    stripe: 'bg-[#ffd166]',
    tagClass: 'bg-[#ffd166] text-[#0c264d]',
    whyItMatters:
      'Meta-analyses consistently identify calcium and vitamin D among the most common nutritional gaps in autistic children—particularly when dairy is avoided due to sensory aversions, lactose intolerance, or dairy-free diets.',
    practicalOptions:
      'Fortified dairy or soy/pea-protein milks, yogurt smoothies, cheese sticks, calcium-set tofu, fortified orange juice, and clinician-guided vitamin D drops or chewables in sensory-acceptable formats.',
  },
  {
    name: 'Dietary Fiber & Fluids',
    tag: 'GI Comfort',
    subtitle: 'Regularity, Microbiome Fuel & Constipation Prevention',
    stripe: 'bg-[#0A9DC4]',
    tagClass: 'bg-[#0A9DC4] text-white',
    whyItMatters:
      'Diets centered on refined white starches and low fluid intake frequently drive chronic constipation, which in turn suppresses appetite and makes trying new foods feel physically uncomfortable.',
    practicalOptions:
      'Gradual blends of enriched and higher-fiber pasta or pancake mixes, peeled pears or applesauce pouches, oat-based snacks, steady hydration cues, or clinician-approved tasteless dissolvable prebiotic fibers (such as partially hydrolyzed guar gum or GOS) mixed into preferred drinks.',
  },
  {
    name: 'Vitamin C, Vitamin A & Zinc',
    tag: 'Selective-Diet Check',
    subtitle: 'Underrecognized Gaps in Very Narrow Food Repertoires',
    citation: '3',
    stripe: 'bg-[#ffd166]',
    tagClass: 'bg-[#ffd166] text-[#0c264d]',
    whyItMatters:
      'Electronic medical record studies show that individuals eating almost exclusively beige starches—with zero fruits, vegetables, or fortified juices—can quietly develop clinically significant vitamin C or vitamin A deficiencies while maintaining typical height and weight. Zinc also supports taste perception, appetite, and immune health.',
    practicalOptions:
      'Fortified fruit juices or smoothies, freeze-dried crunchy fruit (predictable texture), fortified snack bars, pumpkin seeds or zinc-fortified cereals, and targeted daily multivitamin support reviewed with a pediatrician or Registered Dietitian (RD).',
  },
  {
    name: 'B Vitamins & Omega-3s',
    tag: 'Brain Support',
    subtitle: 'Cellular Energy, Nervous System & Focus Foundations',
    citation: '4',
    stripe: 'bg-[#0A9DC4]',
    tagClass: 'bg-[#0A9DC4] text-white',
    whyItMatters:
      'B vitamins (especially B12 and folate) support red blood cells and nervous-system energy, while omega-3 fatty acids (EPA and DHA) contribute to brain cell membranes and balanced inflammatory signaling—and often run low when fish, eggs, or leafy greens are avoided.',
    practicalOptions:
      'Fortified whole-grain or enriched cereals, eggs, nutritional yeast on popcorn or pasta, ground flax or chia blended into smoothies, mild fish sticks, or algae-based omega-3 liquids and gummies.',
  },
];

export function NutritionContent({ setCurrentArticle }: NutritionContentProps) {
  return (
    <div className="space-y-8 animate-fadeIn w-full max-w-full min-w-0 font-spartan">
      {/* ==========================================
          SECTION 1: NEURODIVERSITY-AFFIRMING NUTRITION FOUNDATIONS (Dark Cyan #0A9DC4 + Gold #ffd166)
          Treatment: Centered w-96 Graphic + 2-Column Split Dossier with Matched Full-Width Top Header Bars
      ========================================== */}
      <section className="bg-[#0A9DC4]/15 border-2 border-[#0A9DC4] rounded-xl p-6 shadow-sm flow-root">
        <p className="text-xs uppercase tracking-wider text-[#0c264d] font-bold text-center mb-1">
          Everyday Nourishment
        </p>
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Autism-Affirming Nutrition &amp; Eating Foundations
        </h2>

        <ImageWithFallback
          src="/images/autism/autism-support-nutrition-safe-foods.webp"
          alt="Balanced sensory-friendly plate showing predictable safe foods alongside gentle nutrition add-ins"
          className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#0A9DC4] bg-white"
        />

        <p className="text-sm text-slate-700 leading-relaxed text-left max-w-3xl mx-auto mb-6">
          Mainstream nutrition advice—such as &ldquo;eat the rainbow&rdquo; or strictly cutting out packaged foods—rarely accounts for autistic sensory processing, interoception, or executive functioning. Modern neurodiversity-affirming dietetics starts from a calmer, more effective foundation: nervous-system safety, reliable nourishment, and gently adding nutrients around real neurological needs rather than using mealtime pressure or restriction.
        </p>

        {/* 2-Column Split Dossier with Matched Full-Width Header Bars */}
        <div className="max-w-5xl mx-auto bg-white rounded-xl border border-[#0c264d]/20 shadow-sm overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-[#0c264d]/15">
            <div className="bg-white flex flex-col">
              <div className="bg-[#0A9DC4] text-white px-5 py-2.5 min-h-[46px] md:h-12 flex items-center">
                <span className="block text-xs sm:text-[13px] uppercase tracking-wider font-bold leading-tight">
                  Sensory Predictability · Not Stubbornness
                </span>
              </div>
              <div className="p-6 space-y-3 flex-1">
                <h3 className="text-[#0c264d] font-bold text-lg">
                  Why Safe Foods Feel Safe
                </h3>
                <p className="text-sm text-slate-700 leading-relaxed text-left">
                  Many autistic children and adults strongly prefer packaged or familiar brand-name foods over fresh produce. This preference is neurological, not defiant: a specific cracker or waffle looks, smells, tastes, and crunches the exact same way every time, whereas two blueberries from the same container can vary sharply in sourness and squishiness.
                </p>
                <p className="text-sm text-slate-700 leading-relaxed text-left">
                  Keeping at least one guaranteed safe food at every meal lowers threat responses and protects steady energy. When expanding nutrition, aim to <strong>add in</strong> fortified staples, preferred proteins, or gentle pairings rather than taking safe foods away.
                </p>
              </div>
            </div>

            <div className="bg-white flex flex-col">
              <div className="bg-[#ffd166] text-[#0c264d] border-b border-[#0c264d]/15 px-5 py-2.5 min-h-[46px] md:h-12 flex items-center">
                <span className="block text-xs sm:text-[13px] uppercase tracking-wider font-bold leading-tight">
                  Trust &amp; Regulation · Pressure-Free Meals
                </span>
              </div>
              <div className="p-6 space-y-3 flex-1">
                <h3 className="text-[#0c264d] font-bold text-lg">
                  Nervous-System Safety Comes First
                </h3>
                <p className="text-sm text-slate-700 leading-relaxed text-left">
                  Digestion and appetite naturally shut down when the nervous system feels stressed. Removing &ldquo;clean plate&rdquo; rules, bargaining, timers, and forced bites helps keep the body in a calmer &ldquo;rest and digest&rdquo; state so eating feels safe.
                </p>
                <p className="text-sm text-slate-700 leading-relaxed text-left">
                  Transparency also protects trust: secretly hiding vegetables or powders inside a trusted safe food frequently backfires—if an autistic eater detects an unexpected texture or flavor shift, they may drop that safe food completely.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION 2: INTEROCEPTION, EXECUTIVE FUNCTION & DAILY ROUTINES (Gold #ffd166 + Dark Cyan #0A9DC4)
          Treatment: Wide Horizontal Feature Blocks with Smaller Double-Ring Circle Badges (Standard & Inverted Twin)
      ========================================== */}
      <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
        <p className="text-xs uppercase tracking-wider text-[#0c264d] font-bold text-center mb-1">
          Practical Everyday Strategies
        </p>
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Interoception, Executive Function &amp; Daily Eating
        </h2>

        <p className="text-sm text-slate-700 leading-relaxed text-left max-w-3xl mx-auto mb-6">
          Across childhood, adolescence, and adulthood, barriers to regular eating often come from internal body-cue differences and everyday planning fatigue rather than a lack of nutrition knowledge. Building gentle external supports makes daily nourishment far more sustainable:
        </p>

        <div className="max-w-5xl mx-auto space-y-4">
          {/* Block 1: Standard Double-Ring Badge (Dark Cyan + Gold Ring) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-[#0c264d]/20 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]" />
            <div className="w-10 h-10 rounded-full bg-[#0A9DC4] text-white flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166] mt-0.5">
              <Clock
                className="w-5 h-5 text-white"
                color="#ffffff"
                strokeWidth={2.25}
              />
            </div>
            <div className="pr-2 flex-1 min-w-0 space-y-1.5">
              <div className="flex flex-wrap items-center gap-2.5">
                <h3 className="text-[#0c264d] font-bold text-base">
                  Working Around Unreliable Hunger &amp; Thirst Cues
                </h3>
                <span className="inline-block text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded bg-[#0A9DC4]/15 text-[#0c264d]">
                  Interoception
                </span>
              </div>
              <p className="text-sm text-slate-700 leading-relaxed text-left">
                Many autistic individuals experience muted or delayed interoception—not registering hunger or thirst until dizziness, headaches, nausea, or sudden emotional overwhelm hit—or hyperfocusing straight through meal times. Mechanical eating anchors (visual schedules, gentle phone reminders every 3 to 4 hours, and keeping a preferred cup or snack within reach) work far better than waiting for stomach cues alone.
              </p>
            </div>
          </div>

          {/* Block 2: Inverted Twin Double-Ring Badge (Gold + Dark Cyan Ring, Explicit Navy Icon) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-[#0c264d]/20 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#ffd166]" />
            <div className="w-10 h-10 rounded-full bg-[#ffd166] text-[#0c264d] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0A9DC4] mt-0.5">
              <Utensils
                className="w-5 h-5 text-[#0c264d]"
                color="#0c264d"
                strokeWidth={2.25}
              />
            </div>
            <div className="pr-2 flex-1 min-w-0 space-y-1.5">
              <div className="flex flex-wrap items-center gap-2.5">
                <h3 className="text-[#0c264d] font-bold text-base">
                  Low-Prep Assembly Meals &amp; &ldquo;Same-Foods&rdquo;
                </h3>
                <span className="inline-block text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded bg-[#ffd166]/40 text-[#0c264d]">
                  Executive Function
                </span>
              </div>
              <p className="text-sm text-slate-700 leading-relaxed text-left">
                Grocery store sensory overload, multi-step recipes, and dishes can make cooking feel impossible—especially for autistic teens and adults. No-cook &ldquo;assembly meals&rdquo; (crackers, cheese, nut or seed butter, pre-washed fruit, rotisserie chicken, microwave rice, or smoothie packs) and rotating a handful of reliable same-foods reduce decision fatigue and count as genuinely healthy eating.
              </p>
            </div>
          </div>

          {/* Block 3: Standard Double-Ring Badge (Dark Cyan + Gold Ring) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-[#0c264d]/20 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]" />
            <div className="w-10 h-10 rounded-full bg-[#0A9DC4] text-white flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166] mt-0.5">
              <Apple
                className="w-5 h-5 text-white"
                color="#ffffff"
                strokeWidth={2.25}
              />
            </div>
            <div className="pr-2 flex-1 min-w-0 space-y-1.5">
              <div className="flex flex-wrap items-center gap-2.5">
                <h3 className="text-[#0c264d] font-bold text-base">
                  Steady Energy Pairings
                </h3>
                <span className="inline-block text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded bg-[#0A9DC4]/15 text-[#0c264d]">
                  Blood Sugar Stability
                </span>
              </div>
              <p className="text-sm text-slate-700 leading-relaxed text-left">
                Because simple carbohydrates digest quickly and can trigger energy crashes, pairing an accepted starch (toast, crackers, pasta, or pretzels) with a preferred protein or healthy fat (peanut butter, yogurt, cheese, hummus, eggs, or a protein shake) helps steady mood, attention, and stamina between meals.
              </p>
            </div>
          </div>

          {/* Block 4: Inverted Twin Double-Ring Badge (Gold + Dark Cyan Ring, Explicit Navy Icon) */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-[#0c264d]/20 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#ffd166]" />
            <div className="w-10 h-10 rounded-full bg-[#ffd166] text-[#0c264d] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0A9DC4] mt-0.5">
              <Sparkles
                className="w-5 h-5 text-[#0c264d]"
                color="#0c264d"
                strokeWidth={2.25}
              />
            </div>
            <div className="pr-2 flex-1 min-w-0 space-y-1.5">
              <div className="flex flex-wrap items-center gap-2.5">
                <h3 className="text-[#0c264d] font-bold text-base">
                  Sensory-Friendly Dining Environments
                </h3>
                <span className="inline-block text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded bg-[#ffd166]/40 text-[#0c264d]">
                  Sensory Comfort
                </span>
              </div>
              <p className="text-sm text-slate-700 leading-relaxed text-left">
                Small environmental adjustments often lift mealtime stress immediately: soften overhead lighting, use divided plates when foods touching causes distress, offer comfortable footrest support for younger children, keep strong cooking odors ventilated, and allow quiet background music or headphones when chewing sounds (misophonia) feel overwhelming.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION 3: SELECTIVE EATING, ARFID & FOOD CHAINING (Dark Cyan #0A9DC4 + Gold #ffd166)
          Treatment: Centered w-96 Graphic + 2-Column Top-Rule Cards with Flat Unringed Rounded Squares + 2-Color CSS Diamonds
      ========================================== */}
      <section className="bg-[#0A9DC4]/15 border-2 border-[#0A9DC4] rounded-xl p-6 shadow-sm flow-root">
        <p className="text-xs uppercase tracking-wider text-[#0c264d] font-bold text-center mb-1">
          Understanding Selectivity &amp; Gentle Expansion
        </p>
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Selective Eating, ARFID &amp; Low-Pressure Food Chaining
        </h2>

        <ImageWithFallback
          src="/images/autism/autism-support-nutrition-food-chaining.webp"
          alt="Visual food chaining bridge moving step by step from a preferred crunchy food to similar new foods"
          className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#0A9DC4] bg-white"
        />

        <p className="text-sm text-slate-700 leading-relaxed text-left max-w-3xl mx-auto mb-6">
          Research indicates that autistic children are roughly five times more likely to experience feeding challenges than non-autistic peers,<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">2</sup> with atypical eating patterns documented in roughly 70% of autistic youth.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">5</sup> Knowing when selective eating simply needs accommodation versus when specialized feeding support is warranted helps families respond with confidence.
        </p>

        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Left Card: Flat Dark Cyan Rounded-Square Badge + 2-Color CSS Diamonds */}
          <div className="bg-white rounded-xl border border-[#0c264d]/20 border-t-4 border-t-[#0A9DC4] p-6 shadow-sm space-y-4 flex flex-col">
            <div className="flex items-center gap-3.5 pb-3 border-b border-[#0c264d]/10">
              <div className="w-10 h-10 rounded-lg bg-[#0A9DC4] text-white flex items-center justify-center shrink-0 shadow-sm">
                <Compass
                  className="w-5 h-5 text-white"
                  color="#ffffff"
                  strokeWidth={2.25}
                />
              </div>
              <div>
                <span className="block text-xs uppercase tracking-wider font-bold text-[#0A9DC4]">
                  Knowing the Difference
                </span>
                <h3 className="text-[#0c264d] font-bold text-lg leading-snug">
                  Selectivity, ARFID &amp; Feeding Disorders
                </h3>
              </div>
            </div>

            <div className="space-y-3.5 pt-1">
              <div className="flex items-start gap-3">
                <div className="w-2.5 h-2.5 rotate-45 bg-[#0A9DC4] mt-1.5 shrink-0" />
                <div>
                  <h4 className="text-[#0c264d] font-bold text-sm mb-0.5">
                    Everyday Sensory Selectivity
                  </h4>
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    Consistent preferences for certain textures, temperatures, or separated foods while still getting adequate calories and a reasonable variety across food groups.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-2.5 h-2.5 rotate-45 bg-[#ffd166] border border-[#0c264d]/25 mt-1.5 shrink-0" />
                <div>
                  <h4 className="text-[#0c264d] font-bold text-sm mb-0.5">
                    ARFID (Avoidant/Restrictive Food Intake Disorder)
                  </h4>
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    A clinical feeding condition—unrelated to body-image concerns—where sensory aversion, low appetite, or fear of choking/vomiting leads to weight loss, nutritional deficiency, supplement dependence, or significant daily interference.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-2.5 h-2.5 rotate-45 bg-[#0A9DC4] mt-1.5 shrink-0" />
                <div>
                  <h4 className="text-[#0c264d] font-bold text-sm mb-0.5">
                    Pediatric Feeding Disorder (PFD) &amp; Oral-Motor Fatigue
                  </h4>
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    Impaired oral intake tied to medical, nutritional, feeding-skill, or psychosocial factors.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">6</sup> Chewing fatigue or low oral-motor endurance can make tougher meats or raw vegetables physically exhausting to eat, warranting evaluation by a feeding-trained SLP or OT.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Card: Inverted Flat Gold Rounded-Square Badge + 2-Color CSS Diamonds */}
          <div className="bg-white rounded-xl border border-[#0c264d]/20 border-t-4 border-t-[#ffd166] p-6 shadow-sm space-y-4 flex flex-col">
            <div className="flex items-center gap-3.5 pb-3 border-b border-[#0c264d]/10">
              <div className="w-10 h-10 rounded-lg bg-[#ffd166] text-[#0c264d] border border-[#0c264d]/25 flex items-center justify-center shrink-0 shadow-sm">
                <Link2
                  className="w-5 h-5 text-[#0c264d]"
                  color="#0c264d"
                  strokeWidth={2.25}
                />
              </div>
              <div>
                <span className="block text-xs uppercase tracking-wider font-bold text-[#0c264d]/75">
                  Responsive Expansion
                </span>
                <h3 className="text-[#0c264d] font-bold text-lg leading-snug">
                  Food Chaining Principles
                </h3>
              </div>
            </div>

            <p className="text-xs text-slate-700 leading-relaxed text-left">
              When expanding food variety is a personal or medical goal, <strong>Food Chaining</strong> builds bridges from already-loved foods by shifting only one sensory trait at a time:<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup>
            </p>

            <div className="space-y-3.5 pt-1">
              <div className="flex items-start gap-3">
                <div className="w-2.5 h-2.5 rotate-45 bg-[#ffd166] border border-[#0c264d]/25 mt-1.5 shrink-0" />
                <div>
                  <h4 className="text-[#0c264d] font-bold text-sm mb-0.5">
                    One Small Step at a Time
                  </h4>
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    Move gradually across similar properties—for instance, from one brand of crispy potato fries to baked potato wedges, then lightly seasoned sweet potato fries.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-2.5 h-2.5 rotate-45 bg-[#0A9DC4] mt-1.5 shrink-0" />
                <div>
                  <h4 className="text-[#0c264d] font-bold text-sm mb-0.5">
                    Low-Pressure Neutral Interactions
                  </h4>
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    Simply seeing a new food on a separate &ldquo;learning dish,&rdquo; smelling it, touching it, or helping plate it counts as progress. Many selective eaters need 15 to 20 or more calm exposures before feeling ready to taste.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-2.5 h-2.5 rotate-45 bg-[#ffd166] border border-[#0c264d]/25 mt-1.5 shrink-0" />
                <div>
                  <h4 className="text-[#0c264d] font-bold text-sm mb-0.5">
                    Preserve Autonomy &amp; Choice
                  </h4>
                  <p className="text-xs text-slate-700 leading-relaxed text-left">
                    Letting the eater decide whether to explore a new food—and offering a napkin or &ldquo;no thank you&rdquo; bowl so tasting never feels trapped—supports lasting confidence.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION 4: KEY NUTRIENTS TO MONITOR (Gold #ffd166 + Dark Cyan #0A9DC4)
          Treatment: Icon-Free 4 / 8 Split-Rail Dossier (Zero Inner Icons for Calm Visual Breathing Room)
      ========================================== */}
      <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm flow-root">
        <p className="text-xs uppercase tracking-wider text-[#0c264d] font-bold text-center mb-1">
          Clinical Screening &amp; Micronutrients
        </p>
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          Key Nutrients to Monitor—Even When Growth Looks Normal
        </h2>

        <p className="text-sm text-slate-700 leading-relaxed text-left max-w-3xl mx-auto mb-6">
          A crucial takeaway from clinical nutrition reviews is that normal height and weight percentiles do not guarantee complete nutrition.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3</sup> Autistic children and adults with narrow food repertoires (especially fewer than 10 to 15 accepted foods) often get enough total calories while still running low on specific vitamins and minerals.<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">3, 4</sup> Reviewing these key nutrients with a pediatrician or Registered Dietitian (RD) allows targeted, practical support without unnecessary restriction:
        </p>

        {/* Icon-Free Split-Rail Dossier (4 / 8 Layout) */}
        <div className="max-w-5xl mx-auto space-y-4">
          {nutrientsToMonitor.map((item) => (
            <div
              key={item.name}
              className="bg-white rounded-xl border border-[#0c264d]/20 shadow-sm relative overflow-hidden grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-[#0c264d]/15"
            >
              <div className={`absolute left-0 top-0 bottom-0 w-1.5 ${item.stripe}`} />
              <div className="lg:col-span-4 min-w-0 bg-[#f4f4f4]/70 p-5 pl-6 flex flex-col justify-center gap-2">
                <span
                  className={`${item.tagClass} text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded inline-block max-w-full whitespace-nowrap shrink-0 self-start`}
                >
                  {item.tag}
                </span>
                <h3 className="text-[#0c264d] font-bold text-base">
                  {item.name}
                  {item.citation && (
                    <sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">
                      {item.citation}
                    </sup>
                  )}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed text-left">
                  {item.subtitle}
                </p>
              </div>
              <div className="lg:col-span-8 min-w-0 p-5 space-y-2.5 flex flex-col justify-center">
                <p className="text-sm text-slate-700 leading-relaxed text-left">
                  {item.whyItMatters}
                </p>
                <p className="text-xs text-slate-700 leading-relaxed text-left pt-2 border-t border-gray-100">
                  <strong className="text-[#0c264d]">Sensory-Friendly Ways to Bridge Gaps:</strong>{' '}
                  {item.practicalOptions}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ==========================================
          SECTION 5: CARE TEAM & BRIDGE TO GUT-BRAIN / ELIMINATION DIETS (Dark Cyan #0A9DC4 + Gold #ffd166)
          Treatment: Bare Open High-Contrast Icons Paired with w-1.5 Left Accent Stripes
      ========================================== */}
      <section className="bg-[#0A9DC4]/15 border-2 border-[#0A9DC4] rounded-xl p-6 shadow-sm flow-root">
        <p className="text-xs uppercase tracking-wider text-[#0c264d] font-bold text-center mb-1">
          Clinical Support &amp; Deep-Dive Reading
        </p>
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
          When to Seek Feeding Support &amp; Exploring the Gut-Brain Axis
        </h2>

        <div className="max-w-5xl mx-auto space-y-4">
          {/* Card 1: Care Team Indicators (Bare High-Contrast Icon + Dark Cyan Left Stripe) */}
          <div className="bg-white p-6 rounded-xl border border-[#0c264d]/20 shadow-sm relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]" />
            <div className="pl-2 flex flex-col sm:flex-row items-start gap-4">
              <Stethoscope
                className="w-6 h-6 text-[#0A9DC4] shrink-0 mt-0.5"
                color="#0A9DC4"
                strokeWidth={2.25}
              />
              <div className="flex-1 min-w-0 space-y-2.5">
                <h3 className="text-[#0c264d] font-bold text-lg">
                  When to Partner With a Pediatrician, Dietitian (RD) or Feeding Team
                </h3>
                <p className="text-sm text-slate-700 leading-relaxed text-left">
                  Consider consulting an autism-informed Registered Dietitian, primary care doctor, or multidisciplinary feeding team (SLP/OT/RD) whenever eating feels stressful or narrow. Helpful signs to bring to an appointment include:
                </p>
                <ul className="list-disc ml-5 text-xs text-slate-700 space-y-2 leading-relaxed text-left">
                  <li>
                    An accepted food list of fewer than 10 to 15 foods, or eliminating entire food groups (such as all proteins, all dairy/fortified alternatives, or all fruits and vegetables)
                  </li>
                  <li>
                    Sudden refusal of previously trusted safe foods, frequent gagging, choking, coughing during meals, or noticeable fatigue and pallor
                  </li>
                  <li>
                    A 3- to 5-day food and drink log so your clinician can decide whether targeted blood work (such as ferritin, vitamin D, B12, or zinc) or a gentle multivitamin bridge makes sense—avoiding unmonitored megadose supplements
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Card 2: Direct Bridge to BiomedicalGut.tsx (Bare High-Contrast Icon + Gold Left Stripe + Bold Read more → Button) */}
          <div className="bg-white p-6 rounded-xl border border-[#0c264d]/20 shadow-sm relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd166]" />
            <div className="pl-2 flex flex-col sm:flex-row items-start gap-4">
              <Microscope
                className="w-6 h-6 text-[#0c264d] shrink-0 mt-0.5"
                color="#0c264d"
                strokeWidth={2.25}
              />
              <div className="flex-1 min-w-0 space-y-3">
                <div className="flex flex-wrap items-center gap-2.5">
                  <h3 className="text-[#0c264d] font-bold text-lg">
                    Digestive Pain, Constipation &amp; Specialized Diets (GFCF, Low-FODMAP)
                  </h3>
                  <span className="inline-block text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded bg-[#ffd166] text-[#0c264d]">
                    Deep-Dive Guide
                  </span>
                </div>
                <p className="text-sm text-slate-700 leading-relaxed text-left">
                  Chronic constipation, reflux, celiac disease, or painful swallowing inflammation can quietly drive food refusal and daytime distress. Before cutting out gluten, dairy, or whole carbohydrate groups—especially in selective eaters—medical GI rule-outs should always come first (including celiac testing while gluten is still in the diet). Explore our full guide on the gut-brain axis, microbiome research, probiotic trials, and the sample-size limits and trade-offs of GFCF and elimination diets:
                </p>
                <div className="pt-1">
<button
  type="button"
  onClick={() => {
    sessionStorage.setItem('asdGutReturnTab', 'nutrition');
    setCurrentArticle?.('autism-biomedical-gut');
  }}
  className="px-4 py-2 bg-[#ffd166] text-[#0c264d] rounded-lg hover:bg-[#0c264d] hover:text-white transition-colors duration-200 font-bold text-sm shadow-sm"
>
  Read more →
</button>
                </div>
              </div>
            </div>
          </div>

          {/* Card 3: Closing Affirmation (Bare High-Contrast Icon + Dark Cyan Left Stripe) */}
          <div className="bg-white p-6 rounded-xl border border-[#0c264d]/20 shadow-sm relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]" />
            <div className="pl-2 flex flex-col sm:flex-row items-start gap-4">
              <HeartHandshake
                className="w-6 h-6 text-[#0A9DC4] shrink-0 mt-0.5"
                color="#0A9DC4"
                strokeWidth={2.25}
              />
              <div className="flex-1 min-w-0 space-y-1.5">
                <h3 className="text-[#0c264d] font-bold text-base">
                  Fed, Comfortable &amp; Respected Always Comes First
                </h3>
                <p className="text-sm text-slate-700 leading-relaxed text-left">
                  Sustainable autistic nutrition is never about chasing a &ldquo;perfect&rdquo; plate. Honoring sensory boundaries, protecting reliable nourishment, checking for treatable GI discomfort, and bridging nutrient gaps calmly with professional guidance supports lifelong health and a peaceful relationship with food.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== BOTTOM BACK BUTTON (IMMEDIATELY BEFORE REFERENCES) ===== */}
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
              1. Fraker, C., Fishbein, M., Cox, S., &amp; Walbert, L. (2007). <i>Food Chaining: The Proven 6-Step Plan to Stop Picky Eating, Solve Feeding Problems, and Expand Your Child&apos;s Diet</i>. Da Capo Lifelong Books.
            </p>
            <p>
              2. Sharp, W. G., Berry, R. C., McCracken, C., et al. (2013). Feeding problems and nutrient intake in children with autism spectrum disorders: A meta-analysis and comprehensive review of the literature. <i>Journal of Autism and Developmental Disorders</i>.
            </p>
            <p>
              3. Sharp, W. G., Postorino, V., McCracken, C. E., et al. (2018). Dietary intake, nutrient status, and growth parameters in children with autism spectrum disorder and severe food selectivity: An electronic medical record review. <i>Journal of the Academy of Nutrition and Dietetics</i>.
            </p>
            <p>
              4. Esteban-Figuerola, P., Canals, J., Fernández-Cao, J. C., &amp; Arija Val, V. (2019). Differences in food consumption and nutritional intake between children with autism spectrum disorders and typically developing children: A meta-analysis. <i>Autism</i>.
            </p>
            <p>
              5. Mayes, S. D., &amp; Zickgraf, H. (2019). Atypical eating behaviors in children and adolescents with autism, ADHD, other disorders, and typical development. <i>Research in Autism Spectrum Disorders</i>.
            </p>
            <p>
              6. Goday, P. S., Huh, S. Y., Silverman, A., et al. (2019). Pediatric feeding disorder: Consensus definition and conceptual framework. <i>Journal of Pediatric Gastroenterology and Nutrition</i>.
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
              Academy of Nutrition and Dietetics. <i>Nutrition Services for Individuals With Intellectual and Developmental Disabilities</i>.
            </li>
            <li>
              American Academy of Pediatrics (AAP). (2020). Identification, Evaluation, and Management of Children With Autism Spectrum Disorder. <i>Pediatrics</i>.
            </li>
            <li>
              American Psychiatric Association. (2022). <i>Diagnostic and Statistical Manual of Mental Disorders</i> (5th ed., text rev.). American Psychiatric Publishing.
            </li>
            <li>
              Bandini, L. G., Anderson, S. E., Curtin, C., et al. (2010). Food selectivity in children with autism spectrum disorders and typically developing children. <i>The Journal of Pediatrics</i>.
            </li>
            <li>
              Kinnaird, E., Norton, C., Pimblett, C., Stewart, C., &amp; Tchanturia, K. (2019). Eating as an autistic adult: An exploratory qualitative study. <i>PLOS ONE</i>.
            </li>
            <li>
              Mahler, K. (2017). <i>Interoception: The Eighth Sensory System</i>. AAPC Publishing.
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}