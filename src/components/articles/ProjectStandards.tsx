import { Code, Layout, Palette, FileText, CheckCircle, ImageIcon, Smartphone, Brain, AlertTriangle, Type, Move, Sparkles, Square } from 'lucide-react';

interface ProjectStandardsProps {
  setCurrentArticle?: (article: string) => void;
}

export function ProjectStandards({ setCurrentArticle }: ProjectStandardsProps) {
  return (
    <article className="max-w-5xl mx-auto font-spartan animate-in fade-in duration-300 w-full min-w-0 overflow-x-hidden">
      
      {/* Header */}
      <div className="pb-6 border-b-4 border-[#0c264d] mb-10">
        <h1 className="text-4xl text-[#0c264d] font-normal mb-2">
          Brainopedia Project Standards & Design System (V3)
        </h1>
        <p className="text-sm text-gray-500 font-bold uppercase tracking-widest">Last Updated: November 2026</p>
        <p className="mt-4 text-[#0c264d]">
          The definitive technical and editorial manual for the Brainopedia digital encyclopedia.
        </p>
      </div>

      {/* ===== SITE ARCHITECTURE & NAVIGATION ===== */}
      <div className="bg-white p-6 md:p-8 rounded-lg border border-gray-200 shadow-sm mt-10 font-spartan min-w-0">
        <h2 className="text-[#0c264d] font-bold mb-6 text-2xl border-b-2 border-[#0c264d] pb-2">
          Site Architecture & Navigation Guidelines
        </h2>

        <div className="space-y-6">
          
          {/* Point 1: Component Dictionary */}
          <div className="bg-[#576d8e]/10 p-5 rounded-md border-l-4 border-[#0c264d] shadow-sm flex flex-col md:flex-row gap-4 items-start min-w-0">
            <div className="w-12 h-12 rounded-full bg-[#e0f2fe] text-[#0A9DC4] flex items-center justify-center shrink-0 border border-[#bae6fd] font-bold text-xl">1</div>
            <div className="min-w-0 flex-1">
              <h3 className="font-bold text-[#0c264d] text-lg mb-2">Dynamic State Routing (The Routes Folder)</h3>
              <p className="text-sm text-slate-700 leading-relaxed mb-3">
                Brainopedia operates as a fast Single Page Application (SPA) using state-driven component dictionaries, rather than traditional React Router slash-paths.
              </p>
              <ul className="list-disc ml-5 text-sm text-slate-700 space-y-2">
                <li>All primary page navigation is handled by the <code className="bg-white px-1.5 py-0.5 rounded border border-gray-200 text-[#0A9DC4] font-semibold break-all">setCurrentArticle('article-id')</code> state function.</li>
                <li>When a user clicks a button, the application looks up the provided ID in the specific dictionary files located inside the <code className="bg-white px-1.5 py-0.5 rounded border border-gray-200 text-slate-800">routes</code> folder (such as <code className="bg-white px-1.5 py-0.5 rounded border border-gray-200 text-slate-800 break-all">coreNeurodevelopmentalRoutes.tsx</code>) and dynamically swaps the active component on the screen.</li>
                <li>To add a new standalone page to the platform, it must first be registered as a lazy-loaded component in the appropriate subgroup file inside the <code className="bg-white px-1.5 py-0.5 rounded border border-gray-200 text-slate-800">routes</code> folder before a button can route to it.</li>
              </ul>
            </div>
          </div>

          {/* Point 2: Query Parameters */}
          <div className="bg-[#576d8e]/10 p-5 rounded-md border-l-4 border-[#2abcd4] shadow-sm flex flex-col md:flex-row gap-4 items-start min-w-0">
            <div className="w-12 h-12 rounded-full bg-[#2abcd4]/20 text-[#2abcd4] flex items-center justify-center shrink-0 border border-[#2abcd4] border-opacity-40 font-bold text-xl">2</div>
            <div className="min-w-0 flex-1">
              <h3 className="font-bold text-[#0c264d] text-lg mb-2">Sub-Navigation & Query Parameters (?tab=)</h3>
              <p className="text-sm text-slate-700 leading-relaxed mb-3">
                For complex parent components that contain internal menus (such as <code className="bg-white px-1.5 py-0.5 rounded border border-gray-200 text-slate-800 break-all">ASDSupport.tsx</code>), we utilize URL query parameters (e.g., <code className="bg-white px-1.5 py-0.5 rounded border border-gray-200 text-slate-800 break-all">?tab=biomedical</code>) managed by the <code className="bg-white px-1.5 py-0.5 rounded border border-gray-200 text-[#0A9DC4] font-semibold">useSearchParams</code> hook.
              </p>
              <ul className="list-disc ml-5 text-sm text-slate-700 space-y-2">
                <li>This hybrid approach allows specific tabs to be bookmarked and shared externally without disrupting the master routing state.</li>
                <li>When building a new hub with tabs, always use <code className="bg-white px-1.5 py-0.5 rounded border border-gray-200 text-[#0A9DC4] font-semibold">useSearchParams</code> to manage the active view.</li>
              </ul>
            </div>
          </div>

          {/* Point 3: Routing Restrictions */}
          <div className="bg-[#fdf2f8] p-5 rounded-md border-l-4 border-[#be185d] shadow-sm flex flex-col md:flex-row gap-4 items-start min-w-0">
            <div className="w-12 h-12 rounded-full bg-white text-[#be185d] flex items-center justify-center shrink-0 border border-[#fbcfe8] font-bold text-xl">3</div>
            <div className="min-w-0 flex-1">
              <h3 className="font-bold text-[#831843] text-lg mb-2">Strict Routing Restriction (Preventing 404 Errors)</h3>
              <p className="text-sm text-slate-700 leading-relaxed mb-3">
                <strong>Do not attempt to implement standard React Router clean paths</strong> (e.g., <code className="bg-white px-1.5 py-0.5 rounded border border-[#fbcfe8] text-[#be185d] break-all">{"<Route path='/autism-support/:tabId'/>"}</code>) for individual sub-pages or deep-dives.
              </p>
              <ul className="list-disc ml-5 text-sm text-slate-700 space-y-2">
                <li>Because the application relies on the root URL to execute the component dictionary, forcing deep slash-paths will cause the hosting environment to search for non-existent directories, resulting in fatal 404 deployment errors upon page refresh.</li>
                <li>All internal page swapping must remain tethered to the <code className="bg-white px-1.5 py-0.5 rounded border border-[#fbcfe8] text-[#be185d] font-semibold">setCurrentArticle</code> function.</li>
              </ul>
            </div>
          </div>

        </div>
      </div>

      {/* EXPORTS, IMPORTS & ROUTING */}
      <section className="mt-16 mb-12 min-w-0">
        <h2 className="text-[#0c264d] text-2xl font-bold mb-6 flex items-center gap-2 border-b pb-2">
          <Code className="text-[#2abcd4] shrink-0" /> EXPORTS, IMPORTS & ROUTING
        </h2>
        
        <div className="bg-[#fdf2f8] border-l-4 border-[#be185d] p-5 mb-6 rounded-r-xl shadow-sm">
          <h3 className="font-bold text-[#831843] mb-2 uppercase text-xs">The Router Crash Rule (No Default Exports)</h3>
          <p className="text-sm text-slate-700">
            Brainopedia's routing engine strictly requires <strong>Named Exports</strong>. Using <code className="bg-white px-1 text-[#be185d] rounded border border-[#fbcfe8] break-words">export default function</code> will instantly crash the app and cause a blank beige screen.
          </p>
          <ul className="list-disc ml-5 mt-3 text-sm text-slate-700 space-y-2">
            <li><strong>DO USE:</strong> <code className="bg-white px-1 text-[#0c264d] rounded border border-gray-200 break-words">export function ArticleName()</code></li>
            <li><strong>NEVER USE:</strong> <code className="bg-white px-1 text-[#be185d] rounded border border-[#fbcfe8] break-words">export default function ArticleName()</code></li>
          </ul>
        </div>

        <div className="bg-[#2abcd4]/20 border-l-4 border-[#2abcd4] p-5 rounded-r-xl shadow-sm">
          <h3 className="font-bold text-[#0c264d] mb-2 uppercase text-xs">Modern React Imports</h3>
          <p className="text-sm text-slate-700">
            Because we use modern React (17+), importing React just to write JSX is obsolete and will trigger VS Code warnings (yellow squiggles). Only import specific hooks when needed.
          </p>
          <ul className="list-disc ml-5 mt-3 text-sm text-slate-700 space-y-2">
            <li><strong>DO USE:</strong> <code className="bg-white px-1 text-[#0c264d] rounded border border-gray-200 break-words">{"import { useState } from 'react';"}</code></li>
            <li><strong>REMOVE:</strong> <code className="bg-white px-1 text-[#be185d] rounded border border-[#fbcfe8] break-words">import React from 'react';</code></li>
          </ul>
        </div>
      </section>

      {/* 1. IMAGE PLACEMENT, CLEARING & NAMING STANDARDS */}
      <section className="mb-12 min-w-0">
        <h2 className="text-[#0c264d] text-2xl font-bold mb-6 flex items-center gap-2 border-b pb-2">
          <Move className="text-[#2abcd4] shrink-0" /> IMAGE PLACEMENT & SIZING
        </h2>

        <div className="bg-[#2abcd4]/20 border-l-4 border-[#2abcd4] p-5 mb-6 rounded-r-xl shadow-sm">
          <h3 className="font-bold text-[#0c264d] mb-2 uppercase text-xs">File Naming Convention:</h3>
          <p className="text-sm text-slate-700 mb-2">All graphics must follow this exact naming structure to maintain consistency across the platform:</p>
          <code className="text-sm font-bold bg-white text-[#0A9DC4] p-3 rounded border border-[#2abcd4] border-opacity-30 block w-full break-all">
            neurodivergence-section-tab-detail-about-pic.webp
          </code>
        </div>
        <div className="bg-[#2abcd4]/20 border-l-4 border-[#2abcd4] p-5 mb-6 rounded-r-xl shadow-sm">
          <h3 className="font-bold text-[#0c264d] mb-2 uppercase text-xs">Graphic File Naming Convention (No "Hero")</h3>
          <p className="text-sm text-slate-700 mb-4">
            When naming placeholder or final graphic files, <strong>NEVER use the word "hero"</strong>. Because layouts frequently change and multiple graphics may be added to a single tab, "hero" creates naming conflicts. Instead, use a sequential numbering system (`-1`, `-2`) or a precise descriptive keyword attached to the tab name.
          </p>
          
          <ul className="list-disc ml-5 text-sm text-slate-700 space-y-3">
            <li>
              <strong>DO USE:</strong> <code className="bg-white px-2 py-0.5 text-[#0c264d] rounded border border-gray-200 break-all">hyperlexia-diagnosis-tab2-1.webp</code>
            </li>
            <li>
              <strong>DO USE:</strong> <code className="bg-white px-2 py-0.5 text-[#0c264d] rounded border border-gray-200 break-all">hyperlexia-diagnosis-tab2-2.webp</code>
            </li>
            <li>
              <strong>NEVER USE:</strong> <code className="bg-white px-2 py-0.5 text-[#be185d] rounded border border-[#fbcfe8] break-all">hyperlexia-diagnosis-cognitive-hero.webp</code>
            </li>
          </ul>
        </div>
        <p className="text-sm mb-6 text-gray-600">All graphics must be implemented using the <code className="bg-gray-100 px-1 rounded">ImageWithFallback</code> component. Use these strict layout patterns:</p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-4 bg-gray-50 rounded-lg border border-gray-200 min-w-0">
            <h3 className="font-bold text-[#0c264d] text-sm mb-2">1. The Main Page Float (w-56, Mobile-First)</h3>
            <p className="text-xs mb-3 text-gray-600">Used strictly on main introductory condition pages. Centers cleanly on mobile screens and floats right with text wrap on desktop.</p>
            <code className="text-xs block bg-gray-900 text-green-400 p-3 rounded whitespace-pre-wrap break-words">
              className="w-56 max-w-full h-auto block mx-auto float-none md:float-right md:ml-6 mb-6 md:mb-4 mt-1 rounded-lg shadow-sm"
            </code>
          </div>

          <div className="p-4 bg-gray-50 rounded-lg border border-gray-200 min-w-0">
            <h3 className="font-bold text-[#0c264d] text-sm mb-2">2. The Tabbed Subpage Centered Graphic (w-96)</h3>
            <p className="text-xs mb-3 text-gray-600">Default standard for ALL graphics inside colored UI cards on tabbed subpages. Centers on both mobile and desktop and scales automatically via max-w-full.</p>
            <code className="text-xs block bg-gray-900 text-green-400 p-3 rounded whitespace-pre-wrap break-words">
              className="block mx-auto w-96 max-w-full h-auto mb-6 rounded-lg shadow-sm"
            </code>
          </div>

          <div className="p-4 bg-gray-50 rounded-lg border border-gray-200 min-w-0">
            <h3 className="font-bold text-[#0c264d] text-sm mb-2">3. The Full Width Graphic (w-full)</h3>
            <p className="text-xs mb-3 text-gray-600">Used only when a complex chart, wide diagram, or detailed visual needs to stretch across the entire width of its container.</p>
            <code className="text-xs block bg-gray-900 text-green-400 p-3 rounded whitespace-pre-wrap break-words">
              className="block mx-auto w-full max-w-full h-auto mb-6 rounded-lg shadow-sm"
            </code>
          </div>
        </div>

        <div className="text-xs text-gray-500 mt-3 mb-6 italic">
          *Note: Always append the specific card's border color to the end of the class string (e.g., <code className="bg-gray-100 px-1 rounded not-italic">border border-[#ffd166]</code>).
        </div>

        {/* MOBILE GRAPHIC RESPONSIVENESS & VISIBILITY RULES */}
        <div className="bg-[#fdf2f8] border-l-4 border-[#be185d] p-5 mt-6 rounded-r-xl shadow-sm">
          <h3 className="font-bold text-[#831843] mb-2 uppercase text-xs flex items-center gap-2">
            <Smartphone className="text-[#be185d] w-4 h-4 shrink-0" />
            Mobile Graphic Responsiveness & Visibility Rules
          </h3>
          <p className="text-sm text-slate-700 mb-3">
            Every graphic on Brainopedia must be visible and properly proportioned on mobile phones without overflowing its card or squishing text into narrow columns:
          </p>
          <ul className="list-disc ml-5 text-sm text-slate-700 space-y-2">
            <li>
              <strong>NEVER Hide Graphics on Mobile:</strong> Never use <code className="bg-white px-1.5 py-0.5 text-[#be185d] rounded border border-[#fbcfe8]">hidden sm:block</code> or <code className="bg-white px-1.5 py-0.5 text-[#be185d] rounded border border-[#fbcfe8]">hidden md:block</code> on article or subpage images. All graphics must display on mobile screens.
            </li>
            <li>
              <strong>No Floats Inside Subpage Cards:</strong> Inside tabbed subpage cards (Overview, Symptoms, Causes, Diagnosis, Support, Living), <strong>never</strong> use <code className="bg-white px-1.5 py-0.5 text-[#be185d] rounded border border-[#fbcfe8]">float-right</code>. Always place the graphic immediately below the card's <code className="bg-white px-1 rounded border border-gray-200">&lt;h2&gt;</code> header as a centered graphic using <code className="bg-white px-1.5 py-0.5 text-[#0c264d] rounded border border-gray-200 break-words">block mx-auto w-96 max-w-full h-auto mb-6</code>.
            </li>
            <li>
              <strong>Always Include <code className="bg-white px-1 rounded border border-gray-200">max-w-full h-auto</code>:</strong> Every fixed-width image (<code className="bg-white px-1 rounded border border-gray-200">w-56</code>, <code className="bg-white px-1 rounded border border-gray-200">w-96</code>) must include <code className="bg-white px-1.5 py-0.5 text-[#0c264d] rounded border border-gray-200">max-w-full h-auto</code> so it automatically shrinks on narrow mobile screens.
            </li>
            <li>
              <strong>Main Page Floats Must Be Responsive:</strong> When floating images on main condition landing pages, always use <code className="bg-white px-1.5 py-0.5 text-[#0c264d] rounded border border-gray-200 break-words">block mx-auto float-none md:float-right md:ml-6</code> so the image centers cleanly above the paragraph on phones and only floats right on tablet/desktop (<code className="bg-white px-1 rounded border border-gray-200">md:</code> and up).
            </li>
          </ul>
        </div>

        <div className="bg-[#0c264d]/20 border-l-4 border-[#0c264d] p-5 mt-6 rounded-r-lg shadow-sm">
          <h3 className="font-bold text-[#0c264d] mb-2 uppercase text-xs">The H2 Alignment Rule (Main Landing Pages Only)</h3>
          <p className="text-sm text-slate-700">
            On main condition landing pages where images float right on desktop, place the <code className="bg-white px-1 rounded border border-gray-200">&lt;ImageWithFallback&gt;</code> tag in the code <strong>immediately before</strong> the <code className="bg-white px-1 rounded border border-gray-200">&lt;h2&gt;</code> tag so the floated image aligns flush with the top of the section header. On subpage cards (where images are centered <code className="bg-white px-1 rounded border border-gray-200">w-96</code> graphics), place the image <strong>immediately after</strong> the centered <code className="bg-white px-1 rounded border border-gray-200">&lt;h2&gt;</code> tag.
          </p>
        </div>
      </section>

      {/* 2. CITATION SYSTEM */}
      <section className="mb-12 min-w-0">
        <h2 className="text-[#0c264d] text-2xl font-bold mb-6 flex items-center gap-2 border-b pb-2">
          <FileText className="text-[#2abcd4] shrink-0" /> CITATION SYSTEM
        </h2>
        
        <div className="bg-[#ffd166]/20 border-l-4 border-[#ffd166] p-5 rounded-r-lg mb-6">
          <h3 className="font-bold text-[#0c264d] mb-2 uppercase text-xs">The Self-Contained Reference Rule</h3>
          <p className="text-sm text-slate-700">
            <strong>There are no master reference lists on Brainopedia.</strong> Every single page and subpage must contain its own self-contained, context-specific reference section at the bottom. Do not omit the reference section assuming it exists elsewhere.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-4 mb-6">
          <div className="bg-[#576d8e]/10 border-l-4 border-[#10b981] p-4 text-sm min-w-0">
            <p className="font-bold mb-2 uppercase text-[#0c264d]">ONLY Use Inline Citations When:</p>
            <ul className="list-disc ml-4 space-y-2 text-slate-700">
              <li>The text cites hard statistics, explicitly named theories, or specific clinical protocols.</li>
              <li>These items go into the <strong>Cited Studies & Statistics</strong> reference list.</li>
              <li><strong>Tab Rule:</strong> Inline citations must restart at 1 for individual tabs and flow chronologically.</li>
            </ul>
          </div>
          <div className="bg-[#2abcd4]/20 border-l-4 border-[#2abcd4] p-4 text-sm min-w-0">
            <p className="font-bold mb-2 uppercase text-[#0c264d]">NEVER Use Inline Citations For:</p>
            <ul className="list-disc ml-4 space-y-2 text-slate-700">
              <li>General foundational knowledge.</li>
              <li>Descriptive symptom lists.</li>
              <li>These items must be placed directly into the <strong>Background Sources</strong> list with NO inline superscript.</li>
              <li>ALL PAGES MUST HAVE BACKGROUND SOURCES.</li>
            </ul>
          </div>
        </div>

        <div className="bg-gray-900 text-green-400 p-6 rounded-xl shadow-inner mb-6 min-w-0">
          <h3 className="text-white font-bold mb-2 text-sm">The "Naked" Superscript Standard</h3>
          <p className="text-xs text-gray-400 mb-3">All inline citations must be flush with the text, using strictly this class string:</p>
          <code className="block bg-black p-3 rounded text-xs break-words whitespace-pre-wrap">
            {`Statistics show 10%<sup className="text-[#10b981] font-bold ml-[2px] text-[10px]">1</sup>`}
          </code>
        </div>
      </section>

      {/* 3. REFERENCE SECTION MANDATORY CODE */}
      <section className="mb-12 min-w-0">
        <h2 className="text-[#0c264d] text-2xl font-bold mb-6 flex items-center gap-2 border-b pb-2">
          <CheckCircle className="text-[#2abcd4] shrink-0" /> REFERENCE SECTION CODE
        </h2>

        <div className="bg-[#0c264d]/20 border-l-4 border-[#0c264d] p-4 mb-4 text-sm text-slate-700">
          <strong>Mandatory Layout Rule:</strong> References must <strong>NOT</strong> be contained within a box, card, or styled background container. They sit flush on the page. Always use <code className="bg-white px-1 rounded text-xs break-words">{`<div className="clear-both mt-16 font-spartan">`}</code> as the main wrapper to clear floated images and provide exactly 64px of top margin spacing.
        </div>
        
        <div className="bg-[#0c264d]/20 border-l-4 border-[#0c264d] p-4 mb-4 text-sm text-slate-700">
          <strong>Mandatory Header Styling:</strong> Reference sub-headers must always include the subtle bottom border line using the exact classes: <code className="bg-white px-1 rounded text-xs break-words">border-b border-[#10b981] border-opacity-20 pb-1</code> (or cyan <code className="bg-white px-1 rounded text-xs">#2abcd4</code> for Background Sources).
        </div>

        <div className="bg-[#fdf2f8] border-4 border-[#be185d] p-6 rounded-xl overflow-hidden min-w-0">
          <pre className="bg-white p-4 rounded text-xs overflow-x-auto border border-[#fbcfe8] block break-words whitespace-pre-wrap">
{`{/* ===== REFERENCES SECTION ===== */}
<div className="clear-both mt-16 font-spartan">
  <h3 className="font-bold mb-5 text-xl text-[#0c264d]">References</h3>
  
  {/* CITED STUDIES: GREEN */}
  <div className="mb-6">
    <h4 className="text-sm uppercase tracking-wider text-[#10b981] font-bold mb-3 border-b border-[#10b981] border-opacity-20 pb-1">
      Cited Studies & Statistics
    </h4>
    <div className="text-xs space-y-3 text-slate-600 leading-relaxed" style={{ textIndent: 0 }}>
      <p>1. Author. (Year). "Title." <i>Journal</i>.</p>
    </div>
  </div>
  
  {/* BACKGROUND SOURCES: CYAN */}
  <div>
    <h4 className="text-sm uppercase tracking-wider text-[#2abcd4] font-bold mb-3 border-b border-[#2abcd4] border-opacity-20 pb-1">
      Background Sources
    </h4>
    <ul className="list-none text-xs space-y-3 text-slate-600 leading-relaxed p-0 m-0" style={{ textIndent: 0 }}>
      <li>Source Book/Manual (NO BULLET POINTS, NO NUMBERS)</li>
    </ul>
  </div>
</div>`}
          </pre>
        </div>
      </section>

      {/* 4. EDITORIAL TONE & FRAMEWORK */}
      <section className="mb-12 min-w-0">
        <h2 className="text-[#0c264d] text-2xl font-bold mb-6 flex items-center gap-2 border-b pb-2">
          <Type className="text-[#2abcd4] shrink-0" /> EDITORIAL TONE & FRAMEWORK
        </h2>
        <div className="bg-white border-2 border-[#0c264d] p-5 rounded-xl shadow-sm">
          <h3 className="font-bold text-[#0c264d] mb-2 uppercase text-xs">Strengths-Based Approach:</h3>
          <p className="text-sm text-slate-700">
            All content, definitions, and articles must be presented through a strengths-based model. We prioritize highlighting character-driven excellence, capabilities, and holistic understanding, rather than relying strictly on deficit-based clinical language.
          </p>
        </div>

        <div className="bg-white border-2 border-[#2abcd4] p-5 rounded-xl shadow-sm mt-6">
          <h3 className="font-bold text-[#0c264d] mb-2 uppercase text-xs">The Two-Sentence Rule (Main Landing Pages Only):</h3>
          <p className="text-sm text-slate-700 mb-3">
            To maintain highly scannable, digestible content, the introductory section cards on <strong>main condition landing pages</strong> must strictly be condensed into <strong>one single paragraph containing exactly two sentences</strong>.
          </p>
          <div className="bg-[#2abcd4]/20 p-3 rounded border-l-4 border-[#0A9DC4] text-xs text-slate-700">
            <strong>CRITICAL EXCEPTION (Subpages Need Depth):</strong> This two-sentence truncation rule does <strong>NOT</strong> apply to the detailed subpage components (Overview, Symptoms, Causes, Diagnosis, Support, Living). Subpages and their respective tabs must retain their comprehensive, long-form educational paragraphs to fully serve their purpose.
          </div>
        </div>
      </section>

      {/* 5. SYMBOL & EMOJI POLICIES */}
      <section className="mb-12 min-w-0">
        <h2 className="text-[#0c264d] text-2xl font-bold mb-6 flex items-center gap-2 border-b pb-2">
          <ImageIcon className="text-[#2abcd4] shrink-0" /> SYMBOLS & EMOJIS
        </h2>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white border-2 border-[#2abcd4] p-5 rounded-xl shadow-sm">
            <h3 className="font-bold text-[#0c264d] mb-2 uppercase text-xs">Autism Representation:</h3>
            <p className="text-sm text-slate-700"><strong>ALWAYS:</strong> Gold infinity symbol (∞)</p>
            <p className="text-sm text-[#be185d] font-bold mt-1">NEVER: Puzzle piece symbols</p>
          </div>
          
          <div className="bg-[#fdf2f8] border-l-4 border-[#be185d] p-5 rounded-r-lg shadow-sm">
            <h3 className="font-bold text-[#831843] mb-2 uppercase text-xs">Emoji Policy:</h3>
            <p className="text-sm text-slate-700">DO NOT use emojis in headings or body text. Maintain professional tone.</p>
          </div>
        </div>
      </section>

      {/* COLOR PALETTE */}
      <section className="mb-10 min-w-0">
        <h2 className="text-[#0c264d] text-2xl font-bold mb-4 flex items-center gap-2 border-b pb-2">
          <Palette className="text-[#2abcd4] shrink-0" /> COLOR PALETTE
        </h2>
        
        <h3 className="text-[#0c264d] font-bold text-lg mb-3">Primary Colors</h3>
        <div className="space-y-2 mb-4 ml-2 sm:ml-4 text-sm text-slate-700">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-12 h-12 rounded border-2 border-gray-300 shrink-0" style={{backgroundColor: '#ffd166'}}></div>
            <p className="min-w-0"><strong>Yellow (Primary):</strong> <code className="bg-gray-100 px-2 py-1 rounded break-words">#ffd166</code> - Used for buttons, tab backgrounds, highlights, dots/diamonds, badge accents</p>
          </div>
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-12 h-12 rounded border-2 border-gray-300 shrink-0" style={{backgroundColor: '#2abcd4'}}></div>
            <p className="min-w-0"><strong>Cyan (Accent):</strong> <code className="bg-gray-100 px-2 py-1 rounded break-words">#2abcd4</code> - Used for borders, links, decorative elements, dots/diamonds, badge accents</p>
          </div>
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-12 h-12 rounded border-2 border-gray-300 shrink-0" style={{backgroundColor: '#0A9DC4'}}></div>
            <p className="min-w-0"><strong>Dark Cyan (Professional):</strong> <code className="bg-gray-100 px-2 py-1 rounded break-words">#0A9DC4</code> - Used for active tab states, icons, dots/diamonds, badge accents</p>
          </div>
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-12 h-12 rounded border-2 border-gray-300 shrink-0" style={{backgroundColor: '#0c264d'}}></div>
            <p className="min-w-0"><strong>Dark Navy Blue:</strong> <code className="bg-gray-100 px-2 py-1 rounded break-words">#0c264d</code> - Primary text color, headers, hover states, badges, dots/diamonds</p>
          </div>
        </div>

        <h3 className="text-[#0c264d] font-bold text-lg mb-3 mt-6">Secondary Colors</h3>
        <div className="space-y-2 mb-4 ml-2 sm:ml-4 text-sm text-slate-700">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-12 h-12 rounded border-2 border-gray-300 shrink-0" style={{backgroundColor: '#10b981'}}></div>
            <p className="min-w-0"><strong>Bright Green (Citations ONLY):</strong> <code className="bg-gray-100 px-2 py-1 rounded break-words">#10b981</code> - ONLY for citation superscript numbers and Cited Studies header. NEVER use for borders or icons.</p>
          </div>
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-12 h-12 rounded border-2 border-gray-300 shrink-0" style={{backgroundColor: '#ffffff'}}></div>
            <p className="min-w-0"><strong>White:</strong> <code className="bg-gray-100 px-2 py-1 rounded break-words">#ffffff</code> - Card backgrounds, content areas</p>
          </div>
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-12 h-12 rounded border-2 border-gray-300 shrink-0" style={{backgroundColor: '#576d8e'}}></div>
            <p className="min-w-0"><strong>Canva Slate (Grey-Blue):</strong> <code className="bg-gray-100 px-2 py-1 rounded break-words">#576d8e</code> - Alternate section backgrounds (10–20% opacity), 3D stripes, badges, dots/diamonds</p>
          </div>
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-12 h-12 rounded border-2 border-gray-300 shrink-0" style={{backgroundColor: '#f4f4f4'}}></div>
            <p className="min-w-0"><strong>Beige Background:</strong> <code className="bg-gray-100 px-2 py-1 rounded break-words">#f4f4f4</code> - Background, book covers, mini cards if variety is needed</p>
          </div>
        </div>
      </section>

      {/* CARD STYLING & CONTAINERS */}
      <section className="mb-12 min-w-0">
        <h2 className="text-[#0c264d] text-2xl font-bold mb-4 flex items-center gap-2 border-b pb-2">
          <Layout className="text-[#2abcd4] shrink-0" /> CARD STYLING & CONTAINERS
        </h2>
        <div className="bg-[#576d8e]/10 border border-gray-200 p-5 rounded-lg shadow-sm mb-6">
          <h3 className="font-bold text-[#0c264d] mb-3 uppercase text-xs">Standard Card Color Rules</h3>
          <p className="text-sm text-gray-700 mb-4">
            To break up dense text, content sections should be wrapped in colorful, styled cards. Card backgrounds must <strong>always</strong> be a lightened/pastel version of our core colors, paired with a darker, thicker border of the same color family. Use these exact combinations and inner-card pairings unless otherwise specified:
          </p>

          <div className="bg-[#2abcd4]/20 border-l-4 border-[#0A9DC4] p-4 mb-5 rounded-r-lg shadow-sm">
            <h4 className="text-xs font-bold text-[#0c264d] uppercase mb-1">Standard Tab Sequence & Layout Rule</h4>
            <p className="text-xs text-slate-700 leading-relaxed mb-2">
              For standard 3-tab pages, strictly follow this styling sequence for the primary (top) card to maintain visual rhythm: <strong>Tab 1 = bg-[#2abcd4]/20, Tab 2 = bg-[#0c264d]/20, Tab 3 = bg-[#ffd166]/20.</strong>
            </p>
            
            <p className="text-xs text-slate-700 leading-relaxed mb-4">
              <strong>Multiple Cards Per Tab:</strong> Because most tabs have two or more large container cards, you should mix styles from the other primary cards on the subsequent containers (alternating Cyan, Navy, or Yellow) to provide visual variety. For example, if Tab 1 has two cards, Card 1 is Cyan, and Card 2 can be Navy or Yellow.
            </p>

            <p className="text-xs text-slate-700 leading-relaxed">
              <strong>No Adjacent Cyans Rule:</strong> When creating borders for 3D boxes, icon badges, bare icons, dots/diamonds, or steps, do NOT place the two shades of cyan (<code className="bg-white px-1 rounded">#2abcd4</code> and <code className="bg-white px-1 rounded">#0A9DC4</code>) next to each other. Use Canva Slate / Grey-Blue (<code className="bg-white px-1 rounded">#576d8e</code>) if the primary colors have been used.
            </p>
          </div>

          <ul className="list-disc ml-5 text-sm text-gray-700 space-y-4">
            <li>
              <strong>Cyan Cards (Tab 1 Default):</strong> <code className="bg-gray-100 px-2 py-1 rounded break-words">bg-[#2abcd4]/20 border-2 border-[#2abcd4]</code>
              <p className="mt-1 text-slate-600">
                Inner cards may use bare Lucide icons, Multi-Color Rounded Squares, or Monochromatic/Double-Ring badges stacked <strong>directly above the text</strong> (using <code className="bg-gray-100 px-1 rounded text-xs">flex flex-col items-center text-center</code>). Do not place icons to the left in grid cards, as it forces text into narrow columns.
              </p>
            </li>
            <li>
              <strong>Navy Cards (Tab 2 Default):</strong> <code className="bg-gray-100 px-2 py-1 rounded break-words">bg-[#0c264d]/20 border-2 border-[#0c264d] rounded-xl</code>
              <p className="mt-1 text-slate-600">
                Inner cards <em>MUST</em> utilize the <strong>3D Accent Border</strong> (colored left stripe) on a stark white background using Navy, Cyan, Dark Cyan, Gold, or Slate. Inside these 3D mini cards, <strong>do NOT use icons, numbered circles, or CSS dot/diamond bullets</strong>—the left stripe provides enough visual hierarchy on its own.
              </p>
            </li>
            <li>
              <strong>Yellow Cards (Tab 3 Default):</strong> <code className="bg-gray-100 px-2 py-1 rounded break-words">bg-[#ffd166]/20 border-2 border-[#ffd166]</code>
              <p className="mt-1 text-slate-600">
                Inner cards should use <strong>Icon Badges</strong> (Multi-Color Double Rings, Multi-Color Rounded Squares, or High-Contrast Circles) in varied approved color combinations and sizes (<code className="bg-gray-100 px-1 rounded text-xs">w-10 h-10</code> for compact grids; <code className="bg-gray-100 px-1 rounded text-xs">w-12 h-12</code> or <code className="bg-gray-100 px-1 rounded text-xs">w-14 h-14</code> for horizontal side-badge feature cards). Never place gold icons directly on yellow backgrounds—use Navy (<code className="bg-gray-100 px-1 rounded text-xs">#0c264d</code>), Slate (<code className="bg-gray-100 px-1 rounded text-xs">#576d8e</code>), or Dark Cyan (<code className="bg-gray-100 px-1 rounded text-xs">#0A9DC4</code>) for strong contrast.
              </p>
            </li>
          </ul>
        </div>
        
        <div className="bg-[#fdf2f8] border-l-4 border-[#be185d] p-5 rounded-r-lg shadow-sm mb-6">
          <h3 className="font-bold text-[#831843] mb-2 uppercase text-xs">Accessible Warning & Myth Cards</h3>
          <p className="text-sm text-slate-700 mb-3">
            Standard bright red is banned due to harsh contrast and accessibility concerns. For "What it is NOT" sections, debunked myths, or critical impacts, strictly use the Maroon/Pink accessible palette:
          </p>
          <ul className="list-disc ml-5 text-sm text-slate-700 space-y-2">
            <li><strong>Background:</strong> Soft Pink (<code className="bg-white px-1 rounded text-[#831843] border border-[#fbcfe8]">bg-[#fdf2f8]</code>)</li>
            <li><strong>Outer Borders & Icons:</strong> Deep Maroon (<code className="bg-white px-1 rounded text-[#831843] border border-[#fbcfe8]">border-[#be185d]</code> or <code className="bg-white px-1 rounded text-[#831843] border border-[#fbcfe8]">text-[#be185d]</code>)</li>
            <li><strong>Text & Headers:</strong> Dark Maroon (<code className="bg-white px-1 rounded text-[#831843] border border-[#fbcfe8]">text-[#831843]</code>)</li>
            <li><strong>Inner Grid Cards:</strong> Use a white background with a thick left accent border (<code className="bg-white px-1 rounded text-[#831843] border border-[#fbcfe8]">bg-white border-l-4 border-[#be185d]</code>).</li>
          </ul>
        </div>

        <div className="bg-[#576d8e]/10 border-2 border-[#576d8e] rounded-xl p-6 shadow-sm clear-both mb-6 min-w-0">
          <h3 className="font-bold text-[#0c264d] mb-4 uppercase text-xs border-b border-gray-300 pb-2">3D Accent Border Cards (No Redundant Icons)</h3>
          <p className="text-sm text-slate-700 mb-4">
            When a section has too many repetitive Lucide icons, or when placing inner cards inside a Navy/Slate container, use this "3D stripe" design pattern to create visual hierarchy. It uses absolute positioning to paint a thick accent stripe down the left edge. <strong>Do NOT combine these with dot/diamond bullets or numbered circles</strong>—the stripe itself is the visual anchor.
          </p>

          <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden max-w-sm mb-4">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
            <div className="pl-2">
              <h3 className="text-[#0c264d] font-bold text-sm mb-1 border-b border-gray-100 pb-1">Card Title</h3>
              <p className="text-xs text-slate-700 leading-relaxed">This is the inner card content with the thick Dark Cyan accent stripe on the left.</p>
            </div>
          </div>
          
          <code className="text-xs block bg-gray-900 text-green-400 p-3 rounded whitespace-pre-wrap break-words">
            {`<div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 relative overflow-hidden">
  <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#0A9DC4]"></div>
  <div className="pl-2">
    <h3 className="text-[#0c264d] font-bold text-sm mb-1 border-b border-gray-100 pb-1">Title</h3>
    <p className="text-xs text-slate-700">Content goes here.</p>
  </div>
</div>`}
          </code>
        </div>

        <div className="bg-[#576d8e]/10 border-2 border-[#576d8e] rounded-xl p-6 shadow-sm clear-both mb-6 min-w-0">
          <h3 className="font-bold text-[#0c264d] mb-4 uppercase text-xs border-b border-gray-300 pb-2">Multi-Colored CSS Dots & Diamonds (No Plain Monochrome Dots)</h3>
          <p className="text-sm text-slate-700 mb-4">
            <strong>Do NOT use plain single-color dots across a list.</strong> CSS dot bullets (<code className="bg-white px-1 rounded border border-gray-200">rounded-full</code>) and rotated CSS diamonds (<code className="bg-white px-1 rounded border border-gray-200">rotate-45</code>) are only permitted when rotated across multiple approved brand colors: <strong>Navy (#0c264d), Gold (#ffd166), Cyan (#2abcd4), Dark Cyan (#0A9DC4), and Grey-Blue Slate (#576d8e)</strong>. Never place the two shades of cyan directly adjacent to each other.
          </p>
          
          {/* VISUAL EXAMPLES */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 space-y-3 min-w-0">
              <div className="flex items-start gap-3">
                <div className="w-2.5 h-2.5 rounded-full bg-[#0c264d] mt-1.5 shrink-0"></div>
                <div className="min-w-0">
                  <h3 className="text-[#0c264d] font-bold text-sm mb-1">Multi-Colored CSS Dot 1</h3>
                  <p className="text-xs text-slate-700 leading-relaxed">Starts with Navy (#0c264d) circle bullet.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2.5 h-2.5 rounded-full bg-[#ffd166] mt-1.5 shrink-0"></div>
                <div className="min-w-0">
                  <h3 className="text-[#0c264d] font-bold text-sm mb-1">Multi-Colored CSS Dot 2</h3>
                  <p className="text-xs text-slate-700 leading-relaxed">Alternates to Gold (#ffd166) circle bullet.</p>
                </div>
              </div>
            </div>

            <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 space-y-3 min-w-0">
              <div className="flex items-start gap-3">
                <div className="w-2.5 h-2.5 rotate-45 bg-[#2abcd4] mt-1.5 shrink-0"></div>
                <div className="min-w-0">
                  <h3 className="text-[#0c264d] font-bold text-sm mb-1">Multi-Colored CSS Diamond 1</h3>
                  <p className="text-xs text-slate-700 leading-relaxed">Uses Cyan (#2abcd4) rotated diamond (<code className="bg-gray-100 px-1 rounded">rotate-45</code>).</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2.5 h-2.5 rotate-45 bg-[#576d8e] mt-1.5 shrink-0"></div>
                <div className="min-w-0">
                  <h3 className="text-[#0c264d] font-bold text-sm mb-1">Multi-Colored CSS Diamond 2</h3>
                  <p className="text-xs text-slate-700 leading-relaxed">Alternates to Slate (#576d8e) rotated diamond.</p>
                </div>
              </div>
            </div>
          </div>

          <code className="text-xs block bg-gray-900 text-green-400 p-3 rounded whitespace-pre-wrap break-words">
            {`{/* Multi-Colored CSS Dots: alternate bg-[#0c264d], bg-[#ffd166], bg-[#2abcd4], bg-[#576d8e], bg-[#0A9DC4] */}
<div className="flex items-start gap-3">
  <div className="w-2.5 h-2.5 rounded-full bg-[#0c264d] mt-1.5 shrink-0"></div>
  <div>
    <h3 className="text-[#0c264d] font-bold text-sm mb-1">Title</h3>
    <p className="text-xs text-slate-700">Content goes here.</p>
  </div>
</div>

{/* Multi-Colored CSS Diamonds (rotate-45): alternate across the same brand colors */}
<div className="flex items-start gap-3">
  <div className="w-2.5 h-2.5 rotate-45 bg-[#2abcd4] mt-1.5 shrink-0"></div>
  <div>
    <h3 className="text-[#0c264d] font-bold text-sm mb-1">Title</h3>
    <p className="text-xs text-slate-700">Content goes here.</p>
  </div>
</div>`}
          </code>
        </div>

        <div className="bg-[#576d8e]/10 border-2 border-[#576d8e] rounded-xl p-6 shadow-sm clear-both mb-6 min-w-0">
          <h3 className="font-bold text-[#0c264d] mb-4 uppercase text-xs border-b border-gray-300 pb-2">Numbered Steps & Circular Badges</h3>
          <p className="text-sm text-slate-700 mb-4">
            Use perfect flexbox circles (<code className="bg-white px-1 rounded border border-gray-200">rounded-full flex items-center justify-center</code>) to wrap numbers or icons for step-by-step processes, rankings, or prominent list items.
          </p>
          
          {/* VISUAL EXAMPLE */}
          <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 flex items-center gap-4 mb-4 max-w-sm">
            <div className="w-8 h-8 rounded-full bg-[#ffd166] text-[#0c264d] flex items-center justify-center font-bold shrink-0 shadow-sm border border-[#ffd166] border-opacity-30">
              1
            </div>
            <div className="min-w-0">
              <p className="text-sm text-[#0c264d] font-bold">Step One: Definition</p>
              <p className="text-xs text-slate-500">Subtitle or short description.</p>
            </div>
          </div>

          <code className="text-xs block bg-gray-900 text-green-400 p-3 rounded whitespace-pre-wrap break-words">
            {`<div className="flex items-center gap-4">
  <div className="w-8 h-8 rounded-full bg-[#ffd166] text-[#0c264d] flex items-center justify-center font-bold shrink-0">
    1
  </div>
  <div>
    <p className="text-sm text-[#0c264d] font-bold">Step text here</p>
    <p className="text-xs text-slate-500">Subtitle text</p>
  </div>
</div>`}
          </code>
        </div>

        {/* APPROVED ICON BADGE STYLES, COLOR VARIETY & SIZING */}
        <div className="bg-[#576d8e]/10 border-2 border-[#576d8e] rounded-xl p-6 shadow-sm clear-both mb-6 min-w-0">
          <h3 className="font-bold text-[#0c264d] mb-4 uppercase text-xs border-b border-gray-300 pb-2">Approved Icon Badge Styles, Color Variety & Sizing</h3>
          <p className="text-sm text-slate-700 mb-3">
            Mix badge shapes, colors, and sizes across sections to prevent visual repetition. <strong className="text-[#0c264d]">Bare, darker-colored icons can still be used without a background when needed.</strong> Never use Bright Green (<code className="bg-white px-1 rounded border border-gray-200">#10b981</code>) for icon badges (citations only).
          </p>
          <ul className="list-disc ml-5 text-xs text-slate-700 space-y-1 mb-5">
            <li><strong>Standard Grid Badges:</strong> <code className="bg-white px-1 rounded border border-gray-200">w-10 h-10</code> with <code className="bg-white px-1 rounded border border-gray-200">w-5 h-5</code> icons (default for 3- or 4-column stacked cards).</li>
            <li><strong>Large Feature Badges:</strong> <code className="bg-white px-1 rounded border border-gray-200">w-12 h-12</code> (<code className="bg-white px-1 rounded border border-gray-200">w-6 h-6</code> icon) or <code className="bg-white px-1 rounded border border-gray-200">w-14 h-14</code> (<code className="bg-white px-1 rounded border border-gray-200">w-7 h-7</code> icon) for horizontal side-badge feature cards or 2-column spotlight callouts.</li>
          </ul>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            {/* 1. Multi-Color Double Ring */}
            <div className="bg-white p-4 rounded-xl shadow-sm border border-[#ffd166] flex flex-col items-center text-center min-w-0">
              <div className="w-12 h-12 rounded-full bg-[#0c264d] text-[#ffd166] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#2abcd4] mb-3">
                <Sparkles className="w-6 h-6" />
              </div>
              <h3 className="text-[#0c264d] font-bold text-xs mb-1">1. Multi-Color Double Ring</h3>
              <p className="text-[10px] text-slate-500 leading-relaxed">Vary fill, icon, and ring across Navy, Gold, Cyans, and Slate.</p>
            </div>

            {/* 2. Multi-Color Rounded Square */}
            <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 flex flex-col items-center text-center min-w-0">
              <div className="w-10 h-10 rounded-lg bg-[#576d8e] text-white flex items-center justify-center shrink-0 shadow-sm mb-3">
                <Square className="w-5 h-5" />
              </div>
              <h3 className="text-[#0c264d] font-bold text-xs mb-1">2. Multi-Color Rounded Square</h3>
              <p className="text-[10px] text-slate-500 leading-relaxed">Use <code className="bg-gray-100 rounded px-1">rounded-lg</code> in Navy, Slate, Soft Cyan, or Gold/Navy.</p>
            </div>

            {/* 3. Monochromatic Circle (Cyan) */}
            <div className="bg-white p-4 rounded-xl shadow-sm border border-[#2abcd4] border-opacity-30 flex flex-col items-center text-center min-w-0">
              <div className="w-10 h-10 rounded-full bg-[#e0f2fe] text-[#0A9DC4] flex items-center justify-center shrink-0 shadow-sm border border-[#bae6fd] mb-3">
                <Brain className="w-5 h-5" />
              </div>
              <h3 className="text-[#0c264d] font-bold text-xs mb-1">3. Monochromatic Circle</h3>
              <p className="text-[10px] text-slate-500 leading-relaxed">Light Cyan background with a darker Cyan icon.</p>
            </div>

            {/* 4. High Contrast Circle (Gold/Navy) */}
            <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 flex flex-col items-center text-center min-w-0">
              <div className="w-10 h-10 rounded-full bg-[#ffd166]/20 text-[#0c264d] flex items-center justify-center shrink-0 shadow-sm border border-[#ffd166] border-opacity-50 mb-3">
                <Layout className="w-5 h-5" />
              </div>
              <h3 className="text-[#0c264d] font-bold text-xs mb-1">4. High-Contrast Circle</h3>
              <p className="text-[10px] text-slate-500 leading-relaxed">Gold /20 backgrounds MUST use Navy icons for visibility.</p>
            </div>
          </div>

          {/* 5. Horizontal Side-Badge Feature Card Visual Example */}
          <div className="flex flex-col sm:flex-row gap-5 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden mb-6 min-w-0">
            <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
            <div className="w-12 h-12 rounded-full bg-[#0c264d] text-white flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166]">
              <Sparkles className="w-6 h-6" />
            </div>
            <div className="min-w-0">
              <h3 className="text-[#0c264d] font-bold text-sm mb-1">5. Horizontal Side-Badge Feature Card</h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                Pairs a larger <code className="bg-gray-100 px-1 rounded">w-12 h-12</code> or <code className="bg-gray-100 px-1 rounded">w-14 h-14</code> Double Ring or Rounded Square on the left with a subtle right-edge accent bar.
              </p>
            </div>
          </div>

          {/* CODE SNIPPETS */}
          <div className="bg-gray-900 rounded-lg p-4 space-y-4 min-w-0">
            <div>
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-2">1. Multi-Color Double Rings (Circle + Offset Ring)</p>
              <code className="text-xs block text-green-400 whitespace-pre-wrap break-words">
{`{/* Navy / Gold Ring */}
<div className="w-12 h-12 rounded-full bg-[#0c264d] text-white flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166]">
  <Sparkles className="w-6 h-6" />
</div>

{/* Navy / Cyan Ring */}
<div className="w-12 h-12 rounded-full bg-[#0c264d] text-[#ffd166] flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#2abcd4]">
  <Sparkles className="w-6 h-6" />
</div>

{/* Cyan / Navy Ring */}
<div className="w-12 h-12 rounded-full bg-[#2abcd4] text-white flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#0c264d]">
  <Sparkles className="w-6 h-6" />
</div>

{/* Slate / Gold Ring */}
<div className="w-12 h-12 rounded-full bg-[#576d8e] text-white flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166]">
  <Sparkles className="w-6 h-6" />
</div>`}
              </code>
            </div>
            
            <div className="border-t border-gray-700 pt-4">
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-2">2. Multi-Color Rounded Squares (rounded-lg)</p>
              <code className="text-xs block text-green-400 whitespace-pre-wrap break-words">
{`{/* Navy Square */}
<div className="w-10 h-10 rounded-lg bg-[#0c264d] text-[#ffd166] flex items-center justify-center shrink-0 shadow-sm">
  <Square className="w-5 h-5" />
</div>

{/* Slate Square */}
<div className="w-10 h-10 rounded-lg bg-[#576d8e] text-white flex items-center justify-center shrink-0 shadow-sm">
  <Square className="w-5 h-5" />
</div>

{/* Soft Cyan Square */}
<div className="w-10 h-10 rounded-lg bg-[#e0f2fe] text-[#0A9DC4] flex items-center justify-center shrink-0 shadow-sm border border-[#bae6fd]">
  <Square className="w-5 h-5" />
</div>

{/* Gold/Navy Square */}
<div className="w-10 h-10 rounded-lg bg-[#ffd166]/25 text-[#0c264d] flex items-center justify-center shrink-0 shadow-sm border border-[#ffd166]">
  <Square className="w-5 h-5" />
</div>`}
              </code>
            </div>

            <div className="border-t border-gray-700 pt-4">
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-2">3. Monochromatic Circle (Cyan) & 4. High-Contrast Circle (Gold/Navy)</p>
              <code className="text-xs block text-green-400 whitespace-pre-wrap break-words">
{`{/* 3. Monochromatic Circle (Cyan) */}
<div className="w-10 h-10 rounded-full bg-[#e0f2fe] text-[#0A9DC4] flex items-center justify-center shrink-0 shadow-sm border border-[#bae6fd]">
  <Brain className="w-5 h-5" />
</div>

{/* 4. High-Contrast Circle (Gold/Navy) */}
<div className="w-10 h-10 rounded-full bg-[#ffd166]/20 text-[#0c264d] flex items-center justify-center shrink-0 shadow-sm border border-[#ffd166] border-opacity-50">
  <Layout className="w-5 h-5" />
</div>`}
              </code>
            </div>

            <div className="border-t border-gray-700 pt-4">
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-2">5. Horizontal Side-Badge Feature Card</p>
              <code className="text-xs block text-green-400 whitespace-pre-wrap break-words">
{`<div className="flex flex-col sm:flex-row gap-5 p-5 bg-white rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
  <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#0c264d]"></div>
  <div className="w-12 h-12 rounded-full bg-[#0c264d] text-white flex items-center justify-center shrink-0 shadow-md ring-2 ring-offset-2 ring-[#ffd166]">
    <Sparkles className="w-6 h-6" />
  </div>
  <div>
    <h3 className="text-[#0c264d] font-bold text-sm mb-1">Feature Title</h3>
    <p className="text-xs text-slate-700 leading-relaxed">Feature description goes here.</p>
  </div>
</div>`}
              </code>
            </div>
          </div>
        </div>
      </section>

      {/* TYPOGRAPHY SIZING RULE */}
      <section className="mb-12 min-w-0">
        <h2 className="text-[#0c264d] text-2xl font-bold mb-4 flex items-center gap-2 border-b pb-2">
          <Type className="text-[#2abcd4] shrink-0" /> TYPOGRAPHY
        </h2>

        <div className="bg-[#2abcd4]/20 border-l-4 border-[#2abcd4] p-5 rounded-r-xl shadow-sm mb-6">
          <h3 className="font-bold text-[#0c264d] mb-2 uppercase text-xs">Typography Sizing: Paragraphs vs. Mini-Card Lists</h3>
          <p className="text-sm text-slate-700 mb-6">
            To maintain a clean, breathable design hierarchy, strict font sizing rules apply to separate standard reading text from dense bulleted information.
          </p>
          <ul className="list-disc ml-5 text-sm text-slate-700 space-y-3">
            <li>
              <strong>Intro & Body Paragraphs (<code className="bg-white px-1 text-[#0c264d] rounded border border-gray-200">text-sm</code>):</strong> Standard reading text—whether floating next to an image, or centered directly below a graphic—must remain at the standard <code className="bg-white px-1 text-[#0c264d] rounded border border-gray-200">text-sm</code> size (14px) across all subpage tabs to ensure maximum readability.
            </li>
            <li>
              <strong>Mini-Card Bulleted Lists (<code className="bg-white px-1 text-[#0c264d] rounded border border-gray-200">text-xs</code>):</strong> To prevent text from feeling cramped, bulleted lists placed inside smaller grid cards (especially in dense 3-column or 4-column layouts) must be scaled down.
            </li>
            <li>
              <strong>Implementation:</strong> <code className="bg-white px-1 text-[#0c264d] rounded border border-gray-200 break-all">&lt;ul className="list-disc ml-5 text-xs text-slate-700 space-y-2"&gt;</code>
            </li>
          </ul>
        </div>

        <h3 className="text-[#0c264d] font-bold text-lg mb-3">Font Family</h3>
        <ul className="list-disc ml-8 space-y-2 mb-4 text-sm text-slate-700">
          <li><strong>Primary Font:</strong> League Spartan (<code className="bg-gray-100 px-1 rounded">font-spartan</code>) - Used for ALL body text throughout the site</li>
          <li><strong>Fallback:</strong> system-ui, sans-serif</li>
        </ul>

        <h3 className="text-[#0c264d] font-bold text-lg mb-3">Font Sizes & Weights</h3>
        <ul className="list-disc ml-8 space-y-2 mb-4 text-sm text-slate-700">
          <li><strong>DO NOT</strong> use Tailwind font size classes (text-xl, text-2xl, etc.) unless specifically requested</li>
          <li><strong>DO NOT</strong> use Tailwind font weight classes (font-bold, font-semibold, etc.) unless specifically requested</li>
          <li><strong>Exception:</strong> Except for the cards that have bulleted lists inside them -- as mentioned under mini-card bulleted lists above, where those are <code className="bg-gray-100 px-1 rounded">text-xs</code> -- <code className="bg-gray-100 px-2 py-1 rounded break-words">text-sm</code> is standardized for ALL tabs across all subpages (14px)</li>
          <li>Default body text relies on globals.css styling</li>
        </ul>

        <h3 className="text-[#0c264d] font-bold text-lg mb-3">Headers</h3>
        <ul className="list-disc ml-8 space-y-2 text-sm text-slate-700">
          <li className="text-[#be185d] font-bold">STRICT RULE: <code className="bg-[#fdf2f8] px-1 rounded break-words">&lt;h1&gt;</code> tags MUST NEVER be bolded. Use <code className="bg-[#fdf2f8] px-1 rounded break-words">font-normal</code>.</li>
          <li><code className="bg-gray-100 px-2 py-1 rounded break-words">&lt;h2&gt;</code> and <code className="bg-gray-100 px-2 py-1 rounded break-words">&lt;h3&gt;</code> tags MUST ALWAYS be bolded (<code className="bg-gray-100 px-2 py-1 rounded break-words">font-bold</code>).</li>
          <li>Custom font sizes/weights only when user explicitly requests them</li>
        </ul>
      </section>

      {/* 6. INFORMATION ARCHITECTURE & TAB ORDERING */}
      <section className="mb-12 min-w-0">
        <h2 className="text-[#0c264d] text-2xl font-bold mb-6 flex items-center gap-2 border-b pb-2">
          <Layout className="text-[#2abcd4] shrink-0" /> INFORMATION ARCHITECTURE
        </h2>

        <div className="bg-[#ffd166]/20 border-l-4 border-[#ffd166] p-5 rounded-r-lg">
          <h3 className="font-bold text-[#0c264d] mb-2">Graphic Naming Integrity</h3>
          <p className="text-sm text-slate-700">If a graphic's file name no longer matches its tab location due to restructuring (e.g., an "overview" graphic is moved into the "genetics" tab), <strong>maintain the original file name</strong>. Do not rename the file, as this prevents broken links across the platform.</p>
        </div>
      </section>

      {/* 7. TABS & NAVIGATION BUTTONS */}
      <section className="mb-12 min-w-0">
        <h2 className="text-[#0c264d] text-2xl font-bold mb-6 flex items-center gap-2 border-b pb-2">
          <Palette className="text-[#2abcd4] shrink-0" /> TABS & NAVIGATION BUTTONS
        </h2>
        
        <div className="bg-white border border-gray-200 p-5 rounded-lg shadow-sm mb-6">
          <h3 className="font-bold text-[#0c264d] mb-4 uppercase text-xs">Font Rules & Styling</h3>
          <ul className="list-disc ml-5 text-sm text-gray-700 space-y-2 mb-4">
            <li><strong>Weight:</strong> Normal (<code className="bg-gray-100 px-1 rounded break-words">font-normal</code>).</li>
            <li className="text-[#be185d] font-bold">STRICT RULE: NO bolding (<code className="bg-[#fdf2f8] px-1 rounded break-words">font-bold</code> or <code className="bg-[#fdf2f8] px-1 rounded break-words">font-semibold</code>) is allowed on tabs, standard navigation buttons, or "About" buttons. Text must be <code className="bg-[#fdf2f8] px-1 rounded break-words">font-normal</code>.</li>
            <li><strong>Exception:</strong> "Read more →" buttons at the bottom of main overview sections <strong>MUST</strong> use <code className="bg-gray-100 px-1 rounded break-words">font-bold</code> styling.</li>
          </ul>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="p-4 bg-gray-50 rounded-lg border border-gray-200 min-w-0">
            <h3 className="font-bold text-[#0c264d] text-sm mb-2">Resting State</h3>
            <p className="text-xs mb-3 text-gray-600">Yellow background with Navy text.</p>
            <code className="text-xs block bg-gray-900 text-green-400 p-3 rounded break-words whitespace-pre-wrap">
              bg-[#ffd166] text-[#0c264d]
            </code>
          </div>
          
          <div className="p-4 bg-gray-50 rounded-lg border border-gray-200 min-w-0">
            <h3 className="font-bold text-[#0c264d] text-sm mb-2">Hover State</h3>
            <p className="text-xs mb-3 text-gray-600">Navy background with White text.</p>
            <code className="text-xs block bg-gray-900 text-green-400 p-3 rounded break-words whitespace-pre-wrap">
              hover:bg-[#0c264d] hover:text-white
            </code>
          </div>

          <div className="p-4 bg-gray-50 rounded-lg border border-gray-200 min-w-0">
            <h3 className="font-bold text-[#0c264d] text-sm mb-2">Active / Highlighted</h3>
            <p className="text-xs mb-3 text-gray-600">Darker Cyan background with White text.</p>
            <code className="text-xs block bg-gray-900 text-green-400 p-3 rounded break-words whitespace-pre-wrap">
              bg-[#0A9DC4] text-white
            </code>
          </div>
        </div>

        <div className="bg-[#0c264d]/20 border-l-4 border-[#0c264d] p-5 rounded-r-lg shadow-sm">
          <h3 className="font-bold text-[#0c264d] mb-2 uppercase text-xs">Standard "Read More" Button Class</h3>
          <code className="text-xs font-bold bg-white text-[#0A9DC4] p-3 rounded border border-gray-200 block w-full break-words whitespace-pre-wrap">
            className="mt-2 px-4 py-2 bg-[#ffd166] text-[#0c264d] rounded hover:bg-[#0c264d] hover:text-white transition-colors font-bold"
          </code>
        </div>
      </section>

      {/* ===== BACK NAVIGATION BUTTONS ===== */}
      <div className="mt-12 min-w-0">
        <h3 className="text-xl font-bold text-[#0c264d] mb-4 border-b pb-2">
          "Back to [Section]" Navigation Buttons
        </h3>
        <p className="text-sm text-slate-700 mb-4">
          Used to return users to a parent hub from a deep-dive page. These buttons act as primary navigation, utilizing the Yellow-to-Navy hover transition and a text-based left arrow (<code className="bg-gray-100 px-1 rounded">←</code>). They must never use Lucide icons.
        </p>

        <h4 className="font-bold text-[#0c264d] text-sm mb-2">Core Button Class String:</h4>
        <pre className="bg-slate-800 rounded-lg p-4 mb-6 text-xs text-white font-mono whitespace-pre-wrap break-words overflow-x-auto">
          {`<button 
  onClick={() => setCurrentArticle?.('parent-route-id')}
  className="bg-[#ffd166] hover:bg-[#0c264d] text-[#0c264d] hover:text-white font-normal py-3 px-6 rounded-lg transition-colors duration-200 flex items-center gap-2 whitespace-nowrap shrink-0 shadow-sm"
>
  <span className="text-xl">←</span>
  Back to [Section]
</button>`}
        </pre>

        {/* Live Example of Bottom Back Button */}
        <div className="mt-6 mb-4 flex justify-end w-full">
          <button 
            onClick={() => setCurrentArticle?.('autism-support-biomedical')}
            className="bg-[#ffd166] hover:bg-[#0c264d] text-[#0c264d] hover:text-white font-normal py-3 px-6 rounded-lg transition-colors duration-200 flex items-center gap-2 whitespace-nowrap shadow-sm"
          >
            <span className="text-xl">←</span>
            Back to Biomedical
          </button>
        </div>

        <pre className="bg-slate-800 rounded-lg p-4 mb-6 text-xs text-white font-mono whitespace-pre-wrap break-words overflow-x-auto">
          {`{/* ===== BOTTOM BACK BUTTON EXAMPLE (Right-Aligned) ===== */}
<div className="mt-8 mb-12 flex justify-end w-full">
  <button 
    onClick={() => setCurrentArticle?.('autism-support-biomedical')}
    className="bg-[#ffd166] hover:bg-[#0c264d] text-[#0c264d] hover:text-white font-normal py-3 px-6 rounded-lg transition-colors duration-200 flex items-center gap-2 whitespace-nowrap shadow-sm"
  >
    <span className="text-xl">←</span>
    Back to Biomedical
  </button>
</div>`}
        </pre>

        <h4 className="font-bold text-[#0c264d] text-sm mb-2">Required Layout Placements:</h4>
        <ul className="list-none space-y-4 text-sm text-slate-700 mb-4">
          <li className="bg-[#576d8e]/10 p-4 rounded border border-gray-200">
            <strong>1. Header Placement (Right-Aligned next to Title):</strong>
            <p className="mt-1 mb-2 text-xs">Wrap the Title and the Button in this flex container:</p>
            <code className="text-xs bg-white px-2 py-1 rounded text-slate-800 border border-gray-200 block whitespace-pre-wrap break-words">
              {`<div className="pb-6 border-b-4 border-[#0c264d] mb-10 mt-6 flex flex-col md:flex-row md:items-start justify-between gap-6">`}
            </code>
          </li>
          <li className="bg-[#576d8e]/10 p-4 rounded border border-gray-200">
            <strong>2. Bottom Placement (Right-Aligned before References):</strong>
            <p className="mt-1 mb-2 text-xs">Place this wrapper immediately following the end of the core content, strictly before the References section:</p>
            <code className="text-xs bg-white px-2 py-1 rounded text-slate-800 border border-gray-200 block whitespace-pre-wrap break-words">
              {`<div className="mt-8 mb-12 flex justify-end w-full">`}
            </code>
          </li>
        </ul>
      </div>

      {/* CRITICAL ALERTS */}
      <section className="mb-12 min-w-0">
        <div className="bg-[#fdf2f8] border-2 border-[#be185d] text-[#0c264d] p-6 rounded-2xl flex items-start gap-4 shadow-md mb-6">
          <AlertTriangle size={48} className="shrink-0 text-[#be185d]" />
          <div className="min-w-0 flex-1">
            <h2 className="text-xl font-bold mb-2 uppercase text-[#831843]">Graphic Integrity Rule</h2>
            <p className="text-sm leading-relaxed font-medium text-slate-700">
              When updating text or citations, ALWAYS preserve imported graphics. Do NOT remove <code className="bg-white px-1 rounded text-[#831843] border border-[#fbcfe8] break-words">ImageWithFallback</code> components or change image placements unless explicitly requested.
            </p>
          </div>
        </div>
        
        <div className="bg-[#2abcd4]/20 border-l-4 border-[#2abcd4] p-5 rounded-r-xl shadow-sm">
          <h3 className="font-bold text-[#0c264d] mb-2 uppercase text-xs">Image Component Imports</h3>
          <p className="text-sm text-slate-700">
            All images must utilize the custom fallback component. Ensure the relative import path is correct based on the file's depth in the directory structure. It is usually the following depth example:
          </p>
          <code className="bg-white px-2 py-1 text-[#0c264d] rounded border border-gray-200 mt-2 block w-full text-xs whitespace-pre-wrap break-words">
            {"import { ImageWithFallback } from '../../figma/ImageWithFallback';"}
          </code>
        </div>
      </section>

      {/* 8. VIDEO EMBED STANDARDS */}
      <section className="mb-12 min-w-0">
        <h2 className="text-[#0c264d] text-2xl font-bold mb-6 flex items-center gap-2 border-b pb-2">
          <Smartphone className="text-[#2abcd4] shrink-0" /> VIDEO EMBED STANDARDS
        </h2>

        <div className="bg-[#2abcd4]/20 border-l-4 border-[#2abcd4] p-5 rounded-r-xl shadow-sm mb-6">
          <h3 className="font-bold text-[#0c264d] mb-2 uppercase text-xs">Responsive 16:9 Rule</h3>
          <p className="text-sm text-slate-700 mb-3">
            To ensure all embedded YouTube videos maintain a responsive 16:9 aspect ratio without stretching edge-to-edge, always use a <strong>two-div structure</strong>:
          </p>
          <ul className="list-disc ml-5 text-sm text-slate-700 space-y-2">
            <li><strong>Outer Wrapper (<code className="bg-white px-1 rounded border border-gray-200">max-w-2xl mx-auto w-full</code>):</strong> Controls the max width. <em>Never</em> put <code className="bg-white px-1 rounded border border-gray-200">max-w-*</code> on the same div as the padding-top ratio.</li>
            <li><strong>Inner Ratio Box (<code className="bg-white px-1 rounded border border-gray-200">relative w-full overflow-hidden pt-[56.25%]</code>):</strong> Forces the strict 16:9 widescreen ratio.</li>
            <li><strong>URL Parameter (<code className="bg-white px-1 rounded border border-gray-200">?rel=0</code>):</strong> Always append this to prevent unrelated video suggestions.</li>
          </ul>
        </div>

        <div className="bg-[#576d8e]/10 border-2 border-[#576d8e] rounded-xl p-6 shadow-sm mb-6 min-w-0">
          <h3 className="font-bold text-[#0c264d] mb-4 uppercase text-xs border-b border-gray-300 pb-2">Style A: Standard Frameless Video</h3>
          <p className="text-sm text-slate-700 mb-4">Use when placing a video inside an existing section or light card.</p>
          <pre className="bg-gray-900 text-green-400 p-4 rounded-lg text-xs overflow-x-auto whitespace-pre-wrap break-words">
{`<div className="max-w-2xl mx-auto w-full my-6">
  <div className="relative w-full overflow-hidden pt-[56.25%] rounded-lg shadow-inner border border-[#0c264d] border-opacity-10 bg-slate-50">
    <iframe 
      className="absolute top-0 left-0 w-full h-full rounded-lg"
      src="https://www.youtube.com/embed/VIDEO_ID_HERE?rel=0" 
      title="Descriptive Video Title"
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
      allowFullScreen
    ></iframe>
  </div>
</div>`}
          </pre>
        </div>

        <div className="bg-[#576d8e]/10 border-2 border-[#576d8e] rounded-xl p-6 shadow-sm min-w-0">
          <h3 className="font-bold text-[#0c264d] mb-4 uppercase text-xs border-b border-gray-300 pb-2">Style B: Dark Slate Feature Card</h3>
          <p className="text-sm text-slate-700 mb-4">Use for standalone summary or overview videos that need visual separation and a header.</p>
          <pre className="bg-gray-900 text-green-400 p-4 rounded-lg text-xs overflow-x-auto whitespace-pre-wrap break-words">
{`<div className="bg-slate-900 p-6 rounded-lg shadow-lg max-w-2xl mx-auto w-full my-6">
  <h3 className="text-white font-bold mb-4 text-xl text-center font-spartan">
    Video: [Insert Title Here]
  </h3>
  <div className="relative w-full overflow-hidden pt-[56.25%] rounded-md shadow-2xl">
    <iframe
      className="absolute top-0 left-0 w-full h-full"
      src="https://www.youtube.com/embed/VIDEO_ID_HERE?rel=0"
      title="Descriptive Video Title"
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
      allowFullScreen
    ></iframe>
  </div>
</div>`}
          </pre>
        </div>
      </section>

      {/* Footer */}
      <div className="border-t-4 border-[#0c264d] pt-8 text-center">
        <p className="text-[#0c264d] font-bold text-lg italic">End of Official Brainopedia Standards</p>
      </div>

    </article>
  );
}