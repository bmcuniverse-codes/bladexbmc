'use client';

import { ReactNode, useState } from 'react';

export default function PortalSidebar({
  className = '',
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        className={`portal-mobile-toggle ${open ? 'is-open' : ''}`}
        onClick={() => setOpen((current) => !current)}
        aria-label={open ? 'Close navigation' : 'Open navigation'}
        aria-expanded={open}
      >
        <span className="hamburger-box" aria-hidden="true">
          <span className="hamburger-line line-1" />
          <span className="hamburger-line line-2" />
          <span className="hamburger-line line-3" />
        </span>
      </button>

      <aside className={`sidebar ${className} ${open ? 'mobile-open' : ''}`}>
        {children}
      </aside>
    </>
  );
}
