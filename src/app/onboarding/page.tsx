import { OnboardingClient } from "@/components/onboarding/onboarding-client";
import { getSiweSession } from "@/lib/siwe";

export default async function OnboardingPage() {
  const session = await getSiweSession();
  return <OnboardingClient isAuthenticated={!!session} />;
}
