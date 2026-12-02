import { useState } from 'react';
import { Sparkles } from 'lucide-react';

interface ResponsiveImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  aspectClass?: string;
  objectPosition?: string;
  fallbackLabel?: string;
  sizes?: string;
}

export function ResponsiveImage({
  src,
  alt,
  className = '',
  imgClassName = '',
  priority = false,
  aspectClass = 'aspect-[3/4]',
  objectPosition = 'center center',
  fallbackLabel = 'Jhumki Nepal',
  sizes = '(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw',
}: ResponsiveImageProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <div
      className={`relative overflow-hidden bg-[#F2EBE0] ${aspectClass} ${className}`}
    >
      {!hasError ? (
        <img
          src={src}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding={priority ? 'sync' : 'async'}
          fetchPriority={priority ? 'high' : 'auto'}
          referrerPolicy="no-referrer"
          sizes={sizes}
          onError={() => setHasError(true)}
          style={{ objectPosition }}
          className={`h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${imgClassName}`}
        />
      ) : (
        <div
          role="img"
          aria-label={alt}
          className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#F6E5E7] via-[#F2EBE0] to-[#FAF6F0] p-6 text-center text-[#645855]"
        >
          <Sparkles className="mb-2 h-5 w-5 text-[#9E4455]" aria-hidden="true" />
          <span className="font-display text-lg font-medium text-[#261F1E]">
            {fallbackLabel}
          </span>
        </div>
      )}
    </div>
  );
}
