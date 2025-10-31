import HeroSection from '../HeroSection';
import heroImage from '@assets/generated_images/Luxury_hotel_hero_exterior_fbc70cc6.png';

export default function HeroSectionExample() {
  return (
    <HeroSection
      backgroundImage={heroImage}
      title="Elysian Heights"
      subtitle="Where luxury meets tranquility. Experience unparalleled elegance in our five-star coastal paradise."
      primaryCta="Reserve Your Stay"
      secondaryCta="Explore Suites"
      onPrimaryClick={() => console.log('Primary CTA clicked')}
      onSecondaryClick={() => console.log('Secondary CTA clicked')}
    />
  );
}
