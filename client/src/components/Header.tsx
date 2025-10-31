import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X, Phone } from "lucide-react";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
    setIsMobileMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-background/95 backdrop-blur-md border-b border-border shadow-sm"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="font-serif text-2xl md:text-3xl font-normal tracking-tight hover:opacity-80 transition-opacity"
            style={{ color: isScrolled ? 'var(--foreground)' : 'white' }}
            data-testid="button-logo"
          >
            Elysian Heights
          </button>

          <nav className="hidden lg:flex items-center gap-8">
            <button
              onClick={() => scrollToSection('amenities')}
              className={`text-sm uppercase tracking-widest font-medium transition-colors ${
                isScrolled
                  ? "text-foreground hover:text-primary"
                  : "text-white/90 hover:text-white"
              }`}
              data-testid="link-amenities"
            >
              Amenities
            </button>
            <button
              onClick={() => scrollToSection('suites')}
              className={`text-sm uppercase tracking-widest font-medium transition-colors ${
                isScrolled
                  ? "text-foreground hover:text-primary"
                  : "text-white/90 hover:text-white"
              }`}
              data-testid="link-suites"
            >
              Suites
            </button>
            <button
              onClick={() => scrollToSection('experiences')}
              className={`text-sm uppercase tracking-widest font-medium transition-colors ${
                isScrolled
                  ? "text-foreground hover:text-primary"
                  : "text-white/90 hover:text-white"
              }`}
              data-testid="link-experiences"
            >
              Experiences
            </button>
            <button
              onClick={() => scrollToSection('testimonials')}
              className={`text-sm uppercase tracking-widest font-medium transition-colors ${
                isScrolled
                  ? "text-foreground hover:text-primary"
                  : "text-white/90 hover:text-white"
              }`}
              data-testid="link-testimonials"
            >
              Reviews
            </button>

            <div className="flex items-center gap-3 ml-4">
              <Button
                variant="ghost"
                size="sm"
                className={`gap-2 ${
                  isScrolled
                    ? ""
                    : "text-white hover:text-white hover:bg-white/10"
                }`}
                data-testid="button-contact"
              >
                <Phone className="w-4 h-4" />
                <span className="hidden xl:inline">+1 (800) 555-LUXE</span>
              </Button>
              <Button
                onClick={() => scrollToSection('reservation')}
                variant={isScrolled ? "default" : "outline"}
                className={
                  isScrolled
                    ? ""
                    : "border-white/40 text-white hover:bg-white/20 hover:text-white"
                }
                data-testid="button-reserve"
              >
                Reserve Now
              </Button>
            </div>
          </nav>

          <Button
            size="icon"
            variant="ghost"
            className={`lg:hidden ${isScrolled ? "" : "text-white hover:text-white hover:bg-white/10"}`}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            data-testid="button-mobile-menu"
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </Button>
        </div>

        {isMobileMenuOpen && (
          <nav className="lg:hidden mt-6 pb-6 border-t border-white/20 pt-6">
            <div className="flex flex-col gap-4">
              <button
                onClick={() => scrollToSection('amenities')}
                className="text-left text-sm uppercase tracking-widest font-medium text-foreground hover:text-primary transition-colors"
              >
                Amenities
              </button>
              <button
                onClick={() => scrollToSection('suites')}
                className="text-left text-sm uppercase tracking-widest font-medium text-foreground hover:text-primary transition-colors"
              >
                Suites
              </button>
              <button
                onClick={() => scrollToSection('experiences')}
                className="text-left text-sm uppercase tracking-widest font-medium text-foreground hover:text-primary transition-colors"
              >
                Experiences
              </button>
              <button
                onClick={() => scrollToSection('testimonials')}
                className="text-left text-sm uppercase tracking-widest font-medium text-foreground hover:text-primary transition-colors"
              >
                Reviews
              </button>
              <Button
                onClick={() => scrollToSection('reservation')}
                variant="default"
                className="w-full mt-2"
              >
                Reserve Now
              </Button>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
