import { Hero } from "@/components/marketing/hero";
import { Receipt } from "@/components/marketing/receipt";
import { HowItWorks } from "@/components/marketing/how-it-works";
import { Stat } from "@/components/marketing/stat";
import { Compare } from "@/components/marketing/compare";
import { Pricing } from "@/components/marketing/pricing";
import { FinalCta } from "@/components/marketing/final-cta";

export default function Home() {
  return (
    <>
      <Hero />
      <Receipt />
      <HowItWorks />
      <Stat />
      <Compare />
      <Pricing />
      <FinalCta />
    </>
  );
}
