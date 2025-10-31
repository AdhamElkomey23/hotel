import TestimonialsCarousel from '../TestimonialsCarousel';
import avatar1 from '@assets/generated_images/Guest_testimonial_portrait_woman_ab72cf8c.png';
import avatar2 from '@assets/generated_images/Guest_testimonial_portrait_man_0ae3d528.png';
import avatar3 from '@assets/generated_images/Guest_testimonial_portrait_young_d4f23965.png';
import avatar4 from '@assets/generated_images/Guest_testimonial_portrait_mature_4995fc87.png';
import avatar5 from '@assets/generated_images/Guest_testimonial_portrait_casual_7aa5287f.png';
import avatar6 from '@assets/generated_images/Guest_testimonial_portrait_couple_21ec8f40.png';

export default function TestimonialsCarouselExample() {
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

  return <TestimonialsCarousel testimonials={testimonials} />;
}
