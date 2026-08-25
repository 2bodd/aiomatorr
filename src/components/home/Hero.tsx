import { useNavigation } from '@/utils/useNavigation';
import { HeroGeometric } from '@/components/ui/hero-geometric';

export default function Hero() {
  const { goToAnalysis } = useNavigation();

  return (
    <HeroGeometric 
      title1="Your website should never miss"
      title2="another HVAC lead."
      subtitle={<>Handle <span style={{ color: '#00FFAB' }}>83% of customer questions in just 9 seconds</span> — no more missed sales, no more late-night replies.</>}
      bulletPoints={[
        "AIOMATOR installs a 24/7 AI receptionist on your site",
        "it answers visitor questions, figures out what service they need",
        "captures their contact info any time your team is on a job or off the clock."
      ]}
      ctaButton={{
        mainText: "Try the Live AI Receptionist",
        subText: ""
      }}
      onCtaClick={goToAnalysis}
    />
  );
}