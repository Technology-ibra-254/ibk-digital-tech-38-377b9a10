import React from "react";
import Navigation from "@/components/Navigation";
import SubpageFooter from "@/components/SubpageFooter";

const PrivacyPolicy = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      <header className="win-blue pt-[8.75rem] md:pt-[6.25rem]">
        <div className="container mx-auto px-6 md:px-8 lg:px-16 py-10 md:py-14">
          <h1 className="font-semibold text-white">Privacy Policy</h1>
          <p className="mt-2 text-sm">Last updated: March 5, 2026</p>
        </div>
      </header>
      <main className="container mx-auto px-6 md:px-8 lg:px-16 py-12">
        <div className="space-y-8 text-muted-foreground leading-relaxed font-nunito max-w-3xl">
          <section>
            <h2 className="text-xl font-bold text-foreground mb-3">1. Information We Collect</h2>
            <p>We collect information you provide directly to us, such as your name, email address, phone number, and any messages you send through our contact forms. We also automatically collect certain technical information when you visit our website, including your IP address, browser type, and device information.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-foreground mb-3">2. How We Use Your Information</h2>
            <p>We use the information we collect to:</p>
            <ul className="list-disc list-inside mt-2 space-y-1 text-foreground/70">
              <li>Provide, maintain, and improve our services</li>
              <li>Respond to your inquiries and fulfill your requests</li>
              <li>Send you project updates and technical communications</li>
              <li>Communicate with you about services, offers, and promotions</li>
              <li>Protect against fraudulent or unauthorized activity</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-foreground mb-3">3. Information Sharing</h2>
            <p>We do not sell, trade, or rent your personal information to third parties. We may share your information only with trusted service providers who assist us in operating our website and conducting our business, so long as they agree to keep this information confidential.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-foreground mb-3">4. Data Security</h2>
            <p>We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. However, no method of transmission over the Internet is 100% secure.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-foreground mb-3">5. Cookies</h2>
            <p>Our website uses cookies to enhance your browsing experience. You can choose to disable cookies through your browser settings, though this may affect the functionality of certain features on our site.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-foreground mb-3">6. Your Rights</h2>
            <p>You have the right to access, correct, or delete your personal data. You may also object to or restrict certain processing of your data. To exercise these rights, please contact us using the details below.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-foreground mb-3">7. Contact Us</h2>
            <p>If you have any questions about this Privacy Policy, please contact us at:</p>
            <p className="mt-2 text-tech-blue font-semibold">iBK Digital Tech</p>
            <p className="text-foreground/70">Coast, Kenya</p>
            <p className="text-foreground/70">Email: info@ibkdigitaltech.com</p>
          </section>
        </div>
      </main>
      <SubpageFooter />
    </div>
  );
};

export default PrivacyPolicy;
