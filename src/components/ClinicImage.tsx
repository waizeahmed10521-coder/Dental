import { useState } from 'react';
import { Building2, UserRound } from 'lucide-react';

interface ClinicImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  kind?: 'portrait' | 'architecture';
}

export function ClinicImage({
  src,
  alt,
  className = '',
  fallbackLabel,
  kind = 'architecture',
}: ClinicImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#caf0f8] via-[#90e0ef]/60 to-[#0077b6]/25 text-[#03045e] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        {kind === 'portrait' ? (
          <UserRound className="w-10 h-10 mb-3 text-[#0077b6]" strokeWidth={1.5} />
        ) : (
          <Building2 className="w-10 h-10 mb-3 text-[#0077b6]" strokeWidth={1.5} />
        )}
        <span className="text-sm font-medium text-[#03045e]/80">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
