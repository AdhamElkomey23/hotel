import { Facebook, Instagram, Twitter, Linkedin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useState } from "react";

export default function Footer() {
  const [email, setEmail] = useState("");

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Newsletter signup:", email);
    setEmail("");
  };

  return (
    <footer className="bg-card border-t border-card-border">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div>
            <h3 className="font-serif text-3xl font-normal mb-6 text-card-foreground">
              Elysian Heights
            </h3>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Where luxury meets tranquility. Experience unparalleled elegance in our five-star coastal paradise.
            </p>
            <div className="flex gap-3">
              <Button 
                size="icon" 
                variant="ghost"
                className="hover-elevate"
                data-testid="button-social-facebook"
              >
                <Facebook className="w-5 h-5" />
              </Button>
              <Button 
                size="icon" 
                variant="ghost"
                className="hover-elevate"
                data-testid="button-social-instagram"
              >
                <Instagram className="w-5 h-5" />
              </Button>
              <Button 
                size="icon" 
                variant="ghost"
                className="hover-elevate"
                data-testid="button-social-twitter"
              >
                <Twitter className="w-5 h-5" />
              </Button>
              <Button 
                size="icon" 
                variant="ghost"
                className="hover-elevate"
                data-testid="button-social-linkedin"
              >
                <Linkedin className="w-5 h-5" />
              </Button>
            </div>
          </div>

          <div>
            <h4 className="font-serif text-xl font-normal mb-6 text-card-foreground">Quick Links</h4>
            <ul className="space-y-3">
              <li>
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                  Accommodations
                </a>
              </li>
              <li>
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                  Amenities
                </a>
              </li>
              <li>
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                  Experiences
                </a>
              </li>
              <li>
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                  Gallery
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-xl font-normal mb-6 text-card-foreground">Contact</h4>
            <ul className="space-y-3 text-muted-foreground">
              <li>1 Coastal Paradise Drive</li>
              <li>Newport Beach, CA 92660</li>
              <li>United States</li>
              <li className="pt-3">+1 (800) 555-LUXE</li>
              <li>reservations@elysianheights.com</li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-xl font-normal mb-6 text-card-foreground">Newsletter</h4>
            <p className="text-muted-foreground mb-4">
              Subscribe for exclusive offers and updates
            </p>
            <form onSubmit={handleNewsletterSubmit} className="space-y-3">
              <Input
                type="email"
                placeholder="Your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="border-b border-t-0 border-x-0 rounded-none px-0 focus-visible:ring-0 focus-visible:border-primary"
                data-testid="input-newsletter-email"
              />
              <Button 
                type="submit" 
                variant="default" 
                className="w-full"
                data-testid="button-newsletter-submit"
              >
                Subscribe
              </Button>
            </form>
          </div>
        </div>

        <div className="pt-8 border-t border-card-border">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-muted-foreground">
              © 2025 Elysian Heights. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm">
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                Terms of Service
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                Accessibility
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
