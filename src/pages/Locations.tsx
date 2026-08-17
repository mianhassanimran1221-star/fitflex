import { Link } from 'react-router-dom';
import { ArrowRight, MapPin, Star, Navigation } from 'lucide-react';
import SEO from '@/components/SEO';
import Reveal from '@/components/Reveal';
import MagneticButton from '@/components/MagneticButton';
import { SectionLabel } from '@/components/SectionElements';
import { branches } from '@/data/branches';

export default function Locations() {
  return (
    <>
      <SEO
        title="FlexFit Gym Locations | Valencia & Lake City Lahore"
        description="Two FlexFit Gym locations in Lahore: Valencia Town and Lake City. Choose your training destination."
        canonical="/locations"
      />

      <section className="pt-32 pb-16 md:pb-24 bg-ink-bg">
        <div className="container-fluid">
          <Reveal>
            <SectionLabel label="LOCATIONS" className="mb-8" />
          </Reveal>
          <Reveal delay={100}>
            <h1 className="font-display text-mega text-bone leading-[0.82] mb-6">
              CHOOSE<br />
              YOUR<br />
              <span className="text-red">FLEXFIT.</span>
            </h1>
          </Reveal>
          <Reveal delay={200}>
            <p className="text-lg text-bone/60 max-w-md">Two locations. One experience.</p>
          </Reveal>
        </div>
      </section>

      <section className="bg-ink-surface">
        {branches.map((branch) => (
          <Reveal key={branch.id}>
            <div className="border-t border-ink-border">
              <div className="container-fluid py-16 md:py-24">
                <div className="grid lg:grid-cols-2 gap-8 lg:gap-16">
                  <div>
                    <div className="flex items-center gap-4 mb-6">
                      <span className="font-display text-7xl md:text-9xl text-ink-border">{branch.number}</span>
                    </div>
                    <h2 className="font-display text-5xl md:text-7xl text-bone mb-3">
                      FLEXFIT {branch.area.toUpperCase()}
                    </h2>
                    <p className="text-bone/50 text-sm tracking-wide uppercase mb-6">
                      {branch.area} · {branch.city}
                    </p>

                    <div className="flex items-center gap-3 mb-8">
                      <span className="font-display text-4xl text-red">{branch.rating}</span>
                      <div className="flex">
                        {[1, 2, 3, 4, 5].map((i) => (
                          <Star
                            key={i}
                            size={18}
                            className={i <= Math.round(branch.rating) ? 'fill-red text-red' : 'text-ink-border'}
                          />
                        ))}
                      </div>
                      <span className="text-sm text-ash">{branch.reviews} reviews</span>
                    </div>

                    <div className="space-y-4 mb-8">
                      <div className="flex items-start gap-3">
                        <MapPin size={18} className="text-red mt-0.5 shrink-0" />
                        <div>
                          {branch.addressLines.map((line, i) => (
                            <p key={i} className="text-sm text-bone/70">{line}</p>
                          ))}
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-red text-sm">●</span>
                        <a href={`tel:${branch.phoneRaw}`} className="text-sm text-bone/70 hover:text-red transition-colors">
                          {branch.phone}
                        </a>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-red text-sm">●</span>
                        <p className="text-sm text-bone/70">{branch.hours}</p>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-3">
                      <MagneticButton to={`/locations/${branch.id}`} variant="solid">
                        VIEW BRANCH
                      </MagneticButton>
                      <MagneticButton
                        href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(branch.mapsQuery)}`}
                        variant="outline"
                      >
                        GET DIRECTIONS
                      </MagneticButton>
                    </div>
                  </div>

                  <Link
                    to={`/locations/${branch.id}`}
                    className="group relative aspect-[4/3] lg:aspect-auto lg:min-h-[500px] overflow-hidden"
                    data-cursor="ENTER"
                  >
                    <img
                      src={branch.heroImage}
                      alt={`FlexFit Gym ${branch.area}`}
                      loading="lazy"
                      className="w-full h-full object-cover grayscale-[40%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink-bg/60 to-transparent" />
                    <div className="absolute bottom-6 right-6 flex items-center gap-2 text-bone/80 group-hover:text-red transition-colors">
                      <span className="text-sm font-semibold">ENTER</span>
                      <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                    </div>
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        ))}
      </section>
    </>
  );
}
