import { useEffect } from "react";
import { Laptop, Code2, Brush, BarChart3, Cpu, FileText, Wrench, Award, CalendarDays, Briefcase, ExternalLink, Phone } from "lucide-react";
import Navigation from "@/components/Navigation";
import SubpageFooter from "@/components/SubpageFooter";
import { Button } from "@/components/ui/button";

const SITE = "https://enroll.ibkdigitaltech.com";
const WHATSAPP = `https://wa.me/254757033657?text=${encodeURIComponent("Hi! I'd like to register for computer training.")}`;

const programs = [
  { icon: Laptop, title: "Basic & Advanced Computer Skills" },
  { icon: Code2, title: "Software Engineering & Coding (Python, Web Dev)" },
  { icon: Brush, title: "Graphic Design & Video Editing" },
  { icon: BarChart3, title: "Data Analytics & IT Support" },
  { icon: Cpu, title: "AI & Artificial Intelligence Tools" },
  { icon: FileText, title: "Microsoft Office Suite & Digital Literacy" },
];

const benefits = [
  { icon: Wrench, title: "100% Hands-On Practical Training" },
  { icon: Award, title: "Certified Experienced Instructors" },
  { icon: CalendarDays, title: "Flexible Weekday & Weekend Batches" },
  { icon: Briefcase, title: "Job Placement & Internship Assistance" },
];

const actions = (
  <div className="flex flex-wrap gap-3">
    <Button size="lg" asChild>
      <a href={WHATSAPP} target="_blank" rel="noopener noreferrer">Register today</a>
    </Button>
    <Button size="lg" variant="outline" asChild>
      <a href={SITE} target="_blank" rel="noopener noreferrer">
        Enroll online <ExternalLink className="ml-2 h-4 w-4" />
      </a>
    </Button>
  </div>
);

const Training = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = "Computer Training Hub | iBK Digital Tech";
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <section className="win-blue pt-[8.75rem] md:pt-[6.25rem]">
        <div className="container mx-auto grid items-center gap-10 px-4 py-10 md:py-16 lg:grid-cols-2">
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-wider">Computer Training Hub</p>
            <h1 className="mb-4 font-semibold text-white">Empower your future with in-demand tech skills</h1>
            <p className="mb-6 text-lg">Admissions are open for new batches. Limited seats available, with a certificate upon completion.</p>
            {actions}
          </div>
          <a href={SITE} target="_blank" rel="noopener noreferrer" className="block overflow-hidden rounded-lg bg-white shadow-[0_24px_60px_rgba(0,0,0,0.35)]">
            <img src="/lovable-uploads/training-class.jpg" alt="Students learning on computers in the training room" className="w-full" />
          </a>
        </div>
      </section>

      <section className="tone tone-pink py-14 md:py-20" data-word="Learn">
        <div className="container mx-auto px-4">
          <p className="section-tab">Courses</p>
          <h2 className="mb-8 text-3xl font-semibold text-foreground">Our programs</h2>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {programs.map(({ icon: Icon, title }) => (
              <li key={title} className="rounded-2xl border border-border bg-card p-5 shadow-sm">
                <span className="mb-3 block text-primary">
                  <Icon className="h-8 w-8" />
                </span>
                <p className="font-semibold text-foreground">{title}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-y border-border bg-band py-14 md:py-16">
        <div className="container mx-auto px-4">
          <h2 className="mb-8 text-3xl font-semibold text-foreground">Why train with us</h2>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {benefits.map(({ icon: Icon, title }) => (
              <li key={title} className="flex items-center gap-3 rounded-2xl border border-border bg-card p-4">
                <Icon className="h-6 w-6 shrink-0 text-primary" />
                <span className="text-sm font-semibold text-foreground">{title}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-14 md:py-20">
        <a href={SITE} target="_blank" rel="noopener noreferrer" className="mx-auto block max-w-xl px-4">
          <img src="/lovable-uploads/training-poster.jpg" alt="Digital Tech Computer Training Hub poster. Opens enroll.ibkdigitaltech.com" className="w-full rounded-lg border border-border shadow-md" loading="lazy" />
        </a>
      </section>

      <section className="win-blue py-14">
        <div className="container mx-auto max-w-3xl px-4">
          <h2 className="mb-3 text-3xl font-semibold text-white">Enroll now</h2>
          <p className="mb-6 flex items-center gap-2"><Phone className="h-4 w-4" /> Call or WhatsApp +254 757 033657</p>
          {actions}
        </div>
      </section>

      <SubpageFooter />
    </div>
  );
};

export default Training;
