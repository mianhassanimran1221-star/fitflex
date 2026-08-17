import { useParams, Link, Navigate } from 'react-router-dom';
import { MapPin, Phone, Clock, Navigation, ArrowRight, Star } from 'lucide-react';
import SEO from '@/components/SEO';
import Reveal from '@/components/Reveal';
import MagneticButton from '@/components/MagneticButton';
import BranchHero from '@/components/BranchHero';
import { SectionLabel } from '@/components/SectionElements';
import { getBranch, branches } from '@/data/branches';
import { getReviewsByBranch } from '@/data/reviews';
import { ReviewCard } from '@/components/ReviewSlider';

export default function BranchPage() {
  const { branchId } = useParams<{ branchId: string }>();
  const branch = branchId ? getBranch(branchId) : undefined;

  if (!branch) return <Navigate to="/locations" replace />;

  const branchReviews = getReviewsByBranch(branch.id);

  return (
    <>
      <SEO
        title={`FlexFit Gym ${branch.area} | Gym in ${branch.area} Lahore`}
        description={`FlexFit Gym ${branch.area} — ${branch.address}. Rating ${branch.rating}/5 from ${branch.reviews} reviews. ${branch.hours}.`}
        canonical={`/locations/${branch.id}`}
        schema={{
          '@context': 'https://schema.org',
          '@type': 'HealthClub',
          name: branch.name,
          address: {
            '@type': 'PostalAddress',
            streetAddress: branch.address,
            addressLocality: 'Lahore',
            addressCountry: 'PK',
          },
          telephone: branch.phoneRaw,
          aggregateRating: {
            '@type': 'AggregateRating',
            ratingValue: branch.rating,
            reviewCount: branch.reviews,
          },
          openingHours: 'Mo-Su 00:00-24:00',
        }}
      />

      <BranchHero branch={branch} />

      <section className="py-20 md:py-32 bg-ink-surface">
        <div className="container-fluid">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-16">
            <Reveal>
              <div>
                <SectionLabel label="THE LOCATION" className="mb-8" />
                <h2 className="font-display text-giant text-bone leading-[0.9] mb-8">
                  {branch.area.toUpperCase()}<br />
                  <span className="text-red">{branch.city.toUpperCase()}.</span>
                </h2>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <MapPin size={18} className="text-red mt-0.5 shrink-0" />
                    <div>
                      {branch.addressLines.map((line, i) => (
                        <p key={i} className="text-sm text-bone/70">{line}</p>
                      ))}
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone size={18} className="text-red shrink-0" />
                    <a href={`tel:${branch.phoneRaw}`} className="text-sm text-bone/70 hover:text-red transition-colors">
                      {branch.phone}
                    </a>
                  </div>
                  <div className="flex items-center gap-3">
                    <Clock size={18} className="text-red shrink-0" />
                    <p className="text-sm text-bone/70">{branch.hours}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <Star size={18} className="text-red shrink-0" />
                    <p className="text-sm text-bone/70">{branch.rating} / 5 · {branch.reviews} reviews</p>
                  </div>
                </div>
                <div className="mt-8">
                  <MagneticButton
                    href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(branch.mapsQuery)}`}
                    variant="outline"
                  >
                    GET DIRECTIONS
                  </MagneticButton>
                </div>
              </div>
            </Reveal>

            <Reveal delay={100}>
              <div className="relative aspect-[4/3] overflow-hidden group" data-cursor="VIEW">
                <img
                  src={branch.images[1] || branch.heroImage}
                  alt={`FlexFit Gym ${branch.area} interior`}
                  loading="lazy"
                  className="w-full h-full object-cover grayscale-[30%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-32 bg-ink-bg">
        <div className="container-fluid">
          <Reveal>
            <SectionLabel label="THE SPACE" className="mb-8" />
          </Reveal>
          <Reveal delay={100}>
            <h2 className="font-display text-huge text-bone leading-[0.9] mb-12">
              INSIDE<br />
              {branch.area.toUpperCase()}.
            </h2>
          </Reveal>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
            {branch.images.slice(0, 6).map((img, i) => (
              <Reveal key={i} delay={i * 50}>
                <div
                  className={`relative overflow-hidden group ${i === 0 ? 'col-span-2 md:col-span-2 aspect-[16/10]' : 'aspect-square'}`}
                  data-cursor="VIEW"
                >
                  <img
                    src={img}
                    alt={`FlexFit Gym ${branch.area} ${i + 1}`}
                    loading="lazy"
                    className="w-full h-full object-cover grayscale-[30%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                  />
                </div>
              </Reveal>
            ))}
          </div>
          <div className="mt-10">
            <MagneticButton to="/space" variant="ghost">
              VIEW FULL GALLERY
            </MagneticButton>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-32 bg-ink-surface">
        <div className="container-fluid">
          <Reveal>
            <SectionLabel label="MEMBER VOICES" className="mb-8" />
          </Reveal>
          <Reveal delay={100}>
            <h2 className="font-display text-huge text-bone leading-[0.9] mb-12">
              THEY TRAINED<br />
              <span className="text-red">HERE.</span>
            </h2>
          </Reveal>
          <div className="space-y-12">
            {branchReviews.map((review, i) => (
              <Reveal key={review.id} delay={i * 100}>
                <ReviewCard review={review} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-32 bg-ink-bg">
        <div className="container-fluid">
          <Reveal>
            <SectionLabel label="VISIT US" className="mb-8" />
          </Reveal>
          <Reveal delay={100}>
            <h2 className="font-display text-huge text-bone leading-[0.9] mb-12">
              BOOK THIS<br />
              <span className="text-red">LOCATION.</span>
            </h2>
          </Reveal>
          <Reveal delay={200}>
            <div className="flex flex-wrap gap-4">
              <MagneticButton to="/book" variant="solid">
                BOOK A VISIT
              </MagneticButton>
              <MagneticButton to="/contact" variant="outline">
                CONTACT US
              </MagneticButton>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="py-20 bg-ink-surface border-t border-ink-border">
        <div className="container-fluid">
          <p className="label-text text-ash mb-6">OTHER LOCATION</p>
          {branches
            .filter((b) => b.id !== branch.id)
            .map((b) => (
              <Link
                key={b.id}
                to={`/locations/${b.id}`}
                className="group flex items-center justify-between"
              >
                <span className="font-display text-4xl md:text-6xl text-bone/60 group-hover:text-red transition-colors">
                  FLEXFIT {b.area.toUpperCase()}
                </span>
                <ArrowRight size={32} className="text-ash group-hover:text-red group-hover:translate-x-2 transition-all" />
              </Link>
            ))}
        </div>
      </section>
    </>
  );
}
