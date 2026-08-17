import { Link } from 'react-router-dom';
import { ArrowRight, ArrowDown, MapPin } from 'lucide-react';
import SEO from '@/components/SEO';
import Reveal from '@/components/Reveal';
import MagneticButton from '@/components/MagneticButton';
import ReviewSlider from '@/components/ReviewSlider';
import { SectionLabel, Rating } from '@/components/SectionElements';
import { branches, totalReviews } from '@/data/branches';
import { trainingItems } from '@/data/training';
import { reviews } from '@/data/reviews';

export default function Home() {
  return (
    <>
      <SEO
        title="FlexFit Gym Lahore | Valencia & Lake City"
        description="FlexFit Gym Lahore — Modern training spaces in Valencia Town and Lake City. Built to move. Train with purpose."
        canonical="/"
        schema={{
          '@context': 'https://schema.org',
          '@type': 'HealthClub',
          name: 'FlexFit Gym',
          description: 'Modern training spaces in Valencia Town and Lake City, Lahore.',
          telephone: '+923364404573',
          areaServed: 'Lahore, Pakistan',
          location: branches.map((b) => ({
            '@type': 'Place',
            name: b.name,
            address: { '@type': 'PostalAddress', streetAddress: b.address, addressLocality: 'Lahore', addressCountry: 'PK' },
          })),
        }}
      />

      <Section01Hero />
      <Section02Statement />
      <Section03Space />
      <Section04Number />
      <Section05Destinations />
      <Section06Training />
      <Section07Reviews />
      <Section08Choice />
      <Section09Final />
    </>
  );
}

function Section01Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="https://images.pexels.com/photos/6388373/pexels-photo-6388373.jpeg?auto=compress&cs=tinysrgb&w=1920"
          alt="FlexFit Gym dark interior with modern equipment"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink-bg/70 via-ink-bg/50 to-ink-bg" />
        <div className="absolute inset-0 bg-ink-bg/30" />
      </div>

      <div className="relative container-fluid pt-32 pb-20 w-full">
        <div className="max-w-4xl">
          <div className="flex items-center gap-3 mb-8 animate-fade-up">
            <span className="w-8 h-px bg-red" />
            <span className="label-text text-red">FLEXFIT GYM / LAHORE</span>
          </div>

          <h1 className="font-display text-mega text-bone leading-[0.82] mb-8 animate-fade-up" style={{ animationDelay: '100ms' }}>
            TRAIN<br />
            WITH<br />
            <span className="text-red">PURPOSE.</span>
          </h1>

          <p className="text-lg md:text-xl text-bone/70 mb-10 max-w-md animate-fade-up" style={{ animationDelay: '200ms' }}>
            Modern spaces. Serious training. Two locations.
          </p>

          <div className="flex flex-wrap gap-4 animate-fade-up" style={{ animationDelay: '300ms' }}>
            <MagneticButton to="/book" variant="solid">
              START YOUR JOURNEY
            </MagneticButton>
            <MagneticButton to="/locations" variant="outline">
              EXPLORE LOCATIONS
            </MagneticButton>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-bone/40 animate-fade-in" style={{ animationDelay: '600ms' }}>
        <span className="text-xs tracking-ultra uppercase">Scroll to explore</span>
        <ArrowDown size={16} className="animate-bounce" />
      </div>
    </section>
  );
}

function Section02Statement() {
  return (
    <section className="py-32 md:py-48 bg-ink-bg">
      <div className="container-fluid">
        <Reveal>
          <SectionLabel label="THE FLEXFIT WORLD" className="mb-12" />
        </Reveal>
        <Reveal delay={100}>
          <h2 className="font-display text-mega text-bone leading-[0.85] mb-12">
            NOT JUST<br />
            A <span className="text-red">GYM.</span>
          </h2>
        </Reveal>
        <Reveal delay={200}>
          <p className="text-xl md:text-2xl text-bone/60 max-w-2xl font-light leading-relaxed">
            A modern training environment designed for people who want to move better,
            train harder and stay consistent.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

function Section03Space() {
  return (
    <section className="py-20 md:py-32 bg-ink-surface">
      <div className="container-fluid">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          <Reveal>
            <div className="relative aspect-[4/5] overflow-hidden group" data-cursor="VIEW">
              <img
                src="https://images.pexels.com/photos/4753885/pexels-photo-4753885.jpeg?auto=compress&cs=tinysrgb&w=1200"
                alt="FlexFit Gym interior with dumbbell rack"
                className="w-full h-full object-cover grayscale-[30%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
              />
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div>
              <SectionLabel label="THE SPACE" className="mb-8" />
              <h2 className="font-display text-giant text-bone leading-[0.9] mb-8">
                BLACK INTERIORS.<br />
                MODERN EQUIPMENT.<br />
                <span className="text-red">ARCHITECTURAL LIGHTING.</span>
              </h2>
              <p className="text-lg text-bone/60 mb-10 max-w-md">
                A training environment built around focus.
              </p>
              <MagneticButton to="/space" variant="ghost">
                EXPLORE THE SPACE
              </MagneticButton>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Section04Number() {
  return (
    <section className="py-32 md:py-48 bg-ink-bg relative overflow-hidden">
      <div className="container-fluid text-center">
        <Reveal>
          <p className="label-text text-red mb-8">LOCATIONS</p>
        </Reveal>
        <Reveal delay={100}>
          <p className="font-display text-[clamp(10rem,30vw,30rem)] text-ink-card leading-none">
            02
          </p>
        </Reveal>
        <Reveal delay={200}>
          <p className="font-display text-huge text-bone mb-4">LAHORE</p>
        </Reveal>
        <Reveal delay={300}>
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16">
            {branches.map((b) => (
              <Link
                key={b.id}
                to={`/locations/${b.id}`}
                className="font-display text-3xl md:text-5xl text-bone/60 hover:text-red transition-colors duration-300 link-underline"
              >
                {b.area.toUpperCase()}
              </Link>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Section05Destinations() {
  return (
    <section className="bg-ink-surface">
      {branches.map((branch) => (
        <Reveal key={branch.id}>
          <div className="border-b border-ink-border">
            <Link
              to={`/locations/${branch.id}`}
              className="group block relative overflow-hidden"
              data-cursor="ENTER"
            >
              <div className="grid lg:grid-cols-2 min-h-[60vh]">
                <div className="relative overflow-hidden order-2 lg:order-1">
                  <img
                    src={branch.heroImage}
                    alt={`FlexFit Gym ${branch.area}`}
                    className="w-full h-full object-cover grayscale-[40%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 ease-out"
                  />
                  <div className="absolute inset-0 bg-ink-bg/30 group-hover:bg-ink-bg/10 transition-colors duration-500" />
                </div>

                <div className="flex flex-col justify-center p-8 md:p-16 lg:p-20 order-1 lg:order-2 bg-ink-card">
                  <div className="flex items-center gap-4 mb-6">
                    <span className="font-display text-7xl md:text-9xl text-ink-border group-hover:text-red/30 transition-colors duration-500">
                      {branch.number}
                    </span>
                  </div>
                  <h3 className="font-display text-5xl md:text-7xl text-bone mb-3">
                    {branch.area.toUpperCase()}
                  </h3>
                  <p className="text-bone/50 text-sm tracking-wide uppercase mb-6">
                    {branch.area} · {branch.city}
                  </p>
                  <div className="mb-8">
                    <Rating rating={branch.rating} reviews={branch.reviews} />
                  </div>
                  <div className="flex items-center gap-2 text-sm font-semibold text-bone group-hover:text-red transition-colors">
                    ENTER {branch.area.toUpperCase()}
                    <ArrowRight size={16} className="group-hover:translate-x-2 transition-transform" />
                  </div>
                </div>
              </div>
            </Link>
          </div>
        </Reveal>
      ))}
    </section>
  );
}

function Section06Training() {
  return (
    <section className="py-32 md:py-48 bg-ink-bg">
      <div className="container-fluid">
        <Reveal>
          <SectionLabel label="TRAINING" className="mb-8" />
        </Reveal>
        <Reveal delay={100}>
          <h2 className="font-display text-mega text-bone leading-[0.85] mb-20">
            THE WORK<br />
            STARTS <span className="text-red">HERE.</span>
          </h2>
        </Reveal>

        <div className="space-y-px">
          {trainingItems.map((item, i) => (
            <Reveal key={item.number} delay={i * 50}>
              <Link
                to="/training"
                className="group grid grid-cols-12 items-center gap-4 py-8 md:py-10 border-t border-ink-border hover:border-red transition-colors duration-500"
              >
                <span className="col-span-2 md:col-span-1 font-display text-3xl md:text-5xl text-ink-border group-hover:text-red transition-colors duration-500">
                  {item.number}
                </span>
                <span className="col-span-7 md:col-span-5 font-display text-3xl md:text-6xl text-bone group-hover:text-red transition-colors duration-500">
                  {item.title}
                </span>
                <span className="hidden md:block col-span-5 text-sm text-ash group-hover:text-bone/70 transition-colors">
                  {item.description}
                </span>
                <span className="col-span-3 md:col-span-1 flex justify-end">
                  <ArrowRight
                    size={24}
                    className="text-ash group-hover:text-red group-hover:translate-x-2 transition-all duration-500"
                  />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Section07Reviews() {
  const featured = reviews[1];

  return (
    <section className="py-32 md:py-48 bg-ink-surface">
      <div className="container-fluid">
        <Reveal>
          <SectionLabel label="REAL MEMBER VOICES" className="mb-8" />
        </Reveal>
        <Reveal delay={100}>
          <ReviewSlider />
        </Reveal>
        <Reveal delay={200}>
          <div className="mt-12">
            <MagneticButton to="/reviews" variant="ghost">
              READ ALL REVIEWS
            </MagneticButton>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Section08Choice() {
  return (
    <section className="py-32 md:py-48 bg-ink-bg relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <img
          src="https://images.pexels.com/photos/6389516/pexels-photo-6389516.jpeg?auto=compress&cs=tinysrgb&w=1920"
          alt=""
          className="w-full h-full object-cover"
        />
      </div>
      <div className="relative container-fluid text-center">
        <Reveal>
          <SectionLabel label="LOCATION CHOICE" className="mb-8 justify-center" />
        </Reveal>
        <Reveal delay={100}>
          <h2 className="font-display text-mega text-bone leading-[0.85] mb-16">
            WHERE<br />
            WILL YOU<br />
            <span className="text-red">TRAIN?</span>
          </h2>
        </Reveal>
        <Reveal delay={200}>
          <div className="flex flex-wrap items-center justify-center gap-4 md:gap-6">
            {branches.map((branch) => (
              <Link
                key={branch.id}
                to={`/locations/${branch.id}`}
                className="group flex items-center gap-3 px-10 py-6 border border-ink-border hover:border-red hover:bg-red transition-all duration-500"
              >
                <MapPin size={20} className="text-ash group-hover:text-bone transition-colors" />
                <span className="font-display text-3xl md:text-4xl text-bone">{branch.area.toUpperCase()}</span>
                <ArrowRight size={20} className="text-ash group-hover:text-bone group-hover:translate-x-1 transition-all" />
              </Link>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Section09Final() {
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="https://images.pexels.com/photos/19132573/pexels-photo-19132573.jpeg?auto=compress&cs=tinysrgb&w=1920"
          alt="FlexFit Gym training session"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-bg via-ink-bg/70 to-ink-bg/40" />
      </div>

      <div className="relative container-fluid w-full">
        <Reveal>
          <h2 className="font-display text-mega text-bone leading-[0.82] mb-10 max-w-4xl">
            YOUR NEXT<br />
            SESSION<br />
            <span className="text-red">STARTS HERE.</span>
          </h2>
        </Reveal>
        <Reveal delay={200}>
          <MagneticButton to="/book" variant="solid">
            BOOK A VISIT
          </MagneticButton>
        </Reveal>
      </div>
    </section>
  );
}
