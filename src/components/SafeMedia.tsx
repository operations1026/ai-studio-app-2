import { AlertCircle, Factory, Play, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { MediaAsset } from '../data/siteData';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  rotationClass?: string;
  fallbackLabel?: string;
}

export function SafeImage({
  src,
  alt,
  className = 'h-full w-full object-cover',
  containerClassName = '',
  rotationClass = '',
  fallbackLabel,
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-slate-100 p-6 text-center text-slate-500 ${containerClassName}`}
        role="img"
        aria-label={alt}
      >
        <Factory className="mb-2 h-8 w-8 text-slate-400" aria-hidden="true" />
        <span className="text-xs font-medium">{fallbackLabel || alt}</span>
      </div>
    );
  }

  return (
    <div className={`overflow-hidden bg-slate-100 ${containerClassName}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className={`${className} ${rotationClass}`}
        loading="lazy"
      />
    </div>
  );
}

interface VideoCardProps {
  asset: MediaAsset;
  onSelect: (asset: MediaAsset) => void;
}

export function VideoCard({ asset, onSelect }: VideoCardProps) {
  const isMov = asset.src.toLowerCase().endsWith('.mov');

  return (
    <button
      type="button"
      onClick={() => onSelect(asset)}
      className="group flex h-full w-full cursor-pointer flex-col overflow-hidden rounded-lg border border-[#E2E8F0] bg-white text-left transition-colors duration-150 hover:border-[#072247] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#072247] focus-visible:ring-offset-2"
    >
      <div className="relative aspect-video w-full overflow-hidden bg-[#04152D]">
        {asset.poster ? (
          <img
            src={asset.poster}
            alt={asset.title}
            className="h-full w-full object-cover opacity-90 transition-transform duration-300 group-hover:scale-[1.03]"
            loading="lazy"
          />
        ) : (
          <video
            src={asset.src}
            muted
            playsInline
            preload="metadata"
            className="h-full w-full object-cover opacity-90 transition-transform duration-300 group-hover:scale-[1.03]"
          />
        )}
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#04152D]/85 via-[#04152D]/25 to-transparent"
          aria-hidden="true"
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white/95 text-[#072247] shadow-md transition-transform duration-150 group-hover:scale-110">
            <Play className="ml-0.5 h-5 w-5 fill-[#072247]" aria-hidden="true" />
          </span>
        </div>
        <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-xs font-medium text-white/95">
          <span>{asset.tag}</span>
          {isMov && <span className="font-mono text-[11px] text-white/80">MOV</span>}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs font-medium text-[#64748B]">{asset.subtitle}</p>
        <h3 className="mt-1.5 text-base font-semibold leading-snug text-[#0F172A] group-hover:text-[#072247]">
          {asset.title}
        </h3>
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#475569]">
          {asset.description}
        </p>
        {asset.specs && asset.specs.length > 0 && (
          <p className="mt-auto pt-4 text-xs text-[#64748B]">
            {asset.specs.join(' · ')}
          </p>
        )}
      </div>
    </button>
  );
}

interface VideoLightboxProps {
  asset: MediaAsset | null;
  onClose: () => void;
}

export function VideoLightbox({ asset, onClose }: VideoLightboxProps) {
  const [playbackError, setPlaybackError] = useState(false);

  useEffect(() => {
    setPlaybackError(false);
  }, [asset?.id]);

  useEffect(() => {
    if (!asset) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [asset, onClose]);

  if (!asset) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#04152D]/90 p-4 backdrop-blur-sm sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="video-lightbox-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-5xl overflow-hidden rounded-lg border border-white/15 bg-[#072247] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-white/10 px-5 py-4 sm:px-6">
          <div>
            <p className="text-xs font-medium text-slate-300">
              {asset.tag} · {asset.subtitle}
            </p>
            <h3 id="video-lightbox-title" className="mt-1 text-lg font-semibold text-white">
              {asset.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-md border border-white/15 text-white transition-colors hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
            aria-label="Close video player"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="relative aspect-video w-full bg-black">
          {playbackError ? (
            <div className="flex h-full flex-col items-center justify-center px-6 text-center text-slate-200">
              <AlertCircle className="mb-3 h-8 w-8 text-[#D81B22]" aria-hidden="true" />
              <p className="text-sm font-semibold text-white">
                This browser cannot play this video codec inline.
              </p>
              <p className="mt-1.5 max-w-md text-xs text-slate-300">
                {asset.formatNote || 'Please download the recording to view it in your local media player.'}
              </p>
              <a
                href={asset.src}
                download
                className="mt-4 inline-flex items-center rounded-md bg-white px-4 py-2 text-xs font-semibold text-[#072247] hover:bg-slate-100"
              >
                Download Video File
              </a>
            </div>
          ) : (
            <video
              key={asset.src}
              src={asset.src}
              poster={asset.poster}
              controls
              autoPlay
              playsInline
              onError={() => setPlaybackError(true)}
              className="h-full w-full object-contain"
            />
          )}
        </div>

        <div className="px-5 py-4 sm:px-6">
          <p className="text-sm leading-relaxed text-slate-200">{asset.description}</p>
          <div className="mt-3 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-300">
            <span>{asset.specs?.join(' · ')}</span>
            {asset.formatNote && <span className="text-slate-400">{asset.formatNote}</span>}
          </div>
        </div>
      </div>
    </div>
  );
}
