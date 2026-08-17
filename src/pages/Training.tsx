import SEO from '@/components/SEO';
import Reveal from '@/components/Reveal';
import { SectionLabel } from '@/components/SectionElements';
import { trainingItems } from '@/data/training';

export default function Training() {
  return (
    <>
      <SEO
        title="FlexFit Gym Training & Fitness | Lahore"
        description="Strength, free weights, cardio, machine training, functional training, and general fitness at FlexFit Gym Lahore."
        canonical="/training"
      />

      <section className="relative min-h-[70vh] flex items-end overflow-hidden pt-32">
        <div className="absolute inset-0">
          <img
            src="https://images.pexels.com/photos/116077/pexels-photo-116077.jpeg?auto=compress&cs=tinysrgb&w=1920"
            alt="FlexFit Gym strength training"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink-bg via-ink-bg/60 to-ink-bg/20" />
        </div>
        <div className="relative container-fluid pb-16 md:pb-24">
          <Reveal>
            <SectionLabel label="TRAINING" className="mb-6" />
          </Reveal>
          <Reveal delay={100}>
            <h1 className="font-display text-mega text-bone leading-[0.82]">
              TRAINING<br />
              IS THE<br />
              <span className="text-red">MISSION.</span>
            </h1>
          </Reveal>
        </div>
      </section>

      <section className="bg-ink-bg">
        {trainingItems.map((item, i) => (
          <Reveal key={item.number}>
            <div
              className={`grid lg:grid-cols-2 gap-8 lg:gap-16 items-center py-20 md:py-32 border-t border-ink-border ${
                i % 2 === 1 ? 'lg:[direction:rtl]' : ''
              }`}
            >
              <div className="container-fluid [direction:ltr]">
                <div className="flex items-baseline gap-6 mb-6">
                  <span className="font-display text-7xl md:text-9xl text-ink-border">{item.number}</span>
                </div>
                <h2 className="font-display text-giant text-bone leading-[0.9] mb-6">
                  {item.title}
                </h2>
                <p className="text-lg text-bone/60 max-w-md mb-6">{item.description}</p>
                <p className="label-text text-ash">AVAILABLE AT BOTH LOCATIONS</p>
              </div>
              <div className="container-fluid [direction:ltr]">
                <div className="relative aspect-[16/10] overflow-hidden group" data-cursor="VIEW">
                  <img
                    src={item.image}
                    alt={`FlexFit ${item.title}`}
                    loading="lazy"
                    className="w-full h-full object-cover grayscale-[30%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                  />
                </div>
              </div>
            </div>
          </Reveal>
        ))}
      </section>
    </>
  );
}
