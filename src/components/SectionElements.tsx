import { Star } from 'lucide-react';

interface Props {
  label: string;
  className?: string;
}

export function SectionLabel({ label, className = '' }: Props) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <span className="w-8 h-px bg-red" />
      <span className="label-text text-red">{label}</span>
    </div>
  );
}

interface HeadingProps {
  lines: string[];
  className?: string;
  highlightLast?: boolean;
}

export function EditorialHeading({ lines, className = '', highlightLast = false }: HeadingProps) {
  return (
    <h2 className={`font-display text-huge text-bone leading-[0.85] ${className}`}>
      {lines.map((line, i) => (
        <span key={i} className="block">
          {highlightLast && i === lines.length - 1 ? (
            <span className="text-red">{line}</span>
          ) : (
            line
          )}
        </span>
      ))}
    </h2>
  );
}

interface RatingProps {
  rating: number;
  reviews?: number;
  className?: string;
}

export function Rating({ rating, reviews, className = '' }: RatingProps) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <span className="text-red font-display text-xl">{rating}</span>
      <div className="flex">
        {[1, 2, 3, 4, 5].map((i) => (
          <Star
            key={i}
            size={14}
            className={i <= Math.round(rating) ? 'fill-red text-red' : 'text-ink-border'}
          />
        ))}
      </div>
      {reviews !== undefined && (
        <span className="text-sm text-ash ml-1">{reviews} reviews</span>
      )}
    </div>
  );
}
