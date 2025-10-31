import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { LucideIcon, ArrowRight } from "lucide-react";

interface Experience {
  icon: LucideIcon;
  title: string;
  description: string;
}

interface PremiumExperiencesProps {
  backgroundImage: string;
  experiences: Experience[];
  onLearnMore?: (title: string) => void;
}

export default function PremiumExperiences({ 
  backgroundImage, 
  experiences,
  onLearnMore 
}: PremiumExperiencesProps) {
  return (
    <section className="relative py-32 md:py-40 overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${backgroundImage})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/60" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 
            className="font-serif font-light text-4xl md:text-5xl lg:text-6xl tracking-tight text-white mb-4"
            data-testid="experiences-title"
          >
            Exclusive Experiences
          </h2>
          <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto">
            Curated moments that create unforgettable memories
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {experiences.map((experience, index) => (
            <Card 
              key={index}
              className="p-8 bg-white/10 backdrop-blur-md border-white/20 hover-elevate active-elevate-2 transition-all duration-300"
              data-testid={`card-experience-${index}`}
            >
              <experience.icon className="w-12 h-12 text-primary mb-6" />
              <h3 
                className="font-serif text-2xl md:text-3xl font-normal text-white mb-4"
                data-testid={`text-experience-title-${index}`}
              >
                {experience.title}
              </h3>
              <p className="text-white/80 leading-relaxed mb-6">
                {experience.description}
              </p>
              <Button
                variant="ghost"
                onClick={() => onLearnMore?.(experience.title)}
                className="group text-white hover:text-white p-0"
                data-testid={`button-learn-more-${index}`}
              >
                Learn More
                <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
