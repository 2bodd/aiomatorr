import { useNavigation } from '@/utils/useNavigation';
import { HeroGeometric } from '@/components/ui/hero-geometric';

export default function Hero() {
  const { goToAnalysis } = useNavigation();

  return (
    <HeroGeometric 
      title1="Your website should never miss"
      title2="another HVAC lead."
      subtitle={<>AIOMATOR installs a 24/7 AI receptionist that answers visitor questions, qualifies service requests, and captures leads—while your team is on jobs or off the clock.</>}
      bulletPoints={[
        "Answer common HVAC questions instantly, anytime",
        "Understand what service a visitor is looking for",
        "Capture contact info automatically for follow-up",
      ]}
      ctaButton={{
        mainText: "Try the Live AI Receptionist",
        subText: ""
      }}
      onCtaClick={goToAnalysis}
    />
  );
}
