import Link from "next/link";

export const VERSIONS = [
  { slug: "athletic", letter: "A", name: "Athletic Editorial" },
  { slug: "premium", letter: "B", name: "Premium Personal Brand" },
  { slug: "transformation", letter: "C", name: "Human Transformation" },
  { slug: "experimental", letter: "D", name: "Creative Experimental" },
] as const;

export type VersionSlug = (typeof VERSIONS)[number]["slug"];

/**
 * Version switcher. It sits above each version, scrolls away with the page
 * and never overlaps the design, so screenshots show the version as it is.
 */
export function LabBar({ current }: { current?: VersionSlug }) {
  return (
    <nav
      aria-label="Versiones del laboratorio"
      className="relative z-[60] flex min-h-11 items-center gap-1 overflow-x-auto bg-[#1d1b2e] px-3 font-sans text-[13px] whitespace-nowrap text-[#d9d6f5]"
    >
      <Link href="/design-lab" className="mr-2 font-bold text-white no-underline">
        Laboratorio
      </Link>
      {VERSIONS.map((v) => (
        <Link
          key={v.slug}
          href={`/design-lab/${v.slug}`}
          aria-current={current === v.slug ? "page" : undefined}
          className="rounded px-2.5 py-1.5 no-underline hover:bg-white/10 aria-[current=page]:bg-[#7c6cf0] aria-[current=page]:text-white"
        >
          <b>{v.letter}</b> <span className="hidden sm:inline">{v.name}</span>
        </Link>
      ))}
      <Link href="/" className="ml-auto rounded px-2.5 py-1.5 no-underline hover:bg-white/10">
        Original ↗
      </Link>
    </nav>
  );
}
