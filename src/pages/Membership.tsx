import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import SEO from '@/components/SEO';
import Reveal from '@/components/Reveal';
import MagneticButton from '@/components/MagneticButton';
import { SectionLabel } from '@/components/SectionElements';
import { branches } from '@/data/branches';

export default function Membership() {
  return (
    <>
      <SEO
        title="FlexFit Gym Membership | Join in Lahore"
        description="Interested in joining FlexFit Gym? Contact us for current membership options and pricing at Valencia Town or Lake City."
        canonical="/membership"
      />

      <section className="pt-32 pb-16 md:pb-20 bg-ink-bg">
        <div className="container-fluid">
          <Reveal>
            <SectionLabel label="MEMBERSHIP" className="mb-8" />
          </Reveal>
          <Reveal delay={100}>
            <h1 className="font-display text-mega text-bone leading-[0.82] mb-16">
              READY<br />
              TO <span className="text-red">START?</span>
            </h1>
          </Reveal>

          <Reveal delay={200}>
            <p className="label-text text-red mb-6">CHOOSE YOUR LOCATION</p>
          </Reveal>

          <div className="grid md:grid-cols-2 gap-4 mb-20">
            {branches.map((branch) => (
              <Reveal key={branch.id}>
                <Link
                  to={`/locations/${branch.id}`}
                  className="group block border border-ink-border p-10 hover:border-red transition-all duration-500"
                  data-cursor="ENTER"
                >
                  <span className="font-display text-6xl text-ink-border group-hover:text-red/30 transition-colors duration-500">
                    {branch.number}
                  </span>
                  <h2 className="font-display text-4xl md:text-5xl text-bone mt-4 mb-2">
                    {branch.area.toUpperCase()}
                  </h2>
                  <p className="text-sm text-ash mb-6">{branch.city}, Pakistan</p>
                  <div className="flex items-center gap-2 text-sm text-bone/60 group-hover:text-red transition-colors">
                    ENTER {branch.area.toUpperCase()}
                    <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <div className="border-t border-ink-border pt-16">
              <SectionLabel label="JOINING FLEXFIT" className="mb-8" />
              <h2 className="font-display text-huge text-bone leading-[0.9] mb-8">
                INTERESTED IN<br />
                <span className="text-red">JOINING?</span>
              </h2>
              <p className="text-lg text-bone/60 max-w-lg mb-10">
                Contact the gym for current membership options and pricing. We'll help you
                find the right plan for your training goals.
              </p>
              <div className="flex flex-wrap gap-4">
                <MagneticButton to="/contact" variant="solid">
                  CONTACT US
                </MagneticButton>
                <MagneticButton to="/book" variant="outline">
                  BOOK A VISIT
                </MagneticButton>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
