import { Card } from "@/components/ui/card";
import { LucideIcon } from "lucide-react";

interface Amenity {
  icon: LucideIcon;
  title: string;
  description: string;
  image: string;
}

interface AmenitiesShowcaseProps {
  amenities: Amenity[];
}

export default function AmenitiesShowcase({ amenities }: AmenitiesShowcaseProps) {
  return (
    <section className="py-24 md:py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 
            className="font-serif font-light text-4xl md:text-5xl lg:text-6xl tracking-tight text-foreground mb-4"
            data-testid="amenities-title"
          >
            World-Class Amenities
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
            Indulge in exceptional experiences designed for your comfort and pleasure
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {amenities.map((amenity, index) => (
            <Card 
              key={index}
              className="overflow-hidden hover-elevate active-elevate-2 transition-all duration-300"
              data-testid={`card-amenity-${index}`}
            >
              <div className="aspect-square relative overflow-hidden">
                <img
                  src={amenity.image}
                  alt={amenity.title}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>
              <div className="p-6">
                <div className="flex items-center gap-3 mb-3">
                  <amenity.icon className="w-6 h-6 text-primary" />
                  <h3 className="font-serif text-2xl font-normal" data-testid={`text-amenity-title-${index}`}>
                    {amenity.title}
                  </h3>
                </div>
                <p className="text-muted-foreground leading-relaxed" data-testid={`text-amenity-description-${index}`}>
                  {amenity.description}
                </p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
