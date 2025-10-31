import SuitesGallery from '../SuitesGallery';
import presidentialImage from '@assets/generated_images/Presidential_suite_bedroom_luxury_4dc91c45.png';
import oceanViewImage from '@assets/generated_images/Ocean_view_balcony_suite_3e4d23ed.png';
import gardenVillaImage from '@assets/generated_images/Garden_villa_exterior_luxury_69ae166a.png';
import penthouseImage from '@assets/generated_images/Penthouse_living_area_luxury_bcbea6d3.png';

export default function SuitesGalleryExample() {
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

  return <SuitesGallery suites={suites} onViewDetails={(name) => console.log(`View details: ${name}`)} />;
}
