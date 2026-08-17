import { Link } from 'react-router-dom';
import SEO from '@/components/SEO';
import Reveal from '@/components/Reveal';
import { SectionLabel } from '@/components/SectionElements';
import { branches } from '@/data/branches';

export default function About() {
  return (
    <>
      <SEO
        title="About FlexFit Gym | Train With Purpose — Lahore"
        description="FlexFit Gym is a modern training environment in Lahore with two locations: Valencia Town and Lake City. Built to move."
        canonical="/about"
      />

      <section className="relative min-h-[80vh] flex items-end overflow-hidden pt-32">
        <div className="absolute inset-0">
          <img
            src="https://images.pexels.com/photos/6388373/pexels-photo-6388373.jpeg?auto=compress&cs=tinysrgb&w=1920"
            alt="FlexFit Gym interior"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink-bg via-ink-bg/60 to-ink-bg/30" />
        </div>
        <div className="relative container-fluid pb-16 md:pb-24">
          <Reveal>
            <SectionLabel label="ABOUT FLEXFIT" className="mb-6" />
          </Reveal>
          <Reveal delay={100}>
            <h1 className="font-display text-mega text-bone leading-[0.82]">
              THIS IS<br />
              <span className="text-red">FLEXFIT.</span>
            </h1>
          </Reveal>
        </div>
      </section>

      <Section
        label="THE MINDSET"
        title={['TRAIN', 'WITH', 'PURPOSE.']}
        image="https://images.pexels.com/photos/17201699/pexels-photo-17201699.jpeg?auto=compress&cs=tinysrgb&w=1200"
        alt="Athlete resting between sets at FlexFit"
        text="FlexFit exists for people who take their training seriously. No gimmicks, no shortcuts — just a focused environment built for consistency and progress."
      />

      <Section
        label="THE SPACE"
        title={['BLACK', 'INTERIORS.', 'MODERN DESIGN.']}
        image="https://images.pexels.com/photos/4753885/pexels-photo-4753885.jpeg?auto=compress&cs=tinysrgb&w=1200"
        alt="FlexFit Gym dumbbell rack"
        text="Dark, architectural spaces with geometric LED lighting and modern equipment. Every detail is designed to keep you focused on the work."
        reverse
      />

      <Section
        label="THE MOVEMENT"
        title={['BUILT', 'TO', 'MOVE.']}
        image="https://images.pexels.com/photos/2261477/pexels-photo-2261477.jpeg?auto=compress&cs=tinysrgb&w=1200"
        alt="Athlete lifting barbell at FlexFit"
        text="Strength, free weights, cardio, machine training, functional training, and general fitness — everything you need to move better and train harder."
      />

      <Section
        label="THE STANDARD"
        title={['TWO', 'LOCATIONS.', 'ONE', 'STANDARD.']}
        image="https://images.pexels.com/photos/9968139/pexels-photo-9968139.jpeg?auto=compress&cs=tinysrgb&w=1200"
        alt="FlexFit Gym boxing ring"
        text="Whether you train at Valencia or Lake City, the experience is the same: a premium, well-maintained environment built for serious training."
        reverse
      />

      <section className="py-32 md:py-48 bg-ink-bg text-center">
        <div className="container-fluid">
          <Reveal>
            <SectionLabel label="FLEXFIT" className="mb-8 justify-center" />
          </Reveal>
          <Reveal delay={100}>
            <h2 className="font-display text-mega text-bone leading-[0.85] mb-16">
              TWO LOCATIONS.<br />
              <span className="text-red">ONE STANDARD.</span>
            </h2>
          </Reveal>
          <Reveal delay={200}>
            <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16">
              {branches.map((b) => (
                <Link
                  key={b.id}
                  to={`/locations/${b.id}`}
                  className="font-display text-4xl md:text-6xl text-bone/60 hover:text-red transition-colors duration-300 link-underline"
                >
                  {b.area.toUpperCase()}
                </Link>
              ))}
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

function Section({
  label,
  title,
  image,
  alt,
  text,
  reverse = false,
}: {
  label: string;
  title: string[];
  image: string;
  alt: string;
  text: string;
  reverse?: boolean;
}) {
  return (
    <section className="py-20 md:py-32 bg-ink-surface">
      <div className="container-fluid">
        <div className={`grid lg:grid-cols-2 gap-8 lg:gap-16 items-center ${reverse ? 'lg:[direction:rtl]' : ''}`}>
          <Reveal>
            <div className="relative aspect-[4/5] overflow-hidden group [direction:ltr]" data-cursor="VIEW">
              <img
                src={image}
                alt={alt}
                loading="lazy"
                className="w-full h-full object-cover grayscale-[30%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
              />
            </div>
          </Reveal>
          <Reveal delay={100}>
            <div className="[direction:ltr]">
              <SectionLabel label={label} className="mb-8" />
              <h2 className="font-display text-giant text-bone leading-[0.9] mb-8">
                {title.map((line, i) => (
                  <span key={i} className="block">
                    {i === title.length - 1 && line.includes('STANDARD') ? (
                      <span className="text-red">{line}</span>
                    ) : i === title.length - 1 && line.includes('MOVE') ? (
                      <span className="text-red">{line}</span>
                    ) : i === title.length - 1 && line.includes('DESIGN') ? (
                      <span className="text-red">{line}</span>
                    ) : i === title.length - 1 && line.includes('PURPOSE') ? (
                      <span className="text-red">{line}</span>
                    ) : (
                      line
                    )}
                  </span>
                ))}
              </h2>
              <p className="text-lg text-bone/60 max-w-md leading-relaxed">{text}</p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
