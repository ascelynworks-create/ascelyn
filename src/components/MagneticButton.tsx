import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';

interface BaseProps {
  children: React.ReactNode;
  className?: string;
  ariaLabel?: string;
  onClick?: (e: React.MouseEvent) => void;
}

interface LinkVariantProps extends BaseProps {
  to: string;
  href?: never;
  type?: never;
  disabled?: never;
}

interface ExternalLinkVariantProps extends BaseProps {
  href: string;
  target?: string;
  rel?: string;
  to?: never;
  type?: never;
  disabled?: never;
}

interface ButtonVariantProps extends BaseProps {
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
  to?: never;
  href?: never;
}

type MagneticButtonProps =
  | LinkVariantProps
  | ExternalLinkVariantProps
  | ButtonVariantProps;

export const MagneticButton: React.FC<MagneticButtonProps> = (props) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (typeof window === 'undefined') return;
    if (
      !window.matchMedia('(pointer: fine)').matches ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      window.innerWidth < 1024
    ) {
      return;
    }

    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    const relX = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
    const relY = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
    setOffset({
      x: Math.max(-6, Math.min(6, relX * 5)),
      y: Math.max(-6, Math.min(6, relY * 5)),
    });
  };

  const handleMouseLeave = () => {
    setOffset({ x: 0, y: 0 });
  };

  const wrapperStyle: React.CSSProperties = {
    transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
    transition: 'transform 180ms cubic-bezier(0.16, 1, 0.3, 1)',
  };

  const baseClass =
    'inline-flex items-center justify-center gap-2 max-w-full whitespace-nowrap shrink-0 min-h-[44px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#008CFF]';

  if ('to' in props && props.to !== undefined) {
    return (
      <div
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={wrapperStyle}
        className="inline-block max-w-full"
      >
        <Link
          to={props.to}
          aria-label={props.ariaLabel}
          onClick={props.onClick}
          className={`${baseClass} ${props.className || ''}`}
        >
          {props.children}
        </Link>
      </div>
    );
  }

  if ('href' in props && props.href !== undefined) {
    return (
      <div
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={wrapperStyle}
        className="inline-block max-w-full"
      >
        <a
          href={props.href}
          target={props.target}
          rel={props.rel}
          aria-label={props.ariaLabel}
          onClick={props.onClick}
          className={`${baseClass} ${props.className || ''}`}
        >
          {props.children}
        </a>
      </div>
    );
  }

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={wrapperStyle}
      className="inline-block max-w-full"
    >
      <button
        type={props.type || 'button'}
        disabled={props.disabled}
        aria-label={props.ariaLabel}
        onClick={props.onClick}
        className={`${baseClass} ${props.className || ''}`}
      >
        {props.children}
      </button>
    </div>
  );
};
