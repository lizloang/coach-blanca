import type { Metadata } from "next";
import { AthleticPage } from "@/design-lab/athletic/AthleticPage";
import { LabBar } from "@/design-lab/components/LabBar";
import { getLabData } from "@/design-lab/content";

export const metadata: Metadata = { title: "Athletic" };

export default async function Page() {
  const data = await getLabData();
  return (
    <>
      <LabBar current="athletic" />
      <AthleticPage data={data} />
    </>
  );
}
