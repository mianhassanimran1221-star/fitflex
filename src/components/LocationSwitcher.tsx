import { Link } from 'react-router-dom';
import { X, MapPin, ArrowRight } from 'lucide-react';
import { branches } from '@/data/branches';

interface Props {
  onClose: () => void;
}

export default function LocationSwitcher({ onClose }: Props) {
  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-ink-bg/95 backdrop-blur-lg animate-fade-in p-6">
      <button
        onClick={onClose}
        className="absolute top-6 right-6 text-bone/60 hover:text-bone transition-colors"
        aria-label="Close location switcher"
      >
        <X size={28} />
      </button>

      <div className="w-full max-w-4xl">
        <p className="label-text text-red mb-4">FLEXFIT LOCATIONS</p>
        <h2 className="font-display text-5xl md:text-7xl text-bone mb-10">CHOOSE YOUR FLEXFIT</h2>

        <div className="grid md:grid-cols-2 gap-4">
          {branches.map((branch) => (
            <Link
              key={branch.id}
              to={`/locations/${branch.id}`}
              onClick={onClose}
              className="group relative border border-ink-border p-8 hover:border-red transition-all duration-500 overflow-hidden"
            >
              <div className="flex items-start justify-between mb-6">
                <span className="font-display text-6xl text-ink-border group-hover:text-red/30 transition-colors duration-500">
                  {branch.number}
                </span>
                <MapPin size={20} className="text-ash group-hover:text-red transition-colors" />
              </div>
              <h3 className="font-display text-3xl text-bone mb-1">{branch.area.toUpperCase()}</h3>
              <p className="text-sm text-ash mb-4">{branch.city}, Pakistan</p>
              <div className="flex items-center gap-2 text-sm text-bone/70">
                <span className="text-red">{branch.rating}</span>
                <span>★</span>
                <span>·</span>
                <span>{branch.reviews} reviews</span>
              </div>
              <div className="mt-6 flex items-center gap-2 text-sm text-bone/60 group-hover:text-red transition-colors">
                <span>ENTER</span>
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
