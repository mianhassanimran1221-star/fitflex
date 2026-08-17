import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';

export default function FloatingButtons() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 500);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="fixed right-4 md:right-6 bottom-6 z-40 flex flex-col gap-3">
      <button
        onClick={scrollTop}
        aria-label="Scroll to top"
        className={`w-12 h-12 md:w-14 md:h-14 rounded-full bg-ink-card border border-ink-border text-bone flex items-center justify-center hover:bg-red hover:border-red transition-all duration-300 ${
          showTop
            ? 'opacity-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 translate-y-4 pointer-events-none'
        }`}
      >
        <ArrowUp size={22} />
      </button>

      <a
        href="https://wa.me/923364404573"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="w-12 h-12 md:w-14 md:h-14 rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform duration-300"
        style={{ backgroundColor: '#25D366' }}
      >
        <svg
          viewBox="0 0 32 32"
          className="w-7 h-7 md:w-8 md:h-8"
          fill="white"
          aria-hidden="true"
        >
          <path d="M16.004 0h-.008C7.174 0 0 7.176 0 16c0 3.499 1.128 6.736 3.046 9.352L1.043 31.3l6.144-1.964A15.936 15.936 0 0 0 16.004 32C24.83 32 32 24.824 32 16S24.83 0 16.004 0zm9.326 22.614c-.386 1.09-1.918 1.996-3.14 2.262-.836.178-1.928.32-5.604-1.204-4.704-1.548-7.728-6.324-7.96-6.626-.222-.302-1.9-2.53-1.9-4.826 0-2.296 1.206-3.428 1.676-3.908.222-.226.486-.328.778-.328.222 0 .434.012.622.02.194.008.466-.074.73.556.386.938 1.316 3.246 1.43 3.476.114.23.19.498.038.8-.146.302-.222.49-.434.754-.222.262-.46.586-.658.786-.222.222-.45.462-.194.856.256.394 1.138 1.882 2.44 3.046 1.682 1.5 3.098 1.966 3.492 2.162.294.146.646.11.866-.124.274-.302.546-.804.824-1.298.21-.35.476-.394.754-.302.282.094 1.776.838 2.082.992.306.154.51.23.586.354.078.124.078.716-.308 1.806z" />
        </svg>
      </a>
    </div>
  );
}
