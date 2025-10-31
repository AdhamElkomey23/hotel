import AmenitiesShowcase from '../AmenitiesShowcase';
import { Sparkles, UtensilsCrossed, Waves, Bell } from 'lucide-react';
import spaImage from '@assets/generated_images/Spa_treatment_room_amenity_266c28ec.png';
import diningImage from '@assets/generated_images/Fine_dining_gourmet_dish_aa6984e7.png';
import poolImage from '@assets/generated_images/Infinity_pool_aerial_view_68808d12.png';
import conciergeImage from '@assets/generated_images/Luxury_concierge_desk_50973bec.png';

export default function AmenitiesShowcaseExample() {
  const amenities = [
    {
      icon: Sparkles,
      title: "Spa & Wellness",
      description: "Rejuvenate your senses with our world-renowned spa treatments and wellness programs.",
      image: spaImage,
    },
    {
      icon: UtensilsCrossed,
      title: "Fine Dining",
      description: "Savor exquisite culinary creations from our Michelin-starred chefs.",
      image: diningImage,
    },
    {
      icon: Waves,
      title: "Infinity Pool",
      description: "Immerse yourself in our breathtaking infinity pool with panoramic ocean views.",
      image: poolImage,
    },
    {
      icon: Bell,
      title: "Concierge",
      description: "Our dedicated concierge team ensures every desire is fulfilled with excellence.",
      image: conciergeImage,
    },
  ];

  return <AmenitiesShowcase amenities={amenities} />;
}
