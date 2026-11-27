"use client";

import { useRef, useState } from "react";

type NavLink = { href: string; label: string };

export function MobileMenu({ links }: { links: readonly NavLink[] }) {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  return (
    <div
      className="mobile-menu"
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          setOpen(false);
          toggle.current?.focus();
        }
      }}
    >
      <button
        className="menu-toggle"
        type="button"
        aria-expanded={open}
        aria-controls="mobile-navigation"
        onClick={() => setOpen(!open)}
        ref={toggle}
      >
        {open ? "Close" : "Menu"}
        <span className="menu-lines" aria-hidden="true" />
      </button>
      <nav aria-label="Main navigation" id="mobile-navigation" className="mobile-nav" hidden={!open}>
        {links.map(({ href, label }) => (
          <a key={href} href={href} onClick={() => {
            setOpen(false);
            document.getElementById(href.slice(1))?.focus({ preventScroll: true });
          }}>
            {label}
          </a>
        ))}
      </nav>
    </div>
  );
}
