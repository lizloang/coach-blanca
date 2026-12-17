import type { Metadata } from "next";
import { PremiumPage } from "@/design-lab/premium/PremiumPage";
import { LabBar } from "@/design-lab/components/LabBar";
import { getLabData } from "@/design-lab/content";

export const metadata: Metadata = { title: "Premium" };

export default async function Page() {
  const data = await getLabData();
  return (
    <>
      <LabBar current="premium" />
      <PremiumPage data={data} />
    </>
  );
}
