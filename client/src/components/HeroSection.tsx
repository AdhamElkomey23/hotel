import { Button } from "@/components/ui/button";
import { ChevronDown, Star } from "lucide-react";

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
    <section className="relative h-screen min-h-[700px] flex items-center justify-center overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-105 animate-[scale_20s_ease-in-out_infinite]"
        style={{ backgroundImage: `url(${backgroundImage})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/40 to-black/60" />
      
      <div className="relative z-10 text-center px-6 max-w-6xl mx-auto">
        <div className="mb-8 flex items-center justify-center gap-3">
          <div className="h-px w-12 bg-gradient-to-r from-transparent to-primary/60"></div>
          <div className="flex items-center gap-2">
            <Star className="w-4 h-4 text-primary fill-primary" />
            <p className="text-xs md:text-sm uppercase tracking-[0.3em] text-white/90 font-medium">
              Five-Star Luxury Resort
            </p>
            <Star className="w-4 h-4 text-primary fill-primary" />
          </div>
          <div className="h-px w-12 bg-gradient-to-l from-transparent to-primary/60"></div>
        </div>

        <h1 
          className="font-serif font-light text-7xl md:text-8xl lg:text-9xl tracking-tighter text-white mb-8 drop-shadow-2xl"
          data-testid="hero-title"
        >
          {title}
        </h1>
        
        <div className="h-px w-32 bg-gradient-to-r from-transparent via-primary/80 to-transparent mx-auto mb-8"></div>
        
        <p 
          className="text-xl md:text-2xl lg:text-3xl font-light text-white/95 mb-16 max-w-3xl mx-auto leading-relaxed tracking-wide"
          data-testid="hero-subtitle"
        >
          {subtitle}
        </p>
        
        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
          <Button
            size="lg"
            variant="default"
            onClick={onPrimaryClick}
            className="px-12 py-7 text-base uppercase tracking-widest font-medium shadow-2xl hover:shadow-primary/20 transition-all duration-300"
            data-testid="button-primary-cta"
          >
            {primaryCta}
          </Button>
          <Button
            size="lg"
            variant="outline"
            onClick={onSecondaryClick}
            className="px-12 py-7 text-base uppercase tracking-widest font-medium backdrop-blur-md bg-white/15 hover:bg-white/25 border-white/50 text-white shadow-xl transition-all duration-300"
            data-testid="button-secondary-cta"
          >
            {secondaryCta}
          </Button>
        </div>

        <p className="mt-12 text-sm text-white/70 uppercase tracking-[0.25em]">
          Newport Beach, California
        </p>
      </div>

      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 animate-bounce">
        <ChevronDown className="w-10 h-10 text-white/70" data-testid="icon-scroll-indicator" />
      </div>

      <style>{`
        @keyframes scale {
          0%, 100% { transform: scale(1.05); }
          50% { transform: scale(1.08); }
        }
      `}</style>
    </section>
  );
}
