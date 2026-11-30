import { useSearchParams } from 'react-router-dom';
import { ImageWithFallback } from '../../figma/ImageWithFallback';
import { MousePointerClick, Scale, Megaphone, Key, UserPlus, Users, Home, Star } from 'lucide-react';

interface IDLivingProps {
  setCurrentArticle?: (article: string) => void;
  initialTab?: string;
}

export function IDLiving({ setCurrentArticle, initialTab }: IDLivingProps) {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeTab = searchParams.get('tab') || initialTab || 'independence';

  const handleTabChange = (newTab: string) => {
    setSearchParams({ tab: newTab });
  };

  return (
    <article className="max-w-6xl mx-auto font-spartan text-[#0c264d] animate-in fade-in duration-300 w-full min-w-0">

      {/* HEADER & SINGLE RESPONSIVE BACK BUTTON */}
      <div className="pb-6 border-b-4 border-[#0c264d] mb-10 mt-6 flex flex-col md:flex-row md:items-start justify-between gap-6">
        <h1 className="text-3xl text-[#0c264d] font-normal">
          Intellectual Disability: Living &amp; Thriving
        </h1>

        <button
          onClick={() => setCurrentArticle?.('intellectual-disability')}
          className="bg-[#ffd166] hover:bg-[#0c264d] text-[#0c264d] hover:text-white font-normal py-3 px-6 rounded-lg transition-colors duration-200 flex items-center gap-2 whitespace-nowrap shrink-0 shadow-sm"
        >
          <span className="text-xl">←</span>
          Back to All About ID
        </button>
      </div>

      {/* TAB NAVIGATION */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-8 clear-both">
        <button
          onClick={() => handleTabChange('independence')}
          className={`px-6 py-3 rounded-md transition-colors font-normal text-sm shadow-sm ${
            activeTab === 'independence'
              ? 'bg-[#0A9DC4] text-white'
              : 'bg-[#ffd166] text-[#0c264d] hover:bg-[#0c264d] hover:text-white'
          }`}
        >
          Independence &amp; Choice
        </button>
        <button
          onClick={() => handleTabChange('community')}
          className={`px-6 py-3 rounded-md transition-colors font-normal text-sm shadow-sm ${
            activeTab === 'community'
              ? 'bg-[#0A9DC4] text-white'
              : 'bg-[#ffd166] text-[#0c264d] hover:bg-[#0c264d] hover:text-white'
          }`}
        >
          Community &amp; Connections
        </button>
        <button
          onClick={() => handleTabChange('living')}
          className={`px-6 py-3 rounded-md transition-colors font-normal text-sm shadow-sm ${
            activeTab === 'living'
              ? 'bg-[#0A9DC4] text-white'
              : 'bg-[#ffd166] text-[#0c264d] hover:bg-[#0c264d] hover:text-white'
          }`}
        >
          Living Arrangements
        </button>
      </div>

      {/* ==========================================
          TAB 1: INDEPENDENCE (Cyan Card + Horizontal Left-Icon Boxes, 2-Color Navy/Cyan Grouping)
      ========================================== */}
      {activeTab === 'independence' && (
        <div className="space-y-8 animate-fadeIn">

          <div className="bg-[#2abcd4]/20 border-2 border-[#2abcd4] rounded-xl p-6 shadow-sm clear-both">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              Independence &amp; Self-Determination
            </h2>

            <ImageWithFallback
              src="/images/intellectual-disability/intellectual-disability-living-tab1-independence.webp"
              alt="Self-advocacy and community participation"
              className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#2abcd4]"
            />

            <p className="text-sm text-slate-700 leading-relaxed mb-8 text-center max-w-3xl mx-auto">
              Living with an intellectual disability involves navigating a world that too often underestimates the capabilities of neurodivergent people. With individualized supports, accessible communities, and a strong commitment to self-determination, people with ID lead rich, self-directed, and deeply fulfilling lives.
            </p>

            <div className="space-y-4 max-w-4xl mx-auto">
              <div className="flex flex-col sm:flex-row items-start gap-5 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
                <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
                <div className="w-12 h-12 rounded-lg bg-[#0c264d] text-white flex items-center justify-center shrink-0 shadow-sm">
                  <MousePointerClick className="w-6 h-6" />
                </div>
                <div className="pr-2">
                  <h3 className="text-[#0c264d] font-bold text-sm mb-1">
                    Choice-Making
                  </h3>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    Having the fundamental power and autonomy to decide what to eat, what to wear, who to spend time with, and how to enjoy leisure time.
                  </p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-start gap-5 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
                <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
                <div className="w-12 h-12 rounded-lg bg-[#e0f2fe] text-[#0A9DC4] flex items-center justify-center shrink-0 shadow-sm border border-[#bae6fd]">
                  <Scale className="w-6 h-6" />
                </div>
                <div className="pr-2">
                  <h3 className="text-[#0c264d] font-bold text-sm mb-1">
                    Supported Decision-Making
                  </h3>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    Partnering with a trusted circle of supporters to weigh complex choices in accessible terms, preserving personal agency rather than relying on restrictive guardianship.
                  </p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-start gap-5 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
                <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
                <div className="w-12 h-12 rounded-lg bg-[#0c264d] text-white flex items-center justify-center shrink-0 shadow-sm">
                  <Megaphone className="w-6 h-6" />
                </div>
                <div className="pr-2">
                  <h3 className="text-[#0c264d] font-bold text-sm mb-1">
                    Self-Advocacy
                  </h3>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    Speaking up for one's own needs, goals, and civil rights. The self-advocacy movement continues to drive lasting systemic inclusion and dignity.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 mb-12 flex justify-end w-full clear-both">
            <button
              onClick={() => setCurrentArticle?.('intellectual-disability')}
              className="bg-[#ffd166] hover:bg-[#0c264d] text-[#0c264d] hover:text-white font-normal py-3 px-6 rounded-lg transition-colors duration-200 flex items-center gap-2 whitespace-nowrap shrink-0 shadow-sm"
            >
              <span className="text-xl">←</span>
              Back to All About ID
            </button>
          </div>

          {/* ===== REFERENCES SECTION ===== */}
          <div className="clear-both mt-16 font-spartan">
            <h3 className="font-bold mb-5 text-xl text-[#0c264d]">References</h3>

            {/* BACKGROUND SOURCES: CYAN */}
            <div>
              <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
                Background Sources
              </h4>
              <ul className="list-none text-xs space-y-3 text-slate-600 leading-relaxed p-0 m-0 break-words" style={{ textIndent: 0 }}>
                <li>Blanck, P., &amp; Martinis, J. G. (2015). "The right to make choices": Supported decision-making. <i>Inclusion</i>.</li>
                <li>Caldwell, J. (2011). Disability identity of leaders in self-advocacy. <i>Intellectual and Developmental Disabilities</i>.</li>
                <li>Nota, L., et al. (2007). Self-determination and quality of life. <i>Journal of Intellectual Disability Research</i>.</li>
                <li>Wehmeyer, M. L., &amp; Abery, B. H. (2013). Self-determination and choice. <i>Intellectual and Developmental Disabilities</i>.</li>
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* ==========================================
          TAB 2: COMMUNITY (Navy Card + 3D Accent Borders, No Icons, 2-Color Navy/Gold Grouping)
      ========================================== */}
      {activeTab === 'community' && (
        <div className="space-y-8 animate-fadeIn">

          <div className="bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl p-6 shadow-sm clear-both">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              Community &amp; Relationships
            </h2>

            <ImageWithFallback
              src="/images/intellectual-disability/intellectual-disability-living-tab2-community.webp"
              alt="Friends socializing in an inclusive community setting"
              className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#0c264d]"
            />

            <p className="text-sm text-slate-700 leading-relaxed mb-8 text-center max-w-3xl mx-auto">
              Meaningful connections and genuine community presence are essential pillars of emotional well-being. People with ID build rich, supportive networks of family, friends, neighbors, and romantic partners when inclusive opportunities are welcoming and accessible.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-5xl mx-auto">
              <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
                <div className="pl-2">
                  <h3 className="text-[#0c264d] font-bold text-sm mb-1 border-b border-gray-100 pb-1">
                    Inclusive Communities
                  </h3>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    Being an active part of a local neighborhood where you are individually known, respected, and valued for your contributions.
                  </p>
                </div>
              </div>

              <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffd166]"></div>
                <div className="pl-2">
                  <h3 className="text-[#0c264d] font-bold text-sm mb-1 border-b border-gray-100 pb-1">
                    Social Inclusion
                  </h3>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    Actively participating in clubs, faith communities, recreational teams, and local events alongside neurotypical peers without artificial barriers.
                  </p>
                </div>
              </div>

              <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
                <div className="pl-2">
                  <h3 className="text-[#0c264d] font-bold text-sm mb-1 border-b border-gray-100 pb-1">
                    Authentic Connections
                  </h3>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    Many individuals with ID bring genuine warmth, honesty, and straightforward social styles that foster deeply loyal, lasting friendships.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 mb-12 flex justify-end w-full clear-both">
            <button
              onClick={() => setCurrentArticle?.('intellectual-disability')}
              className="bg-[#ffd166] hover:bg-[#0c264d] text-[#0c264d] hover:text-white font-normal py-3 px-6 rounded-lg transition-colors duration-200 flex items-center gap-2 whitespace-nowrap shrink-0 shadow-sm"
            >
              <span className="text-xl">←</span>
              Back to All About ID
            </button>
          </div>

          {/* ===== REFERENCES SECTION ===== */}
          <div className="clear-both mt-16 font-spartan">
            <h3 className="font-bold mb-5 text-xl text-[#0c264d]">References</h3>

            {/* BACKGROUND SOURCES: CYAN */}
            <div>
              <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
                Background Sources
              </h4>
              <ul className="list-none text-xs space-y-3 text-slate-600 leading-relaxed p-0 m-0 break-words" style={{ textIndent: 0 }}>
                <li>Brown, I., &amp; Brown, R. I. (2003). <i>Quality of life and disability</i>.</li>
                <li>Carter, E. W., et al. (2009). Self-determination skills and opportunities. <i>American Journal on Intellectual and Developmental Disabilities</i>.</li>
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* ==========================================
          TAB 3: LIVING ARRANGEMENTS (Yellow Card + Horizontal Left-Icon Boxes, 2-Color Navy/Slate Grouping)
      ========================================== */}
      {activeTab === 'living' && (
        <div className="space-y-8 animate-fadeIn">

          <div className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-6 shadow-sm clear-both">
            <h2 className="text-[#0c264d] font-bold mb-6 text-2xl text-center">
              Living Arrangements &amp; Quality of Life
            </h2>

            <ImageWithFallback
              src="/images/intellectual-disability/intellectual-disability-living-tab3-arrangements.webp"
              alt="Supported living and quality of life"
              className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm border border-[#ffd166]"
            />

            <p className="text-sm text-slate-700 leading-relaxed mb-8 text-center max-w-3xl mx-auto">
              Where and how a person lives should reflect personal preference paired with tailored, flexible support. Quality of life is anchored by the same universal pillars for everyone: personal growth, self-determination, safety, and meaningful social belonging.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-4xl mx-auto">
              <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
                <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
                <div className="w-12 h-12 rounded-full bg-[#0c264d] text-white flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166]">
                  <Key className="w-6 h-6" />
                </div>
                <div className="pr-2">
                  <h3 className="text-[#0c264d] font-bold text-sm mb-1">
                    Independent Living
                  </h3>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    Living independently in an apartment or home with light, intermittent community support for complex logistics like budgeting, paying bills, or grocery planning.
                  </p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
                <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#576d8e]"></div>
                <div className="w-12 h-12 rounded-full bg-[#576d8e] text-white flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166]">
                  <UserPlus className="w-6 h-6" />
                </div>
                <div className="pr-2">
                  <h3 className="text-[#0c264d] font-bold text-sm mb-1">
                    Supported Living
                  </h3>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    Living in one's own home or apartment with customized, ongoing staff support to assist with daily routines, household management, and safety.
                  </p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
                <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#576d8e]"></div>
                <div className="w-12 h-12 rounded-full bg-[#576d8e] text-white flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166]">
                  <Users className="w-6 h-6" />
                </div>
                <div className="pr-2">
                  <h3 className="text-[#0c264d] font-bold text-sm mb-1">
                    Shared Living
                  </h3>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    Residing with supportive housemates or a companion household that blends practical daily assistance with shared friendship and community rhythm.
                  </p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
                <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
                <div className="w-12 h-12 rounded-full bg-[#0c264d] text-white flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166]">
                  <Home className="w-6 h-6" />
                </div>
                <div className="pr-2">
                  <h3 className="text-[#0c264d] font-bold text-sm mb-1">
                    Family Home
                  </h3>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    Remaining in the family home alongside community resources, respite care, and vocational or recreational programs that nurture ongoing adult independence.
                  </p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden md:col-span-2">
                <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
                <div className="w-12 h-12 rounded-full bg-[#0c264d] text-white flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166]">
                  <Star className="w-6 h-6" />
                </div>
                <div className="pr-2">
                  <h3 className="text-[#0c264d] font-bold text-sm mb-1">
                    Universal Quality of Life
                  </h3>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    When structural barriers are removed and individualized supports are honored, people with ID share unique perspectives, creativity, and vital talents with their communities—thriving on the exact same terms as anyone else.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 mb-12 flex justify-end w-full clear-both">
            <button
              onClick={() => setCurrentArticle?.('intellectual-disability')}
              className="bg-[#ffd166] hover:bg-[#0c264d] text-[#0c264d] hover:text-white font-normal py-3 px-6 rounded-lg transition-colors duration-200 flex items-center gap-2 whitespace-nowrap shrink-0 shadow-sm"
            >
              <span className="text-xl">←</span>
              Back to All About ID
            </button>
          </div>

          {/* ===== REFERENCES SECTION ===== */}
          <div className="clear-both mt-16 font-spartan">
            <h3 className="font-bold mb-5 text-xl text-[#0c264d]">References</h3>

            {/* BACKGROUND SOURCES: CYAN */}
            <div>
              <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
                Background Sources
              </h4>
              <ul className="list-none text-xs space-y-3 text-slate-600 leading-relaxed p-0 m-0 break-words" style={{ textIndent: 0 }}>
                <li>Lachapelle, Y., et al. (2005). Relationship between quality of life and self-determination. <i>Journal of Intellectual Disability Research</i>.</li>
                <li>Schalock, R. L., et al. (2005). Cross-cultural study of quality of life indicators. <i>American Journal on Mental Retardation</i>.</li>
                <li>Stancliffe, R. J., et al. (2011). Adults with ID who use services. <i>American Journal on Intellectual and Developmental Disabilities</i>.</li>
                <li>Walker, N. (2021). <i>Neuroqueer Heresies</i>.</li>
              </ul>
            </div>
          </div>
        </div>
      )}

    </article>
  );
}