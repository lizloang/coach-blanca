"use client";

import { NextStudio } from "next-sanity/studio/client-component";
import config from "../../../../sanity.config";
import { isSanityConfigured } from "@/sanity/env";

export function Studio() {
  if (!isSanityConfigured) {
    return (
      <main style={{ fontFamily: "system-ui", padding: 40, maxWidth: 640 }}>
        <h1>Editor no configurado</h1>
        <p>
          Falta la variable <code>NEXT_PUBLIC_SANITY_PROJECT_ID</code>. Revisa la sección “Sanity” del README.
        </p>
      </main>
    );
  }
  return <NextStudio config={config} />;
}
