"use client";

import { useRef } from "react";
import Link from "next/link";

const LINKS = [
  { href: "/#planes", label: "Planes" },
  { href: "/#como-funciona", label: "Cómo trabajo" },
  { href: "/#sobre-mi", label: "Sobre mí" },
  { href: "/#platiquemos", label: "Contacto" },
];

/**
 * Black bar with the logo and four links. WhatsApp lives in the floating
 * button on every screen size, so the header carries no call to action.
 * On mobile the links fold into a <details> menu that works without JS.
 */
export function SiteHeader() {
  const menu = useRef<HTMLDetailsElement>(null);
  const close = () => menu.current?.removeAttribute("open");
  return (
    <header className="sticky top-0 z-30 border-b border-line bg-ink px-[max(5vw,16px)] text-white">
      <nav
        aria-label="Principal"
        className="container-site flex min-h-16 items-center justify-between py-2.5"
      >
        <Link href="/" className="font-logo text-[28px] leading-none uppercase no-underline">
          Coach Blanca <span className="text-brand">Mejía</span>
        </Link>
        <ul className="hidden gap-x-10 text-base font-medium lg:flex">
          {LINKS.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="py-2 no-underline hover:text-brand">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
        <details ref={menu} className="group relative lg:hidden">
          <summary
            aria-label="Abrir menú"
            className="grid size-11 cursor-pointer list-none place-items-center rounded-lg [&::-webkit-details-marker]:hidden"
          >
            <span aria-hidden="true" className="flex w-6 flex-col gap-1.5">
              <span className="h-0.5 rounded bg-white transition group-open:translate-y-2 group-open:rotate-45" />
              <span className="h-0.5 rounded bg-white transition group-open:opacity-0" />
              <span className="h-0.5 rounded bg-white transition group-open:-translate-y-2 group-open:-rotate-45" />
            </span>
          </summary>
          <ul className="absolute top-full right-0 mt-3 w-56 rounded-2xl border border-line bg-ink p-2 shadow-[0_12px_30px_rgba(0,0,0,.5)]">
            {LINKS.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  onClick={close}
                  className="flex min-h-11 items-center rounded-lg px-3 text-base no-underline hover:bg-graphite-2 hover:text-brand"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </details>
      </nav>
    </header>
  );
}
