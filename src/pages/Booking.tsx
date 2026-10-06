import BookingForm from "@/components/BookingForm";
import Navigation from "@/components/Navigation";
import SubpageFooter from "@/components/SubpageFooter";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import bookingHeroAsset from "@/assets/founder-booking-desk.jpg.asset.json";

const Booking = () => (
  <div className="min-h-screen bg-background text-foreground">
    <Navigation />
    <main className="pt-[10rem] md:pt-[7.5rem]">
      <section className="border-b border-border bg-band">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 md:px-8 md:py-16 lg:grid-cols-2">
          <div>
            <p className="mb-4 text-sm font-semibold text-primary">Book a Service</p>
            <h1 className="mb-5 text-3xl md:text-4xl">Let&apos;s build something remarkable together.</h1>
            <p className="mb-7 max-w-xl text-lg leading-relaxed text-muted-foreground">Tell us about your project and we&apos;ll personally respond in under 10 minutes during working hours — 24/7 from Coast, Kenya, delivered worldwide.</p>
            <div className="mb-8 flex flex-wrap gap-3">
              <Button asChild className="rounded-sm"><a href="#booking">Start a Project <ArrowRight /></a></Button>
              <Button asChild variant="outline" className="rounded-sm"><a href="https://wa.me/254757033657" target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a></Button>
            </div>
            <ul className="grid gap-3 text-sm sm:grid-cols-2">
              {["Response under 10 minutes", "Pricing in KES & USD", "Free quote & consultation", "End-to-end build & deploy"].map((item) => (
                <li key={item} className="flex items-center gap-2 text-muted-foreground"><CheckCircle2 className="h-4 w-4 shrink-0 text-primary" />{item}</li>
              ))}
            </ul>
          </div>
          <img src={bookingHeroAsset.url} alt="iBK Digital Tech — book a project" className="aspect-[4/3] w-full rounded-lg bg-card object-contain" />
        </div>
      </section>
      <BookingForm />
    </main>
    <SubpageFooter />
  </div>
);

export default Booking;
