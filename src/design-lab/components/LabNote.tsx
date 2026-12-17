import type { ReactNode } from "react";

/**
 * A note for Liz inside a design-lab page: where a real asset or a pending
 * answer from Blanca goes. Clearly not part of the design; never ships.
 */
export function LabNote({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <aside
      className={`rounded-md border-2 border-dashed border-[#7c6cf0] bg-[#f1efff] px-4 py-3 font-sans text-[14px] leading-snug text-[#2d2470] ${className}`}
    >
      <strong className="font-bold">Nota del laboratorio · </strong>
      {children}
    </aside>
  );
}
