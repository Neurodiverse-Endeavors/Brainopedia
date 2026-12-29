import { useState } from 'react';
import { Play } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface YouTubeVideoCardProps {
  videoId: string;
  heading: string;
  iframeTitle: string;
  sourceLabel?: string;
  caption?: string;
  logoSrc?: string;
  posterSrc?: string;
  posterAlt?: string;
  variant?: 'light' | 'dark';
}

export function YouTubeVideoCard({
  videoId,
  heading,
  iframeTitle,
  sourceLabel,
  caption,
  logoSrc = '/images/brainopedia-bulb-logo.webp',
  posterSrc,
  posterAlt,
  variant = 'dark',
}: YouTubeVideoCardProps) {
  const [isPlaying, setIsPlaying] = useState(false);

  const isDark = variant === 'dark';

  return (
    <div
      className={`max-w-2xl mx-auto w-full my-6 rounded-xl font-spartan ${
        isDark
          ? 'bg-slate-900 p-6 shadow-lg border-2 border-[#0c264d]'
          : 'bg-white p-5 shadow-sm border border-[#0c264d]/20'
      }`}
    >
      <h3
        className={`font-bold mb-4 text-center font-spartan ${
          isDark ? 'text-white text-xl' : 'text-[#0c264d] text-base'
        }`}
      >
        {heading}
      </h3>

      <div className="relative w-full overflow-hidden pt-[56.25%] rounded-lg shadow-inner border border-[#0c264d]/15 bg-[#0c264d]">
        {isPlaying ? (
          <iframe
            className="absolute top-0 left-0 w-full h-full rounded-lg"
            src={`https://www.youtube.com/embed/${videoId}?rel=0&autoplay=1`}
            title={iframeTitle}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <button
            type="button"
            onClick={() => setIsPlaying(true)}
            aria-label={`Play video: ${iframeTitle}`}
            className="group absolute inset-0 w-full h-full flex flex-col items-center justify-center p-4 sm:p-6 text-center cursor-pointer focus:outline-none focus-visible:ring-4 focus-visible:ring-[#ffd166]"
          >
            {posterSrc ? (
              <>
                <ImageWithFallback
                  src={posterSrc}
                  alt={posterAlt ?? iframeTitle}
                  className="absolute inset-0 w-full h-full max-w-full object-cover"
                />
                <div className="absolute inset-0 bg-[#0c264d]/45 group-hover:bg-[#0c264d]/30 transition-colors duration-200" />
              </>
            ) : (
              <div className="absolute inset-0 bg-gradient-to-br from-[#0c264d] via-[#0c264d] to-[#576d8e]" />
            )}

            <div className="relative z-10 flex flex-col items-center gap-2.5 sm:gap-3 max-w-lg">
              {!posterSrc && (
                <ImageWithFallback
                  src={logoSrc}
                  alt="Brainopedia glowing cyan brain lightbulb logo"
                  className="w-20 sm:w-24 max-w-full h-auto object-contain transition-transform duration-200 group-hover:scale-105"
                />
              )}

              {sourceLabel && (
                <span className="bg-[#ffd166] text-[#0c264d] text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded shadow-sm inline-block max-w-full">
                  {sourceLabel}
                </span>
              )}

              {!posterSrc && (
                <p className="text-white font-bold text-sm sm:text-base leading-snug">
                  {iframeTitle}
                </p>
              )}

              <span className="inline-flex items-center gap-2 bg-[#ffd166] group-hover:bg-white text-[#0c264d] font-normal text-sm px-5 py-2 rounded-lg shadow-md transition-colors duration-200">
                <Play
                  className="w-4 h-4 text-[#0c264d] fill-[#0c264d]"
                  color="#0c264d"
                  strokeWidth={2.25}
                />
                Play Video
              </span>
            </div>
          </button>
        )}
      </div>

      {caption && (
        <p
          className={`text-xs leading-relaxed text-left mt-3 ${
            isDark ? 'text-slate-300' : 'text-slate-600'
          }`}
        >
          {caption}
        </p>
      )}
    </div>
  );
}