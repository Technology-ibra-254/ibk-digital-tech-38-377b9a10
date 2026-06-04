import React from "react";
import Navigation from "@/components/Navigation";
import SubpageFooter from "@/components/SubpageFooter";

const TermsOfService = () => {
  return (
    <div className="min-h-screen bg-tech-navy text-white">
      <Navigation />
      <main className="container mx-auto px-6 md:px-8 lg:px-16 pt-[10rem] md:pt-[8.5rem] pb-16">
        <h1 className="text-3xl md:text-4xl font-bold font-poppins mb-8 text-tech-yellow">Terms of Service</h1>
        <p className="text-white/60 text-sm mb-8">Last updated: March 5, 2026</p>

        <div className="space-y-8 text-white/80 leading-relaxed font-nunito max-w-3xl">
          <section>
            <h2 className="text-xl font-bold text-white mb-3">1. Acceptance of Terms</h2>
            <p>By accessing and using the iBK Digital Tech website and services, you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our services.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-3">2. Services</h2>
            <p>iBK Digital Tech provides digital services including but not limited to web development, mobile app development, brand identity design, and other digital solutions. All services are subject to availability and may be modified at our discretion.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-3">3. Client Responsibilities</h2>
            <ul className="list-disc list-inside space-y-1 text-white/70">
              <li>Provide accurate and complete project requirements</li>
              <li>Respond to communications in a timely manner</li>
              <li>Provide necessary content, assets, and approvals as needed</li>
              <li>Make payments according to the agreed-upon schedule</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-3">4. Payment Terms</h2>
            <p>Payment terms are agreed upon before the commencement of any project. A deposit may be required before work begins. All fees are non-refundable once work has commenced unless otherwise agreed in writing.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-3">5. Intellectual Property</h2>
            <p>Upon full payment, the client receives ownership of the final deliverables. iBK Digital Tech retains the right to showcase completed work in our portfolio unless otherwise agreed. All pre-existing tools, frameworks, and proprietary code remain the property of iBK Digital Tech.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-3">6. Project Timelines</h2>
            <p>Estimated timelines are provided in good faith but are not guaranteed. Delays caused by client-side factors (e.g., delayed feedback, content, or approvals) may extend project timelines without liability to iBK Digital Tech.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-3">7. Limitation of Liability</h2>
            <p>iBK Digital Tech shall not be liable for any indirect, incidental, or consequential damages arising from the use of our services. Our total liability shall not exceed the total amount paid by the client for the specific service in question.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-3">8. Termination</h2>
            <p>Either party may terminate a project with written notice. In the event of termination, the client is responsible for payment of all work completed up to the date of termination.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-3">9. Contact</h2>
            <p>For questions regarding these Terms of Service, please contact:</p>
            <p className="mt-2 text-tech-blue font-semibold">iBK Digital Tech</p>
            <p className="text-white/70">Coast, Kenya</p>
            <p className="text-white/70">Email: info@ibkdigitaltech.com</p>
          </section>
        </div>
      </main>
      <SubpageFooter />
    </div>
  );
};

export default TermsOfService;
