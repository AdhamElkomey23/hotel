import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import AmenitiesShowcase from "@/components/AmenitiesShowcase";
import SuitesGallery from "@/components/SuitesGallery";
import PremiumExperiences from "@/components/PremiumExperiences";
import TestimonialsCarousel from "@/components/TestimonialsCarousel";
import AchievementStats from "@/components/AchievementStats";
import ReservationCTA from "@/components/ReservationCTA";
import Footer from "@/components/Footer";
import { Sparkles, UtensilsCrossed, Waves, Bell, Anchor, Wine, Flower2 } from 'lucide-react';

import heroImage from '@assets/generated_images/Luxury_hotel_hero_exterior_fbc70cc6.png';
import spaImage from '@assets/generated_images/Spa_treatment_room_amenity_266c28ec.png';
import diningImage from '@assets/generated_images/Fine_dining_gourmet_dish_aa6984e7.png';
import poolImage from '@assets/generated_images/Infinity_pool_aerial_view_68808d12.png';
import conciergeImage from '@assets/generated_images/Luxury_concierge_desk_50973bec.png';
import presidentialImage from '@assets/generated_images/Presidential_suite_bedroom_luxury_4dc91c45.png';
import oceanViewImage from '@assets/generated_images/Ocean_view_balcony_suite_3e4d23ed.png';
import gardenVillaImage from '@assets/generated_images/Garden_villa_exterior_luxury_69ae166a.png';
import penthouseImage from '@assets/generated_images/Penthouse_living_area_luxury_bcbea6d3.png';
import experiencesImage from '@assets/generated_images/Rooftop_terrace_golden_hour_bf17adc0.png';
import avatar1 from '@assets/generated_images/Guest_testimonial_portrait_woman_ab72cf8c.png';
import avatar2 from '@assets/generated_images/Guest_testimonial_portrait_man_0ae3d528.png';
import avatar3 from '@assets/generated_images/Guest_testimonial_portrait_young_d4f23965.png';
import avatar4 from '@assets/generated_images/Guest_testimonial_portrait_mature_4995fc87.png';
import avatar5 from '@assets/generated_images/Guest_testimonial_portrait_casual_7aa5287f.png';
import avatar6 from '@assets/generated_images/Guest_testimonial_portrait_couple_21ec8f40.png';

export default function Home() {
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

  const suites = [
    {
      name: "Presidential Suite",
      description: "The pinnacle of luxury living with expansive ocean views and world-class amenities.",
      features: [
        "2,500 sq ft of elegant living space",
        "Private terrace with infinity plunge pool",
        "Butler service available 24/7",
        "Master bedroom with ocean panorama"
      ],
      price: "$2,800/night",
      image: presidentialImage,
    },
    {
      name: "Ocean View Suite",
      description: "Wake up to breathtaking sunrise views over the pristine coastline from your private balcony.",
      features: [
        "1,200 sq ft with floor-to-ceiling windows",
        "Private balcony overlooking the ocean",
        "Luxurious marble bathroom with soaking tub",
        "King-size bed with premium linens"
      ],
      price: "$1,200/night",
      image: oceanViewImage,
    },
    {
      name: "Garden Villa",
      description: "A secluded sanctuary surrounded by lush tropical gardens with private entrance.",
      features: [
        "1,800 sq ft standalone villa",
        "Private garden and outdoor shower",
        "Separate living and dining areas",
        "Direct access to resort amenities"
      ],
      price: "$1,600/night",
      image: gardenVillaImage,
    },
    {
      name: "Penthouse",
      description: "The ultimate expression of refined luxury with panoramic city and ocean vistas.",
      features: [
        "3,000 sq ft of sophisticated design",
        "360-degree views from rooftop terrace",
        "Full kitchen and dining for 10 guests",
        "Private elevator access"
      ],
      price: "$3,500/night",
      image: penthouseImage,
    },
  ];

  const experiences = [
    {
      icon: Anchor,
      title: "Private Yacht Charter",
      description: "Explore the coastline aboard our luxury yacht with a dedicated crew and gourmet catering.",
    },
    {
      icon: Wine,
      title: "Rooftop Champagne Dining",
      description: "Indulge in an exclusive chef's table experience under the stars with vintage champagne.",
    },
    {
      icon: Flower2,
      title: "Signature Spa Rituals",
      description: "Experience our bespoke wellness treatments inspired by ancient healing traditions.",
    },
  ];

  const testimonials = [
    {
      name: "Sarah Mitchell",
      location: "New York, USA",
      rating: 5,
      comment: "An absolutely breathtaking experience. The attention to detail and exceptional service made our anniversary truly unforgettable.",
      avatar: avatar1,
    },
    {
      name: "James Patterson",
      location: "London, UK",
      rating: 5,
      comment: "Elysian Heights sets the bar for luxury hospitality. From the moment we arrived, we were treated like royalty.",
      avatar: avatar2,
    },
    {
      name: "Emily Chen",
      location: "Singapore",
      rating: 5,
      comment: "The spa treatments and ocean views were divine. This is more than a hotel—it's a sanctuary of elegance and tranquility.",
      avatar: avatar3,
    },
    {
      name: "Margaret Thompson",
      location: "Sydney, Australia",
      rating: 5,
      comment: "After traveling the world, I can confidently say this is the finest hotel I've ever experienced. Pure perfection.",
      avatar: avatar4,
    },
    {
      name: "Michael Rodriguez",
      location: "Los Angeles, USA",
      rating: 5,
      comment: "The culinary experiences alone are worth the trip. Every meal was a masterpiece, and the rooftop dining was magical.",
      avatar: avatar5,
    },
    {
      name: "The Andersons",
      location: "Toronto, Canada",
      rating: 5,
      comment: "Our family vacation here exceeded all expectations. The staff went above and beyond to ensure our children had a wonderful time.",
      avatar: avatar6,
    },
  ];

  const stats = [
    { value: "50+", label: "Industry Awards" },
    { value: "98%", label: "Guest Satisfaction" },
    { value: "5-Star", label: "Forbes Rating" },
    { value: "24/7", label: "Concierge Service" },
  ];

  return (
    <div className="min-h-screen">
      <Header />
      
      <HeroSection
        backgroundImage={heroImage}
        title="Elysian Heights"
        subtitle="Where luxury meets tranquility. Experience unparalleled elegance in our five-star coastal paradise."
        primaryCta="Reserve Your Stay"
        secondaryCta="Explore Suites"
        onPrimaryClick={() => {
          const section = document.getElementById('reservation');
          section?.scrollIntoView({ behavior: 'smooth' });
        }}
        onSecondaryClick={() => {
          const section = document.getElementById('suites');
          section?.scrollIntoView({ behavior: 'smooth' });
        }}
      />

      <div id="amenities">
        <AmenitiesShowcase amenities={amenities} />
      </div>

      <div id="suites">
        <SuitesGallery 
          suites={suites} 
          onViewDetails={(name) => console.log(`View details: ${name}`)} 
        />
      </div>

      <div id="experiences">
        <PremiumExperiences
          backgroundImage={experiencesImage}
          experiences={experiences}
          onLearnMore={(title) => console.log(`Learn more about: ${title}`)}
        />
      </div>

      <AchievementStats stats={stats} />

      <div id="testimonials">
        <TestimonialsCarousel testimonials={testimonials} />
      </div>

      <div id="reservation">
        <ReservationCTA
          onSubmit={(data) => console.log('Reservation submitted:', data)}
        />
      </div>

      <Footer />
    </div>
  );
}
