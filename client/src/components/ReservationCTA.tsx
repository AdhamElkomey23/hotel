import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { MapPin, Phone, Mail } from "lucide-react";

interface ReservationCTAProps {
  onSubmit?: (data: {
    name: string;
    email: string;
    checkIn: string;
    checkOut: string;
    guests: string;
    requests: string;
  }) => void;
}

export default function ReservationCTA({ onSubmit }: ReservationCTAProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    checkIn: "",
    checkOut: "",
    guests: "",
    requests: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit?.(formData);
    console.log("Reservation request:", formData);
  };

  return (
    <section className="py-24 md:py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 
            className="font-serif font-light text-4xl md:text-5xl lg:text-6xl tracking-tight text-foreground mb-4"
            data-testid="reservation-title"
          >
            Reserve Your Experience
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
            Begin your journey to unparalleled luxury
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <Card className="p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <Label htmlFor="name" className="text-sm uppercase tracking-widest mb-2 block">
                  Full Name
                </Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="John Doe"
                  className="border-b border-t-0 border-x-0 rounded-none px-0 focus-visible:ring-0 focus-visible:border-primary"
                  data-testid="input-name"
                />
              </div>

              <div>
                <Label htmlFor="email" className="text-sm uppercase tracking-widest mb-2 block">
                  Email Address
                </Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="john@example.com"
                  className="border-b border-t-0 border-x-0 rounded-none px-0 focus-visible:ring-0 focus-visible:border-primary"
                  data-testid="input-email"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="checkIn" className="text-sm uppercase tracking-widest mb-2 block">
                    Check-In
                  </Label>
                  <Input
                    id="checkIn"
                    type="date"
                    value={formData.checkIn}
                    onChange={(e) => setFormData({ ...formData, checkIn: e.target.value })}
                    className="border-b border-t-0 border-x-0 rounded-none px-0 focus-visible:ring-0 focus-visible:border-primary"
                    data-testid="input-checkin"
                  />
                </div>
                <div>
                  <Label htmlFor="checkOut" className="text-sm uppercase tracking-widest mb-2 block">
                    Check-Out
                  </Label>
                  <Input
                    id="checkOut"
                    type="date"
                    value={formData.checkOut}
                    onChange={(e) => setFormData({ ...formData, checkOut: e.target.value })}
                    className="border-b border-t-0 border-x-0 rounded-none px-0 focus-visible:ring-0 focus-visible:border-primary"
                    data-testid="input-checkout"
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="guests" className="text-sm uppercase tracking-widest mb-2 block">
                  Number of Guests
                </Label>
                <Input
                  id="guests"
                  type="number"
                  min="1"
                  value={formData.guests}
                  onChange={(e) => setFormData({ ...formData, guests: e.target.value })}
                  placeholder="2"
                  className="border-b border-t-0 border-x-0 rounded-none px-0 focus-visible:ring-0 focus-visible:border-primary"
                  data-testid="input-guests"
                />
              </div>

              <div>
                <Label htmlFor="requests" className="text-sm uppercase tracking-widest mb-2 block">
                  Special Requests
                </Label>
                <Textarea
                  id="requests"
                  value={formData.requests}
                  onChange={(e) => setFormData({ ...formData, requests: e.target.value })}
                  placeholder="Let us know how we can make your stay exceptional..."
                  className="resize-none border text-base focus-visible:ring-0 min-h-[120px]"
                  data-testid="input-requests"
                />
              </div>

              <Button 
                type="submit" 
                size="lg" 
                className="w-full"
                data-testid="button-submit-reservation"
              >
                Request Reservation
              </Button>
            </form>
          </Card>

          <div className="space-y-8">
            <Card className="p-8">
              <h3 className="font-serif text-3xl font-normal mb-6">Visit Us</h3>
              <div className="space-y-6">
                <div className="flex gap-4">
                  <MapPin className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-medium mb-1">Location</p>
                    <p className="text-muted-foreground">
                      1 Coastal Paradise Drive<br />
                      Newport Beach, CA 92660<br />
                      United States
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <Phone className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-medium mb-1">Reservations</p>
                    <p className="text-muted-foreground">+1 (800) 555-LUXE</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <Mail className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-medium mb-1">Email</p>
                    <p className="text-muted-foreground">reservations@elysianheights.com</p>
                  </div>
                </div>
              </div>
            </Card>

            <Card className="p-8 bg-card-foreground/5">
              <div className="aspect-video bg-muted rounded-md flex items-center justify-center">
                <MapPin className="w-12 h-12 text-muted-foreground" />
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
