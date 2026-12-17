import type { Metadata } from "next";
import { TransformationPage } from "@/design-lab/transformation/TransformationPage";
import { LabBar } from "@/design-lab/components/LabBar";
import { getLabData } from "@/design-lab/content";

export const metadata: Metadata = { title: "Transformation" };

export default async function Page() {
  const data = await getLabData();
  return (
    <>
      <LabBar current="transformation" />
      <TransformationPage data={data} />
    </>
  );
}
