import { BookOpen, List, Users, FileText, Target } from 'lucide-react';
import { ImageWithFallback } from '../figma/ImageWithFallback';

export function ArticleAbout() {
  return (
    <article className="max-w-6xl mx-auto font-spartan text-[#0c264d] animate-in fade-in duration-300 w-full min-w-0">
      <h1 className="pb-2 border-b-2 border-[#0c264d] mb-8 text-3xl font-normal text-[#0c264d]">
        About Brainopedia
      </h1>

      {/* APPROACH SECTION: Flush on page, centered heading -> centered video/WebP -> centered paragraphs */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold text-[#0c264d] mb-6 text-center">
          Our Approach
        </h2>

        <div className="w-full mb-6">
          <div className="mx-auto w-96 max-w-full">
            <video
              poster="/images/home-brain-on-book.webp"
              className="w-full h-auto rounded-lg shadow-sm border border-[#2abcd4]"
              autoPlay
              loop
              muted
              playsInline
              aria-label="Brainopedia Concept"
            >
              <source src="/images/home-brain-on-book.mp4" type="video/mp4" />
              <ImageWithFallback
                src="/images/home-brain-on-book.webp"
                alt="Brainopedia Concept"
                className="block mx-auto w-96 max-w-full h-auto rounded-lg shadow-sm border border-[#2abcd4]"
              />
            </video>
          </div>
        </div>

        <div className="max-w-3xl mx-auto text-center space-y-4">
          <p className="text-sm text-slate-700 leading-relaxed">
            Brainopedia is an innovative online encyclopedia dedicated to neurodivergent conditions. The aim is to make learning about neurodivergence informative, respectful, and accessible to all.
          </p>
          <p className="text-sm text-slate-700 leading-relaxed">
            <strong>Brainopedia is a proud project of Neurodiverse Endeavors, a registered 501(c)(3) nonprofit organization.</strong>
          </p>
        </div>
      </section>

      {/* POP-OUT CARDS: Approved V3 Palette & Varied Rounded-Square Icon Badges */}
      <div className="grid sm:grid-cols-2 gap-6 mb-12">
        <div className="bg-white p-6 rounded-xl shadow-sm border-t-4 border-[#2abcd4]">
          <div className="w-10 h-10 rounded-lg bg-[#e0f2fe] text-[#0A9DC4] flex items-center justify-center shrink-0 shadow-sm border border-[#bae6fd] mb-4">
            <FileText className="w-5 h-5" />
          </div>
          <h3 className="font-bold text-[#0c264d] text-lg mb-2">Detailed Volumes</h3>
          <p className="text-sm text-slate-700 leading-relaxed">
            Referenced statistics and cited research throughout.
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border-t-4 border-[#576d8e]">
          <div className="w-10 h-10 rounded-lg bg-[#576d8e] text-white flex items-center justify-center shrink-0 shadow-sm mb-4">
            <BookOpen className="w-5 h-5" />
          </div>
          <h3 className="font-bold text-[#0c264d] text-lg mb-2">Comprehensive Info</h3>
          <p className="text-sm text-slate-700 leading-relaxed">
            Coverage spanning symptoms, diagnosis, and treatment.
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border-t-4 border-[#ffd166]">
          <div className="w-10 h-10 rounded-lg bg-[#ffd166]/25 text-[#0c264d] flex items-center justify-center shrink-0 shadow-sm border border-[#ffd166] mb-4">
            <List className="w-5 h-5" />
          </div>
          <h3 className="font-bold text-[#0c264d] text-lg mb-2">Organized Categories</h3>
          <p className="text-sm text-slate-700 leading-relaxed">
            Six main topics organized by clear categories.
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border-t-4 border-[#0c264d]">
          <div className="w-10 h-10 rounded-lg bg-[#0c264d] text-[#ffd166] flex items-center justify-center shrink-0 shadow-sm mb-4">
            <Users className="w-5 h-5" />
          </div>
          <h3 className="font-bold text-[#0c264d] text-lg mb-2">Respectful &amp; Accessible</h3>
          <p className="text-sm text-slate-700 leading-relaxed">
            Emphasizing strengths alongside challenges.
          </p>
        </div>
      </div>

      {/* PORTRAIT VIDEO */}
      <div className="w-full flex justify-center mb-12 pt-2">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full max-w-[360px] aspect-[9/16] object-cover rounded-2xl shadow-md border-2 border-[#0c264d]/20"
        >
          <source src="/images/photo-reel.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      </div>

      {/* MISSION SECTION */}
      <section className="bg-[#ffd166]/20 border-2 border-[#ffd166] rounded-xl p-8 shadow-sm text-center">
        <div className="max-w-3xl mx-auto">
          <div className="w-12 h-12 rounded-full bg-[#0c264d] text-[#ffd166] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#2abcd4] mx-auto mb-4">
            <Target className="w-6 h-6" />
          </div>
          <h2 className="text-[#0c264d] font-bold mb-4 text-2xl uppercase tracking-widest">
            Our Mission
          </h2>
          <p className="text-sm leading-relaxed text-[#0c264d] italic">
            "To provide comprehensive, accessible, and respectful information about neurodivergent experiences, fostering understanding through well-organized, research-informed content."
          </p>
        </div>
      </section>

      {/* ===== REFERENCES SECTION ===== */}
      <div className="clear-both mt-16 font-spartan">
        <h3 className="font-bold mb-5 text-xl text-[#0c264d]">References</h3>

        {/* BACKGROUND SOURCES: CYAN */}
        <div>
          <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
            Background Sources
          </h4>
          <ul className="list-none text-xs space-y-3 text-slate-600 leading-relaxed p-0 m-0" style={{ textIndent: 0 }}>
            <li>American Psychiatric Association. (2022). <i>Diagnostic and Statistical Manual of Mental Disorders</i> (5th ed., text rev.). American Psychiatric Publishing.</li>
            <li>Singer, J. (2017). <i>NeuroDiversity: The Birth of an Idea</i>. Judy Singer.</li>
            <li>Walker, N. (2021). <i>Neuroqueer Heresies: Notes on the Neurodiversity Paradigm, Autistic Empowerment, and Postnormal Possibilities</i>. Autonomous Press.</li>
          </ul>
        </div>
      </div>
    </article>
  );
}