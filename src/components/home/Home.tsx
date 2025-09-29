import { Button } from "@/components/ui/button";
import { Calendar, Clock, MapPin, QrCode } from "lucide-react";

export const Home = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-4 py-20">
      <div className="container mx-auto text-center space-y-8 z-10">
        {/* Main Title */}
        <div className="space-y-4">
          <h1 className="text-6xl md:text-8xl font-bold">
            <span className="text-foreground">KORAT</span>
            <br />
            <span className="text-foreground">TECH </span>
            <span className="text-gradient-orange">NIGHT</span>
          </h1>
          
          <p className="text-lg md:text-xl max-w-4xl mx-auto text-muted-foreground leading-relaxed">
            A GATHERING TO INSPIRE TECHNOLOGY AND CONNECT THE TECH COMMUNITY IN KORAT.
            <br />
            JOIN DEVELOPERS, CREATIVES, AND BUSINESS INNOVATORS TO EXCHANGE IDEAS AND SHAPE
            <br />
            KORAT'S FUTURE AS A REGIONAL TECH HUB.
          </p>
        </div>

        {/* Event Details */}
        <div className="bg-card/50 backdrop-blur-sm border border-primary/20 rounded-lg p-8 max-w-4xl mx-auto">
          <div className="text-5xl md:text-7xl font-bold text-foreground mb-6">
            30 AUGUST 2025
          </div>
          
          <div className="flex flex-col md:flex-row items-center justify-center gap-6 text-lg md:text-xl">
            <div className="flex items-center gap-2">
              <Calendar className="h-6 w-6 text-primary" />
              <span>SAT</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="h-6 w-6 text-primary" />
              <span>17.00-20.30</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="h-6 w-6 text-primary" />
              <span>Yujou izakaya, Nakhonratchasima</span>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button variant="register" size="lg" className="text-xl px-12 py-6">
            REGISTER NOW
          </Button>
          <Button variant="outline" size="lg" className="text-xl px-12 py-6">
            <QrCode className="h-6 w-6 mr-2" />
            QR CODE
          </Button>
        </div>

        {/* Sponsors */}
        <div className="pt-12">
          <p className="text-lg text-muted-foreground mb-4">SPONSORED BY</p>
          <div className="flex items-center justify-center gap-8">
            <div className="bg-destructive text-destructive-foreground rounded-full w-12 h-12 flex items-center justify-center font-bold text-xl">
              N
            </div>
            <span className="text-2xl font-bold">NEXTZY</span>
          </div>
        </div>
      </div>
    </section>
  );
};