import { useState } from 'react';
import { Star } from 'lucide-react';
import SEO from '@/components/SEO';
import Reveal from '@/components/Reveal';
import { SectionLabel } from '@/components/SectionElements';
import { branches, totalReviews } from '@/data/branches';
import { reviews } from '@/data/reviews';
import { ReviewCard } from '@/components/ReviewSlider';

type Filter = 'all' | 'valencia' | 'lake-city';

export default function Reviews() {
  const [filter, setFilter] = useState<Filter>('all');

  const filtered = reviews.filter((r) => filter === 'all' || r.branchId === filter);

  return (
    <>
      <SEO
        title="FlexFit Gym Reviews | Valencia & Lake City Lahore"
        description="Read genuine member reviews for FlexFit Gym Valencia and FlexFit Gym Lake City. Real voices from real members."
        canonical="/reviews"
      />

      <section className="pt-32 pb-16 md:pb-20 bg-ink-bg">
        <div className="container-fluid">
          <Reveal>
            <SectionLabel label="REVIEWS" className="mb-8" />
          </Reveal>
          <Reveal delay={100}>
            <h1 className="font-display text-mega text-bone leading-[0.82] mb-16">
              THEY<br />
              TRAINED<br />
              <span className="text-red">HERE.</span>
            </h1>
          </Reveal>

          <div className="grid md:grid-cols-3 gap-px bg-ink-border mb-16">
            {branches.map((b) => (
              <Reveal key={b.id}>
                <div className="bg-ink-card p-8">
                  <p className="font-display text-3xl text-bone mb-2">{b.area.toUpperCase()}</p>
                  <div className="flex items-center gap-2 mb-4">
                    <span className="font-display text-5xl text-red">{b.rating}</span>
                    <span className="text-ash text-sm">/ 5</span>
                  </div>
                  <div className="flex mb-2">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <Star
                        key={i}
                        size={16}
                        className={i <= Math.round(b.rating) ? 'fill-red text-red' : 'text-ink-border'}
                      />
                    ))}
                  </div>
                  <p className="text-sm text-ash">{b.reviews} reviews</p>
                </div>
              </Reveal>
            ))}
            <Reveal delay={200}>
              <div className="bg-ink-card p-8 flex flex-col justify-center">
                <p className="font-display text-5xl text-red mb-2">{totalReviews}</p>
                <p className="text-sm text-bone/70 leading-relaxed">
                  Total reviews across both listed locations
                </p>
              </div>
            </Reveal>
          </div>

          <Reveal>
            <div className="flex flex-wrap gap-2 mb-12">
              {(['all', 'valencia', 'lake-city'] as Filter[]).map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`px-6 py-3 text-xs font-semibold tracking-wide uppercase transition-all duration-300 ${
                    filter === f
                      ? 'bg-red text-bone'
                      : 'border border-ink-border text-bone/60 hover:border-red hover:text-bone'
                  }`}
                >
                  {f === 'all' ? 'All' : f.replace('-', ' ')}
                </button>
              ))}
            </div>
          </Reveal>

          <div className="space-y-12 md:space-y-16">
            {filtered.map((review, i) => (
              <Reveal key={review.id} delay={i * 50}>
                <div className="border-t border-ink-border pt-12">
                  <ReviewCard review={review} />
                  <p className="mt-4 text-xs text-ash uppercase tracking-wide">
                    FlexFit {review.branchId.replace('-', ' ')}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
