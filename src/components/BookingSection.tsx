import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { MessageCircle, Mail, Calendar, Zap } from "lucide-react";

const BookingSection = () => {
  const scrollToBooking = () => {
    const bookingSection = document.getElementById('booking');
    if (bookingSection) {
      bookingSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="booking" className="py-20 bg-gradient-to-b from-background to-tech-navy/20">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
            Ready to Start Your Project?
          </h2>
          <p className="text-foreground/70 text-lg mb-8">
            Let's discuss your needs and turn your ideas into reality. Choose your preferred way to connect with me.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* WhatsApp Booking */}
          <Card className="relative overflow-hidden border-border/30 bg-card/50 hover:shadow-elevated hover:scale-[1.02] transition-all duration-500">
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-green-500/10 to-transparent rounded-full -translate-y-16 translate-x-16"></div>
            <CardHeader className="relative">
              <div className="flex items-center space-x-3 mb-4">
                <div className="p-3 rounded-lg bg-green-500/10">
                  <MessageCircle className="h-6 w-6 text-green-500" />
                </div>
                <div>
                  <CardTitle className="text-xl text-foreground">WhatsApp Booking</CardTitle>
                  <CardDescription>Quick and instant communication</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center space-x-2 text-sm text-foreground/70">
                <Zap className="h-4 w-4" />
                <span>Instant responses</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-foreground/70">
                <Calendar className="h-4 w-4" />
                <span>Real-time scheduling</span>
              </div>
              <p className="text-foreground/60 text-sm">
                Get immediate assistance and quick project consultations through WhatsApp.
              </p>
              <a
                href="https://wa.me/254757033657?text=Hi%20IBK%20Digital%20Tech,%20I%20would%20like%20to%20book%20your%20services.%20Please%20let%20me%20know%20your%20availability."
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full"
              >
                <Button className="w-full bg-green-500 hover:bg-green-600 text-white rounded-full py-3">
                  <MessageCircle className="h-4 w-4 mr-2" />
                  Book via WhatsApp
                </Button>
              </a>
            </CardContent>
          </Card>

          {/* Email Booking */}
          <Card className="relative overflow-hidden border-border/30 bg-card/50 hover:shadow-elevated hover:scale-[1.02] transition-all duration-500">
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-tech-accent/10 to-transparent rounded-full -translate-y-16 translate-x-16"></div>
            <CardHeader className="relative">
              <div className="flex items-center space-x-3 mb-4">
                <div className="p-3 rounded-lg bg-tech-accent/10">
                  <Mail className="h-6 w-6 text-tech-accent" />
                </div>
                <div>
                  <CardTitle className="text-xl text-foreground">Email Booking</CardTitle>
                  <CardDescription>Detailed project discussions</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center space-x-2 text-sm text-foreground/70">
                <Mail className="h-4 w-4" />
                <span>Detailed proposals</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-foreground/70">
                <Calendar className="h-4 w-4" />
                <span>Professional documentation</span>
              </div>
              <p className="text-foreground/60 text-sm">
                Send detailed project requirements and receive comprehensive proposals via email.
              </p>
              <a
                href="mailto:ibrahktech@gmail.com?subject=Service%20Booking%20-%20IBK%20Digital%20Tech&body=Hello%20IBK%20Digital%20Tech,%0A%0AI%20would%20like%20to%20inquire%20about%20your%20services.%20Please%20find%20our%20project%20details%20below:%0A%0AProject%20Type:%20%0ATimeline:%20%0ABudget:%20%0AAdditional%20Details:%20%0A%0AThank%20you%20for%20your%20time.%0A%0ABest%20regards"
                className="block w-full"
              >
                <Button 
                  variant="outline" 
                  className="w-full border-tech-accent/20 text-foreground hover:bg-tech-accent/10 rounded-full py-3"
                >
                  <Mail className="h-4 w-4 mr-2" />
                  Book via Email
                </Button>
              </a>
            </CardContent>
          </Card>
        </div>

        {/* Contact Info */}
        <div className="text-center mt-12">
          <p className="text-foreground/60 text-sm">
            Available 24/7 | 
            <span className="text-tech-accent font-medium"> +254757033657</span>
          </p>
        </div>
      </div>
    </section>
  );
};

export default BookingSection;