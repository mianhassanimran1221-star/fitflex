import SEO from '@/components/SEO';
import Reveal from '@/components/Reveal';
import { SectionLabel } from '@/components/SectionElements';
import Gallery from '@/components/Gallery';

export default function Space() {
  return (
    <>
      <SEO
        title="Inside FlexFit — Space Gallery | Lahore"
        description="Explore the FlexFit Gym space — black interiors, architectural lighting, and modern equipment across Valencia and Lake City."
        canonical="/space"
      />

      <section className="pt-32 pb-16 md:pb-20 bg-ink-bg">
        <div className="container-fluid">
          <Reveal>
            <SectionLabel label="THE SPACE" className="mb-8" />
          </Reveal>
          <Reveal delay={100}>
            <h1 className="font-display text-mega text-bone leading-[0.82] mb-6">
              INSIDE<br />
              <span className="text-red">FLEXFIT.</span>
            </h1>
          </Reveal>
          <Reveal delay={200}>
            <p className="text-lg text-bone/60 max-w-md">
              Black interiors. Geometric light. Modern equipment. A space built for focus.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="pb-32 bg-ink-bg">
        <div className="container-fluid">
          <Gallery />
        </div>
      </section>
    </>
  );
}
