import { Link } from 'react-router-dom';
import { ArrowRight, MapPin } from 'lucide-react';
import type { Branch } from '@/data/branches';
import { Rating } from './SectionElements';

interface Props {
  branch: Branch;
}

export default function BranchHero({ branch }: Props) {
  return (
    <section className="relative min-h-screen flex items-end overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={branch.heroImage}
          alt={`FlexFit Gym ${branch.area}`}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-bg via-ink-bg/60 to-ink-bg/30" />
        <div className="absolute inset-0 bg-ink-bg/20" />
      </div>

      <div className="relative container-fluid pb-16 md:pb-24 pt-32">
        <div className="flex items-center gap-3 mb-6">
          <span className="font-display text-6xl md:text-8xl text-red/40">{branch.number}</span>
          <div className="h-px w-12 bg-red" />
          <span className="label-text text-red">FLEXFIT / {branch.area.toUpperCase()}</span>
        </div>

        <h1 className="font-display text-mega text-bone leading-[0.82] mb-6">
          FLEXFIT<br />
          <span className="text-red">{branch.area.toUpperCase()}</span>
        </h1>

        <div className="flex flex-wrap items-center gap-6">
          <div className="flex items-center gap-2 text-bone/80">
            <MapPin size={16} className="text-red" />
            <span className="text-sm tracking-wide">{branch.area}, {branch.city}</span>
          </div>
          <Rating rating={branch.rating} reviews={branch.reviews} />
        </div>

        <div className="mt-8">
          <Link
            to="/book"
            state={{ branchId: branch.id }}
            className="group inline-flex items-center gap-2 px-8 py-4 bg-red text-bone text-sm font-semibold tracking-wide hover:bg-red-bright transition-colors duration-300"
          >
            BOOK THIS LOCATION
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </section>
  );
}
