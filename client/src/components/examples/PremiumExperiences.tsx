import PremiumExperiences from '../PremiumExperiences';
import { Anchor, Grape, Flower2 } from 'lucide-react';
import experiencesImage from '@assets/generated_images/Rooftop_terrace_golden_hour_bf17adc0.png';

export default function PremiumExperiencesExample() {
  const experiences = [
    {
      icon: Anchor,
      title: "Private Yacht Charter",
      description: "Explore the coastline aboard our luxury yacht with a dedicated crew and gourmet catering.",
    },
    {
      icon: Grape,
      title: "Rooftop Grape Dining",
      description: "Indulge in an exclusive chef's table experience under the stars with vintage champagne.",
    },
    {
      icon: Flower2,
      title: "Signature Spa Rituals",
      description: "Experience our bespoke wellness treatments inspired by ancient healing traditions.",
    },
  ];

  return (
    <PremiumExperiences
      backgroundImage={experiencesImage}
      experiences={experiences}
      onLearnMore={(title) => console.log(`Learn more about: ${title}`)}
    />
  );
}
