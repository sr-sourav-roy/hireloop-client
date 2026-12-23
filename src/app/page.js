import CtaSection from "@/componets/CtaSection";
import FeaturesSection from "@/componets/FeaturesSection";
import GlobalStats from "@/componets/GlobalStats";
import JobsSection from "@/componets/JobSection";
import PricingSection from "@/componets/PricingSection";

export default function Home() {
  return (
    <div className="">
      <GlobalStats></GlobalStats>
      <JobsSection></JobsSection>
      <FeaturesSection></FeaturesSection>
      <PricingSection></PricingSection>
      <CtaSection></CtaSection>
    </div>
  );
}
