import StickyFeaturesSection from "../../layout/features/StickyFeatures";
import { HomeFeaturesData } from "../../layout/features/AllFeaturesData";

export default function LandingStickyFeatures() {
  return (
    <>
      <StickyFeaturesSection
        title="meMate"
        subtitle="features"
        features={HomeFeaturesData}
        mobileStickyTop={80}
      />
    </>
  );
}