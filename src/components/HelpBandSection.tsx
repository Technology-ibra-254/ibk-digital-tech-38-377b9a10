import { Phone, Mail, HelpCircle, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

/**
 * HelpBandSection — mirrors the reference site's structure:
 *  1. A solid colored "Do You Need Help?" contact band (we use tech-blue)
 *  2. A solid colored "Not sure?" FAQ teaser band (we use tech-red)
 *
 * Sharp corners, solid colors, no glassmorphism — per project memory.
 */
const HelpBandSection = () => {
  return (
    <div className="w-full">
      {/* ===== Do You Need Help? — tech-blue band ===== */}
      <section className="bg-tech-blue py-16 md:py-20">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-extrabold text-white font-poppins mb-6">
            Do You Need Help?
          </h2>

          <a
            href="tel:+254758315788"
            className="flex items-center justify-center gap-3 text-white text-lg md:text-xl font-bold font-nunito mb-3 hover:text-tech-yellow transition-colors"
          >
            <span>Call me</span>
            <Phone className="h-5 w-5 text-tech-yellow" fill="currentColor" />
            <span>+254 758 315 788</span>
          </a>

          <a
            href="mailto:info@ibkdigitaltech.com"
            className="flex flex-col md:flex-row items-center justify-center gap-2 md:gap-3 text-white/90 font-nunito hover:text-tech-yellow transition-colors"
          >
            <span className="flex items-center gap-2 text-base md:text-lg font-semibold">
              Write to me
              <Mail className="h-5 w-5 text-tech-yellow" />
            </span>
            <span className="text-base md:text-lg">info@ibkdigitaltech.com</span>
          </a>
        </div>
      </section>

      {/* ===== Not sure? FAQ teaser — tech-red band ===== */}
      <section className="bg-tech-red py-16 md:py-20">
        <div className="container mx-auto px-6 text-center">
          <div className="inline-flex items-center justify-center w-14 h-14 bg-white/15 mb-5">
            <HelpCircle className="h-7 w-7 text-white" />
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-white font-poppins mb-3">
            Not sure where to start?
          </h2>
          <p className="text-white/90 text-base md:text-lg font-nunito mb-7 max-w-xl mx-auto">
            Most common questions about our services, pricing, and process — answered.
          </p>
          <Link
            to="/faq"
            className="inline-flex items-center gap-2 bg-white text-tech-red px-8 py-3.5 font-bold font-poppins uppercase tracking-wider text-sm hover:bg-tech-yellow hover:text-tech-navy transition-colors"
          >
            Read FAQs
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default HelpBandSection;
