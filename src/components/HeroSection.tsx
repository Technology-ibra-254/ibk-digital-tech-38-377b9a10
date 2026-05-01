import * as React from 'react';
import { MapPin, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useTypingAnimation } from "@/hooks/useTypingAnimation";
import heroBg from "@/assets/ibk-hero-bg-office.png";
import profileAbout from "@/assets/ibk-profile-about.jpg";

const HeroSection = () => {
  const roles = ['Web Development', 'Mobile Apps', 'Brand Identity', 'Digital Services'];
  const typedRole = useTypingAnimation(roles, 80, 40, 2000);

  return (
    <section id="home" className="relative overflow-hidden bg-tech-navy">

      {/* ===== TEMPLATE-STYLE HERO: image left, content right, NO blue overlay ===== */}
      <div className="relative bg-tech-navy">
        <div className="grid grid-cols-1 lg:grid-cols-2 items-stretch min-h-[480px] md:min-h-[560px]">

          {/* LEFT — Hero image, no overlay */}
          <div className="relative h-64 sm:h-80 lg:h-auto lg:min-h-[560px] hero-zoom-in">
            <img
              src={heroBg}
              alt="iBK Digital Tech Office"
              className="absolute inset-0 w-full h-full object-cover object-center"
            />
          </div>

          {/* RIGHT — Headline + sub + CTA, on solid tech-navy block */}
          <div className="relative bg-tech-navy flex items-center px-6 md:px-10 lg:px-14 py-10 md:py-14">
            <div className="w-full max-w-xl space-y-5">

              {/* Welcome badge */}
              <div className="hero-zoom-in" style={{ animationDelay: '0.1s' }}>
                <span className="inline-block text-tech-yellow text-xs md:text-sm uppercase tracking-[0.25em] font-extrabold font-poppins border-2 border-tech-yellow/40 px-4 py-1.5">
                  Welcome to iBK Digital Tech
                </span>
              </div>

              {/* Headline (template-style: short, bold, uppercase first line) */}
              <div className="hero-zoom-in" style={{ animationDelay: '0.25s' }}>
                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-[1.05] tracking-tight font-poppins uppercase">
                  Your Vision,
                  <span className="block text-tech-yellow normal-case mt-1">Our Expertise.</span>
                </h1>
              </div>

              {/* Sub-tagline */}
              <p className="text-white/80 text-base md:text-lg font-semibold font-nunito hero-zoom-in" style={{ animationDelay: '0.4s' }}>
                Transform your business and achieve <span className="text-tech-blue font-extrabold">10x growth</span> with our expert digital solutions.
              </p>

              {/* Typed role line */}
              <div className="hero-zoom-in flex items-center gap-3" style={{ animationDelay: '0.5s' }}>
                <span className="text-white/40 text-xs uppercase tracking-wider font-bold">Specializing in</span>
                <span className="text-tech-blue text-base md:text-lg font-bold">
                  {typedRole}
                  <span className="text-tech-yellow ml-0.5 animate-pulse">|</span>
                </span>
              </div>

              {/* Primary CTA — bold solid template-style button */}
              <div className="hero-zoom-in pt-2" style={{ animationDelay: '0.6s' }}>
                <Link
                  to="/booking"
                  className="inline-flex items-center justify-center gap-2 bg-tech-red hover:bg-tech-red/90 text-white px-8 py-4 font-bold font-poppins uppercase tracking-wider text-sm transition-colors w-full sm:w-auto"
                >
                  Book a Service
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>

              {/* Location */}
              <div className="flex items-center gap-2 text-white/50 hero-zoom-in pt-1" style={{ animationDelay: '0.7s' }}>
                <MapPin className="w-4 h-4 text-tech-yellow" fill="currentColor" />
                <span className="text-xs font-semibold">Coast, Kenya • Serving Clients Worldwide</span>
              </div>

            </div>
          </div>
        </div>
      </div>

      {/* ===== Divider ===== */}
      <div className="relative z-10 py-8">
        <div className="container mx-auto px-6 md:px-8 lg:px-16">
          <div className="flex items-center gap-4">
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-tech-yellow/40 to-transparent" />
            <div className="flex gap-1.5">
              <span className="w-2 h-2 rounded-full bg-tech-yellow/60" />
              <span className="w-2 h-2 rounded-full bg-tech-blue/60" />
              <span className="w-2 h-2 rounded-full bg-tech-yellow/60" />
            </div>
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-tech-yellow/40 to-transparent" />
          </div>
        </div>
      </div>

      {/* ===== ABOUT ME / FOUNDER SECTION ===== */}
      <div className="container mx-auto px-6 md:px-8 lg:px-16 relative z-10 pb-16 md:pb-20">
        <div className="w-full grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">

          {/* Left - Profile Image */}
          <div className="relative hero-zoom-in" style={{ animationDelay: '0.2s' }}>
            <div className="relative max-w-md mx-auto lg:mx-0">
              <div className="relative overflow-hidden border border-white/10">
                <img
                  src={profileAbout}
                  alt="K. Ibrahim - Founder of iBK Digital Tech"
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>
          </div>

          {/* Right - About Text */}
          <div className="space-y-5 text-left hero-zoom-in" style={{ animationDelay: '0.4s' }}>
            <div>
              <span className="text-tech-yellow text-sm uppercase tracking-widest font-bold mb-2 block font-nunito">Meet the Founder</span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white font-poppins leading-tight">
                I'm <span className="text-tech-yellow font-extrabold">K. Ibrahim</span>
              </h2>
            </div>

            <p className="text-white/70 text-base md:text-lg leading-relaxed font-nunito font-medium">
              I'm a versatile <strong className="text-white">Full-stack Software Engineer</strong> specializing in high-performance
              web and mobile ecosystems. I bridge the gap between robust back-end architecture
              and intuitive <strong className="text-white">Human-Computer Interaction (HCI)</strong> to build scalable, reliable digital
              solutions that drive business transformation.
            </p>

          </div>

        </div>
      </div>
    </section>
  );
};

export default HeroSection;
