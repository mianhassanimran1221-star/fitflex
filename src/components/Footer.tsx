import { Link } from 'react-router-dom';
import { Phone, MapPin, ArrowRight } from 'lucide-react';
import { branches } from '@/data/branches';

export default function Footer() {
  return (
    <footer className="bg-ink-surface border-t border-ink-border">
      <div className="container-fluid pt-20 pb-8">
        <div className="mb-16">
          <p className="label-text text-red mb-6">FLEXFIT</p>
          <h2 className="font-display text-mega text-bone leading-[0.85]">
            TRAIN<br />WITH<br /><span className="text-red">PURPOSE.</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-4 gap-10 pb-12 border-b border-ink-border">
          <div>
            <p className="label-text text-ash mb-5">EXPLORE</p>
            <ul className="space-y-3">
              {[
                { label: 'About', to: '/about' },
                { label: 'Training', to: '/training' },
                { label: 'Locations', to: '/locations' },
                { label: 'Space', to: '/space' },
                { label: 'Reviews', to: '/reviews' },
                { label: 'Membership', to: '/membership' },
                { label: 'Contact', to: '/contact' },
              ].map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-sm text-bone/70 hover:text-red transition-colors duration-300 link-underline"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="label-text text-ash mb-5">LOCATIONS</p>
            <ul className="space-y-3">
              {branches.map((b) => (
                <li key={b.id}>
                  <Link
                    to={`/locations/${b.id}`}
                    className="text-sm text-bone/70 hover:text-red transition-colors duration-300 link-underline"
                  >
                    {b.area}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="label-text text-ash mb-5">CONTACT</p>
            <a
              href={`tel:${branches[0].phoneRaw}`}
              className="flex items-center gap-2 text-sm text-bone/70 hover:text-red transition-colors mb-3"
            >
              <Phone size={14} />
              {branches[0].phone}
            </a>
            {branches.map((b) => (
              <p key={b.id} className="flex items-start gap-2 text-xs text-ash mb-2">
                <MapPin size={12} className="mt-0.5 shrink-0" />
                {b.area}, {b.city}
              </p>
            ))}
          </div>

          <div>
            <p className="label-text text-ash mb-5">READY?</p>
            <Link
              to="/book"
              className="inline-flex items-center gap-2 text-sm font-semibold text-bone hover:text-red transition-colors group"
            >
              BOOK A VISIT
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>

        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-ash tracking-wide">© 2026 FlexFit Gym — Built to Move.</p>
          <p className="text-xs text-ash tracking-wide">Two Locations. One Experience.</p>
        </div>
      </div>
    </footer>
  );
}
