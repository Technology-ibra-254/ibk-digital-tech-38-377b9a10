import React from "react";

const HeroSectionButtons = () => {
  return (
    <section className="py-2 bg-transparent">
      <div className="container mx-auto px-4">
        {/* iBK Digital Tech branding */}
        <div className="text-center mb-4">
          <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">iBK Digital Tech</h2>
          <p className="text-sm md:text-base text-muted-foreground">"Innovation & Technology"</p>
        </div>

        {/* Business transformation text */}
        <div className="text-center mb-8">
          <div className="bg-transparent p-6 rounded-2xl border border-border shadow-none">
            <h2 className="font-playfair text-xl md:text-2xl lg:text-3xl font-semibold leading-relaxed text-foreground">
              Transforming businesses through cutting-edge digital solutions, creative design, and innovative technology services.
            </h2>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSectionButtons;