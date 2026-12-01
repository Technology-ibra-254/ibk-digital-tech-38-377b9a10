import Navigation from "@/components/Navigation";
import CategoryTabs from "@/components/CategoryTabs";
import SubpageFooter from "@/components/SubpageFooter";
import { Button } from "@/components/ui/button";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { ArrowUpRight, CalendarDays, Clock3, Mail, MapPin, MessageCircle } from "lucide-react";

const Contact = () => {
  useScrollReveal();

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      <div className="pt-[10rem] md:pt-[7.5rem] pb-3">
        <CategoryTabs />
      </div>
      <main id="contact" className="scroll-zoom-in">
        <section className="container mx-auto px-4 py-10 md:py-16">
          <div className="max-w-6xl mx-auto">
            <p className="scroll-reveal-up text-sm font-bold uppercase tracking-wider text-primary mb-3">Contact iBK Digital Tech</p>
            <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
              <div className="scroll-reveal-up max-w-2xl">
                <h1 className="text-3xl md:text-5xl font-bold leading-tight text-foreground">
                  Let’s talk about your next digital project.
                </h1>
                <p className="mt-5 text-base md:text-lg leading-relaxed text-muted-foreground">
                  Tell us what you’re planning. We’ll help you find the right digital solution and get your project moving.
                </p>
                <div className="mt-7 flex flex-col sm:flex-row gap-3">
                  <Button asChild size="lg" className="w-full sm:w-auto">
                    <a href="https://wa.me/254757033657" target="_blank" rel="noopener noreferrer">
                      <MessageCircle className="h-4 w-4 mr-2" /> Message on WhatsApp
                      <ArrowUpRight className="h-4 w-4 ml-2" />
                    </a>
                  </Button>
                  <Button asChild variant="outline" size="lg" className="w-full sm:w-auto">
                    <a href="mailto:ibrahktech@gmail.com">
                      <Mail className="h-4 w-4 mr-2" /> Send an email
                    </a>
                  </Button>
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
                <div className="scroll-reveal-card border border-border bg-muted/40 p-5">
                  <div className="flex items-center gap-3">
                    <MessageCircle className="h-5 w-5 shrink-0 text-primary" />
                    <div className="min-w-0">
                      <h2 className="font-semibold">WhatsApp</h2>
                      <a className="text-sm text-muted-foreground hover:text-primary break-words" href="https://wa.me/254757033657" target="_blank" rel="noopener noreferrer">
                        +254 757 033 657
                      </a>
                    </div>
                  </div>
                </div>
                <div className="scroll-reveal-card border border-border bg-muted/40 p-5">
                  <div className="flex items-center gap-3">
                    <Mail className="h-5 w-5 shrink-0 text-primary" />
                    <div className="min-w-0">
                      <h2 className="font-semibold">Email</h2>
                      <a className="text-sm text-muted-foreground hover:text-primary break-words" href="mailto:ibrahktech@gmail.com">
                        ibrahktech@gmail.com
                      </a>
                    </div>
                  </div>
                </div>
                <div className="scroll-reveal-card border border-border bg-muted/40 p-5 sm:col-span-2 lg:col-span-1">
                  <div className="flex items-center gap-3">
                    <MapPin className="h-5 w-5 shrink-0 text-primary" />
                    <div>
                      <h2 className="font-semibold">Coast, Kenya</h2>
                      <p className="text-sm text-muted-foreground">Working with clients worldwide</p>
                    </div>
                  </div>
                  <div className="mt-4 flex items-center gap-3 border-t border-border pt-4">
                    <Clock3 className="h-5 w-5 shrink-0 text-primary" />
                    <p className="text-sm text-muted-foreground">24/7 tech support · under 10 minute response</p>
                  </div>
                </div>
                <Button asChild variant="link" className="justify-start px-0 text-primary">
                  <a href="/booking">
                    <CalendarDays className="h-4 w-4 mr-2" /> Book a service
                    <ArrowUpRight className="h-4 w-4 ml-2" />
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>
      <SubpageFooter />
    </div>
  );
};

export default Contact;
