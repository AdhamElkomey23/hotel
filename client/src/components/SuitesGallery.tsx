import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

interface Suite {
  name: string;
  description: string;
  features: string[];
  price: string;
  image: string;
}

interface SuitesGalleryProps {
  suites: Suite[];
  onViewDetails?: (suiteName: string) => void;
}

export default function SuitesGallery({ suites, onViewDetails }: SuitesGalleryProps) {
  return (
    <section className="py-24 md:py-32 px-6 bg-card">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 
            className="font-serif font-light text-4xl md:text-5xl lg:text-6xl tracking-tight text-card-foreground mb-4"
            data-testid="suites-title"
          >
            Luxury Accommodations
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
            Each suite is a masterpiece of design and comfort
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {suites.map((suite, index) => (
            <Card 
              key={index}
              className="overflow-hidden hover-elevate active-elevate-2 transition-all duration-300"
              data-testid={`card-suite-${index}`}
            >
              <div className="aspect-[4/3] relative overflow-hidden">
                <img
                  src={suite.image}
                  alt={suite.name}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>
              <div className="p-8">
                <h3 
                  className="font-serif text-3xl md:text-4xl font-normal mb-3"
                  data-testid={`text-suite-name-${index}`}
                >
                  {suite.name}
                </h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  {suite.description}
                </p>
                <ul className="space-y-2 mb-6">
                  {suite.features.map((feature, featureIndex) => (
                    <li 
                      key={featureIndex}
                      className="flex items-center gap-2 text-sm text-muted-foreground"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground uppercase tracking-widest mb-1">
                      From
                    </p>
                    <p 
                      className="text-3xl font-serif font-light text-primary"
                      data-testid={`text-suite-price-${index}`}
                    >
                      {suite.price}
                    </p>
                  </div>
                  <Button 
                    variant="ghost"
                    onClick={() => onViewDetails?.(suite.name)}
                    className="group"
                    data-testid={`button-view-details-${index}`}
                  >
                    View Details
                    <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
