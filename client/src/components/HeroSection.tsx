import { Button } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";

interface HeroSectionProps {
  backgroundImage: string;
  title: string;
  subtitle: string;
  primaryCta: string;
  secondaryCta: string;
  onPrimaryClick?: () => void;
  onSecondaryClick?: () => void;
}

export default function HeroSection({
  backgroundImage,
  title,
  subtitle,
  primaryCta,
  secondaryCta,
  onPrimaryClick,
  onSecondaryClick,
}: HeroSectionProps) {
  return (
    <section className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${backgroundImage})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/50" />
      
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        <h1 
          className="font-serif font-light text-6xl md:text-7xl lg:text-8xl tracking-tight text-white mb-6"
          data-testid="hero-title"
        >
          {title}
        </h1>
        <p 
          className="text-lg md:text-xl font-light text-white/90 mb-12 max-w-2xl mx-auto leading-relaxed"
          data-testid="hero-subtitle"
        >
          {subtitle}
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button
            size="lg"
            variant="default"
            onClick={onPrimaryClick}
            className="px-8 py-6 text-base"
            data-testid="button-primary-cta"
          >
            {primaryCta}
          </Button>
          <Button
            size="lg"
            variant="outline"
            onClick={onSecondaryClick}
            className="px-8 py-6 text-base backdrop-blur-md bg-white/20 hover:bg-white/30 border-white/40 text-white"
            data-testid="button-secondary-cta"
          >
            {secondaryCta}
          </Button>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <ChevronDown className="w-8 h-8 text-white/60" data-testid="icon-scroll-indicator" />
      </div>
    </section>
  );
}
