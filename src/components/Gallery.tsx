import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { galleryItems, type GalleryItem } from '@/data/gallery';

export default function Gallery() {
  const [filter, setFilter] = useState<string>('all');
  const [lightbox, setLightbox] = useState<number | null>(null);

  const filtered = galleryItems.filter((item) => {
    if (filter === 'all') return true;
    if (filter === 'valencia' || filter === 'lake-city') return item.branchId === filter;
    return item.category === filter;
  });

  useEffect(() => {
    if (lightbox !== null) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [lightbox]);

  useEffect(() => {
    if (lightbox === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightbox(null);
      if (e.key === 'ArrowRight') setLightbox((p) => (p === null ? p : (p + 1) % filtered.length));
      if (e.key === 'ArrowLeft')
        setLightbox((p) => (p === null ? p : (p - 1 + filtered.length) % filtered.length));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightbox, filtered.length]);

  const filters = ['all', 'valencia', 'lake-city', 'equipment', 'interior'];

  return (
    <div>
      <div className="flex flex-wrap gap-2 mb-10">
        {filters.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-5 py-2.5 text-xs font-semibold tracking-wide uppercase transition-all duration-300 ${
              filter === f
                ? 'bg-red text-bone'
                : 'border border-ink-border text-bone/60 hover:border-red hover:text-bone'
            }`}
          >
            {f === 'all' ? 'All' : f.replace('-', ' ')}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4 auto-rows-[280px] md:auto-rows-[340px]">
        {filtered.map((item, i) => (
          <GalleryCard
            key={item.id}
            item={item}
            index={i}
            onClick={() => setLightbox(i)}
          />
        ))}
      </div>

      {lightbox !== null && (
        <Lightbox
          items={filtered}
          index={lightbox}
          onClose={() => setLightbox(null)}
          onNavigate={(i) => setLightbox(i)}
        />
      )}
    </div>
  );
}

function GalleryCard({
  item,
  index,
  onClick,
}: {
  item: GalleryItem;
  index: number;
  onClick: () => void;
}) {
  const spanClass =
    item.span === 'wide'
      ? 'md:col-span-2'
      : item.span === 'tall'
      ? 'md:row-span-2'
      : '';

  return (
    <button
      onClick={onClick}
      className={`group relative overflow-hidden bg-ink-card ${spanClass}`}
      aria-label={item.alt}
    >
      <img
        src={item.image}
        alt={item.alt}
        loading={index < 4 ? 'eager' : 'lazy'}
        className="w-full h-full object-cover grayscale-[40%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 ease-out"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink-bg/80 via-transparent to-transparent opacity-60 group-hover:opacity-30 transition-opacity duration-500" />
      <div className="absolute bottom-0 left-0 p-4 text-left">
        <p className="text-xs text-bone/80 uppercase tracking-wide font-medium">
          {item.branchId === 'shared' ? 'FlexFit' : `FlexFit ${item.branchId.replace('-', ' ')}`}
        </p>
        <p className="text-xs text-ash capitalize">{item.category}</p>
      </div>
    </button>
  );
}

function Lightbox({
  items,
  index,
  onClose,
  onNavigate,
}: {
  items: GalleryItem[];
  index: number;
  onClose: () => void;
  onNavigate: (i: number) => void;
}) {
  const item = items[index];

  return (
    <div className="fixed inset-0 z-[70] bg-ink-bg/95 backdrop-blur-lg flex items-center justify-center p-6 animate-fade-in">
      <button
        onClick={onClose}
        className="absolute top-6 right-6 text-bone/60 hover:text-red transition-colors z-10"
        aria-label="Close lightbox"
      >
        <X size={28} />
      </button>

      <button
        onClick={() => onNavigate((index - 1 + items.length) % items.length)}
        className="absolute left-4 md:left-8 text-bone/40 hover:text-red transition-colors text-3xl z-10"
        aria-label="Previous image"
      >
        ‹
      </button>

      <button
        onClick={() => onNavigate((index + 1) % items.length)}
        className="absolute right-4 md:right-8 text-bone/40 hover:text-red transition-colors text-3xl z-10"
        aria-label="Next image"
      >
        ›
      </button>

      <figure className="max-w-5xl w-full">
        <img
          src={item.image}
          alt={item.alt}
          className="w-full max-h-[80vh] object-contain"
        />
        <figcaption className="mt-4 text-center">
          <p className="text-sm text-bone/70">{item.alt}</p>
          <p className="text-xs text-ash mt-1">
            {index + 1} / {items.length}
          </p>
        </figcaption>
      </figure>
    </div>
  );
}
