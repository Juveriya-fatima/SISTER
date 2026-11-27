import { useState } from 'react';
import { ImageOff } from 'lucide-react';
import type { PhotoAsset } from '../data/siblings';

interface PhotoFrameProps {
  photo: PhotoAsset;
  className?: string;
  aspectClass?: string;
  fit?: 'contain' | 'cover';
  priority?: boolean;
}

export function PhotoFrame({
  photo,
  className = '',
  aspectClass,
  fit,
  priority = false,
}: PhotoFrameProps) {
  const [hasError, setHasError] = useState(false);

  const defaultAspect =
    photo.orientation === 'landscape-rotated' ||
    photo.orientation === 'landscape'
      ? 'aspect-video'
      : 'aspect-[9/16]';
  const appliedAspect = aspectClass ?? photo.aspectClass ?? defaultAspect;
  const appliedFit = fit ?? photo.fit ?? 'cover';

  if (hasError) {
    return (
      <div
        className={`relative overflow-hidden rounded-2xl bg-[#f2eae0] border border-[#e3d8cb] flex flex-col items-center justify-center p-6 text-center ${appliedAspect} ${className}`}
      >
        <ImageOff className="w-6 h-6 text-[#8e7f84] mb-2" strokeWidth={1.5} />
        <p className="font-serif text-lg text-[#2c2426]">{photo.title}</p>
        <p className="text-xs text-[#65595d] mt-1">{photo.subtitle}</p>
      </div>
    );
  }

  if (photo.rotate90) {
    return (
      <div
        className={`relative overflow-hidden rounded-2xl bg-[#f4ede4] ${appliedAspect} ${className}`}
      >
        <img
          src={photo.src}
          alt={photo.alt}
          referrerPolicy="no-referrer"
          loading={priority ? 'eager' : 'lazy'}
          onError={() => setHasError(true)}
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            width: '56.25%',
            height: '177.78%',
            maxWidth: 'none',
            transform: 'translate(-50%, -50%) rotate(90deg)',
          }}
          className="object-cover select-none"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden rounded-2xl bg-[#f4ede4] ${appliedAspect} ${className}`}
    >
      <img
        src={photo.src}
        alt={photo.alt}
        referrerPolicy="no-referrer"
        loading={priority ? 'eager' : 'lazy'}
        onError={() => setHasError(true)}
        style={{
          ...(appliedFit === 'cover' && photo.objectPosition
            ? { objectPosition: photo.objectPosition }
            : {}),
          ...(photo.scale
            ? {
                transform: `scale(${photo.scale})`,
                transformOrigin: photo.transformOrigin ?? '50% 50%',
              }
            : {}),
        }}
        className={`w-full h-full select-none ${
          appliedFit === 'cover' ? 'object-cover object-top' : 'object-contain'
        }`}
      />
    </div>
  );
}
