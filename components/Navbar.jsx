"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Clock from "./Clock";
import { site } from "../lib/site";

const navLinks = [
  { href: "/deployments", label: "Work" },
  { href: "/writing", label: "Writing" },
  { href: "/now", label: "Now" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];


export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const isActive = (href) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  // Close the overlay on navigation and lock page scroll while it is open.
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <nav
        className={`fixed top-0 z-40 w-full transition-colors duration-500 ${
          open ? "bg-transparent text-white-100" : "border-b border-line bg-primary/85 text-black-100 backdrop-blur-md"
        }`}
      >
        <div className="flex h-[72px] items-center justify-between gap-6 px-[var(--gutter)]">
          <Link href="/" className="font-serif text-[22px] leading-none tracking-[-0.01em]">
            Rishab Chhetri
          </Link>

          <ul className="hidden items-center gap-8 md:flex">
            {navLinks.map((nav) => (
              <li key={nav.href}>
                <Link
                  href={nav.href}
                  className={`group text-[14px] transition-opacity ${
                    isActive(nav.href) ? "opacity-100" : "opacity-60 hover:opacity-100"
                  }`}
                >
                  <span className="link-draw">{nav.label}</span>
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-6">
            <span className="meta hidden items-center gap-2 lg:flex">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-current" />
              Delhi · IST <Clock />
            </span>
            <button
              type="button"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
              className="flex items-center gap-3 md:hidden"
            >
              <span className="meta">{open ? "Close" : "Menu"}</span>
              <span className="relative block h-3 w-6">
                <span
                  className={`absolute left-0 h-px w-full bg-current transition-transform duration-500 ease-editorial ${
                    open ? "top-1.5 rotate-45" : "top-0"
                  }`}
                />
                <span
                  className={`absolute left-0 h-px w-full bg-current transition-transform duration-500 ease-editorial ${
                    open ? "top-1.5 -rotate-45" : "top-3"
                  }`}
                />
              </span>
            </button>
          </div>
        </div>
      </nav>

      {/* Full-screen numbered index (mobile) */}
      <div
        aria-hidden={!open}
        className={`fixed inset-0 z-30 flex flex-col justify-between bg-graphite px-[var(--gutter)] pb-10 pt-[112px] text-white-100 transition-[clip-path] duration-[900ms] ease-editorial md:hidden ${
          open ? "[clip-path:inset(0_0_0_0)]" : "pointer-events-none [clip-path:inset(0_0_100%_0)]"
        }`}
      >
        <div>
          <p className="meta mb-6 text-white-100/50">Index</p>
          <ul className="border-t border-white/15">
            {[{ href: "/", label: "Home" }, ...navLinks].map((nav) => (
              <li key={nav.href} className="border-b border-white/15">
                <Link
                  href={nav.href}
                  tabIndex={open ? 0 : -1}
                  className="block py-4"
                >
                  <span className="font-serif text-[44px] leading-none">{nav.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="meta flex flex-col gap-2 text-white-100/60">
          <a href={`mailto:${site.email}`} tabIndex={open ? 0 : -1}>{site.email}</a>
          <span>
            Delhi, India · <Clock /> IST
          </span>
        </div>
      </div>
    </>
  );
}
