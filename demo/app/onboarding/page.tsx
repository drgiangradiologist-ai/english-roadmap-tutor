import { AVAILABLE_DOMAINS } from "@/content/domains";
import { publicPlacementItems } from "@/lib/placement/questions";
import { PlacementFlow } from "@/app/(app)/onboarding/placement-flow";

export default function OnboardingPage() {
  return (
    <div className="mx-auto max-w-2xl">
      <PlacementFlow items={publicPlacementItems()} availableDomains={AVAILABLE_DOMAINS} />
    </div>
  );
}
