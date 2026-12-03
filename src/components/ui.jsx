import { Link } from 'react-router-dom';

// Small shared building blocks used across sections.

/** Router link for app paths ("/…"), plain anchor for in-page hashes and external URLs. */
export function SmartLink({ href, children, ...rest }) {
  if (href?.startsWith('/')) {
    return (
      <Link to={href} {...rest}>
        {children}
      </Link>
    );
  }
  return (
    <a href={href} {...rest}>
      {children}
    </a>
  );
}

export function Container({ as: Tag = 'div', className = '', children, ...rest }) {
  return (
    <Tag className={`container ${className}`.trim()} {...rest}>
      {children}
    </Tag>
  );
}

export function Eyebrow({ tone = 'clay', children }) {
  return <p className={`eyebrow eyebrow--${tone}`}>{children}</p>;
}

export function SectionHeading({ eyebrow, title, tone, center = false, children }) {
  return (
    <div className={`section-heading${center ? ' section-heading--center' : ''}`}>
      {eyebrow && <Eyebrow tone={tone}>{eyebrow}</Eyebrow>}
      <h2 className="h2">{title}</h2>
      {children}
    </div>
  );
}

export function Button({ href, variant = 'primary', size = 'lg', icon, children, className = '' }) {
  return (
    <SmartLink href={href} className={`btn btn--${variant} btn--${size} ${className}`.trim()}>
      {icon}
      {children}
    </SmartLink>
  );
}

export function Pill({ variant = 'tint', size = 'md', children }) {
  return <span className={`pill pill--${variant} pill--${size}`}>{children}</span>;
}

export function PlayIcon({ size = 14, color = 'currentColor' }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill={color}>
      <path d="M6 4v16l14-8z" />
    </svg>
  );
}

export function Note({ children }) {
  return <p className="note">{children}</p>;
}

/** Underlined text link with the clay underline used for "→" calls to action. */
export function ArrowLink({ href, children, className = '' }) {
  return (
    <SmartLink href={href} className={`arrow-link ${className}`.trim()}>
      {children}
    </SmartLink>
  );
}

/** Heading on the left, intro paragraph on the right, bottoms aligned; stacks on narrow screens. */
export function HeadRow({ eyebrow, title, intro }) {
  return (
    <div className="head-row">
      <div className="head-row__title">
        <SectionHeading eyebrow={eyebrow} title={title} />
      </div>
      {intro && <p className="body-lg head-row__intro">{intro}</p>}
    </div>
  );
}
