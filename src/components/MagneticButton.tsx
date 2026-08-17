import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import type { ReactNode } from 'react';

interface Props {
  to?: string;
  href?: string;
  children: ReactNode;
  variant?: 'solid' | 'outline' | 'ghost';
  className?: string;
  onClick?: () => void;
  type?: 'button' | 'submit';
}

export default function MagneticButton({
  to,
  href,
  children,
  variant = 'solid',
  className = '',
  onClick,
  type = 'button',
}: Props) {
  const base =
    'group inline-flex items-center gap-2 px-8 py-4 text-sm font-semibold tracking-wide transition-all duration-300';

  const variants = {
    solid: 'bg-red text-bone hover:bg-red-bright',
    outline: 'border border-ink-border text-bone hover:border-red hover:text-red',
    ghost: 'text-bone/80 hover:text-red',
  };

  const content = (
    <>
      {children}
      <ArrowRight
        size={16}
        className="transition-transform duration-300 group-hover:translate-x-1"
      />
    </>
  );

  if (to) {
    return (
      <Link to={to} onClick={onClick} className={`${base} ${variants[variant]} ${className}`}>
        {content}
      </Link>
    );
  }

  if (href) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        onClick={onClick}
        className={`${base} ${variants[variant]} ${className}`}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      className={`${base} ${variants[variant]} ${className}`}
    >
      {content}
    </button>
  );
}
