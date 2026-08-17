import { useEffect, useState } from 'react';

export default function CustomCursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [label, setLabel] = useState('');
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) return;

    const onMove = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
      setVisible(true);

      const target = e.target as HTMLElement;
      const cursorLabel = target.closest('[data-cursor]')?.getAttribute('data-cursor') || '';
      setLabel(cursorLabel);
    };

    const onLeave = () => setVisible(false);

    window.addEventListener('mousemove', onMove);
    document.body.addEventListener('mouseleave', onLeave);
    return () => {
      window.removeEventListener('mousemove', onMove);
      document.body.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      className="fixed pointer-events-none z-[100] mix-blend-difference hidden lg:block"
      style={{
        left: pos.x,
        top: pos.y,
        transform: 'translate(-50%, -50%)',
        transition: 'width 0.3s, height 0.3s',
      }}
    >
      <div
        className={`flex items-center justify-center rounded-full border border-bone/50 transition-all duration-300 ${
          label ? 'w-20 h-20 bg-bone/10' : 'w-3 h-3'
        }`}
      >
        {label && (
          <span className="text-[10px] font-bold tracking-wide text-bone uppercase">
            {label}
          </span>
        )}
      </div>
    </div>
  );
}
