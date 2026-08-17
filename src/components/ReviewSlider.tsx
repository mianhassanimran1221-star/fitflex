import { useEffect, useState } from 'react';
import { Star, Quote } from 'lucide-react';
import { reviews, type Review } from '@/data/reviews';

export default function ReviewSlider() {
  const [active, setActive] = useState(0);
  const featured = reviews.slice(0, 4);

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % featured.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [featured.length]);

  return (
    <div className="relative">
      <div className="overflow-hidden">
        <div
          className="flex transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
          style={{ transform: `translateX(-${active * 100}%)` }}
        >
          {featured.map((review) => (
            <ReviewCard key={review.id} review={review} />
          ))}
        </div>
      </div>

      <div className="flex gap-2 mt-8">
        {featured.map((_, i) => (
          <button
            key={i}
            onClick={() => setActive(i)}
            className={`h-1 transition-all duration-500 ${
              i === active ? 'w-12 bg-red' : 'w-6 bg-ink-border hover:bg-ash'
            }`}
            aria-label={`Review ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
}

export function ReviewCard({ review }: { review: Review }) {
  return (
    <div className="w-full shrink-0 px-1">
      <Quote size={40} className="text-red mb-6" />
      <blockquote className="font-display text-3xl md:text-5xl text-bone leading-[1.05] mb-8 text-balance">
        {review.text}
      </blockquote>
      <div className="flex items-center gap-4">
        <div className="flex">
          {[1, 2, 3, 4, 5].map((i) => (
            <Star
              key={i}
              size={16}
              className={i <= review.rating ? 'fill-red text-red' : 'text-ink-border'}
            />
          ))}
        </div>
        <div>
          <p className="text-sm font-semibold text-bone">{review.reviewer}</p>
          <p className="text-xs text-ash uppercase tracking-wide">{review.date}</p>
        </div>
      </div>
    </div>
  );
}
