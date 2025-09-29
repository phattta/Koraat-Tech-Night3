import { Button } from "@/components/ui/button";
import { Mail, MapPin, Calendar, Twitter, Facebook, Instagram, Github } from "lucide-react";

export const Footer = () => {

  return (
    <footer className="bg-card/50 backdrop-blur-sm border-t border-primary/20 py-16">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Event Info */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold">
              <span className="text-foreground">KORAT</span>
              <span className="text-gradient-orange"> TECH NIGHT</span>
            </h3>
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-muted-foreground">
                <Calendar className="h-4 w-4" />
                <span>30 August 2025, 17:00-20:30</span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <MapPin className="h-4 w-4" />
                <span>Yujou izakaya, Nakhonratchasima</span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <Mail className="h-4 w-4" />
                <span>info@korattechnight.com</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Quick Links</h4>
            <div className="space-y-2">
              <a href="#about" className="block text-muted-foreground hover:text-primary transition-colors">
                About the Event
              </a>
              <a href="#speakers" className="block text-muted-foreground hover:text-primary transition-colors">
                Call for Speakers
              </a>
              <a href="#volunteers" className="block text-muted-foreground hover:text-primary transition-colors">
                Join as Volunteer
              </a>
              <a href="#sponsors" className="block text-muted-foreground hover:text-primary transition-colors">
                Become a Sponsor
              </a>
            </div>
          </div>

          {/* Newsletter & Social */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Stay Connected</h4>
            <p className="text-muted-foreground">
              Get updates about Korat Tech Night and future tech events.
            </p>
            <div className="flex flex-col sm:flex-row gap-2">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-3 py-2 bg-background border border-primary/20 rounded-md focus:outline-none focus:ring-2 focus:ring-primary/40"
              />
              <Button variant="tech" size="sm">
                Subscribe
              </Button>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="pt-8 border-t border-primary/20 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-muted-foreground text-sm">
            © 2025 Korat Tech Night. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm">
            <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};