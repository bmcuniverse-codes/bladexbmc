'use client';
import { useState } from 'react';
import Link from 'next/link';

export default function MobileNav({ nav }: { nav: any }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="mobile-nav">
      <button
        type="button"
        className={`icon-btn ${open ? 'is-open' : ''}`}
        onClick={() => setOpen(!open)}
        aria-label={open ? 'Close menu' : 'Open menu'}
        aria-expanded={open}
      >
        <span className="hamburger-box" aria-hidden="true">
          <span className="hamburger-line line-1" />
          <span className="hamburger-line line-2" />
          <span className="hamburger-line line-3" />
        </span>
      </button>

      {open && (
        <>
          <button
            type="button"
            className="mobile-menu-backdrop"
            aria-label="Close menu"
            onClick={() => setOpen(false)}
          />
          <div className="mobile-panel" role="menu">
            <a href="#about" onClick={() => setOpen(false)}>{nav.about}</a>
            <a href="#mission" onClick={() => setOpen(false)}>{nav.mission}</a>
            <a href="#reviews" onClick={() => setOpen(false)}>{nav.reviews}</a>
            <a href="#contact" onClick={() => setOpen(false)}>{nav.contact}</a>
            <Link href="/dashboard" onClick={() => setOpen(false)}>{nav.account}</Link>
            <Link href="/auth/login" onClick={() => setOpen(false)}>{nav.login}</Link>
            <a href="#contact" onClick={() => setOpen(false)}>{nav.volunteer}</a>
            <a href="#contact" onClick={() => setOpen(false)}>{nav.join}</a>
          </div>
        </>
      )}
    </div>
  );
}
