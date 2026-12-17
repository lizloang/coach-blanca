import type { Metadata } from "next";
import { ExperimentalPage } from "@/design-lab/experimental/ExperimentalPage";
import { LabBar } from "@/design-lab/components/LabBar";
import { getLabData } from "@/design-lab/content";

export const metadata: Metadata = { title: "Experimental" };

export default async function Page() {
  const data = await getLabData();
  return (
    <>
      <LabBar current="experimental" />
      <ExperimentalPage data={data} />
    </>
  );
}
