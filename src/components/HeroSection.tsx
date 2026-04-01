import * as React from 'react';
import { useNavigate } from "react-router-dom";
import { MapPin, ArrowRight, Code, Lightbulb, Users } from "lucide-react";
import { useTypingAnimation } from "@/hooks/useTypingAnimation";
import { useCountingAnimation } from "@/hooks/useCountingAnimation";
import heroNew1 from "@/assets/ibk-hero-new-1.jpg";
import profileAbout from "@/assets/ibk-profile-about.png";

const HeroSection = () => {
  const navigate = useNavigate();

  const roles = ['Web Development', 'Mobile Apps', 'Brand Identity', 'Digital Services'];
  const typedRole = useTypingAnimation(roles, 80, 40, 2000);

  const yearsCount = useCountingAnimation(5, 2000);
  const projectsCount = useCountingAnimation(50, 2000);
  const satisfactionCount = useCountingAnimation(100, 2000);

  return (
    <section id="home" className="relative overflow-hidden bg-tech-navy">
      <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,193,7,0.04)_0%,transparent_40%,rgba(33,150,243,0.04)_100%)]" />
      
      {/* ===== COMPANY WELCOME SECTION ===== */}
      <div className="container mx-auto px-6 md:px-8 lg:px-16 relative z-10 min-h-screen flex items-center pt-20 md:pt-24">
        <div className="w-full grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          
          {/* Left Column - Company Text */}
          <div className="order-2 lg:order-1">
            
            <div className="mb-3 hero-zoom-in" style={{ animationDelay: '0.25s' }}>
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-5xl xl:text-6xl font-bold text-white leading-[1.1] tracking-tight font-poppins">
                Your Vision,
                <span className="block text-tech-yellow mt-1">Our Expertise.</span>
              </h1>
            </div>

            {/* Typed Services */}
            <div className="mb-5 hero-zoom-in" style={{ animationDelay: '0.4s' }}>
              <div className="flex items-center gap-2">
                <span className="text-white/40 text-sm uppercase tracking-wider">Specializing in</span>
                <span className="text-tech-blue text-lg md:text-xl font-semibold">
                  {typedRole}
                  <span className="text-tech-yellow ml-0.5 animate-pulse">|</span>
                </span>
              </div>
            </div>

            {/* Company Description */}
            <p className="text-white/70 text-base md:text-lg leading-relaxed max-w-xl mb-5 hero-zoom-in font-nunito" style={{ animationDelay: '0.55s' }}>
              At <strong className="text-white">iBK Digital Tech</strong>, we help businesses 
              and individuals build powerful digital solutions — from custom websites and mobile 
              apps to professional branding and online services. Let's bring your ideas to life.
            </p>

            {/* Location */}
            <div className="flex items-center gap-2 text-white/60 mb-5 hero-zoom-in" style={{ animationDelay: '0.7s' }}>
              <MapPin className="w-4 h-4 text-tech-yellow" fill="currentColor" />
              <span className="text-sm">Nairobi, Kenya • Serving Clients Worldwide</span>
            </div>

          </div>

          {/* Right Column - Hero Image */}
          <div className="order-1 lg:order-2 -mx-6 md:-mx-8 lg:mx-0 hero-zoom-in" style={{ animationDelay: '0.3s' }}>
            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-white text-left px-2 sm:px-4 md:px-8 lg:px-0 mb-4 font-poppins leading-tight">
              Welcome to <span className="text-tech-yellow">iBK Digital Tech!</span>
              <span className="block text-base sm:text-lg md:text-xl font-medium text-white/80 mt-2 font-nunito">
                You're about to transform your business and achieve <span className="text-tech-blue font-bold">10x growth</span> with our expert digital solutions.
              </span>
            </h2>
            <div className="relative w-full aspect-[4/5] sm:aspect-square lg:aspect-[3/4] overflow-hidden">
              <img
                src={heroNew1}
                alt="iBK Digital Tech"
                className="w-full h-full object-cover object-top"
              />
              <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-tech-navy/60 to-transparent" />
            </div>
          </div>

        </div>
      </div>

      {/* ===== SEPARATOR ===== */}
      <div className="relative z-10 py-6">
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
              {/* Glow behind image */}
              <div className="absolute -inset-2 bg-gradient-to-br from-tech-yellow/20 via-tech-blue/10 to-transparent rounded-2xl blur-xl" />
              
              <div className="relative rounded-2xl overflow-hidden border border-white/10">
                <img
                  src={profileAbout}
                  alt="K. Ibrahim - Founder of iBK Digital Tech"
                  className="w-full h-auto object-cover"
                />
                {/* Subtle overlay */}
                <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-tech-navy/70 to-transparent" />
              </div>
              
              {/* Floating accent dots */}
              <div className="absolute -top-3 -right-3 w-6 h-6 bg-tech-yellow rounded-full animate-pulse opacity-70" />
              <div className="absolute -bottom-2 -left-2 w-4 h-4 bg-tech-blue rounded-full animate-pulse opacity-60" />
            </div>
          </div>

          {/* Right - About Text */}
          <div className="space-y-5 hero-zoom-in" style={{ animationDelay: '0.4s' }}>
            <div>
              <span className="text-tech-yellow text-sm uppercase tracking-widest font-semibold mb-2 block font-nunito">Meet the Founder</span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white font-poppins leading-tight">
                I'm <span className="text-tech-yellow">K. Ibrahim</span>
              </h2>
            </div>

            <p className="text-white/70 text-base md:text-lg leading-relaxed font-nunito">
              Driven by passion for digital transformation, I bring technical expertise 
              with a creative edge — crafting innovative solutions for startups, brands, and 
              businesses alike.
            </p>

            <p className="text-white/70 text-base md:text-lg leading-relaxed font-nunito">
              With a focus on modern technology and user-centric design, I help businesses 
              establish a strong digital presence and achieve their goals through cutting-edge 
              web solutions and creative services.
            </p>

            {/* Developer Journey Quote */}
            <div className="border-l-2 border-tech-yellow/50 pl-4 py-2">
              <p className="text-white/50 text-sm italic leading-relaxed font-nunito">
                "My journey into software development started with curiosity about how modern web applications work behind the scenes. Over time, that curiosity turned into a passion for building real-world applications."
              </p>
            </div>

            {/* Highlight cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
              <div className="flex items-center gap-3 p-3 rounded-lg bg-white/5 border border-white/10">
                <Code className="w-5 h-5 text-tech-blue shrink-0" />
                <div>
                  <p className="text-white text-sm font-semibold">Technical Expertise</p>
                  <p className="text-white/50 text-xs">Modern web technologies</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 rounded-lg bg-white/5 border border-white/10">
                <Lightbulb className="w-5 h-5 text-tech-yellow shrink-0" />
                <div>
                  <p className="text-white text-sm font-semibold">Creative Innovation</p>
                  <p className="text-white/50 text-xs">Unique brand designs</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 rounded-lg bg-white/5 border border-white/10">
                <Users className="w-5 h-5 text-tech-blue shrink-0" />
                <div>
                  <p className="text-white text-sm font-semibold">Client-Focused</p>
                  <p className="text-white/50 text-xs">Exceptional results</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default HeroSection;
