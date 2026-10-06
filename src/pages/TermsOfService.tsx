import React from "react";
import Navigation from "@/components/Navigation";
import SubpageFooter from "@/components/SubpageFooter";
import { Download, FileText, ShieldCheck, ExternalLink } from "lucide-react";
import { toast } from "sonner";

const AGREEMENT_PDF = "/__l5e/assets-v1/10b08d83-0768-46de-9b5a-7211aa857cdd/iBK_Digital_Tech_Service_Agreement.pdf";

const downloadAgreement = async (e: React.MouseEvent) => {
  e.preventDefault();
  try {
    const res = await fetch(AGREEMENT_PDF, { cache: "no-store" });
    if (!res.ok) throw new Error("Network");
    const blob = await res.blob();
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "iBK_Digital_Tech_Service_Agreement.pdf";
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
    toast.success("Agreement downloaded.");
  } catch {
    window.open(AGREEMENT_PDF, "_blank", "noopener,noreferrer");
  }
};

const TermsOfService = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />


      {/* Hero with agreement download */}
      <section className="bg-band border-b border-border pt-[10rem] md:pt-[8.5rem] pb-12 px-4 md:px-8">
        <div className="relative container mx-auto max-w-5xl">
          <div className="grid md:grid-cols-[1fr_auto] gap-8 items-center">
            <div>
              <div className="inline-flex items-center gap-2 text-primary text-xs font-bold uppercase tracking-[0.2em] px-3 py-1.5 rounded-sm mb-4">
                <ShieldCheck className="h-3.5 w-3.5" />
                Legal · Service Agreement
              </div>
              <h1 className="text-3xl md:text-5xl font-semibold font-poppins mb-3 leading-tight">
                Terms of Service
              </h1>
              <p className="text-muted-foreground text-base md:text-lg max-w-2xl leading-relaxed">
                Download our official Service Agreement PDF — the same document we use with every client before starting a project.
              </p>
            </div>

            <a
              href={AGREEMENT_PDF}
              onClick={downloadAgreement}
              className="group inline-flex flex-col items-center gap-3 bg-card border border-border hover:border-primary rounded-lg px-7 py-6 transition-colors cursor-pointer"
            >
              <div className="w-14 h-14 bg-primary text-primary-foreground flex items-center justify-center rounded-sm shadow-lg">
                <FileText className="h-7 w-7" />
              </div>
              <div className="text-center">
                <div className="text-primary font-bold text-sm uppercase tracking-wider">Service Agreement</div>
                <div className="text-muted-foreground text-xs">PDF · Official</div>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-foreground group-hover:text-primary transition-colors">
                <Download className="h-3.5 w-3.5" /> Download Now
              </span>
            </a>
          </div>
        </div>
      </section>

      <main className="container mx-auto px-6 md:px-8 lg:px-16 pb-16">
        <p className="text-muted-foreground text-sm mb-8">Last updated: March 5, 2026</p>

        {/* Agreement embedded */}
        <section className="mb-12 border-b border-border pb-10 pt-10">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-5">
            <div>
              <h2 className="text-xl md:text-2xl font-bold text-primary font-poppins">Official Service Agreement</h2>
              <p className="text-muted-foreground text-sm mt-1">Preview the full agreement below or download a copy.</p>
            </div>
            <div className="flex flex-wrap gap-2 self-start md:self-auto">
              <a
                href={AGREEMENT_PDF}
                onClick={downloadAgreement}
                className="inline-flex items-center justify-center gap-2 h-11 px-5 bg-primary text-primary-foreground text-sm font-semibold rounded-sm hover:bg-tech-yellow/90 transition-colors cursor-pointer"
              >
                <Download className="h-4 w-4" /> Download PDF
              </a>
              <a
                href={AGREEMENT_PDF}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 h-11 px-5 bg-background text-foreground text-sm font-semibold rounded-sm hover:bg-muted transition-colors border border-border"
              >
                <ExternalLink className="h-4 w-4" /> Open in new tab
              </a>
            </div>
          </div>
          <div className="aspect-[3/4] md:aspect-[16/10] w-full bg-card rounded-sm overflow-hidden border border-border relative">
            <object data={`${AGREEMENT_PDF}#toolbar=1&navpanes=0`} type="application/pdf" className="w-full h-full">
              <div className="w-full h-full flex flex-col items-center justify-center gap-4 p-8 text-foreground text-center">
                <FileText className="h-14 w-14 text-primary" />
                <p className="text-base font-semibold">PDF preview isn&apos;t supported on this browser.</p>
                <a
                  href={AGREEMENT_PDF}
                  onClick={downloadAgreement}
                  className="inline-flex items-center gap-2 h-11 px-5 bg-primary text-primary-foreground text-sm font-bold rounded-sm hover:bg-primary/90 transition-colors cursor-pointer"
                >
                  <Download className="h-4 w-4" /> Download the Agreement
                </a>
              </div>
            </object>
          </div>
        </section>


        <div className="space-y-8 text-muted-foreground leading-relaxed max-w-3xl">
          <section>
            <h2 className="text-xl font-bold text-foreground mb-3">1. Acceptance of Terms</h2>
            <p>By accessing and using the iBK Digital Tech website and services, you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our services.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-foreground mb-3">2. Services</h2>
            <p>iBK Digital Tech provides digital services including but not limited to web development, mobile app development, brand identity design, and other digital solutions. All services are subject to availability and may be modified at our discretion.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-foreground mb-3">3. Client Responsibilities</h2>
            <ul className="list-disc list-inside space-y-1 text-muted-foreground">
              <li>Provide accurate and complete project requirements</li>
              <li>Respond to communications in a timely manner</li>
              <li>Provide necessary content, assets, and approvals as needed</li>
              <li>Make payments according to the agreed-upon schedule</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-foreground mb-3">4. Payment Terms</h2>
            <p>Payment terms are agreed upon before the commencement of any project. A deposit may be required before work begins. All fees are non-refundable once work has commenced unless otherwise agreed in writing.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-foreground mb-3">5. Intellectual Property</h2>
            <p>Upon full payment, the client receives ownership of the final deliverables. iBK Digital Tech retains the right to showcase completed work in our portfolio unless otherwise agreed. All pre-existing tools, frameworks, and proprietary code remain the property of iBK Digital Tech.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-foreground mb-3">6. Project Timelines</h2>
            <p>Estimated timelines are provided in good faith but are not guaranteed. Delays caused by client-side factors (e.g., delayed feedback, content, or approvals) may extend project timelines without liability to iBK Digital Tech.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-foreground mb-3">7. Limitation of Liability</h2>
            <p>iBK Digital Tech shall not be liable for any indirect, incidental, or consequential damages arising from the use of our services. Our total liability shall not exceed the total amount paid by the client for the specific service in question.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-foreground mb-3">8. Termination</h2>
            <p>Either party may terminate a project with written notice. In the event of termination, the client is responsible for payment of all work completed up to the date of termination.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-foreground mb-3">9. Contact</h2>
            <p>For questions regarding these Terms of Service, please contact:</p>
            <p className="mt-2 text-primary font-semibold">iBK Digital Tech</p>
            <p className="text-muted-foreground">Coast, Kenya</p>
            <p className="text-muted-foreground">Email: info@ibkdigitaltech.com</p>
          </section>
        </div>
      </main>
      <SubpageFooter />
    </div>
  );
};

export default TermsOfService;
